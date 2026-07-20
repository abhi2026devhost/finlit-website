import { motion } from 'framer-motion';
import { html } from './lib.js';
import { fadeUp, staggerParent } from './lib.js';
import { IconDoc, IconTrend, IconBank, IconHand, IconBriefcase, IconRupee } from './lib.js';

const SERVICES = [
  { icon: IconDoc, title: 'ITR Filing — All Forms', desc: 'ITR-1 through ITR-4, matched to your income sources, filed and acknowledged before the deadline.' },
  { icon: IconTrend, title: 'Capital Gains & Investments', desc: 'Equity, mutual funds, property — gains computed correctly with the right exemptions applied.' },
  { icon: IconBriefcase, title: 'Business & Professional Tax', desc: 'Presumptive or books-based filing for consultants, doctors, freelancers and small businesses.' },
  { icon: IconHand, title: 'Refund Recovery', desc: 'We check every eligible deduction and credit so nothing you\u2019re owed is left unclaimed.' },
  { icon: IconBank, title: 'Loan & Visa Documentation', desc: 'Clean, verifiable ITRs formatted for loan, visa and credit card applications.' },
  { icon: IconRupee, title: 'Tax Planning', desc: 'A year-round plan — not just a March scramble — to legally reduce what you owe.' },
];

export function Services() {
  return html`
    <section class="section" id="services">
      <div class="wrap">
        <div class="section-head">
          <div>
            <span class="eyebrow">What we do</span>
            <h2 class="h-title">Every tax situation, handled by someone who's seen it before</h2>
          </div>
          <p class="h-sub">From a first salaried return to a decade of capital gains — we scope the filing to your actual financial life, not a template.</p>
        </div>

        <${motion.div}
          class="grid-3"
          variants=${staggerParent(0.08)}
          initial="hidden"
          whileInView="show"
          viewport=${{ once: true, margin: '-80px' }}
        >
          ${SERVICES.map((s, i) => html`
            <${motion.div} class="icard" key=${s.title} variants=${fadeUp} whileHover=${{ y: -6 }}>
              <span class="ic-num">0${i + 1}</span>
              <div class="ic-icon"><${s.icon} size=${24} /></div>
              <h3>${s.title}</h3>
              <p>${s.desc}</p>
            <//>
          `)}
        <//>
      </div>
    </section>
  `;
}
