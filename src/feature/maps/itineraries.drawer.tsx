import { Chip, Spinner, Typography } from "heroui-native";
import { Fragment, useMemo } from "react";
import { Pressable, ScrollView, View } from "react-native";
import type { DrawerPropsData } from "@/core/components/drawer/drawer.types";
import Icon from "@/core/components/icon";
import { Icons } from "@/shared/constants/icons/icons";
import {
	formatDuration,
	formatFare,
	formatTime,
	formatWalkDistance,
	itineraryFare,
	legLabel,
} from "./itinerary.utils";
import type { OtpItinerary, OtpLeg } from "./otp.queries";
import { gtfsColor } from "./otp-geometry";
import { useRoutesStore } from "./routes.store";

const MODE_ICONS: Record<string, string> = {
	WALK: Icons.WALK,
	BUS: Icons.BUS,
	GONDOLA: Icons.GONDOLA,
};

function LegChip({ leg }: { leg: OtpLeg }) {
	if (!leg.transitLeg) {
		return <Icon icon={MODE_ICONS[leg.mode] ?? Icons.WALK} size={16} />;
	}

	return (
		<View
			className="flex-row items-center gap-1 rounded-md px-1.5 py-0.5"
			style={{ backgroundColor: gtfsColor(leg.route?.color, leg.mode) }}
		>
			<Icon
				className="text-white"
				icon={MODE_ICONS[leg.mode] ?? Icons.BUS}
				size={14}
			/>
			<Typography type="body-xs" className="font-bold text-white">
				{legLabel(leg)}
			</Typography>
		</View>
	);
}

function ItineraryItem({
	itinerary,
	badge,
	onSelect,
}: {
	itinerary: OtpItinerary;
	badge: string | null;
	onSelect: () => void;
}) {
	const legs = itinerary.legs.filter((leg): leg is OtpLeg => leg !== null);
	const fare = itineraryFare(itinerary);

	return (
		<Pressable
			onPress={onSelect}
			className="gap-2 rounded-lg px-3 py-3 active:bg-surface"
		>
			<View className="flex-row items-center gap-2">
				<Icon icon={Icons.CLOCK} size={16} />
				<Typography type="body" className="flex-1 font-bold">
					{formatTime(itinerary.startTime)} – {formatTime(itinerary.endTime)}
				</Typography>
				{badge && (
					<Chip size="sm" variant="secondary">
						<Chip.Label>{badge}</Chip.Label>
					</Chip>
				)}
				<Typography type="body-sm" color="muted">
					{formatDuration(itinerary.duration)}
				</Typography>
			</View>

			<View className="flex-row flex-wrap items-center gap-1">
				{legs.map((leg, index) => (
					<Fragment key={`${leg.mode}-${leg.startTime}`}>
						{index > 0 && <Icon icon={Icons.ARROW_RIGHT} size={12} />}
						<LegChip leg={leg} />
					</Fragment>
				))}
			</View>

			<Typography type="body-xs" color="muted">
				{fare ? formatFare(fare) : "Costo —"} ·{" "}
				{formatWalkDistance(itinerary.walkDistance)} a pie ·{" "}
				{itinerary.numberOfTransfers === 0
					? "sin transbordos"
					: `${itinerary.numberOfTransfers} transbordo${itinerary.numberOfTransfers > 1 ? "s" : ""}`}
			</Typography>
		</Pressable>
	);
}

export default function ItinerariesDrawer({ onClose }: DrawerPropsData) {
	const { itineraries, isPlanning, planError, selectItinerary } =
		useRoutesStore();

	const badges = useMemo(() => {
		const result = new Map<number, string>();
		if (itineraries.length < 2) return result;

		let fastest = 0;
		for (let i = 1; i < itineraries.length; i++) {
			if (itineraries[i].duration < itineraries[fastest].duration) fastest = i;
		}
		result.set(fastest, "Más rápido");

		let cheapest: number | null = null;
		let cheapestAmount = Number.POSITIVE_INFINITY;
		for (let i = 0; i < itineraries.length; i++) {
			const fare = itineraryFare(itineraries[i]);
			if (fare && fare.amount < cheapestAmount) {
				cheapestAmount = fare.amount;
				cheapest = i;
			}
		}
		if (cheapest !== null && !result.has(cheapest)) {
			result.set(cheapest, "Más barato");
		}

		return result;
	}, [itineraries]);

	if (isPlanning) {
		return (
			<View className="items-center py-10">
				<Spinner />
				<Typography type="body-sm" color="muted" className="mt-3">
					Buscando rutas...
				</Typography>
			</View>
		);
	}

	if (planError) {
		return (
			<View className="items-center gap-2 py-10">
				<Icon icon={Icons.WARNING} size={28} />
				<Typography type="body" color="muted" className="text-center">
					{planError}
				</Typography>
			</View>
		);
	}

	return (
		<ScrollView className="max-h-96" showsVerticalScrollIndicator={false}>
			{itineraries.map((itinerary, index) => (
				<ItineraryItem
					key={`${itinerary.startTime}-${itinerary.endTime}-${itinerary.walkDistance}-${itinerary.numberOfTransfers}`}
					itinerary={itinerary}
					badge={badges.get(index) ?? null}
					onSelect={() => {
						selectItinerary(index);
						onClose();
					}}
				/>
			))}
		</ScrollView>
	);
}
