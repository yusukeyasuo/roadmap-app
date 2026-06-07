// このファイルは `npx supabase gen types typescript` で自動生成する。
// Supabase プロジェクト接続後に regenerate すること。

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type LifePath =
  | "employee"
  | "side_job"
  | "entrepreneur"
  | "life_shift";

export type ItemType = "milestone" | "task" | "goal";

export type ItemStatus =
  | "not_started"
  | "in_progress"
  | "completed"
  | "skipped";

export type Priority = "low" | "medium" | "high";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          display_name: string | null;
          avatar_url: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          display_name?: string | null;
          avatar_url?: string | null;
          created_at?: string;
        };
        Update: {
          display_name?: string | null;
          avatar_url?: string | null;
        };
      };
      roadmaps: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          purpose: string;
          life_path: LifePath | null;
          description: string | null;
          start_date: string | null;
          end_date: string | null;
          cover_color: string | null;
          is_public: boolean;
          public_slug: string | null;
          archived_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          purpose: string;
          life_path?: LifePath | null;
          description?: string | null;
          start_date?: string | null;
          end_date?: string | null;
          cover_color?: string | null;
          is_public?: boolean;
          public_slug?: string | null;
          archived_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          purpose?: string;
          life_path?: LifePath | null;
          description?: string | null;
          start_date?: string | null;
          end_date?: string | null;
          cover_color?: string | null;
          is_public?: boolean;
          public_slug?: string | null;
          archived_at?: string | null;
          updated_at?: string;
        };
      };
      phases: {
        Row: {
          id: string;
          roadmap_id: string;
          title: string;
          start_date: string | null;
          end_date: string | null;
          color: string | null;
          position: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          roadmap_id: string;
          title: string;
          start_date?: string | null;
          end_date?: string | null;
          color?: string | null;
          position?: number;
          created_at?: string;
        };
        Update: {
          title?: string;
          start_date?: string | null;
          end_date?: string | null;
          color?: string | null;
          position?: number;
        };
      };
      items: {
        Row: {
          id: string;
          phase_id: string;
          parent_id: string | null;
          title: string;
          description: string | null;
          type: ItemType;
          status: ItemStatus;
          priority: Priority;
          progress: number;
          due_date: string | null;
          note: string | null;
          position: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          phase_id: string;
          parent_id?: string | null;
          title: string;
          description?: string | null;
          type?: ItemType;
          status?: ItemStatus;
          priority?: Priority;
          progress?: number;
          due_date?: string | null;
          note?: string | null;
          position?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          description?: string | null;
          type?: ItemType;
          status?: ItemStatus;
          priority?: Priority;
          progress?: number;
          due_date?: string | null;
          note?: string | null;
          position?: number;
          updated_at?: string;
        };
      };
    };
  };
}
