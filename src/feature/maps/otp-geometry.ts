import type { OtpItinerary } from "./otp.queries";

const MODE_FALLBACK_COLORS: Record<string, string> = {
	GONDOLA: "#d32f2f",
};

const DEFAULT_COLOR = "#2563eb";

// GTFS colors come without the leading "#" (e.g. "FF6600").
export function gtfsColor(
	color: string | null | undefined,
	mode: string | null | undefined,
): string {
	if (color) return color.startsWith("#") ? color : `#${color}`;
	return MODE_FALLBACK_COLORS[mode ?? ""] ?? DEFAULT_COLOR;
}

// Google encoded polyline, precision 5. Returns [lng, lat] pairs ready for GeoJSON.
export function decodePolyline(encoded: string): [number, number][] {
	const coordinates: [number, number][] = [];
	let index = 0;
	let lat = 0;
	let lon = 0;

	while (index < encoded.length) {
		for (const isLon of [false, true]) {
			let result = 0;
			let shift = 0;
			let byte = 0x20;
			while (byte >= 0x20) {
				byte = encoded.charCodeAt(index++) - 63;
				result |= (byte & 0x1f) << shift;
				shift += 5;
			}
			const delta = result & 1 ? ~(result >> 1) : result >> 1;
			if (isLon) lon += delta;
			else lat += delta;
		}
		coordinates.push([lon / 1e5, lat / 1e5]);
	}

	return coordinates;
}

// [minLon, minLat, maxLon, maxLat] covering every leg; null when no leg has geometry.
export function itineraryBounds(
	itinerary: OtpItinerary,
): [number, number, number, number] | null {
	let minLon = Number.POSITIVE_INFINITY;
	let minLat = Number.POSITIVE_INFINITY;
	let maxLon = Number.NEGATIVE_INFINITY;
	let maxLat = Number.NEGATIVE_INFINITY;
	let hasPoints = false;

	for (const leg of itinerary.legs) {
		if (!leg?.legGeometry?.points) continue;
		for (const [lon, lat] of decodePolyline(leg.legGeometry.points)) {
			hasPoints = true;
			minLon = Math.min(minLon, lon);
			minLat = Math.min(minLat, lat);
			maxLon = Math.max(maxLon, lon);
			maxLat = Math.max(maxLat, lat);
		}
	}

	return hasPoints ? [minLon, minLat, maxLon, maxLat] : null;
}
