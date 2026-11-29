import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [cursorLabel, setCursorLabel] = useState('');

  useEffect(() => {
    // Only enable on fine pointer devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const xDot = gsap.quickTo(dotRef.current, 'x', { duration: 0.08, ease: 'power3' });
    const yDot = gsap.quickTo(dotRef.current, 'y', { duration: 0.08, ease: 'power3' });
    const xRing = gsap.quickTo(ringRef.current, 'x', { duration: 0.35, ease: 'power3' });
    const yRing = gsap.quickTo(ringRef.current, 'y', { duration: 0.35, ease: 'power3' });

    const onMouseMove = (e) => {
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      const target = e.target.closest('[data-cursor]');
      if (target) {
        setCursorLabel(target.getAttribute('data-cursor') || 'EXPLORE');
      } else {
        setCursorLabel('');
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[95] hidden md:block -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#B68D65]"
      />
      <div
        ref={ringRef}
        className={`pointer-events-none fixed top-0 left-0 z-[94] hidden md:flex items-center justify-center -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-300 ${
          cursorLabel
            ? 'w-24 h-24 bg-[#121B28]/90 border-[#CDA57D] text-[#F5F1E9] scale-100'
            : 'w-10 h-10 border-[#B68D65]/55 bg-transparent scale-100'
        }`}
      >
        {cursorLabel && (
          <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-center px-2">
            {cursorLabel}
          </span>
        )}
      </div>
    </>
  );
}
