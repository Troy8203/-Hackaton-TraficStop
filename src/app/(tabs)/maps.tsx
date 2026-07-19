import AppScreen from "@/core/components/layout/app-screen";
import MapsView from "@/feature/maps/maps.view";

export default function MapsPage() {
	return (
		<AppScreen isStatic title="Maps" hideHeader
			classNames={{
				content: "m-0",
			}}
		>
			<MapsView />
		</AppScreen>
	);
}