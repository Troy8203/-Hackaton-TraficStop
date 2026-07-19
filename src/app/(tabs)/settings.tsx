import AsyncStorage from "@react-native-async-storage/async-storage";
import Constants from "expo-constants";
import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { cn, Typography } from "heroui-native";
import { Pressable, View } from "react-native";
import { useDialogStore } from "@/core/components/dialog/dialog.store";
import type { MessageDialogData } from "@/core/components/dialog/message.dialog";
import Icon from "@/core/components/icon";
import AppScreen from "@/core/components/layout/app-screen";
import { useTheme } from "@/core/components/theme-provider";
import type { ChangeNameData } from "@/feature/auth/change-name.dialog";
import { useUserName } from "@/feature/auth/use-user-name";
import { useRoutesStore } from "@/feature/maps/routes.store";
import { Dialogs } from "@/shared/constants/dialog.registry";
import { Icons } from "@/shared/constants/icons/icons";
import { appRoutes } from "@/shared/routes";

const THEME_OPTIONS = [
	{ value: "light", label: "Claro" },
	{ value: "dark", label: "Oscuro" },
	{ value: "system", label: "Sistema" },
] as const;

const APP_VERSION = Constants.expoConfig?.version ?? "1.0.0";

export default function SettingsPage() {
	const userName = useUserName();
	const { theme, setTheme } = useTheme();
	const { openDialog } = useDialogStore();
	const clearRoutes = useRoutesStore((state) => state.clearRoutes);

	const handleChangeName = () => {
		openDialog<ChangeNameData>(Dialogs.CHANGE_NAME, {
			data: { currentName: userName },
			title: "Cambiar nombre",
			hideFooter: true,
			showCloseButton: true,
		});
	};

	const handleLogout = async () => {
		await AsyncStorage.multiRemove(["userName", "userAge"]);
		await SecureStore.deleteItemAsync("accessToken");
		clearRoutes();
		router.replace(appRoutes.auth.root);
	};

	const handleCleanData = () => {
		openDialog<MessageDialogData>(Dialogs.MESSAGE, {
			data: {
				title: "Limpiar datos",
				description:
					"Se borrarán tus datos guardados y se cerrará la sesión. ¿Continuar?",
				status: "warning",
			},
			onConfirm: () => void handleLogout(),
			confirmButtonText: "Cerrar sesión",
		});
	};

	return (
		<AppScreen title="Ajustes">
			<View className="gap-5">
				<View className="gap-3">
					<Typography type="body" className="font-semibold">
						Cuenta
					</Typography>
					<Pressable
						accessibilityRole="button"
						accessibilityLabel="Cambiar nombre"
						onPress={handleChangeName}
						className="flex-row items-center gap-3 rounded-xl bg-surface px-3.5 py-3 shadow-md active:opacity-70"
					>
						<View className="flex-1">
							<Typography type="body">Cambiar nombre</Typography>
							<Typography type="body-sm" color="muted">
								{userName ?? "Sin nombre"}
							</Typography>
						</View>
						<Icon icon={Icons.ARROW_RIGHT} size={20} className="text-muted" />
					</Pressable>
				</View>

				<View className="gap-3">
					<Typography type="body" className="font-semibold">
						Apariencia
					</Typography>
					<View className="flex-row gap-3">
						{THEME_OPTIONS.map((option) => {
							const isSelected = theme === option.value;
							return (
								<Pressable
									key={option.value}
									accessibilityRole="button"
									accessibilityLabel={`Tema ${option.label}`}
									onPress={() => setTheme(option.value)}
									className={cn(
										"flex-1 items-center rounded-xl px-3 py-2.5 active:opacity-70",
										isSelected ? "bg-accent" : "bg-surface shadow-md",
									)}
								>
									<Typography
										type="body-sm"
										className={cn(isSelected && "text-accent-foreground")}
									>
										{option.label}
									</Typography>
								</Pressable>
							);
						})}
					</View>
				</View>

				<View className="gap-3">
					<Typography type="body" className="font-semibold">
						Datos
					</Typography>
					<Pressable
						accessibilityRole="button"
						accessibilityLabel="Limpiar datos"
						onPress={handleCleanData}
						className="flex-row items-center gap-3 rounded-xl bg-surface px-3.5 py-3 shadow-md active:opacity-70"
					>
						<Icon icon={Icons.ERROR} size={20} className="text-danger" />
						<View className="flex-1">
							<Typography type="body" className="text-danger">
								Limpiar datos
							</Typography>
							<Typography type="body-sm" color="muted">
								Borra tus datos y cierra la sesión
							</Typography>
						</View>
					</Pressable>
				</View>

				<View className="items-center gap-0.5 pt-4">
					<Typography type="body-xs" color="muted">
						Versión {APP_VERSION}
					</Typography>
					<Typography type="body-xs" color="muted">
						Develop by @roy_ssh
					</Typography>
				</View>
			</View>
		</AppScreen>
	);
}
