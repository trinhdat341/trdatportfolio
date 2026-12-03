import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { CaseStudy } from '../data/projects';
import { BrandedProductMockup } from './BrandedProductMockup';
import { ProjectLogo } from './ProjectLogo';
import { Tilt3DCard } from './Tilt3DCard';
import { CREST_RGB_BY_PROJECT, KineticHeadline } from './KineticHeadline';

interface HeroSectionProps {
  featuredProjects: CaseStudy[];
  spotlightIndex: number;
  onSpotlightChange: (index: number) => void;
  onSelectProject: (id: string) => void;
  onScrollToWorks: () => void;
}

export function HeroSection({
  featuredProjects,
  spotlightIndex,
  onSpotlightChange,
  onSelectProject,
  onScrollToWorks,
}: HeroSectionProps) {
  const spotlight = featuredProjects[spotlightIndex] ?? featuredProjects[0];

  return (
    <section className="border-b border-white/10">
      <div className="mx-auto max-w-[1280px] px-6 py-12 lg:px-10 lg:py-16">
        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Column: Typographic Hierarchy */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div>
              <KineticHeadline
                text="Kiến tạo bản sắc thương hiệu từ vật liệu, kiểu chữ và cá tính riêng."
                crestRgb={CREST_RGB_BY_PROJECT[spotlight.id] ?? [234, 208, 152]}
                className="font-shell-display text-[clamp(2.25rem,4.1vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-[#F5F4EF]"
              />

              <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#B8BCC6]">
                Tôi là Trịnh Tiến Đạt, chuyên viên thiết kế đồ họa
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onScrollToWorks}
                className="inline-flex items-center gap-2.5 rounded-md bg-[#F5F4EF] px-6 py-3 text-sm font-semibold text-[#111214] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F4EF]"
              >
                <span>Khám phá 6 dự án</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onSelectProject(spotlight.id)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5F4EF] underline decoration-white/30 underline-offset-8 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:decoration-[#F5F4EF]"
              >
                <span>Xem nhanh {spotlight.brandName}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Column: Large Matching-Height Visual Spotlight */}
          <div className="lg:col-span-6 flex flex-col">
            <div
              className="flex flex-1 flex-col overflow-hidden rounded-2xl border transition-colors duration-200"
              style={{
                backgroundColor: spotlight.palette.surface,
                borderColor: spotlight.palette.border,
              }}
            >
              <div className="relative w-full overflow-hidden">
                <BrandedProductMockup project={spotlight} />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14"
                  style={{
                    background: `linear-gradient(to top, ${spotlight.palette.surface} 0%, transparent 100%)`,
                  }}
                />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-4 px-6 pb-6 pt-3">
                <div className="flex items-end justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <ProjectLogo
                      projectId={spotlight.id}
                      inkColor={spotlight.palette.ink}
                      accentColor={spotlight.palette.accent}
                      surfaceColor={spotlight.palette.surface}
                      className="h-10 w-10 shrink-0"
                    />
                    <div>
                      <div
                        className="text-xs font-medium"
                        style={{ color: spotlight.palette.inkMuted }}
                      >
                        Dự án tiêu điểm {spotlight.index} · {spotlight.artisticFontName}
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectProject(spotlight.id)}
                        className="mt-1 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
                        style={{
                          fontFamily: spotlight.artisticFontFamily,
                          fontStyle: spotlight.artisticFontItalic ? 'italic' : 'normal',
                          color: spotlight.palette.ink,
                        }}
                      >
                        <span className="text-3xl font-bold tracking-tight">
                          {spotlight.brandName}
                        </span>
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(spotlight.id)}
                    aria-label={`Mở nhanh dự án tiêu điểm ${spotlight.brandName}`}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full cursor-pointer transition-transform duration-150 hover:scale-105"
                    style={{
                      backgroundColor: spotlight.palette.accent,
                      color: spotlight.palette.inkOnAccent,
                    }}
                  >
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                {/* Quick Spotlight Selector 01 - 06 */}
                <div
                  className="flex items-center justify-between gap-2 border-t pt-3"
                  style={{ borderColor: spotlight.palette.border }}
                >
                  <span
                    className="text-xs"
                    style={{ color: spotlight.palette.inkMuted }}
                  >
                    Chuyển nhanh:
                  </span>
                  <div className="flex items-center gap-1.5">
                    {featuredProjects.map((proj, idx) => {
                      const active = idx === spotlightIndex;
                      return (
                        <button
                          key={proj.id}
                          type="button"
                          aria-label={`Xem trước dự án ${proj.brandName}`}
                          aria-pressed={active}
                          onClick={() => onSpotlightChange(idx)}
                          className="font-shell-mono rounded px-2 py-1 text-xs font-medium cursor-pointer transition-colors duration-150"
                          style={
                            active
                              ? {
                                  backgroundColor: spotlight.palette.accent,
                                  color: spotlight.palette.inkOnAccent,
                                }
                              : {
                                  color: spotlight.palette.inkMuted,
                                  backgroundColor: 'transparent',
                                }
                          }
                        >
                          {proj.index}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Editorial 3D Design Artifacts Strip */}
      <div className="relative overflow-hidden border-t border-white/10 bg-white/[0.02] py-6">
        <div
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
            maskImage:
              'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
          }}
        >
          <div className="animate-marquee items-center py-1">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-6 pr-6">
              {[
                {
                  src: './src/assets/images/artifact_3d_typography_1796227158371.jpg',
                  alt: 'Vật thể 3D tạo hình chữ điêu khắc, vòng đồng và compa thiết kế',
                },
                {
                  src: './src/assets/images/artifact_3d_color_1796227159390.jpg',
                  alt: 'Bảng quạt mẫu màu giấy mỹ thuật 3D và viên sắc tố thủy tinh mờ',
                },
                {
                  src: './src/assets/images/artifact_3d_sketching_1796227159665.jpg',
                  alt: 'Dụng cụ phác thảo 3D với bút kỹ thuật, thước đồng và cuộn giấy cotton',
                },
                {
                  src: './src/assets/images/artifact_3d_packaging_1796227159785.jpg',
                  alt: 'Mẫu bao bì 3D gồm hộp giấy thô, chai gốm men lì và ấn đồng',
                },
                {
                  src: './src/assets/images/artifact_3d_grid_1796227159895.jpg',
                  alt: 'Hệ lưới tỷ lệ vàng trên kính mờ, thước nhôm và kính lúp 3D',
                },
              ].map((card, idx) => (
                <Tilt3DCard
                  key={`${dup}-${idx}`}
                  maxTilt={9}
                  perspective={780}
                  hoverScale={1.035}
                  hoverLiftY={-6}
                  glareColor="rgba(255, 255, 255, 0.2)"
                  glareSize={280}
                  className="w-[224px] shrink-0 overflow-hidden rounded-2xl border border-white/12 bg-[#16181F] p-1.5 shadow-[0_14px_30px_-14px_rgba(0,0,0,0.65)] transition-[border-color,box-shadow] duration-300 ease-out hover:border-white/30 hover:shadow-[0_24px_42px_-12px_rgba(0,0,0,0.85)] sm:w-[252px]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#1C1E26]">
                    <img
                      src={card.src}
                      alt={card.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </Tilt3DCard>
              ))}
            </div>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
