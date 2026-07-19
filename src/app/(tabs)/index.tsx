import { router } from "expo-router";
import { Button, Typography } from "heroui-native";
import { Pressable, View } from "react-native";
import { useDialogStore } from "@/core/components/dialog/dialog.store";
import Icon from "@/core/components/icon";
import AppScreen from "@/core/components/layout/app-screen";
import { useUserName } from "@/feature/auth/use-user-name";
import type { PlacePickerField } from "@/feature/maps/place-picker.dialog";
import { useRoutesStore } from "@/feature/maps/routes.store";
import { Dialogs } from "@/shared/constants/dialog.registry";
import { Icons } from "@/shared/constants/icons/icons";
import { appRoutes } from "@/shared/routes";

function getGreeting(date = new Date()): string {
	const hour = date.getHours();
	if (hour >= 5 && hour < 12) return "Buenos días";
	if (hour < 19) return "Buenas tardes";
	return "Buenas noches";
}

export default function HomePage() {
	const userName = useUserName();
	const { origin, destination } = useRoutesStore();
	const { openDialog } = useDialogStore();

	const openPlacePicker = (field: PlacePickerField) => {
		router.push(appRoutes.tabs.maps);
		requestAnimationFrame(() => {
			openDialog(Dialogs.PLACE_PICKER, {
				data: { field },
				title: field === "origin" ? "Origen" : "Destino",
				hideFooter: true,
				showCloseButton: true,
			});
		});
	};

	return (
		<AppScreen
			title="Inicio"
			topContent={
				<View className="mx-4 mt-3 mb-1">
					<Typography type="body-sm" color="muted">
						{getGreeting()}
					</Typography>
					<Typography.Heading type="h1">
						{userName ? `Hola, ${userName}` : "Hola"}
					</Typography.Heading>
				</View>
			}
		>
			<View className="gap-5">
				<Pressable
					accessibilityRole="button"
					accessibilityLabel="Buscar destino"
					onPress={() => openPlacePicker("destination")}
					className="gap-3 rounded-2xl bg-accent px-4 py-5 shadow-md active:opacity-80"
				>
					<View className="gap-1">
						<Typography.Heading type="h2" className="text-accent-foreground">
							¿A dónde vas?
						</Typography.Heading>
						<Typography
							type="body-sm"
							className="text-accent-foreground opacity-80"
						>
							Planifica tu viaje en transporte público
						</Typography>
					</View>
					<View className="flex-row items-center gap-2 rounded-xl bg-surface px-3 py-2.5">
						<Icon icon={Icons.SEARCH} size={18} className="text-muted" />
						<Typography type="body" color="muted">
							Busca tu destino...
						</Typography>
					</View>
				</Pressable>

				{destination && (
					<View className="gap-2 rounded-xl bg-surface px-3.5 py-3 shadow-md">
						<Typography type="body-sm" color="muted">
							Tu viaje
						</Typography>
						<View className="flex-row items-center gap-2">
							<Icon icon={Icons.LOCATE} size={16} className="text-muted" />
							<Typography type="body" className="flex-1" truncate>
								{origin?.label ?? "Origen sin definir"}
							</Typography>
						</View>
						<View className="flex-row items-center gap-2">
							<Icon icon={Icons.PIN_MAP} size={16} className="text-muted" />
							<Typography type="body" className="flex-1" truncate>
								{destination.label}
							</Typography>
						</View>
						<Button
							size="sm"
							className="mt-1"
							onPress={() => router.push(appRoutes.tabs.maps)}
						>
							Ver en el mapa
						</Button>
					</View>
				)}

				<View className="gap-3">
					<Typography type="body" className="font-semibold">
						Accesos rápidos
					</Typography>
					<View className="flex-row gap-3">
						<Pressable
							accessibilityRole="button"
							accessibilityLabel="Mapa"
							onPress={() => router.push(appRoutes.tabs.maps)}
							className="flex-1 items-start gap-2 rounded-xl bg-surface px-3.5 py-3 shadow-md active:opacity-70"
						>
							<Icon icon={Icons.MAP} size={24} />
							<View>
								<Typography type="body">Mapa</Typography>
								<Typography type="body-xs" color="muted">
									Explora rutas y paradas
								</Typography>
							</View>
						</Pressable>
						<Pressable
							accessibilityRole="button"
							accessibilityLabel="Elegir origen"
							onPress={() => openPlacePicker("origin")}
							className="flex-1 items-start gap-2 rounded-xl bg-surface px-3.5 py-3 shadow-md active:opacity-70"
						>
							<Icon icon={Icons.LOCATE} size={24} />
							<View>
								<Typography type="body">Elegir origen</Typography>
								<Typography type="body-xs" color="muted">
									Define tu punto de partida
								</Typography>
							</View>
						</Pressable>
					</View>
				</View>
			</View>
		</AppScreen>
	);
}
