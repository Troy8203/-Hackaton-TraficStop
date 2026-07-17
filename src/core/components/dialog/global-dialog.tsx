import { Button, Dialog, Spinner } from "heroui-native";
import { Suspense, useEffect, useState } from "react";
import { View } from "react-native";

import { DIALOG_REGISTRY } from "@/shared/constants/dialog.registry";
import { useDialogStore } from "./dialog.store";

export default function GlobalDialog() {
	const { isOpen, type, options, closeDialog } = useDialogStore();
	const [isLoading, setIsLoading] = useState(false);

	useEffect(() => {
		if (!isOpen) setIsLoading(false);
	}, [isOpen]);

	const current = DIALOG_REGISTRY[type];
	const SelectedComponent = current?.component;

	const handleOpenChange = (open: boolean) => {
		if (isLoading) return;

		if (!open && options.isDismissable !== false) {
			closeDialog();
		}
	};

	return (
		<Dialog isOpen={isOpen} onOpenChange={handleOpenChange}>
			<Dialog.Portal>
				<Dialog.Overlay />

				<Dialog.Content className="relative">
					{options.showCloseButton && (
						<Dialog.Close size="sm" className="absolute right-3 top-3 z-10" />
					)}

					{options.title && (
						<View className="mb-2">
							<Dialog.Title>{options.title}</Dialog.Title>

							{options.description && (
								<Dialog.Description>{options.description}</Dialog.Description>
							)}
						</View>
					)}

					<Suspense
						fallback={
							<View className="w-full p-4 items-center justify-center">
								<Spinner />
							</View>
						}
					>
						{SelectedComponent ? (
							<SelectedComponent
								data={options.data}
								onClose={closeDialog}
								onConfirm={options.onConfirm}
								formId={options.formId}
								setLoading={setIsLoading}
							/>
						) : null}
					</Suspense>

					{!options.hideFooter && (
						<View className="flex-row justify-end gap-3 mt-2">
							<Button
								variant="danger-soft"
								onPress={closeDialog}
								isDisabled={isLoading}
								size="sm"
							>
								Cancel
							</Button>

							{options.onConfirm && (
								<Button
									isDisabled={isLoading}
									variant="secondary"
									size="sm"
									onPress={() => {
										options.onConfirm?.();
										closeDialog();
									}}
								>
									{options.confirmButtonText || "Confirm"}
								</Button>
							)}
						</View>
					)}

					{isLoading && (
						<View className="absolute inset-0 z-50 flex items-center justify-center bg-background/70 rounded-2xl">
							<Spinner size="lg" />
						</View>
					)}
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog>
	);
}
