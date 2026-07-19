import { create } from "zustand";
import { apolloClient } from "@/core/graphql/apollo.client";
import type { Place } from "./geocoding";
import { type OtpItinerary, PLAN_QUERY } from "./otp.queries";
import type { PlacePickerField } from "./place-picker.dialog";

const NUM_ITINERARIES = 7;

// Same line sequence at a different departure time is not a distinct
// alternative — collapse duplicates, keeping the fastest one.
function dedupeItineraries(itineraries: OtpItinerary[]): OtpItinerary[] {
	const bySignature = new Map<string, OtpItinerary>();

	for (const itinerary of itineraries) {
		const signature = itinerary.legs
			.filter((leg) => leg !== null)
			.map((leg) => (leg.transitLeg ? (leg.route?.gtfsId ?? leg.mode) : "WALK"))
			.join(">");

		const existing = bySignature.get(signature);
		if (!existing || itinerary.duration < existing.duration) {
			bySignature.set(signature, itinerary);
		}
	}

	return [...bySignature.values()].sort((a, b) => a.duration - b.duration);
}

const hasTransit = (itinerary: OtpItinerary) =>
	itinerary.legs.some((leg) => leg?.transitLeg);

interface RoutesState {
	origin: Place | null;
	destination: Place | null;
	itineraries: OtpItinerary[];
	selectedItineraryIndex: number | null;
	isPlanning: boolean;
	planError: string | null;
	// Set while the user is choosing a position by tapping the map.
	pickingField: PlacePickerField | null;

	setOrigin: (origin: Place | null) => void;
	setDestination: (destination: Place | null) => void;
	swapRoutes: () => void;
	clearRoutes: () => void;
	planTrip: () => Promise<void>;
	selectItinerary: (index: number | null) => void;
	setPickingField: (field: PlacePickerField | null) => void;
}

const emptyPlan = {
	itineraries: [] as OtpItinerary[],
	selectedItineraryIndex: null,
	planError: null,
};

export const selectSelectedItinerary = (
	state: RoutesState,
): OtpItinerary | null =>
	state.selectedItineraryIndex === null
		? null
		: (state.itineraries[state.selectedItineraryIndex] ?? null);

export const useRoutesStore = create<RoutesState>((set, get) => ({
	origin: null,
	destination: null,
	itineraries: [],
	selectedItineraryIndex: null,
	isPlanning: false,
	planError: null,
	pickingField: null,

	setOrigin: (origin) => set({ origin, ...emptyPlan }),
	setDestination: (destination) => set({ destination, ...emptyPlan }),
	swapRoutes: () =>
		set((state) => ({
			origin: state.destination,
			destination: state.origin,
			...emptyPlan,
		})),
	clearRoutes: () => set({ origin: null, destination: null, ...emptyPlan }),

	planTrip: async () => {
		const { origin, destination } = get();
		if (!origin || !destination) return;

		set({ isPlanning: true, ...emptyPlan });
		try {
			// Place.lngLat is [lng, lat]; OTP expects { lat, lon }.
			const { data } = await apolloClient.query({
				query: PLAN_QUERY,
				variables: {
					fromLat: origin.lngLat[1],
					fromLon: origin.lngLat[0],
					toLat: destination.lngLat[1],
					toLon: destination.lngLat[0],
					numItineraries: NUM_ITINERARIES,
				},
				fetchPolicy: "network-only",
			});

			const all = dedupeItineraries(
				data?.plan?.itineraries?.filter(
					(itinerary): itinerary is OtpItinerary => itinerary !== null,
				) ?? [],
			);

			// A walk-only itinerary is only worth showing when there is no
			// transit alternative.
			const withTransit = all.filter(hasTransit);
			const itineraries = withTransit.length > 0 ? withTransit : all;

			if (itineraries.length === 0) {
				const routingError = data?.plan?.routingErrors?.[0];
				set({
					planError: routingError?.description ?? "No se encontraron rutas",
				});
				return;
			}

			set({ itineraries });
		} catch {
			set({ planError: "No se pudo conectar al planificador" });
		} finally {
			set({ isPlanning: false });
		}
	},

	selectItinerary: (selectedItineraryIndex) => set({ selectedItineraryIndex }),

	setPickingField: (pickingField) => set({ pickingField }),
}));
