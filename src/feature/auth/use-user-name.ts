import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";
import { useCallback } from "react";
import { create } from "zustand";

const useUserNameStore = create<{ userName: string | null }>(() => ({
	userName: null,
}));

export function useUserName() {
	const userName = useUserNameStore((state) => state.userName);

	useFocusEffect(
		useCallback(() => {
			AsyncStorage.getItem("userName")
				.then((name) => useUserNameStore.setState({ userName: name }))
				.catch(() => useUserNameStore.setState({ userName: null }));
		}, []),
	);

	return userName;
}

export async function saveUserName(userName: string) {
	await AsyncStorage.setItem("userName", userName);
	useUserNameStore.setState({ userName });
}
