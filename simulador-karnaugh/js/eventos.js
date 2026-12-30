document.querySelector('main').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const {m,g,k}=b.dataset;
  if(g!==undefined){F.forEach((v,i)=>F[i]=PUERTAS[g](i));render();$('es').querySelector('[data-g="'+g+'"]').focus();return}
  if(k){
    if(k==='n'){n=7-n;F=ST[n]}
    if(k==='dos')dos=!dos;
    if(k==='ver')ver=!ver;
    if(k==='libre'){libre=!libre;if(!libre){ang=Math.min(((ang%360)+360)%360,270);$('y').value=ang}}
    render();$('op').querySelector('[data-k="'+k+'"]').focus();return;
  }
  const id=b.closest('table,.d').id;
  F[m]^=1;render();
  const s='[data-m="'+m+'"]';
  ($(id).querySelector(s)||$(id==='km'?'km0':'km').querySelector(s)).focus();
};
const dentro=(p,px,py)=>p.reduce((d,a,i)=>{const b=p[(i+1)%p.length];return (a[1]>py)!==(b[1]>py)&&px<a[0]+(py-a[1])/(b[1]-a[1])*(b[0]-a[0])?!d:d},false);
let ini=null,movido=false;
cv.onpointerdown=e=>{movido=false;if(libre){ini={x:e.clientX,a:ang};cv.setPointerCapture(e.pointerId)}};
cv.onpointermove=e=>{if(!ini)return;const d=e.clientX-ini.x;if(Math.abs(d)>4)movido=true;if(movido){ang=ini.a+d;draw()}};
cv.onpointerup=cv.onpointercancel=()=>{ini=null};
cv.onclick=e=>{
  if(movido)return;
  const r=cv.getBoundingClientRect(),px=(e.clientX-r.left)*230/r.width,py=(e.clientY-r.top)*175/r.height;
  for(let i=hit.length-1;i>=0;i--)if(hit[i].p&&dentro(hit[i].p,px,py)){F[hit[i].m]^=1;render();return}
};
$('y').oninput=()=>{ang=+$('y').value;draw()};
$('w').oninput=draw;
render();
