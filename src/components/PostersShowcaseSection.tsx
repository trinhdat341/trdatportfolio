import { MouseEvent as ReactMouseEvent, useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { COMMERCIAL_POSTERS, CommercialPoster } from '../data/posters';
import { UI_TEXT } from '../i18n/translations';
import { Language } from '../utils/region';
import { CommercialPosterArtwork } from './CommercialPosterArtwork';

interface PostersShowcaseSectionProps {
  lang: Language;
}

export function PostersShowcaseSection({ lang }: PostersShowcaseSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [tilt, setTilt] = useState<{ idx: number; x: number; y: number } | null>(
    null
  );
  const [lightboxPosterId, setLightboxPosterId] = useState<string | null>(null);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const isEn = lang === 'en';
  const t = UI_TEXT[lang].posters;

  const activePoster = COMMERCIAL_POSTERS[activeIndex] ?? COMMERCIAL_POSTERS[0];
  const lightboxIndex = COMMERCIAL_POSTERS.findIndex(
    (p) => p.id === lightboxPosterId
  );
  const activeLightboxPoster: CommercialPoster | null =
    lightboxIndex >= 0 ? COMMERCIAL_POSTERS[lightboxIndex] : null;

  useEffect(() => {
    if (!activeLightboxPoster) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxPosterId(null);
      } else if (event.key === 'ArrowRight') {
        const nextIdx = (lightboxIndex + 1) % COMMERCIAL_POSTERS.length;
        setLightboxPosterId(COMMERCIAL_POSTERS[nextIdx].id);
        setActiveIndex(nextIdx);
      } else if (event.key === 'ArrowLeft') {
        const prevIdx =
          (lightboxIndex - 1 + COMMERCIAL_POSTERS.length) %
          COMMERCIAL_POSTERS.length;
        setLightboxPosterId(COMMERCIAL_POSTERS[prevIdx].id);
        setActiveIndex(prevIdx);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeLightboxPoster, lightboxIndex]);

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard?.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => {
        setCopiedHex((curr) => (curr === hex ? null : curr));
      }, 1500);
    } catch {
      setCopiedHex(hex);
      window.setTimeout(() => {
        setCopiedHex((curr) => (curr === hex ? null : curr));
      }, 1500);
    }
  };

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + COMMERCIAL_POSTERS.length) % COMMERCIAL_POSTERS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % COMMERCIAL_POSTERS.length);
  };

  const handlePosterClick = (idx: number, posterId: string) => {
    if (idx === activeIndex) {
      setLightboxPosterId(posterId);
    } else {
      setActiveIndex(idx);
      setTilt(null);
    }
  };

  const handlePosterMouseMove = (
    idx: number,
    event: ReactMouseEvent<HTMLButtonElement>
  ) => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const normX = Math.max(
      -1,
      Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1)
    );
    const normY = Math.max(
      -1,
      Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1)
    );
    setTilt({ idx, x: normX, y: normY });
  };

  // Spotlight determines which poster is visually largest:
  // If hovering any poster, that hovered poster stands out above all others.
  // Otherwise, the centered active poster stands out at focal scale.
  const spotlightIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;
  const spotlightPoster = COMMERCIAL_POSTERS[spotlightIndex] ?? activePoster;

  const activeDisciplineLabel = isEn
    ? activePoster.disciplineLabelEn
    : activePoster.disciplineLabel;
  const activeCampaignName = isEn
    ? activePoster.campaignNameEn
    : activePoster.campaignName;
  const activeFormatLabel = isEn
    ? activePoster.formatLabelEn
    : activePoster.formatLabel;

  return (
    <section
      id="posters"
      aria-labelledby="posters-heading"
      className="scroll-mt-20 border-t border-white/10 py-14 lg:py-20"
    >
      {/* Editorial Section Header + Direct Carousel Jump Tabs */}
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 border-b border-white/10 px-6 pb-8 lg:flex-row lg:items-end lg:justify-between lg:px-10">
        <div>
          <p className="text-xs font-medium tracking-wide text-[#A1A6B0]">
            {t.eyebrow}
          </p>
          <h2
            id="posters-heading"
            className="font-shell-display mt-2 text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold tracking-tight text-[#F5F4EF]"
          >
            {t.heading}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#B8BCC6]">
            {t.description}
          </p>
        </div>

        {/* Continuous Carousel Quick Navigation Selector */}
        <div
          role="tablist"
          aria-label={t.filterAria}
          className="flex flex-wrap items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] p-1"
        >
          {COMMERCIAL_POSTERS.map((poster, idx) => {
            const isActive = idx === activeIndex;
            const shortDiscipline = isEn
              ? poster.disciplineLabelEn.split('&')[0].trim()
              : poster.disciplineLabel.split('&')[0].trim();

            return (
              <button
                key={poster.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#F5F4EF] text-[#111214]'
                    : 'text-[#A1A6B0] hover:text-[#F5F4EF]'
                }`}
              >
                {poster.index} · {shortDiscipline}
              </button>
            );
          })}
        </div>
      </div>

      {/* Continuous Horizontal 3D Exhibition Arc Carousel Stage */}
      <div
        data-testid="poster-carousel-stage"
        className="relative mt-6 w-full overflow-hidden py-10 sm:py-12 [--slide-w:285px] sm:[--slide-w:360px] md:[--slide-w:410px] lg:[--slide-w:435px] xl:[--slide-w:460px]"
      >
        {/* Subtle Exhibition Stage Glow synced to active/hovered poster */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <div
            className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.22] blur-[110px] transition-[background-color,opacity] duration-700 ease-out motion-reduce:transition-none sm:h-[500px] sm:w-[540px]"
            style={{ backgroundColor: spotlightPoster.frameAccent }}
          />
        </div>

        {/* Soft Exhibition Corridor Edge Vignettes (fade left & right stage borders cleanly) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-30 w-16 bg-gradient-to-r from-[#0B0C0F] via-[#0B0C0F]/75 to-transparent sm:w-28 md:w-36"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-30 w-16 bg-gradient-to-l from-[#0B0C0F] via-[#0B0C0F]/75 to-transparent sm:w-28 md:w-36"
        />

        {/* Left & Right Carousel Navigation Arrows */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label={t.prevPoster}
          className="absolute left-3 top-1/2 z-40 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/55 text-[#F5F4EF] backdrop-blur-md cursor-pointer transition-all duration-200 hover:scale-105 hover:border-white/35 hover:bg-black/80 sm:left-6 lg:h-11 lg:w-11"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label={t.nextPoster}
          className="absolute right-3 top-1/2 z-40 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/55 text-[#F5F4EF] backdrop-blur-md cursor-pointer transition-all duration-200 hover:scale-105 hover:border-white/35 hover:bg-black/80 sm:right-6 lg:h-11 lg:w-11"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Smooth Sliding Horizontal 3D Arc Flex Track (left-1/2 ensures exact stage centering) */}
        <div
          onMouseLeave={() => {
            setHoveredIndex(null);
            setTilt(null);
          }}
          className="relative left-1/2 z-10 flex w-max items-center will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{
            transform: `translate3d(calc(var(--slide-w) * (${-0.5 - activeIndex})), 0, 0)`,
          }}
        >
          {COMMERCIAL_POSTERS.map((poster, idx) => {
            const offset = idx - activeIndex;
            const absOffset = Math.abs(offset);
            const isCentered = offset === 0;
            const isHovered = idx === hoveredIndex;
            const isFocal = idx === spotlightIndex;
            const isTilting = isHovered && tilt?.idx === idx;

            const scaleValue = isHovered
              ? 1.07
              : isFocal
                ? 1.03
                : absOffset === 1
                  ? 0.78
                  : 0.66;

            // Curved exhibition corridor: side posters angle inward toward the center
            const arcRotateY = isHovered
              ? 0
              : offset < 0
                ? absOffset === 1
                  ? 20
                  : 28
                : offset > 0
                  ? absOffset === 1
                    ? -20
                    : -28
                  : 0;

            const opacityBlurClass = isFocal
              ? 'opacity-100 blur-0'
              : absOffset === 1
                ? 'opacity-65 blur-[0.4px]'
                : 'opacity-35 blur-[1.4px]';

            const zIndexClass = isHovered
              ? 'z-30'
              : isCentered
                ? 'z-20'
                : 'z-10';

            const tiltRotateX = isTilting ? (-tilt.y * 7.5).toFixed(2) : '0';
            const tiltRotateY = isTilting ? (tilt.x * 9).toFixed(2) : '0';
            const sheenX = isTilting ? ((tilt.x + 1) * 50).toFixed(1) : '50';
            const sheenY = isTilting ? ((tilt.y + 1) * 50).toFixed(1) : '50';

            return (
              <div
                key={poster.id}
                style={{ width: 'var(--slide-w)' }}
                className={`relative shrink-0 flex items-center justify-center ${zIndexClass}`}
              >
                <button
                  type="button"
                  onClick={() => handlePosterClick(idx, poster.id)}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseMove={(e) => handlePosterMouseMove(idx, e)}
                  onMouseLeave={() =>
                    setTilt((curr) => (curr?.idx === idx ? null : curr))
                  }
                  aria-label={
                    isCentered
                      ? `${t.inspectAriaPrefix} ${poster.brandName}`
                      : `${poster.index} · ${poster.brandName}`
                  }
                  aria-current={isCentered ? 'true' : undefined}
                  style={{
                    transform: `perspective(1400px) rotateY(${arcRotateY}deg) scale(${scaleValue})`,
                  }}
                  className={`group relative block w-full cursor-pointer text-left origin-center transition-[transform,opacity,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-4 ${opacityBlurClass}`}
                >
                  <div
                    style={{
                      transform: `perspective(1100px) rotateX(${tiltRotateX}deg) rotateY(${tiltRotateY}deg)`,
                    }}
                    className="will-change-transform transition-transform duration-200 ease-out motion-reduce:transition-none"
                  >
                    <div
                      style={
                        isFocal
                          ? {
                              boxShadow: `0 32px 72px -12px rgba(0,0,0,0.94), 0 0 60px -18px ${poster.frameAccent}60`,
                            }
                          : undefined
                      }
                      className={`relative w-full overflow-hidden transition-shadow duration-500 ${
                        isFocal
                          ? 'ring-1 ring-white/25'
                          : 'shadow-[0_14px_34px_-12px_rgba(0,0,0,0.75)] ring-1 ring-white/8'
                      }`}
                    >
                      <CommercialPosterArtwork poster={poster} lang={lang} />

                      {/* Interactive Specular Light Sheen following cursor tilt */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 z-20 transition-opacity duration-300 motion-reduce:hidden ${
                          isTilting ? 'opacity-100' : 'opacity-0'
                        }`}
                        style={{
                          background: `radial-gradient(circle 320px at ${sheenX}% ${sheenY}%, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.06) 40%, transparent 72%)`,
                          mixBlendMode: 'soft-light',
                        }}
                      />
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Minimal Centered Editorial Metadata & Dot Navigation for Focused Poster */}
      <div className="mx-auto mt-2 max-w-[760px] px-6 text-center">
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-[#A1A6B0]">
          <span className="font-shell-mono text-[#F5F4EF]">
            {activePoster.index} / {String(COMMERCIAL_POSTERS.length).padStart(2, '0')}
          </span>
          <span aria-hidden="true">·</span>
          <span style={{ color: activePoster.frameAccent }}>
            {activeDisciplineLabel}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-shell-mono">{activeFormatLabel}</span>
        </div>

        <div className="mt-2 flex flex-wrap items-baseline justify-center gap-x-2.5 gap-y-1">
          <h3 className="font-shell-display text-lg font-bold tracking-tight text-[#F5F4EF] sm:text-xl">
            {activePoster.brandName}
          </h3>
          <span aria-hidden="true" className="text-[#A1A6B0]">
            —
          </span>
          <span className="font-shell-mono text-xs font-medium text-[#B8BCC6] sm:text-sm">
            {activeCampaignName}
          </span>
        </div>

        {/* Minimal Palette Swatches & Typeface Row */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
          <div
            className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-white/[0.04] p-1"
            aria-label={t.paletteAria}
          >
            {activePoster.swatches.map((sw) => (
              <button
                key={sw.hex}
                type="button"
                onClick={() => handleCopyHex(sw.hex)}
                title={`${isEn ? sw.nameEn : sw.name} (${sw.hex})`}
                aria-label={`${t.copyHexAria} ${sw.hex}`}
                className="h-4 w-4 cursor-pointer rounded-[3px] border border-white/25 transition-transform hover:scale-110"
                style={{ backgroundColor: sw.hex }}
              />
            ))}
          </div>
          <span className="font-shell-mono text-xs text-[#A1A6B0]">
            {copiedHex
              ? `${t.copied}: ${copiedHex}`
              : activePoster.typographySpec.split('·')[0].trim()}
          </span>
        </div>

        {/* Minimal Carousel Progress Indicators */}
        <div
          className="mt-5 flex items-center justify-center gap-2"
          aria-label={t.filterAria}
        >
          {COMMERCIAL_POSTERS.map((poster, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={poster.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`${poster.index} · ${poster.brandName}`}
                aria-current={isActive ? 'true' : undefined}
                className={`h-1.5 rounded-full cursor-pointer transition-all duration-300 ${
                  isActive
                    ? 'w-7 bg-[#F5F4EF]'
                    : 'w-2 bg-white/25 hover:bg-white/50'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Fullscreen High-Resolution A2 Poster Lightbox Modal */}
      {activeLightboxPoster && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="poster-lightbox-title"
          onClick={() => setLightboxPosterId(null)}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/86 p-4 backdrop-blur-md sm:p-6 lg:p-10"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto grid w-full max-w-[1120px] grid-cols-1 overflow-hidden rounded-2xl border border-white/15 bg-[#12141A] shadow-[0_32px_90px_rgba(0,0,0,0.95)] lg:grid-cols-12"
          >
            {/* Close & Prev/Next Toolbar */}
            <button
              type="button"
              onClick={() => setLightboxPosterId(null)}
              aria-label={t.closeModalAria}
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/65 text-[#F5F4EF] cursor-pointer transition-colors hover:bg-[#F5F4EF] hover:text-[#111214]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Left Column: Crisp Full-Scale A2 Poster Canvas */}
            <div className="flex items-center justify-center bg-[#090A0D] p-5 sm:p-8 lg:col-span-6">
              <div className="w-full max-w-[420px] overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.9)] ring-1 ring-white/15">
                <CommercialPosterArtwork poster={activeLightboxPoster} lang={lang} />
              </div>
            </div>

            {/* Right Column: Commercial Poster Brief, Palette Swatches & Navigation */}
            <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-6 lg:p-10">
              <div>
                <div className="flex flex-wrap items-center gap-2 pr-12 text-xs font-medium text-[#A1A6B0]">
                  <span className="font-shell-mono text-[#F5F4EF]">
                    POSTER {activeLightboxPoster.index} /{' '}
                    {String(COMMERCIAL_POSTERS.length).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span style={{ color: activeLightboxPoster.frameAccent }}>
                    {isEn
                      ? activeLightboxPoster.disciplineLabelEn
                      : activeLightboxPoster.disciplineLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-shell-mono">
                    {isEn
                      ? activeLightboxPoster.formatLabelEn
                      : activeLightboxPoster.formatLabel}
                  </span>
                </div>

                <h3
                  id="poster-lightbox-title"
                  className="font-shell-display mt-3 text-2xl font-bold tracking-tight text-[#F5F4EF] sm:text-3xl"
                >
                  {activeLightboxPoster.brandName} —{' '}
                  {isEn
                    ? activeLightboxPoster.campaignNameEn
                    : activeLightboxPoster.campaignName}
                </h3>

                <p className="mt-2 text-sm font-semibold text-[#F5F4EF]">
                  {isEn
                    ? activeLightboxPoster.headlineEn
                    : activeLightboxPoster.headline}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#B8BCC6]">
                  {isEn
                    ? activeLightboxPoster.messageEn
                    : activeLightboxPoster.message}
                </p>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <div className="text-xs font-semibold text-[#F5F4EF]">
                    {t.layoutLabel}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A6B0]">
                    {isEn
                      ? activeLightboxPoster.layoutNotesEn
                      : activeLightboxPoster.layoutNotes}
                  </p>
                  <div className="mt-3 text-xs text-[#A1A6B0]">
                    <span className="font-semibold text-[#F5F4EF]">
                      {t.typographyLabel}{' '}
                    </span>
                    <span className="font-shell-mono">
                      {activeLightboxPoster.typographySpec}
                    </span>
                  </div>
                </div>

                {/* Clickable High-Saturation Color Swatches */}
                <div className="mt-5 border-t border-white/10 pt-4">
                  <div className="text-xs font-semibold text-[#F5F4EF]">
                    {t.paletteHint}
                  </div>
                  <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                    {activeLightboxPoster.swatches.map((sw) => {
                      const isCopied = copiedHex === sw.hex;
                      return (
                        <button
                          key={sw.hex}
                          type="button"
                          onClick={() => handleCopyHex(sw.hex)}
                          className="flex items-center gap-2.5 rounded-lg border border-white/12 bg-white/[0.04] p-2 text-left cursor-pointer transition-colors hover:border-white/30"
                        >
                          <span
                            className="h-7 w-7 shrink-0 rounded-md border border-white/20"
                            style={{ backgroundColor: sw.hex }}
                          />
                          <div className="min-w-0">
                            <div className="truncate text-xs font-semibold text-[#F5F4EF]">
                              {isEn ? sw.nameEn : sw.name}
                            </div>
                            <div className="font-shell-mono flex items-center gap-1 text-[11px] text-[#A1A6B0]">
                              {isCopied ? (
                                <>
                                  <Check className="h-3 w-3 text-[#00D084]" aria-hidden="true" />
                                  <span className="text-[#00D084]">{t.copied}</span>
                                </>
                              ) : (
                                <span>{sw.hex}</span>
                              )}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Modal Footer Navigation */}
              <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    const prevIdx =
                      (lightboxIndex - 1 + COMMERCIAL_POSTERS.length) %
                      COMMERCIAL_POSTERS.length;
                    setLightboxPosterId(COMMERCIAL_POSTERS[prevIdx].id);
                    setActiveIndex(prevIdx);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-3.5 py-2 text-xs font-semibold text-[#F5F4EF] cursor-pointer transition-colors hover:bg-white/10"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{t.prevPoster}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = (lightboxIndex + 1) % COMMERCIAL_POSTERS.length;
                    setLightboxPosterId(COMMERCIAL_POSTERS[nextIdx].id);
                    setActiveIndex(nextIdx);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#F5F4EF] px-3.5 py-2 text-xs font-semibold text-[#111214] cursor-pointer transition-opacity hover:opacity-90"
                >
                  <span>{t.nextPoster}</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
