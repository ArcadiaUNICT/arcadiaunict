-- Arcadia UNICT — fondazione iniziale.
-- RLS attiva e nessuna policy permissiva: accesso chiuso finché non vengono definite policy verificate.
create extension if not exists pgcrypto;

create type public.member_role as enum ('super_admin','admin','responsabile','collaboratore','membro');
create type public.request_status as enum ('pending','approved','rejected','changes_requested');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.access_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  motivation text,
  status public.request_status not null default 'pending',
  reviewed_by uuid references auth.users(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  constraint one_pending_request_per_user unique (user_id, status)
);

create table public.memberships (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role public.member_role not null default 'membro',
  active boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.approval_requests (
  id uuid primary key default gen_random_uuid(),
  submitted_by uuid not null references auth.users(id),
  entity_type text not null,
  entity_id uuid,
  action text not null,
  payload jsonb not null default '{}'::jsonb,
  status public.request_status not null default 'pending',
  reviewed_by uuid references auth.users(id),
  reviewed_at timestamptz,
  reviewer_note text,
  created_at timestamptz not null default now(),
  constraint reviewer_cannot_be_author check (reviewed_by is null or reviewed_by <> submitted_by)
);

create table public.audit_logs (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users(id),
  action text not null,
  entity_type text,
  entity_id uuid,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.access_requests enable row level security;
alter table public.memberships enable row level security;
alter table public.approval_requests enable row level security;
alter table public.audit_logs enable row level security;

-- NOTA: non aggiungere policy generiche. Le policy per ruolo e le funzioni
-- server-side di approvazione vanno implementate e testate prima dei dati reali.
