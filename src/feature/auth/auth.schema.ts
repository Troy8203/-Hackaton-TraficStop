import { z } from "zod";
import { formRequired } from "@/shared/constants/validation.schema";

export const loginSchema = z.object({
	userName: z.string().min(1, formRequired).trim(),
	userAge: z
		.string()
		.min(1, formRequired)
		.regex(/^\d+$/, "Must be a valid number"),
});

export type LoginFormSchema = z.infer<typeof loginSchema>;
