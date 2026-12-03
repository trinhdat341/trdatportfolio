import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CASE_STUDIES,
  CATEGORY_FILTERS,
  ProjectCategory,
} from './data/projects';
import {
  filterProjects,
  getAdjacentProjects,
  getProjectById,
} from './utils/portfolio';
import { ActivePage, Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CaseStudyCard } from './components/CaseStudyCard';
import { CaseStudyDetail } from './components/CaseStudyDetail';
import { AboutView } from './components/AboutView';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import {
  CurtainPhase,
  CurtainTheme,
  EditorialCurtain,
} from './components/EditorialCurtain';
import { BrandAuraBackground } from './components/BrandAuraBackground';
import { CREST_RGB_BY_PROJECT } from './components/KineticHeadline';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('works');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [contactPrefillBrand, setContactPrefillBrand] = useState<string | null>(null);
  const [curtainPhase, setCurtainPhase] = useState<CurtainPhase>('idle');
  const [curtainTheme, setCurtainTheme] = useState<CurtainTheme | null>(null);
  const [pageRenderKey, setPageRenderKey] = useState(0);
  const timersRef = useRef<number[]>([]);

  const clearTransitionTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTransitionTimers();
  }, []);

  const visibleProjects = useMemo(
    () => filterProjects(CASE_STUDIES, activeCategory),
    [activeCategory]
  );

  const selectedProject = useMemo(
    () => getProjectById(CASE_STUDIES, selectedProjectId),
    [selectedProjectId]
  );

  const adjacent = useMemo(
    () =>
      selectedProject
        ? getAdjacentProjects(CASE_STUDIES, selectedProject.id)
        : { prev: null, next: null },
    [selectedProject]
  );

  const scrollToElement = (id: string, behavior: ScrollBehavior = 'smooth') => {
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior, block: 'start' });
      }
    });
  };

  const scrollToTopImmediate = () => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  const runPageTransition = (
    theme: CurtainTheme,
    applyChange: () => void,
    options?: { anchorId?: string }
  ) => {
    clearTransitionTimers();

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      applyChange();
      setPageRenderKey((prev) => prev + 1);
      setCurtainPhase('idle');
      if (options?.anchorId) {
        setTimeout(() => scrollToElement(options.anchorId!, 'auto'), 20);
      } else {
        scrollToTopImmediate();
      }
      return;
    }

    // Phase 1: Curtain sweeps smoothly from bottom to cover the screen
    setCurtainTheme(theme);
    setCurtainPhase('entering');

    // Phase 2: Once curtain covers viewport (260ms), swap view & snap scroll cleanly while hidden
    const swapTimer = window.setTimeout(() => {
      applyChange();
      setPageRenderKey((prev) => prev + 1);
      setCurtainPhase('holding');

      if (options?.anchorId) {
        scrollToElement(options.anchorId, 'instant' as ScrollBehavior);
      } else {
        scrollToTopImmediate();
        requestAnimationFrame(scrollToTopImmediate);
      }

      // Phase 3: Hold briefly (90ms) so new DOM/scroll settles, then lift curtain upward
      const exitTimer = window.setTimeout(() => {
        setCurtainPhase('exiting');

        const doneTimer = window.setTimeout(() => {
          setCurtainPhase('idle');
          setCurtainTheme(null);
        }, 390);

        timersRef.current.push(doneTimer);
      }, 90);

      timersRef.current.push(exitTimer);
    }, 260);

    timersRef.current.push(swapTimer);
  };

  const handleNavigateWorks = (anchorId?: string) => {
    if (anchorId && activePage === 'works' && !selectedProjectId) {
      scrollToElement(anchorId, 'smooth');
      return;
    }
    if (!anchorId && activePage === 'works' && !selectedProjectId && window.scrollY < 40) {
      return;
    }

    runPageTransition(
      {
        surface: '#141518',
        ink: '#F7F7F5',
        accent: '#D9B36C',
        eyebrow: 'Trịnh Tiến Đạt · Portfolio',
        title: anchorId === 'case-studies' ? '06 Hồ Sơ Dự Án' : 'Trang Chủ',
      },
      () => {
        setSelectedProjectId(null);
        setActivePage('works');
      },
      { anchorId }
    );
  };

  const handleNavigateAbout = (anchorId?: string) => {
    if (anchorId && activePage === 'about' && !selectedProjectId) {
      scrollToElement(anchorId, 'smooth');
      return;
    }
    if (!anchorId && activePage === 'about' && !selectedProjectId && window.scrollY < 40) {
      return;
    }

    runPageTransition(
      {
        surface: '#141518',
        ink: '#F7F7F5',
        accent: '#D9B36C',
        eyebrow: 'Trịnh Tiến Đạt · Graphic Design',
        title: anchorId === 'quy-trinh' ? 'Quy Trình 4 Giai Đoạn' : 'Giới Thiệu Studio',
      },
      () => {
        setSelectedProjectId(null);
        setActivePage('about');
      },
      { anchorId }
    );
  };

  const handleSelectProject = (id: string) => {
    const targetProject = getProjectById(CASE_STUDIES, id);
    if (!targetProject || selectedProjectId === id) {
      scrollToTopImmediate();
      return;
    }

    runPageTransition(
      {
        surface: targetProject.palette.surface,
        ink: targetProject.palette.ink,
        accent: targetProject.palette.accent,
        eyebrow: `Hồ sơ ${targetProject.index} · ${targetProject.categoryLabel}`,
        title: targetProject.brandName,
        fontFamily: targetProject.artisticFontFamily,
        italic: targetProject.artisticFontItalic,
      },
      () => {
        setSelectedProjectId(id);
        setActivePage('works');
      }
    );
  };

  const handleOpenContact = (prefillBrand?: string) => {
    if (typeof prefillBrand === 'string') {
      setContactPrefillBrand(prefillBrand);
    }
    scrollToElement('contact', 'smooth');
  };

  const activeAuraProject =
    selectedProject ??
    (activePage === 'works'
      ? CASE_STUDIES[spotlightIndex] ?? CASE_STUDIES[0]
      : null);

  return (
    <div className="relative min-h-screen flex flex-col text-[#F5F4EF]">
      <BrandAuraBackground
        activeProject={activeAuraProject}
        isAboutPage={!selectedProject && activePage === 'about'}
      />

      <EditorialCurtain phase={curtainPhase} theme={curtainTheme} />

      <Header
        activePage={activePage}
        hasSelectedProject={Boolean(selectedProject)}
        onNavigateWorks={handleNavigateWorks}
        onNavigateAbout={handleNavigateAbout}
        onOpenContact={() => handleOpenContact()}
      />

      {/* Consistent architectural guide lines running across all pages */}
      <main className="atelier-frame-guides relative z-10 mx-auto w-full flex-1">
        <div
          key={`${selectedProject ? `project-${selectedProject.id}` : activePage}-${pageRenderKey}`}
          className="animate-page-enter"
        >
          {selectedProject ? (
            <CaseStudyDetail
              project={selectedProject}
              prevProject={adjacent.prev}
              nextProject={adjacent.next}
              onBack={() => handleNavigateWorks('case-studies')}
              onSelectProject={handleSelectProject}
            />
          ) : activePage === 'about' ? (
            <AboutView
              onExploreWorks={() => handleNavigateWorks('case-studies')}
              onOpenContact={() => handleOpenContact()}
            />
          ) : (
            <>
              <HeroSection
                featuredProjects={CASE_STUDIES}
                spotlightIndex={spotlightIndex}
                onSpotlightChange={setSpotlightIndex}
                onSelectProject={handleSelectProject}
                onScrollToWorks={() => scrollToElement('case-studies')}
              />

              {/* Six Case Studies Gallery Section */}
              <section
                id="case-studies"
                aria-labelledby="works-heading"
                className="scroll-mt-20 mx-auto max-w-[1280px] px-6 py-14 lg:px-10 lg:py-20"
              >
                <div className="flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <p className="text-xs font-medium tracking-wide text-[#A1A6B0]">
                      Tuyển tập tác phẩm chọn lọc · 2024 – 2026
                    </p>
                    <h2
                      id="works-heading"
                      className="font-shell-display mt-2 text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold tracking-tight text-[#F5F4EF]"
                    >
                      Sáu hồ sơ nhận diện thương hiệu
                    </h2>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#B8BCC6]">
                      Mỗi dự án được định hình bằng một kiểu chữ nghệ thuật riêng và cặp màu sắc tương phản đặc trưng, phản ánh đúng về câu chuyện thương hiệu.
                    </p>
                  </div>

                  {/* Interactive Filter Controls */}
                  <div
                    role="group"
                    aria-label="Lọc dự án theo lĩnh vực"
                    className="flex flex-wrap items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.05] p-1"
                  >
                    {CATEGORY_FILTERS.map((filter) => {
                      const isActive = activeCategory === filter.id;
                      return (
                        <button
                          key={filter.id}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => setActiveCategory(filter.id)}
                          className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                            isActive
                              ? 'bg-[#F5F4EF] text-[#111214]'
                              : 'text-[#A1A6B0] hover:text-[#F5F4EF]'
                          }`}
                        >
                          {filter.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Generous 2-Column Case Study Grid for Big Imagery */}
                <div
                  data-testid="case-study-grid"
                  className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10"
                >
                  {visibleProjects.map((project) => (
                    <CaseStudyCard
                      key={project.id}
                      project={project}
                      onSelect={handleSelectProject}
                    />
                  ))}
                </div>
              </section>
            </>
          )}
        </div>

        {/* Unified Contact Section available across all pages */}
        <ContactSection
          prefillBrand={contactPrefillBrand}
          crestRgb={
            activeAuraProject
              ? CREST_RGB_BY_PROJECT[activeAuraProject.id]
              : [234, 208, 152]
          }
        />
      </main>

      <Footer onNavigateWorks={handleNavigateWorks} />
    </div>
  );
}
