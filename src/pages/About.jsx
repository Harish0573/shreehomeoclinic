import {T} from '../i18n/LanguageContext';
import React from 'react';
import {Link} from 'react-router-dom';
import Icon from '../components/Icon';
import CTA from '../components/CTA';
import FAQ from '../components/FAQ';
import {clinic,values,clinicMission} from '../data/clinic';
import './About.css';

const steps = [
  ['01','Prepare for your visit','Gather relevant medical records, medication details and questions.'],
  ['02','Discuss your concerns','Talk through your health history and goals with a qualified clinician.'],
  ['03','Review the options','Ask about evidence, potential risks and appropriate next steps.'],
  ['04','Plan follow-up','Clarify when to seek follow-up or other medical attention.'],
];

export default function About(){
  return <div className="about-page">
    <section className="about-intro"><div className="container">
      <span className="eyebrow"><T>{"SHREE HOMEO CARE & COUNSELLING CENTRE"}</T></span>
      <h1><T>{"Care that understands you, not just your symptoms."}</T></h1>
      <p><T>{"Personalised homeopathic consultations and supportive counselling in Amravati."}</T></p>
    </div></section>
    <section className="section about-clinic-section"><div className="container about-grid">
      <div className="about-visual" data-reveal="left"><img className="about-clinic-photo" src="/images/illustrative-clinic-consultation.webp" alt="AI-generated illustrative clinic consultation" width="900" height="600" loading="lazy"/></div>
      <div data-reveal="right"><span className="eyebrow"><T>{"OUR CLINIC"}</T></span><h2 className="display-heading"><T>{"A welcoming space for your health"}</T></h2><p className="body-copy"><T>{"Shree Homeo Care & Counselling Centre offers homeopathic consultations and supportive counselling in Amravati. We take time to listen to your health concerns, understand your medical history and discuss your individual needs. Our approach combines personalised homeopathic consultation with compassionate counselling, practical health guidance and referral to appropriate medical care when needed."}</T></p><p className="body-copy"><T>{clinicMission}</T></p><address className="about-clinic-contact"><div><Icon name="pin" size={19}/><span>{clinic.address}</span></div><div><Icon name="phone" size={19}/><a href={`tel:${clinic.phone.replace(/[^+\d]/g,'')}`}>{clinic.phone}</a></div><div><Icon name="mail" size={19}/><a href={`mailto:${clinic.email}`}>{clinic.email}</a></div></address><Link className="text-link" to="/services"><T>{"Explore our services"}</T> <Icon name="arrow" size={18}/></Link></div>
    </div></section>
    <section className="section about-purpose" aria-labelledby="about-purpose-title"><div className="container">
      <div data-reveal="up"><span className="eyebrow"><T>{"OUR PURPOSE"}</T></span><h2 className="display-heading" id="about-purpose-title"><T>{"Mission, vision & values"}</T></h2></div>
      <div className="about-purpose-grid">
        <article data-reveal="up"><span className="tile-icon"><Icon name="heart"/></span><h3><T>{"OUR MISSION"}</T></h3><p><T>{clinicMission}</T></p></article>
        <article data-reveal="up"><span className="tile-icon"><Icon name="guidance"/></span><h3><T>{"Our vision"}</T></h3><p><T>{"A welcoming clinic where people feel heard, respected and informed about their care options."}</T></p></article>
        <article data-reveal="up"><span className="tile-icon"><Icon name="shield"/></span><h3><T>{"Our values"}</T></h3><p><T>{"Compassion, privacy, individual attention and appropriate guidance for every patient."}</T></p></article>
      </div>
    </div></section>
    <section className="section about-patient-care"><div className="container about-grid">
      <div data-reveal="left"><span className="eyebrow"><T>{"PATIENT-CENTRED CARE"}</T></span><h2 className="display-heading"><T>{"A conversation, not just a checklist"}</T></h2><p className="body-copy"><T>{"During your visit, share your concerns, relevant reports and any medicines you take. Ask questions about your options and when further medical assessment may be needed."}</T></p><Link className="text-link" to="/appointment"><T>{"Prepare for your visit"}</T><Icon name="arrow" size={18}/></Link></div>
      <div className="about-visual about-care-photos" data-reveal="right">
        <img className="about-clinic-photo" src="/images/conditions/counselling.webp" alt="AI-generated illustrative counselling consultation" width="1100" height="619" loading="lazy" decoding="async"/>
        <img className="about-clinic-photo" src="/images/homeopathic-medicine-bottles.webp" alt="Homeopathic globules in glass medicine bottles" width="800" height="900" loading="lazy" decoding="async"/>
      </div>
    </div></section>
    <section className="section about-values"><div className="container"><div className="about-section-heading"><span className="eyebrow"><T>{"OUR APPROACH"}</T></span><h2 className="display-heading"><T>{"Care built around you"}</T></h2></div><div className="about-values-carousel">
      <div className="about-values-viewport" tabIndex={0} role="group" aria-label="Our approach cards. Focus or tap to pause movement.">
        <div className="about-values-track">
          {[0,1].map(copy=><div className={`about-values-group${copy ? ' about-values-copy' : ''}`} key={copy} aria-hidden={copy ? true : undefined}>
            {values.map(([icon,title,text])=><article className="about-value-card" key={title}><span className="tile-icon"><Icon name={icon}/></span><h3><T>{title}</T></h3><p><T>{text}</T></p></article>)}
          </div>)}
        </div>
      </div>
    </div></div></section>
    <section id="prepare-for-visit" className="section about-journey"><div className="container"><div className="about-section-heading"><span className="eyebrow"><T>{"WHAT TO EXPECT"}</T></span><h2 className="display-heading"><T>{"Four steps to prepare for a visit"}</T></h2></div><div className="steps">{steps.map(([n,t,d])=><article key={n}><span>{n}</span><h3><T>{t}</T></h3><p><T>{d}</T></p></article>)}</div></div></section>
    <section className="section about-faq" aria-labelledby="about-faq-heading"><div className="container about-faq-stack faq-layout"><div className="about-section-heading"><span className="eyebrow"><T>{"COMMON QUESTIONS"}</T></span><h2 className="display-heading" id="about-faq-heading"><T>{"Frequently asked questions"}</T></h2><p className="body-copy"><T>{"Useful information before contacting the clinic."}</T></p></div><FAQ/><p className="about-medical-note"><T>{"Homeopathy has not been shown to effectively treat specific health conditions and should not replace evidence-based diagnosis or treatment."}</T></p></div></section>
    <CTA/>
  </div>;
}
