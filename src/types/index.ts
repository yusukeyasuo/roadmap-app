import type { Database, LifePath, ItemType, ItemStatus, Priority } from "./supabase";

export type { LifePath, ItemType, ItemStatus, Priority };

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Roadmap = Database["public"]["Tables"]["roadmaps"]["Row"];
export type Phase = Database["public"]["Tables"]["phases"]["Row"];
export type Item = Database["public"]["Tables"]["items"]["Row"];

export type RoadmapWithPhases = Roadmap & {
  phases: (Phase & { items: Item[] })[];
};
