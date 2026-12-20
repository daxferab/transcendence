import { z } from "zod";

// evitamos conflicto con /profile/me
function forbiddenUser(value: string)
{
	return !(value === "me" || value === "search")
}
//parametros:
//--> username: añadir más cosas?
//--> pass: mayusc, minus, num???
export const registerRequestSchema = z.object({
  email: z.string().trim().max(64).pipe(z.email()), //así .trim() limpia el valor antes de validarlo
  username: z.string().trim().min(1).max(30).regex(/^[a-z0-9_]+$/).refine(forbiddenUser),
  password: z.string().min(10).max(64),
}).strict();

//en login no volvemos a comprobar longitud de contraseña
export const loginRequestSchema = z.object({
email: z.string().trim().max(64).pipe(z.email()),
password: z.string().min(1).max(64),
}).strict();

export type RegisterRequest = z.infer<typeof registerRequestSchema>;
export type LoginRequest = z.infer<typeof loginRequestSchema>;