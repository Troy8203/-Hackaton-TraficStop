import { lazy } from "react";
import type { DialogDefinition } from "@/core/components/dialog/dialog.types";

export enum Dialogs {
	NONE = "NONE",
	MESSAGE = "MESSAGE",
}

const LazyComponents = {
	None: () => null,
	Message: lazy(() => import("@/core/components/dialog/message.dialog")),
};

export const DIALOG_REGISTRY: Record<Dialogs, DialogDefinition> = {
	[Dialogs.NONE]: { component: LazyComponents.None },
	[Dialogs.MESSAGE]: { component: LazyComponents.Message },
};
