-- Agenda a função do lembrete a cada 15 minutos. Isso NÃO envia uma notificação a cada 15 minutos:
-- a cada rodada a função só avisa quem chegou ao horário escolhido, ainda não estudou
-- e ainda não recebeu lembrete hoje. Cada estudante recebe no máximo um por dia.
create extension if not exists pg_cron;
create extension if not exists pg_net;

-- Segredo aleatório gerado no próprio banco: protege a função contra chamadas de fora do agendamento.
do $$
begin
  if not exists (select 1 from vault.secrets where name = 'lembrete_cron_secret') then
    perform vault.create_secret(encode(extensions.gen_random_bytes(32), 'hex'), 'lembrete_cron_secret');
  end if;
end $$;

-- A função confere o segredo recebido sem nunca lê-lo. Só a chave de serviço pode chamar.
create or replace function public.lembrete_segredo_confere(segredo text)
returns boolean
language sql
security definer
set search_path = ''
as $$
  select exists (
    select 1 from vault.decrypted_secrets
    where name = 'lembrete_cron_secret' and decrypted_secret = segredo
  );
$$;
revoke execute on function public.lembrete_segredo_confere(text) from public, anon, authenticated;
grant execute on function public.lembrete_segredo_confere(text) to service_role;

select cron.unschedule('gabarita-lembrete-diario')
where exists (select 1 from cron.job where jobname = 'gabarita-lembrete-diario');

select cron.schedule(
  'gabarita-lembrete-diario',
  '*/15 * * * *',
  $cron$
  select net.http_post(
    url     := 'https://qnnzknjefhwjzbhjbmtt.supabase.co/functions/v1/lembrete-diario',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'x-cron-secret', (select decrypted_secret from vault.decrypted_secrets where name = 'lembrete_cron_secret')
    ),
    body    := '{}'::jsonb
  );
  $cron$
);

-- pg_net no schema extensions (recomendação do Supabase); as funções continuam em net.*
drop extension if exists pg_net;
create extension pg_net with schema extensions;
