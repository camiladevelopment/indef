-- Estrutura inicial do Indef. Execute no SQL Editor de um projeto Supabase.
create extension if not exists "pgcrypto";

create type public.case_status as enum ('draft', 'processing', 'completed', 'failed');
create type public.document_status as enum ('pending', 'uploaded', 'processing', 'processed', 'failed');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.cases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  benefit_type text,
  protocol text,
  status public.case_status not null default 'draft',
  analysis_result jsonb,
  analysis_provider text,
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.answers (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references public.cases(id) on delete cascade,
  question_key text not null,
  value jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(case_id, question_key)
);

create table public.documents (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references public.cases(id) on delete cascade,
  storage_path text not null,
  original_name text not null,
  mime_type text,
  size_bytes bigint check (size_bytes is null or size_bytes >= 0),
  status public.document_status not null default 'pending',
  extraction_result jsonb,
  created_at timestamptz not null default now()
);

create index cases_user_id_idx on public.cases(user_id);
create index answers_case_id_idx on public.answers(case_id);
create index documents_case_id_idx on public.documents(case_id);

alter table public.profiles enable row level security;
alter table public.cases enable row level security;
alter table public.answers enable row level security;
alter table public.documents enable row level security;

create policy "Users manage own profile" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "Users manage own cases" on public.cases
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage answers from own cases" on public.answers
  for all using (exists (select 1 from public.cases c where c.id = case_id and c.user_id = auth.uid()))
  with check (exists (select 1 from public.cases c where c.id = case_id and c.user_id = auth.uid()));
create policy "Users manage documents from own cases" on public.documents
  for all using (exists (select 1 from public.cases c where c.id = case_id and c.user_id = auth.uid()))
  with check (exists (select 1 from public.cases c where c.id = case_id and c.user_id = auth.uid()));

-- Um perfil é criado na primeira autenticação. Sem dados fictícios no banco.
create function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1)));
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();