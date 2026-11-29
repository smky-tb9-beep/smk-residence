import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import {
  PROJECT_METRICS,
  STORY_CHAPTERS,
  MASTERPLAN_HOTSPOTS,
} from './data/residencesData';
import ArchitecturalScene3D from './components/ArchitecturalScene3D';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import MasterplanExplorer from './components/MasterplanExplorer';
import HorizontalGallery from './components/HorizontalGallery';
import ResidenceFinder from './components/ResidenceFinder';
import DossierModal from './components/DossierModal';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isNight, setIsNight] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [sunAzimuth, setSunAzimuth] = useState(68);
  const [activeHotspot, setActiveHotspot] = useState(MASTERPLAN_HOTSPOTS[0]);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [dossierModal, setDossierModal] = useState({
    open: false,
    residence: null,
  });

  const mainRef = useRef(null);
  const heroSectionRef = useRef(null);
  const pinnedStoryRef = useRef(null);

  useEffect(() => {
    if (isNight) {
      document.documentElement.setAttribute('data-theme', 'night');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [isNight]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', () => {
      ScrollTrigger.update();
    });

    const updateTicker = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
    };
  }, []);

  useGSAP(
    () => {
      if (!isLoaded) return;

      // 1. Initial Hero Split-Line Reveal
      gsap.fromTo(
        '.hero-line',
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.25,
          stagger: 0.1,
          ease: 'power4.out',
        }
      );

      // 2. Scroll-Scrubbed Hero Split-Headline Horizontal Drift & Curtain Image Zoom
      const heroTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroSectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      heroTl
        .to('.hero-drift-left', { xPercent: -14, ease: 'none' }, 0)
        .to('.hero-drift-right', { xPercent: 14, ease: 'none' }, 0)
        .to('.hero-drift-center', { xPercent: 6, ease: 'none' }, 0)
        .fromTo(
          '.hero-curtain-img',
          { scale: 1.18, yPercent: -8 },
          { scale: 1.0, yPercent: 10, ease: 'none' },
          0
        );

      // 3. Self-Drawing Architectural Hairline Dividers
      gsap.utils.toArray('.draw-line-x').forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.25,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: line,
              start: 'top 90%',
            },
          }
        );
      });

      // 4. Odometer Metric Number Counters
      gsap.utils.toArray('.metric-counter').forEach((el) => {
        const targetVal = Number(el.getAttribute('data-target') || 0);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: targetVal,
          duration: 2.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
          },
          onUpdate: () => {
            el.textContent = Math.round(obj.val).toLocaleString();
          },
        });
      });

      // 5. Pinned Architectural Story Chapters with Vertical Clip-Path Wipe Transitions
      if (pinnedStoryRef.current) {
        const imageLayers = gsap.utils.toArray('.story-wipe-layer');
        const textPanels = gsap.utils.toArray('.story-text-panel');

        imageLayers.forEach((layer, i) => {
          if (i > 0) {
            gsap.set(layer, { clipPath: 'inset(100% 0% 0% 0%)' });
          }
        });
        textPanels.forEach((panel, i) => {
          if (i > 0) {
            gsap.set(panel, { autoAlpha: 0, y: 45 });
          }
        });

        const storyTl = gsap.timeline({
          scrollTrigger: {
            trigger: pinnedStoryRef.current,
            start: 'top top',
            end: '+=220%',
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 0.85,
            refreshPriority: 1,
            onUpdate: (self) => {
              const idx = Math.min(
                STORY_CHAPTERS.length - 1,
                Math.floor(self.progress * STORY_CHAPTERS.length)
              );
              setActiveChapterIdx(idx);
            },
          },
        });

        // Transition Chapter 01 -> Chapter 02
        storyTl
          .to(
            textPanels[0],
            { autoAlpha: 0, y: -45, duration: 0.4, ease: 'power2.in' },
            0.2
          )
          .to(
            imageLayers[1],
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.6,
              ease: 'power2.inOut',
            },
            0.2
          )
          .fromTo(
            imageLayers[1].querySelector('img'),
            { scale: 1.22 },
            { scale: 1.0, duration: 0.6, ease: 'power2.out' },
            0.2
          )
          .to(
            textPanels[1],
            { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power2.out' },
            0.45
          );

        // Transition Chapter 02 -> Chapter 03
        storyTl
          .to(
            textPanels[1],
            { autoAlpha: 0, y: -45, duration: 0.4, ease: 'power2.in' },
            1.1
          )
          .to(
            imageLayers[2],
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.6,
              ease: 'power2.inOut',
            },
            1.1
          )
          .fromTo(
            imageLayers[2].querySelector('img'),
            { scale: 1.22 },
            { scale: 1.0, duration: 0.6, ease: 'power2.out' },
            1.1
          )
          .to(
            textPanels[2],
            { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power2.out' },
            1.35
          );
      }

      // 6. Parallax Section Titles on Scroll
      gsap.utils.toArray('.parallax-heading').forEach((heading) => {
        gsap.fromTo(
          heading,
          { xPercent: -5 },
          {
            xPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: heading,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    },
    { scope: mainRef, dependencies: [isLoaded] }
  );

  return (
    <div ref={mainRef} id="top" className="relative min-h-screen">
      <CustomCursor />
      <Preloader onComplete={() => setIsLoaded(true)} />

      {/* Minimalist Architectural Top Bar */}
      <Navbar
        isNight={isNight}
        onToggleTheme={() => setIsNight((prev) => !prev)}
        onOpenDossier={(res) => setDossierModal({ open: true, residence: res })}
      />

      {/* ================= 00. EDITORIAL SPLIT-TYPOGRAPHY HERO ================= */}
      <section
        ref={heroSectionRef}
        style={{ backgroundColor: 'var(--bg-primary)' }}
        className="relative z-10 pt-32 pb-20 px-6 md:px-12 max-w-[1600px] mx-auto overflow-hidden"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 text-[11px] font-mono uppercase tracking-[0.24em] opacity-60 relative">
          <span>MARGALLA RIDGE ENCLAVE · ISLAMABAD — PAKISTAN</span>
          <span>33°43&apos;46.0&quot;N 73°05&apos;35.0&quot;E</span>
          <span>28 SOVEREIGN RESIDENCES</span>
          <div className="draw-line-x absolute bottom-0 left-0 right-0 h-[1px] bg-[var(--border-hairline)] origin-left" />
        </div>

        <div className="py-14 md:py-20">
          <div className="line-mask">
            <h1 className="hero-line hero-drift-left editorial-headline text-[12vw] sm:text-[9.5vw] lg:text-[118px] uppercase will-change-transform">
              SOVEREIGN
            </h1>
          </div>
          <div className="line-mask flex flex-col md:flex-row md:items-baseline justify-between gap-6">
            <span className="hero-line hero-drift-center editorial-serif italic text-[12vw] sm:text-[9.5vw] lg:text-[122px] text-[#A67F58] md:pl-24 will-change-transform">
              International
            </span>
            <p className="hero-line max-w-sm text-sm md:text-base font-light opacity-75 leading-relaxed">
              Pakistan’s premier architectural sanctuary overlooking the
              Margalla Hills—sculpted from honed Balochistan travertine,
              frameless horizon glass, and subterranean thermal waters.
            </p>
          </div>
          <div className="line-mask">
            <div className="hero-line hero-drift-right editorial-headline text-[12vw] sm:text-[9.5vw] lg:text-[118px] uppercase md:text-right will-change-transform">
              ARCHITECTURE
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 hairline-t hairline-b hairline-l hairline-r">
          <div className="lg:col-span-8 relative h-[440px] md:h-[620px] overflow-hidden hairline-r">
            <img
              src={
                isNight
                  ? 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1800&q=85'
                  : 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85'
              }
              alt="SMK Residence Pakistan"
              className="hero-curtain-img w-full h-full object-cover will-change-transform"
            />
            <div className="absolute bottom-6 left-6 bg-[#101A2C]/85 text-[#F6F4EE] px-4 py-2 text-[10px] font-mono uppercase tracking-[0.22em]">
              {isNight
                ? 'EVENING AMBIANCE · WARM ARCHITECTURAL GLOW'
                : 'MORNING LIGHT · SOUTH CANTILEVER ELEVATION'}
            </div>
          </div>

          <div className="lg:col-span-4 p-8 md:p-12 flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#A67F58] mb-4">
                THE ATMOSPHERE
              </div>
              <h2 className="editorial-headline text-3xl md:text-4xl mb-4">
                Designed Around the Golden Light of the Margalla Horizon.
              </h2>
              <p className="text-sm opacity-75 leading-relaxed mb-8">
                Toggle between Morning Light and Evening Ambiance to experience
                how cantilevered limestone overhangs filter midday sunlight and
                illuminate the central lagoon at dusk.
              </p>
            </div>

            <div className="space-y-4 pt-6 hairline-t">
              <button
                onClick={() => setIsNight((prev) => !prev)}
                className="w-full flex items-center justify-between px-6 py-4 hairline-box text-[11px] font-mono uppercase tracking-[0.2em] hover:bg-[#A67F58] hover:text-white transition-colors"
              >
                <span>
                  Switch to {isNight ? 'Morning Light' : 'Evening Ambiance'}
                </span>
                <span>{isNight ? '08:00 AM' : '09:30 PM'}</span>
              </button>

              <a
                href="#philosophy"
                className="w-full flex items-center justify-between px-6 py-4 bg-[#101A2C] text-[#F6F4EE] text-[11px] font-mono uppercase tracking-[0.2em] hover:bg-[#A67F58] transition-colors"
              >
                <span>Begin Scroll Choreography</span>
                <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 01. ODOMETER METRICS & PINNED WIPE-MASK CHAPTERS ================= */}
      <section
        id="philosophy"
        style={{ backgroundColor: 'var(--bg-primary)' }}
        className="relative z-10 pt-20"
      >
        <div className="px-6 md:px-12 max-w-[1600px] mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 hairline-t hairline-b hairline-l mb-12">
            {PROJECT_METRICS.map((item) => (
              <div
                key={item.id}
                className="hairline-r p-6 md:p-10 flex flex-col justify-between"
              >
                <div className="text-[10px] font-mono uppercase tracking-[0.24em] opacity-50 mb-8">
                  {item.id} / SPECIFICATION
                </div>
                <div>
                  <div className="editorial-headline text-5xl md:text-7xl mb-3">
                    <span className="metric-counter" data-target={item.value}>
                      0
                    </span>
                    <span className="editorial-serif italic text-[#A67F58] ml-1">
                      {item.suffix}
                    </span>
                  </div>
                  <div className="text-xs font-medium uppercase tracking-[0.18em] mb-1">
                    {item.label}
                  </div>
                  <p className="text-xs opacity-60">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PINNED FULL-VIEWPORT ARCHITECTURAL CHRONICLE */}
        <div
          ref={pinnedStoryRef}
          style={{ backgroundColor: 'var(--bg-primary)' }}
          className="h-screen w-full flex flex-col justify-center py-16 px-6 md:px-12 overflow-hidden"
        >
          <div className="max-w-[1600px] w-full mx-auto flex flex-col justify-center h-full">
            <div className="flex items-center justify-between pb-5 hairline-b mb-10 text-[11px] font-mono uppercase tracking-[0.24em]">
              <span>01 / SMK ARCHITECTURAL CHRONICLE (PINNED SCROLL)</span>
              <div className="flex items-center gap-4">
                {STORY_CHAPTERS.map((ch, idx) => (
                  <span
                    key={ch.id}
                    className={`transition-opacity duration-300 ${
                      activeChapterIdx === idx
                        ? 'text-[#A67F58] opacity-100 font-semibold'
                        : 'opacity-35'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center flex-1 max-h-[620px]">
              {/* Left 5 Cols: Cross-Fading Story Chapters */}
              <div className="lg:col-span-5 relative h-[320px] md:h-[380px] flex items-center">
                {STORY_CHAPTERS.map((chapter, idx) => (
                  <div
                    key={chapter.id}
                    className="story-text-panel absolute inset-0 flex flex-col justify-center space-y-5"
                  >
                    <div className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#A67F58]">
                      CHAPTER 0{idx + 1} · {chapter.tag}
                    </div>
                    <h3 className="editorial-headline text-3xl sm:text-5xl leading-[1.04]">
                      {chapter.title}
                    </h3>
                    <div className="editorial-serif italic text-2xl text-[#A67F58]">
                      {chapter.subtitle}
                    </div>
                    <p className="text-sm md:text-base opacity-75 leading-relaxed">
                      {chapter.description}
                    </p>
                    <div className="pt-3 flex flex-wrap gap-2">
                      {chapter.specs.map((s, i) => (
                        <span
                          key={i}
                          className="px-3.5 py-1.5 hairline-box text-[10px] font-mono uppercase tracking-[0.18em]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Right 7 Cols: Layered Clip-Path Wipe Architectural Plates */}
              <div className="lg:col-span-7 relative h-[340px] md:h-[520px] overflow-hidden hairline-box">
                {STORY_CHAPTERS.map((chapter, idx) => (
                  <div
                    key={chapter.id}
                    className="story-wipe-layer absolute inset-0 overflow-hidden will-change-transform"
                    style={{ zIndex: idx + 1 }}
                  >
                    <img
                      src={chapter.image}
                      alt={chapter.title}
                      className="w-full h-full object-cover will-change-transform"
                    />
                    <div className="absolute bottom-5 right-5 bg-[#101A2C]/85 text-[#F6F4EE] px-4 py-1.5 text-[10px] font-mono uppercase tracking-[0.22em]">
                      SMK MONOGRAPH PLATE 0{idx + 1} / 0{STORY_CHAPTERS.length}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 02. DEDICATED 3D ARCHITECTURAL MAQUETTE STUDIO ================= */}
      <section
        id="pavilion-3d"
        style={{ backgroundColor: 'var(--bg-primary)' }}
        className="relative z-20 py-24 md:py-32 hairline-t overflow-hidden"
      >
        <div className="px-6 md:px-12 max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 items-end">
            <div className="lg:col-span-3 text-[11px] font-mono uppercase tracking-[0.24em] opacity-60">
              02 / SMK WEBGL PAVILION STUDIO
            </div>
            <div className="lg:col-span-6">
              <h2 className="parallax-heading editorial-headline text-4xl sm:text-6xl md:text-7xl will-change-transform">
                INTERACTIVE 3D
                <span className="block editorial-serif italic font-normal text-[#A67F58] md:pl-16 mt-1">
                  Architectural Maquette
                </span>
              </h2>
            </div>
            <div className="lg:col-span-3 text-sm opacity-75 leading-relaxed">
              As you scroll, the SMK pavilion rotates automatically. Click{' '}
              <strong className="font-medium text-[#A67F58]">
                Explode 3D Levels
              </strong>{' '}
              in the studio header to levitate the Penthouse, First Floor, and
              Garden strata apart.
            </div>
          </div>

          <ArchitecturalScene3D
            isNight={isNight}
            sunAzimuth={sunAzimuth}
            onChangeSunAzimuth={setSunAzimuth}
            activeHotspot={activeHotspot}
            onSelectHotspot={setActiveHotspot}
            hotspots={MASTERPLAN_HOTSPOTS}
          />
        </div>
      </section>

      {/* ================= 03. DRAGGABLE MASTERPLAN BLUEPRINT ================= */}
      <MasterplanExplorer
        activeHotspot={activeHotspot}
        onSelectHotspot={setActiveHotspot}
      />

      {/* ================= 04. PINNED HORIZONTAL SCROLL GALLERY ================= */}
      <HorizontalGallery />

      {/* ================= 05. RESIDENCE INDEX & SELF-DRAWING CAD BLUEPRINTS ================= */}
      <div
        style={{ backgroundColor: 'var(--bg-primary)' }}
        className="relative z-40"
      >
        <ResidenceFinder
          onOpenDossier={(res) => setDossierModal({ open: true, residence: res })}
        />
      </div>

      {/* ================= 06. EDITORIAL FOOTER ================= */}
      <footer
        style={{ backgroundColor: 'var(--bg-primary)' }}
        className="relative z-40 py-24 px-6 md:px-12 max-w-[1600px] mx-auto hairline-t overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-20 hairline-b items-end">
          <div className="lg:col-span-8">
            <div className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#A67F58] mb-4">
              SMK PRIVATE CLIENT ADVISORY · ISLAMABAD · KARACHI · LAHORE · DUBAI · LONDON
            </div>
            <h2 className="parallax-heading editorial-headline text-5xl sm:text-7xl md:text-8xl will-change-transform">
              ARRANGE A
              <span className="block editorial-serif italic font-normal text-[#A67F58] md:pl-20">
                Private Viewing
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end">
            <button
              onClick={() => setDossierModal({ open: true, residence: null })}
              data-cursor="INQUIRE"
              className="w-full sm:w-auto flex items-center justify-between gap-8 px-9 py-5 bg-[#101A2C] text-[#F6F4EE] text-xs font-mono uppercase tracking-[0.22em] hover:bg-[#A67F58] transition-colors"
            >
              <span>Request Private Dossier</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.2em] opacity-55">
          <span>MARGALLA RIDGE ENCLAVE · ISLAMABAD, PAKISTAN</span>
          <span>SMK INTERNATIONAL ARCHITECTURE &amp; DEVELOPMENT</span>
          <span>© 2026 SMK RESIDENCE</span>
        </div>
      </footer>

      <DossierModal
        isOpen={dossierModal.open}
        onClose={() => setDossierModal({ open: false, residence: null })}
        residence={dossierModal.residence}
      />
    </div>
  );
}
