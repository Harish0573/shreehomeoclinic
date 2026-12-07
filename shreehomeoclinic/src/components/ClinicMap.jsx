import {T} from '../i18n/LanguageContext';
import React from 'react';
import LocationPanel from './LocationPanel';
export default function ClinicMap() {
  return <section className="section map-section" aria-labelledby="clinic-location-title">
    <div className="container">
      <span className="eyebrow"><T>{"PLAN YOUR JOURNEY"}</T></span>
      <h2 id="clinic-location-title" className="display-heading"><T>{"Visit Shree Homeo Care & Counselling Centre"}</T></h2>
      <div className="clinic-location-wrap"><LocationPanel /></div>
    </div>
  </section>;
}
