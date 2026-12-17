import {useEffect,useRef,useState} from 'react'
import portrait from '../assets/zoe-robin-may.webp'
import {pageUrl} from '../content'

// Read scroll position at most once per frame. Static layouts remain usable without motion.
function useScrollProgress(ref){
  const [progress,setProgress]=useState(0.5)
  useEffect(()=>{
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame=0
    const update=()=>{frame=0;const el=ref.current;if(!el)return;const rect=el.getBoundingClientRect();const vh=window.innerHeight;setProgress(reduced.matches?1:Math.max(0,Math.min(1,(vh*.85-rect.top)/Math.max(1,rect.height-vh*.15))))}
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)}
    schedule();window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);reduced.addEventListener('change',schedule)
    return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);reduced.removeEventListener('change',schedule)}
  },[ref]);return progress
}
export function PhotoFan(){
  const ref=useRef(null);const progress=useScrollProgress(ref)
  return <div ref={ref} className="v11-fan" style={{'--fan':progress}} data-scroll-showcase>
    <div className="v11-fan-stage">
      {[-1,0,1].map(side=><div key={side} className={'v11-photo '+(side===0?'v11-photo-main':'v11-photo-side')} style={{'--fan-x':`${side*progress*39}%`,'--fan-angle':`${side*progress*12}deg`,'--photo-focus':`${55+side*12}%`,'--static-x':`${side*39}%`,'--static-angle':`${side*12}deg`}} aria-hidden={side!==0?true:undefined}><img src={portrait} alt={side===0?'Zoe Robin May, oprichter van ZRM Coaching':''} width="1672" height="941" loading="lazy"/></div>)}
    </div>
    <p className="v11-fan-caption">Perfect hoeft niet. Eerlijk wel.</p>
  </div>
}
const screens=[
 {title:'Jouw training',subtitle:'Everfit',items:[['Hip thrust','Techniek & uitvoering'],['Leg press','Schema op jouw niveau'],['Feedback','Stuur een techniekvideo']]},
 {title:'Jouw progressie',subtitle:'Persoonlijke check-in',items:[['Zondag','Jouw wekelijkse check-in'],['Samen bespreken','Wat gaat goed en wat kan beter?'],['Volgende stap','Je plan aanpassen waar nodig']]},
 {title:'Jouw voeding',subtitle:'MyFitnessPal',items:[['Voedingsdoelen','Afgestemd op jouw leven'],['Eiwitten & energie','Praktische handvatten'],['Flexibiliteit','Ruimte voor je sociale leven']]}
]
function Phone({screen,index,position}){
 const distance=index-position;const depth=Math.min(2,Math.abs(distance));
 return <div className="v11-phone" style={{'--phone-x':`${distance*69}%`,'--phone-angle':`${-distance*37}deg`,'--phone-scale':1-depth*.13,zIndex:10-Math.round(depth*4)}} aria-hidden="true"><div className="v11-phone-notch"/><div className="v11-phone-screen"><span className="v11-phone-brand">ZRM COACHING</span><strong>{screen.title}</strong><small>{screen.subtitle}</small>{index===1&&<svg className="v11-chart" viewBox="0 0 160 65" fill="none"><path d="M5 56H155M5 32H155M5 8H155" stroke="#e7d8cc"/><path d="M5 52L35 40L65 45L95 25L125 29L155 9" stroke="#a45f50" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>}{screen.items.map(([title,desc],i)=><div className="v11-phone-tile" key={title}><span className="v11-tile-number">0{i+1}</span><div><b>{title}</b><small>{desc}</small></div></div>)}</div></div>
}
export function CoachingShowcase({showLink=true}){
 const ref=useRef(null);const progress=useScrollProgress(ref);const [selected,setSelected]=useState(null)
 const position=selected??progress*2;const active=Math.round(position)
 return <section className="section-space v11-coaching" data-scroll-showcase><div className="wrap"><div className="v11-showcase-heading"><p className="eyebrow">Body & Beyond</p><h2 className="display">Jouw coaching. Altijd dichtbij.</h2><p>Een plan dat met je meebeweegt. Ik begeleid je persoonlijk, ook tussen je trainingen door.</p></div><div className="v11-scroll-track" ref={ref}><div className="v11-showcase-sticky"><div className={"v11-phone-stage"+(selected!==null?" v11-manual":"")}>{screens.map((screen,index)=><Phone key={screen.title} screen={screen} index={index} position={position}/>)}</div><div className="v11-tabs" aria-label="Bekijk de coachingonderdelen">{screens.map((s,i)=><button type="button" key={s.title} aria-pressed={active===i} onClick={()=>setSelected(i)}>{s.title}</button>)}</div><div className="v11-screen-detail"><strong>{screens[active].title}</strong><p>{['Een persoonlijk trainingsschema in Everfit, met demovideo’s en feedback op je techniek.','Iedere zondag een check-in, gevolgd door een persoonlijk gesprek over jouw volgende stap.','Calorie- en macrodoelen in MyFitnessPal, met ruimte voor jouw dagelijkse leven.'][active]}</p></div><p className="v11-demo-note">Illustratieve schermen — geen echte app-screenshots of klantgegevens.</p>{selected!==null&&<button type="button" className="v11-reset" onClick={()=>setSelected(null)}>Meebewegen met scrollen</button>}</div></div><div className="v11-showcase-end">{showLink&&<a href={pageUrl('body-and-beyond/')} className="btn btn-line">Meer over Body & Beyond</a>}<button type="button" className="btn btn-dark" onClick={()=>window.dispatchEvent(new Event('zrm-start'))}>Ontdek wat bij jou past</button><p>Vrijblijvend · Op jouw tempo</p></div></div></section>
}
