import { GeoJSONSource, Layer } from "@maplibre/maplibre-react-native";
import { useMemo } from "react";
import { decodePolyline, gtfsColor } from "./otp-geometry";
import { selectSelectedItinerary, useRoutesStore } from "./routes.store";

export default function ItineraryLayer() {
	const itinerary = useRoutesStore(selectSelectedItinerary);

	const featureCollection = useMemo<GeoJSON.FeatureCollection>(() => {
		const features: GeoJSON.Feature[] = [];

		for (const leg of itinerary?.legs ?? []) {
			if (!leg?.legGeometry?.points) continue;

			const coordinates = decodePolyline(leg.legGeometry.points);
			if (coordinates.length < 2) continue;

			features.push({
				type: "Feature",
				properties: {
					isWalk: !leg.transitLeg,
					color: gtfsColor(leg.route?.color, leg.mode),
				},
				geometry: { type: "LineString", coordinates },
			});

			// Boarding stops of transit legs, drawn as transfer markers.
			if (leg.transitLeg) {
				features.push({
					type: "Feature",
					properties: { kind: "transfer" },
					geometry: {
						type: "Point",
						coordinates: [leg.from.lon, leg.from.lat],
					},
				});
			}
		}

		return { type: "FeatureCollection", features };
	}, [itinerary]);

	if (!itinerary || featureCollection.features.length === 0) return null;

	return (
		<GeoJSONSource id="itinerary" data={featureCollection}>
			<Layer
				id="itinerary-casing"
				type="line"
				filter={["==", ["get", "isWalk"], false]}
				paint={{
					"line-color": "#ffffff",
					"line-width": 9,
					"line-opacity": 0.9,
				}}
				layout={{ "line-cap": "round", "line-join": "round" }}
			/>
			<Layer
				id="itinerary-transit"
				type="line"
				filter={["==", ["get", "isWalk"], false]}
				paint={{ "line-color": ["get", "color"], "line-width": 5.5 }}
				layout={{ "line-cap": "round", "line-join": "round" }}
			/>
			<Layer
				id="itinerary-walk"
				type="line"
				filter={["==", ["get", "isWalk"], true]}
				// Dasharray is in line-width units; with round caps this reads as dots.
				paint={{
					"line-color": "#64748b",
					"line-width": 4,
					"line-dasharray": [0.1, 1.8],
				}}
				layout={{ "line-cap": "round" }}
			/>
			<Layer
				id="itinerary-transfers"
				type="circle"
				filter={["==", ["geometry-type"], "Point"]}
				paint={{
					"circle-radius": 5,
					"circle-color": "#ffffff",
					"circle-stroke-width": 2.5,
					"circle-stroke-color": "#1e293b",
				}}
			/>
		</GeoJSONSource>
	);
}
