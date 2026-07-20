import { motion } from 'framer-motion';
import { html } from './lib.js';
import { fadeUp, staggerParent } from './lib.js';

const DATES = [
  { n: '01', date: '31 Jul 2026', forWhom: 'ITR 1 & ITR 2', desc: 'Individuals and HUFs not requiring an audit.' },
  { n: '02', date: '31 Aug 2026', forWhom: 'ITR 3 & ITR 4', desc: 'Individuals and HUFs with business or professional income — non-audit cases.' },
];

export function DueDates() {
  return html`
    <section class="section" id="deadlines" style=${{ background: 'linear-gradient(180deg, var(--navy-950), var(--ink))', color: '#fff' }}>
      <div class="wrap on-dark">
        <div class="section-head">
          <div>
            <span class="eyebrow">Due dates — F.Y. 2025-26 (A.Y. 2026-27)</span>
            <h2 class="h-title">Two dates. Miss neither.</h2>
          </div>
          <p class="h-sub">We start your filing weeks ahead so you're never racing the deadline.</p>
        </div>

        <${motion.div}
          class="timeline-track"
          variants=${staggerParent(0.12)}
          initial="hidden"
          whileInView="show"
          viewport=${{ once: true, margin: '-80px' }}
        >
          ${DATES.map((d) => html`
            <${motion.div}
              class="tl-item"
              key=${d.n}
              variants=${fadeUp}
              style=${{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.12)' }}
            >
              <span class="tl-num" style=${{ color: '#2fb3bd' }}>${d.n}</span>
              <div class="tl-date" style=${{ color: '#fff' }}>${d.date}</div>
              <div class="tl-for">${d.forWhom}</div>
              <div class="tl-desc" style=${{ color: 'rgba(255,255,255,0.6)' }}>${d.desc}</div>
            <//>
          `)}
        <//>
      </div>
    </section>
  `;
}
