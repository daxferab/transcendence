import { z } from 'zod';
import { idSchema } from './common.js';

export const searchUsersQuerySchema = z.object({
  q: z.string().trim().default(''),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
}).strict();

export const createFriendRequestSchema = z.object({
  userId: idSchema,
}).strict();

export const friendRequestParamsSchema = z.object({
  id: idSchema,
}).strict();

export const friendParamsSchema = z.object({
  userId: idSchema,
}).strict();

export const friendshipStatusSchema = z.enum([
  'PENDING',
  'ACCEPTED',
  //rejected??
]);

export const friendshipSchema = z.object({
  id: idSchema,
  userId: idSchema,
  status: friendshipStatusSchema,
}).strict();

export const listFriendsResponseSchema = z.object({
  friends: z.array(friendshipSchema),
}).strict();

export const listFriendRequestsResponseSchema = z.object({
  requests: z.array(friendshipSchema),
}).strict();

export const friendRequestResponseSchema = z.object({
  friendship: friendshipSchema,
}).strict();

export const removeFriendResponseSchema = z.object({
  success: z.boolean(),
}).strict();

export type SearchUsersQuery = z.infer<typeof searchUsersQuerySchema>;
export type CreateFriendRequest = z.infer<typeof createFriendRequestSchema>;
export type FriendRequestParams = z.infer<typeof friendRequestParamsSchema>;
export type FriendParams = z.infer<typeof friendParamsSchema>;
export type FriendshipStatus = z.infer<typeof friendshipStatusSchema>;
export type Friendship = z.infer<typeof friendshipSchema>;
