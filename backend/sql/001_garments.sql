-- Laundry Assistant: garment schema
-- NULL in a care column means "unknown", never "safe".

create table public.garments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 100),
  category text not null check (category in (
    'top', 'bottom', 'dress', 'outerwear', 'underwear', 'socks',
    'activewear', 'sleepwear', 'bedding', 'towel', 'accessory', 'other'
  )),
  color_group text not null check (color_group in (
    'white', 'light', 'dark', 'bright', 'multicolor'
  )),
  color_name text check (char_length(color_name) <= 50),
  may_bleed boolean not null default false,
  photo_path text,

  -- Care instructions (NULL = unknown)
  wash_method text check (wash_method in (
    'machine', 'hand', 'dry_clean_only', 'do_not_wash'
  )),
  max_wash_temp_c smallint check (max_wash_temp_c in (30, 40, 50, 60, 70, 95)),
  cycle text check (cycle in ('normal', 'gentle', 'delicate')),
  bleach text check (bleach in ('any', 'non_chlorine', 'do_not_bleach')),
  tumble_dry text check (tumble_dry in ('normal', 'low', 'do_not_tumble_dry')),
  ironing text check (ironing in ('high', 'medium', 'low', 'do_not_iron')),
  care_notes text check (char_length(care_notes) <= 500),

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index garments_user_id_idx on public.garments (user_id);

create table public.garment_fabrics (
  id uuid primary key default gen_random_uuid(),
  garment_id uuid not null references public.garments (id) on delete cascade,
  fabric text not null check (fabric in (
    'cotton', 'polyester', 'wool', 'silk', 'linen', 'nylon', 'viscose',
    'acrylic', 'elastane', 'cashmere', 'leather', 'denim', 'other'
  )),
  percent smallint not null check (percent between 1 and 100),
  unique (garment_id, fabric)
);

create index garment_fabrics_garment_id_idx on public.garment_fabrics (garment_id);

create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger garments_set_updated_at
before update on public.garments
for each row execute function public.set_updated_at();

-- Row Level Security: users can only touch their own rows
alter table public.garments enable row level security;
alter table public.garment_fabrics enable row level security;

create policy "Users manage their own garments"
on public.garments for all to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Users manage fabrics of their own garments"
on public.garment_fabrics for all to authenticated
using (exists (
  select 1 from public.garments g
  where g.id = garment_id and g.user_id = (select auth.uid())
))
with check (exists (
  select 1 from public.garments g
  where g.id = garment_id and g.user_id = (select auth.uid())
));