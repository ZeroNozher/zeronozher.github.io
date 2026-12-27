// Navegación entre vistas (el estado vive en el hash: #vista-eN-tN)
const VISTAS=[['v1','Por ejercicio'],['v2','A lo largo'],['v3','Herramientas']];
let v='v1',n=1,tl=1;
const byN=k=>E.find(e=>e.n===k);
function read(){const m=/^#(v[123])(?:-e(\d+))?(?:-t(\d+))?$/.exec(location.hash);v=m?m[1]:'v1';n=m&&m[2]&&byN(+m[2])?+m[2]:1;tl=m&&m[3]&&+m[3]>=1&&+m[3]<=HERRAMIENTAS.length?+m[3]:1}
function go(nv,nn){location.hash=nv+'-e'+nn+(nv==='v3'?'-t'+tl:'')}
function render(){
 read();
 document.getElementById('seg').innerHTML=VISTAS.map(([k,l])=>`<button aria-pressed="${k===v}" data-v="${k}">${l}</button>`).join('');
 const m=document.getElementById('m'),cur=byN(n);
 if(v==='v1')m.innerHTML=tabsEjercicios(n)+ex(cur)+navEjercicios(n);
 else if(v==='v3'){m.innerHTML=tabsHerramientas(tl)+htmlHerramientas();iniciarHerramientas();m.querySelectorAll('section.t3').forEach((s,i)=>{s.hidden=i!==tl-1})}
 else m.innerHTML=barraPlegado()+E.map(exL).join('');
 actualizarPlegado();const s=m.querySelector('.tabs [aria-selected=true],.pill [aria-selected=true]');if(s)s.parentNode.scrollLeft=s.offsetLeft-s.parentNode.clientWidth/2+s.offsetWidth/2;
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('button');if(!b)return;
 if(b.dataset.v){go(b.dataset.v,n);scrollTo(0,0)}
 else if(b.dataset.s){go(v,n+ +b.dataset.s);scrollTo(0,0)}
 else if(b.dataset.t){tl=+b.dataset.t;go(v,n)}
 else if(b.dataset.a){document.querySelectorAll('details.ex').forEach(d=>d.open=b.dataset.a==='1')}
 else if(b.dataset.k){go(v,+b.dataset.k)}
});
document.addEventListener('keydown',ev=>{if(v==='v1'&&(ev.key==='ArrowRight'||ev.key==='ArrowLeft')&&!ev.target.closest('input')){const k=n+(ev.key==='ArrowRight'?1:-1);if(byN(k))go(v,k)}});
addEventListener('hashchange',render);
render();
