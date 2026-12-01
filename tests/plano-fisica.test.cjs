const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function browser(storage = new Map()) {
 const root = {innerHTML: ''};
 const ignore = () => {};
 const context = vm.createContext({
  assert, crypto: require('node:crypto'), window: {addEventListener: ignore}, location: {hash: ''},
  document: {addEventListener: ignore, querySelector: () => root, querySelectorAll: () => []},
  localStorage: {getItem: k => storage.get(k), setItem: (k,v) => storage.set(k,v)},
  confirm: () => true
 });
 const dist = path.join(__dirname, '../public');
 const scripts = [...fs.readFileSync(path.join(dist, 'index.html'),'utf8').matchAll(/script defer src="([^"]+)"/g)];
 for (const [,file] of scripts.filter(([,file]) => !["sync.js","auth.js","supabase-sdk.js"].includes(file))) vm.runInContext(fs.readFileSync(path.join(dist,file),'utf8'),context,{filename:file});
 const run = code => vm.runInContext(code,context);
 run(`db=JSON.parse(localStorage.getItem(key)||'null')||db`);
 run(`function solveMission(){
  const key=db.session.k;
  for(let n=0;db.session?.k===key;n++){
   assert(n<20);
   const s=db.session,q=s.items[s.pos];
   assert(lesson().includes(q.skill));
   s.chosen=q.written?'Minha explicação em dois pontos.':q.right;
   grade();
   if(q.written){assert(s.comparing);assert(!s.feedback);grade(true)}
   assert(s.feedback.ok);finishStep();
  }
 }`);
 return run;
}

test('mensagem diária considera somente respostas de ontem e não muda o histórico',()=>{
 const run=browser();
 run(`const ontem=[{date:'2026-12-01',answers:[{ok:false},{ok:false},{ok:true}]},{date:'2026-11-30',answers:[{ok:true}]}];
 const antes=JSON.stringify(ontem),data='2026-12-02',conta='conta-a';
 assert(frasesMotivacionais.dificuldade.includes(fraseDoDia(ontem,conta,data)));
 assert(frasesMotivacionais.conquista.includes(fraseDoDia([{date:'2026-12-01',answers:[{ok:true},{ok:true}]}],conta,data)));
 assert(frasesMotivacionais.progresso.includes(fraseDoDia([{date:'2026-12-01',answers:[{ok:true},{ok:true},{ok:true},{ok:false}]}],conta,data)));
 assert(frasesMotivacionais.acolhimento.includes(fraseDoDia([{date:'2026-11-30',answers:[{ok:false}]}],conta,data)));
 assert(frasesMotivacionais.acolhimento.includes(fraseDoDia([{date:'2026-12-01',answers:[]}],conta,data)));
 assert.equal(fraseDoDia(ontem,conta,data),fraseDoDia(ontem,conta,data));
 assert.notEqual(fraseDoDia([],conta,'2026-12-02'),fraseDoDia([],conta,'2026-12-03'));
 assert.notEqual(fraseDoDia([],'conta-a',data),fraseDoDia([],'conta-b',data));
 assert.equal(JSON.stringify(ontem),antes);
 assert(home().includes(fraseDoDia(db.logs,key,today())));`);
});

test('30 missões de Física, 20 de Química e progresso por plano',()=>{
 const run=browser();
 run(`for(const [route,plan] of Object.entries(examPlans)){
  const count=plan.days.length*plan.groups.length;
  assert.equal(count,route==='fisica'?30:20);
  for(let day=0;day<10;day++)for(let group=0;group<plan.groups.length;group++){
   startExam(day,group,route);
   assert(db.session.items.every(q=>units[q.id].subject===plan.subject&&units[q.id].group===plan.groups[group]));
   solveMission();assert(result().includes('data-go="'+route+'"'));
  }
  assert(examPanel(route).includes(count+'/'+count));
  startExam(0,0,route);solveMission();
  assert.equal(db.logs.filter(l=>l.practice?.startsWith(plan.prefix+'/2')).length,count);
 }`);
});
test('erro escrito, comparação, dica e recuperação após recarga',()=>{
 const storage=new Map();let run=browser(storage);
 run(`startExam(9,1,'fisica');let s=db.session;assert(s.items[0].written);
 s.chosen=' ';grade();assert(!s.comparing);
 s.chosen='O gás volta ao seu estado inicial.';grade();assert(s.comparing);assert(!s.feedback);save()`);
 run=browser(storage);
 run(`assert(lesson().includes('O gás volta ao seu estado inicial.'));assert(lesson().includes('Preciso revisar'));
 grade(false);assert.equal(pendingErrors(examPlans.fisica,t2).length,1);finishStep();solveMission();
 assert(result().includes('O gás volta ao seu estado inicial.'));
 assert.equal(pendingErrors(examPlans.plano).length,0);
 startExam(0,0,'fisica');assert(!db.session.items[0].examReview);
 startExam(0,1,'fisica');let s=db.session;assert(s.items[0].examReview);s.chosen='Minha resposta';s.hint=true;grade();grade(true);
 assert.equal(pendingErrors(examPlans.fisica).length,1);
 startErrors('fisica');solveMission();assert.equal(pendingErrors(examPlans.fisica).length,0);
 assert.equal(examStatus(taskKey(0,1,examPlans.fisica)),'Continuar');`);
});
test('valor digitado, vírgula decimal, unidade e registros anteriores',()=>{
 const run=browser();
 run(`assert(numericAnswerMatches('2,50 m/s',{num:2.5,unit:'m/s'}));
 assert(!numericAnswerMatches('2,50 s',{num:2.5,unit:'m/s'}));
 assert(!numericAnswerMatches('3 m/s',{num:2.5,unit:'m/s'}));
 assert(numericAnswerMatches('0,5 kcal',{num:500}));
 db.logs=[{id:3,date:'2026-11-29',practice:null,answers:[{id:3,skill:'Isotérmica',ok:false,help:false}]}];
 db.chemMistakes={'6/NOX':{id:6,skill:'NOX',date:'2026-11-28'}};
 assert.equal(pendingErrors(examPlans.fisica)[0][1].skill,'Isotérmica');
 assert.equal(pendingErrors(examPlans.plano)[0][1].skill,'NOX');
 db.session=makeSession(5,null);db.session.pos=1;
 startExam(1,1,'fisica');let s=db.session;assert(s.items[0].examReview);s.chosen=s.items[0].right;grade();finishStep();
 assert.equal(pendingErrors(examPlans.fisica).length,0);solveMission();assert.equal(db.session.pos,1);`);
});
test('questões escritas nas duas frentes de Química voltam para revisão',()=>{
 const storage=new Map();let run=browser(storage);
 run(`for(const [front,skill] of [[0,'Oxidação'],[1,'Ligação dupla']]){
  startExam(0,front,'plano');
  const s=db.session,index=s.items.findIndex(q=>q.written&&q.skill===skill);
  assert(index>=0);s.pos=index;s.chosen='Minha explicação incompleta';grade();assert(s.comparing);grade(false);assert.equal(pendingErrors(examPlans.plano,examPlans.plano.groups[front]).length,1);save();
 }`);
 run=browser(storage);
 run(`assert.equal(pendingErrors(examPlans.plano).length,2);
 startErrors('plano');assert(db.session.items.every(q=>q.examReview));
 solveMission();assert.equal(pendingErrors(examPlans.plano).length,0);
 assert.equal(pendingErrors(examPlans.fisica).length,0);`);
});
test('casos em etapas cobrem os três trimestres e as duas frentes',()=>{
 const run=browser();
 run(`for(const [route,plan] of Object.entries(examPlans)){
  for(let day=0;day<10;day++) for(let group=0;group<plan.groups.length;group++){
   const qs=questoesEmEtapas(route,day,group);
   assert.equal(qs.length,3);
   assert(qs.every(q=>q.ask.includes('Etapa')&&units[q.id].group===plan.groups[group]));
   for(const q of qs){
    assert(units[q.id].items.some(item=>item.skill===q.skill));
    if(q.written)assert.equal(q.criteria.length,2);
    else {assert(numericAnswerMatches(q.right,q));assert(!numericAnswerMatches(String(q.num+Math.max(1,Math.abs(q.num)*0.1)),q));}
   }
  }
 }
 assert(numericAnswerMatches('0,02 mol',{num:0.02,unit:'mol'}));
 assert(!numericAnswerMatches('0,01 mol',{num:0.02,unit:'mol'}));
 assert(numericAnswerMatches('-50 kJ',{num:-50,unit:'kJ'}));
 assert(numericAnswerMatches('3',{num:3,unit:''}));
 assert(!numericAnswerMatches('3 cal',{num:3,unit:''}));`);
});
test('trilhas originais incluem os novos problemas em etapas',()=>{
 const run=browser();
 run(`for(const u of units){
  db.session=makeSession(u.id,null);
  assert(db.session.items.some(q=>q.ask.includes('Etapa 1 de 3')));
  solveMission();
  assert(db.logs.some(l=>l.id===u.id&&!l.practice));
 }`);
});
test('cada questão e revisão aponta para uma videoaula do assunto',()=>{
 const run=browser();
 run(`for(const unit of units){
  for(const q of unit.items){
   const lesson=videoDaQuestao({...q,id:unit.id},unit.id);
   assert(lesson && lesson[0] && lesson[1].startsWith('https://'));
   assert(linkDeVideo({...q,id:unit.id},unit.id).includes('target="_blank"'));
  }
 }
 for(const route of ['fisica','plano']){
  const plan=examPlans[route];
  for(let d=0;d<10;d++)for(let g=0;g<plan.groups.length;g++){
   startExam(d,g,route);
   for(const q of db.session.items) assert(videoDaQuestao(q,db.session.id));
   assert(lesson().includes('Ficou com dúvida?'));
   db.session=null;
  }
 }
 assert.equal(videoDaQuestao({id:5,skill:'Ondas estacionárias'},0)[0],'Ondas estacionárias em cordas');
 assert.equal(videoDaQuestao({skill:'Calor sensível'},0)[0],'Calor sensível');
 assert.equal(videoDaQuestao({id:999,skill:'Desconhecida'},999),null);`);
});
test('menu hambúrguer acompanha a navegação e não altera o progresso',()=>{
 const run=browser();
 run(`assert(document.querySelector('#app').innerHTML.includes('aria-expanded="false"'));
 menuOpen=true;render();
 assert(document.querySelector('#app').innerHTML.includes('aria-expanded="true"'));
 assert(document.querySelector('#app').innerHTML.includes('Fechar menu'));
 go('fisica');assert.equal(menuOpen,false);`);
});
test('simulados avançados preservam sessões, registram erros e permitem novas tentativas',()=>{
 const storage=new Map();let run=browser(storage);
 run(`db.session=makeSession(0,null);db.session.pos=1;save();
 iniciarSimulado('fisica');assert.equal(db.session.items.length,12);
 assert(db.session.items.some(q=>q.written));assert(db.session.items.some(q=>q.num!==undefined));assert(db.session.items.every(q=>videoDaQuestao(q,db.session.id)));
 let item=db.session.items[0];db.session.chosen='1';grade();assert(!db.session.feedback.ok);finishStep();
 assert.equal(db.session.pos,1);assert.equal(pendingErrors(examPlans.fisica).length,1);save();`);
 run=browser(storage);
 run(`assert.equal(db.session.pos,1);assert.equal(db.session.exam.simulado,true);assert.equal(db.regularDraft.pos,1);
 solveMission();assert(result().includes('Questões para revisar'));assert(result().includes('SIMULADO CONCLUÍDO'));
 assert.equal(db.session.pos,1);assert.equal(db.logs.filter(l=>l.exam?.simulado).length,1);
 assert.equal(pendingErrors(examPlans.fisica).length,1);
 iniciarSimulado('fisica');solveMission();
 assert.equal(db.logs.filter(l=>l.exam?.simulado).length,2);
 assert.notEqual(db.logs[0].practice,db.logs[1].practice);
 iniciarSimulado('quimica');assert.equal(db.session.items.length,12);
 let s=db.session;s.pos=1;s.chosen='Não sei.';grade();grade(false);finishStep();
 assert.equal(pendingErrors(examPlans.plano).length,1);
 solveMission();assert(result().includes('Questões para revisar'));
 assert.equal(db.logs.filter(l=>l.exam?.simulado&&l.exam.subject==='quimica').length,1);
 assert(painelSimulados().includes('2 tentativas concluídas'));`);
});

test('caminho mostra os dois planos e o progresso real de cada dia',()=>{
 const run=browser();
 run(`assert(home().includes('Uma viagem pela Física'));assert(caminhoInicial().includes('Plutão'));
 assert.equal((caminhoInicial().match(/data-caminho-dia=/g)||[]).length,10);
 startExam(0,0,'fisica');solveMission();assert(caminhoInicial().includes('1/3 missões'));
 materiaDoCaminho='plano';assert(caminhoInicial().includes('Hidrogênio'));assert(caminhoInicial().includes('Neônio'));
 assert(!caminhoInicial().includes('1/3 missões'));startExam(0,0,'plano');solveMission();assert(caminhoInicial().includes('1/2 missões'));
 startExam(0,1,'plano');solveMission();assert(caminhoInicial().includes('✓ Concluído'));
 chosenDays.plano=3;go('plano');assert.equal(chosenDays.plano,3);assert.equal(location.hash,'plano');`);
});

test('flashcards priorizam erros e adaptam o intervalo sem alterar revisões',()=>{
 const storage=new Map();let run=browser(storage);
 run(`const alvo=cartoes.find(c=>c.subject===C&&c.id===6);const queue=mistakes(examPlans.plano);queue[mistakeKey(alvo.id,alvo.skill)]={id:alvo.id,skill:alvo.skill,date:today()};
 const antes=JSON.stringify(queue);iniciarFlash(C);assert.equal(flashFila[0],alvo.key);assert.equal(flashFila.length,8);assert(!painelFlash().includes('class="flash-answer"'));
 flashRevelado=true;assert(painelFlash().includes('class="flash-answer"'));avaliarFlash('dificil');assert.equal(flashFila.filter(k=>k===alvo.key).length,2);
 assert.equal(situacaoCartao(alvo).next,offset(1));assert.equal(JSON.stringify(queue),antes);assert.equal(Object.keys(db.flashcards.events).length,1);`);
 run=browser(storage);
 run(`const evento=Object.values(db.flashcards.events)[0];assert.equal(evento.rating,'dificil');const flashCardTeste=cartoes.find(c=>c.key===evento.key);assert.equal(situacaoCartao(flashCardTeste).next,offset(1));
 flashFila=[flashCardTeste.key];flashPos=0;flashRevelado=true;avaliarFlash('bem');assert.equal(situacaoCartao(flashCardTeste).next,offset(3));
 assert.equal(Object.keys(db.flashcards.events).length,2);assert.equal(flashFinal,true);`);
});
