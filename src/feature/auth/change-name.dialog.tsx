import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "heroui-native";
import { useForm } from "react-hook-form";
import { View } from "react-native";
import type { DialogPropsData } from "@/core/components/dialog/dialog.types";
import { InputBaseForm } from "@/core/components/form/input-form";
import { type ChangeNameSchema, changeNameSchema } from "./auth.schema";
import { saveUserName } from "./use-user-name";

export interface ChangeNameData {
	currentName: string | null;
}

export default function ChangeNameDialog({
	data,
	onClose,
}: DialogPropsData<ChangeNameData>) {
	const { control, handleSubmit } = useForm<ChangeNameSchema>({
		resolver: zodResolver(changeNameSchema),
		defaultValues: {
			userName: data?.currentName ?? "",
		},
	});

	const handleSave = async (values: ChangeNameSchema) => {
		await saveUserName(values.userName);
		onClose();
	};

	return (
		<View className="gap-4">
			<InputBaseForm
				control={control}
				name="userName"
				label="Nombre"
				placeholder="Escribe tu nombre"
				autoCapitalize="words"
				isRequired
			/>
			<Button onPress={handleSubmit(handleSave)}>Guardar</Button>
		</View>
	);
}
