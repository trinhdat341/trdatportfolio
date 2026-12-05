import { ReactNode, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Layers } from 'lucide-react';
import { CaseStudy } from '../data/projects';
import {
  getMockupBrandColors,
  PROJECT_CUSTOM_APPAREL,
  PROJECT_CUSTOM_SIGNAGE,
  REAL_MOCKUP_PHOTOS,
} from '../utils/mockupInk';
import { DigitalUiShowcase } from './DigitalUiShowcase';
import { BannerMockupShowcase } from './BannerMockupShowcase';
import { ProjectLogo } from './ProjectLogo';
import { RealPhotoFrame } from './RealPhotoFrame';

type Point2D = [number, number];

function computePosterHomographyMatrix3d(
  width: number,
  height: number,
  dst: [Point2D, Point2D, Point2D, Point2D]
): string {
  const src: [Point2D, Point2D, Point2D, Point2D] = [
    [0, 0],
    [width, 0],
    [width, height],
    [0, height],
  ];

  const A: number[][] = [];
  const b: number[] = [];

  for (let i = 0; i < 4; i += 1) {
    const [sx, sy] = src[i];
    const [dx, dy] = dst[i];
    A.push([sx, sy, 1, 0, 0, 0, -dx * sx, -dx * sy]);
    b.push(dx);
    A.push([0, 0, 0, sx, sy, 1, -dy * sx, -dy * sy]);
    b.push(dy);
  }

  const n = 8;
  for (let i = 0; i < n; i += 1) {
    let pivot = i;
    for (let r = i + 1; r < n; r += 1) {
      if (Math.abs(A[r][i]) > Math.abs(A[pivot][i])) {
        pivot = r;
      }
    }
    [A[i], A[pivot]] = [A[pivot], A[i]];
    [b[i], b[pivot]] = [b[pivot], b[i]];

    const div = A[i][i] || 1e-12;
    for (let j = i; j < n; j += 1) {
      A[i][j] /= div;
    }
    b[i] /= div;

    for (let r = 0; r < n; r += 1) {
      if (r !== i) {
        const factor = A[r][i];
        for (let j = i; j < n; j += 1) {
          A[r][j] -= factor * A[i][j];
        }
        b[r] -= factor * b[i];
      }
    }
  }

  const [h11, h12, h13, h21, h22, h23, h31, h32] = b;
  const values = [
    h11, h21, 0, h31,
    h12, h22, 0, h32,
    0, 0, 1, 0,
    h13, h23, 0, 1,
  ].map((v) => Number(v.toFixed(8)));

  return `matrix3d(${values.join(', ')})`;
}

const SIGNAGE_NATURAL_W = 1200;
const SIGNAGE_NATURAL_H = 896;

interface SignagePhotoStageProps {
  project: CaseStudy;
  imagePath: string;
  imageAlt: string;
  children: ReactNode;
}

function SignagePhotoStage({
  project,
  imagePath,
  imageAlt,
  children,
}: SignagePhotoStageProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState<number>(1);

  useEffect(() => {
    setImgFailed(false);
  }, [imagePath, project.id]);

  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / SIGNAGE_NATURAL_W);
      }
    };

    updateScale();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateScale);
      ro.observe(el);
      return () => ro.disconnect();
    }
    return undefined;
  }, [imagePath, project.id]);

  return (
    <div
      ref={stageRef}
      className="relative w-full overflow-hidden rounded-lg border select-none"
      style={{
        aspectRatio: `${SIGNAGE_NATURAL_W} / ${SIGNAGE_NATURAL_H}`,
        borderColor: project.palette.border,
        backgroundColor: project.palette.surface,
      }}
    >
      {!imgFailed ? (
        <>
          <img
            src={imagePath}
            alt={imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="block h-full w-full object-fill"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 origin-top-left"
            style={{
              width: `${SIGNAGE_NATURAL_W}px`,
              height: `${SIGNAGE_NATURAL_H}px`,
              containerType: 'inline-size',
              transform: `scale(${scale})`,
            }}
          >
            {children}
          </div>
        </>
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
            decorative
            className="h-16 w-16"
          />
          <span className="text-xl font-bold" style={{ fontFamily: project.artisticFontFamily }}>
            {project.brandName}
          </span>
        </div>
      )}
    </div>
  );
}

interface ExtendedCollateralMockupsProps {
  project: CaseStudy;
  kind: 'digital' | 'apparel' | 'signage' | 'banner';
  photoFilterClass: string;
}

export function ExtendedCollateralMockups({
  project,
  kind,
  photoFilterClass,
}: ExtendedCollateralMockupsProps) {
  const colors = getMockupBrandColors(project);
  const pattern = project.layoutAnalysis.pattern;

  if (kind === 'digital') {
    return <DigitalUiShowcase project={project} />;
  }

  if (kind === 'banner') {
    return <BannerMockupShowcase project={project} />;
  }

  if (kind === 'apparel') {
    const customApparelPath = PROJECT_CUSTOM_APPAREL[project.id];
    const isKhoraCharcoal = project.id === 'khora' && Boolean(customApparelPath);
    const isVuonSuongApron = project.id === 'vuon-suong' && Boolean(customApparelPath);
    const isDatDoApron = project.id === 'dat-do' && Boolean(customApparelPath);
    const isKhoi09Workwear = project.id === 'khoi-09' && Boolean(customApparelPath);
    const isTramMayBarista = project.id === 'tram-may' && Boolean(customApparelPath);
    const isVongAmApparel = project.id === 'vong-am' && Boolean(customApparelPath);
    const isSkycampingApparel = project.id === 'skycamping' && Boolean(customApparelPath);

    return (
      <RealPhotoFrame
        project={project}
        imagePath={customApparelPath ?? REAL_MOCKUP_PHOTOS.apparelTote}
        imageAlt={
          isDatDoApron
            ? `Ảnh thực tế tạp dề vải bố nâu ca cao và túi kraft thương hiệu ${project.brandName}`
            : isVuonSuongApron
              ? `Ảnh thực tế túi tote vải lanh thực vật mộc và tạp dề vải lanh điều chế rêu thông ${project.brandName}`
              : isKhoi09Workwear
                ? `Ảnh thực tế áo khoác công trình và túi đựng bản vẽ A3 chống thấm ${project.brandName}`
                : isTramMayBarista
                  ? `Ảnh thực tế áo sơ mi pha chế cổ tàu cotton linen và túi giữ nhiệt quầy trà ${project.brandName}`
                  : isVongAmApparel
                    ? `Ảnh thực tế áo thun lưu diễn cotton nặng 300gsm xanh coban và túi đựng đĩa than 12 inch canvas thô ${project.brandName}`
                    : isSkycampingApparel
                      ? `Ảnh thực tế áo nỉ dã ngoại xanh thông và túi vải ripstop trời mây ${project.brandName}`
                      : `Ảnh thực tế áo cotton đồng phục và túi vải canvas ${project.brandName}`
        }
        imageClassName={customApparelPath ? '' : photoFilterClass}
      >
        {isVuonSuongApron ? (
          <>
            {/* Left Unbleached Raw Oatmeal 320gsm Linen Botanical Tote Bag */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute flex flex-col items-center justify-center px-[1.4cqw] text-center"
              style={{
                left: '14.8%',
                top: '36.5%',
                width: '31.5%',
                height: '34.5%',
                mixBlendMode: 'multiply',
                opacity: 0.9,
                color: colors.printInk,
              }}
            >
              <div
                className="flex h-full w-full flex-col items-center justify-between border px-[1.6cqw] py-[2.0cqw]"
                style={{ borderColor: 'rgba(19, 38, 27, 0.24)' }}
              >
                <span className="font-shell-mono font-semibold" style={{ fontSize: '0.62cqw', color: colors.printAccent }}>
                  VẢI LANH THỰC VẬT · 320GSM
                </span>
                <div className="flex flex-col items-center">
                  <ProjectLogo
                    projectId={project.id}
                    inkColor={colors.printInk}
                    accentColor={colors.printAccent}
                    surfaceColor="#E3DACB"
                    decorative
                    className="h-[7.2cqw] w-[7.2cqw]"
                  />
                  <div
                    className="mt-[1.0cqw] font-bold leading-none"
                    style={{
                      fontFamily: project.artisticFontFamily,
                      fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                      letterSpacing: project.artisticFontTracking,
                      fontSize: '2.45cqw',
                    }}
                  >
                    {project.brandName}
                  </div>
                </div>
                <span className="font-shell-mono" style={{ fontSize: '0.64cqw', color: colors.printAccent }}>
                  {project.collateralSpecs.editionTag}
                </span>
              </div>
            </div>

            {/* Right Folded Dark Moss-Green 320gsm Linen Perfumer Apron Chest Embroidery */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute flex flex-col items-center justify-center px-[1.0cqw] text-center"
              style={{
                left: '58.8%',
                top: '40.0%',
                width: '26.5%',
                height: '21.0%',
                opacity: 0.94,
                color: '#F5F1E8',
              }}
            >
              <ProjectLogo
                projectId={project.id}
                inkColor="#F5F1E8"
                accentColor="#D9B36C"
                surfaceColor="#283E2B"
                decorative
                className="h-[4.6cqw] w-[4.6cqw]"
              />
              <div
                className="mt-[0.65cqw] font-bold leading-none"
                style={{
                  fontFamily: project.artisticFontFamily,
                  fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                  letterSpacing: project.artisticFontTracking,
                  fontSize: '1.75cqw',
                  color: '#F5F1E8',
                }}
              >
                {project.brandName}
              </div>
              <div
                className="font-shell-mono mt-[0.38cqw] font-semibold"
                style={{ fontSize: '0.54cqw', color: '#D9B36C' }}
              >
                {project.collateralSpecs.staffRoleLabel}
              </div>
            </div>
          </>
        ) : isTramMayBarista ? (
          <>
            {/* Left Natural Linen Mandarin-Collar Barista Shirt — Left Chest Vermilion/Emerald Silkscreen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute flex items-center gap-[0.6cqw]"
              style={{
                left: '37.8%',
                top: '36.0%',
                width: '13.4%',
                height: '6.8%',
                mixBlendMode: 'multiply',
                opacity: 0.9,
              }}
            >
              <ProjectLogo
                projectId={project.id}
                inkColor="#064E3B"
                accentColor="#B91C1C"
                surfaceColor="#EDE7D9"
                decorative
                className="h-[2.7cqw] w-[2.7cqw] shrink-0"
              />
              <div className="min-w-0 leading-none">
                <div
                  className="font-bold truncate"
                  style={{
                    fontFamily: project.artisticFontFamily,
                    letterSpacing: project.artisticFontTracking,
                    fontSize: '1.08cqw',
                    color: '#064E3B',
                  }}
                >
                  {project.brandName}
                </div>
                <div className="font-shell-mono mt-[0.2cqw] truncate font-semibold" style={{ fontSize: '0.5cqw', color: '#B91C1C' }}>
                  PHA CHẾ · BẢO LỘC
                </div>
              </div>
            </div>

            {/* Right Structured Vertical Insulated Cold-Brew Tea Carrier Bag (Túi giữ nhiệt quầy trà) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute flex flex-col items-center justify-between px-[0.8cqw] py-[1.5cqw] text-center"
              style={{
                left: '66.4%',
                top: '37.8%',
                width: '16.6%',
                height: '37.4%',
                mixBlendMode: 'multiply',
                opacity: 0.92,
              }}
            >
              <span className="font-shell-mono w-full text-center font-bold" style={{ fontSize: '0.52cqw', color: '#B91C1C' }}>
                GIỮ NHIỆT · 4°C
              </span>

              <div className="flex w-full flex-col items-center text-center">
                <ProjectLogo
                  projectId={project.id}
                  inkColor="#064E3B"
                  accentColor="#B91C1C"
                  surfaceColor="#EFEADF"
                  decorative
                  className="h-[6.2cqw] w-[6.2cqw]"
                />
                <div
                  className="mt-[0.85cqw] font-bold leading-none whitespace-nowrap"
                  style={{
                    fontFamily: project.artisticFontFamily,
                    letterSpacing: project.artisticFontTracking,
                    fontSize: '1.85cqw',
                    color: '#064E3B',
                  }}
                >
                  {project.brandName}
                </div>
              </div>

              <div
                className="font-shell-mono w-full border-t pt-[0.5cqw] text-center font-semibold leading-tight"
                style={{
                  borderColor: 'rgba(185, 28, 28, 0.35)',
                  fontSize: '0.52cqw',
                  color: '#B91C1C',
                }}
              >
                TRÀ Ủ LẠNH 18 GIỜ · 2 CHAI
              </div>
            </div>
          </>
        ) : isKhoi09Workwear ? (
          <>
            {/* Left Charcoal Work Jacket — Left-Chest Direct Reflective Print & Compact Yellow Tag */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute flex flex-col justify-center gap-[0.45cqw]"
              style={{
                left: '31.9%',
                top: '35.8%',
                width: '9.2%',
                height: '8.5%',
                color: '#F4F4F6',
              }}
            >
              <div className="flex items-center gap-[0.45cqw]">
                <ProjectLogo
                  projectId={project.id}
                  inkColor="#F4F4F6"
                  accentColor="#FACC15"
                  surfaceColor="#494B4E"
                  decorative
                  className="h-[2.3cqw] w-[2.3cqw] shrink-0"
                />
                <div className="min-w-0 leading-none">
                  <div
                    className="font-bold"
                    style={{
                      fontFamily: project.artisticFontFamily,
                      letterSpacing: project.artisticFontTracking,
                      fontSize: '1.15cqw',
                    }}
                  >
                    {project.brandName}
                  </div>
                  <div className="font-shell-mono mt-[0.18cqw] font-bold" style={{ fontSize: '0.46cqw', color: '#FACC15' }}>
                    K09-A · ĐÀ NẴNG
                  </div>
                </div>
              </div>
              <div className="h-[2px] w-full" style={{ backgroundColor: '#FACC15', opacity: 0.88 }} />
            </div>

            {/* Right Horizontal Charcoal Waterproof Canvas A3 Blueprint Bag */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute flex flex-col justify-between px-[1.6cqw] py-[1.4cqw]"
              style={{
                left: '56.8%',
                top: '46.2%',
                width: '35.0%',
                height: '23.8%',
                color: '#F4F4F6',
              }}
            >
              <div className="flex items-start justify-between gap-[1.0cqw]">
                <div className="flex items-center gap-[1.0cqw]">
                  <ProjectLogo
                    projectId={project.id}
                    inkColor="#F4F4F6"
                    accentColor="#FACC15"
                    surfaceColor="#323438"
                    decorative
                    className="h-[5.0cqw] w-[5.0cqw] shrink-0"
                  />
                  <div>
                    <div
                      className="font-bold leading-none"
                      style={{
                        fontFamily: project.artisticFontFamily,
                        letterSpacing: project.artisticFontTracking,
                        fontSize: '2.75cqw',
                      }}
                    >
                      {project.brandName}
                    </div>
                    <div className="font-shell-mono mt-[0.35cqw] font-semibold" style={{ fontSize: '0.68cqw', color: '#FACC15' }}>
                      HỒ SƠ BẢN VẼ CÔNG TRÌNH A3
                    </div>
                  </div>
                </div>

                {/* High-Visibility Safety Yellow Reflective Woven Badge */}
                <div
                  className="shrink-0 px-[0.75cqw] py-[0.42cqw] font-shell-mono font-bold"
                  style={{ backgroundColor: '#FACC15', color: '#141518', fontSize: '0.64cqw' }}
                >
                  K09-A · 420GSM
                </div>
              </div>

              <div
                className="font-shell-mono flex items-center justify-between border-t pt-[0.65cqw]"
                style={{ borderColor: 'rgba(244, 244, 246, 0.24)', fontSize: '0.66cqw' }}
              >
                <span>CANVAS CHỐNG THẤM · NHÃN PHẢN QUANG</span>
                <span className="font-bold" style={{ color: '#FACC15' }}>ĐÀ NẴNG</span>
              </div>
            </div>
          </>
        ) : isDatDoApron ? (
          <>
            {/* Woven Burlap Texture Displacement Filter for Authentic Fabric Print */}
            <svg aria-hidden="true" width="0" height="0" className="absolute">
              <defs>
                <filter id="datdo-apron-weave">
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.9"
                    numOctaves="2"
                    seed="11"
                    result="noise"
                  />
                  <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.5" />
                </filter>
              </defs>
            </svg>

            {/* Left Cacao-Brown Burlap Roaster Apron Chest Print */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute flex flex-col items-center justify-center text-center"
              style={{
                left: '21.3%',
                top: '34.5%',
                width: '18.0%',
                height: '18.5%',
                mixBlendMode: 'screen',
                opacity: 0.8,
                color: '#EAD8C2',
                filter: 'url(#datdo-apron-weave)',
              }}
            >
              <ProjectLogo
                projectId={project.id}
                inkColor="#EAD8C2"
                accentColor="#F47C5B"
                surfaceColor="#080402"
                decorative
                className="h-[6.2cqw] w-[6.2cqw]"
              />
              <div
                className="mt-[0.8cqw] font-bold leading-none"
                style={{
                  fontFamily: project.artisticFontFamily,
                  letterSpacing: project.artisticFontTracking,
                  fontSize: '2.05cqw',
                }}
              >
                {project.brandName}
              </div>
              <div
                className="font-shell-mono mt-[0.4cqw] font-semibold"
                style={{ fontSize: '0.62cqw', color: '#F47C5B' }}
              >
                {project.clientLocation}
              </div>
            </div>

            {/* Right Cream Kraft Tote Bag Print */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute flex flex-col justify-center"
              style={{
                left: '61.2%',
                top: '41.5%',
                width: '28.0%',
                height: '36.5%',
                mixBlendMode: 'multiply',
                opacity: 0.9,
                color: colors.printInk,
              }}
            >
              <div
                className="flex h-full flex-col items-center justify-center border-[1.5px] p-[1.6cqw] text-center"
                style={{ borderColor: colors.printAccent }}
              >
                <ProjectLogo
                  projectId={project.id}
                  inkColor={colors.printInk}
                  accentColor={colors.printAccent}
                  surfaceColor={colors.lightMaterialBase}
                  decorative
                  className="h-[7.6cqw] w-[7.6cqw]"
                />
                <div
                  className="mt-[1.1cqw] font-bold leading-none"
                  style={{
                    fontFamily: project.artisticFontFamily,
                    letterSpacing: project.artisticFontTracking,
                    fontSize: '2.55cqw',
                  }}
                >
                  {project.brandName}
                </div>
                <div
                  className="font-shell-mono mt-[0.65cqw] font-semibold"
                  style={{ fontSize: '0.7cqw', color: colors.printAccent }}
                >
                  {project.collateralSpecs.editionTag}
                </div>
              </div>
            </div>
          </>
        ) : isSkycampingApparel ? (
          <>
            {/* Deep-Pine Pullover Left-Chest Embroidery Lockup */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute flex items-center gap-[0.65cqw]"
              style={{
                left: '27.8%',
                top: '33.6%',
                width: '11.4%',
                height: '6.8%',
                color: '#ECF4F6',
              }}
            >
              <ProjectLogo
                projectId={project.id}
                inkColor="#ECF4F6"
                accentColor="#7DD3FC"
                surfaceColor="#193C2C"
                decorative
                className="h-[2.8cqw] w-[2.8cqw] shrink-0"
              />
              <div className="min-w-0 leading-none">
                <div
                  className="font-bold whitespace-nowrap"
                  style={{
                    fontFamily: project.artisticFontFamily,
                    letterSpacing: '-0.02em',
                    fontSize: '0.96cqw',
                  }}
                >
                  SKYCAMPING
                </div>
                <div className="font-shell-mono mt-[0.22cqw] font-semibold" style={{ fontSize: '0.46cqw', color: '#7DD3FC' }}>
                  SCP · 1.450M
                </div>
              </div>
            </div>

            {/* Sky-Blue Ripstop Gear Tote Center Front Panel (strictly between vertical grey straps) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute flex flex-col items-center justify-between px-[0.9cqw] py-[1.6cqw] text-center"
              style={{
                left: '68.75%',
                top: '51.5%',
                width: '14.33%',
                height: '29.5%',
                mixBlendMode: 'multiply',
                opacity: 0.92,
                color: '#0F3931',
              }}
            >
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.48cqw', color: '#0369A1' }}>
                MỘC CHÂU · EXPEDITION
              </span>

              <div className="flex flex-col items-center">
                <ProjectLogo
                  projectId={project.id}
                  inkColor="#0F3931"
                  accentColor="#0369A1"
                  surfaceColor="#B5D7EB"
                  decorative
                  className="h-[5.4cqw] w-[5.4cqw]"
                />
                <div
                  className="mt-[0.65cqw] font-bold leading-none"
                  style={{
                    fontFamily: project.artisticFontFamily,
                    letterSpacing: '-0.02em',
                    fontSize: '1.1cqw',
                  }}
                >
                  SKYCAMPING
                </div>
                <div className="font-shell-mono mt-[0.2cqw] font-semibold" style={{ fontSize: '0.45cqw', color: '#0369A1' }}>
                  ADVENTURE
                </div>
              </div>

              <span className="font-shell-mono border-t pt-[0.4cqw]" style={{ fontSize: '0.45cqw', borderColor: 'rgba(15, 57, 49, 0.28)' }}>
                RIPSTOP · 1.450M
              </span>
            </div>
          </>
        ) : (
          <>
            {/* T-Shirt Left-Chest Embroidery Lockup */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute flex items-center ${
                isKhoraCharcoal ? 'justify-center gap-[0.6cqw]' : 'gap-[0.75cqw]'
              }`}
              style={{
                left: isKhoraCharcoal ? '33.2%' : isVongAmApparel ? '32.6%' : '34.5%',
                top: isKhoraCharcoal ? '38.8%' : isVongAmApparel ? '33.5%' : '33.6%',
                width: isKhoraCharcoal ? '10.6%' : isVongAmApparel ? '12.5%' : '13.5%',
                height: isKhoraCharcoal ? '6.4%' : '6.5%',
                mixBlendMode: isKhoraCharcoal || isVongAmApparel ? 'normal' : 'multiply',
                opacity: isKhoraCharcoal ? 1 : isVongAmApparel ? 0.96 : 0.9,
              }}
            >
              <ProjectLogo
                projectId={project.id}
                inkColor={isKhoraCharcoal ? '#F7F7F5' : isVongAmApparel ? '#F8FAFC' : colors.printInk}
                accentColor={isKhoraCharcoal ? '#FF4D1C' : isVongAmApparel ? '#FF6B7D' : colors.printAccent}
                surfaceColor={isKhoraCharcoal ? '#1E1F21' : isVongAmApparel ? '#193368' : colors.lightMaterialBase}
                decorative
                className={
                  isKhoraCharcoal
                    ? 'h-[2.6cqw] w-[2.6cqw] shrink-0'
                    : isVongAmApparel
                      ? 'h-[2.8cqw] w-[2.8cqw] shrink-0'
                      : 'h-[3.1cqw] w-[3.1cqw] shrink-0'
                }
              />
              <div className="min-w-0 leading-none">
                <div
                  className={isKhoraCharcoal ? 'font-bold whitespace-nowrap' : 'font-bold truncate'}
                  style={{
                    fontFamily: project.artisticFontFamily,
                    fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                    letterSpacing: isKhoraCharcoal ? project.artisticFontTracking : undefined,
                    fontSize: isKhoraCharcoal ? '1.05cqw' : isVongAmApparel ? '1.1cqw' : '1.22cqw',
                    color: isKhoraCharcoal ? '#F7F7F5' : isVongAmApparel ? '#F8FAFC' : colors.printInk,
                  }}
                >
                  {project.brandName}
                </div>
                <div
                  className={`font-shell-mono mt-[0.24cqw] font-semibold ${
                    isKhoraCharcoal ? 'whitespace-nowrap' : 'truncate'
                  }`}
                  style={{
                    fontSize: isKhoraCharcoal ? '0.52cqw' : isVongAmApparel ? '0.56cqw' : '0.62cqw',
                    color: isKhoraCharcoal ? '#FF4D1C' : isVongAmApparel ? '#FF6B7D' : colors.printAccent,
                  }}
                >
                  {project.clientLocation}
                </div>
              </div>
            </div>

            {/* Canvas Tote Bag Graphic — tailored composition per brand pattern */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute flex flex-col justify-center"
              style={
                isKhoraCharcoal
                  ? {
                      left: '58.0%',
                      top: '42.0%',
                      width: '28.5%',
                      height: '30.5%',
                      paddingInline: '1.6cqw',
                      opacity: 1,
                      color: '#F7F7F5',
                    }
                  : isVongAmApparel
                    ? {
                        left: '62.2%',
                        top: '45.8%',
                        width: '26.7%',
                        height: '36.2%',
                        paddingInline: '1.3cqw',
                        mixBlendMode: 'multiply',
                        opacity: 0.92,
                        color: colors.printInk,
                      }
                    : {
                        left: '59.8%',
                        top: '44.0%',
                        width: '30.5%',
                        height: '41.0%',
                        paddingInline: '2cqw',
                        mixBlendMode: 'multiply',
                        opacity: 0.9,
                        color: colors.printInk,
                      }
              }
            >
              {isKhoraCharcoal ? (
                <div className="flex flex-col items-center justify-center text-center">
                  <ProjectLogo
                    projectId={project.id}
                    inkColor="#F7F7F5"
                    accentColor="#FF4D1C"
                    surfaceColor="#18191B"
                    decorative
                    className="h-[7.8cqw] w-[7.8cqw]"
                  />
                  <div
                    className="mt-[1.3cqw] font-bold leading-none"
                    style={{
                      fontFamily: project.artisticFontFamily,
                      letterSpacing: project.artisticFontTracking,
                      fontSize: '2.45cqw',
                    }}
                  >
                    {project.brandName}
                  </div>
                  <div
                    className="font-shell-mono mt-[0.8cqw] font-semibold leading-snug"
                    style={{ fontSize: '0.74cqw', color: '#FF4D1C' }}
                  >
                    {project.collateralSpecs.editionTag}
                  </div>
                </div>
              ) : pattern === 'swiss-grid' ? (
                <div className="grid h-full w-full grid-cols-3 grid-rows-3 border" style={{ borderColor: colors.printInk }}>
                  <div className="flex items-center justify-center border-b border-r p-[0.6cqw]" style={{ borderColor: colors.printInk }}>
                    <ProjectLogo
                      projectId={project.id}
                      inkColor={colors.printInk}
                      accentColor={colors.printAccent}
                      surfaceColor={isVongAmApparel ? '#EFEADF' : colors.lightMaterialBase}
                      decorative
                      className={isVongAmApparel ? 'h-[4.8cqw] w-[4.8cqw]' : 'h-[5.4cqw] w-[5.4cqw]'}
                    />
                  </div>
                  <div className="col-span-2 border-b" style={{ borderColor: colors.printInk, backgroundColor: colors.printAccent }} />
                  <div className="col-span-3 flex items-center justify-center border-b text-center" style={{ borderColor: colors.printInk }}>
                    <span
                      className="font-bold leading-none"
                      style={{
                        fontFamily: project.artisticFontFamily,
                        fontSize: isVongAmApparel ? '2.4cqw' : '2.7cqw',
                      }}
                    >
                      {project.brandName}
                    </span>
                  </div>
                  <div className="col-span-2 flex items-center px-[0.8cqw] font-shell-mono" style={{ fontSize: isVongAmApparel ? '0.66cqw' : '0.72cqw' }}>
                    12" VINYL TOTE
                  </div>
                  <div className="border-l flex items-center justify-center font-shell-mono font-bold" style={{ borderColor: colors.printInk, fontSize: isVongAmApparel ? '0.66cqw' : '0.72cqw' }}>
                    VA-014
                  </div>
                </div>
              ) : pattern === 'brutalist-modular' ? (
                <div className="flex h-full flex-col justify-between border-t-[3px] pt-[1.5cqw]" style={{ borderColor: colors.printInk }}>
                  <div className="flex items-start justify-between">
                    <ProjectLogo
                      projectId={project.id}
                      inkColor={colors.printInk}
                      accentColor={colors.printAccent}
                      surfaceColor={colors.lightMaterialBase}
                      decorative
                      className="h-[7.6cqw] w-[7.6cqw]"
                    />
                    <span className="font-bold leading-none" style={{ fontFamily: project.artisticFontFamily, fontSize: '4.0cqw', color: colors.printAccent }}>
                      09
                    </span>
                  </div>
                  <div>
                    <div className="font-bold leading-none" style={{ fontFamily: project.artisticFontFamily, fontSize: '3.1cqw' }}>
                      {project.brandName}
                    </div>
                    <div className="font-shell-mono mt-[0.6cqw]" style={{ fontSize: '0.74cqw' }}>
                      ĐÀ NẴNG · BẢN VẼ A3
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center">
                  <ProjectLogo
                    projectId={project.id}
                    inkColor={colors.printInk}
                    accentColor={colors.printAccent}
                    surfaceColor={colors.lightMaterialBase}
                    decorative
                    className="h-[9.0cqw] w-[9.0cqw]"
                  />
                  <div
                    className="mt-[1.4cqw] font-bold leading-none"
                    style={{
                      fontFamily: project.artisticFontFamily,
                      fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                      letterSpacing: project.artisticFontTracking,
                      fontSize: '2.85cqw',
                    }}
                  >
                    {project.brandName}
                  </div>
                  <div className="font-shell-mono mt-[0.8cqw]" style={{ fontSize: '0.76cqw', color: colors.printAccent }}>
                    {project.collateralSpecs.editionTag}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </RealPhotoFrame>
    );
  }

  // kind === 'signage'
  const customSignagePath = PROJECT_CUSTOM_SIGNAGE[project.id];
  const isKhoraSignage = project.id === 'khora' && Boolean(customSignagePath);
  const isVuonSuongSignage = project.id === 'vuon-suong' && Boolean(customSignagePath);
  const isKhoi09Signage = project.id === 'khoi-09' && Boolean(customSignagePath);
  const isTramMaySignage = project.id === 'tram-may' && Boolean(customSignagePath);
  const isDatDoSignage = project.id === 'dat-do' && Boolean(customSignagePath);
  const isVongAmSignage = project.id === 'vong-am' && Boolean(customSignagePath);
  const isSkycampingSignage = project.id === 'skycamping' && Boolean(customSignagePath);

  const vuonSuongPosterMatrix = useMemo(
    () =>
      computePosterHomographyMatrix3d(380, 580, [
        [114, 120],
        [494, 160],
        [494, 730],
        [114, 755],
      ]),
    []
  );

  if (isVuonSuongSignage) {
    return (
      <SignagePhotoStage
        project={project}
        imagePath={customSignagePath}
        imageAlt={`Ảnh thực tế tranh thảo mộc A2 khung đồng thau mảnh và biển hiệu đồng thau xước mờ vòm cổ điển gắn tường đá ${project.brandName}`}
      >
        {/* Left Slim Brushed-Brass Framed A2 Contemporary Fragrance Exhibition Poster (Exact 4-Corner Homography) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 overflow-hidden bg-[#13261B]"
          style={{
            width: '380px',
            height: '580px',
            transformOrigin: '0 0',
            transform: vuonSuongPosterMatrix,
            color: '#13261B',
            boxShadow:
              'inset 5px 6px 14px rgba(19, 26, 18, 0.24), inset -3px -3px 10px rgba(19, 26, 18, 0.12)',
          }}
        >
          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden">
            {/* Full-bleed Contemporary Studio Monolith Artwork */}
            <img
              src="./src/assets/images/poster_vuon_suong_1796394090958.jpg"
              alt=""
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full scale-[1.02] object-cover object-center"
            />
            {/* Top Subtle Light Veil for Effortless Serif Legibility */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[46%]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(239, 232, 216, 0.88) 0%, rgba(239, 232, 216, 0.54) 62%, transparent 100%)',
              }}
            />
            {/* Bottom Subtle Pine Glaze for Footer Contrast */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[26%]"
              style={{
                background:
                  'linear-gradient(0deg, rgba(13, 28, 19, 0.88) 0%, rgba(13, 28, 19, 0.45) 58%, transparent 100%)',
              }}
            />

            {/* Top Airy Editorial Header */}
            <div className="relative z-10 px-[24px] pt-[22px]">
              <div
                className="font-shell-mono flex items-center justify-between border-b pb-[9px] text-[8.5px] font-bold tracking-[0.16em] text-[#6B4F16]"
                style={{ borderColor: 'rgba(19, 38, 27, 0.18)' }}
              >
                <span>CHIẾT XUẤT THÔNG BA LÁ · 1.500M</span>
                <span>50ML EDP</span>
              </div>

              <div className="mt-[18px]">
                <div
                  className="font-bold italic leading-[0.88] text-[#13261B]"
                  style={{ fontFamily: project.artisticFontFamily, fontSize: '50px', letterSpacing: '-0.02em' }}
                >
                  Vườn
                </div>
                <div
                  className="ml-[36px] font-bold italic leading-[0.9] text-[#13261B]"
                  style={{ fontFamily: project.artisticFontFamily, fontSize: '50px', letterSpacing: '-0.02em' }}
                >
                  Sương
                </div>
                <div className="font-shell-mono mt-[10px] text-[8.5px] font-semibold tracking-[0.2em] text-[#7D5C1B]">
                  PINUS KESIYA · ĐÀ LẠT
                </div>
              </div>
            </div>

            {/* Bottom Contemporary Gallery Mark & Metadata Bar */}
            <div className="relative z-10 flex items-end justify-between px-[24px] pb-[20px] text-[#EFE8D8]">
              <div className="flex items-center gap-[11px]">
                <ProjectLogo
                  projectId={project.id}
                  inkColor="#EFE8D8"
                  accentColor="#D9B36C"
                  surfaceColor="#13261B"
                  decorative
                  className="h-[38px] w-[38px] shrink-0"
                />
                <div>
                  <div className="font-shell-mono text-[8.5px] font-bold tracking-[0.14em] text-[#D9B36C]">
                    CHƯNG CẤT HƠI NƯỚC
                  </div>
                  <div className="font-shell-mono mt-[2px] text-[8px] text-[#EFE8D8]/90">
                    14 TRẦN HƯNG ĐẠO · {project.year}
                  </div>
                </div>
              </div>
              <span className="font-shell-mono text-[9px] font-bold tracking-[0.18em] text-[#D9B36C]">
                № 14
              </span>
            </div>

            {/* Ambient stone-wall lighting gradient matching right-side gallery sheen */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(110deg, rgba(19,26,18,0.10) 0%, transparent 45%, rgba(255,248,232,0.14) 100%)',
              }}
            />
          </div>
        </div>

        {/* Right Arched-Top 4mm Brushed Antique-Brass Architectural Wall Plaque (Chemically Etched) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col items-center justify-between px-[1.2cqw] py-[1.4cqw] text-center"
          style={{
            left: '65.2%',
            top: '35.5%',
            width: '20.4%',
            height: '33.0%',
            mixBlendMode: 'multiply',
            opacity: 0.9,
            color: '#13261B',
          }}
        >
          <div className="font-shell-mono font-semibold" style={{ fontSize: '0.58cqw', color: '#2F2614' }}>
            {project.categoryLabel} · {project.year}
          </div>

          <div className="flex flex-col items-center">
            <ProjectLogo
              projectId={project.id}
              inkColor="#13261B"
              accentColor="#3A2D15"
              surfaceColor="#BFA97A"
              decorative
              className="h-[5.4cqw] w-[5.4cqw]"
            />
            <div
              className="mt-[0.75cqw] font-bold leading-none"
              style={{
                fontFamily: project.artisticFontFamily,
                fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                letterSpacing: project.artisticFontTracking,
                fontSize: '2.05cqw',
                color: '#13261B',
              }}
            >
              {project.brandName}
            </div>
            <div className="mt-[0.4cqw] leading-snug" style={{ fontSize: '0.64cqw', color: '#1F2F24', opacity: 0.88 }}>
              {project.collateralSpecs.staffRoleLabel}
            </div>
          </div>

          <div
            className="font-shell-mono w-full border-t pt-[0.48cqw]"
            style={{
              fontSize: '0.54cqw',
              color: '#1F2F24',
              borderColor: 'rgba(19, 38, 27, 0.28)',
            }}
          >
            {project.collateralSpecs.studioAddress}
          </div>
        </div>
      </SignagePhotoStage>
    );
  }

  if (isDatDoSignage) {
    return (
      <SignagePhotoStage
        project={project}
        imagePath={customSignagePath}
        imageAlt={`Ảnh thực tế biển gỗ óc chó khắc chìm khung đồng mặt tiền và áp phích triển lãm A2 ${project.brandName}`}
      >
        {/* Left Sunlit Brushed-Brass Framed A2 Contemporary Editorial Cacao Exhibition Poster (Exact inner bounds 224..453, 198..537) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute overflow-hidden bg-[#1D0F0A] text-[#FDF6EE]"
          style={{
            left: '224px',
            top: '198px',
            width: '229px',
            height: '339px',
            boxShadow:
              'inset 4px 5px 12px rgba(18, 9, 5, 0.36), inset -2px -2px 8px rgba(18, 9, 5, 0.16)',
          }}
        >
          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden">
            {/* Full-bleed Contemporary Sculptural Chocolate & Basalt Macro Photography */}
            <img
              src="./src/assets/images/poster_dat_do_1796394088514.jpg"
              alt=""
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full scale-[1.02] object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[40%]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(20, 10, 6, 0.86) 0%, rgba(20, 10, 6, 0.35) 70%, transparent 100%)',
              }}
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%]"
              style={{
                background:
                  'linear-gradient(0deg, rgba(20, 10, 6, 0.94) 0%, rgba(20, 10, 6, 0.55) 60%, transparent 100%)',
              }}
            />

            {/* Top Minimal Modernist Display Header */}
            <div className="relative z-10 px-[16px] pt-[15px]">
              <div className="flex items-center justify-between border-b border-white/15 pb-[7px]">
                <span className="font-shell-mono text-[7px] font-bold tracking-[0.18em] text-[#F47C5B]">
                  ĐẮK LẮK · BAZAN
                </span>
                <span
                  className="font-bold leading-none text-[#F47C5B]"
                  style={{ fontFamily: project.artisticFontFamily, fontSize: '15px' }}
                >
                  75%
                </span>
              </div>

              <div className="mt-[10px] flex items-baseline justify-between gap-[8px]">
                <div
                  className="font-bold leading-[0.9] tracking-[-0.02em] text-[#FDF6EE]"
                  style={{ fontFamily: project.artisticFontFamily, fontSize: '30px' }}
                >
                  ĐẤT ĐỎ
                </div>
                <span className="h-[2px] flex-1 bg-[#C24123]" />
              </div>
              <div className="font-shell-mono mt-[4px] text-[6.8px] tracking-[0.16em] text-[#FDF6EE]/75">
                CACAO ĐƠN VÙNG TÂY NGUYÊN
              </div>
            </div>

            {/* Bottom Architectural Identity Lockup */}
            <div className="relative z-10 flex items-center justify-between px-[16px] pb-[14px]">
              <div className="flex items-center gap-[9px]">
                <ProjectLogo
                  projectId={project.id}
                  inkColor="#FDF6EE"
                  accentColor="#F47C5B"
                  surfaceColor="#1A0D09"
                  decorative
                  className="h-[30px] w-[30px] shrink-0"
                />
                <div className="leading-tight">
                  <div className="font-shell-mono text-[7px] font-bold tracking-[0.14em] text-[#F47C5B]">
                    BEAN TO BAR
                  </div>
                  <div className="font-shell-mono text-[6.5px] text-[#FDF6EE]/85">
                    600M · THUẦN MỘC
                  </div>
                </div>
              </div>
              <span className="font-shell-mono text-[7px] font-bold text-[#FDF6EE]/75">
                {project.year}
              </span>
            </div>

            {/* Natural diagonal sunlight beam matching the sunlit plaster wall */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(132deg, rgba(0,0,0,0.06) 0%, transparent 48%, rgba(255,240,210,0.16) 72%, rgba(0,0,0,0.06) 100%)',
              }}
            />
          </div>
        </div>

        {/* Right Oiled Dark Walnut & Brushed Brass Perimeter Wall Plaque */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col justify-between px-[1.6cqw] py-[1.4cqw]"
          style={{
            left: '51.2%',
            top: '30.8%',
            width: '27.2%',
            height: '22.2%',
            opacity: 0.95,
            color: '#FDF6EE',
          }}
        >
          <div className="font-shell-mono text-center" style={{ fontSize: '0.64cqw', color: '#F47C5B' }}>
            {project.categoryLabel} · {project.year}
          </div>

          <div className="flex items-center justify-center gap-[1.25cqw]">
            <ProjectLogo
              projectId={project.id}
              inkColor="#FDF6EE"
              accentColor="#F47C5B"
              surfaceColor="#43271B"
              decorative
              className="h-[5.6cqw] w-[5.6cqw] shrink-0"
            />
            <div className="min-w-0">
              <div
                className="font-bold leading-none"
                style={{
                  fontFamily: project.artisticFontFamily,
                  fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                  letterSpacing: project.artisticFontTracking,
                  fontSize: '2.45cqw',
                  color: '#FDF6EE',
                }}
              >
                {project.brandName}
              </div>
              <div className="mt-[0.45cqw] leading-snug" style={{ fontSize: '0.72cqw', color: '#FDF6EE', opacity: 0.86 }}>
                {project.collateralSpecs.staffRoleLabel}
              </div>
            </div>
          </div>

          <div
            className="font-shell-mono border-t pt-[0.5cqw] text-center"
            style={{
              fontSize: '0.62cqw',
              color: '#FDF6EE',
              opacity: 0.88,
              borderColor: 'rgba(253, 246, 238, 0.22)',
            }}
          >
            {project.collateralSpecs.studioAddress}
          </div>
        </div>
      </SignagePhotoStage>
    );
  }

  if (isKhoraSignage) {
    return (
      <SignagePhotoStage
        project={project}
        imagePath={customSignagePath}
        imageAlt={`Ảnh thực tế biển hộp thép đen sơn tĩnh điện mặt tiền và áp phích phòng nghe A2 ${project.brandName}`}
      >
        {/* Left Matte-Black Powder-Coated Steel Signboard (Inset Inside 4 Corner Standoffs) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col justify-between px-[2.0cqw] py-[1.7cqw]"
          style={{
            left: '14.5%',
            top: '32.8%',
            width: '31.5%',
            height: '25.0%',
            opacity: 0.96,
            color: '#F7F7F5',
          }}
        >
          <div className="font-shell-mono text-center" style={{ fontSize: '0.68cqw', color: '#FF4D1C' }}>
            {project.categoryLabel} · {project.year}
          </div>

          <div className="flex items-center justify-center gap-[1.45cqw]">
            <ProjectLogo
              projectId={project.id}
              inkColor="#F7F7F5"
              accentColor="#FF4D1C"
              surfaceColor="#1B1B1B"
              decorative
              className="h-[6.6cqw] w-[6.6cqw] shrink-0"
            />
            <div className="min-w-0">
              <div
                className="font-bold leading-none"
                style={{
                  fontFamily: project.artisticFontFamily,
                  fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                  letterSpacing: project.artisticFontTracking,
                  fontSize: '2.65cqw',
                  color: '#F7F7F5',
                }}
              >
                {project.brandName}
              </div>
              <div className="mt-[0.5cqw] leading-snug" style={{ fontSize: '0.76cqw', color: '#F7F7F5', opacity: 0.84 }}>
                {project.collateralSpecs.staffRoleLabel}
              </div>
            </div>
          </div>

          <div
            className="font-shell-mono border-t pt-[0.55cqw] text-center"
            style={{
              fontSize: '0.66cqw',
              color: '#F7F7F5',
              opacity: 0.85,
              borderColor: 'rgba(247, 247, 245, 0.2)',
            }}
          >
            {project.collateralSpecs.studioAddress}
          </div>
        </div>

        {/* Right Framed Avant-Garde Acoustic Ceramic Exhibition Poster (Exact inner bounds 773..1032, 225..592) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute overflow-hidden bg-[#111214] text-[#F7F7F5]"
          style={{
            left: '773px',
            top: '225px',
            width: '259px',
            height: '367px',
            boxShadow:
              'inset 4px 5px 12px rgba(0, 0, 0, 0.36), inset -2px -2px 8px rgba(0, 0, 0, 0.16)',
          }}
        >
          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden">
            {/* Full-bleed Avant-Garde Ribbed Ceramic Sphere & Vermilion Plane Studio Art */}
            <img
              src="./src/assets/images/poster_khora_1796394089649.jpg"
              alt=""
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full scale-[1.02] object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[34%]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(14, 15, 17, 0.88) 0%, rgba(14, 15, 17, 0.35) 68%, transparent 100%)',
              }}
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%]"
              style={{
                background:
                  'linear-gradient(0deg, rgba(14, 15, 17, 0.92) 0%, rgba(14, 15, 17, 0.48) 65%, transparent 100%)',
              }}
            />

            {/* Top Asymmetric Swiss Display Header */}
            <div className="relative z-10 px-[18px] pt-[18px]">
              <div className="flex items-center justify-between border-b border-white/15 pb-[7px]">
                <div className="flex items-center gap-[6px]">
                  <span className="inline-block h-[7px] w-[7px] bg-[#FF4D1C]" />
                  <span className="font-shell-mono text-[7.5px] font-bold tracking-[0.18em] text-[#FF4D1C]">
                    ÂM HỌC ĐIÊU KHẮC GỐM
                  </span>
                </div>
                <span className="font-shell-mono text-[7px] text-[#F7F7F5]/70">01</span>
              </div>

              <div className="mt-[10px] flex items-end justify-between">
                <div
                  className="font-bold leading-[0.86] text-[#F7F7F5]"
                  style={{ fontFamily: project.artisticFontFamily, letterSpacing: '-0.04em', fontSize: '34px' }}
                >
                  KHORA
                </div>
                <div className="text-right font-shell-mono text-[6.5px] leading-tight text-[#D4D7DF]">
                  <div>1.240°C</div>
                  <div className="text-[#FF4D1C]">38HZ–22KHZ</div>
                </div>
              </div>
            </div>

            {/* Bottom Swiss Grid Footer + Authentic KHORA Logo */}
            <div className="relative z-10 px-[18px] pb-[16px]">
              <div className="flex items-center justify-between border-t border-white/15 pt-[10px]">
                <div className="flex items-center gap-[9px]">
                  <ProjectLogo
                    projectId={project.id}
                    inkColor="#F7F7F5"
                    accentColor="#FF4D1C"
                    surfaceColor="#111214"
                    decorative
                    className="h-[32px] w-[32px] shrink-0"
                  />
                  <div>
                    <div className="font-shell-mono text-[7.5px] font-bold tracking-[0.14em] text-[#F7F7F5]">
                      LOA GỐM HI-FI
                    </div>
                    <div className="font-shell-mono mt-[2px] text-[6.8px] text-[#FF4D1C]">
                      SERI 01 · TP.HCM
                    </div>
                  </div>
                </div>
                <span className="font-shell-mono text-[7px] font-bold tracking-[0.14em] text-[#F7F7F5]/65">
                  {project.year}
                </span>
              </div>
            </div>
          </div>
        </div>
      </SignagePhotoStage>
    );
  }

  if (isTramMaySignage) {
    return (
      <SignagePhotoStage
        project={project}
        imagePath={customSignagePath}
        imageAlt={`Ảnh thực tế đèn hộp tròn treo hiên gỗ và áp phích vụ Xuân A2 ${project.brandName}`}
      >
        {/* Left Hanging Circular Opal-Acrylic Lightbox Sign Under Wooden Eaves */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col items-center justify-center rounded-full text-center"
          style={{
            left: '17.6%',
            top: '23.8%',
            width: '18.8%',
            height: '29.2%',
            transform: 'perspective(900px) rotateY(22deg)',
            opacity: 0.94,
          }}
        >
          <ProjectLogo
            projectId={project.id}
            inkColor="#064E3B"
            accentColor="#B91C1C"
            surfaceColor="#F9F8F4"
            decorative
            className="h-[6.8cqw] w-[6.8cqw]"
          />
          <div
            className="mt-[0.75cqw] font-bold leading-none"
            style={{
              fontFamily: project.artisticFontFamily,
              letterSpacing: project.artisticFontTracking,
              fontSize: '2.05cqw',
              color: '#064E3B',
            }}
          >
            {project.brandName}
          </div>
          <div
            className="font-shell-mono mt-[0.45cqw] font-bold"
            style={{ fontSize: '0.6cqw', color: '#B91C1C' }}
          >
            TRÀ Ủ LẠNH · 18H
          </div>
        </div>

        {/* Right Slim Dark Frame Contemporary Neo-Modernist Tea Gallery Poster (Exact inner bounds 773..1026, 105..487) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute overflow-hidden bg-[#F6F4EC] text-[#064E3B]"
          style={{
            left: '773px',
            top: '105px',
            width: '253px',
            height: '382px',
            boxShadow:
              'inset 4px 5px 12px rgba(0, 0, 0, 0.24), inset -2px -2px 8px rgba(0, 0, 0, 0.10)',
          }}
        >
          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden">
            {/* Full-bleed Kyoto/Bảo Lộc Inspired Cold-Brew Carafe & Lacquer Sphere Studio Art */}
            <img
              src="./src/assets/images/poster_tram_may_1796394091362.jpg"
              alt=""
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full scale-[1.02] object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[34%]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(246, 244, 236, 0.88) 0%, rgba(246, 244, 236, 0.45) 68%, transparent 100%)',
              }}
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%]"
              style={{
                background:
                  'linear-gradient(0deg, rgba(246, 244, 236, 0.94) 0%, rgba(246, 244, 236, 0.72) 65%, transparent 100%)',
              }}
            />

            {/* Top Editorial Lockup Over Calm Ivory Space */}
            <div className="relative z-10 px-[16px] pt-[16px]">
              <div className="flex items-center justify-between border-b border-[#064E3B]/18 pb-[7px]">
                <div className="flex items-center gap-[5px]">
                  <span className="inline-block h-[7px] w-[7px] rounded-full bg-[#B91C1C]" />
                  <span className="font-shell-mono text-[7px] font-bold tracking-[0.14em] text-[#B91C1C]">
                    VỤ XUÂN · Ủ LẠNH 18H
                  </span>
                </div>
                <span className="font-shell-mono text-[7px] font-bold text-[#064E3B]">
                  4°C
                </span>
              </div>

              <div className="mt-[10px] flex items-start justify-between">
                <div>
                  <div
                    className="font-bold leading-[0.95] text-[#064E3B]"
                    style={{ fontFamily: project.artisticFontFamily, fontSize: '26px' }}
                  >
                    Lục Trà
                  </div>
                  <div
                    className="font-bold leading-[0.95] text-[#B91C1C]"
                    style={{ fontFamily: project.artisticFontFamily, fontSize: '26px' }}
                  >
                    Hồng Trà
                  </div>
                </div>
              </div>
            </div>

            {/* Asymmetric Vertical Highland Coordinate Rail on Clean Left Plaster Band */}
            <div
              className="font-shell-mono relative z-10 ml-[14px] self-start whitespace-nowrap text-[7.5px] font-bold tracking-[0.2em] text-[#064E3B]/80"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              Ô LONG BẢO LỘC · 1.100M
            </div>

            {/* Bottom Architectural Identity Strip */}
            <div className="relative z-10 px-[16px] pb-[14px]">
              <div className="flex items-center justify-between border-t border-[#064E3B]/22 pt-[9px]">
                <div className="flex items-center gap-[8px]">
                  <ProjectLogo
                    projectId={project.id}
                    inkColor="#064E3B"
                    accentColor="#B91C1C"
                    surfaceColor="#F6F4EC"
                    decorative
                    className="h-[30px] w-[30px] shrink-0"
                  />
                  <div>
                    <div className="font-shell-mono text-[8.5px] font-bold tracking-[0.1em] text-[#064E3B]">
                      TRẠM MÂY
                    </div>
                    <div className="font-shell-mono text-[6.5px] font-semibold text-[#B91C1C]">
                      28 LÝ THƯỜNG KIỆT
                    </div>
                  </div>
                </div>
                <span className="font-shell-mono text-[7px] font-bold text-[#064E3B]/75">
                  {project.year}
                </span>
              </div>
            </div>
          </div>
        </div>
      </SignagePhotoStage>
    );
  }

  if (isKhoi09Signage) {
    return (
      <SignagePhotoStage
        project={project}
        imagePath={customSignagePath}
        imageAlt={`Ảnh thực tế biển bê tông đúc nổi gắn cột sảnh showroom và bản vẽ treo tường A2 ${project.brandName}`}
      >
        {/* Left Concrete Lobby Pillar Plaque (Cleanly Inset Inside the 4 Brass Standoffs) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col justify-between px-[1.4cqw] py-[1.3cqw]"
          style={{
            left: '14.2%',
            top: '37.2%',
            width: '28.0%',
            height: '24.8%',
            mixBlendMode: 'screen',
            opacity: 0.9,
            color: '#F4F4F6',
          }}
        >
          <div className="flex items-center justify-between font-shell-mono" style={{ fontSize: '0.68cqw', color: '#FACC15' }}>
            <span>KIẾN TRÚC &amp; VẬT LIỆU</span>
            <span>2024</span>
          </div>

          <div className="flex items-center justify-center gap-[1.3cqw]">
            <ProjectLogo
              projectId={project.id}
              inkColor="#F4F4F6"
              accentColor="#FACC15"
              surfaceColor="#0D0E10"
              decorative
              className="h-[6.4cqw] w-[6.4cqw] shrink-0"
            />
            <div className="min-w-0">
              <div
                className="font-bold leading-none"
                style={{
                  fontFamily: project.artisticFontFamily,
                  letterSpacing: project.artisticFontTracking,
                  fontSize: '3.05cqw',
                }}
              >
                {project.brandName}
              </div>
              <div className="font-shell-mono mt-[0.4cqw]" style={{ fontSize: '0.66cqw', color: '#FACC15' }}>
                ĐÈN BÊ TÔNG ĐÚC KHUÔN · SHOWROOM
              </div>
            </div>
          </div>

          <div
            className="font-shell-mono flex items-center justify-between border-t pt-[0.55cqw]"
            style={{
              fontSize: '0.64cqw',
              borderColor: 'rgba(244, 244, 246, 0.22)',
            }}
          >
            <span>09 BẠCH ĐẰNG, ĐÀ NẴNG</span>
            <span style={{ color: '#FACC15' }}>K09-A</span>
          </div>
        </div>

        {/* Right Framed Brutalist Architectural Design Exhibition Poster (Exact inner bounds 787..1013, 291..604) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute overflow-hidden bg-[#181A1E] text-[#F4F4F6]"
          style={{
            left: '787px',
            top: '291px',
            width: '226px',
            height: '313px',
            boxShadow:
              'inset 4px 5px 12px rgba(0, 0, 0, 0.36), inset -2px -2px 8px rgba(0, 0, 0, 0.16)',
          }}
        >
          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden">
            {/* Full-bleed Sculptural Concrete & Steel Cantilevered Lamp Photography */}
            <img
              src="./src/assets/images/khoi_poster_modern_1796395003436.jpg"
              alt=""
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full scale-[1.28] object-cover object-[50%_46%]"
            />
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[34%]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(16, 17, 20, 0.94) 0%, rgba(16, 17, 20, 0.48) 68%, transparent 100%)',
              }}
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%]"
              style={{
                background:
                  'linear-gradient(0deg, rgba(16, 17, 20, 0.96) 0%, rgba(16, 17, 20, 0.72) 52%, transparent 100%)',
              }}
            />

            {/* Top Brutalist Technical Header + Unified KHỐI 09 Lockup & Authentic Logo */}
            <div className="relative z-10 px-[14px] pt-[13px]">
              <div className="flex items-center justify-between border-b border-white/20 pb-[6px] font-shell-mono">
                <span className="text-[6.8px] font-bold tracking-[0.14em] text-[#FACC15]">
                  K09-A · 2700K
                </span>
                <span className="text-[6.5px] tracking-[0.1em] text-[#F4F4F6]/75">
                  ĐÀ NẴNG · {project.year}
                </span>
              </div>

              <div className="mt-[11px] flex items-center justify-between gap-[8px]">
                <div
                  className="flex items-baseline gap-[6px] font-extrabold uppercase leading-[1.15]"
                  style={{ fontFamily: project.artisticFontFamily, fontSize: '32px', letterSpacing: '0.02em' }}
                >
                  <span className="text-[#F4F4F6]">KHỐI</span>
                  <span className="text-[#FACC15]">09</span>
                </div>
                <ProjectLogo
                  projectId={project.id}
                  inkColor="#F4F4F6"
                  accentColor="#FACC15"
                  surfaceColor="#181A1E"
                  decorative
                  className="h-[28px] w-[28px] shrink-0"
                />
              </div>
            </div>

            {/* Bottom Architectural Specification Footer Strip */}
            <div className="relative z-10 px-[14px] pb-[12px]">
              <div className="flex items-end justify-between border-t border-white/20 pt-[8px] font-shell-mono">
                <div>
                  <div className="text-[7px] font-bold tracking-[0.12em] text-[#F4F4F6]">
                    ĐÈN BÊ TÔNG ĐÚC KHUÔN
                  </div>
                  <div className="mt-[2px] text-[6.2px] text-[#F4F4F6]/70">
                    09 BẠCH ĐẰNG · KIẾN TRÚC ÁNH SÁNG
                  </div>
                </div>
                <div className="bg-[#FACC15] px-[6px] py-[3px] text-[6.8px] font-extrabold text-[#141518]">
                  CRI 96+
                </div>
              </div>
            </div>
          </div>
        </div>
      </SignagePhotoStage>
    );
  }

  if (isVongAmSignage) {
    return (
      <SignagePhotoStage
        project={project}
        imagePath={customSignagePath}
        imageAlt={`Ảnh thực tế biển hộp neon dịu, bảng lịch diễn mặt tiền nhôm coban và áp phích lụa A2 của hãng đĩa ${project.brandName}`}
      >
        {/* Upper-Left Backlit Opal Acrylic Neon-Halo Lightbox Sign (Biển hộp neon dịu) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col justify-between px-[1.5cqw] py-[1.2cqw]"
          style={{
            left: '26.3%',
            top: '20.0%',
            width: '22.1%',
            height: '14.9%',
            mixBlendMode: 'multiply',
            opacity: 0.94,
            color: '#0E2459',
          }}
        >
          <div className="flex items-center justify-between font-shell-mono font-bold" style={{ fontSize: '0.52cqw', color: '#C62840' }}>
            <span>NHÀ NGHE ĐĨA THAN · HÀ NỘI</span>
            <span>VA-014</span>
          </div>

          <div className="flex items-center justify-center gap-[1.0cqw]">
            <ProjectLogo
              projectId={project.id}
              inkColor="#0E2459"
              accentColor="#C62840"
              surfaceColor="#FFF8F2"
              decorative
              className="h-[4.2cqw] w-[4.2cqw] shrink-0"
            />
            <div className="min-w-0">
              <div
                className="font-bold leading-none"
                style={{
                  fontFamily: project.artisticFontFamily,
                  letterSpacing: project.artisticFontTracking,
                  fontSize: '2.05cqw',
                }}
              >
                {project.brandName}
              </div>
              <div className="font-shell-mono mt-[0.28cqw] font-semibold" style={{ fontSize: '0.56cqw', color: '#C62840' }}>
                {project.collateralSpecs.staffRoleLabel}
              </div>
            </div>
          </div>

          <div className="font-shell-mono flex justify-between border-t pt-[0.35cqw]" style={{ borderColor: 'rgba(14, 36, 89, 0.22)', fontSize: '0.5cqw' }}>
            <span>{project.collateralSpecs.studioAddress}</span>
            <span className="font-bold">33⅓ RPM</span>
          </div>
        </div>

        {/* Lower-Left Deep Cobalt Facade Concert Schedule Board (Bảng lịch diễn mặt tiền) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col justify-between px-[1.35cqw] py-[1.25cqw]"
          style={{
            left: '25.8%',
            top: '46.5%',
            width: '23.1%',
            height: '22.1%',
            color: '#F8FAFC',
          }}
        >
          <div className="flex items-center justify-between border-b pb-[0.45cqw]" style={{ borderColor: 'rgba(248, 250, 252, 0.22)' }}>
            <span className="font-shell-mono font-bold" style={{ fontSize: '0.56cqw', color: '#FF6B7D' }}>
              BẢNG LỊCH DIỄN MẶT TIỀN
            </span>
            <span className="font-shell-mono opacity-85" style={{ fontSize: '0.5cqw' }}>
              THÁNG 04 · {project.year}
            </span>
          </div>

          <div className="my-auto space-y-[0.5cqw] font-shell-mono" style={{ fontSize: '0.56cqw' }}>
            {[
              { date: '18.04', show: 'Đêm thu trực tiếp #14 · Nhà máy cũ', time: '20:00', highlight: true },
              { date: '19.04', show: 'Giới thiệu bản in 180g Vinyl', time: '19:30', highlight: false },
              { date: '20.04', show: 'Phiên nghe toàn tập 33 RPM', time: '17:00', highlight: false },
            ].map((row) => (
              <div
                key={row.date}
                className="flex items-center justify-between border-l-[2.5px] pl-[0.5cqw]"
                style={{ borderColor: row.highlight ? '#FF6B7D' : 'rgba(248, 250, 252, 0.3)' }}
              >
                <div className="flex items-center gap-[0.55cqw] min-w-0">
                  <span className="font-bold shrink-0" style={{ color: row.highlight ? '#FF6B7D' : '#F8FAFC' }}>
                    {row.date}
                  </span>
                  <span className="truncate opacity-90">{row.show}</span>
                </div>
                <span className="shrink-0 pl-[0.4cqw] opacity-80">{row.time}</span>
              </div>
            ))}
          </div>

          <div className="font-shell-mono flex items-center justify-between border-t pt-[0.45cqw]" style={{ borderColor: 'rgba(248, 250, 252, 0.22)', fontSize: '0.5cqw' }}>
            <span style={{ color: '#FF6B7D' }}>ĐẶT VÉ TẠI QUẦY</span>
            <span>500 BẢN GIỚI HẠN</span>
          </div>
        </div>

        {/* Right Brushed-Cobalt Framed Contemporary Kinetic Sound Exhibition Poster (Exact inner bounds 686..956, 233..623) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute overflow-hidden bg-[#0E2459] text-[#F8FAFC]"
          style={{
            left: '686px',
            top: '233px',
            width: '270px',
            height: '390px',
            boxShadow:
              'inset 4px 5px 14px rgba(4, 10, 28, 0.38), inset -2px -2px 8px rgba(4, 10, 28, 0.16)',
          }}
        >
          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden">
            {/* Full-bleed Kinetic Translucent Cobalt & Coral Disc Arcs Studio Photography */}
            <img
              src="./src/assets/images/poster_vong_am_1796394091222.jpg"
              alt=""
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full scale-[1.02] object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[36%]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(9, 21, 54, 0.90) 0%, rgba(9, 21, 54, 0.38) 68%, transparent 100%)',
              }}
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%]"
              style={{
                background:
                  'linear-gradient(0deg, rgba(9, 21, 54, 0.94) 0%, rgba(9, 21, 54, 0.50) 64%, transparent 100%)',
              }}
            />

            {/* Top Contemporary Editorial Sound Header */}
            <div className="relative z-10 px-[18px] pt-[18px]">
              <div className="flex items-center justify-between border-b border-white/20 pb-[7px]">
                <span className="font-shell-mono text-[7.5px] font-bold tracking-[0.18em] text-[#FF6B7D]">
                  33⅓ RPM · VA-014
                </span>
                <span className="font-shell-mono text-[7px] text-[#F8FAFC]/80">
                  HÀ NỘI
                </span>
              </div>

              <div className="mt-[10px]">
                <div
                  className="font-bold leading-[0.88] text-[#F8FAFC]"
                  style={{ fontFamily: project.artisticFontFamily, fontSize: '34px' }}
                >
                  VỌNG
                </div>
                <div
                  className="ml-[36px] font-bold leading-[0.9] text-[#FF6B7D]"
                  style={{ fontFamily: project.artisticFontFamily, fontSize: '34px' }}
                >
                  ÂM
                </div>
              </div>
            </div>

            {/* Bottom Exhibition Schedule Strip & Authentic Vọng Âm Logo */}
            <div className="relative z-10 px-[18px] pb-[16px]">
              <div className="flex items-center justify-between border-t border-white/20 pt-[10px]">
                <div className="flex items-center gap-[9px]">
                  <ProjectLogo
                    projectId={project.id}
                    inkColor="#F8FAFC"
                    accentColor="#FF6B7D"
                    surfaceColor="#0E2459"
                    decorative
                    className="h-[34px] w-[34px] shrink-0"
                  />
                  <div>
                    <div className="font-shell-mono text-[7.5px] font-bold tracking-[0.12em] text-[#F8FAFC]">
                      500 BẢN 180G VINYL
                    </div>
                    <div className="font-shell-mono mt-[2px] text-[6.8px] text-[#FF6B7D]">
                      NHÀ MÁY CŨ · THU TRỰC TIẾP
                    </div>
                  </div>
                </div>
                <div className="bg-[#FF6B7D] px-[7px] py-[4px] font-shell-mono text-[7.5px] font-extrabold text-[#0E2459]">
                  18.04
                </div>
              </div>
            </div>

            {/* Overhead sconce spotlight glow matching the fixture above the frame */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 0%, rgba(255, 224, 178, 0.22) 0%, transparent 62%)',
              }}
            />
          </div>
        </div>
      </SignagePhotoStage>
    );
  }

  if (isSkycampingSignage) {
    return (
      <SignagePhotoStage
        project={project}
        imagePath={customSignagePath}
        imageAlt={`Ảnh thực tế biển cột chỉ dẫn cung đường Mộc Châu và áp phích in ảnh nghệ thuật sảnh đón khách ${project.brandName}`}
      >
        {/* Left Vertical Deep-Pine Powder-Coated Aluminum Trailhead Monolith (x=223..396, y=190..815) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col justify-between bg-[#0F3931]/94 px-[15px] py-[22px] text-[#ECF4F6]"
          style={{
            left: '223px',
            top: '190px',
            width: '173px',
            height: '625px',
            boxShadow: 'inset 2px 0 8px rgba(0, 0, 0, 0.18), inset -2px 0 10px rgba(125, 211, 252, 0.08)',
          }}
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#ECF4F6]/20 pb-[8px]">
              <span className="font-shell-mono text-[7.5px] font-bold tracking-[0.14em] text-[#7DD3FC]">
                TRAILHEAD 01
              </span>
              <span className="font-shell-mono text-[7.5px] opacity-85">1.450M</span>
            </div>

            <div className="mt-[14px] flex flex-col items-center text-center">
              <ProjectLogo
                projectId={project.id}
                inkColor="#ECF4F6"
                accentColor="#7DD3FC"
                surfaceColor="#0F3931"
                decorative
                className="h-[52px] w-[52px]"
              />
              <div
                className="mt-[9px] font-bold leading-tight tracking-tight"
                style={{ fontFamily: project.artisticFontFamily, fontSize: '16px' }}
              >
                SKYCAMPING
              </div>
              <div className="font-shell-mono text-[7.5px] font-semibold tracking-[0.22em] text-[#7DD3FC]">
                ADVENTURE
              </div>
            </div>

            {/* Real Mộc Châu Glamping Photography Window inside Monolith */}
            <div className="relative mt-[14px] h-[112px] w-full overflow-hidden rounded-[6px] border border-[#7DD3FC]/35">
              <img
                src="./src/assets/images/skycamping_banner_mocchau_1796496194146.jpg"
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-[44%]"
                style={{
                  background: 'linear-gradient(0deg, rgba(15, 57, 49, 0.88) 0%, transparent 100%)',
                }}
              />
              <div className="font-shell-mono absolute bottom-[5px] left-[7px] right-[7px] flex items-center justify-between text-[6.8px] font-bold text-[#ECF4F6]">
                <span className="text-[#7DD3FC]">MỘC CHÂU</span>
                <span>20°50&apos;N</span>
              </div>
            </div>
          </div>

          <div className="space-y-[12px] border-y border-[#ECF4F6]/18 py-[15px] font-shell-mono text-[8px]">
            <div>
              <div className="text-[#7DD3FC]">↗ ĐỈNH PHA LUÔNG</div>
              <div className="mt-[2px] text-[9.5px] font-bold">2.000M · CUNG TREK</div>
            </div>
            <div>
              <div className="text-[#7DD3FC]">↑ RỪNG THÔNG BẢN ÁNG</div>
              <div className="mt-[2px] text-[9.5px] font-bold">850M · KHU LỀU A–C</div>
            </div>
            <div>
              <div className="text-[#7DD3FC]">↙ ĐỒI CHÈ &amp; ĐÀI MÂY</div>
              <div className="mt-[2px] text-[9.5px] font-bold">420M · 05:30 AM</div>
            </div>
          </div>

          <div className="flex items-center justify-between font-shell-mono text-[7.2px] opacity-85">
            <span>MỘC CHÂU · SƠN LA</span>
            <span className="font-bold text-[#7DD3FC]">SCP · 2026</span>
          </div>
        </div>

        {/* Right Brushed-Aluminum Framed Lodge Editorial Photography Poster (x=759..1046, y=200..614) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute overflow-hidden bg-[#0B222A]"
          style={{
            left: '759px',
            top: '200px',
            width: '287px',
            height: '414px',
            boxShadow:
              'inset 3px 4px 12px rgba(6, 20, 26, 0.36), inset -2px -2px 8px rgba(6, 20, 26, 0.14)',
          }}
        >
          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden">
            {/* Full-bleed Mộc Châu Sea of Clouds & Tea Hills Real Photography */}
            <img
              src="./src/assets/images/skycamping_poster_mocchau_1796496194614.jpg"
              alt=""
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full scale-[1.02] object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[44%]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(11, 34, 42, 0.88) 0%, rgba(11, 34, 42, 0.44) 62%, transparent 100%)',
              }}
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%]"
              style={{
                background:
                  'linear-gradient(0deg, rgba(11, 34, 42, 0.94) 0%, rgba(11, 34, 42, 0.54) 64%, transparent 100%)',
              }}
            />

            {/* Top Contemporary Studio Travel Editorial Header */}
            <div className="relative z-10 px-[20px] pt-[20px] text-[#F8FCFE]">
              <div className="flex items-center justify-between border-b border-white/25 pb-[7px] font-shell-mono text-[7.5px]">
                <span className="font-bold tracking-[0.14em] text-[#7DD3FC]">
                  MỘC CHÂU · 20°50&apos;N 104°38&apos;E
                </span>
                <span className="font-bold opacity-85">01</span>
              </div>

              <div className="mt-[12px]">
                <div
                  className="font-bold leading-[0.94] tracking-tight"
                  style={{ fontFamily: project.artisticFontFamily, fontSize: '28px' }}
                >
                  SKYCAMPING
                </div>
                <div className="font-shell-mono mt-[4px] flex items-center justify-between">
                  <span className="text-[10.5px] font-bold tracking-[0.24em] text-[#7DD3FC]">
                    ADVENTURE
                  </span>
                  <span className="text-[7.5px] font-semibold text-white/80">
                    1.450M · SƠN LA
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Photo-Editorial Crest Strip */}
            <div className="relative z-10 px-[20px] pb-[18px] text-[#F8FCFE]">
              <p className="mb-[10px] text-[10px] font-medium leading-snug text-[#E0F2FE]/95">
                {project.collateralSpecs.posterHeadline}
              </p>

              <div className="flex items-center justify-between border-t border-white/25 pt-[10px]">
                <div className="flex items-center gap-[9px]">
                  <ProjectLogo
                    projectId={project.id}
                    inkColor="#F8FCFE"
                    accentColor="#7DD3FC"
                    surfaceColor="#0B222A"
                    decorative
                    className="h-[32px] w-[32px] shrink-0"
                  />
                  <div className="font-shell-mono leading-tight">
                    <div className="text-[7.5px] font-bold tracking-[0.12em] text-[#F8FCFE]">
                      BẢN ÁNG · PHA LUÔNG
                    </div>
                    <div className="mt-[2px] text-[6.8px] text-[#7DD3FC]">
                      MÙA SĂN MÂY 2026
                    </div>
                  </div>
                </div>
                <span className="bg-[#0369A1] px-[8px] py-[4px] font-shell-mono text-[8px] font-extrabold tracking-[0.12em] text-[#F8FCFE]">
                  SCP
                </span>
              </div>
            </div>

            {/* Subtle Daylight Glaze Across Glass Frame */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(125deg, rgba(255, 255, 255, 0.12) 0%, transparent 48%, rgba(11, 34, 42, 0.08) 100%)',
              }}
            />
          </div>
        </div>
      </SignagePhotoStage>
    );
  }

  return (
    <RealPhotoFrame
      project={project}
      imagePath={REAL_MOCKUP_PHOTOS.signagePoster}
      imageAlt={`Ảnh thực tế biển hiệu kiến trúc gắn tường và khung áp phích triển lãm ${project.brandName}`}
      imageClassName={photoFilterClass}
    >
      {/* Left Brushed-Metal Wall Signboard (inside 4 corner standoffs) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute flex flex-col justify-between px-[3.2cqw] py-[2.8cqw]"
        style={{
          left: '8.6%',
          top: '31.4%',
          width: '39.0%',
          height: '30.5%',
          mixBlendMode: 'multiply',
          opacity: 0.92,
        }}
      >
        <div className="font-shell-mono text-center" style={{ fontSize: '0.76cqw', color: colors.printAccent }}>
          {project.categoryLabel} · {project.year}
        </div>

        <div className="flex items-center justify-center gap-[1.8cqw]">
          <ProjectLogo
            projectId={project.id}
            inkColor={colors.printInk}
            accentColor={colors.printAccent}
            surfaceColor={colors.lightMaterialBase}
            decorative
            className="h-[8.2cqw] w-[8.2cqw] shrink-0"
          />
          <div className="min-w-0">
            <div
              className="font-bold leading-none"
              style={{
                fontFamily: project.artisticFontFamily,
                fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                letterSpacing: project.artisticFontTracking,
                fontSize: '3.1cqw',
                color: colors.printInk,
              }}
            >
              {project.brandName}
            </div>
            <div className="mt-[0.6cqw] leading-snug" style={{ fontSize: '0.86cqw', color: colors.printInk, opacity: 0.85 }}>
              {project.collateralSpecs.staffRoleLabel}
            </div>
          </div>
        </div>

        <div
          className="font-shell-mono border-t pt-[0.7cqw] text-center"
          style={{
            fontSize: '0.76cqw',
            color: colors.printInk,
            borderColor: 'rgba(20, 21, 24, 0.2)',
          }}
        >
          {project.collateralSpecs.studioAddress}
        </div>
      </div>

      {/* Right Framed A2 Matte Exhibition Poster — distinct graphic layout per brand pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute flex flex-col justify-between p-[2.1cqw]"
        style={{
          left: '64.6%',
          top: '24.6%',
          width: '21.6%',
          height: '40.8%',
          mixBlendMode: 'multiply',
          opacity: 0.92,
          color: colors.printInk,
        }}
      >
        {pattern === 'swiss-grid' ? (
          <div className="grid h-full grid-cols-3 grid-rows-4 border" style={{ borderColor: colors.printInk }}>
            <div className="flex items-center justify-center border-b border-r p-[0.5cqw]" style={{ borderColor: colors.printInk }}>
              <ProjectLogo
                projectId={project.id}
                inkColor={colors.printInk}
                accentColor={colors.printAccent}
                surfaceColor={colors.lightMaterialBase}
                decorative
                className="h-[3.8cqw] w-[3.8cqw]"
              />
            </div>
            <div className="col-span-2 flex items-center border-b px-[0.7cqw] font-shell-mono font-bold" style={{ borderColor: colors.printInk, fontSize: '0.72cqw' }}>
              VA-014 · A2
            </div>
            <div className="col-span-3 row-span-2 flex items-center border-b px-[0.8cqw]" style={{ borderColor: colors.printInk }}>
              <span className="font-bold leading-[1.08]" style={{ fontFamily: project.artisticFontFamily, fontSize: '1.75cqw' }}>
                {project.collateralSpecs.posterHeadline}
              </span>
            </div>
            <div className="border-r" style={{ borderColor: colors.printInk, backgroundColor: colors.printAccent }} />
            <div className="col-span-2 flex items-center justify-end px-[0.8cqw] font-shell-mono font-bold" style={{ fontSize: '0.74cqw' }}>
              {project.brandName}
            </div>
          </div>
        ) : pattern === 'apothecary-seal' ? (
          <div className="flex h-full flex-col items-center justify-between border p-[1.3cqw] text-center" style={{ borderColor: colors.printAccent }}>
            <span className="font-shell-mono" style={{ fontSize: '0.72cqw', color: colors.printAccent }}>
              ĐÀ LẠT · A2
            </span>
            <ProjectLogo
              projectId={project.id}
              inkColor={colors.printInk}
              accentColor={colors.printAccent}
              surfaceColor={colors.lightMaterialBase}
              decorative
              className="h-[5.4cqw] w-[5.4cqw]"
            />
            <div
              className="font-bold leading-[1.12]"
              style={{ fontFamily: project.artisticFontFamily, fontStyle: 'italic', fontSize: '1.75cqw' }}
            >
              {project.collateralSpecs.posterHeadline}
            </div>
            <span className="font-shell-mono font-bold" style={{ fontSize: '0.74cqw' }}>
              {project.brandName}
            </span>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between">
              <ProjectLogo
                projectId={project.id}
                inkColor={colors.printInk}
                accentColor={colors.printAccent}
                surfaceColor={colors.lightMaterialBase}
                decorative
                className="h-[4.8cqw] w-[4.8cqw]"
              />
              <span className="font-shell-mono" style={{ fontSize: '0.76cqw', color: colors.printAccent }}>
                A2 · {project.year}
              </span>
            </div>

            <div
              className="font-bold leading-[1.12]"
              style={{
                fontFamily: project.artisticFontFamily,
                fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                fontSize: '1.85cqw',
              }}
            >
              {project.collateralSpecs.posterHeadline}
            </div>

            <div className="flex items-center justify-between border-t pt-[0.8cqw]" style={{ borderColor: 'rgba(20, 21, 24, 0.2)' }}>
              <div className="flex items-center gap-[0.35cqw]">
                {project.swatches.map((swatch) => (
                  <span
                    key={swatch.hex}
                    className="inline-block h-[1cqw] w-[1.8cqw] border"
                    style={{
                      backgroundColor: swatch.hex,
                      borderColor: 'rgba(20, 21, 24, 0.28)',
                    }}
                  />
                ))}
              </div>
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.76cqw' }}>
                {project.brandName}
              </span>
            </div>
          </>
        )}
      </div>
    </RealPhotoFrame>
  );
}
