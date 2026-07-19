import { create } from "zustand";
import type { Place } from "./geocoding";

interface RoutesState {
	origin: Place | null;
	destination: Place | null;

	setOrigin: (origin: Place | null) => void;
	setDestination: (destination: Place | null) => void;
	swapRoutes: () => void;
	clearRoutes: () => void;
}

export const useRoutesStore = create<RoutesState>((set) => ({
	origin: null,
	destination: null,
	setOrigin: (origin) => set({ origin }),
	setDestination: (destination) => set({ destination }),
	swapRoutes: () =>
		set((state) => ({ origin: state.destination, destination: state.origin })),
	clearRoutes: () => set({ origin: null, destination: null }),
}));
