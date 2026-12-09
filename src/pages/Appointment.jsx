import {T,useLanguage} from '../i18n/LanguageContext';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import { clinic, whatsappLink } from '../data/clinic';
import './Appointment.css';

const appointmentMessage = `Hello ${clinic.name}, I would like to book an appointment with ${clinic.consultant}. Please share the available consultation dates and timings. Thank you.`;
const bookingSteps = [
  { title: 'Choose WhatsApp or Call', text: 'Open WhatsApp or call the clinic.', icon: 'phone' },
  { title: 'Send your appointment request', text: 'Review the pre-filled message and tap Send.', icon: 'whatsapp' },
  { title: 'Confirm your visit', text: 'Wait for the clinic to confirm your visit.', icon: 'calendar' },
];

export default function Appointment() {
  const {t}=useLanguage();
  const [sent, setSent] = useState(false);
  const phoneLink = `tel:${clinic.phone.replace(/[^+\d]/g, '')}`;
  const chatLink = whatsappLink(t(appointmentMessage));

  return (
    <section className="appointment booking-guide" aria-labelledby="booking-title">
      <div className="container booking-guide-inner">
        <div className="booking-guide-copy booking-guide-intro">
          <span className="eyebrow"><T>{"APPOINTMENT ENQUIRY"}</T></span>
          <h1 id="booking-title"><T>{"Book your consultation"}</T></h1>
          <p className="booking-intro"><T>{"Request an appointment with"}</T> <T>{clinic.consultant}</T> <T>{"in three simple steps."}</T></p>
        </div>
        <div className="booking-top-actions">
          <h2><T>{"Book Appointment"}</T></h2>
          <div className="booking-direct-actions" role="group" aria-label="Book an appointment">
            <a className="btn booking-whatsapp" href={chatLink} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={23}/> <T>{"WhatsApp"}</T></a>
            <a className="btn booking-call" href={phoneLink}><Icon name="phone" size={21}/> <T>{"Call clinic"}</T></a>
          </div>
          <Link className="booking-email-link" to="/email"><Icon name="mail" size={16}/> <T>{"Or send an email to the clinic"}</T></Link>
        </div>
        <div className="booking-guide-copy booking-guide-steps" data-reveal="left">
          <h2><T>{"How to book an appointment"}</T></h2>
          <ol className="booking-steps">
            {bookingSteps.map((step, index) => (
              <li key={step.title}>
                <span className="booking-step-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <div><h3><T>{step.title}</T></h3><p><T>{step.text}</T></p></div>
                <Icon name={step.icon} size={18} />
              </li>
            ))}
          </ol>
          <div className="booking-hours"><Icon name="clock" size={20}/><div><strong><T>{"Consultation hours"}</T></strong><p><T>{"Mon–Sat: 11 AM–2 PM & 6 PM–9 PM"}</T><br/><T>{"Sunday: Please confirm by phone."}</T></p></div></div>
        </div>
        <div className="booking-demo-column" data-reveal="right">
          <div className="booking-demo-caption"><span><T>{"WHATSAPP CHAT PREVIEW"}</T></span><button type="button" onClick={() => setSent(false)} disabled={!sent}><T>{"Replay demo"}</T></button></div>
          <div className="booking-phone" role="group" aria-label="Interactive example of sending an appointment request">
            <div className="booking-phone-status"><span>9:41</span><span className="booking-phone-notch"/><span aria-hidden="true">▮▮▮ ▰</span></div>
            <div className="booking-chat-header">
              <span className="booking-chat-avatar"><img src={clinic.logo} alt=""/></span>
              <div><strong><T>{"Shree Homeo Care"}</T></strong><small><T>{"Example clinic chat"}</T></small></div>
              <Icon name="phone" size={17}/>
            </div>
            <div className="booking-chat-body">
              <span className="booking-chat-date"><T>{"Appointment enquiry · Demo"}</T></span>
              <div className="booking-chat-notice"><T>{"This is a preview. No real message is sent here."}</T></div>
              {sent ? <><div className="booking-chat-bubble">{t(appointmentMessage)}<small><T>{"Example sent"}</T> <span aria-hidden="true">✓✓</span></small></div><p className="booking-demo-state" role="status"><T>{"Demo complete. In WhatsApp, wait for the clinic to confirm your appointment."}</T></p></> : <div className="booking-chat-hint"><T>{"Your appointment message is ready below. Try the Send button to see how it looks in chat."}</T></div>}
            </div>
            <div className="booking-chat-compose">
              <div className="booking-chat-draft"><T>{sent ? 'Message' : appointmentMessage}</T></div>
              <button type="button" aria-label="Send example message (demo only)" disabled={sent} onClick={() => setSent(true)}><Icon name="arrow" size={21}/></button>
            </div>
            <div className="booking-phone-home" aria-hidden="true"/>
          </div>
        </div>
        <p className="booking-note"><Icon name="shield" size={18}/> <T>{"Your appointment is confirmed only after the clinic responds. Please avoid sharing private medical information in your initial message. For a medical emergency, seek urgent medical care."}</T></p>
        <div className="booking-final-actions" aria-label="Quick appointment actions">
          <h2><T>{"Book Appointment"}</T></h2>
          <div className="booking-direct-actions" role="group" aria-label="Contact the clinic for an appointment">
            <a className="btn booking-whatsapp" href={chatLink} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={21}/> <T>{"WhatsApp"}</T></a>
            <a className="btn booking-call" href={phoneLink}><Icon name="phone" size={19}/> <T>{"Call clinic"}</T></a>
          </div>
        </div>
      </div>
    </section>
  );
}
