import {
	Camera,
	type CameraRef,
	type LngLatBounds,
	LocationManager,
	Map as MapLibreMap,
	Marker,
	UserLocation,
} from "@maplibre/maplibre-react-native";
import { Button, Menu, Spinner, Typography } from "heroui-native";
import { useCallback, useEffect, useRef, useState } from "react";
import { View } from "react-native";
import { useDialogStore } from "@/core/components/dialog/dialog.store";
import { useDrawerStore } from "@/core/components/drawer/drawer.store";
import Icon from "@/core/components/icon";
import { Env } from "@/shared/config/env";
import { Dialogs } from "@/shared/constants/dialog.registry";
import { Drawers } from "@/shared/constants/drawer.registry";
import { Icons } from "@/shared/constants/icons/icons";
import { type Place, reversePlace } from "./geocoding";
import ItineraryLayer from "./itinerary.layer";
import { itineraryBounds } from "./otp-geometry";
import type { PlacePickerField } from "./place-picker.dialog";
import { selectSelectedItinerary, useRoutesStore } from "./routes.store";
import StopsLayer from "./stops.layer";
import TransitLinesLayer from "./transit-lines.layer";

const INITIAL_CENTER: [number, number] = [-68.1339538, -16.4954001];
const INITIAL_ZOOM = 14;
const LOCATE_ZOOM = 15;
const SELECT_ZOOM = 15;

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

export default function MapsView() {
	const cameraRef = useRef<CameraRef>(null);
	const [isLocating, setIsLocating] = useState(false);
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const {
		origin,
		destination,
		isPlanning,
		planTrip,
		setOrigin,
		setDestination,
		pickingField,
		setPickingField,
	} = useRoutesStore();
	const selectedItinerary = useRoutesStore(selectSelectedItinerary);
	const { openDialog } = useDialogStore();
	const { openDrawer } = useDrawerStore();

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

	const focusCamera = useCallback(
		(nextOrigin: Place | null, nextDestination: Place | null) => {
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
		},
		[],
	);

	useEffect(() => {
		focusCamera(origin, destination);
	}, [origin, destination, focusCamera]);

	useEffect(() => {
		if (!selectedItinerary) return;
		const bounds = itineraryBounds(selectedItinerary);
		if (bounds) {
			cameraRef.current?.fitBounds(bounds, {
				padding: { top: 140, left: 40, right: 40, bottom: 80 },
			});
		}
	}, [selectedItinerary]);

	const openItineraries = useCallback(() => {
		// No await: the drawer observes isPlanning/planError from the store.
		void planTrip();
		openDrawer(Drawers.ITINERARIES, {
			title: "Itinerarios",
			hideFooter: true,
			showCloseButton: true,
			snapPoints: ["60%"],
		});
	}, [planTrip, openDrawer]);

	// Plan automatically as soon as both ends are set; the store clears the
	// plan whenever either end changes, so this fires once per change.
	useEffect(() => {
		if (origin && destination) openItineraries();
	}, [origin, destination, openItineraries]);

	const handlePlanTrip = () => {
		setIsMenuOpen(false);
		openItineraries();
	};

	const handleMapPress = async (lngLat: [number, number]) => {
		const { pickingField: field } = useRoutesStore.getState();
		if (!field) return;
		setPickingField(null);

		const place: Place = (await reversePlace(lngLat).catch(() => null)) ?? {
			id: `m:${lngLat[0].toFixed(5)},${lngLat[1].toFixed(5)}`,
			label: `Punto (${lngLat[1].toFixed(5)}, ${lngLat[0].toFixed(5)})`,
			lngLat,
			source: "place",
		};

		if (field === "origin") {
			setOrigin(place);
		} else {
			setDestination(place);
		}
	};

	const openPlacePicker = (field: PlacePickerField) => {
		setIsMenuOpen(false);
		openDialog(Dialogs.PLACE_PICKER, {
			data: { field },
			title: field === "origin" ? "Origen" : "Destino",
			hideFooter: true,
			showCloseButton: true,
		});
	};

	return (
		<View className="flex-1 overflow-hidden rounded-t-2xl">
			<MapLibreMap
				style={{ flex: 1 }}
				mapStyle={Env.mapStyleUrl}
				onPress={(event) => {
					void handleMapPress(event.nativeEvent.lngLat);
				}}
			>
				<Camera
					ref={cameraRef}
					initialViewState={{ center: INITIAL_CENTER, zoom: INITIAL_ZOOM }}
				/>

				<UserLocation animated accuracy />

				<TransitLinesLayer dimmed={selectedItinerary !== null} />
				<StopsLayer />
				<ItineraryLayer />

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

			{pickingField && (
				<View className="absolute top-2 left-2 right-2 flex-row items-center gap-2 rounded-lg bg-surface p-3 shadow">
					<Icon icon={Icons.PIN_MAP} size={18} />
					<Typography type="body-sm" className="flex-1">
						Toca el mapa para elegir el{" "}
						{pickingField === "origin" ? "origen" : "destino"}
					</Typography>
					<Button
						size="sm"
						variant="ghost"
						onPress={() => setPickingField(null)}
					>
						<Typography type="body-sm">Cancelar</Typography>
					</Button>
				</View>
			)}

			<Menu
				className={pickingField ? "hidden" : "absolute top-2 left-2"}
				isOpen={isMenuOpen}
				onOpenChange={setIsMenuOpen}
			>
				<Menu.Trigger asChild>
					<Button className="bg-surface size-11" isIconOnly variant="secondary">
						<Icon icon={Icons.MENU} size={22} />
					</Button>
				</Menu.Trigger>
				<Menu.Portal>
					<Menu.Overlay />
					<Menu.Content
						presentation="popover"
						width={"full"}
						placement="bottom"
						avoidCollisions={true}
					>
						<Menu.Label>
							<Typography className="font-bold">Planea tu viaje</Typography>
						</Menu.Label>
						<Button
							className="w-full"
							variant="ghost"
							size="sm"
							onPress={() => openPlacePicker("origin")}
						>
							<Icon icon={Icons.LOCATE} />
							<Typography type="body" className="flex-1" truncate>
								{origin?.label ?? "Origen"}
							</Typography>
						</Button>
						<View className="w-full flex-row items-center pr-1">
							<Button
								className="flex-1"
								variant="ghost"
								size="sm"
								onPress={() => openPlacePicker("destination")}
							>
								<Icon icon={Icons.PIN_MAP} />
								<Typography type="body" className="flex-1" truncate>
									{destination?.label ?? "Destino"}
								</Typography>
							</Button>
							<Button
								variant="primary"
								isIconOnly
								size="sm"
								isDisabled={!origin || !destination || isPlanning}
								onPress={handlePlanTrip}
							>
								{isPlanning ? (
									<Spinner size="sm" />
								) : (
									<Icon className="text-accent-foreground" icon={Icons.CHECK} />
								)}
							</Button>
						</View>
					</Menu.Content>
				</Menu.Portal>
			</Menu>

			<Button
				isIconOnly
				isDisabled={isLocating}
				className="absolute bottom-6 right-2 bg-surface size-11"
				onPress={handleLocateMe}
			>
				<Icon icon={Icons.LOCATE} />
			</Button>
		</View>
	);
}
