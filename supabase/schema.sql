-- Schema inicial do Indef. Execute em um projeto Supabase.
create extension if not exists "pgcrypto";

create type public.analysis_status as enum ('draft', 'processing', 'completed', 'failed');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.analyses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  benefit_type text,
  protocol text,
  status public.analysis_status not null default 'draft',
  analysis_provider text,
  result jsonb,
  error_message text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.answers (
  id uuid primary key default gen_random_uuid(),
  analysis_id uuid not null references public.analyses(id) on delete cascade,
  question_key text not null,
  question_label text not null,
  answer jsonb not null,
  created_at timestamptz not null default now(),
  unique (analysis_id, question_key)
);

create table public.documents (
  id uuid primary key default gen_random_uuid(),
  analysis_id uuid not null references public.analyses(id) on delete cascade,
  storage_path text not null,
  original_name text not null,
  mime_type text,
  size_bytes bigint check (size_bytes >= 0),
  processing_status text not null default 'pending',
  extracted_content jsonb,
  created_at timestamptz not null default now()
);

create index analyses_user_created_idx on public.analyses(user_id, created_at desc);
create index answers_analysis_idx on public.answers(analysis_id);
create index documents_analysis_idx on public.documents(analysis_id);

alter table public.profiles enable row level security;
alter table public.analyses enable row level security;
alter table public.answers enable row level security;
alter table public.documents enable row level security;

create policy "Users manage own profile" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "Users manage own analyses" on public.analyses
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage answers from own analyses" on public.answers
  for all using (exists (select 1 from public.analyses a where a.id = analysis_id and a.user_id = auth.uid()))
  with check (exists (select 1 from public.analyses a where a.id = analysis_id and a.user_id = auth.uid()));
create policy "Users manage documents from own analyses" on public.documents
  for all using (exists (select 1 from public.analyses a where a.id = analysis_id and a.user_id = auth.uid()))
  with check (exists (select 1 from public.analyses a where a.id = analysis_id and a.user_id = auth.uid()));

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)));
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
