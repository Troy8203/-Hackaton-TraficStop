import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";
import { useEffect, useState } from "react";
import { appRoutes, type AppRoutePath } from "@/shared/routes";

export function useInitialRoute() {
	const [route, setRoute] = useState<AppRoutePath | undefined>();
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		const determineRoute = async () => {
			const introCompleted = await AsyncStorage.getItem("introCompleted").catch(
				(err) => {
					console.error("Error leyendo AsyncStorage:", err);
					return null;
				},
			);

			if (!introCompleted) {
				setRoute(appRoutes.onboarding.intro);
				setIsLoading(false);
				return;
			}

			const token = await SecureStore.getItemAsync("accessToken").catch(
				(err) => {
					console.error("Error leyendo SecureStore:", err);
					return null;
				},
			);

			setRoute(token ? appRoutes.tabs.root : appRoutes.auth.root);
			setIsLoading(false);
		};

		determineRoute();
	}, []);

	return { route, isLoading };
}
