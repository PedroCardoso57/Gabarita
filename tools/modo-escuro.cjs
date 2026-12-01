#!/usr/bin/env node
// Gera public/dark.css a partir de public/style.css.
// Cada declaração com cor é copiada para dentro de @media (prefers-color-scheme: dark),
// com a cor trocada conforme o papel: superfícies claras ficam escuras, textos escuros ficam claros,
// cores de destaque (tons médios) continuam iguais. Áreas que já são escuras ficam de fora.
//
// Uso:  node tools/modo-escuro.cjs          → reescreve public/dark.css
//       node tools/modo-escuro.cjs --check  → só confere se dark.css está atualizado
const fs = require('fs');
const path = require('path');
const SRC = path.join(__dirname, '..', 'public', 'style.css');
const OUT = path.join(__dirname, '..', 'public', 'dark.css');

// Componentes que já têm fundo escuro no tema claro: ficam iguais no modo escuro.
const JA_ESCUROS = /hero|\.caminho|\.astro|marco|menu-backdrop/;
// Ajustes manuais, aplicados depois da conversão automática.
const MANUAL = `
:root{color-scheme:dark}
body{background:#13111c}
img.confirmation-planet{opacity:.95}
`;

const COR_TEXTO = new Set(['color', 'fill', 'stroke', 'caret-color', 'text-decoration-color']);
const PROPS = /^(color|fill|stroke|caret-color|text-decoration-color|background(-color|-image)?|border(-(top|right|bottom|left))?(-color)?|outline(-color)?|box-shadow|text-shadow|scrollbar-color)$/;
const COR = /#[0-9a-fA-F]{3,8}\b|\bwhite\b|\bblack\b/g;

function hexParaRgba(hex) {
  if (hex === 'white') return [255, 255, 255, 1];
  if (hex === 'black') return [0, 0, 0, 1];
  let h = hex.slice(1);
  if (h.length <= 4) h = [...h].map(c => c + c).join('');
  const n = i => parseInt(h.slice(i, i + 2), 16);
  return [n(0), n(2), n(4), h.length === 8 ? n(6) / 255 : 1];
}
function rgbParaHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min, s = l > .5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}
function hslParaHex(h, s, l, a) {
  const f = n => {
    const k = (n + h / 30) % 12, c = s * Math.min(l, 1 - l);
    return Math.round(255 * (l - c * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0');
  };
  return '#' + f(0) + f(8) + f(4) + (a < 1 ? Math.round(a * 255).toString(16).padStart(2, '0') : '');
}
function converter(cor, papel) {
  const [r, g, b, a] = hexParaRgba(cor);
  let [h, s, l] = rgbParaHsl(r, g, b);
  if (papel === 'texto') {
    if (l > .8) return cor;                       // texto claro já está sobre fundo colorido
    return hslParaHex(h, Math.min(s, .6), .93 - .35 * l, a);
  }
  if (l < .8) return cor;                         // destaques e sombras continuam iguais
  if (s < .05) { h = 255; s = .25; }              // brancos e cinzas ganham o tom roxo do site
  return hslParaHex(h, Math.min(s * .45, .4), .12 + (1 - l) * 1.3, a);
}

function analisar(css) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  let i = 0;
  function bloco() {
    const nos = [];
    while (i < css.length) {
      if (css[i] === '}') { i++; return nos; }
      const abre = css.indexOf('{', i), fecha = css.indexOf('}', i);
      if (abre < 0 || (fecha >= 0 && fecha < abre)) { i = fecha < 0 ? css.length : fecha + 1; return nos; }
      const cabeca = css.slice(i, abre).trim();
      i = abre + 1;
      if (cabeca.startsWith('@')) nos.push({ at: cabeca, filhos: bloco() });
      else { const fim = css.indexOf('}', i); nos.push({ sel: cabeca, corpo: css.slice(i, fim) }); i = fim + 1; }
    }
    return nos;
  }
  return bloco();
}

function gerarNos(nos) {
  let out = '';
  for (const no of nos) {
    if (no.at) {
      if (!/^@media/.test(no.at)) continue;
      const dentro = gerarNos(no.filhos);
      if (dentro) out += no.at + '{' + dentro + '}\n';
      continue;
    }
    if (JA_ESCUROS.test(no.sel)) continue;
    const decls = [];
    for (const d of no.corpo.split(';')) {
      const p = d.indexOf(':');
      if (p < 0) continue;
      const prop = d.slice(0, p).trim(), valor = d.slice(p + 1).trim();
      if (!PROPS.test(prop) || !COR.test(valor)) continue;
      COR.lastIndex = 0;
      const papel = COR_TEXTO.has(prop) ? 'texto' : 'superficie';
      const novo = valor.replace(COR, c => converter(c, papel));
      if (novo !== valor) decls.push(prop + ':' + novo);
    }
    if (decls.length) out += no.sel + '{' + decls.join(';') + '}\n';
  }
  return out;
}

const gerado = '/* Arquivo gerado por tools/modo-escuro.cjs a partir de style.css. Não edite à mão: rode o script. */\n' +
  '@media (prefers-color-scheme: dark){\n' + gerarNos(analisar(fs.readFileSync(SRC, 'utf8'))) + MANUAL.trim() + '\n}\n';

if (process.argv.includes('--check')) {
  const atual = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  if (atual !== gerado) { console.error('public/dark.css está desatualizado. Rode: node tools/modo-escuro.cjs'); process.exit(1); }
  console.log('public/dark.css está atualizado.');
} else {
  fs.writeFileSync(OUT, gerado);
  console.log('public/dark.css gerado (' + gerado.split('\n').length + ' linhas).');
}
module.exports = { converter };
