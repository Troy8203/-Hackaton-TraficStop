import { Redirect } from "expo-router";
import { Typography } from "heroui-native";
import { ActivityIndicator, View } from "react-native";
import { useInitialRoute } from "@/core/hooks/useInitialRoute";

export default function IndexPage() {
	const { route, isLoading } = useInitialRoute();

	if (isLoading) {
		return (
			<View className="flex-1 justify-center items-center bg-background">
				<ActivityIndicator size="large" className="text-primary mb-4" />
				<Typography>Loading...</Typography>
			</View>
		);
	}

	if (route) {
		return <Redirect href={route} />;
	}

	return null;
}
