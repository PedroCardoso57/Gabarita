function writtenInput(s,q){
 const locked=s.feedback||s.comparing;
 return '<label class="numlabel">Sua explicação<textarea id="written" rows="4" maxlength="2000" placeholder="Explique com suas palavras…" '+(locked?'readonly':'')+'>'+esc(s.chosen||'')+'</textarea></label>'+
 ((s.comparing||s.feedback)?'<section class="rubric"><h3>Compare com o esperado</h3><ul>'+q.criteria.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></section>':'');
}
function writtenActions(){
 return '<span>Como foi sua explicação?</span><button class="option" id="mark-review">Preciso revisar</button><button class="primary" id="mark-ok">Expliquei os dois pontos</button>';
}
function numericAnswerMatches(answer,q){
 const match=String(answer).trim().match(/^([+-]?\d+(?:[.,]\d+)?)\s*(.*?)$/);
 if(!match)return false;
 const unit=(q.unit ?? 'cal').toLowerCase(),given=match[2].toLowerCase().replace(/\s+/g,'');
 let value=Number(match[1].replace(',','.'));
 if(given==='kcal'&&unit==='cal')value*=1000;
 else if(given&&given!==unit)return false;
 return Math.abs(value-q.num) <= Math.max(1e-9, Math.abs(q.num)*0.001);
}
function writtenRecap(answers){
 const written=answers.filter(a=>a.written);
 if(!written.length)return '';
 return '<section class="box"><h2>Suas explicações</h2>'+written.map(a=>'<p><b>'+esc(a.ask)+'</b></p><blockquote>'+esc(a.text)+'</blockquote><small>Sua autoavaliação · '+(a.ok?'Expliquei os dois pontos':'Preciso revisar')+'</small>').join('')+'</section>';
}
