import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { RESIDENCES } from '../data/residencesData';
import { ArrowUpRight } from 'lucide-react';

const CATEGORIES = ['All', 'Garden Villa', 'Panoramic Apartment', 'Sky Penthouse'];

export default function ResidenceFinder({ onOpenDossier }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedResidence, setSelectedResidence] = useState(RESIDENCES[0]);
  const svgContainerRef = useRef(null);

  const filteredResidences =
    selectedCategory === 'All'
      ? RESIDENCES
      : RESIDENCES.filter((r) => r.type === selectedCategory);

  // Self-Drawing CAD SVG Blueprint Animation whenever selectedResidence changes
  useEffect(() => {
    if (!svgContainerRef.current) return;

    const rects = svgContainerRef.current.querySelectorAll('.cad-room-rect');
    const labels = svgContainerRef.current.querySelectorAll('.cad-room-label');
    const specs = svgContainerRef.current.querySelectorAll('.spec-chip');

    gsap.killTweensOf([rects, labels, specs]);

    gsap.fromTo(
      rects,
      {
        strokeDasharray: 260,
        strokeDashoffset: 260,
        fillOpacity: 0,
      },
      {
        strokeDashoffset: 0,
        fillOpacity: 0.11,
        duration: 1.05,
        stagger: 0.12,
        ease: 'power3.out',
      }
    );

    gsap.fromTo(
      labels,
      { opacity: 0, y: 4 },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.1,
        delay: 0.25,
        ease: 'power2.out',
      }
    );

    gsap.fromTo(
      specs,
      { opacity: 0, x: -12 },
      {
        opacity: 0.85,
        x: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power2.out',
      }
    );
  }, [selectedResidence]);

  return (
    <section
      id="residences"
      className="relative z-10 py-28 md:py-36 px-6 md:px-12 max-w-[1600px] mx-auto hairline-t"
    >
      {/* Editorial Section Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 hairline-b items-end">
        <div className="lg:col-span-3 text-[11px] font-mono uppercase tracking-[0.24em] opacity-60">
          05 / RESIDENCE INDEX
        </div>
        <div className="lg:col-span-5">
          <h2 className="editorial-headline text-4xl sm:text-6xl md:text-7xl">
            CURATED
            <span className="block editorial-serif italic font-normal text-[#A67F58] md:pl-14 mt-1">
              Residences &amp; Plans
            </span>
          </h2>
        </div>
        <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => {
                setSelectedCategory(category);
                const firstMatch =
                  category === 'All'
                    ? RESIDENCES[0]
                    : RESIDENCES.find((r) => r.type === category);
                if (firstMatch) setSelectedResidence(firstMatch);
              }}
              className={`px-4 py-2 text-[11px] font-mono uppercase tracking-[0.18em] transition-all ${
                selectedCategory === category
                  ? 'bg-[#A67F58] text-white'
                  : 'hairline-box opacity-65 hover:opacity-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Architectural Index Table + Sticky Floorplan Blueprint */}
      <div className="grid grid-cols-1 lg:grid-cols-12 hairline-b hairline-l hairline-r">
        {/* Left 7 Cols: Minimalist Architectural Schedule Table */}
        <div className="lg:col-span-7 hairline-r divide-y divide-[var(--border-hairline)]">
          {filteredResidences.map((unit) => {
            const isActive = selectedResidence.id === unit.id;
            return (
              <div
                key={unit.id}
                onClick={() => setSelectedResidence(unit)}
                data-cursor="DRAW CAD"
                className={`cursor-pointer p-6 md:p-9 transition-all duration-300 ${
                  isActive
                    ? 'bg-[#A67F58]/10 pl-8 md:pl-11'
                    : 'hover:bg-current/[0.02]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-4 text-[11px] font-mono uppercase tracking-[0.2em] mb-2">
                      <span className="text-[#A67F58]">{unit.id}</span>
                      <span>·</span>
                      <span className="opacity-65">{unit.type}</span>
                      <span>·</span>
                      <span
                        className={
                          unit.status === 'Available'
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-amber-600'
                        }
                      >
                        {unit.status}
                      </span>
                    </div>
                    <h3 className="editorial-headline text-2xl md:text-4xl">
                      {unit.name}
                    </h3>
                  </div>

                  <div className="editorial-serif italic text-3xl md:text-4xl text-[#A67F58]">
                    {unit.price}
                  </div>
                </div>

                {/* Clean 4-Col Architectural Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 hairline-t text-xs">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] opacity-50">
                      BEDROOMS
                    </span>
                    <span className="mt-1 block font-medium">
                      {unit.bedrooms} En-Suite
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] opacity-50">
                      INTERIOR / TERRACE
                    </span>
                    <span className="mt-1 block font-medium">
                      {unit.interiorSqm} m² / {unit.terraceSqm} m²
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] opacity-50">
                      TOTAL BUILT
                    </span>
                    <span className="mt-1 block font-mono text-[#A67F58]">
                      {unit.totalSqm} m²
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] opacity-50">
                      ORIENTATION
                    </span>
                    <span className="mt-1 block truncate">
                      {unit.orientation.split('·')[0]}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right 5 Cols: Technical Self-Drawing Floorplan Plate */}
        <div
          ref={svgContainerRef}
          className="lg:col-span-5 p-6 md:p-10 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between pb-4 hairline-b mb-6">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#A67F58] block">
                  LIVE CAD BLUEPRINT · {selectedResidence.id}
                </span>
                <h3 className="editorial-headline text-2xl md:text-3xl mt-1">
                  {selectedResidence.name}
                </h3>
              </div>
              <span className="font-mono text-xs px-3 py-1 hairline-box">
                {selectedResidence.totalSqm} m²
              </span>
            </div>

            {/* CAD SVG Blueprint with Animated Stroke Drawing */}
            <div className="p-6 hairline-box mb-8">
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] opacity-55 mb-4">
                <span>{selectedResidence.level}</span>
                <span>N ↑ · SCALE 1:100</span>
              </div>

              <svg viewBox="0 0 100 100" className="w-full h-60 overflow-visible">
                {[20, 40, 60, 80].map((pos) => (
                  <React.Fragment key={pos}>
                    <line
                      x1={pos}
                      y1="10"
                      x2={pos}
                      y2="92"
                      stroke="currentColor"
                      strokeOpacity="0.08"
                      strokeWidth="0.3"
                    />
                    <line
                      x1="10"
                      y1={pos}
                      x2="92"
                      y2={pos}
                      stroke="currentColor"
                      strokeOpacity="0.08"
                      strokeWidth="0.3"
                    />
                  </React.Fragment>
                ))}

                {selectedResidence.blueprint.rooms.map((room, idx) => {
                  const [x, y, w, h] = room.rect;
                  return (
                    <g key={`${selectedResidence.id}-room-${idx}`}>
                      <rect
                        className="cad-room-rect"
                        x={x}
                        y={y}
                        width={w}
                        height={h}
                        fill="#A67F58"
                        fillOpacity="0.11"
                        stroke="#A67F58"
                        strokeWidth="0.8"
                      />
                      <text
                        className="cad-room-label"
                        x={x + w / 2}
                        y={y + h / 2 - 1.5}
                        textAnchor="middle"
                        fill="currentColor"
                        fontSize="3"
                        fontFamily="Manrope"
                      >
                        {room.label}
                      </text>
                      <text
                        className="cad-room-label"
                        x={x + w / 2}
                        y={y + h / 2 + 3.5}
                        textAnchor="middle"
                        fill="#A67F58"
                        fontSize="2.7"
                        fontFamily="Space Mono"
                      >
                        {room.size}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Specifications List */}
            <div className="grid grid-cols-2 gap-3 mb-8 text-xs">
              {selectedResidence.features.map((feat, i) => (
                <div key={i} className="spec-chip py-2 hairline-b opacity-80">
                  — {feat}
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => onOpenDossier(selectedResidence)}
            data-cursor="DOSSIER"
            className="w-full flex items-center justify-between px-7 py-4 bg-[#101A2C] text-[#F6F4EE] text-[11px] font-mono uppercase tracking-[0.22em] hover:bg-[#A67F58] transition-colors"
          >
            <span>Request Floorplan Dossier ({selectedResidence.id})</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
