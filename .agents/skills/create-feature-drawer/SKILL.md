---
name: create-feature-drawer
description: Standardizes the creation, registration, and invocation of Drawer (BottomSheet) components within feature modules. Use this whenever asked to create a bottom sheet, a drawer, a swipeable menu, or an overlay that slides up from the bottom.
---

# Feature Drawer (BottomSheet) Implementation

When creating or implementing Drawers in this project, you MUST follow a strict 3-step workflow: Create the component in the feature module, register it globally, and invoke it using the store.

## Step 1: Component Creation (Feature Module)

Drawers must be encapsulated within their respective feature folder under `src/features/<feature-name>/components/`.

**Naming Conventions:**
- **File name:** Must end with `.drawer.tsx` (e.g., `user-settings.drawer.tsx`).
- **Component name:** Must end with `Drawer` (e.g., `UserSettingsDrawer`).

**Component Structure:**
Always use the `DrawerPropsData<T>` interface to type the props.

**CRITICAL SCROLLING RULE:** If the drawer contains a list or scrollable content, you MUST NEVER use a standard React Native `<ScrollView>` or `<FlatList>`. You MUST import and use `<BottomSheetScrollView>` or `<BottomSheetFlatList>` from `@gorhom/bottom-sheet` so the scroll doesn't conflict with the swipe-to-close gesture.

```tsx
import { View } from "react-native";
// If scrolling is needed: import { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import type { DrawerPropsData } from "@/core/components/drawer/drawer.types";
// Import your types, e.g., import type { UserSettings } from "@/features/user/types";

export default function UserSettingsDrawer({
    data, // typed as UserSettings | undefined
    onClose,
    formId,
    setLoading,
}: DrawerPropsData<any>) { // Replace 'any' with the specific type
    return (
        <View className="gap-4">
            {/* Drawer content goes here */}
        </View>
    );
}

```

## Step 2: Global Registration

After creating the component, it MUST be registered in `src/shared/constants/drawer.registry.ts`.

You must update three parts of the file:

1. Add the enum key to `Drawers`.
2. Add the lazy import to `LazyComponents`.
3. Add the mapping to `DRAWER_REGISTRY` grouped by a comment indicating the feature.

**Example Update:**

```typescript
import { lazy } from "react";
import type { DrawerDefinition } from "@/core/components/drawer/drawer.types";

export enum Drawers {
    NONE = "NONE",
    MESSAGE = "MESSAGE",
    // 1. Add new enum
    USER_SETTINGS = "USER_SETTINGS", 
}

const LazyComponents = {
    None: () => null,
    Message: lazy(() => import("@/core/components/drawer/message.drawer")),
    // 2. Add lazy import
    UserSettings: lazy(() => import("@/features/user/components/user-settings.drawer")),
};

export const DRAWER_REGISTRY: Record<Drawers, DrawerDefinition> = {
    [Drawers.NONE]: { component: LazyComponents.None },
    [Drawers.MESSAGE]: { component: LazyComponents.Message },

    // USER (3. Group by feature comment)
    [Drawers.USER_SETTINGS]: { component: LazyComponents.UserSettings },
};

```

## Step 3: Invocation Patterns

Always use `useDrawerStore` to trigger bottom sheets.

### Standard Invocation

Use this to open custom feature drawers. Pass `formId` if the drawer relies on an external submit button in the global footer.

```typescript
const openDrawer = useDrawerStore((s) => s.openDrawer);

const openSettings = (settings: UserSettings) => {
    openDrawer(Drawers.USER_SETTINGS, {
        title: "User Settings",
        data: settings,
        size: "md", // Optional, handled by HeroUI BottomSheet snapPoints if needed
        confirmButtonText: "Save Changes",
        formId: "settings-form", 
    });
};

```