import { z } from "zod";

// Expo solo inyecta las variables `EXPO_PUBLIC_*` referenciadas de forma
// literal (inline en build), por eso cada una se lee explícitamente y no
// con un loop dinámico sobre `process.env`.
const EnvSchema = z.object({
	// IP LAN de la máquina de desarrollo — "localhost" apuntaría al teléfono.
	// Ojo: es DHCP, puede cambiar; si OTP da "Host unreachable" verificar con
	// `ip -4 addr` y actualizar EXPO_PUBLIC_OTP_URL en .env.
	otpUrl: z.url().default("http://192.168.100.118:8080"),
	photonUrl: z.url().default("https://photon.komoot.io/api"),
	mapStyleUrl: z.url().default("https://tiles.openfreemap.org/styles/positron"),
});

export const Env = EnvSchema.parse({
	otpUrl: process.env.EXPO_PUBLIC_OTP_URL,
	photonUrl: process.env.EXPO_PUBLIC_PHOTON_URL,
	mapStyleUrl: process.env.EXPO_PUBLIC_MAP_STYLE_URL,
});

export const OTP_GRAPHQL_URL = `${Env.otpUrl}/otp/gtfs/v1`;
