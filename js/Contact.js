import { motion } from 'framer-motion';
import { html, useState } from './lib.js';
import { IconPhone, IconMail, IconPin, IconArrowRight } from './lib.js';

export function Contact() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent

  const onSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => setStatus('sent'), 1200);
  };

  return html`
    <section class="section" id="contact">
      <div class="wrap">
        <div class="section-head">
          <div>
            <span class="eyebrow">Get started</span>
            <h2 class="h-title">Tell us about your filing, we'll take it from there</h2>
          </div>
          <p class="h-sub">Share a few details and a tax practitioner will call you back — usually the same day.</p>
        </div>

        <${motion.div}
          class="contact-panel"
          initial=${{ opacity: 0, y: 30 }}
          whileInView=${{ opacity: 1, y: 0 }}
          viewport=${{ once: true, margin: '-80px' }}
          transition=${{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div class="contact-info">
            <h3>Talk to a tax practitioner</h3>
            <p>Every enquiry gets reviewed by a chartered accountant, not a call-centre script. No obligation, no spam.</p>

            <div class="c-detail">
              <div class="cd-icon"><${IconPhone} size=${17} /></div>
              <div><b>Call or WhatsApp</b><span>+91 12345 67890</span></div>
            </div>
            <div class="c-detail">
              <div class="cd-icon"><${IconMail} size=${17} /></div>
              <div><b>Email</b><span>hello@finlit.in</span></div>
            </div>
            <div class="c-detail">
              <div class="cd-icon"><${IconPin} size=${17} /></div>
              <div><b>Visit</b><span>www.finlit.in</span></div>
            </div>
          </div>

          <form class="contact-form" onSubmit=${onSubmit}>
            <div class="f-row">
              <div class="field">
                <label>Full name</label>
                <input type="text" placeholder="Your name" required />
              </div>
              <div class="field">
                <label>Phone number</label>
                <input type="tel" placeholder="+91" required />
              </div>
            </div>
            <div class="field">
              <label>Email</label>
              <input type="email" placeholder="you@email.com" required />
            </div>
            <div class="field">
              <label>I am a</label>
              <select>
                <option>Salaried individual</option>
                <option>Professional (CA, doctor, consultant)</option>
                <option>Business owner</option>
                <option>Investor</option>
              </select>
            </div>
            <div class="field">
              <label>Anything we should know?</label>
              <textarea placeholder="Multiple Form 16s, capital gains, business income..."></textarea>
            </div>
            <div class="submit-row">
              <button type="submit" class="btn btn-primary" disabled=${status !== 'idle'}>
                ${status === 'idle' && html`Request a callback <${IconArrowRight} size=${16} />`}
                ${status === 'sending' && 'Sending…'}
                ${status === 'sent' && '✓ We\u2019ll be in touch'}
              </button>
              <span class="form-note">No spam. Just a call from your practitioner.</span>
            </div>
          </form>
        <//>
      </div>
    </section>
  `;
}
