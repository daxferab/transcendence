import { z } from 'zod';
import { activeTimerSchema } from './timer.js';
import { idSchema, isoDateTimeSchema } from './common.js';

export const presenceStatusSchema = z.enum([
  'OFFLINE',
  'ONLINE',
  'FOCUSING',
]);

//modificado para que offline y online no tengan fecha
export const presenceUpdateSchema = z.discriminatedUnion('status', [
  z.object({
    userId: idSchema,
    status: z.literal('OFFLINE'),
    endsAt: z.null(),
  }).strict(),
  z.object({
    userId: idSchema,
    status: z.literal('ONLINE'),
    endsAt: z.null(),
  }).strict(),
  z.object({
    userId: idSchema,
    status: z.literal('FOCUSING'),
    endsAt: isoDateTimeSchema,
  }).strict(),
]);

export const timerSyncSchema = z.object({
  timer: activeTimerSchema.nullable(), //null cuando usuario no tieme tempo activo
}).strict();

export const leaderboardUpdateSchema = z.object({
  updatedAt: isoDateTimeSchema,
}).strict();

export type PresenceUpdate = z.infer<typeof presenceUpdateSchema>;
export type TimerSync = z.infer<typeof timerSyncSchema>;
export type LeaderboardUpdate = z.infer<typeof leaderboardUpdateSchema>;

