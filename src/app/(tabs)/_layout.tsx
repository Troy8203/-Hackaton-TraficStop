import { Tabs } from "expo-router";
import type { JSX } from "react/jsx-runtime";
import { useCSSVariable } from "uniwind";
import Icon from "@/core/components/icon";
import { Icons } from "@/shared/constants/icons/icons";

export default function TabsLayout(): JSX.Element {
	const activeColor = useCSSVariable("--accent") as string;
	const inactiveColor = useCSSVariable("--muted") as string;
	const backgroundColor = useCSSVariable("--surface") as string;
	const borderTopColor = useCSSVariable("--border") as string;

	return (
		<Tabs
			screenOptions={{
				headerShown: false,
				tabBarActiveTintColor: activeColor,
				tabBarInactiveTintColor: inactiveColor,
				tabBarStyle: {
					backgroundColor: backgroundColor,
					borderTopColor: borderTopColor,
				},
			}}
		>
			<Tabs.Screen
				name="index"
				options={{
					title: "Home",
					tabBarIcon: ({ color }) => (
						<Icon icon={Icons.HOME} style={{ color }} />
					),
				}}
			/>
			<Tabs.Screen
				name="search"
				options={{
					title: "Search",
					tabBarIcon: ({ color }) => (
						<Icon icon={Icons.SEARCH} style={{ color }} />
					),
				}}
			/>
			<Tabs.Screen
				name="settings"
				options={{
					title: "Settings",
					tabBarIcon: ({ color }) => (
						<Icon icon={Icons.SETTINGS} style={{ color }} />
					),
				}}
			/>
		</Tabs>
	);
}
