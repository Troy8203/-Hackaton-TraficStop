import { create } from "zustand";
import type { DrawerOptions } from "@/core/components/drawer/drawer.types";
import { Drawers } from "@/shared/constants/drawer.registry";

interface DrawerState {
	type: Drawers;
	options: DrawerOptions;
	isOpen: boolean;

	openDrawer: <T = unknown>(type: Drawers, options?: DrawerOptions<T>) => void;
	closeDrawer: () => void;
}

export const useDrawerStore = create<DrawerState>((set) => ({
	type: Drawers.NONE,
	options: {} as DrawerOptions,
	isOpen: false,
	openDrawer: (type, options = {}) => set({ type, options, isOpen: true }),
	closeDrawer: () => set({ type: Drawers.NONE, isOpen: false }),
}));
