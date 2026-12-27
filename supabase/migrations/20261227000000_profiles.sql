create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  avatar_url text,
  timezone text not null default 'Asia/Kuala_Lumpur',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Hanya user yang login boleh akses, dan hanya row sendiri
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (display_name, avatar_url, timezone) on public.profiles to authenticated;

create policy "Baca profile sendiri" on public.profiles
  for select to authenticated
  using ((select auth.uid()) = id);

create policy "Kemas kini profile sendiri" on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- Profile dicipta automatik bila user baru didaftarkan
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, split_part(new.email, '@', 1));
  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
