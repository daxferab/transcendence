import { z } from 'zod';
import
{
    idSchema,
    isoDateTimeSchema,
    focusCategorySchema,
    timerKindSchema,
} from './common.js';

const focusTimerStartSchema = z.object({
  kind: z.literal('FOCUS'),
  plannedSeconds: z.number().int().min(10 * 60).max(90 * 60),
  category: focusCategorySchema,
}).strict(); //importante para no permintir más campos

const breakTimerStartSchema = z.object({
  kind: z.literal('BREAK'),
  plannedSeconds: z.number().int().min(5 * 60).max(30 * 60),
}).strict(); //importante para no permintir más campos

// unifico en un solo esquema para iniciar tempo:
export const startTimerRequestSchema = z.discriminatedUnion('kind', [
  focusTimerStartSchema,
  breakTimerStartSchema,
]);

export const activeTimerSchema = z.object({
  sessionId: idSchema,
  kind: timerKindSchema,
  category: focusCategorySchema.nullable(),
  startedAt: isoDateTimeSchema,
  endsAt: isoDateTimeSchema,
  plannedSeconds: z.number().int().positive(),
});

export const getTimerResponseSchema = z.object({
  timer: activeTimerSchema.nullable(),
});

export const startTimerResponseSchema = z.object({
  timer: activeTimerSchema,
});

export const completeTimerRequestSchema = z.object({
  sessionId: idSchema,
}).strict();


//IMPORTANTE-> revisar que actualSeconds no supere plannedSeconds
export const completedSessionSchema = z.object({
  sessionId: idSchema,
  kind: timerKindSchema,
  status: z.literal('COMPLETED'),
  startedAt: isoDateTimeSchema,
  endedAt: isoDateTimeSchema,
  plannedSeconds: z.number().int().positive(),
  actualSeconds: z.number().int().nonnegative(), //comprobar que no supera planned seconds?
});

export const completeTimerResponseSchema = z.object({
  session: completedSessionSchema,
  //xp?
});

export const abandonTimerRequestSchema = z.object({
  sessionId: idSchema,
}).strict();

export const abandonedSessionSchema = z.object({
  sessionId: idSchema,
  kind: timerKindSchema,
  status: z.literal('ABANDONED'),
  startedAt: isoDateTimeSchema,
  endedAt: isoDateTimeSchema,
  plannedSeconds: z.number().int().positive(),
  actualSeconds: z.number().int().nonnegative(), //comprobar tambien?
});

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