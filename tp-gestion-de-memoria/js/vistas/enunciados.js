// Vistas de enunciados: "Por ejercicio" y "A lo largo"
const ex=e=>`<article><h2 class="vh">Ejercicio ${e.n}</h2>${e.x?'<p><span class="chip">“NO HACER” en el TP</span></p>':''}${e.h}</article>`;
const exL=e=>`<details class="ex" open><summary><h2>Ejercicio ${e.n}${e.x?'<span class="chip">“NO HACER” en el TP</span>':''}</h2></summary><article>${e.h}</article></details>`;
function tabsEjercicios(sel){return `<div class="exbar"><span class="exlb">Ejercicio:</span><div class="pill" role="tablist">${E.map(e=>`<button role="tab" class="${e.x?'x':''}" ${e.x?'title="NO HACER"':''} aria-selected="${e.n===sel}" data-k="${e.n}">${e.n}</button>`).join('')}</div></div>`}
function navEjercicios(sel){return `<div class="pn"><button data-s="-1" ${sel===1?'disabled':''}>Anterior</button><button data-s="1" ${sel===E.length?'disabled':''}>Siguiente</button></div>`}
function barraPlegado(){return '<div class="tools"><button data-a="1">Desplegar todo</button><button data-a="0">Plegar todo</button></div>'}
// "Desplegar todo" / "Plegar todo" se inhabilitan cuando ya no tienen efecto
function actualizarPlegado(){const d=[...document.querySelectorAll('details.ex')],o=d.filter(x=>x.open).length,a=document.querySelector('.tools [data-a="1"]'),b=document.querySelector('.tools [data-a="0"]');if(a)a.disabled=o===d.length;if(b)b.disabled=o===0}
document.getElementById('m').addEventListener('toggle',actualizarPlegado,true);
