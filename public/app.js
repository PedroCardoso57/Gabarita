const paths={orbit:'<ellipse cx="12" cy="12" rx="11" ry="4.1" transform="rotate(-33 12 12)"/><circle cx="12" cy="12" r="6.4"/>',home:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',trail:'<circle cx="5" cy="18" r="2"/><circle cx="19" cy="5" r="2"/><path d="M7 18h8a4 4 0 0 0 0-8H9a3 3 0 0 1 0-6h7"/>',review:'<path d="M3 10a9 9 0 1 1 1 8M3 4v6h6M12 7v5l3 2"/>',bolt:'<path d="m13 2-9 12h7l-1 8 10-13h-7z"/>',spark:'<path d="m12 2 2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',flame:'<path d="M13 2c2 6-3 6-1 10 2-1 3-3 3-5 7 7 5 15-3 15C4 22 2 16 6 10c0 3 2 4 3 4-2-6 2-8 4-12z"/>',atom:'<ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(-45 12 12)"/><circle cx="12" cy="12" r="1"/>',flask:'<path d="M9 3h6M10 3v6L4 19q-1 2 2 2h12q3 0 2-2L14 9V3M7 15h10"/>',book:'<path d="M3 4q5-2 9 1 4-3 9-1v15q-5-2-9 1-4-3-9-1zM12 5v15"/>',chev:'<path d="m9 5 7 7-7 7"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v5m10-5v5M3 11h18"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',check:'<path d="m4 12 5 5L20 6"/>',play:'<path d="m7 4 13 8-13 8z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',bulb:'<path d="M9 18h6m-5 3h4M8 15a7 7 0 1 1 8 0l-1 2H9z"/>',layers:'<path d="m2 8 10-5 10 5-10 5zm1 5 9 5 9-5m-18 5 9 5 9-5"/>'};
function ic(k,n=20){return '<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+paths[k]+'</svg>'}
const art=(type)=>'<canvas aria-hidden="true" data-art="'+type+'"></canvas>';
const esc=x=>String(x).replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]));
let key='orbita.studies.v1', accountDisplayName='Estudante';const today=()=>dateKey(new Date());
function dateKey(d){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function offset(n,base=today()){let d=new Date(base+'T12:00:00');d.setDate(d.getDate()+n);return dateKey(d)}
let db={logs:[],skills:{},session:null,pref:'Ambas'};
let storageFailed=false;
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{storageFailed=true}}
const done=id=>db.logs.some(l=>l.id===id&&!l.practice), xp=()=>db.logs.reduce((v,l)=>v+l.xp,0);
function days(){return new Set(db.logs.map(l=>l.date))}
function streak(){const dates=days();let date=dates.has(today())?today():offset(-1),n=0;while(dates.has(date)){n++;date=offset(-1,date)}return n}
function daily(){if(db.session)return units[db.session.id];let recent=db.logs.filter(l=>!l.practice).at(-1);let subj=db.pref==='Ambas'?(recent&&units[recent.id].subject===P?C:P):db.pref;return units.find(u=>u.subject===subj&&!done(u.id))||units.find(u=>u.subject===subj)}
const due=()=>Object.entries(db.skills).filter(([k,v])=>v.next<=today()).sort((a,b)=>a[1].next.localeCompare(b[1].next));
let filter='Todas', selected=null, panel='',r=location.hash.slice(1)||'hoje', summary=null, menuOpen=false;
const navs=[['hoje','home','Visão geral'],['plano','calendar','Plano de Química'],['fisica','atom','Plano de Física'],['portugues','book','Plano de Português'],['trilhas','trail','Minhas trilhas'],['simulados','target','Simulados'],['flashcards','layers','Flashcards'],['revisar','review','Revisão']];
function go(x){menuOpen=false;if(location.hash==='#'+x){r=x;render()}else location.hash=x}
window.addEventListener('hashchange',()=>{r=location.hash.slice(1)||'hoje';panel='';render();scrollTo(0,0)});
function topNav(){return navs.map(([id,i,t])=>'<button class="nav '+(r===id?'active':'')+'" data-go="'+id+'">'+ic(i)+t+'</button>').join('')}
function render(){
 let title=navs.find(n=>n[0]===r)?.[2]||({missao:'Missão',resumo:'Resumo da sessão'}[r])||'Visão geral';
 document.querySelector('#app').innerHTML=(menuOpen?'<button class="menu-backdrop" id="menu-backdrop" aria-label="Fechar menu"></button>':'')+'<aside id="site-menu" class="sidebar '+(menuOpen?'menu-open':'')+'" '+(menuOpen?'':'inert aria-hidden="true"')+'><button class="logo" data-go="hoje"><span>'+ic('orbit',32)+'</span>Gabarita<span class="logodot">.</span></button><button id="menu-close" class="menu-close" aria-label="Fechar menu">×</button><div class="navlabel">ÁREA DE ESTUDO</div><nav>'+topNav()+'</nav><div class="sidebottom"><div class="sideicon">'+ic('user')+'</div><div><b>'+esc(accountDisplayName)+'</b><small>Conta pessoal</small><button class="profile-change" data-import-profile="1">Importar histórico</button><button class="profile-change" data-signout="1">Sair da conta</button></div></div></aside><main><header><div class="header-left"><button class="menu-toggle" id="menu-toggle" aria-label="Abrir menu" aria-controls="site-menu" aria-expanded="'+menuOpen+'"><span aria-hidden="true">☰</span></button><span class="head-brand">Gabarita</span><div class="crumb">'+ic('layers',17)+' <span>Área de estudo</span> / <b>'+title+'</b></div></div><div class="pills">'+(typeof botaoTema==='function'?botaoTema():'')+'<span class="pill fire">'+ic('flame',17)+' '+streak()+'</span><span class="pill points">'+ic('bolt',16)+' '+xp()+' XP</span></div></header><div class="page">'+(r==='portugues'?painelPortugues():r==='simulados'?painelSimulados():r==='flashcards'?'<div class="flash-page">'+painelFlash()+'</div>':Object.hasOwn(examPlans,r)?examPanel(r):r==='trilhas'?trails():r==='revisar'?reviews():r==='missao'&&db.session?lesson():r==='resumo'&&(summary||db.logs.length)?result():home())+'</div>'+(storageFailed?'<p role="alert">O navegador não conseguiu salvar o progresso neste dispositivo.</p>':'')+'</main>';drawArt();
}
function heading(tag,title,desc){return '<div class="heading"><div class="eyebrow">'+tag+'</div><h1>'+title+'</h1><p>'+desc+'</p></div>'}
function progress(subject){let us=units.filter(u=>u.subject===subject);return [us.filter(u=>done(u.id)).length,us.length]}
function card(sub){let [n,total]=progress(sub),p=sub===P;return '<button class="trackcard" data-filter="'+sub+'"><div class="cover '+(p?'lavender':'peach')+'">'+art(p?'atom':'chem')+'<span class="covericon">'+ic(p?'atom':'flask',23)+'</span></div><div class="trackbody"><div class="tracktitle"><h3>'+sub+'</h3>'+ic('chev',17)+'</div><small>'+ (sub==='Português'?'Prova final · 09/12':p?'Frente B · 3 trimestres':'Frentes A e B')+'</small><div class="bar"><i style="width:'+n/total*100+'%"></i></div><div class="progressline"><span>'+n+' de '+total+' missões</span><b>'+Math.round(n/total*100)+'%</b></div></div></button>'}
function rail(){let weekStart=offset(-((new Date().getDay()+6)%7)),dates=days(),count=0;let weekday=['S','T','Q','Q','S','S','D'].map((v,i)=>{let k=offset(i,weekStart),hit=dates.has(k);if(hit)count++;return '<div class="weekday"><span>'+v+'</span><i class="'+(hit?'hit':k===today()?'current':'')+'">'+(hit?ic('check',13):k===today()?'<em></em>':'')+'</i></div>'}).join('');
return '<aside class="rail"><section class="box"><div class="boxhead"><span class="tile warm">'+ic('flame')+'</span><h3>Sua sequência</h3></div><div class="streaknum">'+streak()+' <span>'+ (streak()===1?'dia seguido':'dias seguidos')+'</span></div><div class="week">'+weekday+'</div><div class="boxfoot">'+(dates.has(today())?'Missão de hoje concluída.':'Conclua uma missão para marcar o dia.')+'</div></section><section class="box"><div class="boxhead"><span class="tile mint">'+ic('target')+'</span><h3>Meta semanal</h3></div><div class="goalrow"><b>Dias de estudo</b><span>'+Math.min(count,5)+' / 5</span></div><div class="bar green"><i style="width:'+Math.min(count*20,100)+'%"></i></div><small>'+ (count>=5?'Meta da semana alcançada!':'Estude em 5 dias desta semana.')+'</small></section>'+(typeof caixaLembrete==='function'?caixaLembrete():'')+'<section class="reviewbox"><span class="tile lilac">'+ic('review')+'</span><h3>Hora de revisar</h3><p>'+ (due().length?due().length+' habilidades para praticar hoje.':'Relembre o que você aprendeu nas suas missões.')+'</p><button data-go="revisar" class="textbtn">Abrir revisão '+ic('chev',14)+'</button></section></aside>'}
function saudacao(){let hora=new Date().getHours();return hora>=5&&hora<12?'Bom dia':hora>=12&&hora<18?'Boa tarde':'Boa noite'}
const frasesMotivacionais={
 dificuldade:[
  'Ontem foi desafiador, mas cada tentativa te ajuda a aprender. Vamos juntas?',
  'Algumas questões de ontem pediram mais atenção. Hoje é uma nova chance de entendê-las.',
  'Errar faz parte do caminho. Um passo de cada vez, você chega lá!',
  'Ontem trouxe desafios; hoje podemos transformá-los em aprendizado.',
  'Seu esforço de ontem valeu a pena. Vamos revisitar o que ficou difícil?',
  'Não precisa acertar tudo de primeira. O importante é continuar aprendendo.',
  'Um dia difícil não define sua jornada. Respire e recomece no seu ritmo.',
  'As dúvidas de ontem podem ser as descobertas de hoje. Vamos tentar?',
  'Você encarou questões difíceis ontem, e isso também é progresso.',
  'Cada erro mostra um caminho para melhorar. Hoje tem mais uma oportunidade!',
  'Não desanime com ontem: aprender leva tempo, e você está no caminho.',
  'Que tal transformar as dificuldades de ontem em pequenas conquistas hoje?',
  'Ontem exigiu bastante de você. Hoje, avance com calma e confiança.',
  'Revisar é uma forma de crescer. Vamos dar mais uma chance ao que ficou difícil?',
  'Até os dias difíceis contam na sua jornada. Continue, um passo de cada vez.',
  'Sua dedicação importa mais que acertar tudo. Vamos seguir juntas?'
 ],
 progresso:[
  'Você praticou ontem e deu passos importantes. Vamos continuar?',
  'Ontem teve aprendizado e desafios. Hoje é uma ótima chance de seguir em frente!',
  'Cada questão de ontem ajudou a construir seu caminho. Continue no seu ritmo.',
  'Você já começou a conquistar esse conteúdo. Que tal mais um passo hoje?',
  'Seu esforço de ontem está fazendo diferença. Vamos praticar mais um pouquinho?',
  'Aprender é assim: um pouco de cada vez. Você está avançando!',
  'O que você praticou ontem é a base para as descobertas de hoje.',
  'Ontem você apareceu e tentou. Isso já é motivo para continuar!',
  'Cada tentativa conta. Aproveite hoje para reforçar o que aprendeu ontem.',
  'Você está construindo conhecimento questão por questão. Vamos nessa?',
  'Seu caminho está sendo feito aos poucos. Continue confiando no processo.',
  'Ontem você praticou; hoje pode ir ainda mais longe, no seu ritmo.',
  'Uma missão de cada vez, e o conhecimento vai crescendo!',
  'Seu esforço de ontem é um bom começo para a missão de hoje.',
  'Continue curiosa: cada dúvida é uma chance de aprender algo novo.',
  'Você já deu o primeiro passo. Agora vamos seguir juntas!'
 ],
 conquista:[
  'Você mandou bem ontem! Que tal continuar essa jornada hoje?',
  'Seu estudo de ontem rendeu bons resultados. Celebre e siga em frente!',
  'Olha só quanto você acertou ontem! Hoje tem mais uma chance de brilhar.',
  'Seu esforço está dando frutos. Vamos aproveitar esse embalo?',
  'Ontem você arrasou nas questões! Continue avançando no seu ritmo.',
  'Sua dedicação apareceu nos resultados de ontem. Você consegue continuar!',
  'Você fez um ótimo trabalho ontem. Que tal mais uma pequena conquista hoje?',
  'Cada acerto de ontem mostra o quanto você está aprendendo. Continue!',
  'Você foi muito bem ontem! Vamos descobrir o que vem pela frente?',
  'Que orgulho do seu esforço de ontem! Siga com confiança e curiosidade.',
  'Seu estudo de ontem foi uma conquista. Hoje é dia de dar mais um passo!',
  'Você está construindo uma base incrível. Continue nessa jornada!',
  'O que você aprendeu ontem já faz parte da sua bagagem. Vamos adiante?',
  'Ontem rendeu bons acertos! Continue valorizando cada avanço.',
  'Seu empenho de ontem merece comemoração. Pronta para a próxima missão?',
  'Você está avançando muito bem. Uma missão por vez, vamos longe!'
 ],
 acolhimento:[
  'Que bom te ver por aqui! Uma missão de cada vez, você vai longe.',
  'Hoje é um ótimo dia para aprender algo novo, no seu ritmo.',
  'Pequenos passos também levam a grandes conquistas. Vamos começar?',
  'Sua jornada é sua. Escolha uma missão e avance com calma!',
  'Cada novo começo é uma oportunidade. Vamos aprender juntas?',
  'Um pouquinho de estudo hoje já é um presente para o seu futuro.',
  'Você não precisa saber tudo agora. Basta começar por uma questão.',
  'Que tal explorar uma ideia nova hoje? Estamos juntas nessa jornada!',
  'Seu ritmo importa. Um passo de cada vez é suficiente para avançar.',
  'Toda conquista começa com uma tentativa. Vamos dar esse passo?',
  'Aprender é uma viagem: aproveite cada descoberta pelo caminho.',
  'Respire fundo, escolha uma missão e confie no seu processo.',
  'Seu espaço de estudos está te esperando. Vamos juntas?',
  'A curiosidade é o começo de grandes descobertas. Por onde vamos hoje?',
  'Hoje é uma nova chance de praticar e descobrir do que você é capaz.',
  'Não existe passo pequeno quando você está aprendendo. Vamos lá!'
 ]
};
function fraseDoDia(logs, conta, data){
 const respostas=logs.filter(l=>l.date===offset(-1,data)&&Array.isArray(l.answers)).flatMap(l=>l.answers).filter(a=>typeof a.ok==='boolean');
 const taxa=respostas.length?respostas.filter(a=>a.ok).length/respostas.length:null;
 const grupo=taxa===null?'acolhimento':taxa<0.6?'dificuldade':taxa>=0.8?'conquista':'progresso';
 let hash=2166136261;for(const letra of conta)hash=Math.imul(hash^letra.codePointAt(0),16777619)>>>0;
 const dia=Math.floor(Date.parse(data+'T00:00:00Z')/86400000);
 const frases=frasesMotivacionais[grupo];return frases[((hash%frases.length)+dia*5)%frases.length];
}
function home(){let u=daily(),examDay=!db.session&&today()>=chemStart&&today()<=chemExam;let date=new Intl.DateTimeFormat('pt-BR',{weekday:'long',day:'numeric',month:'long'}).format(new Date());
return heading(ic('calendar',15)+date,saudacao()+', '+esc(accountDisplayName)+'!',esc(fraseDoDia(db.logs,key,today())))+caminhoInicial()+'<div class="dashboard"><div><section class="hero">'+art('space')+'<div class="herocontent"><div class="heroeyebrow">'+ic('spark',15)+(examDay?' PLANO DA PROVA':' MISSÃO DIÁRIA')+'</div><h2>'+(examDay?'Química de hoje':db.session?.exam?.title||u.title)+'</h2><p>'+(examDay?chemDays[defaultDay()].map(t=>t[0]).join(' · '):u.goal)+'</p><div class="herometa">'+ic(!examDay&&u.subject===P?'atom':'flask',16)+(examDay?'Frentes A e B':u.subject)+'<i></i>'+ic('clock',15)+'8–12 min</div><button class="herobtn" '+(db.session?'data-go="missao"':examDay?'data-go="plano"':'data-start="'+u.id+'"')+'>'+ic('play',15)+(db.session?'Continuar missão':examDay?'Ver missões de hoje':'Começar missão')+'</button></div></section>'+(typeof caixaSemana==='function'?caixaSemana():'')+'<section class="box examshortcut"><span class="tile lilac">'+ic('atom')+'</span><div><b>Plano de Física</b><small>Três trimestres · 30 nov a 9 dez</small></div><button class="textbtn" data-go="fisica">Abrir plano de Física</button></section><section class="box examshortcut"><span class="tile lilac">'+ic('target')+'</span><div><b>Simulados</b><small>Questões avançadas de Física e Química</small></div><button class="textbtn" data-go="simulados">Abrir simulados</button></section><section class="box examshortcut"><span class="tile mint">'+ic('layers')+'</span><div><b>Flashcards</b><small>Revise os assuntos que precisam de atenção</small></div><button class="textbtn" data-go="flashcards">Abrir flashcards</button></section>'+(examDay?'':examHomeLink())+'<div class="sectionhead"><h2>Suas trilhas</h2><button class="textbtn" data-go="trilhas">Ver todas '+ic('chev',14)+'</button></div><div class="trackgrid">'+card(P)+card(C)+card('Português')+'</div></div>'+rail()+'</div>'}
function trails(){let list=units.filter(u=>filter==='Todas'||u.subject===filter);return heading('CURRÍCULO','Minhas trilhas','Escolha uma missão pelo assunto que você quer estudar.')+'<div class="settings"><div class="tabs">'+['Todas',P,C,'Português'].map(f=>'<button class="'+(filter===f?'sel':'')+'" data-filter="'+f+'">'+f+'</button>').join('')+'</div><label>Missão diária <select id="pref">'+['Ambas',P,C,'Português'].map(v=>'<option '+(v===db.pref?'selected':'')+'>'+v+'</option>').join('')+'</select></label></div>'+[...new Set(list.map(u=>u.subject+' · '+u.group))].map(g=>'<section class="group"><h2>'+g+'</h2>'+list.filter(u=>u.subject+' · '+u.group===g).map(u=>'<button class="unit" data-start="'+u.id+'"><span class="tile '+(u.subject===P?'lilac':'warm')+'">'+ic(done(u.id)?'check':u.subject===P?'atom':'flask')+'</span><span><b>'+u.title+'</b><small>'+u.goal+'</small></span>'+ic('chev',16)+'</button>').join('')+'</section>').join('')}
function reviews(){let keys=Object.entries(db.skills).sort((a,b)=>a[1].next.localeCompare(b[1].next));return heading('PRÁTICA ESPAÇADA','Revisão','Retome uma habilidade e confira se consegue aplicá-la sem ajuda.')+(keys.length?keys.map(([k,v])=>'<button class="unit" data-review="'+esc(k)+'"><span class="tile lilac">'+ic('review')+'</span><span><b>'+esc(k)+'</b><small>'+units[v.id].subject+' · '+(v.next<=today()?'Revisão disponível':new Date(v.next+'T12:00:00').toLocaleDateString('pt-BR'))+' · '+(v.dates.length>=2&&v.asks.length>=2?'Consolidada':'Em prática')+'</small></span>'+ic('chev',16)+'</button>').join(''):'<div class="empty"><span class="tile lilac">'+ic('book',28)+'</span><h2>Sua primeira revisão começa na missão</h2><p>Ao terminar, você encontrará aqui as habilidades praticadas e a data para revê-las.</p><button class="primary" data-start="'+daily().id+'">Iniciar primeira missão</button></div>')}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function qwrap(q,id){return {...q,id,opts:shuffle([q.right,...q.wrong])}}
function variant(q,id){let other=units[id].items.filter(x=>x.why!==q.why);return qwrap({...q,ask:'Qual explicação justifica a resposta à questão “'+q.ask+'”?',right:q.why,wrong:shuffle(other).slice(0,2).map(x=>x.why),hint:q.hint},id)}
function numeric(id){
 let m=50*(1+Math.floor(Math.random()*5)),dt=2+Math.floor(Math.random()*9),initial=15+Math.floor(Math.random()*8);
 return {id,skill:'Calor sensível',ask:'Você aquece '+m+' g de água de '+initial+' °C a '+(initial+dt)+' °C. Use c = 1 cal/(g·°C). Quanto calor a água recebe?',num:m*dt,right:m*dt+' cal',hint:'Use Q = m · c · (Tfinal − Tinicial).',why:'A variação é '+dt+' °C. Logo Q = '+m+' × 1 × '+dt+' = '+m*dt+' cal.'}
}
function makeSession(id,k){let u=units[id],review=k?db.skills[k]:null,items;
 if(u.subject==='Português'&&!review)return {id,k,items:u.items.map(q=>q.written?{...q,id}:qwrap(q,id)),pos:0,answers:[],hint:false,chosen:null,feedback:null};
 if(review){let q=u.items.find(x=>x.skill===k)||u.items[0];items=[qwrap(q,id),k==='Calor sensível'?numeric(id):variant(q,id)]}
 else {items=u.items.map(q=>qwrap(q,id));if(id===0)items.splice(items.length-1,0,numeric(id));else items.push(variant(u.items[Math.floor(Math.random()*u.items.length)],id));let exercise=extraTask(id);if(exercise)items.splice(items.length-1,0,exercise);let pending=due()[0];if(pending){let [k,v]=pending,q=units[v.id].items.find(q=>q.skill===k);if(q)items.unshift(variant(q,v.id))}}
 if(review){let extra=extraTask(id);if(extra?.skill===k)items[0]=extra}else items.push(...questoesDaTrilha(id));return {id,k,items,pos:0,answers:[],hint:false,chosen:null,feedback:null}}
function start(id,k=null){if(db.session?.exam){db.examDrafts ||= {};db.examDrafts[db.session.k]=db.session;db.session=db.regularDraft||null;delete db.regularDraft;save()}if(db.session&&(db.session.id!==id||db.session.k!==k)){if(!confirm('Trocar de missão e descartar as respostas desta sessão em andamento?'))return;db.session=null}db.session ||= makeSession(id,k);save();go('missao')}
function lesson(){let s=db.session,q=s.items[s.pos],fb=s.feedback,last=s.pos===s.items.length-1;return '<div class="lesson"><div class="eyebrow">'+units[s.id].subject+' · '+(s.exam?.simulado?'Questões avançadas':s.exam?.errors?'Revisão de erros':units[s.id].group)+'</div><h1>'+(s.exam?.title||units[s.id].title)+'</h1><div class="lessonmeta"><b>'+(s.exam?.simulado?'Questão':q.examReview?'Revisão de erro':last?'Revisão final':s.pos===0?'Aquecimento':'Prática guiada')+'</b><span>'+(s.pos+1)+' de '+s.items.length+'</span></div><div class="bar"><i style="width:'+(s.pos+1)/s.items.length*100+'%"></i></div><div class="question"><small>'+esc(q.skill)+'</small><h2>'+esc(q.ask)+'</h2>'+learningFigure(q)+linkDeVideo(q,s.id)+(q.written?writtenInput(s,q):q.build?builder(s,q):q.num!==undefined?'<label class="numlabel">'+(q.unit === "" ? "Resposta numérica" : "Resposta em "+esc(q.unit ?? "cal"))+' <input id="num" inputmode="decimal" placeholder="Digite o valor" value="'+esc(s.chosen??'')+'" '+(fb?'disabled':'')+'></label>':q.opts.map((o,i)=>'<button class="option '+(s.chosen===o?'chosen ':'')+(fb&&o===q.right?'correct':'')+'" data-choice="'+i+'" '+(fb?'disabled':'')+'><i>'+String.fromCharCode(65+i)+'</i>'+esc(o)+'</button>').join(''))+(s.hint?'<div class="hint">'+ic('bulb')+esc(q.hint)+'</div>':'')+(fb?'<div role="status" class="feedback '+(fb.ok?'yes':'')+'"><b>'+(q.written?(fb.ok?'Autoavaliação registrada':'Marcado para revisar'):fb.ok?'Isso mesmo!':'Vamos entender')+'</b><p>'+esc(q.why)+'</p></div>':'')+'<div class="actions '+(s.comparing&&!fb?'selfcheck':'')+'">'+(!fb&&s.comparing?writtenActions():!fb?'<button class="textbtn" id="hint">'+ic('bulb',17)+' Dica</button><button class="primary" id="confirm" '+(s.chosen===null||!String(s.chosen).trim()?'disabled':'')+'>'+(q.written?'Comparar minha resposta':'Conferir resposta')+'</button>':'<button class="primary" id="next">'+(last?'Ver minha revisão':'Continuar')+'</button>')+'</div></div></div>'}
function grade(selfAssessment){let s=db.session,q=s.items[s.pos];if(s.feedback||s.chosen===null)return;if(q.written&&!String(s.chosen).trim())return;if(q.written&&!s.comparing){s.comparing=true;save();render();return}if(q.written&&typeof selfAssessment!=='boolean')return;const ok=q.written?selfAssessment:q.num!==undefined?numericAnswerMatches(s.chosen,q):s.chosen===q.right;s.feedback={ok,help:s.hint};recordStudyAnswer(q,ok,s.hint);save();render()}
function finishStep(){let s=db.session;if(!s?.feedback)return;let q=s.items[s.pos];s.answers.push({skill:q.skill,id:q.id,...s.feedback,why:q.why,ask:q.ask,...(q.written?{written:true,text:s.chosen}:{})});if(++s.pos<s.items.length){if(!s.exam?.simulado&&!s.feedback.ok&&!q.retry&&!s.items.slice(s.pos).some(x=>x.skill===q.skill)){let original=units[q.id].items.find(x=>x.skill===q.skill);if(original){let retry=q.skill==='Calor sensível'?numeric(q.id):variant(original,q.id);s.items.splice(Math.max(s.pos,s.items.length-1),0,{...retry,retry:true})}}Object.assign(s,{feedback:null,comparing:false,hint:false,chosen:null});save();render();return}
 let bySkill=new Map;for(let a of s.answers){let list=bySkill.get(a.skill)||[];list.push(a);bySkill.set(a.skill,list)}
 bySkill.forEach((arr,k)=>{let a=arr.at(-1),v=db.skills[k]||{id:a.id,dates:[],asks:[]},clean=arr.every(a=>a.ok&&!a.help);if(!clean){v.dates=[];v.asks=[]}else{if(!v.dates.includes(today()))v.dates.push(today());v.asks=[...new Set([...(v.asks||[]),...arr.map(x=>x.ask)])]}v.next=offset(clean?(v.dates.length>=2&&v.asks.length>=2?7:3):1);db.skills[k]=v});
 let practice=s.exam?.simulado?s.k+'/'+s.exam.attemptId:s.k;let first=!db.logs.some(l=>l.date===today()&&l.id===s.id&&l.practice===practice);summary={id:s.id,exam:s.exam,date:today(),practice,xp:first?10:0,answers:s.answers};if(first)db.logs.push(summary);db.lastSummary=summary;db.session=s.exam?(db.regularDraft||null):null;if(s.exam)delete db.regularDraft;save();go('resumo')}
function result(){let l=summary||db.lastSummary||db.logs.at(-1);let clean=l.answers.filter(a=>a.ok&&!a.help),hard=l.answers.filter(a=>!a.ok||a.help);let rec=hard[0]||l.answers.at(-1);return '<div class="result">'+heading(l.exam?.simulado?'SIMULADO CONCLUÍDO':'MISSÃO CONCLUÍDA','Sua revisão de hoje',l.exam?.title||units[l.id].title)+'<div class="statgrid"><div><b>'+clean.length+' / '+l.answers.length+'</b><small>Acertos sem dica'+(l.answers.some(a=>a.written)?' (inclui autoavaliação)':'')+'</small></div><div><b>+'+l.xp+' XP</b><small>'+(l.exam?.simulado?'Simulado concluído':'Missão concluída')+'</small></div></div><section class="box"><h2>O que você praticou</h2>'+[...new Map(l.answers.map(a=>[a.skill,a])).values()].slice(-3).map(a=>'<p><b>'+esc(a.skill)+'</b><br>'+esc(a.why)+'</p>').join('')+'</section>'+(l.exam?.simulado?resumoSimulado(l.answers):'')+writtenRecap(l.answers)+'<section class="box"><h3>'+(hard.length?'Vale retomar':'Próxima revisão')+'</h3><p>'+esc(rec.skill)+' · '+(rec.written?(rec.ok?'Você comparou sua explicação com os critérios.':'Você marcou esta explicação para revisar.'):hard.length?'Você usou uma dica ou precisou da explicação.':'Você resolveu sem ajuda.')+' Revisão em '+new Date(db.skills[rec.skill].next+'T12:00:00').toLocaleDateString('pt-BR')+'.</p><button class="textbtn" data-review="'+esc(rec.skill)+'">Praticar de novo '+ic('chev',14)+'</button></section><button class="primary" data-go="'+(l.exam?(l.exam.route||'plano'):'hoje')+'">'+(l.exam?.simulado?'Voltar aos simulados':l.exam?'Voltar ao plano':'Voltar ao painel')+'</button></div>'}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;if(b.id==='menu-toggle'||b.id==='menu-close'||b.id==='menu-backdrop'){menuOpen=b.id==='menu-toggle'&&!menuOpen;render();document.querySelector(menuOpen?'#menu-close':'#menu-toggle')?.focus?.();return}let d=b.dataset,s=db.session;if(d.importProfile){window.importarHistorico()}else if(d.signout){window.sairGabarita()}else if(d.flashStart){iniciarFlash(d.flashStart)}else if(d.flashReveal){flashRevelado=true;render()}else if(d.flashRating){avaliarFlash(d.flashRating)}else if(d.flashReset){flashFila=[];flashFinal=false;render()}else if(d.caminhoMateria){materiaDoCaminho=d.caminhoMateria;render()}else if(d.caminhoDia!==undefined){chosenDays[materiaDoCaminho]=Number(d.caminhoDia);go(materiaDoCaminho)}else if(d.simulado)iniciarSimulado(d.simulado);else if(d.examDay!==undefined){chosenDays[r]=Number(d.examDay);render()}else if(d.examTask){startExam(...d.examTask.split(',').map(Number),r)}else if(d.examErrors!==undefined)startErrors(r);else if(d.go){if(examPlans[d.go]&&r==='hoje')chosenDays[d.go]=null;go(d.go)}else if(d.filter){filter=d.filter;go('trilhas')}else if(d.start!==undefined)start(+d.start);else if(d.review)start(db.skills[d.review].id,d.review);else if(d.piece!==undefined&&s&&!s.feedback){s.chosen=(s.chosen||'')+s.items[s.pos].pieces[+d.piece];save();render()}else if(b.id==='clear'&&s&&!s.feedback){s.chosen=null;save();render()}else if(d.choice!==undefined&&s&&!s.feedback){s.chosen=s.items[s.pos].opts[+d.choice];save();render()}else if(b.id==='hint'&&s){s.hint=true;save();render()}else if(b.id==='confirm')grade();else if(b.id==='mark-review')grade(false);else if(b.id==='mark-ok')grade(true);else if(b.id==='next')finishStep()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menuOpen){menuOpen=false;render();document.querySelector('#menu-toggle')?.focus?.()}});
document.addEventListener('change',e=>{if(e.target.id==='pref'){db.pref=e.target.value;save()}});
document.addEventListener('input',e=>{if(e.target.id==='num'||e.target.id==='written'){db.session.chosen=e.target.value;save();document.querySelector('#confirm').disabled=!e.target.value.trim()}});
render();
