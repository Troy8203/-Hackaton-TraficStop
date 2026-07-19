import { useFonts } from "expo-font";
import { Slot } from "expo-router";
import type { JSX } from "react";

import "../global.css";
import Provider from "@/core/components/provider";

export default function RootLayout(): JSX.Element | null {
	const [fontsLoaded] = useFonts({
		Vercetti: require("../../assets/fonts/Vercetti.ttf"),
	});

	if (!fontsLoaded) return null;

	return (
		<Provider>
			<Slot />
		</Provider>
	);
}
