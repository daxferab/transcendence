import { z } from "zod";
//parametros:
//--> username: añadir más cosas?
//--> pass: mayusc, minus, num???
export const registerRequestSchema = z.object({
  email: z.string().trim().pipe(z.email()), //así .trim() limpia el valor antes de validarlo
  username: z.string().trim().min(1).max(30),
  password: z.string().min(10),
}).strict();

//en login no volvemos a comprobar longitud de contraseña
export const loginRequestSchema = z.object({
email: z.string().trim().pipe(z.email()),
password: z.string().min(1),
}).strict();

export type RegisterRequest = z.infer<typeof registerRequestSchema>;
export type LoginRequest = z.infer<typeof loginRequestSchema>;