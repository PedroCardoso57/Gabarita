const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const vm = require('node:vm');

const c = vm.createContext({});
vm.runInContext(fs.readFileSync('public/semana.js', 'utf8'), c);
const r = (code) => vm.runInContext(code, c);
const resp = (skill, ok, help = false) => ({ skill, ok, help });

// 2026-12-01 é terça; a semana vai de 30/11 (segunda) a 06/12 (domingo).
const logs = [
 { date: '2026-11-24', xp: 10, answers: [resp('Gases', true)] },                                   // semana anterior
 { date: '2026-11-30', xp: 10, answers: [resp('Calor latente', true), resp('Calor latente', true), resp('Gases', false)] },
 { date: '2026-12-01', xp: 10, answers: [resp('Calor latente', true), resp('Gases', true, true), resp('Ondas', false)] },
 { date: '2026-12-01', xp: 0, answers: [resp('Gases', false)] },                                   // prática no mesmo dia
 { date: '2026-12-07', xp: 10, answers: [resp('Ondas', true)] }                                     // próxima semana
];

test('semana começa na segunda e termina no domingo', () => {
 assert.equal(r('inicioDaSemana("2026-12-01")'), '2026-11-30');
 assert.equal(r('inicioDaSemana("2026-11-30")'), '2026-11-30');
 assert.equal(r('inicioDaSemana("2026-12-06")'), '2026-11-30');
});

test('conta missões, dias, aproveitamento sem dica e XP só da semana', () => {
 c.logs = logs;
 const s = r('resumoDaSemana(logs, "2026-11-30")');
 assert.equal(s.missoes, 3);
 assert.equal(s.dias, 2);
 assert.equal(s.respostas, 7);
 assert.equal(s.aproveitamento, 43);   // 3 certas sem dica de 7
 assert.equal(s.xp, 20);
 assert.equal(s.forte, 'Calor latente');
 assert.equal(s.revisar, 'Gases');     // 3 erros ou dicas
});

test('compara com a semana passada', () => {
 c.logs = logs;
 assert.equal(r('resumoParaMostrar(logs, "2026-12-01")').comparacao, '2 missões a mais que na semana passada.');
});

test('na segunda sem estudo ainda, mostra a semana passada', () => {
 c.logs = logs.slice(0, 4);
 const s = r('resumoParaMostrar(logs, "2026-12-07")');
 assert.equal(s.passada, true);
 assert.equal(s.inicio, '2026-11-30');
 assert.equal(s.missoes, 3);
});

test('sem histórico não há ponto forte nem revisão', () => {
 const s = r('resumoDaSemana([], "2026-11-30")');
 assert.equal(s.missoes, 0);
 assert.equal(s.aproveitamento, null);
 assert.equal(s.forte, null);
 assert.equal(s.revisar, null);
});
