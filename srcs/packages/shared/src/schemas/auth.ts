import { z } from "zod";
//parametros:
//--> username: añadir más cosas?
//--> pass: mayusc, minus, num???
export const registerRequestSchema = z.object({
  email: z.email().trim(),
  username: z.string().trim().min(1).max(30),
  password: z.string().min(4).max(50),
}).strict();

//en login no volvemos a comprobar longitud de contraseña
export const loginRequestSchema = z.object({
  email: z.email().trim(),
  password: z.string().min(1),
}).strict();

export type RegisterRequest = z.infer<typeof registerRequestSchema>;
export type LoginRequest = z.infer<typeof loginRequestSchema>;