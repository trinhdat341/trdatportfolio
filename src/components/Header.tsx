import { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { UI_TEXT } from '../i18n/translations';
import { Language } from '../utils/region';

export type ActivePage = 'works' | 'about';

interface HeaderProps {
  activePage: ActivePage;
  hasSelectedProject: boolean;
  lang: Language;
  showLanguageToggle: boolean;
  onChangeLang: (lang: Language) => void;
  onNavigateWorks: (anchorId?: string) => void;
  onNavigateAbout: (anchorId?: string) => void;
  onOpenContact: () => void;
}

function LanguageSegmentedControl({
  lang,
  ariaLabel,
  onChangeLang,
}: {
  lang: Language;
  ariaLabel: string;
  onChangeLang: (lang: Language) => void;
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex items-center gap-0.5 rounded-lg border border-white/14 bg-white/[0.05] p-0.5 shrink-0"
    >
      <Globe
        className="mx-1.5 h-3.5 w-3.5 text-[#A1A6B0] shrink-0"
        aria-hidden="true"
      />
      {(['vi', 'en'] as const).map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => onChangeLang(code)}
            className={`rounded-md px-2 py-1 text-[11px] font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
              active
                ? 'bg-[#F5F4EF] text-[#111214]'
                : 'text-[#A1A6B0] hover:text-[#F5F4EF]'
            }`}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}

export function Header({
  activePage,
  hasSelectedProject,
  lang,
  showLanguageToggle,
  onChangeLang,
  onNavigateWorks,
  onNavigateAbout,
  onOpenContact,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = UI_TEXT[lang].header;

  const handleLinkClick = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0C0F]/72 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-6 py-4 lg:px-10">
        {/* Zone 1: Single-line Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick(() => onNavigateWorks())}
          className="font-shell-display text-lg font-bold tracking-tight text-[#F5F4EF] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5F4EF]"
        >
          {lang === 'en' ? 'TRINH TIEN DAT' : 'TRỊNH TIẾN ĐẠT'}
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label={t.navAria}
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#A1A6B0]"
        >
          <button
            type="button"
            onClick={() => onNavigateWorks('case-studies')}
            className={`whitespace-nowrap shrink-0 cursor-pointer py-1 transition-colors duration-150 hover:text-[#F5F4EF] ${
              activePage === 'works' && !hasSelectedProject
                ? 'text-[#F5F4EF] underline decoration-2 underline-offset-8'
                : ''
            }`}
          >
            {t.works}
          </button>
          <button
            type="button"
            onClick={() => onNavigateWorks('posters')}
            className="whitespace-nowrap shrink-0 cursor-pointer py-1 transition-colors duration-150 hover:text-[#F5F4EF]"
          >
            {t.posters}
          </button>
          <button
            type="button"
            onClick={() => onNavigateAbout()}
            className={`whitespace-nowrap shrink-0 cursor-pointer py-1 transition-colors duration-150 hover:text-[#F5F4EF] ${
              activePage === 'about'
                ? 'text-[#F5F4EF] underline decoration-2 underline-offset-8'
                : ''
            }`}
          >
            {t.about}
          </button>
          <button
            type="button"
            onClick={() => onNavigateAbout('quy-trinh')}
            className="whitespace-nowrap shrink-0 cursor-pointer py-1 transition-colors duration-150 hover:text-[#F5F4EF]"
          >
            {t.process}
          </button>
          <button
            type="button"
            onClick={onOpenContact}
            className="whitespace-nowrap shrink-0 cursor-pointer py-1 transition-colors duration-150 hover:text-[#F5F4EF]"
          >
            {t.contact}
          </button>
        </nav>

        {/* Zone 3: International Language Switcher (outside Vietnam) & Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          {showLanguageToggle && (
            <LanguageSegmentedControl
              lang={lang}
              ariaLabel={t.langSwitchAria}
              onChangeLang={onChangeLang}
            />
          )}

          <button
            type="button"
            aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-md border border-white/15 p-2 text-[#F5F4EF] cursor-pointer hover:bg-white/10"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#121419] px-6 py-4">
          <nav aria-label={t.mobileNavAria} className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => handleLinkClick(() => onNavigateWorks('case-studies'))}
              className="py-2 text-left text-base font-medium text-[#F5F4EF] cursor-pointer"
            >
              {t.works}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(() => onNavigateWorks('posters'))}
              className="py-2 text-left text-base font-medium text-[#F5F4EF] cursor-pointer"
            >
              {t.posters}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(onNavigateAbout)}
              className="py-2 text-left text-base font-medium text-[#F5F4EF] cursor-pointer"
            >
              {t.aboutAndProcess}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(onOpenContact)}
              className="py-2 text-left text-base font-medium text-[#F5F4EF] cursor-pointer"
            >
              {t.contact}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(onOpenContact)}
              className="mt-2 w-full rounded-md bg-[#F5F4EF] px-4 py-3 text-center text-sm font-semibold text-[#111214] cursor-pointer"
            >
              {t.startProject}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
