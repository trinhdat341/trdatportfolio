import { useEffect, useMemo, useRef } from 'react';

export const CREST_RGB_BY_PROJECT: Record<string, [number, number, number]> = {
  khora: [255, 148, 108],
  'vuon-suong': [234, 208, 152],
  'tram-may': [154, 230, 192],
  'khoi-09': [253, 224, 102],
  'dat-do': [252, 165, 141],
  'vong-am': [147, 197, 253],
  skycamping: [125, 211, 252],
};

interface KineticHeadlineProps {
  text: string;
  as?: 'h1' | 'h2';
  crestRgb?: [number, number, number];
  className?: string;
}

interface WordMetrics {
  cx: number;
  cy: number;
}

interface WordMotionState {
  y: number;
  rotate: number;
  scale: number;
  glow: number;
  targetY: number;
  targetRotate: number;
  targetScale: number;
  targetGlow: number;
}

const BASE_RGB: [number, number, number] = [245, 244, 239]; // #F5F4EF

export function KineticHeadline({
  text,
  as = 'h1',
  crestRgb = [234, 208, 152],
  className = '',
}: KineticHeadlineProps) {
  const words = useMemo(() => text.split(' '), [text]);
  const containerRef = useRef<HTMLHeadingElement | null>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const metricsRef = useRef<WordMetrics[]>([]);
  const statesRef = useRef<WordMotionState[]>(
    words.map(() => ({
      y: 0,
      rotate: 0,
      scale: 1,
      glow: 0,
      targetY: 0,
      targetRotate: 0,
      targetScale: 1,
      targetGlow: 0,
    }))
  );
  const crestRgbRef = useRef<[number, number, number]>(crestRgb);
  crestRgbRef.current = crestRgb;

  const rafRef = useRef<number | null>(null);
  const disabledRef = useRef(false);

  useEffect(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    wordRefs.current = wordRefs.current.slice(0, words.length);
    metricsRef.current = [];
    statesRef.current = words.map(() => ({
      y: 0,
      rotate: 0,
      scale: 1,
      glow: 0,
      targetY: 0,
      targetRotate: 0,
      targetScale: 1,
      targetGlow: 0,
    }));
  }, [words]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    disabledRef.current = reduced || coarse;

    const handleResize = () => {
      metricsRef.current = [];
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const measureWords = () => {
    const container = containerRef.current;
    if (!container) return;
    const containerRect = container.getBoundingClientRect();
    metricsRef.current = wordRefs.current.map((el) => {
      if (!el) return { cx: 0, cy: 0 };
      const r = el.getBoundingClientRect();
      return {
        cx: r.left - containerRect.left + r.width / 2,
        cy: r.top - containerRect.top + r.height / 2,
      };
    });
  };

  const tick = () => {
    const states = statesRef.current;
    const [cr, cg, cb] = crestRgbRef.current;
    const ease = 0.16;
    let active = false;

    for (let i = 0; i < states.length; i++) {
      const s = states[i];
      const el = wordRefs.current[i];
      if (!s || !el) continue;

      s.y += (s.targetY - s.y) * ease;
      s.rotate += (s.targetRotate - s.rotate) * ease;
      s.scale += (s.targetScale - s.scale) * ease;
      s.glow += (s.targetGlow - s.glow) * ease;

      const moving =
        Math.abs(s.targetY - s.y) > 0.02 ||
        Math.abs(s.targetRotate - s.rotate) > 0.02 ||
        Math.abs(s.targetScale - s.scale) > 0.0008 ||
        Math.abs(s.targetGlow - s.glow) > 0.006;

      if (moving) {
        active = true;
      } else {
        s.y = s.targetY;
        s.rotate = s.targetRotate;
        s.scale = s.targetScale;
        s.glow = s.targetGlow;
      }

      if (
        s.y === 0 &&
        s.rotate === 0 &&
        s.scale === 1 &&
        s.glow === 0
      ) {
        el.style.transform = '';
        el.style.color = '';
        el.style.textShadow = '';
      } else {
        el.style.transform = `translate3d(0, ${s.y.toFixed(2)}px, 0) rotate(${s.rotate.toFixed(2)}deg) scale(${s.scale.toFixed(4)})`;
        const mix = s.glow * 0.88;
        const r = Math.round(BASE_RGB[0] + (cr - BASE_RGB[0]) * mix);
        const g = Math.round(BASE_RGB[1] + (cg - BASE_RGB[1]) * mix);
        const b = Math.round(BASE_RGB[2] + (cb - BASE_RGB[2]) * mix);
        el.style.color = `rgb(${r}, ${g}, ${b})`;
        el.style.textShadow =
          s.glow > 0.04
            ? `0 6px 22px rgba(${cr}, ${cg}, ${cb}, ${(s.glow * 0.28).toFixed(3)})`
            : '';
      }
    }

    if (active) {
      rafRef.current = requestAnimationFrame(tick);
    } else {
      rafRef.current = null;
    }
  };

  const ensureAnimating = () => {
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(tick);
    }
  };

  const handleMouseEnter = () => {
    if (disabledRef.current) return;
    measureWords();
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLHeadingElement>) => {
    if (disabledRef.current || !containerRef.current) return;
    if (metricsRef.current.length !== words.length) {
      measureWords();
    }

    const rect = containerRef.current.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    const sigma = 74;
    const twoSigmaSq = 2 * sigma * sigma;

    for (let i = 0; i < words.length; i++) {
      const m = metricsRef.current[i];
      const s = statesRef.current[i];
      if (!m || !s) continue;

      const dx = mx - m.cx;
      const dy = my - m.cy;
      const distSq = dx * dx + dy * dy;
      const influence = Math.exp(-distSq / twoSigmaSq);

      if (influence > 0.015) {
        s.targetY = -6.5 * influence;
        s.targetRotate = Math.max(-2.2, Math.min(2.2, (dx / 85) * 1.8 * influence));
        s.targetScale = 1 + 0.042 * influence;
        s.targetGlow = influence;
      } else {
        s.targetY = 0;
        s.targetRotate = 0;
        s.targetScale = 1;
        s.targetGlow = 0;
      }
    }

    ensureAnimating();
  };

  const handleMouseLeave = () => {
    if (disabledRef.current) return;
    for (const s of statesRef.current) {
      s.targetY = 0;
      s.targetRotate = 0;
      s.targetScale = 1;
      s.targetGlow = 0;
    }
    ensureAnimating();
  };

  const Tag = as;

  return (
    <Tag
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`cursor-default select-none ${className}`}
      style={{ textWrap: 'balance' }}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, idx) => (
          <span key={`${word}-${idx}`}>
            <span
              ref={(el) => {
                wordRefs.current[idx] = el;
              }}
              className="inline-block will-change-transform"
            >
              {word}
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    </Tag>
  );
}
