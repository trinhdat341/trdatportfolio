import { CaseStudy } from '../data/projects';
import {
  getMockupBrandColors,
  PROJECT_CUSTOM_LETTERHEAD,
  PROJECT_CUSTOM_PACKAGING,
  PROJECT_CUSTOM_STATIONERY,
  REAL_MOCKUP_PHOTOS,
} from '../utils/mockupInk';
import { ProjectLogo } from './ProjectLogo';
import { RealPhotoFrame } from './RealPhotoFrame';

interface CollateralSurfaceMockupProps {
  project: CaseStudy;
  kind: 'packaging' | 'stationery' | 'letterhead';
  photoFilterClass: string;
}

export function CollateralSurfaceMockups({
  project,
  kind,
  photoFilterClass,
}: CollateralSurfaceMockupProps) {
  const colors = getMockupBrandColors(project);
  const pattern = project.layoutAnalysis.pattern;

  if (kind === 'packaging') {
    const customPackagingPath = PROJECT_CUSTOM_PACKAGING[project.id];
    const isVuonSuongPackaging = project.id === 'vuon-suong' && Boolean(customPackagingPath);

    if (isVuonSuongPackaging) {
      return (
        <RealPhotoFrame
          project={project}
          imagePath={customPackagingPath}
          imageAlt={`Ảnh thực tế hộp nước hoa xanh rêu thông trên bệ đá travertine và túi giấy quai lụa ${project.brandName}`}
        >
          {/* Left Tall Slender Moss-Green Perfume Box — Matte Brass-Gold Foil Apothecary Seal */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col items-center justify-between px-[0.9cqw] py-[1.4cqw] text-center"
            style={{
              left: '20.2%',
              top: '21.0%',
              width: '14.2%',
              height: '43.5%',
              opacity: 0.94,
            }}
          >
            <div
              className="flex h-full w-full flex-col items-center justify-between border px-[0.8cqw] py-[1.5cqw]"
              style={{ borderColor: 'rgba(217, 179, 108, 0.45)' }}
            >
              <span className="font-shell-mono font-semibold" style={{ fontSize: '0.52cqw', color: '#D9B36C' }}>
                BÀO CHẾ THỰC VẬT · {project.year}
              </span>
              <div className="flex flex-col items-center">
                <ProjectLogo
                  projectId={project.id}
                  inkColor="#F5F1E8"
                  accentColor="#D9B36C"
                  surfaceColor="#16291D"
                  decorative
                  className="h-[5.4cqw] w-[5.4cqw]"
                />
                <div
                  className="mt-[0.85cqw] font-bold leading-none"
                  style={{
                    fontFamily: project.artisticFontFamily,
                    fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                    letterSpacing: project.artisticFontTracking,
                    fontSize: '1.65cqw',
                    color: '#F5F1E8',
                  }}
                >
                  {project.brandName}
                </div>
              </div>
              <span className="font-shell-mono leading-tight" style={{ fontSize: '0.5cqw', color: '#D9B36C' }}>
                {project.collateralSpecs.editionTag}
              </span>
            </div>
          </div>

          {/* Right Wide Moss-Green Silk-Ribbon Bag — Upper Crest Inside Ribbon Arc */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex items-center justify-center"
            style={{
              left: '62.5%',
              top: '48.0%',
              width: '11.8%',
              height: '14.5%',
              opacity: 0.95,
            }}
          >
            <ProjectLogo
              projectId={project.id}
              inkColor="#F5F1E8"
              accentColor="#D9B36C"
              surfaceColor="#16291D"
              decorative
              className="h-[5.4cqw] w-[5.4cqw]"
            />
          </div>

          {/* Right Wide Moss-Green Silk-Ribbon Bag — Lower Wordmark & Address Below Ribbon Loop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col items-center justify-center px-[1.5cqw] text-center"
            style={{
              left: '48.8%',
              top: '74.8%',
              width: '38.4%',
              height: '9.4%',
              opacity: 0.95,
            }}
          >
            <div
              className="font-bold leading-none"
              style={{
                fontFamily: project.artisticFontFamily,
                fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                letterSpacing: project.artisticFontTracking,
                fontSize: '2.15cqw',
                color: '#F5F1E8',
              }}
            >
              {project.brandName}
            </div>
            <span className="font-shell-mono mt-[0.45cqw]" style={{ fontSize: '0.62cqw', color: '#D9B36C' }}>
              {project.collateralSpecs.studioAddress}
            </span>
          </div>
        </RealPhotoFrame>
      );
    }

    return (
      <RealPhotoFrame
        project={project}
        imagePath={REAL_MOCKUP_PHOTOS.packagingSuite}
        imageAlt={`Ảnh thực tế hộp cứng cao cấp và túi giấy boutique ${project.brandName}`}
        imageClassName={photoFilterClass}
      >
        {/* Left Rigid Box Front Face — pattern-tailored */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col items-center justify-between px-[2.4cqw] py-[3.2cqw] text-center"
          style={{
            left: '13.8%',
            top: '41.2%',
            width: '32.2%',
            height: '42.0%',
            mixBlendMode: 'multiply',
            opacity: 0.92,
          }}
        >
          {pattern === 'foil-framed' ? (
            <div
              className="flex h-full w-full flex-col items-center justify-between border-[1.5px] p-[1.5cqw]"
              style={{ borderColor: colors.printAccent }}
            >
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.72cqw', color: colors.printAccent }}>
                {project.clientLocation} · ĐƠN VÙNG
              </span>
              <div className="flex flex-col items-center">
                <ProjectLogo
                  projectId={project.id}
                  inkColor={colors.printInk}
                  accentColor={colors.printAccent}
                  surfaceColor={colors.lightMaterialBase}
                  decorative
                  className="h-[7.6cqw] w-[7.6cqw]"
                />
                <div
                  className="mt-[1.0cqw] font-bold leading-none"
                  style={{
                    fontFamily: project.artisticFontFamily,
                    fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                    fontSize: '2.5cqw',
                    color: colors.printInk,
                  }}
                >
                  {project.brandName}
                </div>
              </div>
              <div className="flex items-center gap-[0.8cqw] font-shell-mono font-bold" style={{ fontSize: '0.7cqw', color: colors.printInk }}>
                <span>70%</span>
                <span>·</span>
                <span>75%</span>
                <span>·</span>
                <span>65%</span>
              </div>
            </div>
          ) : (
            <div
              className="flex h-full w-full flex-col items-center justify-between border px-[1.6cqw] py-[2cqw]"
              style={{ borderColor: 'rgba(19, 38, 27, 0.28)' }}
            >
              <span className="font-shell-mono" style={{ fontSize: '0.74cqw', color: colors.printAccent }}>
                BÀO CHẾ THỰC VẬT · {project.year}
              </span>
              <div className="flex flex-col items-center">
                <ProjectLogo
                  projectId={project.id}
                  inkColor={colors.printInk}
                  accentColor={colors.printAccent}
                  surfaceColor={colors.lightMaterialBase}
                  decorative
                  className="h-[8.4cqw] w-[8.4cqw]"
                />
                <div
                  className="mt-[1.1cqw] font-bold leading-none"
                  style={{
                    fontFamily: project.artisticFontFamily,
                    fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                    fontSize: '2.7cqw',
                    color: colors.printInk,
                  }}
                >
                  {project.brandName}
                </div>
              </div>
              <span className="font-shell-mono" style={{ fontSize: '0.72cqw', color: colors.printInk }}>
                {project.collateralSpecs.editionTag}
              </span>
            </div>
          )}
        </div>

        {/* Right Boutique Carry Bag Front Panel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col items-center justify-between px-[2.4cqw] py-[1.8cqw] text-center"
          style={{
            left: '51.5%',
            top: '53.0%',
            width: '34.0%',
            height: '30.0%',
            mixBlendMode: 'multiply',
            opacity: 0.92,
          }}
        >
          <div className="flex flex-col items-center">
            <ProjectLogo
              projectId={project.id}
              inkColor={colors.printInk}
              accentColor={colors.printAccent}
              surfaceColor={colors.lightMaterialBase}
              decorative
              className="h-[6.6cqw] w-[6.6cqw]"
            />
            <div
              className="mt-[1.0cqw] font-bold leading-none"
              style={{
                fontFamily: project.artisticFontFamily,
                fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                letterSpacing: project.artisticFontTracking,
                fontSize: '2.35cqw',
                color: colors.printInk,
              }}
            >
              {project.brandName}
            </div>
          </div>

          <span className="font-shell-mono" style={{ fontSize: '0.72cqw', color: colors.printAccent }}>
            {project.collateralSpecs.studioAddress}
          </span>
        </div>
      </RealPhotoFrame>
    );
  }

  if (kind === 'stationery') {
    const customStationeryPath = PROJECT_CUSTOM_STATIONERY[project.id];
    const isKhoraStationery = project.id === 'khora' && Boolean(customStationeryPath);
    const isKhoi09Stationery = project.id === 'khoi-09' && Boolean(customStationeryPath);
    const isTramMayStationery = project.id === 'tram-may' && Boolean(customStationeryPath);
    const isDatDoStationery = project.id === 'dat-do' && Boolean(customStationeryPath);
    const isVongAmStationery = project.id === 'vong-am' && Boolean(customStationeryPath);
    const isSkycampingStationery = project.id === 'skycamping' && Boolean(customStationeryPath);

    if (isKhoraStationery) {
      return (
        <RealPhotoFrame
          project={project}
          imagePath={customStationeryPath}
          imageAlt={`Ảnh thực tế tem nhôm anod hóa khắc laser, danh thiếp cotton đen 600gsm và thẻ niêm phong hộp ${project.brandName} trên phiến đá bazan`}
        >
          {/* Top-Left Landscape Brushed Anodized Aluminum Warranty & Serial Card (85x55mm) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col justify-between px-[2.2cqw] py-[1.8cqw]"
            style={{
              left: '14.5%',
              top: '14.8%',
              width: '38.8%',
              height: '31.2%',
              mixBlendMode: 'multiply',
              opacity: 0.9,
              color: colors.printInk,
            }}
          >
            <div className="flex items-start justify-between border-b pb-[0.8cqw]" style={{ borderColor: 'rgba(17, 18, 20, 0.25)' }}>
              <div className="flex items-center gap-[0.9cqw]">
                <ProjectLogo
                  projectId={project.id}
                  inkColor={colors.printInk}
                  accentColor={colors.printAccent}
                  surfaceColor="#B9BCBF"
                  decorative
                  className="h-[4.0cqw] w-[4.0cqw]"
                />
                <div>
                  <div className="font-bold leading-none" style={{ fontFamily: project.artisticFontFamily, fontSize: '1.75cqw' }}>
                    {project.brandName}
                  </div>
                  <div className="font-shell-mono mt-[0.25cqw] font-bold" style={{ fontSize: '0.58cqw', color: colors.printAccent }}>
                    NHÔM ANOD HÓA 1.2MM · SERI LÒ NUNG
                  </div>
                </div>
              </div>
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.68cqw' }}>
                {project.index}/{project.year}
              </span>
            </div>

            <div className="my-auto flex items-center justify-between gap-[1.2cqw]">
              <div>
                <div className="font-bold leading-tight" style={{ fontSize: '1.05cqw' }}>
                  Thẻ bảo hành &amp; Hiệu chuẩn âm học
                </div>
                <div className="font-shell-mono mt-[0.3cqw] opacity-80" style={{ fontSize: '0.66cqw' }}>
                  1.240°C · Gốm Bình Dương · {project.collateralSpecs.appWidgetValue}
                </div>
              </div>
              <div
                className="shrink-0 border px-[0.75cqw] py-[0.35cqw] font-shell-mono font-bold"
                style={{ borderColor: colors.printInk, fontSize: '0.64cqw' }}
              >
                K01-25
              </div>
            </div>

            <div className="font-shell-mono flex items-center justify-between border-t pt-[0.65cqw]" style={{ borderColor: 'rgba(17, 18, 20, 0.22)', fontSize: '0.62cqw' }}>
              <span>{project.collateralSpecs.packagingSpec}</span>
              <span className="font-bold" style={{ color: colors.printAccent }}>{project.clientLocation}</span>
            </div>
          </div>

          {/* Bottom-Left Landscape Obsidian 600gsm Black Cotton Business Card (85x55mm) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col justify-between px-[2.2cqw] py-[1.8cqw]"
            style={{
              left: '14.5%',
              top: '54.2%',
              width: '38.8%',
              height: '31.4%',
              color: colors.darkCardInk,
            }}
          >
            <div className="flex items-start justify-between">
              <div>
                <div
                  className="font-bold leading-none"
                  style={{
                    fontFamily: project.artisticFontFamily,
                    letterSpacing: project.artisticFontTracking,
                    fontSize: '1.85cqw',
                  }}
                >
                  {project.brandName}
                </div>
                <div className="font-shell-mono mt-[0.35cqw]" style={{ fontSize: '0.68cqw', color: colors.darkCardAccent }}>
                  {project.collateralSpecs.editionTag}
                </div>
              </div>
              <ProjectLogo
                projectId={project.id}
                inkColor={colors.darkCardInk}
                accentColor={colors.darkCardAccent}
                surfaceColor="#1E1F21"
                decorative
                className="h-[4.0cqw] w-[4.0cqw]"
              />
            </div>

            <div
              className="font-shell-mono flex items-end justify-between border-t pt-[0.9cqw] leading-snug"
              style={{
                borderColor: 'rgba(247, 247, 245, 0.16)',
                fontSize: '0.66cqw',
                opacity: 0.92,
              }}
            >
              <div className="space-y-[0.22cqw]">
                <div className="font-semibold" style={{ color: colors.darkCardAccent }}>
                  {project.collateralSpecs.staffRoleLabel}
                </div>
                <div>{project.collateralSpecs.contactEmail}</div>
              </div>
              <div className="text-right opacity-80 space-y-[0.22cqw]">
                <div>{project.collateralSpecs.contactPhone}</div>
                <div>{project.collateralSpecs.studioAddress}</div>
              </div>
            </div>
          </div>

          {/* Right Vertical Porcelain Box-Sealing Hangtag — Upper Copy Area */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col justify-between px-[1.4cqw] py-[1.3cqw] text-left"
            style={{
              left: '60.4%',
              top: '23.8%',
              width: '24.2%',
              height: '27.5%',
              mixBlendMode: 'multiply',
              opacity: 0.92,
              color: colors.printInk,
            }}
          >
            <div className="flex items-center justify-between">
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.6cqw', color: colors.printAccent }}>
                THẺ NIÊM PHONG HỘP
              </span>
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.58cqw' }}>
                {project.year}
              </span>
            </div>

            <div>
              <div
                className="font-bold leading-none"
                style={{
                  fontFamily: project.artisticFontFamily,
                  letterSpacing: project.artisticFontTracking,
                  fontSize: '1.75cqw',
                }}
              >
                {project.brandName}
              </div>
              <div className="font-shell-mono mt-[0.45cqw] font-semibold" style={{ fontSize: '0.62cqw', color: colors.printAccent }}>
                {project.collateralSpecs.appWidgetValue}
              </div>
            </div>

            <div className="font-shell-mono border-t pt-[0.55cqw] leading-tight" style={{ borderColor: 'rgba(17, 18, 20, 0.2)', fontSize: '0.56cqw' }}>
              {project.collateralSpecs.studioAddress}
            </div>
          </div>

          {/* Right Round Matte-Black Aluminum Sealing Disk */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col items-center justify-center rounded-full text-center"
            style={{
              left: '64.6%',
              top: '56.4%',
              width: '16.4%',
              height: '22.0%',
              color: colors.darkCardInk,
            }}
          >
            <ProjectLogo
              projectId={project.id}
              inkColor={colors.darkCardInk}
              accentColor={colors.darkCardAccent}
              surfaceColor="#131416"
              decorative
              className="h-[6.6cqw] w-[6.6cqw]"
            />
            <span className="font-shell-mono mt-[0.45cqw] font-bold" style={{ fontSize: '0.58cqw', color: colors.darkCardAccent }}>
              SERI K01
            </span>
          </div>
        </RealPhotoFrame>
      );
    }

    if (isTramMayStationery) {
      return (
        <RealPhotoFrame
          project={project}
          imagePath={customStationeryPath}
          imageAlt={`Ảnh thực tế thẻ ghi chú hương trà, bưu thiếp quầy bar, vòng niêm phong cổ chai và thẻ treo đôi ${project.brandName}`}
        >
          {/* Top-Left Wide Horizontal Postcard (Bưu thiếp quầy bar) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col justify-between px-[1.6cqw] py-[1.5cqw]"
            style={{
              left: '8.4%',
              top: '21.6%',
              width: '28.4%',
              height: '25.8%',
              mixBlendMode: 'multiply',
              opacity: 0.92,
              color: '#064E3B',
            }}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-[0.8cqw]">
                <ProjectLogo
                  projectId={project.id}
                  inkColor="#064E3B"
                  accentColor="#B91C1C"
                  surfaceColor="#F6F4EC"
                  decorative
                  className="h-[3.6cqw] w-[3.6cqw] shrink-0"
                />
                <div>
                  <div className="font-bold leading-none" style={{ fontFamily: project.artisticFontFamily, fontSize: '1.7cqw' }}>
                    {project.brandName}
                  </div>
                  <div className="font-shell-mono mt-[0.25cqw] font-semibold" style={{ fontSize: '0.58cqw', color: '#B91C1C' }}>
                    BƯU THIẾP QUẦY TRÀ
                  </div>
                </div>
              </div>
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.58cqw', color: '#B91C1C' }}>
                VỤ XUÂN · 2024
              </span>
            </div>

            <div className="my-auto font-bold leading-tight" style={{ fontFamily: project.artisticFontFamily, fontSize: '1.25cqw' }}>
              {project.specimenSample}
            </div>

            <div className="font-shell-mono flex items-center justify-between border-t pt-[0.45cqw]" style={{ borderColor: 'rgba(6, 78, 59, 0.25)', fontSize: '0.56cqw' }}>
              <span>{project.collateralSpecs.studioAddress}</span>
              <span className="font-bold" style={{ color: '#B91C1C' }}>18H · 4°C</span>
            </div>
          </div>

          {/* Bottom-Left Square Tea Tasting Note Card (Thẻ ghi chú hương trà) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col justify-between px-[1.2cqw] py-[1.3cqw]"
            style={{
              left: '14.4%',
              top: '55.0%',
              width: '16.6%',
              height: '22.8%',
              mixBlendMode: 'multiply',
              opacity: 0.92,
              color: '#064E3B',
            }}
          >
            <div className="flex items-center justify-between border-b pb-[0.4cqw]" style={{ borderColor: 'rgba(6, 78, 59, 0.24)' }}>
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.54cqw', color: '#B91C1C' }}>
                GHI CHÚ HƯƠNG TRÀ
              </span>
              <span className="font-shell-mono" style={{ fontSize: '0.52cqw' }}>18H</span>
            </div>

            <div className="space-y-[0.45cqw] font-shell-mono" style={{ fontSize: '0.54cqw' }}>
              <div className="border-l-[2px] pl-[0.45cqw]" style={{ borderColor: '#064E3B' }}>
                <div className="font-bold">LỤC TRÀ Ủ LẠNH</div>
                <div className="opacity-80">Hương cốm non · Thanh mát</div>
              </div>
              <div className="border-l-[2px] pl-[0.45cqw]" style={{ borderColor: '#B91C1C' }}>
                <div className="font-bold" style={{ color: '#B91C1C' }}>HỒNG TRÀ Ô LONG</div>
                <div className="opacity-80">Mật ong rừng · Hậu ngọt</div>
              </div>
            </div>

            <div className="font-shell-mono flex justify-between border-t pt-[0.35cqw]" style={{ borderColor: 'rgba(6, 78, 59, 0.24)', fontSize: '0.52cqw' }}>
              <span>ĐỒI 1.100M</span>
              <span>BẢO LỘC</span>
            </div>
          </div>

          {/* Center Vertical Ivory Paper Bottle-Neck Sealing Collar Strip (Vòng niêm phong cổ chai) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col items-center justify-between py-[1.6cqw] text-center"
            style={{
              left: '42.1%',
              top: '21.6%',
              width: '7.4%',
              height: '56.2%',
              mixBlendMode: 'multiply',
              opacity: 0.92,
              color: '#064E3B',
            }}
          >
            <ProjectLogo
              projectId={project.id}
              inkColor="#064E3B"
              accentColor="#B91C1C"
              surfaceColor="#F6F4EC"
              decorative
              className="h-[3.2cqw] w-[3.2cqw]"
            />

            <div className="flex flex-col items-center gap-[0.6cqw]">
              <div className="h-[1px] w-[4.2cqw]" style={{ backgroundColor: '#B91C1C' }} />
              <div
                className="font-bold leading-none whitespace-nowrap"
                style={{
                  fontFamily: project.artisticFontFamily,
                  fontSize: '1.1cqw',
                  writingMode: 'vertical-rl',
                  transform: 'rotate(180deg)',
                }}
              >
                {project.brandName} · NIÊM PHONG 18H
              </div>
              <div className="h-[1px] w-[4.2cqw]" style={{ backgroundColor: '#B91C1C' }} />
            </div>

            <div className="font-shell-mono font-bold leading-tight" style={{ fontSize: '0.5cqw', color: '#B91C1C' }}>
              BẢO LỘC
              <br />
              320GSM
            </div>
          </div>

          {/* Right Layered Double Hangtags (Thẻ treo đôi — Front Lục Trà + Back Hồng Trà Rim) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col items-center justify-between px-[0.5cqw] py-[0.65cqw] text-center"
            style={{
              left: '76.4%',
              top: '44.5%',
              width: '9.4%',
              height: '18.2%',
              mixBlendMode: 'multiply',
              opacity: 0.92,
              color: '#064E3B',
            }}
          >
            <div className="font-shell-mono font-bold" style={{ fontSize: '0.48cqw', color: '#064E3B' }}>
              LỤC TRÀ Ủ LẠNH
            </div>
            <div className="flex flex-col items-center">
              <ProjectLogo
                projectId={project.id}
                inkColor="#064E3B"
                accentColor="#B91C1C"
                surfaceColor="#F6F4EC"
                decorative
                className="h-[3.1cqw] w-[3.1cqw]"
              />
              <div className="mt-[0.3cqw] font-bold leading-none" style={{ fontFamily: project.artisticFontFamily, fontSize: '0.96cqw' }}>
                {project.brandName}
              </div>
            </div>
            <div className="font-shell-mono border-t pt-[0.22cqw]" style={{ borderColor: 'rgba(6, 78, 59, 0.25)', fontSize: '0.46cqw' }}>
              18H · 4°C
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex items-center justify-center text-center"
            style={{
              left: '73.4%',
              top: '64.9%',
              width: '15.2%',
              height: '3.6%',
              mixBlendMode: 'multiply',
              opacity: 0.92,
            }}
          >
            <span className="font-shell-mono font-bold" style={{ fontSize: '0.5cqw', color: '#B91C1C' }}>
              HỒNG TRÀ Ô LONG · VỤ XUÂN
            </span>
          </div>
        </RealPhotoFrame>
      );
    }

    if (isKhoi09Stationery) {
      return (
        <RealPhotoFrame
          project={project}
          imagePath={customStationeryPath}
          imageAlt={`Ảnh thực tế danh thiếp dập chìm cotton 600gsm, phiếu thông số chiếu sáng và thẻ treo vải dệt vàng ${project.brandName}`}
        >
          {/* Left White 600gsm Cotton Lighting Spec Sheet */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col justify-between px-[1.5cqw] py-[2.4cqw]"
            style={{
              left: '11.4%',
              top: '24.6%',
              width: '23.4%',
              height: '49.6%',
              mixBlendMode: 'multiply',
              opacity: 0.92,
              color: '#1C1E22',
            }}
          >
            <div className="flex h-full flex-col justify-between border-l-[3px] pl-[1.1cqw]" style={{ borderColor: '#A67900' }}>
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-bold leading-none" style={{ fontFamily: project.artisticFontFamily, fontSize: '2.5cqw' }}>
                    K09-A
                  </span>
                  <div className="font-shell-mono mt-[0.3cqw] font-bold" style={{ fontSize: '0.58cqw', color: '#A67900' }}>
                    PHIẾU THÔNG SỐ
                  </div>
                </div>
                <ProjectLogo
                  projectId={project.id}
                  inkColor="#1C1E22"
                  accentColor="#A67900"
                  surfaceColor="#EFECE3"
                  decorative
                  className="h-[4.3cqw] w-[4.3cqw]"
                />
              </div>

              <div className="space-y-[0.55cqw]">
                <div className="font-bold leading-none" style={{ fontFamily: project.artisticFontFamily, fontSize: '2.35cqw' }}>
                  {project.brandName}
                </div>
                <div className="font-shell-mono space-y-[0.25cqw] border-y py-[0.55cqw]" style={{ borderColor: 'rgba(28, 30, 34, 0.22)', fontSize: '0.62cqw' }}>
                  <div className="flex justify-between">
                    <span className="opacity-70">NHIỆT MÀU</span>
                    <span className="font-bold">2700K · CRI 96+</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-70">GÓC CHIẾU</span>
                    <span className="font-bold" style={{ color: '#A67900' }}>45° · 820 LM</span>
                  </div>
                </div>
              </div>

              <div className="font-shell-mono flex items-center justify-between pt-[0.2cqw]" style={{ fontSize: '0.6cqw' }}>
                <span>GIẤY COTTON 600GSM</span>
                <span className="font-bold">ĐÀ NẴNG</span>
              </div>
            </div>
          </div>

          {/* Center Charcoal 600gsm Cotton Business Card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col justify-between px-[1.6cqw] py-[2.5cqw]"
            style={{
              left: '40.3%',
              top: '24.6%',
              width: '22.4%',
              height: '49.6%',
              color: '#F4F4F6',
            }}
          >
            <div className="flex items-start justify-between gap-[0.6cqw]">
              <div className="min-w-0">
                <div
                  className="font-bold leading-none"
                  style={{
                    fontFamily: project.artisticFontFamily,
                    letterSpacing: project.artisticFontTracking,
                    fontSize: '1.75cqw',
                  }}
                >
                  {project.brandName}
                </div>
                <div className="font-shell-mono mt-[0.35cqw]" style={{ fontSize: '0.66cqw', color: '#FACC15' }}>
                  {project.collateralSpecs.editionTag}
                </div>
              </div>
              <ProjectLogo
                projectId={project.id}
                inkColor="#F4F4F6"
                accentColor="#FACC15"
                surfaceColor="#25272B"
                decorative
                className="h-[3.4cqw] w-[3.4cqw] shrink-0"
              />
            </div>

            <div
              className="font-shell-mono space-y-[0.42cqw] border-t pt-[1.1cqw] leading-snug"
              style={{
                borderColor: 'rgba(244, 244, 246, 0.16)',
                fontSize: '0.68cqw',
                opacity: 0.92,
              }}
            >
              <div className="truncate font-semibold" style={{ color: '#FACC15' }}>
                {project.collateralSpecs.staffRoleLabel}
              </div>
              <div className="truncate">{project.collateralSpecs.contactEmail}</div>
              <div>{project.collateralSpecs.contactPhone}</div>
              <div className="opacity-80">{project.collateralSpecs.studioAddress}</div>
            </div>
          </div>

          {/* Right Industrial-Yellow Woven Hangtag (Cleanly Positioned Below Brass Grommet Rivet) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col items-center justify-between px-[1.1cqw] py-[1.6cqw] text-center"
            style={{
              left: '69.2%',
              top: '40.0%',
              width: '19.0%',
              height: '34.2%',
              mixBlendMode: 'multiply',
              opacity: 0.9,
              color: '#141518',
            }}
          >
            <div className="w-full border-t border-b py-[0.45cqw] font-shell-mono font-bold" style={{ borderColor: 'rgba(20, 21, 24, 0.35)', fontSize: '0.62cqw' }}>
              THẺ DỆT SERI · ĐINH TÁN ĐỒNG
            </div>

            <div className="flex flex-col items-center">
              <ProjectLogo
                projectId={project.id}
                inkColor="#141518"
                accentColor="#141518"
                surfaceColor="#E5B812"
                decorative
                className="h-[5.4cqw] w-[5.4cqw]"
              />
              <div
                className="mt-[0.75cqw] font-bold leading-none"
                style={{
                  fontFamily: project.artisticFontFamily,
                  letterSpacing: project.artisticFontTracking,
                  fontSize: '2.0cqw',
                }}
              >
                {project.brandName}
              </div>
            </div>

            <div className="w-full space-y-[0.25cqw] border-t pt-[0.65cqw] font-shell-mono" style={{ borderColor: 'rgba(20, 21, 24, 0.35)', fontSize: '0.62cqw' }}>
              <div className="font-bold">MÃ CẤU KIỆN K09-A</div>
              <div className="opacity-85">2700K · CRI 96+</div>
            </div>
          </div>
        </RealPhotoFrame>
      );
    }

    if (isDatDoStationery) {
      return (
        <RealPhotoFrame
          project={project}
          imagePath={customStationeryPath}
          imageAlt={`Ảnh thực tế thẻ câu chuyện nông hộ, danh thiếp giấy gân và đai giấy niêm phong thanh 70% & 75% ${project.brandName}`}
        >
          {/* Top-Left Landscape Ribbed Cotton Farmer Story Card (Thẻ câu chuyện nông hộ) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col justify-between p-[2.1cqw]"
            style={{
              left: '6.2%',
              top: '13.4%',
              width: '41.1%',
              height: '40.1%',
              mixBlendMode: 'multiply',
              opacity: 0.92,
              color: '#2A150F',
            }}
          >
            <div className="flex h-full flex-col justify-between border-[1.2px] p-[1.45cqw]" style={{ borderColor: '#C24123' }}>
              <div className="flex items-start justify-between border-b pb-[0.75cqw]" style={{ borderColor: 'rgba(42, 21, 15, 0.2)' }}>
                <div className="flex items-center gap-[0.8cqw]">
                  <ProjectLogo
                    projectId={project.id}
                    inkColor="#2A150F"
                    accentColor="#C24123"
                    surfaceColor="#F6EFE1"
                    decorative
                    className="h-[3.5cqw] w-[3.5cqw] shrink-0"
                  />
                  <div>
                    <div className="font-bold leading-none" style={{ fontFamily: project.artisticFontFamily, fontSize: '1.65cqw' }}>
                      {project.brandName}
                    </div>
                    <div className="font-shell-mono mt-[0.25cqw] font-bold" style={{ fontSize: '0.58cqw', color: '#C24123' }}>
                      THẺ CÂU CHUYỆN NÔNG HỘ · ĐẮK LẮK
                    </div>
                  </div>
                </div>
                <span className="font-shell-mono font-bold" style={{ fontSize: '0.58cqw', color: '#C24123' }}>
                  600M · 2024
                </span>
              </div>

              <div className="my-auto space-y-[0.45cqw]">
                <div className="font-bold leading-tight" style={{ fontFamily: project.artisticFontFamily, fontSize: '1.22cqw' }}>
                  {project.collateralSpecs.letterheadHeadline}
                </div>
                <p className="leading-relaxed opacity-85" style={{ fontSize: '0.78cqw' }}>
                  {project.collateralSpecs.letterheadBody}
                </p>
              </div>

              <div className="font-shell-mono flex items-center justify-between border-t pt-[0.55cqw]" style={{ borderColor: 'rgba(42, 21, 15, 0.2)', fontSize: '0.58cqw' }}>
                <span>12 VƯỜN XEN CANH MẮC CA</span>
                <span className="font-bold" style={{ color: '#C24123' }}>LÊN MEN 6 NGÀY</span>
              </div>
            </div>
          </div>

          {/* Bottom-Left Dark Cacao Ribbed Business Card (Danh thiếp giấy gân) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col justify-between px-[1.4cqw] py-[1.2cqw]"
            style={{
              left: '21.7%',
              top: '57.8%',
              width: '25.3%',
              height: '19.7%',
              color: '#FDF6EE',
            }}
          >
            <div className="flex items-start justify-between gap-[0.5cqw]">
              <div>
                <div
                  className="font-bold leading-none"
                  style={{
                    fontFamily: project.artisticFontFamily,
                    letterSpacing: project.artisticFontTracking,
                    fontSize: '1.38cqw',
                  }}
                >
                  {project.brandName}
                </div>
                <div className="font-shell-mono mt-[0.25cqw]" style={{ fontSize: '0.52cqw', color: '#F47C5B' }}>
                  {project.collateralSpecs.editionTag}
                </div>
              </div>
              <ProjectLogo
                projectId={project.id}
                inkColor="#FDF6EE"
                accentColor="#F47C5B"
                surfaceColor="#2E1B14"
                decorative
                className="h-[2.8cqw] w-[2.8cqw] shrink-0"
              />
            </div>

            <div className="font-shell-mono space-y-[0.2cqw] border-t pt-[0.55cqw] leading-tight" style={{ borderColor: 'rgba(253, 246, 238, 0.2)', fontSize: '0.54cqw', opacity: 0.9 }}>
              <div className="truncate font-semibold" style={{ color: '#F47C5B' }}>
                {project.collateralSpecs.staffRoleLabel}
              </div>
              <div className="truncate">{project.collateralSpecs.contactEmail}</div>
              <div>{project.collateralSpecs.studioAddress}</div>
            </div>
          </div>

          {/* Right-Center Terracotta-Coral 70% Cacao Belly Band Wrapper (Đai giấy niêm phong thanh 70%) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col items-center justify-between px-[1.0cqw] py-[1.1cqw] text-center"
            style={{
              left: '55.3%',
              top: '39.3%',
              width: '17.4%',
              height: '21.9%',
              mixBlendMode: 'multiply',
              opacity: 0.92,
              color: '#2A150F',
            }}
          >
            <div className="flex h-full w-full flex-col items-center justify-between border px-[0.6cqw] py-[0.8cqw]" style={{ borderColor: 'rgba(42, 21, 15, 0.45)' }}>
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.52cqw' }}>
                EA KAR · 70% CA CAO
              </span>
              <div className="flex flex-col items-center">
                <ProjectLogo
                  projectId={project.id}
                  inkColor="#2A150F"
                  accentColor="#2A150F"
                  surfaceColor="#CC6A48"
                  decorative
                  className="h-[3.4cqw] w-[3.4cqw]"
                />
                <div className="mt-[0.4cqw] font-bold leading-none" style={{ fontFamily: project.artisticFontFamily, fontSize: '1.2cqw' }}>
                  {project.brandName}
                </div>
              </div>
              <span className="font-shell-mono font-semibold" style={{ fontSize: '0.48cqw' }}>
                ĐAI NIÊM PHONG
              </span>
            </div>
          </div>

          {/* Far-Right Espresso 75% Cacao Belly Band Wrapper (Đai giấy niêm phong thanh 75%) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col items-center justify-between px-[1.0cqw] py-[1.1cqw] text-center"
            style={{
              left: '76.3%',
              top: '39.3%',
              width: '17.4%',
              height: '21.9%',
              color: '#FDF6EE',
            }}
          >
            <div className="flex h-full w-full flex-col items-center justify-between border px-[0.6cqw] py-[0.8cqw]" style={{ borderColor: 'rgba(244, 124, 91, 0.55)' }}>
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.52cqw', color: '#F47C5B' }}>
                ĐẮK LẮK · 75% ĐẬM
              </span>
              <div className="flex flex-col items-center">
                <ProjectLogo
                  projectId={project.id}
                  inkColor="#FDF6EE"
                  accentColor="#F47C5B"
                  surfaceColor="#322119"
                  decorative
                  className="h-[3.4cqw] w-[3.4cqw]"
                />
                <div className="mt-[0.4cqw] font-bold leading-none" style={{ fontFamily: project.artisticFontFamily, fontSize: '1.2cqw' }}>
                  {project.brandName}
                </div>
              </div>
              <span className="font-shell-mono" style={{ fontSize: '0.48cqw', color: '#F47C5B' }}>
                THÙNG GỖ SAO
              </span>
            </div>
          </div>
        </RealPhotoFrame>
      );
    }

    if (isVongAmStationery) {
      return (
        <RealPhotoFrame
          project={project}
          imagePath={customStationeryPath}
          imageAlt={`Ảnh thực tế bưu thiếp phát hành đĩa, thẻ đeo đêm diễn xanh coban, nhãn tâm đĩa than đỏ giao hưởng và vỏ trượt lưu trữ ${project.brandName}`}
        >
          {/* Top-Left Cotton Archival Release Postcard (Bưu thiếp phát hành đĩa) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col justify-between px-[1.5cqw] py-[1.4cqw]"
            style={{
              left: '12.5%',
              top: '14.6%',
              width: '32.0%',
              height: '31.6%',
              mixBlendMode: 'multiply',
              opacity: 0.93,
              color: '#0E2459',
            }}
          >
            <div className="grid h-full w-full grid-cols-4 grid-rows-3 border" style={{ borderColor: '#0E2459' }}>
              <div className="flex items-center justify-center border-b border-r p-[0.35cqw]" style={{ borderColor: '#0E2459' }}>
                <ProjectLogo
                  projectId={project.id}
                  inkColor="#0E2459"
                  accentColor="#C62840"
                  surfaceColor="#F2EFE8"
                  decorative
                  className="h-[3.5cqw] w-[3.5cqw]"
                />
              </div>
              <div className="col-span-2 flex flex-col justify-center border-b border-r px-[0.7cqw]" style={{ borderColor: '#0E2459' }}>
                <div className="font-shell-mono font-bold" style={{ fontSize: '0.52cqw', color: '#C62840' }}>
                  BƯU THIẾP PHÁT HÀNH · 001–500
                </div>
                <div className="mt-[0.18cqw] font-bold leading-none" style={{ fontFamily: project.artisticFontFamily, fontSize: '1.35cqw' }}>
                  {project.brandName}
                </div>
              </div>
              <div className="border-b" style={{ borderColor: '#0E2459', backgroundColor: '#C62840' }} />

              <div className="col-span-4 flex items-center border-b px-[0.8cqw]" style={{ borderColor: '#0E2459' }}>
                <div className="font-bold leading-tight" style={{ fontFamily: project.artisticFontFamily, fontSize: '1.12cqw' }}>
                  {project.specimenSample}
                </div>
              </div>

              <div className="col-span-3 flex items-center justify-between border-r px-[0.75cqw] font-shell-mono" style={{ borderColor: '#0E2459', fontSize: '0.52cqw' }}>
                <span>{project.collateralSpecs.studioAddress}</span>
                <span className="font-bold" style={{ color: '#C62840' }}>VA-014</span>
              </div>
              <div className="flex items-center justify-center font-shell-mono font-bold" style={{ fontSize: '0.54cqw' }}>
                33 RPM
              </div>
            </div>
          </div>

          {/* Bottom-Left Cobalt Concert VIP Lanyard Pass (Thẻ đeo đêm diễn) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col justify-between px-[1.15cqw] pb-[1.2cqw] pt-[3.6cqw]"
            style={{
              left: '29.7%',
              top: '56.5%',
              width: '14.7%',
              height: '29.0%',
              color: '#F8FAFC',
            }}
          >
            <div className="flex items-center justify-between border-b pb-[0.45cqw]" style={{ borderColor: 'rgba(248, 250, 252, 0.25)' }}>
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.52cqw', color: '#FF6B7D' }}>
                THẺ ĐÊM DIỄN
              </span>
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.5cqw' }}>
                #014
              </span>
            </div>

            <div className="my-auto flex flex-col items-center text-center">
              <ProjectLogo
                projectId={project.id}
                inkColor="#F8FAFC"
                accentColor="#FF6B7D"
                surfaceColor="#13337A"
                decorative
                className="h-[4.2cqw] w-[4.2cqw]"
              />
              <div className="mt-[0.55cqw] font-bold leading-[1.18]" style={{ fontFamily: project.artisticFontFamily, fontSize: '1.15cqw' }}>
                {project.brandName}
              </div>
              <div className="font-shell-mono mt-[0.3cqw] opacity-85" style={{ fontSize: '0.46cqw' }}>
                KHÁCH MỜI LƯU TRỮ
              </div>
            </div>

            <div className="font-shell-mono flex justify-between border-t pt-[0.45cqw]" style={{ borderColor: 'rgba(248, 250, 252, 0.25)', fontSize: '0.48cqw' }}>
              <span>HÀ NỘI</span>
              <span style={{ color: '#FF6B7D' }}>180G LP</span>
            </div>
          </div>

          {/* Center-Right Crimson Vinyl Center Label Left Exposed Arc (Nhãn tâm đĩa than — chữ cong đồng tâm nằm gọn ngoài vòng dập nổi tâm đĩa) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 216 216"
            className="pointer-events-none absolute overflow-hidden"
            style={{
              left: '66.0%',
              top: '38.17%',
              width: '18.0%',
              height: '24.11%',
            }}
          >
            <defs>
              <clipPath id="va-stationery-vinyl-clip">
                <rect x="0" y="0" width="135" height="216" />
              </clipPath>
              <path id="va-stationery-arc-inner" d="M 86.9 153.3 A 50 50 0 0 1 86.9 62.7" />
              <path id="va-stationery-arc-title" d="M 71.4 166.5 A 69 69 0 0 1 71.4 49.5" />
              <path id="va-stationery-arc-outer" d="M 48.2 179.2 A 93 93 0 0 1 48.2 36.8" />
            </defs>

            <g clipPath="url(#va-stationery-vinyl-clip)" fill="#F8FAFC">
              <text
                className="font-shell-mono font-semibold"
                fontSize="6.4"
                letterSpacing="1.1"
                opacity="0.92"
              >
                <textPath href="#va-stationery-arc-inner" startOffset="50%" textAnchor="middle">
                  MẶT A · 33⅓ RPM · VA-014
                </textPath>
              </text>

              <text
                className="font-bold"
                fontSize="16"
                letterSpacing="1.3"
                style={{ fontFamily: project.artisticFontFamily }}
              >
                <textPath href="#va-stationery-arc-title" startOffset="50%" textAnchor="middle">
                  {project.brandName}
                </textPath>
              </text>

              <text
                className="font-shell-mono font-semibold"
                fontSize="5.8"
                letterSpacing="1.2"
                opacity="0.86"
              >
                <textPath href="#va-stationery-arc-outer" startOffset="50%" textAnchor="middle">
                  500 BẢN · 180G VINYL
                </textPath>
              </text>
            </g>
          </svg>

          {/* Far-Right Archival Cardboard Slipcase Sleeve (Vỏ trượt lưu trữ) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col justify-between px-[1.6cqw] py-[2.6cqw]"
            style={{
              left: '77.5%',
              top: '13.8%',
              width: '22.5%',
              height: '71.5%',
              mixBlendMode: 'multiply',
              opacity: 0.93,
              color: '#0E2459',
            }}
          >
            <div className="grid h-full w-full grid-cols-3 grid-rows-6 border-y border-l" style={{ borderColor: '#0E2459' }}>
              <div className="flex items-center justify-center border-b border-r p-[0.45cqw]" style={{ borderColor: '#0E2459' }}>
                <ProjectLogo
                  projectId={project.id}
                  inkColor="#0E2459"
                  accentColor="#C62840"
                  surfaceColor="#F2EFE8"
                  decorative
                  className="h-[3.8cqw] w-[3.8cqw]"
                />
              </div>
              <div className="col-span-2 flex flex-col justify-center border-b px-[0.7cqw]" style={{ borderColor: '#0E2459' }}>
                <span className="font-shell-mono font-bold" style={{ fontSize: '0.58cqw', color: '#C62840' }}>
                  VỎ TRƯỢT LƯU TRỮ
                </span>
                <span className="font-shell-mono mt-[0.2cqw]" style={{ fontSize: '0.52cqw' }}>
                  MÃ VA-014 · 300GSM
                </span>
              </div>

              <div className="col-span-3 row-span-3 flex flex-col justify-center border-b px-[0.9cqw]" style={{ borderColor: '#0E2459' }}>
                <div
                  className="font-bold leading-[1.15]"
                  style={{ fontFamily: project.artisticFontFamily, fontSize: '2.25cqw' }}
                >
                  {project.brandName}
                </div>
                <div className="mt-[0.55cqw] font-medium leading-snug opacity-85" style={{ fontSize: '0.78cqw' }}>
                  {project.tagline}
                </div>
              </div>

              <div className="border-b border-r" style={{ borderColor: '#0E2459', backgroundColor: '#C62840' }} />
              <div className="col-span-2 flex items-center border-b px-[0.7cqw] font-shell-mono font-bold" style={{ borderColor: '#0E2459', fontSize: '0.56cqw' }}>
                180G VINYL · 33 RPM
              </div>

              <div className="col-span-3 flex items-center justify-between px-[0.75cqw] font-shell-mono" style={{ fontSize: '0.54cqw' }}>
                <span>HÀ NỘI · {project.year}</span>
                <span className="font-bold" style={{ color: '#C62840' }}>500 BẢN</span>
              </div>
            </div>
          </div>
        </RealPhotoFrame>
      );
    }

    if (isSkycampingStationery) {
      return (
        <RealPhotoFrame
          project={project}
          imagePath={customStationeryPath}
          imageAlt={`Ảnh thực tế bộ thẻ thành viên, thẻ treo hành lý du lịch, bảng định danh kim loại và thẻ độ cao ${project.brandName}`}
        >
          {/* 1. Top-Left Deep Forest-Pine Heavy Cotton Member Card (17.7%..47.8% x 15.4%..40.8%) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col justify-between px-[1.9cqw] py-[1.6cqw]"
            style={{
              left: '17.7%',
              top: '15.4%',
              width: '30.1%',
              height: '25.4%',
              color: '#ECF4F6',
            }}
          >
            <div className="flex items-center justify-between font-shell-mono font-bold" style={{ fontSize: '0.52cqw', color: '#7DD3FC' }}>
              <span>THẺ THÀNH VIÊN · 1.450M</span>
              <span>#SCP-01</span>
            </div>

            <div className="flex items-center gap-[1.0cqw]">
              <ProjectLogo
                projectId={project.id}
                inkColor="#ECF4F6"
                accentColor="#7DD3FC"
                surfaceColor="#1E4634"
                decorative
                className="h-[4.4cqw] w-[4.4cqw] shrink-0"
              />
              <div className="min-w-0">
                <div
                  className="font-bold leading-[1.02]"
                  style={{ fontFamily: project.artisticFontFamily, letterSpacing: project.artisticFontTracking, fontSize: '1.35cqw' }}
                >
                  SKYCAMPING
                </div>
                <div className="font-shell-mono font-semibold tracking-[0.12em]" style={{ fontSize: '0.58cqw', color: '#7DD3FC' }}>
                  ADVENTURE
                </div>
              </div>
            </div>

            <div className="font-shell-mono flex justify-between border-t pt-[0.5cqw] opacity-85" style={{ borderColor: 'rgba(236, 244, 246, 0.22)', fontSize: '0.5cqw' }}>
              <span>MỘC CHÂU · SƠN LA</span>
              <span>hanhtrinh@skycamping.vn</span>
            </div>
          </div>

          {/* 2. Bottom-Left Pastel Sky-Blue Luggage Hangtag below brass eyelet (30.7%..47.8% x 52.9%..92.7%) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col items-center justify-between px-[1.2cqw] pb-[1.5cqw] pt-[7.6cqw] text-center"
            style={{
              left: '30.7%',
              top: '52.9%',
              width: '17.1%',
              height: '39.8%',
              mixBlendMode: 'multiply',
              opacity: 0.92,
              color: '#0F3931',
            }}
          >
            <div className="font-shell-mono font-bold" style={{ fontSize: '0.48cqw', color: '#0369A1' }}>
              THẺ TREO HÀNH LÝ
            </div>

            <div className="flex flex-col items-center">
              <ProjectLogo
                projectId={project.id}
                inkColor="#0F3931"
                accentColor="#0369A1"
                surfaceColor="#B6D1E4"
                decorative
                className="h-[5.2cqw] w-[5.2cqw]"
              />
              <div
                className="mt-[0.65cqw] font-bold leading-none"
                style={{ fontFamily: project.artisticFontFamily, letterSpacing: project.artisticFontTracking, fontSize: '1.12cqw' }}
              >
                SKYCAMPING
              </div>
              <div className="font-shell-mono mt-[0.25cqw] font-bold" style={{ fontSize: '0.48cqw', color: '#0369A1' }}>
                MỘC CHÂU · 1.450M
              </div>
            </div>

            <div className="font-shell-mono w-full border-t pt-[0.55cqw]" style={{ borderColor: 'rgba(15, 57, 49, 0.24)', fontSize: '0.46cqw' }}>
              {project.collateralSpecs.staffRoleLabel}
            </div>
          </div>

          {/* 3. Top-Right Brushed Aluminum Metallic Identification Plate inside 4 corner rivets (52.7%..83.5% x 24.4%..50.0%) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col justify-between px-[2.5cqw] py-[1.9cqw]"
            style={{
              left: '52.7%',
              top: '24.4%',
              width: '30.8%',
              height: '25.6%',
              mixBlendMode: 'multiply',
              opacity: 0.88,
              color: '#132A24',
            }}
          >
            <div className="flex items-center justify-between border-b pb-[0.5cqw] font-shell-mono font-bold" style={{ borderColor: 'rgba(19, 42, 36, 0.25)', fontSize: '0.5cqw' }}>
              <span>BẢNG ĐỊNH DANH KIM LOẠI</span>
              <span style={{ color: '#0369A1' }}>20°50&apos;N 104°38&apos;E</span>
            </div>

            <div className="flex items-center gap-[0.95cqw]">
              <ProjectLogo
                projectId={project.id}
                inkColor="#132A24"
                accentColor="#0369A1"
                surfaceColor="#C8CDD1"
                decorative
                className="h-[4.0cqw] w-[4.0cqw] shrink-0"
              />
              <div className="min-w-0">
                <div
                  className="font-bold leading-none"
                  style={{ fontFamily: project.artisticFontFamily, letterSpacing: project.artisticFontTracking, fontSize: '1.3cqw' }}
                >
                  {project.brandName}
                </div>
                <div className="font-shell-mono mt-[0.28cqw] font-semibold" style={{ fontSize: '0.52cqw', color: '#0369A1' }}>
                  TRẠM CẮM TRẠI CAO NGUYÊN MỘC CHÂU
                </div>
              </div>
            </div>

            <div className="font-shell-mono flex items-center justify-between border-t pt-[0.5cqw]" style={{ borderColor: 'rgba(19, 42, 36, 0.25)', fontSize: '0.48cqw' }}>
              <span>RỪNG THÔNG BẢN ÁNG · SƠN LA</span>
              <span className="font-bold">SCP · 01</span>
            </div>
          </div>

          {/* 4. Bottom-Right Crisp Ivory Cotton Mountain Elevation Pass Card (52.7%..83.4% x 56.2%..81.7%) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col justify-between px-[1.9cqw] py-[1.6cqw]"
            style={{
              left: '52.7%',
              top: '56.2%',
              width: '30.7%',
              height: '25.5%',
              mixBlendMode: 'multiply',
              opacity: 0.93,
              color: '#0F3931',
            }}
          >
            <div className="flex items-center justify-between border-b pb-[0.5cqw]" style={{ borderColor: 'rgba(15, 57, 49, 0.22)' }}>
              <div>
                <div className="font-shell-mono font-bold" style={{ fontSize: '0.54cqw', color: '#0369A1' }}>
                  THẺ ĐỘ CAO · MỘC CHÂU
                </div>
                <div className="font-bold leading-none mt-[0.15cqw]" style={{ fontFamily: project.artisticFontFamily, fontSize: '1.08cqw' }}>
                  SKYCAMPING ADVENTURE
                </div>
              </div>
              <ProjectLogo
                projectId={project.id}
                inkColor="#0F3931"
                accentColor="#0369A1"
                surfaceColor="#F6F3EA"
                decorative
                className="h-[2.8cqw] w-[2.8cqw] shrink-0"
              />
            </div>

            <div className="grid grid-cols-3 gap-[0.55cqw] font-shell-mono">
              <div className="rounded-[0.25cqw] border px-[0.5cqw] py-[0.4cqw]" style={{ borderColor: 'rgba(15, 57, 49, 0.2)' }}>
                <div style={{ fontSize: '0.44cqw', color: '#0369A1' }}>BẢN ÁNG</div>
                <div className="font-bold mt-[0.15cqw]" style={{ fontSize: '0.72cqw' }}>1.050M</div>
              </div>
              <div className="rounded-[0.25cqw] border px-[0.5cqw] py-[0.4cqw]" style={{ borderColor: 'rgba(3, 105, 161, 0.45)', backgroundColor: 'rgba(3, 105, 161, 0.08)' }}>
                <div style={{ fontSize: '0.44cqw', color: '#0369A1' }}>TRẠM MÂY</div>
                <div className="font-bold mt-[0.15cqw]" style={{ fontSize: '0.72cqw' }}>1.450M</div>
              </div>
              <div className="rounded-[0.25cqw] border px-[0.5cqw] py-[0.4cqw]" style={{ borderColor: 'rgba(15, 57, 49, 0.2)' }}>
                <div style={{ fontSize: '0.44cqw', color: '#0369A1' }}>PHA LUÔNG</div>
                <div className="font-bold mt-[0.15cqw]" style={{ fontSize: '0.72cqw' }}>2.000M</div>
              </div>
            </div>

            <div className="font-shell-mono flex justify-between border-t pt-[0.5cqw]" style={{ borderColor: 'rgba(15, 57, 49, 0.22)', fontSize: '0.48cqw' }}>
              <span>{project.collateralSpecs.editionTag}</span>
              <span className="font-bold" style={{ color: '#0369A1' }}>20.84°N</span>
            </div>
          </div>
        </RealPhotoFrame>
      );
    }

    return (
      <RealPhotoFrame
        project={project}
        imagePath={REAL_MOCKUP_PHOTOS.stationeryCards}
        imageAlt={`Ảnh thực tế bộ danh thiếp 2 mặt, thẻ treo dây dù và tem tròn ${project.brandName}`}
        imageClassName={photoFilterClass}
      >
        {/* Left Cotton Off-White Card Front — pattern-specific print composition */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col justify-between px-[1.5cqw] py-[2.6cqw]"
          style={{
            left: '14.9%',
            top: '29.2%',
            width: '21.6%',
            height: '44.6%',
            mixBlendMode: 'multiply',
            opacity: 0.92,
            color: colors.printInk,
          }}
        >
          {pattern === 'swiss-grid' ? (
            <div className="grid h-full w-full grid-cols-3 grid-rows-3 border" style={{ borderColor: colors.printInk }}>
              <div className="flex items-center justify-center border-b border-r p-[0.4cqw]" style={{ borderColor: colors.printInk }}>
                <ProjectLogo
                  projectId={project.id}
                  inkColor={colors.printInk}
                  accentColor={colors.printAccent}
                  surfaceColor={colors.lightMaterialBase}
                  decorative
                  className="h-[3.8cqw] w-[3.8cqw]"
                />
              </div>
              <div className="col-span-2 flex items-center border-b px-[0.6cqw]" style={{ borderColor: colors.printInk }}>
                <span className="font-shell-mono font-bold" style={{ fontSize: '0.62cqw' }}>
                  VA-014 · 33 RPM
                </span>
              </div>
              <div className="col-span-3 flex items-center justify-center border-b px-[0.6cqw] text-center" style={{ borderColor: colors.printInk }}>
                <span className="font-bold leading-tight" style={{ fontFamily: project.artisticFontFamily, fontSize: '1.85cqw' }}>
                  {project.brandName}
                </span>
              </div>
              <div className="border-r" style={{ borderColor: colors.printInk, backgroundColor: colors.printAccent }} />
              <div className="col-span-2 flex items-center justify-end px-[0.6cqw]">
                <span className="font-shell-mono" style={{ fontSize: '0.62cqw' }}>
                  HÀ NỘI · {project.year}
                </span>
              </div>
            </div>
          ) : pattern === 'brutalist-modular' ? (
            <div className="flex h-full flex-col justify-between border-l-[3px] pl-[1.1cqw]" style={{ borderColor: colors.printAccent }}>
              <div className="flex items-start justify-between">
                <span className="font-bold leading-none" style={{ fontFamily: project.artisticFontFamily, fontSize: '2.5cqw' }}>
                  09
                </span>
                <ProjectLogo
                  projectId={project.id}
                  inkColor={colors.printInk}
                  accentColor={colors.printAccent}
                  surfaceColor={colors.lightMaterialBase}
                  decorative
                  className="h-[4.4cqw] w-[4.4cqw]"
                />
              </div>
              <div>
                <div className="font-bold leading-none" style={{ fontFamily: project.artisticFontFamily, fontSize: '2.2cqw' }}>
                  {project.brandName}
                </div>
                <div className="font-shell-mono mt-[0.4cqw]" style={{ fontSize: '0.62cqw', color: colors.printAccent }}>
                  {project.collateralSpecs.editionTag}
                </div>
              </div>
              <div className="font-shell-mono border-t pt-[0.6cqw]" style={{ borderColor: 'rgba(20, 21, 24, 0.2)', fontSize: '0.62cqw' }}>
                ĐÀ NẴNG · CRI 96+
              </div>
            </div>
          ) : pattern === 'botanical-centered' ? (
            <div className="flex h-full flex-col items-center justify-between text-center">
              <div className="flex w-full justify-between font-shell-mono font-bold" style={{ fontSize: '0.62cqw' }}>
                <span style={{ color: '#064E3B' }}>LỤC TRÀ</span>
                <span style={{ color: '#B91C1C' }}>HỒNG TRÀ</span>
              </div>
              <div className="flex flex-col items-center">
                <ProjectLogo
                  projectId={project.id}
                  inkColor={colors.printInk}
                  accentColor={colors.printAccent}
                  surfaceColor={colors.lightMaterialBase}
                  decorative
                  className="h-[6.2cqw] w-[6.2cqw]"
                />
                <div className="mt-[0.9cqw] font-bold leading-tight" style={{ fontFamily: project.artisticFontFamily, fontSize: '1.95cqw' }}>
                  {project.brandName}
                </div>
              </div>
              <span className="font-shell-mono border-t pt-[0.5cqw]" style={{ fontSize: '0.62cqw', borderColor: 'rgba(6, 78, 59, 0.22)' }}>
                18 GIỜ · BẢO LỘC
              </span>
            </div>
          ) : pattern === 'foil-framed' ? (
            <div className="flex h-full flex-col items-center justify-between border p-[1.1cqw] text-center" style={{ borderColor: colors.printAccent }}>
              <span className="font-shell-mono" style={{ fontSize: '0.62cqw', color: colors.printAccent }}>
                ĐẮK LẮK · TÂY NGUYÊN
              </span>
              <div className="flex flex-col items-center">
                <ProjectLogo
                  projectId={project.id}
                  inkColor={colors.printInk}
                  accentColor={colors.printAccent}
                  surfaceColor={colors.lightMaterialBase}
                  decorative
                  className="h-[5.8cqw] w-[5.8cqw]"
                />
                <div className="mt-[0.9cqw] font-bold leading-tight" style={{ fontFamily: project.artisticFontFamily, fontSize: '1.95cqw' }}>
                  {project.brandName}
                </div>
              </div>
              <span className="font-shell-mono" style={{ fontSize: '0.62cqw' }}>
                70% · 75% · 65%
              </span>
            </div>
          ) : (
            <div className="flex h-full flex-col justify-between text-left">
              <div className="flex items-center justify-between">
                <span className="font-shell-mono font-bold" style={{ fontSize: '0.64cqw', color: colors.printAccent }}>
                  {project.index} / SERI
                </span>
                <span className="font-shell-mono" style={{ fontSize: '0.62cqw' }}>
                  {project.year}
                </span>
              </div>
              <div>
                <ProjectLogo
                  projectId={project.id}
                  inkColor={colors.printInk}
                  accentColor={colors.printAccent}
                  surfaceColor={colors.lightMaterialBase}
                  decorative
                  className="h-[5.8cqw] w-[5.8cqw]"
                />
                <div
                  className="mt-[1.0cqw] font-bold leading-none"
                  style={{ fontFamily: project.artisticFontFamily, fontSize: '2.05cqw' }}
                >
                  {project.brandName}
                </div>
              </div>
              <div className="font-shell-mono border-t pt-[0.6cqw]" style={{ fontSize: '0.62cqw', borderColor: 'rgba(17, 18, 20, 0.2)' }}>
                {project.clientLocation}
              </div>
            </div>
          )}
        </div>

        {/* Center Obsidian Dark Cotton Card Back */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col justify-between px-[1.8cqw] py-[2.6cqw]"
          style={{
            left: '39.1%',
            top: '29.2%',
            width: '21.6%',
            height: '44.6%',
            color: colors.darkCardInk,
          }}
        >
          <div className="flex items-start justify-between gap-[0.6cqw]">
            <div className="min-w-0">
              <div
                className="font-bold leading-tight"
                style={{
                  fontFamily: project.artisticFontFamily,
                  fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                  fontSize: '1.45cqw',
                }}
              >
                {project.brandName}
              </div>
              <div className="mt-[0.3cqw]" style={{ fontSize: '0.72cqw', color: colors.darkCardAccent }}>
                {project.collateralSpecs.editionTag}
              </div>
            </div>
            <ProjectLogo
              projectId={project.id}
              inkColor={colors.darkCardInk}
              accentColor={colors.darkCardAccent}
              surfaceColor={colors.darkCardBase}
              decorative
              className="h-[3.2cqw] w-[3.2cqw] shrink-0"
            />
          </div>

          <div
            className="font-shell-mono space-y-[0.4cqw] border-t pt-[1.2cqw] leading-snug"
            style={{
              borderColor: 'rgba(255, 255, 255, 0.16)',
              fontSize: '0.7cqw',
              opacity: 0.92,
            }}
          >
            <div className="truncate font-semibold" style={{ color: colors.darkCardAccent }}>
              {project.collateralSpecs.staffRoleLabel}
            </div>
            <div className="truncate">{project.collateralSpecs.contactEmail}</div>
            <div>{project.collateralSpecs.contactPhone}</div>
            <div className="opacity-80">{project.collateralSpecs.studioAddress}</div>
          </div>
        </div>

        {/* Right Hangtag Upper Area */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col items-center justify-center px-[1cqw] text-center"
          style={{
            left: '66.6%',
            top: '36.8%',
            width: '17.6%',
            height: '17.6%',
            mixBlendMode: 'multiply',
            opacity: 0.9,
          }}
        >
          <div
            className="font-bold leading-none"
            style={{
              fontFamily: project.artisticFontFamily,
              fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
              fontSize: '1.55cqw',
              color: colors.printInk,
            }}
          >
            {project.brandName}
          </div>
          <div className="font-shell-mono mt-[0.5cqw] leading-tight" style={{ fontSize: '0.62cqw', color: colors.printAccent }}>
            {project.collateralSpecs.appWidgetValue}
          </div>
        </div>

        {/* Right Hangtag Die-Cut Round Sticker Seal */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex items-center justify-center"
          style={{
            left: '69.9%',
            top: '55.2%',
            width: '11.1%',
            height: '14.8%',
            mixBlendMode: 'multiply',
            opacity: 0.92,
          }}
        >
          <ProjectLogo
            projectId={project.id}
            inkColor={colors.printInk}
            accentColor={colors.printAccent}
            surfaceColor={colors.lightMaterialBase}
            decorative
            className="h-[6.2cqw] w-[6.2cqw]"
          />
        </div>
      </RealPhotoFrame>
    );
  }

  // kind === 'letterhead' — 5 distinct A4 document archetypes tailored to each pattern!
  const customLetterheadPath = PROJECT_CUSTOM_LETTERHEAD[project.id];
  const isKhoraLetterhead = project.id === 'khora' && Boolean(customLetterheadPath);
  const isTramMayLetterhead = project.id === 'tram-may' && Boolean(customLetterheadPath);
  const isKhoi09Letterhead = project.id === 'khoi-09' && Boolean(customLetterheadPath);
  const isVongAmLetterhead = project.id === 'vong-am' && Boolean(customLetterheadPath);
  const isSkycampingLetterhead = project.id === 'skycamping' && Boolean(customLetterheadPath);

  return (
    <RealPhotoFrame
      project={project}
      imagePath={customLetterheadPath ?? REAL_MOCKUP_PHOTOS.letterheadA4}
      imageAlt={
        isKhoraLetterhead
          ? `Ảnh thực tế chứng nhận đo đáp tuyến âm học chuẩn A4 của ${project.brandName} bên thước kỹ thuật nhôm đen, quả chuẩn inox và mẫu thử gốm trên phiến đá bazan`
          : isTramMayLetterhead
            ? `Ảnh thực tế bảng phân tích hương vị Ô Long Bảo Lộc chuẩn A4 của ${project.brandName} bên chén trà sứ và lá trà khô`
            : isKhoi09Letterhead
              ? `Ảnh thực tế tài liệu thông số chiếu sáng công trình chuẩn A4 của ${project.brandName} trên bàn bê tông than bên khối đèn chữ L, thước kẹp, mẫu thẻ vàng và ê-ke đồng thau`
              : isVongAmLetterhead
                ? `Ảnh thực tế thông cáo phát hành lưu trữ âm thanh chuẩn A4 của ${project.brandName} bên đĩa than 180g xanh coban và cục chặn đĩa nhôm phay`
                : isSkycampingLetterhead
                  ? `Ảnh thực tế cẩm nang hành trình Mộc Châu chuẩn A4 của ${project.brandName} trên bàn gỗ bên cốc cà phê dã ngoại, la bàn đồng, lá chè tươi và móc leo núi`
                  : `Ảnh thực tế tiêu đề thư A4 và tài liệu vật liệu ${project.brandName} trên bàn thiết kế`
      }
      imageClassName={customLetterheadPath ? '' : photoFilterClass}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute flex flex-col justify-between ${
          isVongAmLetterhead || isSkycampingLetterhead
            ? 'px-[2.2cqw] py-[2.2cqw]'
            : isKhoraLetterhead || isKhoi09Letterhead
              ? 'px-[2.5cqw] py-[2.8cqw]'
              : 'px-[3.0cqw] py-[3.4cqw]'
        }`}
        style={
          isKhoraLetterhead
            ? {
                left: '44.5%',
                top: '14.1%',
                width: '38.4%',
                height: '72.6%',
                mixBlendMode: 'multiply',
                color: colors.printInk,
                opacity: 0.93,
              }
            : isTramMayLetterhead
              ? {
                  left: '29.8%',
                  top: '11.8%',
                  width: '40.4%',
                  height: '76.4%',
                  mixBlendMode: 'multiply',
                  color: colors.printInk,
                  opacity: 0.93,
                }
              : isKhoi09Letterhead
                ? {
                    left: '31.7%',
                    top: '15.5%',
                    width: '36.9%',
                    height: '69.9%',
                    mixBlendMode: 'multiply',
                    color: colors.printInk,
                    opacity: 0.93,
                  }
                : isVongAmLetterhead
                  ? {
                      left: '32.8%',
                      top: '17.3%',
                      width: '34.6%',
                      height: '65.4%',
                      mixBlendMode: 'multiply',
                      color: colors.printInk,
                      opacity: 0.94,
                    }
                  : isSkycampingLetterhead
                    ? {
                        left: '10.1%',
                        top: '12.3%',
                        width: '40.0%',
                        height: '75.5%',
                        color: colors.printInk,
                        opacity: 0.96,
                      }
                    : {
                        left: '28.9%',
                        top: '10.0%',
                        width: '42.1%',
                        height: '79.2%',
                        mixBlendMode: 'multiply',
                        color: colors.printInk,
                        opacity: 0.93,
                      }
        }
      >
        {pattern === 'apothecary-seal' ? (
          /* VƯỜN SƯƠNG: Classical Centered Botanical Monograph inside Double Hairline Border */
          <div className="flex h-full flex-col justify-between border p-[1.8cqw] text-center" style={{ borderColor: 'rgba(19, 38, 27, 0.28)' }}>
            <div className="flex flex-col items-center border-b pb-[1.2cqw]" style={{ borderColor: 'rgba(19, 38, 27, 0.2)' }}>
              <ProjectLogo
                projectId={project.id}
                inkColor={colors.printInk}
                accentColor={colors.printAccent}
                surfaceColor={colors.lightMaterialBase}
                decorative
                className="h-[5.4cqw] w-[5.4cqw]"
              />
              <div className="mt-[0.7cqw] font-bold leading-none" style={{ fontFamily: project.artisticFontFamily, fontStyle: 'italic', fontSize: '2.1cqw' }}>
                {project.brandName}
              </div>
              <div className="font-shell-mono mt-[0.4cqw]" style={{ fontSize: '0.68cqw', color: colors.printAccent }}>
                CHƯNG CẤT THỰC VẬT · ĐÀ LẠT
              </div>
            </div>

            <div className="my-auto space-y-[1.0cqw] px-[1.0cqw]">
              <div className="font-bold leading-tight" style={{ fontFamily: project.artisticFontFamily, fontStyle: 'italic', fontSize: '1.7cqw' }}>
                {project.collateralSpecs.letterheadHeadline}
              </div>
              <p className="leading-relaxed" style={{ fontSize: '0.92cqw', opacity: 0.88 }}>
                {project.collateralSpecs.letterheadBody}
              </p>
              <div className="grid grid-cols-3 gap-[0.6cqw] border-y py-[0.8cqw] font-shell-mono" style={{ borderColor: 'rgba(19, 38, 27, 0.2)', fontSize: '0.72cqw' }}>
                <div>Tầng đầu: Thông</div>
                <div>Tầng giữa: Rêu đá</div>
                <div>Tầng cuối: Tuyết tùng</div>
              </div>
            </div>

            <div className="font-shell-mono flex justify-between text-[0.72cqw]">
              <span>{project.collateralSpecs.editionTag}</span>
              <span style={{ color: colors.printAccent }}>{project.collateralSpecs.contactEmail}</span>
            </div>
          </div>
        ) : pattern === 'brutalist-modular' ? (
          /* KHỐI 09: Industrial Architectural Engineering Spec Ledger with Bold Dark Header Strip */
          <div className="flex h-full flex-col justify-between">
            <div
              className={`flex items-center justify-between border-b-[2.5px] ${
                isKhoi09Letterhead ? 'pb-[0.95cqw]' : 'pb-[1.2cqw]'
              }`}
              style={{ borderColor: colors.printInk }}
            >
              <div className="flex items-center gap-[0.85cqw]">
                <ProjectLogo
                  projectId={project.id}
                  inkColor={colors.printInk}
                  accentColor={colors.printAccent}
                  surfaceColor={colors.lightMaterialBase}
                  decorative
                  className={isKhoi09Letterhead ? 'h-[3.7cqw] w-[3.7cqw]' : 'h-[4.4cqw] w-[4.4cqw]'}
                />
                <div>
                  <div
                    className="font-bold leading-none"
                    style={{ fontFamily: project.artisticFontFamily, fontSize: isKhoi09Letterhead ? '2.15cqw' : '2.5cqw' }}
                  >
                    {project.brandName}
                  </div>
                  <div className="font-shell-mono mt-[0.2cqw]" style={{ fontSize: isKhoi09Letterhead ? '0.62cqw' : '0.72cqw' }}>
                    HỒ SƠ KỸ THUẬT CHIẾU SÁNG KIẾN TRÚC
                  </div>
                </div>
              </div>
              <div
                className="font-shell-mono font-bold shrink-0"
                style={{
                  backgroundColor: colors.printInk,
                  color: '#FACC15',
                  fontSize: isKhoi09Letterhead ? '0.72cqw' : '0.82cqw',
                  padding: isKhoi09Letterhead ? '0.42cqw 0.78cqw' : '0.5cqw 0.9cqw',
                }}
              >
                K09-A
              </div>
            </div>

            <div className={isKhoi09Letterhead ? 'my-auto space-y-[0.95cqw]' : 'my-auto space-y-[1.2cqw]'}>
              <div
                className="font-bold leading-none"
                style={{ fontFamily: project.artisticFontFamily, fontSize: isKhoi09Letterhead ? '1.8cqw' : '2.1cqw' }}
              >
                {project.collateralSpecs.letterheadHeadline}
              </div>
              <p className="leading-relaxed" style={{ fontSize: isKhoi09Letterhead ? '0.82cqw' : '0.92cqw', opacity: 0.88 }}>
                {project.collateralSpecs.letterheadBody}
              </p>
              <div className="grid grid-cols-2 border" style={{ borderColor: colors.printInk }}>
                <div className={isKhoi09Letterhead ? 'border-b border-r p-[0.75cqw]' : 'border-b border-r p-[0.9cqw]'} style={{ borderColor: colors.printInk }}>
                  <div className="font-shell-mono opacity-70" style={{ fontSize: isKhoi09Letterhead ? '0.58cqw' : '0.68cqw' }}>NGUỒN SÁNG</div>
                  <div className="font-bold mt-[0.2cqw]" style={{ fontSize: isKhoi09Letterhead ? '0.8cqw' : '0.92cqw' }}>LED 2700K · CRI 96+</div>
                </div>
                <div className={isKhoi09Letterhead ? 'border-b p-[0.75cqw]' : 'border-b p-[0.9cqw]'} style={{ borderColor: colors.printInk }}>
                  <div className="font-shell-mono opacity-70" style={{ fontSize: isKhoi09Letterhead ? '0.58cqw' : '0.68cqw' }}>VẬT LIỆU VỎ</div>
                  <div className="font-bold mt-[0.2cqw]" style={{ fontSize: isKhoi09Letterhead ? '0.8cqw' : '0.92cqw' }}>Bê tông sợi thủy tinh</div>
                </div>
                <div className={isKhoi09Letterhead ? 'border-r p-[0.75cqw]' : 'border-r p-[0.9cqw]'} style={{ borderColor: colors.printInk }}>
                  <div className="font-shell-mono opacity-70" style={{ fontSize: isKhoi09Letterhead ? '0.58cqw' : '0.68cqw' }}>XUẤT XỨ</div>
                  <div className="font-bold mt-[0.2cqw]" style={{ fontSize: isKhoi09Letterhead ? '0.8cqw' : '0.92cqw' }}>Xưởng Đà Nẵng</div>
                </div>
                <div className={isKhoi09Letterhead ? 'p-[0.75cqw]' : 'p-[0.9cqw]'}>
                  <div className="font-shell-mono opacity-70" style={{ fontSize: isKhoi09Letterhead ? '0.58cqw' : '0.68cqw' }}>BẢO HÀNH</div>
                  <div className="font-bold mt-[0.2cqw]" style={{ fontSize: isKhoi09Letterhead ? '0.8cqw' : '0.92cqw', color: colors.printAccent }}>60 THÁNG</div>
                </div>
              </div>
            </div>

            <div
              className={`font-shell-mono flex justify-between border-t ${isKhoi09Letterhead ? 'pt-[0.75cqw]' : 'pt-[0.9cqw]'}`}
              style={{ borderColor: colors.printInk, fontSize: isKhoi09Letterhead ? '0.62cqw' : '0.72cqw' }}
            >
              <span>{project.collateralSpecs.studioAddress}</span>
              <span className="font-bold">{project.collateralSpecs.contactPhone}</span>
            </div>
          </div>
        ) : pattern === 'swiss-grid' ? (
          /* VỌNG ÂM: Swiss 4-Column Archival Vinyl Press Release */
          <div className="flex h-full flex-col justify-between">
            <div className="grid grid-cols-4 border-b pb-[0.9cqw]" style={{ borderColor: colors.printInk }}>
              <div className="col-span-3 flex items-center gap-[0.85cqw]">
                <ProjectLogo
                  projectId={project.id}
                  inkColor={colors.printInk}
                  accentColor={colors.printAccent}
                  surfaceColor={isVongAmLetterhead ? '#F6F4EA' : colors.lightMaterialBase}
                  decorative
                  className={isVongAmLetterhead ? 'h-[3.5cqw] w-[3.5cqw]' : 'h-[4.2cqw] w-[4.2cqw]'}
                />
                <span
                  className="font-bold"
                  style={{
                    fontFamily: project.artisticFontFamily,
                    fontSize: isVongAmLetterhead ? '1.65cqw' : '2.0cqw',
                  }}
                >
                  {project.brandName}
                </span>
              </div>
              <div
                className="flex items-center justify-end font-shell-mono font-bold"
                style={{
                  color: colors.printAccent,
                  fontSize: isVongAmLetterhead ? '0.72cqw' : '0.84cqw',
                }}
              >
                VA-014
              </div>
            </div>

            <div className="my-auto grid grid-cols-4 gap-[0.85cqw]">
              <div
                className="col-span-4 font-bold leading-tight"
                style={{
                  fontFamily: project.artisticFontFamily,
                  fontSize: isVongAmLetterhead ? '1.52cqw' : '1.85cqw',
                }}
              >
                {project.collateralSpecs.letterheadHeadline}
              </div>
              <p
                className="col-span-3 leading-relaxed"
                style={{ fontSize: isVongAmLetterhead ? '0.78cqw' : '0.92cqw' }}
              >
                {project.collateralSpecs.letterheadBody}
              </p>
              <div
                className="col-span-1 border-l pl-[0.7cqw] font-shell-mono space-y-[0.4cqw]"
                style={{
                  borderColor: colors.printAccent,
                  fontSize: isVongAmLetterhead ? '0.58cqw' : '0.68cqw',
                }}
              >
                <div className="font-bold" style={{ color: colors.printAccent }}>MẶT A / B</div>
                <div>33 RPM</div>
                <div>180G VINYL</div>
                <div>500 BẢN</div>
              </div>
            </div>

            <div
              className="font-shell-mono flex justify-between gap-[0.6cqw] border-t pt-[0.75cqw]"
              style={{
                borderColor: colors.printInk,
                fontSize: isVongAmLetterhead ? '0.58cqw' : '0.72cqw',
              }}
            >
              <span className="truncate">{project.collateralSpecs.studioAddress}</span>
              <span className="shrink-0">{project.collateralSpecs.contactEmail}</span>
            </div>
          </div>
        ) : pattern === 'botanical-centered' ? (
          /* TRẠM MÂY: Two-Column Cold-Brew Tea Sensory Tasting Sheet */
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between border-b pb-[1.2cqw]" style={{ borderColor: 'rgba(6, 78, 59, 0.25)' }}>
              <div className="flex items-center gap-[1.0cqw]">
                <ProjectLogo
                  projectId={project.id}
                  inkColor={colors.printInk}
                  accentColor={colors.printAccent}
                  surfaceColor={colors.lightMaterialBase}
                  decorative
                  className="h-[4.4cqw] w-[4.4cqw]"
                />
                <span className="font-bold" style={{ fontFamily: project.artisticFontFamily, fontSize: '1.9cqw' }}>
                  {project.brandName}
                </span>
              </div>
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.74cqw', color: colors.printAccent }}>
                18H · BẢO LỘC
              </span>
            </div>

            <div className="my-auto space-y-[1.2cqw]">
              <div className="font-bold leading-tight" style={{ fontFamily: project.artisticFontFamily, fontSize: '1.75cqw' }}>
                {project.collateralSpecs.letterheadHeadline}
              </div>
              <p className="leading-relaxed" style={{ fontSize: '0.92cqw', opacity: 0.88 }}>
                {project.collateralSpecs.letterheadBody}
              </p>
              <div className="grid grid-cols-2 gap-[1.0cqw]">
                <div className="border p-[1.0cqw]" style={{ borderColor: '#064E3B' }}>
                  <div className="font-shell-mono font-bold" style={{ fontSize: '0.74cqw', color: '#064E3B' }}>01. LỤC TRÀ Ủ LẠNH</div>
                  <div className="mt-[0.3cqw]" style={{ fontSize: '0.82cqw' }}>Hương cốm non · Thanh mát</div>
                </div>
                <div className="border p-[1.0cqw]" style={{ borderColor: '#B91C1C' }}>
                  <div className="font-shell-mono font-bold" style={{ fontSize: '0.74cqw', color: '#B91C1C' }}>02. HỒNG TRÀ Ô LONG</div>
                  <div className="mt-[0.3cqw]" style={{ fontSize: '0.82cqw' }}>Mật ong rừng · Hậu ngọt sâu</div>
                </div>
              </div>
            </div>

            <div className="font-shell-mono flex justify-between border-t pt-[0.9cqw]" style={{ borderColor: 'rgba(6, 78, 59, 0.25)', fontSize: '0.72cqw' }}>
              <span>{project.collateralSpecs.studioAddress}</span>
              <span>{project.collateralSpecs.contactPhone}</span>
            </div>
          </div>
        ) : pattern === 'alpine-horizon' ? (
          /* SKYCAMPING ADVENTURE: Unique Photo-Editorial Moc Chau Expedition Dossier & Timeline (Left-Anchored Veranda Desk A4) */
          <div className="flex h-full flex-col justify-between gap-[1.0cqw]">
            {/* Top Editorial Masthead */}
            <div className="flex items-center justify-between border-b border-[#0F3931]/22 pb-[0.9cqw]">
              <div>
                <div className="font-shell-mono font-bold tracking-[0.14em]" style={{ fontSize: '0.52cqw', color: '#0369A1' }}>
                  MỘC CHÂU EXPEDITION DOSSIER · #01
                </div>
                <div
                  className="mt-[0.2cqw] font-bold leading-none"
                  style={{ fontFamily: project.artisticFontFamily, letterSpacing: project.artisticFontTracking, fontSize: '1.42cqw', color: '#0F3931' }}
                >
                  {project.brandName}
                </div>
              </div>
              <ProjectLogo
                projectId={project.id}
                inkColor="#0F3931"
                accentColor="#0369A1"
                surfaceColor="transparent"
                decorative
                className="h-[3.6cqw] w-[3.6cqw] shrink-0"
              />
            </div>

            {/* Real Embedded Mộc Châu Glamping Photography Band */}
            <div className="relative h-[10.8cqw] w-full overflow-hidden rounded-[0.45cqw] border border-[#0F3931]/16">
              <img
                src="./src/assets/images/skycamping_banner_mocchau_1796496194146.jpg"
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-[48%]"
                style={{
                  background: 'linear-gradient(0deg, rgba(15, 57, 49, 0.88) 0%, transparent 100%)',
                }}
              />
              <div className="font-shell-mono absolute bottom-[0.55cqw] left-[0.8cqw] right-[0.8cqw] flex items-center justify-between text-[0.54cqw] font-bold text-[#F8FCFE]">
                <span>BẢN ÁNG · PHA LUÔNG</span>
                <span className="text-[#BAE6FD]">1.450M · 20°50&apos;N 104°38&apos;E</span>
              </div>
            </div>

            {/* 2-Column Narrative + Vertical Chronological Route Timeline */}
            <div className="grid flex-1 grid-cols-12 items-start gap-[1.1cqw] py-[0.3cqw]">
              <div className="col-span-6 flex h-full flex-col justify-between">
                <div>
                  <div className="font-bold leading-snug" style={{ fontFamily: project.artisticFontFamily, fontSize: '1.16cqw', color: '#0F3931' }}>
                    {project.collateralSpecs.letterheadHeadline}
                  </div>
                  <p className="mt-[0.55cqw] leading-relaxed" style={{ fontSize: '0.7cqw', color: '#2C564D' }}>
                    {project.collateralSpecs.letterheadBody}
                  </p>
                </div>

                <div className="rounded-[0.35cqw] bg-[#0F3931]/8 px-[0.7cqw] py-[0.5cqw] font-shell-mono" style={{ fontSize: '0.52cqw', color: '#0F3931' }}>
                  <span className="font-bold text-[#0369A1]">ĐIỂM ĐÓN:</span> Rừng Thông Bản Áng · 14°C
                </div>
              </div>

              <div className="col-span-6 flex h-full flex-col justify-between border-l pl-[1.0cqw]" style={{ borderColor: 'rgba(15, 57, 49, 0.2)' }}>
                <div className="font-shell-mono font-bold tracking-[0.12em]" style={{ fontSize: '0.52cqw', color: '#0369A1' }}>
                  LỊCH TRÌNH CUNG ĐƯỜNG
                </div>

                <div className="my-auto space-y-[0.7cqw]">
                  <div className="flex items-start gap-[0.45cqw]">
                    <span className="mt-[0.22cqw] h-[0.42cqw] w-[0.42cqw] shrink-0 rounded-full bg-[#0369A1]" />
                    <div className="leading-tight">
                      <div className="font-shell-mono font-bold" style={{ fontSize: '0.54cqw', color: '#0369A1' }}>05:15</div>
                      <div className="font-semibold" style={{ fontSize: '0.68cqw' }}>Đón biển mây đồi chè</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-[0.45cqw]">
                    <span className="mt-[0.22cqw] h-[0.42cqw] w-[0.42cqw] shrink-0 rounded-full bg-[#0F3931]" />
                    <div className="leading-tight">
                      <div className="font-shell-mono font-bold" style={{ fontSize: '0.54cqw', color: '#0369A1' }}>08:30</div>
                      <div className="font-semibold" style={{ fontSize: '0.68cqw' }}>Trek rừng thông Bản Áng</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-[0.45cqw]">
                    <span className="mt-[0.22cqw] h-[0.42cqw] w-[0.42cqw] shrink-0 rounded-full bg-[#0369A1]" />
                    <div className="leading-tight">
                      <div className="font-shell-mono font-bold" style={{ fontSize: '0.54cqw', color: '#0369A1' }}>14:00</div>
                      <div className="font-semibold" style={{ fontSize: '0.68cqw' }}>Chinh phục đỉnh Pha Luông</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-[0.45cqw]">
                    <span className="mt-[0.22cqw] h-[0.42cqw] w-[0.42cqw] shrink-0 rounded-full bg-[#0F3931]" />
                    <div className="leading-tight">
                      <div className="font-shell-mono font-bold" style={{ fontSize: '0.54cqw', color: '#0369A1' }}>19:00</div>
                      <div className="font-semibold" style={{ fontSize: '0.68cqw' }}>Lửa trại &amp; lều glamping</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Clean Contact Footer Strip */}
            <div className="font-shell-mono flex items-center justify-between border-t pt-[0.65cqw]" style={{ borderColor: 'rgba(15, 57, 49, 0.24)', fontSize: '0.54cqw', color: '#2C564D' }}>
              <span>{project.collateralSpecs.studioAddress}</span>
              <span className="font-bold text-[#0369A1]">{project.collateralSpecs.contactPhone}</span>
            </div>
          </div>
        ) : (
          /* KHORA (default asymmetric-split): Asymmetric 5:7 Acoustic Calibration Certificate */
          <>
            <div
              className={`flex items-start justify-between gap-[1.0cqw] border-b ${
                isKhoraLetterhead ? 'pb-[1.1cqw]' : 'pb-[1.4cqw]'
              }`}
              style={{ borderColor: 'rgba(20, 21, 24, 0.22)' }}
            >
              <div className={`flex items-center ${isKhoraLetterhead ? 'gap-[0.85cqw]' : 'gap-[1.1cqw]'}`}>
                <ProjectLogo
                  projectId={project.id}
                  inkColor={colors.printInk}
                  accentColor={colors.printAccent}
                  surfaceColor={colors.lightMaterialBase}
                  decorative
                  className={isKhoraLetterhead ? 'h-[3.6cqw] w-[3.6cqw] shrink-0' : 'h-[4.2cqw] w-[4.2cqw] shrink-0'}
                />
                <div>
                  <div
                    className="font-bold leading-none"
                    style={{ fontFamily: project.artisticFontFamily, fontSize: isKhoraLetterhead ? '1.55cqw' : '1.8cqw' }}
                  >
                    {project.brandName}
                  </div>
                  <div className="mt-[0.3cqw]" style={{ fontSize: isKhoraLetterhead ? '0.66cqw' : '0.74cqw', opacity: 0.78 }}>
                    {project.categoryLabel}
                  </div>
                </div>
              </div>
              <div
                className="font-shell-mono text-right leading-snug"
                style={{ fontSize: isKhoraLetterhead ? '0.58cqw' : '0.68cqw', opacity: 0.8 }}
              >
                <div>{project.collateralSpecs.studioAddress}</div>
                <div>{project.collateralSpecs.contactEmail}</div>
                <div>{project.collateralSpecs.contactPhone}</div>
              </div>
            </div>

            <div className={`my-auto ${isKhoraLetterhead ? 'py-[1.0cqw]' : 'py-[1.4cqw]'}`}>
              <div
                className="font-shell-mono font-semibold"
                style={{ fontSize: isKhoraLetterhead ? '0.66cqw' : '0.76cqw', color: colors.printAccent }}
              >
                CHỨNG NHẬN ĐO KIỂM ÂM HỌC · {project.index}/06
              </div>
              <div
                className="mt-[0.6cqw] font-bold leading-tight"
                style={{ fontFamily: project.artisticFontFamily, fontSize: isKhoraLetterhead ? '1.6cqw' : '1.85cqw' }}
              >
                {project.collateralSpecs.letterheadHeadline}
              </div>
              <p
                className="mt-[0.85cqw] leading-relaxed"
                style={{ fontSize: isKhoraLetterhead ? '0.82cqw' : '0.94cqw', opacity: 0.88 }}
              >
                {project.collateralSpecs.letterheadBody}
              </p>
              <div
                className={`grid grid-cols-12 border ${
                  isKhoraLetterhead ? 'mt-[1.2cqw] p-[0.9cqw]' : 'mt-[1.6cqw] p-[1.1cqw]'
                }`}
                style={{ borderColor: 'rgba(20, 21, 24, 0.22)' }}
              >
                <div
                  className="col-span-5 font-shell-mono"
                  style={{ fontSize: isKhoraLetterhead ? '0.64cqw' : '0.74cqw', color: colors.printAccent }}
                >
                  ĐÁP TUYẾN CHUẨN
                </div>
                <div className="col-span-7 font-bold" style={{ fontSize: isKhoraLetterhead ? '0.76cqw' : '0.88cqw' }}>
                  {project.collateralSpecs.appWidgetValue} · ±1.5 dB
                </div>
              </div>
            </div>

            <div
              className="flex items-center justify-between gap-[0.8cqw] border-t pt-[0.85cqw]"
              style={{ borderColor: 'rgba(20, 21, 24, 0.22)', fontSize: isKhoraLetterhead ? '0.66cqw' : '0.76cqw' }}
            >
              <span className="truncate" style={{ opacity: 0.75 }}>{project.tagline}</span>
              <span className="font-shell-mono font-bold shrink-0" style={{ color: colors.printAccent }}>
                {project.brandName} · {project.year}
              </span>
            </div>
          </>
        )}
      </div>
    </RealPhotoFrame>
  );
}
