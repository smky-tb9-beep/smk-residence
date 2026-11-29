import React, { useState, useRef } from 'react';
import { MASTERPLAN_HOTSPOTS } from '../data/residencesData';
import { Move, ArrowUpRight } from 'lucide-react';

export default function MasterplanExplorer({
  activeHotspot,
  onSelectHotspot,
}) {
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });

  const handlePointerDown = (e) => {
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX - panOffset.x,
      y: e.clientY - panOffset.y,
    };
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const nextX = Math.max(-75, Math.min(75, e.clientX - dragStartRef.current.x));
    const nextY = Math.max(-55, Math.min(55, e.clientY - dragStartRef.current.y));
    setPanOffset({ x: nextX, y: nextY });
  };

  const handlePointerUp = () => setIsDragging(false);

  const currentSpot = activeHotspot || MASTERPLAN_HOTSPOTS[0];

  return (
    <section
      id="masterplan"
      style={{ backgroundColor: 'var(--bg-primary)' }}
      className="relative z-20 py-28 md:py-36 hairline-t overflow-hidden"
    >
      <div className="px-6 md:px-12 max-w-[1600px] mx-auto">
        {/* Split Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16 hairline-b items-end">
          <div className="lg:col-span-3 text-[11px] font-mono uppercase tracking-[0.24em] opacity-60">
            03 / SITE MASTERPLAN
          </div>
          <div className="lg:col-span-6">
            <h2 className="editorial-headline text-4xl sm:text-6xl md:text-7xl">
              ARCHITECTURAL
              <span className="block editorial-serif italic font-normal text-[#A67F58] md:pl-16 mt-1">
                Site Masterplan
              </span>
            </h2>
          </div>
          <div className="lg:col-span-3 text-sm opacity-75 leading-relaxed">
            Drag the interactive architectural site plan or select a numbered
            datum point to inspect dimensions and coastal elevations.
          </div>
        </div>

        {/* Sharp Architectural 12-Col Hairline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 hairline-b hairline-l hairline-r">
          {/* Left 7 Cols: Draggable CAD Blueprint */}
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            data-cursor="DRAG PLAN"
            className="lg:col-span-7 hairline-r p-6 md:p-10 relative overflow-hidden cursor-grab active:cursor-grabbing min-h-[480px] md:min-h-[580px] flex flex-col justify-between select-none"
          >
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.2em] opacity-70">
              <span className="flex items-center gap-2">
                <Move className="w-3.5 h-3.5 text-[#A67F58]" />
                DRAG TO PAN BLUEPRINT
              </span>
              <span>CAD DWG · 1:250</span>
            </div>

            {/* Panning Vector Blueprint */}
            <div
              className="relative my-auto w-full h-[360px] md:h-[420px] transition-transform duration-150 ease-out"
              style={{
                transform: `translate3d(${panOffset.x}px, ${panOffset.y}px, 0)`,
              }}
            >
              <svg viewBox="0 0 800 500" className="w-full h-full" fill="none">
                {[150, 300, 450, 600].map((x) => (
                  <line
                    key={`vx-${x}`}
                    x1={x}
                    y1="30"
                    x2={x}
                    y2="470"
                    stroke="currentColor"
                    strokeOpacity="0.08"
                    strokeDasharray="3 3"
                  />
                ))}
                {[120, 250, 380].map((y) => (
                  <line
                    key={`hy-${y}`}
                    x1="40"
                    y1={y}
                    x2="760"
                    y2={y}
                    stroke="currentColor"
                    strokeOpacity="0.08"
                    strokeDasharray="3 3"
                  />
                ))}

                <rect
                  x="70"
                  y="50"
                  width="660"
                  height="400"
                  stroke="currentColor"
                  strokeOpacity="0.25"
                  strokeWidth="1"
                />

                <rect
                  x="240"
                  y="85"
                  width="320"
                  height="115"
                  stroke="#A67F58"
                  strokeWidth="1.5"
                  fill="#A67F58"
                  fillOpacity="0.07"
                />

                <rect
                  x="130"
                  y="175"
                  width="255"
                  height="135"
                  stroke="currentColor"
                  strokeOpacity="0.55"
                  strokeWidth="1.2"
                />
                <rect
                  x="415"
                  y="175"
                  width="255"
                  height="135"
                  stroke="currentColor"
                  strokeOpacity="0.55"
                  strokeWidth="1.2"
                />

                <rect
                  x="185"
                  y="285"
                  width="430"
                  height="95"
                  stroke="#A67F58"
                  strokeWidth="1.5"
                  fill="currentColor"
                  fillOpacity="0.04"
                />

                <text
                  x="400"
                  y="415"
                  textAnchor="middle"
                  fill="currentColor"
                  fillOpacity="0.55"
                  fontSize="10"
                  fontFamily="Space Mono"
                  letterSpacing="3"
                >
                  SOUTH ELEVATION · 48.0M INFINITY LAGOON
                </text>
              </svg>

              {/* Minimalist Square Architectural Pins */}
              {MASTERPLAN_HOTSPOTS.map((spot) => {
                const isSelected = currentSpot.id === spot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectHotspot(spot);
                    }}
                    style={{
                      left: `${spot.coordinates.x}%`,
                      top: `${spot.coordinates.y}%`,
                    }}
                    data-cursor="SELECT"
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-all duration-300 ${
                      isSelected
                        ? 'bg-[#A67F58] text-white scale-110 z-20 shadow-lg'
                        : 'bg-[#101A2C] text-[#F6F4EE] hover:bg-[#A67F58] z-10'
                    }`}
                  >
                    <span>{spot.id}</span>
                    <span className="hidden md:inline whitespace-nowrap">
                      {spot.title.split('—')[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Tab Strip */}
            <div className="flex flex-wrap items-center gap-2 pt-5 hairline-t">
              {MASTERPLAN_HOTSPOTS.map((spot) => (
                <button
                  key={spot.id}
                  onClick={() => onSelectHotspot(spot)}
                  className={`px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] transition-all ${
                    currentSpot.id === spot.id
                      ? 'bg-[#A67F58] text-white'
                      : 'hairline-box opacity-65 hover:opacity-100'
                  }`}
                >
                  {spot.id} / {spot.title.split('—')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Right 5 Cols: Editorial Zone Specification */}
          <div className="lg:col-span-5 p-6 md:p-10 flex flex-col justify-between">
            <div>
              <div className="relative h-64 overflow-hidden mb-8 group">
                <img
                  src={currentSpot.image}
                  alt={currentSpot.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-[#101A2C] text-[#F6F4EE] px-3 py-1 text-[10px] font-mono uppercase tracking-[0.22em]">
                  DATUM {currentSpot.id} · {currentSpot.elevation}
                </div>
              </div>

              <div className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#A67F58] mb-2">
                {currentSpot.category} · {currentSpot.area}
              </div>
              <h3 className="editorial-headline text-3xl md:text-4xl mb-4">
                {currentSpot.title}
              </h3>
              <p className="text-sm md:text-base opacity-75 leading-relaxed mb-8">
                {currentSpot.description}
              </p>
            </div>

            <div className="pt-6 hairline-t space-y-3">
              <div className="text-[10px] font-mono uppercase tracking-[0.24em] opacity-50">
                KEY SPECIFICATIONS
              </div>
              {currentSpot.highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between text-xs md:text-sm py-2 hairline-b last:border-none"
                >
                  <span>{item}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-45" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
