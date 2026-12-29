alter table public.devotionals
  add column photo_url text,
  add column photo_alt text;

alter table public.prayer_requests
  add column phone text check (phone is null or char_length(phone) <= 32),
  add column wants_call boolean not null default false,
  add column best_time_to_call text check (best_time_to_call is null or char_length(best_time_to_call) <= 120),
  add column read_at timestamptz;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'devotional-photos',
  'devotional-photos',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update set
  public = true,
  file_size_limit = 5242880,
  allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];

drop policy if exists "Admins can upload devotional photos" on storage.objects;
create policy "Admins can upload devotional photos"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'devotional-photos'
    and (select public.is_admin())
  );

drop policy if exists "Admins can update devotional photos" on storage.objects;
create policy "Admins can update devotional photos"
  on storage.objects for update to authenticated
  using (bucket_id = 'devotional-photos' and (select public.is_admin()))
  with check (bucket_id = 'devotional-photos' and (select public.is_admin()));

drop policy if exists "Admins can delete devotional photos" on storage.objects;
create policy "Admins can delete devotional photos"
  on storage.objects for delete to authenticated
  using (bucket_id = 'devotional-photos' and (select public.is_admin()));
