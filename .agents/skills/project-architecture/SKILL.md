---
name: project-architecture-and-routing
description: Defines the strict folder structure, routing conventions, and feature-module isolation rules for the `src/` directory. All agents MUST adhere to these rules when creating or modifying files.
---

# Project Architecture & Module Guidelines

All development takes place inside the root `src/` directory. The project follows a strict separation of concerns divided into four main directories: `app/`, `core/`, `feature/`, and `shared/`.

## 1. Routing (`src/app/`)

The `app/` directory contains the Expo Router navigation tree. 

**CRITICAL RULE:** Whenever a new screen or route is added to the `app/` directory, it MUST be explicitly registered in `src/shared/routes.ts`. 

### Route Registration Example (`src/shared/routes.ts`)

```typescript
export const appRoutes = {
    root: "/",
    onboarding: {
        intro: "/(onboarding)/intro",
    },
    tabs: {
        root: "/(tabs)",
        home: "/(tabs)",
        search: "/(tabs)/search",
        settings: "/(tabs)/settings",
    },
    auth: {
        root: "/(auth)/login",
    },
} as const;

export type AppRoutePath =
    | typeof appRoutes.onboarding.intro
    | typeof appRoutes.auth.root
    | typeof appRoutes.tabs.root
    | typeof appRoutes.tabs.search;

```

## 2. Core (`src/core/`)

The `core/` directory contains foundational UI components (like base forms, dialogs, drawers, layouts) and foundational hooks.

**CRITICAL RULE:** Files in the `core/` directory MUST NOT be modified unless explicitly requested. Modifying core files can break the entire application. Treat these files as read-only infrastructure.

## 3. Feature Modules (`src/feature/`)

All business logic, specific screens, and domain-driven elements live in `src/feature/`. Each feature is entirely isolated so it can be deleted without affecting other modules.

When creating a new feature module (e.g., `src/feature/user/`), you may only use the following specific subdirectories:

* `components/`: For UI components specific to this feature (e.g., `user-profile.tsx`, `user.form.tsx`).
* `hooks/`: For custom React hooks containing feature logic.
* `services/`: For API calls, data fetching, and business logic.
* `constants/`: For static values and configurations specific to the feature.
* `types/`: For TypeScript interfaces and Zod schemas.

### Feature Naming Conventions

* Zod schemas and TypeScript types MUST be placed in the `types/` folder and end with `.schema.ts` or `.types.ts`.
* Form components MUST be placed in the `components/` folder and end with `.form.tsx`.

## 4. Shared (`src/shared/`)

The `shared/` directory contains items that are shared across multiple features (e.g., SVG icons, dialog registries, global validation constants).

* Unlike `core/`, files in `shared/` CAN be modified or expanded as the project grows.
* **Expansion Rule:** If a new shared entity requires complex logic (e.g., a shared utility module), it MUST follow the same internal subdirectory convention used in features (`components/`, `hooks/`, `services/`, `constants/`, `types/`).