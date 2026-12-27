// Tabla de 4 páginas y memoria de 8 frames; la línea de desplazamiento se arrastra por la memoria
registrarHerramienta({
nombre:'Traductor de direcciones',
html:`<section class="t3"><h2>Traductor de direcciones</h2>
<div class="t3sc"><svg id="tsv" width="100%" viewBox="0 0 680 410" role="group" aria-label="Traductor de direcciones"><title>Tabla de páginas y memoria física</title><desc>Tabla de 4 páginas que apuntan a frames de una memoria de 8 frames. Una línea arrastrable sobre la memoria marca la dirección física; si cae en un frame que contiene una página, también se muestra la dirección lógica.</desc><defs><marker id="ah2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M2 1L8 5L2 9" fill="none" stroke="var(--pvs)" stroke-width="1.5"/></marker></defs><text class="sh" x="20" y="24">Tabla de páginas</text><text class="sh" x="420" y="24">Memoria física: 8 frames</text><rect class="tbh" x="20" y="40" width="90" height="20"/><rect class="tbh" x="110" y="40" width="140" height="20"/><text class="ss" x="65" y="50" text-anchor="middle" dominant-baseline="central">Página</text><text class="ss" x="180" y="50" text-anchor="middle" dominant-baseline="central">Frame</text><g id="tdyn"></g><g id="tln" data-ln="1" tabindex="0" role="slider" aria-label="Dirección física: posición dentro de la memoria" aria-valuemin="0" aria-valuemax="8191" aria-valuenow="3372" style="cursor:ns-resize;touch-action:none"><rect x="416" y="-12" width="156" height="24" fill="transparent"/><line x1="420" y1="0" x2="566" y2="0" stroke="var(--warn)" stroke-width="2"/><rect class="grip" x="556" y="-6" width="12" height="12" rx="3"/><text id="tlt" class="so" x="574" y="0" dominant-baseline="central"></text></g></svg></div></section>`,
init(){
const M=[3,6,1,4],S={a:3*1024+300,p:null},D={a:0,b:0},FH=44,MT=40,PT=60,PH=44,VH=410,fy=k=>MT+k*FH,ry=r=>PT+r*PH+PH/2,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;let raf=0,drg=false;
const fr=()=>Math.floor(S.a/1024),sel=()=>M.indexOf(fr()),lny=()=>MT+S.a/8192*(8*FH);
const tg=()=>{const r=sel();return r<0?null:{a:ry(r),b:fy(M[r])+FH/2}};
function sln(){const l=g('tln');if(!l)return;l.setAttribute('transform','translate(0,'+lny()+')');l.setAttribute('aria-valuenow',S.a);g('tlt').textContent='+'+(S.a%1024)+' bytes'}
function dr(){const el=g('tdyn');if(!el)return;
const f=fr(),o=S.a%1024,r0=sel(),ps=S.p,inv={};M.forEach((fm,pg)=>{inv[fm]=pg});let h='';
for(let r=0;r<4;r++)h+='<path class="sfa" d="M250 '+ry(r)+'C335 '+ry(r)+' 335 '+(fy(M[r])+FH/2)+' 420 '+(fy(M[r])+FH/2)+'"/>';
for(let r=0;r<4;r++){const c=r===ps?'tbs':'tb',y=PT+r*PH;
h+='<g data-pg="'+r+'" style="cursor:pointer"><rect class="'+c+'" x="20" y="'+y+'" width="90" height="'+PH+'"/><text class="sx" x="65" y="'+ry(r)+'" text-anchor="middle" dominant-baseline="central">'+r+'</text><rect class="'+c+'" x="110" y="'+y+'" width="140" height="'+PH+'"/><text class="sx" x="180" y="'+ry(r)+'" text-anchor="middle" dominant-baseline="central">'+M[r]+'</text></g>'}
for(let i=0;i<8;i++){const q=inv[i],s=q!==undefined&&q===ps,cy=fy(i)+FH/2;
h+='<g data-fr="'+i+'" style="cursor:'+(ps!==null&&i!==M[ps]?'pointer':'ns-resize')+';touch-action:none"><rect class="'+(s?'fs':q===undefined?'ff':'fo')+'" x="420" y="'+fy(i)+'" width="140" height="'+FH+'"/><text class="'+(s?'fts':'ss')+'" x="428" y="'+cy+'" dominant-baseline="central">'+i+'</text>'+(q===undefined?'':'<text class="'+(s?'fts':'ssp')+'" x="552" y="'+cy+'" text-anchor="end" dominant-baseline="central">P'+q+'</text>')+'</g>'}
h+=(ps!==null?'<rect class="tbo" x="20" y="'+(PT+ps*PH)+'" width="230" height="'+PH+'"/>':'')+'<rect class="fso" x="420" y="'+fy(f)+'" width="140" height="'+FH+'"/><rect class="mo" x="420" y="'+MT+'" width="140" height="'+(8*FH)+'"/>';
if(r0>=0)h+='<path class="ssel" d="M250 '+D.a+'C335 '+D.a+' 335 '+D.b+' 418 '+D.b+'" marker-end="url(#ah2)"/>';
const b2=(x,n)=>x.toString(2).padStart(n,'0'),on=r0>=0;
h+=tx('ss',20,262,'Dirección lógica: 12 bits','start');
if(on)h+='<rect class="sp" x="20" y="272" width="36" height="24" rx="4"/><rect class="st" x="60" y="272" width="108" height="24" rx="4"/>'+tx('sbp',38,284,b2(r0,2))+tx('sbt',114,284,b2(o,10))+tx('sx',176,284,'= '+(r0*1024+o),'start');
else h+='<rect class="ff" x="20" y="272" width="36" height="24" rx="4"/><rect class="ff" x="60" y="272" width="108" height="24" rx="4"/>'+tx('ss',38,284,'––')+tx('ss',114,284,'––––––––––')+tx('ss',176,284,'= —','start');
h+=tx('ss',20,314,'Dirección física: 13 bits','start')+'<rect class="sp" x="20" y="324" width="44" height="24" rx="4"/><rect class="st" x="68" y="324" width="108" height="24" rx="4"/>'+tx('sbp',42,336,b2(f,3))+tx('sbt',122,336,b2(o,10))+tx('sx',184,336,'= '+S.a,'start');
el.innerHTML=h}
function go(){const t=tg();if(!t){dr();raf=0;return}const k=rm?1:.3;D.a+=(t.a-D.a)*k;D.b+=(t.b-D.b)*k;
if(Math.abs(t.a-D.a)+Math.abs(t.b-D.b)<.4){D.a=t.a;D.b=t.b;dr();raf=0;return}
dr();raf=window.t3raf=requestAnimationFrame(go)}
function up(){sln();if(!raf)raf=window.t3raf=requestAnimationFrame(go)}
function mvto(r,nf){const of=M[r],dentro=fr()===of,o=S.a%1024,q=M.indexOf(nf);if(q>=0&&q!==r)M[q]=of;M[r]=nf;if(dentro)S.a=nf*1024+o;up()}
const tsv=g('tsv');
const tpy=e=>{const r=tsv.getBoundingClientRect();return(e.clientY-r.top)*VH/r.height};
function tset(e){S.a=Math.max(0,Math.min(8191,Math.round((tpy(e)-MT)/(8*FH)*8192)));up()}
tsv.addEventListener('pointerdown',e=>{const t=e.target.closest('[data-pg],[data-fr],[data-ln]');if(!t)return;
if(t.dataset.pg!==undefined){const r=+t.dataset.pg;S.p=S.p===r?null:r;up()}
else if(t.dataset.fr!==undefined&&S.p!==null&&+t.dataset.fr!==M[S.p])mvto(S.p,+t.dataset.fr);
else{drg=true;tsv.setPointerCapture(e.pointerId);tset(e);e.preventDefault()}});
tsv.addEventListener('pointermove',e=>{if(drg)tset(e)});
const tend=()=>{drg=false};tsv.addEventListener('pointerup',tend);tsv.addEventListener('pointercancel',tend);
tsv.addEventListener('keydown',e=>{if(!e.target.closest('[data-ln]'))return;const k={ArrowUp:-64,ArrowDown:64,PageUp:-1024,PageDown:1024}[e.key];
if(e.key==='Home')S.a=0;else if(e.key==='End')S.a=8191;else if(k===undefined)return;else S.a=Math.max(0,Math.min(8191,S.a+k));e.preventDefault();up()});
Object.assign(D,tg());sln();dr();
}});
