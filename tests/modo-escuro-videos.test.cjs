const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');

test('dark.css está atualizado com style.css', () => {
 execFileSync(process.execPath, ['tools/modo-escuro.cjs', '--check']);
 const css = fs.readFileSync('public/dark.css', 'utf8');
 assert.match(css, /^\/\*.*\n@media \(prefers-color-scheme: dark\)\{/);
 assert.match(fs.readFileSync('public/index.html', 'utf8'), /href="dark.css"/);
});

test('modo escuro escurece superfícies, clareia textos e mantém destaques', () => {
 const { converter } = require('../tools/modo-escuro.cjs');
 const luz = hex => { const n = parseInt(hex.slice(1, 7), 16); return ((n >> 16) + ((n >> 8) & 255) + (n & 255)) / 765; };
 assert(luz(converter('#fff', 'superficie')) < .2);
 assert(luz(converter('#262637', 'texto')) > .8);
 assert.equal(converter('#7050c1', 'superficie'), '#7050c1');
 assert.equal(converter('#fff', 'texto'), '#fff');
 assert.equal(converter('#ffffffe8', 'superficie').length, 9);
});

test('videoaulas do YouTube abrem dentro do app; as demais, em outra aba', () => {
 const c = vm.createContext({ document: { addEventListener() {} } });
 vm.runInContext(fs.readFileSync('public/videos.js', 'utf8') + ';globalThis.esc=s=>String(s)', c);
 const yt = vm.runInContext('linkDeVideo({id:0,skill:"Calor sensível"},0)', c);
 assert.match(yt, /data-video-embed="hsjynlSYQI4"/);
 assert.match(yt, /target="_blank"/);
 const khan = vm.runInContext('linkDeVideo({id:8,skill:"Lei de Hess"},8)', c);
 assert.doesNotMatch(khan, /data-video-embed/);
 assert.match(khan, /Abre em outra aba/);
 assert.equal(vm.runInContext('idDoYoutube("https://youtu.be/abcdefghijk")', c), 'abcdefghijk');
});
