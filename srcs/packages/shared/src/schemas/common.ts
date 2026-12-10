import { z } from 'zod';

export const idSchema = z.string().min(1);
//aceptamos fechas ISO para que no dependan del huso horario del navegador
export const isoDateTimeSchema = z.iso.datetime({ offset: true });

export const timerDurationSecondsSchema = z
  .number()
  .int()
  .min(60)
  .max(86_400);

export const taskSchema = z.object({
  id: idSchema,
  title: z.string().min(1),
  done: z.boolean(),
  doneAt: isoDateTimeSchema.nullable(),
  position: z.number().int().nonnegative(),
  createdAt: isoDateTimeSchema,
  updatedAt: isoDateTimeSchema,
});

export type Task = z.infer<typeof taskSchema>;
//creamos el tipo Task a partir del esquema de Zod.
//Zod comprueba los datos cuando se ejecuta el programa
//mientras que TypeScript utiliza este tipo para ayudarnos al programar.
// -->> así no tenemos que definir las propiedades dos veces.