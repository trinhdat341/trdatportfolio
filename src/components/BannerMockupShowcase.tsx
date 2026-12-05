import { ReactNode, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Layers } from 'lucide-react';
import { CaseStudy } from '../data/projects';
import { PROJECT_CUSTOM_BANNER } from '../utils/mockupInk';
import { ProjectLogo } from './ProjectLogo';

interface BannerMockupShowcaseProps {
  project: CaseStudy;
}

const NATURAL_W = 1376;
const NATURAL_H = 768;

interface BannerPhotoStageProps {
  project: CaseStudy;
  imagePath: string;
  imageAlt: string;
  children: ReactNode;
}

function BannerPhotoStage({
  project,
  imagePath,
  imageAlt,
  children,
}: BannerPhotoStageProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    setImgFailed(false);
  }, [imagePath, project.id]);

  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / NATURAL_W);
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
        aspectRatio: `${NATURAL_W} / ${NATURAL_H}`,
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
              width: `${NATURAL_W}px`,
              height: `${NATURAL_H}px`,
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

type Point2D = [number, number];

function computeBannerHomographyMatrix3d(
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
      if (Math.abs(A[r][i]) > Math.abs(A[pivot][i])) pivot = r;
    }
    [A[i], A[pivot]] = [A[pivot], A[i]];
    [b[i], b[pivot]] = [b[pivot], b[i]];
    const div = A[i][i] || 1e-12;
    for (let j = i; j < n; j += 1) A[i][j] /= div;
    b[i] /= div;
    for (let r = 0; r < n; r += 1) {
      if (r !== i) {
        const factor = A[r][i];
        for (let j = i; j < n; j += 1) A[r][j] -= factor * A[i][j];
        b[r] -= factor * b[i];
      }
    }
  }
  const [h11, h12, h13, h21, h22, h23, h31, h32] = b;
  return `matrix3d(${[h11, h21, 0, h31, h12, h22, 0, h32, 0, 0, 1, 0, h13, h23, 0, 1]
    .map((v) => Number(v.toFixed(8)))
    .join(', ')})`;
}

const SKYCAMPING_BANNER_MATRIX = computeBannerHomographyMatrix3d(220, 440, [
  [276, 170],
  [466, 179],
  [495, 595],
  [322, 628],
]);

function renderBannerArtwork(project: CaseStudy, imagePath: string) {
  switch (project.id) {
    /* ------------------------------------------------------------------------
       1. KHORA — Matte Charcoal Courtyard Billboard
       Inner vinyl bounds on 1376x768: x=272..1104 (832), y=253..511 (258)
       ------------------------------------------------------------------------ */
    case 'khora':
      return (
        <BannerPhotoStage
          project={project}
          imagePath={imagePath}
          imageAlt={`Banner thực tế mặt tiền showroom ngoài trời khung nhôm đen ${project.brandName}`}
        >
          <div
            className="absolute flex items-stretch justify-between overflow-hidden"
            style={{
              left: '272px',
              top: '253px',
              width: '832px',
              height: '258px',
            }}
          >
            {/* Left sharp diagonal Cam Nhiệt Lò graphic block */}
            <div
              className="flex flex-col justify-between p-[26px]"
              style={{
                width: '285px',
                backgroundColor: '#FF4D1C',
                color: '#111214',
                clipPath: 'polygon(0 0, 100% 0, 84% 100%, 0 100%)',
                opacity: 0.94,
              }}
            >
              <div className="flex items-center gap-[12px]">
                <ProjectLogo
                  projectId="khora"
                  inkColor="#111214"
                  accentColor="#111214"
                  surfaceColor="#FF4D1C"
                  decorative
                  className="h-[46px] w-[46px]"
                />
                <span className="font-shell-mono text-[11px] font-extrabold tracking-wider">
                  SERI 01 · 1.240°C
                </span>
              </div>

              <div>
                <div className="font-shell-mono text-[10px] font-bold uppercase tracking-wider">
                  SHOWROOM PHÒNG NGHE
                </div>
                <div className="mt-[3px] text-[15px] font-extrabold">
                  42 Thảo Điền, TP.HCM
                </div>
              </div>
            </div>

            {/* Center: High-impact Unbounded Display Lockup + Acoustic Spectrum */}
            <div className="flex flex-1 flex-col justify-between px-[24px] py-[26px] text-[#F7F7F5]">
              <div className="font-shell-mono text-[11px] font-semibold tracking-[0.14em] text-[#FF4D1C]">
                ÂM THANH ĐIÊU KHẮC TỪ ĐẤT NUNG NGUYÊN KHỐI
              </div>

              <div>
                <div
                  className="font-bold leading-[0.95] whitespace-nowrap"
                  style={{
                    fontFamily: project.artisticFontFamily,
                    letterSpacing: project.artisticFontTracking,
                    fontSize: '56px',
                  }}
                >
                  KHORA
                </div>
                <p className="mt-[8px] text-[14px] text-[#D2D5DD]">
                  Loa Hi-Fi không dây gốm đen nhám · Đo đáp tuyến 38 Hz – 22 kHz
                </p>
              </div>

              <div className="flex items-end gap-[5px]">
                {[12, 22, 16, 28, 34, 24, 38, 28, 18, 32, 40, 26, 16, 22, 30, 18].map((h, i) => (
                  <span
                    key={i}
                    style={{
                      width: '6px',
                      height: `${Math.round(h * 0.6)}px`,
                      backgroundColor: i === 6 || i === 10 ? '#FF4D1C' : 'rgba(247,247,245,0.34)',
                    }}
                  />
                ))}
                <span className="font-shell-mono ml-[10px] text-[11px] text-[#B4B7BF]">
                  KHORA-AUDIO.VN
                </span>
              </div>
            </div>

            {/* Right: Bespoke Sculptural Ceramic Speaker Wireframe + Acoustic Waves */}
            <div className="flex items-center pr-[28px]">
              <div
                className="flex h-[192px] w-[192px] items-center justify-center border border-white/25 bg-[#111214]/90 shadow-lg"
                style={{
                  clipPath: 'polygon(14% 0%, 86% 0%, 100% 14%, 100% 86%, 86% 100%, 14% 100%, 0% 86%, 0% 14%)',
                }}
              >
                <svg viewBox="0 0 180 180" className="h-[168px] w-[168px]" aria-hidden="true">
                  {[24, 52, 90, 128, 156].map((y, idx) => (
                    <line
                      key={y}
                      x1="12"
                      y1={y}
                      x2="168"
                      y2={y}
                      stroke={idx === 2 ? 'rgba(255,77,28,0.34)' : 'rgba(247,247,245,0.14)'}
                      strokeWidth="1"
                      strokeDasharray={idx % 2 === 0 ? '4 4' : undefined}
                    />
                  ))}
                  {/* Monolithic chamfered ceramic loudspeaker silhouette */}
                  <polygon
                    points="54,22 126,22 138,36 138,144 126,158 54,158 42,144 42,36"
                    fill="#18191C"
                    stroke="#F7F7F5"
                    strokeWidth="2"
                  />
                  <polygon points="126,22 138,36 138,144 126,158" fill="rgba(255, 77, 28, 0.18)" />
                  <circle cx="90" cy="54" r="14" fill="#111214" stroke="#FF4D1C" strokeWidth="1.8" />
                  <circle cx="90" cy="54" r="4.5" fill="#FF4D1C" />
                  <circle cx="90" cy="112" r="28" fill="#111214" stroke="#F7F7F5" strokeWidth="1.6" />
                  <circle cx="90" cy="112" r="18" fill="none" stroke="rgba(247,247,245,0.45)" strokeWidth="1" />
                  <circle cx="90" cy="112" r="8" fill="#FF4D1C" />
                </svg>
              </div>
            </div>

            {/* Dual overhead architectural downlight glow */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse at 25% 0%, rgba(255,232,198,0.12), transparent 45%), radial-gradient(ellipse at 75% 0%, rgba(255,232,198,0.12), transparent 45%)',
              }}
            />
          </div>
        </BannerPhotoStage>
      );

    /* ------------------------------------------------------------------------
       2. VƯỜN SƯƠNG — Suspended Raw Oatmeal Linen Boutique Banner
       Inner linen safe area inside brass hooks on 1376x768: x=366..1010 (644), y=214..550 (336)
       ------------------------------------------------------------------------ */
    case 'vuon-suong':
      return (
        <BannerPhotoStage
          project={project}
          imagePath={imagePath}
          imageAlt={`Banner thực tế vải lanh treo thanh đồng thau trong showroom ${project.brandName}`}
        >
          <div
            className="absolute overflow-hidden p-[18px]"
            style={{
              left: '366px',
              top: '214px',
              width: '644px',
              height: '336px',
              color: '#13261B',
            }}
          >
            {/* Outer delicate brass-moss border directly over natural linen folds */}
            <div
              className="relative flex h-full w-full items-stretch justify-between gap-[22px] border p-[18px]"
              style={{
                borderColor: 'rgba(19, 38, 27, 0.36)',
                backgroundColor: 'rgba(239, 232, 216, 0.24)',
              }}
            >
              {/* Left: Arched Botanical Pine Etching & Flacon Vector Plate */}
              <div
                className="flex w-[198px] shrink-0 flex-col items-center justify-between border-r pr-[18px]"
                style={{ borderColor: 'rgba(19, 38, 27, 0.22)' }}
              >
                <div className="flex h-[222px] w-full items-center justify-center overflow-hidden rounded-t-[105px] border border-[#A8823A] bg-[#EFE8D8]/85 p-[8px] shadow-sm">
                  <svg viewBox="0 0 160 200" className="h-full w-full" aria-hidden="true">
                    <rect
                      x="18"
                      y="24"
                      width="124"
                      height="160"
                      fill="none"
                      stroke="rgba(140, 103, 31, 0.38)"
                      strokeWidth="0.9"
                      strokeDasharray="3 3"
                    />
                    <circle cx="80" cy="74" r="38" fill="none" stroke="rgba(19, 38, 27, 0.16)" strokeWidth="0.9" strokeDasharray="3 3" />
                    {/* Flacon contour */}
                    <rect x="69" y="84" width="22" height="12" rx="2" fill="none" stroke="#8C671F" strokeWidth="1.2" />
                    <path
                      d="M 62 96 L 98 96 L 106 110 L 106 170 C 106 174 102 178 97 178 L 63 178 C 58 178 54 174 54 170 L 54 110 Z"
                      fill="rgba(245, 241, 232, 0.72)"
                      stroke="#13261B"
                      strokeWidth="1.4"
                    />
                    <rect x="64" y="122" width="32" height="34" fill="none" stroke="#A8823A" strokeWidth="0.9" />
                    {/* Pine twig & 3-needle clusters */}
                    <path d="M 38 164 C 58 134, 78 106, 114 44" fill="none" stroke="#13261B" strokeWidth="1.8" strokeLinecap="round" />
                    <g stroke="#13261B" strokeWidth="1.15" strokeLinecap="round">
                      <line x1="114" y1="44" x2="94" y2="14" />
                      <line x1="114" y1="44" x2="120" y2="10" />
                      <line x1="114" y1="44" x2="142" y2="24" />
                      <line x1="94" y1="76" x2="62" y2="48" />
                      <line x1="94" y1="76" x2="74" y2="38" />
                      <line x1="94" y1="76" x2="134" y2="56" />
                      <line x1="74" y1="110" x2="40" y2="88" />
                      <line x1="74" y1="110" x2="116" y2="96" />
                    </g>
                    <g transform="translate(100,96) rotate(22)">
                      <ellipse cx="0" cy="0" rx="9" ry="13" fill="#EFE8D8" stroke="#13261B" strokeWidth="1.3" />
                      <path d="M -6 -5 Q 0 -1 6 -5 M -7 1 Q 0 5 7 1" fill="none" stroke="#8C671F" strokeWidth="1" />
                    </g>
                  </svg>
                </div>
                <span className="font-shell-mono text-[10px] font-bold tracking-wider text-[#5A4518]">
                  CHƯNG CẤT ĐÀ LẠT · 50ML
                </span>
              </div>

              {/* Right: Centered Poetry Typography & Brass Crest */}
              <div className="flex flex-1 flex-col items-center justify-between py-[4px] text-center">
                <div className="flex items-center gap-[10px]">
                  <span className="h-px w-[24px] bg-[#13261B]/45" />
                  <span className="font-shell-mono text-[10px] font-bold tracking-[0.15em] text-[#5C4312]">
                    BÀO CHẾ THỰC VẬT CAO NGUYÊN
                  </span>
                  <span className="h-px w-[24px] bg-[#13261B]/45" />
                </div>

                <div className="flex flex-col items-center">
                  <ProjectLogo
                    projectId="vuon-suong"
                    inkColor="#13261B"
                    accentColor="#7B5B1A"
                    surfaceColor="#EAE1CF"
                    decorative
                    className="h-[52px] w-[52px]"
                  />
                  <div
                    className="mt-[8px] font-bold italic leading-none whitespace-nowrap text-[#13261B]"
                    style={{
                      fontFamily: project.artisticFontFamily,
                      letterSpacing: project.artisticFontTracking,
                      fontSize: '44px',
                    }}
                  >
                    Vườn Sương
                  </div>
                  <p
                    className="mt-[8px] max-w-[29ch] text-[14.5px] italic leading-snug text-[#1B3325]"
                    style={{ fontFamily: project.artisticFontFamily }}
                  >
                    “{project.collateralSpecs.posterHeadline}”
                  </p>
                </div>

                <div
                  className="font-shell-mono flex w-full items-center justify-between border-t pt-[10px] text-[9.5px] font-bold"
                  style={{ borderColor: 'rgba(19, 38, 27, 0.24)' }}
                >
                  <span>THÔNG BA LÁ · RÊU ĐÁ · TUYẾT TÙNG</span>
                  <span className="text-[#5C4312]">MẺ SỐ 14</span>
                </div>
              </div>

              {/* Left-window daylight sheen across the linen folds */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(96deg, rgba(255,252,244,0.16) 0%, transparent 45%, rgba(18,14,10,0.10) 100%)',
                }}
              />
            </div>
          </div>
        </BannerPhotoStage>
      );

    /* ------------------------------------------------------------------------
       3. TRẠM MÂY — Wide Tea Bar Entrance Canvas Fascia Banner
       Safe printable canvas inside grommets on 1376x768: x=322..1128 (806), y=85..238 (153)
       ------------------------------------------------------------------------ */
    case 'tram-may':
      return (
        <BannerPhotoStage
          project={project}
          imagePath={imagePath}
          imageAlt={`Banner thực tế vải canvas mái hiên mặt tiền quán trà ${project.brandName}`}
        >
          <div
            className="absolute flex items-stretch overflow-hidden border border-[#064E3B]/20 shadow-sm"
            style={{
              left: '322px',
              top: '85px',
              width: '806px',
              height: '153px',
            }}
          >
            {/* Left Emerald Block: Green Tea */}
            <div className="flex w-[276px] shrink-0 flex-col justify-center bg-[#064E3B] px-[22px] py-[14px] text-[#F6F4EC]">
              <div className="font-shell-mono text-[9.5px] tracking-wider text-[#A7F3D0]">
                DÒNG 01 · BẢO LỘC 1.100M
              </div>
              <div
                className="mt-[4px] text-[24px] font-bold leading-tight whitespace-nowrap"
                style={{ fontFamily: project.artisticFontFamily }}
              >
                Lục Trà Ủ Lạnh
              </div>
              <div className="mt-[4px] text-[12px] text-[#D1FAE5]">
                Hương cốm non · Nước suối 4°C
              </div>
            </div>

            {/* Center Ivory Medallion + Brand Lockup */}
            <div className="flex w-[156px] shrink-0 flex-col items-center justify-center bg-[#F6F4EC] px-[10px] text-center text-[#064E3B]">
              <ProjectLogo
                projectId="tram-may"
                inkColor="#064E3B"
                accentColor="#B91C1C"
                surfaceColor="#F6F4EC"
                decorative
                className="h-[48px] w-[48px]"
              />
              <div
                className="mt-[6px] text-[16px] font-bold leading-none whitespace-nowrap"
                style={{ fontFamily: project.artisticFontFamily }}
              >
                TRẠM MÂY
              </div>
              <div className="font-shell-mono mt-[4px] text-[9px] font-bold text-[#B91C1C]">
                18 GIỜ · 4°C
              </div>
            </div>

            {/* Right Vermilion Block: Flowing Tea Contour Horizon + Minimalist Cold-Brew Bottle */}
            <div className="relative flex flex-1 items-center justify-between gap-[16px] overflow-hidden bg-[#B91C1C] px-[22px] py-[12px] text-[#FAF9F5]">
              {/* Flowing tea-terrace horizon contour lines across background */}
              <svg
                viewBox="0 0 360 153"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
                aria-hidden="true"
              >
                <path d="M 0 105 C 90 65, 220 135, 360 72" fill="none" stroke="#F6F4EC" strokeWidth="2" />
                <path d="M 0 124 C 110 86, 230 148, 360 92" fill="none" stroke="#FDE68A" strokeWidth="1.4" />
              </svg>

              <div className="relative z-10 flex h-[120px] w-[72px] shrink-0 items-center justify-center">
                <svg viewBox="0 0 72 120" className="h-full w-full" aria-hidden="true">
                  <rect x="26" y="10" width="20" height="8" rx="2" fill="#F6F4EC" />
                  <path
                    d="M 29 18 L 43 18 L 54 38 L 54 106 C 54 111 50 114 45 114 L 27 114 C 22 114 18 111 18 106 L 18 38 Z"
                    fill="#F6F4EC"
                    stroke="#064E3B"
                    strokeWidth="2"
                  />
                  <rect x="22" y="52" width="28" height="40" fill="#064E3B" />
                  <line x1="27" y1="62" x2="45" y2="62" stroke="#F6F4EC" strokeWidth="1.2" />
                  <line x1="27" y1="82" x2="45" y2="82" stroke="#F6F4EC" strokeWidth="1.2" />
                </svg>
              </div>
              <div className="relative z-10 min-w-0 text-right">
                <div className="font-shell-mono text-[9.5px] tracking-wider text-[#FECACA]">
                  DÒNG 02 · VỤ XUÂN
                </div>
                <div
                  className="mt-[4px] text-[23px] font-bold leading-tight whitespace-nowrap"
                  style={{ fontFamily: project.artisticFontFamily }}
                >
                  Hồng Trà Ô Long
                </div>
                <div className="mt-[4px] text-[12px] text-[#FEE2E2]">
                  Hậu ngọt mật ong rừng
                </div>
              </div>
            </div>

            {/* Subtle top awning shadow and hem crease */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(0,0,0,0.10) 0%, transparent 18%, transparent 86%, rgba(0,0,0,0.09) 100%)',
              }}
            />
          </div>
        </BannerPhotoStage>
      );

    /* ------------------------------------------------------------------------
       4. KHỐI 09 — Vertical Architectural Monolith Standee in Concrete Gallery
       Exact inner bezel bounds on 1376x768: x=585..793 (208), y=98..679 (581)
       ------------------------------------------------------------------------ */
    case 'khoi-09':
      return (
        <BannerPhotoStage
          project={project}
          imagePath={imagePath}
          imageAlt={`Standee đứng kiến trúc khung nhôm đen tại sảnh showroom bê tông ${project.brandName}`}
        >
          <div
            className="absolute overflow-hidden bg-[#181A1E]"
            style={{
              left: '585px',
              top: '98px',
              width: '208px',
              height: '581px',
              boxShadow: 'inset 2px 3px 8px rgba(0,0,0,0.42), inset -2px -2px 6px rgba(0,0,0,0.22)',
            }}
          >
            <div className="relative flex h-full w-full flex-col justify-between border border-[#141518]">
              {/* Zone 1: Industrial Signal-Yellow Header + Authentic KHỐI 09 Logo */}
              <div className="border-b-2 border-[#141518] bg-[#FACC15] px-[15px] py-[14px] text-[#141518]">
                <div className="flex items-center justify-between border-b border-[#141518]/25 pb-[6px] font-shell-mono text-[8px] font-extrabold tracking-[0.12em]">
                  <span>K09-A</span>
                  <span>2700K · CRI 96+</span>
                </div>

                <div className="mt-[10px] flex items-center justify-between gap-[8px]">
                  <div
                    className="font-extrabold uppercase leading-[1.12] whitespace-nowrap"
                    style={{
                      fontFamily: project.artisticFontFamily,
                      fontSize: '36px',
                      letterSpacing: '0.02em',
                    }}
                  >
                    KHỐI 09
                  </div>
                  <ProjectLogo
                    projectId="khoi-09"
                    inkColor="#141518"
                    accentColor="#141518"
                    surfaceColor="#FACC15"
                    decorative
                    className="h-[30px] w-[30px] shrink-0"
                  />
                </div>

                <div className="mt-[4px] font-shell-mono text-[7px] font-bold tracking-[0.1em]">
                  CHIẾU SÁNG KIẾN TRÚC · ĐÀ NẴNG
                </div>
              </div>

              {/* Zone 2: Isometric Cantilevered Concrete Lamp Blueprint + Display Headline */}
              <div className="relative flex flex-1 flex-col justify-between overflow-hidden border-b-2 border-[#141518] bg-[#16181C] px-[15px] py-[14px] text-[#F4F4F6]">
                <div className="font-shell-mono text-[7.5px] font-bold tracking-[0.12em] text-[#FACC15]">
                  BÊ TÔNG ĐÚC NGUYÊN KHỐI
                </div>

                {/* Centered Architectural CAD Blueprint Diagram */}
                <div className="my-auto py-[6px]">
                  <svg viewBox="0 0 180 218" className="h-[224px] w-full" aria-hidden="true">
                    {[36, 72, 108, 144].map((x) => (
                      <line key={x} x1={x} y1="0" x2={x} y2="218" stroke="rgba(244,244,246,0.08)" strokeWidth="0.9" />
                    ))}
                    {[44, 88, 132, 176].map((y) => (
                      <line key={y} x1="0" y1={y} x2="180" y2={y} stroke="rgba(244,244,246,0.08)" strokeWidth="0.9" />
                    ))}
                    {/* 45-degree yellow architectural beam cone */}
                    <polygon points="104,68 180,154 180,218 46,218" fill="#FACC15" fillOpacity="0.90" />
                    {/* Isometric concrete lamp CAD wireframe */}
                    <g stroke="#F4F4F6" strokeWidth="1.6" fill="#181A1E">
                      <polygon points="28,158 76,146 92,158 44,170" />
                      <polygon points="28,158 44,170 44,186 28,174" />
                      <polygon points="44,170 92,158 92,174 44,186" />
                      <polygon points="46,60 60,57 60,160 46,163" />
                      <polygon points="46,48 128,38 138,46 60,60" />
                      <polygon points="60,60 138,46 138,62 60,76" />
                    </g>
                    <line x1="90" y1="70" x2="132" y2="62" stroke="#FACC15" strokeWidth="3.2" />
                    <text x="10" y="20" fill="#FACC15" fontSize="9.5" fontWeight="700" fontFamily="monospace">
                      CAD · ∠45°
                    </text>
                  </svg>
                </div>

                <div
                  className="font-bold uppercase leading-[1.06]"
                  style={{
                    fontFamily: project.artisticFontFamily,
                    fontSize: '25px',
                    letterSpacing: '0.02em',
                  }}
                >
                  ÁNH SÁNG TẠC TỪ <span className="text-[#FACC15]">KHUÔN ĐÚC</span>
                </div>
              </div>

              {/* Zone 3: Crisp Architectural Specification & Showroom Footer */}
              <div className="bg-[#F4F4F6] text-[#141518]">
                <div className="flex items-center justify-between border-b-2 border-[#141518] px-[14px] py-[8px] font-shell-mono text-[7px] font-bold">
                  <span>↔ 1200 MM · ∠ 45°</span>
                  <span>BẢO HÀNH 5 NĂM</span>
                </div>
                <div className="grid grid-cols-2 font-shell-mono text-[7.5px] font-extrabold">
                  <div className="border-r-2 border-[#141518] bg-[#141518] px-[12px] py-[9px] text-[#FACC15]">
                    09 BẠCH ĐẰNG
                  </div>
                  <div className="bg-[#FACC15] px-[12px] py-[9px] text-right text-[#141518]">
                    KHOI09.VN
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle showroom track-light gradient matching concrete gallery ambient light */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(125deg, rgba(255,255,255,0.09) 0%, transparent 44%, rgba(0,0,0,0.14) 100%)',
              }}
            />
          </div>
        </BannerPhotoStage>
      );

    /* ------------------------------------------------------------------------
       5. ĐẤT ĐỎ — Tension Fabric Exhibition Backdrop Behind Walnut Tasting Table
       Upper-to-mid zone cleanly above bottle (y=446) on 1376x768: x=268..1116 (848), y=46..438 (392)
       ------------------------------------------------------------------------ */
    case 'dat-do':
      return (
        <BannerPhotoStage
          project={project}
          imagePath={imagePath}
          imageAlt={`Banner thực tế vải căng gian hàng triển lãm phía sau quầy thử vị gỗ óc chó ${project.brandName}`}
        >
          <div
            className="absolute overflow-hidden rounded-t-[34px] p-[22px]"
            style={{
              left: '268px',
              top: '46px',
              width: '842px',
              height: '392px',
              backgroundColor: '#F5ECE0',
              color: '#2A150F',
              boxShadow: 'inset 8px 0 18px rgba(42,21,15,0.06), inset -8px 0 18px rgba(42,21,15,0.06)',
            }}
          >
            {/* Copper-coral heritage exhibition frame */}
            <div className="relative flex h-full w-full flex-col justify-between border-2 border-[#C24123] bg-[#FAF4EB] p-[18px]">
              {/* Top 45-deg Tây Nguyên Brocade SVG Header */}
              <div
                className="flex items-center justify-between gap-[16px] border-b pb-[10px]"
                style={{ borderColor: 'rgba(42, 21, 15, 0.18)' }}
              >
                <span className="font-shell-mono text-[10.5px] font-bold tracking-wider text-[#C24123]">
                  CA CAO ĐƠN VÙNG TÂY NGUYÊN
                </span>
                <svg viewBox="0 0 220 14" className="h-[12px] w-[180px]" aria-hidden="true">
                  {[14, 38, 62, 86, 110, 134, 158, 182, 206].map((cx, i) => (
                    <polygon
                      key={cx}
                      points={`${cx},1 ${cx + 6},7 ${cx},13 ${cx - 6},7`}
                      fill={i % 2 === 0 ? '#C24123' : 'none'}
                      stroke="#C24123"
                      strokeWidth="1.2"
                    />
                  ))}
                </svg>
                <span className="font-shell-mono text-[10.5px] font-bold text-[#2A150F]">
                  MÙA VỤ 2024
                </span>
              </div>

              {/* Center heritage lockup + Bespoke Tây Nguyên Cacao Woodcut & Thổ Cẩm Panel */}
              <div className="my-auto grid grid-cols-12 items-center gap-[20px]">
                <div className="col-span-5 flex flex-col items-start text-left">
                  <div className="flex items-center gap-[12px]">
                    <ProjectLogo
                      projectId="dat-do"
                      inkColor="#2A150F"
                      accentColor="#C24123"
                      surfaceColor="#FAF4EB"
                      decorative
                      className="h-[48px] w-[48px] shrink-0"
                    />
                    <div
                      className="font-bold leading-none whitespace-nowrap"
                      style={{
                        fontFamily: project.artisticFontFamily,
                        fontSize: '38px',
                      }}
                    >
                      ĐẤT ĐỎ
                    </div>
                  </div>
                  <p className="mt-[10px] text-[13.5px] font-medium leading-relaxed text-[#492A20]">
                    {project.collateralSpecs.posterHeadline} · Lên men tự nhiên 6 ngày trong thùng gỗ sao.
                  </p>
                  <div className="mt-[12px] flex flex-wrap items-center gap-[6px] font-shell-mono text-[9.5px] font-bold">
                    <span className="whitespace-nowrap bg-[#F47C5B] px-[8px] py-[4px] text-[#22100B]">
                      70% ĐẮK LẮK
                    </span>
                    <span className="whitespace-nowrap bg-[#2A150F] px-[8px] py-[4px] text-[#FDF6EE]">
                      75% NGUYÊN BẢN
                    </span>
                    <span className="whitespace-nowrap border border-[#2A150F] px-[8px] py-[4px]">
                      65% ĐEN MỊN
                    </span>
                  </div>
                </div>

                {/* Right Editorial Đắk Lắk Harvest Cacao & Dark Chocolate Still-Life Panel */}
                <div className="col-span-7">
                  <div className="relative h-[224px] w-full overflow-hidden border-2 border-[#C24123] bg-[#2A150F] shadow-sm">
                    <img
                      src="./src/assets/images/dat_do_banner_cacao_harvest_1796393899379.jpg"
                      alt=""
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(34,16,11,0.88) 0%, rgba(34,16,11,0.22) 48%, transparent 100%)',
                      }}
                    />
                    <div className="absolute inset-x-[16px] bottom-[12px] flex items-end justify-between text-[#FAF4EB]">
                      <div>
                        <div className="font-shell-mono text-[9.5px] font-bold tracking-wider text-[#F47C5B]">
                          THU HOẠCH ĐƠN VÙNG ĐẮK LẮK
                        </div>
                        <div className="text-[12px] font-semibold text-[#FDF6EE]">
                          Hạt cacao lên men 6 ngày &amp; Sô-cô-la đen thủ công
                        </div>
                      </div>
                      <span
                        className="font-bold leading-none text-[#F47C5B]"
                        style={{ fontFamily: project.artisticFontFamily, fontSize: '30px' }}
                      >
                        75%
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Terroir Spec Strip */}
              <div
                className="flex items-center justify-between border-t pt-[8px] font-shell-mono text-[10px] font-bold"
                style={{ borderColor: 'rgba(42, 21, 15, 0.18)' }}
              >
                <span>18 PHAN CHU TRINH · BUÔN MA THUỘT</span>
                <span className="text-[#C24123]">ĐỘ CAO 600M · ĐẤT ĐỎ BAZAN</span>
              </div>

              {/* Right-side sunlight shaft matching the expo hall window lighting */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(125deg, transparent 58%, rgba(255,245,225,0.24) 76%, rgba(255,255,255,0.06) 92%)',
                }}
              />
            </div>
          </div>
        </BannerPhotoStage>
      );

    /* ------------------------------------------------------------------------
       6. VỌNG ÂM — Concert Stage Rigging Backdrop Banner (Midnight Cobalt)
       Inner blue backdrop on 1376x768: x=276..1120 (844), y=232..498 (266)
       Note: keep lower-left corner near mic stand clean so mic silhouette sits against cobalt
       ------------------------------------------------------------------------ */
    case 'vong-am':
    default:
      return (
        <BannerPhotoStage
          project={project}
          imagePath={imagePath}
          imageAlt={`Banner thực tế sân khấu đêm diễn thu âm trực tiếp hãng đĩa ${project.brandName}`}
        >
          <div
            className="absolute overflow-hidden"
            style={{
              left: '276px',
              top: '232px',
              width: '844px',
              height: '266px',
            }}
          >
            <div className="relative grid h-full w-full grid-cols-12 grid-rows-4 border border-[#F8FAFC]/30">
              {/* Left Swiss Beat Grid Columns (Col 1–3) */}
              <div className="col-span-3 row-span-4 grid grid-cols-2 grid-rows-3 border-r border-[#F8FAFC]/28">
                <div className="border-b border-r border-[#F8FAFC]/25 bg-[#F8FAFC]/88" />
                <div className="border-b border-[#F8FAFC]/25" />
                <div className="flex items-center justify-center border-b border-r border-[#F8FAFC]/25 p-[6px]">
                  <ProjectLogo
                    projectId="vong-am"
                    inkColor="#F8FAFC"
                    accentColor="#FF6B7D"
                    surfaceColor="#0E2459"
                    decorative
                    className="h-[46px] w-[46px]"
                  />
                </div>
                <div className="border-b border-[#F8FAFC]/25 bg-[#FF6B7D]/90" />
                <div className="col-span-2 flex items-center justify-center px-[8px] font-shell-mono text-[10px] font-bold text-[#F8FAFC]">
                  33⅓ RPM · LIVE
                </div>
              </div>

              {/* Center Main Stage Display Title (Col 4–9) */}
              <div className="col-span-6 row-span-4 flex flex-col justify-between border-r border-[#F8FAFC]/28 px-[26px] py-[20px]">
                <div className="flex items-center justify-between font-shell-mono text-[10px] font-bold tracking-wider text-[#FF6B7D]">
                  <span>ĐÊM DIỄN THU ÂM TRỰC TIẾP</span>
                  <span className="text-[#F8FAFC]">VA-014</span>
                </div>

                <div>
                  <div
                    className="font-bold leading-[0.95] whitespace-nowrap text-[#F8FAFC]"
                    style={{
                      fontFamily: project.artisticFontFamily,
                      fontSize: '52px',
                    }}
                  >
                    VỌNG ÂM
                  </div>
                  <p className="mt-[6px] text-[13px] text-[#E2E8F0]">
                    {project.collateralSpecs.posterHeadline}
                  </p>
                </div>

                {/* Right-aligned footer inside center col so bottom-left stays open behind mic stand */}
                <div className="flex items-center justify-end gap-[14px] border-t border-[#F8FAFC]/25 pt-[8px] font-shell-mono text-[10px]">
                  <span className="text-[#C7D4F0]">NHÀ MÁY CŨ HÀ NỘI</span>
                  <span className="font-bold text-[#FF6B7D]">500 BẢN 180G VINYL</span>
                </div>
              </div>

              {/* Right Analog Turntable Deck & Tonearm Hardware Graphic (Col 10–12, distinct from Vọng Âm logo) */}
              <div className="col-span-3 row-span-4 flex flex-col justify-between bg-[#0B1E4C]/75 p-[16px]">
                <div className="flex h-[186px] w-full items-center justify-center overflow-hidden border border-[#FF6B7D]/70 bg-[#09183E] p-[8px]">
                  <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
                    {/* Turntable aluminum deck chassis */}
                    <rect x="10" y="16" width="160" height="148" rx="6" fill="#0B1E4C" stroke="#F8FAFC" strokeWidth="1.5" />
                    <circle cx="74" cy="92" r="52" fill="#09183E" stroke="#F8FAFC" strokeWidth="1.4" />
                    <circle cx="74" cy="92" r="36" fill="none" stroke="rgba(248,250,252,0.35)" strokeWidth="1" />
                    <circle cx="74" cy="92" r="14" fill="#FF6B7D" />
                    <circle cx="74" cy="92" r="3.5" fill="#0E2459" />
                    {/* Tonearm pivot & S-arm */}
                    <circle cx="148" cy="44" r="9" fill="#F8FAFC" />
                    <circle cx="148" cy="44" r="3.5" fill="#0E2459" />
                    <polyline points="148,44 144,92 114,120" fill="none" stroke="#F8FAFC" strokeWidth="2.8" strokeLinejoin="round" />
                    <rect x="105" y="114" width="10" height="14" transform="rotate(42 110 121)" fill="#FF6B7D" />
                    {/* Pitch fader */}
                    <line x1="148" y1="82" x2="148" y2="148" stroke="rgba(248,250,252,0.45)" strokeWidth="2" />
                    <rect x="142" y="112" width="12" height="7" fill="#FF6B7D" />
                  </svg>
                </div>
                <div className="flex items-center justify-between font-shell-mono text-[10px] font-bold text-[#F8FAFC]">
                  <span>HÀ NỘI</span>
                  <span className="text-[#FF6B7D]">2025</span>
                </div>
              </div>

              {/* Warm overhead stage spotlight glow matching left & right rig lamps */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse at 24% 8%, rgba(255,196,142,0.18), transparent 44%), radial-gradient(ellipse at 76% 8%, rgba(255,196,142,0.18), transparent 44%)',
                }}
              />
            </div>
          </div>
        </BannerPhotoStage>
      );

    /* ------------------------------------------------------------------------
       7. SKYCAMPING ADVENTURE — Cedar Overlook Glamping Deck Banner (1376x768)
       4-corner homography onto taut vertical-leaning sky-mist canvas on wood deck
       ------------------------------------------------------------------------ */
    case 'skycamping':
      return (
        <BannerPhotoStage
          project={project}
          imagePath={imagePath}
          imageAlt={`Banner đứng khung gỗ thực tế in ảnh cao nguyên Mộc Châu tại đài ngắm mây ${project.brandName}`}
        >
          <div
            className="absolute left-0 top-0 overflow-hidden bg-[#ECF4F6] text-[#0F3931]"
            style={{
              width: '220px',
              height: '440px',
              transformOrigin: '0 0',
              transform: SKYCAMPING_BANNER_MATRIX,
              opacity: 0.97,
              boxShadow: 'inset 0 2px 10px rgba(15, 57, 49, 0.16)',
            }}
          >
            <div className="relative flex h-full w-full flex-col justify-between">
              {/* Crisp Sky-Mist Architectural Header */}
              <div className="border-b border-[#0F3931]/16 bg-[#ECF4F6] px-[14px] pb-[11px] pt-[14px]">
                <div className="flex items-center justify-between font-shell-mono text-[8px] font-bold">
                  <span className="tracking-[0.14em] text-[#0369A1]">SCP · 1.450M</span>
                  <span className="text-[#0F3931]">MỘC CHÂU</span>
                </div>

                <div className="mt-[9px] flex items-center gap-[9px]">
                  <ProjectLogo
                    projectId="skycamping"
                    inkColor="#0F3931"
                    accentColor="#0369A1"
                    surfaceColor="#ECF4F6"
                    decorative
                    className="h-[34px] w-[34px] shrink-0"
                  />
                  <div className="min-w-0 leading-none">
                    <div
                      className="font-bold tracking-tight text-[#0F3931]"
                      style={{ fontFamily: project.artisticFontFamily, fontSize: '18.5px' }}
                    >
                      SKYCAMPING
                    </div>
                    <div className="font-shell-mono mt-[2px] text-[8.2px] font-bold tracking-[0.2em] text-[#0369A1]">
                      ADVENTURE
                    </div>
                  </div>
                </div>
              </div>

              {/* Center Real Mộc Châu Glamping & Mountain Ridge Photograph */}
              <div className="relative flex-1 overflow-hidden bg-[#0F3931]">
                <img
                  src="./src/assets/images/skycamping_banner_mocchau_1796496194146.jpg"
                  alt=""
                  referrerPolicy="no-referrer"
                  className="h-full w-full scale-[1.03] object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[28%]"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(15, 57, 49, 0.62) 0%, transparent 100%)',
                  }}
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%]"
                  style={{
                    background:
                      'linear-gradient(0deg, rgba(15, 57, 49, 0.94) 0%, rgba(15, 57, 49, 0.45) 56%, transparent 100%)',
                  }}
                />

                <div className="font-shell-mono absolute left-[12px] right-[12px] top-[9px] flex items-center justify-between text-[7.5px] font-bold text-[#F8FCFE]">
                  <span className="bg-[#0369A1] px-[6px] py-[2px]">BẢN ÁNG · PHA LUÔNG</span>
                  <span className="text-[#BAE6FD]">05:30 AM</span>
                </div>

                <div className="absolute bottom-[11px] left-[13px] right-[13px] text-[#F8FCFE]">
                  <div
                    className="font-bold leading-[1.08] tracking-tight"
                    style={{ fontFamily: project.artisticFontFamily, fontSize: '15px' }}
                  >
                    CHẠM TẦNG MÂY
                    <br />
                    <span className="text-[#7DD3FC]">CAO NGUYÊN MỘC CHÂU</span>
                  </div>
                </div>
              </div>

              {/* Deep-Pine Structural Base Footer */}
              <div className="space-y-[6px] bg-[#0F3931] px-[14px] pb-[13px] pt-[10px] font-shell-mono text-[#ECF4F6]">
                <div className="bg-[#0369A1] py-[4.5px] text-center text-[8px] font-bold tracking-[0.08em] text-[#F8FCFE]">
                  TRẠM SĂN MÂY MỘC CHÂU · SƠN LA
                </div>
                <div className="flex justify-between text-[7.2px] font-semibold text-[#BAE6FD]">
                  <span>20°50&apos;N 104°38&apos;E</span>
                  <span>SCP · 2026</span>
                </div>
              </div>

              {/* Natural Timber-Deck Daylight Glaze Overlay */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(115deg, rgba(255, 255, 255, 0.13) 0%, transparent 45%, rgba(15, 57, 49, 0.12) 100%)',
                }}
              />
            </div>
          </div>
        </BannerPhotoStage>
      );
  }
}

export function BannerMockupShowcase({ project }: BannerMockupShowcaseProps) {
  const bannerPhotoPath = PROJECT_CUSTOM_BANNER[project.id] ?? PROJECT_CUSTOM_BANNER.khora;

  return renderBannerArtwork(project, bannerPhotoPath);
}
