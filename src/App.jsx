import {useEffect} from 'react';import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import Lenis from 'lenis';
import Hero from './Hero.jsx';import Door from './Door.jsx';import Work from './Work.jsx';import Projects from './Projects.jsx';import Skills from './Skills.jsx';import Journey from './Journey.jsx';import Contact from './Contact.jsx';
import {me} from './data.js';
gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});if('scrollRestoration' in history)history.scrollRestoration='manual';
export default function App(){
 useEffect(()=>{const l=new Lenis();l.on('scroll',ScrollTrigger.update);
  const t=s=>l.raf(s*1000);gsap.ticker.add(t);gsap.ticker.lagSmoothing(0);window.__lenis=l;
  // each new section rises over the previous one, which sinks back and darkens
  const secs=gsap.utils.toArray('main > section');
  secs.slice(0,-1).forEach((s,i)=>gsap.to(s,{scale:.93,filter:'brightness(.45)',ease:'none',scrollTrigger:{trigger:secs[i+1],start:secs[i+1].id==='about'?'top 126%':'top bottom',end:secs[i+1].id==='about'?'top 0%':'top 25%',scrub:true}}));
  const rf=()=>ScrollTrigger.refresh();addEventListener('load',rf);document.fonts?.ready.then(rf);
  return()=>{removeEventListener('load',rf);gsap.ticker.remove(t);l.destroy();};},[]);
 const go=id=>e=>{e.preventDefault();window.__lenis?.scrollTo('#'+id);};
 return <>
  <header className="bar"><a href="#top" className="mark" onClick={go('top')}>{me.first}<i/></a>
   <nav>{['about','work','projects','skills','journey','contact'].map(i=><a key={i} href={'#'+i} onClick={go(i)}>{i}</a>)}</nav>
   <a className="resume" href={me.github} target="_blank" rel="noreferrer">GitHub ↗</a></header>
  <main><Hero/><Door/><Work/><Projects/><Skills/><Journey/><Contact/></main></>;
}