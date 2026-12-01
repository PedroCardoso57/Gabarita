// Botão no canto inferior direito com o passo a passo para instalar o Gabarita como aplicativo.
// Some quando o site já está aberto como app ou quando a estudante escolhe "Não mostrar mais".
const instalarChave = 'orbita.instalar.oculto';
let pedidoDeInstalacao = null;

function abertoComoApp() {
 return (typeof matchMedia === 'function' && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
}
function plataforma(ua) {
 if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && typeof navigator !== 'undefined' && navigator.maxTouchPoints > 1)) return 'ios';
 if (/Android/.test(ua)) return 'android';
 return 'computador';
}

const PASSOS = {
 ios: {
  titulo: 'iPhone',
  aviso: 'Use o Safari. Em outros navegadores do iPhone a opção pode não aparecer.',
  passos: [
   'Abra o Gabarita no <b>Safari</b>.',
   'Toque no botão <b>Compartilhar</b> (o quadrado com a seta para cima), na barra de baixo.',
   'Role a lista e toque em <b>Adicionar à Tela de Início</b>.',
   'Toque em <b>Adicionar</b>. O ícone do planetinha aparece na sua tela, como um app.'
  ]
 },
 android: {
  titulo: 'Android',
  aviso: 'Funciona no Chrome, no Edge e no Samsung Internet.',
  passos: [
   'Abra o Gabarita no <b>Chrome</b>.',
   'Toque no menu <b>⋮</b>, no canto de cima.',
   'Toque em <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.',
   'Confirme em <b>Instalar</b>. O Gabarita aparece junto com seus outros apps.'
  ]
 },
 computador: {
  titulo: 'Computador',
  aviso: 'Funciona no Chrome e no Edge.',
  passos: [
   'Na barra de endereço, clique no ícone de <b>instalar</b> (um monitor com uma seta), à direita.',
   'Se não aparecer, abra o menu <b>⋮</b> e procure <b>Instalar Gabarita</b> (no Chrome, em <b>Transmitir, salvar e compartilhar</b>).',
   'Clique em <b>Instalar</b>. O Gabarita abre em uma janela própria, como um programa.'
  ]
 }
};

function conteudoTutorial(atual) {
 const abas = Object.entries(PASSOS).map(([id, p]) =>
  '<button role="tab" aria-selected="' + (id === atual) + '" data-instalar-aba="' + id + '">' + p.titulo + '</button>').join('');
 const p = PASSOS[atual];
 return '<div class="instalar-card" role="dialog" aria-modal="true" aria-labelledby="instalar-titulo">' +
  '<button class="instalar-fechar" data-instalar-fechar="1" aria-label="Fechar">×</button>' +
  '<h2 id="instalar-titulo">Use o Gabarita como aplicativo</h2>' +
  '<p>Com o app na tela inicial, você abre direto, estuda até sem internet e pode receber o lembrete diário.</p>' +
  (pedidoDeInstalacao ? '<button class="primary instalar-agora" data-instalar-agora="1">Instalar agora</button><p class="instalar-ou">ou siga os passos:</p>' : '') +
  '<div class="instalar-abas" role="tablist">' + abas + '</div>' +
  '<ol class="instalar-passos">' + p.passos.map(t => '<li>' + t + '</li>').join('') + '</ol>' +
  '<small>' + p.aviso + '</small>' +
  '<button class="instalar-ocultar" data-instalar-ocultar="1">Não mostrar mais este botão</button>' +
  '</div>';
}

function abrirTutorial(aba) {
 fecharTutorial();
 const fundo = document.createElement('div');
 fundo.className = 'instalar-fundo';
 fundo.innerHTML = conteudoTutorial(aba || plataforma(navigator.userAgent || ''));
 document.body.append(fundo);
 fundo.querySelector('[aria-selected=true]')?.focus();
}
function fecharTutorial() {
 const aberto = document.querySelector('.instalar-fundo');
 if (aberto) { aberto.remove(); document.querySelector('.instalar-btn')?.focus(); }
}

function atualizarBotaoInstalar() {
 let oculto = false;
 try { oculto = localStorage.getItem(instalarChave) === '1'; } catch {}
 const mostrar = !oculto && !abertoComoApp();
 let botao = document.querySelector('.instalar-btn');
 if (mostrar && !botao) {
  botao = document.createElement('button');
  botao.className = 'instalar-btn';
  botao.dataset.instalarAbrir = '1';
  botao.setAttribute('aria-label', 'Como instalar o Gabarita como aplicativo');
  botao.innerHTML = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M12 7v7m-3-3 3 3 3-3M10 18h4"/></svg><span>Instalar app</span>';
  document.body.append(botao);
 } else if (!mostrar && botao) botao.remove();
 document.body.classList.toggle('com-instalar', mostrar);
}

if (typeof document !== 'undefined' && document.body) {
 addEventListener('beforeinstallprompt', e => { e.preventDefault(); pedidoDeInstalacao = e; });
 addEventListener('appinstalled', () => { pedidoDeInstalacao = null; fecharTutorial(); atualizarBotaoInstalar(); });
 document.addEventListener('click', async e => {
  const alvo = e.target.closest?.('[data-instalar-abrir],[data-instalar-fechar],[data-instalar-aba],[data-instalar-agora],[data-instalar-ocultar]');
  if (!alvo) { if (e.target.classList?.contains('instalar-fundo')) fecharTutorial(); return; }
  const d = alvo.dataset;
  if (d.instalarAbrir) abrirTutorial();
  else if (d.instalarFechar) fecharTutorial();
  else if (d.instalarAba) abrirTutorial(d.instalarAba);
  else if (d.instalarOcultar) { try { localStorage.setItem(instalarChave, '1'); } catch {} fecharTutorial(); atualizarBotaoInstalar(); }
  else if (d.instalarAgora && pedidoDeInstalacao) {
   const pedido = pedidoDeInstalacao; pedidoDeInstalacao = null;
   await pedido.prompt();
   fecharTutorial();
  }
 });
 document.addEventListener('keydown', e => { if (e.key === 'Escape') fecharTutorial(); });
 atualizarBotaoInstalar();
}
