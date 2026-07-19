import { lazy } from "react";
import type { DialogDefinition } from "@/core/components/dialog/dialog.types";

export enum Dialogs {
	NONE = "NONE",
	MESSAGE = "MESSAGE",
	PLACE_PICKER = "PLACE_PICKER",
	CHANGE_NAME = "CHANGE_NAME",
}

const LazyComponents = {
	None: () => null,
	Message: lazy(() => import("@/core/components/dialog/message.dialog")),
	PlacePicker: lazy(() => import("@/feature/maps/place-picker.dialog")),
	ChangeName: lazy(() => import("@/feature/auth/change-name.dialog")),
};

export const DIALOG_REGISTRY: Record<Dialogs, DialogDefinition> = {
	[Dialogs.NONE]: { component: LazyComponents.None },
	[Dialogs.MESSAGE]: { component: LazyComponents.Message },
	[Dialogs.PLACE_PICKER]: { component: LazyComponents.PlacePicker },
	[Dialogs.CHANGE_NAME]: { component: LazyComponents.ChangeName },
};
