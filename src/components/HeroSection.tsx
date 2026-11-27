import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HERO_COOKIES } from '../data/cookieData';
import { useTin } from '../context/tinStore';

gsap.registerPlugin(ScrollTrigger);

const DISPLAY_WORD = 'KROKANT'.split('');

export const HeroSection: React.FC = () => {
  const { addCookie } = useTin();
  const heroRef = useRef<HTMLElement | null>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = gsap.context(() => {
      HERO_COOKIES.forEach((cookie, idx) => {
        const img = imgRefs.current[idx];
        if (img) {
          gsap.set(img, { yPercent: 0, rotate: cookie.baseRotate });
        }
      });

      if (prefersReduced) return;

      // Masked kinetic display reveal (smooth power3.out so letters never clip on overshoot)
      gsap.from('.hs-ch', {
        yPercent: 105,
        duration: 0.58,
        stagger: 0.025,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Scroll-driven outward kinetic letter spread on wordmark
      gsap.to('.hs-word', {
        letterSpacing: '0.04em',
        yPercent: -12,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.from('.hs-foot > *', {
        y: 12,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from('.hs-p', {
        scale: 0.9,
        duration: 0.55,
        stagger: 0.035,
        ease: 'power3.out',
        clearProps: 'scale',
      });

      // Gentle ambient orbital bob on each cookie button
      HERO_COOKIES.forEach((cookie, idx) => {
        const btn = btnRefs.current[idx];
        const img = imgRefs.current[idx];
        if (btn) {
          gsap.to(btn, {
            y: idx % 2 === 0 ? -9 : 9,
            duration: 2.8 + idx * 0.35,
            delay: cookie.floatDelay,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        }
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: 0, rotate: cookie.baseRotate },
            {
              yPercent: -42 * cookie.depth,
              rotate: cookie.baseRotate + (idx % 2 === 0 ? 14 : -14),
              ease: 'none',
              scrollTrigger: {
                trigger: heroEl,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      });
    }, heroEl);

    if (prefersReduced) return () => ctx.revert();

    const xSetters = HERO_COOKIES.map((_, idx) => {
      const btn = btnRefs.current[idx];
      return btn ? gsap.quickTo(btn, 'x', { duration: 0.65, ease: 'power3.out' }) : null;
    });
    const rotSetters = HERO_COOKIES.map((_, idx) => {
      const btn = btnRefs.current[idx];
      return btn
        ? gsap.quickTo(btn, 'rotation', { duration: 0.75, ease: 'power3.out' })
        : null;
    });

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = heroEl.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      heroEl.style.setProperty('--mx', `${px}%`);
      heroEl.style.setProperty('--my', `${py}%`);

      const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2 || 1);
      HERO_COOKIES.forEach((cookie, idx) => {
        xSetters[idx]?.(nx * 20 * cookie.depth);
        rotSetters[idx]?.(nx * 5 * cookie.depth);
      });
    };

    const handlePointerLeave = () => {
      HERO_COOKIES.forEach((_, idx) => {
        xSetters[idx]?.(0);
        rotSetters[idx]?.(0);
      });
    };

    heroEl.addEventListener('pointermove', handlePointerMove);
    heroEl.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      heroEl.removeEventListener('pointermove', handlePointerMove);
      heroEl.removeEventListener('pointerleave', handlePointerLeave);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      className="kr hs"
      aria-label="Krokant artisan cookie house"
    >
      <div className="hs-aurora" aria-hidden="true" />
      <p className="hs-kick">Cookie House · Jalan Braga, Bandung</p>

      <div className="hs-stage">
        <h1 className="hs-word" aria-label="KROKANT">
          {DISPLAY_WORD.map((ch, idx) => (
            <span key={idx} className="hs-m" aria-hidden="true">
              <span className="hs-ch">{ch}</span>
            </span>
          ))}
        </h1>

        {HERO_COOKIES.map((cookie, idx) => (
          <button
            key={cookie.id}
            ref={(el) => {
              btnRefs.current[idx] = el;
            }}
            type="button"
            className="hs-p"
            data-d={String(cookie.depth)}
            aria-label={`Add ${cookie.name} to cookie tin`}
            style={{
              left: cookie.left,
              top: cookie.top,
              width: cookie.width,
              zIndex: cookie.zIndex,
            }}
            onClick={() =>
              addCookie(cookie.id, {
                showToast: true,
                customToastLabel: cookie.name,
              })
            }
          >
            <img
              ref={(el) => {
                imgRefs.current[idx] = el;
              }}
              src={cookie.image}
              alt=""
              draggable={false}
            />
          </button>
        ))}
      </div>

      <div className="hs-foot">
        <p className="hs-line">
          145g cookies baked in small batches at 190°C with crisp brown-butter
          edges and molten cores. Tap a cookie to snap it into your tin.
        </p>
        <div className="hs-actions">
          <a className="kr-bun mint" href="#order">
            Pack your teal tin
          </a>
          <a className="kr-bun gold" href="#break-lab">
            Snap a cookie open
          </a>
        </div>
        <p className="hs-hint">Order by 21:00 for warm morning pickup from 08:00</p>
      </div>
    </section>
  );
};
