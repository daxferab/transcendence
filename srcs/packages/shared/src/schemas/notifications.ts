import { z } from 'zod';
import { idSchema, isoDateTimeSchema } from './common.js';

export const notificationTypeSchema = z.enum([
  'TASK_CREATED',
  'TASK_UPDATED',
  'TASK_COMPLETED',
  'TASK_DELETED',
  'TIMER_COMPLETED',
  'ACHIEVEMENT_UNLOCKED',
  'LEVEL_UP',
  //xp earned??
  'FRIEND_REQUEST_RECEIVED',
  'FRIEND_REQUEST_ACCEPTED',
  //friend rejected??
  'PROFILE_UPDATED',
]);

export const notificationSchema = z.object({
  id: idSchema,
  type: notificationTypeSchema,
  data: z.record(z.string(), z.unknown()), //habra que crear esquemas para cada notifición
  createdAt: isoDateTimeSchema,
  readAt: isoDateTimeSchema.nullable(),
});

export const listNotificationsQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(50).default(20),
  cursor: idSchema.optional(),
});

export const listNotificationsResponseSchema = z.object({
  notifications: z.array(notificationSchema),
  nextCursor: idSchema.nullable(),
});

//maximo de 50 ids para probar pero es modificable
export const markNotificationsReadRequestSchema = z.object({
  ids: z.array(idSchema).min(1).max(50),
});

export const markNotificationsReadResponseSchema = z.object({
  updatedCount: z.number().int().nonnegative(),
});

export type Notification = z.infer<typeof notificationSchema>;
export type NotificationType = z.infer<typeof notificationTypeSchema>;
export type ListNotificationsQuery = z.infer<typeof listNotificationsQuerySchema>;
export type ListNotificationsResponse = z.infer<typeof listNotificationsResponseSchema>;
export type MarkNotificationsReadRequest = z.infer<typeof markNotificationsReadRequestSchema>;