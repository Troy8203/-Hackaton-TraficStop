import { Button, Card, CloseButton, LinkButton, PressableFeedback, Typography } from "heroui-native";
import { View } from "react-native";
import { Uniwind, useUniwind } from "uniwind";
import { useDialogStore } from "@/core/components/dialog/dialog.store";
import { useDrawerStore } from "@/core/components/drawer/drawer.store";
import Icon from "@/core/components/icon";
import { useToast } from "@/core/hooks/useToast";
import { Dialogs } from "@/shared/constants/dialog.registry";
import { Drawers } from "@/shared/constants/drawer.registry";
import { Icons } from "@/shared/constants/icons/icons";

export default function HomeView() {
	const { showToast, showSuccess, showError, showWarning, showInfo, clearAll } =
		useToast();
	const openDialog = useDialogStore((s) => s.openDialog);
	const openDrawer = useDrawerStore((s) => s.openDrawer);
	const { theme } = useUniwind();

	return (
		<View>
			<Typography type="h2" className="mb-2">
				Tools
			</Typography>
			<View className="gap-2">
				<PressableFeedback>
					<PressableFeedback.Highlight />
					<PressableFeedback.Ripple />
					<PressableFeedback.Scale>
						<Card>
							<Card.Header>Header</Card.Header>
							<Card.Body>
								<Card.Title>Title</Card.Title>
								<Card.Description>
									Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ratione non corrupti quod quae voluptas dolore, enim consectetur dignissimos? Vero soluta unde hic error ex facilis voluptas minima ea? Harum, repellendus.
								</Card.Description>
							</Card.Body>
							<Card.Footer>footer</Card.Footer>
						</Card>
					</PressableFeedback.Scale>
				</PressableFeedback>
			</View>

			<Typography type="h2" className="my-2">
				Toast
			</Typography>

			<Typography type="h2" className="my-2">
				Theme
			</Typography>
			<View className="gap-2">
				<Button
					onPress={() => Uniwind.setTheme(theme === "light" ? "dark" : "light")}
				>
					Toggle Theme (Current: {theme})
				</Button>
			</View>
		</View>
	);
}
