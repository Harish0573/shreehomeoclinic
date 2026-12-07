import {T} from '../i18n/LanguageContext';
import React from 'react';
import {Link} from 'react-router-dom';
import {clinic, doctorCredentials, whatsappLink} from '../data/clinic';
import Icon from './Icon';

function Portrait({compact}) {
  return <figure className="doctor-portrait" data-reveal={compact ? "left" : undefined}>
    {clinic.photo ? <div className="doctor-photo-frame"><img src={clinic.photo} alt={`${clinic.consultant} at the clinic`} width="1080" height="651" loading="lazy" decoding="async"/></div> : <div className="doctor-initials"><span>RC</span></div>}
    {!compact && <figcaption className="doctor-caption"><span className="tile-icon"><Icon name="user"/></span><div><strong><T>{clinic.consultant}</T></strong><small>{clinic.qualification} <T>{"· Homeopath & Counsellor"}</T></small></div></figcaption>}
  </figure>;
}

export default function DoctorProfile({compact=false}) {
  if (compact) return <section id="consultant" className="section doctor-section home-doctor" aria-labelledby="doctor-short-title">
    <div className="container doctor-summary">
      <Portrait compact/>
      <div className="doctor-copy" data-reveal="right">
        <span className="eyebrow"><T>{"MEET YOUR DOCTOR"}</T></span>
        <h2 id="doctor-short-title" className="display-heading"><T>{clinic.consultant}</T></h2>
        <p className="doctor-subtitle"><T>{"BHMS · Homeopath & Counsellor"}</T></p>
        <div className="doctor-experience"><Icon name="check" size={19}/><div><strong><T>{"Over 18 years of professional experience"}</T></strong><small><T>{"Practising since 2007"}</T></small></div></div>
        <p className="body-copy"><T>{"Dr. Rani Chaudhary offers homeopathic consultations, individual health guidance and counselling in Amravati, with experience in women’s health, stress and emotional concerns."}</T> <Link className="doctor-more-inline" to="/consultant#consultant" aria-label="More about Dr. Rani Chaudhary"><T>{"More"}</T></Link></p>
      </div>
    </div>
  </section>;

  return <section id="doctor-profile" className="section doctor-section doctor-full" aria-labelledby="doctor-full-title">
    <div className="container">
      <div className="doctor-layout">
        <div className="about-doctor-photo" data-reveal="left">
          <Portrait/>
          <div className="about-doctor-location"><Icon name="pin" size={18}/> <span><T>{"Shree Homeo Care & Counselling Centre"}</T><br/><small><T>{"Amravati, Maharashtra"}</T></small></span></div>
        </div>
        <div className="doctor-copy" data-reveal="right">
          <span className="eyebrow"><T>{"MEET YOUR DOCTOR"}</T></span>
          <h2 id="doctor-full-title" className="display-heading"><T>{clinic.consultant}</T></h2>
          <p className="doctor-subtitle"><T>{"BHMS · Homeopath & Counsellor"}</T></p>
          <div className="about-experience"><strong>18+</strong><div><b><T>{"Years of professional experience"}</T></b><small><T>{"Practising since 2007"}</T></small></div></div>
          <p className="body-copy"><T>{clinic.bio}</T></p>
          <p className="body-copy"><T>{"At Shree Homeo Care & Counselling Centre, she offers individual consultations, guidance on women’s health and counselling for stress and emotional concerns. Patients can discuss their medical history, follow-up visits and appropriate referrals."}</T></p>
          <div className="doctor-contact-line"><Icon name="mail" size={20}/><div><small><T>{"Clinic email"}</T></small><a href={`mailto:${clinic.email}`}>{clinic.email}</a></div></div>
          <div className="actions"><Link className="btn" to="/appointment"><Icon name="calendar" size={18}/> <T>{"Book consultation"}</T></Link><a className="btn outline" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><T>{"Contact clinic"}</T></a></div>
        </div>
      </div>
      <div className="about-credentials-heading"><span className="eyebrow"><T>{"QUALIFICATIONS & EXPERIENCE"}</T></span><h2 className="display-heading"><T>{"Education and professional background"}</T></h2></div>
      <div className="doctor-credentials">
        <article className="doctor-detail-card">
          <div className="about-card-title"><span className="tile-icon"><Icon name="clipboard" size={23}/></span><h3><T>{"Education"}</T></h3></div>
          {doctorCredentials.education.map(e=><div className="doctor-education" key={e.degree}><strong><T>{e.degree}</T></strong><p><T>{e.university}</T></p>{e.year && <small><T>{"Year of completion:"}</T> {e.year}</small>}</div>)}
          <div className="about-card-title about-cert-title"><span className="tile-icon"><Icon name="shield" size={23}/></span><h3><T>{"Professional certificates"}</T></h3></div>
          <ul className="about-check-list">{doctorCredentials.certificates.map(c=><li key={c}><Icon name="check" size={17}/><span><T>{c}</T></span></li>)}</ul>
        </article>
        <article className="doctor-detail-card"><div className="about-card-title"><span className="tile-icon"><Icon name="guidance" size={23}/></span><h3><T>{"Professional experience"}</T></h3></div><ul className="about-check-list">{doctorCredentials.experience.map(a=><li key={a}><Icon name="check" size={17}/><span><T>{a}</T></span></li>)}</ul></article>
      </div>
    </div>
  </section>;
}
