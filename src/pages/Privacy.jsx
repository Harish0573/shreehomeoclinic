import React from 'react';
import { Link } from 'react-router-dom';
import { T } from '../i18n/LanguageContext';
import PageBanner from '../components/PageBanner';
import Icon from '../components/Icon';
import { clinic } from '../data/clinic';
import './Privacy.css';

const sections = [
  { id: 'overview', number: '01', title: 'About this Privacy Policy' },
  { id: 'information-collected', number: '02', title: 'Information we collect and browser storage' },
  { id: 'how-we-use', number: '03', title: 'How we use your information' },
  { id: 'health-information', number: '04', title: 'Health & sensitive medical information' },
  { id: 'third-party-services', number: '05', title: 'Third-party services used on this website' },
  { id: 'illustrative-images', number: '06', title: 'Illustrative photos & patient confidentiality' },
  { id: 'retention-rights', number: '07', title: 'Data retention, security & your rights' },
  { id: 'policy-contact', number: '08', title: 'Policy updates & contacting the clinic' },
];

export default function Privacy() {
  const phoneHref = `tel:+${clinic.phone.replace(/\D/g, '')}`;

  return (
    <div className="privacy-page">
      <PageBanner title="Privacy Policy">
        <T>{"How Shree Homeo Care & Counselling Centre respects your privacy and handles website enquiries, communications and third-party services."}</T>
      </PageBanner>

      <section className="section privacy-content" aria-label="Privacy policy details">
        <div className="container privacy-layout">
          <aside className="privacy-toc" aria-label="Privacy policy sections">
            <div className="privacy-toc-card">
              <span className="eyebrow"><T>{"CONTENTS"}</T></span>
              <ol>
                {sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>
                      <span>{section.number}</span>
                      <span><T>{section.title}</T></span>
                    </a>
                  </li>
                ))}
              </ol>
              <div className="privacy-meta-note">
                <strong><T>{"Effective date"}</T></strong>
                <span><T>{"December 2026"}</T></span>
              </div>
            </div>
          </aside>

          <div className="privacy-body">
            <div className="privacy-highlight-card">
              <span className="tile-icon"><Icon name="shield" size={22} /></span>
              <div>
                <h2><T>{"Our privacy commitment"}</T></h2>
                <p>
                  <T>{"Your personal information and health concerns are treated with discretion and respect. This website does not run advertising trackers, does not require user accounts, and does not sell or rent your contact details."}</T>
                </p>
              </div>
            </div>

            <article id="overview" className="privacy-section-card">
              <span className="privacy-section-num">01</span>
              <h2><T>{"About this Privacy Policy"}</T></h2>
              <p>
                <T>{"This Privacy Policy applies to the official website of Shree Homeo Care & Counselling Centre, led by Dr. Rani Chaudhary (BHMS), located at Kathora Road, Siddhivinayak Nagar, Amravati, Maharashtra 444604."}</T>
              </p>
              <p>
                <T>{"It explains what information may be shared when you browse this website, send an email enquiry, request an appointment by phone or WhatsApp, view embedded maps, or read patient reviews."}</T>
              </p>
            </article>

            <article id="information-collected" className="privacy-section-card">
              <span className="privacy-section-num">02</span>
              <h2><T>{"Information we collect and browser storage"}</T></h2>
              <p>
                <T>{"You can explore all pages, consultation areas, consultant credentials and clinic hours on this website without registering or entering personal data."}</T>
              </p>
              <ul className="privacy-list">
                <li>
                  <strong><T>{"Email enquiry form:"}</T></strong>{' '}
                  <T>{"When you submit the Email Clinic form, you voluntarily provide your name, email address, optional phone number, enquiry topic, subject and message so the clinic can respond to you."}</T>
                </li>
                <li>
                  <strong><T>{"WhatsApp & telephone enquiries:"}</T></strong>{' '}
                  <T>{"When you choose to message the clinic on WhatsApp or call +91 8308344133, your communication is initiated directly by you. Nothing is transmitted from our appointment guide until you actively send the message or place the call."}</T>
                </li>
                <li>
                  <strong><T>{"Language preference storage:"}</T></strong>{' '}
                  <T>{"To remember your chosen language (English, Hindi or Marathi), this website stores a single preference value locally in your browser (localStorage). We do not use advertising cookies, behavioural profiling or cross-site tracking."}</T>
                </li>
              </ul>
            </article>

            <article id="how-we-use" className="privacy-section-card">
              <span className="privacy-section-num">03</span>
              <h2><T>{"How we use your information"}</T></h2>
              <p>
                <T>{"Information you choose to share with Shree Homeo Care & Counselling Centre is used solely to:"}</T>
              </p>
              <ul className="privacy-list">
                <li><T>{"Respond to your email, WhatsApp or telephone enquiries about consultations, counselling availability or clinic timings."}</T></li>
                <li><T>{"Schedule, confirm or reschedule an in-person clinic visit."}</T></li>
                <li><T>{"Provide practical visit guidance, directions or requested clinic information."}</T></li>
              </ul>
              <p>
                <T>{"We never sell, trade, or share your personal contact details with third parties for marketing or promotional purposes."}</T>
              </p>
            </article>

            <article id="health-information" className="privacy-section-card">
              <span className="privacy-section-num">04</span>
              <h2><T>{"Health & sensitive medical information"}</T></h2>
              <p>
                <T>{"Please avoid sending detailed medical histories, diagnostic reports, prescription scans, or highly sensitive personal information through the general website email form or an initial WhatsApp enquiry."}</T>
              </p>
              <p>
                <T>{"Detailed health discussions, medical reports and personal counselling conversations are handled confidentially in person during your scheduled consultation with Dr. Rani Chaudhary. Website enquiries are not monitored for medical emergencies—in an emergency, seek urgent medical care immediately."}</T>
              </p>
            </article>

            <article id="third-party-services" className="privacy-section-card">
              <span className="privacy-section-num">05</span>
              <h2><T>{"Third-party services used on this website"}</T></h2>
              <p>
                <T>{"Certain helpful features on this website connect to trusted external services governed by their own privacy policies:"}</T>
              </p>
              <ul className="privacy-list">
                <li>
                  <strong><T>{"Google Maps:"}</T></strong>{' '}
                  <T>{"Our Home, Contact and Footer sections include embedded Google Maps and direction links to help you locate the clinic. Interacting with or loading Google Maps is governed by Google’s privacy policy and terms."}</T>
                </li>
                <li>
                  <strong><T>{"Google Reviews:"}</T></strong>{' '}
                  <T>{"Public patient review snippets are retrieved on demand through a read-only website endpoint connected to Google Places. This endpoint does not collect visitor or appointment data. Clicking reviewer links opens Google Maps."}</T>
                </li>
                <li>
                  <strong><T>{"Email delivery & webmail links:"}</T></strong>{' '}
                  <T>{"Messages submitted through our Email Clinic form are routed solely for delivery to the clinic’s official inbox (shreehomeoclinic26@gmail.com). Choosing Gmail or your device mail app opens your own email provider."}</T>
                </li>
                <li>
                  <strong><T>{"WhatsApp & social media links:"}</T></strong>{' '}
                  <T>{"Clicking WhatsApp, Facebook or Instagram links takes you to those external platforms, which operate under their respective privacy policies."}</T>
                </li>
              </ul>
              <p className="privacy-external-links">
                <T>{"Learn more about how Google handles map and review services in the"}</T>{' '}
                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
                  <T>{"Google privacy policy"}</T>
                </a>{' '}
                <T>{"and"}</T>{' '}
                <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">
                  <T>{"terms of service"}</T>
                </a>.
              </p>
            </article>

            <article id="illustrative-images" className="privacy-section-card">
              <span className="privacy-section-num">06</span>
              <h2><T>{"Illustrative photos & patient confidentiality"}</T></h2>
              <p>
                <T>{"To protect the dignity and privacy of our patients, consultation and family lifestyle photographs shown across this website are AI-generated illustrative images rather than photographs of actual clinic patients."}</T>
              </p>
              <p>
                <T>{"Information published on this website is intended for general health awareness and consultation preparation and is not a substitute for professional medical diagnosis or evidence-based medical treatment."}</T>
              </p>
            </article>

            <article id="retention-rights" className="privacy-section-card">
              <span className="privacy-section-num">07</span>
              <h2><T>{"Data retention, security & your rights"}</T></h2>
              <p>
                <T>{"We retain enquiry emails and contact correspondence only for as long as reasonably needed to answer your enquiry, coordinate clinic visits, or meet applicable legal and professional obligations."}</T>
              </p>
              <p>
                <T>{"You may contact the clinic at any time to ask what contact information we hold from your website enquiry, or to request correction or deletion of your enquiry details."}</T>
              </p>
            </article>

            <article id="policy-contact" className="privacy-section-card privacy-contact-card">
              <span className="privacy-section-num">08</span>
              <h2><T>{"Policy updates & contacting the clinic"}</T></h2>
              <p>
                <T>{"We may update this Privacy Policy periodically if clinic practices or website features change. The latest version will always be published on this page with an updated effective date."}</T>
              </p>
              <div className="privacy-contact-box">
                <div>
                  <strong><T>{clinic.name}</T></strong>
                  <p><T>{clinic.consultant}</T> ({clinic.qualification})</p>
                  <address><T>{clinic.address}</T></address>
                </div>
                <div className="privacy-contact-links">
                  <Link className="btn" to="/email">
                    <Icon name="mail" size={18} />
                    <T>{"Email the clinic"}</T>
                  </Link>
                  <a className="btn outline" href={phoneHref}>
                    <Icon name="phone" size={17} />
                    {clinic.phone}
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
