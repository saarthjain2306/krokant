import React, { useState } from 'react';
import { useTin } from '../context/tinStore';

const NAV_LINKS = [
  { href: '#break-lab', label: 'Break Lab', meta: 'Snap the 72% core' },
  { href: '#menu', label: 'Cookies', meta: 'Six daily flavors' },
  { href: '#reels', label: 'Reels', meta: 'Oven & motion films' },
  { href: '#craft', label: 'Craft', meta: '4°C · -18°C · 190°C' },
];

export const Navbar: React.FC = () => {
  const { totalCount, badgePulseKey } = useTin();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="kn">
      <a className="kn-mark" href="#top" aria-label="Krokant Cookies home">
        <span className="kn-sticker">KROKANT</span>
        <span className="kn-sub">Cookie House · Bandung</span>
      </a>

      <nav className="kn-links" aria-label="Primary">
        {NAV_LINKS.map((item) => (
          <a key={item.href} className="kn-a" href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="kn-right">
        <a
          className="kn-tray"
          href="#order"
          aria-label={`Cookie tin with ${totalCount} cookies`}
        >
          <span>Tin</span>
          <span
            key={badgePulseKey}
            className={`kn-count${badgePulseKey > 0 ? ' pop' : ''}`}
          >
            {totalCount}
          </span>
        </a>

        <button
          type="button"
          className="kn-burger"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
        </button>
      </div>

      <div className={`kn-sheet${menuOpen ? ' show' : ''}`} aria-hidden={!menuOpen}>
        {NAV_LINKS.map((item, idx) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setMenuOpen(false)}
            style={{ transitionDelay: menuOpen ? `${idx * 45}ms` : '0ms' }}
          >
            <span>{item.label}</span>
            <em>{item.meta}</em>
          </a>
        ))}
        <a
          href="#order"
          onClick={() => setMenuOpen(false)}
          style={{
            transitionDelay: menuOpen ? `${NAV_LINKS.length * 45}ms` : '0ms',
          }}
        >
          <span>Tin</span>
          <em>{totalCount} packed</em>
        </a>
      </div>
    </header>
  );
};
