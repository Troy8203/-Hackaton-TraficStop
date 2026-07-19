import {
	Camera,
	type CameraRef,
	type LngLatBounds,
	LocationManager,
	Map as MapLibreMap,
	Marker,
	UserLocation,
} from "@maplibre/maplibre-react-native";
import { useRef, useState } from "react";
import { ActivityIndicator, Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Icon from "@/core/components/icon";
import { Icons } from "@/shared/constants/icons/icons";
import type { Place } from "./geocoding";
import PlaceSearchSelect from "./place-search-select";

const MAP_STYLE = "https://tiles.openfreemap.org/styles/positron";
const INITIAL_CENTER: [number, number] = [-68.1339538, -16.4954001];
const INITIAL_ZOOM = 14;
const LOCATE_ZOOM = 15;
const SELECT_ZOOM = 15;
const LOCATE_ICON_COLOR = "#ff3b30";

function boundsOf(a: [number, number], b: [number, number]): LngLatBounds {
	const [lonA, latA] = a;
	const [lonB, latB] = b;
	return [
		Math.min(lonA, lonB),
		Math.min(latA, latB),
		Math.max(lonA, lonB),
		Math.max(latA, latB),
	];
}

export default function HomeView() {
	const insets = useSafeAreaInsets();
	const cameraRef = useRef<CameraRef>(null);
	const [isLocating, setIsLocating] = useState(false);
	const [origin, setOrigin] = useState<Place | null>(null);
	const [destination, setDestination] = useState<Place | null>(null);

	const handleLocateMe = async () => {
		if (isLocating) return;

		setIsLocating(true);
		try {
			const granted = await LocationManager.requestPermissions();
			if (!granted) return;

			const position = await LocationManager.getCurrentPosition();
			if (!position) return;

			cameraRef.current?.flyTo({
				center: [position.coords.longitude, position.coords.latitude],
				zoom: LOCATE_ZOOM,
				duration: 1200,
			});
		} finally {
			setIsLocating(false);
		}
	};

	const focusCamera = (
		nextOrigin: Place | null,
		nextDestination: Place | null,
	) => {
		if (nextOrigin && nextDestination) {
			cameraRef.current?.fitBounds(
				boundsOf(nextOrigin.lngLat, nextDestination.lngLat),
				{ padding: { top: 140, left: 40, right: 40, bottom: 80 } },
			);
			return;
		}

		const single = nextOrigin ?? nextDestination;
		if (single) {
			cameraRef.current?.flyTo({
				center: single.lngLat,
				zoom: SELECT_ZOOM,
				duration: 1000,
			});
		}
	};

	const handleSelectOrigin = (place: Place) => {
		setOrigin(place);
		focusCamera(place, destination);
	};

	const handleSelectDestination = (place: Place) => {
		setDestination(place);
		focusCamera(origin, place);
	};

	return (
		<View className="flex-1 -mx-4 overflow-hidden">
			<MapLibreMap style={{ flex: 1 }} mapStyle={MAP_STYLE}>
				<Camera
					ref={cameraRef}
					initialViewState={{ center: INITIAL_CENTER, zoom: INITIAL_ZOOM }}
				/>

				<UserLocation animated accuracy />

				{origin && (
					<Marker lngLat={origin.lngLat}>
						<View className="size-6 rounded-full border-2 border-white bg-green-500 shadow" />
					</Marker>
				)}

				{destination && (
					<Marker lngLat={destination.lngLat}>
						<View className="size-6 rounded-full border-2 border-white bg-red-500 shadow" />
					</Marker>
				)}
			</MapLibreMap>

			<View
				className="absolute left-4 right-4 gap-2"
				style={{ top: insets.top + 8 }}
			>
				<PlaceSearchSelect
					placeholder="Punto de partida"
					dotClassName="bg-green-500"
					selected={origin}
					bias={origin?.lngLat ?? INITIAL_CENTER}
					onSelect={handleSelectOrigin}
				/>
				<PlaceSearchSelect
					placeholder="Punto de llegada"
					dotClassName="bg-red-500"
					selected={destination}
					bias={destination?.lngLat ?? origin?.lngLat ?? INITIAL_CENTER}
					onSelect={handleSelectDestination}
				/>
			</View>

			<Pressable
				accessibilityRole="button"
				accessibilityLabel="Ir a mi ubicación actual"
				onPress={handleLocateMe}
				className="absolute right-4 size-12 items-center justify-center rounded-full bg-surface shadow-lg active:opacity-70"
				style={{ bottom: insets.bottom + 16 }}
			>
				{isLocating ? (
					<ActivityIndicator size="small" color={LOCATE_ICON_COLOR} />
				) : (
					<Icon icon={Icons.LOCATE} size={22} color={LOCATE_ICON_COLOR} />
				)}
			</Pressable>
		</View>
	);
}
