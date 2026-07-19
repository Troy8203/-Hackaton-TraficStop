export type PlaceSource = "place" | "stop";

export type Place = {
	id: string;
	label: string;
	sublabel?: string;
	lngLat: [number, number];
	source: PlaceSource;
};

const PHOTON_URL = "https://photon.komoot.io/api";
// LAN IP of the dev machine — "localhost" would point to the phone itself.
// Override with EXPO_PUBLIC_OTP_URL without touching code.
const OTP_URL = process.env.EXPO_PUBLIC_OTP_URL ?? "http://192.168.100.96:8080";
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

type OtpStop = {
	gtfsId: string;
	name: string;
	lat: number;
	lon: number;
};

type OtpStopsResponse = {
	data?: {
		stops?: (OtpStop | null)[];
	};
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

	const url = `${PHOTON_URL}?${params.toString()}`;
	console.log("[geocoding] fetch:", url);

	const response = await fetch(url, { signal });
	console.log("[geocoding] status:", response.status);

	if (!response.ok) {
		console.error("[geocoding] HTTP error:", response.status);
		return [];
	}

	const data: PhotonResponse = await response.json();
	const features = data.features ?? [];

	const places = features.map(
		(feature, index): Place => ({
			id: `p:${feature.properties.osm_id ?? index}`,
			label: buildLabel(feature.properties),
			sublabel: buildSublabel(feature.properties),
			lngLat: feature.geometry.coordinates,
			source: "place",
		}),
	);

	console.log("[geocoding] results:", places.length, places);
	return places;
}

// OTP's `stops(name:)` only matches name PREFIXES ("Av" finds "Av. Simón
// Bolivar" but "simon" finds nothing), so instead we load the full stop list
// once (~310 stops in this feed), cache it, and substring-filter locally.
const ALL_STOPS_QUERY = `{
	stops {
		gtfsId
		name
		lat
		lon
	}
}`;

let stopsCache: OtpStop[] | null = null;

function normalize(text: string): string {
	return text
		.toLowerCase()
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "");
}

async function loadStops(signal?: AbortSignal): Promise<OtpStop[]> {
	if (stopsCache) return stopsCache;

	const url = `${OTP_URL}/otp/gtfs/v1`;
	console.log("[otp] fetch all stops:", url);

	const response = await fetch(url, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ query: ALL_STOPS_QUERY }),
		signal,
	});
	console.log("[otp] status:", response.status);

	if (!response.ok) {
		console.error("[otp] HTTP error:", response.status);
		return [];
	}

	const data: OtpStopsResponse = await response.json();
	const stops = (data.data?.stops ?? []).filter(
		(stop): stop is OtpStop => stop !== null,
	);

	console.log("[otp] stops loaded:", stops.length);
	stopsCache = stops;
	return stops;
}

export async function searchStops(
	query: string,
	signal?: AbortSignal,
): Promise<Place[]> {
	const trimmed = query.trim();
	if (trimmed.length < MIN_QUERY_LENGTH) return [];

	const stops = await loadStops(signal);
	const needle = normalize(trimmed);

	const places = stops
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

	console.log("[otp] results:", places.length, places);
	return places;
}
