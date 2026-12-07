import {T,useLanguage} from '../i18n/LanguageContext';
import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import Icon from '../components/Icon';
import {CareAreaIcon} from '../components/SymptomIcon';
import HomeReviews from '../components/HomeReviews';
import NatureServices from '../components/NatureServices';
import FAQ from '../components/FAQ';
import {clinic,concerns,clinicMission,whatsappLink} from '../data/clinic';

const steps=[['01','Book your visit','Choose a preferred date and contact the clinic to confirm.'],['02','Meet your consultant','Discuss your health history and questions in a respectful setting.'],['03','Plan your next steps','Review the available options, their limitations and any referrals.']];
const quick=[['calendar','Book a consultation','Request a convenient time','/appointment'],['user','Consultant','Meet Dr. Rani Chaudhary','/consultant'],['pin','Find our clinic','Opening hours and directions','/contact']];
const whyChooseUs = [
  {icon:'heart', title:'Compassionate Care', description:'We listen to your concerns with kindness, patience and understanding.'},
  {icon:'user', title:'Personal Attention', description:'Individual consultations focused on your unique health needs.'},
  {icon:'chat', title:'Supportive Counselling', description:'A supportive space to discuss stress and emotional well-being.'},
  {icon:'shield', title:'Privacy & Respect', description:'Your personal information and concerns are treated with discretion and respect.'},
];
export default function Home(){const {t}=useLanguage();const [careExpanded,setCareExpanded]=useState(false);return <>
 <section className="mint-hero" aria-labelledby="home-main-title">
  <div className="container mint-hero-grid">
   <div className="mint-hero-copy">
    <span className="mint-experience"><Icon name="shield" size={14}/> <T>{"Practising since 2007"}</T> · <T>{"BHMS consultant"}</T></span>
    <p className="mint-kicker"><T>{"SHREE HOMEO CARE & COUNSELLING CENTRE · AMRAVATI"}</T></p>
    <h1 id="home-main-title"><span><T>{"Your health."}</T></span><span><T>{"Your mind."}</T></span><span className="mint-emphasis"><T>{"Your well-being."}</T></span></h1>
    <p className="mint-tagline"><T>{"Care that listens. Guidance that matters."}</T></p>
    <p className="mint-intro"><T>{"Personalized homeopathic consultation & compassionate counselling for a better approach to well-being."}</T></p>
    <div className="mint-features">
     {['Homeopathic consultation','Individual health guidance','Supportive counselling','Follow-up guidance'].map(label => <div className="mint-feature" key={label}><span className="mint-check"><Icon name="check" size={13}/></span><T>{label}</T></div>)}
    </div>
    <div className="actions mint-actions"><Link to="/appointment" className="btn"><T>{"Book an appointment"}</T><Icon name="arrow" size={19}/></Link><a href={`tel:+${clinic.phone.replace(/\D/g,'')}`} className="btn outline"><Icon name="phone" size={18}/><T>{"Call now"}</T></a></div>
   </div>
   <figure className="mint-portrait">
    <Link to="/consultant" className="mint-photo mint-consultant-link" aria-label={`${t("Our Consultant")} — ${t(clinic.consultant)}`}><img src={clinic.photo} alt={t(clinic.consultant)} width="1080" height="651" fetchPriority="high" decoding="async"/></Link>
    {['Patient listening','Personal attention','Compassionate guidance'].map((label,index)=><div className={`mint-float mint-float-${index+1}`} key={label}><span className="mint-check"><Icon name="check" size={13}/></span><T>{label}</T></div>)}
    <figcaption className="mint-doctor-name"><strong><T>{clinic.consultant}</T></strong><small><T>{"BHMS · Homeopath & Counsellor"}</T></small></figcaption>
   </figure>
  </div>
  <div className="mint-footnote"><span><T>{"18+ years of professional experience"}</T></span><span><T>{"Individual consultations"}</T></span><span><T>{"Healthy Life… Happy Life…"}</T></span></div>
 </section>
 <section className="patient-links linden-quick" aria-label="Plan your visit"><div className="container patient-link-grid">{quick.map(([i,t,d,p])=><Link to={p} key={t}><span className="tile-icon"><Icon name={i} size={25}/></span><div><strong><T>{t}</T></strong><small><T>{d}</T></small></div><Icon name="arrow" size={19}/></Link>)}</div></section>
 <section className="section linden-care"><div className="container"><div className="linden-section-head"><div><span className="eyebrow"><T>{"OUR CARE AREAS"}</T></span><h2 className="display-heading"><T>{"Care for every stage of your life."}</T></h2></div></div><div id="home-care-areas" className={`linden-care-grid${careExpanded ? " is-expanded" : ""}`}>{concerns.map(c=><Link key={c.id} className="linden-care-card" to={`/services/${c.id}`}><span className="tile-icon"><CareAreaIcon name={c.icon} size={32}/></span><h3><T>{c.title}</T></h3><span className="care-arrow"><Icon name="arrow" size={19}/></span></Link>)}</div>
  <button type="button" className="care-more-toggle" aria-controls="home-care-areas" aria-expanded={careExpanded} onClick={()=>setCareExpanded(value=>!value)}>
   <T>{careExpanded ? "Show less" : "More care areas"}</T>
   <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={careExpanded ? "m6 15 6-6 6 6" : "m6 9 6 6 6-6"}/></svg>
  </button>
  <Link to="/services" className="text-link care-all-link"><T>{"View all consultation areas"}</T> <Icon name="arrow" size={18}/></Link></div></section>
 <section className="section home-featured-care" aria-labelledby="featured-care-title">
  <div className="container">
   <div data-reveal="up" className="featured-care-heading">
    <span className="eyebrow"><T>{"FEATURED CARE AREAS"}</T></span>
    <h2 className="display-heading" id="featured-care-title"><T>{"Support for you and your family"}</T></h2>
    <p className="body-copy"><T>{"Explore some of the health concerns you can discuss during a consultation."}</T></p>
   </div>
   
   <div className="featured-care-grid">
    {['digestive','women','children','counselling'].map(id=>concerns.find(c=>c.id===id)).map(c=><article key={c.id} className="featured-care-item" data-reveal="up">
     <Link to={`/services/${c.id}`} aria-label={t(c.title)}><img src={`/images/conditions/${c.id}.webp`} alt="" width="1100" height="619" loading="lazy" decoding="async"/></Link>
     <div className="featured-care-copy"><h3><T>{c.title}</T></h3><p><T>{c.text}</T></p><Link to={`/services/${c.id}`} className="text-link"><T>{"Explore care area"}</T><Icon name="arrow" size={17}/></Link></div>
    </article>)}
   </div>
   <Link className="text-link featured-care-all" to="/services#health-concerns"><T>{"View all eleven care areas"}</T><Icon name="arrow" size={18}/></Link>
  </div>
 </section>
 <section className="section home-family-story" aria-labelledby="healthy-life-title">
  <div className="container">
   <h2 className="family-banner-accessible" id="healthy-life-title"><T>{"Healthy Life… Happy Life…"}</T></h2>
   <p className="family-banner-accessible" id="healthy-life-description"><T>{"We welcome individuals and families who wish to discuss their health concerns, ask questions and understand their next steps."}</T>{' '}<T>{"Our focus is on listening carefully, offering individual guidance and supporting informed decisions about care."}</T></p>
   <Link to="/about" className="family-banner" data-reveal="up" aria-label={`${t("Healthy Life… Happy Life…")} — ${t("About us")}`} aria-describedby="healthy-life-description">
    <img src="/images/healthy-family-lifestyle.webp" alt={t("AI-generated illustrative image of a family enjoying a walk outdoors.")} width="1672" height="941" loading="lazy" decoding="async"/>
   </Link>
  </div>
 </section>
 <section className="section home-why-choose" aria-labelledby="why-choose-heading">
  <div className="container">
   <div className="centered-head home-why-intro">
    <span className="eyebrow"><T>{"WHY CHOOSE US"}</T></span>
    <h2 className="display-heading" id="why-choose-heading"><T>{"Care that puts you first."}</T></h2>
    <p className="body-copy"><T>{"A welcoming environment where your health, comfort and individual needs matter."}</T></p>
   </div>
   <div className="home-why-grid">
    {whyChooseUs.map(({icon,title,description})=><article className="home-why-card" key={title}>
     <span className="home-why-icon"><Icon name={icon} size={27}/></span>
     <h3><T>{title}</T></h3>
     <p><T>{description}</T></p>
    </article>)}
   </div>
  </div>
 </section>
 <NatureServices/>
 <section className="section linden-journey"><div className="container"><div className="centered-head"><span className="eyebrow"><T>{"YOUR CARE JOURNEY"}</T></span><h2 className="display-heading"><T>{"A simple path to your visit."}</T></h2><p className="body-copy"><T>{"Know what to expect, from your first enquiry to your consultation."}</T></p></div><div className="linden-steps">{steps.map(([n,t,d])=><article key={n}><span>{n}</span><h3><T>{t}</T></h3><p><T>{d}</T></p></article>)}</div><div className="nature-center"><Link to="/appointment" className="btn outline"><T>{"Prepare for your visit"}</T> <Icon name="arrow" size={17}/></Link></div></div></section>
 <section className="section clinic-mission"><div className="container"><span className="eyebrow"><T>{"OUR MISSION"}</T></span><h2 className="display-heading"><T>{"Your health matters."}</T></h2><p className="body-copy"><T>{clinicMission}</T></p></div></section>
 <HomeReviews/>
 <section className="section home-patient-prep" aria-labelledby="home-patient-prep-heading">
  <div className="container home-patient-prep-grid">
   <div className="home-patient-prep-copy" data-reveal="left">
    <span className="eyebrow"><T>{"PATIENT INFORMATION"}</T></span>
    <h2 className="display-heading" id="home-patient-prep-heading"><T>{"Before your consultation"}</T></h2>
    <p className="body-copy"><T>{"Bring relevant reports and a list of your current medicines. Note your main concerns and questions so you can discuss them during the visit."}</T></p>
    <Link className="text-link" to="/appointment"><T>{"Prepare for your visit"}</T> <Icon name="arrow" size={17}/></Link>
   </div>
   <div className="home-patient-prep-images" data-reveal="right">
    <figure className="home-patient-prep-image"><img src="/images/homeopathic-globules-consultation.webp" alt={t("Homeopathic globules in a patient's hand beside medicine bottles.")} width="900" height="600" loading="lazy" decoding="async"/></figure>
    <figure className="home-patient-prep-image"><img src="/images/homeopathic-remedy-bottles.webp" alt={t("Homeopathic remedy bottles and a mortar with fresh leaves.")} width="736" height="736" loading="lazy" decoding="async"/></figure>
   </div>
  </div>
 </section>
 <section className="section linden-faq" aria-labelledby="home-faq-heading">
  <div className="container faq-layout">
   <div className="home-faq-intro">
    <span className="eyebrow"><T>{"PATIENT INFORMATION"}</T></span>
    <h2 className="display-heading" id="home-faq-heading"><T>{"Your questions, answered."}</T></h2>
    <p className="body-copy"><T>{"Need a little more information? Contact our clinic directly."}</T></p>
    <a className="text-link" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><T>{"Ask us on WhatsApp"}</T> <Icon name="arrow" size={17}/></a>
   </div>
   <FAQ/>
  </div>
 </section>
 <section className="final-appointment-cta" aria-labelledby="consultation-invitation-title">
  <div className="container">
   <div className="consultation-cta-copy">
    <h2 id="consultation-invitation-title"><T>{"Ready to take the next step in your health?"}</T></h2>
    <p><T>{"Book a consultation with Dr. Rani Chaudhary."}</T></p>
    <p className="home-cta-location"><Icon name="pin" size={16}/> <T>{"Kathora Road, Amravati"}</T></p>
   </div>
   <div className="consultation-cta-actions">
    <Link className="btn" to="/appointment"><T>{"Book an appointment"}</T> <Icon name="arrow" size={17}/></Link>
    <Link className="btn outline" to="/contact"><T>{"Visit our clinic"}</T> <Icon name="arrow" size={17}/></Link>
   </div>
  </div>
 </section>
 </>}
