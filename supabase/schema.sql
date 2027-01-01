-- =====================================================================
-- Rangka Event Rental: skema database Supabase
-- Jalankan sekali di Supabase: SQL Editor > New query > tempel > Run.
-- Setelah itu jalankan supabase/seed.sql untuk mengisi data awal.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------- Tipe data ----------
do $$ begin
  create type public.user_role as enum ('admin', 'karyawan');
exception when duplicate_object then null; end $$;
do $$ begin
  create type public.stock_status as enum ('ok', 'low', 'out');
exception when duplicate_object then null; end $$;
do $$ begin
  -- baru: baru masuk | dicek: admin sedang mengecek | quotation: quotation sudah dikirim
  -- dikonfirmasi: booking pasti (DP diterima) | selesai: acara selesai | batal: dibatalkan/ditolak
  create type public.request_status as enum ('baru', 'dicek', 'quotation', 'dikonfirmasi', 'selesai', 'batal');
exception when duplicate_object then null; end $$;
do $$ begin
  create type public.task_kind as enum ('kirim', 'pasang', 'bongkar', 'ambil', 'qc', 'lainnya');
exception when duplicate_object then null; end $$;
do $$ begin
  create type public.task_status as enum ('dijadwalkan', 'berjalan', 'selesai');
exception when duplicate_object then null; end $$;

-- ---------- Pengguna internal ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  email text,
  phone text,
  role public.user_role not null default 'karyawan',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- Setiap akun baru otomatis punya profil dengan peran 'karyawan'.
-- Peran admin hanya bisa diberikan oleh admin lain (atau lewat SQL untuk admin pertama).
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (new.id, new.email, coalesce(new.raw_user_meta_data ->> 'full_name', ''), 'karyawan')
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();
revoke all on function public.handle_new_user() from public, anon, authenticated;

create or replace function public.app_role() returns public.user_role
language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid() and active
$$;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce(public.app_role() = 'admin', false)
$$;

create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select public.app_role() is not null
$$;

-- ---------- Katalog ----------
create table if not exists public.categories (
  id text primary key,
  name text not null,
  code text not null,
  description text,
  terms text,
  art jsonb,
  sort int not null default 0
);

create table if not exists public.products (
  id text primary key,
  code text not null unique,
  name text not null,
  category_id text not null references public.categories (id) on update cascade,
  price integer not null check (price >= 0),
  unit text not null default 'unit',
  min_order integer not null default 1 check (min_order >= 1),
  stock_total integer not null default 0 check (stock_total >= 0),
  status public.stock_status not null default 'ok',
  popularity integer not null default 0,
  dimensions text,
  material text,
  note text,
  description text,
  art text,
  image_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------- Konten ----------
create table if not exists public.projects (
  id text primary key,
  name text not null,
  event_type text not null,
  location text,
  year int,
  description text,
  scene jsonb,
  aspect text not null default '4/3',
  image_url text,
  published boolean not null default true,
  sort int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.project_items (
  project_id text not null references public.projects (id) on delete cascade on update cascade,
  product_id text not null references public.products (id) on delete cascade on update cascade,
  qty_label text not null default '',
  primary key (project_id, product_id)
);

create table if not exists public.posts (
  id text primary key,
  title text not null,
  category text not null,
  published_at date not null default current_date,
  read_minutes int not null default 3,
  excerpt text,
  body text not null default '',
  thumb jsonb,
  image_url text,
  related text[] not null default '{}',
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.jobs (
  id bigint generated by default as identity primary key,
  title text not null,
  division text,
  location text,
  job_type text,
  description text,
  requirements text[] not null default '{}',
  active boolean not null default true,
  sort int not null default 0
);

-- ---------- Permintaan sewa (quotation) ----------
create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  ref text not null unique,
  status public.request_status not null default 'baru',
  start_date date not null,
  end_date date not null,
  event_type text,
  guests int,
  address text not null,
  city text not null,
  venue_type text,
  customer_name text not null,
  organization text,
  whatsapp text not null,
  email text,
  note text,
  estimate bigint not null default 0,
  quoted_total bigint,
  admin_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint dates_ok check (end_date >= start_date)
);

create table if not exists public.quote_items (
  id bigint generated by default as identity primary key,
  request_id uuid not null references public.quote_requests (id) on delete cascade,
  product_id text not null references public.products (id) on update cascade,
  qty int not null check (qty > 0),
  unit_price int not null check (unit_price >= 0),
  unique (request_id, product_id)
);
create index if not exists quote_requests_dates on public.quote_requests (start_date, end_date);
create index if not exists quote_items_product on public.quote_items (product_id);

-- ---------- Pesan masuk ----------
create table if not exists public.partner_applications (
  id bigint generated by default as identity primary key,
  name text not null check (char_length(name) <= 120),
  company text not null check (char_length(company) <= 160),
  partner_type text not null check (char_length(partner_type) <= 80),
  city text not null check (char_length(city) <= 100),
  email text not null check (char_length(email) <= 160),
  whatsapp text not null check (char_length(whatsapp) <= 30),
  message text check (char_length(message) <= 2000),
  status text not null default 'baru',
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id bigint generated by default as identity primary key,
  name text not null check (char_length(name) <= 120),
  whatsapp text not null check (char_length(whatsapp) <= 30),
  topic text check (char_length(topic) <= 80),
  message text not null check (char_length(message) <= 2000),
  handled boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------- Tugas karyawan ----------
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  request_id uuid references public.quote_requests (id) on delete set null,
  assignee uuid references public.profiles (id) on delete set null,
  task_date date not null,
  start_time time,
  kind public.task_kind not null default 'kirim',
  title text not null,
  location text,
  notes text,
  status public.task_status not null default 'dijadwalkan',
  checklist jsonb not null default '{}'::jsonb,
  proof_paths text[] not null default '{}',
  created_at timestamptz not null default now(),
  started_at timestamptz,
  completed_at timestamptz
);
create index if not exists tasks_assignee_date on public.tasks (assignee, task_date);

create table if not exists public.damage_reports (
  id bigint generated by default as identity primary key,
  task_id uuid references public.tasks (id) on delete cascade,
  product_id text references public.products (id) on update cascade,
  qty int not null default 1 check (qty > 0),
  description text not null check (char_length(description) <= 1000),
  photo_path text,
  reported_by uuid references public.profiles (id) on delete set null default auth.uid(),
  resolved boolean not null default false,
  created_at timestamptz not null default now()
);

-- updated_at otomatis
create or replace function public.touch_updated_at() returns trigger language plpgsql set search_path = public as $$
begin new.updated_at = now(); return new; end $$;
revoke all on function public.touch_updated_at() from public, anon, authenticated;
drop trigger if exists products_touch on public.products;
create trigger products_touch before update on public.products for each row execute function public.touch_updated_at();
drop trigger if exists requests_touch on public.quote_requests;
create trigger requests_touch before update on public.quote_requests for each row execute function public.touch_updated_at();

-- =====================================================================
-- Fungsi yang dipanggil website
-- =====================================================================

-- Formulir permintaan sewa publik. Harga diambil dari database, bukan dari browser.
create or replace function public.submit_quote_request(payload jsonb) returns text
language plpgsql security definer set search_path = public as $$
declare
  r_id uuid;
  r_ref text;
  it jsonb;
  p public.products%rowtype;
  per_day bigint := 0;
  n int;
  d_start date;
  d_end date;
  days int;
begin
  if jsonb_typeof(payload -> 'items') is distinct from 'array' or jsonb_array_length(payload -> 'items') = 0 then
    raise exception 'Daftar peralatan masih kosong';
  end if;
  if jsonb_array_length(payload -> 'items') > 60 then
    raise exception 'Daftar peralatan terlalu panjang';
  end if;
  d_start := (payload ->> 'start_date')::date;
  d_end := (payload ->> 'end_date')::date;
  days := d_end - d_start + 1;
  if d_start < current_date or days < 1 or days > 60 then
    raise exception 'Tanggal acara tidak valid';
  end if;
  if coalesce(trim(payload ->> 'customer_name'), '') = '' or coalesce(trim(payload ->> 'whatsapp'), '') = ''
     or coalesce(trim(payload ->> 'address'), '') = '' or coalesce(trim(payload ->> 'city'), '') = '' then
    raise exception 'Data wajib belum lengkap';
  end if;

  r_ref := 'RQ-' || to_char(now() at time zone 'Asia/Jakarta', 'YYYYMMDD') || '-' || upper(substr(md5(gen_random_uuid()::text), 1, 5));

  insert into public.quote_requests (ref, start_date, end_date, event_type, guests, address, city, venue_type,
    customer_name, organization, whatsapp, email, note)
  values (r_ref, d_start, d_end, left(payload ->> 'event_type', 60),
    case when (payload ->> 'guests') ~ '^\d{1,6}$' then (payload ->> 'guests')::int end,
    left(trim(payload ->> 'address'), 300), left(trim(payload ->> 'city'), 100), left(payload ->> 'venue_type', 80),
    left(trim(payload ->> 'customer_name'), 120), left(nullif(trim(payload ->> 'organization'), ''), 120),
    left(trim(payload ->> 'whatsapp'), 30), left(nullif(trim(payload ->> 'email'), ''), 160),
    left(nullif(trim(payload ->> 'note'), ''), 2000))
  returning id into r_id;

  for it in select * from jsonb_array_elements(payload -> 'items') loop
    select * into p from public.products where id = it ->> 'product_id' and is_active;
    if not found then
      raise exception 'Peralatan tidak ditemukan: %', it ->> 'product_id';
    end if;
    n := greatest(p.min_order, least(coalesce((it ->> 'qty')::int, p.min_order), 100000));
    insert into public.quote_items (request_id, product_id, qty, unit_price)
    values (r_id, p.id, n, p.price)
    on conflict (request_id, product_id) do update set qty = public.quote_items.qty + excluded.qty;
    per_day := per_day + p.price::bigint * n;
  end loop;

  update public.quote_requests set estimate = per_day * days where id = r_id;
  return r_ref;
end $$;

revoke all on function public.submit_quote_request(jsonb) from public;
grant execute on function public.submit_quote_request(jsonb) to anon, authenticated;

-- Karyawan memperbarui tugasnya sendiri: status, checklist barang, catatan, dan foto bukti.
create or replace function public.update_my_task(
  p_task uuid,
  p_status public.task_status default null,
  p_checklist jsonb default null,
  p_notes text default null,
  p_add_proof text default null
) returns void
language plpgsql security definer set search_path = public as $$
begin
  update public.tasks set
    status = coalesce(p_status, status),
    checklist = coalesce(p_checklist, checklist),
    notes = coalesce(left(p_notes, 2000), notes),
    proof_paths = case when p_add_proof is null then proof_paths else array_append(proof_paths, p_add_proof) end,
    started_at = case when p_status = 'berjalan' and started_at is null then now() else started_at end,
    completed_at = case when p_status = 'selesai' then now() when p_status is not null then null else completed_at end
  where id = p_task and (assignee = auth.uid() or public.is_admin());
  if not found then
    raise exception 'Tugas tidak ditemukan atau bukan milik Anda';
  end if;
end $$;

revoke all on function public.update_my_task(uuid, public.task_status, jsonb, text, text) from public;
grant execute on function public.update_my_task(uuid, public.task_status, jsonb, text, text) to authenticated;

-- =====================================================================
-- Row Level Security: siapa boleh membaca dan mengubah apa
-- =====================================================================
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.projects enable row level security;
alter table public.project_items enable row level security;
alter table public.posts enable row level security;
alter table public.jobs enable row level security;
alter table public.quote_requests enable row level security;
alter table public.quote_items enable row level security;
alter table public.partner_applications enable row level security;
alter table public.contact_messages enable row level security;
alter table public.tasks enable row level security;
alter table public.damage_reports enable row level security;

-- Hapus kebijakan lama supaya file ini aman dijalankan ulang
do $$ declare r record; begin
  for r in select policyname, tablename from pg_policies where schemaname = 'public' loop
    execute format('drop policy if exists %I on public.%I', r.policyname, r.tablename);
  end loop;
end $$;

-- Profil: lihat milik sendiri; admin mengelola semua
create policy "profil sendiri" on public.profiles for select to authenticated using (id = auth.uid() or public.is_admin());
create policy "admin kelola profil" on public.profiles for update to authenticated using (public.is_admin()) with check (public.is_admin());

-- Konten publik: semua orang boleh membaca yang aktif/terbit; admin boleh semuanya
create policy "baca kategori" on public.categories for select using (true);
create policy "admin kategori" on public.categories for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "baca produk aktif" on public.products for select using (is_active or public.is_admin());
create policy "admin produk" on public.products for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "baca proyek terbit" on public.projects for select using (published or public.is_admin());
create policy "admin proyek" on public.projects for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "baca item proyek" on public.project_items for select using (true);
create policy "admin item proyek" on public.project_items for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "baca artikel terbit" on public.posts for select using (published or public.is_admin());
create policy "admin artikel" on public.posts for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "baca lowongan aktif" on public.jobs for select using (active or public.is_admin());
create policy "admin lowongan" on public.jobs for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Pengaturan website (mis. URL file PDF pricelist)
create table if not exists public.site_settings (
  key text primary key,
  value text,
  updated_at timestamptz not null default now()
);
drop trigger if exists site_settings_touch on public.site_settings;
create trigger site_settings_touch before update on public.site_settings for each row execute function public.touch_updated_at();
alter table public.site_settings enable row level security;
create policy "baca pengaturan" on public.site_settings for select using (true);
create policy "admin pengaturan" on public.site_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());

create or replace function public.increment_visitor() returns bigint
language plpgsql security definer set search_path = public as $$
declare
  next_val bigint;
begin
  insert into public.site_settings (key, value)
  values ('visitor_count', '1')
  on conflict (key) do update
    set value = (coalesce(nullif(public.site_settings.value, ''), '0')::bigint + 1)::text,
        updated_at = now()
  returning value::bigint into next_val;
  return next_val;
end $$;
revoke all on function public.increment_visitor() from public;
grant execute on function public.increment_visitor() to anon, authenticated;

-- Permintaan sewa: publik hanya lewat fungsi submit_quote_request. Karyawan melihat permintaan yang terkait tugasnya.
create policy "admin permintaan" on public.quote_requests for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "karyawan lihat permintaan tugasnya" on public.quote_requests for select to authenticated
  using (exists (select 1 from public.tasks t where t.request_id = quote_requests.id and t.assignee = auth.uid()));
create policy "admin item permintaan" on public.quote_items for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "karyawan lihat item tugasnya" on public.quote_items for select to authenticated
  using (exists (select 1 from public.tasks t where t.request_id = quote_items.request_id and t.assignee = auth.uid()));

-- Formulir kemitraan dan kontak: publik boleh mengirim, hanya admin yang membaca
create policy "kirim kemitraan" on public.partner_applications for insert to anon, authenticated with check (status = 'baru');
create policy "admin kemitraan" on public.partner_applications for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "kirim pesan" on public.contact_messages for insert to anon, authenticated with check (handled = false);
create policy "admin pesan" on public.contact_messages for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Tugas: admin mengelola; karyawan melihat tugasnya sendiri dan memperbaruinya lewat update_my_task
create policy "admin tugas" on public.tasks for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "karyawan lihat tugasnya" on public.tasks for select to authenticated using (assignee = auth.uid());

-- Laporan kerusakan: karyawan melapor untuk tugasnya; admin mengelola
create policy "admin laporan" on public.damage_reports for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "karyawan lapor" on public.damage_reports for insert to authenticated
  with check (reported_by = auth.uid() and exists (select 1 from public.tasks t where t.id = task_id and t.assignee = auth.uid()));
create policy "karyawan lihat laporannya" on public.damage_reports for select to authenticated using (reported_by = auth.uid());

-- =====================================================================
-- Storage: foto produk/konten (publik) dan foto bukti kerja (privat)
-- =====================================================================
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('bukti', 'bukti', false) on conflict (id) do nothing;

drop policy if exists "media admin tulis" on storage.objects;
drop policy if exists "media admin ubah" on storage.objects;
drop policy if exists "media admin hapus" on storage.objects;
drop policy if exists "bukti unggah" on storage.objects;
drop policy if exists "bukti baca" on storage.objects;

create policy "media admin tulis" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and public.is_admin());
create policy "media admin ubah" on storage.objects for update to authenticated
  using (bucket_id = 'media' and public.is_admin());
create policy "media admin hapus" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and public.is_admin());

-- Foto bukti disimpan di folder <id tugas>/..., hanya karyawan yang ditugaskan dan admin yang bisa mengakses
create policy "bukti unggah" on storage.objects for insert to authenticated
  with check (bucket_id = 'bukti' and (public.is_admin() or exists (
    select 1 from public.tasks t where t.id::text = (storage.foldername(name))[1] and t.assignee = auth.uid())));
create policy "bukti baca" on storage.objects for select to authenticated
  using (bucket_id = 'bukti' and (public.is_admin() or exists (
    select 1 from public.tasks t where t.id::text = (storage.foldername(name))[1] and t.assignee = auth.uid())));
