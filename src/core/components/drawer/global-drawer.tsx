import { BottomSheet, Button, Spinner } from "heroui-native";
import { Suspense, useEffect, useState } from "react";
import { View } from "react-native";

import { DRAWER_REGISTRY } from "@/shared/constants/drawer.registry";
import { useDrawerStore } from "./drawer.store";

export default function GlobalDrawer() {
	const { isOpen, type, options, closeDrawer } = useDrawerStore();
	const [isLoading, setIsLoading] = useState(false);

	useEffect(() => {
		if (!isOpen) setIsLoading(false);
	}, [isOpen]);
	if (!isOpen) return null;

	const current = DRAWER_REGISTRY[type];
	const SelectedComponent = current?.component;

	const handleOpenChange = (open: boolean) => {
		if (isLoading) return;

		if (!open && options.isDismissable !== false) {
			closeDrawer();
		}
	};

	return (
		<BottomSheet isOpen={isOpen} onOpenChange={handleOpenChange}>
			<BottomSheet.Portal>
				<BottomSheet.Overlay isCloseOnPress={options.isDismissable !== false} />

				<BottomSheet.Content
					keyboardBehavior="extend"
					snapPoints={options.snapPoints}
					className="relative"
				>
					{options.showCloseButton && (
						<BottomSheet.Close className="absolute right-4 top-4 z-10" />
					)}

					{options.title && (
						<View className="mb-1">
							<BottomSheet.Title>{options.title}</BottomSheet.Title>

							{options.description && (
								<BottomSheet.Description>
									{options.description}
								</BottomSheet.Description>
							)}
						</View>
					)}

					<Suspense
						fallback={
							<View className="w-full p-8 items-center justify-center">
								<Spinner />
							</View>
						}
					>
						{SelectedComponent ? (
							<SelectedComponent
								data={options.data}
								onClose={closeDrawer}
								onConfirm={options.onConfirm}
								formId={options.formId}
								setLoading={setIsLoading}
							/>
						) : null}
					</Suspense>

					{!options.hideFooter && (
						<View className="flex-row gap-3 mt-2">
							<Button
								className="flex-1"
								variant="danger-soft"
								onPress={closeDrawer}
								isDisabled={isLoading}
								size="sm"
							>
								Cancel
							</Button>

							{options.onConfirm && (
								<Button
									className="flex-1"
									isDisabled={isLoading}
									variant="secondary"
									size="sm"
									onPress={() => {
										options.onConfirm?.();
										closeDrawer();
									}}
								>
									{options.confirmButtonText || "Confirm"}
								</Button>
							)}
						</View>
					)}

					{isLoading && (
						<View className="absolute inset-0 z-50 flex items-center justify-center bg-background/70 rounded-t-3xl">
							<Spinner size="lg" />
						</View>
					)}
				</BottomSheet.Content>
			</BottomSheet.Portal>
		</BottomSheet>
	);
}
