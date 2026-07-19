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
				animation: 'fade',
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
					title: "Inicio",
					tabBarIcon: ({ color }) => (
						<Icon icon={Icons.HOME} style={{ color }} />
					),
				}}
			/>
			<Tabs.Screen
				name="maps"
				options={{
					title: "Mapa",
					tabBarIcon: ({ color }) => (
						<Icon icon={Icons.MAP} style={{ color }} />
					),
				}}
			/>
			<Tabs.Screen
				name="settings"
				options={{
					title: "Ajustes",
					tabBarIcon: ({ color }) => (
						<Icon icon={Icons.SETTINGS} style={{ color }} />
					),
				}}
			/>
		</Tabs>
	);
}
