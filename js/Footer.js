import { html } from './lib.js';
import { IconPhone, IconMail, IconPin } from './lib.js';

const YEAR = new Date().getFullYear();

export function Footer() {
  return html`
    <footer class="footer">
      <div class="wrap">
        <div class="footer-top">
          <div>
            <div class="brand-chip lg" style=${{ display: 'inline-flex', marginBottom: 16 }}>
              <img src="assets/logo.png" alt="Finlit Tax & Accounting Services" />
            </div>
            <p style=${{ maxWidth: 300, fontSize: 14, lineHeight: 1.6, color: 'rgba(255,255,255,0.55)' }}>
              Stay compliant. Avoid penalties. Your responsibility, your benefit — filed by working tax professionals.
            </p>
          </div>
          <div>
            <h5>Services</h5>
            <ul>
              <li><a href="#services">ITR Filing</a></li>
              <li><a href="#services">Capital Gains</a></li>
              <li><a href="#services">Business Tax</a></li>
              <li><a href="#services">Tax Planning</a></li>
            </ul>
          </div>
          <div>
            <h5>Company</h5>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#reviews">Reviews</a></li>
              <li><a href="#deadlines">Due Dates</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h5>Contact</h5>
            <ul>
              <li style=${{ display: 'flex', gap: 8, alignItems: 'center' }}><${IconPhone} size=${14} /> +91 12345 67890</li>
              <li style=${{ display: 'flex', gap: 8, alignItems: 'center' }}><${IconMail} size=${14} /> hello@finlit.in</li>
              <li style=${{ display: 'flex', gap: 8, alignItems: 'center' }}><${IconPin} size=${14} /> www.finlit.in</li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${YEAR} Finlit Tax & Accounting Services. All rights reserved.</span>
          <span>Registered tax practitioners · CA-reviewed filings</span>
        </div>
      </div>
    </footer>
  `;
}
