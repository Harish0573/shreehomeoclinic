import { T } from '../i18n/LanguageContext';
import React, { useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Icon from './Icon';
import { clinic, whatsappLink } from '../data/clinic';

const tabs = [
  { to: '/', label: 'Home', icon: 'home' },
  { to: '/about', label: 'About', icon: 'clinic' },
  { to: '/services', label: 'Services', icon: 'activity' },
  { to: '/consultant', label: 'Our Consultant', icon: 'user' },
  { to: '/contact', label: 'Contact', icon: 'pin' },
];

function getActiveTabIndex(pathname) {
  const clean = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  if (clean === '/') return 0;
  if (clean === '/about') return 1;
  if (clean === '/services' || clean.startsWith('/services/')) return 2;
  if (clean === '/consultant') return 3;
  if (clean === '/contact' || clean === '/email') return 4;
  return -1;
}

export default function MobileNavigation() {
  const { pathname } = useLocation();
  const activeIndex = getActiveTabIndex(pathname);
  const lastValidIndexRef = useRef(activeIndex >= 0 ? activeIndex : 0);

  if (activeIndex >= 0) {
    lastValidIndexRef.current = activeIndex;
  }

  const indicatorIndex = activeIndex >= 0 ? activeIndex : lastValidIndexRef.current;

  const handleTabClick = (event, index) => {
    if (index === activeIndex && window.scrollY > 12) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        <div
          className="mobile-bottom-nav-track"
          style={{ '--active-index': indicatorIndex }}
        >
          <span
            className={`mobile-nav-indicator${activeIndex >= 0 ? ' is-visible' : ''}`}
            aria-hidden="true"
          >
            <span className="mobile-nav-indicator-pill" />
          </span>
          {tabs.map(({ to, label, icon }, index) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={(event) => handleTabClick(event, index)}
              className={`mobile-nav-tab${activeIndex === index ? ' is-active' : ''}`}
            >
              <span className="mobile-nav-icon" aria-hidden="true">
                <Icon name={icon} size={18} />
              </span>
              <span className="mobile-nav-label">
                <T>{label}</T>
              </span>
            </NavLink>
          ))}
        </div>
      </nav>
      <div className="mobile-floating-contact" role="group" aria-label="Quick clinic contact">
        <a
          className="mobile-contact-call"
          href={`tel:${clinic.phone.replace(/[^+\d]/g, '')}`}
          aria-label="Call the clinic"
          title="Call the clinic"
        >
          <Icon name="phone" size={20} />
        </a>
        <a
          className="mobile-contact-whatsapp"
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message the clinic on WhatsApp"
          title="WhatsApp"
        >
          <Icon name="whatsapp" size={21} />
        </a>
      </div>
    </>
  );
}
