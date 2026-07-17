import { View } from "react-native";
import { Typography, Button } from "heroui-native";
import AppScreen from "@/core/components/layout/app-screen";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { appRoutes } from "@/shared/routes";

export default function IntroPage() {
    const handleNext = async () => {
        await AsyncStorage.setItem("introCompleted", "true");
        router.replace(appRoutes.auth.root);
    };

    return (
        <AppScreen title="Welcome to StarList" showBackButton={false}>
            <View className="gap-4 mt-8">
                <Typography>Welcome to StarList! Press Next to continue.</Typography>
                <Button onPress={handleNext} variant="primary">
                    Next
                </Button>
            </View>
        </AppScreen>
    );
}
