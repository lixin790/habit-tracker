-- ============================================================
-- 习惯打卡系统 Supabase 初始化脚本
-- 使用方式：Supabase 控制台 -> SQL Editor -> 粘贴全部内容 -> Run
-- 可重复执行（幂等）
-- ============================================================

-- 1. 扩展：gen_random_uuid()
create extension if not exists pgcrypto;

-- 2. 习惯表
create table if not exists public.habits (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null references auth.users(id) on delete cascade,
  name             text not null check (char_length(name) between 1 and 50),
  target_frequency text not null default 'daily'
                   check (target_frequency in ('daily', 'weekly')),
  created_at       timestamptz not null default now()
);

-- 3. 打卡记录表（同一习惯同一天唯一）
create table if not exists public.check_ins (
  id         uuid primary key default gen_random_uuid(),
  habit_id   uuid not null references public.habits(id) on delete cascade,
  user_id    uuid not null references auth.users(id) on delete cascade,
  check_date date not null default current_date,
  created_at timestamptz not null default now(),
  unique (habit_id, check_date)
);

-- 4. 索引
create index if not exists habits_user_id_idx on public.habits (user_id);
create index if not exists check_ins_user_id_idx on public.check_ins (user_id);
create index if not exists check_ins_habit_date_idx on public.check_ins (habit_id, check_date);

-- 5. 启用 RLS（默认拒绝所有访问）
alter table public.habits enable row level security;
alter table public.check_ins enable row level security;

-- 6. RLS 策略：habits 仅本人可增删改查
drop policy if exists "habits_select_own" on public.habits;
create policy "habits_select_own" on public.habits
  for select using (auth.uid() = user_id);

drop policy if exists "habits_insert_own" on public.habits;
create policy "habits_insert_own" on public.habits
  for insert with check (auth.uid() = user_id);

drop policy if exists "habits_update_own" on public.habits;
create policy "habits_update_own" on public.habits
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "habits_delete_own" on public.habits;
create policy "habits_delete_own" on public.habits
  for delete using (auth.uid() = user_id);

-- 7. RLS 策略：check_ins 仅本人可增删改查
drop policy if exists "check_ins_select_own" on public.check_ins;
create policy "check_ins_select_own" on public.check_ins
  for select using (auth.uid() = user_id);

drop policy if exists "check_ins_insert_own" on public.check_ins;
create policy "check_ins_insert_own" on public.check_ins
  for insert with check (
    auth.uid() = user_id
    and exists (
      select 1 from public.habits h
      where h.id = habit_id and h.user_id = auth.uid()
    )
  );

drop policy if exists "check_ins_update_own" on public.check_ins;
create policy "check_ins_update_own" on public.check_ins
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "check_ins_delete_own" on public.check_ins;
create policy "check_ins_delete_own" on public.check_ins
  for delete using (auth.uid() = user_id);
