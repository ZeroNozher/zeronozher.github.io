// Bits de dirección lógica y física, y tamaños de páginas y marcos (bloques arrastrables)
registrarHerramienta({
nombre:'Anatomía de las direcciones',
html:`<section class="t3"><h2>Anatomía de las direcciones</h2>
<div class="t3sc"><svg id="asv" width="100%" viewBox="0 0 680 312" role="group" aria-label="Anatomía de las direcciones"><title>Bits, páginas, marcos y tamaños de las direcciones</title><desc>Mitad izquierda: dirección lógica, con un bloque de bits de página y otro de desplazamiento. Mitad derecha: dirección física, con un bloque de bits de marco y el mismo desplazamiento. Los bordes de los bloques se arrastran para cambiar la cantidad de bits, y debajo hay un cuadro con las cantidades y los tamaños.</desc><g id="adyn"></g></svg></div></section>`,
init(){
let A1=4,A2=6,A3=5;
function an(){const el=g('adyn');if(!el)return;
const cw=18,p2=e=>Math.pow(2,e);
const sq=(e,r)=>'<tspan dy="-5" font-size="9">'+e+'</tspan><tspan dy="5">'+r+'</tspan>';
const fm=e=>{const u=['bytes','KiB','MiB','GiB'],k=Math.min(3,Math.floor(e/10));return p2(e-10*k)+' '+u[k]};
function pn(cx,t,n,m,k,hp,ho){const T=n+m,x0=cx-n*cw,x1=cx+m*cw,w=k?'páginas':'marcos',nm=k?'p':'m',mem=k?'lógica':'física',L=cx-150;
let s=tx('sh',cx,22,t+': '+T+' bits');
s+='<rect class="sp" x="'+x0+'" y="36" width="'+n*cw+'" height="30" rx="4"/><rect class="st" x="'+cx+'" y="36" width="'+m*cw+'" height="30" rx="4"/>';
let d='';for(let i=1;i<T;i++)if(i!==n)d+='M'+(x0+i*cw)+' 60v6';
s+='<path d="'+d+'" stroke="var(--mut)" stroke-width=".5" fill="none"/>';
s+=tx('shp',x0+n*cw/2,51,nm)+tx('sht',cx+m*cw/2,51,'d')+tx('shp',Math.min(x0+n*cw/2,cx-4-(n+' bits').length*3.5),82,n+' bits')+tx('sht',Math.max(cx+m*cw/2,cx+4+(m+' bits').length*3.5),82,m+' bits');
const hd=(id,x,lab,v)=>'<g data-h="'+id+'" tabindex="0" role="slider" aria-label="'+lab+'" aria-valuemin="1" aria-valuemax="8" aria-valuenow="'+v+'" style="cursor:ew-resize;touch-action:none"><rect x="'+(x-9)+'" y="36" width="18" height="30" fill="transparent"/><rect class="grip" x="'+(x-4)+'" y="44" width="8" height="14" rx="3"/></g>';
s+=hd(hp,x0,'Bits de '+(k?'página':'marco'),n)+hd(ho,x1,'Bits de desplazamiento',m);
const R=(y,h,ls)=>'<rect class="tb" x="'+L+'" y="'+y+'" width="300" height="'+h+'"/>'+ls.map((l,i)=>tx(l[0],cx,y+14+i*17,l[1])).join('');
s+=R(96,62,[['ss','Tamaño de la memoria '+mem],['sf2','2'+sq('('+nm+'+d)','&#160;bytes = 2')+sq(T,'&#160;bytes = '+fm(T))],['ss','Alternativa: '+fm(m)+' × '+p2(n)]]);
s+=R(162,46,[['ss',n+' bits para direccionar '+w],['sf2','2'+sq(nm,'&#160;= 2')+sq(n,'&#160;= '+p2(n)+' '+w)]]);
s+=R(212,46,[['ss',m+' bits para direccionar el desplazamiento'],['sf2','Tamaño de las '+w+': 2'+sq('d','&#160;= 2')+sq(m,'&#160;= '+p2(m)+' bytes')]]);
return s}
let h='<line x1="340" y1="10" x2="340" y2="262" stroke="var(--line)"/>';
h+=pn(170,'Dirección lógica',A1,A3,1,'p','o1')+pn(510,'Dirección física',A2,A3,0,'f','o2');
const ok=A1<=A2;
h+=tx('ss',340,282,(ok?'El espacio lógico ('+fm(A1+A3)+') cabe en la memoria física ('+fm(A2+A3)+').':'El espacio lógico ('+fm(A1+A3)+') supera a la memoria física ('+fm(A2+A3)+'): haría falta memoria virtual.'))+tx('ss',340,300,'El desplazamiento es el mismo en ambas: páginas y marcos miden lo mismo.');
if(!ok)h=h.replace('class="ss" x="340" y="282"','class="srt" x="340" y="282"');
el.innerHTML=h}
const asv=g('asv');let adg=null;
const apx=e=>{const r=asv.getBoundingClientRect();return(e.clientX-r.left)*680/r.width};
function aset(id,v){v=Math.max(1,Math.min(8,v));if(id==='p')A1=v;else if(id==='f')A2=v;else A3=v;an()}
asv.addEventListener('pointerdown',e=>{const t=e.target.closest('[data-h]');if(!t)return;adg=t.dataset.h;asv.setPointerCapture(e.pointerId);e.preventDefault()});
asv.addEventListener('pointermove',e=>{if(!adg)return;const x=apx(e),cx=(adg==='p'||adg==='o1')?170:510;aset(adg,Math.round((adg==='p'||adg==='f')?(cx-x)/18:(x-cx)/18))});
const aend=()=>{adg=null};asv.addEventListener('pointerup',aend);asv.addEventListener('pointercancel',aend);
asv.addEventListener('keydown',e=>{const t=e.target.closest('[data-h]');if(!t||!/^Arrow/.test(e.key))return;const id=t.dataset.h,izq=id==='p'||id==='f',cur=id==='p'?A1:id==='f'?A2:A3,dir=(e.key==='ArrowRight'||e.key==='ArrowUp')?1:-1;aset(id,cur+(izq?-dir:dir));const nn=asv.querySelector('[data-h="'+id+'"]');if(nn)nn.focus();e.preventDefault()});
an();
}});
