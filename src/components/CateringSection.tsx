import React, { useRef } from 'react';
import { CATERING_COOKIES } from '../data/cookieData';
import { useCookieReveals } from '../hooks/useCookieReveals';

export const CateringSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  useCookieReveals(sectionRef);

  return (
    <section ref={sectionRef} className="kr kr-sec ws">
      <div className="kr-wrap">
        <div className="ws-photo">
          <img
            className="kr-ph"
            src={CATERING_COOKIES.bannerImage}
            alt={CATERING_COOKIES.bannerAlt}
            data-rv="true"
            decoding="async"
          />
        </div>

        <div className="ws-grid">
          <div className="ws-intro">
            <h2 className="kr-h2">{CATERING_COOKIES.title}</h2>
            <p className="kr-lead">{CATERING_COOKIES.lead}</p>
            <a className="kr-bun" href="#visit">
              {CATERING_COOKIES.ctaLabel}
            </a>
          </div>

          <div className="ws-list">
            {CATERING_COOKIES.tiers.map((tier) => (
              <article key={tier.title} className="ws-item">
                <div className="ws-top">
                  <h3 className="kr-h3">{tier.title}</h3>
                  <b>{tier.price}</b>
                </div>
                <p className="ws-s">{tier.sub}</p>
                <p className="ws-n">{tier.note}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
