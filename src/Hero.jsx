import {useEffect,useRef} from 'react';import * as THREE from 'three';import gsap from 'gsap';
import {me,projects} from './data.js';import portrait from './assets/portrait.jpeg';
export default function Hero(){
 const cv=useRef(),root=useRef();
 useEffect(()=>{
  const r=cv.current,w=()=>r.clientWidth,h=()=>r.clientHeight;
  const ren=new THREE.WebGLRenderer({canvas:r,alpha:true,antialias:true});ren.setPixelRatio(Math.min(devicePixelRatio,matchMedia('(max-width:800px)').matches?1.5:2));
  const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(70,1,.1,100),ring=new THREE.Group();sc.add(ring);
  const ld=new THREE.TextureLoader(),N=8,R=7,T=[];
  for(let i=0;i<N;i++){const a=i/N*Math.PI*2,tex=ld.load(projects[i%3].img);tex.colorSpace=THREE.SRGBColorSpace;tex.repeat.set(.86,.86);T.push(tex);
   const m=new THREE.Mesh(new THREE.PlaneGeometry(4.6,2.9),new THREE.MeshBasicMaterial({map:tex,color:0xbbbbbb}));
   m.position.set(Math.sin(a)*R,0,-Math.cos(a)*R);m.lookAt(0,0,0);ring.add(m);}
  let lw=0;const size=()=>{if(w()===lw)return;lw=w();ren.setSize(w(),h(),false);cam.aspect=w()/h();cam.updateProjectionMatrix();};size();addEventListener('resize',size);
  let on=true,raf;const io=new IntersectionObserver(([e])=>on=e.isIntersecting);io.observe(r);
  const loop=()=>{raf=requestAnimationFrame(loop);if(!on)return;ring.rotation.y+=.0018;const q=performance.now()/1000;T.forEach((x,i)=>x.offset.set(.07+Math.sin(q*.35+i)*.065,.07+Math.cos(q*.3+i*1.7)*.065));ren.render(sc,cam);};loop();
  const c=gsap.context(()=>{gsap.from('.t-line span',{yPercent:110,duration:1.1,stagger:.12,ease:'power4.out',delay:.2});
   gsap.from('.fade',{opacity:0,y:20,duration:1,stagger:.15,delay:.7});},root);
  return()=>{cancelAnimationFrame(raf);removeEventListener('resize',size);io.disconnect();ren.dispose();c.revert();};},[]);
 return <section id="top" className="hero" ref={root}>
  <canvas ref={cv} className="ring"/><div className="shade"/>
  <img className="portrait" src={portrait} alt={me.name}/>
  <div className="hero-copy"><p className="mono fade">Hi, I'm {me.first}</p>
   <h1>{me.role.map(l=><span className="t-line" key={l}><span>{l}</span></span>)}</h1>
   <a className="pill fade" href="#projects" onClick={e=>{e.preventDefault();window.__lenis?.scrollTo('#projects');}}>See my work<b>↓</b></a></div>
  <p className="quote fade">Database-driven apps, <em>built with care</em> for <em>real problems</em>.<span className="sig">{me.name}</span></p>
 </section>;
}