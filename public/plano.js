// Cada atividade referencia questões da trilha. O marcador * seleciona a atividade interativa.
const chemDays = [
  [['Quem perde elétrons?',6,[0,1,2,'escrita:oxidacao']],['A forma das ligações',11,[0,1,2,3,'escrita:carbono']]],
  [['Balanceamento e pilhas',6,[3],7,[0,1,'escrita:pilha']],['Leia a cadeia carbônica',12,[0,1,2,3,'escrita:cadeia']]],
  [['Carga e eletrólise',7,[2,3]],['Reconheça hidrocarbonetos',13,[0,1,2,3,'*']]],
  [['O sinal da entalpia',8,[0,1,'escrita:entalpia']],['Álcoois, aldeídos e cetonas',14,[0,1,2,5,'escrita:funcoes']]],
  [['Hess e entalpia de formação',8,[2,3]],['Ácidos e ésteres',14,[3,4,'*']]],
  [['Velocidade das reações',9,[0,1,2,3,'escrita:velocidade']],['Fenóis, sais e éteres',15,[0,1,2,3,'*']]],
  [['Equilíbrio na tabela',10,[0,1,2,3,'*','escrita:equilibrio']],['Combustão e neutralização',16,[0,1]]],
  [['Conecte as reações e a energia',6,[2],7,[3],8,[2]],['Esterificação e oxidação',16,[2,3,'escrita:ester'],14,[4]]],
  [['Simulado da Frente A',7,['novo'],8,['novo'],9,['novo'],10,['novo']],['Simulado da Frente B',11,['novo'],12,['novo'],14,['novo'],16,['novo']]],
  [['Aquecimento para a prova',6,['novo'],10,['novo2']],['Reconhecimento rápido',15,['novo'],16,['novo2']]]
];
const chemStart='2026-11-30',chemExam='2026-12-09';
const newItems = {
 '6novo':[1,'Na reação Fe²⁺ → Fe³⁺ + e⁻, o ferro passa por qual processo?','Oxidação','Redução|Neutralização','Compare os números de oxidação.','O NOX sobe de +2 para +3 quando o ferro perde um elétron.'],
 '7novo':[3,'Ag⁺ + e⁻ → Ag. Com rendimento de 100%, quantos mols de prata são depositados por 0,50 mol de elétrons?','0,50 mol','0,25 mol|1,0 mol','Observe a proporção entre prata e elétrons.','Como a proporção é 1:1, 0,50 mol de elétrons deposita 0,50 mol de Ag.'],
 '8novo':[2,'Uma reação ocorre em duas etapas, com ΔH de −80 e +25 kJ. Qual é o ΔH da reação total?','−55 kJ','+55 kJ|−105 kJ','Some as entalpias com seus sinais.','Pela lei de Hess, −80 + 25 = −55 kJ.'],
 '9novo':[2,'Para v = k[A]², qual é o efeito de triplicar [A] a temperatura constante?','A velocidade fica 9 vezes maior','A velocidade triplica|A velocidade fica 6 vezes maior','O expoente também se aplica ao fator 3.','Ao triplicar a concentração, a velocidade é multiplicada por 3² = 9.'],
 '10novo':[2,'Para X ⇌ Y, [X] = 0,40 e [Y] = 0,20 mol/L no equilíbrio. Quanto vale Kc?','0,50','2,0|0,60','Divida a concentração do produto pela do reagente.','Kc = [Y]/[X] = 0,20/0,40 = 0,50.'],
 '10novo2':[1,'Em 2A ⇌ B a volume constante, [B] aumenta 0,15 mol/L. De quanto diminui [A]?','0,30 mol/L','0,15 mol/L|0,075 mol/L','Dois mols de A formam um de B.','O consumo de A vale duas vezes a formação de B.'],
 '11novo':[2,'Em H₂C=CH–CH₃, quantas ligações pi unem os carbonos?','Uma','Duas|Três','Conte as ligações adicionais além da primeira entre cada par.','A ligação dupla contém uma sigma e uma pi. A simples contém apenas uma sigma.'],
 '12novo':[2,'Qual destas estruturas possui um heteroátomo dentro da cadeia?','CH₃–NH–CH₃','CH₃–CH₂–NH₂|CH₃–CH₂–CH₃','Procure o átomo que conecta dois carbonos.','O nitrogênio entre os dois carbonos torna a cadeia heterogênea.'],
 '14novo':[1,'Em CH₃–CH₂–CHO, qual grupo permite reconhecer um aldeído?','Carbonila terminal ligada a H','Oxigênio entre dois carbonos saturados|Hidroxila ligada ao anel aromático','Examine o último carbono.','O grupo terminal –CHO caracteriza o aldeído.'],
 '16novo':[2,'Ácido metanoico + metanol, em uma esterificação, formam água e qual produto?','Metanoato de metila','Metanoato de sódio|Etanol','O grupo alquila do álcool entra no nome do éster.','A reação forma HCOOCH₃, o metanoato de metila.'],
 '15novo':[0,'Em qual molécula o –OH está diretamente no anel aromático?','Fenol','Álcool benzílico|Etanol','Veja se existe um carbono saturado entre a hidroxila e o anel.','No fenol, o grupo –OH está ligado diretamente a um carbono do anel.'],
 '16novo2':[3,'A oxidação do propan-2-ol forma qual composto carbonílico?','Propanona','Propanal|Etanal','Observe que o carbono do –OH é secundário.','O carbono central passa a ter uma carbonila entre dois grupos metil, formando uma cetona.']
};
const examPlans={
 plano:{subject:C,days:chemDays,prefix:'quimica-2026',queue:'chemMistakes',groups:[a,b],icon:'flask',intro:'Uma missão de cada frente por dia até a prova de 9 de dezembro.',sameGroup:'da mesma frente',mock:'Simulado das duas frentes',final:'Revisão leve antes da prova'},
 fisica:{subject:P,days:physicsDays,prefix:'fisica-2026',queue:'physicsMistakes',groups:[t1,t2,t3],icon:'atom',intro:'Uma missão de cada trimestre por dia, com cálculos e explicações por escrito.',sameGroup:'do mesmo trimestre',mock:'Simulado dos três trimestres',final:'Revisão final de Física'}
};
const chosenDays={};
const examDate=i=>offset(i,chemStart);
const taskKey=(i,f,plan)=>plan.prefix+'/'+examDate(i)+'/'+f;
function defaultDay(){
 const next=chemDays.findIndex((_,i)=>examDate(i)>=today());
 return next===-1?chemDays.length-1:next;
}
function taskQuestions(task){
 const [, ...parts]=task,items=[];
 for(let j=0;j<parts.length;j+=2){
  const id=parts[j];
  for(const ref of parts[j+1]){
   if(typeof ref==='string'&&ref.startsWith('escrita:')){items.push(chemistryWritten(ref.slice(8)));continue}
   if(ref==='*'){items.push(extraTask(id));continue}
   if(typeof ref==='number'){items.push(qwrap(units[id].items[ref],id));continue}
   if(units[id].subject===P){items.push(physicsQuestion(ref,id));continue}
   const [base,ask,right,wrong,hint,why]=newItems[id+ref];
   items.push(qwrap({skill:units[id].items[base].skill,ask,right,wrong:wrong.split('|'),hint,why},id));
  }
 }
 return items;
}
function mistakeKey(id,skill){return id+'/'+skill}
function mistakes(plan){
 if(!db[plan.queue]){
  db[plan.queue]={};
  const history=[...db.logs];if(db.lastSummary)history.push(db.lastSummary);
  for(const log of history)for(const ans of log.answers||[]){
   if(units[ans.id]?.subject!==plan.subject)continue;
   const key=mistakeKey(ans.id,ans.skill);
   if(!ans.ok)db[plan.queue][key]={id:ans.id,skill:ans.skill,date:log.date};
   else if(!ans.help&&log.practice===ans.skill)delete db[plan.queue][key];
  }
 }
 return db[plan.queue];
}
function pendingErrors(plan,group){
 return Object.entries(mistakes(plan)).filter(([,v])=>!group||units[v.id].group===group).sort((a,b)=>a[1].date.localeCompare(b[1].date));
}
function recordStudyAnswer(q,correct,usedHint){
 const plan=units[q.id].subject===P?examPlans.fisica:examPlans.plano;
 const queue=mistakes(plan),key=mistakeKey(q.id,q.skill);
 if(!correct)queue[key]={id:q.id,skill:q.skill,date:queue[key]?.date||today(),ask:q.ask};
 else if(!usedHint&&(q.examReview||db.session?.k===q.skill))delete queue[key];
}
function errorQuestion([key,error]){
 if(units[error.id].subject===C){const q=chemistryErrorWritten(error);if(q&&q.ask!==error.ask)return {...q,examReview:key}}
 if(units[error.id].subject===P){const q=physicsErrorQuestion(error);if(q)return {...q,examReview:key}}
 const original=units[error.id].items.find(q=>q.skill===error.skill);
 const extra=extraTask(error.id);
 const q=extra?.skill===error.skill&&extra.ask!==error.ask?extra:
  original.ask===error.ask?variant(original,error.id):qwrap(original,error.id);
 return {...q,examReview:key};
}
function setExamSession(key,create){
 if(db.session?.k!==key){
  if(db.session?.exam) {db.examDrafts ||= {};db.examDrafts[db.session.k]=db.session}
  else if(db.session) db.regularDraft=db.session;
  db.session=db.examDrafts?.[key]||create();
  if(db.examDrafts)delete db.examDrafts[key];
 }
 save();go('missao');
}
function startExam(i,f,route){
 const plan=examPlans[route],task=plan.days[i]?.[f];if(!task)return;
 const key=taskKey(i,f,plan);
 setExamSession(key,()=>{
  const items=taskQuestions(task),errors=pendingErrors(plan,plan.groups[f]);
  items.push(...questoesEmEtapas(route,i,f));
  if(errors.length)items.unshift(errorQuestion(errors[0]));
  return examSession(key,task[0],items,{day:i,front:f,route});
 });
}
function examSession(k,title,items,meta){
 return {id:items[0].id,k,exam:{title,...meta},items,pos:0,answers:[],hint:false,chosen:null,feedback:null};
}
function startErrors(route){
 const plan=examPlans[route],key=plan.prefix+'/erros',items=pendingErrors(plan).slice(0,5).map(errorQuestion);
 if(!items.length&&db.session?.k!==key&&!db.examDrafts?.[key])return;
 setExamSession(key,()=>examSession(key,'Revisão dos meus erros',items,{errors:true,route}));
}
function examStatus(key){
 if(db.session?.k===key||db.examDrafts?.[key])return 'Continuar';
 return db.logs.some(l=>l.practice===key)?'Concluída':'Iniciar';
}
function examPanel(route){
 const plan=examPlans[route],i=chosenDays[route]??defaultDay(),day=examDate(i),tasks=plan.days[i];
 const finished=db.logs.filter(l=>l.practice?.startsWith(plan.prefix+'/2')).map(l=>l.practice);
 const totalDone=new Set(finished).size,errors=pendingErrors(plan);
 const dayLabel=data=>new Date(data+'T12:00:00').toLocaleDateString('pt-BR',{day:'numeric',month:'long'});
 const cal=plan.days.map((_,n)=>{
  const date=examDate(n),complete=plan.groups.every((_,f)=>finished.includes(taskKey(n,f,plan)));
  return '<button data-exam-day="'+n+'" aria-pressed="'+(i===n)+'" class="datecell '+(i===n?'selected':'')+'"><small>'+new Date(date+'T12:00:00').toLocaleDateString('pt-BR',{weekday:'short'}).replace('.','')+'</small><b>'+date.slice(-2)+'</b><span>'+(complete?'✓':date===today()?'Hoje':n===9?(route==='plano'?'Prova':'Final'):'&nbsp;')+'</span></button>';
 }).join('');
 return heading('30 NOV — 09 DEZ 2026','Plano de '+plan.subject,plan.intro)+
 '<section class="box examcalendar"><div class="sectionhead"><h2>Calendário de estudo</h2><b>'+totalDone+'/'+(plan.groups.length*plan.days.length)+' missões</b></div><div class="daystrip">'+cal+'</div></section>'+
 '<section class="examday"><div class="sectionhead"><div class="eyebrow">'+(day===today()?'HOJE · ':'')+dayLabel(day)+'</div></div><h2>'+(i===9?plan.final:i===8?plan.mock:'Missões do dia')+'</h2><div class="examcards">'+tasks.map((t,f)=>{
 let key=taskKey(i,f,plan),status=examStatus(key);return '<article class="box"><div class="eyebrow">'+ic(plan.icon,16)+' '+plan.groups[f]+'</div><h3>'+t[0]+'</h3><p>'+t.filter((_,idx)=>idx>0&&idx%2===1).map(id=>units[id].ref).join(' · ')+'</p><button class="primary" data-exam-task="'+i+','+f+'">'+(status==='Concluída'?'✓ Concluída · Refazer':status+' missão')+'</button></article>';
 }).join('')+'</div></section><section class="box examerrors"><div class="eyebrow">'+ic('review',16)+' REVISÃO PERSONALIZADA</div><h2>Meus erros de '+plan.subject+'</h2><p>'+ (errors.length?'Para retomar: '+errors.map(([,e])=>esc(e.skill)).join(', ')+'.':'Nenhum erro pendente. Ao errar, você encontrará a habilidade aqui.')+'</p><small>As missões começam com um erro pendente '+plan.sameGroup+', quando houver. Um acerto sem dica na revisão retira a habilidade da lista.</small>'+ (errors.length||db.examDrafts?.[plan.prefix+'/erros']||db.session?.k===plan.prefix+'/erros'?'<button class="primary" data-exam-errors>Revisar meus erros</button>':'')+'</section>';
}
function examHomeLink(){return '<section class="box examshortcut"><span class="tile lilac">'+ic('calendar')+'</span><div><b>Plano de Química</b><small>Frentes A e B · Prova em 9 de dezembro</small></div><button class="textbtn" data-go="plano">Abrir plano</button></section>'}
