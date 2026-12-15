import {useEffect,useRef,useState} from 'react';import gsap from 'gsap';import {projects} from './data.js';
export default function Work(){
 const r=useRef(),[i,setI]=useState(0),[lb,setLb]=useState(false),N=projects.length,p=projects[i];
 useEffect(()=>{const c=gsap.context(()=>{
  const cs=gsap.utils.toArray('.card');gsap.set(cs,{opacity:0});
  const tl=gsap.timeline({scrollTrigger:{trigger:r.current,start:'top top',end:'+=300%',pin:true,scrub:.6,onUpdate:s=>setI(Math.min(N-1,Math.floor(s.progress*N)))}});
  cs.forEach((el,k)=>{tl.fromTo(el,{x:'70vw',rotateY:-60,opacity:0},{x:0,rotateY:0,opacity:1,duration:1,ease:'power1.out'},k);
   if(k<N-1)tl.to(el,{x:'-70vw',rotateY:60,opacity:0,duration:1,ease:'power1.in'},k+1.2);});
  tl.to({},{duration:.4});},r);return()=>c.revert();},[]);
 return <section id="work" className="work" ref={r}>
  <div className="work-head"><p className="label">Selected work</p><p className="mono dimt">Now screening</p><b className="counter">0{i+1} / 0{N}</b></div>
  <div className="reel">{projects.map(x=><div className="card" key={x.name}><img src={x.img} alt={x.name}/></div>)}</div><div className="floor"/>
  <div className="cap"><div><p className="kind">{p.kind}</p><h3>{p.name}</h3><p className="dimt">{p.desc.split('. ')[0].replace(/\.$/,'')}.</p></div>
   <button className="pill sm" onClick={()=>setLb(true)}>Watch full screen<b>↗</b></button></div>
  {lb&&<div className="lb" onClick={()=>setLb(false)}><img src={p.img} alt={p.name}/></div>}
 </section>;
}
