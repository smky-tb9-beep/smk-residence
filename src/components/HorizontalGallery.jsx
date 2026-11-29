import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { GALLERY_ITEMS } from '../data/residencesData';

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalGallery() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track) return;

      const cards = gsap.utils.toArray('.gallery-plate');
      const images = gsap.utils.toArray('.gallery-inner-img');
      const skewSetter = gsap.quickTo(cards, 'skewX', {
        duration: 0.35,
        ease: 'power3.out',
      });

      const getScrollAmount = () =>
        -(track.scrollWidth - window.innerWidth + 120);

      // Single unified timeline for horizontal pin + inner image counter-parallax
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${Math.max(1500, track.scrollWidth - window.innerWidth)}`,
          pin: true,
          pinSpacing: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: -1,
          onUpdate: (self) => {
            const velocity = self.getVelocity();
            const clampedSkew = gsap.utils.clamp(-6, 6, velocity / -380);
            skewSetter(clampedSkew);

            if (progressBarRef.current) {
              gsap.set(progressBarRef.current, { scaleX: self.progress });
            }
          },
          onScrubComplete: () => skewSetter(0),
        },
      });

      tl.to(
        track,
        {
          x: getScrollAmount,
          ease: 'none',
        },
        0
      );

      tl.fromTo(
        images,
        { xPercent: -12, scale: 1.15 },
        {
          xPercent: 12,
          scale: 1.15,
          ease: 'none',
        },
        0
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="gallery"
      ref={sectionRef}
      style={{ backgroundColor: 'var(--bg-primary)' }}
      className="relative z-30 h-screen w-full overflow-hidden flex flex-col justify-between py-24 hairline-t"
    >
      {/* Top Editorial Header + Live Scrub Progress Bar */}
      <div className="px-6 md:px-12 max-w-[1600px] w-full mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.24em] opacity-60 mb-2">
              04 / VISUAL MONOGRAPH · VELOCITY PARALLAX
            </div>
            <h2 className="editorial-headline text-4xl sm:text-6xl">
              LIGHT, TRAVERTINE{' '}
              <span className="editorial-serif italic font-normal text-[#A67F58]">
                &amp; Horizon
              </span>
            </h2>
          </div>
          <div className="text-[11px] font-mono uppercase tracking-[0.22em] opacity-60">
            SCROLL TO GLIDE HORIZONTALLY →
          </div>
        </div>

        {/* Hairline Scrub Progress Track */}
        <div className="w-full h-[1px] bg-current/15 relative overflow-hidden">
          <div
            ref={progressBarRef}
            className="absolute inset-0 bg-[#A67F58] origin-left scale-x-0"
          />
        </div>
      </div>

      {/* Horizontal Editorial Plates */}
      <div
        ref={trackRef}
        className="flex items-stretch gap-12 px-6 md:px-12 w-max my-auto will-change-transform"
      >
        {GALLERY_ITEMS.map((item, index) => (
          <article
            key={item.id}
            data-cursor="PLATE"
            className={`gallery-plate group flex flex-col justify-between flex-shrink-0 will-change-transform ${
              item.aspect === 'wide'
                ? 'w-[84vw] sm:w-[580px] md:w-[700px]'
                : 'w-[76vw] sm:w-[420px] md:w-[480px]'
            }`}
          >
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.2em] opacity-60 pb-3 hairline-b mb-4">
              <span>PLATE 0{index + 1}</span>
              <span>{item.location}</span>
            </div>

            <div className="relative h-[340px] md:h-[430px] overflow-hidden mb-4">
              <img
                src={item.image}
                alt={item.title}
                className="gallery-inner-img w-full h-full object-cover will-change-transform"
              />
            </div>

            <div className="flex items-baseline justify-between gap-4 pt-2">
              <h3 className="editorial-headline text-2xl md:text-3xl">
                {item.title}
              </h3>
              <p className="text-xs opacity-65 max-w-xs text-right hidden sm:block">
                {item.caption}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
