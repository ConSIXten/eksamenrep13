import { z } from "zod";

export const loginSchema = z.object({
    email: z.email("indtast en gyldig email"),
    password: z.string().min(6, "password skal være mindst 6 tegn langt")
});

