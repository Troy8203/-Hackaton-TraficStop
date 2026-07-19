const MODE_FALLBACK_COLORS: Record<string, string> = {
	GONDOLA: "#d32f2f",
};

const DEFAULT_COLOR = "#2563eb";

// GTFS colors come without the leading "#" (e.g. "FF6600").
export function gtfsColor(
	color: string | null | undefined,
	mode: string | null | undefined,
): string {
	if (color) return color.startsWith("#") ? color : `#${color}`;
	return MODE_FALLBACK_COLORS[mode ?? ""] ?? DEFAULT_COLOR;
}
