import {useEffect,useRef,useState} from 'react'
import IntakeForm from './IntakeForm'
export default function JourneyWidget({page}){
 const dialog=useRef(null), opener=useRef(null), [opened,setOpened]=useState(false), [showFloat,setShowFloat]=useState(page!=='home')
 useEffect(()=>{
  const launch=(e)=>{if(dialog.current?.open)return;opener.current=document.activeElement;dialog.current?.showModal();setOpened(true)}
  window.addEventListener('zrm-start',launch);return()=>window.removeEventListener('zrm-start',launch)
 },[])
 useEffect(()=>{if(!opened)return;const previous=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=previous}},[opened])
 useEffect(()=>{
  if(page!=='home')return; const cta=document.querySelector('.hero-mobile-cta'); if(!cta)return;
  const update=()=>setShowFloat(cta.getBoundingClientRect().bottom<100);update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);return()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update)}
 },[page])
 const close=()=>dialog.current?.close()
 return <>{page!=='enquire'&&showFloat&&<button className="journey-float" type="button" onClick={()=>window.dispatchEvent(new Event('zrm-start'))}><span><strong>Ontdek wat bij jou past</strong><small>Vrijblijvend · 2 minuten</small></span></button>}<dialog ref={dialog} className="journey-dialog" aria-labelledby="journey-title" onClose={()=>{setOpened(false);opener.current?.focus()}} onClick={e=>{if(e.target===dialog.current)close()}}><div className="journey-sheet"><div className="journey-sheet-top"><div><p className="eyebrow">Samen met Zoe</p><h2 id="journey-title">Jouw eerste stap.</h2></div><button autoFocus type="button" aria-label="Sluiten" className="journey-close" onClick={close}>×</button></div><p className="journey-intro">Je hoeft nog niet te weten welk traject bij je past. Vertel me wat je wilt bereiken. Samen kijken we verder.</p><IntakeForm modal/><p className="journey-contact">Liever eerst iets vragen? <a href="https://www.instagram.com/zoerobinmay/" target="_blank" rel="noopener noreferrer">Stuur me een bericht via Instagram</a>.</p></div></dialog></>
}
