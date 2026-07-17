import { Typography } from "heroui-native";
import { View } from "react-native";
import AppScreen from "@/core/components/layout/app-screen";
import LoginForm from "@/feature/auth/login.form";

export default function LoginPage() {
	return (
		<AppScreen
			title="Login"
			showBackButton={false}
			classNames={{
				content: "items-center mt-20",
			}}
			isStatic
			hideHeader
		>
			<View className="gap-4 items-center justify-center w-full">
				<Typography type="h1" className="mb-6 text-center">
					Welcome back
				</Typography>
				<LoginForm />
			</View>
		</AppScreen>
	);
}
