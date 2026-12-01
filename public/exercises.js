// Interações por toque também funcionam com teclado.
function extraTask(id){
 const base={id,opts:null};
 if(id===2)return {...base,skill:'Curva de aquecimento',chart:'heat',ask:'Observe a curva de uma substância pura aquecida a pressão constante. Qual trecho mostra a mudança de fase?',right:'B–C',opts:['A–B','B–C','C–D'],hint:'Procure o trecho em que a temperatura fica constante.',why:'Entre B e C há um patamar. O calor recebido muda a fase enquanto a temperatura permanece constante.'};
 if(id===5)return {...base,skill:'Ondas estacionárias',chart:'wave',ask:'A figura mostra duas posições extremas da corda. Qual ponto marcado é um nó?',right:'B',opts:['A','B','C'],hint:'Procure um ponto que permaneça na mesma posição nas duas curvas.',why:'Em B as duas posições coincidem. A e C são ventres onde a amplitude de oscilação é máxima.'};
 if(id===10){let n=2+Math.floor(Math.random()*4);return {...base,skill:'Tabela de equilíbrio',table:[['A ⇌ B','[A] (mol/L)','[B] (mol/L)'],['Inicial','1,0','0'],['Variação','−0,'+n,'+0,'+n],['Equilíbrio','?','0,'+n]],ask:'Complete a célula da concentração de A no equilíbrio.',right:'0,'+(10-n)+' mol/L',opts:shuffle(['0,'+(10-n)+' mol/L','1,'+n+' mol/L','1,0 mol/L']),hint:'Some a variação à concentração inicial de A.',why:'A concentração de A diminui em 0,'+n+' mol/L. Restam 0,'+(10-n)+' mol/L.'}}
 const org={
 13:['Alcenos','propeno',['CH₂','=','CH','–','CH₃'],['≡','O'],'A dupla une os dois primeiros carbonos.'],
 14:['Ácido carboxílico','ácido etanoico',['CH₃','–','COOH'],['OH','CHO'],'A carboxila –COOH completa a cadeia de dois carbonos.'],
 15:['Éter','metoximetano',['CH₃','–','O','–','CH₃'],['CH₂','OH'],'Um oxigênio liga os dois grupos metil.']
 }[id];
 if(org){let [skill,name,parts,extra,why]=org;return {...base,skill,build:true,pieces:shuffle([...new Set([...parts,...extra])]),ask:'Monte a estrutura de '+name+' tocando nos blocos em ordem. Você pode usar um bloco mais de uma vez.',right:parts.join(''),hint:why,why:parts.join('')+'. '+why}}
 return null
}
function learningFigure(q){
 if(q.table)return '<table class="datafig">'+q.table.map((row,i)=>'<tr>'+row.map(cell=>i?'<td>'+cell+'</td>':'<th>'+cell+'</th>').join('')+'</tr>').join('')+'</table>';
 if(!q.chart)return '';
 let heat=q.chart==='heat';
 return '<div class="chart"><svg viewBox="0 0 360 115" role="img" aria-label="'+(heat?'Temperatura aumenta de A a B, fica constante de B a C e aumenta de C a D.':'Duas curvas em sentidos opostos se cruzam no centro, em B. A e C ficam nos extremos de oscilação.')+'">'+(heat?'<path d="M32 13v80h300" fill="none" stroke="#77718b"/><path d="m48 81 73-39h95l76-27" fill="none" stroke="#8259c8" stroke-width="4"/><g fill="#51466b"><text x="44" y="77">A</text><text x="112" y="35">B</text><text x="211" y="35">C</text><text x="299" y="19">D</text><text x="3" y="17">T</text><text x="288" y="111">tempo</text></g>':'<path d="M20 55h320" stroke="#aaa3b7"/><path d="M20 55q80-85 160 0t160 0 M20 55q80 85 160 0t160 0" fill="none" stroke="#835bbf" stroke-width="3"/><g fill="#544669"><text x="96" y="14">A</text><text x="177" y="46">B</text><text x="255" y="112">C</text></g>')+'</svg></div>'
}
function builder(s,q){return '<div class="assembly"><output>'+esc(s.chosen||'Sua estrutura')+'</output><div>'+q.pieces.map((p,i)=>'<button data-piece="'+i+'" '+(s.feedback?'disabled':'')+'>'+p+'</button>').join('')+'<button id="clear" '+(s.feedback?'disabled':'')+'>Limpar</button></div></div>'}
