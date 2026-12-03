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
              className="pointer-events-none absolute flex flex-col items-center justify-between px-[1.0cqw] py-[1.4cqw] text-center"
              style={{
                left: '64.6%',
                top: '41.2%',
                width: '17.2%',
                height: '33.6%',
                mixBlendMode: 'multiply',
                opacity: 0.92,
              }}
            >
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.52cqw', color: '#B91C1C' }}>
                GIỮ NHIỆT · 4°C
              </span>

              <div className="flex flex-col items-center">
                <ProjectLogo
                  projectId={project.id}
                  inkColor="#064E3B"
                  accentColor="#B91C1C"
                  surfaceColor="#EFEADF"
                  decorative
                  className="h-[6.4cqw] w-[6.4cqw]"
                />
                <div
                  className="mt-[0.85cqw] font-bold leading-none"
                  style={{
                    fontFamily: project.artisticFontFamily,
                    letterSpacing: project.artisticFontTracking,
                    fontSize: '1.95cqw',
                    color: '#064E3B',
                  }}
                >
                  {project.brandName}
                </div>
              </div>

              <div
                className="font-shell-mono w-full border-t pt-[0.5cqw] font-semibold leading-tight"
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
        ) : (
          <>
            {/* T-Shirt Left-Chest Embroidery Lockup */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute flex items-center gap-[0.75cqw]"
              style={{
                left: isKhoraCharcoal ? '28.2%' : isVongAmApparel ? '32.6%' : '34.5%',
                top: isKhoraCharcoal ? '36.8%' : isVongAmApparel ? '33.5%' : '33.6%',
                width: isKhoraCharcoal ? '14.5%' : isVongAmApparel ? '12.5%' : '13.5%',
                height: isKhoraCharcoal ? '7.5%' : '6.5%',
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
                className={isVongAmApparel ? 'h-[2.8cqw] w-[2.8cqw] shrink-0' : 'h-[3.1cqw] w-[3.1cqw] shrink-0'}
              />
              <div className="min-w-0 leading-none">
                <div
                  className="font-bold truncate"
                  style={{
                    fontFamily: project.artisticFontFamily,
                    fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                    letterSpacing: isKhoraCharcoal ? project.artisticFontTracking : undefined,
                    fontSize: isKhoraCharcoal ? '1.18cqw' : isVongAmApparel ? '1.1cqw' : '1.22cqw',
                    color: isKhoraCharcoal ? '#F7F7F5' : isVongAmApparel ? '#F8FAFC' : colors.printInk,
                  }}
                >
                  {project.brandName}
                </div>
                <div
                  className="font-shell-mono mt-[0.25cqw] truncate font-semibold"
                  style={{
                    fontSize: isKhoraCharcoal ? '0.6cqw' : isVongAmApparel ? '0.56cqw' : '0.62cqw',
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

  const vuonSuongPosterMatrix = useMemo(
    () =>
      computePosterHomographyMatrix3d(380, 580, [
        [118, 128],
        [488, 162],
        [488, 728],
        [118, 752],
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
        {/* Left Slim Brushed-Brass Framed A2 Botanical Herbarium Plate Poster (Exact 4-Corner Homography) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 overflow-hidden bg-[#EFE8D8] p-[16px]"
          style={{
            width: '380px',
            height: '580px',
            transformOrigin: '0 0',
            transform: vuonSuongPosterMatrix,
            color: '#13261B',
            boxShadow:
              'inset 5px 6px 14px rgba(19, 26, 18, 0.22), inset -3px -3px 10px rgba(19, 26, 18, 0.10)',
          }}
        >
          <div className="relative flex h-full flex-col justify-between overflow-hidden border border-[#A8823A] p-[18px]">
            {/* Inner botanical hairline frame with corner notches */}
            <div
              className="pointer-events-none absolute inset-[6px] border"
              style={{ borderColor: 'rgba(19, 38, 27, 0.18)' }}
            />

            {/* Top Apothecary Archive Header */}
            <div className="relative z-10 flex items-start justify-between border-b pb-[10px]" style={{ borderColor: 'rgba(19, 38, 27, 0.20)' }}>
              <div className="text-left">
                <div className="font-shell-mono text-[8px] font-bold tracking-[0.16em] text-[#7D5C1B]">
                  MẪU THỰC VẬT № 14 · ĐÀ LẠT
                </div>
                <div className="font-shell-mono mt-[2px] text-[7.5px] italic text-[#314A3B]">
                  Pinus kesiya · 1.500m cao nguyên
                </div>
              </div>
              <div className="font-shell-mono border border-[#A8823A] px-[7px] py-[3px] text-[7.5px] font-bold text-[#7D5C1B]">
                50ML EDP
              </div>
            </div>

            {/* Central Bespoke Botanical Etching SVG (Pine Needles, Cedar Cone, Dewdrop Rings & Flacon) */}
            <div className="relative z-10 my-[6px] flex flex-1 items-center justify-center">
              {/* Vertical Latin Specimen Coordinate Rail */}
              <div
                className="font-shell-mono absolute left-[-4px] top-1/2 -translate-y-1/2 -rotate-90 origin-center whitespace-nowrap text-[7px] tracking-[0.22em] text-[#7D5C1B]/80"
              >
                11°56&apos;25&quot;N · CHƯNG CẤT HƠI NƯỚC
              </div>

              <svg viewBox="0 0 260 320" className="h-[305px] w-[245px]" aria-hidden="true">
                {/* Delicate botanical specimen hairline rectangle & misty halo */}
                <rect
                  x="38"
                  y="14"
                  width="184"
                  height="252"
                  fill="rgba(217, 179, 108, 0.07)"
                  stroke="rgba(168, 130, 58, 0.55)"
                  strokeWidth="1"
                  strokeDasharray="4 3"
                />
                <circle cx="130" cy="118" r="56" fill="none" stroke="rgba(19, 38, 27, 0.16)" strokeWidth="0.9" strokeDasharray="3 3" />

                {/* Minimalist apothecary glass flacon outline behind botanical branch */}
                <rect x="115" y="132" width="30" height="18" rx="2" fill="none" stroke="#8C671F" strokeWidth="1.4" />
                <path
                  d="M 106 150 L 154 150 L 166 168 L 166 254 C 166 260 161 264 155 264 L 105 264 C 99 264 94 260 94 254 L 94 168 Z"
                  fill="rgba(245, 241, 232, 0.72)"
                  stroke="#13261B"
                  strokeWidth="1.6"
                />
                <rect x="108" y="188" width="44" height="46" fill="none" stroke="#A8823A" strokeWidth="1" />

                {/* Curved Pinus kesiya pine twig & 3-needle clusters */}
                <path
                  d="M 68 242 C 92 204, 118 164, 168 74"
                  fill="none"
                  stroke="#13261B"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {/* Needle clusters */}
                <g stroke="#13261B" strokeWidth="1.25" strokeLinecap="round">
                  <line x1="168" y1="74" x2="140" y2="28" />
                  <line x1="168" y1="74" x2="176" y2="24" />
                  <line x1="168" y1="74" x2="208" y2="42" />
                  <line x1="145" y1="112" x2="104" y2="70" />
                  <line x1="145" y1="112" x2="118" y2="56" />
                  <line x1="145" y1="112" x2="196" y2="82" />
                  <line x1="120" y1="154" x2="72" y2="122" />
                  <line x1="120" y1="154" x2="80" y2="104" />
                  <line x1="120" y1="154" x2="178" y2="132" />
                </g>

                {/* Engraved cedar pine cone */}
                <g transform="translate(152,138) rotate(22)">
                  <ellipse cx="0" cy="0" rx="13" ry="19" fill="#EFE8D8" stroke="#13261B" strokeWidth="1.5" />
                  <path d="M -9 -8 Q 0 -2 9 -8 M -11 0 Q 0 6 11 0 M -9 8 Q 0 13 9 8" fill="none" stroke="#8C671F" strokeWidth="1.2" />
                </g>

                {/* Morning dewdrop suspended from lower needle */}
                <path
                  d="M 86 196 C 86 196 93 207 93 212 A 7 7 0 1 1 79 212 C 79 207 86 196 86 196 Z"
                  fill="rgba(19, 38, 27, 0.14)"
                  stroke="#13261B"
                  strokeWidth="1.3"
                />
              </svg>

              {/* Overlapping Expressive Italic Brand Title Across Lower Stem */}
              <div className="pointer-events-none absolute inset-x-0 bottom-[8px] text-center">
                <div
                  className="font-bold italic leading-none text-[#13261B]"
                  style={{
                    fontFamily: project.artisticFontFamily,
                    fontSize: '42px',
                    textShadow: '0 2px 10px rgba(239, 232, 216, 0.95)',
                  }}
                >
                  Vườn Sương
                </div>
                <div className="font-shell-mono mt-[4px] text-[8.5px] font-semibold tracking-[0.14em] text-[#7D5C1B]">
                  THÔNG BA LÁ · RÊU ĐÁ · SƯƠNG SỚM
                </div>
              </div>
            </div>

            {/* Bottom Exact Brand Crest & Atelier Footer */}
            <div
              className="relative z-10 flex items-center justify-between border-t pt-[10px]"
              style={{ borderColor: 'rgba(19, 38, 27, 0.22)' }}
            >
              <ProjectLogo
                projectId={project.id}
                inkColor="#13261B"
                accentColor="#8C671F"
                surfaceColor="#EFE8D8"
                decorative
                className="h-[40px] w-[40px]"
              />
              <div className="text-right">
                <div className="font-shell-mono text-[8.5px] font-bold text-[#13261B]">
                  CHƯNG CẤT THỦ CÔNG ĐÀ LẠT
                </div>
                <div className="font-shell-mono text-[7.5px] text-[#7D5C1B]">
                  14 TRẦN HƯNG ĐẠO · {project.year}
                </div>
              </div>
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
        {/* Left Sunlit Brushed-Brass Framed A2 Tây Nguyên Woodcut & Thổ Cẩm Cacao Poster (Exact inner bounds 227..451, 200..535) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute overflow-hidden bg-[#2A150F] text-[#FDF6EE]"
          style={{
            left: '227px',
            top: '200px',
            width: '224px',
            height: '335px',
            boxShadow:
              'inset 4px 5px 12px rgba(18, 9, 5, 0.30), inset -2px -2px 8px rgba(18, 9, 5, 0.14)',
          }}
        >
          <div className="relative flex h-full w-full flex-col justify-between">
            {/* Top Terracotta Brocade Woven Pattern Band */}
            <div className="bg-[#C24123] px-[10px] py-[7px]">
              <svg viewBox="0 0 204 12" className="h-[10px] w-full" aria-hidden="true">
                {[12, 36, 60, 84, 108, 132, 156, 180, 196].map((cx, i) => (
                  <polygon
                    key={cx}
                    points={`${cx},1 ${cx + 6},6 ${cx},11 ${cx - 6},6`}
                    fill={i % 2 === 0 ? '#FDF6EE' : '#2A150F'}
                  />
                ))}
              </svg>
            </div>

            {/* Bold Carved Headline & Oversized 75% Percentage */}
            <div className="flex items-end justify-between px-[14px] pt-[10px]">
              <div>
                <div className="font-shell-mono text-[7px] font-bold tracking-[0.14em] text-[#F47C5B]">
                  BAZAN ĐẮK LẮK · 600M
                </div>
                <div
                  className="mt-[2px] font-bold leading-[0.95] text-[#FDF6EE]"
                  style={{ fontFamily: project.artisticFontFamily, fontSize: '26px' }}
                >
                  ĐẤT ĐỎ
                </div>
              </div>
              <div
                className="font-bold leading-none text-[#F47C5B]"
                style={{ fontFamily: project.artisticFontFamily, fontSize: '28px' }}
              >
                75%
              </div>
            </div>

            {/* Center Woodcut Cacao Pod & Scored Bar Illustration on Warm Cream (Non-diamond frame to preserve Đất Đỏ logo identity) */}
            <div className="relative mx-[14px] my-[6px] flex flex-1 items-center justify-center border-2 border-[#C24123] bg-[#FAF0E2] px-[10px]">
              <svg viewBox="0 0 180 140" className="h-[132px] w-[172px]" aria-hidden="true">
                {/* Carved botanical print corner ticks */}
                <rect x="8" y="8" width="164" height="124" fill="none" stroke="#2A150F" strokeWidth="1" strokeDasharray="3 2" />
                {/* Woodcut split cacao pod silhouette */}
                <path
                  d="M 42 74 C 44 42, 82 28, 126 52 C 142 61, 144 84, 126 94 C 82 118, 44 104, 42 74 Z"
                  fill="#2A150F"
                />
                {/* Inner carved pulp cavity */}
                <path
                  d="M 55 74 C 58 53, 86 42, 118 60 C 128 66, 128 80, 118 86 C 86 104, 58 93, 55 74 Z"
                  fill="#FAF0E2"
                />
                {/* Clustered woodcut cacao beans inside pod */}
                {[
                  [74, 66],
                  [89, 63],
                  [104, 67],
                  [74, 81],
                  [90, 84],
                  [105, 80],
                ].map(([bx, by], idx) => (
                  <ellipse
                    key={idx}
                    cx={bx}
                    cy={by}
                    rx="6"
                    ry="4.4"
                    fill="#C24123"
                    stroke="#2A150F"
                    strokeWidth="1"
                  />
                ))}
                {/* Cacao branch leaf */}
                <path
                  d="M 34 52 C 20 36, 36 20, 54 34 C 48 44, 40 50, 34 52 Z"
                  fill="#C24123"
                />
                {/* Scored artisan chocolate bar squares bottom-right */}
                <g transform="translate(122,86)">
                  <rect x="0" y="0" width="38" height="28" fill="#2A150F" stroke="#FAF0E2" strokeWidth="1" />
                  <line x1="19" y1="2" x2="19" y2="26" stroke="#C24123" strokeWidth="1.2" />
                  <line x1="2" y1="14" x2="36" y2="14" stroke="#C24123" strokeWidth="1.2" />
                </g>
              </svg>
            </div>

            {/* Bottom Brocade Terroir Footer with Exact Đất Đỏ Logo */}
            <div className="px-[14px] pb-[10px]">
              <div className="flex items-center justify-between">
                <ProjectLogo
                  projectId={project.id}
                  inkColor="#FDF6EE"
                  accentColor="#F47C5B"
                  surfaceColor="#2A150F"
                  decorative
                  className="h-[34px] w-[34px]"
                />
                <div className="text-right">
                  <div className="font-shell-mono text-[8px] font-bold text-[#F47C5B]">
                    LÊN MEN THÙNG GỖ SAO 6 NGÀY
                  </div>
                  <div className="font-shell-mono text-[7px] text-[#E5CFC3]">
                    SÔ-CÔ-LA ĐƠN VÙNG TÂY NGUYÊN
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom stepped terracotta rule */}
            <div className="h-[6px] w-full bg-[#C24123]" />

            {/* Natural diagonal sunlight beam matching the sunlit plaster wall */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(132deg, rgba(0,0,0,0.08) 0%, transparent 48%, rgba(255,240,210,0.16) 72%, rgba(0,0,0,0.08) 100%)',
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

        {/* Right Framed Bauhaus Acoustic Soundwave Constructivism Poster (Exact inner bounds 775..1028, 229..589) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute overflow-hidden bg-[#111214] text-[#F7F7F5]"
          style={{
            left: '775px',
            top: '229px',
            width: '253px',
            height: '360px',
            boxShadow:
              'inset 4px 5px 12px rgba(0, 0, 0, 0.34), inset -2px -2px 8px rgba(0, 0, 0, 0.16)',
          }}
        >
          <div className="relative flex h-full w-full items-stretch">
            {/* Left Narrow Vertical Orange Technical Ruler Strip */}
            <div className="flex w-[34px] shrink-0 flex-col items-center justify-between bg-[#FF4D1C] py-[14px] text-[#111214]">
              <span className="font-shell-mono text-[8px] font-extrabold">01</span>
              <span
                className="font-shell-mono whitespace-nowrap text-[8px] font-extrabold tracking-[0.2em]"
                style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
              >
                1.240°C · 38HZ–22KHZ
              </span>
              <div className="flex flex-col gap-[3px]">
                {[12, 8, 12, 6, 12].map((w, idx) => (
                  <span key={idx} className="h-[1.5px] bg-[#111214]" style={{ width: `${w}px` }} />
                ))}
              </div>
            </div>

            {/* Right Asymmetric Matte Charcoal Graphic Field */}
            <div className="relative flex flex-1 flex-col justify-between overflow-hidden p-[16px]">
              {/* Massive Cropped Geometric Header */}
              <div>
                <div className="font-shell-mono text-[8px] font-bold tracking-[0.14em] text-[#FF4D1C]">
                  ÂM HỌC ĐIÊU KHẮC GỐM
                </div>
                <div
                  className="mt-[4px] font-bold leading-[0.88] text-[#F7F7F5]"
                  style={{ fontFamily: project.artisticFontFamily, letterSpacing: '-0.04em', fontSize: '42px' }}
                >
                  KHORA
                </div>
              </div>

              {/* Center Sculptural Monolithic Ceramic Speaker Wireframe & Acoustic Waves (Clearly an object illustration, preserving KHORA's authentic logo) */}
              <div className="relative my-[6px] flex flex-1 items-center justify-center">
                <svg viewBox="0 0 180 180" className="h-[176px] w-[176px]" aria-hidden="true">
                  {/* Horizontal acoustic soundwave arcs radiating from speaker face */}
                  {[16, 44, 72, 100, 128, 156].map((y, idx) => (
                    <line
                      key={y}
                      x1="6"
                      y1={y}
                      x2="174"
                      y2={y}
                      stroke={idx === 2 || idx === 3 ? 'rgba(255,77,28,0.28)' : 'rgba(247,247,245,0.12)'}
                      strokeWidth="0.9"
                      strokeDasharray={idx % 2 === 0 ? '4 4' : undefined}
                    />
                  ))}
                  {/* Sculpted chamfered monolithic ceramic speaker body (3D elevation) */}
                  <polygon
                    points="54,22 126,22 138,36 138,144 126,158 54,158 42,144 42,36"
                    fill="#18191C"
                    stroke="#F7F7F5"
                    strokeWidth="2"
                  />
                  {/* Side bevel shading */}
                  <polygon
                    points="126,22 138,36 138,144 126,158"
                    fill="rgba(255, 77, 28, 0.16)"
                  />
                  {/* Upper silk-dome tweeter recess */}
                  <circle cx="90" cy="54" r="14" fill="#111214" stroke="#FF4D1C" strokeWidth="1.8" />
                  <circle cx="90" cy="54" r="4.5" fill="#FF4D1C" />
                  {/* Lower sculpted ceramic woofer cone */}
                  <circle cx="90" cy="112" r="28" fill="#111214" stroke="#F7F7F5" strokeWidth="1.6" />
                  <circle cx="90" cy="112" r="18" fill="none" stroke="rgba(247,247,245,0.45)" strokeWidth="1" />
                  <circle cx="90" cy="112" r="8" fill="#FF4D1C" />
                </svg>
              </div>

              {/* Bottom Frequency Spectrum Bar & Exact Brand Logo */}
              <div className="flex items-end justify-between border-t border-white/15 pt-[10px]">
                <div>
                  <div className="flex items-end gap-[2.5px]">
                    {[8, 14, 10, 18, 22, 12, 16, 9].map((h, idx) => (
                      <span
                        key={idx}
                        style={{
                          width: '3px',
                          height: `${h}px`,
                          backgroundColor: idx === 4 ? '#FF4D1C' : 'rgba(247,247,245,0.55)',
                        }}
                      />
                    ))}
                  </div>
                  <div className="font-shell-mono mt-[4px] text-[7.5px] font-bold text-[#D4D7DF]">
                    LOA GỐM HI-FI · SERI 01
                  </div>
                </div>
                <ProjectLogo
                  projectId={project.id}
                  inkColor="#F7F7F5"
                  accentColor="#FF4D1C"
                  surfaceColor="#111214"
                  decorative
                  className="h-[36px] w-[36px]"
                />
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

        {/* Right Slim Dark Frame Tea-House S-Curve Contour Wave & Hanko Seal Poster (Exact inner bounds 775..1024, 107..485) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute overflow-hidden bg-[#F6F4EC]"
          style={{
            left: '775px',
            top: '107px',
            width: '249px',
            height: '378px',
            boxShadow:
              'inset 4px 5px 12px rgba(0, 0, 0, 0.22), inset -2px -2px 8px rgba(0, 0, 0, 0.08)',
          }}
        >
          <div className="relative h-full w-full overflow-hidden">
            {/* Full-poster SVG split sky/mountain wave & tall cold-brew bottle silhouette */}
            <svg viewBox="0 0 249 378" className="absolute inset-0 h-full w-full" aria-hidden="true">
              {/* Upper Warm Rice Ivory Sky */}
              <rect x="0" y="0" width="249" height="378" fill="#F6F4EC" />
              {/* Lower Deep Emerald S-Curve Highland Ridge */}
              <path
                d="M 0 182 C 58 148, 128 228, 249 166 L 249 378 L 0 378 Z"
                fill="#064E3B"
              />
              {/* Mist contour lines above & across the ridge */}
              <path
                d="M 0 162 C 62 128, 134 206, 249 144"
                fill="none"
                stroke="#064E3B"
                strokeWidth="1.2"
                strokeOpacity="0.45"
              />
              <path
                d="M 0 206 C 68 176, 136 248, 249 192"
                fill="none"
                stroke="#A7F3D0"
                strokeWidth="1.1"
                strokeOpacity="0.4"
              />
              {/* Large Vermilion Sun Circle in Upper Left */}
              <circle cx="76" cy="84" r="44" fill="#B91C1C" />
              {/* Minimalist Tall Cold-Brew Glass Bottle Illustration Rising Over Ridge */}
              <g>
                <rect x="150" y="92" width="24" height="10" rx="2" fill="#064E3B" />
                <path
                  d="M 154 102 L 170 102 L 182 126 L 182 222 C 182 227 178 230 173 230 L 151 230 C 146 230 142 227 142 222 L 142 126 Z"
                  fill="#F6F4EC"
                  stroke="#064E3B"
                  strokeWidth="2"
                />
                <rect x="145" y="144" width="34" height="52" fill="#B91C1C" />
                <line x1="151" y1="154" x2="173" y2="154" stroke="#F6F4EC" strokeWidth="1.4" />
                <line x1="151" y1="186" x2="173" y2="186" stroke="#F6F4EC" strokeWidth="1.4" />
              </g>
            </svg>

            {/* Foreground Expressive Poster Typography */}
            <div className="relative z-10 flex h-full flex-col justify-between p-[16px]">
              {/* Top Row: Vermilion Seal Text + Vertical Stamp */}
              <div className="flex items-start justify-between">
                <div className="ml-[12px] mt-[32px] text-center text-[#FAF9F5]">
                  <div className="font-shell-mono text-[13px] font-extrabold leading-none">18H</div>
                  <div className="font-shell-mono mt-[2px] text-[9px] font-bold">4°C</div>
                </div>
                <div
                  className="font-shell-mono border border-[#064E3B] bg-[#F6F4EC]/90 px-[5px] py-[7px] text-[8px] font-bold tracking-[0.2em] text-[#064E3B]"
                  style={{ writingMode: 'vertical-rl' }}
                >
                  Ô LONG BẢO LỘC · 1.100M
                </div>
              </div>

              {/* Bottom Emerald Field: Staggered Display Typography + Exact Brand Logo */}
              <div className="mt-auto text-[#F6F4EC]">
                <div className="font-shell-mono text-[8.5px] font-bold tracking-[0.14em] text-[#A7F3D0]">
                  VỤ XUÂN · Ủ LẠNH NƯỚC SUỐI
                </div>
                <div
                  className="mt-[4px] font-bold leading-[1.02] text-[#F6F4EC]"
                  style={{ fontFamily: project.artisticFontFamily, fontSize: '27px' }}
                >
                  Lục Trà
                  <br />
                  Hồng Trà
                </div>
                <div className="mt-[10px] flex items-center justify-between border-t border-white/20 pt-[8px]">
                  <div className="flex items-center gap-[8px]">
                    <ProjectLogo
                      projectId={project.id}
                      inkColor="#F6F4EC"
                      accentColor="#B91C1C"
                      surfaceColor="#064E3B"
                      decorative
                      className="h-[34px] w-[34px]"
                    />
                    <span className="font-shell-mono text-[9.5px] font-bold tracking-wider">
                      TRẠM MÂY
                    </span>
                  </div>
                  <span className="font-shell-mono text-[7.5px] text-[#FDE68A]">
                    28 LÝ THƯỜNG KIỆT
                  </span>
                </div>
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

        {/* Right Framed Brutalist CAD Blueprint & 45° Luminous Cone Poster (Exact inner bounds 791..1011, 297..604) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute overflow-hidden bg-[#181A1E] p-[12px] text-[#F4F4F6]"
          style={{
            left: '791px',
            top: '297px',
            width: '220px',
            height: '307px',
            boxShadow:
              'inset 4px 5px 12px rgba(0, 0, 0, 0.36), inset -2px -2px 8px rgba(0, 0, 0, 0.16)',
          }}
        >
          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden border border-white/15">
            {/* Blueprint Hairline Grid + 45° Luminous Yellow Beam Cone + Isometric Lamp CAD SVG */}
            <svg viewBox="0 0 196 283" className="absolute inset-0 h-full w-full" aria-hidden="true">
              {/* Hairline architectural blueprint grid */}
              {[40, 80, 120, 160].map((x) => (
                <line key={x} x1={x} y1="0" x2={x} y2="283" stroke="rgba(244,244,246,0.08)" strokeWidth="0.8" />
              ))}
              {[48, 96, 144, 192, 240].map((y) => (
                <line key={y} x1="0" y1={y} x2="196" y2={y} stroke="rgba(244,244,246,0.08)" strokeWidth="0.8" />
              ))}
              {/* Diagonal 45° beam cone emanating from lamp head */}
              <polygon points="106,88 196,178 196,283 46,283" fill="#FACC15" fillOpacity="0.92" />
              {/* Isometric cantilevered concrete lamp CAD drawing */}
              <g stroke="#F4F4F6" strokeWidth="1.6" fill="#181A1E">
                {/* Heavy concrete base block */}
                <polygon points="34,202 82,190 98,202 50,214" />
                <polygon points="34,202 50,214 50,232 34,220" />
                <polygon points="50,214 98,202 98,220 50,232" />
                {/* Vertical concrete column */}
                <polygon points="54,84 68,80 68,204 54,208" />
                {/* Cantilevered beam head */}
                <polygon points="54,72 132,60 144,70 68,84" />
                <polygon points="68,84 144,70 144,86 68,100" />
              </g>
              {/* Luminous LED emitter line */}
              <line x1="94" y1="95" x2="138" y2="87" stroke="#FACC15" strokeWidth="3.2" />
              {/* CAD dimension callouts */}
              <line x1="34" y1="62" x2="144" y2="50" stroke="#FACC15" strokeWidth="0.9" strokeDasharray="2 2" />
            </svg>

            {/* Top Technical CAD Stamp & Authentic KHỐI 09 Logo */}
            <div className="relative z-10 flex items-start justify-between px-[10px] pt-[10px] font-shell-mono text-[7.5px] font-bold">
              <div>
                <span className="inline-block bg-[#181A1E] px-[4px] py-[2px] text-[#FACC15]">K09-A · 2700K</span>
                <div className="mt-[2px] text-[6.8px] text-[#F4F4F6]/80">CRI 96+ · ĐÀ NẴNG</div>
              </div>
              <div className="bg-[#181A1E] p-[3px] border border-white/15">
                <ProjectLogo
                  projectId={project.id}
                  inkColor="#F4F4F6"
                  accentColor="#FACC15"
                  surfaceColor="#181A1E"
                  decorative
                  className="h-[28px] w-[28px]"
                />
              </div>
            </div>

            {/* Bottom Brutalist Typography & Bleeding Oversized "09" */}
            <div className="relative z-10 mt-auto flex items-end justify-between px-[10px] pb-[8px]">
              <div className="bg-[#181A1E] px-[7px] py-[5px]">
                <div className="font-shell-mono text-[7px] font-bold text-[#FACC15]">
                  ∠ 45° ĐÈN BÊ TÔNG
                </div>
                <div
                  className="font-bold uppercase leading-[0.9] text-[#F4F4F6]"
                  style={{ fontFamily: project.artisticFontFamily, fontSize: '26px' }}
                >
                  KHỐI
                </div>
              </div>
              <div
                className="font-bold leading-[0.78] text-[#141518]"
                style={{ fontFamily: project.artisticFontFamily, fontSize: '58px' }}
              >
                09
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

        {/* Right Brushed-Cobalt Framed Swiss Kinetic Beat-Grid & Vinyl Op-Art Concert Poster (Exact inner bounds 688..953, 236..621) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute overflow-hidden bg-[#0E2459] p-[12px] text-[#F8FAFC]"
          style={{
            left: '688px',
            top: '236px',
            width: '265px',
            height: '385px',
            boxShadow:
              'inset 4px 5px 14px rgba(4, 10, 28, 0.38), inset -2px -2px 8px rgba(4, 10, 28, 0.16)',
          }}
        >
          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden border border-[#F8FAFC]/30">
            {/* Strict 4x6 Swiss Rhythm Grid Underlay */}
            <div className="pointer-events-none absolute inset-0 grid grid-cols-4 grid-rows-6">
              {Array.from({ length: 24 }).map((_, idx) => {
                const isCoral = idx === 3 || idx === 8 || idx === 21;
                const isIvory = idx === 2 || idx === 16;
                return (
                  <div
                    key={idx}
                    className="border-b border-r border-[#F8FAFC]/18"
                    style={{
                      backgroundColor: isCoral
                        ? 'rgba(255, 107, 125, 0.92)'
                        : isIvory
                          ? 'rgba(248, 250, 252, 0.92)'
                          : 'transparent',
                    }}
                  />
                );
              })}
            </div>

            {/* Geometric Analog Turntable Platter, Tonearm & Soundwave Illustration (Distinct from Vọng Âm logo) */}
            <svg
              viewBox="0 0 241 260"
              className="pointer-events-none absolute bottom-[36px] right-[-10px] h-[210px] w-[210px]"
              aria-hidden="true"
            >
              {/* Turntable brushed aluminum plinth */}
              <rect
                x="18"
                y="34"
                width="196"
                height="182"
                rx="6"
                fill="#09183E"
                stroke="#F8FAFC"
                strokeWidth="1.5"
              />
              {/* Vinyl Platter (cropped slightly to read as turntable hardware) */}
              <circle cx="96" cy="130" r="64" fill="#0E2459" stroke="#F8FAFC" strokeWidth="1.4" />
              <circle cx="96" cy="130" r="46" fill="none" stroke="rgba(248,250,252,0.35)" strokeWidth="1" />
              <circle cx="96" cy="130" r="18" fill="#FF6B7D" />
              <circle cx="96" cy="130" r="4" fill="#0E2459" />
              {/* Pivot & S-shaped Tonearm + Cartridge */}
              <circle cx="186" cy="68" r="11" fill="#F8FAFC" />
              <circle cx="186" cy="68" r="4" fill="#0E2459" />
              <polyline
                points="186,68 182,126 144,162"
                fill="none"
                stroke="#F8FAFC"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <rect x="134" y="156" width="12" height="16" transform="rotate(42 140 164)" fill="#FF6B7D" />
              {/* Analog pitch fader slider */}
              <line x1="186" y1="110" x2="186" y2="194" stroke="rgba(248,250,252,0.45)" strokeWidth="2" />
              <rect x="180" y="148" width="12" height="8" fill="#FF6B7D" />
            </svg>

            {/* Staggered Swiss Typographic Layer + Authentic Brand Logo */}
            <div className="relative z-10 flex h-full flex-col justify-between p-[12px]">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-shell-mono text-[8px] font-bold tracking-[0.14em] text-[#FF6B7D]">
                    33⅓ RPM · VA-014
                  </div>
                  <div
                    className="mt-[4px] font-bold leading-[0.9] text-[#F8FAFC]"
                    style={{ fontFamily: project.artisticFontFamily, fontSize: '34px' }}
                  >
                    VỌNG
                  </div>
                  <div
                    className="ml-[32px] font-bold leading-[0.9] text-[#FF6B7D]"
                    style={{ fontFamily: project.artisticFontFamily, fontSize: '34px' }}
                  >
                    ÂM
                  </div>
                </div>
                <ProjectLogo
                  projectId={project.id}
                  inkColor="#F8FAFC"
                  accentColor="#FF6B7D"
                  surfaceColor="#0E2459"
                  decorative
                  className="h-[38px] w-[38px] shrink-0"
                />
              </div>

              <div className="mt-auto">
                <div className="font-shell-mono mb-[6px] inline-block bg-[#0E2459]/90 px-[6px] py-[3px] text-[7.5px] font-bold tracking-wider text-[#F8FAFC]">
                  500 BẢN 180G VINYL · THU TRỰC TIẾP
                </div>
                <div className="flex items-center justify-between bg-[#FF6B7D] px-[10px] py-[7px] font-shell-mono text-[8.5px] font-extrabold text-[#0E2459]">
                  <span>NHÀ MÁY CŨ HÀ NỘI</span>
                  <span>18.04 · 20:00</span>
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
