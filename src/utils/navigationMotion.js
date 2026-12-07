// Native scroll, with history restoration and optional short entrance motion.
export function scrollToLocation({ pathname, hash, key, navigationType, previous, positions }) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const samePage = previous?.pathname === pathname;
  const saved = navigationType === 'POP' ? positions.get(key) : undefined;
  let target = null;
  if (hash) {
    try { target = document.getElementById(decodeURIComponent(hash.slice(1))); }
    catch { target = document.getElementById(hash.slice(1)); }
  }
  if (saved !== undefined) window.scrollTo({ top: saved, left: 0, behavior: 'instant' });
  else if (target) target.scrollIntoView({ block: 'start', behavior: samePage && !reduced && navigationType !== 'POP' ? 'smooth' : 'instant' });
  else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  if (previous && !samePage && navigationType !== 'POP' && !reduced && !hash) {
    const main = document.getElementById('main');
    const first = main?.querySelector('section, .page-banner');
    if (first?.animate) return first.animate([{ opacity: 0.84 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' });
  }
  return null;
}

// Stop continuous carousel work outside the viewport and in background tabs.
export function manageCarouselMotion(main) {
  if (!main || !window.IntersectionObserver) return () => {};
  const selector = '.home-review-window, .about-values-viewport';
  const entries = new Map();
  const sync = () => {
    for (const [el, visible] of entries) el.classList.toggle('motion-offscreen', !visible || document.hidden);
  };
  const observer = new IntersectionObserver(changes => {
    for (const entry of changes) if (entries.has(entry.target)) entries.set(entry.target, entry.isIntersecting);
    sync();
  });
  const scan = () => {
    for (const el of entries.keys()) if (!main.contains(el)) { observer.unobserve(el); entries.delete(el); }
    for (const el of main.querySelectorAll(selector)) if (!entries.has(el)) {
      entries.set(el, false); observer.observe(el);
    }
    sync();
  };
  const mutations = new MutationObserver(scan);
  mutations.observe(main, { childList: true, subtree: true });
  document.addEventListener('visibilitychange', sync);
  scan();
  return () => {
    observer.disconnect(); mutations.disconnect(); document.removeEventListener('visibilitychange', sync);
    for (const el of entries.keys()) el.classList.remove('motion-offscreen');
    entries.clear();
  };
}
