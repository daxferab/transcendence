import { z } from 'zod';
import
{
    idSchema,
    isoDateTimeSchema,
    timerDurationSecondsSchema,
} from './common.js';

export const startTimerRequestSchema = z.object({
  plannedSeconds: timerDurationSecondsSchema,
}).strict();

export const activeTimerSchema = z.object({
  sessionId: idSchema,
  startedAt: isoDateTimeSchema,
  endsAt: isoDateTimeSchema,
  plannedSeconds: timerDurationSecondsSchema
}).strict();;


export const getTimerResponseSchema = z.object({
  timer: activeTimerSchema.nullable(), //puede no haber ningun temporizador activo por eso null.
});

export const startTimerResponseSchema = z.object({
  timer: activeTimerSchema,
});

export const completeTimerRequestSchema = z.object({
  sessionId: idSchema,
}).strict();



export const completedSessionSchema = z.object({
  sessionId: idSchema,
  status: z.literal('COMPLETED'),
  startedAt: isoDateTimeSchema,
  endedAt: isoDateTimeSchema,
  plannedSeconds: timerDurationSecondsSchema,
  actualSeconds: z.number().int().nonnegative(),
}).strict().refine(
  (session: { actualSeconds: number; plannedSeconds: number }) =>
    session.actualSeconds <= session.plannedSeconds,
  { message: 'actualSeconds cannot exceed plannedSeconds' },
);

export const completeTimerResponseSchema = z.object({
  session: completedSessionSchema,
});

export const abandonTimerRequestSchema = z.object({
  sessionId: idSchema,
}).strict();

export const abandonedSessionSchema = z.object({
  sessionId: idSchema,
  status: z.literal('ABANDONED'),
  startedAt: isoDateTimeSchema,
  endedAt: isoDateTimeSchema,
  plannedSeconds: timerDurationSecondsSchema,
  actualSeconds: z.number().int().nonnegative(), //que no super planned seconds??? o hay margen?
}).strict().refine(
  (session: { actualSeconds: number; plannedSeconds: number }) =>
    session.actualSeconds <= session.plannedSeconds,
  { message: 'actualSeconds cannot exceed plannedSeconds' },
);

export const abandonTimerResponseSchema = z.object({
  session: abandonedSessionSchema,
});


export type StartTimerRequest = z.infer<typeof startTimerRequestSchema>;
export type ActiveTimer = z.infer<typeof activeTimerSchema>;
export type GetTimerResponse = z.infer<typeof getTimerResponseSchema>;
export type StartTimerResponse = z.infer<typeof startTimerResponseSchema>;
export type CompleteTimerRequest = z.infer<typeof completeTimerRequestSchema>;
export type CompleteTimerResponse = z.infer<typeof completeTimerResponseSchema>;
export type AbandonTimerRequest = z.infer<typeof abandonTimerRequestSchema>;
export type AbandonTimerResponse = z.infer<typeof abandonTimerResponseSchema>;
