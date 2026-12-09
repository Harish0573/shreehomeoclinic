import {T} from '../i18n/LanguageContext';
import React from 'react';
import DoctorProfile from '../components/DoctorProfile';
import CTA from '../components/CTA';
// OurConsultant.css is loaded in App.jsx alongside About.css to retain stylesheet precedence.

export default function OurConsultant(){
  return <div className="about-page consultant-page">
    <section id="consultant" className="about-intro consultant-intro"><div className="container">
      <h1><T>{"Meet Our Consultant"}</T></h1>
    </div></section>
    <DoctorProfile/>
    <CTA/>
  </div>;
}
