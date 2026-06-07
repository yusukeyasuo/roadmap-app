import { z } from "zod";

export const lifePaths = [
  "employee",
  "side_job",
  "entrepreneur",
  "life_shift",
] as const;

export const lifePathLabels: Record<(typeof lifePaths)[number], string> = {
  employee: "充実した会社員",
  side_job: "本業 ＋ 副業",
  entrepreneur: "起業・独立",
  life_shift: "ライフシフト",
};

export const roadmapSchema = z.object({
  title: z.string().min(1, "タイトルを入力してください").max(100),
  purpose: z
    .string()
    .min(1, "目的を入力してください（なぜこのロードマップを作るか）")
    .max(500),
  life_path: z.enum(lifePaths).nullable(),
  description: z.string().max(1000).nullable(),
  start_date: z.string().nullable(),
  end_date: z.string().nullable(),
  cover_color: z.string().nullable(),
});

export type RoadmapFormValues = z.infer<typeof roadmapSchema>;
