import { motion } from 'framer-motion';
import { html } from './lib.js';

const REVIEWS = [
  { name: 'Ankit Sharma', role: 'Salaried, Bengaluru', quote: 'Filed within two days of sending my Form 16. Found a refund I didn\u2019t know I was owed.' },
  { name: 'Dr. Priya Nair', role: 'Consulting physician', quote: 'Finally someone who understands presumptive taxation for professionals. No back-and-forth.' },
  { name: 'Rohit Malhotra', role: 'Founder, D2C brand', quote: 'They reconciled two years of messy books before filing this year\u2019s return properly.' },
  { name: 'Sneha Kulkarni', role: 'Mutual fund investor', quote: 'My capital gains statement was a mess. Finlit sorted LTCG and STCG without me lifting a finger.' },
  { name: 'Vikram Rao', role: 'Salaried, Pune', quote: 'Needed my ITR fast for a visa application — had the acknowledgement in 48 hours.' },
  { name: 'Meera Iyer', role: 'Freelance designer', quote: 'First time filing as a freelancer and it felt completely manageable. Clear steps throughout.' },
];

function initials(name) {
  return name.split(' ').map((n) => n[0]).join('').slice(0, 2);
}

function Card({ r }) {
  return html`
    <div class="ugc-card">
      <div class="ugc-stars">★★★★★</div>
      <p class="ugc-quote">"${r.quote}"</p>
      <div class="ugc-who">
        <div class="ugc-avatar">${initials(r.name)}</div>
        <div>
          <b>${r.name}</b>
          <span>${r.role}</span>
        </div>
      </div>
    </div>
  `;
}

export function Testimonials() {
  const loop = [...REVIEWS, ...REVIEWS];
  return html`
    <section class="section section-tight" id="reviews" style=${{ background: '#fff' }}>
      <div class="wrap">
        <${motion.div}
          class="section-head"
          initial=${{ opacity: 0, y: 20 }}
          whileInView=${{ opacity: 1, y: 0 }}
          viewport=${{ once: true, margin: '-60px' }}
          transition=${{ duration: 0.6 }}
        >
          <div>
            <span class="eyebrow">From people who filed with us</span>
            <h2 class="h-title">Real clients, real filings</h2>
          </div>
        <//>
      </div>

      <div class="marquee">
        <div class="marquee-track">
          ${loop.map((r, i) => html`<${Card} r=${r} key=${i} />`)}
        </div>
      </div>
    </section>
  `;
}
