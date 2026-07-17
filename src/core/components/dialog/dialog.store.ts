import { create } from "zustand";
import type { DialogOptions } from "@/core/components/dialog/dialog.types";
import { Dialogs } from "@/shared/constants/dialog.registry";

interface DialogState {
	type: Dialogs;
	options: DialogOptions;
	isOpen: boolean;

	openDialog: <T = unknown>(type: Dialogs, options?: DialogOptions<T>) => void;
	closeDialog: () => void;
}

export const useDialogStore = create<DialogState>((set) => ({
	type: Dialogs.NONE,
	options: {} as DialogOptions,
	isOpen: false,
	openDialog: (type, options = {}) => set({ type, options, isOpen: true }),
	closeDialog: () => set({ type: Dialogs.NONE, isOpen: false }),
}));
