// Tabla de segmentos con base, límite y permisos; desplazamiento hasta el caso borde
registrarHerramienta({
nombre:'Traductor de segmentos',
html:`<section class="t3" id="sgbox"><h2>Traductor de segmentos</h2>
<div class="sgg"><div>
<div class="sgrow" style="gap:16px;margin:0 0 12px;align-items:flex-end"><div><p class="sglb">Segmento</p><span id="sgbs" class="sgch t3p"></span></div><div><p class="sglb">Desplazamiento</p><span id="sgbo" class="sgch t3o"></span></div><div><p class="sglb">Operación</p><span id="sgops" class="sgrow" style="margin:0"></span></div></div>
<table class="sgt"><thead><tr><th>Segmento</th><th>Base</th><th>Límite</th><th>Permisos</th></tr></thead><tbody id="sgtb"></tbody></table>
<div id="sgst" class="sgst"></div></div>
<svg id="sgmp" width="100%" viewBox="0 0 300 346" role="slider" tabindex="0" aria-label="Desplazamiento dentro del segmento elegido" aria-valuemin="0" aria-valuenow="512" aria-valuemax="1793"><title>Mapa del espacio virtual y la memoria física</title></svg></div></section>`,
init(){
const SD=[[0x0F000000,0xFFFF,'Readonly'],[0x7980,0x600,'Execonly'],[0x06002000,0x700,'Readwrite'],[0x03000000,0xFFFF,'Readwrite'],[0x03010000,0xC000,'Readonly']];
const SN=SD.length,B=32,Z=4,BT=B+Z,GV=8,GP=14;
let SG=2,SOF=0x200,SO='W',sdr=null,LY=null,sgrep=0;
const OPN={R:'leer',W:'escribir',X:'ejecutar'},PM={Readonly:'R',Execonly:'X',Readwrite:'RW'};
const hx=(n,w)=>'0x'+n.toString(16).toUpperCase().padStart(w,'0').replace(/\B(?=([0-9A-F]{4})+$)/g,' ');
function sgo(){const ex=SG<SN,q=ex?SD[SG]:null,lim=ex?q[1]:0;
if(ex)SOF=Math.max(0,Math.min(lim,SOF));
const o=SOF,inb=ex&&o<lim,al=ex&&PM[q[2]].includes(SO),ok=inb&&al;
g('sgbs').textContent=hx(SG,4);g('sgbo').textContent=ex?hx(o,4)+' = '+o:'—';
g('sgtb').querySelectorAll('tr').forEach(r=>r.classList.toggle('sgsel',+r.dataset.sg===SG));
g('sgops').querySelectorAll('button').forEach(b=>b.classList.toggle('sgon',b.dataset.so===SO));
const I=b=>'<span style="color:var(--'+(b?'tls':'rds')+')">'+(b?'✓':'✗')+'</span> ';
let h='';
if(ex){h=I(inb)+'El desplazamiento '+hx(o,4)+(inb?' es menor que':' no es menor que')+' el límite '+hx(lim,4);
h+='<br>'+I(al)+(al?'Se permite ':'No se permite ')+OPN[SO]+' en este segmento ('+q[2]+')'}
else h=I(false)+'El segmento '+hx(SG,4)+' no está en la tabla';
const r=[];if(!ex)r.push('el segmento no existe');else{if(!inb)r.push('desplazamiento fuera del límite');if(!al)r.push('permiso denegado')}
h+='<br><span style="font-weight:500;color:var(--'+(ok?'tlt':'rdt')+')">'+(ok?'Dirección física = '+hx(q[0],8)+' + '+hx(o,4)+' = '+hx(q[0]+o,8):'Falla de segmentación: '+r.join(' y '))+'</span>';
g('sgst').innerHTML=h;
const nv=SN+1,ord=[...SD.keys()].sort((a,b)=>SD[a][0]-SD[b][0]),vy=i=>24+i*(BT+GV),py={};
ord.forEach((i,j)=>{py[i]=24+j*(BT+GP)});
const vb=24+Math.max(nv*BT+(nv-1)*GV,SN*BT+(SN-1)*GP)+26;LY={vy,py,vb};
const sv=g('sgmp');sv.setAttribute('viewBox','0 0 300 '+vb);sv.setAttribute('aria-valuenow',ex?o:0);sv.setAttribute('aria-valuemax',lim);
const yr=ex?(o<lim?(lim>1?o/(lim-1)*(B-Z):0):B):0;
let m='<defs><marker id="sgar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M2 1L8 5L2 9" fill="none" stroke="var(--mut)" stroke-width="1.5"/></marker></defs>'+tx('sh',60,12,'Espacio virtual')+tx('sh',240,12,'Memoria física');
const blk=(x,y,i,c)=>{const se=i===SG,t=SD[i];return '<g data-b="'+i+'" data-c="'+c+'" style="cursor:ns-resize;touch-action:none"><rect class="'+(se?'sp':'ff')+'" x="'+x+'" y="'+y+'" width="100" height="'+B+'" rx="3"/><rect class="fr" x="'+x+'" y="'+(y+B)+'" width="100" height="'+Z+'"/>'+tx(se?'shp':'sh',x+50,y+11,'Segmento '+i)+tx(se?'ssp':'ss',x+50,y+25,c==='v'?'límite '+hx(t[1],4):'base '+hx(t[0],8))+'</g>'};
SD.forEach((t,i)=>{m+=blk(10,vy(i),i,'v')+blk(190,py[i],i,'p')});
const s5=SG===SN;
m+='<g data-b="'+SN+'" data-c="v" style="cursor:pointer"><rect x="10" y="'+vy(SN)+'" width="100" height="'+B+'" rx="3" style="fill:'+(s5?'var(--pvf)':'none')+';stroke:'+(s5?'var(--pvs)':'var(--mut)')+';stroke-width:'+(s5?1:.8)+';stroke-dasharray:4 3"/>'+tx(s5?'shp':'sh',60,vy(SN)+11,'Segmento '+SN)+tx(s5?'ssp':'ss',60,vy(SN)+25,'sin definir')+'</g>';
ord.forEach((a,j)=>{const b=ord[j+1];if(b!==undefined&&SD[b][0]!==SD[a][0]+SD[a][1])m+=tx('ss',240,py[a]+BT+GP/2,'···')});
if(ex){const c=inb?'var(--tls)':'var(--rds)',yv=vy(SG)+yr,yp=py[SG]+yr;
m+='<rect x="10" y="'+yv+'" width="100" height="'+Z+'" fill="'+c+'" pointer-events="none"/><rect x="190" y="'+yp+'" width="100" height="'+Z+'" fill="'+c+'" pointer-events="none"/>';
if(ok)m+='<path d="M112 '+(yv+Z/2)+'C150 '+(yv+Z/2)+' 150 '+(yp+Z/2)+' 188 '+(yp+Z/2)+'" fill="none" stroke="var(--mut)" stroke-width="1.5" marker-end="url(#sgar)" pointer-events="none"/>'}
m+='<rect class="fr" x="10" y="'+(vb-18)+'" width="12" height="12"/>'+tx('ss',28,vb-12,'fuera del límite','start');
sv.innerHTML=m}
const sgsv=g('sgmp');
function sgoff(e){const r=sgsv.getBoundingClientRect(),Y=(e.clientY-r.top)*LY.vb/r.height,i=sdr.i,top=sdr.c==='v'?LY.vy(i):LY.py[i],rel=Y-top,lim=SD[i][1];
let o;if(rel<=B){const t=rel-Z/2;if(t<=2)o=0;else if(t>=B-Z-2)o=lim-1;else o=Math.round(t/(B-Z)*(lim-1))}else o=lim;
SOF=Math.max(0,Math.min(lim,o))}
g('sgtb').innerHTML=SD.map((x,i)=>'<tr tabindex="0" data-sg="'+i+'"><td>'+i+'</td><td>'+hx(x[0],8)+'</td><td>'+hx(x[1],4)+'</td><td>'+x[2]+'</td></tr>').join('');
g('sgops').innerHTML=['R','W','X'].map(k=>'<button class="t3btn" data-so="'+k+'">'+OPN[k][0].toUpperCase()+OPN[k].slice(1)+'</button>').join('');
g('sgops').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;SO=b.dataset.so;sgo()});
g('sgtb').addEventListener('click',e=>{const t=e.target.closest('tr[data-sg]');if(!t)return;SG=+t.dataset.sg;sgo()});
g('sgtb').addEventListener('keydown',e=>{const t=e.target.closest('tr[data-sg]');if(!t||(e.key!=='Enter'&&e.key!==' '))return;e.preventDefault();SG=+t.dataset.sg;sgo()});
sgsv.addEventListener('pointerdown',e=>{const t=e.target.closest('[data-b]');if(!t)return;SG=+t.dataset.b;if(SG>=SN){sgo();return}sdr={i:SG,c:t.dataset.c};sgsv.setPointerCapture(e.pointerId);sgoff(e);sgo();e.preventDefault()});
sgsv.addEventListener('pointermove',e=>{if(!sdr)return;sgoff(e);sgo()});
const sgend=()=>{sdr=null};sgsv.addEventListener('pointerup',sgend);sgsv.addEventListener('pointercancel',sgend);
sgsv.addEventListener('keydown',e=>{if(SG>=SN)return;const lim=SD[SG][1],k={PageUp:-256,PageDown:256}[e.key];if(e.key==='Home')SOF=0;else if(e.key==='End')SOF=lim;else if(k===undefined)return;else SOF=Math.max(0,Math.min(lim,SOF+k));e.preventDefault();sgo()});
const sgkd=e=>{const bx=g('sgbox');if(!bx||bx.hidden||SG>=SN)return;if(e.key!=='ArrowUp'&&e.key!=='ArrowDown')return;if(e.altKey||e.ctrlKey||e.metaKey)return;if(e.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;
if(!e.repeat)sgrep=0;else sgrep++;const ac=sgrep<5?1:sgrep<12?4:sgrep<20?16:sgrep<30?64:sgrep<45?256:1024;SOF=Math.max(0,Math.min(SD[SG][1],SOF+(e.key==='ArrowDown'?1:-1)*(e.shiftKey?16:1)*ac));e.preventDefault();sgo()};
if(window.sgkd)document.removeEventListener('keydown',window.sgkd);window.sgkd=sgkd;document.addEventListener('keydown',sgkd);
sgo();
}});
