import { useEffect, useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { CommercialPoster } from '../data/posters';
import { Language } from '../utils/region';

interface CommercialPosterArtworkProps {
  poster: CommercialPoster;
  lang: Language;
  className?: string;
}

/**
 * Renders 4 completely distinct A2 vertical (420 x 594 mm) commercial advertising posters.
 * Each discipline features its own bespoke layout architecture, vibrant high-saturation palette,
 * graphic geometry, realistic photography framing, and generous Vietnamese diacritic spacing.
 */
export function CommercialPosterArtwork({
  poster,
  lang,
  className = '',
}: CommercialPosterArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [poster.imagePath]);

  const isEn = lang === 'en';
  const campaignName = isEn ? poster.campaignNameEn : poster.campaignName;
  const tagline = isEn ? poster.taglineEn : poster.tagline;
  const message = isEn ? poster.messageEn : poster.message;
  const details = isEn ? poster.supportingDetailsEn : poster.supportingDetails;
  const ctaLabel = isEn ? poster.ctaLabelEn : poster.ctaLabel;
  const badgeText = isEn ? poster.badgeTextEn : poster.badgeText;
  const imageAlt = isEn ? poster.imageAltEn : poster.imageAlt;

  const renderPhoto = (extraClassName = 'object-cover object-center') =>
    !imgFailed ? (
      <img
        src={poster.imagePath}
        alt={imageAlt}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${extraClassName}`.trim()}
      />
    ) : (
      <div
        className="flex h-full w-full flex-col items-center justify-center gap-[2cqw] p-[6cqw] text-center text-white"
        style={{
          background: `linear-gradient(135deg, ${poster.swatches[0]?.hex ?? '#222'} 0%, ${poster.swatches[1]?.hex ?? '#444'} 100%)`,
        }}
      >
        <Sparkles className="h-[8cqw] w-[8cqw] opacity-80" aria-hidden="true" />
        <div className="font-bold" style={{ fontSize: '4.5cqw' }}>
          {poster.brandName}
        </div>
      </div>
    );

  // ============================================================================
  // 01. FASHION & LIFESTYLE — VERVE STUDIO
  // Architecture: Left Vertical Acid-Lime Editorial Spine + Full Cobalt Lookbook
  // Photo + Staggered Slanted Display Type + Crisp White/Magenta Corner Strip
  // ============================================================================
  if (poster.discipline === 'fashion') {
    const line1 = isEn ? 'BREAK THE' : 'BỨT PHÁ';
    const line2 = isEn ? 'SPECTRUM' : 'SẮC MÀU';

    return (
      <div
        className={`relative aspect-[420/594] w-full overflow-hidden bg-[#0047FF] select-none ${className}`.trim()}
        style={{ containerType: 'inline-size' }}
      >
        {/* Main Right-Shifted Fashion Lookbook Photography */}
        <div className="absolute inset-y-0 left-[12.5%] right-0">
          {renderPhoto('object-cover object-[58%_18%]')}
        </div>

        {/* Vibrant Diagonal Hot-Magenta Graphic Triangle (Top-Right Accent) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 420 594"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <polygon points="275,0 420,0 420,165" fill="#FF1E7A" />
          <polygon points="340,0 420,0 420,96" fill="#28056B" />
          <line x1="18%" y1="31%" x2="39%" y2="31%" stroke="#D9FF00" strokeWidth="2.5" />
          <circle cx="88%" cy="46%" r="36" fill="none" stroke="#D9FF00" strokeWidth="2" strokeDasharray="5 5" />
        </svg>

        {/* Left Full-Height Vertical Acid-Lime Typographic Spine */}
        <div className="relative z-20 flex h-full w-[12.5%] flex-col items-center justify-between border-r-[0.45cqw] border-[#28056B] bg-[#D9FF00] py-[3.8cqw] text-[#1A0345]">
          <div
            className="font-extrabold tracking-[0.14em]"
            style={{ fontFamily: "'Unbounded', sans-serif", fontSize: '2.4cqw' }}
          >
            26
          </div>

          <div className="flex items-center justify-center overflow-hidden">
            <span
              className="whitespace-nowrap font-extrabold uppercase tracking-[0.22em]"
              style={{
                writingMode: 'vertical-rl',
                transform: 'rotate(180deg)',
                fontFamily: "'Unbounded', sans-serif",
                fontSize: '2.15cqw',
              }}
            >
              {poster.brandName} · {campaignName}
            </span>
          </div>

          <div className="flex flex-col items-center gap-[0.6cqw]" aria-hidden="true">
            <div className="flex h-[5.4cqw] items-stretch gap-[0.45cqw]">
              <span className="w-[0.45cqw] bg-[#1A0345]" />
              <span className="w-[0.8cqw] bg-[#FF1E7A]" />
              <span className="w-[0.4cqw] bg-[#1A0345]" />
              <span className="w-[0.9cqw] bg-[#1A0345]" />
              <span className="w-[0.45cqw] bg-[#FF1E7A]" />
            </div>
            <span className="font-shell-mono font-bold" style={{ fontSize: '1.45cqw' }}>
              A2
            </span>
          </div>
        </div>

        {/* Staggered Display Typography Top-Left Over Open Cobalt Sky */}
        <div className="pointer-events-none absolute left-[16.5%] right-[5%] top-[4.5cqw] z-20">
          <div className="flex items-center justify-between">
            <span
              className="bg-[#28056B] px-[2.4cqw] py-[0.8cqw] font-bold tracking-[0.16em] text-[#D9FF00]"
              style={{ fontFamily: "'Unbounded', sans-serif", fontSize: '2.05cqw' }}
            >
              {badgeText}
            </span>
          </div>

          <div className="mt-[2.8cqw] flex flex-col items-start gap-[1.8cqw]">
            <div
              className="inline-block bg-[#FF1E7A] px-[2.8cqw] py-[1.2cqw] font-extrabold uppercase leading-[1.28] text-white shadow-[0.8cqw_0.8cqw_0_#28056B]"
              style={{
                fontFamily: "'Unbounded', sans-serif",
                fontSize: '7.4cqw',
                transform: 'rotate(-2deg)',
              }}
            >
              {line1}
            </div>
            <div
              className="ml-[5.2cqw] inline-block bg-[#28056B] px-[2.8cqw] py-[1.2cqw] font-extrabold uppercase leading-[1.28] text-[#D9FF00] shadow-[0.8cqw_0.8cqw_0_#FF1E7A]"
              style={{
                fontFamily: "'Unbounded', sans-serif",
                fontSize: '7.4cqw',
                transform: 'rotate(1.2deg)',
              }}
            >
              {line2}
            </div>
          </div>
        </div>

        {/* Floating Starburst Limited Edition Stamp */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="pointer-events-none absolute right-[4.2cqw] top-[36cqw] z-20 h-[15cqw] w-[15cqw] drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)]"
        >
          <polygon
            points="60,4 73,41 112,28 84,58 116,82 76,84 82,118 54,90 20,114 34,76 4,60 40,48 24,14 54,38"
            fill="#D9FF00"
          />
          <text
            x="60"
            y="57"
            textAnchor="middle"
            fill="#28056B"
            fontFamily="'Unbounded', sans-serif"
            fontWeight="800"
            fontSize="16"
          >
            24
          </text>
          <text
            x="60"
            y="74"
            textAnchor="middle"
            fill="#FF1E7A"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="800"
            fontSize="11"
          >
            LOOKS
          </text>
        </svg>

        {/* Bottom-Right Hard-Edge Crisp White Editorial Strip + Diagonal Magenta CTA */}
        <div className="absolute bottom-0 left-[12.5%] right-0 z-20 flex items-stretch border-t-[0.55cqw] border-[#28056B] bg-white text-[#1A0345]">
          <div className="flex-1 px-[3.2cqw] py-[2.5cqw]">
            <div className="font-bold uppercase tracking-[0.1em] text-[#FF1E7A]" style={{ fontSize: '1.85cqw' }}>
              {tagline}
            </div>
            <p className="mt-[0.9cqw] leading-[1.42] text-[#28056B]" style={{ fontSize: '2.05cqw' }}>
              {message}
            </p>
            <div className="mt-[1.2cqw] flex flex-wrap gap-x-[1.8cqw] font-bold text-[#0047FF]" style={{ fontSize: '1.8cqw' }}>
              {details.map((d, idx) => (
                <span key={d}>
                  {idx > 0 ? '· ' : ''}
                  {d}
                </span>
              ))}
            </div>
          </div>

          <div
            className="flex w-[27%] shrink-0 flex-col items-center justify-center gap-[1cqw] bg-[#FF1E7A] px-[2cqw] text-center font-extrabold uppercase leading-[1.3] text-white"
            style={{ fontFamily: "'Unbounded', sans-serif", fontSize: '2.05cqw' }}
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="h-[3.4cqw] w-[3.4cqw] text-[#D9FF00]" aria-hidden="true" />
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // 02. FOOD & BEVERAGE — SUNNY CRUSH
  // Architecture: Modern Storefront / Mall-Lobby Retail Lightbox Poster
  // Sunny Citrus Top Header + Geometric Aqua/Berry Pop Frame + Splash Photo
  // + Combo Starburst Sticker + Multi-Color Bento Footer Strip (No CTA Button)
  // ============================================================================
  if (poster.discipline === 'food-beverage') {
    const headlineLine1 = isEn ? 'POP THE' : 'BẬT VỊ';
    const headlineLine2 = isEn ? 'FRESHNESS!' : 'TƯƠI VUI!';
    const flavorLeft = isEn ? 'MANGO · PASSIONFRUIT' : 'XOÀI CÁT · CHANH DÂY';
    const flavorRight = isEn ? 'STRAWBERRY · LIME' : 'DÂU TÂY · CHANH TƯƠI';

    return (
      <div
        className={`relative flex aspect-[420/594] w-full flex-col overflow-hidden bg-[#FFE100] text-[#250939] select-none ${className}`.trim()}
        style={{ containerType: 'inline-size' }}
      >
        {/* TOP HERO POP HEADER (shrink-0) */}
        <div className="relative z-20 shrink-0 bg-[#FFE100] px-[4.6cqw] pb-[2.2cqw] pt-[3.4cqw]">
          <div className="flex items-center justify-between gap-[1.8cqw]">
            <div className="flex min-w-0 items-center gap-[1.4cqw]">
              <span
                className="shrink-0 whitespace-nowrap bg-[#250939] px-[2.1cqw] py-[0.7cqw] font-extrabold tracking-[0.14em] text-[#FFE100]"
                style={{ fontFamily: "'Unbounded', sans-serif", fontSize: '2.05cqw' }}
              >
                {poster.brandName}
              </span>
              <span
                className="truncate whitespace-nowrap font-bold uppercase tracking-[0.08em] text-[#FF2A7A]"
                style={{ fontSize: '1.68cqw' }}
              >
                {campaignName}
              </span>
            </div>

            <span
              className="shrink-0 whitespace-nowrap rounded-md bg-[#00D4B6] px-[2cqw] py-[0.65cqw] font-extrabold uppercase tracking-[0.07em] text-[#250939]"
              style={{ fontSize: '1.65cqw' }}
            >
              {badgeText}
            </span>
          </div>

          <div className="mt-[2.0cqw] flex flex-wrap items-center gap-x-[1.8cqw] gap-y-[0.8cqw]">
            <span
              className="whitespace-nowrap font-extrabold uppercase leading-[1.2] tracking-[-0.02em] text-[#250939]"
              style={{ fontFamily: "'Unbounded', sans-serif", fontSize: '5.8cqw' }}
            >
              {headlineLine1}
            </span>
            <span
              className="inline-block whitespace-nowrap rounded-[1.4cqw] bg-[#FF5400] px-[2cqw] py-[0.35cqw] font-extrabold uppercase leading-[1.2] tracking-[-0.02em] text-white shadow-[0.55cqw_0.55cqw_0_#250939]"
              style={{ fontFamily: "'Unbounded', sans-serif", fontSize: '5.8cqw' }}
            >
              {headlineLine2}
            </span>
          </div>

          <p
            className="mt-[1.2cqw] font-bold tracking-[0.01em] text-[#250939]/90"
            style={{ fontSize: '2.0cqw' }}
          >
            {tagline}
          </p>
        </div>

        {/* MIDDLE RETAIL SHOWCASE STAGE (flex-1 min-h-0) — Aqua & Berry Geometric Backdrop + Drink Photo */}
        <div className="relative flex-1 min-h-0 overflow-hidden bg-[#00D4B6]">
          <svg
            aria-hidden="true"
            viewBox="0 0 420 360"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <polygon points="180,0 420,0 420,360 110,360" fill="#FF2A7A" />
            <polygon points="0,250 420,165 420,235 0,320" fill="#FFE100" opacity="0.35" />
            <circle cx="48" cy="64" r="32" fill="#FFE100" />
            <circle cx="382" cy="296" r="42" fill="#FF5400" />
          </svg>

          <div className="absolute inset-x-[4.4cqw] inset-y-[1.8cqw] overflow-hidden rounded-[3.2cqw] border-[0.65cqw] border-[#250939] bg-white shadow-[0_14px_32px_rgba(37,9,57,0.28)]">
            {renderPhoto('object-cover object-[50%_54%]')}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%]"
              style={{
                background:
                  'linear-gradient(180deg, transparent 0%, rgba(37, 9, 57, 0.58) 100%)',
              }}
            />

            <div className="pointer-events-none absolute inset-x-[2.6cqw] bottom-[2.2cqw] flex items-center justify-between gap-[2cqw]">
              <span
                className="rounded-md bg-[#FFE100] px-[2cqw] py-[0.75cqw] font-extrabold uppercase tracking-[0.06em] text-[#250939] shadow-md"
                style={{ fontSize: '1.78cqw' }}
              >
                {flavorLeft}
              </span>
              <span
                className="rounded-md bg-white px-[2cqw] py-[0.75cqw] font-extrabold uppercase tracking-[0.06em] text-[#FF2A7A] shadow-md"
                style={{ fontSize: '1.78cqw' }}
              >
                {flavorRight}
              </span>
            </div>
          </div>

          <div
            className="pointer-events-none absolute left-[1.8cqw] top-[0.6cqw] z-30 flex h-[17cqw] w-[17cqw] flex-col items-center justify-center rounded-full border-[0.55cqw] border-[#250939] bg-[#FF5400] text-center text-white shadow-[0.55cqw_0.55cqw_0_#250939]"
            style={{ transform: 'rotate(-8deg)' }}
          >
            <span
              className="font-extrabold uppercase tracking-[0.08em] text-[#FFE100]"
              style={{ fontSize: '1.55cqw' }}
            >
              COMBO 2 LY
            </span>
            <span
              className="font-extrabold leading-[1.05] text-white"
              style={{ fontFamily: "'Unbounded', sans-serif", fontSize: '4.1cqw' }}
            >
              79K
            </span>
            <span
              className="mt-[0.2cqw] font-bold uppercase text-white/95"
              style={{ fontSize: '1.45cqw' }}
            >
              {isEn ? 'ALL DAY' : 'CẢ NGÀY'}
            </span>
          </div>
        </div>

        {/* BOTTOM STOREFRONT INFO STRIP (shrink-0) — Balanced Full-Width Text, No CTA Button */}
        <div className="relative z-20 shrink-0 bg-[#250939] text-white">
          <div className="px-[4.6cqw] py-[2.5cqw] text-center">
            <p
              className="mx-auto max-w-[94%] leading-[1.45] text-white/95"
              style={{ fontSize: '1.98cqw' }}
            >
              {message}
            </p>
            <div
              className="mt-[1.1cqw] flex flex-wrap items-center justify-center gap-x-[1.8cqw] gap-y-[0.5cqw] font-bold"
              style={{ fontSize: '1.76cqw' }}
            >
              <span className="text-[#FF7A3D]">{details[0]}</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span className="text-[#00D4B6]">{details[1]}</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span className="text-[#FFE100]">{details[2]}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // 03. ENTERTAINMENT & EVENTS — SONIC PULSE FEST
  // Architecture: Full 3-Band Swiss Brutalist Grid + Polygon-Clipped DJ Laser Stage
  // + Slanted Equalizer Strip + Split Orange Venue / Cyan Perforated Ticket Stub
  // ============================================================================
  if (poster.discipline === 'entertainment') {
    const line1 = isEn ? 'ELECTRIC' : 'NHỊP ĐẬP';
    const line2 = isEn ? 'PULSE 2026' : 'ÁNH SÁNG 2026';

    return (
      <div
        className={`relative flex aspect-[420/594] w-full flex-col overflow-hidden bg-[#080314] text-white select-none ${className}`.trim()}
        style={{ containerType: 'inline-size' }}
      >
        {/* BAND 1 (shrink-0) — High-Contrast Swiss Typographic Grid */}
        <div className="grid shrink-0 grid-cols-12 border-b-[0.55cqw] border-[#00F5FF]">
          <div className="col-span-8 flex flex-col justify-between border-r-[0.55cqw] border-[#00F5FF] bg-[#0B041D] p-[4.0cqw]">
            <div className="flex items-center justify-between gap-[1.5cqw]">
              <span
                className="font-extrabold tracking-[0.14em] text-[#00F5FF]"
                style={{ fontFamily: "'Unbounded', sans-serif", fontSize: '2.1cqw' }}
              >
                {poster.brandName}
              </span>
              <span className="font-shell-mono font-bold text-[#B983FF]" style={{ fontSize: '1.75cqw' }}>
                {campaignName}
              </span>
            </div>

            <div className="mt-[1.8cqw] flex flex-col items-start gap-[1.2cqw]">
              <div
                className="bg-[#7B00FF] px-[2.2cqw] py-[0.5cqw] font-extrabold uppercase leading-[1.2] text-white"
                style={{ fontFamily: "'Big Shoulders Display', sans-serif", fontSize: '9.0cqw' }}
              >
                {line1}
              </div>
              <div
                className="font-extrabold uppercase leading-[1.2] text-[#00F5FF]"
                style={{ fontFamily: "'Big Shoulders Display', sans-serif", fontSize: '9.0cqw' }}
              >
                {line2}
              </div>
            </div>
          </div>

          <div className="col-span-4 flex flex-col items-center justify-between bg-[#FF4800] p-[3.0cqw] text-center text-[#080314]">
            <span className="font-extrabold uppercase tracking-[0.16em]" style={{ fontSize: '1.85cqw' }}>
              {badgeText}
            </span>
            <div
              className="font-extrabold leading-[1.08]"
              style={{ fontFamily: "'Big Shoulders Display', sans-serif", fontSize: '10.4cqw' }}
            >
              18–19
            </div>
            <div className="w-full border-t-[0.4cqw] border-[#080314] pt-[1cqw] font-extrabold uppercase tracking-wider" style={{ fontSize: '2.0cqw' }}>
              THÁNG 07 · 2026
            </div>
          </div>
        </div>

        {/* BAND 2 (flex-1 min-h-0) — Polygon-Clipped DJ Laser Stage Window */}
        <div className="relative flex-1 min-h-0 overflow-hidden bg-[#160536]">
          <div
            className="absolute inset-[2.4cqw]"
            style={{
              clipPath: 'polygon(0 3%, 96% 0, 100% 96%, 4% 100%)',
            }}
          >
            {renderPhoto('object-cover object-center')}
          </div>

          <svg
            aria-hidden="true"
            viewBox="0 0 420 260"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
          >
            <circle cx="210" cy="130" r="95" fill="none" stroke="#00F5FF" strokeWidth="1.5" strokeDasharray="7 5" />
            <circle cx="210" cy="130" r="68" fill="none" stroke="#FF4800" strokeWidth="1.5" />
          </svg>

          <div
            className="pointer-events-none absolute -left-[4cqw] bottom-[2.6cqw] z-10 flex w-[108%] items-center justify-between border-y-[0.45cqw] border-[#080314] bg-[#D9FF00] px-[5cqw] py-[0.8cqw] font-extrabold uppercase tracking-[0.14em] text-[#080314] shadow-lg"
            style={{
              transform: 'rotate(-2.2deg)',
              fontFamily: "'Big Shoulders Display', sans-serif",
              fontSize: '3.3cqw',
            }}
          >
            <span>{details[2]}</span>
            <span>●</span>
            <span>3 STAGES</span>
          </div>
        </div>

        {/* BAND 3 (shrink-0) — Split Ultraviolet Venue Info + Perforated Cyan Ticket Stub */}
        <div className="grid shrink-0 grid-cols-12 border-t-[0.55cqw] border-[#00F5FF]">
          <div className="col-span-7 flex flex-col justify-between bg-[#210654] p-[3.2cqw] text-white">
            <div>
              <div className="font-bold uppercase tracking-[0.14em] text-[#D9FF00]" style={{ fontSize: '1.8cqw' }}>
                {tagline}
              </div>
              <p className="mt-[0.9cqw] leading-[1.42] text-[#E6DCFF]" style={{ fontSize: '1.98cqw' }}>
                {message}
              </p>
            </div>
            <div className="mt-[1.2cqw] font-bold text-[#00F5FF]" style={{ fontSize: '1.95cqw' }}>
              {details[1]} · {details[0]}
            </div>
          </div>

          <div className="relative col-span-5 flex flex-col items-center justify-between border-l-[0.5cqw] border-dashed border-[#080314] bg-[#00F5FF] p-[3.0cqw] text-center text-[#080314]">
            <span
              aria-hidden="true"
              className="absolute -left-[1.4cqw] -top-[1.4cqw] h-[2.8cqw] w-[2.8cqw] rounded-full bg-[#080314]"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-[1.4cqw] -left-[1.4cqw] h-[2.8cqw] w-[2.8cqw] rounded-full bg-[#080314]"
            />

            <div className="font-extrabold uppercase tracking-[0.14em]" style={{ fontSize: '1.85cqw' }}>
              EARLY BIRD PASS
            </div>

            <div
              className="font-extrabold leading-[1.2] text-[#080314]"
              style={{ fontFamily: "'Big Shoulders Display', sans-serif", fontSize: '5.2cqw' }}
            >
              -25% OFF
            </div>

            <div className="inline-flex w-full items-center justify-center gap-[0.8cqw] bg-[#080314] px-[2cqw] py-[1.35cqw] font-extrabold uppercase text-[#00F5FF]" style={{ fontSize: '1.9cqw' }}>
              <span>{ctaLabel}</span>
              <ArrowUpRight className="h-[2.4cqw] w-[2.4cqw]" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // 04. TRAVEL & EXPERIENCE — HORIZON VOYAGE
  // Architecture: High-Saturation Sunset-to-Turquoise Chromatic Poster
  // Flowing Fat Artistic Lobster Script + Sweeping Panorama + Coral-Gold Ledger
  // ============================================================================
  const travelLine1 = isEn ? 'Awaken New' : 'Đánh Thức';
  const travelLine2 = isEn ? 'Horizons' : 'Chân Trời Mới';

  return (
    <div
      className={`relative flex aspect-[420/594] w-full flex-col overflow-hidden text-white select-none ${className}`.trim()}
      style={{
        containerType: 'inline-size',
        background: 'linear-gradient(155deg, #FF1B6B 0%, #FF6B00 32%, #00B4D8 68%, #03045E 100%)',
      }}
    >
      {/* Glowing Vector Sun Rays & Topographic Wave Lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 594"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <radialGradient id="horizon-sun" cx="50%" cy="18%" r="36%">
            <stop offset="0%" stopColor="#FFE600" stopOpacity="0.95" />
            <stop offset="48%" stopColor="#FF5E36" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FF1B6B" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="210" cy="115" r="145" fill="url(#horizon-sun)" />
        <circle cx="210" cy="115" r="102" fill="none" stroke="rgba(255, 230, 0, 0.55)" strokeWidth="1.5" strokeDasharray="6 6" />
        <path d="M-20,520 Q120,492 220,520 T440,506" fill="none" stroke="rgba(0, 240, 255, 0.45)" strokeWidth="1.8" />
        <path d="M-20,542 Q120,514 220,542 T440,528" fill="none" stroke="rgba(255, 230, 0, 0.45)" strokeWidth="1.4" />
      </svg>

      {/* TOP SECTION (shrink-0) — Brand Crest + Plump Flowing Artistic Lobster Script */}
      <div className="relative z-10 shrink-0 px-[5cqw] pb-[2.0cqw] pt-[3.6cqw]">
        <div className="flex items-center justify-between gap-[2cqw]">
          <div className="inline-flex items-center gap-[1.5cqw] rounded-full bg-[#03045E]/80 px-[2.6cqw] py-[0.8cqw] ring-1 ring-[#FFE600]/60 backdrop-blur-xs">
            <span className="h-[1.8cqw] w-[1.8cqw] rounded-full bg-[#FFE600]" />
            <span
              className="font-bold tracking-[0.16em] text-white"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '2.2cqw' }}
            >
              {poster.brandName}
            </span>
          </div>

          <div className="flex items-center gap-[1.4cqw]">
            <span className="font-shell-mono rounded-full bg-[#03045E]/75 px-[2.2cqw] py-[0.7cqw] font-bold text-[#00F0FF]" style={{ fontSize: '1.78cqw' }}>
              20°44&apos;N · 107°03&apos;E
            </span>
            <span
              className="rounded-full bg-[#FFE600] px-[2.4cqw] py-[0.7cqw] font-extrabold text-[#03045E] shadow-md"
              style={{ fontSize: '1.8cqw' }}
            >
              {badgeText}
            </span>
          </div>
        </div>

        <div className="mt-[1.6cqw] flex flex-col items-center gap-[0.5cqw] text-center">
          <div
            className="whitespace-nowrap leading-[1.26] text-white"
            style={{
              fontFamily: "'Lobster', cursive",
              fontSize: '10.0cqw',
              letterSpacing: '0.01em',
              textShadow: '0 0.55cqw 1.6cqw rgba(3, 4, 94, 0.52)',
            }}
          >
            {travelLine1}
          </div>
          <div
            className="whitespace-nowrap leading-[1.28] text-[#FFE600]"
            style={{
              fontFamily: "'Lobster', cursive",
              fontSize: '11.2cqw',
              letterSpacing: '0.01em',
              textShadow: '0 0.55cqw 0 #9B0B43, 0 1cqw 2.4cqw rgba(3, 4, 94, 0.65)',
            }}
          >
            {travelLine2}
          </div>
        </div>

        <div className="mt-[1.1cqw] flex justify-center">
          <span
            className="rounded-md bg-[#03045E]/82 px-[2.6cqw] py-[0.75cqw] font-bold tracking-[0.06em] text-[#72EFDD]"
            style={{ fontSize: '2.1cqw' }}
          >
            {tagline}
          </span>
        </div>
      </div>

      {/* MIDDLE SECTION (flex-1 min-h-0) — Sweeping Angled Sunset & Lagoon Panorama Frame */}
      <div className="relative z-10 flex-1 min-h-0">
        <div
          className="absolute inset-x-[4.2cqw] inset-y-[1.4cqw] overflow-hidden rounded-[3cqw] border-[0.75cqw] border-[#FFE600] bg-[#03045E] shadow-[0_18px_42px_rgba(3,4,94,0.55)]"
        >
          {renderPhoto('object-cover object-center')}

          {/* Bottom-Left Electric Turquoise & Coral Diagonal Stamp Inside Panorama */}
          <div
            className="pointer-events-none absolute bottom-[2.2cqw] left-[2.2cqw] rounded-lg px-[2.4cqw] py-[1cqw] font-extrabold uppercase tracking-[0.12em] text-white shadow-lg"
            style={{
              background: 'linear-gradient(90deg, #FF1B6B 0%, #FF6B00 100%)',
              fontSize: '1.95cqw',
            }}
          >
            {campaignName}
          </div>

          <div
            className="pointer-events-none absolute right-[2.2cqw] top-[2.2cqw] rounded-lg bg-[#00F0FF] px-[2.2cqw] py-[0.85cqw] font-extrabold uppercase text-[#03045E] shadow-lg"
            style={{ fontSize: '1.85cqw' }}
          >
            VỊNH LAN HẠ · CÁT BÀ
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION (shrink-0) — Rich Ocean Navy Expedition Ledger + Sunset CTA */}
      <div className="relative z-10 shrink-0 px-[4.2cqw] pb-[3.4cqw] pt-[1.8cqw]">
        <div className="grid grid-cols-3 gap-[1.8cqw] rounded-[2cqw] border border-[#00F0FF]/45 bg-[#03045E]/88 px-[3cqw] py-[2cqw] backdrop-blur-md">
          <div>
            <div className="font-bold uppercase tracking-wider text-[#00F0FF]" style={{ fontSize: '1.62cqw' }}>
              {isEn ? 'DEPARTURE' : 'KHỞI HÀNH'}
            </div>
            <div className="mt-[0.35cqw] font-bold text-white" style={{ fontSize: '1.98cqw' }}>
              {details[0]}
            </div>
          </div>
          <div>
            <div className="font-bold uppercase tracking-wider text-[#FFE600]" style={{ fontSize: '1.62cqw' }}>
              {isEn ? 'HIGHLIGHTS' : 'TRẢI NGHIỆM'}
            </div>
            <div className="mt-[0.35cqw] font-bold text-white" style={{ fontSize: '1.98cqw' }}>
              {details[1]}
            </div>
          </div>
          <div>
            <div className="font-bold uppercase tracking-wider text-[#FF5E8E]" style={{ fontSize: '1.62cqw' }}>
              {isEn ? 'PACKAGE' : 'TRỌN GÓI'}
            </div>
            <div className="mt-[0.35cqw] font-extrabold text-[#FFE600]" style={{ fontSize: '1.98cqw' }}>
              {details[2]}
            </div>
          </div>
        </div>

        <div className="mt-[2cqw] flex items-center justify-between gap-[2.2cqw]">
          <p className="min-w-0 flex-1 font-medium leading-[1.42] text-[#EDF8FF]" style={{ fontSize: '1.98cqw' }}>
            {message}
          </p>

          <div
            className="inline-flex shrink-0 items-center gap-[1cqw] rounded-full px-[3.2cqw] py-[1.55cqw] font-extrabold uppercase text-[#03045E] shadow-[0_8px_22px_rgba(255,230,0,0.45)]"
            style={{
              background: 'linear-gradient(90deg, #FFE600 0%, #FF9F1C 100%)',
              fontSize: '1.95cqw',
            }}
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="h-[2.4cqw] w-[2.4cqw]" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}
