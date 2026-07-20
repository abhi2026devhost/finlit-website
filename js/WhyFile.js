import { motion } from 'framer-motion';
import { html } from './lib.js';
import { fadeUp, staggerParent } from './lib.js';
import { IconShield, IconHand, IconBank, IconDoc } from './lib.js';

const GOALS = [
  { icon: IconShield, title: 'Stay compliant with tax law', desc: 'File on time, every time — no notices, no last-minute scrambling.' },
  { icon: IconHand, title: 'Claim the refunds you\u2019re owed', desc: 'We check every deduction and credit so nothing is left on the table.' },
  { icon: IconBank, title: 'Unlock loans, visas & credit cards', desc: 'Lenders and embassies ask for ITRs — we make sure yours are ready.' },
  { icon: IconDoc, title: 'Avoid penalties and legal notices', desc: 'A correct, on-time return is the cheapest insurance you\u2019ll ever buy.' },
];

export function WhyFile() {
  return html`
    <section class="section" style=${{ background: 'var(--paper)' }}>
      <div class="wrap">
        <div class="section-head">
          <div>
            <span class="eyebrow">Your goals, our checklist</span>
            <h2 class="h-title">Why filing actually pays off</h2>
          </div>
          <p class="h-sub">Filing isn't just a deadline to clear. Done right, it works in your favour — here's how.</p>
        </div>

        <${motion.div}
          class="grid-4"
          variants=${staggerParent(0.08)}
          initial="hidden"
          whileInView="show"
          viewport=${{ once: true, margin: '-80px' }}
        >
          ${GOALS.map((g) => html`
            <${motion.div} class="icard" key=${g.title} variants=${fadeUp} whileHover=${{ y: -6 }}>
              <div class="ic-icon"><${g.icon} size=${24} /></div>
              <h3 style=${{ fontSize: 16.5 }}>${g.title}</h3>
              <p>${g.desc}</p>
            <//>
          `)}
        <//>
      </div>
    </section>
  `;
}
