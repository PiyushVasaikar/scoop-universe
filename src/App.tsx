import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FLAVORS } from './data/flavors';
import { Navbar } from './components/Navbar';
import { HeroScoop } from './components/HeroScoop';
import { CraftSections } from './components/CraftSections';
import { BagDrawer, ScoopCartItem } from './components/BagDrawer';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [bagOpen, setBagOpen] = useState(false);
  const [cart, setCart] = useState<ScoopCartItem[]>([]);
  const [activeSection, setActiveSection] = useState<'hero' | 'story' | 'menu'>('hero');
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const craft = document.getElementById('craft');
      const six = document.getElementById('six-flavours');
      if (six && six.getBoundingClientRect().top <= 70) setActiveSection('menu');
      else if (craft && craft.getBoundingClientRect().top <= 70) setActiveSection('story');
      else setActiveSection('hero');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (target: string) => {
    if (lenisRef.current) lenisRef.current.scrollTo(target, { duration: 1.1 });
    else document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAdd = (idx: number, stackLabel: string, unitPrice: number) => {
    const flavor = FLAVORS[idx];
    const key = `${flavor.id}-${stackLabel}`;
    setCart((prev) => {
      const existing = prev.find((c) => c.cartId === key);
      if (existing) {
        return prev.map((c) => (c.cartId === key ? { ...c, quantity: c.quantity + 1 } : c));
      }
      return [...prev, { cartId: key, flavor, stackLabel, unitPrice, quantity: 1 }];
    });
  };

  const bagCount = cart.reduce((a, b) => a + b.quantity, 0);

  return (
    <div className="relative min-h-screen w-full">
      <Navbar
        activeIndex={activeIndex}
        onSelectFlavor={setActiveIndex}
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        onNavigate={scrollTo}
        isLightTheme={FLAVORS[activeIndex].theme.isLight}
        activeSection={activeSection}
      />

      <main>
        <HeroScoop
          activeIndex={activeIndex}
          onSelectIndex={setActiveIndex}
          onAddToBag={handleAdd}
        />

        <CraftSections
          onSelectFlavor={(idx) => {
            setActiveIndex(idx);
            scrollTo('#hero');
          }}
          onQuickAdd={(idx) => handleAdd(idx, 'Single Scoop', FLAVORS[idx].price)}
          onScrollTop={() => scrollTo('#hero')}
        />
      </main>

      <BagDrawer
        isOpen={bagOpen}
        onClose={() => setBagOpen(false)}
        items={cart}
        onUpdateQty={(id, delta) =>
          setCart((p) =>
            p
              .map((c) => (c.cartId === id ? { ...c, quantity: c.quantity + delta } : c))
              .filter((c) => c.quantity > 0)
          )
        }
        onRemove={(id) => setCart((p) => p.filter((c) => c.cartId !== id))}
        onClear={() => setCart([])}
      />
    </div>
  );
}

export default App;
