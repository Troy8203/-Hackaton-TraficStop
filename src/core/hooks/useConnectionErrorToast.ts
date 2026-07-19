import { useCallback, useRef } from "react";
import { useToast } from "./useToast";

const THROTTLE_MS = 5000;
let lastShownAt = 0;

export const useConnectionErrorToast = () => {
	const { showError } = useToast();
	const showErrorRef = useRef(showError);
	showErrorRef.current = showError;

	return useCallback(() => {
		const now = Date.now();
		if (now - lastShownAt < THROTTLE_MS) return;
		lastShownAt = now;

		showErrorRef.current("Error de conexión", {
			description: "No se pudo conectar al servidor",
		});
	}, []);
};
