import { Button, Typography } from "heroui-native";
import { View } from "react-native";
import AppScreen from "@/core/components/layout/app-screen";
import HomeView from "@/feature/home/home.view";
import FileSvg from "@/shared/components/svg/file-svg";

export default function Page() {
	return (
		<AppScreen
			isStatic
			title="home"
			topContent={
				<View className="bg-accent flex-row items-center justify-between p-5 mx-2 mt-2 rounded-3xl">
					<View className="flex-1 items-start">
						<View>
							<Typography type="h3" className="text-accent-foreground">
								Ready to scan?
							</Typography>
							<Typography className="text-accent-foreground">
								Digitize your documents
							</Typography>
						</View>
						<Button className="mt-3" size="sm" variant="secondary">
							Scan now
						</Button>
					</View>
					<View className="flex-1 h-2 aspect-748/457">
						<FileSvg />
					</View>
				</View>
			}
		>
			<HomeView />
		</AppScreen>
	);
}