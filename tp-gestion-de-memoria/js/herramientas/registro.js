// Registro de herramientas: cada archivo de esta carpeta llama a registrarHerramienta()
// con { nombre, html, init }. El orden de los <script> en index.html es el orden de las subpestañas.
const HERRAMIENTAS=[];
function registrarHerramienta(h){HERRAMIENTAS.push(h)}
function tabsHerramientas(sel){return '<div class="tabs" role="tablist">'+HERRAMIENTAS.map((h,i)=>'<button role="tab" aria-selected="'+(i+1===sel)+'" data-t="'+(i+1)+'">'+h.nombre+'</button>').join('')+'</div>'}
function htmlHerramientas(){return HERRAMIENTAS.map(h=>h.html).join('')}
// Se llama cada vez que se dibuja la vista: frena animaciones previas y arranca cada herramienta
function iniciarHerramientas(){cancelAnimationFrame(window.t3raf);clearInterval(window.t3tm);HERRAMIENTAS.forEach(h=>h.init())}
