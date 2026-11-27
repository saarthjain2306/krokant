import React from 'react';
import { TICKER_ITEMS } from '../data/cookieData';

export const TickerRibbon: React.FC = () => {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="kr-ticker" aria-label="Bakery craft highlights">
      <div className="kr-ticker-track">
        {repeated.map((label, idx) => (
          <span key={idx} className="kr-ticker-item">
            <span>{label}</span>
            <span className="kr-ticker-dot" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
};
