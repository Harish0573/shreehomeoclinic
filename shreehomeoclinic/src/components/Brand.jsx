import {T} from '../i18n/LanguageContext';
import React from "react";
import { Link } from "react-router-dom";
import {clinic} from "../data/clinic";

export default function Brand(){
  return <Link className="brand" to="/" aria-label={`${clinic.consultant} — ${clinic.name}, Amravati, home`}>
    <span className="logo">{clinic.logo?<img src={clinic.logo} alt="Shree Homeo Care" width="1344" height="1170"/>:<img src="/icons/clinic-mark.svg" alt="" width="52" height="52"/>}</span>
    <span className="brand-copy">
      <strong>{clinic.consultant}</strong>
      <small><span className="brand-clinic">{clinic.name.toUpperCase()}</span><span className="brand-city"><T>{"AMRAVATI"}</T></span></small>
    </span>
  </Link>
}
