import { LayoutPattern } from '../data/projects';

interface LayoutDiagramProps {
  pattern: LayoutPattern;
  inkColor: string;
  accentColor: string;
  surfaceColor: string;
  surfaceElevated: string;
}

export function LayoutDiagram({
  pattern,
  inkColor,
  accentColor,
  surfaceColor,
  surfaceElevated,
}: LayoutDiagramProps) {
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border p-4"
      style={{
        backgroundColor: surfaceElevated,
        borderColor: `${inkColor}26`,
      }}
      aria-label="Sơ đồ cấu trúc bố cục thương hiệu"
    >
      {/* Background Column Grid Overlay */}
      <div className="pointer-events-none absolute inset-4 grid grid-cols-6 gap-2 opacity-15">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-full border-x"
            style={{ borderColor: inkColor }}
          />
        ))}
      </div>

      {/* Layout Pattern Miniature */}
      <div className="relative z-10 h-full w-full">
        {pattern === 'asymmetric-split' && (
          <div className="grid h-full grid-cols-12 gap-3">
            <div className="col-span-5 flex flex-col justify-between p-2">
              <div className="h-2 w-12 rounded-sm" style={{ backgroundColor: accentColor }} />
              <div className="space-y-2">
                <div className="h-5 w-full rounded-sm" style={{ backgroundColor: inkColor }} />
                <div className="h-2 w-4/5 rounded-sm opacity-45" style={{ backgroundColor: inkColor }} />
                <div className="h-2 w-3/5 rounded-sm opacity-35" style={{ backgroundColor: inkColor }} />
              </div>
              <div className="h-4 w-16 rounded-sm" style={{ backgroundColor: accentColor }} />
            </div>
            <div
              className="col-span-7 flex items-end justify-end rounded-lg border p-3"
              style={{ backgroundColor: surfaceColor, borderColor: `${inkColor}30` }}
            >
              <div className="h-6 w-6 rounded-full" style={{ backgroundColor: accentColor }} />
            </div>
          </div>
        )}

        {pattern === 'apothecary-seal' && (
          <div className="flex h-full items-center justify-center">
            <div
              className="flex h-full w-3/5 flex-col items-center justify-between rounded-lg border p-3"
              style={{ backgroundColor: surfaceColor, borderColor: accentColor }}
            >
              <div className="h-1.5 w-14 rounded-sm opacity-50" style={{ backgroundColor: inkColor }} />
              <div className="flex flex-col items-center gap-2">
                <div
                  className="h-9 w-7 rounded-full border-2"
                  style={{ borderColor: accentColor }}
                />
                <div className="h-4 w-24 rounded-sm" style={{ backgroundColor: inkColor }} />
              </div>
              <div className="h-1.5 w-20 rounded-sm" style={{ backgroundColor: accentColor }} />
            </div>
          </div>
        )}

        {pattern === 'botanical-centered' && (
          <div className="grid h-full grid-cols-12 gap-3">
            <div
              className="col-span-6 flex flex-col items-center justify-between rounded-lg border p-3"
              style={{ backgroundColor: surfaceColor, borderColor: inkColor }}
            >
              <div className="h-3 w-3 rounded-full" style={{ backgroundColor: inkColor }} />
              <div className="h-5 w-20 rounded-sm" style={{ backgroundColor: inkColor }} />
              <div className="h-2 w-14 rounded-sm opacity-50" style={{ backgroundColor: inkColor }} />
            </div>
            <div
              className="col-span-6 flex flex-col items-center justify-between rounded-lg border p-3"
              style={{ backgroundColor: surfaceColor, borderColor: accentColor }}
            >
              <div className="h-3 w-3 rounded-full" style={{ backgroundColor: accentColor }} />
              <div className="h-5 w-20 rounded-sm" style={{ backgroundColor: accentColor }} />
              <div className="h-2 w-14 rounded-sm opacity-50" style={{ backgroundColor: accentColor }} />
            </div>
          </div>
        )}

        {pattern === 'brutalist-modular' && (
          <div className="grid h-full grid-cols-12 grid-rows-6 gap-2">
            <div
              className="col-span-4 row-span-6 flex flex-col justify-between p-2.5"
              style={{ backgroundColor: accentColor }}
            >
              <div className="h-4 w-10" style={{ backgroundColor: surfaceColor }} />
              <div className="h-8 w-full" style={{ backgroundColor: surfaceColor }} />
            </div>
            <div
              className="col-span-8 row-span-3 border p-2.5"
              style={{ backgroundColor: surfaceColor, borderColor: `${inkColor}35` }}
            >
              <div className="h-3 w-2/3" style={{ backgroundColor: inkColor }} />
            </div>
            <div
              className="col-span-4 row-span-3 border p-2"
              style={{ backgroundColor: surfaceColor, borderColor: `${inkColor}35` }}
            />
            <div
              className="col-span-4 row-span-3 border p-2"
              style={{ backgroundColor: surfaceColor, borderColor: `${inkColor}35` }}
            />
          </div>
        )}

        {pattern === 'foil-framed' && (
          <div
            className="flex h-full flex-col justify-between rounded-lg border-2 p-3"
            style={{ backgroundColor: surfaceColor, borderColor: accentColor }}
          >
            <div className="flex items-center justify-between">
              <div className="h-2 w-16" style={{ backgroundColor: inkColor }} />
              <div className="h-3 w-3 rotate-45" style={{ backgroundColor: accentColor }} />
            </div>
            <div
              className="mx-auto flex w-3/4 flex-col items-center gap-2 border py-3"
              style={{ borderColor: `${accentColor}88` }}
            >
              <div className="h-5 w-24" style={{ backgroundColor: inkColor }} />
              <div className="h-2 w-16" style={{ backgroundColor: accentColor }} />
            </div>
            <div className="h-1.5 w-full opacity-40" style={{ backgroundColor: inkColor }} />
          </div>
        )}

        {pattern === 'swiss-grid' && (
          <div
            className="grid h-full grid-cols-6 grid-rows-4 gap-1 rounded-md border p-2"
            style={{ backgroundColor: surfaceColor, borderColor: `${inkColor}40` }}
          >
            <div className="col-span-4 row-span-2 flex items-center px-2" style={{ backgroundColor: inkColor }}>
              <div className="h-4 w-3/4" style={{ backgroundColor: surfaceColor }} />
            </div>
            <div className="col-span-2 row-span-1" style={{ backgroundColor: accentColor }} />
            <div className="col-span-2 row-span-1 border" style={{ borderColor: `${inkColor}40` }} />
            <div className="col-span-2 row-span-2" style={{ backgroundColor: accentColor }} />
            <div className="col-span-2 row-span-2 border" style={{ borderColor: `${inkColor}40` }} />
            <div className="col-span-2 row-span-2 border" style={{ borderColor: `${inkColor}40` }} />
          </div>
        )}
      </div>
    </div>
  );
}
