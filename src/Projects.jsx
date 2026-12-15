import {useEffect,useRef,useState} from 'react';import gsap from 'gsap';import {projects,me} from './data.js';
const CAP=['The idea','What I built','Built with'];
export default function Projects(){
 const r=useRef(),tlr=useRef(),[idx,setIdx]=useState(0),N=projects.length,D=N*4-1;
 useEffect(()=>{const c=gsap.context(()=>{
  const S=gsap.utils.toArray('.stage');
  S.forEach((s,k)=>{gsap.set(s.querySelectorAll('.beat'),{autoAlpha:0});gsap.set(s.querySelector('.beat'),{autoAlpha:1});
   gsap.set(s.querySelectorAll('.dot'),{width:8,backgroundColor:'#555'});gsap.set(s.querySelector('.dot'),{width:28,backgroundColor:'#84afe5'});
   gsap.set(s.querySelector('.win img'),{filter:'blur(10px) grayscale(1)'});gsap.set(s.querySelector('.glow'),{opacity:.2});
   if(k)gsap.set(s,{autoAlpha:0,y:80,rotateX:-12});});
  const tl=tlr.current=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:r.current,start:'top top',end:'+=420%',pin:true,scrub:.6,onUpdate:s=>setIdx(Math.min(N-1,Math.floor(s.progress*D/4)))}});
  S.forEach((s,k)=>{const T=k*4,b=s.querySelectorAll('.beat'),d=s.querySelectorAll('.dot');
   tl.to(s.querySelector('.win img'),{filter:'blur(0px) grayscale(0)',duration:1},T).to(s.querySelector('.glow'),{opacity:1,duration:1.5},T);
   [1,2].forEach(j=>{tl.to(b[j-1],{autoAlpha:0,y:-14,duration:.4},T+j).fromTo(b[j],{autoAlpha:0,y:14},{autoAlpha:1,y:0,duration:.4},T+j)
    .to(d[j-1],{width:8,backgroundColor:'#555',duration:.3},T+j).to(d[j],{width:28,backgroundColor:'#84afe5',duration:.3},T+j);});
   if(k<N-1)tl.to(s,{autoAlpha:0,y:-90,duration:1},T+3).to(S[k+1],{autoAlpha:1,y:0,rotateX:0,duration:1},T+3.2);});
 },r);return()=>c.revert();},[]);
 const jump=k=>{const st=tlr.current.scrollTrigger;window.__lenis?.scrollTo(st.start+(k*4/D)*(st.end-st.start));};
 return <section id="projects" className="projects" ref={r}>
  <div className="ptop"><p className="label">Core projects</p><span className="count">0{idx+1} / 0{N}</span></div>
  {projects.map(p=><article className="stage" key={p.name}>
   <div className="pc"><p className="kind">{p.kind}</p><h2 className="big">{p.name}</h2>
    <div className="beats">{[p.desc,p.role,p.stack].map((t,j)=><div className="beat" key={j}><p className="cap">{CAP[j]}</p><p className="story">{t}</p></div>)}</div>
    <div className="dots"><i className="dot"/><i className="dot"/><i className="dot"/></div>
    <a className="pill sm" href={me.github} target="_blank" rel="noreferrer">View on GitHub<b>↗</b></a></div>
   <div className="winwrap"><div className="glow"/><div className="win"><div className="chrome"><i/><i/><i/><span>{p.name.toLowerCase().replace(/ /g,'-')}.app</span></div><img src={p.img} alt={p.name}/></div></div>
  </article>)}
  <div className="tabs">{projects.map((p,k)=><button key={k} className={k===idx?'on':''} onClick={()=>jump(k)}><b>0{k+1}</b> {p.name}</button>)}</div>
 </section>;
}
