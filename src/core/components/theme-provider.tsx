import { StatusBar } from "expo-status-bar";
import type React from "react";
import { createContext, useContext, useState } from "react";
import { Uniwind, useUniwind } from "uniwind";

type Theme = "light" | "dark" | "system";

interface ThemeContextType {
	theme: Theme;
	setTheme: (theme: Theme) => void;
	currentTheme: "light" | "dark";
}

const ThemeContext = createContext<ThemeContextType>({
	theme: "system",
	setTheme: () => {},
	currentTheme: "light",
});

export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
	const [selectedTheme, setSelectedTheme] = useState<Theme>("system");
	const { theme: currentTheme } = useUniwind();

	const handleSetTheme = (newTheme: Theme) => {
		setSelectedTheme(newTheme);
		Uniwind.setTheme(newTheme);
	};

	return (
		<ThemeContext.Provider
			value={{
				theme: selectedTheme,
				setTheme: handleSetTheme,
				currentTheme: currentTheme as "light" | "dark",
			}}
		>
			<StatusBar
				style={
					selectedTheme === "system"
						? "auto"
						: currentTheme === "dark"
							? "light"
							: "dark"
				}
			/>
			{children}
		</ThemeContext.Provider>
	);
}
