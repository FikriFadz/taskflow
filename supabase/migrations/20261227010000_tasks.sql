create table public.task_lists (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null,
  color text,
  position integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  version integer not null default 1,
  unique (id, user_id)
);

create table public.tasks (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  list_id uuid,
  parent_id uuid,
  title text not null check (length(trim(title)) > 0),
  description text not null default '',
  status text not null default 'pending' check (status in ('pending', 'completed')),
  priority smallint not null default 0 check (priority between 0 and 4),
  due_at timestamptz,
  start_at timestamptz,
  is_starred boolean not null default false,
  recurrence_rule text,
  position integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  completed_at timestamptz,
  deleted_at timestamptz,
  version integer not null default 1,
  unique (id, user_id),
  -- list and parent must belong to the same user
  foreign key (list_id, user_id) references public.task_lists (id, user_id),
  foreign key (parent_id, user_id) references public.tasks (id, user_id)
    deferrable initially deferred
);

alter table public.task_lists enable row level security;
alter table public.tasks enable row level security;

-- No delete grant: we use soft delete (deleted_at)
revoke all on public.task_lists, public.tasks from anon, authenticated;
grant select, insert, update on public.task_lists, public.tasks to authenticated;

create policy "Own rows" on public.task_lists for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Own rows" on public.tasks for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
