// b: 1 o 0 muestra solo ese valor; null muestra ambos
function mapa(b){
  const R=RG(),nr=R.length;
  return '<tr><th>'+(n===4?'AB \\ CD':'A \\ BC')+L.map(l=>'<th>'+l).join('')+'</tr>'+R.map((r,i)=>'<tr><th>'+(n===4?L[i]:i)+G.map((c,j)=>{
    const m=r*4+c,v=F[m];
    if(b!==null&&v!==b)return'<td>';
    const marcas=!ver?'':MARCOS[v].filter(o=>o.g.c.includes(m)).map(o=>{
      const lados=[i===o.filas[0],j===(o.cols[0]+o.cols[1]-1)%4,i===(o.filas[0]+o.filas[1]-1)%nr,j===o.cols[0]];
      return'<span class="gr" style="border-color:'+o.col+';inset:'+lados.map(l=>l?o.nivel*1.5+'px':'-1px').join(' ')+';border-width:'+lados.map(l=>l?'1.5px':'0').join(' ')+'"></span>';
    }).join('');
    return'<td class="'+(v?'on':'off')+'"><button class="f" data-m="'+m+'" aria-label="Cambiar '+bits(m)+', ahora '+v+'">'+v+'</button>'+marcas;
  }).join('')+'</tr>').join('');
}
const expr=b=>MARCOS[b].length?'S ='+MARCOS[b].map((o,q)=>'<div style="border-color:'+o.col+'">'+(q?(b?'+ ':'· '):'')+termino(o.g,b)+'</div>').join(''):'';
function list(id,v,fn,op,empty){
  const first=F.indexOf(v);
  $(id).innerHTML=F.map((x,m)=>'<div><span class="o">'+(x===v&&m!==first?op:'')+'</span>'+(x===v?fn(m):first<0&&m===0?empty:'')+'</div>').join('');
}
function render(){
  marcos(1,0);marcos(0,dos?0:MARCOS[1].length);
  $('tv').innerHTML='<tr>'+[...'ABCD'.slice(0,n)].map(c=>'<th>'+c).join('')+'<th>S</tr>'+F.map((v,m)=>'<tr>'+[...bits(m)].map(b=>'<td>'+b).join('')+'<td class="'+(v?'on':'off')+'"><button class="f" data-m="'+m+'" aria-label="S en '+bits(m)+': '+v+'">'+v+'</button></tr>').join('');
  $('km').innerHTML=mapa(dos?1:null);$('km0').innerHTML=dos?mapa(0):'';
  $('km0').style.display=dos?'':'none';$('ex').style.visibility=ver?'':'hidden';
  $('z1').innerHTML=expr(1);$('z0').innerHTML=expr(0);
  $('ar').innerHTML=F.map((v,m)=>'<div><button class="a" data-m="'+m+'" aria-label="Pasar '+bits(m)+' a '+(v?'maxitérminos':'minitérminos')+'">'+(v?'→':'←')+'</button></div>').join('');
  list('mi',1,mt,'+','0');list('ma',0,Mt,'·','1');
  $('es').innerHTML=['1','AND','OR','XOR','0','NAND','NOR','XNOR'].map(k=>'<button class="q'+(F.every((v,m)=>v===PUERTAS[k](m))?' sel':'')+'" data-g="'+k+'">'+k+'</button>').join('');
  $('op').innerHTML=[['n',n===4?'8 filas':'16 filas'],['dos',dos?'1 mapa':'2 mapas'],['ver',ver?'Sin grupos':'Con grupos'],['libre',libre?'Sliders':'Freestyle']].map(([k,t])=>'<button class="q tg" data-k="'+k+'">'+t+'</button>').join('');
  $('sy').style.display=libre?'none':'';$('sw').style.gridColumn=libre?'1 / -1':'';
  const w=$('w'),tope=n===4?270:180;w.max=tope;w.value=Math.min(+w.value,tope);cv.style.touchAction=libre?'none':'';cv.style.cursor=libre?'grab':'pointer';
  draw();
}
