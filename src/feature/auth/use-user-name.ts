import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

export function useUserName() {
	const [userName, setUserName] = useState<string | null>(null);

	useFocusEffect(
		useCallback(() => {
			AsyncStorage.getItem("userName")
				.then(setUserName)
				.catch(() => setUserName(null));
		}, []),
	);

	return userName;
}
