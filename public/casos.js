// Questões originais em etapas, formuladas para o conteúdo da 2ª série.
const casos = {
 calor: [0, 'Calor sensível', 'Em um laboratório, 200 g de água são aquecidos de 20 °C a 35 °C. Considere c = 1 cal/(g·°C) e ausência de perdas.',
  ['calculo', 'Determine a variação de temperatura da água.', 15, '°C', 'Subtraia a temperatura inicial da final.', 'ΔT = 35 − 20 = 15 °C.'],
  ['calculo', 'Calcule o calor recebido pela água.', 3000, 'cal', 'Use Q = m · c · ΔT.', 'Q = 200 · 1 · 15 = 3.000 cal.'],
  ['escrita', 'Se a massa fosse duplicada, com a mesma variação de temperatura, como mudaria o calor recebido? Justifique.', 'O calor recebido dobraria.', 'Em Q = m · c · ΔT, mantendo c e ΔT constantes, Q é proporcional à massa.']],
 fase: [2, 'Calor latente', 'Uma amostra de 50 g de gelo a 0 °C recebe calor até derreter completamente. Considere Lf = 80 cal/g e pressão constante.',
  ['calculo', 'Determine a energia necessária para a fusão completa.', 4000, 'cal', 'Use Q = m · Lf.', 'Q = 50 · 80 = 4.000 cal.'],
  ['escrita', 'Durante a fusão, o que acontece com a temperatura da mistura de gelo e água? Explique o uso da energia recebida.', 'A temperatura permanece em 0 °C enquanto gelo e água coexistem em equilíbrio.', 'A energia recebida é usada na mudança de fase.'],
  ['calculo', 'Se a potência térmica útil for constante e igual a 200 cal/s, quanto tempo leva a fusão?', 20, 's', 'Divida o calor necessário pela potência.', 'Δt = Q/P = 4.000/200 = 20 s.']],
 gas: [3, 'Isotérmica', 'Uma amostra de gás ideal ocupa 4 L sob pressão de 3 atm. Ela é comprimida lentamente a 2 L, mantendo a temperatura e a quantidade de gás constantes.',
  ['calculo', 'Qual é o produto inicial P · V?', 12, 'atm·l', 'Multiplique a pressão inicial pelo volume inicial.', 'P₁V₁ = 3 · 4 = 12 atm·L.'],
  ['calculo', 'Calcule a pressão final.', 6, 'atm', 'Use P₁V₁ = P₂V₂.', 'P₂ = 12/2 = 6 atm.'],
  ['escrita', 'Explique por que a pressão aumenta nessa transformação.', 'O volume diminui e a pressão aumenta.', 'Para o mesmo gás ideal a temperatura constante, PV permanece constante.']],
 termodinamica: [4, 'Primeira lei', 'Um gás recebe 500 J de calor e realiza 200 J de trabalho durante uma expansão. Adote ΔU = Q − W, em que W é o trabalho realizado pelo gás.',
  ['calculo', 'Calcule a variação de energia interna do gás.', 300, 'J', 'Subtraia o trabalho realizado do calor recebido.', 'ΔU = 500 − 200 = +300 J.'],
  ['escrita', 'Explique o significado do sinal encontrado para ΔU.', 'O sinal positivo indica aumento da energia interna.', 'Dos 500 J recebidos, 200 J são transferidos como trabalho e 300 J aumentam a energia interna.'],
  ['calculo', 'Se, em seguida, o gás retornar ao estado inicial, qual será a variação total de energia interna ao fim do ciclo?', 0, 'J', 'Compare o estado final com o inicial.', 'A energia interna é função de estado. No ciclo completo, ΔU = 0.']],
 ondas: [5, 'Frequência', 'Uma fonte realiza 12 oscilações completas em 6 s e produz ondas de comprimento 1,5 m em uma corda.',
  ['calculo', 'Calcule a frequência da fonte.', 2, 'Hz', 'Divida o número de oscilações pelo tempo.', 'f = 12/6 = 2 Hz.'],
  ['calculo', 'Calcule a velocidade de propagação da onda.', 3, 'm/s', 'Use v = λ · f.', 'v = 1,5 · 2 = 3 m/s.'],
  ['escrita', 'Uma marca na corda viaja junto com a crista? Justifique.', 'A marca oscila em torno da posição de equilíbrio.', 'A perturbação e a energia se propagam, enquanto a marca não acompanha a crista ao longo da corda.']],
 redox: [6, 'Oxidação', 'Na reação Zn + Cu²⁺ → Zn²⁺ + Cu, considere o zinco e o cobre metálicos com NOX zero.',
  ['calculo', 'Qual é a variação do NOX do zinco, calculada como NOX final menos inicial?', 2, '', 'Compare o NOX do Zn metálico ao do Zn²⁺.', 'O NOX passa de 0 a +2. A variação é +2.'],
  ['escrita', 'Identifique quem sofre oxidação e quem sofre redução. Explique pela transferência de elétrons.', 'O zinco perde elétrons e sofre oxidação.', 'O Cu²⁺ recebe elétrons e sofre redução.'],
  ['escrita', 'Identifique os agentes oxidante e redutor e explique sua escolha.', 'Cu²⁺ é o agente oxidante porque se reduz.', 'Zn é o agente redutor porque se oxida.']],
 eletrolise: [7, 'Eletrólise quantitativa', 'Uma corrente constante de 2 A atravessa uma solução de Ag⁺ durante 965 s. Considere rendimento de 100%, F = 96.500 C/mol e Ag⁺ + e⁻ → Ag.',
  ['calculo', 'Calcule a carga elétrica que atravessou a célula.', 1930, 'C', 'Use Q = i · t.', 'Q = 2 · 965 = 1.930 C.'],
  ['calculo', 'Calcule a quantidade de matéria de elétrons transferida.', 0.02, 'mol', 'Divida a carga pela constante de Faraday.', 'n(e⁻) = 1.930/96.500 = 0,020 mol.'],
  ['escrita', 'Quantos mols de prata são depositados? Justifique pela equação.', 'São depositados 0,020 mol de Ag.', 'A semirreação indica proporção de um mol de elétrons para um mol de prata.']],
 hess: [8, 'Lei de Hess', 'Para obter A → C, são dadas duas etapas: A → B com ΔH = +40 kJ e B → C com ΔH = −90 kJ.',
  ['calculo', 'Calcule a variação de entalpia da reação global.', -50, 'kJ', 'Some as variações de entalpia com seus sinais.', 'ΔH = +40 − 90 = −50 kJ.'],
  ['escrita', 'Classifique a reação global quanto à troca de calor e justifique.', 'A reação global é exotérmica.', 'O ΔH negativo indica liberação de calor a pressão constante.'],
  ['escrita', 'Por que podemos somar as entalpias das etapas?', 'Ao somar as equações, a espécie intermediária B se cancela.', 'A variação de entalpia depende dos estados inicial e final.']],
 cinetica: [9, 'Lei de velocidade', 'Uma reação obedece à lei experimental v = k[A]²[B]. Em um experimento, [A] é duplicada e [B] permanece constante.',
  ['calculo', 'Por qual fator a velocidade muda?', 4, '', 'Eleve o fator de mudança de [A] ao expoente 2.', 'v nova/v inicial = 2² = 4.'],
  ['calculo', 'Qual é a ordem global dessa lei de velocidade?', 3, '', 'Some os expoentes das concentrações.', 'A ordem global é 2 + 1 = 3.'],
  ['escrita', 'Explique por que dobrar [A] não apenas dobra a velocidade nesse experimento.', 'A concentração de A aparece elevada ao quadrado na lei experimental.', 'Duplicar [A] multiplica sua contribuição por quatro, com [B] constante.']],
 equilibrio: [10, 'Tabela de equilíbrio', 'Em um recipiente, ocorre A ⇌ B. Inicialmente [A] = 0,80 mol/L e [B] = 0. No equilíbrio, 0,30 mol/L de A foram consumidos.',
  ['calculo', 'Qual é a concentração de A no equilíbrio?', 0.5, 'mol/l', 'Subtraia a quantidade consumida da concentração inicial.', '[A]eq = 0,80 − 0,30 = 0,50 mol/L.'],
  ['calculo', 'Qual é a concentração de B no equilíbrio?', 0.3, 'mol/l', 'Use a proporção estequiométrica de 1 para 1.', '[B]eq = 0 + 0,30 = 0,30 mol/L.'],
  ['calculo', 'Calcule Kc para essa reação.', 0.6, '', 'Use Kc = [B]eq/[A]eq.', 'Kc = 0,30/0,50 = 0,60.']],
 hibridacao: [11, 'Ligação dupla', 'Considere a molécula de eteno, H₂C=CH₂.',
  ['calculo', 'Quantas ligações pi existem entre os carbonos?', 1, '', 'Uma ligação dupla contém uma sigma e uma pi.', 'A ligação dupla C=C contém uma ligação pi.'],
  ['escrita', 'Indique a hibridação e a geometria em torno de cada carbono.', 'Cada carbono é sp².', 'A geometria em torno de cada carbono é trigonal plana.'],
  ['escrita', 'Descreva a composição da ligação dupla entre os carbonos.', 'Há uma ligação sigma entre os carbonos.', 'Há também uma ligação pi entre os carbonos.']],
 funcoes: [14, 'Álcool', 'Considere o etanol, CH₃–CH₂–OH, e o etanal, CH₃–CHO.',
  ['escrita', 'Identifique a função orgânica de cada composto pelos grupos presentes.', 'O etanol é um álcool e possui hidroxila ligada a carbono saturado.', 'O etanal é um aldeído e possui o grupo terminal –CHO.'],
  ['escrita', 'Qual dos dois apresenta ligações de hidrogênio entre suas próprias moléculas? Justifique.', 'O etanol forma ligações de hidrogênio entre suas moléculas.', 'O grupo O–H permite a interação entre o hidrogênio de uma molécula e o oxigênio de outra.'],
  ['escrita', 'Na oxidação controlada de um álcool primário, como o etanol, qual família de composto pode surgir inicialmente?', 'Um aldeído pode surgir inicialmente.', 'O etanol pode ser oxidado a etanal em condições controladas.']],
 cadeia: [12, 'Heteroátomo', 'Considere as estruturas CH₃–O–CH₃ e CH₃–CH₂–OH.',
  ['escrita', 'Classifique as duas cadeias quanto à presença de heteroátomo.', 'A primeira cadeia é heterogênea.', 'A segunda cadeia é homogênea.'],
  ['escrita', 'Explique a diferença observando a posição do oxigênio em cada estrutura.', 'Na primeira estrutura, o oxigênio está entre carbonos e integra a cadeia.', 'Na segunda, o oxigênio do grupo –OH é terminal e não está entre carbonos.'],
  ['escrita', 'Identifique a função orgânica de cada composto.', 'CH₃–O–CH₃ é um éter.', 'CH₃–CH₂–OH é um álcool.']],
 hidrocarbonetos: [13, 'Alcenos', 'Uma molécula de propeno tem fórmula estrutural CH₂=CH–CH₃.',
  ['calculo', 'Quantos átomos de hidrogênio há em uma molécula de propeno?', 6, '', 'Some os hidrogênios de cada grupo.', 'Há 2 + 1 + 3 = 6 átomos de hidrogênio.'],
  ['escrita', 'Classifique a cadeia quanto à saturação e justifique.', 'A cadeia é insaturada.', 'Há uma ligação dupla entre átomos de carbono.'],
  ['escrita', 'Explique como a fórmula molecular se relaciona à fórmula geral dos alcenos acíclicos com uma dupla.', 'O propeno tem fórmula molecular C₃H₆.', 'Para n = 3, a expressão CₙH₂ₙ resulta em C₃H₆.']],
 fenol: [15, 'Fenol', 'Compare o fenol, C₆H₅–OH, com o álcool benzílico, C₆H₅–CH₂–OH.',
  ['escrita', 'Qual dos compostos pertence à função fenol? Justifique.', 'C₆H₅–OH é um fenol.', 'Sua hidroxila está ligada diretamente ao anel aromático.'],
  ['escrita', 'Classifique a função oxigenada do álcool benzílico e explique.', 'O álcool benzílico pertence à função álcool.', 'Sua hidroxila está ligada a um carbono saturado fora do anel.'],
  ['escrita', 'Indique a diferença estrutural que determina a classificação.', 'No fenol, o –OH está diretamente ligado ao anel.', 'No álcool benzílico, há um grupo –CH₂– entre o anel e o –OH.']],
 combustao: [16, 'Combustão', 'O etanol sofre combustão completa em presença de oxigênio suficiente.',
  ['escrita', 'Identifique os produtos da combustão completa.', 'O carbono do etanol forma dióxido de carbono.', 'O hidrogênio do etanol forma água.'],
  ['calculo', 'Na equação balanceada C₂H₅OH + 3 O₂ → 2 CO₂ + 3 H₂O, quantos mols de CO₂ se formam pela combustão completa de 2 mol de etanol?', 4, 'mol', 'Use a proporção entre os coeficientes do etanol e do CO₂.', 'A proporção é 1:2, então 2 mol de etanol produzem 4 mol de CO₂.'],
  ['escrita', 'Explique como a proporção da equação foi usada no cálculo.', 'Cada mol de etanol produz dois mols de CO₂.', 'Para dois mols de etanol, multiplicamos a produção de CO₂ por dois.']],
 ester: [16, 'Esterificação', 'Ácido etanoico reage com etanol em uma esterificação, formando água e um composto orgânico.',
  ['escrita', 'Identifique a função orgânica do produto e dê seu nome.', 'O produto orgânico é um éster.', 'Seu nome é etanoato de etila.'],
  ['escrita', 'Explique a origem das duas partes do nome do éster.', 'A parte etanoato corresponde ao ácido etanoico.', 'A parte etila corresponde ao grupo proveniente do etanol.'],
  ['escrita', 'Escreva a fórmula estrutural condensada do éster formado.', 'A fórmula é CH₃–COO–CH₂–CH₃.', 'O grupo éster apresenta uma carbonila ligada a um oxigênio que se liga a outro carbono.']]
};

const roteiros = {
 fisica: [
  ['calor','gas','ondas'], ['calor','gas','ondas'], ['calor','gas','ondas'],
  ['calor','termodinamica','ondas'], ['calor','termodinamica','ondas'],
  ['fase','termodinamica','ondas'], ['fase','termodinamica','ondas'],
  ['fase','termodinamica','ondas'], ['fase','gas','ondas'], ['calor','termodinamica','ondas']
 ],
 plano: [
  ['redox','hibridacao'], ['redox','cadeia'], ['eletrolise','hidrocarbonetos'],
  ['hess','funcoes'], ['hess','ester'], ['cinetica','fenol'],
  ['equilibrio','combustao'], ['eletrolise','ester'], ['cinetica','funcoes'], ['equilibrio','hibridacao']
 ]
};

function questoesDoCaso(nome) {
 const [id, skill, contexto, ...etapas] = casos[nome];
 return etapas.map(([tipo, pergunta, ...dados], index) => {
  const q = { id, skill, ask: contexto + '\n\nEtapa ' + (index + 1) + ' de ' + etapas.length + '. ' + pergunta };
  if (tipo === 'calculo') {
   const [num, unit, hint, why] = dados;
   return {...q, num, unit, hint, why, right: num + (unit ? ' ' + unit : '')};
  }
  return {...q, written:true, criteria:dados, hint:'Identifique os dados e relacione-os ao conceito estudado.', why:dados.join(' ')};
 });
}

function questoesEmEtapas(route, day, group) {
 return questoesDoCaso(roteiros[route][day][group]);
}

function questoesDaTrilha(id) {
 const casosDaTrilha = ['calor','calor','fase','gas','termodinamica','ondas','redox','eletrolise','hess','cinetica','equilibrio','hibridacao','cadeia','hidrocarbonetos','funcoes','fenol','ester'];
 return questoesDoCaso(casosDaTrilha[id]);
}
