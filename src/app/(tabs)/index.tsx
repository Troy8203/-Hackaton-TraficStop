import AppScreen from "@/core/components/layout/app-screen";
import HomeView from "@/feature/home/home.view";

export default function Page() {
	return (
		<AppScreen
			isStatic
			title="home"
			hideHeader
		>
			<HomeView />
		</AppScreen>
	);
}