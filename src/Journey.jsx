import {useEffect,useRef,useState} from 'react';import gsap from 'gsap';
const steps=[['School','G.C.E. Ordinary Level','Sri Lanka','The first step: core school education.','O/L'],['School','G.C.E. Advanced Level','Sri Lanka','Where web and IT became the direction.','A/L'],
['Now','Higher National Diploma in IT','Trincomalee, Sri Lanka','Final year: built the Ayurveda Knowledge Platform solo.','HNDIT'],['What\u2019s next','6-month web development internship','Open to offers','Looking to apply Laravel, PHP and MySQL in a real team.','Next']];
const C=2*Math.PI*165;
export default function Journey(){
 const r=useRef(),[i,setI]=useState(0);
 useEffect(()=>{const c=gsap.context(()=>{
  gsap.set('.hand',{svgOrigin:'200 200'});
  const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:r.current,start:'top top',end:'+=300%',pin:true,scrub:.6,onUpdate:s=>setI(Math.round(s.progress*3))}});
  tl.to('.hand',{rotation:270,duration:3}).to('.arc',{strokeDashoffset:C*.25,duration:3},0);},r);return()=>c.revert();},[]);
 return <section id="journey" className="journey" ref={r}>
  <div className="dial"><svg viewBox="0 0 400 400"><circle cx="200" cy="200" r="165" fill="none" stroke="rgba(10,11,15,.18)" strokeWidth="6"/>
   <circle className="arc" cx="200" cy="200" r="165" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C} transform="rotate(-90 200 200)"/>
   {Array.from({length:60},(_,k)=><line key={k} x1="200" y1={k%15?24:14} x2="200" y2="34" stroke="#0a0b0f" strokeWidth={k%15?1:2.5} opacity={k%15?.35:.9} transform={`rotate(${k*6} 200 200)`}/>)}
   <g className="hand"><line x1="200" y1="200" x2="200" y2="52" stroke="#0a0b0f" strokeWidth="4" strokeLinecap="round"/><circle cx="200" cy="52" r="8" fill="#0a0b0f"/></g><circle cx="200" cy="200" r="6" fill="#0a0b0f"/></svg>
   <div className="yr">{steps.map((s,k)=><span key={k} className={k===i?'on':''}>{s[4]}</span>)}</div></div>
  <div><p className="label">Journey</p><h2>Education and <em>experience</em></h2>
   <div className="ms">{steps.map((s,k)=><div key={k} className={k===i?'on':''}><p className="mono">{s[0]}</p><h3>{s[1]}</h3><p className="place">{s[2]}</p><p>{s[3]}</p></div>)}</div></div>
 </section>;
}
