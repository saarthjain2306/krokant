import React, { useRef } from 'react';
import { BAKEHOUSE_REELS } from '../data/cookieData';
import { useCookieReveals } from '../hooks/useCookieReveals';

export const VideoReelsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  useCookieReveals(sectionRef);

  return (
    <section id="reels" ref={sectionRef} className="kr kr-sec vd">
      <div className="kr-wrap">
        <div className="vd-head">
          <div>
            <p className="kr-eyebrow">BAKEHOUSE MOTION REELS</p>
            <h2 className="kr-h2">Straight off the 190°C deck</h2>
          </div>
          <p className="kr-lead">
            Looping motion reels from our studio rack pulls, molten center snaps,
            and cold-rested Uji matcha folds.
          </p>
        </div>

        <div className="vd-grid">
          {BAKEHOUSE_REELS.map((reel) => (
            <article key={reel.id} className="vd-card">
              <div className="vd-frame" data-rv="true">
                <video
                  src={reel.videoUrl}
                  poster={reel.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={reel.title}
                />
                <span className="vd-badge">
                  <span className="vd-live-dot" aria-hidden="true" />
                  {reel.duration} · MP4 Reel
                </span>
              </div>

              <div className="vd-meta">
                <h3 className="vd-title">{reel.title}</h3>
                <p className="vd-desc">{reel.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
