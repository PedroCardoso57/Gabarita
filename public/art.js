function illustration(c){
 const w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;
 const d=Math.min(devicePixelRatio||1,2);c.width=w*d;c.height=h*d;
 const g=c.getContext('2d');g.scale(d,d);
 const type=c.dataset.art;
 const ellipse=(x,y,rx,ry,rot,fill,stroke,line=1)=>{g.beginPath();g.ellipse(x,y,rx,ry,rot,0,Math.PI*2);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=line;g.stroke()}};
 const star=(x,y,r,color)=>{g.fillStyle=color;g.beginPath();for(let i=0;i<8;i++){let an=i*Math.PI/4,rad=i%2?r*.22:r;g.lineTo(x+Math.cos(an)*rad,y+Math.sin(an)*rad)}g.closePath();g.fill()};
 let seed=423;function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
 if(type==='space'){
 let x=w*.77,y=h*.49,r=Math.min(h*.265,w*.14);
 for(let i=0;i<100;i++){let xx=rand()*w,yy=rand()*h;ellipse(xx,yy,rand()*1.05+.35,rand()*.9+.35,0,'rgba(255,255,255,'+(rand()*.65+.15)+')')}
 g.save();g.translate(x,y);g.rotate(-.33);
 for(let j=0;j<3;j++)ellipse(0,0,r*(2.35+j*.8),r*(.82+j*.47),0,null,'#d6c4ff21');
 const ring=(front)=>{for(let j=0;j<22;j++){let p=j/21;g.beginPath();g.ellipse(0,0,r*(1.29+p*.49),r*(.28+p*.125),0,front?0:Math.PI,front?Math.PI:2*Math.PI);g.lineWidth=r*.026;g.strokeStyle=['#f8b793','#ffcbae','#df96a2','#bd78a0','#fac3a5'][Math.floor(p*8)%5];g.stroke()}};
 ring(false);let grad=g.createLinearGradient(-r*.2,-r,r*.7,r);grad.addColorStop(0,'#ffe0ab');grad.addColorStop(.26,'#ffc39b');grad.addColorStop(.54,'#f19889');grad.addColorStop(.78,'#cf7f98');grad.addColorStop(1,'#a270a6');ellipse(0,0,r,r,0,grad);g.save();g.beginPath();g.arc(0,0,r,0,7);g.clip();
 for(let j=0;j<22;j++){let yy=-r+j*r*.1;g.beginPath();g.moveTo(-r,yy);g.bezierCurveTo(-r*.3,yy+r*.25,r*.3,yy+r*.22,r,yy-r*.12);g.strokeStyle=j%3?'#ffc09265':'#bd758a55';g.lineWidth=rand()*r*.1+2;g.stroke()}
 for(let j=0;j<1800;j++){g.fillStyle=j%2?'#fff2d212':'#6f3c7415';g.fillRect(rand()*2*r-r,rand()*2*r-r,1.2,1.2)}g.restore();ring(true);g.restore();
 star(w*.55,h*.25,6,'#dacfff');star(w*.9,h*.67,5,'#f6cf98');star(w*.62,h*.75,4,'#ebd6ff');ellipse(w*.92,h*.19,6,6,0,'#b79aff');ellipse(w*.57,h*.65,3,3,0,'#dfa3a1');
 }else{
 let chem=type==='chem',x=w*.72,y=h*.56,r=Math.min(h*.35,w*.19);
 g.strokeStyle=chem?'#a8654930':'#8170dc26';g.lineWidth=1;
 for(let i=-1;i<5;i++) {g.beginPath();g.moveTo(w*.28+i*55,0);g.lineTo(w*.15+i*55,h);g.stroke()}
 for(let i=0;i<3;i++){g.beginPath();g.moveTo(w*.24,i*48+15);g.lineTo(w,i*48+15);g.stroke()}
 for(let i=0;i<12;i++)star(rand()*w,rand()*h,2+rand()*2,chem?'#b8735760':'#8273cb75');
 if(!chem){for(let a of [-.6,.48,1.53])ellipse(x,y,r*1.45,r*.44,a,null,'#7960cb',2.2);ellipse(x,y,r*.19,r*.19,0,'#8c71dc');for(let [a,t] of [[-.6,.3],[.48,2.9],[1.53,2]]){let xx=r*1.45*Math.cos(t),yy=r*.44*Math.sin(t);ellipse(x+xx*Math.cos(a)-yy*Math.sin(a),y+xx*Math.sin(a)+yy*Math.cos(a),4.4,4.4,0,'#7957c7')}}
 else{let nodes=[[-1,-.15,.25],[-.44,-.68,.22],[.25,-.12,.38],[.98,-.64,.23],[.89,.7,.28],[-.42,.71,.19]];
 for(let [a,b] of [[0,1],[1,2],[2,3],[2,4],[2,5]]){g.beginPath();g.moveTo(x+nodes[a][0]*r,y+nodes[a][1]*r);g.lineTo(x+nodes[b][0]*r,y+nodes[b][1]*r);g.strokeStyle='#8f6067';g.lineWidth=6;g.stroke();g.strokeStyle='#eab69e';g.lineWidth=2;g.stroke()}
 for(let [xx,yy,rr] of nodes){let cx=x+xx*r,cy=y+yy*r,radius=rr*r;let grad=g.createRadialGradient(cx-radius*.35,cy-radius*.45,0,cx,cy,radius);grad.addColorStop(0,'#ffe4ca');grad.addColorStop(.5,'#e99a78');grad.addColorStop(1,'#ba6b61');ellipse(cx,cy,radius,radius,0,grad,'#ad7064',1)}}}
}
function drawArt(){document.querySelectorAll('canvas[data-art]').forEach(illustration)}
window.addEventListener('resize',drawArt);
