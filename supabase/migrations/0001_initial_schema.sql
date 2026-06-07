-- ============================================================
-- 0001_initial_schema.sql
-- ============================================================

-- profiles (Supabase Auth の users を拡張)
create table if not exists profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url   text,
  created_at   timestamptz not null default now()
);

alter table profiles enable row level security;

create policy "profiles: 本人のみ参照・更新"
  on profiles for all
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- auth.users に新規ユーザーが登録されたら自動でプロフィールを作成する
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================
-- roadmaps
-- ============================================================
create table if not exists roadmaps (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references profiles(id) on delete cascade,
  title       text not null,
  purpose     text not null,  -- 必須: なぜこのロードマップを作るか
  life_path   text check (life_path in ('employee','side_job','entrepreneur','life_shift')),
  description text,
  start_date  date,
  end_date    date,
  cover_color text,
  is_public   boolean not null default false,
  public_slug text unique,
  archived_at timestamptz,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

alter table roadmaps enable row level security;

create policy "roadmaps: 本人のみ全操作"
  on roadmaps for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "roadmaps: 公開は誰でも参照可"
  on roadmaps for select
  using (is_public = true);

-- ============================================================
-- phases
-- ============================================================
create table if not exists phases (
  id          uuid primary key default gen_random_uuid(),
  roadmap_id  uuid not null references roadmaps(id) on delete cascade,
  title       text not null,
  start_date  date,
  end_date    date,
  color       text,
  position    integer not null default 0,
  created_at  timestamptz not null default now()
);

alter table phases enable row level security;

create policy "phases: ロードマップ所有者のみ全操作"
  on phases for all
  using (
    exists (
      select 1 from roadmaps
      where roadmaps.id = phases.roadmap_id
        and roadmaps.user_id = auth.uid()
    )
  );

create policy "phases: 公開ロードマップは誰でも参照可"
  on phases for select
  using (
    exists (
      select 1 from roadmaps
      where roadmaps.id = phases.roadmap_id
        and roadmaps.is_public = true
    )
  );

-- ============================================================
-- items
-- ============================================================
create table if not exists items (
  id          uuid primary key default gen_random_uuid(),
  phase_id    uuid not null references phases(id) on delete cascade,
  parent_id   uuid references items(id) on delete cascade,  -- Phase 2 以降でUI実装
  title       text not null,
  description text,
  type        text not null default 'task' check (type in ('milestone','task','goal')),
  status      text not null default 'not_started'
                check (status in ('not_started','in_progress','completed','skipped')),
  priority    text not null default 'medium' check (priority in ('low','medium','high')),
  progress    integer not null default 0 check (progress between 0 and 100),
  due_date    date,
  note        text,
  position    integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

alter table items enable row level security;

create policy "items: フェーズのロードマップ所有者のみ全操作"
  on items for all
  using (
    exists (
      select 1 from phases
      join roadmaps on roadmaps.id = phases.roadmap_id
      where phases.id = items.phase_id
        and roadmaps.user_id = auth.uid()
    )
  );

create policy "items: 公開ロードマップは誰でも参照可"
  on items for select
  using (
    exists (
      select 1 from phases
      join roadmaps on roadmaps.id = phases.roadmap_id
      where phases.id = items.phase_id
        and roadmaps.is_public = true
    )
  );

-- updated_at 自動更新トリガー
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger roadmaps_updated_at
  before update on roadmaps
  for each row execute procedure update_updated_at();

create trigger items_updated_at
  before update on items
  for each row execute procedure update_updated_at();
