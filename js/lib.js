import React from 'react';
import htm from 'htm';

export const html = htm.bind(React.createElement);
export const { useState, useEffect, useRef, useCallback } = React;

/* Shared motion variants (used with framer-motion's `variants` prop) */
export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export const staggerParent = (stagger = 0.09, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export const springy = { type: 'spring', stiffness: 260, damping: 24 };

/* Tiny hook: count a number up when a boolean "start" flips true */
export function useCountUp(target, start, duration = 1400) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return value;
}

/* ---------------- Icon set (inline SVG, stroke-based, single weight) ---------------- */
const I = (path, extra = {}) => (props = {}) =>
  html`<svg xmlns="http://www.w3.org/2000/svg" width=${props.size || 22} height=${props.size || 22} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width=${props.sw || 1.8} stroke-linecap="round" stroke-linejoin="round" style=${props.style} class=${props.className} ...${extra}>${path}</svg>`;

export const IconUser = I(html`<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1.4-4 4-6 7.5-6s6.1 2 7.5 6"/>`);
export const IconBriefcase = I(html`<rect x="3" y="7.5" width="18" height="12" rx="2"/><path d="M8 7.5V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1.5M3 12.5h18"/>`);
export const IconTrend = I(html`<path d="M4 16l5-5 4 3 7-8"/><path d="M14 6h6v6"/>`);
export const IconCoins = I(html`<ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v10c0 1.66 2.7 3 6 3s6-1.34 6-3"/><path d="M15 7v3M21 10c0-1.66-2.24-3-5-3M21 10v7c0 1.3-1.7 2.4-4 2.85M21 10v3M21 17c0 1.3-1.7 2.4-4 2.85"/>`);
export const IconShield = I(html`<path d="M12 3l7 3v5c0 4.6-3 8.2-7 10-4-1.8-7-5.4-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>`);
export const IconHand = I(html`<path d="M3 12l4-1 5 1 5-2 4 2"/><path d="M12 20c-2.5 0-5-1.5-6.5-4"/><circle cx="14" cy="6" r="2.4"/>`);
export const IconBank = I(html`<path d="M4 10l8-5 8 5"/><path d="M5 10v9M9.5 10v9M14.5 10v9M19 10v9M3 21h18"/>`);
export const IconDoc = I(html`<path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v5h5"/><path d="M9 13.5l2 2 4-4.2"/>`);
export const IconCheck = I(html`<path d="M20 6L9 17l-5-5"/>`);
export const IconArrowRight = I(html`<path d="M4 12h15M13 5l7 7-7 7"/>`);
export const IconPhone = I(html`<path d="M4 5c0-1.1.9-2 2-2h2.2c.5 0 .96.34 1.1.83l1 3.6a1.2 1.2 0 0 1-.34 1.2L8.6 10c1 2.4 3 4.4 5.4 5.4l1.4-1.36a1.2 1.2 0 0 1 1.2-.3l3.6 1c.5.13.83.58.83 1.1V18c0 1.1-.9 2-2 2h-1C10.5 20 4 13.5 4 6V5z"/>`);
export const IconMail = I(html`<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6 8.5-6"/>`);
export const IconPin = I(html`<path d="M12 21s7-6.3 7-11.5A7 7 0 0 0 5 9.5C5 14.7 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.4"/>`);
export const IconMenu = I(html`<path d="M4 7h16M4 12h16M4 17h16"/>`);
export const IconClose = I(html`<path d="M6 6l12 12M18 6L6 18"/>`);
export const IconPlay = I(html`<path d="M7 4.5v15l13-7.5-13-7.5z" fill="currentColor" stroke="none"/>`, {});
export const IconCalendar = I(html`<rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>`);
export const IconAward = I(html`<circle cx="12" cy="8.5" r="5"/><path d="M8.2 12.8L7 21l5-3 5 3-1.2-8.2"/>`);
export const IconClock = I(html`<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>`);
export const IconRupee = I(html`<path d="M7 4h10M7 9h10M7 4c4 0 6 1.5 6 4s-2 4-6 4h-1l7 7"/>`);
