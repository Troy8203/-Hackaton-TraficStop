import { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import {
	Input,
	Select,
	Spinner,
	Typography,
	useBottomSheetAwareHandlers,
} from "heroui-native";
import { useRef, useState } from "react";
import { Pressable, View } from "react-native";
import type { Place } from "./geocoding";
import { usePlaceSearch } from "./use-place-search";

type Props = {
	placeholder: string;
	dotClassName: string;
	selected: Place | null;
	bias: [number, number];
	onSelect: (place: Place) => void;
};

type SearchBodyProps = {
	query: string;
	setQuery: (value: string) => void;
	results: Place[];
	isLoading: boolean;
};

function SearchBody({ query, setQuery, results, isLoading }: SearchBodyProps) {
	const { onFocus, onBlur } = useBottomSheetAwareHandlers();

	console.log("[search] results render:", results.length);

	return (
		<View className="flex-1 gap-3">
			<Input
				autoFocus
				placeholder="Buscar dirección..."
				value={query}
				onChangeText={setQuery}
				onFocus={onFocus}
				onBlur={onBlur}
			/>

			<BottomSheetScrollView
				keyboardShouldPersistTaps="handled"
				className="flex-1"
			>
				{isLoading && (
					<View className="items-center py-6">
						<Spinner size="sm" />
					</View>
				)}

				{!isLoading && results.length === 0 && query.trim().length >= 3 && (
					<Typography
						type="body-sm"
						color="muted"
						align="center"
						className="py-6"
					>
						Sin resultados
					</Typography>
				)}

				{!isLoading &&
					results.map((place) => (
						<Select.Item
							key={place.id}
							value={place.id}
							label={place.label}
							className="py-3"
						>
							<View className="size-6 items-center justify-center">
								<Typography type="body-xs">
									{place.source === "stop" ? "🚏" : "📍"}
								</Typography>
							</View>
							<View className="flex-1">
								<Select.ItemLabel />
								{place.sublabel && (
									<Select.ItemDescription>
										{place.sublabel}
									</Select.ItemDescription>
								)}
							</View>
							<Select.ItemIndicator />
						</Select.Item>
					))}
			</BottomSheetScrollView>
		</View>
	);
}

export default function PlaceSearchSelect({
	placeholder,
	dotClassName,
	selected,
	bias,
	onSelect,
}: Props) {
	const [isOpen, setIsOpen] = useState(false);
	const { query, setQuery, results, isLoading, clear } = usePlaceSearch(bias);

	// The Select closes the sheet BEFORE firing onValueChange; closing runs
	// clear() which empties `results`, so the lookup must survive that — keep
	// every place ever listed in a ref keyed by id.
	const seenPlacesRef = useRef(new Map<string, Place>());
	for (const place of results) {
		seenPlacesRef.current.set(place.id, place);
	}

	const handleOpenChange = (open: boolean) => {
		setIsOpen(open);
		if (!open) clear();
	};

	const handleValueChange = (
		option: { value: string; label: string } | undefined,
	) => {
		if (!option) return;

		const place = seenPlacesRef.current.get(option.value);
		console.log("[search] selected:", option, place);
		if (!place) return;

		onSelect(place);
		setIsOpen(false);
		clear();
	};

	return (
		<Select
			isOpen={isOpen}
			onOpenChange={handleOpenChange}
			value={
				selected ? { value: selected.id, label: selected.label } : undefined
			}
			onValueChange={handleValueChange}
			presentation="bottom-sheet"
		>
			<Select.Trigger variant="unstyled" asChild>
				<Pressable className="flex-row items-center gap-2.5 rounded-xl bg-surface px-3.5 py-3 shadow-md">
					<View className={`size-2.5 rounded-full ${dotClassName}`} />
					<Select.Value placeholder={placeholder} className="flex-1" />
				</Pressable>
			</Select.Trigger>

			<Select.Portal>
				<Select.Overlay />
				<Select.Content
					presentation="bottom-sheet"
					snapPoints={["70%"]}
					enableDynamicSizing={false}
					enableOverDrag={false}
					keyboardBehavior="extend"
					contentContainerClassName="h-full"
				>
					<Select.ListLabel className="mb-3">{placeholder}</Select.ListLabel>
					<SearchBody
						query={query}
						setQuery={setQuery}
						results={results}
						isLoading={isLoading}
					/>
				</Select.Content>
			</Select.Portal>
		</Select>
	);
}
