// Criterio de agrupamiento de la cátedra
function grupos(b){
  const imp=[];
  for(let k=0;k<F.length;k++)for(let v=0;v<F.length;v++){
    if((v&k)!==v)continue;
    const c=[...F.keys()].filter(m=>(m&k)===v);
    if(c.every(m=>F[m]===b))imp.push({k,v,c,n:unos(k)});
  }
  const primos=imp.filter(a=>!imp.some(o=>o!==a&&a.c.every(m=>o.c.includes(m))));
  let mejor=[],costo=Infinity;
  (function buscar(sel,cub,l){
    const total=sel.length*100+l;
    if(total>=costo)return;
    const falta=F.findIndex((x,i)=>x===b&&!cub.has(i));
    if(falta<0){mejor=sel;costo=total;return}
    primos.filter(p=>p.c.includes(falta)).forEach(p=>buscar([...sel,p],new Set([...cub,...p.c]),l+p.n));
  })([],new Set(),0);
  return mejor;
}
function termino(g,b){
  const l=[...Array(n).keys()].filter(i=>g.k&(1<<(n-1-i))).map(i=>lit(g.v&(1<<(n-1-i))?'1':'0',i,b?'0':'1'));
  if(!l.length)return String(b);
  return b?l.join(' · '):'('+l.join(' + ')+')';
}
const tramo=(v,len)=>{const s=new Set(v);return s.size===len?[0,len]:[[...s].find(i=>!s.has((i+len-1)%len)),s.size]};
const MARCOS=[[],[]];
function marcos(b,desde){
  const res=[];
  grupos(b).forEach((g,q)=>{
    let nivel=0;
    while(res.some(o=>o.nivel===nivel&&o.g.c.some(m=>g.c.includes(m))))nivel++;
    res.push({g,nivel,col:COL[(q+desde)%8],filas:tramo(g.c.map(m=>G[m>>2]),RG().length),cols:tramo(g.c.map(m=>G[m&3]),4)});
  });
  return MARCOS[b]=res;
}
