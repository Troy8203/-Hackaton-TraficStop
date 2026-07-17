---
name: form-creation-architecture
description: Standardizes the creation, validation, and structure of forms across the application using React Hook Form, Zod, and custom HeroUI Native wrappers.
---

# Form Creation & Validation Architecture

When asked to create a new form, module, or user input flow, you MUST strictly follow this feature-based architecture. All forms are isolated within their specific feature module in `src/feature/`.

## Directory Structure

A feature module containing a form must follow this exact structure:

```text
src/
  feature/
    [feature-name]/
      types/
        [feature-name].schema.ts    # Zod schema and TypeScript inference
      components/
        [feature-name].form.tsx     # The UI component containing the RHF logic

```

## Step 1: Define the Schema (`types/[feature-name].schema.ts`)

Always use `zod` for validation. You MUST import validation messages and regex patterns from the shared constants file located at `@/shared/constants/validation.schema`.

**CRITICAL RULE:** Do not hardcode validation error strings if a shared constant already exists for that purpose (e.g., `formRequired`, `formMinChar`, `regexEmail`).

### Example Schema Implementation

```typescript
import { z } from "zod";
import { formRequired } from "@/shared/constants/validation.schema";

export const loginSchema = z.object({
    userName: z.string().min(1, formRequired).trim(),
    userAge: z
        .string()
        .min(1, formRequired)
        .regex(/^\d+$/, "Must be a valid number"),
});

// Infer and export the TypeScript type for React Hook Form
export type LoginFormSchema = z.infer<typeof loginSchema>;

```

```typescript
// @/shared/constants/validation.schema
export const formRequired = "This field is required";
export const formRequiredSelect = "You must select an option";
export const formRequiredFillAtLeastOne = "You must fill in at least one field";
export const formMinChar = (min: number) => `This field must be at least ${min} characters`;
export const formMaxChar = (max: number) => `This field must be at most ${max} characters`;
// ... (Includes standard Regex patterns like regexEmail, regexInternationalCellphone, etc.)

```

## Step 2: Build the Form Component (`components/[feature-name].form.tsx`)

The form component must initialize `react-hook-form` using the `zodResolver`.

**CRITICAL RULE:** You MUST NEVER use raw `TextInput` or native `heroui-native` input components directly inside a form. You MUST ALWAYS use the predefined global wrappers located in `@/core/components/form/`:

* `InputBaseForm`
* `SelectBaseForm`
* `TextAreaBaseForm`
* `CheckboxBaseForm`

### Example Form Implementation

```tsx
import { zodResolver } from "@hookform/resolvers/zod";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { Button } from "heroui-native";
import { useForm } from "react-hook-form";
import { View } from "react-native";

// 1. Import Global Form Wrappers
import { InputBaseForm } from "@/core/components/form/input-form"; // Adjust path to exact component

// 2. Import Schema and Types
import { type LoginFormSchema, loginSchema } from "@/feature/auth/types/auth.schema";
import { appRoutes } from "@/shared/routes";

export default function LoginForm() {
    // 3. Initialize React Hook Form
    const { control, handleSubmit } = useForm<LoginFormSchema>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            userName: "",
            userAge: "",
        },
    });

    // 4. Handle Submission (Data is guaranteed valid by Zod here)
    const handleLogin = async (data: LoginFormSchema) => {
        await AsyncStorage.setItem("userName", data.userName);
        await AsyncStorage.setItem("userAge", data.userAge);

        // TODO: replace with actual token implementation
        await SecureStore.setItemAsync("accessToken", "fake-token-123");
        router.replace(appRoutes.tabs.root);
    };

    return (
        <View className="w-full max-w-xs gap-4">
            <InputBaseForm
                control={control}
                name="userName"
                label="User Name"
                placeholder="Enter your name"
                autoCapitalize="words"
                isRequired
            />

            <InputBaseForm
                control={control}
                name="userAge"
                label="Age"
                placeholder="Enter your age"
                keyboardType="numeric"
                isRequired
            />

            <Button
                className="mt-2"
                onPress={handleSubmit(handleLogin)}
                variant="primary"
            >
                Login
            </Button>
        </View>
    );
}

```

## Step 3: Screen Integration

When importing the generated form component into a screen (`app/` directory), ensure the parent `AppScreen` component receives the `isForm={true}` prop to automatically enable the `KeyboardAwareScrollView` and prevent the keyboard from overlapping the inputs.