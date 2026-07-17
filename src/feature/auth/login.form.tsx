import { zodResolver } from "@hookform/resolvers/zod";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { Button } from "heroui-native";
import { useForm } from "react-hook-form";
import { View } from "react-native";
import { InputBaseForm } from "@/core/components/form/input-form";
import { type LoginFormSchema, loginSchema } from "@/feature/auth/auth.schema";
import { appRoutes } from "@/shared/routes";

export default function LoginForm() {
	const { control, handleSubmit } = useForm<LoginFormSchema>({
		resolver: zodResolver(loginSchema),
		defaultValues: {
			userName: "",
			userAge: "",
		},
	});

	const handleLogin = async (data: LoginFormSchema) => {
		await AsyncStorage.setItem("userName", data.userName);
		await AsyncStorage.setItem("userAge", data.userAge);

		//TODO: replace with actual token
		await SecureStore.setItemAsync("accessToken", "fake-token-123");
		router.replace(appRoutes.tabs.root);
	};
	return (
		<View className="w-full max-w-xs">
			<InputBaseForm
				control={control}
				name="userName"
				label="User Name"
				placeholder="Enter your name"
				autoCapitalize="words"
				isRequired
			/>

			<InputBaseForm
				control={control}
				name="userAge"
				label="Age"
				placeholder="Enter your age"
				keyboardType="numeric"
				isRequired
			/>

			<Button
				className="mt-2"
				onPress={handleSubmit(handleLogin)}
				variant="primary"
			>
				Login
			</Button>
		</View>
	);
}
