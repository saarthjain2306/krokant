import React from 'react';

export const FooterSection: React.FC = () => {
  return (
    <footer id="visit" className="ft">
      <div className="kr-wrap">
        <div className="ft-band">
          <h2>Warm center. Crisp snap.</h2>
          <div>
            <p>
              Reserve your matte teal tin tonight and pick it up warm out of the
              08:00 oven.
            </p>
            <a className="kr-bun gold" href="#order">
              Pack your teal tin
            </a>
          </div>
        </div>

        <div className="ft-cols">
          <div>
            <h4>Braga Bakehouse</h4>
            <p>
              <span>Jl. Braga 41, Bandung</span>
              <span>Tue–Sun 08:00–21:00</span>
            </p>
          </div>

          <div>
            <h4>Dago Tasting Bar</h4>
            <p>
              <span>Jl. Ir. H. Juanda 112</span>
              <span>Daily 09:00–22:00</span>
            </p>
          </div>

          <div>
            <h4>Explore</h4>
            <p>
              <a href="#top">Home</a>
              <a href="#break-lab">Break Lab</a>
              <a href="#menu">Cookies</a>
              <a href="#reels">Reels</a>
            </p>
          </div>

          <div>
            <h4>Say hi</h4>
            <p>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
              <a href="mailto:hello@krokant.co">hello@krokant.co</a>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            </p>
          </div>
        </div>

        <svg className="ft-word" viewBox="0 0 1000 190" role="img" aria-label="Krokant">
          <text
            x="0"
            y="172"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
          >
            KROKANT
          </text>
        </svg>

        <p className="ft-small">
          © 2026 Krokant Cookie House. Teal Edition.
        </p>
      </div>
    </footer>
  );
};
