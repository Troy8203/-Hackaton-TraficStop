import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { Button } from "heroui-native";
import { useForm } from "react-hook-form";
import { View } from "react-native";
import { InputBaseForm } from "@/core/components/form/input-form";
import {
	type UserNameSchema,
	userNameSchema,
} from "@/feature/auth/auth.schema";
import { saveUserName } from "@/feature/auth/use-user-name";
import { appRoutes } from "@/shared/routes";

export default function UserNameForm() {
	const { control, handleSubmit } = useForm<UserNameSchema>({
		resolver: zodResolver(userNameSchema),
		defaultValues: {
			userName: "",
		},
	});

	const handleStart = async (data: UserNameSchema) => {
		await saveUserName(data.userName);
		// Local session flag only — there is no backend account.
		await SecureStore.setItemAsync("accessToken", "local-session");
		router.replace(appRoutes.tabs.root);
	};

	return (
		<View className="w-full gap-2">
			<InputBaseForm
				control={control}
				name="userName"
				label="Nombre"
				placeholder="Escribe tu nombre"
				autoCapitalize="words"
				isRequired
			/>
			<Button
				className="mt-2"
				onPress={handleSubmit(handleStart)}
				variant="primary"
			>
				Comenzar
			</Button>
		</View>
	);
}
