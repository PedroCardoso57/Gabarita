const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const vm = require('node:vm');

const c = vm.createContext({ navigator: { maxTouchPoints: 0 } });
vm.runInContext(fs.readFileSync('public/instalar.js', 'utf8'), c);

test('reconhece a plataforma para abrir o passo a passo certo', () => {
 const p = ua => vm.runInContext('plataforma(' + JSON.stringify(ua) + ')', c);
 assert.equal(p('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Safari/604.1'), 'ios');
 assert.equal(p('Mozilla/5.0 (Linux; Android 14; SM-A546E) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36'), 'android');
 assert.equal(p('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36'), 'computador');
});

test('tutorial tem as três plataformas e destaca a escolhida', () => {
 const html = vm.runInContext('conteudoTutorial("ios")', c);
 assert.match(html, /Adicionar à Tela de Início/);
 assert.match(html, /aria-selected="true" data-instalar-aba="ios"/);
 for (const aba of ['ios', 'android', 'computador']) assert.match(html, new RegExp('data-instalar-aba="' + aba + '"'));
 assert.doesNotMatch(html, /Instalar agora/);   // só aparece quando o navegador oferece a instalação direta
 assert.match(vm.runInContext('conteudoTutorial("android")', c), /Instalar app/);
});

test('o script do botão está na página e no cache offline', () => {
 assert.match(fs.readFileSync('public/index.html', 'utf8'), /src="instalar.js"/);
 assert.match(fs.readFileSync('public/sw.js', 'utf8'), /'\/instalar.js'/);
});
