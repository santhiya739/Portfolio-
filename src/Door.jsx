import {useEffect,useRef} from 'react';import gsap from 'gsap';import {me} from './data.js';import portrait from './assets/portrait.jpeg';
const stats=[[3,'Projects built'],[9,'Skills & tools'],[3,'Languages spoken'],[6,'Month internship goal']];
export default function Door(){
 const r=useRef();
 useEffect(()=>{const c=gsap.context(()=>{
  const sm=innerWidth<800,aw=sm?240:340,ah=sm?420:540,q=s=>r.current.querySelector(s);
  gsap.set('.arch',{xPercent:-50,yPercent:-50});gsap.set('.inside',{xPercent:-50,yPercent:-50,scale:.7});gsap.set('.door-text,.stat,.hint',{opacity:0});
  const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:r.current,start:'top top',end:'+=500%',pin:true,scrub:.6}});
  tl.to('.arch',{width:aw,height:ah,borderTopLeftRadius:aw/2,borderTopRightRadius:aw/2,borderBottomLeftRadius:14,borderBottomRightRadius:14,duration:1.3,ease:'power2.inOut'})
   .to('.why-in',{opacity:0,duration:.5},0).to('.door-text,.hint',{opacity:1,duration:.4},1)
   .to('.stat',{opacity:1,stagger:.12,duration:.4},1.1);
  stats.forEach(([n],i)=>{const o={v:0},el=q('.s'+i+' b');tl.to(o,{v:n,duration:1.2,onUpdate:()=>el.textContent=Math.round(o.v)},1.1);});
  tl.to({},{duration:.8})
   .to('.door-text,.hint,.stat',{opacity:0,duration:.4})
   .to('.leaf.l',{rotateY:-105,filter:'brightness(.35)',duration:1.3},'<').to('.leaf.r',{rotateY:105,filter:'brightness(.35)',duration:1.3},'<')
   .to('.inside',{scale:.85,duration:1.3},'<')
   .to('.arch',{width:'100%',height:'100%',borderRadius:0,duration:1.5,ease:'power2.in'})
   .to('.inside',{scale:1,duration:1.5},'<').to('.leaf',{autoAlpha:0,duration:.1},'<')
   .from('.inside .about-in > *',{opacity:0,y:30,stagger:.1,duration:.6},'-=.6')
   .to({},{duration:1.4});
 },r);return()=>c.revert();},[]);
 return <section id="about" className="door" ref={r}>
  <svg className="curve" viewBox="0 0 100 26" preserveAspectRatio="none"><path d="M0 26 Q50 -14 100 26Z" fill="#84afe5"/></svg>
  <div className="why-bg">WHY</div>
  <div className="stat s0"><b>0</b><span>{stats[0][1]}</span></div><div className="stat s1"><b>0</b><span>{stats[1][1]}</span></div>
  <div className="stat s2"><b>0</b><span>{stats[2][1]}</span></div><div className="stat s3"><b>0</b><span>{stats[3][1]}</span></div>
  <div className="arch">
   <div className="inside about"><div className="frame"><img src={portrait} alt={me.name}/></div>
    <div className="about-in"><p className="label">About me</p><h2>Code that solves <em>real problems</em>, one database at a time.</h2><p className="lead">{me.about}</p>
     <dl>{me.facts.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div></div>
   <div className="leaf l"/><div className="leaf r"/><div className="why-in">WHY</div>
   <div className="door-text"><p className="mono">Why me</p><h2>Code that earns <em>real results</em></h2><p>Three full-stack projects and an AI-powered final year platform.</p><span className="sig">{me.name}</span></div>
  </div><p className="hint mono">Scroll to open the door</p></section>;
}
