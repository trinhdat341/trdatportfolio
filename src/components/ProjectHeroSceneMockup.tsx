import { CaseStudy } from '../data/projects';
import { getMockupBrandColors, PROJECT_CUSTOM_SCENES } from '../utils/mockupInk';
import { ProjectLogo } from './ProjectLogo';
import { RealPhotoFrame } from './RealPhotoFrame';

interface ProjectHeroSceneMockupProps {
  project: CaseStudy;
}

export function ProjectHeroSceneMockup({ project }: ProjectHeroSceneMockupProps) {
  const colors = getMockupBrandColors(project);
  const imagePath = PROJECT_CUSTOM_SCENES[project.id] ?? PROJECT_CUSTOM_SCENES.khora;

  return (
    <RealPhotoFrame
      project={project}
      imagePath={imagePath}
      imageAlt={`Ảnh thực tế bộ nhận diện đặc trưng của dự án ${project.brandName}`}
    >
      {project.id === 'khora' && (
        <>
          {/* Left Square Matte Black Accessory Box Lid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col items-center justify-between px-[2.4cqw] py-[3.2cqw] text-center"
            style={{
              left: '13.5%',
              top: '21.0%',
              width: '42.0%',
              height: '58.0%',
              color: '#F7F7F5',
            }}
          >
            <span className="font-shell-mono font-semibold opacity-90" style={{ fontSize: '0.78cqw', color: '#FF4D1C' }}>
              KHORA · SERI 01
            </span>
            <div className="flex flex-col items-center">
              <ProjectLogo
                projectId={project.id}
                inkColor="#F7F7F5"
                accentColor="#FF4D1C"
                surfaceColor="#2E3033"
                decorative
                className="h-[10.4cqw] w-[10.4cqw]"
              />
              <div
                className="mt-[1.4cqw] font-bold leading-none"
                style={{
                  fontFamily: project.artisticFontFamily,
                  letterSpacing: project.artisticFontTracking,
                  fontSize: '3.05cqw',
                }}
              >
                {project.brandName}
              </div>
            </div>
            <span className="font-shell-mono opacity-70" style={{ fontSize: '0.72cqw' }}>
              ÂM THANH GỐM BÌNH DƯƠNG
            </span>
          </div>

          {/* Top-Right Square Brushed Anodized Aluminum Calibration Plate */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col justify-between p-[1.8cqw]"
            style={{
              left: '63.0%',
              top: '13.6%',
              width: '24.3%',
              height: '32.2%',
              mixBlendMode: 'multiply',
              opacity: 0.9,
              color: '#111214',
            }}
          >
            <div className="flex items-start justify-between">
              <ProjectLogo
                projectId={project.id}
                inkColor="#111214"
                accentColor="#DF3B0E"
                surfaceColor="#D5D7DA"
                decorative
                className="h-[4.6cqw] w-[4.6cqw]"
              />
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.72cqw' }}>
                CAL-01
              </span>
            </div>
            <div>
              <div className="font-shell-mono font-semibold" style={{ fontSize: '0.74cqw', color: '#DF3B0E' }}>
                {project.collateralSpecs.appWidgetValue}
              </div>
              <div
                className="mt-[0.3cqw] font-bold leading-none"
                style={{
                  fontFamily: project.artisticFontFamily,
                  letterSpacing: project.artisticFontTracking,
                  fontSize: '1.5cqw',
                }}
              >
                {project.brandName}
              </div>
            </div>
          </div>

          {/* Bottom-Right Square Matte Black Cotton Warranty Card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col items-center justify-between p-[1.8cqw] text-center"
            style={{
              left: '63.0%',
              top: '54.0%',
              width: '24.3%',
              height: '32.2%',
              color: '#F7F7F5',
            }}
          >
            <span className="font-shell-mono font-semibold" style={{ fontSize: '0.68cqw', color: '#FF4D1C' }}>
              BẢO HÀNH CHÍNH HÃNG
            </span>
            <ProjectLogo
              projectId={project.id}
              inkColor="#F7F7F5"
              accentColor="#FF4D1C"
              surfaceColor="#232426"
              decorative
              className="h-[6.6cqw] w-[6.6cqw]"
            />
            <span className="font-shell-mono opacity-80" style={{ fontSize: '0.66cqw' }}>
              {project.collateralSpecs.contactEmail}
            </span>
          </div>
        </>
      )}

      {project.id === 'vuon-suong' && (
        <>
          {/* Left Pine-Green Linen Drawstring Pouch */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col items-center justify-center px-[2cqw] text-center"
            style={{
              left: '5.5%',
              top: '26.5%',
              width: '31.0%',
              height: '49.0%',
              color: '#D9B36C',
              opacity: 0.92,
            }}
          >
            <ProjectLogo
              projectId={project.id}
              inkColor="#F5F1E8"
              accentColor="#D9B36C"
              surfaceColor="#1E3125"
              decorative
              className="h-[9.6cqw] w-[9.6cqw]"
            />
            <div
              className="mt-[1.4cqw] font-bold leading-none"
              style={{
                fontFamily: project.artisticFontFamily,
                fontStyle: 'italic',
                fontSize: '2.4cqw',
                color: '#F5F1E8',
              }}
            >
              {project.brandName}
            </div>
            <div className="font-shell-mono mt-[0.8cqw]" style={{ fontSize: '0.72cqw', color: '#D9B36C' }}>
              ĐÀ LẠT · BÀO CHẾ THỰC VẬT
            </div>
          </div>

          {/* Middle Ivory Cotton Deckled Card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col items-center justify-between px-[1.5cqw] py-[2.8cqw] text-center"
            style={{
              left: '40.8%',
              top: '28.5%',
              width: '23.8%',
              height: '45.0%',
              mixBlendMode: 'multiply',
              color: colors.printInk,
              opacity: 0.92,
            }}
          >
            <span className="font-shell-mono" style={{ fontSize: '0.66cqw', color: colors.printAccent }}>
              MẺ CHƯNG CẤT 14
            </span>
            <div className="flex flex-col items-center">
              <ProjectLogo
                projectId={project.id}
                inkColor={colors.printInk}
                accentColor={colors.printAccent}
                surfaceColor={colors.lightMaterialBase}
                decorative
                className="h-[7.2cqw] w-[7.2cqw]"
              />
              <div
                className="mt-[1.0cqw] font-bold leading-none"
                style={{
                  fontFamily: project.artisticFontFamily,
                  fontStyle: 'italic',
                  fontSize: '1.9cqw',
                }}
              >
                {project.brandName}
              </div>
            </div>
            <span
              className="font-shell-mono border-t pt-[0.6cqw]"
              style={{ fontSize: '0.64cqw', borderColor: 'rgba(19, 38, 27, 0.22)' }}
            >
              50 ML · TINH DẦU THÔNG
            </span>
          </div>

          {/* Right Ivory Cotton Scent Monograph Card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col justify-between px-[1.8cqw] py-[2.8cqw]"
            style={{
              left: '68.8%',
              top: '28.5%',
              width: '23.8%',
              height: '45.0%',
              mixBlendMode: 'multiply',
              color: colors.printInk,
              opacity: 0.92,
            }}
          >
            <div className="flex items-center justify-between border-b pb-[0.7cqw]" style={{ borderColor: 'rgba(19, 38, 27, 0.2)' }}>
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.68cqw', color: colors.printAccent }}>
                TẦNG HƯƠNG
              </span>
              <ProjectLogo
                projectId={project.id}
                inkColor={colors.printInk}
                accentColor={colors.printAccent}
                surfaceColor={colors.lightMaterialBase}
                decorative
                className="h-[2.6cqw] w-[2.6cqw]"
              />
            </div>

            <div className="space-y-[0.9cqw] text-center">
              <div
                className="font-bold leading-tight"
                style={{
                  fontFamily: project.artisticFontFamily,
                  fontStyle: 'italic',
                  fontSize: '1.6cqw',
                }}
              >
                Hơi thở rừng thông sương sớm
              </div>
              <p className="leading-snug opacity-80" style={{ fontSize: '0.78cqw' }}>
                {project.collateralSpecs.appWidgetValue}
              </p>
            </div>

            <div className="font-shell-mono text-center opacity-75" style={{ fontSize: '0.64cqw' }}>
              {project.collateralSpecs.studioAddress}
            </div>
          </div>
        </>
      )}

      {project.id === 'tram-may' && (
        <>
          {/* Left Kraft 2-Bottle Carry Sleeve */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col items-center justify-between px-[2cqw] py-[3.2cqw] text-center"
            style={{
              left: '19.5%',
              top: '35.5%',
              width: '26.5%',
              height: '53.0%',
              mixBlendMode: 'multiply',
              color: colors.printInk,
              opacity: 0.93,
            }}
          >
            <span className="font-shell-mono font-semibold" style={{ fontSize: '0.72cqw', color: colors.printAccent }}>
              TRÀ Ủ LẠNH 18 GIỜ · 2 CHAI
            </span>

            <div className="flex flex-col items-center">
              <ProjectLogo
                projectId={project.id}
                inkColor={colors.printInk}
                accentColor={colors.printAccent}
                surfaceColor={colors.lightMaterialBase}
                decorative
                className="h-[9.4cqw] w-[9.4cqw]"
              />
              <div
                className="mt-[1.3cqw] font-bold leading-none"
                style={{ fontFamily: project.artisticFontFamily, fontSize: '2.55cqw' }}
              >
                {project.brandName}
              </div>
              <div className="mt-[0.7cqw] flex items-center gap-[0.8cqw] text-[0.74cqw] font-semibold">
                <span style={{ color: '#064E3B' }}>Lục trà Ô Long</span>
                <span>·</span>
                <span style={{ color: '#B91C1C' }}>Hồng trà Bảo Lộc</span>
              </div>
            </div>

            <span
              className="font-shell-mono border-t pt-[0.6cqw]"
              style={{ fontSize: '0.68cqw', borderColor: 'rgba(6, 78, 59, 0.22)' }}
            >
              THU HOẠCH VỤ XUÂN · BẢO LỘC
            </span>
          </div>

          {/* Top-Right Square Ceramic Coaster */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col items-center justify-center p-[1.2cqw] text-center"
            style={{
              left: '59.5%',
              top: '25.5%',
              width: '16.5%',
              height: '21.5%',
              mixBlendMode: 'multiply',
              color: colors.printInk,
              opacity: 0.9,
            }}
          >
            <ProjectLogo
              projectId={project.id}
              inkColor={colors.printInk}
              accentColor={colors.printAccent}
              surfaceColor={colors.lightMaterialBase}
              decorative
              className="h-[7.0cqw] w-[7.0cqw]"
            />
            <div className="font-shell-mono mt-[0.7cqw] font-bold" style={{ fontSize: '0.7cqw' }}>
              18H · 4°C
            </div>
          </div>

          {/* Bottom-Right Folded Tea Bar Cloth */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col items-end justify-end p-[1.6cqw]"
            style={{
              left: '59.5%',
              top: '55.5%',
              width: '24.5%',
              height: '32.5%',
              mixBlendMode: 'multiply',
              color: colors.printInk,
              opacity: 0.86,
            }}
          >
            <div className="flex items-center gap-[0.7cqw]">
              <ProjectLogo
                projectId={project.id}
                inkColor={colors.printInk}
                accentColor={colors.printAccent}
                surfaceColor={colors.lightMaterialBase}
                decorative
                className="h-[3.2cqw] w-[3.2cqw]"
              />
              <span className="font-bold" style={{ fontFamily: project.artisticFontFamily, fontSize: '1.25cqw' }}>
                {project.brandName}
              </span>
            </div>
          </div>
        </>
      )}

      {project.id === 'khoi-09' && (
        <>
          {/* Left Vertical Charcoal Architectural Portfolio Binder */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col justify-between p-[2.6cqw]"
            style={{
              left: '12.4%',
              top: '18.0%',
              width: '35.2%',
              height: '66.0%',
              color: '#F4F4F6',
            }}
          >
            <div className="flex items-start justify-between border-b pb-[1.2cqw]" style={{ borderColor: 'rgba(244, 244, 246, 0.2)' }}>
              <ProjectLogo
                projectId={project.id}
                inkColor="#F4F4F6"
                accentColor="#FACC15"
                surfaceColor="#282A2E"
                decorative
                className="h-[7.2cqw] w-[7.2cqw]"
              />
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.82cqw', color: '#FACC15' }}>
                K09-A · 2024
              </span>
            </div>

            <div>
              <div className="font-shell-mono" style={{ fontSize: '0.76cqw', color: '#FACC15' }}>
                HỒ SƠ ĐÈN BÊ TÔNG KIẾN TRÚC
              </div>
              <div
                className="mt-[0.6cqw] font-bold leading-none"
                style={{ fontFamily: project.artisticFontFamily, fontSize: '4.6cqw' }}
              >
                {project.brandName}
              </div>
              <p className="mt-[0.8cqw] opacity-80 leading-snug" style={{ fontSize: '0.88cqw' }}>
                Tài liệu kỹ thuật ánh sáng & Mẫu vật liệu cho kiến trúc sư
              </p>
            </div>

            <div className="font-shell-mono flex items-center justify-between border-t pt-[1.0cqw]" style={{ borderColor: 'rgba(244, 244, 246, 0.2)', fontSize: '0.72cqw' }}>
              <span>ĐÀ NẴNG</span>
              <span style={{ color: '#FACC15' }}>2700K · CRI 96+</span>
            </div>
          </div>

          {/* Top-Right Bright Yellow Spec Card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col justify-between p-[2.0cqw]"
            style={{
              left: '55.2%',
              top: '17.8%',
              width: '34.4%',
              height: '34.4%',
              mixBlendMode: 'multiply',
              color: '#141518',
            }}
          >
            <div className="flex items-start justify-between">
              <ProjectLogo
                projectId={project.id}
                inkColor="#141518"
                accentColor="#141518"
                surfaceColor="#F5C418"
                decorative
                className="h-[5.4cqw] w-[5.4cqw]"
              />
              <span className="font-shell-mono font-bold" style={{ fontSize: '1.6cqw' }}>
                09
              </span>
            </div>

            <div>
              <div className="font-bold leading-none" style={{ fontFamily: project.artisticFontFamily, fontSize: '2.3cqw' }}>
                PHIẾU MẪU VẬT LIỆU
              </div>
              <div className="font-shell-mono mt-[0.5cqw]" style={{ fontSize: '0.72cqw' }}>
                XI MĂNG SỢI THỦY TINH ĐÚC NGUYÊN KHỐI
              </div>
            </div>
          </div>

          {/* Bottom-Right Grey Kraft Cylindrical Blueprint Tube */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex items-center justify-between px-[2.4cqw]"
            style={{
              left: '56.0%',
              top: '62.5%',
              width: '42.0%',
              height: '13.5%',
              mixBlendMode: 'multiply',
              color: '#1C1E22',
              opacity: 0.9,
            }}
          >
            <div className="flex items-center gap-[1.1cqw]">
              <ProjectLogo
                projectId={project.id}
                inkColor="#1C1E22"
                accentColor="#1C1E22"
                surfaceColor="#A29D94"
                decorative
                className="h-[4.2cqw] w-[4.2cqw]"
              />
              <div>
                <div className="font-bold leading-none" style={{ fontFamily: project.artisticFontFamily, fontSize: '1.75cqw' }}>
                  {project.brandName}
                </div>
                <div className="font-shell-mono mt-[0.2cqw]" style={{ fontSize: '0.68cqw' }}>
                  BẢN VẼ CÔNG TRÌNH · K09
                </div>
              </div>
            </div>
            <span className="font-shell-mono font-bold" style={{ fontSize: '0.74cqw' }}>
              A1 CAD
            </span>
          </div>
        </>
      )}

      {project.id === 'dat-do' && (
        <>
          {/* Left Warm Terracotta Gift Box Lid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col items-center justify-between p-[2.2cqw] text-center"
            style={{
              left: '16.5%',
              top: '26.5%',
              width: '32.0%',
              height: '44.0%',
              color: '#FDF6EE',
            }}
          >
            <div
              className="flex h-full w-full flex-col items-center justify-between border p-[1.4cqw]"
              style={{ borderColor: 'rgba(253, 246, 238, 0.5)' }}
            >
              <span className="font-shell-mono" style={{ fontSize: '0.68cqw', color: '#FDF6EE' }}>
                ĐẮK LẮK · TÂY NGUYÊN
              </span>
              <div className="flex flex-col items-center">
                <ProjectLogo
                  projectId={project.id}
                  inkColor="#2A150F"
                  accentColor="#FDF6EE"
                  surfaceColor="#C06B47"
                  decorative
                  className="h-[7.6cqw] w-[7.6cqw]"
                />
                <div
                  className="mt-[0.9cqw] font-bold leading-none"
                  style={{ fontFamily: project.artisticFontFamily, fontSize: '2.4cqw', color: '#FDF6EE' }}
                >
                  {project.brandName}
                </div>
              </div>
              <span className="font-shell-mono" style={{ fontSize: '0.66cqw', color: '#2A150F' }}>
                SÔ-CÔ-LA ĐƠN VÙNG · 70% CA CAO
              </span>
            </div>
          </div>

          {/* Top-Right Brown Linen Burlap Roaster Apron (woven fiber screen-print blend) */}
          <svg aria-hidden="true" width="0" height="0" className="absolute">
            <defs>
              <filter id="datdo-burlap-weave">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.85"
                  numOctaves="2"
                  seed="7"
                  result="noise"
                />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.6" />
              </filter>
            </defs>
          </svg>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col items-center justify-center p-[1.4cqw] text-center"
            style={{
              left: '54.2%',
              top: '12.5%',
              width: '21.5%',
              height: '27.5%',
              mixBlendMode: 'screen',
              color: '#EAD8C2',
              opacity: 0.78,
              filter: 'url(#datdo-burlap-weave)',
            }}
          >
            <ProjectLogo
              projectId={project.id}
              inkColor="#EAD8C2"
              accentColor="#F47C5B"
              surfaceColor="#080402"
              decorative
              className="h-[6.0cqw] w-[6.0cqw]"
            />
            <div
              className="mt-[0.8cqw] font-bold leading-none"
              style={{
                fontFamily: project.artisticFontFamily,
                letterSpacing: project.artisticFontTracking,
                fontSize: '1.85cqw',
              }}
            >
              {project.brandName}
            </div>
            <div
              className="font-shell-mono mt-[0.45cqw] font-semibold"
              style={{ fontSize: '0.58cqw', color: '#F47C5B' }}
            >
              ĐẮK LẮK · 600M
            </div>
          </div>

          {/* Bottom-Right Cream Deckled Origin Card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col justify-between px-[2.4cqw] py-[2.2cqw]"
            style={{
              left: '53.0%',
              top: '48.8%',
              width: '39.0%',
              height: '38.0%',
              mixBlendMode: 'multiply',
              color: colors.printInk,
              opacity: 0.92,
            }}
          >
            <div className="flex items-center justify-between border-b pb-[0.8cqw]" style={{ borderColor: 'rgba(42, 21, 15, 0.2)' }}>
              <div className="flex items-center gap-[0.8cqw]">
                <ProjectLogo
                  projectId={project.id}
                  inkColor={colors.printInk}
                  accentColor={colors.printAccent}
                  surfaceColor={colors.lightMaterialBase}
                  decorative
                  className="h-[3.4cqw] w-[3.4cqw]"
                />
                <span className="font-bold" style={{ fontFamily: project.artisticFontFamily, fontSize: '1.35cqw' }}>
                  {project.brandName}
                </span>
              </div>
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.68cqw', color: colors.printAccent }}>
                MÙA VỤ 2024
              </span>
            </div>

            <div className="grid grid-cols-3 gap-[0.8cqw] text-center">
              {[
                { pct: '70%', name: 'Đất Nung' },
                { pct: '75%', name: 'Nguyên Bản' },
                { pct: '65%', name: 'Đen Mịn' },
              ].map((bar) => (
                <div key={bar.pct} className="border py-[0.8cqw]" style={{ borderColor: 'rgba(42, 21, 15, 0.22)' }}>
                  <div className="font-bold leading-none" style={{ fontFamily: project.artisticFontFamily, fontSize: '1.5cqw', color: colors.printAccent }}>
                    {bar.pct}
                  </div>
                  <div className="font-shell-mono mt-[0.3cqw]" style={{ fontSize: '0.64cqw' }}>
                    {bar.name}
                  </div>
                </div>
              ))}
            </div>

            <div className="font-shell-mono flex items-center justify-between" style={{ fontSize: '0.66cqw' }}>
              <span>Độ cao 600m · Đắk Lắk</span>
              <span>Lên men 6 ngày</span>
            </div>
          </div>
        </>
      )}

      {project.id === 'vong-am' && (
        <>
          {/* Left 12-Inch LP Outer Sleeve with Authentic 6x4 Swiss Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute grid grid-cols-6 grid-rows-4 border"
            style={{
              left: '8.2%',
              top: '19.2%',
              width: '45.5%',
              height: '61.5%',
              mixBlendMode: 'multiply',
              borderColor: '#0E2459',
              color: '#0E2459',
              opacity: 0.94,
            }}
          >
            {/* Row 1 */}
            <div className="flex items-center justify-center border-b border-r p-[0.6cqw]" style={{ borderColor: '#0E2459' }}>
              <ProjectLogo
                projectId={project.id}
                inkColor="#0E2459"
                accentColor="#C62840"
                surfaceColor="#EAE7DE"
                decorative
                className="h-[5.4cqw] w-[5.4cqw]"
              />
            </div>
            <div className="col-span-3 flex items-center border-b border-r px-[1cqw]" style={{ borderColor: '#0E2459' }}>
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.72cqw' }}>
                VA-014 · LƯU TRỮ HÀ NỘI
              </span>
            </div>
            <div className="border-b border-r" style={{ borderColor: '#0E2459', backgroundColor: '#C62840' }} />
            <div className="flex items-center justify-center border-b" style={{ borderColor: '#0E2459' }}>
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.72cqw' }}>
                33 RPM
              </span>
            </div>

            {/* Rows 2-3 Center Display Block */}
            <div className="border-b border-r" style={{ borderColor: '#0E2459' }} />
            <div
              className="col-span-4 row-span-2 flex flex-col items-center justify-center border-b border-r px-[1cqw] text-center"
              style={{ borderColor: '#0E2459', backgroundColor: '#0E2459', color: '#F8FAFC' }}
            >
              <div
                className="font-bold leading-[1.28]"
                style={{ fontFamily: project.artisticFontFamily, fontSize: '3.6cqw' }}
              >
                VỌNG
                <br />
                ÂM
              </div>
              <div className="font-shell-mono mt-[0.55cqw]" style={{ fontSize: '0.68cqw', color: '#FF6B7D' }}>
                ĐÊM DIỄN NHÀ MÁY CŨ · 500 BẢN
              </div>
            </div>
            <div className="border-b" style={{ borderColor: '#0E2459' }} />

            <div className="border-b border-r" style={{ borderColor: '#0E2459', backgroundColor: '#C62840' }} />
            <div className="border-b" style={{ borderColor: '#0E2459' }} />

            {/* Row 4 */}
            <div className="border-r" style={{ borderColor: '#0E2459' }} />
            <div className="col-span-3 flex items-center border-r px-[1cqw]" style={{ borderColor: '#0E2459' }}>
              <span className="font-shell-mono" style={{ fontSize: '0.66cqw' }}>
                NHẠC THỂ NGHIỆM · 180G VINYL
              </span>
            </div>
            <div className="border-r" style={{ borderColor: '#0E2459', backgroundColor: '#0E2459' }} />
            <div className="flex items-center justify-center">
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.72cqw', color: '#C62840' }}>
                2025
              </span>
            </div>
          </div>

          {/* Top-Right Canvas Record Tote Bag */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex items-center justify-center gap-[1.4cqw] px-[2cqw]"
            style={{
              left: '58.2%',
              top: '26.5%',
              width: '33.8%',
              height: '23.0%',
              mixBlendMode: 'multiply',
              color: '#0E2459',
              opacity: 0.9,
            }}
          >
            <ProjectLogo
              projectId={project.id}
              inkColor="#0E2459"
              accentColor="#C62840"
              surfaceColor="#DFD8C8"
              decorative
              className="h-[6.6cqw] w-[6.6cqw] shrink-0"
            />
            <div>
              <div className="font-bold leading-none" style={{ fontFamily: project.artisticFontFamily, fontSize: '2.1cqw' }}>
                {project.brandName}
              </div>
              <div className="font-shell-mono mt-[0.4cqw]" style={{ fontSize: '0.68cqw', color: '#C62840' }}>
                12" VINYL · HÀ NỘI
              </div>
            </div>
          </div>

          {/* Bottom-Right Dark Navy Exhibition Pass */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col items-center justify-between p-[1.0cqw] text-center"
            style={{
              left: '68.5%',
              top: '62.0%',
              width: '13.0%',
              height: '21.0%',
              color: '#F8FAFC',
            }}
          >
            <span className="font-shell-mono font-bold" style={{ fontSize: '0.62cqw', color: '#FF6B7D' }}>
              VIP PASS
            </span>
            <ProjectLogo
              projectId={project.id}
              inkColor="#F8FAFC"
              accentColor="#FF6B7D"
              surfaceColor="#182235"
              decorative
              className="h-[4.6cqw] w-[4.6cqw]"
            />
            <span className="font-shell-mono" style={{ fontSize: '0.58cqw' }}>
              VA-014
            </span>
          </div>
        </>
      )}

      {project.id === 'skycamping' && (
        <>
          {/* Left Square Deep Forest-Green Rugged Expedition Kit Case */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col items-center justify-between px-[4.2cqw] py-[4.8cqw] text-center"
            style={{
              left: '7.42%',
              top: '22.99%',
              width: '41.58%',
              height: '51.45%',
              color: '#ECF4F6',
            }}
          >
            <div className="flex w-full items-center justify-between font-shell-mono font-bold" style={{ fontSize: '0.68cqw', color: '#7DD3FC' }}>
              <span>EXPEDITION KIT</span>
              <span>01</span>
            </div>

            <div className="flex flex-col items-center">
              <ProjectLogo
                projectId={project.id}
                inkColor="#ECF4F6"
                accentColor="#7DD3FC"
                surfaceColor="#284A39"
                decorative
                className="h-[9.6cqw] w-[9.6cqw]"
              />
              <div
                className="mt-[1.3cqw] font-bold leading-none"
                style={{
                  fontFamily: project.artisticFontFamily,
                  letterSpacing: project.artisticFontTracking,
                  fontSize: '2.2cqw',
                }}
              >
                SKYCAMPING
              </div>
              <div className="font-shell-mono mt-[0.35cqw] tracking-[0.14em]" style={{ fontSize: '0.72cqw', color: '#7DD3FC' }}>
                ADVENTURE · MỘC CHÂU
              </div>
            </div>

            <div className="font-shell-mono w-full border-t pt-[0.75cqw] opacity-80" style={{ borderColor: 'rgba(236, 244, 246, 0.22)', fontSize: '0.65cqw' }}>
              BỘ TRANG BỊ DÃ NGOẠI CAO NGUYÊN
            </div>
          </div>

          {/* Top-Right Sky-Azure Anodized Aluminum Coordinate Plate */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col justify-between px-[2.4cqw] py-[2.2cqw]"
            style={{
              left: '62.83%',
              top: '12.17%',
              width: '26.42%',
              height: '30.58%',
              mixBlendMode: 'multiply',
              opacity: 0.92,
              color: '#0F3931',
            }}
          >
            <div className="flex items-start justify-between">
              <ProjectLogo
                projectId={project.id}
                inkColor="#0F3931"
                accentColor="#0369A1"
                surfaceColor="#74B4DF"
                decorative
                className="h-[4.6cqw] w-[4.6cqw]"
              />
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.68cqw', color: '#0F3931' }}>
                1.450M
              </span>
            </div>

            <div>
              <div className="font-shell-mono font-bold" style={{ fontSize: '0.62cqw', color: '#0369A1' }}>
                20°50&apos;N · 104°38&apos;E
              </div>
              <div
                className="mt-[0.3cqw] font-bold leading-none"
                style={{
                  fontFamily: project.artisticFontFamily,
                  letterSpacing: project.artisticFontTracking,
                  fontSize: '1.35cqw',
                }}
              >
                {project.brandName}
              </div>
              <div className="font-shell-mono mt-[0.35cqw]" style={{ fontSize: '0.56cqw', opacity: 0.8 }}>
                CHỐT ĐỊNH VỊ KHU TRẠI · 2026
              </div>
            </div>
          </div>

        </>
      )}
    </RealPhotoFrame>
  );
}
