import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus, Check } from 'lucide-react';
import { FLAVORS } from '../data/flavors';

gsap.registerPlugin(ScrollTrigger);

interface CraftSectionsProps {
  onSelectFlavor: (idx: number) => void;
  onQuickAdd: (idx: number) => void;
  onScrollTop: () => void;
}

export const CraftSections: React.FC<CraftSectionsProps> = ({
  onSelectFlavor,
  onQuickAdd,
  onScrollTop,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const swirlRef = useRef<HTMLDivElement>(null);
  const coneCatcherRef = useRef<HTMLDivElement>(null);
  const [addedId, setAddedId] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.scoop-statement', {
        y: 44,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.scoop-statement', start: 'top 85%', once: true },
      });

      if (swirlRef.current) {
        gsap.to(swirlRef.current, {
          rotation: 360,
          ease: 'none',
          scrollTrigger: {
            trigger: '#craft',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }

      if (coneCatcherRef.current) {
        gsap.fromTo(
          coneCatcherRef.current,
          { xPercent: -240 },
          {
            xPercent: 240,
            ease: 'none',
            scrollTrigger: {
              trigger: '#scooped-by-hand',
              start: 'top 82%',
              end: 'bottom 20%',
              scrub: 0.7,
            },
          }
        );
      }

      gsap.from('.six-cone-item', {
        y: 50,
        duration: 0.75,
        stagger: 0.07,
        ease: 'back.out(1.2)',
        scrollTrigger: { trigger: '#six-flavours', start: 'top 82%', once: true },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleAdd = (idx: number, id: string) => {
    onQuickAdd(idx);
    setAddedId(id);
    setTimeout(() => setAddedId(null), 1200);
  };

  return (
    <div ref={rootRef} className="bg-[#F8F5EE] text-[#1C1512] overflow-hidden">
      {/* Frame 00:07 Video — WHERE HAPPINESS IS MADE. Factory Reveal */}
      <section
        id="factory"
        className="relative min-h-[72vh] flex flex-col items-center justify-center py-28 px-6 text-center border-b border-[#1C1512]/10 overflow-hidden"
      >
        <img
          src="./images/toppings/choco-shard.png?v=5"
          alt=""
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute left-[24%] top-[24%] w-20 rotate-[-18deg] drop-shadow-lg"
        />
        <span className="block font-mono-tech text-[9.5px] font-bold tracking-[0.26em] uppercase text-[#1C1512]/50 mb-4">
          A FICTIONAL TOUR THROUGH THE SCOOP / UNIVERSE FACTORY
        </span>
        <h2 className="scoop-statement mx-auto max-w-[920px] font-display-anton text-[58px] sm:text-[96px] md:text-[124px] leading-[0.84] tracking-[-0.02em] uppercase text-[#3F2242]">
          WHERE
          <br />
          HAPPINESS
          <br />
          IS MADE.
        </h2>
        <span className="block font-mono-tech text-[9px] tracking-[0.22em] uppercase text-[#1C1512]/45 mt-6">
          — SCROLL TO STEP INSIDE —
        </span>
      </section>

      {/* Frame 00:07 — STEP 01: MILK MEETS CREAM (Blurred Pastel Spiral Vortex) */}
      <section
        id="craft"
        className="relative py-32 md:py-44 px-6 text-center overflow-hidden border-b border-[#1C1512]/10"
      >
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div
            ref={swirlRef}
            className="h-[680px] w-[680px] sm:h-[880px] sm:w-[880px] rounded-full opacity-70 blur-[26px]"
            style={{
              background:
                'conic-gradient(from 0deg, #F8B4C9, #FFE59D, #9DE7C6, #C9B2FA, #FAD6B8, #F8B4C9)',
              maskImage: 'radial-gradient(circle, rgba(0,0,0,0.15) 12%, rgba(0,0,0,0.85) 45%, transparent 72%)',
              WebkitMaskImage:
                'radial-gradient(circle, rgba(0,0,0,0.15) 12%, rgba(0,0,0,0.85) 45%, transparent 72%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[680px]">
          <span className="block font-mono-tech text-[10.5px] font-bold tracking-[0.26em] uppercase text-[#1C1512]/60 mb-3">
            STEP 01
          </span>
          <h3 className="font-display-anton text-5xl sm:text-7xl uppercase tracking-[-0.01em] mb-4">
            MILK MEETS CREAM
          </h3>
          <p className="text-[14.5px] text-[#1C1512]/75 max-w-[420px] mx-auto">
            Swirled together until it feels like velvet.
          </p>
        </div>
      </section>

      {/* Frame 00:08 — STEP 02: SCOOPED BY HAND (6 Real Textured Photographic Scoops + Gliding Cone) */}
      <section
        id="scooped-by-hand"
        className="relative py-28 md:py-36 px-6 text-center border-b border-[#1C1512]/10 overflow-hidden"
      >
        <div className="mx-auto max-w-[1180px]">
          <span className="block font-mono-tech text-[10.5px] font-bold tracking-[0.26em] uppercase text-[#1C1512]/55 mb-3">
            STEP 02
          </span>
          <h3 className="font-display-anton text-5xl sm:text-7xl uppercase tracking-[-0.01em] mb-3">
            SCOOPED BY HAND
          </h3>
          <p className="text-[14px] text-[#1C1512]/65 mb-14">
            Six flavours, six moments, one perfect sunny scoop.
          </p>

          <div className="relative mx-auto grid grid-cols-3 sm:grid-cols-6 gap-5 max-w-[1080px] items-end justify-items-center pb-32">
            {FLAVORS.map((f, idx) => (
              <button
                key={f.id}
                onClick={() => onSelectFlavor(idx)}
                className="group relative flex flex-col items-center gap-3 cursor-pointer focus:outline-none"
              >
                {f.id === 'mango' && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-4 rounded-full bg-[#F8B12E]/35 blur-[2px] ring-2 ring-[#F8B12E]/50 transition-transform duration-500 group-hover:scale-110"
                  />
                )}
                <img
                  src={`./images/scoops/${f.id}.png`}
                  alt={f.watermarkTop}
                  draggable={false}
                  className="relative z-10 h-24 sm:h-28 w-auto object-contain transition-transform duration-300 group-hover:scale-112 group-hover:-translate-y-2 drop-shadow-[0_14px_18px_rgba(25,15,10,0.16)]"
                />
                <span className="relative z-10 font-mono-tech text-[9.5px] font-bold tracking-[0.16em] uppercase text-[#1C1512]/65 group-hover:text-[#1C1512]">
                  {f.watermarkTop}
                </span>
              </button>
            ))}

            {/* Real Photographic Gliding Waffle Cone matching Frame 00:08 */}
            <div
              ref={coneCatcherRef}
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 opacity-95"
            >
              <img
                src="./images/waffle-cone.png"
                alt=""
                draggable={false}
                className="h-28 sm:h-32 w-auto object-contain drop-shadow-[0_14px_20px_rgba(40,22,8,0.22)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Frame 00:11 — SIX FLAVOURS. Full-Scale Ribbon-Wrapped Cones with Floating Confetti */}
      <section id="six-flavours" className="relative py-20 md:py-28 px-4 md:px-10 overflow-hidden">
        {/* Confetti Toppings around all 6 Cones matching Frame 00:11 */}
        <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden="true">
          <img src="./images/toppings/strawberry-half.png" alt="" className="hidden md:block absolute left-[4%] top-[34%] w-16 rotate-[-20deg] drop-shadow-md" />
          <img src="./images/toppings/pink-splash.png" alt="" className="hidden md:block absolute left-[15%] top-[46%] w-20 rotate-[12deg] drop-shadow-md" />
          <img src="./images/toppings/choco-curl-1.png?v=5" alt="" className="hidden md:block absolute left-[28%] top-[28%] w-16 rotate-[24deg] drop-shadow-md" />
          <img src="./images/toppings/pistachio-1.png?v=5" alt="" className="hidden md:block absolute left-[42%] top-[34%] w-14 rotate-[-16deg] drop-shadow-md" />
          <img src="./images/toppings/mango-cubes.png" alt="" className="hidden md:block absolute right-[34%] top-[34%] w-16 rotate-[18deg] drop-shadow-md" />
          <img src="./images/toppings/blueberries.png" alt="" className="hidden md:block absolute right-[21%] top-[36%] w-14 rotate-[-14deg] drop-shadow-md" />
          <img src="./images/toppings/cookie-wedge-1.png?v=5" alt="" className="hidden md:block absolute right-[5%] top-[33%] w-16 rotate-[22deg] drop-shadow-md" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1400px]">
          <div className="flex flex-col items-center text-center mb-4">
            <h3
              onClick={onScrollTop}
              className="cursor-pointer font-display-anton text-[64px] sm:text-[98px] lg:text-[120px] uppercase leading-[0.86] text-[#C83254]"
            >
              SIX FLAVOURS.
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 lg:gap-0 items-end pt-2 pb-4">
            {FLAVORS.map((f, idx) => {
              const isAdded = addedId === f.id;
              return (
                <article
                  key={f.id}
                  className="six-cone-item group relative flex flex-col items-center text-center lg:-mx-2"
                >
                  <button
                    onClick={() => onSelectFlavor(idx)}
                    title={`${f.watermarkTop} ${f.watermarkBottom}`}
                    className="flex h-[340px] sm:h-[420px] w-full items-end justify-center cursor-pointer focus:outline-none"
                  >
                    <img
                      src={f.coneImage}
                      alt={f.watermarkTop}
                      draggable={false}
                      className="h-[320px] sm:h-[400px] w-auto object-contain rotate-[6deg] transition-transform duration-300 group-hover:scale-108 group-hover:-translate-y-2 drop-shadow-[0_14px_18px_rgba(25,18,12,0.14)]"
                    />
                  </button>
                  <button
                    onClick={() => handleAdd(idx, f.id)}
                    className="mt-2 opacity-0 group-hover:opacity-100 flex items-center gap-1 rounded-full bg-[#1C1512] text-white px-3.5 py-1 text-[9.5px] font-bold tracking-[0.16em] uppercase cursor-pointer transition-all duration-300 hover:scale-105"
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-3 w-3" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3 w-3" />
                        <span>{f.watermarkTop}</span>
                      </>
                    )}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="bg-[#160D0B] text-white/50 border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col sm:flex-row items-center justify-between gap-4 px-6 py-7 md:px-12 text-[11px]">
          <span className="font-mono-tech font-bold tracking-[0.2em] uppercase text-white">
            SCOOP / UNIVERSE
          </span>
          <span>Small-Batch Creamery · © 2026 SCOOP UNIVERSE</span>
        </div>
      </footer>
    </div>
  );
};
