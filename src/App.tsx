import { useEffect, useMemo, useRef, useState } from 'react';
import { ProjectCategory } from './data/projects';
import { getLocalizedProjects } from './i18n/projectsEn';
import { CATEGORY_FILTERS_I18N, UI_TEXT } from './i18n/translations';
import { useRegionLanguage } from './utils/region';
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
import { PostersShowcaseSection } from './components/PostersShowcaseSection';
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
  const { lang, setLanguage, showLanguageToggle } = useRegionLanguage();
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

  const localizedProjects = useMemo(() => getLocalizedProjects(lang), [lang]);
  const categoryFilters = CATEGORY_FILTERS_I18N[lang];
  const curtainText = UI_TEXT[lang].curtain;
  const galleryText = UI_TEXT[lang].gallery;

  const visibleProjects = useMemo(
    () => filterProjects(localizedProjects, activeCategory),
    [localizedProjects, activeCategory]
  );

  const selectedProject = useMemo(
    () => getProjectById(localizedProjects, selectedProjectId),
    [localizedProjects, selectedProjectId]
  );

  const adjacent = useMemo(
    () =>
      selectedProject
        ? getAdjacentProjects(localizedProjects, selectedProject.id)
        : { prev: null, next: null },
    [localizedProjects, selectedProject]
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
        eyebrow: curtainText.portfolioEyebrow,
        title:
          anchorId === 'case-studies'
            ? curtainText.sixProjectsTitle
            : anchorId === 'posters'
              ? UI_TEXT[lang].posters.heading
              : curtainText.homeTitle,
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
        eyebrow: curtainText.aboutEyebrow,
        title: anchorId === 'quy-trinh' ? curtainText.processTitle : curtainText.aboutTitle,
      },
      () => {
        setSelectedProjectId(null);
        setActivePage('about');
      },
      { anchorId }
    );
  };

  const handleSelectProject = (id: string) => {
    const targetProject = getProjectById(localizedProjects, id);
    if (!targetProject || selectedProjectId === id) {
      scrollToTopImmediate();
      return;
    }

    runPageTransition(
      {
        surface: targetProject.palette.surface,
        ink: targetProject.palette.ink,
        accent: targetProject.palette.accent,
        eyebrow: `${curtainText.caseStudyPrefix} ${targetProject.index} · ${targetProject.categoryLabel}`,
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
      ? localizedProjects[spotlightIndex] ?? localizedProjects[0]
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
        lang={lang}
        showLanguageToggle={showLanguageToggle}
        onChangeLang={setLanguage}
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
              allProjects={localizedProjects}
              prevProject={adjacent.prev}
              nextProject={adjacent.next}
              lang={lang}
              onBack={() => handleNavigateWorks('case-studies')}
              onSelectProject={handleSelectProject}
            />
          ) : activePage === 'about' ? (
            <AboutView
              lang={lang}
              onExploreWorks={() => handleNavigateWorks('case-studies')}
              onOpenContact={() => handleOpenContact()}
            />
          ) : (
            <>
              <HeroSection
                featuredProjects={localizedProjects}
                spotlightIndex={spotlightIndex}
                lang={lang}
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
                      {galleryText.eyebrow}
                    </p>
                    <h2
                      id="works-heading"
                      className="font-shell-display mt-2 text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold tracking-tight text-[#F5F4EF]"
                    >
                      {galleryText.heading}
                    </h2>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#B8BCC6]">
                      {galleryText.description}
                    </p>
                  </div>

                  {/* Interactive Filter Controls */}
                  <div
                    role="group"
                    aria-label={galleryText.filterAria}
                    className="flex flex-wrap items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.05] p-1"
                  >
                    {categoryFilters.map((filter) => {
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
                      lang={lang}
                      onSelect={handleSelectProject}
                    />
                  ))}
                </div>
              </section>

              {/* Four A2 Commercial Advertising Posters Showcase */}
              <PostersShowcaseSection lang={lang} />
            </>
          )}
        </div>

        {/* Unified Contact Section available across all pages */}
        <ContactSection
          lang={lang}
          prefillBrand={contactPrefillBrand}
          crestRgb={
            activeAuraProject
              ? CREST_RGB_BY_PROJECT[activeAuraProject.id]
              : [234, 208, 152]
          }
        />
      </main>

      <Footer lang={lang} onNavigateWorks={handleNavigateWorks} />
    </div>
  );
}
