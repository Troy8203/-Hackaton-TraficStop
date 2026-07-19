import { z } from "zod";
import { formRequired } from "@/shared/constants/validation.schema";

export const userNameSchema = z.object({
	userName: z.string().min(1, formRequired).trim(),
});

export type UserNameSchema = z.infer<typeof userNameSchema>;
