import { motion } from 'framer-motion';
import { html, useState } from './lib.js';
import { fadeUp } from './lib.js';
import { IconPlay } from './lib.js';

export function VideoSection() {
  const [playing, setPlaying] = useState(false);
  const bars = Array.from({ length: 40 }, (_, i) => 10 + Math.round(Math.sin(i * 0.7) * 8) + (i % 5) * 3);

  return html`
    <section class="video-section">
      <div class="wrap">
        <div class="section-head" style=${{ marginBottom: 40 }}>
          <div>
            <span class="eyebrow">See how it works</span>
            <h2 class="h-title" style=${{ color: '#fff' }}>Two minutes on what filing with Finlit looks like</h2>
          </div>
          <p class="h-sub" style=${{ color: 'rgba(255,255,255,0.6)' }}>From document upload to acknowledgement — the whole process, start to finish.</p>
        </div>

        <${motion.div}
          class="video-frame"
          initial=${{ opacity: 0, y: 30 }}
          whileInView=${{ opacity: 1, y: 0 }}
          viewport=${{ once: true, margin: '-100px' }}
          transition=${{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          onClick=${() => setPlaying((p) => !p)}
        >
          <div class="vf-glow" />
          <${motion.div}
            class="play-ring"
            whileHover=${{ scale: 1.08 }}
            whileTap=${{ scale: 0.94 }}
            animate=${playing ? { scale: [1, 1.15, 1] } : {}}
            transition=${{ duration: 0.6 }}
          >
            <${IconPlay} size=${26} style=${{ color: '#fff' }} />
          <//>
          <div class="waveform">
            ${bars.map((h, i) => html`
              <${motion.span}
                key=${i}
                style=${{ height: h }}
                animate=${playing ? { scaleY: [1, 1.6, 0.6, 1.3, 1] } : { scaleY: 1 }}
                transition=${{ duration: 1.1 + (i % 5) * 0.15, repeat: playing ? Infinity : 0, ease: 'easeInOut' }}
              />
            `)}
          </div>
        <//>
      </div>
    </section>
  `;
}
