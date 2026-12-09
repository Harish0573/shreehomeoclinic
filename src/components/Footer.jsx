import {T} from '../i18n/LanguageContext';
import React from 'react';
import {Link} from 'react-router-dom';
import Icon from './Icon';
import {clinic,whatsappLink} from '../data/clinic';
import {googleEmbed,googleDirections} from '../data/reviews';
import './Footer.css';

export default function Footer(){
  const socials = [
    {label:'Facebook',icon:'facebook',url:clinic.facebook},
    {label:'Instagram',icon:'instagram',url:clinic.instagram},
    {label:'WhatsApp',icon:'whatsapp',url:whatsappLink()},
    {label:'Google',icon:'google',url:clinic.mapsUrl,title:'View Shree Homeo Care on Google Maps'},
  ];
  const quickLinks = [
    ['Home','/'], ['About us','/about'], ['Services','/services'],
    ['Our Consultant','/consultant'], ['Contact us','/contact'],
    ['Email Clinic','/email'], ['Privacy Policy','/privacy'],
  ];
  return <footer className="clinic-footer">
    <div className="container clinic-footer-inner">
      <div className="clinic-footer-top">
        <Link to="/" className="clinic-footer-logo" aria-label="Shree Homeo Care home"><img src="/images/shree-homeo-care-footer-logo.png" alt="Shree Homeo Care" width="1194" height="956" loading="lazy"/></Link>
        <div className="clinic-footer-social-group">
          <span className="clinic-footer-social-heading"><T>{"Connect with us"}</T></span>
        <ul className="clinic-footer-socials">{socials.map(({label,icon,url,title})=><li key={label}><a className={`clinic-footer-social-link social-${icon}`} href={url} target="_blank" rel="noopener noreferrer" title={title || label} aria-label={title || label}><span className="clinic-footer-social-icon" aria-hidden="true"><Icon name={icon} size={24} strokeWidth={2}/></span></a></li>)}</ul>
        </div>
      </div>
      <div className="clinic-footer-columns">
      <div className="clinic-footer-column clinic-footer-identity">
        <h2><T>{clinic.name}</T></h2>
        <p><T>{"Healthy Life... Happy Life..."}</T></p>
        <address><T>{clinic.address}</T></address>
      </div>
      <nav className="clinic-footer-column clinic-footer-quick" aria-label="Footer navigation">
        <h2><T>{"Quick links"}</T></h2>
        <ul>{quickLinks.map(([label,path])=><li key={path}><Link to={path}><T>{label}</T></Link></li>)}</ul>
      </nav>
      <div className="clinic-footer-column clinic-footer-visit">
        <h2><T>{"Contact us"}</T></h2>
        <ul>
          <li><a href={`tel:${clinic.phone.replace(/[^+\d]/g,'')}`}>{clinic.phone}</a></li>
          <li><Link to="/email">{clinic.email}</Link></li>
        </ul>
      </div>
      <div className="clinic-footer-column clinic-footer-map">
        <h2><T>{"Visit us"}</T></h2>
        <div className="clinic-footer-map-frame">
          <iframe title="Google Maps — Shree Homeo Clinic, Amravati" src={googleEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
        <a className="clinic-footer-map-directions" href={googleDirections} target="_blank" rel="noopener noreferrer"><Icon name="pin" size={15}/> <T>{"Get directions"}</T> <Icon name="arrow" size={15}/></a>
      </div>
      </div>
    </div>
    <div className="clinic-footer-bottom"><div className="container clinic-footer-inner clinic-footer-legal">
      <p className="clinic-footer-disclaimer"><T>{"In a medical emergency, seek urgent medical care. Information on this website is for general guidance and is not a substitute for professional medical advice or diagnosis. Homeopathy has not been shown to effectively treat specific health conditions and should not replace evidence-based medical care."}</T></p>
      <p className="clinic-footer-disclaimer"><T>{"Consultation photos are AI-generated illustrations, not actual patients."}</T></p>
      <div className="clinic-footer-copyright"><p>© {new Date().getFullYear()} <T>{clinic.name}</T><T>{". All rights reserved."}</T></p><Link to="/privacy"><T>{"Privacy Policy"}</T></Link></div>
    </div></div>
  </footer>;
}
