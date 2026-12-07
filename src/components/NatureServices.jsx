import {T} from '../i18n/LanguageContext';
import React from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import { services } from '../data/clinic';

// Keep each image associated with its service even when filters change.
const photos = [
  {src:'/images/homeopathic-globules-consultation.webp', alt:'AI-generated illustrative photograph of homeopathic globules and a remedy bottle', width:900, height:600, position:'50% 50%'},
  {src:'/images/illustrative-personal-counselling.webp', alt:'AI-generated illustrative personal counselling', width:900, height:600, position:'50% 50%'},
  {src:'/images/conditions/counselling.webp', alt:'AI-generated illustrative emotional well-being consultation', width:1100, height:619, position:'50% 50%'},
  {src:'/images/conditions/piles.webp', alt:'AI-generated illustrative individual health consultation', width:1100, height:619, position:'50% 50%'}
];
const topics = [ ['leaf','Consultation'],['chat','Counselling'],['heart','Health guidance'],['smile','Well-being'],['user','Meet your doctor'],['pin','Plan your visit'] ];
export function ServiceArt({service,index}) {
  const photo = photos[index] || photos[0];
  return <div className="nature-service-art"><img src={photo.src} alt={photo.alt} loading="lazy" width={photo.width} height={photo.height} style={{objectPosition:photo.position}}/><span className="nature-art-label"><Icon name={service.icon} size={17}/><T>{service.category}</T></span></div>;
}
export default function NatureServices(){return <>
  <section className="section nature-services" aria-labelledby="nature-services-title"><div className="container"><div className="nature-center"><span className="eyebrow"><T>{"OUR SERVICES"}</T></span><h2 id="nature-services-title" className="display-heading"><T>{"Consultation & counselling"}</T></h2><p className="body-copy"><T>{"Find the right starting point for your visit."}</T></p></div><div className="nature-service-grid">{services.slice(0,3).map((s,i)=><article className="nature-service-card" key={s.title}><ServiceArt service={s} index={i}/><div className="nature-service-body"><h3><T>{s.title}</T></h3><p><T>{s.text}</T></p><Link className="text-link" to="/services"><T>{"Explore service"}</T> <Icon name="arrow" size={16}/></Link></div></article>)}</div><div className="nature-center"><Link to="/services" className="btn outline"><T>{"View all services & consultant"}</T> <Icon name="arrow" size={18}/></Link></div></div></section>
</>}
