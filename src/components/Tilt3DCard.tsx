import { ReactNode, useEffect, useRef } from 'react';

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  maxTilt?: number;
  perspective?: number;
  hoverScale?: number;
  hoverLiftY?: number;
  glareColor?: string;
  glareSize?: number;
  as?: 'div' | 'article';
}

export function Tilt3DCard({
  children,
  className = '',
  style,
  maxTilt = 4.5,
  perspective = 1100,
  hoverScale = 1.012,
  hoverLiftY = -4,
  glareColor = 'rgba(255, 255, 255, 0.14)',
  glareSize = 520,
  as = 'div',
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const disabledRef = useRef(false);

  const stateRef = useRef({
    targetRx: 0,
    targetRy: 0,
    targetScale: 1,
    targetY: 0,
    targetGlareOpacity: 0,
    targetPx: 50,
    targetPy: 50,
    rx: 0,
    ry: 0,
    scale: 1,
    y: 0,
    glareOpacity: 0,
    px: 50,
    py: 50,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    disabledRef.current = reduced || coarse;

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const tick = () => {
    const el = cardRef.current;
    const glare = glareRef.current;
    if (!el) {
      rafRef.current = null;
      return;
    }

    const s = stateRef.current;
    const ease = 0.14;

    s.rx += (s.targetRx - s.rx) * ease;
    s.ry += (s.targetRy - s.ry) * ease;
    s.scale += (s.targetScale - s.scale) * ease;
    s.y += (s.targetY - s.y) * ease;
    s.glareOpacity += (s.targetGlareOpacity - s.glareOpacity) * ease;
    s.px += (s.targetPx - s.px) * 0.2;
    s.py += (s.targetPy - s.py) * 0.2;

    el.style.transform = `perspective(${perspective}px) translate3d(0, ${s.y.toFixed(2)}px, 0) rotateX(${s.rx.toFixed(3)}deg) rotateY(${s.ry.toFixed(3)}deg) scale3d(${s.scale.toFixed(4)}, ${s.scale.toFixed(4)}, 1)`;

    if (glare) {
      glare.style.opacity = s.glareOpacity.toFixed(3);
      glare.style.background = `radial-gradient(${glareSize}px circle at ${s.px.toFixed(1)}% ${s.py.toFixed(1)}%, ${glareColor}, transparent 62%)`;
    }

    const settled =
      Math.abs(s.targetRx - s.rx) < 0.01 &&
      Math.abs(s.targetRy - s.ry) < 0.01 &&
      Math.abs(s.targetScale - s.scale) < 0.0004 &&
      Math.abs(s.targetY - s.y) < 0.02 &&
      Math.abs(s.targetGlareOpacity - s.glareOpacity) < 0.005;

    if (settled) {
      s.rx = s.targetRx;
      s.ry = s.targetRy;
      s.scale = s.targetScale;
      s.y = s.targetY;
      s.glareOpacity = s.targetGlareOpacity;
      el.style.transform =
        s.targetScale === 1 && s.targetRx === 0 && s.targetRy === 0
          ? ''
          : `perspective(${perspective}px) translate3d(0, ${s.y.toFixed(2)}px, 0) rotateX(${s.rx.toFixed(3)}deg) rotateY(${s.ry.toFixed(3)}deg) scale3d(${s.scale.toFixed(4)}, ${s.scale.toFixed(4)}, 1)`;
      rafRef.current = null;
    } else {
      rafRef.current = requestAnimationFrame(tick);
    }
  };

  const ensureAnimating = () => {
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(tick);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (disabledRef.current || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    const clampedX = Math.max(0, Math.min(1, nx));
    const clampedY = Math.max(0, Math.min(1, ny));

    const s = stateRef.current;
    s.targetRy = (clampedX - 0.5) * 2 * maxTilt;
    s.targetRx = (0.5 - clampedY) * 2 * maxTilt;
    s.targetScale = hoverScale;
    s.targetY = hoverLiftY;
    s.targetGlareOpacity = 1;
    s.targetPx = clampedX * 100;
    s.targetPy = clampedY * 100;

    ensureAnimating();
  };

  const handleMouseLeave = () => {
    if (disabledRef.current) return;
    const s = stateRef.current;
    s.targetRx = 0;
    s.targetRy = 0;
    s.targetScale = 1;
    s.targetY = 0;
    s.targetGlareOpacity = 0;
    ensureAnimating();
  };

  const Tag = as;

  return (
    <Tag
      ref={cardRef as React.RefObject<HTMLDivElement>}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative will-change-transform ${className}`}
      style={{
        transformStyle: 'preserve-3d',
        ...style,
      }}
    >
      {children}
      <div
        ref={glareRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0"
      />
    </Tag>
  );
}
