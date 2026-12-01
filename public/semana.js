// Resumo da semana (segunda a domingo) na Visão geral, calculado só com o histórico local.
function diaSemana(data, n) {
 const d = new Date(data + 'T12:00:00Z');
 d.setUTCDate(d.getUTCDate() + n);
 return d.toISOString().slice(0, 10);
}
function inicioDaSemana(data) {
 const dia = new Date(data + 'T12:00:00Z').getUTCDay();
 return diaSemana(data, -((dia + 6) % 7));
}

function resumoDaSemana(logs, inicio) {
 const fim = diaSemana(inicio, 6);
 const daSemana = (logs || []).filter(l => l.date >= inicio && l.date <= fim);
 const respostas = daSemana.flatMap(l => l.answers || []);
 const porHabilidade = new Map();
 for (const r of respostas) {
  if (!r.skill) continue;
  const h = porHabilidade.get(r.skill) || { skill: r.skill, total: 0, certas: 0 };
  h.total++;
  if (r.ok && !r.help) h.certas++;
  porHabilidade.set(r.skill, h);
 }
 const habilidades = [...porHabilidade.values()];
 const forte = habilidades.filter(h => h.total >= 2 && h.certas / h.total >= 0.75)
  .sort((a, b) => b.certas / b.total - a.certas / a.total || b.total - a.total)[0] || null;
 const revisar = habilidades.filter(h => h.certas < h.total && h !== forte)
  .sort((a, b) => (b.total - b.certas) - (a.total - a.certas) || a.certas / a.total - b.certas / b.total)[0] || null;
 const certas = respostas.filter(r => r.ok && !r.help).length;
 return {
  inicio, fim,
  missoes: daSemana.length,
  dias: new Set(daSemana.map(l => l.date)).size,
  respostas: respostas.length,
  aproveitamento: respostas.length ? Math.round(certas / respostas.length * 100) : null,
  xp: daSemana.reduce((s, l) => s + (l.xp || 0), 0),
  forte: forte && forte.skill,
  revisar: revisar && revisar.skill
 };
}

// Na segunda-feira, enquanto a semana nova está vazia, mostra como foi a anterior.
function resumoParaMostrar(logs, hoje) {
 const atual = resumoDaSemana(logs, inicioDaSemana(hoje));
 const anterior = resumoDaSemana(logs, diaSemana(atual.inicio, -7));
 if (!atual.missoes && anterior.missoes) return { ...anterior, passada: true, comparacao: null };
 let comparacao = null;
 if (atual.missoes && anterior.missoes) {
  const dif = atual.missoes - anterior.missoes;
  comparacao = dif > 0 ? dif + (dif === 1 ? ' missão a mais' : ' missões a mais') + ' que na semana passada.'
   : dif === 0 ? 'Mesmo ritmo da semana passada.'
   : 'Na semana passada foram ' + anterior.missoes + ' missões. Ainda dá tempo!';
 }
 return { ...atual, passada: false, comparacao };
}

function periodoDaSemana(inicio, fim) {
 const f = d => new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(d + 'T12:00:00Z')).replace('.', '');
 return f(inicio) + ' – ' + f(fim);
}

function caixaSemana() {
 const r = resumoParaMostrar(db.logs, today());
 const titulo = r.passada ? 'Como foi sua semana passada' : 'Sua semana';
 const cabeca = '<div class="boxhead"><span class="tile lilac">' + ic('calendar') + '</span><div><h3>' + titulo + '</h3><small>' + periodoDaSemana(r.inicio, r.fim) + '</small></div></div>';
 if (!r.missoes) return '<section class="box semana">' + cabeca + '<p class="semana-vazia">Sua semana começa agora. Conclua uma missão para ver seu resumo aqui.</p></section>';
 const numero = (valor, rotulo) => '<div><b>' + valor + '</b><small>' + rotulo + '</small></div>';
 const revisar = r.revisar
  ? '<p>' + ic('review', 16) + '<span>Para revisar: <b>' + esc(r.revisar) + '</b></span>' +
    (db.skills && db.skills[r.revisar] ? '<button class="textbtn" data-review="' + esc(r.revisar) + '">Revisar agora</button>' : '') + '</p>'
  : '';
 return '<section class="box semana">' + cabeca +
  '<div class="semana-numeros">' +
   numero(r.missoes, r.missoes === 1 ? 'missão' : 'missões') +
   numero(r.dias + '/7', r.dias === 1 ? 'dia de estudo' : 'dias de estudo') +
   numero(r.aproveitamento === null ? '–' : r.aproveitamento + '%', 'acertos sem dica') +
   numero('+' + r.xp, 'XP') +
  '</div>' +
  (r.forte ? '<p>' + ic('spark', 16) + '<span>Ponto forte: <b>' + esc(r.forte) + '</b></span></p>' : '') +
  revisar +
  (r.comparacao ? '<small class="semana-comparacao">' + esc(r.comparacao) + '</small>' : '') +
  '</section>';
}
