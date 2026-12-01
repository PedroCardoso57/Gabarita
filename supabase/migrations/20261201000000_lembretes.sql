-- Lembrete diário: uma linha por aparelho inscrito para receber notificações.
create table if not exists public.gabarita_lembretes (
  endpoint     text primary key,                 -- endereço de entrega do navegador (único por aparelho)
  user_id      uuid not null references auth.users (id) on delete cascade,
  p256dh       text not null,
  auth         text not null,
  hora         time not null default '19:00',    -- horário escolhido, no fuso do aparelho
  fuso         text not null default 'America/Sao_Paulo',
  ativo        boolean not null default true,
  ultimo_envio date,                             -- dia (no fuso) do último lembrete enviado
  criado_em    timestamptz not null default now()
);

create index if not exists gabarita_lembretes_user_id_idx on public.gabarita_lembretes (user_id);

alter table public.gabarita_lembretes enable row level security;

-- Cada estudante vê e altera apenas as próprias inscrições.
create policy "lembretes: ler os próprios" on public.gabarita_lembretes
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "lembretes: criar os próprios" on public.gabarita_lembretes
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "lembretes: alterar os próprios" on public.gabarita_lembretes
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "lembretes: apagar os próprios" on public.gabarita_lembretes
  for delete to authenticated using ((select auth.uid()) = user_id);
