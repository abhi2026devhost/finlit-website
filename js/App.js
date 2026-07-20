import React from 'react';
import { createRoot } from 'react-dom/client';
import { html } from './lib.js';

import { Nav } from './Nav.js';
import { Hero } from './Hero.js';
import { TrustBar } from './TrustBar.js';
import { Services } from './Services.js';
import { WhoShouldFile } from './WhoShouldFile.js';
import { WhyFile } from './WhyFile.js';
import { DueDates } from './DueDates.js';
import { VideoSection } from './VideoSection.js';
import { Testimonials } from './Testimonials.js';
import { About } from './About.js';
import { Contact } from './Contact.js';
import { Footer } from './Footer.js';

function App() {
  return html`
    <${React.Fragment}>
      <${Nav} />
      <main>
        <${Hero} />
        <${TrustBar} />
        <${Services} />
        <${WhoShouldFile} />
        <${WhyFile} />
        <${DueDates} />
        <${VideoSection} />
        <${Testimonials} />
        <${About} />
        <${Contact} />
      </main>
      <${Footer} />
    <//>
  `;
}

const rootEl = document.getElementById('root');
rootEl.innerHTML = '';
createRoot(rootEl).render(html`<${App} />`);
