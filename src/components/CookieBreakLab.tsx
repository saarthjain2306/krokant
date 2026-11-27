import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BREAK_LAB_SPECS,
  COOKIE_BROKEN_BOTTOM_IMG,
  COOKIE_BROKEN_FULL_IMG,
  COOKIE_BROKEN_TOP_IMG,
  COOKIE_WHOLE_IMG,
} from '../data/cookieData';

gsap.registerPlugin(ScrollTrigger);

interface CrumbSpec {
  id: number;
  size: number;
  color: string;
  angle: number;
  dist: number;
  startX: number;
  startY: number;
  rot: number;
  shape: string;
}

const CRUMBS: CrumbSpec[] = Array.from({ length: 28 }, (_, i) => {
  const colors = ['#C28246', '#9B5E2C', '#2E140B', '#D9A164', '#F7FCFA'];
  const shapes = [
    'polygon(15% 5%, 85% 0%, 100% 70%, 35% 100%, 0% 55%)',
    'polygon(20% 0%, 95% 25%, 75% 100%, 5% 80%)',
    'polygon(40% 0%, 100% 45%, 60% 100%, 0% 60%)',
  ];
  const side = i % 2 === 0 ? -1 : 1;
  const spread = ((i % 7) - 3) * 0.24;
  return {
    id: i,
    size: 6 + (i % 5) * 3,
    color: colors[i % colors.length],
    angle: (side === 1 ? 0 : Math.PI) + spread,
    dist: 90 + ((i * 29) % 140),
    startX: ((i * 19) % 44) - 22,
    startY: ((i * 11) % 10) - 5,
    rot: ((i * 67) % 360) - 180,
    shape: shapes[i % shapes.length],
  };
});

export const CookieBreakLab: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const assemblyRef = useRef<HTMLDivElement | null>(null);
  const crumbRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [hoverScrub, setHoverScrub] = useState<number | null>(null);
  const [lockedOpen, setLockedOpen] = useState(false);

  const lastBurstFiredRef = useRef(false);

  // Effective break progress: locked > hoverScrub > scrollProgress
  const p = lockedOpen ? 1 : hoverScrub !== null ? hoverScrub : scrollProgress;

  const fireCrumbBurst = useCallback(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    CRUMBS.forEach((c, idx) => {
      const el = crumbRefs.current[idx];
      if (!el) return;
      const targetX = Math.cos(c.angle) * c.dist;
      const targetY = Math.sin(c.angle) * c.dist + 52;

      gsap.killTweensOf(el);
      gsap.fromTo(
        el,
        {
          x: c.startX,
          y: c.startY,
          scale: 0.4,
          rotation: 0,
          opacity: 1,
        },
        {
          x: targetX,
          y: targetY,
          scale: 1,
          rotation: c.rot,
          opacity: 0,
          duration: 0.85 + (idx % 4) * 0.12,
          ease: 'power3.out',
        }
      );
    });
  }, []);

  useEffect(() => {
    if (p > 0.28 && !lastBurstFiredRef.current) {
      lastBurstFiredRef.current = true;
      fireCrumbBurst();
    } else if (p < 0.14) {
      lastBurstFiredRef.current = false;
    }
  }, [p, fireCrumbBurst]);

  // GSAP ScrollTrigger scrub as user scrolls over #break-lab
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const ctx = gsap.context(() => {
      const proxy = { val: 0 };
      gsap.to(proxy, {
        val: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top 65%',
          end: 'bottom 45%',
          scrub: 0.65,
          onUpdate: (self) => {
            // Peak at 100% split through the middle of the section
            const mapped = Math.min(1, Math.max(0, self.progress * 1.35));
            setScrollProgress(mapped);
          },
        },
      });
    }, sectionEl);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    const assembly = assemblyRef.current;
    if (!stage || !assembly) return;

    const rect = stage.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width; // 0..1
    const ny = (e.clientY - rect.top) / rect.height; // 0..1

    // Smoothly map distance from center or horizontal sweep into fracture tension
    const distFromCenter = Math.min(1, Math.hypot(nx - 0.5, ny - 0.5) * 2.1);
    const interactiveSplit = Math.min(1, Math.max(0.24, 1 - distFromCenter * 0.4 + 0.2));
    setHoverScrub(interactiveSplit);

    // Realistic 3D cursor tilt on the cookie assembly
    const tiltY = (nx - 0.5) * 18;
    const tiltX = (0.5 - ny) * 18;
    gsap.to(assembly, {
      rotateX: tiltX,
      rotateY: tiltY,
      duration: 0.35,
      ease: 'power2.out',
    });
  };

  const handlePointerLeave = () => {
    setHoverScrub(null);
    if (assemblyRef.current) {
      gsap.to(assemblyRef.current, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.55,
        ease: 'power3.out',
      });
    }
  };

  const handleToggleSnap = () => {
    setLockedOpen((prev) => {
      const next = !prev;
      if (next) fireCrumbBurst();
      return next;
    });
  };

  // Phase math for crisp mechanical fracture -> molten stretch
  const stressPhase = Math.min(1, p / 0.22);
  const splitPhase = Math.max(0, Math.min(1, (p - 0.16) / 0.84));
  const wholeOpacity = Math.max(0, 1 - splitPhase * 3.4);
  const brokenOpacity = Math.min(1, splitPhase * 2.2);

  // Half separation & rotation
  const topTranslateY = -splitPhase * 36;
  const bottomTranslateY = splitPhase * 36;
  const halfTilt = splitPhase * 7.5;

  // Dynamic elastic chocolate pull strands in SVG (viewBox 0 0 400 400)
  const topAnchorY = 192 - splitPhase * 34;
  const botAnchorY = 208 + splitPhase * 34;
  const midY = (topAnchorY + botAnchorY) / 2;
  const pinch = splitPhase * 12;

  const activeSpecIdx = p < 0.3 ? 0 : p < 0.68 ? 1 : 2;

  return (
    <section
      id="break-lab"
      ref={sectionRef}
      className="kr cb"
      aria-label="Interactive cookie breaking lab"
    >
      <div className="cb-bg-glow" aria-hidden="true" />

      <div className="kr-wrap">
        <div className="cb-grid">
          <div>
            <p className="kr-eyebrow cb-eyebrow">INTERACTIVE CRACK LAB</p>
            <h2 className="kr-h2 cb-title">Crack the crust. Meet the core.</h2>
            <p className="kr-lead cb-lead">
              Scroll past or hover across our signature Sea Salt 72% Chunk to
              snap the crisp brown-butter shell apart and stretch its molten
              chocolate center.
            </p>

            <div className="cb-controls">
              <button
                type="button"
                className="kr-bun gold"
                onClick={handleToggleSnap}
              >
                {lockedOpen ? 'Press Cookie Together' : 'Snap Cookie Open'}
              </button>

              <div className="cb-meter-wrap" aria-live="polite">
                <span className="cb-meter-label">
                  <span>Fracture stretch</span>
                  <span>{Math.round(p * 100)}%</span>
                </span>
                <div className="cb-meter-bar">
                  <div
                    className="cb-meter-fill"
                    style={{ width: `${Math.round(p * 100)}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="cb-specs">
              {BREAK_LAB_SPECS.map((spec, idx) => (
                <div
                  key={spec.tag}
                  className={`cb-spec-card${activeSpecIdx === idx ? ' active' : ''}`}
                >
                  <p className="cb-spec-tag">{spec.tag}</p>
                  <h3 className="cb-spec-title">{spec.title}</h3>
                  <p className="cb-spec-desc">{spec.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="cb-stage-wrap">
            <div
              ref={stageRef}
              className="cb-interactive-zone"
              role="button"
              tabIndex={0}
              aria-label="Hover or click to break the Sea Salt 72% cookie in half"
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              onClick={handleToggleSnap}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleToggleSnap();
                }
              }}
            >
              <div ref={assemblyRef} className="cb-cookie-assembly">
                {/* Base photorealistic broken cookie core (visible during split) */}
                <img
                  className="cb-layer"
                  src={COOKIE_BROKEN_FULL_IMG}
                  alt=""
                  style={{
                    opacity: brokenOpacity * 0.92,
                    transform: `scale(${0.97 + splitPhase * 0.04})`,
                  }}
                />

                {/* Dynamic elastic SVG dark chocolate stretch bridges */}
                <svg
                  className="cb-molten-svg"
                  viewBox="0 0 400 400"
                  aria-hidden="true"
                  style={{ opacity: Math.min(1, splitPhase * 2.5) }}
                >
                  <defs>
                    <linearGradient id="chocStretch" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1D0B05" />
                      <stop offset="50%" stopColor="#482012" />
                      <stop offset="100%" stopColor="#1D0B05" />
                    </linearGradient>
                  </defs>

                  {/* Left thick glossy strand */}
                  <path
                    d={`M 132 ${topAnchorY} Q ${142 + pinch} ${midY} 134 ${botAnchorY} L 160 ${botAnchorY} Q ${150 - pinch * 0.5} ${midY} 158 ${topAnchorY} Z`}
                    fill="url(#chocStretch)"
                  />
                  {/* Center secondary strand */}
                  <path
                    d={`M 186 ${topAnchorY} Q ${194 + pinch * 0.6} ${midY} 188 ${botAnchorY} L 200 ${botAnchorY} Q ${195 - pinch * 0.3} ${midY} 200 ${topAnchorY} Z`}
                    fill="#34160C"
                  />
                  {/* Right gooey strand */}
                  <path
                    d={`M 234 ${topAnchorY} Q ${242 + pinch * 0.7} ${midY} 236 ${botAnchorY} L 260 ${botAnchorY} Q ${250 - pinch} ${midY} 258 ${topAnchorY} Z`}
                    fill="url(#chocStretch)"
                  />
                  {/* Glossy chocolate highlights */}
                  <path
                    d={`M 145 ${topAnchorY + 4} Q ${148 + pinch * 0.4} ${midY} 145 ${botAnchorY - 4}`}
                    stroke="rgba(233, 169, 75, 0.42)"
                    strokeWidth="2.5"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d={`M 247 ${topAnchorY + 4} Q ${249 + pinch * 0.4} ${midY} 247 ${botAnchorY - 4}`}
                    stroke="rgba(233, 169, 75, 0.36)"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Top separating cookie half */}
                <img
                  className="cb-layer"
                  src={COOKIE_BROKEN_TOP_IMG}
                  alt="Upper snapped half of Sea Salt 72% Chunk cookie"
                  style={{
                    opacity: brokenOpacity,
                    transform: `translateY(${topTranslateY}px) rotate(${-halfTilt}deg)`,
                    zIndex: 3,
                  }}
                />

                {/* Bottom separating cookie half */}
                <img
                  className="cb-layer"
                  src={COOKIE_BROKEN_BOTTOM_IMG}
                  alt="Lower snapped half of Sea Salt 72% Chunk cookie"
                  style={{
                    opacity: brokenOpacity,
                    transform: `translateY(${bottomTranslateY}px) rotate(${halfTilt}deg)`,
                    zIndex: 3,
                  }}
                />

                {/* Intact whole cookie crossfading cleanly before snap */}
                <img
                  className="cb-layer"
                  src={COOKIE_WHOLE_IMG}
                  alt="Whole Sea Salt 72% Chunk cookie"
                  style={{
                    opacity: wholeOpacity,
                    transform: `scale(${1 + stressPhase * 0.03})`,
                    zIndex: 4,
                  }}
                />

                {/* Pre-snap hairline fracture energy glow */}
                <div
                  className="cb-seam-glow"
                  style={{
                    opacity:
                      wholeOpacity > 0.1 ? stressPhase * (1 - splitPhase) * 0.9 : 0,
                    transform: `scaleX(${0.35 + stressPhase * 0.65})`,
                  }}
                />

                {/* Crumb & flaky sea salt burst particles */}
                <div className="cb-crumbs-layer" aria-hidden="true">
                  {CRUMBS.map((crumb, idx) => (
                    <span
                      key={crumb.id}
                      ref={(el) => {
                        crumbRefs.current[idx] = el;
                      }}
                      className="cb-crumb"
                      style={{
                        width: `${crumb.size}px`,
                        height: `${crumb.size}px`,
                        backgroundColor: crumb.color,
                        clipPath: crumb.shape,
                      }}
                    />
                  ))}
                </div>
              </div>

              <span className="cb-stage-hint">
                {p > 0.35
                  ? 'Molten core exposed · Click to seal'
                  : 'Hover, click, or scroll down to snap'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
