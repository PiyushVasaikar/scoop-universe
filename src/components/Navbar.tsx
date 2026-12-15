import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { FLAVORS } from '../data/flavors';

interface NavbarProps {
  activeIndex: number;
  onSelectFlavor: (idx: number) => void;
  bagCount: number;
  onOpenBag: () => void;
  onNavigate: (target: string) => void;
  isLightTheme: boolean;
  activeSection: 'hero' | 'story' | 'menu';
}

export const Navbar: React.FC<NavbarProps> = ({
  activeIndex,
  onSelectFlavor,
  bagCount,
  onOpenBag,
  onNavigate,
  isLightTheme,
  activeSection,
}) => {
  const useDarkInk =
    activeSection === 'story' ||
    activeSection === 'menu' ||
    (activeSection === 'hero' && isLightTheme);

  const barBg =
    activeSection === 'hero'
      ? 'bg-transparent'
      : 'bg-[#F8F5EE]/88 backdrop-blur-md border-b border-[#1C1512]/8';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${barBg} ${
        useDarkInk ? 'text-[#1C1512]' : 'text-white'
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 md:px-12 md:py-5">
        <button
          onClick={() => onNavigate('#hero')}
          className="font-mono-tech text-[11px] font-bold tracking-[0.22em] uppercase cursor-pointer"
        >
          SCOOP / UNIVERSE
        </button>

        <div className="flex items-center gap-6">
          {/* Top-right flavor swatch dots matching icecream_website_video.mp4 */}
          <div className="hidden sm:flex items-center gap-2">
            {FLAVORS.map((f, idx) => (
              <button
                key={f.id}
                onClick={() => {
                  onSelectFlavor(idx);
                  onNavigate('#hero');
                }}
                aria-label={`Select ${f.watermarkTop}`}
                className={`h-3 w-3 rounded-full transition-transform duration-300 cursor-pointer ${
                  idx === activeIndex ? 'scale-135 ring-2 ring-current ring-offset-2 ring-offset-transparent' : 'opacity-75 hover:opacity-100'
                }`}
                style={{ backgroundColor: f.scoopColor }}
              />
            ))}
          </div>

          <nav className="hidden md:flex items-center gap-7 text-[11px] font-bold tracking-[0.16em] uppercase">
            <button onClick={() => onNavigate('#six-flavours')} className="opacity-75 hover:opacity-100 cursor-pointer">
              Flavours
            </button>
            <button onClick={() => onNavigate('#factory')} className="opacity-75 hover:opacity-100 cursor-pointer">
              Factory
            </button>
            <button onClick={() => onNavigate('#craft')} className="opacity-75 hover:opacity-100 cursor-pointer">
              Craft
            </button>
            <button onClick={() => onNavigate('#scooped-by-hand')} className="opacity-75 hover:opacity-100 cursor-pointer">
              Collection
            </button>
          </nav>

          <button
            onClick={() => onNavigate('#scooped-by-hand')}
            className="hidden sm:inline-flex items-center rounded-full bg-[#1C1512] text-white px-4 py-1.5 text-[10.5px] font-bold tracking-[0.12em] uppercase hover:scale-105 transition-transform cursor-pointer"
          >
            Build a scoop
          </button>

          <button
            onClick={onOpenBag}
            className={`flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-wider uppercase cursor-pointer border ${
              useDarkInk
                ? 'border-[#1C1512]/20 bg-[#1C1512]/8 hover:bg-[#1C1512]/14'
                : 'border-white/25 bg-white/12 hover:bg-white/22'
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="font-mono-tech">{bagCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
