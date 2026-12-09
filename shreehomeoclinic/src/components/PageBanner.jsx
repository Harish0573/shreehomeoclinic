import {T} from '../i18n/LanguageContext';
import React from 'react';
export default function PageBanner({title,children}) {
  return <section className="page-banner"><div className="container"><span className="eyebrow"><T>{"SHREE HOMEO CARE & COUNSELLING CENTRE"}</T></span><h1><T>{title}</T></h1>{children && <p>{children}</p>}</div></section>;
}
