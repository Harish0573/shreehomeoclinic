import {T} from '../i18n/LanguageContext';
import React from "react";
import "./NotFound.css";
import { Link } from "react-router-dom";
export default function NotFound() {
  return <section className="section not-found-page"><div className="container"><h1><T>{"Page not found"}</T></h1><p className="body-copy"><T>{"The requested page could not be found."}</T></p><Link className="btn" to="/"><T>{"Back to Home"}</T></Link></div></section>;
}
