// Un proceso de hasta 16 páginas contra una memoria de 8 frames
registrarHerramienta({
nombre:'Páginas contra frames',
html:`<section class="t3"><h2>Páginas contra frames</h2>
<div class="t3sc"><svg id="psv" width="100%" viewBox="0 0 680 312" role="img"><title>Proceso que crece contra una memoria de 8 frames</title><desc>Un proceso crece hasta 16 páginas. Las primeras 8 reciben un frame al azar y aparecen en la tabla de páginas; las demás se muestran en rojo porque no hay frames para ellas sin memoria virtual.</desc><foreignObject x="20" y="20" width="160" height="28"><input type="range" id="tn" min="0" max="16" step="1" value="0" aria-label="Páginas del proceso, de 0 a 16" style="width:100%;margin:0;accent-color:var(--acc)"></foreignObject><foreignObject x="20" y="56" width="170" height="30"><div><button type="button" id="tgo" class="t3btn">Crecer</button> <button type="button" id="trs" class="t3btn">Reiniciar</button></div></foreignObject><g id="pdyn"></g></svg></div></section>`,
init(){
let N=0,tm=0,pm=[0,1,2,3,4,5,6,7];
function shuf(){pm=[0,1,2,3,4,5,6,7];for(let i=7;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pm[i],pm[j]]=[pm[j],pm[i]]}}
shuf();
function dp(){const el=g('pdyn');if(!el)return;
const m=Math.min(N,8),x=N-m,inv={};for(let i=0;i<m;i++)inv[pm[i]]=i;
let h=tx('ss',20,12,'Páginas del proceso','start')+tx('sh',180,12,N,'end')+tx('sh',235,12,'Proceso')+tx('sh',345,12,'Tabla de páginas')+tx('sh',505,12,'Memoria: 8 frames');
h+='<rect class="tbh" x="290" y="22" width="50" height="16"/><rect class="tbh" x="340" y="22" width="60" height="16"/>'+tx('ss',315,30,'Página')+tx('ss',370,30,'Frame');
for(let r=0;r<8;r++){const y=40+r*16;h+='<rect class="tb" x="290" y="'+y+'" width="50" height="16"/><rect class="tb" x="340" y="'+y+'" width="60" height="16"/>'+tx('ss',315,y+8,r)+(r<m?tx('sx',370,y+8,pm[r]):'')}
for(let r=0;r<m;r++)h+='<path class="'+(r===m-1?'ssel':'sfa')+'" d="M400 '+(48+r*16)+'C425 '+(48+r*16)+' 425 '+(48+pm[r]*16)+' 450 '+(48+pm[r]*16)+'"/>';
for(let f=0;f<8;f++){const y=40+f*16,q=inv[f];h+='<rect class="'+(q!==undefined?'fo':'ff')+'" x="450" y="'+y+'" width="110" height="16"/>'+tx('ss',458,y+8,f,'start')+(q!==undefined?tx('ssp',552,y+8,'P'+q,'end'):'')}
h+='<rect class="mo" x="450" y="40" width="110" height="128"/>';
for(let i=0;i<N;i++){const y=40+i*16,r=i>=8;h+='<rect class="'+(r?'fr':'fo')+'" x="200" y="'+y+'" width="70" height="16"/>'+tx(r?'srt':'ssp',235,y+8,'P'+i)}
h+='<path class="lim" d="M200 168H566"/>'+tx('srt',568,168,'fin de la memoria','start');
if(x>0)h+=tx('srt',345,(168+40+N*16)/2,'sin frame');
h+=tx('ss',20,104,'Frames ocupados: '+m+' de 8','start');
if(x>0)h+=tx('srt',20,122,'Páginas sin frame: '+x,'start');
h+='<rect class="fo" x="20" y="142" width="14" height="14"/>'+tx('ss',42,149,'Página con frame','start')+'<rect class="fr" x="20" y="162" width="14" height="14"/>'+tx('ss',42,169,'Página sin frame','start');
el.innerHTML=h}
function stop(){clearInterval(tm);tm=0;const b=g('tgo');if(b)b.textContent='Crecer'}
g('tgo').addEventListener('click',()=>{if(tm){stop();return}if(N>=16){N=0;shuf()}g('tn').value=N;g('tgo').textContent='Pausar';tm=window.t3tm=setInterval(()=>{if(!g('tn')){clearInterval(tm);return}if(N>=16){stop();return}N++;g('tn').value=N;dp()},160);dp()});
g('trs').addEventListener('click',()=>{stop();N=0;shuf();g('tn').value=0;dp()});
g('tn').addEventListener('input',e=>{stop();N=+e.target.value;dp()});
dp();
}});
