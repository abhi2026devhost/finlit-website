import { motion } from 'framer-motion';
import { html } from './lib.js';
import { fadeUp, staggerParent } from './lib.js';
import { IconUser } from './lib.js';

const TEAM = [
  { name: 'Rajeev Menon', role: 'Founder & Chartered Accountant', cred: 'FCA · 14 yrs' },
  { name: 'Aditi Verma', role: 'Senior Tax Practitioner', cred: 'CA, DipIFR · 9 yrs' },
  { name: 'Suresh Iyer', role: 'Capital Gains & Investments Lead', cred: 'CA · 11 yrs' },
  { name: 'Kavya Reddy', role: 'Client Relationship Manager', cred: 'MBA Finance · 6 yrs' },
];

const STATS = [
  { n: 4800, suffix: '+', label: 'Returns filed' },
  { n: 99, suffix: '%', label: 'On-time filing rate' },
  { n: 12, suffix: '', label: 'Years in practice' },
  { n: 4.9, suffix: '/5', label: 'Average client rating', decimals: 1 },
];

export function About() {
  return html`
    <section class="section" id="about">
      <div class="wrap">
        <div class="section-head">
          <div>
            <span class="eyebrow">About Finlit</span>
            <h2 class="h-title">Working professionals who file taxes for a living — not a side gig</h2>
          </div>
          <p class="h-sub">Finlit is a small, senior practice. Every return is reviewed by a qualified chartered accountant before it's filed, and you get one point of contact throughout.</p>
        </div>

        <${motion.div}
          class="grid-4"
          variants=${staggerParent(0.08)}
          initial="hidden"
          whileInView="show"
          viewport=${{ once: true, margin: '-80px' }}
        >
          ${TEAM.map((t) => html`
            <${motion.div} class="team-card" key=${t.name} variants=${fadeUp} whileHover=${{ y: -6 }}>
              <div class="team-photo"><${IconUser} size=${44} /></div>
              <div class="team-body">
                <h4>${t.name}</h4>
                <div class="role">${t.role}</div>
                <div class="cred">${t.cred}</div>
              </div>
            <//>
          `)}
        <//>

        <${motion.div}
          class="stat-strip"
          initial=${{ opacity: 0, y: 20 }}
          whileInView=${{ opacity: 1, y: 0 }}
          viewport=${{ once: true, margin: '-60px' }}
          transition=${{ duration: 0.6 }}
        >
          ${STATS.map((s) => html`
            <div class="stat-cell" key=${s.label}>
              <b>${s.decimals ? s.n.toFixed(s.decimals) : s.n.toLocaleString('en-IN')}${s.suffix}</b>
              <span>${s.label}</span>
            </div>
          `)}
        <//>
      </div>
    </section>
  `;
}
