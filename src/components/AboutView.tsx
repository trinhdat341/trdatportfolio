import { ArrowRight } from 'lucide-react';

interface AboutViewProps {
  onExploreWorks: () => void;
  onOpenContact: () => void;
}

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Khám phá',
    description:
      'Tìm hiểu thương hiệu, nghiên cứu thị trường, đối tượng và thu thập những chất liệu hình ảnh để hình thành định hướng sáng tạo.',
  },
  {
    step: '02',
    title: 'Định hình',
    description:
      'Phát triển ý tưởng chủ đạo, xây dựng ngôn ngữ thị giác, lựa chọn phong cách, màu sắc và kiểu chữ.',
  },
  {
    step: '03',
    title: 'Triển khai',
    description:
      'Hiện thực hóa concept thành các thiết kế cụ thể: logo, ấn phẩm, bao bì, hệ thống nhận diện và các ứng dụng.',
  },
  {
    step: '04',
    title: 'Hoàn thiện',
    description:
      'Kiểm tra tính nhất quán, tinh chỉnh chi tiết, hoàn thiện file thiết kế và trình bày sản phẩm cuối cùng.',
  },
];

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

export function AboutView({ onExploreWorks, onOpenContact }: AboutViewProps) {
  return (
    <section className="mx-auto max-w-[1280px] px-6 py-12 lg:px-10 lg:py-16">
      {/* Intro Split */}
      <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div>
            <p className="text-[15px] font-bold tracking-wide text-[#A1A6B0]">
              Về tôi - Trịnh Tiến Đạt
            </p>
            <h1
              className="font-shell-display mt-3 text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#F5F4EF]"
              style={{ textWrap: 'balance' }}
            >
              Graphic Design
            </h1>
            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#B8BCC6]">
              Là một người yêu thích sáng tạo và có niềm đam mê với thiết kế đồ họa. Tôi luôn hứng thú với việc khám phá những ý tưởng mới, kết hợp màu sắc, hình ảnh và typography để tạo nên những sản phẩm thiết kế mang tính thẩm mỹ và truyền tải thông điệp hiệu quả.
            </p>
            <p className="mt-3.5 max-w-[60ch] text-base leading-relaxed text-[#B8BCC6]">
              Đối với tôi, thiết kế không chỉ đơn thuần là tạo ra những hình ảnh đẹp, mà còn là cách kể một câu chuyện, thể hiện cảm xúc và tạo nên sự kết nối thông qua ngôn ngữ thị giác.
            </p>
            <p className="mt-3.5 max-w-[60ch] text-base leading-relaxed text-[#B8BCC6]">
              Không ngừng học hỏi, trải nghiệm và phát triển tư duy sáng tạo để hoàn thiện bản thân qua từng dự án.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onExploreWorks}
              className="inline-flex items-center gap-2 rounded-md bg-[#F5F4EF] px-6 py-3 text-sm font-semibold text-[#111214] cursor-pointer transition-colors duration-150 hover:bg-white"
            >
              <span>Xem 6 hồ sơ dự án</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-[#F5F4EF] cursor-pointer transition-colors duration-150 hover:bg-white/[0.1]"
            >
              <span>Kết nối với tôi</span>
            </button>
          </div>
        </div>

        {/* Portrait Avatar */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#1B1E25]">
            <img
              src="./assets/aistudio/IMG_3069_c8f0cadb.PNG"
              alt="Ảnh đại diện Trịnh Tiến Đạt"
              className="block w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>

      {/* 4-Step Brand Architecture Process */}
      <div id="quy-trinh" className="scroll-mt-20 border-b border-white/10 py-14">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[#A1A6B0]">Phương pháp thực hành</p>
            <h2 className="font-shell-display mt-2 text-2xl font-bold tracking-tight text-[#F5F4EF] lg:text-3xl">
              Quy trình 4 giai đoạn
            </h2>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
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
            HÀNH TRÌNH SÁNG TẠO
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
              Học Vấn
            </h2>
            <div className="mt-5 border-y border-white/10 py-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-base font-semibold text-[#F5F4EF]">
                  Master Media - chuyên viên thiết kế đồ họa
                </span>
                <span className="font-shell-mono text-xs font-semibold text-[#A1A6B0] shrink-0">
                  2024–2026
                </span>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-shell-display text-2xl font-bold text-[#F5F4EF]">
              Kĩ năng chuyên môn
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Proficient Skills */}
              <div>
                <h3 className="border-b border-white/10 pb-2.5 text-sm font-semibold tracking-wide text-[#F5F4EF]">
                  Thành thạo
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
                  Cơ bản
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
