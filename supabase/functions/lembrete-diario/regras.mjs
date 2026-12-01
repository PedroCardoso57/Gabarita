// Regras do lembrete diário, sem dependências, para poderem ser testadas no Node.

// Data (AAAA-MM-DD) e minutos do dia no fuso indicado.
export function agoraNoFuso(agora, fuso) {
  let partes;
  try {
    partes = new Intl.DateTimeFormat('en-CA', {
      timeZone: fuso, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(agora);
  } catch {
    return agoraNoFuso(agora, 'America/Sao_Paulo');
  }
  const p = Object.fromEntries(partes.map(x => [x.type, x.value]));
  return { dia: `${p.year}-${p.month}-${p.day}`, minutos: Number(p.hour) * 60 + Number(p.minute) };
}

export function minutosDaHora(hora) {
  const [h, m] = String(hora).split(':').map(Number);
  return h * 60 + (m || 0);
}

function diaAnterior(dia) {
  const d = new Date(dia + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

// Dias seguidos de estudo até ontem (hoje ainda não conta, pois o lembrete só vai para quem não estudou).
export function sequenciaAteOntem(logs, hoje) {
  const dias = new Set((logs || []).map(l => l.date));
  let dia = diaAnterior(hoje), n = 0;
  while (dias.has(dia)) { n++; dia = diaAnterior(dia); }
  return n;
}

// Janela de 2 horas a partir do horário escolhido: se o agendamento atrasar, o lembrete ainda chega,
// mas nunca muito tarde. ultimo_envio garante no máximo um por dia.
export function deveLembrar(inscricao, logs, agora) {
  const { dia, minutos } = agoraNoFuso(agora, inscricao.fuso);
  const alvo = minutosDaHora(inscricao.hora);
  if (!inscricao.ativo || inscricao.ultimo_envio === dia) return { enviar: false, dia };
  if (minutos < alvo || minutos >= alvo + 120) return { enviar: false, dia };
  if ((logs || []).some(l => l.date === dia)) return { enviar: false, dia };
  return { enviar: true, dia };
}

export function mensagem(seq) {
  return {
    title: 'Gabarita',
    body: seq > 0
      ? `Sua sequência de ${seq} ${seq === 1 ? 'dia' : 'dias'} está esperando. Bora fazer a missão de hoje?`
      : 'Sua missão de hoje está esperando. Bora estudar um pouquinho?',
    url: '/'
  };
}
