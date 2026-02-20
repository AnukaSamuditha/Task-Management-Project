import z from "zod";

export const taskCreateSchema = z.object({
  name: z.string().min(3).max(50),
  description: z.string().min(5).max(300),
  priority: z.enum(["low", "medium", "high"]),
  status: z.enum(["todo", "in_progress", "done"]),
});

export const taskUpdateSchema = z.object({
  name: z.string().min(3).max(50).optional(),
  description: z.string().min(5).max(300).optional(),
  priority: z.enum(["low", "medium", "high"]).optional(),
  status: z.enum(["todo", "in_progress", "done"]).optional(),
});
