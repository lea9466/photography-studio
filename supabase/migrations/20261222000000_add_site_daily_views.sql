-- Public-site visit counter (PRO "כניסות לאתר" page). One row per studio per
-- day (Israel time). Counted by a small browser beacon on every public-site
-- page (components/photographer/SiteViewBeacon.tsx -> /api/site-view), so
-- cached pages are counted too. Nothing personal is stored: no IP, no user
-- agent, no visitor id — only the two daily totals.
--
--   views    = page loads (a refresh of the same page in the same tab is not
--              counted again)
--   visitors = distinct browsers that day (a date kept in the visitor's own
--              localStorage decides "first visit today")
--
-- Service-role only: written by the API route, read by the dashboard page.

begin;

create table public.site_daily_views (
  user_id uuid not null references public.users (id) on delete cascade,
  day date not null,
  views integer not null default 0,
  visitors integer not null default 0,
  primary key (user_id, day)
);

comment on table public.site_daily_views is
  'Public-site page views and distinct visitors per studio per Israel-time day. No personal data.';

alter table public.site_daily_views enable row level security;

revoke all on table public.site_daily_views from anon, authenticated;

-- Atomic upsert-increment so two simultaneous visits never overwrite each other.
create or replace function public.record_site_view(p_user_id uuid, p_new_visitor boolean)
returns void
language sql
security definer
set search_path = public
as $$
  insert into public.site_daily_views (user_id, day, views, visitors)
  values (
    p_user_id,
    (now() at time zone 'Asia/Jerusalem')::date,
    1,
    case when p_new_visitor then 1 else 0 end
  )
  on conflict (user_id, day) do update
  set
    views = site_daily_views.views + 1,
    visitors = site_daily_views.visitors + case when p_new_visitor then 1 else 0 end;
$$;

revoke all on function public.record_site_view(uuid, boolean) from public;
grant execute on function public.record_site_view(uuid, boolean) to service_role;

commit;
