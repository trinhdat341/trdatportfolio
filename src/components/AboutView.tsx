import { ArrowRight } from 'lucide-react';
import { PROCESS_STEPS_I18N, UI_TEXT } from '../i18n/translations';
import { Language } from '../utils/region';

interface AboutViewProps {
  lang: Language;
  onExploreWorks: () => void;
  onOpenContact: () => void;
}

const CREATIVE_JOURNEY = [
  {
    period: '2024 - 2025',
    company: 'DADU ADVENTURE',
    role: 'Co-founder & Graphic Designer',
  },
  {
    period: '8/2025 - 5/2026',
    company: 'SKYCAMPING ADVENTURE',
    role: 'Co-founder & Graphic Designer',
  },
  {
    period: '5/2026 - 12/2026',
    company: 'CUBICASA',
    role: '2D Design Implementation Specialist',
  },
];

type AdobeSkillCode = 'Ps' | 'Ai' | 'Id' | 'Pr';

function AdobeBadge({
  code,
  bgColor,
  accentColor,
  label,
}: {
  code: AdobeSkillCode;
  bgColor: string;
  accentColor: string;
  label: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-10 w-10 shrink-0"
      role="img"
      aria-label={`Logo ${label}`}
    >
      <rect x="1.5" y="1.5" width="45" height="45" rx="9" fill={bgColor} stroke={accentColor} strokeWidth="2.2" />
      <text
        x="24"
        y="31"
        textAnchor="middle"
        fill={accentColor}
        fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
        fontWeight="700"
        fontSize="20"
        letterSpacing="-0.5"
      >
        {code}
      </text>
    </svg>
  );
}

function FigmaBadge() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-10 w-10 shrink-0"
      role="img"
      aria-label="Logo Figma"
    >
      <rect
        x="1.5"
        y="1.5"
        width="45"
        height="45"
        rx="9"
        fill="#1E1E24"
        stroke="rgba(255, 255, 255, 0.18)"
        strokeWidth="1.6"
      />
      <path d="M19 9h5v10h-5a5 5 0 0 1 0-10z" fill="#F24E1E" />
      <path d="M24 9h5a5 5 0 0 1 0 10h-5V9z" fill="#FF7262" />
      <path d="M19 19h5v10h-5a5 5 0 0 1 0-10z" fill="#A259FF" />
      <circle cx="29" cy="24" r="5" fill="#1ABCFE" />
      <path d="M19 29h5v5a5 5 0 1 1-5-5z" fill="#0ACF83" />
    </svg>
  );
}

const PROFICIENT_ADOBE_SKILLS: Array<{
  code: AdobeSkillCode;
  name: string;
  bgColor: string;
  accentColor: string;
}> = [
  {
    code: 'Ps',
    name: 'Adobe Photoshop',
    bgColor: '#001E36',
    accentColor: '#31A8FF',
  },
  {
    code: 'Ai',
    name: 'Adobe Illustrator',
    bgColor: '#330000',
    accentColor: '#FF9A00',
  },
  {
    code: 'Id',
    name: 'Adobe InDesign',
    bgColor: '#49021F',
    accentColor: '#FF3366',
  },
];

const BASIC_SKILLS: Array<
  | { kind: 'figma'; name: string }
  | {
      kind: 'adobe';
      code: AdobeSkillCode;
      name: string;
      bgColor: string;
      accentColor: string;
    }
> = [
  {
    kind: 'figma',
    name: 'Figma',
  },
  {
    kind: 'adobe',
    code: 'Pr',
    name: 'Adobe Premiere',
    bgColor: '#00005B',
    accentColor: '#9999FF',
  },
];

export function AboutView({ lang, onExploreWorks, onOpenContact }: AboutViewProps) {
  const t = UI_TEXT[lang].about;
  const processSteps = PROCESS_STEPS_I18N[lang];

  return (
    <section className="mx-auto max-w-[1280px] px-6 py-12 lg:px-10 lg:py-16">
      {/* Intro Split */}
      <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div>
            <p className="text-[15px] font-bold tracking-wide text-[#A1A6B0]">
              {t.eyebrow}
            </p>
            <h1
              className="font-shell-display mt-3 text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#F5F4EF]"
              style={{ textWrap: 'balance' }}
            >
              Graphic Design
            </h1>
            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#B8BCC6]">
              {t.bio1}
            </p>
            <p className="mt-3.5 max-w-[60ch] text-base leading-relaxed text-[#B8BCC6]">
              {t.bio2}
            </p>
            <p className="mt-3.5 max-w-[60ch] text-base leading-relaxed text-[#B8BCC6]">
              {t.bio3}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onExploreWorks}
              className="inline-flex items-center gap-2 rounded-md bg-[#F5F4EF] px-6 py-3 text-sm font-semibold text-[#111214] cursor-pointer transition-colors duration-150 hover:bg-white"
            >
              <span>{t.exploreCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-[#F5F4EF] cursor-pointer transition-colors duration-150 hover:bg-white/[0.1]"
            >
              <span>{t.connectCta}</span>
            </button>
          </div>
        </div>

        {/* Portrait Avatar */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#1B1E25]">
            <img
              src="./assets/aistudio/IMG_3069_c8f0cadb.PNG"
              alt={t.avatarAlt}
              className="block w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>

      {/* 4-Step Brand Architecture Process */}
      <div id="quy-trinh" className="scroll-mt-20 border-b border-white/10 py-14">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[#A1A6B0]">{t.processEyebrow}</p>
            <h2 className="font-shell-display mt-2 text-2xl font-bold tracking-tight text-[#F5F4EF] lg:text-3xl">
              {t.processHeading}
            </h2>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between rounded-xl border border-white/12 bg-[#14161B]/90 p-6 backdrop-blur-sm"
            >
              <div>
                <span className="font-shell-mono text-xs font-semibold text-[#A1A6B0]">
                  {item.step}
                </span>
                <h3 className="font-shell-display mt-3 text-lg font-bold text-[#F5F4EF]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#B8BCC6]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Creative Journey, Education & Skills */}
      <div className="grid grid-cols-1 gap-12 pt-14 lg:grid-cols-12 lg:items-start">
        {/* Left Column: Creative Journey */}
        <div className="lg:col-span-6">
          <h2 className="font-shell-display text-2xl font-bold text-[#F5F4EF]">
            {t.journeyHeading}
          </h2>
          <div className="mt-6 flex flex-col">
            {CREATIVE_JOURNEY.map((item) => (
              <div
                key={item.company}
                className="grid grid-cols-1 gap-2 border-b border-white/10 py-5 first:border-t sm:grid-cols-[148px_1px_1fr] sm:items-stretch sm:gap-x-5"
              >
                <span className="font-shell-mono text-sm font-medium text-[#A1A6B0] whitespace-nowrap sm:pt-0.5">
                  {item.period}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden w-px bg-white/15 sm:block"
                />
                <div className="flex flex-col gap-1">
                  <span className="text-base font-semibold text-[#F5F4EF]">
                    {item.company}
                  </span>
                  <p className="text-sm text-[#A1A6B0]">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Education & Professional Skills */}
        <div className="lg:col-span-6 flex flex-col gap-8">
          <div>
            <h2 className="font-shell-display text-2xl font-bold text-[#F5F4EF]">
              {t.educationHeading}
            </h2>
            <div className="mt-5 border-y border-white/10 py-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-base font-semibold text-[#F5F4EF]">
                  {t.educationDegree}
                </span>
                <span className="font-shell-mono text-xs font-semibold text-[#A1A6B0] shrink-0">
                  2024–2026
                </span>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-shell-display text-2xl font-bold text-[#F5F4EF]">
              {t.skillsHeading}
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Proficient Skills */}
              <div>
                <h3 className="border-b border-white/10 pb-2.5 text-sm font-semibold tracking-wide text-[#F5F4EF]">
                  {t.proficientHeading}
                </h3>
                <div className="mt-3.5 flex flex-col gap-3">
                  {PROFICIENT_ADOBE_SKILLS.map((skill) => (
                    <div
                      key={skill.code}
                      className="flex min-h-[68px] items-center gap-3.5 rounded-xl border border-white/12 bg-[#14161B]/90 px-4 py-3.5"
                    >
                      <AdobeBadge
                        code={skill.code}
                        bgColor={skill.bgColor}
                        accentColor={skill.accentColor}
                        label={skill.name}
                      />
                      <span className="text-sm font-semibold text-[#F5F4EF]">
                        {skill.name}
                      </span>
                    </div>
                  ))}

                  <div className="flex min-h-[68px] items-center rounded-xl border border-white/12 bg-[#14161B]/90 px-4 py-3.5">
                    <span className="text-sm font-semibold text-[#F5F4EF]">
                      AI-Assisted Design
                    </span>
                  </div>
                </div>
              </div>

              {/* Basic Skills */}
              <div>
                <h3 className="border-b border-white/10 pb-2.5 text-sm font-semibold tracking-wide text-[#A1A6B0]">
                  {t.basicHeading}
                </h3>
                <div className="mt-3.5 flex flex-col gap-3">
                  {BASIC_SKILLS.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex min-h-[68px] items-center gap-3.5 rounded-xl border border-white/12 bg-[#14161B]/90 px-4 py-3.5"
                    >
                      {skill.kind === 'figma' ? (
                        <FigmaBadge />
                      ) : (
                        <AdobeBadge
                          code={skill.code}
                          bgColor={skill.bgColor}
                          accentColor={skill.accentColor}
                          label={skill.name}
                        />
                      )}
                      <span className="text-sm font-semibold text-[#F5F4EF]">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
