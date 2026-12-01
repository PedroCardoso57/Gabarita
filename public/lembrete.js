// Lembrete diário por notificação push.
// A estudante escolhe um horário; uma função agendada no Supabase envia a notificação
// só nos dias em que ela ainda não estudou. Configuração do servidor: supabase/LEMBRETE.md.
// O cartão fica escondido enquanto a chave pública abaixo estiver vazia.
const LEMBRETE_VAPID_PUBLICA = 'BGkhthhnxryc0wtEqIAifvcrTI_DUmKmT5CBHYC7QE_eADrrFpcY92OFpxGJjBDDq7aV22Ig5GQhCZwHBYsxi1o';
const lembreteChave = 'orbita.lembrete';
let lembreteMensagem = '', lembreteOcupado = false;

function lerLembrete() {
 try { return JSON.parse(localStorage.getItem(lembreteChave) || 'null') || { ativo: false, hora: '19:00' }; }
 catch { return { ativo: false, hora: '19:00' }; }
}
function gravarLembrete(valor) { try { localStorage.setItem(lembreteChave, JSON.stringify(valor)); } catch {} }
function pushDisponivel() {
 return typeof navigator !== 'undefined' && 'serviceWorker' in navigator && typeof PushManager !== 'undefined' && typeof Notification !== 'undefined';
}
function iphoneSemInstalar() {
 return /iPhone|iPad|iPod/.test(navigator.userAgent || '') && !navigator.standalone && !(typeof matchMedia === 'function' && matchMedia('(display-mode: standalone)').matches);
}
function chaveParaBytes(base64) {
 const b = atob((base64 + '='.repeat((4 - base64.length % 4) % 4)).replace(/-/g, '+').replace(/_/g, '/'));
 return Uint8Array.from(b, c => c.charCodeAt(0));
}
function horariosDoLembrete(escolhido) {
 let opcoes = '';
 for (let m = 6 * 60; m < 24 * 60; m += 30) {
  const h = String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  opcoes += '<option' + (h === escolhido ? ' selected' : '') + '>' + h + '</option>';
 }
 return opcoes;
}

function caixaLembrete() {
 if (!LEMBRETE_VAPID_PUBLICA || typeof navigator === 'undefined') return '';
 const l = lerLembrete();
 let corpo;
 if (iphoneSemInstalar()) corpo = '<small>No iPhone, adicione o Gabarita à Tela de Início (botão Compartilhar → Adicionar à Tela de Início) e abra por lá para ativar o lembrete.</small>';
 else if (!pushDisponivel()) corpo = '<small>Este navegador não permite notificações.</small>';
 else if (Notification.permission === 'denied') corpo = '<small>As notificações do Gabarita estão bloqueadas. Libere nas configurações do navegador para receber o lembrete.</small>';
 else corpo =
  '<div class="lembrete-linha"><label>Horário <select id="lembrete-hora"' + (lembreteOcupado ? ' disabled' : '') + '>' + horariosDoLembrete(l.hora) + '</select></label>' +
  '<button class="' + (l.ativo ? 'flash-choice' : 'primary') + '" data-lembrete="' + (l.ativo ? 'desligar' : 'ligar') + '"' + (lembreteOcupado ? ' disabled' : '') + '>' + (l.ativo ? 'Desligar' : 'Ativar') + '</button></div>' +
  '<small role="status">' + esc(lembreteMensagem || (l.ativo ? 'Ativo. Você só recebe nos dias em que ainda não tiver estudado.' : 'Receba um aviso no celular nos dias em que ainda não tiver estudado.')) + '</small>';
 return '<section class="box lembrete"><div class="boxhead"><span class="tile lilac">' + ic('clock') + '</span><h3>Lembrete diário</h3></div>' + corpo + '</section>';
}

async function salvarInscricao(hora) {
 const reg = await navigator.serviceWorker.ready;
 const inscricao = await reg.pushManager.getSubscription() ||
  await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: chaveParaBytes(LEMBRETE_VAPID_PUBLICA) });
 const { endpoint, keys } = inscricao.toJSON();
 const { data, error: erroConta } = await window.authClient.auth.getUser();
 if (erroConta || !data.user) throw new Error('conta');
 const { error } = await window.authClient.from('gabarita_lembretes').upsert({
  endpoint, user_id: data.user.id, p256dh: keys.p256dh, auth: keys.auth, hora, ativo: true,
  fuso: Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/Sao_Paulo'
 }, { onConflict: 'endpoint' });
 if (error) throw new Error('servidor');
}

// Também usado ao sair da conta, para o aparelho não receber lembretes da conta anterior.
window.desligarLembrete = async function () {
 if (!pushDisponivel()) return;
 const reg = await navigator.serviceWorker.getRegistration();
 const inscricao = await reg?.pushManager.getSubscription();
 if (inscricao) {
  await window.authClient.from('gabarita_lembretes').delete().eq('endpoint', inscricao.endpoint);
  await inscricao.unsubscribe();
 }
 gravarLembrete({ ...lerLembrete(), ativo: false });
};

async function alterarLembrete(acao) {
 if (lembreteOcupado) return;
 const hora = document.querySelector('#lembrete-hora')?.value || lerLembrete().hora;
 lembreteOcupado = true; lembreteMensagem = 'Salvando…'; render();
 try {
  if (acao === 'desligar') {
   await window.desligarLembrete();
   lembreteMensagem = 'Lembrete desligado.';
  } else {
   if (await Notification.requestPermission() !== 'granted') throw new Error('permissao');
   await salvarInscricao(hora);
   gravarLembrete({ ativo: true, hora });
   lembreteMensagem = 'Pronto! Lembrete às ' + hora + ' nos dias em que você ainda não tiver estudado.';
  }
 } catch (e) {
  lembreteMensagem = e.message === 'permissao' ? 'Sem permissão para notificações, o lembrete não pode ser ativado.'
   : !navigator.onLine ? 'Sem internet agora. Tente de novo quando a conexão voltar.'
   : 'Não foi possível salvar o lembrete. Tente novamente.';
 } finally { lembreteOcupado = false; render(); }
}

document.addEventListener('click', e => {
 const botao = e.target.closest?.('[data-lembrete]');
 if (botao) alterarLembrete(botao.dataset.lembrete);
});
document.addEventListener('change', e => {
 if (e.target.id !== 'lembrete-hora') return;
 const l = lerLembrete();
 if (l.ativo) alterarLembrete('ligar'); else gravarLembrete({ ...l, hora: e.target.value });
});
