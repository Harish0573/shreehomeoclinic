import {T} from '../i18n/LanguageContext';
import React from 'react';import {faqs} from '../data/clinic';
export default function FAQ(){return <div className="faq-list">{faqs.map(([q,a])=><details key={q}><summary><T>{q}</T><span aria-hidden="true">+</span></summary><p><T>{a}</T></p></details>)}</div>}
