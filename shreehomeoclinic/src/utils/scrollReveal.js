const GROUPS = [
  '[data-reveal]',
  '.linden-care-card', '.linden-section-head', '.linden-steps > article',
  '.patient-links .centered-head', '.patient-link-grid > a',
  '.doctor-portrait', '.about-doctor-location', '.doctor-copy', '.doctor-detail-card', '.about-credentials-heading',
  '.final-features .centered-head', '.final-feature-row > article',
  '.nature-center', '.nature-service-card', '.home-why-intro', '.home-why-card',
  '.final-prep-grid > *', '.final-appointment-cta > .container',
  '.review-summary-content', '.review-section > .container',
  '.home-visit-heading', '.home-visit-panel', '.clinic-location-panel', '.home-visit-note',
  '.about-intro > .container', '.about-grid > *', '.about-section-heading', '.about-values-carousel', '.about-medical-note',
  '.concern-card', '.steps > article', '.faq-layout > :not(.faq-list)', '.faq-list > details',
  '.treatment-panel', '.condition-detail-intro > *', '.condition-detail-topics > h2', '.condition-detail-tile', '.condition-detail-cta',
  '.booking-guide-intro', '.booking-guide-steps', '.booking-demo-column', '.booking-final-actions',
  '.clinic-mission > .container', '.service-tools', '.contact-card', '.visit-card',
  '.contact-heading', '.contact-information > h2', '.contact-clinic-name', '.contact-info-row', '.contact-booking-panel', '.contact-visit-note',
  '.appointment-grid > *', '.cta-wrap', '.page-banner > .container',
].join(',');

export function installScrollReveal(main) {
  if (!main || !window.IntersectionObserver || !Element.prototype.animate || !window.matchMedia) return () => {};
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 760px)');
  const states = new Map();
  const active = new Map();
  let frame = 0;
  let disposed = false;

  function cancel(el) {
    const animation = active.get(el);
    if (animation) { active.delete(el); animation.cancel(); }
  }
  function play(el) {
    el.classList.remove("reveal-pending");
    if (disposed || reduced.matches || !el.isConnected || el.contains(document.activeElement)) return;
    cancel(el);
    // Individual translate preserves existing card transforms.
    const narrow = mobile.matches || window.innerWidth <= 900;
    const direction = el.dataset.reveal || 'up';

    const rect = el.getBoundingClientRect();
    const travel = Math.min(44, Math.max(0, direction === 'left' ? rect.left : window.innerWidth - rect.right));
    const from = !narrow && direction === 'left' ? `${-travel}px 0px`
      : !narrow && direction === 'right' ? `${travel}px 0px`
      : `0 ${narrow ? 20 : 32}px`;
    const animation = el.animate([
      { opacity: 0.12, translate: from },
      { opacity: 1, translate: '0 0px' },
    ], { duration: mobile.matches ? 300 : 350, easing: 'cubic-bezier(0.2, 0.65, 0.3, 1)' });
    active.set(el, animation);
    const release = () => { if (active.get(el) === animation) active.delete(el); };
    animation.onfinish = release;
    animation.oncancel = release;
  }

  const enter = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const state = states.get(entry.target);
      if (!state || !entry.isIntersecting || !state.armed || reduced.matches) continue;
      state.armed = false;
      play(entry.target);
    }
  }, { rootMargin: "-28px 0px -36px 0px", threshold: 0 });

  // Rearm only after the target clears the viewport buffer.
  const exit = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const state = states.get(entry.target);
      if (!state || entry.isIntersecting) continue;
      state.armed = true;
      cancel(entry.target);
      if (!entry.target.contains(document.activeElement)) entry.target.classList.add("reveal-pending");
    }
  }, { rootMargin: '48px 0px 48px 0px', threshold: 0 });

  function forget(el) {
    enter.unobserve(el);
    exit.unobserve(el);
    cancel(el);
    el.classList.remove("reveal-pending");
    states.delete(el);
  }

  function scan() {
    frame = 0;
    if (disposed || reduced.matches) return;
    const targets = [...main.querySelectorAll(GROUPS)];

    for (const section of main.querySelectorAll('section')) {
      if (section.matches('.linden-hero, .reference-hero, .mint-hero')) continue;
      const container = section.querySelector(':scope > .container') || section;
      const hasSpecificTargets = targets.some(el => section.contains(el));
      if (hasSpecificTargets) {
        for (const heading of container.querySelectorAll(':scope > .centered-head, :scope > .display-heading, :scope > .heading, :scope > h1, :scope > h2')) targets.push(heading);
      } else {

        const children = [...container.children].filter(el => el.matches('h1,h2,h3,p,ul,ol'));
        targets.push(...(children.length ? children : [container]));
      }
    }
    // Explicit child targets take priority; never animate nested targets twice.
    const explicit = [...main.querySelectorAll('[data-reveal]')];
    const unique = [...new Set(targets)].filter(el =>
      el.hasAttribute('data-reveal') || !explicit.some(child => el !== child && el.contains(child)));
    const eligible = new Set(unique.filter(el => !unique.some(other => other !== el && other.contains(el))));
    for (const el of states.keys()) if (!eligible.has(el) || !main.contains(el)) forget(el);
    for (const el of eligible) {
      if (states.has(el)) continue;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) continue;
      // Keep initially visible content readable, including restored scroll positions.
      const armed = rect.top >= window.innerHeight || rect.bottom <= 0;
      states.set(el, { armed });
      if (armed && !el.contains(document.activeElement)) el.classList.add("reveal-pending");
      enter.observe(el);
      exit.observe(el);
    }
  }
  function scheduleScan() { if (!frame && !disposed && !reduced.matches) frame = requestAnimationFrame(scan); }
  const mutations = new MutationObserver(scheduleScan);
  mutations.observe(main, { childList: true, subtree: true });
  function onFocus(event) {
    for (const [el, state] of states) {
      if (!el.contains(event.target)) continue;
      el.classList.remove("reveal-pending");
      state.armed = false;
      cancel(el);
    }
  }
  function onPreference() {
    if (reduced.matches) {
      if (frame) { cancelAnimationFrame(frame); frame = 0; }
      for (const el of states.keys()) forget(el);
    } else scheduleScan();
  }
  main.addEventListener('focusin', onFocus);
  window.addEventListener('resize', scheduleScan, { passive: true });
  reduced.addEventListener('change', onPreference);
  scheduleScan();
  return () => {
    disposed = true;
    if (frame) cancelAnimationFrame(frame);
    mutations.disconnect();
    enter.disconnect();
    exit.disconnect();
    for (const el of active.keys()) cancel(el);
    for (const el of states.keys()) el.classList.remove("reveal-pending");
    states.clear();
    main.removeEventListener('focusin', onFocus);
    window.removeEventListener('resize', scheduleScan);
    reduced.removeEventListener('change', onPreference);
  };
}
