import { z } from 'zod';
import { activeTimerSchema } from './timer.js';
import {
  focusCategorySchema,
  idSchema,
  isoDateTimeSchema,
  timerKindSchema,
} from './common.js';

export const presenceStatusSchema = z.enum([
  'OFFLINE',
  'ONLINE',
  'FOCUSING',
]);

//MODIFICACIÓN PENDIENTE:
//Ahora mismo permite que haya fecha en ONLINE y OFFLINE.
//solo queremos fecha para FOCUSING, lo demás --> NULL
export const presenceUpdateSchema = z.object({
  userId: idSchema,
  status: presenceStatusSchema,
  endsAt: isoDateTimeSchema.nullable(), //modificar con un condicional??
});

export const timerSyncSchema = z.object({
  timer: activeTimerSchema.nullable(), //null cuando usuario no tieme tempo activo
});

export const leaderboardUpdateSchema = z.object({
  scope: z.literal('friends'),
  updatedAt: isoDateTimeSchema,
});

export type PresenceUpdate = z.infer<typeof presenceUpdateSchema>;
export type TimerSync = z.infer<typeof timerSyncSchema>;
export type LeaderboardUpdate = z.infer<typeof leaderboardUpdateSchema>;