import { ArrowUpRight } from 'lucide-react';
import { CaseStudy } from '../data/projects';
import { UI_TEXT } from '../i18n/translations';
import { Language } from '../utils/region';
import { ProjectLogo } from './ProjectLogo';
import { BrandedProductMockup } from './BrandedProductMockup';
import { Tilt3DCard } from './Tilt3DCard';

interface CaseStudyCardProps {
  project: CaseStudy;
  lang: Language;
  onSelect: (id: string) => void;
}

export function CaseStudyCard({ project, lang, onSelect }: CaseStudyCardProps) {
  const isLightSurface = project.id === 'tram-may';
  const t = UI_TEXT[lang].card;

  return (
    <Tilt3DCard
      as="article"
      maxTilt={4.2}
      perspective={1100}
      hoverScale={1.012}
      hoverLiftY={-4}
      glareColor={isLightSurface ? 'rgba(255, 255, 255, 0.42)' : 'rgba(255, 255, 255, 0.11)'}
      glareSize={560}
      className="group flex flex-col overflow-hidden rounded-2xl border shadow-[0_22px_48px_-20px_rgba(0,0,0,0.75)] transition-shadow duration-300 hover:shadow-[0_32px_64px_-22px_rgba(0,0,0,0.9)]"
      style={{
        backgroundColor: project.palette.surface,
        borderColor: project.palette.border,
      }}
    >
      {/* Large Unified Branded Mockup Slot */}
      <button
        type="button"
        onClick={() => onSelect(project.id)}
        aria-label={`${t.openAriaPrefix} ${project.brandName}`}
        className="relative block w-full overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px]"
        style={{ backgroundColor: project.palette.surfaceElevated }}
      >
        <BrandedProductMockup project={project} interactiveHover />

        {/* Measured subtle accent strip along top edge for instant contrasting brand signature */}
        <div
          className="absolute inset-x-0 top-0 h-1.5"
          style={{ backgroundColor: project.palette.accent }}
        />
      </button>

      {/* High-Contrast Artistic Typography & Brand Details */}
      <div className="flex flex-1 flex-col justify-between p-6 lg:p-8">
        <div>
          {/* Clean unboxed metadata line */}
          <div
            className="flex flex-wrap items-center gap-2 text-xs font-medium"
            style={{ color: project.palette.inkMuted }}
          >
            <span className="font-shell-mono">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-shell-mono">{project.year}</span>
          </div>

          {/* Distinct Artistic Display Typography + Custom Brand Logo */}
          <div className="mt-3 flex items-center justify-between gap-4">
            <h3>
              <button
                type="button"
                onClick={() => onSelect(project.id)}
                className="text-left cursor-pointer transition-opacity duration-150 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4"
                style={{
                  fontFamily: project.artisticFontFamily,
                  fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                  letterSpacing: project.artisticFontTracking,
                  color: project.palette.ink,
                }}
              >
                <span className="text-[clamp(2rem,3vw,2.75rem)] font-bold leading-none">
                  {project.brandName}
                </span>
              </button>
            </h3>

            <ProjectLogo
              projectId={project.id}
              inkColor={project.palette.ink}
              accentColor={project.palette.accent}
              surfaceColor={project.palette.surface}
              className="h-11 w-11 shrink-0"
            />
          </div>

          <p
            className="mt-2 text-sm font-medium leading-snug"
            style={{ color: project.palette.accent }}
          >
            {project.tagline}
          </p>

          <p
            className="mt-3 text-sm leading-relaxed"
            style={{ color: project.palette.inkMuted }}
          >
            {project.summary}
          </p>
        </div>

        {/* Footer of Card: Color Swatches + Font Name + Action */}
        <div
          className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-5"
          style={{ borderColor: project.palette.border }}
        >
          <div className="flex items-center gap-3">
            <div
              className="inline-flex items-center gap-1.5 rounded-md border p-1"
              aria-label={t.paletteAria}
              style={{
                backgroundColor: project.palette.surfaceElevated,
                borderColor: `color-mix(in srgb, ${project.palette.ink} 22%, transparent)`,
              }}
            >
              {project.swatches.map((swatch) => (
                <span
                  key={swatch.hex}
                  title={`${swatch.name} (${swatch.hex})`}
                  className="h-4 w-4 rounded-[3px] border"
                  style={{
                    backgroundColor: swatch.hex,
                    borderColor: `color-mix(in srgb, ${project.palette.ink} 42%, transparent)`,
                  }}
                />
              ))}
            </div>
            <span
              className="text-xs"
              style={{ color: project.palette.inkMuted }}
            >
              {t.fontPrefix} {project.artisticFontName}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onSelect(project.id)}
            className="inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: project.palette.accent,
              color: project.palette.inkOnAccent,
            }}
          >
            <span>{t.cta}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </Tilt3DCard>
  );
}
