export type ProjectId =
  | 'khora'
  | 'vuon-suong'
  | 'tram-may'
  | 'khoi-09'
  | 'dat-do'
  | 'vong-am'
  | 'skycamping';

interface ProjectLogoProps {
  projectId: string;
  inkColor: string;
  accentColor: string;
  surfaceColor?: string;
  showConstructionGrid?: boolean;
  decorative?: boolean;
  className?: string;
}

export function ProjectLogo({
  projectId,
  inkColor,
  accentColor,
  surfaceColor = '#111214',
  showConstructionGrid = false,
  decorative = false,
  className = 'h-12 w-12',
}: ProjectLogoProps) {
  const gridStroke = inkColor;

  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? 'true' : undefined}
      aria-label={decorative ? undefined : `Biểu trưng thương hiệu ${projectId}`}
    >
      {/* Optional Construction & Clearspace Blueprint Grid */}
      {showConstructionGrid && (
        <g fill="none" stroke={gridStroke} strokeOpacity="0.24" strokeWidth="0.8">
          <rect x="10" y="10" width="100" height="100" strokeDasharray="3 3" />
          <line x1="60" y1="4" x2="60" y2="116" strokeDasharray="2 3" />
          <line x1="4" y1="60" x2="116" y2="60" strokeDasharray="2 3" />
          <line x1="10" y1="10" x2="110" y2="110" strokeOpacity="0.14" />
          <line x1="110" y1="10" x2="10" y2="110" strokeOpacity="0.14" />
          <circle cx="60" cy="60" r="46" strokeDasharray="2 2" />
          <circle cx="60" cy="60" r="24" strokeOpacity="0.16" />
        </g>
      )}

      {projectId === 'khora' && (
        <g>
          {/* KHORA: Split octagonal acoustic chamber + inner ring + solid vermilion core */}
          <polyline
            points="24,46 24,42 42,24 78,24 96,42 96,46"
            fill="none"
            stroke={inkColor}
            strokeWidth="4"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <polyline
            points="24,74 24,78 42,96 78,96 96,78 96,74"
            fill="none"
            stroke={inkColor}
            strokeWidth="4"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <line x1="60" y1="14" x2="60" y2="24" stroke={accentColor} strokeWidth="3.5" />
          <line x1="60" y1="96" x2="60" y2="106" stroke={accentColor} strokeWidth="3.5" />
          <circle cx="60" cy="60" r="21" fill="none" stroke={accentColor} strokeWidth="2.5" />
          <circle cx="60" cy="60" r="12" fill={accentColor} />
          <circle cx="60" cy="60" r="3.5" fill={surfaceColor} />
        </g>
      )}

      {projectId === 'vuon-suong' && (
        <g>
          {/* VƯỜN SƯƠNG: Tall botanical arch capsule + morning dewdrop + 3 crisp pine V-sprigs */}
          <rect
            x="28"
            y="16"
            width="64"
            height="88"
            rx="32"
            fill="none"
            stroke={accentColor}
            strokeWidth="3.2"
          />
          <rect
            x="34"
            y="22"
            width="52"
            height="76"
            rx="26"
            fill="none"
            stroke={accentColor}
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          {/* Crisp geometric dewdrop */}
          <path
            d="M60 30 C67 40, 69 45, 69 50 A9 9 0 0 1 51 50 C51 45, 53 40, 60 30 Z"
            fill={accentColor}
          />
          <path
            d="M56.5 49 A3.5 3.5 0 0 0 60 53.5"
            fill="none"
            stroke={surfaceColor}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Three clean symmetrical pine needles */}
          <line x1="60" y1="64" x2="60" y2="91" stroke={inkColor} strokeWidth="2.6" strokeLinecap="round" />
          <polyline
            points="44,72 60,86 76,72"
            fill="none"
            stroke={inkColor}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="48,63 60,74 72,63"
            fill="none"
            stroke={inkColor}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {projectId === 'tram-may' && (
        <g>
          {/* TRẠM MÂY: Crisp rounded-square seal + 3 geometric tea leaves + dual cloud waves */}
          <rect
            x="18"
            y="18"
            width="84"
            height="84"
            rx="16"
            fill="none"
            stroke={accentColor}
            strokeWidth="3.8"
          />
          <rect
            x="24"
            y="24"
            width="72"
            height="72"
            rx="11"
            fill="none"
            stroke={accentColor}
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          {/* Top symmetrical mist wave */}
          <path
            d="M32 39 Q46 31 60 39 Q74 31 88 39"
            fill="none"
            stroke={inkColor}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Three geometric tea leaves */}
          <path d="M60 72 C55 59, 55 48, 60 40 C65 48, 65 59, 60 72 Z" fill={accentColor} />
          <path d="M57 73 C47 65, 43 56, 44 47 C52 53, 56 63, 57 73 Z" fill={accentColor} fillOpacity="0.9" />
          <path d="M63 73 C73 65, 77 56, 76 47 C68 53, 64 63, 63 73 Z" fill={accentColor} fillOpacity="0.9" />
          {/* Two clean lower cloud wave lines */}
          <path
            d="M31 80 Q45.5 72 60 80 Q74.5 72 89 80"
            fill="none"
            stroke={inkColor}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M37 88 Q48.5 82 60 88 Q71.5 82 83 88"
            fill="none"
            stroke={inkColor}
            strokeOpacity="0.7"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      )}

      {projectId === 'khoi-09' && (
        <g>
          {/* KHỐI 09: Solid cantilevered brutalist L-monolith + sharp 45-deg golden light beam wedge */}
          <polygon
            points="22,20 48,20 48,72 98,72 98,98 22,98"
            fill={inkColor}
          />
          <polygon
            points="48,20 55,27 55,65 91,65 98,72 48,72"
            fill={inkColor}
            fillOpacity="0.35"
          />
          <polygon points="58,62 96,24 96,62" fill={accentColor} />
        </g>
      )}

      {projectId === 'dat-do' && (
        <g>
          {/* ĐẤT ĐỎ: Three crisp nested 45-degree Tây Nguyên diamonds + split cacao bean diamond core */}
          <polygon
            points="60,14 106,60 60,106 14,60"
            fill="none"
            stroke={accentColor}
            strokeWidth="3.2"
          />
          <polygon
            points="60,27 93,60 60,93 27,60"
            fill="none"
            stroke={inkColor}
            strokeWidth="2.6"
          />
          <polygon
            points="60,40 80,60 60,80 40,60"
            fill="none"
            stroke={accentColor}
            strokeWidth="1.8"
          />
          <polygon points="60,46 74,60 60,74 46,60" fill={accentColor} />
          <line x1="60" y1="49" x2="60" y2="71" stroke={surfaceColor} strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {projectId === 'vong-am' && (
        <g>
          {/* VỌNG ÂM: Dual broken concentric vinyl rings + horizontal crimson symphony bar + center spindle */}
          <circle
            cx="60"
            cy="60"
            r="41"
            fill="none"
            stroke={inkColor}
            strokeWidth="4"
            strokeDasharray="52 14 52 14"
            strokeDashoffset="13"
          />
          <circle
            cx="60"
            cy="60"
            r="27"
            fill="none"
            stroke={inkColor}
            strokeOpacity="0.8"
            strokeWidth="3.2"
            strokeDasharray="34 12"
            strokeDashoffset="6"
          />
          <rect x="14" y="54.5" width="92" height="11" fill={accentColor} />
          <circle cx="60" cy="60" r="14" fill={accentColor} />
          <circle cx="60" cy="60" r="4.5" fill={surfaceColor} />
        </g>
      )}

      {projectId === 'skycamping' && (
        <g>
          {/* SKYCAMPING ADVENTURE: Pure Monoline Connected-Rhythm SCP Travel Monogram (Option 1C) */}
          {/* S — sinuous winding highland trail curve with soft rounded caps */}
          <path
            d="M36 55 C32 49, 19 50, 18 58 C17 66, 38 65, 38 74 C38 81, 23 83, 17 76"
            fill="none"
            stroke={inkColor}
            strokeWidth="6.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* C — open rounded crescent embracing sky horizon */}
          <path
            d="M64 56 C58 50, 46 52, 46 66 C46 78, 58 81, 65 75"
            fill="none"
            stroke={inkColor}
            strokeWidth="6.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* P — upright rounded stem */}
          <path
            d="M77 80 C77 67, 77 55, 77 42"
            fill="none"
            stroke={inkColor}
            strokeWidth="6.6"
            strokeLinecap="round"
          />

          {/* Sweeping sky-cloud & highland crest arch extending gracefully over C into the P loop */}
          <path
            d="M51 41 C66 36, 102 38, 102 57 C102 68, 90 70, 82 68"
            fill="none"
            stroke={accentColor}
            strokeWidth="6.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
    </svg>
  );
}
