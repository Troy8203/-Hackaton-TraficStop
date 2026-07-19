import { Typography } from "heroui-native";
import { View } from "react-native";
import Icon from "@/core/components/icon";
import AppScreen from "@/core/components/layout/app-screen";
import UserNameForm from "@/feature/auth/login.form";
import { Icons } from "@/shared/constants/icons/icons";

export default function LoginPage() {
	return (
		<AppScreen
			title="Tu nombre"
			showBackButton={false}
			classNames={{
				content: "justify-center",
			}}
			isStatic
			hideHeader
		>
			<View className="gap-6">
				<View className="items-center gap-2">
					<View className="size-16 items-center justify-center rounded-2xl bg-accent shadow-md">
						<Icon
							icon={Icons.WALK}
							size={30}
							className="text-accent-foreground"
						/>
					</View>
					<Typography.Heading type="h1" className="text-center">
						¿Cómo te llamas?
					</Typography.Heading>
					<Typography type="body" color="muted" className="text-center">
						Solo usamos tu nombre para saludarte
					</Typography>
				</View>

				<UserNameForm />

				<View className="flex-row items-center gap-3 rounded-xl bg-surface-secondary px-3.5 py-3">
					<Icon icon={Icons.CHECK} size={20} className="text-success" />
					<Typography type="body-sm" color="muted" className="flex-1">
						Tu información no se almacena en ningún servidor: se queda solo en
						tu dispositivo.
					</Typography>
				</View>
			</View>
		</AppScreen>
	);
}
