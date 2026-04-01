create extension if not exists "pgcrypto";

create table if not exists public.team_profiles (
  id uuid primary key default gen_random_uuid(),
  display_name text not null,
  role text not null,
  photo_url text not null,
  updated_at timestamp with time zone not null default timezone('utc', now())
);

alter table public.team_profiles enable row level security;

drop policy if exists "Public can read team profiles" on public.team_profiles;
create policy "Public can read team profiles"
on public.team_profiles
for select
to anon, authenticated
using (true);

drop function if exists public.set_team_profiles_updated_at();
create function public.set_team_profiles_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

drop trigger if exists set_team_profiles_updated_at on public.team_profiles;
create trigger set_team_profiles_updated_at
before update on public.team_profiles
for each row
execute procedure public.set_team_profiles_updated_at();

insert into public.team_profiles (display_name, role, photo_url)
values
  (
    '?? ??????',
    '?????? ??? ?????? ?????',
    'https://images.pexels.com/photos/35240990/pexels-photo-35240990.jpeg?auto=compress&cs=tinysrgb&w=900'
  ),
  (
    '?????? ????',
    '???? ????? ??? /admin',
    'https://images.pexels.com/photos/32563087/pexels-photo-32563087.jpeg?auto=compress&cs=tinysrgb&w=900'
  )
on conflict do nothing;

