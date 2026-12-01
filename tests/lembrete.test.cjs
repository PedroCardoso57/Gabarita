const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const vm = require('node:vm');
const regras = () => import('../supabase/functions/lembrete-diario/regras.mjs');

// 22:30 UTC = 19:30 em São Paulo (UTC−3).
const agora = new Date('2026-12-01T22:30:00Z');
const inscricao = { ativo: true, hora: '19:00:00', fuso: 'America/Sao_Paulo', ultimo_envio: null };

test('lembra quem chegou ao horário e ainda não estudou hoje', async () => {
 const { deveLembrar } = await regras();
 assert.deepEqual(deveLembrar(inscricao, [{ date: '2026-11-30' }], agora), { enviar: true, dia: '2026-12-01' });
});

test('no máximo um lembrete por dia e nunca para quem já estudou', async () => {
 const { deveLembrar } = await regras();
 assert.equal(deveLembrar({ ...inscricao, ultimo_envio: '2026-12-01' }, [], agora).enviar, false);
 assert.equal(deveLembrar(inscricao, [{ date: '2026-12-01' }], agora).enviar, false);
 assert.equal(deveLembrar({ ...inscricao, ativo: false }, [], agora).enviar, false);
});

test('respeita o horário e o fuso, com janela de 2 horas', async () => {
 const { deveLembrar } = await regras();
 assert.equal(deveLembrar({ ...inscricao, hora: '20:00' }, [], agora).enviar, false);   // ainda não chegou
 assert.equal(deveLembrar({ ...inscricao, hora: '17:00' }, [], agora).enviar, false);   // passou da janela
 assert.equal(deveLembrar({ ...inscricao, hora: '18:00' }, [], agora).enviar, true);    // ainda dentro da janela
 assert.equal(deveLembrar({ ...inscricao, fuso: 'America/Manaus' }, [], agora).enviar, false); // 18:30 em Manaus
 assert.equal(deveLembrar({ ...inscricao, fuso: 'Fuso/Invalido' }, [], agora).enviar, true);   // cai para São Paulo
});

test('mensagem cita a sequência até ontem', async () => {
 const { sequenciaAteOntem, mensagem } = await regras();
 const logs = [{ date: '2026-11-30' }, { date: '2026-11-29' }, { date: '2026-11-27' }];
 assert.equal(sequenciaAteOntem(logs, '2026-12-01'), 2);
 assert.match(mensagem(2).body, /sequência de 2 dias/);
 assert.match(mensagem(1).body, /1 dia está/);
 assert.match(mensagem(0).body, /missão de hoje/);
});

test('cartão do lembrete some sem chave pública e as chaves do app e da função são iguais', () => {
 const src = fs.readFileSync('public/lembrete.js', 'utf8');
 const c = vm.createContext({ document: { addEventListener() {} }, window: {} });
 vm.runInContext(src.replace(/LEMBRETE_VAPID_PUBLICA = '[^']*'/, "LEMBRETE_VAPID_PUBLICA = ''"), c);
 assert.equal(vm.runInContext('caixaLembrete()', c), '');
 const publica = src.match(/LEMBRETE_VAPID_PUBLICA = '([^']+)'/)[1];
 assert.equal(publica.length, 87);
 assert(fs.readFileSync('supabase/functions/lembrete-diario/index.ts', 'utf8').includes("'" + publica + "'"));
 assert.match(fs.readFileSync('public/app.js', 'utf8'), /caixaLembrete\(\)/);
});
