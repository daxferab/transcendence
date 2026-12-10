import { z } from 'zod';
import { idSchema, taskSchema } from './common.js';

export const listTasksResponseSchema = z.object({
  tasks: z.array(taskSchema),
});

export const createTaskRequestSchema = z.object({
  title: z.string().trim().min(1).max(200),
});

export const createTaskResponseSchema = z.object({
  task: taskSchema,
});

// revisa!! posicion queremos poner? y puede llagar vacio? 
//necesitamos solo un campo? todos opcionales?
export const updateTaskRequestSchema = z.object({
  title: z.string().trim().min(1).max(200).optional(),
  done: z.boolean().optional(),
  //position: z.number().int().nonnegative().optional(),
}).strict().refine(
  (value: { title?: string; done?: boolean }) => 
    Object.keys(value).length > 0,
  { message: 'At least one field must be provided' },
);

export const updateTaskParamsSchema = z.object({
  id: idSchema,
});

export const updateTaskResponseSchema = z.object({
  task: taskSchema,
});

export const deleteTaskParamsSchema = z.object({
  id: idSchema,
});

export type ListTasksResponse = z.infer<typeof listTasksResponseSchema>;
export type CreateTaskRequest = z.infer<typeof createTaskRequestSchema>;
export type CreateTaskResponse = z.infer<typeof createTaskResponseSchema>;
export type UpdateTaskRequest = z.infer<typeof updateTaskRequestSchema>;
export type UpdateTaskResponse = z.infer<typeof updateTaskResponseSchema>;