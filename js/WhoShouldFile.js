import { motion } from 'framer-motion';
import { html, useState } from './lib.js';
import { fadeUp, staggerParent } from './lib.js';
import { IconUser, IconBriefcase, IconTrend, IconCoins } from './lib.js';

const WHO = [
  { icon: IconUser, title: 'Salaried Individuals', hint: 'Single or multiple Form 16s', back: 'Even with tax deducted at source, filing confirms your final liability and unlocks refunds on excess TDS.' },
  { icon: IconBriefcase, title: 'Professionals', hint: 'CAs, doctors, consultants', back: 'Freelance and professional income needs its own computation — we handle presumptive and books-based filing alike.' },
  { icon: IconTrend, title: 'Business Owners', hint: 'Proprietors & partnerships', back: 'From GST-linked turnover to depreciation schedules, we reconcile your books into a defensible return.' },
  { icon: IconCoins, title: 'Investors', hint: 'Capital gains, mutual funds', back: 'Equity, debt, and property gains each have different holding-period rules — we apply the right one to each.' },
];

function FlipCard({ item, index }) {
  const [flipped, setFlipped] = useState(false);
  return html`
    <${motion.div}
      class="flip-card"
      variants=${fadeUp}
      onClick=${() => setFlipped((f) => !f)}
      onMouseEnter=${() => setFlipped(true)}
      onMouseLeave=${() => setFlipped(false)}
      role="button"
      tabIndex="0"
      aria-pressed=${flipped}
      onKeyDown=${(e) => e.key === 'Enter' && setFlipped((f) => !f)}
    >
      <div class=${`flip-inner ${flipped ? 'flipped' : ''}`}>
        <div class="flip-face front">
          <div class="fc-icon"><${item.icon} size=${22} /></div>
          <div>
            <h4>${item.title}</h4>
            <div class="fc-hint">${item.hint}</div>
          </div>
        </div>
        <div class="flip-face back">
          <p>${item.back}</p>
        </div>
      </div>
    <//>
  `;
}

export function WhoShouldFile() {
  return html`
    <section class="section section-tight" id="who" style=${{ background: '#fff' }}>
      <div class="wrap">
        <div class="section-head">
          <div>
            <span class="eyebrow">Who should file</span>
            <h2 class="h-title">If any of this is you, filing isn't optional</h2>
          </div>
          <p class="h-sub">Tap a card to see why it applies to you.</p>
        </div>

        <${motion.div}
          class="grid-4"
          variants=${staggerParent(0.08)}
          initial="hidden"
          whileInView="show"
          viewport=${{ once: true, margin: '-80px' }}
        >
          ${WHO.map((w, i) => html`<${FlipCard} item=${w} index=${i} key=${w.title} />`)}
        <//>
      </div>
    </section>
  `;
}
