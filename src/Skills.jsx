import {useEffect,useRef} from 'react';import {skills} from './data.js';
const TONES=[['#0a0b0f','#fff'],['#84afe5','#0a0b0f'],['#fff','#0a0b0f'],['#4f88d8','#fff']];
export default function Skills(){
 const cv=useRef();
 useEffect(()=>{
  const c=cv.current,x=c.getContext('2d');let W,H,dpr=Math.min(devicePixelRatio,2);
  const items=skills.flatMap(([,l],g)=>l.map(n=>({n,g})));
  const size=()=>{W=c.clientWidth;H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);};size();addEventListener('resize',size);
  const rad=Math.sqrt(W*H*.5/items.length/Math.PI)*.9;
  const B=items.map((it,i)=>({...it,r:rad,x:W*(.2+.6*Math.random()),y:-rad*2*(i+1),vx:0,vy:0}));
  let on=false,drag=null,m={x:-999,y:-999,px:-999,py:-999},raf,acc=0,last=0;
  const io=new IntersectionObserver(([e])=>on=e.isIntersecting);io.observe(c);
  const pos=e=>{const b=c.getBoundingClientRect();return{x:e.clientX-b.left,y:e.clientY-b.top};};
  c.onpointermove=e=>{const p=pos(e);m.px=m.x;m.py=m.y;m.x=p.x;m.y=p.y;if(drag){drag.x=p.x;drag.y=p.y;drag.vx=(m.x-m.px)*.8;drag.vy=(m.y-m.py)*.8;}};
  c.onpointerdown=e=>{const p=pos(e);drag=B.find(b=>Math.hypot(b.x-p.x,b.y-p.y)<b.r)||null;if(drag)c.setPointerCapture(e.pointerId);};
  const rel=e=>{drag=null;if(e.pointerType!=='mouse'){m.x=m.y=-999;}};c.onpointerup=rel;c.onpointercancel=rel;
  // page scrolls normally over the canvas; only a touch that lands on a ball is captured for dragging
  const ts=e=>{const p=pos(e.touches[0]);if(B.some(b=>Math.hypot(b.x-p.x,b.y-p.y)<b.r))e.preventDefault();};c.addEventListener('touchstart',ts,{passive:false});
  const step=()=>{for(const b of B){if(b===drag)continue;b.vy+=.5;b.vx*=.995;b.x+=b.vx;b.y+=b.vy;
    if(b.x<b.r){b.x=b.r;b.vx*=-.6;}if(b.x>W-b.r){b.x=W-b.r;b.vx*=-.6;}if(b.y>H-b.r){b.y=H-b.r;b.vy*=-.5;b.vx*=.98;}
    const d=Math.hypot(b.x-m.x,b.y-m.y);if(d<b.r+20&&!drag){const s=(b.r+20-d)*.04;b.vx+=(b.x-m.x)/(d||1)*s*3;b.vy+=(b.y-m.y)/(d||1)*s*3;}}
   for(let k=0;k<6;k++)for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],b=B[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,o=a.r+b.r-d;
    if(o>0){const nx=dx/d,ny=dy/d;if(a!==drag){a.x-=nx*o/2;a.y-=ny*o/2;a.vx-=nx*o*.05;a.vy-=ny*o*.05;}if(b!==drag){b.x+=nx*o/2;b.y+=ny*o/2;b.vx+=nx*o*.05;b.vy+=ny*o*.05;}}}};
  const draw=()=>{x.clearRect(0,0,W,H);for(const b of B){const[bg,fg]=TONES[b.g%4];x.beginPath();x.arc(b.x,b.y,b.r,0,7);x.fillStyle=bg;x.fill();
    x.strokeStyle='rgba(10,11,15,.15)';x.stroke();x.fillStyle=fg;x.font='500 '+Math.max(12,b.r*.3)+'px "Inter Tight Variable",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(b.n,b.x,b.y);}};
  const loop=t=>{raf=requestAnimationFrame(loop);if(!on){last=t;return;}acc+=Math.min(t-last,100);last=t;while(acc>=1000/60){step();acc-=1000/60;}draw();};raf=requestAnimationFrame(loop);
  return()=>{cancelAnimationFrame(raf);removeEventListener('resize',size);io.disconnect();c.removeEventListener('touchstart',ts);};},[]);
 return <section id="skills" className="skills"><h2>The stack, <em>in your hands</em></h2><p className="mono">Push them around, or pick one up</p><canvas ref={cv}/></section>;
}