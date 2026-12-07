// Cada questão guarda a habilidade, a pista, o raciocínio e as alternativas.
const units = [];
function unit(subject,group,title,goal,ref,rows){
 const id=units.length;
 units.push({id,subject,group,title,goal,ref,items:rows.map(([skill,ask,right,wrong,hint,why])=>({skill,ask,right,wrong:wrong.split('|'),hint,why}))});
}
const P='Física', C='Química', t1='1º trimestre',t2='2º trimestre',t3='3º trimestre',a='Frente A',b='Frente B';
unit(P,t1,'A energia que aquece','Descubra como massa e temperatura determinam a quantidade de calor.','Livro · págs. 98–101',[
['Calor sensível','Qual panela precisa de mais energia para aquecer a água de 20 °C a 30 °C?','A que tem 200 g de água','A que tem 100 g de água|As duas precisam da mesma energia','Imagine aquecer duas porções iguais ao mesmo tempo.','Com a mesma substância e a mesma variação de temperatura, o calor necessário cresce com a massa.'],
['Variação de temperatura','A temperatura subiu de 20 °C para 30 °C. Qual foi a variação?', '10 °C','30 °C|50 °C','Subtraia a temperatura inicial da final.','ΔT = 30 − 20 = 10 °C.'],
['Calor específico','Qual grandeza indica quanto calor é necessário para aquecer 1 g de uma substância em 1 °C?','Calor específico','Capacidade térmica|Temperatura final','Observe que a pergunta fixa a massa em um grama.','O calor específico descreve a substância. A capacidade térmica considera o corpo inteiro.'],
['Capacidade térmica','Um corpo recebe 80 cal e aquece 4 °C. Qual é sua capacidade térmica?','20 cal/°C','320 cal/°C|76 cal/°C','Divida o calor recebido pela variação de temperatura.','C = Q/ΔT = 80/4 = 20 cal/°C.'],
['Calor sensível','Como 200 g de água podem receber o mesmo calor que 100 g da mesma água?', 'Aquecendo metade da variação de temperatura','Aquecendo o dobro da variação de temperatura|Mantendo a mesma variação de temperatura','Em Q = m · c · ΔT, observe o produto m · ΔT.','Dobrar a massa e reduzir ΔT à metade mantém o produto e o calor iguais.']]);
unit(P,t1,'O caminho do calor','Identifique como a energia térmica passa de um corpo para outro.','Livro · págs. 103 e 114–123',[
['Condução','Uma colher metálica esquenta pelo cabo ao ficar na sopa. Qual processo predomina?','Condução','Convecção|Irradiação','O metal permanece no lugar.','A energia passa por regiões vizinhas do metal.'],
['Convecção','Água quente sobe e água fria desce na panela. Que processo ocorre?','Convecção','Condução|Irradiação','Observe o transporte de matéria.','O movimento do fluido transporta energia térmica.'],
['Irradiação','Como o calor do Sol atravessa o espaço?','Por irradiação','Por condução|Por convecção','O espaço entre a Terra e o Sol é praticamente vazio.','Ondas eletromagnéticas transportam energia no vácuo.'],
['Potência térmica','Um aquecedor fornece 600 J em 3 s. Qual é sua potência média?','200 W','1.800 W|603 W','Potência mede energia por segundo.','P = Q/Δt = 600/3 = 200 W.'],
['Trocas de calor','Em um recipiente isolado, um bloco quente perde 50 J para a água. Quanto a água ganha?','50 J','25 J|100 J','Considere a conservação da energia.','Sem perdas para o ambiente, o calor cedido tem o mesmo módulo do calor recebido.']]);
unit(P,t1,'Quando a matéria muda','Leia uma curva de aquecimento e calcule o calor de uma mudança de fase.','Livro · págs. 110–112',[
['Fusão','Que nome recebe a passagem de sólido para líquido?','Fusão','Solidificação|Condensação','Pense no gelo derretendo.','Na fusão, o sólido passa ao estado líquido.'],
['Curva de aquecimento','Durante a ebulição de água pura, a pressão constante, o gráfico T × tempo forma um…','Patamar horizontal','Trecho descendente|Salto vertical','A energia recebida está sendo usada na mudança de fase.','A temperatura permanece constante enquanto coexistem líquido e vapor em equilíbrio.'],
['Calor latente','Quanto calor derrete 10 g de gelo a 0 °C, se L = 80 cal/g?','800 cal','8 cal|90 cal','Multiplique a massa pelo calor latente de fusão.','Q = mL = 10 × 80 = 800 cal.'],
['Calor latente','Se a massa a derreter triplica, o calor de fusão necessário…','Triplica','Fica igual|Cai para um terço','Em Q = mL, L é constante para a mesma substância e condição.','Cada grama adicional exige a mesma energia para mudar de fase.']]);
unit(P,t2,'Um gás em transformação','Relacione pressão, volume e temperatura de um gás perfeito.','Vol. 4 · págs. 166–168 e transformações gasosas',[
['Clapeyron','Qual equação relaciona pressão, volume, mols e temperatura absoluta?','PV = nRT','P/V = nRT|PV = nR/T','Aumentar a temperatura a volume fixo aumenta a pressão.','Na equação de Clapeyron, T está em kelvin e R deve ser compatível com as unidades.'],
['Isotérmica','Um gás ideal de massa fixa dobra de volume a temperatura constante. A pressão…','Cai à metade','Dobra|Permanece constante','O produto PV fica constante.','Na transformação isotérmica, P₁V₁ = P₂V₂.'],
['Isocórica','Em um recipiente rígido e fechado, qual grandeza permanece constante?','Volume','Temperatura|Pressão','As paredes são fixas.','Uma transformação isocórica ocorre a volume constante.'],
['Isobárica','A pressão permanece constante enquanto um gás se expande. A transformação é…','Isobárica','Isotérmica|Isocórica','Barômetros medem pressão.','Isobárica é a transformação a pressão constante.'],
['Adiabática','Um gás se expande sem trocar calor com o exterior. Esse processo é…','Adiabático','Isocórico|Necessariamente isotérmico','Observe a fronteira térmica do sistema.','Em uma transformação adiabática, Q = 0.'],
['Transformação genérica','Para uma quantidade fixa de gás ideal, o que se conserva entre dois estados?','PV/T','PT/V|TV/P','Reorganize PV = nRT.','Na transformação genérica, P₁V₁/T₁ = P₂V₂/T₂ = nR.']]);
unit(P,t2,'Energia em um ciclo','Acompanhe trabalho, energia interna e rendimento de um motor.','Vol. 5 · caps. 1 e 2',[
['Primeira lei','Um gás recebe 100 J e realiza 40 J de trabalho. Quanto varia sua energia interna?','+60 J','+140 J|−60 J','Use ΔU = Q − W, com W realizado pelo gás.','Dos 100 J recebidos, 40 J saem como trabalho e 60 J aumentam a energia interna.'],
['Trabalho','Um gás se expande 0,02 m³ sob pressão externa constante de 1.000 Pa. Qual o trabalho realizado pelo gás?','20 J','50 J|2.000 J','Multiplique a pressão externa pela variação de volume.','W = Pext · ΔV = 1.000 × 0,02 = 20 J.'],
['Transformação cíclica','Ao fim de um ciclo completo, qual é a variação de energia interna?','Zero','Igual ao calor absorvido da fonte quente|Sempre positiva','Compare o estado final ao inicial.','A energia interna é uma função de estado. Voltando ao estado inicial, ΔU = 0.'],
['Segunda lei','Um motor térmico cíclico recebe 500 J e rejeita 300 J. Qual o rendimento?','40%','60%|100%','Divida o trabalho líquido pelo calor recebido.','O motor realiza 200 J de trabalho. Seu rendimento é 200/500 = 40%. A segunda lei exige rejeição de calor em um motor cíclico entre fontes.']]);
unit(P,t3,'Ritmos e ondas','Leia padrões de oscilação e reconheça uma onda estacionária.','Vol. 5 · cap. 3 · págs. 215, 219–226 e 240',[
['Período','Um pêndulo completa 4 oscilações em 8 s. Quanto dura um ciclo?','2 s','4 s|0,5 s','Divida o tempo pelo número de ciclos.','T = 8/4 = 2 s.'],
['Frequência','Uma onda tem período de 0,25 s. Qual sua frequência?','4 Hz','0,25 Hz|2 Hz','A frequência é o inverso do período.','f = 1/T = 1/0,25 = 4 Hz.'],
['Comprimento de onda','A distância entre duas cristas consecutivas é 3 m. Que grandeza vale 3 m?','Comprimento de onda','Amplitude|Período','Busque um ciclo completo no espaço.','A distância entre pontos consecutivos em mesma fase é um comprimento de onda.'],
['Ondas estacionárias','Em uma corda com onda estacionária, um ponto que nunca oscila é um…','Nó','Ventre|Pico de frequência','Observe onde o deslocamento sempre vale zero.','Nos nós há interferência destrutiva permanente. Nos ventres, a amplitude é máxima.']]);
unit(C,a,'Quem ganha elétrons?','Use o NOX para identificar oxidação, redução e seus agentes.','NOX e oxirredução',[
['NOX','Em NaCl, o sódio tem NOX +1. Quanto vale o NOX do cloro?','−1','+1|0','A soma dos NOX no composto neutro vale zero.','+1 e −1 somam zero.'],
['Oxidação','Zn → Zn²⁺ + 2e⁻ representa…','Oxidação','Redução|Neutralização','Veja de que lado aparecem os elétrons.','O zinco perde elétrons e seu NOX aumenta.'],
['Agente oxidante','Em Zn + Cu²⁺ → Zn²⁺ + Cu, quem é o agente oxidante?','Cu²⁺','Zn|Zn²⁺','Quem provoca a oxidação recebe os elétrons.','Cu²⁺ recebe dois elétrons e sofre redução. Zn é o agente redutor.'],
['Balanceamento','Um átomo perde 3 elétrons e cada íon aceita 1. Quantos desses íons recebem os elétrons?','3','1|2','Iguale o total de elétrons cedidos e recebidos.','Três íons recebem, juntos, os três elétrons liberados.']]);
unit(C,a,'Da reação à corrente','Compare pilhas e eletrólise e relacione carga e deposição.','Eletroquímica',[
['Pilha','Em uma pilha fornecendo corrente, energia química transforma-se em…','Energia elétrica','Energia nuclear|Massa adicional','Pense na função de uma bateria.','Uma reação espontânea mantém a corrente no circuito externo.'],
['Eletrodos','Em qual eletrodo de uma pilha ocorre redução?','Cátodo','Ânodo|Ponte salina','Redução significa receber elétrons.','No cátodo há redução. No ânodo ocorre oxidação.'],
['Eletrólise','Uma corrente de 2 A passa por 60 s. Qual carga atravessa a célula?','120 C','30 C|62 C','Use Q = i · t.','Q = 2 × 60 = 120 coulombs.'],
['Eletrólise quantitativa','Para depositar 1 mol de Cu por Cu²⁺ + 2e⁻ → Cu, quantos mols de elétrons são necessários?','2 mol','1 mol|0,5 mol','Observe o coeficiente do elétron.','A proporção é de dois mols de elétrons para cada mol de cobre.']]);
unit(C,a,'Energia das reações','Interprete entalpias e combine equações pela lei de Hess.','Termoquímica',[
['Reação exotérmica','Em um gráfico, reagentes estão a 80 kJ e produtos a 30 kJ. A reação é…','Exotérmica','Endotérmica|Sem troca de energia','Compare entalpia final e inicial.','ΔH = 30 − 80 = −50 kJ. A reação libera calor a pressão constante.'],
['Reação endotérmica','Uma reação com ΔH positivo…','Absorve calor a pressão constante','Libera calor a pressão constante|Tem produtos com menor entalpia','Os produtos têm mais entalpia que os reagentes.','ΔH positivo corresponde a um processo endotérmico.'],
['Lei de Hess','Duas etapas consecutivas têm ΔH de +30 e −50 kJ. Qual é o ΔH total?','−20 kJ','+80 kJ|−80 kJ','Some os valores com seus sinais.','A entalpia é função de estado, então +30 − 50 = −20 kJ.'],
['Entalpia de formação','Para obter ΔH de reação por entalpias de formação, calcule…','Soma dos produtos menos soma dos reagentes','Reagentes menos produtos|Produtos mais reagentes','Respeite os coeficientes estequiométricos de cada espécie.','ΔH = ΣνΔHf(produtos) − ΣνΔHf(reagentes).']]);
unit(C,a,'A velocidade da reação','Use dados de concentração e tempo para calcular velocidades.','Cinética química',[
['Consumo','A concentração de A cai de 0,8 a 0,2 mol/L em 3 s. Qual a velocidade média de consumo?','0,2 mol/(L·s)','0,6 mol/(L·s)|0,1 mol/(L·s)','Divida a quantidade consumida pelo intervalo de tempo.','(0,8 − 0,2)/3 = 0,2 mol/(L·s).'],
['Formação','Em A → 2B, para cada mol de A consumido, formam-se…','2 mol de B','1 mol de B|0,5 mol de B','Leia o coeficiente de B.','A velocidade de formação de B é o dobro da velocidade de consumo de A.'],
['Lei de velocidade','Para v = k[A]², dobrar [A] multiplica v por…','4','2|8','Eleve o fator 2 ao expoente da concentração.','(2[A])² = 4[A]².'],
['Ordem','Qual a ordem global de v = k[A][B]²?','Terceira','Primeira|Segunda','Some os expoentes.','1 + 2 = 3.']]);
unit(C,a,'Equilíbrio na tabela','Preencha as variações de concentração e determine Kc.','Equilíbrio químico',[
['Tabela de equilíbrio','Em A ⇌ B, [A] começa em 0,8 mol/L e diminui 0,3 mol/L. Quanto resta?','0,5 mol/L','1,1 mol/L|0,3 mol/L','Some a variação com sinal ao valor inicial.','0,8 − 0,3 = 0,5 mol/L.'],
['Estequiometria','Em A ⇌ 2B, consumir 0,1 mol/L de A forma quanto B?','0,2 mol/L','0,1 mol/L|0,05 mol/L','Use a proporção 1 para 2.','Δ[B] = −2Δ[A] = +0,2 mol/L.'],
['Constante','Para A ⇌ B, com [B] = 0,6 e [A] = 0,2 no equilíbrio, qual é Kc?','3','0,33|0,8','Use as concentrações de equilíbrio na razão [B]/[A].','Kc = 0,6/0,2 = 3.'],
['Expressão de Kc','Para A(g) ⇌ 2B(g), qual é a expressão de Kc?','[B]²/[A]','2[B]/[A]|[A]/[B]²','Coeficientes tornam-se expoentes.','O produto fica no numerador elevado ao seu coeficiente estequiométrico.']]);
unit(C,b,'A forma do carbono','Relacione ligações, hibridação e geometria do carbono.','Hibridação do carbono',[
['sp³','Um carbono com quatro ligações simples tem geometria…','Tetraédrica','Linear|Trigonal plana','Quatro regiões de ligação se dispõem no espaço.','O carbono sp³ forma quatro ligações sigma em arranjo tetraédrico.'],
['sp²','No eteno, H₂C=CH₂, qual é a hibridação de cada carbono?','sp²','sp³|sp','Conte três regiões de ligação ao redor de cada carbono.','Cada carbono sp² tem geometria trigonal plana.'],
['Ligação dupla','Uma ligação dupla C=C contém…','Uma sigma e uma pi','Duas sigma|Duas pi','A primeira ligação entre dois átomos é sigma.','Uma ligação dupla acrescenta uma ligação pi à sigma.'],
['Ligação tripla','No etino, H–C≡C–H, a ligação tripla tem…','Uma sigma e duas pi','Três sigma|Duas sigma e uma pi','Uma ligação múltipla sempre tem apenas uma sigma entre os dois átomos.','O carbono sp é linear e forma duas ligações pi na tripla.']]);
unit(C,b,'Leia a cadeia','Classifique cadeias carbônicas a partir de suas estruturas.','Cadeias carbônicas',[
['Ramificação','CH₃–CH(CH₃)–CH₃ é uma cadeia aberta…','Ramificada','Normal|Aromática','Procure um carbono ligado a três outros carbonos.','O grupo metil lateral constitui uma ramificação.'],
['Insaturação','CH₂=CH–CH₃ é uma cadeia…','Insaturada','Saturada|Aromática','Veja a ligação entre os dois primeiros carbonos.','A ligação dupla entre carbonos caracteriza insaturação.'],
['Heteroátomo','Qual cadeia é heterogênea?','CH₃–O–CH₃','CH₃–CH₂–OH|CH₃–CH₃','Procure um heteroátomo entre carbonos.','O oxigênio entre os carbonos faz parte da cadeia. No etanol o oxigênio é terminal.'],
['Aromática','O benzeno pertence a qual classe?','Hidrocarbonetos aromáticos','Alcanos|Alcinos','Observe seu anel com elétrons pi deslocalizados.','O anel benzênico caracteriza essa estrutura aromática.']]);
unit(C,b,'Famílias de hidrocarbonetos','Reconheça alcanos, alcenos, alcinos, dienos e aromáticos.','Funções orgânicas · hidrocarbonetos',[
['Alcanos','Qual a fórmula geral dos alcanos de cadeia aberta?','CₙH₂ₙ₊₂','CₙH₂ₙ|CₙH₂ₙ₋₂','Pense no metano, CH₄.','Alcanos acíclicos têm apenas ligações simples e fórmula CₙH₂ₙ₊₂.'],
['Alcenos','Qual estrutura representa o propeno?','CH₂=CH–CH₃','CH₃–CH₂–CH₃|CH≡C–CH₃','Prop- indica três carbonos e -eno indica dupla.','Alcenos abertos com uma dupla seguem CₙH₂ₙ.'],
['Alcinos','CH≡C–CH₃ recebe o nome…','Propino','Propano|Propeno','Repare na ligação tripla.','O sufixo -ino indica a tripla. Alcinos abertos com uma tripla seguem CₙH₂ₙ₋₂.'],
['Dienos','O que caracteriza um dieno?','Duas ligações duplas entre carbonos','Dois anéis benzênicos|Duas ligações triplas','Di- significa dois.','Dienos acíclicos com duas duplas têm fórmula CₙH₂ₙ₋₂.']]);
unit(C,b,'Reconheça a função','Leia os grupos funcionais e associe estruturas a nomes e propriedades.','Funções orgânicas oxigenadas',[
['Álcool','Qual estrutura representa o etanol?','CH₃–CH₂–OH','CH₃–O–CH₃|CH₃–CHO','Busque uma hidroxila ligada a carbono saturado.','Etanol é o álcool de dois carbonos. A hidroxila permite ligações de hidrogênio entre suas moléculas.'],
['Aldeído','CH₃–CHO é o…','Etanal','Etanol|Etanoato de sódio','O grupo –CHO fica no fim da cadeia.','O sufixo -al identifica o aldeído.'],
['Cetona','CH₃–CO–CH₃ tem qual função?','Cetona','Aldeído|Éter','A carbonila fica entre dois carbonos.','Na propanona, o carbono da carbonila está ligado a dois grupos metil.'],
['Ácido carboxílico','Qual estrutura representa o ácido etanoico?','CH₃–COOH','CH₃–CHO|CH₃–CO–CH₃','Procure o grupo carboxila.','A carboxila reúne carbonila e hidroxila no mesmo carbono.'],
['Éster','CH₃–COO–CH₃ é o…','Etanoato de metila','Metoxietano|Etanal','O oxigênio liga a carbonila a outro carbono.','O éster contém o grupo –C(=O)–O– entre os fragmentos.'],
['Propriedades físicas','Entre etanol e metoximetano, qual tem maior temperatura de ebulição à mesma pressão?','Etanol','Metoximetano|São sempre iguais','Considere as forças entre as moléculas puras.','O etanol forma ligações de hidrogênio entre suas moléculas, exigindo mais energia para vaporizá-lo.']]);
unit(C,b,'Outras funções oxigenadas','Diferencie fenóis, éteres e sais de ácidos carboxílicos.','Funções orgânicas · reconhecimento e nomenclatura',[
['Fenol','Qual estrutura tem hidroxila diretamente ligada a um anel benzênico?','C₆H₅–OH','C₆H₅–CH₂–OH|CH₃–OH','Verifique se há um CH₂ entre o anel e a hidroxila.','C₆H₅–OH é o fenol. A ligação direta ao anel distingue a função.'],
['Sal carboxílico','CH₃COO⁻ Na⁺ é chamado…','Etanoato de sódio','Etanoato de metila|Ácido etanoico','Identifique o cátion e o carboxilato.','O ânion etanoato forma um sal com o cátion sódio.'],
['Éter','Qual estrutura corresponde ao metoximetano?','CH₃–O–CH₃','CH₃–CH₂–OH|CH₃–COOH','O oxigênio faz a ponte entre dois grupos metil.','Éteres têm a estrutura R–O–R′.'],
['Fenol','C₆H₅–CH₂–OH tem qual função oxigenada?','Álcool','Fenol|Éster','Identifique o carbono que recebe o –OH.','A hidroxila está no carbono saturado fora do anel.']]);
unit(C,b,'Transformações orgânicas','Preveja os produtos de quatro famílias de reações.','Reações orgânicas',[
['Combustão','Na combustão completa de um hidrocarboneto ou de etanol, formam-se…','CO₂ e H₂O','CO e H₂|Somente carbono','O oxigênio está em quantidade suficiente.','O carbono forma dióxido de carbono e o hidrogênio forma água.'],
['Neutralização','Ácido etanoico + NaOH produz água e…','Etanoato de sódio','Etanol|Etanoato de metila','A base retira o próton da carboxila.','CH₃COOH + NaOH → CH₃COONa + H₂O.'],
['Esterificação','Ácido etanoico reage com etanol formando água e…','Etanoato de etila','Etanoato de sódio|Etanal','Ácido carboxílico + álcool é uma combinação típica.','A esterificação forma um éster e água.'],
['Oxidação de álcool','A oxidação controlada de um álcool secundário produz…','Cetona','Aldeído|Éter','Observe onde a carbonila será formada.','O carbono que tinha OH permanece ligado a outros dois carbonos, formando uma cetona.']]);

unit('Português','Livro 04',"Relações sintáticas","Sujeito e predicado",'Prova final · 09/12',[["Sujeito","Sujeito: Os alunos chegaram.","Os alunos","chegaram|Nenhuma das anteriores","Observe a função indicada.","A resposta correta é Os alunos."]]);
unit('Português','Livro 04',"Termos relacionados ao verbo","Complementos verbais",'Prova final · 09/12',[["Objeto direto","Objeto direto: Li o livro.","o livro","Li|Nenhuma das anteriores","Observe a função indicada.","A resposta correta é o livro."]]);
unit('Português','Livro 04',"Termos relacionados ao nome","Funções nominais",'Prova final · 09/12',[["Complemento nominal","Complemento nominal: Tenho necessidade de ajuda.","de ajuda","Tenho|Nenhuma das anteriores","Observe a função indicada.","A resposta correta é de ajuda."]]);
unit('Português','Livro 04',"Construções linguísticas e relações de sentido","Conectivos",'Prova final · 09/12',[["Relação de sentido","Relação de sentido: Estudou, mas errou.","oposição","adição|Nenhuma das anteriores","Observe a função indicada.","A resposta correta é oposição."]]);
unit('Português','Livro 04',"Período composto","Coordenação e subordinação",'Prova final · 09/12',[["Relação entre orações","Relação entre orações: Cheguei e sentei.","coordenação","subordinação|Nenhuma das anteriores","Observe a função indicada.","A resposta correta é coordenação."]]);
unit('Português','Livro 04',"Orações coordenadas","Classificação",'Prova final · 09/12',[["Classificação","Classificação: Estudou, logo passou.","conclusiva","adversativa|Nenhuma das anteriores","Observe a função indicada.","A resposta correta é conclusiva."]]);
unit('Português','Livro 04',"Orações subordinadas substantivas","Função substantiva",'Prova final · 09/12',[["Classificação","Classificação: Espero que venha.","objetiva direta","subjetiva|Nenhuma das anteriores","Observe a função indicada.","A resposta correta é objetiva direta."]]);
unit('Português','Livro 04',"Orações subordinadas adjetivas","Restrição e explicação",'Prova final · 09/12',[["Classificação","Classificação: Os alunos que estudaram passaram.","restritiva","explicativa|Nenhuma das anteriores","Observe a função indicada.","A resposta correta é restritiva."]]);
unit('Português','Livro 05',"Orações subordinadas adverbiais","Circunstâncias",'Prova final · 09/12',[["Classificação","Classificação: Embora chova, sairei.","concessiva","causal|Nenhuma das anteriores","Observe a função indicada.","A resposta correta é concessiva."]]);
unit('Português','Livro 05',"Pontuação","Uso da vírgula",'Prova final · 09/12',[["Vocativo","Vocativo: Qual frase está correta?","Ana, venha aqui.","Ana venha, aqui.|Nenhuma das anteriores","Observe a função indicada.","A resposta correta é Ana, venha aqui.."]]);
unit('Português','Livro 05',"Colocação pronominal","Posição do pronome",'Prova final · 09/12',[["Classificação","Classificação: Não me diga isso.","próclise","ênclise|Nenhuma das anteriores","Observe a função indicada.","A resposta correta é próclise."]]);
unit('Português','Livro 05',"Interpretação e compreensão textual","Inferência",'Prova final · 09/12',[["Informação explícita","Informação explícita: Ana saiu às oito. Quando saiu?","às oito","às nove|Nenhuma das anteriores","Observe a função indicada.","A resposta correta é às oito."]]);