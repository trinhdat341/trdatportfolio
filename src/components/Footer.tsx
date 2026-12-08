import { UI_TEXT } from '../i18n/translations';
import { Language } from '../utils/region';

interface FooterProps {
  lang: Language;
  onNavigateWorks: (anchorId?: string) => void;
}

export function Footer({
  lang,
  onNavigateWorks,
}: FooterProps) {
  const t = UI_TEXT[lang].footer;

  return (
    <footer className="relative z-10 border-t border-white/10 bg-black/25 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <div>
          <span className="font-shell-display text-base font-bold text-[#F5F4EF]">
            {lang === 'en' ? 'TRINH TIEN DAT' : 'TRỊNH TIẾN ĐẠT'}
          </span>
          <p className="mt-1 text-xs text-[#A1A6B0]">
            {t.copyright}
          </p>
        </div>

        <nav aria-label={t.navAria} className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#B8BCC6]">
          <button
            type="button"
            onClick={() => onNavigateWorks('case-studies')}
            className="whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#F5F4EF]"
          >
            {t.featuredLink}
          </button>
          <button
            type="button"
            onClick={() => onNavigateWorks('posters')}
            className="whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#F5F4EF]"
          >
            {t.postersLink}
          </button>
        </nav>
      </div>
    </footer>
  );
}
