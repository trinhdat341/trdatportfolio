import { useState } from 'react';
import { CaseStudy } from '../data/projects';
import { UI_TEXT } from '../i18n/translations';
import { getProjectMockupPlan, ProjectMockupSlot } from '../utils/mockupInk';
import { Language } from '../utils/region';
import { ProjectHeroSceneMockup } from './ProjectHeroSceneMockup';
import { CollateralSurfaceMockups } from './CollateralSurfaceMockups';
import { ExtendedCollateralMockups } from './ExtendedCollateralMockups';

type MockupViewMode = 'all' | 'packaging-stationery' | 'space-digital';

interface BrandCollateralMockupsProps {
  project: CaseStudy;
  allProjects: CaseStudy[];
  lang: Language;
}

function renderSlotMockup(
  project: CaseStudy,
  slot: ProjectMockupSlot,
  photoFilterClass: string
) {
  switch (slot.kind) {
    case 'hero-scene':
      return <ProjectHeroSceneMockup project={project} />;
    case 'packaging':
    case 'stationery':
    case 'letterhead':
      return (
        <CollateralSurfaceMockups
          project={project}
          kind={slot.kind}
          photoFilterClass={photoFilterClass}
        />
      );
    case 'digital':
    case 'apparel':
    case 'signage':
    case 'banner':
      return (
        <ExtendedCollateralMockups
          project={project}
          kind={slot.kind}
          photoFilterClass={photoFilterClass}
        />
      );
  }
}

export function BrandCollateralMockups({
  project,
  allProjects,
  lang,
}: BrandCollateralMockupsProps) {
  const [viewMode, setViewMode] = useState<MockupViewMode>('all');
  const plan = getProjectMockupPlan(project, allProjects, lang);
  const t = UI_TEXT[lang].collateral;

  const visibleSlots = plan.slots.filter(
    (slot) => viewMode === 'all' || slot.group === viewMode
  );

  const summaryLine = visibleSlots
    .map((slot) => `${slot.number}. ${slot.summaryLabel}`)
    .join(' · ');

  return (
    <section
      aria-labelledby={`collateral-heading-${project.id}`}
      className="border-t p-8 lg:p-12"
      style={{ borderColor: project.palette.border }}
    >
      {/* Header + Segmented View Controls */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide" style={{ color: project.palette.accent }}>
            {t.eyebrow}
          </p>
          <h2
            id={`collateral-heading-${project.id}`}
            className="font-shell-display mt-1 text-xl font-bold lg:text-2xl"
            style={{ color: project.palette.ink }}
          >
            {t.heading}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed" style={{ color: project.palette.inkMuted }}>
            {summaryLine}
          </p>
        </div>

        <div
          role="group"
          aria-label={t.filterAria}
          className="flex flex-wrap items-center gap-1 self-start rounded-lg border p-1 lg:self-auto lg:shrink-0"
          style={{
            borderColor: project.palette.border,
            backgroundColor: project.palette.surfaceElevated,
          }}
        >
          <button
            type="button"
            aria-pressed={viewMode === 'all'}
            onClick={() => setViewMode('all')}
            className="rounded px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150"
            style={
              viewMode === 'all'
                ? {
                    backgroundColor: project.palette.accent,
                    color: project.palette.inkOnAccent,
                  }
                : { color: project.palette.inkMuted }
            }
          >
            {t.filterAll}
          </button>
          <button
            type="button"
            aria-pressed={viewMode === 'packaging-stationery'}
            onClick={() => setViewMode('packaging-stationery')}
            className="rounded px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150"
            style={
              viewMode === 'packaging-stationery'
                ? {
                    backgroundColor: project.palette.accent,
                    color: project.palette.inkOnAccent,
                  }
                : { color: project.palette.inkMuted }
            }
          >
            {t.filterPackaging}
          </button>
          <button
            type="button"
            aria-pressed={viewMode === 'space-digital'}
            onClick={() => setViewMode('space-digital')}
            className="rounded px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150"
            style={
              viewMode === 'space-digital'
                ? {
                    backgroundColor: project.palette.accent,
                    color: project.palette.inkOnAccent,
                  }
                : { color: project.palette.inkMuted }
            }
          >
            {t.filterSpaceDigital}
          </button>
        </div>
      </div>

      {/* Curated Per-Project Real Photographic Collateral Slots */}
      <div className="mt-7 flex flex-col gap-7">
        {visibleSlots.map((slot, index) => (
          <div
            key={`${project.id}-${slot.number}-${slot.kind}`}
            className="overflow-hidden rounded-xl border"
            style={{
              backgroundColor: project.palette.surfaceElevated,
              borderColor: project.palette.border,
            }}
          >
            <div className="p-5 lg:p-7">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="font-semibold" style={{ color: project.palette.ink }}>
                  {slot.number} · {slot.title}
                </span>
                <span className="font-shell-mono shrink-0" style={{ color: project.palette.inkMuted }}>
                  {slot.spec}
                </span>
              </div>

              {renderSlotMockup(project, slot, plan.photoFilterClass)}
            </div>

            {index === 0 && Boolean(project.collateralCaption) && (
              <div
                className="flex flex-wrap items-center justify-between gap-3 border-t px-6 py-3.5 text-xs"
                style={{ borderColor: project.palette.border }}
              >
                <span className="font-medium" style={{ color: project.palette.ink }}>
                  {project.collateralCaption}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
