import { useEffect, useState } from 'react';
import { Layers } from 'lucide-react';
import { CaseStudy } from '../data/projects';
import { ProjectLogo } from './ProjectLogo';

interface BrandedProductMockupProps {
  project: CaseStudy;
  className?: string;
  interactiveHover?: boolean;
}

export function BrandedProductMockup({
  project,
  className = '',
  interactiveHover = false,
}: BrandedProductMockupProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project.id, project.imagePath]);

  return (
    <div
      className={`relative aspect-[4/3] w-full overflow-hidden select-none ${className}`}
      style={{
        containerType: 'inline-size',
        backgroundColor: project.palette.surfaceElevated,
      }}
    >
      {!imgFailed ? (
        <div
          className={`relative h-full w-full ${
            interactiveHover ? 'transition-transform duration-500 group-hover:scale-[1.02]' : ''
          }`}
        >
          <img
            key={project.imagePath}
            src={project.imagePath}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />

          {/* Subtle print-integration overlays matched 1:1 to straight-on studio planes */}
          {project.id === 'khora' && (
            <>
              {/* Matte debossed emblem centered on front grille of ceramic speaker */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute flex flex-col items-center justify-center text-center"
                style={{ left: '21.0%', top: '36.8%', width: '12.25%', height: '35.7%' }}
              >
                <ProjectLogo
                  projectId="khora"
                  inkColor="rgba(247,247,245,0.28)"
                  accentColor="rgba(255,77,28,0.72)"
                  surfaceColor="#161719"
                  className="h-[5.4cqw] w-[5.4cqw]"
                />
                <span
                  className="mt-[0.8cqw] font-bold leading-none tracking-[-0.03em]"
                  style={{
                    fontFamily: project.artisticFontFamily,
                    fontSize: '1.5cqw',
                    color: 'rgba(247,247,245,0.34)',
                  }}
                >
                  KHORA
                </span>
              </div>

              {/* Crisp silkscreen emblem & spec typography centered on flat black rigid box */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute flex flex-col items-center justify-between py-[3.5cqw] px-[2.5cqw] text-center"
                style={{ left: '48.35%', top: '27.25%', width: '38.7%', height: '52.85%' }}
              >
                <span
                  className="font-shell-mono tracking-[0.14em]"
                  style={{ fontSize: '0.85cqw', color: 'rgba(247,247,245,0.52)' }}
                >
                  ÂM THANH GỐM · 01
                </span>

                <div className="flex flex-col items-center">
                  <ProjectLogo
                    projectId="khora"
                    inkColor="#F7F7F5"
                    accentColor="#FF4D1C"
                    surfaceColor="#222325"
                    className="h-[8.8cqw] w-[8.8cqw]"
                  />
                  <span
                    className="mt-[1.4cqw] font-bold leading-none"
                    style={{
                      fontFamily: project.artisticFontFamily,
                      fontSize: '3.4cqw',
                      letterSpacing: '-0.03em',
                      color: '#F7F7F5',
                    }}
                  >
                    KHORA
                  </span>
                </div>

                <span
                  className="font-shell-mono border-t pt-[0.9cqw]"
                  style={{
                    fontSize: '0.82cqw',
                    color: '#FF4D1C',
                    borderColor: 'rgba(247,247,245,0.16)',
                  }}
                >
                  LOA ĐIÊU KHẮC KHÔNG DÂY
                </span>
              </div>
            </>
          )}

          {project.id === 'vuon-suong' && (
            <>
              {/* Cream paper bottle label */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute flex flex-col items-center justify-between p-[1cqw] text-center"
                style={{ left: '26.8%', top: '47.0%', width: '17.6%', height: '27.3%' }}
              >
                <div
                  className="flex h-full w-full flex-col items-center justify-between border px-[0.8cqw] py-[1.2cqw]"
                  style={{ borderColor: 'rgba(19, 38, 27, 0.25)' }}
                >
                  <ProjectLogo
                    projectId="vuon-suong"
                    inkColor="#13261B"
                    accentColor="#9B7732"
                    surfaceColor="#EAE4D2"
                    className="h-[4.4cqw] w-[4.4cqw]"
                  />
                  <div className="leading-none">
                    <div
                      className="font-bold italic"
                      style={{
                        fontFamily: project.artisticFontFamily,
                        fontSize: '1.95cqw',
                        color: '#13261B',
                      }}
                    >
                      VƯỜN
                    </div>
                    <div
                      className="font-bold italic"
                      style={{
                        fontFamily: project.artisticFontFamily,
                        fontSize: '1.95cqw',
                        color: '#13261B',
                      }}
                    >
                      SƯƠNG
                    </div>
                  </div>
                  <span
                    className="font-shell-mono"
                    style={{ fontSize: '0.68cqw', color: '#3B4F41' }}
                  >
                    ĐÀ LẠT · 50 ML
                  </span>
                </div>
              </div>

              {/* Moss-green rigid box with gold foil stamp */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute flex flex-col items-center justify-center p-[1.5cqw] text-center"
                style={{ left: '51.0%', top: '19.6%', width: '25.2%', height: '58.2%' }}
              >
                <div
                  className="flex h-full w-full flex-col items-center justify-between border px-[1.5cqw] py-[3.2cqw]"
                  style={{ borderColor: 'rgba(217, 179, 108, 0.35)' }}
                >
                  <span
                    className="font-shell-mono tracking-[0.12em]"
                    style={{ fontSize: '0.78cqw', color: 'rgba(245, 241, 232, 0.65)' }}
                  >
                    BÀO CHẾ THỰC VẬT
                  </span>

                  <div className="flex flex-col items-center">
                    <ProjectLogo
                      projectId="vuon-suong"
                      inkColor="#F5F1E8"
                      accentColor="#E0BC75"
                      surfaceColor="#3D4E35"
                      className="h-[8.5cqw] w-[8.5cqw]"
                    />
                    <div
                      className="mt-[1.4cqw] font-bold italic leading-[1.02]"
                      style={{
                        fontFamily: project.artisticFontFamily,
                        fontSize: '2.9cqw',
                        color: '#E7C885',
                      }}
                    >
                      VƯỜN SƯƠNG
                    </div>
                  </div>

                  <span
                    className="font-shell-mono"
                    style={{ fontSize: '0.78cqw', color: 'rgba(231, 200, 133, 0.85)' }}
                  >
                    TINH DẦU THÔNG CAO NGUYÊN
                  </span>
                </div>
              </div>
            </>
          )}

          {project.id === 'tram-may' && (
            <>
              {/* Green Tea Bottle Label */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute p-[0.6cqw]"
                style={{ left: '13.9%', top: '52.8%', width: '12.5%', height: '23.0%' }}
              >
                <div
                  className="flex h-full w-full flex-col items-center justify-between border px-[0.5cqw] py-[1cqw] text-center"
                  style={{ borderColor: 'rgba(6, 78, 59, 0.32)' }}
                >
                  <ProjectLogo
                    projectId="tram-may"
                    inkColor="#064E3B"
                    accentColor="#064E3B"
                    surfaceColor="#EAE3D3"
                    className="h-[3.5cqw] w-[3.5cqw]"
                  />
                  <div>
                    <div
                      className="font-bold leading-tight"
                      style={{
                        fontFamily: project.artisticFontFamily,
                        fontSize: '1.35cqw',
                        color: '#064E3B',
                      }}
                    >
                      TRẠM MÂY
                    </div>
                    <div style={{ fontSize: '0.68cqw', color: '#36584D' }}>Lục trà ủ lạnh</div>
                  </div>
                  <span className="font-shell-mono" style={{ fontSize: '0.62cqw', color: '#064E3B' }}>
                    18H · BẢO LỘC
                  </span>
                </div>
              </div>

              {/* Amber Oolong Bottle Label */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute p-[0.6cqw]"
                style={{ left: '31.3%', top: '52.8%', width: '12.5%', height: '23.0%' }}
              >
                <div
                  className="flex h-full w-full flex-col items-center justify-between border px-[0.5cqw] py-[1cqw] text-center"
                  style={{ borderColor: 'rgba(185, 28, 28, 0.34)' }}
                >
                  <ProjectLogo
                    projectId="tram-may"
                    inkColor="#064E3B"
                    accentColor="#B91C1C"
                    surfaceColor="#EAE3D3"
                    className="h-[3.5cqw] w-[3.5cqw]"
                  />
                  <div>
                    <div
                      className="font-bold leading-tight"
                      style={{
                        fontFamily: project.artisticFontFamily,
                        fontSize: '1.35cqw',
                        color: '#B91C1C',
                      }}
                    >
                      TRẠM MÂY
                    </div>
                    <div style={{ fontSize: '0.68cqw', color: '#7F1D1D' }}>Hồng trà Ô Long</div>
                  </div>
                  <span className="font-shell-mono" style={{ fontSize: '0.62cqw', color: '#B91C1C' }}>
                    18H · BẢO LỘC
                  </span>
                </div>
              </div>

              {/* Ivory Carrier Box Front (positioned above ceramic cup) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute flex flex-col items-center justify-center text-center"
                style={{ left: '51.5%', top: '42.5%', width: '27.4%', height: '26.5%' }}
              >
                <ProjectLogo
                  projectId="tram-may"
                  inkColor="#064E3B"
                  accentColor="#B91C1C"
                  surfaceColor="#DDD7C8"
                  className="h-[7.2cqw] w-[7.2cqw]"
                />
                <div
                  className="mt-[1.1cqw] font-bold leading-none"
                  style={{
                    fontFamily: project.artisticFontFamily,
                    fontSize: '2.5cqw',
                    color: '#064E3B',
                  }}
                >
                  TRẠM MÂY
                </div>
                <div
                  className="font-shell-mono mt-[0.5cqw]"
                  style={{ fontSize: '0.78cqw', color: '#B91C1C' }}
                >
                  TRÀ Ủ LẠNH THỦ CÔNG · 2 CHAI
                </div>
              </div>
            </>
          )}

          {project.id === 'khoi-09' && (
            <>
              {/* Industrial Yellow Swatch Card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute flex flex-col justify-between p-[1.1cqw]"
                style={{ left: '18.8%', top: '65.6%', width: '16.9%', height: '15.4%' }}
              >
                <div className="flex items-start justify-between">
                  <ProjectLogo
                    projectId="khoi-09"
                    inkColor="#1C1E22"
                    accentColor="#1C1E22"
                    surfaceColor="#DDBA5A"
                    className="h-[3cqw] w-[3cqw]"
                  />
                  <span className="font-shell-mono font-bold" style={{ fontSize: '0.7cqw', color: '#1C1E22' }}>
                    09
                  </span>
                </div>
                <div>
                  <div
                    className="font-bold leading-none"
                    style={{
                      fontFamily: project.artisticFontFamily,
                      fontSize: '1.7cqw',
                      color: '#1C1E22',
                    }}
                  >
                    KHỐI 09
                  </div>
                  <div className="font-shell-mono" style={{ fontSize: '0.62cqw', color: 'rgba(28,30,34,0.78)' }}>
                    PHIẾU MẪU VẬT LIỆU
                  </div>
                </div>
              </div>

              {/* Upright Matte Charcoal Architectural Binder */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute flex flex-col items-start justify-between p-[2.4cqw]"
                style={{ left: '38.2%', top: '40.4%', width: '23.4%', height: '40.8%' }}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="font-shell-mono" style={{ fontSize: '0.78cqw', color: '#FACC15' }}>
                    ĐÀ NẴNG · K09
                  </span>
                  <span className="font-shell-mono" style={{ fontSize: '0.72cqw', color: 'rgba(244,244,246,0.55)' }}>
                    2024
                  </span>
                </div>

                <div className="flex w-full flex-col items-center text-center">
                  <ProjectLogo
                    projectId="khoi-09"
                    inkColor="#F4F4F6"
                    accentColor="#FACC15"
                    surfaceColor="#2C2D2B"
                    className="h-[8.2cqw] w-[8.2cqw]"
                  />
                  <div
                    className="mt-[1.4cqw] font-bold leading-none tracking-[0.02em]"
                    style={{
                      fontFamily: project.artisticFontFamily,
                      fontSize: '4.1cqw',
                      color: '#F4F4F6',
                    }}
                  >
                    KHỐI 09
                  </div>
                </div>

                <div
                  className="font-shell-mono w-full border-t pt-[0.8cqw]"
                  style={{
                    fontSize: '0.75cqw',
                    color: 'rgba(244,244,246,0.72)',
                    borderColor: 'rgba(244,244,246,0.16)',
                  }}
                >
                  HỒ SƠ ĐÈN BÊ TÔNG KIẾN TRÚC
                </div>
              </div>
            </>
          )}

          {project.id === 'dat-do' && (
            <>
              {/* Bar 1: Coral Terracotta (70% Cacao) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute p-[1.1cqw]"
                style={{ left: '20.5%', top: '28.3%', width: '17.5%', height: '43.5%' }}
              >
                <div
                  className="flex h-full w-full flex-col items-center justify-between border px-[0.8cqw] py-[2.2cqw] text-center"
                  style={{ borderColor: 'rgba(253, 246, 238, 0.35)' }}
                >
                  <span className="font-shell-mono" style={{ fontSize: '0.72cqw', color: '#FDF6EE' }}>
                    ĐẮK LẮK
                  </span>
                  <div className="flex flex-col items-center">
                    <ProjectLogo
                      projectId="dat-do"
                      inkColor="#FDF6EE"
                      accentColor="#FDE6B8"
                      surfaceColor="#BF5F48"
                      className="h-[5.4cqw] w-[5.4cqw]"
                    />
                    <div
                      className="mt-[1cqw] font-bold leading-none"
                      style={{
                        fontFamily: project.artisticFontFamily,
                        fontSize: '2.2cqw',
                        color: '#FDF6EE',
                      }}
                    >
                      ĐẤT ĐỎ
                    </div>
                  </div>
                  <div className="font-shell-mono font-bold" style={{ fontSize: '0.8cqw', color: '#FDF6EE' }}>
                    70% CA CAO
                  </div>
                </div>
              </div>

              {/* Bar 2: Dark Roasted Cacao (75% Cacao) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute p-[1.1cqw]"
                style={{ left: '41.2%', top: '28.3%', width: '17.5%', height: '43.5%' }}
              >
                <div
                  className="flex h-full w-full flex-col items-center justify-between border px-[0.8cqw] py-[2.2cqw] text-center"
                  style={{ borderColor: 'rgba(244, 124, 91, 0.45)' }}
                >
                  <span className="font-shell-mono" style={{ fontSize: '0.72cqw', color: '#F47C5B' }}>
                    TÂY NGUYÊN
                  </span>
                  <div className="flex flex-col items-center">
                    <ProjectLogo
                      projectId="dat-do"
                      inkColor="#FDF6EE"
                      accentColor="#F47C5B"
                      surfaceColor="#49352D"
                      className="h-[5.4cqw] w-[5.4cqw]"
                    />
                    <div
                      className="mt-[1cqw] font-bold leading-none"
                      style={{
                        fontFamily: project.artisticFontFamily,
                        fontSize: '2.2cqw',
                        color: '#FDE6B8',
                      }}
                    >
                      ĐẤT ĐỎ
                    </div>
                  </div>
                  <div className="font-shell-mono font-bold" style={{ fontSize: '0.8cqw', color: '#FDF6EE' }}>
                    75% NGUYÊN BẢN
                  </div>
                </div>
              </div>

              {/* Bar 3: Warm Kraft Cream (65% Cacao) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute p-[1.1cqw]"
                style={{ left: '61.8%', top: '28.3%', width: '17.5%', height: '43.5%' }}
              >
                <div
                  className="flex h-full w-full flex-col items-center justify-between border px-[0.8cqw] py-[2.2cqw] text-center"
                  style={{ borderColor: 'rgba(42, 21, 15, 0.28)' }}
                >
                  <span className="font-shell-mono" style={{ fontSize: '0.72cqw', color: '#5A3226' }}>
                    BUÔN MA THUỘT
                  </span>
                  <div className="flex flex-col items-center">
                    <ProjectLogo
                      projectId="dat-do"
                      inkColor="#2A150F"
                      accentColor="#9B3D24"
                      surfaceColor="#DCC49A"
                      className="h-[5.4cqw] w-[5.4cqw]"
                    />
                    <div
                      className="mt-[1cqw] font-bold leading-none"
                      style={{
                        fontFamily: project.artisticFontFamily,
                        fontSize: '2.2cqw',
                        color: '#2A150F',
                      }}
                    >
                      ĐẤT ĐỎ
                    </div>
                  </div>
                  <div className="font-shell-mono font-bold" style={{ fontSize: '0.8cqw', color: '#2A150F' }}>
                    65% ĐEN MỊN
                  </div>
                </div>
              </div>
            </>
          )}

          {project.id === 'vong-am' && (
            <>
              {/* Square Cobalt Vinyl LP Cover with 6x4 Swiss Grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute p-[0.15cqw]"
                style={{ left: '13.7%', top: '19.7%', width: '45.3%', height: '60.5%' }}
              >
                <div className="relative grid h-full w-full grid-cols-6 grid-rows-4">
                  {/* Subtle Swiss grid hairlines & rhythm accent blocks */}
                  {Array.from({ length: 24 }).map((_, idx) => {
                    const isCrimsonCell = idx === 5 || idx === 12 || idx === 17;
                    const isCreamCell = idx === 0 || idx === 16;
                    return (
                      <div
                        key={idx}
                        className="border"
                        style={{
                          borderColor: 'rgba(248, 250, 252, 0.22)',
                          backgroundColor: isCrimsonCell
                            ? 'rgba(255, 107, 125, 0.92)'
                            : isCreamCell
                            ? 'rgba(248, 250, 252, 0.92)'
                            : 'transparent',
                        }}
                      />
                    );
                  })}

                  {/* Unified Brand Logo centered in top row */}
                  <div
                    className="absolute flex items-center justify-center"
                    style={{ left: '16.66%', top: '0%', width: '16.66%', height: '25%' }}
                  >
                    <ProjectLogo
                      projectId="vong-am"
                      inkColor="#F8FAFC"
                      accentColor="#FF6B7D"
                      surfaceColor="#193F87"
                      className="h-[5.4cqw] w-[5.4cqw]"
                    />
                  </div>

                  {/* Center Bold Yeseva One Display Lockup */}
                  <div
                    className="absolute flex flex-col items-center justify-center gap-[1.1cqw] text-center"
                    style={{ left: '16.66%', top: '25%', width: '66.66%', height: '50%' }}
                  >
                    <div
                      className="font-bold leading-[1.12]"
                      style={{
                        fontFamily: project.artisticFontFamily,
                        fontSize: '5.1cqw',
                        color: '#F8FAFC',
                      }}
                    >
                      VỌNG
                    </div>
                    <div
                      className="font-bold leading-[1.12]"
                      style={{
                        fontFamily: project.artisticFontFamily,
                        fontSize: '5.1cqw',
                        color: '#F8FAFC',
                      }}
                    >
                      ÂM
                    </div>
                  </div>

                  {/* Bottom Vinyl Release Caption */}
                  <div
                    className="font-shell-mono absolute inset-x-0 bottom-[1.1cqw] text-center"
                    style={{ fontSize: '0.82cqw', color: 'rgba(248, 250, 252, 0.9)' }}
                  >
                    ĐĨA THAN LƯU TRỮ · HÀ NỘI · 2025
                  </div>
                </div>
              </div>

              {/* Coral Vinyl Center Label matching the same emblem */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute flex flex-col items-center justify-between py-[1.1cqw] text-center"
                style={{ left: '58.9%', top: '40.4%', width: '14.3%', height: '19.1%' }}
              >
                <ProjectLogo
                  projectId="vong-am"
                  inkColor="#FFF7F8"
                  accentColor="#0E2459"
                  surfaceColor="#EA5A56"
                  className="h-[3.1cqw] w-[3.1cqw]"
                />
                <div className="leading-none">
                  <div
                    className="font-bold"
                    style={{
                      fontFamily: project.artisticFontFamily,
                      fontSize: '1.2cqw',
                      color: '#FFF7F8',
                    }}
                  >
                    VỌNG ÂM
                  </div>
                  <div className="font-shell-mono mt-[0.25cqw]" style={{ fontSize: '0.58cqw', color: '#0E2459' }}>
                    VA-014 · 33 RPM
                  </div>
                </div>
              </div>
            </>
          )}

          {project.id === 'skycamping' && (
            <>
              {/* Deep-Pine Insulated Aluminum Flask Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute flex flex-col items-center justify-between py-[2.8cqw] px-[0.8cqw] text-center"
                style={{ left: '22.25%', top: '34.6%', width: '12.4%', height: '51.3%' }}
              >
                <span
                  className="font-shell-mono font-semibold tracking-[0.14em]"
                  style={{ fontSize: '0.62cqw', color: 'rgba(236,244,246,0.72)' }}
                >
                  SCP · 1.450M
                </span>

                <div className="flex flex-col items-center">
                  <ProjectLogo
                    projectId="skycamping"
                    inkColor="#ECF4F6"
                    accentColor="#7DD3FC"
                    surfaceColor="#143D30"
                    className="h-[5.4cqw] w-[5.4cqw]"
                  />
                  <div
                    className="mt-[0.9cqw] font-bold leading-none"
                    style={{
                      fontFamily: project.artisticFontFamily,
                      letterSpacing: '-0.03em',
                      fontSize: '1.15cqw',
                      color: '#ECF4F6',
                    }}
                  >
                    SKYCAMPING
                  </div>
                  <div
                    className="font-shell-mono mt-[0.25cqw] tracking-[0.12em]"
                    style={{ fontSize: '0.52cqw', color: '#7DD3FC' }}
                  >
                    ADVENTURE
                  </div>
                </div>

                <span
                  className="font-shell-mono border-t pt-[0.55cqw]"
                  style={{
                    fontSize: '0.56cqw',
                    color: 'rgba(236,244,246,0.72)',
                    borderColor: 'rgba(236,244,246,0.2)',
                  }}
                >
                  MỘC CHÂU · 750ML
                </span>
              </div>

              {/* Sky-Blue Rigid Expedition Kit Box Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute flex flex-col items-center justify-between px-[2.4cqw] py-[2.6cqw] text-center"
                style={{
                  left: '39.83%',
                  top: '45.8%',
                  width: '39.25%',
                  height: '29.2%',
                  mixBlendMode: 'multiply',
                  opacity: 0.92,
                }}
              >
                <div className="flex w-full items-center justify-between font-shell-mono font-bold" style={{ fontSize: '0.68cqw', color: '#0369A1' }}>
                  <span>BỘ CHÀO ĐÓN · 01</span>
                  <span>20°50&apos;N 104°38&apos;E</span>
                </div>

                <div className="flex flex-col items-center">
                  <ProjectLogo
                    projectId="skycamping"
                    inkColor="#0F3931"
                    accentColor="#0369A1"
                    surfaceColor="#9DC5DF"
                    className="h-[6.8cqw] w-[6.8cqw]"
                  />
                  <div
                    className="mt-[0.8cqw] font-bold leading-none"
                    style={{
                      fontFamily: project.artisticFontFamily,
                      letterSpacing: project.artisticFontTracking,
                      fontSize: '2.15cqw',
                      color: '#0F3931',
                    }}
                  >
                    SKYCAMPING ADVENTURE
                  </div>
                </div>

                <div
                  className="font-shell-mono flex w-full items-center justify-between border-t pt-[0.6cqw] font-semibold"
                  style={{
                    fontSize: '0.64cqw',
                    color: '#0F3931',
                    borderColor: 'rgba(15, 57, 49, 0.24)',
                  }}
                >
                  <span>DU LỊCH CAO NGUYÊN</span>
                  <span style={{ color: '#0369A1' }}>SKY &amp; PINE · 2026</span>
                </div>
              </div>
            </>
          )}
        </div>
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center"
          style={{
            backgroundColor: project.palette.surfaceElevated,
            color: project.palette.ink,
          }}
        >
          <Layers className="h-8 w-8 opacity-60" aria-hidden="true" />
          <ProjectLogo
            projectId={project.id}
            inkColor={project.palette.ink}
            accentColor={project.palette.accent}
            surfaceColor={project.palette.surfaceElevated}
            className="h-16 w-16"
          />
          <span className="text-2xl font-bold" style={{ fontFamily: project.artisticFontFamily }}>
            {project.brandName}
          </span>
        </div>
      )}
    </div>
  );
}
