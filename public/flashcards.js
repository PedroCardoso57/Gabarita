// Flashcards usam as mesmas habilidades e explicações das trilhas.
const cartoes = units.flatMap(u=>u.items.map((q,i)=>({key:u.id+':'+i,id:u.id,subject:u.subject,skill:q.skill,front:q.ask,back:q.right,why:q.why}))).filter((q,i,all)=>all.findIndex(x=>x.id===q.id&&x.skill===q.skill)===i);
let flashMateria='Ambas', flashFila=[], flashPos=0, flashRevelado=false, flashFinal=false;
function historicoCartao(key){return Object.values(db.flashcards?.events||{}).filter(e=>e.key===key).sort((a,b)=>a.at.localeCompare(b.at)||a.eventId.localeCompare(b.eventId))}
function situacaoCartao(card){
 const events=historicoCartao(card.key);let level=0,next='';
 for(const e of events){level=e.rating==='dificil'?0:e.rating==='esforco'?Math.max(1,level):Math.min(4,level+1);next=offset(e.rating==='dificil'?1:e.rating==='esforco'?2:[0,3,5,8,14][level],e.date)}
 return {level,next,events};
}
function montarFilaFlash(materia){
 const errors=new Set([...pendingErrors(examPlans.fisica),...pendingErrors(examPlans.plano)].map(([,e])=>e.id+':'+e.skill));
 return cartoes.filter(c=>materia==='Ambas'||c.subject===materia).map((c,i)=>({c,i,s:situacaoCartao(c),erro:errors.has(c.id+':'+c.skill)})).sort((a,b)=>{
  const rank=x=>x.s.next&&x.s.next>today()?3:x.erro?0:x.s.events.length?1:2;
  return rank(a)-rank(b)||a.s.next.localeCompare(b.s.next)||a.i-b.i;
 }).slice(0,8).map(x=>x.c.key);
}
function iniciarFlash(materia){flashMateria=materia;flashFila=montarFilaFlash(materia);flashPos=0;flashRevelado=false;flashFinal=false;render()}
function avaliarFlash(rating){
 if(!flashRevelado||!['dificil','esforco','bem'].includes(rating))return;
 const card=cartoes.find(c=>c.key===flashFila[flashPos]);if(!card)return;
 db.flashcards ||= {events:{}};db.flashcards.events ||= {};
 const eventId=crypto.randomUUID();db.flashcards.events[eventId]={eventId,key:card.key,rating,date:today(),at:new Date().toISOString()};
 if(rating==='dificil'&&!flashFila.slice(flashPos+1).includes(card.key)&&flashFila.filter(k=>k===card.key).length<2)flashFila.push(card.key);
 save();flashPos++;flashRevelado=false;if(flashPos>=flashFila.length)flashFinal=true;render();
}
function painelFlash(){
 const title=heading('REVISÃO ADAPTATIVA','Flashcards','Tente lembrar antes de virar. Os assuntos difíceis voltam mais cedo.');
 if(flashFinal)return title+'<section class="flash-box"><span class="flash-kicker">SESSÃO CONCLUÍDA</span><h2>Boa revisão!</h2><p>Suas avaliações ajudam a escolher os próximos cartões. Os assuntos marcados como difíceis serão retomados antes.</p><button class="primary" data-flash-start="'+esc(flashMateria)+'">Revisar mais cartões</button> <button class="textbtn" data-flash-reset="1">Trocar matéria</button></section>';
 if(!flashFila.length)return title+'<section class="flash-box"><span class="tile lilac">'+ic('layers')+'</span><h2>Treine sua memória</h2><p>Escolha uma matéria. Os cartões dão prioridade aos erros das missões e aos assuntos que precisam de atenção.</p><div class="flash-pick"><button class="primary" data-flash-start="Ambas">Misturar matérias</button><button class="flash-choice" data-flash-start="Física">Física</button><button class="flash-choice" data-flash-start="Química">Química</button><button class="flash-choice" data-flash-start="Português">Português</button></div><small>Você decide como foi: difícil, com esforço ou lembrei bem.</small></section>';
 const card=cartoes.find(c=>c.key===flashFila[flashPos]);if(!card)return '';
 const frente='<div class="flash-face flash-front" '+(flashRevelado?'aria-hidden="true"':'')+'><span class="flash-kicker">PERGUNTA</span><h2>'+esc(card.front)+'</h2><p>Pense na resposta ou escreva em seu caderno antes de virar o cartão.</p></div>';
 const verso=flashRevelado?'<div class="flash-face flash-back"><span class="flash-kicker">RESPOSTA</span><h2>'+esc(card.front)+'</h2><div class="flash-answer"><strong>'+esc(card.back)+'</strong><p>'+esc(card.why)+'</p></div></div>':'';
 return title+'<div class="flash-progress"><b>Cartão '+(flashPos+1)+' de '+flashFila.length+'</b><span>'+esc(card.subject)+' · '+esc(card.skill)+'</span></div><section class="flash-box flash-study"><div class="flash-scene"><div class="flash-card '+(flashRevelado?'virado':'')+'">'+frente+verso+'</div></div>'+(flashRevelado?'<p class="flash-prompt">Como foi lembrar?</p><div class="flash-pick"><button class="flash-choice" data-flash-rating="dificil">Difícil</button><button class="flash-choice" data-flash-rating="esforco">Com esforço</button><button class="primary" data-flash-rating="bem">Lembrei bem</button></div>':'<button class="primary flash-turn" data-flash-reveal="1">Virar cartão</button>')+'<button class="textbtn flash-exit" data-flash-reset="1">Sair da revisão</button></section>';

}
