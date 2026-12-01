// Função agendada do lembrete diário (veja supabase/LEMBRETE.md).
// Chamada a cada 15 minutos pelo pg_cron; envia no máximo um lembrete por aparelho por dia,
// só para quem chegou ao horário escolhido e ainda não estudou.
import { createClient } from 'npm:@supabase/supabase-js@2';
import webpush from 'npm:web-push@3.6.7';
import { deveLembrar, mensagem, sequenciaAteOntem } from './regras.mjs';

// Chave pública de notificação (a mesma de public/lembrete.js). A privada fica no segredo VAPID_PRIVATE_KEY.
const VAPID_PUBLICA = 'BGkhthhnxryc0wtEqIAifvcrTI_DUmKmT5CBHYC7QE_eADrrFpcY92OFpxGJjBDDq7aV22Ig5GQhCZwHBYsxi1o';

Deno.serve(async req => {
  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });

  // Só o agendamento conhece o segredo, guardado no cofre do banco.
  const { data: autorizado } = await db.rpc('lembrete_segredo_confere', { segredo: req.headers.get('x-cron-secret') ?? '' });
  if (autorizado !== true) return new Response('não autorizado', { status: 401 });

  // Tolera espaços, quebras de linha e aspas coladas junto com a chave no painel.
  const privada = Deno.env.get('VAPID_PRIVATE_KEY')?.trim().replace(/^["']+|["']+$/g, '').trim();
  if (!privada) return new Response('falta o segredo VAPID_PRIVATE_KEY', { status: 500 });
  webpush.setVapidDetails('https://gabarita-vercel.vercel.app', VAPID_PUBLICA, privada);

  const { data: inscricoes, error } = await db.from('gabarita_lembretes').select('*').eq('ativo', true);
  if (error) return new Response(error.message, { status: 500 });

  const agora = new Date();
  const progresso = new Map<string, Array<{ date: string }>>();
  let enviados = 0, removidos = 0;

  for (const inscricao of inscricoes ?? []) {
    if (!progresso.has(inscricao.user_id)) {
      const { data } = await db.from('gabarita_progress').select('data').eq('user_id', inscricao.user_id).maybeSingle();
      progresso.set(inscricao.user_id, data?.data?.logs ?? []);
    }
    const logs = progresso.get(inscricao.user_id)!;
    const { enviar, dia } = deveLembrar(inscricao, logs, agora);
    if (!enviar) continue;

    try {
      await webpush.sendNotification(
        { endpoint: inscricao.endpoint, keys: { p256dh: inscricao.p256dh, auth: inscricao.auth } },
        JSON.stringify(mensagem(sequenciaAteOntem(logs, dia))),
        { TTL: 3600 }
      );
      await db.from('gabarita_lembretes').update({ ultimo_envio: dia }).eq('endpoint', inscricao.endpoint);
      enviados++;
    } catch (e) {
      // 404/410: o aparelho cancelou a inscrição (app desinstalado, permissão retirada).
      if (e?.statusCode === 404 || e?.statusCode === 410) {
        await db.from('gabarita_lembretes').delete().eq('endpoint', inscricao.endpoint);
        removidos++;
      } else console.error('falha ao enviar lembrete', e?.statusCode, e?.body);
    }
  }
  return Response.json({ enviados, removidos });
});
