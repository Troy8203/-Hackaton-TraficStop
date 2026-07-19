import type { OtpItinerary, OtpLeg, OtpMoney } from "./otp.queries";

export function formatDuration(seconds: number): string {
	const totalMinutes = Math.max(1, Math.round(seconds / 60));
	const hours = Math.floor(totalMinutes / 60);
	const minutes = totalMinutes % 60;

	if (hours === 0) return `${minutes} min`;
	if (minutes === 0) return `${hours} h`;
	return `${hours} h ${minutes} min`;
}

export function formatTime(epochMs: number): string {
	return new Date(epochMs).toLocaleTimeString("es-BO", {
		hour: "2-digit",
		minute: "2-digit",
		hour12: false,
	});
}

export function formatWalkDistance(meters: number): string {
	if (meters < 1000) return `${Math.round(meters)} m`;
	return `${(meters / 1000).toFixed(1)} km`;
}

export function formatFare(fare: OtpMoney): string {
	return `${fare.amount.toFixed(fare.currency.digits)} ${fare.currency.code}`;
}

// Total fare of the itinerary. Fare product uses share their id across the
// legs they cover, so duplicates must be counted once. Null when the GTFS
// feed has no fares.
export function itineraryFare(itinerary: OtpItinerary): OtpMoney | null {
	const seen = new Set<string>();
	let amount = 0;
	let currency: OtpMoney["currency"] | null = null;

	for (const leg of itinerary.legs) {
		for (const use of leg?.fareProducts ?? []) {
			if (!use || seen.has(use.id)) continue;
			seen.add(use.id);

			const price = use.product.price;
			if (!price) continue;
			amount += price.amount;
			currency ??= price.currency;
		}
	}

	return currency ? { amount, currency } : null;
}

export function legLabel(leg: OtpLeg): string {
	return leg.route?.shortName ?? leg.route?.longName ?? leg.mode;
}
