import { router } from "expo-router";
import { Button, Menu, Typography } from "heroui-native";
import { Pressable, Text, View } from "react-native";
import Icon from "@/core/components/icon";
import AppScreen from "@/core/components/layout/app-screen";
import { Icons } from "@/shared/constants/icons/icons";
import { appRoutes } from "@/shared/routes";

const MENU_ITEMS = [
	{
		icon: Icons.MAP,
		label: "Mapa",
		description: "Busca rutas y lugares en el mapa",
		href: appRoutes.tabs.maps,
	},
] as const;

export default function HomePage() {
	return (
		<AppScreen title="Inicio">
			<View className="gap-3">
				{MENU_ITEMS.map((item) => (
					<Pressable
						key={item.href}
						accessibilityRole="button"
						accessibilityLabel={item.label}
						onPress={() => router.push(item.href)}
						className="flex-row items-center gap-3 rounded-xl bg-surface px-3.5 py-3 shadow-md active:opacity-70"
					>
						<Icon icon={item.icon} size={24} />
						<View className="flex-1">
							<Typography type="body">{item.label}</Typography>
							<Typography type="body-sm" color="muted">
								{item.description}
							</Typography>
						</View>
						<Icon icon={Icons.ARROW_RIGHT} size={20} className="text-muted" />
					</Pressable>
				))}
			</View>

			<Menu asChild>
				<Menu.Trigger>
					<Button isIconOnly>
						<Icon icon={Icons.LOCATE} size={22} color="white" />
					</Button>
				</Menu.Trigger>
				<Menu.Portal>
					<Menu.Overlay />
					<Menu.Content presentation="popover" width={260}>
						<Menu.Label><Typography>Rutas</Typography></Menu.Label>
						<Menu.Group>
							<Menu.Item id="1">
								<Menu.ItemIndicator />
								<Menu.ItemTitle><Text>...</Text></Menu.ItemTitle>
								<Menu.ItemDescription><Text>...</Text></Menu.ItemDescription>
							</Menu.Item>
						</Menu.Group>
					</Menu.Content>
				</Menu.Portal>
			</Menu>
		</AppScreen>
	);
}
