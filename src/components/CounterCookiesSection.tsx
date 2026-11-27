import React, { useRef } from 'react';
import gsap from 'gsap';
import { COOKIE_PRODUCTS, type CookieProduct } from '../data/cookieData';
import { useTin } from '../context/tinStore';

const TiltCookieCard: React.FC<{ cookie: CookieProduct }> = ({ cookie }) => {
  const cardRef = useRef<HTMLElement | null>(null);
  const { countsById, addCookie } = useTin();
  const inTin = countsById[cookie.id] > 0;

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--gx', `${x}px`);
    card.style.setProperty('--gy', `${y}px`);

    const nx = x / rect.width - 0.5;
    const ny = y / rect.height - 0.5;
    gsap.to(card, {
      rotateY: nx * 10,
      rotateX: -ny * 10,
      transformPerspective: 900,
      duration: 0.32,
      ease: 'power2.out',
    });
  };

  const handlePointerLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    gsap.to(card, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.55,
      ease: 'power3.out',
    });
  };

  return (
    <article
      ref={cardRef}
      className="sg-card"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="sg-visual-box">
        <span className="sg-tag">{cookie.weightTag}</span>
        <img src={cookie.image} alt={cookie.name} decoding="async" />
      </div>

      <div className="sg-body">
        <div className="sg-row">
          <h3 className="kr-h3">{cookie.name}</h3>
          <span className="sg-price">{cookie.priceLabel}</span>
        </div>

        <p className="sg-note">{cookie.counterNote}</p>

        <button
          type="button"
          className={`sg-add${inTin ? ' ok' : ''}`}
          onClick={() =>
            addCookie(cookie.id, {
              showToast: true,
              customToastLabel: cookie.name,
            })
          }
        >
          {inTin ? `In your tin (${countsById[cookie.id]})` : 'Add to teal tin'}
        </button>
      </div>
    </article>
  );
};

export const CounterCookiesSection: React.FC = () => {
  return (
    <section id="menu" className="kr kr-sec sg">
      <div className="kr-wrap">
        <div className="sg-head">
          <div>
            <p className="kr-eyebrow">DAILY COOLING RACK</p>
            <h2 className="kr-h2">Six cookies on the slate today</h2>
          </div>
          <p className="kr-lead">
            Every batch is hand-scooped at 145g and baked until the rim crisps
            and the chocolate pools. Hover a card for 3D depth or add straight
            to your tin.
          </p>
        </div>

        <div className="sg-grid">
          {COOKIE_PRODUCTS.map((cookie) => (
            <TiltCookieCard key={cookie.id} cookie={cookie} />
          ))}
        </div>
      </div>
    </section>
  );
};
