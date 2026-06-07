import { z } from "zod";

export const itemSchema = z.object({
  title: z.string().min(1, "タイトルを入力してください").max(200),
  description: z.string().max(1000).nullable(),
  type: z.enum(["milestone", "task", "goal"]),
  status: z.enum(["not_started", "in_progress", "completed", "skipped"]),
  priority: z.enum(["low", "medium", "high"]),
  progress: z.number().min(0).max(100),
  due_date: z.string().nullable(),
  note: z.string().max(2000).nullable(),
});

export type ItemFormValues = z.infer<typeof itemSchema>;
