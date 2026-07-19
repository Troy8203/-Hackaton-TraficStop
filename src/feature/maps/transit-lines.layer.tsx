import { GeoJSONSource, Layer } from "@maplibre/maplibre-react-native";
import { useEffect, useMemo, useState } from "react";
import { apolloClient } from "@/core/graphql/apollo.client";
import { useConnectionErrorToast } from "@/core/hooks/useConnectionErrorToast";
import { ALL_ROUTES_GEOMETRY_QUERY, type OtpRoute } from "./otp.queries";
import { gtfsColor } from "./otp-geometry";

export default function TransitLinesLayer({
	dimmed = false,
}: {
	dimmed?: boolean;
}) {
	const [routes, setRoutes] = useState<OtpRoute[]>([]);
	const showConnectionError = useConnectionErrorToast();

	useEffect(() => {
		let isActive = true;

		apolloClient
			.query({ query: ALL_ROUTES_GEOMETRY_QUERY, fetchPolicy: "cache-first" })
			.then(({ data }) => {
				if (!isActive) return;
				setRoutes(
					(data?.routes ?? []).filter(
						(route): route is OtpRoute => route !== null,
					),
				);
			})
			.catch((error) => {
				console.error("[otp] routes geometry failed:", error);
				if (isActive) showConnectionError();
			});

		return () => {
			isActive = false;
		};
	}, [showConnectionError]);

	const featureCollection = useMemo<GeoJSON.FeatureCollection>(() => {
		const features: GeoJSON.Feature[] = [];

		for (const route of routes) {
			const color = gtfsColor(route.color, route.mode);
			const name = route.shortName ?? route.longName ?? "";

			for (const pattern of route.patterns ?? []) {
				const coordinates = (pattern?.geometry ?? [])
					.filter((point) => point !== null)
					.map((point): [number, number] => [point.lon, point.lat]);

				if (coordinates.length < 2) continue;

				features.push({
					type: "Feature",
					properties: { color, name },
					geometry: { type: "LineString", coordinates },
				});
			}
		}

		return { type: "FeatureCollection", features };
	}, [routes]);

	if (featureCollection.features.length === 0) return null;

	return (
		<GeoJSONSource id="transit-lines" data={featureCollection}>
			<Layer
				id="transit-lines-line"
				type="line"
				paint={{
					"line-color": ["get", "color"],
					"line-width": 4.5,
					"line-opacity": dimmed ? 0.12 : 0.75,
				}}
				layout={{ "line-cap": "round", "line-join": "round" }}
			/>
			{!dimmed && (
				<Layer
					id="transit-lines-label"
					type="symbol"
					layout={{
						"symbol-placement": "line",
						"text-field": ["get", "name"],
						// El estilo positron de OpenFreeMap solo sirve glyphs de Noto Sans.
						"text-font": ["Noto Sans Bold"],
						"text-size": 12,
					}}
					paint={{
						"text-color": ["get", "color"],
						"text-halo-color": "#ffffff",
						"text-halo-width": 1.5,
					}}
				/>
			)}
		</GeoJSONSource>
	);
}
