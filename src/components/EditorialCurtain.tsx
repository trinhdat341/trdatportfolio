export type CurtainPhase = 'idle' | 'entering' | 'holding' | 'exiting';

export interface CurtainTheme {
  surface: string;
  ink: string;
  accent: string;
  eyebrow: string;
  title: string;
  fontFamily?: string;
  italic?: boolean;
}

interface EditorialCurtainProps {
  phase: CurtainPhase;
  theme: CurtainTheme | null;
}

export function EditorialCurtain({ phase, theme }: EditorialCurtainProps) {
  if (phase === 'idle' || !theme) {
    return null;
  }

  const phaseClass =
    phase === 'entering'
      ? 'curtain-entering'
      : phase === 'holding'
      ? 'curtain-holding'
      : 'curtain-exiting';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden select-none ${phaseClass}`}
      style={{
        backgroundColor: theme.surface,
        color: theme.ink,
      }}
    >
      {/* Subtle architectural top & bottom hairline trims */}
      <div
        className="absolute inset-x-0 top-0 h-[3px]"
        style={{ backgroundColor: theme.accent }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-[2px] opacity-40"
        style={{ backgroundColor: theme.accent }}
      />

      {/* Minimalist centered editorial title card */}
      <div
        className={`flex flex-col items-center px-6 text-center transition-all duration-200 ${
          phase === 'exiting' ? 'opacity-0 -translate-y-2' : 'opacity-100 translate-y-0'
        }`}
      >
        <span
          className="font-shell-mono text-[11px] font-semibold tracking-[0.22em] uppercase"
          style={{ color: theme.accent }}
        >
          {theme.eyebrow}
        </span>

        <div
          className="mt-3 text-[clamp(1.75rem,3.6vw,2.85rem)] font-bold leading-none tracking-tight"
          style={{
            fontFamily: theme.fontFamily ?? 'var(--font-shell-display)',
            fontStyle: theme.italic ? 'italic' : 'normal',
            color: theme.ink,
          }}
        >
          {theme.title}
        </div>
      </div>
    </div>
  );
}
