import { CASE_STUDIES, CaseStudy } from '../data/projects';

interface AuraTheme {
  id: string;
  wash: string;
  primary: string;
  secondary: string;
  stroke: string;
}

const AURA_THEMES: Record<string, AuraTheme> = {
  khora: {
    id: 'khora',
    wash: 'rgba(255, 77, 28, 0.03)',
    primary: 'rgba(255, 77, 28, 0.24)',
    secondary: 'rgba(247, 247, 245, 0.09)',
    stroke: 'rgba(255, 77, 28, 0.22)',
  },
  'vuon-suong': {
    id: 'vuon-suong',
    wash: 'rgba(29, 108, 69, 0.04)',
    primary: 'rgba(34, 126, 82, 0.24)',
    secondary: 'rgba(217, 179, 108, 0.20)',
    stroke: 'rgba(217, 179, 108, 0.20)',
  },
  'tram-may': {
    id: 'tram-may',
    wash: 'rgba(16, 150, 108, 0.035)',
    primary: 'rgba(16, 150, 108, 0.22)',
    secondary: 'rgba(220, 53, 69, 0.19)',
    stroke: 'rgba(16, 150, 108, 0.20)',
  },
  'khoi-09': {
    id: 'khoi-09',
    wash: 'rgba(250, 204, 21, 0.03)',
    primary: 'rgba(250, 204, 21, 0.20)',
    secondary: 'rgba(148, 163, 184, 0.14)',
    stroke: 'rgba(250, 204, 21, 0.20)',
  },
  'dat-do': {
    id: 'dat-do',
    wash: 'rgba(244, 124, 91, 0.035)',
    primary: 'rgba(244, 124, 91, 0.24)',
    secondary: 'rgba(168, 72, 46, 0.22)',
    stroke: 'rgba(244, 124, 91, 0.20)',
  },
  'vong-am': {
    id: 'vong-am',
    wash: 'rgba(59, 130, 246, 0.04)',
    primary: 'rgba(59, 130, 246, 0.24)',
    secondary: 'rgba(255, 107, 125, 0.22)',
    stroke: 'rgba(96, 165, 250, 0.22)',
  },
  skycamping: {
    id: 'skycamping',
    wash: 'rgba(14, 165, 233, 0.038)',
    primary: 'rgba(56, 189, 248, 0.24)',
    secondary: 'rgba(16, 185, 129, 0.19)',
    stroke: 'rgba(56, 189, 248, 0.22)',
  },
};

const ABOUT_AURA: AuraTheme = {
  id: 'about',
  wash: 'rgba(217, 179, 108, 0.03)',
  primary: 'rgba(217, 179, 108, 0.18)',
  secondary: 'rgba(148, 163, 184, 0.11)',
  stroke: 'rgba(217, 179, 108, 0.18)',
};

const ALL_THEMES: AuraTheme[] = [
  ...CASE_STUDIES.map((project) => AURA_THEMES[project.id]).filter(Boolean),
  ABOUT_AURA,
];

interface BrandAuraBackgroundProps {
  activeProject: CaseStudy | null;
  isAboutPage: boolean;
}

export function BrandAuraBackground({
  activeProject,
  isAboutPage,
}: BrandAuraBackgroundProps) {
  const activeId = isAboutPage
    ? 'about'
    : activeProject?.id ?? CASE_STUDIES[0].id;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0B0C0F]"
    >
      {/* Cross-fading luminous per-brand ambient aura layers on dark charcoal gallery */}
      {ALL_THEMES.map((theme) => {
        const isActive = theme.id === activeId;
        return (
          <div
            key={theme.id}
            className="absolute inset-0 transition-opacity duration-700 ease-out will-change-[opacity]"
            style={{
              opacity: isActive ? 1 : 0,
              backgroundColor: theme.wash,
              backgroundImage: [
                `radial-gradient(60% 52% at 88% 12%, ${theme.primary} 0%, transparent 70%)`,
                `radial-gradient(54% 48% at 10% 84%, ${theme.secondary} 0%, transparent 72%)`,
                `radial-gradient(44% 40% at 16% 18%, ${theme.secondary} 0%, transparent 70%)`,
                `radial-gradient(50% 46% at 84% 72%, ${theme.primary} 0%, transparent 74%)`,
              ].join(', '),
            }}
          >
            {/* Delicate luminous graphic-design orbital arcs */}
            <svg
              className="absolute -right-[18vw] -top-[18vw] h-[72vw] w-[72vw] max-h-[820px] max-w-[820px] transition-transform duration-1000 ease-out"
              viewBox="0 0 600 600"
              fill="none"
              style={{
                transform: isActive ? 'scale(1) rotate(0deg)' : 'scale(0.96) rotate(-4deg)',
              }}
            >
              <circle
                cx="320"
                cy="280"
                r="230"
                stroke={theme.stroke}
                strokeWidth="1"
              />
              <circle
                cx="320"
                cy="280"
                r="165"
                stroke={theme.stroke}
                strokeWidth="0.85"
                strokeDasharray="6 10"
              />
              <path
                d="M70 390 C 190 250, 390 210, 560 110"
                stroke={theme.stroke}
                strokeWidth="1"
              />
            </svg>

            <svg
              className="absolute -bottom-[16vw] -left-[16vw] h-[58vw] w-[58vw] max-h-[680px] max-w-[680px] transition-transform duration-1000 ease-out"
              viewBox="0 0 500 500"
              fill="none"
              style={{
                transform: isActive ? 'scale(1) rotate(0deg)' : 'scale(0.96) rotate(4deg)',
              }}
            >
              <circle
                cx="210"
                cy="290"
                r="195"
                stroke={theme.stroke}
                strokeWidth="1"
              />
              <path
                d="M20 140 Q 210 210 430 460"
                stroke={theme.stroke}
                strokeWidth="0.9"
              />
            </svg>
          </div>
        );
      })}

      {/* Subtle tactile grain overlay */}
      <div className="atelier-paper-grain absolute inset-0" />
    </div>
  );
}
