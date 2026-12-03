import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type ActivePage = 'works' | 'about';

interface HeaderProps {
  activePage: ActivePage;
  hasSelectedProject: boolean;
  onNavigateWorks: (anchorId?: string) => void;
  onNavigateAbout: (anchorId?: string) => void;
  onOpenContact: () => void;
}

export function Header({
  activePage,
  hasSelectedProject,
  onNavigateWorks,
  onNavigateAbout,
  onOpenContact,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0C0F]/72 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-6 py-4 lg:px-10">
        {/* Zone 1: Single-line Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick(() => onNavigateWorks())}
          className="font-shell-display text-lg font-bold tracking-tight text-[#F5F4EF] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5F4EF]"
        >
          TRỊNH TIẾN ĐẠT
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Điều hướng chính"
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
            Tác phẩm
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
            Giới thiệu
          </button>
          <button
            type="button"
            onClick={() => onNavigateAbout('quy-trinh')}
            className="whitespace-nowrap shrink-0 cursor-pointer py-1 transition-colors duration-150 hover:text-[#F5F4EF]"
          >
            Quy trình
          </button>
          <button
            type="button"
            onClick={onOpenContact}
            className="whitespace-nowrap shrink-0 cursor-pointer py-1 transition-colors duration-150 hover:text-[#F5F4EF]"
          >
            Liên hệ
          </button>
        </nav>

        {/* Zone 3: Mobile Toggle */}
        <div className="flex items-center shrink-0 md:hidden">
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-md border border-white/15 p-2 text-[#F5F4EF] cursor-pointer hover:bg-white/10"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#121419] px-6 py-4">
          <nav aria-label="Điều hướng di động" className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => handleLinkClick(() => onNavigateWorks('case-studies'))}
              className="py-2 text-left text-base font-medium text-[#F5F4EF] cursor-pointer"
            >
              Tác phẩm
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(onNavigateAbout)}
              className="py-2 text-left text-base font-medium text-[#F5F4EF] cursor-pointer"
            >
              Giới thiệu & Quy trình
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(onOpenContact)}
              className="py-2 text-left text-base font-medium text-[#F5F4EF] cursor-pointer"
            >
              Liên hệ
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(onOpenContact)}
              className="mt-2 w-full rounded-md bg-[#F5F4EF] px-4 py-3 text-center text-sm font-semibold text-[#111214] cursor-pointer"
            >
              Bắt đầu dự án
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
