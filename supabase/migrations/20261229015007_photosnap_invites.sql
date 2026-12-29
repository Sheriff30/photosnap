-- Photosnap, in its own schema: the Supabase project is shared by the portfolio's apps.
create schema if not exists photosnap;
grant usage on schema photosnap to anon, authenticated, service_role;

-- The line for an invite. One place to an address.
create table photosnap.invites (
  place bigint generated always as identity (start with 101) primary key,
  email text not null unique check (char_length(email) <= 254 and email like '%_@_%._%'),
  name text not null check (char_length(name) between 1 and 100),
  plan text not null check (plan in ('basic', 'pro', 'business')),
  billing text not null check (billing in ('monthly', 'yearly')),
  created_at timestamptz not null default now()
);
create index invites_created_at_idx on photosnap.invites (created_at);

-- The stories a person keeps.
create table photosnap.saves (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  slug text not null check (slug ~ '^[a-z0-9-]{1,40}$'),
  created_at timestamptz not null default now(),
  primary key (user_id, slug)
);

alter table photosnap.invites enable row level security;
alter table photosnap.saves enable row level security;

grant select, insert (slug), delete on photosnap.saves to authenticated;
create policy "People see what they saved" on photosnap.saves for select to authenticated using (user_id = (select auth.uid()));
create policy "People save for themselves" on photosnap.saves for insert to authenticated with check (user_id = (select auth.uid()));
create policy "People remove what they saved" on photosnap.saves for delete to authenticated using (user_id = (select auth.uid()));

-- The only way into the line. Asking again answers with the same place and changes nothing: anyone can type an address.
create function photosnap.request_invite(name text, email text, plan text, billing text) returns bigint
language plpgsql security definer set search_path = '' as $$
declare
  address text := lower(trim(request_invite.email));
  found_place bigint;
begin
  perform pg_advisory_xact_lock(hashtextextended('photosnap.invites', 0));
  select i.place into found_place from photosnap.invites i where i.email = address;
  if found_place is null then
    if (select count(*) from photosnap.invites i where i.created_at > now() - interval '1 hour') >= 100 then
      raise exception 'busy' using errcode = 'P0001';
    end if;
    insert into photosnap.invites (email, name, plan, billing)
    values (address, trim(request_invite.name), request_invite.plan, request_invite.billing)
    returning place into found_place;
  end if;
  return found_place;
end;
$$;

revoke execute on all functions in schema photosnap from public;
grant execute on function photosnap.request_invite to anon, authenticated;
