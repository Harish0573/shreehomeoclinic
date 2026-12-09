import {T} from '../i18n/LanguageContext';
import React from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import { clinic, whatsappLink } from '../data/clinic';
import LocationPanel from './LocationPanel';
import { googleDirections, googleProfile } from '../data/reviews';

const phoneHref = `tel:+${clinic.phone.replace(/\D/g, '')}`;

export default function HomeVisit() {
  return (
    <section id="visit" className="home-visit" aria-labelledby="home-visit-title">
      <div className="container">
        <div className="home-visit-heading">
          <span className="home-visit-kicker"><T>{"PLAN YOUR VISIT"}</T></span>
          <h2 id="home-visit-title"><T>{"Visit the clinic"}</T></h2>
          <p><T>{"Find Shree Homeo Care & Counselling Centre in Amravati. Call ahead or message us to confirm your consultation."}</T></p>
        </div>

        <div className="home-visit-grid compact-visit-grid visit-map-left">
          <LocationPanel compact />
          <div className="home-visit-details">
            <article className="home-visit-panel">
              <h3><Icon name="clock" size={18}/> <T>{"Opening hours"}</T></h3>
              <table className="home-visit-hours">
                <caption className="sr-only"><T>{"Weekly clinic consultation hours"}</T></caption>
                <tbody>
                  <tr>
                    <th scope="row"><T>{"Monday – Saturday"}</T></th>
                    <td><span><T>{"11 AM–2 PM"}</T></span><span><T>{"6 PM–9 PM"}</T></span></td>
                  </tr>
                  <tr>
                    <th scope="row"><T>{"Sunday"}</T></th>
                    <td><a href={phoneHref}><T>{"Confirm by phone"}</T></a></td>
                  </tr>
                </tbody>
              </table>
            </article>

            <div className="visit-reach-heading"><h3><T>{"Reach us"}</T></h3></div>
            <article className="home-visit-panel visit-contact-card">
              <div className="home-visit-contact-row">
                <span className="home-visit-icon"><Icon name="pin" size={20}/></span>
                <div><h3><T>{"Clinic address"}</T></h3><a href={googleProfile} target="_blank" rel="noopener noreferrer">{clinic.address}</a><small><T>{"Near Shree Gajannan Temple"}</T></small>
                  <a className="visit-directions-inline" href={googleDirections} target="_blank" rel="noopener noreferrer"><T>{"Get directions"}</T> <Icon name="arrow" size={15}/></a>
                </div>
              </div>
            </article>
            <article className="home-visit-panel visit-contact-card">
              <div className="home-visit-contact-row">
                <span className="home-visit-icon"><Icon name="phone" size={20}/></span>
                <div><h3><T>{"Call the clinic"}</T></h3><a href={phoneHref}>{clinic.phone}</a><small><T>{"Appointments and enquiries"}</T></small></div>
              </div>
            </article>
            <article className="home-visit-panel visit-contact-card">
              <div className="home-visit-contact-row">
                <span className="home-visit-icon"><Icon name="whatsapp" size={20}/></span>
                <div><h3><T>{"WhatsApp"}</T></h3><a href={whatsappLink()} target="_blank" rel="noopener noreferrer"><T>{"Message us"}</T></a><small><T>{"Consultation enquiries and appointment requests"}</T></small></div>
              </div>
            </article>
            <article className="home-visit-panel visit-contact-card">
              <div className="home-visit-contact-row">
                <span className="home-visit-icon"><Icon name="mail" size={20}/></span>
                <div><h3><T>{"Email"}</T></h3><Link to="/email">{clinic.email}</Link><small><T>{"Send an email via form"}</T></small></div>
              </div>
            </article>
          </div>

        </div>
        <p className="home-visit-note"><T>{"Please confirm consultation hours with the clinic before visiting. Use the directions link or enable map interaction to explore the location."}</T></p>
      </div>
    </section>
  );
}
