import React from 'react';
import { REVIEWS_DATA } from '../data/cookieData';

export const ReviewsSection: React.FC = () => {
  return (
    <section className="kr kr-sec rv">
      <div className="kr-wrap">
        <div className="rv-head">
          <div>
            <p className="kr-eyebrow">WORD OF CRUMB</p>
            <h2 className="kr-h2">{REVIEWS_DATA.title}</h2>
          </div>
          <p className="rv-score">
            <b>{REVIEWS_DATA.score}</b>
            <span>{REVIEWS_DATA.scoreLabel}</span>
          </p>
        </div>

        <div className="rv-grid">
          <figure className="rv-card big">
            <blockquote>{REVIEWS_DATA.featured.quote}</blockquote>
            <figcaption>
              <strong>{REVIEWS_DATA.featured.author}</strong>
              <span>{REVIEWS_DATA.featured.item}</span>
            </figcaption>
          </figure>

          {REVIEWS_DATA.cards.map((card) => (
            <figure key={card.author} className="rv-card">
              <blockquote>{card.quote}</blockquote>
              <figcaption>
                <strong>{card.author}</strong>
                <span>{card.item}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
