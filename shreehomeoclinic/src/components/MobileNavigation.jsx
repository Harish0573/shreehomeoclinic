import {T} from '../i18n/LanguageContext';
import React from 'react';
import { NavLink } from 'react-router-dom';
import Icon from './Icon';
import { clinic, whatsappLink } from '../data/clinic';

const tabs = [
  { to: '/', label: 'Home', icon: 'home' },
  { to: '/about', label: 'About', icon: 'clinic' },
  { to: '/services', label: 'Services', icon: 'activity' },
  { to: '/consultant', label: 'Our Consultant', icon: 'user' },
  { to: '/contact', label: 'Contact', icon: 'pin' },
];

export default function MobileNavigation() {
  return <>
    <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
      {tabs.map(({to, label, icon}) => (
        <NavLink key={to} to={to} end={to === '/'} className={({isActive}) => `mobile-nav-tab${isActive ? ' is-active' : ''}`}>
          <Icon name={icon} size={22}/><span><T>{label}</T></span>
        </NavLink>
      ))}
    </nav>
    <div className="mobile-floating-contact" role="group" aria-label="Quick clinic contact">
      <a className="mobile-contact-call" href={`tel:${clinic.phone.replace(/[^+\d]/g,'')}`} aria-label="Call the clinic" title="Call the clinic"><Icon name="phone" size={23}/></a>
      <a className="mobile-contact-whatsapp" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Message the clinic on WhatsApp" title="WhatsApp"><Icon name="whatsapp" size={25}/></a>
    </div>
  </>;
}
