import { motion } from 'framer-motion';
import { html } from './lib.js';
import { IconShield, IconAward, IconClock, IconCheck } from './lib.js';

const ITEMS = [
  [IconShield, 'Registered tax practitioners'],
  [IconAward, 'CA-reviewed filings'],
  [IconClock, 'Same-week turnaround'],
  [IconCheck, '4,800+ returns filed'],
];

export function TrustBar() {
  return html`
    <div class="trust-bar">
      <div class="wrap trust-row">
        ${ITEMS.map(([Icon, label], i) => html`
          <${motion.div}
            class="trust-item"
            key=${label}
            initial=${{ opacity: 0, y: 8 }}
            whileInView=${{ opacity: 1, y: 0 }}
            viewport=${{ once: true, margin: '-40px' }}
            transition=${{ duration: 0.5, delay: i * 0.08 }}
          >
            <${Icon} size=${18} /> ${label}
          <//>
        `)}
      </div>
    </div>
  `;
}
