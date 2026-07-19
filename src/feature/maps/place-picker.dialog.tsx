import { Button, SearchField, Spinner, Typography } from "heroui-native";
import { useEffect, useRef } from "react";
import { Keyboard, Pressable, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import type { DialogPropsData } from "@/core/components/dialog/dialog.types";
import Icon from "@/core/components/icon";
import { Icons } from "@/shared/constants/icons/icons";
import type { Place } from "./geocoding";
import { useRoutesStore } from "./routes.store";
import { usePlaceSearch } from "./use-place-search";

const DEFAULT_BIAS: [number, number] = [-68.1339538, -16.4954001];
const MIN_QUERY_LENGTH = 3;

export type PlacePickerField = "origin" | "destination";

export interface PlacePickerData {
	field: PlacePickerField;
}

export default function PlacePickerDialog({
	data,
	onClose,
}: DialogPropsData<PlacePickerData>) {
	const field = data?.field ?? "destination";
	const { origin, destination, setOrigin, setDestination, setPickingField } =
		useRoutesStore();
	const current = field === "origin" ? origin : destination;

	const bias =
		current?.lngLat ?? origin?.lngLat ?? destination?.lngLat ?? DEFAULT_BIAS;
	const { query, setQuery, results, isLoading } = usePlaceSearch(bias);

	// Dismiss the keyboard when the dialog closes (the global dialog unmounts
	// this component on close).
	useEffect(() => {
		return () => {
			Keyboard.dismiss();
		};
	}, []);

	const prefilled = useRef(false);
	useEffect(() => {
		if (!prefilled.current && current) {
			prefilled.current = true;
			setQuery(current.label);
		}
	}, [current, setQuery]);

	const handleSelect = (place: Place) => {
		if (field === "origin") {
			setOrigin(place);
		} else {
			setDestination(place);
		}
		onClose();
	};

	const showEmptyHint = !isLoading && results.length === 0;

	// Switches the map into pick-on-tap mode for this field.
	const handlePickOnMap = () => {
		setPickingField(field);
		onClose();
	};

	return (
		<View className="gap-3">
			<View className="flex-row items-center gap-2">
				<SearchField className="flex-1" value={query} onChange={setQuery}>
					<SearchField.Group>
						<SearchField.SearchIcon />
						<SearchField.Input
							placeholder={
								field === "origin" ? "Buscar origen" : "Buscar destino"
							}
						/>
						<SearchField.ClearButton />
					</SearchField.Group>
				</SearchField>
				<Button isIconOnly variant="secondary" onPress={handlePickOnMap}>
					<Icon icon={Icons.MAP} size={18} />
				</Button>
			</View>

			{current && (
				<View className="flex-row items-center gap-3 rounded-lg bg-surface px-3 py-2">
					<Icon
						icon={field === "origin" ? Icons.LOCATE : Icons.PIN_MAP}
						size={18}
					/>
					<View className="flex-1">
						<Typography type="body">{current.label}</Typography>
						{current.sublabel && (
							<Typography type="body-xs" color="muted">
								{current.sublabel}
							</Typography>
						)}
					</View>
					<Icon icon={Icons.CHECK} size={18} />
				</View>
			)}

			<ScrollView
				className="max-h-80"
				keyboardShouldPersistTaps="handled"
				showsVerticalScrollIndicator={false}
			>
				{isLoading && (
					<View className="items-center py-6">
						<Spinner />
					</View>
				)}

				{showEmptyHint && (
					<Typography type="body-sm" color="muted" className="py-6 text-center">
						{query.trim().length < MIN_QUERY_LENGTH
							? "Escribe al menos 3 letras para buscar"
							: "Sin resultados"}
					</Typography>
				)}

				{!isLoading &&
					results.map((place) => (
						<Pressable
							key={place.id}
							onPress={() => handleSelect(place)}
							className="flex-row items-center gap-3 rounded-lg px-3 py-3 active:bg-surface"
						>
							<Icon
								icon={place.source === "stop" ? Icons.PIN_MAP : Icons.MAP}
								size={18}
							/>
							<View className="flex-1">
								<Typography type="body">{place.label}</Typography>
								{place.sublabel && (
									<Typography type="body-xs" color="muted">
										{place.sublabel}
									</Typography>
								)}
							</View>
							{place.id === current?.id && (
								<Icon icon={Icons.CHECK} size={18} />
							)}
						</Pressable>
					))}
			</ScrollView>
		</View>
	);
}
