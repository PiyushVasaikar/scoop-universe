import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { ArrowLeft, ArrowRight, Plus, Check, Play, Pause } from 'lucide-react';
import { FLAVORS } from '../data/flavors';

gsap.registerPlugin(Draggable);

interface HeroScoopProps {
  activeIndex: number;
  onSelectIndex: (idx: number) => void;
  onAddToBag: (idx: number, stackLabel: string, price: number) => void;
}

const TOPPING_SLOTS = [
  { x: -475, y: -235, size: 158, rotate: -22, depth: 1.85, blur: 4.0, floatY: 18, dur: 4.1 },
  { x: -215, y: -125, size: 84, rotate: 16, depth: 1.2, blur: 0, floatY: 14, dur: 3.4 },
  { x: 205, y: -185, size: 96, rotate: 28, depth: 1.4, blur: 0, floatY: 16, dur: 3.9 },
  { x: 430, y: -210, size: 138, rotate: -34, depth: 1.75, blur: 2.8, floatY: 19, dur: 4.3 },
  { x: -205, y: 122, size: 108, rotate: -14, depth: 1.15, blur: 0, floatY: 12, dur: 4.0 },
  { x: -455, y: 205, size: 148, rotate: 28, depth: 1.8, blur: 3.6, floatY: 16, dur: 3.8 },
  { x: 225, y: 118, size: 94, rotate: 42, depth: 1.45, blur: 0, floatY: 15, dur: 3.5 },
  { x: 445, y: 185, size: 138, rotate: -18, depth: 1.75, blur: 3.2, floatY: 17, dur: 3.6 },
];

export const HeroScoop: React.FC<HeroScoopProps> = ({
  activeIndex,
  onSelectIndex,
  onAddToBag,
}) => {
  const flavor = FLAVORS[activeIndex];
  const [outgoingIndex, setOutgoingIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragProxyRef = useRef<HTMLDivElement>(null);
  const incomingBgRef = useRef<HTMLDivElement>(null);
  const waveLayerRef = useRef<HTMLDivElement>(null);
  const activeConeRef = useRef<HTMLDivElement>(null);
  const outgoingConeRef = useRef<HTMLDivElement>(null);
  const activeToppingsRef = useRef<HTMLDivElement>(null);
  const outgoingToppingsRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  const prevIndexRef = useRef(activeIndex);

  useEffect(() => {
    if (!autoPlay) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => {
      if (!isTransitioning) triggerSwitch(activeIndex + 1, false);
    }, 4200);
    return () => window.clearInterval(t);
  }, [autoPlay, activeIndex, isTransitioning]);

  const triggerSwitch = (targetIdx: number, isUser = true) => {
    const normalized = (targetIdx + FLAVORS.length) % FLAVORS.length;
    if (normalized === activeIndex || isTransitioning) return;
    if (isUser) setAutoPlay(false);

    let dir: 1 | -1 = normalized > activeIndex ? 1 : -1;
    if (activeIndex === FLAVORS.length - 1 && normalized === 0) dir = 1;
    if (activeIndex === 0 && normalized === FLAVORS.length - 1) dir = -1;

    setDirection(dir);
    setOutgoingIndex(activeIndex);
    setIsTransitioning(true);
    onSelectIndex(normalized);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') triggerSwitch(activeIndex + 1);
      if (e.key === 'ArrowLeft') triggerSwitch(activeIndex - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, isTransitioning]);

  useEffect(() => {
    if (!sectionRef.current || !dragProxyRef.current) return;
    let startX = 0;

    const draggable = Draggable.create(dragProxyRef.current, {
      type: 'x',
      trigger: sectionRef.current,
      allowNativeTouchScrolling: true,
      dragClickables: false,
      onPress() {
        startX = this.x;
      },
      onDrag() {
        if (isTransitioning) return;
        const dx = this.x - startX;
        if (activeConeRef.current) {
          gsap.set(activeConeRef.current, { x: dx * 0.5, rotation: dx * 0.04 });
        }
        if (activeToppingsRef.current) {
          gsap.set(activeToppingsRef.current, { x: dx * 0.72 });
        }
      },
      onRelease() {
        const dx = this.x - startX;
        gsap.set(dragProxyRef.current, { x: 0 });
        if (Math.abs(dx) > 60 && !isTransitioning) {
          triggerSwitch(dx < 0 ? activeIndex + 1 : activeIndex - 1);
        } else {
          if (activeConeRef.current) {
            gsap.to(activeConeRef.current, { x: 0, rotation: 0, duration: 0.45, ease: 'elastic.out(1, 0.6)' });
          }
          if (activeToppingsRef.current) {
            gsap.to(activeToppingsRef.current, { x: 0, duration: 0.45, ease: 'power3.out' });
          }
        }
      },
    });

    return () => draggable.forEach((d) => d.kill());
  }, [activeIndex, isTransitioning]);

  useLayoutEffect(() => {
    if (prevIndexRef.current === activeIndex) return;
    prevIndexRef.current = activeIndex;

    const dir = direction;
    const ctx = gsap.context(() => {
      // Wipe new background cleanly BEHIND the leading dripping liquid melt wave
      if (incomingBgRef.current) {
        gsap.fromTo(
          incomingBgRef.current,
          { xPercent: dir * 100 },
          { xPercent: 0, duration: 0.78, delay: 0.14, ease: 'power3.inOut' }
        );
      }

      if (waveLayerRef.current) {
        const waves = waveLayerRef.current.querySelectorAll('.melt-wave');
        gsap.fromTo(
          waves,
          { xPercent: dir * 132, autoAlpha: 1 },
          {
            xPercent: -dir * 135,
            duration: 1.08,
            stagger: 0.085,
            ease: 'power2.inOut',
            onComplete: () => {
              gsap.set(waves, { autoAlpha: 0 });
            },
          }
        );
      }

      if (outgoingConeRef.current) {
        gsap.to(outgoingConeRef.current, {
          x: -dir * 400,
          rotation: -dir * 18,
          scale: 0.85,
          opacity: 0,
          duration: 0.56,
          ease: 'power3.in',
        });
      }

      if (outgoingToppingsRef.current) {
        outgoingToppingsRef.current.querySelectorAll('.topping-item').forEach((el) => {
          const sx = Number((el as HTMLElement).dataset.sx || 0);
          const sy = Number((el as HTMLElement).dataset.sy || 0);
          gsap.to(el, {
            x: sx - dir * 180,
            y: sy,
            rotation: dir * -55,
            opacity: 0,
            duration: 0.54,
            ease: 'power2.in',
          });
        });
      }

      if (activeConeRef.current) {
        gsap.set(activeConeRef.current, { x: 0, rotation: 0 });
        gsap.fromTo(
          activeConeRef.current,
          { x: dir * 380, rotation: dir * 14, scale: 0.84, opacity: 0 },
          {
            x: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: 0.8,
            delay: 0.24,
            ease: 'back.out(1.25)',
            onComplete: () => {
              setOutgoingIndex(null);
              setIsTransitioning(false);
            },
          }
        );
      }

      if (activeToppingsRef.current) {
        gsap.set(activeToppingsRef.current, { x: 0 });
        activeToppingsRef.current.querySelectorAll('.topping-item').forEach((el, idx) => {
          const sx = Number((el as HTMLElement).dataset.sx || 0);
          const sy = Number((el as HTMLElement).dataset.sy || 0);
          gsap.fromTo(
            el,
            { x: sx * 0.8 + dir * 240, y: sy * 0.7, scale: 0.4, opacity: 0 },
            {
              x: 0,
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.82,
              delay: 0.28 + idx * 0.04,
              ease: 'back.out(1.4)',
            }
          );
        });
      }

      if (watermarkRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { scale: 0.94, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.7, delay: 0.22, ease: 'power3.out' }
        );
      }

      if (copyRef.current) {
        gsap.fromTo(
          copyRef.current.querySelectorAll('.scoop-stagger'),
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.05, delay: 0.28, ease: 'power3.out' }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [activeIndex, direction]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.cone-float', {
        y: -12,
        rotation: 1.4,
        duration: 2.9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.utils.toArray<HTMLElement>('.topping-float').forEach((node) => {
        const amp = Number(node.dataset.floaty || 14);
        const dur = Number(node.dataset.floatdur || 3.5);
        gsap.to(node, {
          y: -amp,
          rotation: '+=8',
          duration: dur,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, sectionRef);

    const onMouse = (e: MouseEvent) => {
      if (!sectionRef.current || isTransitioning) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to('.cone-parallax', { x: nx * 20, y: ny * 15, duration: 0.7, ease: 'power2.out' });
      gsap.utils.toArray<HTMLElement>('.topping-parallax').forEach((el) => {
        const d = Number(el.dataset.depth || 1.3);
        gsap.to(el, { x: nx * 42 * d, y: ny * 30 * d, duration: 0.8, ease: 'power2.out' });
      });
    };

    const el = sectionRef.current;
    el?.addEventListener('mousemove', onMouse);
    return () => {
      el?.removeEventListener('mousemove', onMouse);
      ctx.revert();
    };
  }, [activeIndex, isTransitioning]);

  const outgoingFlavor = outgoingIndex !== null ? FLAVORS[outgoingIndex] : null;
  const isLight = flavor.theme.isLight;

  const handleAdd = () => {
    onAddToBag(activeIndex, 'Double Stack', Number((flavor.price + 2.0).toFixed(2)));
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className={`relative min-h-screen w-full overflow-hidden flex flex-col justify-between pt-20 pb-8 transition-colors duration-500 ${
        isLight ? 'text-[#1C1512]' : 'text-white'
      }`}
    >
      {/* Outgoing Backdrop underneath so new flavor sweeps cleanly behind the dripping melt wave */}
      {outgoingFlavor && (
        <div
          className="absolute inset-0 z-0"
          style={{ background: outgoingFlavor.theme.bgGradient }}
        />
      )}

      {/* Active Backdrop */}
      <div
        ref={incomingBgRef}
        className="absolute inset-0 z-0"
        style={{ background: flavor.theme.bgGradient }}
      />

      {/* Massive Edge-to-Edge Watermark matching icecream_website_video.mp4 */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] flex flex-col items-center justify-center leading-[0.80] select-none overflow-hidden"
      >
        <span
          className="font-display-anton uppercase text-[21vw] lg:text-[18.5vw] tracking-[-0.02em] whitespace-nowrap"
          style={{ color: flavor.theme.watermarkColor }}
        >
          {flavor.watermarkTop}
        </span>
        <span
          className="font-display-anton uppercase text-[23vw] lg:text-[20vw] tracking-[-0.02em] whitespace-nowrap"
          style={{ color: flavor.theme.watermarkColor }}
        >
          {flavor.watermarkBottom}
        </span>
      </div>

      {/* Multi-Layer Liquid Melt SVG Wave Wipe with Asymmetric Viscous Drips (00:02 & 00:18-00:20) */}
      <div
        ref={waveLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-40 overflow-hidden"
      >
        {flavor.theme.waveColors.map((col, idx) => (
          <div
            key={`${flavor.id}-wave-${idx}`}
            className="melt-wave absolute inset-y-0 w-[185vw] opacity-0 invisible"
            style={{ left: '-42.5vw' }}
          >
            <svg viewBox="0 0 1800 900" preserveAspectRatio="none" className="h-full w-full">
              <path
                d="M 240,0 C 40,65 360,125 90,210 C -40,255 290,320 65,425 C -55,480 340,545 110,645 C -20,705 305,795 140,900 L 1660,900 C 1810,795 1510,700 1715,595 C 1845,525 1495,435 1705,335 C 1850,265 1525,175 1690,85 C 1765,45 1620,18 1680,0 Z"
                fill={col}
              />
            </svg>
          </div>
        ))}
      </div>

      {/* Full-Width Center Stage matching Frames 00:00-00:05 */}
      <div
        ref={stageRef}
        className="relative z-10 my-auto flex h-[500px] sm:h-[580px] lg:h-[650px] w-full items-center justify-center cursor-grab active:cursor-grabbing select-none"
      >
        <div ref={dragProxyRef} className="pointer-events-none absolute inset-0" />

        {outgoingFlavor && (
          <>
            <div
              ref={outgoingToppingsRef}
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              {TOPPING_SLOTS.map((slot, i) => {
                const top = outgoingFlavor.toppings[i % outgoingFlavor.toppings.length];
                return (
                  <div
                    key={`out-${outgoingFlavor.id}-${i}`}
                    className="topping-item absolute"
                    data-sx={slot.x}
                    data-sy={slot.y}
                    style={{
                      left: '50%',
                      top: '50%',
                      marginLeft: `${slot.x - slot.size / 2}px`,
                      marginTop: `${slot.y - slot.size / 2}px`,
                      width: `${slot.size}px`,
                      filter: slot.blur ? `blur(${slot.blur}px)` : undefined,
                    }}
                  >
                    <img
                      src={top.src}
                      alt=""
                      draggable={false}
                      style={{ transform: `rotate(${slot.rotate}deg)` }}
                      className="h-auto w-full object-contain drop-shadow-[0_14px_22px_rgba(0,0,0,0.28)]"
                    />
                  </div>
                );
              })}
            </div>
            <div
              ref={outgoingConeRef}
              className="pointer-events-none absolute z-10 flex items-center justify-center"
            >
              <img
                src={outgoingFlavor.coneImage}
                alt={outgoingFlavor.watermarkTop}
                draggable={false}
                className="h-[440px] sm:h-[530px] lg:h-[600px] w-auto object-contain rotate-[6deg] drop-shadow-[0_32px_50px_rgba(0,0,0,0.42)]"
              />
            </div>
          </>
        )}

        {/* Active Scattered Toppings (7 varied-depth pieces across screen) */}
        <div
          ref={activeToppingsRef}
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          {TOPPING_SLOTS.map((slot, i) => {
            const top = flavor.toppings[i % flavor.toppings.length];
            return (
              <div
                key={`act-${flavor.id}-${i}`}
                className="topping-item absolute"
                data-sx={slot.x}
                data-sy={slot.y}
                style={{
                  left: '50%',
                  top: '50%',
                  marginLeft: `${slot.x - slot.size / 2}px`,
                  marginTop: `${slot.y - slot.size / 2}px`,
                  width: `${slot.size}px`,
                  zIndex: slot.blur > 1 ? 25 : 18,
                  filter: slot.blur ? `blur(${slot.blur}px)` : undefined,
                }}
              >
                <div className="topping-parallax" data-depth={slot.depth}>
                  <div
                    className="topping-float"
                    data-floaty={slot.floatY}
                    data-floatdur={slot.dur}
                    style={{ transform: `rotate(${slot.rotate}deg)` }}
                  >
                    <img
                      src={top.src}
                      alt=""
                      draggable={false}
                      className="h-auto w-full object-contain drop-shadow-[0_16px_26px_rgba(0,0,0,0.3)]"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Active Center Ribbon Cone (tilted 8deg matching scoop_00, scoop_02, scoop_05, scoop_11) */}
        <div
          ref={activeConeRef}
          className="pointer-events-none relative z-10 flex items-center justify-center"
        >
          <div className="cone-parallax">
            <div className="cone-float">
              <img
                src={flavor.coneImage}
                alt={flavor.watermarkTop}
                draggable={false}
                className="h-[460px] sm:h-[560px] lg:h-[min(75vh,665px)] w-auto object-contain rotate-[8deg] drop-shadow-[0_38px_56px_rgba(0,0,0,0.44)]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Left Upper Editorial Info Overlay matching Frames 00:00, 00:02, 00:05, 00:11 */}
      <div
        ref={copyRef}
        className="pointer-events-none lg:absolute lg:left-12 lg:top-[22%] z-20 px-6 md:px-0 mb-4 lg:mb-0 max-w-[300px]"
      >
        <span className="scoop-stagger block font-mono-tech text-[10px] font-bold tracking-[0.22em] uppercase opacity-75 mb-2">
          UNIVERSE {flavor.index} / 06
        </span>
        <h2 className="scoop-stagger font-display-anton text-4xl sm:text-5xl xl:text-[52px] leading-[0.92] tracking-[-0.01em] uppercase mb-3">
          {flavor.eyebrow}
        </h2>
        <p className="scoop-stagger text-[12.5px] leading-[1.55] opacity-85 mb-4">
          {flavor.description}
        </p>
        <div className="scoop-stagger flex flex-wrap gap-1.5">
          {flavor.notes.map((note) => (
            <span
              key={note}
              className={`rounded-full border px-2.5 py-1 text-[10px] font-medium tracking-wide ${
                isLight
                  ? 'border-[#1C1512]/25 bg-[#1C1512]/6 text-[#1C1512]'
                  : 'border-white/28 bg-white/12 text-white'
              }`}
            >
              {note}
            </span>
          ))}
        </div>
      </div>

      {/* Right Circular Emblem & Flavor Notes HUD matching Frames 00:00, 00:05, 00:11 */}
      <div className="pointer-events-auto hidden lg:flex lg:absolute lg:right-12 lg:top-[25%] z-20 flex-col items-end gap-4 w-[180px]">
        <div
          className={`flex h-16 w-16 items-center justify-center rounded-full border border-dashed ${
            isLight ? 'border-[#1C1512]/35 bg-[#1C1512]/5' : 'border-white/35 bg-white/8'
          }`}
        >
          <span className="font-mono-tech text-xs font-bold tracking-[0.16em]">{flavor.index}</span>
        </div>

        <div className="w-full space-y-2.5 text-right">
          {[
            { label: 'SWEETNESS', val: flavor.metrics.sweetness },
            { label: 'CREAMINESS', val: flavor.metrics.creaminess },
            { label: 'CRUNCH', val: flavor.metrics.crunch },
          ].map((m) => (
            <div key={m.label}>
              <span className="block font-mono-tech text-[9px] tracking-[0.2em] opacity-70 mb-1">
                {m.label}
              </span>
              <div className="flex justify-end gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <span
                    key={n}
                    className={`h-[3px] w-4 rounded-full ${
                      n <= m.val
                        ? isLight
                          ? 'bg-[#1C1512]'
                          : 'bg-white'
                        : isLight
                          ? 'bg-[#1C1512]/20'
                          : 'bg-white/25'
                    }`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={handleAdd}
          className="mt-1 flex items-center gap-2 rounded-full px-4 py-2 text-[9.5px] font-bold tracking-[0.16em] uppercase transition-transform hover:scale-105 cursor-pointer shadow-lg"
          style={{
            backgroundColor: flavor.theme.accent,
            color: flavor.theme.accentText,
          }}
        >
          {justAdded ? (
            <>
              <Check className="h-3 w-3" />
              <span>ADDED</span>
            </>
          ) : (
            <>
              <Plus className="h-3 w-3" />
              <span>ORDER — ${(flavor.price + 2).toFixed(2)}</span>
            </>
          )}
        </button>
      </div>

      {/* Bottom Controls Row matching Frames 00:00, 00:02, 00:05, 00:11 */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-6 md:px-12">
        <div className="flex items-center gap-3">
          <button
            onClick={() => triggerSwitch(activeIndex - 1)}
            aria-label="Previous flavor"
            className="flex h-10 w-10 items-center justify-center rounded-full shadow-md transition-transform hover:scale-108 cursor-pointer"
            style={{ backgroundColor: flavor.theme.accent, color: flavor.theme.accentText }}
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => triggerSwitch(activeIndex + 1)}
            aria-label="Next flavor"
            className="flex h-10 w-10 items-center justify-center rounded-full shadow-md transition-transform hover:scale-108 cursor-pointer"
            style={{ backgroundColor: flavor.theme.accent, color: flavor.theme.accentText }}
          >
            <ArrowRight className="h-4 w-4" />
          </button>
          <div className="ml-1 flex items-baseline gap-1 font-mono-tech">
            <span className="text-lg font-bold tracking-[0.12em]">{flavor.index}</span>
            <span className="text-xs opacity-60">/ 06</span>
          </div>
          <button
            onClick={() => setAutoPlay((v) => !v)}
            aria-label={autoPlay ? 'Pause scoop reel' : 'Play scoop reel'}
            className={`ml-2 hidden sm:inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[8.5px] font-bold tracking-[0.2em] uppercase cursor-pointer ${
              isLight ? 'border-[#1C1512]/25 hover:bg-[#1C1512]/10' : 'border-white/30 hover:bg-white/10'
            }`}
          >
            {autoPlay ? <Pause className="h-2.5 w-2.5" /> : <Play className="h-2.5 w-2.5" />}
            <span>{autoPlay ? 'REEL ON' : 'REEL PAUSED'}</span>
          </button>
        </div>

        <span className="hidden md:inline-block font-mono-tech text-[9.5px] tracking-[0.26em] uppercase opacity-65">
          DRAG OR SWIPE TO EXPLORE
        </span>

        <button
          onClick={handleAdd}
          className="lg:hidden flex items-center gap-2 rounded-full px-5 py-2.5 text-[10px] font-bold tracking-[0.16em] uppercase cursor-pointer shadow-lg"
          style={{
            backgroundColor: flavor.theme.accent,
            color: flavor.theme.accentText,
          }}
        >
          {justAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          <span>{justAdded ? 'ADDED' : `ORDER — $${(flavor.price + 2).toFixed(2)}`}</span>
        </button>
      </div>
    </section>
  );
};
