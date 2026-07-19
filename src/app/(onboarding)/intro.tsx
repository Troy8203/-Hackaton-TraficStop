import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { Button, Typography } from "heroui-native";
import { View } from "react-native";
import Icon from "@/core/components/icon";
import AppScreen from "@/core/components/layout/app-screen";
import { Icons } from "@/shared/constants/icons/icons";
import { appRoutes } from "@/shared/routes";

const FEATURES = [
	{
		icon: Icons.MAP,
		title: "Explora el mapa",
		description: "Rutas y paradas de transporte de tu ciudad",
	},
	{
		icon: Icons.GONDOLA,
		title: "Planifica tu viaje",
		description: "Buses, teleférico y caminatas en una sola app",
	},
	{
		icon: Icons.LOCATE,
		title: "Desde donde estés",
		description: "Usa tu ubicación para encontrar la mejor ruta",
	},
] as const;

export default function IntroPage() {
	const handleNext = async () => {
		await AsyncStorage.setItem("introCompleted", "true");
		router.replace(appRoutes.auth.root);
	};

	return (
		<AppScreen title="Bienvenida" hideHeader isStatic>
			<View className="flex-1 justify-between py-6">
				<View className="mt-8 items-center gap-3">
					<View className="size-20 items-center justify-center rounded-3xl bg-accent shadow-md">
						<Icon
							icon={Icons.BUS}
							size={40}
							className="text-accent-foreground"
						/>
					</View>
					<Typography.Heading type="h1" className="text-center">
						Transit Stop
					</Typography.Heading>
					<Typography type="body" color="muted" className="text-center">
						Tu transporte público, más simple
					</Typography>
				</View>

				<View className="gap-3">
					{FEATURES.map((feature) => (
						<View
							key={feature.title}
							className="flex-row items-center gap-3 rounded-xl bg-surface px-3.5 py-3 shadow-md"
						>
							<View className="size-11 items-center justify-center rounded-xl bg-surface-secondary">
								<Icon icon={feature.icon} size={22} />
							</View>
							<View className="flex-1">
								<Typography type="body">{feature.title}</Typography>
								<Typography type="body-sm" color="muted">
									{feature.description}
								</Typography>
							</View>
						</View>
					))}
				</View>

				<View className="gap-4">
					<View className="flex-row items-center gap-3 rounded-xl bg-surface-secondary px-3.5 py-3">
						<Icon icon={Icons.CHECK} size={20} className="text-success" />
						<Typography type="body-sm" color="muted" className="flex-1">
							100% privado: nada de tu información se almacena fuera de tu
							teléfono.
						</Typography>
					</View>
					<Button onPress={handleNext} variant="primary">
						Comenzar
					</Button>
				</View>
			</View>
		</AppScreen>
	);
}
