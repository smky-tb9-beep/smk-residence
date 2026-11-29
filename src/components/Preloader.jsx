import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const obj = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete();
      },
    });

    tl.to(
      obj,
      {
        val: 100,
        duration: 1.8,
        ease: 'power3.inOut',
        onUpdate: () => setCounter(Math.round(obj.val)),
      },
      0
    );

    tl.to(
      '.pre-line',
      {
        yPercent: -110,
        duration: 0.7,
        stagger: 0.06,
        ease: 'power3.in',
      },
      1.85
    );

    tl.to(
      containerRef.current,
      {
        clipPath: 'inset(0 0 100% 0)',
        duration: 1.05,
        ease: 'expo.inOut',
      },
      2.05
    );

    return () => tl.kill();
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      style={{ clipPath: 'inset(0 0 0% 0)' }}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#101A2C] text-[#F6F4EE] px-6 md:px-14 py-8 select-none"
    >
      <div className="overflow-hidden">
        <div className="pre-line flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.26em] opacity-60">
          <span>SMK RESIDENCE · INTERNATIONAL</span>
          <span>ISLAMABAD · KARACHI · LAHORE</span>
        </div>
      </div>

      <div className="my-auto max-w-5xl">
        <div className="overflow-hidden">
          <div className="pre-line editorial-headline text-5xl sm:text-7xl md:text-[104px] tracking-tight">
            THE NEW
          </div>
        </div>
        <div className="overflow-hidden">
          <div className="pre-line editorial-serif italic text-5xl sm:text-7xl md:text-[108px] text-[#D2AD84] md:pl-24">
            Sovereign Standard
          </div>
        </div>
      </div>

      <div className="overflow-hidden">
        <div className="pre-line flex items-baseline justify-between pt-6 border-t border-white/15">
          <span className="text-[11px] font-mono uppercase tracking-[0.24em] opacity-50">
            33°43&apos;46.0&quot;N 73°05&apos;35.0&quot;E · PAKISTAN
          </span>
          <span className="editorial-headline text-5xl md:text-7xl">
            {String(counter).padStart(2, '0')}%
          </span>
        </div>
      </div>
    </div>
  );
}
