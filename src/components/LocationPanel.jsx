import {T} from '../i18n/LanguageContext';
import React, {useState} from 'react';
import Icon from './Icon';
import {clinic} from '../data/clinic';
import {googleEmbed, googleDirections, googleProfile} from '../data/reviews';

// The branded overview is an illustration, not a geographic street map.
// Load the real map only on request, so scrolling does not get intercepted.
export default function LocationPanel({compact = false}) {
  const [loaded, setLoaded] = useState(false);
  const [interactive, setInteractive] = useState(false);
  if (compact) return <article className="clinic-location-panel visit-location-panel">
    <div className="visit-map-heading">
      <span className="home-visit-icon"><Icon name="pin" size={20}/></span>
      <div><h3><T>{"Clinic location"}</T></h3><p><T>{"Kathora Road, Amravati"}</T></p></div>
      <button className="visit-map-toggle" type="button" aria-pressed={interactive} aria-controls="visit-map-frame" onClick={()=>setInteractive(value=>!value)}><T>{interactive?'Disable map interaction':'Interact with map'}</T></button>
    </div>
    <div className="visit-map-frame" id="visit-map-frame">
      <iframe title="Google Maps location of Shree Homeo Care & Counselling Centre, Amravati" src={googleEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen tabIndex={interactive?0:-1} style={{pointerEvents:interactive?'auto':'none'}} />
    </div>
    <a className="home-visit-map-link" href={googleDirections} target="_blank" rel="noopener noreferrer"><Icon name="pin" size={18}/> <T>{"Open in Google Maps for directions"}</T> <Icon name="arrow" size={17}/></a>
  </article>;
  return <article className="clinic-location-panel">
    <div className="location-visual">
      <svg className="location-decoration" viewBox="0 0 600 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <circle cx="300" cy="153" r="138" fill="#d5eaf1" stroke="#c4dfe8"/>
        <circle cx="300" cy="153" r="104" fill="#e2f1f5" stroke="#bcdce6"/>
        <circle cx="300" cy="153" r="69" fill="#f4fafc" stroke="#b5d7e2" strokeDasharray="5 7"/>
      </svg>
      <span className="location-visual-label"><Icon name="pin" size={15}/> <T>{"AMRAVATI, MAHARASHTRA"}</T></span>
      <div className="location-visual-center">
        <span className="location-marker"><Icon name="pin" size={37}/></span>
        <div className="location-marker-caption"><strong><T>{clinic.name}</T></strong><span><T>{"Kathora Road · Amravati"}</T></span></div>
      </div>
      <small className="location-illustration-note"><T>{"Location illustration · not a street map"}</T></small>
    </div>
    <div className="location-information">
      <span className="eyebrow"><T>{"CLINIC LOCATION"}</T></span>
      <h3><T>{"Find us on Kathora Road"}</T></h3>
      <p><T>{clinic.address}</T></p>
      <div className="location-landmark"><Icon name="pin" size={19}/><div><strong><T>{"Nearby landmarks"}</T></strong><p><T>{"Near Shree Gajannan Temple."}</T></p></div></div>
      <div className="location-actions">
        <a className="btn" href={googleDirections} target="_blank" rel="noopener noreferrer"><Icon name="guidance" size={19}/> <T>{"Get directions"}</T> <Icon name="arrow" size={17}/></a>
        <button className="btn outline" type="button" aria-expanded={loaded} onClick={()=>setLoaded(value=>!value)}><Icon name={loaded?'x':'pin'} size={18}/><T>{loaded?'Hide interactive map':'Show interactive map'}</T></button>
      </div>
      <small><T>{"Confirm the clinic location before travelling."}</T></small>
    </div>
    {loaded && <div className="location-live-map">
      <div className="location-live-toolbar"><span><T>{"Interactive map · Google Maps"}</T></span><a href={googleProfile} target="_blank" rel="noopener noreferrer"><T>{"Open in Maps ↗"}</T></a></div>
      <iframe title="Google Maps location of Shree Homeo Care & Counselling Centre, Amravati" src={googleEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
    </div>}
  </article>;
}
