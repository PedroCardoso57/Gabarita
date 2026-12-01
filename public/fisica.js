// Cada coluna reúne uma missão do trimestre correspondente.
const physicsDays = [
 [['A água que aquece',0,[0,'agua','massa']],['As variáveis do gás',3,[0,'kelvin']],['O relógio do pêndulo',5,[0,'periodo']]],
 [['Corpo ou substância?',0,[2,3,'capacidade']],['Comprimir sem aquecer',3,[1,'pressao']],['Um segundo de oscilações',5,[1,'frequencia']]],
 [['Por onde o calor passa?',1,[0,1,2,'colher']],['O que fica constante?',3,[2,3,'rigido']],['A distância entre cristas',5,[2,'comprimento']]],
 [['Energia por segundo',1,[3,'potencia']],['Trabalho na expansão',4,[1,'trabalho']],['Velocidade da onda',5,['comprimento','velocidade']]],
 [['Até o equilíbrio térmico',1,[4,'equilibrio']],['Para onde foi a energia?',4,[0,'interna']],['O que oscila na corda?',5,['corda','velocidade']]],
 [['Gelo que vira água',2,[0,2,'fusao']],['Expansão adiabática',3,[4,'adiabatica']],['Nós e ventres',5,[3,'*','no']]],
 [['Leia a curva de aquecimento',2,[1,'*','patamar']],['Voltando ao estado inicial',4,[2,'ciclo']],['Meia onda entre nós',5,['nos','*']]],
 [['Escolha a relação térmica',0,[4,'agua'],2,[3]],['O limite de uma máquina térmica',4,[3,'motor'],3,[5]],['Do tempo ao espaço',5,['frequencia','comprimento']]],
 [['Simulado de calorimetria',1,['potencia'],2,['fusao','patamar']],['Simulado de termodinâmica',3,['pressao'],4,['interna','motor']],['Simulado de ondas',5,['periodo','velocidade','no']]],
 [['Calor em duas frases',0,['massa']],['Energia em um ciclo',4,['ciclo']],['Uma última oscilação',5,['frequencia']]]
];
const conceptPrompts = {
 colher:[0,'Um cabo de metal esquenta mesmo quando só a ponta da colher toca a sopa quente. Explique como a energia chega ao cabo.','A energia passa da região mais quente para a mais fria.','O transporte pelo metal ocorre por condução, sem deslocamento do material.'],
 equilibrio:[4,'Dois blocos, um quente e outro frio, são colocados em contato em uma caixa isolada. Descreva a troca de energia até o equilíbrio.','O bloco quente cede calor ao frio até atingirem a mesma temperatura.','O calor recebido por um tem o mesmo módulo do calor cedido pelo outro.'],
 patamar:[1,'No gráfico de aquecimento de gelo puro a pressão constante, a temperatura para de subir durante a fusão. Explique por quê.','Durante o patamar, gelo e água líquida coexistem.','A energia recebida é usada na mudança de fase, mantendo a temperatura constante.'],
 massa:[0,'Ana aqueceu duas porções de água pela mesma variação de temperatura. Uma porção tem o dobro da massa da outra. Explique qual recebeu mais calor.','A porção com o dobro da massa recebeu o dobro do calor.','Em Q = m · c · ΔT, o calor específico e a variação de temperatura são iguais para as duas porções.'],
 rigido:[2,'Um gás ideal é aquecido em um recipiente rígido e fechado. O que acontece com o volume e a pressão? Explique.','O volume permanece constante porque as paredes são rígidas.','Com a quantidade de gás fixa, a pressão aumenta com a temperatura absoluta.'],
 adiabatica:[4,'Um gás ideal se expande, realiza trabalho e não troca calor. Explique de onde vem a energia para o trabalho.','Na transformação adiabática, o calor trocado é zero.','O trabalho realizado pelo gás reduz sua energia interna, pois ΔU = −W.'],
 ciclo:[2,'Um gás volta ao estado inicial depois de realizar trabalho líquido positivo em um ciclo. Explique o que ocorre com ΔU e o calor líquido.','A variação total da energia interna é zero, pois o gás volta ao estado inicial.','Pela primeira lei, o calor líquido recebido é igual ao trabalho líquido realizado.'],
 corda:[2,'Uma marca de tinta numa corda oscila para cima e para baixo quando uma onda passa. Ela viaja com a crista? Explique.','A marca acompanha a oscilação local da corda em torno de sua posição de equilíbrio.','A perturbação e a energia se propagam ao longo da corda sem transportar a marca junto com a crista.'],
 no:[3,'Uma fita está presa a um nó de uma onda estacionária e outra, a um ventre. Descreva o movimento das duas.','No nó, o deslocamento é sempre zero por interferência destrutiva.','No ventre, a fita oscila com amplitude máxima.']
};
function numberTask(base,ask,num,unit,hint,why){
 return {base,ask,num,unit,right:num+' '+unit,hint,why};
}
function physicsQuestion(ref,id){
 const concept=conceptPrompts[ref];
 if(concept){
  const [base,ask,...criteria]=concept;
  return {id,skill:units[id].items[base].skill,ask,criteria,written:true,hint:units[id].items[base].hint,why:criteria.join(' ')};
 }
 const factor=2+Math.floor(Math.random()*4);
 let q;
 switch(ref){
  case 'agua':return {...numeric(id),unit:'cal'};
  case 'kelvin':q=numberTask(0,'Na equação PV = nRT, que temperatura você usaria para um gás a '+(10*factor)+' °C? Use T(K) = t(°C) + 273.',273+10*factor,'K','Some 273 ao valor em graus Celsius.','A equação exige temperatura absoluta.');break;
  case 'capacidade':q=numberTask(3,'Um corpo recebe '+80*factor+' J e aquece 4 °C. Calcule sua capacidade térmica.',20*factor,'J/°C','Divida Q por ΔT.','C = Q/ΔT = '+80*factor+'/4.');break;
  case 'pressao':q=numberTask(1,'Um gás a '+2*factor+' atm ocupa 3 L. Ele se expande para 6 L à mesma temperatura. Qual a pressão final?',factor,'atm','Em uma isotérmica, P₁V₁ = P₂V₂.','O volume dobra, então a pressão cai à metade.');break;
  case 'potencia':q=numberTask(3,'Um aquecedor transfere '+300*factor+' J em 30 s. Calcule a potência média.',10*factor,'W','Potência é a energia transferida por segundo.','P = Q/Δt = '+300*factor+'/30.');break;
  case 'trabalho':q=numberTask(1,'Um gás se expande contra uma pressão externa constante de 1.000 Pa. O volume aumenta em '+(factor/100).toLocaleString('pt-BR')+' m³. Calcule o trabalho realizado pelo gás.',10*factor,'J','Multiplique a pressão externa por ΔV.','W = Pext · ΔV. A expansão produz trabalho positivo.');break;
  case 'interna':q=numberTask(0,'Um gás recebe '+100*factor+' J de calor e realiza '+40*factor+' J de trabalho. Calcule ΔU.',60*factor,'J','Use ΔU = Q − W, com W realizado pelo gás.','Subtraia o trabalho realizado do calor recebido.');break;
  case 'fusao':q=numberTask(2,'Quantas calorias são necessárias para derreter '+5*factor+' g de gelo a 0 °C? Use L = 80 cal/g.',400*factor,'cal','Use Q = mL.','Durante a fusão, cada grama recebe 80 cal.');break;
  case 'motor':q=numberTask(3,'Um motor recebe 1.000 J por ciclo e realiza '+100*factor+' J de trabalho. Escreva o rendimento em porcentagem.',10*factor,'%','Divida o trabalho pelo calor recebido e multiplique por 100.','η = 100 · W/Qquente.');break;
  case 'periodo':q=numberTask(0,'Um pêndulo completa 6 oscilações em '+6*factor+' s. Qual é o período?',factor,'s','Divida o tempo total pelo número de oscilações.','T = Δt/N.');break;
  case 'frequencia':q=numberTask(1,'Uma boia completa '+10*factor+' oscilações em 10 s. Qual é a frequência?',factor,'Hz','Conte as oscilações por segundo.','f = N/Δt.');break;
  case 'comprimento':q=numberTask(2,'A distância da primeira à quarta crista consecutiva é '+3*factor+' m. Quanto mede um comprimento de onda?',factor,'m','Conte os intervalos entre quatro cristas.','Há três intervalos iguais a λ entre a primeira e a quarta crista.');break;
  case 'velocidade':q=numberTask(2,'Uma onda tem frequência de '+factor+' Hz e comprimento de onda de 3 m. Calcule sua velocidade.',3*factor,'m/s','Use v = λ · f.','A onda avança um comprimento de onda em cada período.');break;
  case 'nos':q=numberTask(3,'Dois nós consecutivos de uma onda estacionária estão separados por '+factor+' cm. Quanto vale o comprimento de onda?',2*factor,'cm','A distância entre nós consecutivos é λ/2.','O comprimento de onda equivale ao dobro da distância entre os nós.');break;
  default:throw new Error('Questão de Física desconhecida: '+ref);
 }
 return {...q,id,skill:units[id].items[q.base].skill,why:q.why+' Resultado: '+q.right+'.'};
}
function physicsErrorQuestion(error){
 const unit=units[error.id];
 const refs=physicsDays.flat().flatMap(task=>{
  const result=[];
  for(let i=1;i<task.length;i+=2)if(task[i]===error.id)result.push(...task[i+1]);
  return result;
 });
 for(const ref of new Set(refs)){
  if(typeof ref!=='string'||ref==='*')continue;
  const question=physicsQuestion(ref,unit.id);
  if(question.skill===error.skill)return question;
 }
 return null;
}
