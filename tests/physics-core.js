// Copied from index.html (Physics section). Re-copy if the physics changes.
const rad=d=>d*Math.PI/180;const WORLDS=[{g:9.81,air:1}];const $=()=>({value:0,checked:true});
// ---------- Physics ----------
function ideal(v0,deg,h0,g){
  const vx=v0*Math.cos(rad(deg)),vy=v0*Math.sin(rad(deg));
  const T=(vy+Math.sqrt(vy*vy+2*g*h0))/g,pts=[];
  for(let i=0;i<=200;i++){const t=T*i/200;pts.push({t,x:vx*t,y:Math.max(0,h0+vy*t-.5*g*t*t),vx,vy:vy-g*t});}
  return {range:vx*T,maxH:h0+vy*vy/(2*g),T,pts};
}
function numeric(v0,deg,h0,g,km,dt=.002){
  let x=0,y=h0,vx=v0*Math.cos(rad(deg)),vy=v0*Math.sin(rad(deg)),t=0,maxH=h0,n=0;
  const f=(a,b)=>{const s=Math.hypot(a,b);return[-km*s*a,-g-km*s*b];};
  const pts=[{t,x,y,vx,vy}];
  while(t<600){
    const [ax,ay]=f(vx,vy),[bx,by]=f(vx+.5*dt*ax,vy+.5*dt*ay),[cx,cy]=f(vx+.5*dt*bx,vy+.5*dt*by),[dx,dy]=f(vx+dt*cx,vy+dt*cy);
    const nvx=vx+dt/6*(ax+2*bx+2*cx+dx),nvy=vy+dt/6*(ay+2*by+2*cy+dy);
    const nx=x+dt*vx+dt*dt/6*(ax+bx+cx),ny=y+dt*vy+dt*dt/6*(ay+by+cy);
    if(ny<0){const r=y/(y-ny);x+=(nx-x)*r;t+=dt*r;pts.push({t,x,y:0,vx:nvx,vy:nvy});break;}
    x=nx;y=ny;vx=nvx;vy=nvy;t+=dt;maxH=Math.max(maxH,y);
    if(++n%10===0)pts.push({t,x,y,vx,vy});
  }
  return {range:x,maxH,T:t,pts};
}
function inputs(){
  const wi=+$('world').value,w=WORLDS[wi],km=+$('k').value;
  return {v0:+$('speed').value,deg:+$('angle').value,h0:+$('h0').value,wi,g:w.g,km,
          keff:$('dragOn').checked?km*w.air:0};
}
const compute=p=>({p,A:ideal(p.v0,p.deg,p.h0,p.g),B:p.keff>0?numeric(p.v0,p.deg,p.h0,p.g,p.keff):null});
const rangeAt=(p,a)=>p.keff>0?numeric(p.v0,a,p.h0,p.g,p.keff,.01).range:ideal(p.v0,a,p.h0,p.g).range;
function bestAngle(p){
  let angle=1,range=-1;
  for(let a=1;a<=89;a+=.5){const r=rangeAt(p,a);if(r>range){range=r;angle=a;}}
  return {angle,range};
}


module.exports={ideal,numeric,rangeAt,bestAngle};
