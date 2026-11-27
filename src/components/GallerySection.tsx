import React, { useRef } from 'react';
import { COOKIE_GALLERY } from '../data/cookieData';
import { useCookieReveals } from '../hooks/useCookieReveals';

export const GallerySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  useCookieReveals(sectionRef);

  return (
    <section ref={sectionRef} className="kr kr-sec gl">
      <div className="kr-wrap">
        <div className="gl-head">
          <div>
            <p className="kr-eyebrow">OVEN LOG</p>
            <h2 className="kr-h2">From the marble slab</h2>
          </div>
          <a
            className="gl-ig"
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
          >
            @krokant.cookies
          </a>
        </div>

        <div className="gl-grid">
          {COOKIE_GALLERY.map((item) => (
            <figure
              key={item.caption}
              className={`gl-f ${item.span === 2 ? 'gl-wide' : 'gl-square'}`}
              style={item.span === 2 ? { gridColumn: 'span 2' } : undefined}
            >
              <div className="gl-i" style={{ aspectRatio: item.aspect }}>
                <img
                  className="kr-ph"
                  src={item.image}
                  alt={item.caption}
                  data-rv="true"
                  decoding="async"
                />
              </div>
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
