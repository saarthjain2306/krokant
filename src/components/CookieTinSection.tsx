import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  COOKIE_PRODUCTS,
  TIN_SLOT_LAYOUTS,
  type CookieProduct,
} from '../data/cookieData';
import { useTin } from '../context/tinStore';

gsap.registerPlugin(ScrollTrigger);

export const CookieTinSection: React.FC = () => {
  const {
    instances,
    countsById,
    totalCount,
    addCookie,
    setModalOpen,
    badgePulseKey,
    hiddenLandingUids,
    hideLandingUid,
    revealLandingUid,
    getCookieById,
  } = useTin();

  const rootRef = useRef<HTMLElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const flyingLayerRef = useRef<HTMLDivElement | null>(null);
  const tinWrapRef = useRef<HTMLDivElement | null>(null);
  const pillRef = useRef<HTMLButtonElement | null>(null);
  const visualImgRefs = useRef<Record<string, HTMLImageElement | null>>({});

  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const syncRailNav = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    setCanPrev(rail.scrollLeft > 4);
    setCanNext(rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    syncRailNav();
    rail.addEventListener('scroll', syncRailNav, { passive: true });
    const ro = new ResizeObserver(syncRailNav);
    ro.observe(rail);
    return () => {
      rail.removeEventListener('scroll', syncRailNav);
      ro.disconnect();
    };
  }, [syncRailNav]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.ot-header-reveal', {
        opacity: 0,
        y: 22,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.ot-header',
          start: 'top 88%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const scrollShelf = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    const firstCard = rail.querySelector<HTMLElement>('.ot-product');
    const step = firstCard ? firstCard.offsetWidth + 18 : rail.clientWidth * 0.6;
    rail.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const handleAddWithSpinFlight = (cookie: CookieProduct) => {
    const root = rootRef.current;
    const flyingLayer = flyingLayerRef.current;
    const tinWrap = tinWrapRef.current;
    const sourceImg = visualImgRefs.current[cookie.id];

    const currentCount = instances.length;
    const newUid = addCookie(cookie.id);

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced || !root || !flyingLayer || !tinWrap || !sourceImg) {
      return;
    }

    const rootRect = root.getBoundingClientRect();
    const srcRect = sourceImg.getBoundingClientRect();
    const tinRect = tinWrap.getBoundingClientRect();

    let endLeft: number;
    let endTop: number;
    let endSize: number;
    let endRotate: number;
    let endOpacity = 1;
    const landsInSlot = currentCount < 4;

    if (landsInSlot) {
      const nextCount = (currentCount + 1) as 1 | 2 | 3 | 4;
      const slot = TIN_SLOT_LAYOUTS[nextCount][currentCount];
      endSize = (parseFloat(slot.width) / 100) * tinRect.width;
      endLeft =
        tinRect.left -
        rootRect.left +
        (parseFloat(slot.left) / 100) * tinRect.width;
      endTop =
        tinRect.top -
        rootRect.top +
        (parseFloat(slot.top) / 100) * tinRect.height;
      endRotate = slot.rotate;
      hideLandingUid(newUid);
    } else {
      const pill = pillRef.current;
      const pillRect = pill
        ? pill.getBoundingClientRect()
        : {
            left: tinRect.right - 120,
            top: tinRect.bottom - 56,
            width: 90,
            height: 40,
          };
      endSize = 62;
      endLeft = pillRect.left - rootRect.left + pillRect.width / 2 - endSize / 2;
      endTop = pillRect.top - rootRect.top + pillRect.height / 2 - endSize / 2;
      endRotate = 12;
      endOpacity = 0.15;
    }

    const startLeft = srcRect.left - rootRect.left;
    const startTop = srcRect.top - rootRect.top;

    const clone = document.createElement('img');
    clone.src = cookie.image;
    clone.alt = '';
    clone.style.position = 'absolute';
    clone.style.left = `${startLeft}px`;
    clone.style.top = `${startTop}px`;
    clone.style.width = `${srcRect.width}px`;
    clone.style.height = `${srcRect.height}px`;
    clone.style.objectFit = 'contain';
    clone.style.pointerEvents = 'none';
    clone.style.filter = 'drop-shadow(0 20px 18px rgba(6, 43, 38, 0.28))';
    flyingLayer.appendChild(clone);

    const peakTop = Math.min(startTop, endTop) - 72;
    const midLeft = startLeft + (endLeft - startLeft) * 0.45;
    const midSize = srcRect.width + (endSize - srcRect.width) * 0.45;

    const tl = gsap.timeline({
      onComplete: () => {
        clone.remove();
        if (landsInSlot) {
          revealLandingUid(newUid);
          window.requestAnimationFrame(() => {
            const settled = tinWrap.querySelector<HTMLElement>(
              `[data-settled-item="${newUid}"]`
            );
            if (settled) {
              gsap.fromTo(
                settled,
                { scale: 1.12 },
                { scale: 1, duration: 0.28, ease: 'back.out(2.2)', clearProps: 'scale' }
              );
            }
          });
        }
        // Subtle metallic tin recoil bounce when cookie lands
        gsap.fromTo(
          tinWrap,
          { y: 4 },
          { y: 0, duration: 0.3, ease: 'elastic.out(1, 0.45)', clearProps: 'y' }
        );
      },
    });

    tl.to(clone, {
      left: midLeft,
      top: peakTop,
      width: midSize,
      height: midSize,
      rotate: 180,
      duration: 0.26,
      ease: 'power2.out',
    }).to(clone, {
      left: endLeft,
      top: endTop,
      width: endSize,
      height: endSize,
      rotate: 360 + endRotate,
      opacity: endOpacity,
      duration: 0.34,
      ease: 'power2.inOut',
    });
  };

  const visibleSettled = instances.slice(0, 4);
  const slotLayoutCount = (Math.min(visibleSettled.length, 4) || 1) as
    | 1
    | 2
    | 3
    | 4;
  const activeSlots = TIN_SLOT_LAYOUTS[slotLayoutCount];

  const statusText =
    totalCount === 0
      ? 'Tin is empty — tap a cookie to drop it in'
      : totalCount === 1
        ? '1 warm cookie packed'
        : `${totalCount} warm cookies packed`;

  return (
    <section
      id="order"
      ref={rootRef}
      data-order-tray="true"
      aria-label="Teal cookie tin builder"
    >
      <div
        ref={flyingLayerRef}
        data-flying-products="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 20,
          overflow: 'visible',
        }}
      />

      <div className="ot-inner">
        <div className="ot-header">
          <div>
            <p className="ot-eyebrow ot-header-reveal">CUSTOM TEAL TIN</p>
            <h2 className="ot-title ot-header-reveal">
              Pack your matte teal tin.
            </h2>
            <p className="ot-sub ot-header-reveal">
              Pick from today's slate. Watch each cookie spin-drop onto the
              parchment seal.
            </p>
          </div>

          <button
            type="button"
            className="ot-cart-btn"
            aria-label={`Open your cookie tin (${totalCount} cookies)`}
            onClick={() => setModalOpen(true)}
          >
            <svg
              viewBox="0 0 24 24"
              width="21"
              height="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6l1.3-6.8H6" />
              <circle cx="10" cy="20" r="1" />
              <circle cx="18.5" cy="20" r="1" />
            </svg>
            <span
              key={badgePulseKey}
              className={`ot-cart-badge${badgePulseKey > 0 ? ' ot-counter-pop' : ''}`}
            >
              {totalCount}
            </span>
          </button>
        </div>

        <section aria-label="Choose cookies">
          <div className="ot-shelf-head">
            <p className="ot-shelf-label">
              Warm cookie shelf <span>({COOKIE_PRODUCTS.length})</span>
            </p>
            <div className="ot-nav-group">
              <button
                type="button"
                className="ot-nav-btn"
                aria-label="Previous cookies"
                disabled={!canPrev}
                onClick={() => scrollShelf(-1)}
              >
                ‹
              </button>
              <button
                type="button"
                className="ot-nav-btn"
                aria-label="Next cookies"
                disabled={!canNext}
                onClick={() => scrollShelf(1)}
              >
                ›
              </button>
            </div>
          </div>

          <div ref={railRef} className="ot-rail">
            {COOKIE_PRODUCTS.map((cookie) => {
              const qty = countsById[cookie.id];
              return (
                <article key={cookie.id} className="ot-product">
                  <button
                    type="button"
                    className="ot-product-visual"
                    aria-label={`Add ${cookie.name} to teal tin`}
                    onClick={() => handleAddWithSpinFlight(cookie)}
                  >
                    <img
                      ref={(el) => {
                        visualImgRefs.current[cookie.id] = el;
                      }}
                      src={cookie.image}
                      alt={cookie.name}
                      draggable={false}
                    />
                  </button>

                  <div className="ot-product-meta">
                    <div className="ot-product-info">
                      <p className="ot-product-cat">{cookie.category}</p>
                      <h3 className="ot-product-title">{cookie.name}</h3>
                      <p className="ot-product-desc">{cookie.shortDesc}</p>
                      <div className="ot-product-price-row">
                        <span className="ot-product-price">
                          {cookie.priceLabel}
                        </span>
                        {qty > 0 && (
                          <span className="ot-product-selected">
                            {qty} packed
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="ot-add-btn"
                      aria-label={`Add ${cookie.name}`}
                      onClick={() => handleAddWithSpinFlight(cookie)}
                    >
                      +
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section aria-label="Cookie Tin">
          <div className="ot-tray-head">
            <h3 className="ot-tray-title">Your teal tin</h3>
            <p className="ot-tray-status">{statusText}</p>
          </div>

          <div ref={tinWrapRef} className="ot-tin-stage">
            <div className="ot-tin-vessel">
              <div className="ot-tin-parchment">
                <span className="ot-tin-emboss">KROKANT · TEAL TIN</span>
              </div>
            </div>

            {visibleSettled.map((instance, idx) => {
              const cookie = getCookieById(instance.cookieId);
              const slot = activeSlots[idx];
              const isHidden = hiddenLandingUids.includes(instance.uid);

              return (
                <div
                  key={instance.uid}
                  data-settled-item={instance.uid}
                  className="ot-settled-item"
                  style={{
                    left: slot.left,
                    top: slot.top,
                    width: slot.width,
                    transform: `rotate(${slot.rotate}deg)`,
                    opacity: isHidden ? 0 : 1,
                  }}
                >
                  <img src={cookie.image} alt="" draggable={false} />
                </div>
              );
            })}

            {totalCount > 0 && (
              <button
                ref={pillRef}
                type="button"
                className="ot-view-pill"
                onClick={() => setModalOpen(true)}
              >
                {totalCount > 4
                  ? `+${totalCount - 4} more · Open tin`
                  : `Open tin · ${totalCount}`}
              </button>
            )}
          </div>
        </section>
      </div>
    </section>
  );
};
