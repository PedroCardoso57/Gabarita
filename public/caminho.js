const marcosDoCaminho = {
 fisica: [
  ['Lua','🌙'],['Mercúrio','☿'],['Vênus','♀'],['Terra','🌎'],['Marte','♂'],
  ['Júpiter','♃'],['Saturno','♄'],['Urano','♅'],['Netuno','♆'],['Plutão','♇']
 ],
 plano: [
  ['Hidrogênio','H'],['Hélio','He'],['Lítio','Li'],['Berílio','Be'],['Boro','B'],
  ['Carbono','C'],['Nitrogênio','N'],['Oxigênio','O'],['Flúor','F'],['Neônio','Ne']
 ]
};

let materiaDoCaminho = 'fisica';

function caminhoInicial() {
 const route=materiaDoCaminho,plan=examPlans[route];
 const doneKeys=new Set(db.logs.map(log=>log.practice));
 const current=defaultDay();
 const rows=marcosDoCaminho[route].map(([nome,simbolo],day)=>{
  const date=examDate(day);
  const total=plan.groups.length;
  const feitos=plan.groups.filter((_,group)=>doneKeys.has(taskKey(day,group,plan))).length;
  const completo=feitos===total;
  const estado=completo?'Concluído':feitos?'Em andamento':date===today()?'Hoje':'Pendente';
  const data=new Date(date+'T12:00:00').toLocaleDateString('pt-BR',{day:'2-digit',month:'short'}).replace('.','');
  return '<li><button class="caminho-marco '+(day===current?'atual ':'')+(completo?'completo':'')+'" data-caminho-dia="'+day+'" aria-label="'+esc(nome)+', '+esc(data)+', '+feitos+' de '+total+' missões concluídas. Abrir missões."><span class="astro astro-'+day+' '+(route==='plano'?'elemento':'')+'" aria-hidden="true">'+esc(simbolo)+'</span><b>'+esc(nome)+'</b><span class="marco-data">'+esc(data)+'</span><small>'+(completo?'✓ '+estado:feitos?feitos+'/'+total+' missões':estado)+'</small></button></li>';
 }).join('');
 return '<section class="caminho" aria-label="Caminho de estudos"><div class="caminho-topo"><div><div class="eyebrow">SEU CAMINHO DE ESTUDOS</div><h2>'+(route==='fisica'?'Uma viagem pela Física':'Uma jornada pela Química')+'</h2><p>'+(route==='fisica'?'Siga pelas missões dos três trimestres até 9 de dezembro.':'Avance pelas frentes A e B até a prova de 9 de dezembro.')+'</p></div><div class="caminho-tabs" role="group" aria-label="Matéria do caminho"><button data-caminho-materia="fisica" aria-pressed="'+(route==='fisica')+'">Física</button><button data-caminho-materia="plano" aria-pressed="'+(route==='plano')+'">Química</button></div></div><div class="caminho-scroll"><ol>'+rows+'</ol></div><small class="caminho-rodape">Escolha um marco para abrir as missões do dia.</small></section>';
}
