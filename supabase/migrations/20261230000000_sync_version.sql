-- The server owns the version number
create function public.bump_version() returns trigger
language plpgsql set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    new.version := 1;
  else
    new.version := old.version + 1;
  end if;
  return new;
end;
$$;

create trigger task_lists_version before insert or update on public.task_lists
  for each row execute function public.bump_version();
create trigger tasks_version before insert or update on public.tasks
  for each row execute function public.bump_version();
