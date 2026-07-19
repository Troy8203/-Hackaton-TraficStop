import { useCallback, useEffect, useRef, useState } from "react";
import { useConnectionErrorToast } from "@/core/hooks/useConnectionErrorToast";
import { type Place, searchPlaces, searchStops } from "./geocoding";

const DEBOUNCE_MS = 350;

export function usePlaceSearch(bias: [number, number]) {
	const [query, setQuery] = useState("");
	const [results, setResults] = useState<Place[]>([]);
	const [isLoading, setIsLoading] = useState(false);
	const showConnectionError = useConnectionErrorToast();

	const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
	const abortRef = useRef<AbortController | null>(null);
	const biasRef = useRef(bias);
	biasRef.current = bias;

	useEffect(() => {
		if (debounceRef.current) clearTimeout(debounceRef.current);
		abortRef.current?.abort();

		const trimmed = query.trim();
		if (trimmed.length < 3) {
			setResults([]);
			setIsLoading(false);
			return;
		}

		setIsLoading(true);
		debounceRef.current = setTimeout(async () => {
			const controller = new AbortController();
			abortRef.current = controller;

			// One source failing (e.g. OTP container down) must not hide the other.
			const [places, stops] = await Promise.allSettled([
				searchPlaces(query, biasRef.current, controller.signal),
				searchStops(query, controller.signal),
			]);

			// Un abort del debounce (tecla nueva) rechaza ambas promesas — no es
			// un error real, no lo logueamos.
			if (!controller.signal.aborted) {
				if (places.status === "rejected") {
					console.error("[geocoding] fetch failed:", places.reason);
				}
				if (stops.status === "rejected") {
					console.error("[otp] fetch failed:", stops.reason);
				}
				if (places.status === "rejected" || stops.status === "rejected") {
					showConnectionError();
				}
			}

			if (!controller.signal.aborted) {
				const merged = [
					...(places.status === "fulfilled" ? places.value : []),
					...(stops.status === "fulfilled" ? stops.value : []),
				];
				// Photon can return the same osm_id twice — dedupe by id so React
				// keys stay unique.
				const unique = Array.from(
					new Map(merged.map((place) => [place.id, place])).values(),
				);
				setResults(unique);
			}
			setIsLoading(false);
		}, DEBOUNCE_MS);

		return () => {
			if (debounceRef.current) clearTimeout(debounceRef.current);
		};
	}, [query, showConnectionError]);

	const clear = useCallback(() => {
		debounceRef.current && clearTimeout(debounceRef.current);
		abortRef.current?.abort();
		setQuery("");
		setResults([]);
		setIsLoading(false);
	}, []);

	return { query, setQuery, results, isLoading, clear };
}
