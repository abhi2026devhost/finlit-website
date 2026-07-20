import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { html, useState, useEffect } from './lib.js';
import { IconMenu, IconClose, IconPhone } from './lib.js';

const LINKS = [
  ['Services', '#services'],
  ['Who Should File', '#who'],
  ['Due Dates', '#deadlines'],
  ['About', '#about'],
  ['Reviews', '#reviews'],
  ['Contact', '#contact'],
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return html`
    <${React.Fragment}>
    <${motion.header}
      class=${`nav ${scrolled || open ? 'scrolled' : ''}`}
      initial=${{ y: -80 }}
      animate=${{ y: 0 }}
      transition=${{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div class="wrap nav-inner">
        <a href="#top" class="brand" aria-label="Finlit home">
          <div class="brand-chip"><img src="assets/logo.png" alt="Finlit Tax & Accounting Services" /></div>
        </a>

        <nav class="nav-links" aria-label="Primary">
          ${LINKS.map(([label, href]) => html`<a href=${href} key=${label}>${label}</a>`)}
        </nav>

        <div class="nav-cta">
          <span class="nav-phone"><${IconPhone} size=${15} />+91 12345 67890</span>
          <a href="#contact" class="btn btn-primary btn-sm">File My ITR</a>
          <button class="nav-burger" aria-label="Open menu" onClick=${() => setOpen(true)}>
            <${IconMenu} size=${24} />
          </button>
        </div>
      </div>
    <//>

    <${AnimatePresence}>
      ${open && html`
        <${motion.div}
          class="mobile-menu"
          initial=${{ opacity: 0 }}
          animate=${{ opacity: 1 }}
          exit=${{ opacity: 0 }}
          transition=${{ duration: 0.3 }}
        >
          <button class="nav-burger" style=${{ position: 'absolute', top: 24, right: 24 }} onClick=${() => setOpen(false)} aria-label="Close menu">
            <${IconClose} size=${26} />
          <//>
          ${LINKS.map(([label, href], i) => html`
            <${motion.a}
              key=${label}
              href=${href}
              onClick=${() => setOpen(false)}
              initial=${{ opacity: 0, x: -16 }}
              animate=${{ opacity: 1, x: 0 }}
              transition=${{ delay: 0.05 * i, duration: 0.4 }}
            >${label}<//>
          `)}
          <a href="#contact" class="btn btn-primary" style=${{ marginTop: 24 }} onClick=${() => setOpen(false)}>File My ITR</a>
        <//>
      `}
    <//>
    <//>
  `;
}
