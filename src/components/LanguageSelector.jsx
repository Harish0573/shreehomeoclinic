import React,{useEffect,useRef,useState} from 'react';
import {useLocation} from 'react-router-dom';
import {languages,useLanguage} from '../i18n/LanguageContext';
const copy={en:{title:'Select language',hint:'Tap to switch · Hold to choose',label:'Switch website language'},mr:{title:'भाषा निवडा',hint:'बदलण्यासाठी टॅप करा · निवडण्यासाठी दाबून ठेवा',label:'वेबसाइटची भाषा बदला'},hi:{title:'भाषा चुनें',hint:'बदलने के लिए टैप करें · चुनने के लिए दबाकर रखें',label:'वेबसाइट की भाषा बदलें'}};
export default function LanguageSelector({onOpen}){
 const {lang,setLang}=useLanguage(); const [open,setOpen]=useState(false);
 const root=useRef(null),button=useRef(null),timer=useRef(null),held=useRef(false),start=useRef(null);
 const {pathname,hash}=useLocation();
 const current=languages.find(x=>x.code===lang)||languages[0];
 const stop=()=>{clearTimeout(timer.current);timer.current=null;start.current=null};
 const show=()=>{onOpen?.();setOpen(true)};
 const cycle=()=>{setLang(languages[(languages.findIndex(x=>x.code===lang)+1)%languages.length].code);setOpen(false)};
 useEffect(()=>{setOpen(false);stop();held.current=false},[pathname,hash]);
 useEffect(()=>{const outside=e=>{if(!root.current?.contains(e.target)){setOpen(false);stop()}}; const key=e=>{if(e.key==='Escape'){setOpen(false);stop();if(root.current?.contains(document.activeElement))button.current?.focus()}};document.addEventListener('pointerdown',outside);document.addEventListener('keydown',key);return()=>{stop();document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',key)}},[]);
 const down=e=>{if(e.button!==0||!e.isPrimary)return;stop();held.current=false;start.current={x:e.clientX,y:e.clientY};timer.current=setTimeout(()=>{held.current=true;show()},500)};
 const move=e=>{if(start.current&&Math.hypot(e.clientX-start.current.x,e.clientY-start.current.y)>10){stop();held.current=true}};
 return <div className="clinic-language" ref={root}>
  <button ref={button} type="button" className="clinic-language-trigger" aria-label={`${copy[lang].label}: ${current.native}. ${copy[lang].hint}`} title={`${current.native} — ${copy[lang].hint}`} aria-expanded={open} aria-controls="clinic-language-options" onPointerDown={down} onPointerMove={move} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={()=>{stop();held.current=true}} onContextMenu={e=>{e.preventDefault();stop();held.current=true;show()}} onClick={e=>{stop();if(held.current&&e.detail!==0){held.current=false;return}held.current=false;if(open){setOpen(false)}else cycle()}} onKeyDown={e=>{if(e.key==='ArrowDown'||e.key==='ContextMenu'||(e.shiftKey&&e.key==='F10')){e.preventDefault();show();requestAnimationFrame(()=>root.current?.querySelector('[data-selected=true]')?.focus())}}}>
   <svg className="clinic-language-globe" aria-hidden="true" width="26" height="26" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
    <circle cx="14" cy="14" r="12"/>
    <path d="M5.6 6.5h16.8M5.6 21.5h16.8M14 2c-2.2 0-4 3-4.7 6M14 2c2.2 0 4 3 4.7 6M14 26c-2.2 0-4-3-4.7-6M14 26c2.2 0 4-3 4.7-6M2 14h3M23 14h3"/>
    <text x="14" y="14" textAnchor="middle" dominantBaseline="central" fill="currentColor" stroke="none" fontSize="12" fontWeight="700" fontFamily="Arial, sans-serif">{{en:'E',mr:'M',hi:'H'}[current.code]}</text>
   </svg>
  </button>
  {open&&<div id="clinic-language-options" className="clinic-language-panel" role="group" aria-label={copy[lang].title}>
    <div className="clinic-language-heading">{copy[lang].title}</div>
    {languages.map(item=><button key={item.code} type="button" data-selected={item.code===lang} aria-pressed={item.code===lang} onClick={()=>{setLang(item.code);setOpen(false);button.current?.focus()}}><span lang={item.code}>{item.native}<small>{item.name}</small></span>{item.code===lang&&<span aria-hidden="true">✓</span>}</button>)}
    <p>{copy[lang].hint}</p>
  </div>}
 </div>
}
