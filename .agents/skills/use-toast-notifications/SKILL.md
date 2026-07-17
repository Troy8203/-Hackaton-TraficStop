---
name: use-toast-notifications
description: Standardizes the implementation and invocation of Toast notifications across the application. Use this whenever asked to show alerts, temporary messages, snackbars, or feedback notifications.
---

# Toast Notifications Implementation

When triggering toast notifications in this project, you MUST NEVER use the native `useToast` hook from `heroui-native` directly in the UI components. You MUST ALWAYS use the custom wrapper hook located at `@/core/hooks/useToast`.

## Step 1: Import the Custom Hook

Always import the `useToast` hook from the core hooks directory.

```tsx
import { useToast } from "@/core/hooks/useToast";

```

## Step 2: Available Methods

The custom hook exposes specific methods for different semantic states. Icons and colors are automatically handled by the wrapper.

* `showToast(title, options)`: Default neutral toast.
* `showSuccess(title, options)`: Positive feedback (automatically includes check icon).
* `showError(title, options)`: Critical errors (automatically includes error icon).
* `showWarning(title, options)`: Cautions (automatically includes warning icon).
* `showInfo(title, options)`: Informational accent toast.
* `clearAll()`: Immediately dismisses all visible toasts.

## Step 3: Invocation Patterns

All methods accept a primary `title` (string) as the first argument, and an optional `ToastOptions` object as the second argument.

### Basic Invocation

```tsx
const { showSuccess, showError } = useToast();

// Simple title and description
showSuccess("Saved successfully!", {
    description: "The changes have been applied.",
});

// Error handling
showError("Connection Error", {
    description: "Please check your internet connection.",
});

```

### Actionable Toasts

You can add buttons inside the toast using `actionLabel` and `onActionPress`. The toast duration defaults to 3000ms unless overridden.

```tsx
const { showInfo } = useToast();

showInfo("New update available", {
    description: "A new software update is ready to install.",
    actionLabel: "View",
    timeout: "persistent", // Optional: keeps toast open until action is pressed
    onActionPress: ({ hide }) => {
        console.log("Navigating to updates...");
        hide(); // Manually hide the toast after action
    },
});

```

**CRITICAL RULE:** Do not attempt to pass an `icon` prop manually when calling `showSuccess`, `showError`, or `showWarning` unless you explicitly need to override the default standardized icons set in the custom wrapper.