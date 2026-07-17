import type { ElementType } from "react";

export interface DialogOptions<T = unknown> {
	size?: "xs" | "sm" | "md" | "lg" | "cover" | "full";
	isDismissable?: boolean;
	data?: T;
	title?: string;
	description?: string;
	showCloseButton?: boolean;
	onConfirm?: () => void;
	confirmButtonText?: string;
	hideFooter?: boolean;
	formId?: string;
}

export interface DialogDefinition {
	component: ElementType;
}

export interface DialogPropsData<T = unknown> {
	data?: T;
	onClose: () => void;
	onConfirm?: () => void;
	formId?: string;
	setLoading?: (loading: boolean) => void;
}
