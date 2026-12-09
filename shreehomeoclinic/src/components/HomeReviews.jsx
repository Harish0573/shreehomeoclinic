import {T} from '../i18n/LanguageContext';
import React, { useEffect, useRef, useState } from 'react';
import { googleProfile, googleReviewLink, reviewClips } from '../data/reviews';
import ReviewClips from './ReviewClips';

const safeUrl = value => {
  try { const url = new URL(value); return url.protocol === 'https:' ? url.href : undefined; } catch { return undefined; }
};

// Fictional UI fixtures, compiled out of production builds.
const demoReviews = import.meta.env.DEV ? [
  { id: 'demo-1', name: 'Ananya (sample)', rating: 5, text: 'The appointment instructions were easy to follow.', demo: true },
  { id: 'demo-2', name: 'Rahul (sample)', rating: 4, text: 'I could find the clinic address and opening hours easily.', demo: true },
  { id: 'demo-3', name: 'Sneha (sample)', rating: 5, text: 'The WhatsApp enquiry option was convenient.', demo: true },
  { id: 'demo-4', name: 'Amit (sample)', rating: 5, text: 'The website explains the consultation process clearly.', demo: true },
  { id: 'demo-5', name: 'Priya (sample)', rating: 4, text: 'The contact information was easy to locate.', demo: true },
] : [];

function ReviewCard({ review, duplicate = false }) {
  const author = safeUrl(review.authorUrl);
  const photo = safeUrl(review.photoUrl);
  return <article className="home-review-card">
    <div className="home-review-card-top">
      <div className="live-review-author">
        {photo && <img src={photo} alt="" width="30" height="30" loading="lazy" referrerPolicy="no-referrer"/>}
        <h3>{author ? <a href={author} target="_blank" rel="noopener noreferrer" tabIndex={duplicate ? -1 : undefined}>{review.name}</a> : review.name}</h3>
      </div>
      <div className="home-review-card-rating">
        <span className="review-score">{review.rating.toFixed(1)}</span>
        <span className="review-stars" aria-label={`${review.rating} out of 5 stars`}>{'★'.repeat(review.rating)}{'☆'.repeat(5-review.rating)}</span>
      </div>
    </div>
    {review.text && <p>{review.text}</p>}
    {review.demo ? <span className="live-review-source"><T>{"Fictional sample"}</T></span> : <a className="live-review-source" href={safeUrl(review.url) || googleProfile} target="_blank" rel="noopener noreferrer" tabIndex={duplicate ? -1 : undefined}><T>{"View original ↗"}</T></a>}
  </article>;
}

export default function HomeReviews() {
  const sectionRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [data, setData] = useState({ reviews: [], attributions: [] });
  const [status, setStatus] = useState('loading');
  useEffect(() => {
    const controller = new AbortController();
    let started = false;
    const load = async () => {
      if (started) return;
      started = true;
      try {
        const response = await fetch('/api/reviews', { signal: controller.signal, cache: 'no-store' });
        if (!response.ok) throw new Error('Reviews unavailable');
        const next = await response.json();
        if (!Array.isArray(next.reviews)) throw new Error('Invalid review response');
        if (!controller.signal.aborted) { setData(next); setStatus('ready'); }
      } catch { if (!controller.signal.aborted) setStatus('unavailable'); }
    };
    // Request current reviews only as visitors approach this section, once per visit.
    const observer = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); void load(); }
    }, { rootMargin: '250px' }) : null;
    if (observer && sectionRef.current) observer.observe(sectionRef.current); else void load();
    return () => { observer?.disconnect(); controller.abort(); };
  }, []);
  const showDemo = import.meta.env.DEV && (new URLSearchParams(window.location.search).get('demoReviews') === '1' || (!data.reviews.length && status !== 'loading'));
  const reviews = showDemo ? demoReviews : data.reviews;
  const canSlide = reviews.length > 1;
  return <section ref={sectionRef} id="reviews" className="home-reviews" aria-labelledby="home-reviews-title">
    <div className="container review-summary-content">
      <span className="eyebrow"><T>{"PATIENT REVIEWS"}</T></span>
      <h2 id="home-reviews-title" className="display-heading"><T>{"Patient reviews & experiences"}</T></h2>
      {showDemo && <p className="review-demo-label" role="status"><T>{"Sample reviews · Development only"}</T></p>}
      {reviews.length ? <>
        <div className={`home-review-window ${canSlide ? 'is-sliding' : ''} ${paused ? 'is-paused' : ''}`} tabIndex={canSlide ? 0 : undefined} role="region" aria-label="Patient feedback. Focus or touch to stop animation and scroll through reviews." onFocus={() => setPaused(true)} onPointerDown={() => setPaused(true)}>
          <div className="home-review-track" style={{'--review-duration': `${Math.max(26, reviews.length * 10)}s`}}>
            <div className="home-review-group">{reviews.map(review => <ReviewCard key={review.id} review={review}/>)}</div>
            {canSlide && <div className="home-review-group home-review-copy" aria-hidden="true" inert>{reviews.map(review => <ReviewCard key={review.id} review={review} duplicate/>)}</div>}
          </div>
        </div>

        {!showDemo && <><div className="live-review-attribution"><a href={googleProfile} target="_blank" rel="noopener noreferrer"><T>{"Google Maps"}</T></a> <T>{"· Sorted by relevance ·"}</T> <a href="https://support.google.com/contributionpolicy/answer/7400114" target="_blank" rel="noopener noreferrer"><T>{"Review policy"}</T></a></div>
        {data.attributions?.map((a,i) => <div key={i} className="live-review-attribution">{safeUrl(a.providerUri) ? <a href={safeUrl(a.providerUri)} target="_blank" rel="noopener noreferrer">{a.provider}</a> : a.provider}</div>)}
        <p className="review-listing-note"><T>{"Individual feedback reflects personal experiences, not evidence of treatment effectiveness."}</T></p></>}
      </> : <p className="review-listing-note" role="status"><T>{status === 'loading' ? 'Loading patient feedback…' : status === 'ready' ? 'No public reviews returned yet.' : 'Patient feedback is temporarily unavailable.'}</T> {status !== 'loading' && <a href={googleProfile} target="_blank" rel="noopener noreferrer"><T>{"View reviews on Google Maps ↗"}</T></a>}</p>}
      <div className="review-text-links"><a className="text-link" href={googleReviewLink} target="_blank" rel="noopener noreferrer"><T>{"Share feedback ↗"}</T></a></div>
    </div>
    {reviewClips.length > 0 && <ReviewClips/>}
  </section>;
}
