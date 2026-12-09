import {T} from './i18n/LanguageContext';
import React, { useEffect, useLayoutEffect, useRef } from "react";
import { Routes, Route, useLocation, useNavigationType, Navigate } from "react-router-dom";
import MobileNavigation from "./components/MobileNavigation";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import "./pages/OurConsultant.css";
import Services from "./pages/Services";
import ConditionDetail from "./pages/ConditionDetail";
import { concerns } from "./data/clinic";
import Contact from "./pages/Contact";
import Appointment from "./pages/Appointment";
import Privacy from "./pages/Privacy";
import EmailClinic from "./pages/EmailClinic";
import NotFound from "./pages/NotFound";
// Shared CSS is intentionally loaded after the base page/component styles.
import "./styles/Global.css";
import "./components/MobileNavigation.css";
import "./styles/Typography.css";
import OurConsultant from "./pages/OurConsultant";
import "./pages/Home.css";
import "./styles/Motion.css";
import "./styles/Layout.css";
import "./components/LanguageSelector.css";
import "./components/Header.css";
import {useLanguage} from "./i18n/LanguageContext";
import { scrollToLocation, manageCarouselMotion } from "./utils/navigationMotion";
import { installScrollReveal } from "./utils/scrollReveal";
import { measureViewportChrome } from "./utils/viewportChrome";

const titles = { "/": "Home", "/about": "About Us", "/services": "Services", "/contact": "Contact Us", "/appointment": "Book Appointment", "/privacy": "Privacy Policy", "/consultant": "Our Consultant", "/email": "Email Clinic" };
function PageNavigation() {
  const {lang,t}=useLanguage();
  useLayoutEffect(() => measureViewportChrome(), []);
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const previous = useRef(null);
  const positions = useRef(new Map());
  useLayoutEffect(() => {
    const old = history.scrollRestoration;
    history.scrollRestoration = "manual";
    return () => { history.scrollRestoration = old; };
  }, []);
  useLayoutEffect(() => {
    const pagePath = pathname.replace(/\/+$/, "").toLowerCase() || "/";
    const pageTitle = Object.hasOwn(titles, pagePath) ? titles[pagePath] : concerns.find(c => pagePath === `/services/${c.id}`)?.title || "Page not found";
    document.title = `Shree Homeo Clinic | ${pageTitle}`;
    const animation = scrollToLocation({ pathname, hash, key, navigationType, previous: previous.current, positions: positions.current });
    previous.current = { pathname, hash, key };
    const save = () => {
      positions.current.set(key, window.scrollY);
      if (positions.current.size > 100) positions.current.delete(positions.current.keys().next().value);
    };
    save();
    window.addEventListener("scroll", save, { passive: true });
    return () => { window.removeEventListener("scroll", save); animation?.cancel(); };
  }, [pathname, hash, key, navigationType]);
  useEffect(()=>{const p=pathname.replace(/\/+$/, "").toLowerCase() || "/";document.title=`Shree Homeo Clinic | ${t(titles[p] || concerns.find(c=>p===`/services/${c.id}`)?.title || "Page not found")}`},[pathname,lang]);
  useEffect(() => installScrollReveal(document.getElementById("main")), [pathname]);
  useEffect(() => manageCarouselMotion(document.getElementById("main")), [pathname]);
  return null;
}
const routeOrder = {
  "/": 0,
  "/about": 1,
  "/services": 2,
  "/consultant": 3,
  "/contact": 4,
  "/email": 4.5,
  "/appointment": 5,
  "/privacy": 6,
};

function getRouteRank(pathname) {
  const clean = pathname.replace(/\/+$/, "").toLowerCase() || "/";
  if (Object.hasOwn(routeOrder, clean)) return routeOrder[clean];
  if (clean.startsWith("/services/")) return 2.5;
  return 7;
}

export default function App() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const currentPath = location.pathname.replace(/\/+$/, "").toLowerCase() || "/";
  const transitionRef = useRef({ path: currentPath, direction: "none" });

  if (transitionRef.current.path !== currentPath) {
    const prevRank = getRouteRank(transitionRef.current.path);
    const nextRank = getRouteRank(currentPath);
    let direction = "fade";
    if (nextRank > prevRank) direction = "forward";
    else if (nextRank < prevRank) direction = "backward";
    else if (navigationType === "POP") direction = "backward";
    transitionRef.current = { path: currentPath, direction };
  }

  const transitionDirection = transitionRef.current.direction;

  // Redirect old single-page bookmarks (e.g. /#appointment).
  const legacy = location.hash.slice(1);
  if (location.pathname === "/" && ["home","about","services","consultant","contact","appointment"].includes(legacy)) {
    return <Navigate to={legacy === "home" ? "/" : `/${legacy}`} replace />;
  }
  if (location.pathname === "/about" && location.hash === "#consultant") return <Navigate to="/consultant#consultant" replace />;
  return <>
    <PageNavigation />
    <a className="skip" href="#main"><T>{"Skip to content"}</T></a>
    <Header />
    <main id="main" tabIndex={-1}>
      <div
        key={currentPath}
        className={`page-transition-view${transitionDirection !== "none" ? ` is-${transitionDirection}` : ""}`}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:conditionId" element={<ConditionDetail />} />
          <Route path="/consultant" element={<OurConsultant />} />
          <Route path="/blogs" element={<Navigate to="/" replace />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/patient-information" element={<Navigate to="/consultant" replace />} />
          <Route path="/appointment" element={<Appointment />} />
          <Route path="/reviews" element={<Navigate to="/#reviews" replace />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/email" element={<EmailClinic />} />
          <Route path="/email-us" element={<Navigate to="/email" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </main>
    <Footer />
    <MobileNavigation />
  </>;
}
