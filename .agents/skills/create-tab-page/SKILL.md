---
name: create-tab-page
description: Standardizes the creation of new screens or pages in the React Native Expo app, specifically inside the src/app/(tabs) directory. Use this whenever asked to create a new screen, tab, or page.
---

# App Screen Implementation

When creating new pages or screens in this project, you MUST follow a strict two-step workflow: create the UI component, and register the new route in the constants file.

## Step 1: Create the Page File

Generate the file (e.g., in `src/app/(tabs)`) following these UI rules:

1. **Always use AppScreen:** Never use generic `<View>`, `<ScrollView>`, or `<SafeAreaView>` as the root component.
2. **Title is Mandatory:** The `AppScreen` requires a `title` prop (e.g., `title="Settings"`).
3. **Typography:** Use the `Typography` component from `heroui-native`. Do not use the native `<Text>`.
4. **Scroll vs Static (CRITICAL):** - By default, `AppScreen` wraps content in a `ScrollView`.
   - If the page contains a `FlatList` or `SectionList`, you MUST pass `isStatic={true}` to `AppScreen`.

**Template - Default Scrolling Page:**
```tsx
import { Typography } from "heroui-native";
import AppScreen from "@/core/components/layout/app-screen";

export default function Page() {
    return (
        <AppScreen title="Page Title Here" showBackButton>
            <Typography>Your content goes here</Typography>
        </AppScreen>
    );
}

```

**Template - Static Page with FlatList:**

```tsx
import { FlatList } from "react-native";
import { Typography } from "heroui-native";
import AppScreen from "@/core/components/layout/app-screen";

export default function ListPage() {
    const data = [{ id: "1", name: "Item 1" }];

    return (
        <AppScreen title="List Page" isStatic={true}>
            <FlatList
                data={data}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <Typography>{item.name}</Typography>}
            />
        </AppScreen>
    );
}

```

## Step 2: Register the App Route

After creating the physical file, you MUST register its path so it can be used safely with `expo-router`.

* **File path:** `src/shared/routes.ts`
* **Action:** Add the new route to the `appRoutes` object inside the corresponding category (tabs, auth, etc.), and update the `AppRoutePath` type if necessary.

**Example Implementation:**
If you created a new "profile" tab, modify `src/shared/routes.ts` as follows:

```typescript
export const appRoutes = {
    // ... other categories
    tabs: {
        root: "/(tabs)/home",
        home: "/(tabs)/home",
        settings: "/(tabs)/settings",
        profile: "/(tabs)/profile", // <-- 1. Add the new route here
    },
} as const;

export type AppRoutePath =
    | typeof appRoutes.onboarding.intro
    | typeof appRoutes.auth.root
    | typeof appRoutes.tabs.root
    | typeof appRoutes.tabs.profile; // <-- 2. Export the new type

```

**Usage:**
When writing code that navigates to this new page, always use the constant with the router:
`router.push(appRoutes.tabs.profile)`
