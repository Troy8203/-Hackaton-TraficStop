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
