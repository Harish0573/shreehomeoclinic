import {T} from '../i18n/LanguageContext';
import React, {useEffect,useState,useRef} from 'react';
import {Link,NavLink,useLocation} from 'react-router-dom';
import Icon from './Icon';
import LanguageSelector from './LanguageSelector';
import {clinic,concerns} from '../data/clinic';

export default function Header(){
 const [open,setOpen]=useState(false),[servicesOpen,setServicesOpen]=useState(false);
 const location=useLocation(), menu=useRef(null), toggle=useRef(null);
 const isAppointment = /^\/appointment\/?$/i.test(location.pathname);
 useEffect(()=>{setOpen(false);setServicesOpen(false)},[location.pathname,location.hash]);
 useEffect(()=>{const key=e=>{if(e.key==='Escape'){setOpen(false);setServicesOpen(false);if(menu.current?.contains(document.activeElement))toggle.current?.focus();}};const outside=e=>{if(menu.current&&!menu.current.contains(e.target))setServicesOpen(false)};document.addEventListener('keydown',key);document.addEventListener('pointerdown',outside);return()=>{document.removeEventListener('keydown',key);document.removeEventListener('pointerdown',outside)}},[]);
 const close=()=>{setOpen(false);setServicesOpen(false)};
 return <header className="linden-header sticky-navigation"><div className={`container linden-nav-wrap${isAppointment ? " booking-page-nav" : ""}`}>
 <Link to="/" className="linden-logo" aria-label={`${clinic.name} — Home`}><img src={clinic.logo} alt="Shree Homeo Care" width="1344" height="1170"/><span className="clinic-header-brand"><strong><T>{"Shree Homeo Care"}</T></strong><span className="clinic-brand-subtitle"><T>{"& Counselling Centre"}</T></span><small><T>{"Amravati"}</T></small></span></Link>
 <button className="linden-menu-toggle" type="button" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} aria-controls="linden-nav" onClick={()=>setOpen(v=>!v)}><Icon name={open?'x':'menu'} size={24}/></button>
 <nav id="linden-nav" className={`linden-nav ${open?'is-open':''}`} aria-label="Main navigation">
 <NavLink to="/" end onClick={close}><T>{"Home"}</T></NavLink><NavLink to="/about" onClick={close}><T>{"About us"}</T></NavLink>
 <div className="linden-mega-wrap" ref={menu} onMouseEnter={()=>{if(window.matchMedia('(hover:hover) and (min-width: 901px)').matches)setServicesOpen(true)}} onMouseLeave={()=>{if(window.matchMedia('(hover:hover) and (min-width: 901px)').matches&&!menu.current?.contains(document.activeElement))setServicesOpen(false)}}>
 <button ref={toggle} className={`linden-mega-toggle${location.pathname.startsWith("/services/") || location.pathname === "/services" ? " is-current" : ""}`} type="button" aria-expanded={servicesOpen} aria-controls="care-menu" onClick={()=>setServicesOpen(v=>!v)}><T>{"Services"}</T> <span className={servicesOpen?'plus is-open':'plus'} aria-hidden="true">{servicesOpen?"−":"+"}</span></button>
 {servicesOpen&&<div id="care-menu" className="linden-mega"><div className="mega-intro"><span className="eyebrow"><T>{"CARE AREAS"}</T></span><h2><T>{"Find the right starting point."}</T></h2><Link to="/services" onClick={close} className="text-link"><T>{"Explore all services"}</T> <Icon name="arrow" size={17}/></Link></div><div className="mega-links">{concerns.map(c=><Link to={`/services/${c.id}`} key={c.id} onClick={close}><T>{c.title}</T><Icon name="arrow" size={14}/></Link>)}</div></div>}
 </div>
 <NavLink to="/consultant" onClick={close}><T>{"Our Consultant"}</T></NavLink><NavLink to="/contact" onClick={close}><T>{"Contact"}</T></NavLink>{!isAppointment && <Link to="/appointment" className="btn linden-mobile-book" onClick={close}><T>{"Book a consultation"}</T> <Icon name="arrow" size={17}/></Link>}
 </nav><div className="linden-header-actions">{!isAppointment && <Link to="/appointment" className="btn linden-book"><span className="book-label-desktop"><T>{"Book a consultation"}</T></span><span className="book-label-mobile"><T>{"Book appointment"}</T></span> <Icon name="arrow" size={17}/></Link>}
 <LanguageSelector onOpen={close}/></div>
 </div></header>
}
