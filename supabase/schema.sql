-- BonaMoto: un registro por usuario (historial de exámenes + examen en curso).
-- Ejecutar completo en el SQL Editor del proyecto Supabase compartido `bonapps`.
create table if not exists bm_data (
  usuario_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

alter table bm_data enable row level security;

grant select, insert, update, delete on bm_data to authenticated;

drop policy if exists "bm_data_all" on bm_data;
create policy "bm_data_all" on bm_data
  for all using (usuario_id = auth.uid()) with check (usuario_id = auth.uid());
