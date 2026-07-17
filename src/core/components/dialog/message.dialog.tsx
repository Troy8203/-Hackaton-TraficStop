import { Alert, cn } from "heroui-native";
import type { DialogPropsData } from "@/core/components/dialog/dialog.types";

export interface MessageDialogData {
	title?: string;
	description: string;
	status?: "default" | "accent" | "success" | "warning" | "danger";
}

export default function MessageDialog({
	data,
}: DialogPropsData<MessageDialogData>) {
	if (!data) return null;

	const status = data.status || "default";
	const hasTitle = !!data.title;

	return (
		<Alert
			status={status}
			className={cn("bg-backdrop shadow-none", !hasTitle && "items-center")}
		>
			<Alert.Indicator className={!hasTitle ? "pt-0" : ""} />
			<Alert.Content>
				{hasTitle && <Alert.Title>{data.title}</Alert.Title>}
				<Alert.Description>{data.description}</Alert.Description>
			</Alert.Content>
		</Alert>
	);
}
