import { GeoJSONSource, Layer } from "@maplibre/maplibre-react-native";
import { useEffect, useMemo, useState } from "react";
import { apolloClient } from "@/core/graphql/apollo.client";
import { useConnectionErrorToast } from "@/core/hooks/useConnectionErrorToast";
import { ALL_STOPS_QUERY, type OtpStop } from "./otp.queries";

const STOPS_MIN_ZOOM = 13;

export default function StopsLayer() {
	const [stops, setStops] = useState<OtpStop[]>([]);
	const showConnectionError = useConnectionErrorToast();

	useEffect(() => {
		let isActive = true;

		apolloClient
			.query({ query: ALL_STOPS_QUERY, fetchPolicy: "cache-first" })
			.then(({ data }) => {
				if (!isActive) return;
				setStops(
					(data?.stops ?? []).filter((stop): stop is OtpStop => stop !== null),
				);
			})
			.catch((error) => {
				console.error("[otp] stops failed:", error);
				if (isActive) showConnectionError();
			});

		return () => {
			isActive = false;
		};
	}, [showConnectionError]);

	const featureCollection = useMemo<GeoJSON.FeatureCollection>(
		() => ({
			type: "FeatureCollection",
			features: stops.map(
				(stop): GeoJSON.Feature => ({
					type: "Feature",
					properties: { name: stop.name },
					geometry: { type: "Point", coordinates: [stop.lon, stop.lat] },
				}),
			),
		}),
		[stops],
	);

	if (featureCollection.features.length === 0) return null;

	return (
		<GeoJSONSource id="transit-stops" data={featureCollection}>
			<Layer
				id="transit-stops-circle"
				type="circle"
				minzoom={STOPS_MIN_ZOOM}
				paint={{
					"circle-radius": 4,
					"circle-color": "#ffffff",
					"circle-stroke-width": 2,
					"circle-stroke-color": "#1e293b",
				}}
			/>
		</GeoJSONSource>
	);
}
