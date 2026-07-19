import { apolloClient } from "@/core/graphql/apollo.client";
import { Env } from "@/shared/config/env";
import { ALL_STOPS_QUERY, type OtpStop } from "./otp.queries";

export type PlaceSource = "place" | "stop";

export type Place = {
	id: string;
	label: string;
	sublabel?: string;
	lngLat: [number, number];
	source: PlaceSource;
};

const MIN_QUERY_LENGTH = 3;
const RESULT_LIMIT = 5;

type PhotonProperties = {
	name?: string;
	street?: string;
	housenumber?: string;
	city?: string;
	state?: string;
	country?: string;
	osm_id?: number | string;
};

type PhotonFeature = {
	geometry: { coordinates: [number, number] };
	properties: PhotonProperties;
};

type PhotonResponse = {
	features?: PhotonFeature[];
};

function buildLabel(properties: PhotonProperties): string {
	if (properties.name) return properties.name;
	if (properties.street) {
		return properties.housenumber
			? `${properties.street} ${properties.housenumber}`
			: properties.street;
	}
	return properties.city ?? "Sin nombre";
}

function buildSublabel(properties: PhotonProperties): string | undefined {
	const parts = [
		properties.street,
		properties.city,
		properties.state,
		properties.country,
	]
		.filter(Boolean)
		.filter((part) => part !== properties.name);

	return parts.length > 0 ? Array.from(new Set(parts)).join(", ") : undefined;
}

export async function searchPlaces(
	query: string,
	bias: [number, number],
	signal?: AbortSignal,
): Promise<Place[]> {
	const trimmed = query.trim();
	if (trimmed.length < MIN_QUERY_LENGTH) return [];

	// Photon only supports a few `lang` values (de/en/fr/it) and returns HTTP 400
	// for unsupported ones like "es" — omit it and use the default response.
	const params = new URLSearchParams({
		q: trimmed,
		lat: String(bias[1]),
		lon: String(bias[0]),
		limit: String(RESULT_LIMIT),
	});

	const response = await fetch(`${Env.photonUrl}?${params.toString()}`, {
		signal,
	});

	if (!response.ok) {
		console.error("[geocoding] HTTP error:", response.status);
		return [];
	}

	const data: PhotonResponse = await response.json();
	const features = data.features ?? [];

	return features.map(
		(feature, index): Place => ({
			id: `p:${feature.properties.osm_id ?? index}`,
			label: buildLabel(feature.properties),
			sublabel: buildSublabel(feature.properties),
			lngLat: feature.geometry.coordinates,
			source: "place",
		}),
	);
}

// Reverse geocode a tapped map position. Keeps the tapped lngLat (not the
// feature's) so the pin stays exactly where the user tapped. Photon serves
// reverse lookups on /reverse next to the forward /api endpoint.
export async function reversePlace(
	lngLat: [number, number],
	signal?: AbortSignal,
): Promise<Place | null> {
	const params = new URLSearchParams({
		lat: String(lngLat[1]),
		lon: String(lngLat[0]),
		limit: "1",
	});
	const reverseUrl = Env.photonUrl.replace(/\/api\/?$/, "/reverse");

	const response = await fetch(`${reverseUrl}?${params.toString()}`, {
		signal,
	});
	if (!response.ok) return null;

	const data: PhotonResponse = await response.json();
	const feature = data.features?.[0];
	if (!feature) return null;

	return {
		id: `p:${feature.properties.osm_id ?? `${lngLat[0]},${lngLat[1]}`}`,
		label: buildLabel(feature.properties),
		sublabel: buildSublabel(feature.properties),
		lngLat,
		source: "place",
	};
}

// OTP's `stops(name:)` only matches name PREFIXES ("Av" finds "Av. Simón
// Bolivar" but "simon" finds nothing), so instead we load the full stop list
// once (~310 stops in this feed) and substring-filter locally. Apollo's
// normalized cache (`cache-first`) keeps the list in memory after the first
// request, so no manual caching is needed.
async function loadStops(signal?: AbortSignal): Promise<OtpStop[]> {
	const { data } = await apolloClient.query({
		query: ALL_STOPS_QUERY,
		fetchPolicy: "cache-first",
		context: { fetchOptions: { signal } },
	});

	return (data?.stops ?? []).filter((stop): stop is OtpStop => stop !== null);
}

function normalize(text: string): string {
	return text
		.toLowerCase()
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "");
}

export async function searchStops(
	query: string,
	signal?: AbortSignal,
): Promise<Place[]> {
	const trimmed = query.trim();
	if (trimmed.length < MIN_QUERY_LENGTH) return [];

	const stops = await loadStops(signal);
	const needle = normalize(trimmed);

	return stops
		.filter((stop) => normalize(stop.name).includes(needle))
		.slice(0, RESULT_LIMIT)
		.map(
			(stop): Place => ({
				id: `s:${stop.gtfsId}`,
				label: stop.name,
				sublabel: "Parada de bus",
				lngLat: [stop.lon, stop.lat],
				source: "stop",
			}),
		);
}
