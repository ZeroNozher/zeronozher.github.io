function draw(){
  const x=cv.getContext('2d'),a=ang*Math.PI/180,w0=$('w').value*Math.PI/180,t=.8,Q=Math.PI/2,R=RG(),H=2*Math.PI/R.length,N=6,M=n===4?6:12,q=[],lab=[];
  const rot=(p,y,z)=>{const X=p*Math.cos(a)-z*Math.sin(a),Z=p*Math.sin(a)+z*Math.cos(a);return[X,y*Math.cos(t)-Z*Math.sin(t),y*Math.sin(t)+Z*Math.cos(t)]};
  const S=(u,v,r=.9)=>{const s=2+r*Math.cos(v),p=rot(s*Math.cos(u),r*Math.sin(v),s*Math.sin(u));return[115+35*p[0],87-35*p[1],p[2]]};
  R.forEach((r,i)=>G.forEach((c,j)=>{
    const m=r*4+c,V=k=>(i+k/M)*H+w0;
    for(let k=0;k<N;k++)for(let l=0;l<M;l++){
      const U=k=>(j+k/N)*Q,p=[S(U(k),V(l)),S(U(k+1),V(l)),S(U(k+1),V(l+1)),S(U(k),V(l+1))];
      q.push({p,m,z:p[0][2]+p[1][2]+p[2][2]+p[3][2],e:[l==0,k==N-1,l==M-1,k==0]});
    }
    const u=(j+.5)*Q,v=V(M/2);
    if(rot(Math.cos(v)*Math.cos(u),Math.sin(v),Math.cos(v)*Math.sin(u))[2]>.35)lab.push([S(u,v),m]);
  }));
  if(ver)MARCOS.flat().forEach(o=>{
    const e=.07+o.nivel*.11,u0=o.cols[0]*Q+e,u1=(o.cols[0]+o.cols[1])*Q-e,v0=o.filas[0]*H+w0+e,v1=(o.filas[0]+o.filas[1])*H+w0-e;
    [[u0,v0,u1,v0],[u1,v0,u1,v1],[u1,v1,u0,v1],[u0,v1,u0,v0]].forEach(([a,b,c,d])=>{
      const s=Math.ceil((Math.abs(c-a)+Math.abs(d-b))/.2);
      for(let k=0;k<s;k++){const P=S(a+(c-a)*k/s,b+(d-b)*k/s,.93),P2=S(a+(c-a)*(k+1)/s,b+(d-b)*(k+1)/s,.93);q.push({s:[P,P2],col:o.col,z:2*(P[2]+P2[2])+.6})}
    });
  });
  x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,230,175);x.lineJoin=x.lineCap='round';
  q.sort((A,B)=>A.z-B.z).forEach(o=>{
    if(o.s){x.strokeStyle=o.col;x.lineWidth=2;x.beginPath();x.moveTo(o.s[0][0],o.s[0][1]);x.lineTo(o.s[1][0],o.s[1][1]);x.stroke();return}
    x.beginPath();o.p.forEach((p,k)=>k?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();
    x.fillStyle=x.strokeStyle=F[o.m]?'#9FE1CB':'#F8C4C4';x.lineWidth=1;x.fill();x.stroke();
    x.strokeStyle='#444';x.lineWidth=.7;
    o.e.forEach((e,k)=>{if(e){const A=o.p[k],B=o.p[(k+1)%4];x.beginPath();x.moveTo(A[0],A[1]);x.lineTo(B[0],B[1]);x.stroke()}});
  });
  hit=q;
  x.fillStyle='#04342C';x.font='11px system-ui,sans-serif';x.textAlign='center';
  lab.forEach(([p,m])=>x.fillText(bits(m),p[0],p[1]+3));
}
