import { ReactNode, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  Calendar,
  Check,
  Disc3,
  Download,
  FileCode2,
  Layers,
  MapPin,
  Pause,
  Play,
  QrCode,
  Sliders,
  Volume2,
  Wifi,
} from 'lucide-react';
import { CaseStudy } from '../data/projects';
import { PROJECT_CUSTOM_DIGITAL } from '../utils/mockupInk';
import { ProjectLogo } from './ProjectLogo';

interface DigitalUiShowcaseProps {
  project: CaseStudy;
}

interface MockupStageProps {
  project: CaseStudy;
  imagePath: string;
  imageAlt: string;
  naturalWidth: number;
  naturalHeight: number;
  children: ReactNode;
}

type Point2D = [number, number];

/**
 * Solves the exact 2D projective homography mapping a flat rectangle (0,0)-(W,H)
 * to 4 arbitrary perspective destination corners [TL, TR, BR, BL] and returns a
 * CSS `matrix3d(...)` string for flush edge-to-edge screen placement.
 */
function computeHomographyMatrix3d(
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

/**
 * Pixel-exact photographic device stage.
 * Uses the exact natural aspect ratio of each photo (`object-fill` with zero cropping)
 * and scales a 1:1 natural-pixel overlay canvas (`1376x768` or `1200x896`) via
 * ResizeObserver so every screen edge, corner radius, and 3D homography locks
 * cleanly into the device bezel with zero white border leaks at any viewport size.
 */
function MockupPhotoStage({
  project,
  imagePath,
  imageAlt,
  naturalWidth,
  naturalHeight,
  children,
}: MockupStageProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState<number>(1);

  useEffect(() => {
    setImgFailed(false);
  }, [imagePath, project.id]);

  useLayoutEffect(() => {
    const node = stageRef.current;
    if (!node) return;

    const updateScale = () => {
      const width = node.clientWidth;
      if (width > 0) {
        setScale(width / naturalWidth);
      }
    };

    updateScale();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateScale);
      observer.observe(node);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [naturalWidth]);

  return (
    <div
      ref={stageRef}
      className="relative w-full overflow-hidden rounded-lg border select-none"
      style={{
        aspectRatio: `${naturalWidth} / ${naturalHeight}`,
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
            className="pointer-events-none absolute left-0 top-0 origin-top-left"
            style={{
              width: `${naturalWidth}px`,
              height: `${naturalHeight}px`,
              transform: `scale(${scale})`,
            }}
          >
            <div className="pointer-events-auto relative h-full w-full">
              {children}
            </div>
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
            className="h-14 w-14"
          />
          <span className="text-lg font-bold" style={{ fontFamily: project.artisticFontFamily }}>
            {project.brandName}
          </span>
        </div>
      )}
    </div>
  );
}

/* 01. KHORA — Front-On 27" Acoustic Studio Monitor (1376x768, screen at x=347, y=121, 681x398) */
function KhoraAcousticUi({ project }: { project: CaseStudy }) {
  const [preset, setPreset] = useState<'living' | 'studio' | 'night'>('living');

  const presetData = {
    living: {
      label: 'Phòng khách 28m²',
      eq: [46, 68, 58, 86, 72, 78, 54],
      curve: 'M12,68 C48,66 78,34 128,44 C178,54 206,22 256,30 C292,36 320,52 348,58',
      gain: '+1.5 dB',
      vol: '72%',
      warmth: 'Độ ấm đất nung · Cao',
    },
    studio: {
      label: 'Phòng nghe chuẩn',
      eq: [56, 62, 64, 66, 68, 64, 60],
      curve: 'M12,52 C68,50 120,48 180,46 C240,44 290,46 348,48',
      gain: '0.0 dB',
      vol: '80%',
      warmth: 'Đáp tuyến phẳng tham chiếu',
    },
    night: {
      label: 'Chế độ đêm dịu',
      eq: [32, 48, 66, 74, 62, 44, 30],
      curve: 'M12,78 C64,74 114,40 180,38 C246,36 296,68 348,76',
      gain: '-3.0 dB',
      vol: '42%',
      warmth: 'Giảm dải siêu trầm · Êm tai',
    },
  }[preset];

  return (
    <MockupPhotoStage
      project={project}
      imagePath={PROJECT_CUSTOM_DIGITAL.khora}
      imageAlt="Mockup màn hình studio 27 inch đặt trên bàn gỗ tối màu cùng loa gốm đất nung KHORA và núm xoay DAC"
      naturalWidth={1376}
      naturalHeight={768}
    >
      <div
        className="absolute flex flex-col justify-between overflow-hidden bg-[#0D0E11] text-[#F7F7F5]"
        style={{
          left: '347px',
          top: '121px',
          width: '681px',
          height: '398px',
          borderRadius: '4px',
          border: '2px solid #0B0C0E',
        }}
      >
        {/* App Header Bar */}
        <div
          className="flex items-center justify-between border-b border-white/10 bg-[#15171C]"
          style={{ padding: '10px 18px' }}
        >
          <div className="flex items-center" style={{ gap: '8px' }}>
            <ProjectLogo
              projectId={project.id}
              inkColor="#F7F7F5"
              accentColor="#FF4D1C"
              surfaceColor="#15171C"
              decorative
              className="h-[18px] w-[18px] shrink-0"
            />
            <span
              className="font-bold tracking-tight"
              style={{ fontFamily: project.artisticFontFamily, fontSize: '15px', lineHeight: 1 }}
            >
              KHORA
            </span>
            <span className="font-shell-mono text-white/45" style={{ fontSize: '10px' }}>
              · Bàn điều khiển âm học
            </span>
          </div>
          <div
            className="flex items-center font-shell-mono font-semibold text-[#FF4D1C]"
            style={{ gap: '6px', fontSize: '10px' }}
          >
            <Wifi style={{ width: '13px', height: '13px' }} aria-hidden="true" />
            <span>24-Bit / 192kHz</span>
          </div>
        </div>

        {/* Main 2-Pane Studio Console */}
        <div className="grid flex-1 grid-cols-12 overflow-hidden">
          {/* Left Preset Rail */}
          <div
            className="col-span-4 flex flex-col justify-between border-r border-white/10 bg-[#111216]"
            style={{ padding: '14px' }}
          >
            <div>
              <div className="font-shell-mono text-white/50" style={{ fontSize: '9.5px' }}>
                Không gian phòng nghe
              </div>
              <div className="flex flex-col" style={{ marginTop: '10px', gap: '7px' }}>
                {(
                  [
                    { id: 'living', name: 'Phòng khách 28m²' },
                    { id: 'studio', name: 'Phòng nghe chuẩn' },
                    { id: 'night', name: 'Chế độ đêm dịu' },
                  ] as const
                ).map((item) => {
                  const active = preset === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPreset(item.id)}
                      className={`flex items-center justify-between text-left font-medium whitespace-nowrap cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#FF4D1C] text-[#111214] font-bold'
                          : 'bg-white/[0.05] text-white/85 hover:bg-white/[0.10]'
                      }`}
                      style={{
                        borderRadius: '5px',
                        padding: '8px 11px',
                        fontSize: '11px',
                      }}
                    >
                      <span className="truncate">{item.name}</span>
                      {active && (
                        <Sliders
                          className="shrink-0"
                          style={{ width: '12px', height: '12px' }}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className="border border-white/10 bg-white/[0.03]"
              style={{ borderRadius: '5px', padding: '10px 11px' }}
            >
              <div className="text-white/55" style={{ fontSize: '9.5px' }}>
                Cặp loa gốm kết nối
              </div>
              <div className="font-bold text-white" style={{ marginTop: '2px', fontSize: '12px' }}>
                KHORA Mono L + R
              </div>
              <div className="font-shell-mono text-[#FF4D1C]" style={{ marginTop: '3px', fontSize: '9.5px' }}>
                Đồng bộ pha 0.2ms
              </div>
            </div>
          </div>

          {/* Right Acoustic Graph + Rotary Sync Bar */}
          <div className="col-span-8 flex flex-col justify-between" style={{ padding: '14px 16px' }}>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-shell-mono font-semibold text-[#FF4D1C]" style={{ fontSize: '10px' }}>
                  Đáp tuyến cộng hưởng gốm
                </div>
                <div className="font-bold text-white" style={{ fontSize: '15px', marginTop: '1px' }}>
                  {presetData.label}
                </div>
              </div>
              <div
                className="border border-white/15 bg-white/[0.04] font-shell-mono font-bold text-white tabular-nums"
                style={{ borderRadius: '4px', padding: '5px 10px', fontSize: '11px' }}
              >
                {presetData.gain}
              </div>
            </div>

            {/* Live Bezier Curve + 7-Band EQ Bars */}
            <div
              className="border border-white/10 bg-[#0A0B0E]"
              style={{ borderRadius: '6px', padding: '10px 12px', marginBlock: '8px' }}
            >
              <svg viewBox="0 0 360 88" style={{ width: '100%', height: '106px' }} aria-hidden="true">
                <line x1="10" y1="22" x2="350" y2="22" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
                <line x1="10" y1="45" x2="350" y2="45" stroke="rgba(255,255,255,0.14)" />
                <line x1="10" y1="68" x2="350" y2="68" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
                <path d={presetData.curve} fill="none" stroke="#FF4D1C" strokeWidth="2.6" strokeLinecap="round" />
                <circle cx="128" cy="44" r="4" fill="#FF4D1C" />
                <circle cx="256" cy="30" r="4.5" fill="#F7F7F5" stroke="#FF4D1C" strokeWidth="2" />
                <text x="12" y="83" fill="rgba(255,255,255,0.45)" fontSize="8" fontFamily="monospace">38Hz</text>
                <text x="166" y="83" fill="rgba(255,255,255,0.45)" fontSize="8" fontFamily="monospace">1.2kHz</text>
                <text x="322" y="83" fill="rgba(255,255,255,0.45)" fontSize="8" fontFamily="monospace">22kHz</text>
              </svg>

              <div
                className="grid grid-cols-7 items-end"
                style={{ marginTop: '6px', height: '42px', gap: '8px', paddingInline: '4px' }}
              >
                {presetData.eq.map((h, i) => (
                  <div key={i} className="flex h-full flex-col justify-end">
                    <div
                      className="w-full transition-all duration-200"
                      style={{
                        height: `${h}%`,
                        borderRadius: '2px',
                        backgroundColor: i === 3 || i === 5 ? '#FF4D1C' : 'rgba(247,247,245,0.34)',
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Playback & Rotary Sync */}
            <div
              className="flex items-center justify-between border border-white/10 bg-[#191B21]"
              style={{ borderRadius: '5px', padding: '8px 12px', gap: '10px' }}
            >
              <div className="flex items-center min-w-0" style={{ gap: '10px' }}>
                <div
                  className="flex shrink-0 items-center justify-center bg-[#FF4D1C] text-[#111214]"
                  style={{ width: '28px', height: '28px', borderRadius: '4px' }}
                >
                  <Volume2 style={{ width: '15px', height: '15px' }} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="truncate font-semibold text-white" style={{ fontSize: '11.5px' }}>
                    KHORA Ceramic Sweep Test
                  </div>
                  <div className="font-shell-mono truncate text-white/55" style={{ fontSize: '9.5px' }}>
                    {presetData.warmth}
                  </div>
                </div>
              </div>
              <div
                className="font-shell-mono shrink-0 font-bold text-[#FF4D1C] tabular-nums"
                style={{ fontSize: '14.5px' }}
              >
                {presetData.vol}
              </div>
            </div>
          </div>
        </div>
      </div>
    </MockupPhotoStage>
  );
}

/* 02. VƯỜN SƯƠNG — Overhead Flatlay Tablet (1200x896, screen at x=272.5, y=186.5, 386x541, R=11) */
function VuonSuongBotanicalUi({ project }: { project: CaseStudy }) {
  const [selectedTime, setSelectedTime] = useState<'09:30' | '14:00' | '16:30'>('14:00');
  const [selectedTier, setSelectedTier] = useState<'top' | 'heart' | 'base'>('heart');
  const [booked, setBooked] = useState(false);

  const tierDetail = {
    top: { name: 'Hương đầu · Thông ba lá', note: 'Nhựa thông tươi & sương sớm 1.500m', pct: '92%' },
    heart: { name: 'Hương giữa · Rêu đá sương', note: 'Địa y ẩm, dương xỉ & vỏ cây ẩm mưa', pct: '78%' },
    base: { name: 'Hương cuối · Gỗ tuyết tùng', note: 'Gỗ trầm ấm lưu hương 10 giờ trên da', pct: '86%' },
  }[selectedTier];

  return (
    <MockupPhotoStage
      project={project}
      imagePath={PROJECT_CUSTOM_DIGITAL['vuon-suong']}
      imageAlt="Mockup góc chụp từ trên cao máy tính bảng VƯỜN SƯƠNG trên bàn gỗ óc chó bên khay đồng lá thông rêu xanh và chai nước hoa thủy tinh"
      naturalWidth={1200}
      naturalHeight={896}
    >
      <div
        className="absolute flex flex-col justify-between overflow-hidden bg-[#F5F1E8] text-[#13261B]"
        style={{
          left: '272.5px',
          top: '186.5px',
          width: '386px',
          height: '541px',
          borderRadius: '11px',
          border: '2.5px solid #090C0A',
        }}
      >
        {/* Top Minimal Botanical Nav */}
        <div
          className="flex items-center justify-between border-b border-[#13261B]/12"
          style={{ padding: '12px 18px' }}
        >
          <div className="flex items-center" style={{ gap: '7px' }}>
            <ProjectLogo
              projectId={project.id}
              inkColor="#13261B"
              accentColor="#8C671F"
              surfaceColor="#F5F1E8"
              decorative
              className="h-4 w-4 shrink-0"
            />
            <span
              className="font-bold italic"
              style={{ fontFamily: project.artisticFontFamily, fontSize: '14px' }}
            >
              VƯỜN SƯƠNG
            </span>
          </div>
          <span className="font-shell-mono text-[#8C671F]" style={{ fontSize: '9px' }}>
            Mẻ 14 · Đà Lạt
          </span>
        </div>

        {/* Upper Editorial Lookbook + Botanical Radar */}
        <div style={{ padding: '14px 18px 10px' }}>
          <h3
            className="font-bold italic text-[#13261B]"
            style={{
              fontFamily: project.artisticFontFamily,
              fontSize: '21px',
              lineHeight: 1.15,
            }}
          >
            Hơi thở rừng thông trong buổi sớm mai.
          </h3>
          <p className="text-[#354E3E]" style={{ marginTop: '6px', fontSize: '10.5px', lineHeight: 1.45 }}>
            Extrait de Parfum 22% · Chưng cất chậm bằng hơi nước tại đồi thông Lâm Đồng.
          </p>

          {/* Interactive Scent Pyramid Segmented Controls */}
          <div
            className="grid grid-cols-3 bg-[#E8E2D3]"
            style={{ marginTop: '14px', gap: '4px', borderRadius: '6px', padding: '4px' }}
          >
            {(
              [
                { id: 'top', label: 'Đầu · Thông' },
                { id: 'heart', label: 'Giữa · Rêu' },
                { id: 'base', label: 'Cuối · Gỗ' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedTier(t.id)}
                className={`text-center font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  selectedTier === t.id
                    ? 'bg-[#13261B] text-[#F5F1E8]'
                    : 'text-[#13261B]/75 hover:text-[#13261B]'
                }`}
                style={{ borderRadius: '4px', padding: '6px 4px', fontSize: '9.5px' }}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Active Tier Detail + Topographic Botanical Elevation SVG */}
          <div
            className="grid grid-cols-12 items-center border border-[#13261B]/15 bg-white/75"
            style={{
              marginTop: '12px',
              gap: '10px',
              borderRadius: '7px',
              padding: '12px',
            }}
          >
            <div className="col-span-7">
              <div className="font-bold text-[#13261B]" style={{ fontSize: '11.5px', lineHeight: 1.25 }}>
                {tierDetail.name}
              </div>
              <div className="text-[#354E3E]" style={{ marginTop: '5px', fontSize: '9.5px', lineHeight: 1.4 }}>
                {tierDetail.note}
              </div>
              <div
                className="font-shell-mono font-bold text-[#8C671F] tabular-nums"
                style={{ marginTop: '7px', fontSize: '10px' }}
              >
                Lưu hương: {tierDetail.pct}
              </div>
            </div>

            <div
              className="col-span-5 flex justify-center bg-[#13261B]"
              style={{ borderRadius: '5px', padding: '7px' }}
            >
              <svg viewBox="0 0 110 90" style={{ width: '100%', height: '82px' }} aria-hidden="true">
                <path d="M6,74 Q42,48 74,56 T104,22" fill="none" stroke="#D9B36C" strokeOpacity="0.4" strokeWidth="1" />
                <path d="M6,48 Q46,20 78,32 T104,12" fill="none" stroke="#D9B36C" strokeOpacity="0.7" strokeWidth="1.2" />
                <circle cx="28" cy="56" r="3" fill="#D9B36C" />
                <circle cx="62" cy="30" r="4" fill="#F5F1E8" stroke="#D9B36C" strokeWidth="1.8" />
                <circle cx="92" cy="20" r="3" fill="#D9B36C" />
                <text x="55" y="84" textAnchor="middle" fill="#D9B36C" fontSize="8" fontFamily="monospace">
                  1.500M · ĐÀ LẠT
                </text>
              </svg>
            </div>
          </div>
        </div>

        {/* Bottom Private Atelier Booking Panel */}
        <div className="bg-[#13261B] text-[#F5F1E8]" style={{ padding: '14px 18px 16px' }}>
          <div className="flex items-center justify-between">
            <div>
              <div
                className="font-bold italic text-[#D9B36C]"
                style={{ fontFamily: project.artisticFontFamily, fontSize: '15px' }}
              >
                Đặt lịch thử hương 1-1
              </div>
              <div className="text-[#C5CEBE]" style={{ fontSize: '9.5px', marginTop: '2px' }}>
                Atelier Đà Lạt · Phiên 45 phút kèm 3 thẻ giấy dó
              </div>
            </div>
            <Calendar
              className="shrink-0 text-[#D9B36C]"
              style={{ width: '17px', height: '17px' }}
              aria-hidden="true"
            />
          </div>

          <div
            className="grid grid-cols-4 items-center"
            style={{ marginTop: '10px', gap: '6px' }}
          >
            {(['09:30', '14:00', '16:30'] as const).map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => {
                  setSelectedTime(slot);
                  setBooked(false);
                }}
                className={`font-shell-mono font-bold tabular-nums cursor-pointer transition-colors ${
                  selectedTime === slot
                    ? 'bg-[#D9B36C] text-[#13261B]'
                    : 'border border-[#D9B36C]/35 text-[#F5F1E8] hover:border-[#D9B36C]'
                }`}
                style={{ borderRadius: '4px', padding: '7px 4px', fontSize: '10px' }}
              >
                {slot}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setBooked((b) => !b)}
              className="text-center font-bold cursor-pointer transition-colors"
              style={{
                borderRadius: '4px',
                padding: '7px 4px',
                fontSize: '9.5px',
                backgroundColor: booked ? '#D9B36C' : '#F5F1E8',
                color: '#13261B',
              }}
            >
              {booked ? `Đã giữ ${selectedTime}` : 'Đặt lịch →'}
            </button>
          </div>
        </div>
      </div>
    </MockupPhotoStage>
  );
}

/* 03. TRẠM MÂY — Dual Smartphones on Travertine (1200x896, L=(387,273,198x427), R=(620,273,198x427), R=24) */
function TramMayMobileTrioUi({ project }: { project: CaseStudy }) {
  const [teaType, setTeaType] = useState<'green' | 'oolong'>('green');
  const [strength, setStrength] = useState<'light' | 'std' | 'bold'>('std');
  const [addedToBag, setAddedToBag] = useState(false);

  const activeTea =
    teaType === 'green'
      ? {
          code: '01 · Lục trà đồi sương',
          name: 'Lục trà ủ lạnh',
          notes: 'Hương cốm non · Thanh mát · 0 kcal',
          color: '#064E3B',
          price: '390.000đ',
        }
      : {
          code: '02 · Hồng trà Ô Long',
          name: 'Hồng trà mật rừng',
          notes: 'Mật ong hoa cà phê · Hậu ngọt sâu',
          color: '#B91C1C',
          price: '420.000đ',
        };

  return (
    <MockupPhotoStage
      project={project}
      imagePath={PROJECT_CUSTOM_DIGITAL['tram-may']}
      imageAlt="Mockup hai điện thoại đặt cạnh nhau trên đá travertine quầy trà cùng chai trà ủ lạnh TRẠM MÂY"
      naturalWidth={1200}
      naturalHeight={896}
    >
      {/* LEFT PHONE SCREEN: Menu Discovery & Strength Selection */}
      <div
        className="absolute flex flex-col justify-between overflow-hidden bg-[#F6F4EC] text-[#064E3B]"
        style={{
          left: '387px',
          top: '273px',
          width: '198px',
          height: '427px',
          borderRadius: '24px',
          border: '2.5px solid #161410',
          padding: '11px 13px 18px',
        }}
      >
        <div
          className="mx-auto bg-[#064E3B]/18"
          style={{ width: '46px', height: '6px', borderRadius: '999px', marginBottom: '6px' }}
        />

        <div className="flex items-center justify-between">
          <span
            className="font-bold"
            style={{ fontFamily: project.artisticFontFamily, fontSize: '12px' }}
          >
            TRẠM MÂY
          </span>
          <span className="font-shell-mono font-bold text-[#B91C1C]" style={{ fontSize: '8.5px' }}>
            Bảo Lộc · 4°C
          </span>
        </div>

        <div className="flex flex-col" style={{ gap: '9px', marginBlock: '8px' }}>
          <button
            type="button"
            onClick={() => {
              setTeaType('green');
              setAddedToBag(false);
            }}
            className={`w-full border text-left cursor-pointer transition-all ${
              teaType === 'green'
                ? 'border-[#064E3B] bg-white shadow-sm'
                : 'border-[#064E3B]/20 bg-white/50'
            }`}
            style={{ borderRadius: '8px', padding: '10px' }}
          >
            <div
              className="flex items-center justify-between font-shell-mono font-bold text-[#064E3B]"
              style={{ fontSize: '8px' }}
            >
              <span>01 · Lục trà</span>
              <span>330ml</span>
            </div>
            <div className="font-bold text-[#064E3B]" style={{ marginTop: '3px', fontSize: '11.5px' }}>
              Lục trà đồi sương
            </div>
            <div className="text-[#36584D]" style={{ marginTop: '2px', fontSize: '8.5px' }}>
              Cốm non · Thanh mát · 0 kcal
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              setTeaType('oolong');
              setAddedToBag(false);
            }}
            className={`w-full border text-left cursor-pointer transition-all ${
              teaType === 'oolong'
                ? 'border-[#B91C1C] bg-white shadow-sm'
                : 'border-[#B91C1C]/22 bg-white/50'
            }`}
            style={{ borderRadius: '8px', padding: '10px' }}
          >
            <div
              className="flex items-center justify-between font-shell-mono font-bold text-[#B91C1C]"
              style={{ fontSize: '8px' }}
            >
              <span>02 · Hồng trà</span>
              <span>330ml</span>
            </div>
            <div className="font-bold text-[#B91C1C]" style={{ marginTop: '3px', fontSize: '11.5px' }}>
              Hồng trà Ô Long
            </div>
            <div className="text-[#36584D]" style={{ marginTop: '2px', fontSize: '8.5px' }}>
              Mật ong rừng · Hậu ngọt
            </div>
          </button>
        </div>

        <div>
          <div className="font-semibold text-[#36584D]" style={{ marginBottom: '6px', fontSize: '8.5px' }}>
            Độ đậm hương trà
          </div>
          <div className="grid grid-cols-3" style={{ gap: '5px' }}>
            {(
              [
                { id: 'light', label: 'Nhẹ' },
                { id: 'std', label: 'Chuẩn' },
                { id: 'bold', label: 'Đậm vị' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStrength(opt.id)}
                className={`font-semibold cursor-pointer transition-colors ${
                  strength === opt.id
                    ? 'bg-[#064E3B] text-[#F6F4EC]'
                    : 'border border-[#064E3B]/25 text-[#064E3B]'
                }`}
                style={{ borderRadius: '5px', padding: '6px 2px', fontSize: '8.5px' }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT PHONE SCREEN: Synchronized Live 18h Cold-Brew Status & Order */}
      <div
        className="absolute flex flex-col justify-between overflow-hidden bg-[#FAF9F5] text-[#064E3B]"
        style={{
          left: '620px',
          top: '273px',
          width: '198px',
          height: '427px',
          borderRadius: '24px',
          border: '2.5px solid #161410',
          padding: '11px 13px 18px',
        }}
      >
        <div
          className="mx-auto bg-[#064E3B]/18"
          style={{ width: '46px', height: '6px', borderRadius: '999px', marginBottom: '6px' }}
        />

        <div className="text-center">
          <div className="font-shell-mono font-bold" style={{ color: activeTea.color, fontSize: '8.5px' }}>
            {activeTea.code}
          </div>
          <div
            className="font-bold leading-tight"
            style={{
              marginTop: '3px',
              fontFamily: project.artisticFontFamily,
              color: activeTea.color,
              fontSize: '14px',
            }}
          >
            {activeTea.name}
          </div>
        </div>

        {/* Circular 18-Hour Cold-Brew Progress Ring */}
        <div className="flex flex-col items-center" style={{ marginBlock: '6px' }}>
          <div
            className="relative flex items-center justify-center rounded-full"
            style={{
              width: '104px',
              height: '104px',
              border: '3px solid rgba(6, 78, 59, 0.12)',
            }}
          >
            <svg viewBox="0 0 80 80" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
              <circle
                cx="40"
                cy="40"
                r="34"
                fill="none"
                stroke={activeTea.color}
                strokeWidth="5"
                strokeDasharray="214"
                strokeDashoffset={strength === 'light' ? '68' : strength === 'std' ? '48' : '24'}
                strokeLinecap="round"
              />
            </svg>
            <div className="text-center">
              <div
                className="font-shell-mono font-bold tabular-nums"
                style={{ color: activeTea.color, fontSize: '14px' }}
              >
                {strength === 'light' ? '12:00' : strength === 'std' ? '14:22' : '17:45'}
              </div>
              <div className="font-shell-mono text-[#36584D]" style={{ fontSize: '7.5px' }}>
                / 18:00 giờ
              </div>
            </div>
          </div>
        </div>

        <div
          className="border-t border-[#064E3B]/12"
          style={{ paddingTop: '8px', fontSize: '8.5px', display: 'flex', flexDirection: 'column', gap: '5px' }}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center font-semibold text-[#064E3B]" style={{ gap: '4px' }}>
              <Check style={{ width: '10px', height: '10px' }} aria-hidden="true" /> Búp 1.100m
            </span>
            <span className="font-shell-mono text-[#36584D]">Xong</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-semibold" style={{ color: activeTea.color }}>
              Ủ nước suối 4°C
            </span>
            <span className="font-shell-mono font-bold tabular-nums" style={{ color: activeTea.color }}>
              {strength === 'light' ? '67%' : strength === 'std' ? '79%' : '98%'}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setAddedToBag((v) => !v)}
          className="w-full text-center font-bold text-[#FAF9F5] cursor-pointer transition-colors"
          style={{
            marginTop: '6px',
            borderRadius: '9px',
            padding: '9px 6px',
            backgroundColor: addedToBag ? '#111214' : activeTea.color,
            fontSize: '9.5px',
          }}
        >
          {addedToBag ? 'Đã chọn bộ 6 chai ✓' : `Bộ 6 chai · ${activeTea.price}`}
        </button>
      </div>
    </MockupPhotoStage>
  );
}

/* 04. KHỐI 09 — Ultrawide CAD/BIM Monitor (1376x768, screen at x=360, y=183, 643x257) */
function Khoi09CadWorkstationUi({ project }: { project: CaseStudy }) {
  const [dimming, setDimming] = useState<50 | 75 | 100>(100);
  const [finish, setFinish] = useState<'raw' | 'charcoal'>('charcoal');
  const [selectedFile, setSelectedFile] = useState<string>('.DWG');
  const [downloaded, setDownloaded] = useState(false);

  const lumens = Math.round(820 * (dimming / 100));
  const beamOpacity = dimming === 100 ? 0.34 : dimming === 75 ? 0.22 : 0.13;

  return (
    <MockupPhotoStage
      project={project}
      imagePath={PROJECT_CUSTOM_DIGITAL['khoi-09']}
      imageAlt="Mockup màn hình siêu rộng CAD BIM KHỐI 09 đặt trên bàn bê tông thô cạnh đèn bàn chữ L bê tông phát sáng ấm và thước tam giác đồng"
      naturalWidth={1376}
      naturalHeight={768}
    >
      <div
        className="absolute flex flex-col justify-between overflow-hidden bg-[#14161A] text-[#F4F4F6]"
        style={{
          left: '360px',
          top: '183px',
          width: '643px',
          height: '257px',
          borderRadius: '3px',
          border: '2px solid #0B0C0E',
        }}
      >
        {/* Top Industrial CAD Command Header */}
        <div
          className="flex items-center justify-between border-b border-white/12 bg-[#1C1E22]"
          style={{ padding: '7px 14px' }}
        >
          <div className="flex items-center" style={{ gap: '8px' }}>
            <span
              className="bg-[#FACC15] font-shell-mono font-bold text-[#141518]"
              style={{ padding: '2px 6px', fontSize: '8.5px' }}
            >
              BIM · CAD
            </span>
            <span className="font-shell-mono font-bold tracking-wide" style={{ fontSize: '10px' }}>
              KHỐI 09 / ĐÈN BÀN K09-A
            </span>
          </div>
          <div className="font-shell-mono text-white/70" style={{ fontSize: '9px' }}>
            CRI 96+ · 2700K · 45°
          </div>
        </div>

        {/* 3-Column Brutalist Engineering Grid */}
        <div className="grid flex-1 grid-cols-12 divide-x divide-white/12 overflow-hidden">
          {/* Col 1: Spec Controls */}
          <div className="col-span-4 flex flex-col justify-between" style={{ padding: '11px 12px' }}>
            <div className="font-shell-mono" style={{ fontSize: '9px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
              <div className="flex justify-between border-b border-white/10" style={{ paddingBottom: '4px' }}>
                <span className="text-white/55">Vật liệu</span>
                <span>GFRC 25mm</span>
              </div>
              <div className="flex justify-between border-b border-white/10" style={{ paddingBottom: '4px' }}>
                <span className="text-white/55">Quang thông</span>
                <span className="font-bold text-[#FACC15] tabular-nums">{lumens} lm</span>
              </div>
            </div>

            <div>
              <div className="font-shell-mono text-white/60" style={{ marginBottom: '4px', fontSize: '8.5px' }}>
                Chiết áp công suất
              </div>
              <div className="grid grid-cols-3" style={{ gap: '4px' }}>
                {([50, 75, 100] as const).map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setDimming(val)}
                    className={`font-shell-mono font-bold tabular-nums cursor-pointer transition-colors ${
                      dimming === val
                        ? 'bg-[#FACC15] text-[#141518]'
                        : 'border border-white/15 bg-white/[0.04] text-white/85 hover:border-white/40'
                    }`}
                    style={{ padding: '5px 2px', fontSize: '9px' }}
                  >
                    {val}%
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2" style={{ gap: '4px' }}>
              <button
                type="button"
                onClick={() => setFinish('charcoal')}
                className={`border font-semibold cursor-pointer ${
                  finish === 'charcoal' ? 'border-[#FACC15] text-[#FACC15]' : 'border-white/15 text-white/70'
                }`}
                style={{ padding: '5px 2px', fontSize: '8.5px' }}
              >
                Than chì
              </button>
              <button
                type="button"
                onClick={() => setFinish('raw')}
                className={`border font-semibold cursor-pointer ${
                  finish === 'raw' ? 'border-[#FACC15] text-[#FACC15]' : 'border-white/15 text-white/70'
                }`}
                style={{ padding: '5px 2px', fontSize: '8.5px' }}
              >
                Xi măng thô
              </button>
            </div>
          </div>

          {/* Col 2: Live Polar Photometric Cone */}
          <div className="col-span-4 flex flex-col justify-between bg-[#0D0F12]" style={{ padding: '10px 12px' }}>
            <div className="flex items-center justify-between font-shell-mono" style={{ fontSize: '8.5px' }}>
              <span className="font-bold text-[#FACC15]">VÙNG SÁNG 45°</span>
              <span className="text-white/60 tabular-nums">{lumens} LM</span>
            </div>

            <svg viewBox="0 0 220 130" style={{ width: '100%', height: '124px', marginBlock: 'auto' }} aria-hidden="true">
              <line x1="16" y1="24" x2="204" y2="24" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
              <line x1="16" y1="68" x2="204" y2="68" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
              <line x1="16" y1="112" x2="204" y2="112" stroke="rgba(255,255,255,0.14)" />
              <line x1="110" y1="12" x2="110" y2="122" stroke="rgba(255,255,255,0.2)" strokeDasharray="4 4" />
              <path
                d="M110,28 L52,112 Q110,126 168,112 Z"
                fill="#FACC15"
                fillOpacity={beamOpacity}
                stroke="#FACC15"
                strokeWidth="1.4"
              />
              <path
                d="M110,28 L80,112 Q110,119 140,112 Z"
                fill="#FACC15"
                fillOpacity={beamOpacity * 0.9}
              />
              <path
                d="M68,112 L68,16 L122,16 L122,28 L82,28 L82,112 Z"
                fill={finish === 'charcoal' ? '#2A2D34' : '#737882'}
                stroke="#F4F4F6"
                strokeWidth="1"
              />
              <circle cx="110" cy="28" r="3.5" fill="#FACC15" />
            </svg>

            <div className="font-shell-mono text-center text-[#FACC15]" style={{ fontSize: '8.5px' }}>
              0.5m · 480 lx | 1.0m · 210 lx
            </div>
          </div>

          {/* Col 3: CAD / BIM Download Files */}
          <div className="col-span-4 flex flex-col justify-between" style={{ padding: '11px 12px' }}>
            <div className="flex items-center justify-between font-shell-mono" style={{ fontSize: '8.5px' }}>
              <span className="font-bold text-[#FACC15]">THƯ VIỆN BẢN VẼ</span>
              <FileCode2 className="text-[#FACC15]" style={{ width: '13px', height: '13px' }} aria-hidden="true" />
            </div>

            <div className="font-shell-mono" style={{ fontSize: '8.5px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {[
                { ext: '.DWG', name: 'K09A_Plan.dwg' },
                { ext: '.RVT', name: 'K09A_Revit.rvt' },
                { ext: '.IES', name: 'K09A_45deg.ies' },
              ].map((file) => {
                const active = selectedFile === file.ext;
                return (
                  <button
                    key={file.ext}
                    type="button"
                    onClick={() => {
                      setSelectedFile(file.ext);
                      setDownloaded(false);
                    }}
                    className={`flex w-full items-center justify-between border text-left cursor-pointer transition-colors ${
                      active ? 'border-[#FACC15] bg-[#FACC15]/10' : 'border-white/12 bg-white/[0.03] hover:border-white/30'
                    }`}
                    style={{ padding: '4.5px 6px' }}
                  >
                    <div className="flex items-center min-w-0" style={{ gap: '5px' }}>
                      <span
                        className={`font-bold shrink-0 ${
                          active ? 'bg-[#FACC15] text-[#141518]' : 'bg-white/12 text-white'
                        }`}
                        style={{ padding: '1px 4px' }}
                      >
                        {file.ext}
                      </span>
                      <span className="truncate">{file.name}</span>
                    </div>
                    <Download className="shrink-0 text-white/60" style={{ width: '10px', height: '10px' }} aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setDownloaded(true)}
              className="w-full bg-[#FACC15] text-center font-shell-mono font-bold text-[#141518] cursor-pointer transition-opacity hover:opacity-90"
              style={{ padding: '6px 4px', fontSize: '9px' }}
            >
              {downloaded ? `Đã tải ${selectedFile} ✓` : `${project.collateralSpecs.appCtaLabel} →`}
            </button>
          </div>
        </div>
      </div>
    </MockupPhotoStage>
  );
}

/* 05. ĐẤT ĐỎ — Angled Landscape iPad Pro (1200x896, exact 4-corner matrix3d homography) */
const DAT_DO_CANVAS_W = 520;
const DAT_DO_CANVAS_H = 380;
const DAT_DO_CORNERS: [Point2D, Point2D, Point2D, Point2D] = [
  [189, 256], // Top-Left (expanded 2.5px into black iPad bezel)
  [671, 236], // Top-Right
  [724, 591], // Bottom-Right
  [236, 646], // Bottom-Left
];

function DatDoTabletOriginUi({ project }: { project: CaseStudy }) {
  const [farm, setFarm] = useState<'bmt' | 'eakar' | 'kpac'>('eakar');
  const [barPct, setBarPct] = useState<'70' | '75' | '65'>('70');

  const matrix3d = useMemo(
    () => computeHomographyMatrix3d(DAT_DO_CANVAS_W, DAT_DO_CANVAS_H, DAT_DO_CORNERS),
    []
  );

  const farmData = {
    bmt: { name: 'Buôn Ma Thuột', alt: '540m', note: 'Đất đỏ bazan cổ · 4 hộ liên kết', lot: 'ĐL-04' },
    eakar: { name: 'Ea Kar · Đắk Lắk', alt: '600m', note: 'Xen canh mắc ca · Thùng gỗ sao 6 ngày', lot: 'ĐL-08' },
    kpac: { name: 'Krông Pắc', alt: '580m', note: 'Thu hái chín cây · Phơi giàn tre 14 ngày', lot: 'ĐL-11' },
  }[farm];

  return (
    <MockupPhotoStage
      project={project}
      imagePath={PROJECT_CUSTOM_DIGITAL['dat-do']}
      imageAlt="Mockup iPad Pro đặt trên đế gỗ óc chó và đồng thau cùng trái cacao đỏ, hạt cacao rang và thanh sô-cô-la ĐẤT ĐỎ"
      naturalWidth={1200}
      naturalHeight={896}
    >
      <div
        className="absolute left-0 top-0 flex flex-col justify-between overflow-hidden bg-[#2A150F] text-[#FDF6EE]"
        style={{
          width: `${DAT_DO_CANVAS_W}px`,
          height: `${DAT_DO_CANVAS_H}px`,
          borderRadius: '10px',
          border: '2.5px solid #0C0806',
          padding: '18px 22px',
          transformOrigin: '0 0',
          transform: matrix3d,
        }}
      >
        {/* Tablet Header */}
        <div
          className="flex items-center justify-between border-b border-[#F47C5B]/20"
          style={{ paddingBottom: '10px', gap: '10px' }}
        >
          <div className="flex items-center" style={{ gap: '8px' }}>
            <ProjectLogo
              projectId={project.id}
              inkColor="#FDF6EE"
              accentColor="#F47C5B"
              surfaceColor="#2A150F"
              decorative
              className="h-[18px] w-[18px] shrink-0"
            />
            <span className="font-bold" style={{ fontFamily: project.artisticFontFamily, fontSize: '15px' }}>
              ĐẤT ĐỎ
            </span>
            <span className="font-shell-mono text-[#F47C5B]" style={{ fontSize: '9.5px' }}>
              · Lô {farmData.lot}
            </span>
          </div>

          <div className="flex font-shell-mono" style={{ gap: '5px' }}>
            {(['70', '75', '65'] as const).map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() => setBarPct(pct)}
                className={`font-bold cursor-pointer transition-colors ${
                  barPct === pct
                    ? 'bg-[#F47C5B] text-[#22100B]'
                    : 'border border-[#F47C5B]/30 text-[#FDF6EE]'
                }`}
                style={{ borderRadius: '4px', padding: '4px 8px', fontSize: '9.5px' }}
              >
                {pct}%
              </button>
            ))}
          </div>
        </div>

        {/* Middle Bento Split: Highland Map + 6-Day Fermentation & Farmer Card */}
        <div className="grid grid-cols-12" style={{ marginBlock: 'auto', gap: '12px' }}>
          {/* Left Map */}
          <div
            className="col-span-6 flex flex-col justify-between border border-[#F47C5B]/20 bg-[#351B14]"
            style={{ borderRadius: '8px', padding: '11px' }}
          >
            <div className="flex items-center justify-between font-shell-mono font-bold text-[#F47C5B]" style={{ fontSize: '8.5px' }}>
              <span>VÙNG TRỒNG TÂY NGUYÊN</span>
              <span>{farmData.alt}</span>
            </div>

            <svg viewBox="0 0 210 92" className="w-full rounded bg-[#23100B]" style={{ height: '98px', marginBlock: '7px' }} aria-hidden="true">
              <path d="M10,74 Q58,50 105,58 T200,24" fill="none" stroke="#F47C5B" strokeOpacity="0.28" strokeWidth="1" />
              <path d="M10,54 Q68,24 118,36 T200,14" fill="none" stroke="#F47C5B" strokeOpacity="0.48" strokeWidth="1.2" />
              <polyline points="42,64 108,36 168,50" fill="none" stroke="#F47C5B" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="42" cy="64" r={farm === 'bmt' ? 6 : 4} fill={farm === 'bmt' ? '#FDF6EE' : '#F47C5B'} />
              <circle cx="108" cy="36" r={farm === 'eakar' ? 6 : 4} fill={farm === 'eakar' ? '#FDF6EE' : '#F47C5B'} />
              <circle cx="168" cy="50" r={farm === 'kpac' ? 6 : 4} fill={farm === 'kpac' ? '#FDF6EE' : '#F47C5B'} />
            </svg>

            <div className="grid grid-cols-3" style={{ gap: '4px' }}>
              {(
                [
                  { id: 'bmt', label: 'BMT' },
                  { id: 'eakar', label: 'Ea Kar' },
                  { id: 'kpac', label: 'Krông Pắc' },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setFarm(p.id)}
                  className={`font-shell-mono font-bold cursor-pointer ${
                    farm === p.id ? 'bg-[#F47C5B] text-[#22100B]' : 'bg-black/25 text-[#D6BFB4]'
                  }`}
                  style={{ borderRadius: '4px', padding: '5px 2px', fontSize: '8.5px' }}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Fermentation + QR Origin Passport */}
          <div className="col-span-6 flex flex-col justify-between" style={{ gap: '9px' }}>
            <div
              className="border border-[#F47C5B]/20 bg-[#351B14]"
              style={{ borderRadius: '8px', padding: '10px 11px' }}
            >
              <div className="flex items-center justify-between font-shell-mono font-bold" style={{ fontSize: '8.5px' }}>
                <span className="text-[#F47C5B]">LÊN MEN 6 NGÀY</span>
                <span>ĐỈNH 49°C</span>
              </div>
              <div className="grid grid-cols-6 items-end" style={{ marginTop: '7px', height: '60px', gap: '5px' }}>
                {[31, 36, 43, 47, 49, 46].map((t, i) => (
                  <div key={i} className="flex h-full flex-col items-center justify-end" style={{ gap: '2px' }}>
                    <div
                      className="w-full"
                      style={{
                        borderRadius: '2px 2px 0 0',
                        height: `${Math.round((t / 52) * 100)}%`,
                        backgroundColor: i >= 3 ? '#F47C5B' : 'rgba(253,246,238,0.35)',
                      }}
                    />
                    <span className="font-shell-mono text-[#D6BFB4]" style={{ fontSize: '7.5px' }}>
                      N{i + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="flex items-center justify-between bg-[#FDF6EE] text-[#2A150F]"
              style={{ borderRadius: '8px', padding: '10px 12px', gap: '8px' }}
            >
              <div className="min-w-0">
                <div className="font-shell-mono font-bold text-[#C24123]" style={{ fontSize: '8px' }}>
                  TRUY XUẤT NGUỒN GỐC
                </div>
                <div
                  className="truncate font-bold"
                  style={{ fontFamily: project.artisticFontFamily, fontSize: '12.5px', marginTop: '1px' }}
                >
                  Hộ ông Y Blưk
                </div>
                <div className="flex items-center text-[#5C3A2E]" style={{ fontSize: '8.5px', gap: '3px', marginTop: '2px' }}>
                  <MapPin className="shrink-0" style={{ width: '10px', height: '10px' }} aria-hidden="true" />
                  <span className="truncate">{farmData.name} · {barPct}%</span>
                </div>
              </div>
              <QrCode className="shrink-0 text-[#2A150F]" style={{ width: '36px', height: '36px' }} aria-hidden="true" />
            </div>
          </div>
        </div>

        <div
          className="flex items-center justify-between border-t border-[#F47C5B]/20"
          style={{ paddingTop: '8px', fontSize: '9.5px' }}
        >
          <span className="truncate text-[#D6BFB4]">{farmData.note}</span>
          <span className="font-shell-mono shrink-0 font-bold text-[#F47C5B]">Độ ẩm 6.8%</span>
        </div>
      </div>
    </MockupPhotoStage>
  );
}

/* 06. VỌNG ÂM — Modular Steel Turntable Console Display (1376x768, screen at x=433, y=169, 510x296) */
function VongAmSwissPlayerUi({ project }: { project: CaseStudy }) {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const tracks = [
    { side: 'A1', title: 'Tiếng Vang Bê Tông', duration: '06:42', tempo: '94 BPM' },
    { side: 'A2', title: 'Tần Số Sông Hồng', duration: '08:15', tempo: '108 BPM' },
    { side: 'B1', title: 'Hơi Thở Máy Dệt', duration: '07:30', tempo: '82 BPM' },
    { side: 'B2', title: 'Kết Khúc Hà Nội', duration: '05:18', tempo: '76 BPM' },
  ];

  const activeTrack = tracks[trackIndex] ?? tracks[0];

  return (
    <MockupPhotoStage
      project={project}
      imagePath={PROJECT_CUSTOM_DIGITAL['vong-am']}
      imageAlt="Mockup màn hình nhôm xước đặt trên kệ thép không gỉ cạnh mâm đĩa than xanh coban và tai nghe phòng thu VỌNG ÂM"
      naturalWidth={1376}
      naturalHeight={768}
    >
      <div
        className="absolute flex flex-col justify-between overflow-hidden bg-[#0E2459] text-[#F8FAFC]"
        style={{
          left: '433px',
          top: '169px',
          width: '510px',
          height: '296px',
          borderRadius: '2px',
          border: '2px solid #080A0E',
        }}
      >
        {/* Row 1: Strict Swiss-Grid 4-Column Header */}
        <div className="grid grid-cols-6 border-b border-white/20">
          <div
            className="col-span-2 flex items-center border-r border-white/20"
            style={{ gap: '6px', padding: '7px 10px' }}
          >
            <ProjectLogo
              projectId={project.id}
              inkColor="#F8FAFC"
              accentColor="#FF6B7D"
              surfaceColor="#0E2459"
              decorative
              className="h-[15px] w-[15px] shrink-0"
            />
            <span className="font-bold" style={{ fontFamily: project.artisticFontFamily, fontSize: '12px' }}>
              VỌNG ÂM
            </span>
          </div>
          <div
            className="flex items-center justify-center border-r border-white/20 font-shell-mono font-semibold"
            style={{ fontSize: '8.5px' }}
          >
            VA-014
          </div>
          <div
            className="flex items-center justify-center border-r border-white/20 font-shell-mono font-semibold"
            style={{ fontSize: '8.5px' }}
          >
            33 RPM
          </div>
          <div
            className="col-span-2 flex items-center justify-center bg-[#FF6B7D] font-shell-mono font-bold text-[#0E2459]"
            style={{ fontSize: '8.5px' }}
          >
            180G VINYL · 142/500
          </div>
        </div>

        {/* Main 6-Col Matrix */}
        <div className="grid flex-1 grid-cols-6 overflow-hidden">
          {/* Left 2 Cols: Synchronized Spinning Vinyl Disc */}
          <div
            className="col-span-2 flex flex-col items-center justify-between border-r border-white/20"
            style={{ padding: '10px' }}
          >
            <div className="flex w-full items-center justify-between font-shell-mono" style={{ fontSize: '8px' }}>
              <span className="text-[#FF6B7D]">SIDE A</span>
              <span className="text-white/70">680.000đ</span>
            </div>

            <svg
              viewBox="0 0 140 140"
              className={isPlaying ? 'animate-[spin_10s_linear_infinite]' : ''}
              style={{ width: '112px', height: '112px' }}
              aria-hidden="true"
            >
              <circle cx="70" cy="70" r="66" fill="#133380" stroke="rgba(248,250,252,0.45)" strokeWidth="1.5" />
              <circle cx="70" cy="70" r="54" fill="none" stroke="rgba(248,250,252,0.18)" strokeWidth="0.9" />
              <circle cx="70" cy="70" r="42" fill="none" stroke="rgba(248,250,252,0.18)" strokeWidth="0.9" />
              <circle cx="70" cy="70" r="24" fill="#FF6B7D" />
              <circle cx="70" cy="70" r="4.5" fill="#0E2459" />
              <text x="70" y="61" textAnchor="middle" fill="#0E2459" fontSize="6" fontWeight="bold" fontFamily="monospace">
                VỌNG ÂM
              </text>
              <text x="70" y="83" textAnchor="middle" fill="#0E2459" fontSize="5.5" fontWeight="bold" fontFamily="monospace">
                33 RPM
              </text>
            </svg>

            <div
              className="flex w-full items-center justify-between border-t border-white/20 font-shell-mono text-white/80"
              style={{ paddingTop: '6px', fontSize: '7.5px' }}
            >
              <Disc3 className="text-[#FF6B7D]" style={{ width: '10px', height: '10px' }} aria-hidden="true" />
              <span>Hà Nội · 63 Hàng Bông</span>
            </div>
          </div>

          {/* Right 4 Cols: Title + Interactive Track Sequencer + Transport */}
          <div className="col-span-4 flex flex-col justify-between">
            <div className="border-b border-white/20" style={{ padding: '8px 13px' }}>
              <div
                className="font-bold leading-tight text-white"
                style={{ fontFamily: project.artisticFontFamily, fontSize: '16px' }}
              >
                Đêm Nhà Máy 01 — Bản thu trực tiếp
              </div>
            </div>

            <div className="divide-y divide-white/20">
              {tracks.map((track, idx) => {
                const active = idx === trackIndex;
                return (
                  <button
                    key={track.side}
                    type="button"
                    onClick={() => {
                      setTrackIndex(idx);
                      setIsPlaying(true);
                    }}
                    className={`flex w-full items-center justify-between text-left cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#FF6B7D] text-[#0E2459]'
                        : 'hover:bg-white/[0.08] text-[#F8FAFC]'
                    }`}
                    style={{ padding: '7px 13px' }}
                  >
                    <div className="flex items-center min-w-0" style={{ gap: '8px' }}>
                      <span className="font-shell-mono font-bold shrink-0" style={{ fontSize: '9.5px' }}>
                        {track.side}
                      </span>
                      <span className="truncate font-semibold" style={{ fontSize: '10px' }}>
                        {track.title}
                      </span>
                    </div>
                    <div
                      className="flex items-center shrink-0 font-shell-mono font-bold tabular-nums"
                      style={{ gap: '10px', fontSize: '9px' }}
                    >
                      <span className={active ? 'opacity-80' : 'text-white/55'}>{track.tempo}</span>
                      <span>{track.duration}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              className="flex items-center justify-between border-t border-white/20 bg-[#091A44]"
              style={{ padding: '7px 13px', gap: '8px' }}
            >
              <div className="flex items-center min-w-0" style={{ gap: '8px' }}>
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Tạm dừng bản thu' : 'Phát bản thu'}
                  className="flex shrink-0 items-center justify-center rounded-full bg-[#FF6B7D] text-[#0E2459] cursor-pointer"
                  style={{ width: '24px', height: '24px' }}
                >
                  {isPlaying ? (
                    <Pause style={{ width: '11px', height: '11px' }} />
                  ) : (
                    <Play style={{ width: '11px', height: '11px' }} />
                  )}
                </button>
                <div className="min-w-0">
                  <div className="truncate font-bold" style={{ fontSize: '10px' }}>
                    {activeTrack.side} · {activeTrack.title}
                  </div>
                </div>
              </div>
              <span
                className="font-shell-mono shrink-0 font-bold text-[#FF6B7D] tabular-nums"
                style={{ fontSize: '9px' }}
              >
                03:18 / {activeTrack.duration}
              </span>
            </div>
          </div>
        </div>
      </div>
    </MockupPhotoStage>
  );
}

/* 07. SKYCAMPING ADVENTURE — Modern Designer Trail Elevation & Glamping Booking Tablet UI (1376x768, screen at 369..1007 x 156..612) */
function SkycampingExpeditionUi({ project }: { project: CaseStudy }) {
  const [routeIdx, setRouteIdx] = useState(0);
  const [booked, setBooked] = useState(false);

  const routes = useMemo(
    () => [
      {
        code: 'SCP-01',
        name: 'Đỉnh Pha Luông',
        elevation: '2.000m',
        cloudChance: '96%',
        temp: '13°C',
        tentsLeft: '03 Lều Dome',
        distance: '10.4 km · Cấp 3',
        path: 'M8,76 C45,74 78,48 124,42 C164,37 196,18 240,22 C276,26 300,48 336,54',
      },
      {
        code: 'SCP-02',
        name: 'Rừng Thông Bản Áng',
        elevation: '1.050m',
        cloudChance: '88%',
        temp: '16°C',
        tentsLeft: '05 Lều Khung Gỗ',
        distance: '4.8 km · Cấp 1',
        path: 'M8,78 C52,70 96,58 142,40 C186,24 222,34 268,38 C298,42 316,58 336,62',
      },
      {
        code: 'SCP-03',
        name: 'Đồi Chè Cao Nguyên',
        elevation: '1.250m',
        cloudChance: '92%',
        temp: '15°C',
        tentsLeft: '04 Lều Thung Lũng',
        distance: '6.2 km · Cấp 2',
        path: 'M8,72 C48,66 86,32 134,36 C178,40 218,22 256,28 C292,34 318,52 336,58',
      },
    ],
    []
  );

  const active = routes[routeIdx] ?? routes[0];

  return (
    <MockupPhotoStage
      project={project}
      imagePath={PROJECT_CUSTOM_DIGITAL.skycamping}
      imageAlt={`Mockup máy tính bảng hiển thị bản đồ độ cao và đặt lịch cắm trại ${project.brandName} đặt cạnh la bàn đồng và bản đồ địa hình`}
      naturalWidth={1376}
      naturalHeight={768}
    >
      <div
        className="absolute flex flex-col justify-between overflow-hidden bg-[#ECF4F6] text-[#0F3931]"
        style={{
          left: '369px',
          top: '156px',
          width: '638px',
          height: '456px',
          borderRadius: '16px',
          padding: '18px 20px',
          border: '2px solid #091B20',
        }}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-[#0F3931]/14 pb-[10px]">
          <div className="flex items-center gap-[9px]">
            <ProjectLogo
              projectId={project.id}
              inkColor="#0F3931"
              accentColor="#0369A1"
              surfaceColor="#ECF4F6"
              decorative
              className="h-[24px] w-[24px] shrink-0"
            />
            <div>
              <div
                className="font-bold leading-none"
                style={{ fontFamily: project.artisticFontFamily, fontSize: '13.5px', letterSpacing: '-0.02em' }}
              >
                SKYCAMPING ADVENTURE
              </div>
              <div className="font-shell-mono text-[8px] font-semibold text-[#0369A1]">
                CỔNG ĐẶT TRẠI &amp; BẢN ĐỒ ĐỊA HÌNH · MỘC CHÂU
              </div>
            </div>
          </div>

          <div className="flex items-center gap-[6px]">
            <span className="rounded bg-[#0369A1]/12 px-[8px] py-[4px] font-shell-mono text-[8.5px] font-bold text-[#0369A1]">
              BÌNH MINH 05:30
            </span>
            <span className="rounded bg-[#0F3931] px-[8px] py-[4px] font-shell-mono text-[8.5px] font-bold text-[#ECF4F6]">
              {active.elevation}
            </span>
          </div>
        </div>

        {/* Route Selector Tabs */}
        <div className="grid grid-cols-3 gap-[8px] pt-[10px]">
          {routes.map((r, i) => {
            const selected = i === routeIdx;
            return (
              <button
                key={r.code}
                type="button"
                onClick={() => {
                  setRouteIdx(i);
                  setBooked(false);
                }}
                className={`rounded-lg border px-[10px] py-[7px] text-left cursor-pointer transition-colors ${
                  selected
                    ? 'border-[#0369A1] bg-[#0369A1] text-[#F8FCFE]'
                    : 'border-[#0F3931]/16 bg-white/65 text-[#0F3931] hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between font-shell-mono text-[8px] font-bold">
                  <span className={selected ? 'text-[#BAE6FD]' : 'text-[#0369A1]'}>{r.code}</span>
                  <span>{r.elevation}</span>
                </div>
                <div className="mt-[2px] truncate text-[11px] font-bold">{r.name}</div>
              </button>
            );
          })}
        </div>

        {/* Interactive Middle Stage: Topographic Profile + Atmospheric Metrics */}
        <div className="grid flex-1 grid-cols-12 gap-[12px] py-[10px]">
          <div className="col-span-8 flex flex-col justify-between rounded-xl border border-[#0F3931]/14 bg-white/80 p-[12px]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-[6px] font-shell-mono text-[8.5px] font-bold text-[#0369A1]">
                <MapPin className="h-[11px] w-[11px]" aria-hidden="true" />
                <span>BIỂU ĐỒ ĐỘ CAO · {active.distance}</span>
              </div>
              <span className="font-shell-mono text-[8.5px] text-[#2C564D]">20°50&apos;N 104°38&apos;E</span>
            </div>

            <svg viewBox="0 0 344 92" className="my-auto h-[108px] w-full" aria-hidden="true">
              <defs>
                <linearGradient id="scpElevFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0369A1" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#0F3931" stopOpacity="0.04" />
                </linearGradient>
              </defs>
              <line x1="8" y1="24" x2="336" y2="24" stroke="rgba(15,57,49,0.10)" strokeDasharray="3 3" />
              <line x1="8" y1="54" x2="336" y2="54" stroke="rgba(15,57,49,0.10)" strokeDasharray="3 3" />
              <path d={`${active.path} L336,88 L8,88 Z`} fill="url(#scpElevFill)" />
              <path d={active.path} fill="none" stroke="#0369A1" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="240" cy="24" r="5" fill="#0F3931" stroke="#F8FCFE" strokeWidth="2" />
            </svg>

            <div className="flex items-center justify-between border-t border-[#0F3931]/12 pt-[7px] font-shell-mono text-[8.5px]">
              <span>TRẠM XUẤT PHÁT · 1.050M</span>
              <span className="font-bold text-[#0369A1]">ĐỈNH SĂN MÂY · {active.elevation}</span>
            </div>
          </div>

          {/* Right Live Telemetry Column */}
          <div className="col-span-4 flex flex-col justify-between gap-[8px]">
            <div className="rounded-xl border border-[#0369A1]/22 bg-[#0369A1]/10 p-[10px]">
              <div className="font-shell-mono text-[8px] font-bold text-[#0369A1]">XÁC SUẤT BIỂN MÂY</div>
              <div
                className="mt-[2px] font-bold leading-none text-[#0F3931]"
                style={{ fontFamily: project.artisticFontFamily, fontSize: '26px' }}
              >
                {active.cloudChance}
              </div>
              <div className="mt-[4px] font-shell-mono text-[8px] text-[#2C564D]">Gió Đông Nam · 8 km/h</div>
            </div>

            <div className="rounded-xl border border-[#0F3931]/15 bg-[#0F3931] p-[10px] text-[#ECF4F6]">
              <div className="font-shell-mono text-[8px] text-[#7DD3FC]">NHIỆT ĐỘ ĐÊM &amp; SỨC CHỨA</div>
              <div className="mt-[4px] flex items-baseline justify-between">
                <span className="font-bold text-[19px]" style={{ fontFamily: project.artisticFontFamily }}>
                  {active.temp}
                </span>
                <span className="font-shell-mono text-[8.5px] font-bold text-[#7DD3FC]">
                  {active.tentsLeft}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-[6px] rounded-xl border border-[#0F3931]/14 bg-white/75 px-[10px] py-[8px] font-shell-mono text-[8.5px]">
              <Calendar className="h-[12px] w-[12px] shrink-0 text-[#0369A1]" aria-hidden="true" />
              <span className="truncate font-semibold">Thứ 7 · 23/05/2026</span>
            </div>
          </div>
        </div>

        {/* Interactive Footer CTA */}
        <div className="flex items-center justify-between border-t border-[#0F3931]/14 pt-[10px]">
          <div className="font-shell-mono text-[9px] font-semibold text-[#2C564D]">
            {booked
              ? `ĐÃ GIỮ CHỖ TẠI ${active.name.toUpperCase()} (${active.elevation})`
              : `BAO GỒM LỀU GLAMPING, BỮA TỐI RỪNG THÔNG & HƯỚNG DẪN VIÊN SCP`}
          </div>
          <button
            type="button"
            onClick={() => setBooked((b) => !b)}
            className={`inline-flex items-center gap-[6px] rounded-lg px-[14px] py-[8px] font-shell-mono text-[9.5px] font-bold cursor-pointer transition-colors ${
              booked
                ? 'bg-[#0F3931] text-[#ECF4F6]'
                : 'bg-[#0369A1] text-[#F8FCFE] hover:bg-[#0284C7]'
            }`}
          >
            {booked && <Check className="h-[12px] w-[12px]" aria-hidden="true" />}
            <span>{booked ? 'ĐÃ XÁC NHẬN CHUYẾN ĐI' : 'ĐẶT LỊCH CẮM TRẠI'}</span>
          </button>
        </div>
      </div>
    </MockupPhotoStage>
  );
}

export function DigitalUiShowcase({ project }: DigitalUiShowcaseProps) {
  switch (project.id) {
    case 'khora':
      return <KhoraAcousticUi project={project} />;
    case 'vuon-suong':
      return <VuonSuongBotanicalUi project={project} />;
    case 'tram-may':
      return <TramMayMobileTrioUi project={project} />;
    case 'khoi-09':
      return <Khoi09CadWorkstationUi project={project} />;
    case 'dat-do':
      return <DatDoTabletOriginUi project={project} />;
    case 'vong-am':
      return <VongAmSwissPlayerUi project={project} />;
    case 'skycamping':
      return <SkycampingExpeditionUi project={project} />;
    default:
      return <KhoraAcousticUi project={project} />;
  }
}
