// Utilidades compartidas por todas las herramientas
const g=id=>document.getElementById(id);
// Texto SVG centrado en (x, y); `a` permite anclarlo a 'start' o 'end'
const tx=(c,x,y,t,a)=>'<text class="'+c+'" x="'+x+'" y="'+y+'" text-anchor="'+(a||'middle')+'" dominant-baseline="central">'+t+'</text>';
