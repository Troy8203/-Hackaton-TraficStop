import { useToast as useHeroUIToast } from "heroui-native";
import React, { type ReactNode } from "react";
import Icon from "@/core/components/icon";
import { Icons } from "@/shared/constants/icons/icons";

export interface ToastOptions {
	description?: string;
	timeout?: number | "persistent";
	actionLabel?: string;
	onActionPress?: (helpers: { hide: () => void }) => void;
	icon?: ReactNode;
}

export const useToast = () => {
	const { toast } = useHeroUIToast();

	const baseToast = (
		title: string,
		variant: "default" | "accent" | "success" | "warning" | "danger",
		options?: ToastOptions,
	) => {
		toast.show({
			label: title,
			variant,
			description: options?.description,
			duration: options?.timeout ?? 3000,
			actionLabel: options?.actionLabel,
			onActionPress: options?.onActionPress,
			icon: options?.icon,
		});
	};

	const showToast = (title: string, options?: ToastOptions) => {
		baseToast(title, "default", options);
	};

	const showSuccess = (title: string, options?: ToastOptions) => {
		baseToast(title, "success", {
			icon: React.createElement(Icon, {
				icon: Icons.CHECK,
				className: "text-success my-auto",
				size: 18,
			}),
			...options,
		});
	};

	const showError = (title: string, options?: ToastOptions) => {
		baseToast(title, "danger", {
			icon: React.createElement(Icon, {
				icon: Icons.ERROR,
				className: "text-danger my-auto",
				size: 18,
			}),
			...options,
		});
	};

	const showWarning = (title: string, options?: ToastOptions) => {
		baseToast(title, "warning", {
			icon: React.createElement(Icon, {
				icon: Icons.WARNING,
				className: "text-warning my-auto",
				size: 18,
			}),
			...options,
		});
	};

	const showInfo = (title: string, options?: ToastOptions) => {
		baseToast(title, "accent", options);
	};

	const clearAll = () => {
		toast.hide("all");
	};

	return {
		showToast,
		showSuccess,
		showError,
		showWarning,
		showInfo,
		clearAll,
	};
};
