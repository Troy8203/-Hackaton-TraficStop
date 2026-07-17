---
name: create-feature-dialog
description: Standardizes the creation, registration, and invocation of Dialog (modal) components within feature modules. Use this whenever asked to create a new dialog, modal, or popup for a specific feature, or when triggering alerts.
---

# Feature Dialog Implementation

When creating or implementing Dialogs (modals) in this project, you MUST follow a strict 3-step workflow: Create the component in the feature module, register it globally, and invoke it using the store.

## Step 1: Component Creation (Feature Module)

Dialogs must be encapsulated within their respective feature folder under `src/features/<feature-name>/components/`.

**Naming Conventions:**
- **File name:** Must end with `.dialog.tsx` (e.g., `user-edit.dialog.tsx`).
- **Component name:** Must end with `Dialog` (e.g., `UserEditDialog`).

**Component Structure:**
Always use the `DialogPropsData<T>` interface to type the props.

```tsx
import { View } from "react-native";
import type { DialogPropsData } from "@/core/components/dialog/dialog.types";
// Import your types, e.g., import type { User } from "@/features/user/types";

export default function UserEditDialog({
    data, // typed as User | undefined based on DialogPropsData
    onClose,
    formId,
    setLoading,
}: DialogPropsData<any>) { // Replace 'any' with the specific type
    return (
        <View>
            {/* Dialog form content goes here */}
        </View>
    );
}

```

## Step 2: Global Registration

After creating the component, it MUST be registered in `src/shared/constants/dialog.registry.ts`.

You must update three parts of the file:

1. Add the enum key to `Dialogs`.
2. Add the lazy import to `LazyComponents`.
3. Add the mapping to `DIALOG_REGISTRY` grouped by a comment indicating the feature.

**Example Update:**

```typescript
import { lazy } from "react";
import type { DialogDefinition } from "@/core/components/dialog/dialog.types";

export enum Dialogs {
    NONE = "NONE",
    MESSAGE = "MESSAGE",
    // 1. Add new enum
    MODIFY_USER = "MODIFY_USER", 
}

const LazyComponents = {
    None: () => null,
    Message: lazy(() => import("@/core/components/dialog/message.dialog")),
    // 2. Add lazy import
    ModifyUser: lazy(() => import("@/features/user/components/user-edit.dialog")),
};

export const DIALOG_REGISTRY: Record<Dialogs, DialogDefinition> = {
    [Dialogs.NONE]: { component: LazyComponents.None },
    [Dialogs.MESSAGE]: { component: LazyComponents.Message },

    // USER (3. Group by feature comment)
    [Dialogs.MODIFY_USER]: { component: LazyComponents.ModifyUser },
};

```

## Step 3: Invocation Patterns

Always use `useDialogStore` to trigger dialogs.

### Pattern A: Standard Feature Dialogs

Use this for forms, creations, or edits. Pass `formId` if the dialog relies on an external submit button in the global footer.

```typescript
const openDialog = useDialogStore((s) => s.openDialog);

const dialogEdit = (user: User) => {
    openDialog(Dialogs.MODIFY_USER, {
        title: "Update user",
        data: user,
        size: "md",
        confirmButtonText: "Save",
        formId: "user-modify", // Connects to the form inside the dialog
    });
};

```

### Pattern B: System Alerts and Confirmations

DO NOT create new components for simple messages or confirmations. Reuse `Dialogs.MESSAGE`. Pass the specific alert configuration inside the `data` prop.

```typescript
const dialogDelete = (user: User) => {
    openDialog(Dialogs.MESSAGE, {
        title: "Confirmation",
        size: "sm",
        confirmButtonText: "Yes, remove",
        data: {
            title: "Delete user",
            description: `Are you sure you want to remove ${user.fullName}?`,
            status: "warning", // "default" | "accent" | "success" | "warning" | "danger"
        },
        onConfirm: () => {
            // execution logic
            deleteUser(user.id);
        },
    });
};

```