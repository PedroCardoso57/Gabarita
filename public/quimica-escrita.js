const chemWritten = {
 oxidacao:[6,1,'Na reação Zn → Zn²⁺ + 2e⁻, explique o que acontece com o zinco e identifique o processo.','O zinco perde dois elétrons e seu número de oxidação aumenta.','A perda de elétrons caracteriza oxidação.'],
 pilha:[7,1,'Explique onde ocorrem oxidação e redução em uma pilha e para onde vão os elétrons no circuito externo.','A oxidação ocorre no ânodo e a redução no cátodo.','Os elétrons percorrem o circuito externo do ânodo para o cátodo.'],
 entalpia:[8,0,'Os produtos de uma reação têm entalpia menor que os reagentes. Explique o sinal de ΔH e a troca de calor.','ΔH é negativo porque a entalpia dos produtos é menor.','A reação é exotérmica e libera calor a pressão constante.'],
 velocidade:[9,2,'Para a lei v = k[A]², explique o que acontece com a velocidade quando a concentração de A dobra.','A velocidade fica quatro vezes maior.','A concentração é elevada ao quadrado, então o fator é 2².'],
 equilibrio:[10,2,'Para A ⇌ B, no equilíbrio, [A] = 0,2 e [B] = 0,6 mol/L. Explique como encontrar Kc.','A expressão é Kc = [B]/[A].','Substituindo as concentrações de equilíbrio, Kc = 0,6/0,2 = 3.'],
 carbono:[11,2,'Explique quantas ligações sigma e pi existem entre os carbonos de uma ligação dupla.','A ligação dupla contém uma ligação sigma.','A segunda ligação entre os mesmos carbonos é uma ligação pi.'],
 cadeia:[12,2,'Compare CH₃–O–CH₃ e CH₃–CH₂–OH quanto à presença de heteroátomo na cadeia.','CH₃–O–CH₃ tem cadeia heterogênea porque o oxigênio está entre carbonos.','Em CH₃–CH₂–OH, o oxigênio está fora da cadeia carbônica, que é homogênea.'],
 funcoes:[14,1,'Como distinguir um aldeído de uma cetona pela posição da carbonila?','No aldeído, a carbonila é terminal e está ligada a pelo menos um hidrogênio.','Na cetona, a carbonila fica entre dois carbonos.'],
 ester:[16,2,'Explique quais reagentes formam um éster na esterificação e quais são os produtos.','Um ácido carboxílico reage com um álcool.','A esterificação produz um éster e água.']
};
function chemistryWritten(ref){
 const [id,base,ask,...criteria]=chemWritten[ref];
 return {id,skill:units[id].items[base].skill,ask,criteria,written:true,hint:units[id].items[base].hint,why:criteria.join(' ')};
}
function chemistryErrorWritten(error){
 const found=Object.entries(chemWritten).find(([,v])=>v[0]===error.id&&units[v[0]].items[v[1]].skill===error.skill);
 return found?chemistryWritten(found[0]):null;
}
