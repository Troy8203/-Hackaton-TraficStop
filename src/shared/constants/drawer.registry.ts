import { lazy } from "react";
import type { DrawerDefinition } from "@/core/components/drawer/drawer.types";

export enum Drawers {
	NONE = "NONE",
	MESSAGE = "MESSAGE",
	ITINERARIES = "ITINERARIES",
}

const LazyComponents = {
	None: () => null,
	Message: lazy(() => import("@/core/components/drawer/message.drawer")),
	Itineraries: lazy(() => import("@/feature/maps/itineraries.drawer")),
};

export const DRAWER_REGISTRY: Record<Drawers, DrawerDefinition> = {
	[Drawers.NONE]: { component: LazyComponents.None },
	[Drawers.MESSAGE]: { component: LazyComponents.Message },
	[Drawers.ITINERARIES]: { component: LazyComponents.Itineraries },
};
