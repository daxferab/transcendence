import { z } from 'zod';

// Códigos estables compartidos por backend y frontend.
// El backend los devuelve; el frontend los usa para buscar la traducción.
export const apiErrorCodeSchema = z.enum([
  // Errores generales
  'INVALID_REQUEST',
  'UNAUTHENTICATED',
  'INVALID_CREDENTIALS',
  'FORBIDDEN',
  'RESOURCE_NOT_FOUND',
  'RATE_LIMITED',
  'INTERNAL_ERROR',

  // Temporizador
  'INVALID_TIMER_DURATION',
  'INVALID_TIMER_CATEGORY',
  'TIMER_ALREADY_RUNNING',
  'TIMER_NOT_FOUND',
  'TIMER_NOT_FINISHED',
  'TIMER_ALREADY_FINISHED',

  // Tareas
  'INVALID_TASK',
  'TASK_NOT_FOUND',

  // Notificaciones
  'INVALID_NOTIFICATION',
]);

// Comprueba que la respuesta del backend tenga el formato acordado.
// No decide cuándo ocurre el error ni qué estado HTTP debe usar.
export const apiErrorResponseSchema = z.object({
  error: apiErrorCodeSchema,
}).strict();

export type ApiErrorCode = z.infer<typeof apiErrorCodeSchema>;
export type ApiErrorResponse = z.infer<typeof apiErrorResponseSchema>;