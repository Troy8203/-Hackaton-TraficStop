import { ApolloProvider } from "@apollo/client/react";
import { HeroUINativeProvider } from "heroui-native";
import type React from "react";
import { View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ThemeProvider } from "@/core/components/theme-provider";
import { apolloClient } from "@/core/graphql/apollo.client";
import GlobalDialog from "./dialog/global-dialog";
import GlobalDrawer from "./drawer/global-drawer";

export default function Provider({ children }: { children: React.ReactNode }) {
	const insets = useSafeAreaInsets();

	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<ApolloProvider client={apolloClient}>
				<ThemeProvider>
					<HeroUINativeProvider>
						<GlobalDialog />
						<GlobalDrawer />
						<View
							className="flex-1 bg-background"
							style={{ paddingTop: insets.top }}
						>
							{children}
						</View>
					</HeroUINativeProvider>
				</ThemeProvider>
			</ApolloProvider>
		</GestureHandlerRootView>
	);
}
