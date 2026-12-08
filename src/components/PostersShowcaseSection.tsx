import { useEffect, useMemo, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  COMMERCIAL_POSTERS,
  CommercialPoster,
  POSTER_FILTERS_I18N,
  PosterDiscipline,
} from '../data/posters';
import { UI_TEXT } from '../i18n/translations';
import { Language } from '../utils/region';
import { CommercialPosterArtwork } from './CommercialPosterArtwork';
import { Tilt3DCard } from './Tilt3DCard';

interface PostersShowcaseSectionProps {
  lang: Language;
}

export function PostersShowcaseSection({ lang }: PostersShowcaseSectionProps) {
  const [activeDiscipline, setActiveDiscipline] = useState<PosterDiscipline>('all');
  const [lightboxPosterId, setLightboxPosterId] = useState<string | null>(null);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const isEn = lang === 'en';
  const t = UI_TEXT[lang].posters;
  const filters = POSTER_FILTERS_I18N[lang];

  const visiblePosters = useMemo(() => {
    if (activeDiscipline === 'all') return COMMERCIAL_POSTERS;
    return COMMERCIAL_POSTERS.filter((p) => p.discipline === activeDiscipline);
  }, [activeDiscipline]);

  const lightboxIndex = useMemo(
    () => COMMERCIAL_POSTERS.findIndex((p) => p.id === lightboxPosterId),
    [lightboxPosterId]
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
      } else if (event.key === 'ArrowLeft') {
        const prevIdx =
          (lightboxIndex - 1 + COMMERCIAL_POSTERS.length) % COMMERCIAL_POSTERS.length;
        setLightboxPosterId(COMMERCIAL_POSTERS[prevIdx].id);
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

  return (
    <section
      id="posters"
      aria-labelledby="posters-heading"
      className="scroll-mt-20 mx-auto max-w-[1280px] border-t border-white/10 px-6 py-14 lg:px-10 lg:py-20"
    >
      {/* Editorial Section Header + Interactive Discipline Filter */}
      <div className="flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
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

        <div
          role="group"
          aria-label={t.filterAria}
          className="flex flex-wrap items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.05] p-1"
        >
          {filters.map((filter) => {
            const isActive = activeDiscipline === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveDiscipline(filter.id)}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#F5F4EF] text-[#111214]'
                    : 'text-[#A1A6B0] hover:text-[#F5F4EF]'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2-Column Vertical A2 Commercial Poster Gallery */}
      <div
        data-testid="poster-gallery-grid"
        className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10"
      >
        {visiblePosters.map((poster) => {
          const disciplineLabel = isEn
            ? poster.disciplineLabelEn
            : poster.disciplineLabel;
          const campaignName = isEn ? poster.campaignNameEn : poster.campaignName;
          const formatLabel = isEn ? poster.formatLabelEn : poster.formatLabel;

          return (
            <Tilt3DCard
              key={poster.id}
              as="article"
              maxTilt={3.6}
              perspective={1200}
              hoverScale={1.01}
              hoverLiftY={-4}
              glareColor="rgba(255, 255, 255, 0.14)"
              glareSize={560}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#14161B] shadow-[0_24px_54px_-22px_rgba(0,0,0,0.85)] transition-shadow duration-300 hover:border-white/25 hover:shadow-[0_32px_68px_-20px_rgba(0,0,0,0.95)]"
            >
              {/* Framed A2 Vertical Poster Print */}
              <button
                type="button"
                onClick={() => setLightboxPosterId(poster.id)}
                aria-label={`${t.inspectAriaPrefix} ${poster.brandName}`}
                className="relative block w-full cursor-pointer overflow-hidden bg-[#0B0C0F] p-4 text-left sm:p-6 focus-visible:outline-2 focus-visible:outline-offset-[-4px]"
              >
                <div
                  className="h-1 w-full rounded-t-sm"
                  style={{ backgroundColor: poster.frameAccent }}
                />
                <div className="overflow-hidden shadow-[0_18px_42px_-12px_rgba(0,0,0,0.9)] ring-1 ring-white/12">
                  <CommercialPosterArtwork poster={poster} lang={lang} />
                </div>
              </button>

              {/* Clean Unboxed Exhibition Caption & Swatch Row */}
              <div className="flex flex-1 flex-col justify-between border-t border-white/10 p-6 lg:p-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#A1A6B0]">
                    <span className="font-shell-mono text-[#F5F4EF]">
                      {poster.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span style={{ color: poster.frameAccent }}>
                      {disciplineLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-shell-mono">{formatLabel}</span>
                  </div>

                  <div className="mt-2.5 flex items-baseline justify-between gap-4">
                    <span className="font-shell-mono text-xs font-medium text-[#B8BCC6]">
                      {campaignName}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-white/[0.04] p-1"
                      aria-label={t.paletteAria}
                    >
                      {poster.swatches.map((sw) => (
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
                      {copiedHex ? `${t.copied}: ${copiedHex}` : poster.typographySpec.split('·')[0].trim()}
                    </span>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          );
        })}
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
                    POSTER {activeLightboxPoster.index} / 04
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
