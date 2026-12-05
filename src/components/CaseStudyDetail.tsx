import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy } from 'lucide-react';
import { CaseStudy } from '../data/projects';
import { UI_TEXT } from '../i18n/translations';
import { Language } from '../utils/region';
import { ProjectLogo } from './ProjectLogo';
import { BrandedProductMockup } from './BrandedProductMockup';
import { BrandCollateralMockups } from './BrandCollateralMockups';

interface CaseStudyDetailProps {
  project: CaseStudy;
  allProjects: CaseStudy[];
  prevProject: CaseStudy | null;
  nextProject: CaseStudy | null;
  lang: Language;
  onBack: () => void;
  onSelectProject: (id: string) => void;
}

export function CaseStudyDetail({
  project,
  allProjects,
  prevProject,
  nextProject,
  lang,
  onBack,
  onSelectProject,
}: CaseStudyDetailProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [showLogoGrid, setShowLogoGrid] = useState(true);
  const t = UI_TEXT[lang].detail;

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1600);
    } catch {
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1600);
    }
  };

  return (
    <article className="mx-auto max-w-[1280px] px-6 py-10 lg:px-10 lg:py-14">
      {/* Top Breadcrumb Bar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5F4EF] whitespace-nowrap shrink-0 cursor-pointer transition-opacity duration-150 hover:opacity-75"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.backToWorks}</span>
        </button>

        <div className="flex items-center gap-3 text-xs font-medium text-[#A1A6B0]">
          <span className="font-shell-mono">
            {t.caseStudyCounter} {project.index} / {String(allProjects.length).padStart(2, '0')}
          </span>
          <span aria-hidden="true">·</span>
          <span>{project.clientLocation}</span>
          <span aria-hidden="true">·</span>
          <span className="font-shell-mono">{project.year}</span>
        </div>
      </div>

      {/* Signature Contrasting Project Stage */}
      <div
        className="overflow-hidden rounded-2xl border"
        style={{
          backgroundColor: project.palette.surface,
          borderColor: project.palette.border,
          color: project.palette.ink,
        }}
      >
        {/* Project Header Block */}
        <div className="p-8 lg:p-12">
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium" style={{ color: project.palette.inkMuted }}>
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>
              {t.artisticTypePrefix} {project.artisticFontName}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-6">
            <h1
              className="text-[clamp(2.75rem,6vw,5.25rem)] font-bold leading-[0.98]"
              style={{
                fontFamily: project.artisticFontFamily,
                fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                letterSpacing: project.artisticFontTracking,
                color: project.palette.ink,
                textWrap: 'balance',
              }}
            >
              {project.brandName}
            </h1>

            <div
              className="flex h-20 w-20 items-center justify-center rounded-xl border p-2.5 lg:h-24 lg:w-24"
              style={{
                backgroundColor: project.palette.surfaceElevated,
                borderColor: project.palette.border,
              }}
            >
              <ProjectLogo
                projectId={project.id}
                inkColor={project.palette.ink}
                accentColor={project.palette.accent}
                surfaceColor={project.palette.surface}
                className="h-full w-full"
              />
            </div>
          </div>

          <p
            className="mt-4 max-w-2xl text-lg font-medium leading-relaxed lg:text-xl"
            style={{ color: project.palette.accent }}
          >
            {project.tagline}
          </p>
        </div>

        {/* Big Room for Unified Branded Product & Packaging Mockup */}
        <div className="px-6 pb-8 lg:px-12 lg:pb-12">
          <div
            className="overflow-hidden rounded-xl border"
            style={{
              borderColor: project.palette.border,
              backgroundColor: project.palette.surfaceElevated,
            }}
          >
            <BrandedProductMockup project={project} />
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-3 text-xs"
              style={{ borderColor: project.palette.border }}
            >
              <span className="font-medium" style={{ color: project.palette.ink }}>
                {project.imageAlt}
              </span>
              <span className="font-shell-mono shrink-0" style={{ color: project.palette.inkMuted }}>
                {t.primaryPlateLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Artistic Font Specimen + Contrasting Color Swatch System */}
        <div
          className="grid grid-cols-1 gap-8 border-t p-8 lg:grid-cols-12 lg:p-12"
          style={{ borderColor: project.palette.border }}
        >
          {/* Left: Live Artistic Typography Specimen */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide" style={{ color: project.palette.accent }}>
              {t.typeSectionPrefix} {project.artisticFontName}
            </p>
            <p className="mt-1 text-xs" style={{ color: project.palette.inkMuted }}>
              {project.artisticFontStyle}
            </p>
            <div
              className="mt-5 rounded-xl border p-6 lg:p-8"
              style={{
                backgroundColor: project.palette.surfaceElevated,
                borderColor: project.palette.border,
              }}
            >
              <p
                className="text-[clamp(1.75rem,3.2vw,2.75rem)] leading-tight"
                style={{
                  fontFamily: project.artisticFontFamily,
                  fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                  letterSpacing: project.artisticFontTracking,
                  color: project.palette.ink,
                }}
              >
                {project.specimenSample}
              </p>
              <p
                className="mt-5 border-t pt-4 text-sm tracking-wide"
                style={{
                  borderColor: project.palette.border,
                  fontFamily: project.artisticFontFamily,
                  color: project.palette.inkMuted,
                }}
              >
                {t.glyphStrip}
              </p>
            </div>
          </div>

          {/* Right: Contrasting Color Palette Inspector */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide" style={{ color: project.palette.accent }}>
              {t.paletteHeading}
            </p>
            <p className="mt-1 text-xs" style={{ color: project.palette.inkMuted }}>
              {t.paletteHint}
            </p>
            <div className="mt-5 flex flex-col gap-3">
              {project.swatches.map((swatch) => {
                const isCopied = copiedHex === swatch.hex;
                return (
                  <button
                    key={swatch.hex}
                    type="button"
                    onClick={() => handleCopyHex(swatch.hex)}
                    className="flex items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left cursor-pointer transition-transform duration-150 hover:scale-[1.01]"
                    style={{
                      backgroundColor: swatch.hex,
                      color: swatch.textOnSwatch,
                      borderColor: `color-mix(in srgb, ${project.palette.ink} 28%, transparent)`,
                    }}
                  >
                    <div>
                      <div className="text-sm font-bold">{swatch.name}</div>
                      <div className="text-xs opacity-80">{swatch.role}</div>
                    </div>
                    <div className="font-shell-mono flex items-center gap-1.5 text-xs font-semibold">
                      <span>{isCopied ? t.copied : swatch.hex}</span>
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Section 03: Logo Analysis (Full-width balanced 2-column layout) */}
        <div
          className="border-t p-8 lg:p-12"
          style={{ borderColor: project.palette.border }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wide" style={{ color: project.palette.accent }}>
                {t.logoHeading}
              </p>
              <h2 className="font-shell-display mt-1 text-xl font-bold" style={{ color: project.palette.ink }}>
                {project.logoAnalysis.conceptTitle}
              </h2>
            </div>

            {/* Construction Grid Toggle */}
            <div
              role="group"
              aria-label={t.logoGridAria}
              className="flex items-center gap-1 rounded-lg border p-1"
              style={{ borderColor: project.palette.border }}
            >
              <button
                type="button"
                aria-pressed={showLogoGrid}
                onClick={() => setShowLogoGrid(true)}
                className="rounded px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150"
                style={
                  showLogoGrid
                    ? {
                        backgroundColor: project.palette.accent,
                        color: project.palette.inkOnAccent,
                      }
                    : { color: project.palette.inkMuted }
                }
              >
                {t.gridOn}
              </button>
              <button
                type="button"
                aria-pressed={!showLogoGrid}
                onClick={() => setShowLogoGrid(false)}
                className="rounded px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150"
                style={
                  !showLogoGrid
                    ? {
                        backgroundColor: project.palette.accent,
                        color: project.palette.inkOnAccent,
                      }
                    : { color: project.palette.inkMuted }
                }
              >
                {t.gridOff}
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            {/* Left: Large Inspectable Logo Canvas */}
            <div className="lg:col-span-5">
              <div
                className="flex items-center justify-center rounded-xl border p-8 lg:p-10"
                style={{
                  backgroundColor: project.palette.surfaceElevated,
                  borderColor: project.palette.border,
                }}
              >
                <ProjectLogo
                  projectId={project.id}
                  inkColor={project.palette.ink}
                  accentColor={project.palette.accent}
                  surfaceColor={project.palette.surface}
                  showConstructionGrid={showLogoGrid}
                  className="h-48 w-48"
                />
              </div>
            </div>

            {/* Right: Symbolism, Geometry & Usage Rules */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              <p className="text-sm leading-relaxed" style={{ color: project.palette.inkMuted }}>
                {project.logoAnalysis.symbolism}
              </p>

              <div
                className="space-y-2.5 border-t pt-4 text-xs"
                style={{ borderColor: project.palette.border }}
              >
                <div>
                  <span className="font-semibold" style={{ color: project.palette.ink }}>
                    {t.geometryLabel}{' '}
                  </span>
                  <span style={{ color: project.palette.inkMuted }}>
                    {project.logoAnalysis.geometryRule}
                  </span>
                </div>
                <div>
                  <span className="font-semibold" style={{ color: project.palette.ink }}>
                    {t.clearspaceLabel}{' '}
                  </span>
                  <span style={{ color: project.palette.inkMuted }}>
                    {project.logoAnalysis.clearspaceRule}
                  </span>
                </div>
              </div>

              <div
                className="border-t pt-4"
                style={{ borderColor: project.palette.border }}
              >
                <p className="text-xs font-semibold" style={{ color: project.palette.ink }}>
                  {t.usageHeading}
                </p>
                <ul className="mt-2.5 flex flex-col gap-2">
                  {project.logoAnalysis.usageVariants.map((variant, idx) => (
                    <li
                      key={variant}
                      className="flex items-start gap-2.5 text-xs leading-relaxed"
                      style={{ color: project.palette.inkMuted }}
                    >
                      <span className="font-shell-mono shrink-0" style={{ color: project.palette.accent }}>
                        0{idx + 1}.
                      </span>
                      <span>{variant}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Section 04: Expanded Full Brand Identity Collateral & Mockup Suite */}
        <BrandCollateralMockups project={project} allProjects={allProjects} lang={lang} />
      </div>

      {/* Editorial Narrative Section on Dark Gallery Card */}
      <div className="mt-12 rounded-2xl border border-white/12 bg-[#14161B]/90 p-8 backdrop-blur-sm lg:p-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
          <div>
            <h2 className="font-shell-display text-xl font-bold text-[#F5F4EF]">
              {t.challengeHeading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#B8BCC6]">
              {project.challenge}
            </p>
          </div>

          <div className="border-t border-white/10 pt-8 md:border-l md:border-t-0 md:pl-10 md:pt-0 lg:pl-12">
            <h2 className="font-shell-display text-xl font-bold text-[#F5F4EF]">
              {t.directionHeading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#B8BCC6]">
              {project.direction}
            </p>
          </div>
        </div>
      </div>

      {/* Prev / Next Case Study Switcher */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {prevProject && (
          <button
            type="button"
            onClick={() => onSelectProject(prevProject.id)}
            className="flex items-center justify-between gap-4 rounded-xl border border-white/12 bg-[#14161B]/90 p-6 text-left cursor-pointer transition-colors duration-150 hover:border-white/25 hover:bg-[#1B1E25]"
          >
            <div>
              <span className="text-xs font-medium text-[#A1A6B0]">
                {t.prevPrefix} · {prevProject.index}
              </span>
              <div
                className="mt-1 text-2xl font-bold text-[#F5F4EF]"
                style={{
                  fontFamily: prevProject.artisticFontFamily,
                  fontStyle: prevProject.artisticFontItalic ? 'italic' : 'normal',
                }}
              >
                {prevProject.brandName}
              </div>
            </div>
            <ArrowLeft className="h-5 w-5 shrink-0 text-[#F5F4EF]" aria-hidden="true" />
          </button>
        )}

        {nextProject && (
          <button
            type="button"
            onClick={() => onSelectProject(nextProject.id)}
            className="flex items-center justify-between gap-4 rounded-xl border border-white/12 bg-[#14161B]/90 p-6 text-left cursor-pointer transition-colors duration-150 hover:border-white/25 hover:bg-[#1B1E25]"
          >
            <div>
              <span className="text-xs font-medium text-[#A1A6B0]">
                {t.nextPrefix} · {nextProject.index}
              </span>
              <div
                className="mt-1 text-2xl font-bold text-[#F5F4EF]"
                style={{
                  fontFamily: nextProject.artisticFontFamily,
                  fontStyle: nextProject.artisticFontItalic ? 'italic' : 'normal',
                }}
              >
                {nextProject.brandName}
              </div>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-[#F5F4EF]" aria-hidden="true" />
          </button>
        )}
      </div>
    </article>
  );
}
