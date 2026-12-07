// Simulados originais para a 2ª série, com questões independentes em situações encadeadas.
const simulados = {
 fisica: {
  titulo: 'Simulado de Física',
  resumo: 'Calorimetria, gases, termodinâmica e ondas',
  questoes: [
   [2,'Calor latente','Uma amostra de 100 g de gelo a −10 °C recebe calor até derreter totalmente a 0 °C. Use c do gelo = 0,5 cal/(g·°C), Lf = 80 cal/g e desconsidere perdas.\n\nQuanto calor é necessário para aquecer o gelo até 0 °C?',500,'cal','Use Q = m · c · ΔT.','Q₁ = 100 · 0,5 · 10 = 500 cal.'],
   [2,'Calor latente','Para fundir 100 g de gelo a 0 °C, use Lf = 80 cal/g. Quanto calor é necessário para realizar a fusão completa?',8000,'cal','Use Q = m · Lf.','Q₂ = 100 · 80 = 8.000 cal.'],
   [2,'Calor latente','Uma amostra de 100 g de gelo recebe 500 cal para chegar a 0 °C e 8.000 cal para fundir. Explique por que o calor total recebido é 8.500 cal.','A etapa de aquecimento requer 500 cal e a fusão requer 8.000 cal.','O total é a soma das energias das duas etapas: 500 + 8.000 = 8.500 cal.'],
   [3,'Isobárica','Uma quantidade fixa de gás ideal passa de 300 K e 2 L para 600 K sob pressão constante de 200 Pa. Calcule o volume final em litros.',4,'L','A pressão é constante. Use V₁/T₁ = V₂/T₂.','V₂ = 2 · 600/300 = 4 L.'],
   [4,'Trabalho','Um gás se expande de 2 L para 4 L, sob pressão externa constante de 200 Pa. Calcule o trabalho realizado pelo gás em joules. Use 1 L = 0,001 m³.',0.4,'J','Converta a variação de 2 L para m³ e use W = Pext · ΔV.','ΔV = 0,002 m³. W = 200 · 0,002 = 0,4 J.'],
   [4,'Primeira lei','Um gás recebe 1,0 J de calor e realiza 0,4 J de trabalho. Determine sua variação de energia interna. Use ΔU = Q − W.',0.6,'J','Subtraia o trabalho realizado do calor recebido.','ΔU = 1,0 − 0,4 = +0,6 J.'],
   [5,'Frequência','Uma fonte realiza 15 oscilações em 3 s e produz uma onda de comprimento 0,8 m. Qual é a frequência?',5,'Hz','Divida o número de oscilações pelo tempo.','f = 15/3 = 5 Hz.'],
   [5,'Comprimento de onda','Uma onda de frequência 5 Hz tem comprimento de onda de 0,8 m. Calcule sua velocidade de propagação.',4,'m/s','Use v = λ · f.','v = 0,8 · 5 = 4 m/s.'],
   [5,'Ondas estacionárias','Uma corda de 1,2 m presa nas duas extremidades vibra em onda estacionária com três ventres. Qual é o comprimento de onda?',0.8,'m','Cada ventre ocupa meio comprimento de onda.','L = 3λ/2. Então λ = 2 · 1,2/3 = 0,8 m.'],
   [1,'Trocas de calor','Misturam-se 100 g de água a 80 °C com 200 g de água a 20 °C em recipiente isolado. Considere o mesmo calor específico para toda a água. Determine a temperatura de equilíbrio.',40,'°C','Iguale o calor cedido ao recebido.','100(80 − T) = 200(T − 20). Assim, T = 40 °C.'],
   [4,'Segunda lei','Um motor térmico recebe 800 J da fonte quente e rejeita 500 J à fonte fria em cada ciclo. Calcule o trabalho realizado em um ciclo.',300,'J','Use a conservação de energia no ciclo.','W = 800 − 500 = 300 J.'],
   [4,'Segunda lei','Um motor recebe 800 J por ciclo e realiza 300 J de trabalho. Explique por que seu rendimento é 37,5%.','O trabalho por ciclo é 300 J e o calor recebido é 800 J.','O rendimento é W/Qquente = 300/800 = 0,375, ou 37,5%.']
  ]
 },
 quimica: {
  titulo: 'Simulado de Química',
  resumo: 'Frentes A e B · cálculos e estruturas orgânicas',
  questoes: [
   [6,'Oxidação','Na reação Zn + Cu²⁺ → Zn²⁺ + Cu, calcule a variação do NOX do zinco, definida como NOX final menos inicial.',2,'','O zinco metálico tem NOX 0 e Zn²⁺ tem NOX +2.','ΔNOX do Zn = +2 − 0 = +2.'],
   [6,'Agente oxidante','Na reação Zn + Cu²⁺ → Zn²⁺ + Cu, identifique o agente oxidante e explique a transferência de elétrons.','Cu²⁺ é o agente oxidante e recebe dois elétrons.','Ao receber elétrons, Cu²⁺ sofre redução e forma Cu metálico.'],
   [7,'Eletrólise quantitativa','Na eletrólise de Ag⁺, uma corrente de 2 A passa por 965 s. Considere Ag⁺ + e⁻ → Ag, F = 96.500 C/mol e rendimento de 100%. Determine a carga transferida.',1930,'C','Use Q = i · t.','Q = 2 · 965 = 1.930 C.'],
   [7,'Eletrólise quantitativa','Na eletrólise de Ag⁺, a carga transferida é 1.930 C. Use Ag⁺ + e⁻ → Ag, F = 96.500 C/mol e rendimento de 100%. Calcule o número de mols de prata depositada.',0.02,'mol','Divida a carga por F e use a proporção de 1 mol de elétrons para 1 mol de Ag.','n(e⁻) = 1.930/96.500 = 0,020 mol. A mesma quantidade de Ag é depositada.'],
   [8,'Lei de Hess','Dadas as etapas A → B, ΔH = +60 kJ, e B → C, ΔH = −140 kJ, calcule ΔH da reação global A → C.',-80,'kJ','Some as entalpias das etapas com seus sinais.','ΔH = +60 − 140 = −80 kJ.'],
   [8,'Lei de Hess','Uma reação global tem ΔH = −80 kJ. Classifique-a quanto à troca de calor e justifique pelo sinal de ΔH.','A reação é exotérmica.','O ΔH negativo indica liberação de calor a pressão constante.'],
   [9,'Lei de velocidade','Uma reação obedece à lei experimental v = k[A]²[B]. Se [A] dobra e [B] triplica, por qual fator a velocidade aumenta?',12,'','Aplique os fatores aos respectivos expoentes e multiplique.','O fator é 2² · 3 = 12.'],
   [10,'Tabela de equilíbrio','Para A ⇌ 2B, as concentrações iniciais são [A] = 0,80 mol/L e [B] = 0. Se 0,20 mol/L de A são consumidos, calcule [B] no equilíbrio.',0.4,'mol/L','Cada mol de A consumido forma dois mols de B.','[B]eq = 2 · 0,20 = 0,40 mol/L.'],
   [10,'Constante','Para A ⇌ 2B, use [A]eq = 0,60 mol/L e [B]eq = 0,40 mol/L. Calcule Kc = [B]²/[A].',0.2667,'','Eleve [B] ao quadrado e divida por [A]. Arredonde para quatro casas decimais.','Kc = 0,40²/0,60 ≈ 0,2667.'],
   [11,'Ligação dupla','Para o propeno, CH₂=CH–CH₃, informe as hibridações dos três carbonos.','Os dois carbonos da ligação dupla são sp².','O carbono do grupo CH₃, com ligações simples, é sp³.'],
   [12,'Heteroátomo','Compare CH₃–O–CH₃ e CH₃–CH₂–OH. Qual cadeia é heterogênea e por quê?','CH₃–O–CH₃ tem cadeia heterogênea porque o oxigênio está entre carbonos.','Em CH₃–CH₂–OH, o oxigênio do –OH é terminal e não integra a cadeia carbônica.'],
   [16,'Esterificação','Ácido etanoico reage com etanol em uma esterificação. Nomeie o produto orgânico e escreva sua fórmula estrutural condensada.','Forma-se o éster etanoato de etila.','Sua fórmula estrutural condensada é CH₃–COO–CH₂–CH₃.']
  ]
 }
};

for(const [key,title,n,offset] of [['portdiag','Diagnóstico de Português',15,0],['portfull','Simulado completo de Português',30,1],['portrev','Revisão de Português',15,3]]){const pool=Array.from({length:5},(_,j)=>portugues.map(u=>u.items[((j+offset)%5)*2])).flat();simulados[key]={titulo:title,resumo:'Livros 04 e 05 · prova final',questoes:pool.slice(0,n).map(q=>[portugues.find(u=>u.items.includes(q)).id,q.skill,q.ask,q.right,q.why])};}
function itensDoSimulado(subject) {
 return simulados[subject].questoes.map(([id,skill,ask,...data])=>{
  if (typeof data[0] === 'number') {
   const [num,unit,hint,why] = data;
   return {id,skill,ask,num,unit,hint,why,right:num+(unit?' '+unit:'')};
  }
  return {id,skill,ask,written:true,criteria:data,hint:'Identifique os dados e relacione-os ao conceito estudado.',why:data.join(' ')};
 });
}

function painelSimulados() {
 return heading('PRÁTICA AVANÇADA','Simulados','Pratique os conteúdos da 2ª série com problemas mais desafiadores.')+
  '<div class="sim-grid">'+Object.entries(simulados).map(([key,exam])=>{
   const id='simulado/'+key;
   const emAndamento=db.session?.k===id||db.examDrafts?.[id];
   const count=db.logs.filter(log=>log.exam?.simulado&&log.exam.subject===key).length;
   return '<section class="box sim-card"><span class="tile '+(key==='fisica'?'lilac':'warm')+'">'+ic(key==='fisica'?'atom':'flask')+'</span><h2>'+exam.titulo+'</h2><p>'+exam.resumo+'</p><small>'+exam.questoes.length+' questões · sem limite de tempo · correção a cada resposta</small><small>'+count+' '+(count===1?'tentativa concluída':'tentativas concluídas')+'</small><button class="primary" data-simulado="'+key+'">'+(emAndamento?'Continuar simulado':'Começar simulado')+'</button></section>';
  }).join('')+'</div>';
}

function iniciarSimulado(subject) {
 const exam=simulados[subject];if(!exam)return;
 const key='simulado/'+subject;
 setExamSession(key,()=>examSession(key,exam.titulo,itensDoSimulado(subject),{
  route:'simulados',simulado:true,subject,attemptId:crypto.randomUUID()
 }));
}

function resumoSimulado(answers) {
 const pendentes=answers.filter(answer=>!answer.ok||answer.help);
 if(!pendentes.length)return '<section class="box"><h2>Questões para revisar</h2><p>Você resolveu todas sem usar dicas.</p></section>';
 return '<section class="box sim-review"><h2>Questões para revisar</h2>'+pendentes.map(answer=>
  '<article><b>'+esc(answer.skill)+'</b><p>'+esc(answer.ask)+'</p><p>'+esc(answer.why)+'</p><button class="textbtn" data-review="'+esc(answer.skill)+'">Praticar esta habilidade '+ic('chev',14)+'</button></article>'
 ).join('')+'</section>';
}
