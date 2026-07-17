import type { ElementType } from "react";

export interface DrawerOptions<T = unknown> {
	snapPoints?: string[];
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

export interface DrawerDefinition {
	component: ElementType;
}

export interface DrawerPropsData<T = unknown> {
	data?: T;
	onClose: () => void;
	onConfirm?: () => void;
	formId?: string;
	setLoading?: (loading: boolean) => void;
}
