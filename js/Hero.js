import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { html, useState, useRef } from './lib.js';
import { fadeUp, staggerParent, useCountUp } from './lib.js';
import { IconArrowRight, IconCheck, IconDoc } from './lib.js';

function LedgerCard() {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-60, 60], [8, -8]), { stiffness: 120, damping: 16 });
  const ry = useSpring(useTransform(x, [-60, 60], [-8, 8]), { stiffness: 120, damping: 16 });
  const [refundStart, setRefundStart] = useState(false);
  const refund = useCountUp(48200, refundStart, 1600);

  const onMove = (e) => {
    const box = ref.current.getBoundingClientRect();
    x.set(e.clientX - box.left - box.width / 2);
    y.set(e.clientY - box.top - box.height / 2);
  };
  const onLeave = () => { x.set(0); y.set(0); };

  const rows = [
    { label: 'Income details verified', done: true },
    { label: 'Deductions applied (80C, 80D)', done: true },
    { label: 'TDS reconciled with Form 26AS', done: true },
    { label: 'Return ready for e-filing', done: false },
  ];

  return html`
    <div class="ledger-stage">
      <${motion.div}
        ref=${ref}
        class="float-chip"
        style=${{ top: '6%', left: '2%' }}
        initial=${{ opacity: 0, y: 12 }}
        animate=${{ opacity: 1, y: 0 }}
        transition=${{ delay: 0.9, duration: 0.6 }}
      >
        <span class="fc-dot" style=${{ background: '#14939e' }} /> ITR-1 &amp; ITR-2 filing
      <//>

      <${motion.div}
        class="float-chip"
        style=${{ bottom: '10%', right: '0%' }}
        initial=${{ opacity: 0, y: 12 }}
        animate=${{ opacity: 1, y: 0, transition: { delay: 1.1, duration: 0.6 } }}
        whileHover=${{ y: -4 }}
      >
        <span class="fc-dot" style=${{ background: '#3b6fed' }} /> 100% compliant filing
      <//>

      <${motion.div}
        class="ledger-card"
        style=${{ x: '-50%', y: '-50%', rotateX: rx, rotateY: ry }}
        onMouseMove=${onMove}
        onMouseLeave=${onLeave}
        initial=${{ opacity: 0, scale: 0.9 }}
        animate=${{ opacity: 1, scale: 1 }}
        onAnimationComplete=${() => setRefundStart(true)}
        transition=${{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
      >
        <div class="lc-head">
          <div>
            <span class="lc-tag">FY 2025–26</span>
            <h4>Income Tax Return</h4>
            <div class="lc-sub">Prepared by Finlit</div>
          </div>
          <div class="lc-badge"><${IconDoc} size=${20} /></div>
        </div>

        <${motion.div} variants=${staggerParent(0.16, 0.6)} initial="hidden" animate="show">
          ${rows.map((r, i) => html`
            <${motion.div} class="lc-row" key=${i} variants=${fadeUp}>
              <span class=${`lc-check ${r.done ? 'done' : ''}`}>
                ${r.done && html`<${IconCheck} size=${12} sw=${3} style=${{ color: '#fff' }} />`}
              </span>
              <span class="lc-line" style=${{ maxWidth: 210 - (i % 3) * 20, flex: 'none', width: 210 - (i % 3) * 26 }} />
            <//>
          `)}
        <//>

        <div class="lc-foot">
          <div class="lc-refund">
            <span>Estimated Refund</span>
            <b>₹${refund.toLocaleString('en-IN')}</b>
          </div>
        </div>
      <//>
    </div>
  `;
}

export function Hero() {
  return html`
    <section class="hero" id="top">
      <div class="wrap hero-grid">
        <div>
          <${motion.div} initial=${{ opacity: 0, y: 16 }} animate=${{ opacity: 1, y: 0 }} transition=${{ duration: 0.6 }}>
            <span class="hero-badge"><span class="dot" /> Due dates for A.Y. 2026–27 are open now</span>
          <//>
          <${motion.h1} initial=${{ opacity: 0, y: 24 }} animate=${{ opacity: 1, y: 0 }} transition=${{ duration: 0.7, delay: 0.05 }}>
            File your <span class="accent">Income Tax Return</span> without the guesswork
          <//>
          <${motion.p} class="lede" initial=${{ opacity: 0, y: 20 }} animate=${{ opacity: 1, y: 0 }} transition=${{ duration: 0.7, delay: 0.15 }}>
            Finlit handles your ITR end to end — accurate filing, every deduction you're owed, and a dedicated tax practitioner who answers when you call. Stay compliant. Avoid penalties.
          <//>
          <${motion.div} class="hero-actions" initial=${{ opacity: 0, y: 20 }} animate=${{ opacity: 1, y: 0 }} transition=${{ duration: 0.7, delay: 0.25 }}>
            <a href="#contact" class="btn btn-primary">Start My Filing <${IconArrowRight} size=${17} /></a>
            <a href="#services" class="btn btn-ghost">See how it works</a>
          <//>
          <${motion.div} class="hero-meta" initial=${{ opacity: 0 }} animate=${{ opacity: 1 }} transition=${{ duration: 0.7, delay: 0.4 }}>
            <div><b>31 Jul 2026</b><span>ITR 1 &amp; 2 due</span></div>
            <div><b>31 Aug 2026</b><span>ITR 3 &amp; 4 due</span></div>
            <div><b>4.9/5</b><span>Client rating</span></div>
          <//>
        </div>

        <${LedgerCard} />
      </div>
    </section>
  `;
}
