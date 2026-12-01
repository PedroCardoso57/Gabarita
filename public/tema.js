// Botão de tema no topo: Automático (segue o aparelho) → Claro → Escuro.
// A escolha fica salva neste aparelho; o <head> do index.html aplica antes de a página aparecer.
const temaChave = 'orbita.tema';
const TEMAS = {
 auto: { nome: 'Automático', curto: 'Auto', icone: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17a8.5 8.5 0 0 0 0-17z" fill="currentColor"/>' },
 claro: { nome: 'Claro', curto: 'Claro', icone: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>' },
 escuro: { nome: 'Escuro', curto: 'Escuro', icone: '<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/>' }
};
const ORDEM_TEMAS = ['auto', 'claro', 'escuro'];

function temaAtual() {
 try { const t = localStorage.getItem(temaChave); return TEMAS[t] ? t : 'auto'; } catch { return 'auto'; }
}

function aplicarTema(tema) {
 const raiz = document.documentElement;
 if (tema === 'auto') delete raiz.dataset.tema; else raiz.dataset.tema = tema;
 // Cor da barra do navegador e do app instalado.
 for (const meta of document.querySelectorAll('meta[name=theme-color]')) {
  const escuroNoAparelho = (meta.media || '').includes('dark');
  meta.content = tema === 'escuro' || (tema === 'auto' && escuroNoAparelho) ? '#13111c' : '#faf9fd';
 }
}

function botaoTema() {
 const t = TEMAS[temaAtual()];
 return '<button class="tema-btn" data-tema-trocar="1" aria-label="Tema: ' + t.nome + '. Toque para mudar." title="Tema: ' + t.nome + '">' +
  '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + t.icone + '</svg>' +
  '<span>' + t.curto + '</span></button>';
}

document.addEventListener('click', e => {
 if (!e.target.closest?.('[data-tema-trocar]')) return;
 const proximo = ORDEM_TEMAS[(ORDEM_TEMAS.indexOf(temaAtual()) + 1) % ORDEM_TEMAS.length];
 try { if (proximo === 'auto') localStorage.removeItem(temaChave); else localStorage.setItem(temaChave, proximo); } catch {}
 aplicarTema(proximo);
 render();
 document.querySelector('[data-tema-trocar]')?.focus();
});
