import React, { useRef } from 'react';
import { CRAFT_TEMPS_DATA } from '../data/cookieData';
import { useCookieReveals } from '../hooks/useCookieReveals';

export const CraftTempsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  useCookieReveals(sectionRef);

  return (
    <section id="craft" ref={sectionRef} className="kr kr-sec so">
      <div className="kr-wrap">
        <p className="kr-eyebrow">THREE-STAGE BAKE</p>
        <h2 className="kr-h2 so-title">{CRAFT_TEMPS_DATA.title}</h2>

        <div className="so-hero">
          <img
            className="kr-ph"
            src={CRAFT_TEMPS_DATA.heroImage}
            alt={CRAFT_TEMPS_DATA.heroAlt}
            data-rv="true"
            decoding="async"
          />
        </div>

        <div className="so-days">
          {CRAFT_TEMPS_DATA.steps.map((step) => (
            <article key={step.badge} className="so-day">
              <p className="so-d">{step.badge}</p>
              <h3 className="kr-h3">{step.title}</h3>
              <p className="so-p">{step.body}</p>
            </article>
          ))}
        </div>

        <div className="so-src">
          {CRAFT_TEMPS_DATA.sourcing.map((card) => (
            <article key={card.title} className="so-card">
              <div className="so-img">
                <img
                  className="kr-ph"
                  src={card.image}
                  alt={card.alt}
                  data-rv="true"
                  decoding="async"
                />
              </div>
              <h3 className="kr-h3">{card.title}</h3>
              <p className="so-p">{card.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
