import {useState,useEffect} from 'react';import {me} from './data.js';
export default function Contact(){
 const [toast,setToast]=useState(false),[t,setT]=useState('');
 useEffect(()=>{const f=()=>setT(new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Colombo'}));f();const i=setInterval(f,1000);return()=>clearInterval(i);},[]);
 const copy=async()=>{try{await navigator.clipboard.writeText(me.email);}catch{}setToast(true);setTimeout(()=>setToast(false),1800);};
 return <section id="contact" className="contact"><p className="label">Contact</p><h2>Have an idea? <em>Let's build it calmly.</em></h2>
  <button className="pill email" onClick={copy}>{me.email}<b>⧉</b></button>
  <p className="links"><a href={me.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></p>
  <p className="sig big-sig">{me.name}</p>
  <footer><span>© {new Date().getFullYear()} {me.name}</span><span>Sri Lanka {t}</span><a href="#top" onClick={e=>{e.preventDefault();window.__lenis?.scrollTo(0);}}>Back to top ↑</a></footer>
  <div className={'toast'+(toast?' on':'')}>Email copied</div></section>;
}
