-- Roda a função do lembrete a cada 15 minutos. Isso NÃO envia uma notificação a cada 15 minutos:
-- a cada rodada a função só avisa quem chegou ao horário escolhido, ainda não estudou
-- e ainda não recebeu lembrete hoje. Cada estudante recebe no máximo um por dia.
-- Execute no SQL Editor do Supabase depois de seguir supabase/LEMBRETE.md.
create extension if not exists pg_cron;
create extension if not exists pg_net;

select cron.schedule(
  'gabarita-lembrete-diario',
  '*/15 * * * *',
  $$
  select net.http_post(
    url     := 'https://qnnzknjefhwjzbhjbmtt.supabase.co/functions/v1/lembrete-diario',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'x-cron-secret', (select decrypted_secret from vault.decrypted_secrets where name = 'lembrete_cron_secret')
    ),
    body    := '{}'::jsonb
  );
  $$
);
