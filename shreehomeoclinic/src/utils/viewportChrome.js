// Measure only when layout sizes change; no scroll listeners or scroll interception.
export function measureViewportChrome() {
  const root = document.documentElement;
  const items = [
    ['--brand-height', document.querySelector('.scroll-brand-header')],
    ['--nav-height', document.querySelector('.sticky-navigation')],
    ['--action-bar-height', document.querySelector('.mobile-bottom-nav')],
  ];
  const measure = () => {
    for (const [name, node] of items) {
      const value = `${node ? node.getBoundingClientRect().height : 0}px`;
      if (root.style.getPropertyValue(name) !== value) root.style.setProperty(name, value);
    }
  };
  measure();
  const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : null;
  for (const [,node] of items) if (node) observer?.observe(node);
  window.addEventListener('resize', measure, {passive:true});
  return () => {
    observer?.disconnect();
    window.removeEventListener('resize', measure);
    for (const [name] of items) root.style.removeProperty(name);
  };
}
