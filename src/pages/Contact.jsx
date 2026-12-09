import {T} from '../i18n/LanguageContext';
import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import LocationPanel from '../components/LocationPanel';
import { clinic, whatsappLink } from '../data/clinic';
import { googleProfile } from '../data/reviews';
import './Contact.css';

export default function Contact() {
  const phoneHref = `tel:+${clinic.phone.replace(/\D/g, '')}`;
  const appointmentMessage = `Hello ${clinic.name}, I would like to book an appointment with ${clinic.consultant}.\nPlease share the available consultation dates and timings. Thank you.`;
  return <section className="contact-redesign" aria-labelledby="contact-title">
    <div className="container contact-shell">
      <header className="contact-heading">
        <span className="eyebrow"><T>{"WE ARE HERE TO LISTEN"}</T></span>
        <h1 id="contact-title"><T>{"Contact & Appointment"}</T></h1>
        <p><T>{"Contact our clinic to request a consultation or plan your visit."}</T></p>
      </header>
      <div className="contact-layout">
        <div className="contact-information" data-reveal="left">
          <h2><T>{"Get in touch"}</T></h2>
          <p className="contact-clinic-name"><T>{clinic.name}</T></p>
          <div className="contact-info-row">
            <Icon name="user" size={22}/>
            <div><h3><T>{"Our consultant"}</T></h3><Link to="/consultant"><T>{clinic.consultant}</T></Link><small>{clinic.qualification} <T>{"· Homeopath & Counsellor"}</T></small></div>
          </div>
          <div className="contact-info-row">
            <Icon name="pin" size={22}/>
            <div><h3><T>{"Clinic address"}</T></h3><address><a href={googleProfile} target="_blank" rel="noopener noreferrer">{clinic.address}</a></address></div>
          </div>
          <div className="contact-info-row">
            <Icon name="phone" size={22}/>
            <div><h3><T>{"Phone"}</T></h3><a href={phoneHref}>{clinic.phone}</a></div>
          </div>
          <div className="contact-info-row">
            <Icon name="mail" size={22}/>
            <div><h3><T>{"Email"}</T></h3><Link to="/email">{clinic.email}</Link><small><Link to="/email"><T>{"Send an email via form"}</T></Link></small></div>
          </div>
          <div className="contact-info-row contact-opening">
            <Icon name="clock" size={22}/>
            <div><h3><T>{"Consultation hours"}</T></h3>
              <dl><div><dt><T>{"Monday – Saturday"}</T></dt><dd><T>{"11 AM–2 PM"}</T><br/><T>{"6 PM–9 PM"}</T></dd></div><div><dt><T>{"Sunday"}</T></dt><dd><a href={phoneHref}><T>{"Confirm by phone"}</T></a></dd></div></dl>
            </div>
          </div>
        </div>
        <div className="contact-location" data-reveal="right">
          <div className="contact-booking-panel">
            <h2><T>{"Book your appointment"}</T></h2>
            <p><T>{"Send us a WhatsApp message to enquire about available consultation times."}</T></p>
            <div className="contact-booking-actions">
              <a className="btn contact-whatsapp" href={whatsappLink(appointmentMessage)} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={20}/> <T>{"WhatsApp us"}</T></a>
              <Link className="btn outline" to="/appointment"><T>{"Book an appointment"}</T> <Icon name="arrow" size={17}/></Link>
              <Link className="btn outline" to="/email"><Icon name="mail" size={18}/> <T>{"Email the clinic"}</T></Link>
            </div>
          </div>
          <LocationPanel compact />
          <p className="contact-visit-note"><T>{"Please confirm consultation hours before visiting."}</T></p>
        </div>
      </div>
    </div>
  </section>;
}
