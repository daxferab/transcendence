import { z } from 'zod';

export const heatmapQuerySchema = z.object({
  username: z.string().trim().min(1).optional(),
}).strict();

export const leaderboardQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
}).strict();

export type HeatmapQuery = z.infer<typeof heatmapQuerySchema>;
export type LeaderboardQuery = z.infer<typeof leaderboardQuerySchema>;