import {T} from '../i18n/LanguageContext';
import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { clinic, concerns } from '../data/clinic';
import SymptomIcon from '../components/SymptomIcon';
import Icon from '../components/Icon';
import NotFound from './NotFound';
import './ConditionDetail.css';

export default function ConditionDetail() {
  const { conditionId } = useParams();
  const concern = concerns.find(item => item.id === conditionId);
  if (!concern) return <NotFound />;


  return (
    <section className="section condition-detail" key={concern.id}>
      <div className="container">


        <div className="condition-detail-intro">
          <div className="condition-detail-copy" data-reveal="left">
            <span className="eyebrow"><T>{"CONSULTATION AREA"}</T></span>
            <h1><T>{concern.title}</T></h1>
            <p><T>{concern.text}</T></p>
            <Link className="btn" to="/appointment">
              <T>{"Book an appointment"}</T> <Icon name="arrow" size={17} />
            </Link>
          </div>
          <img
            className="condition-detail-cover" data-reveal="right"
            src={`/images/conditions/${concern.id}.webp`}
            alt={`AI-generated illustrative consultation for ${concern.title}`}
            width="1100"
            height="619"
            decoding="async"
          />
        </div>

        
        <div className="condition-detail-topics">
          <h2><T>{"Concerns you can discuss"}</T></h2>
          <ul className="condition-detail-gallery">
            {concern.topics.map(topic => (
              <li key={topic} className="condition-detail-tile">
                <SymptomIcon topic={topic} />
                <h3><T>{topic}</T></h3>
              </li>
            ))}
          </ul>

        </div>

        <div className="condition-detail-cta">
          <div className="condition-detail-cta-copy">
            <span className="eyebrow"><T>{"BOOK APPOINTMENT"}</T></span>
            <h2><T>{"Personalised consultation and professional guidance are available for these concerns."}</T></h2>
            <p>
              <T>{"If you would like to discuss any of the symptoms listed above, you can request an appointment for a detailed consultation and guidance."}</T>
            </p>
          </div>
          <div className="condition-detail-consultant">
            <img src="/images/dr-rani-chaudhary.webp" alt={`${clinic.consultant} at the clinic`} width="1080" height="651" loading="lazy" decoding="async" />
            <div><strong><T>{clinic.consultant}</T></strong><span><T>{"BHMS · Homeopath & Counsellor"}</T></span><Link className="text-link" to="/consultant"><T>{"Meet our consultant"}</T> <Icon name="arrow" size={15}/></Link></div>
          </div>
          <div className="condition-detail-actions">
            <Link className="text-link" to="/services#health-concerns"><T>{"← All consultation areas"}</T></Link>
            <Link className="btn condition-detail-book-btn" to="/appointment">
              <T>{"Book an appointment"}</T> <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
