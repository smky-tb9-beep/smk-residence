import React, { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

export default function Navbar({
  isNight,
  onToggleTheme,
  onOpenDossier,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { num: '01', label: 'Architecture', id: 'philosophy' },
    { num: '02', label: '3D Pavilion', id: 'pavilion-3d' },
    { num: '03', label: 'Masterplan', id: 'masterplan' },
    { num: '04', label: 'Gallery', id: 'gallery' },
    { num: '05', label: 'Residences', id: 'residences' },
  ];

  const handleNav = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-colors duration-700 hairline-b"
        style={{
          backgroundColor: isNight
            ? 'rgba(13, 20, 32, 0.88)'
            : 'rgba(246, 244, 238, 0.88)',
          backdropFilter: 'blur(14px)',
        }}
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
          {/* Left: Location & Architectural Index */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => setMenuOpen(true)}
              data-cursor="INDEX"
              className="group flex items-center gap-3.5 text-left"
            >
              <div className="flex flex-col gap-1.5 w-6">
                <span className="w-6 h-[1px] bg-current transition-transform duration-300 origin-left group-hover:scale-x-75" />
                <span className="w-4 h-[1px] bg-current transition-transform duration-300 origin-left group-hover:w-6" />
              </div>
              <span className="text-[11px] font-medium uppercase tracking-[0.22em]">
                Menu
              </span>
            </button>

            <div className="hidden xl:flex items-center gap-6 pl-8 hairline-l text-[11px] uppercase tracking-[0.18em] opacity-70">
              <span>Margalla Enclave</span>
              <span>·</span>
              <span>Islamabad — Pakistan</span>
            </div>
          </div>

          {/* Center: Iconic Minimalist SMK Wordmark */}
          <a
            href="#top"
            data-cursor="TOP"
            className="absolute left-1/2 -translate-x-1/2 text-center group"
          >
            <span className="block font-sans font-light text-2xl md:text-[28px] tracking-[0.38em] uppercase">
              SMK
            </span>
            <span className="block text-[8px] tracking-[0.42em] uppercase opacity-50 -mt-1">
              RESIDENCE
            </span>
          </a>

          {/* Right: Signature Day / Night Mechanical Track & Inquire Link */}
          <div className="flex items-center gap-6 md:gap-9">
            <button
              onClick={onToggleTheme}
              data-cursor={isNight ? 'DAY MODE' : 'NIGHT MODE'}
              className="group flex items-center gap-3 text-[11px] uppercase tracking-[0.2em]"
              aria-label="Toggle Day and Night Atmosphere"
            >
              <span
                className={`transition-opacity duration-300 hidden sm:inline ${
                  !isNight ? 'opacity-100 font-medium' : 'opacity-40'
                }`}
              >
                Day
              </span>

              <div className="relative w-12 h-6 rounded-full hairline-box flex items-center p-0.5 transition-colors">
                <div
                  className="w-4 h-4 rounded-full transition-transform duration-500 ease-out"
                  style={{
                    backgroundColor: 'var(--text-primary)',
                    transform: isNight ? 'translateX(24px)' : 'translateX(2px)',
                  }}
                />
              </div>

              <span
                className={`transition-opacity duration-300 hidden sm:inline ${
                  isNight ? 'opacity-100 font-medium' : 'opacity-40'
                }`}
              >
                Night
              </span>
            </button>

            <button
              onClick={() => onOpenDossier(null)}
              data-cursor="INQUIRE"
              className="group relative flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.22em] py-2 pl-6 hairline-l"
            >
              <span className="relative">
                Inquire
                <span className="absolute left-0 -bottom-1 w-full h-[1px] bg-current origin-left scale-x-100 group-hover:scale-x-0 transition-transform duration-300" />
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Editorial Index Overlay Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[80] flex flex-col justify-between p-6 md:p-14 transition-opacity duration-500"
          style={{
            backgroundColor: 'var(--bg-primary)',
            color: 'var(--text-primary)',
          }}
        >
          <div className="max-w-[1600px] w-full mx-auto flex items-center justify-between hairline-b pb-6">
            <span className="text-[11px] uppercase tracking-[0.24em] opacity-60">
              SMK Residence · International Directory
            </span>
            <button
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] hover:opacity-60"
            >
              <span>Close</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="max-w-[1600px] w-full mx-auto my-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <nav className="lg:col-span-8 space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className="group w-full flex items-baseline gap-6 text-left py-3 hairline-b hover:pl-4 transition-all duration-300"
                >
                  <span className="font-mono text-xs opacity-45">{item.num}</span>
                  <span className="editorial-headline text-4xl sm:text-6xl md:text-7xl">
                    {item.label}
                  </span>
                  <span className="editorial-serif italic text-2xl md:text-4xl opacity-0 group-hover:opacity-70 transition-opacity ml-auto">
                    Explore →
                  </span>
                </button>
              ))}
            </nav>

            <div className="lg:col-span-4 space-y-6 text-sm opacity-75">
              <div>
                <div className="text-[10px] uppercase tracking-[0.24em] opacity-50 mb-2">
                  Flagship Enclaves
                </div>
                <p>Margalla Ridge Sanctuary · Islamabad, Pakistan</p>
                <p>Private Advisory Desks · Karachi · Lahore · Dubai · London</p>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.24em] opacity-50 mb-2">
                  Private Client Office
                </div>
                <p>concierge@smk-residence.com</p>
                <p>+92 51 889 4400 · +971 4 512 9000</p>
              </div>
            </div>
          </div>

          <div className="max-w-[1600px] w-full mx-auto flex items-center justify-between text-[11px] uppercase tracking-[0.2em] opacity-50 pt-6 hairline-t">
            <span>SMK International Architecture &amp; Development</span>
            <span>33°43&apos;46.0&quot;N 73°05&apos;35.0&quot;E</span>
          </div>
        </div>
      )}
    </>
  );
}
