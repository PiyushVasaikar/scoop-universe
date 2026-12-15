export interface FloatingTopping {
  id: string;
  src: string;
  x: number;
  y: number;
  size: number;
  rotate: number;
  depth: number;
  floatY: number;
  floatDuration: number;
  scatterX: number;
  scatterY: number;
}

export interface FlavorSpec {
  id: string;
  index: string;
  eyebrow: string;
  watermarkTop: string;
  watermarkBottom: string;
  description: string;
  coneImage: string;
  scoopColor: string;
  scoopSwirlColor: string;
  price: number;
  notes: [string, string, string];
  metrics: {
    sweetness: number;
    creaminess: number;
    crunch: number;
  };
  theme: {
    bgGradient: string;
    waveColors: [string, string, string];
    isLight: boolean;
    accent: string;
    accentText: string;
    watermarkColor: string;
    cardBg: string;
  };
  toppings: FloatingTopping[];
}

export const FLAVORS: FlavorSpec[] = [
  {
    id: 'strawberry',
    index: '01',
    eyebrow: 'A LITTLE BERRY MAGIC.',
    watermarkTop: 'STRAWBERRY',
    watermarkBottom: 'CLOUD',
    description: 'Sun-ripened strawberries folded through clouds of sweet cream. Soft, pink, and impossibly light.',
    coneImage: './images/cones/strawberry.png?v=5',
    scoopColor: '#F27EA0',
    scoopSwirlColor: '#FFD1DF',
    price: 5.5,
    notes: ['Ripe strawberry', 'Sweet cream', 'Berry ripple'],
    metrics: { sweetness: 4, creaminess: 5, crunch: 2 },
    theme: {
      bgGradient: 'radial-gradient(circle at 52% 46%, #F7A3BA 0%, #EE7B9C 56%, #D65279 100%)',
      waveColors: ['#E8E3D9', '#86B357', '#EE7B9C'],
      isLight: false,
      accent: '#4F1426',
      accentText: '#FFF6F9',
      watermarkColor: 'rgba(255, 255, 255, 0.25)',
      cardBg: 'linear-gradient(165deg, #F58DAA 0%, #D45279 100%)',
    },
    toppings: [
      { id: 'st1', src: './images/toppings/strawberry-half.png', x: -200, y: -120, size: 96, rotate: -18, depth: 1.35, floatY: 15, floatDuration: 3.4, scatterX: -320, scatterY: -190 },
      { id: 'st2', src: './images/toppings/strawberry-whole.png', x: 195, y: -135, size: 92, rotate: 22, depth: 1.45, floatY: 17, floatDuration: 3.9, scatterX: 310, scatterY: -205 },
      { id: 'st3', src: './images/toppings/mint-leaves.png', x: -185, y: 110, size: 88, rotate: -12, depth: 1.15, floatY: 12, floatDuration: 4.1, scatterX: -300, scatterY: 185 },
      { id: 'st4', src: './images/toppings/pink-splash.png', x: 190, y: 105, size: 126, rotate: 45, depth: 1.5, floatY: 14, floatDuration: 3.2, scatterX: 315, scatterY: 175 },
    ],
  },
  {
    id: 'chocolate',
    index: '02',
    eyebrow: 'MELT INTO HAPPINESS.',
    watermarkTop: 'CHOCOLATE',
    watermarkBottom: 'AVALANCHE',
    description: 'Dark cocoa churned slow, buried under a landslide of broken squares and glossy fudge.',
    coneImage: './images/cones/chocolate.png?v=5',
    scoopColor: '#4E2A19',
    scoopSwirlColor: '#8B5233',
    price: 5.75,
    notes: ['Dark cocoa', 'Fudge ribbon', 'Chocolate shavings'],
    metrics: { sweetness: 3, creaminess: 5, crunch: 4 },
    theme: {
      bgGradient: 'radial-gradient(circle at 52% 46%, #6B3C26 0%, #3E2012 56%, #1D0D07 100%)',
      waveColors: ['#F27EA0', '#F8B12E', '#4E2A19'],
      isLight: false,
      accent: '#F7D4A6',
      accentText: '#261209',
      watermarkColor: 'rgba(255, 224, 186, 0.24)',
      cardBg: 'linear-gradient(165deg, #5F3521 0%, #271209 100%)',
    },
    toppings: [
      { id: 'ch1', src: './images/toppings/choco-shard.png?v=5', x: -195, y: -125, size: 102, rotate: -20, depth: 1.35, floatY: 15, floatDuration: 3.5, scatterX: -320, scatterY: -195 },
      { id: 'ch2', src: './images/toppings/choco-curl-1.png?v=5', x: 188, y: -130, size: 108, rotate: 16, depth: 1.45, floatY: 16, floatDuration: 4.0, scatterX: 305, scatterY: -200 },
      { id: 'ch3', src: './images/toppings/choco-curl-2.png?v=5', x: -180, y: 112, size: 102, rotate: 38, depth: 1.2, floatY: 13, floatDuration: 3.8, scatterX: -295, scatterY: 185 },
      { id: 'ch4', src: './images/toppings/choco-splash.png', x: 192, y: 108, size: 118, rotate: -24, depth: 1.5, floatY: 14, floatDuration: 3.3, scatterX: 315, scatterY: 180 },
    ],
  },
  {
    id: 'pistachio',
    index: '03',
    eyebrow: 'GO NUTS FOR HAPPINESS.',
    watermarkTop: 'PISTACHIO',
    watermarkBottom: 'PARADISE',
    description: 'Roasted pistachio ground into silky green cream, finished with crunchy cracked kernels.',
    coneImage: './images/cones/pistachio.png?v=5',
    scoopColor: '#8DBE68',
    scoopSwirlColor: '#D6ECBE',
    price: 5.75,
    notes: ['Roasted pistachio', 'Sweet cream', 'Crushed kernels'],
    metrics: { sweetness: 3, creaminess: 5, crunch: 4 },
    theme: {
      bgGradient: 'radial-gradient(circle at 52% 46%, #BEE095 0%, #98C46A 56%, #64913B 100%)',
      waveColors: ['#EC7397', '#F8B12E', '#98C46A'],
      isLight: true,
      accent: '#233614',
      accentText: '#F4FBE9',
      watermarkColor: 'rgba(255, 255, 255, 0.34)',
      cardBg: 'linear-gradient(165deg, #A9D47C 0%, #689440 100%)',
    },
    toppings: [
      { id: 'mn1', src: './images/toppings/pistachio-1.png?v=5', x: -195, y: -120, size: 92, rotate: -18, depth: 1.35, floatY: 15, floatDuration: 3.4, scatterX: -320, scatterY: -190 },
      { id: 'mn2', src: './images/toppings/pistachio-2.png?v=5', x: 195, y: -130, size: 96, rotate: 24, depth: 1.45, floatY: 17, floatDuration: 3.9, scatterX: 310, scatterY: -200 },
      { id: 'mn3', src: './images/toppings/pistachio-2.png?v=5', x: -182, y: 110, size: 88, rotate: -34, depth: 1.2, floatY: 13, floatDuration: 4.1, scatterX: -295, scatterY: 185 },
      { id: 'mn4', src: './images/toppings/pistachio-1.png?v=5', x: 190, y: 108, size: 90, rotate: 28, depth: 1.5, floatY: 14, floatDuration: 3.2, scatterX: 310, scatterY: 175 },
    ],
  },
  {
    id: 'mango',
    index: '04',
    eyebrow: 'TROPICAL GOLD.',
    watermarkTop: 'MANGO',
    watermarkBottom: 'SUNSHINE',
    description: 'Alphonso mango sorbet ribboned with sweet golden cream and sunlit passion drops.',
    coneImage: './images/cones/mango.png?v=5',
    scoopColor: '#F8B12E',
    scoopSwirlColor: '#FFE299',
    price: 5.5,
    notes: ['Alphonso mango', 'Golden cream', 'Citrus zest'],
    metrics: { sweetness: 5, creaminess: 4, crunch: 1 },
    theme: {
      bgGradient: 'radial-gradient(circle at 52% 46%, #FFCA52 0%, #F29C1E 56%, #CF6F09 100%)',
      waveColors: ['#98C46A', '#EC7397', '#F29C1E'],
      isLight: true,
      accent: '#291704',
      accentText: '#FFF4DA',
      watermarkColor: 'rgba(255, 255, 255, 0.28)',
      cardBg: 'linear-gradient(165deg, #FFC145 0%, #DC7C0E 100%)',
    },
    toppings: [
      { id: 'mg1', src: './images/toppings/mango-cubes.png', x: -195, y: -120, size: 100, rotate: -16, depth: 1.35, floatY: 15, floatDuration: 3.5, scatterX: -320, scatterY: -190 },
      { id: 'mg2', src: './images/toppings/mango-splash.png', x: 190, y: -135, size: 124, rotate: 18, depth: 1.45, floatY: 16, floatDuration: 3.9, scatterX: 310, scatterY: -205 },
      { id: 'mg3', src: './images/toppings/mango-cubes.png', x: -182, y: 110, size: 92, rotate: 32, depth: 1.2, floatY: 13, floatDuration: 4.0, scatterX: -295, scatterY: 185 },
      { id: 'mg4', src: './images/toppings/mint-leaves.png', x: 192, y: 112, size: 84, rotate: -22, depth: 1.5, floatY: 14, floatDuration: 3.2, scatterX: 315, scatterY: 175 },
    ],
  },
  {
    id: 'blueberry',
    index: '05',
    eyebrow: 'WILD & VELVETY.',
    watermarkTop: 'BERRY',
    watermarkBottom: 'BLAST',
    description: 'Wild mountain blueberries swirled through rich violet gelato and velvet berry ripple.',
    coneImage: './images/cones/blueberry.png?v=5',
    scoopColor: '#7851B2',
    scoopSwirlColor: '#C5A8F2',
    price: 5.75,
    notes: ['Wild blueberry', 'Violet cream', 'Berry swirl'],
    metrics: { sweetness: 4, creaminess: 5, crunch: 2 },
    theme: {
      bgGradient: 'radial-gradient(circle at 52% 46%, #8B63C4 0%, #58358C 56%, #2F1A54 100%)',
      waveColors: ['#F8B12E', '#EC7397', '#58358C'],
      isLight: false,
      accent: '#EFE5FF',
      accentText: '#2A164B',
      watermarkColor: 'rgba(255, 255, 255, 0.24)',
      cardBg: 'linear-gradient(165deg, #7D55B8 0%, #3E226B 100%)',
    },
    toppings: [
      { id: 'bb1', src: './images/toppings/blueberries.png', x: -195, y: -120, size: 96, rotate: -14, depth: 1.35, floatY: 15, floatDuration: 3.4, scatterX: -320, scatterY: -190 },
      { id: 'bb2', src: './images/toppings/berry-splash.png', x: 190, y: -135, size: 126, rotate: 18, depth: 1.45, floatY: 17, floatDuration: 3.9, scatterX: 310, scatterY: -200 },
      { id: 'bb3', src: './images/toppings/blueberries.png', x: -182, y: 112, size: 88, rotate: 40, depth: 1.2, floatY: 13, floatDuration: 4.1, scatterX: -295, scatterY: 185 },
      { id: 'bb4', src: './images/toppings/blueberries.png', x: 192, y: 108, size: 82, rotate: -26, depth: 1.5, floatY: 14, floatDuration: 3.2, scatterX: 310, scatterY: 175 },
    ],
  },
  {
    id: 'cookies',
    index: '06',
    eyebrow: 'CRUNCH INTO HAPPINESS.',
    watermarkTop: 'COOKIES',
    watermarkBottom: 'BLIZZARD',
    description: 'Vanilla cream caught in a blizzard of chocolate sandwich cookies — crunchy, creamy, chaotic.',
    coneImage: './images/cones/cookies.png?v=5',
    scoopColor: '#EAE4D8',
    scoopSwirlColor: '#3B2B23',
    price: 5.75,
    notes: ['Vanilla cream', 'Cocoa cookies', 'Cookie shards'],
    metrics: { sweetness: 4, creaminess: 4, crunch: 5 },
    theme: {
      bgGradient: 'radial-gradient(circle at 52% 46%, #F8F5EE 0%, #E7E0D3 58%, #CFC4B2 100%)',
      waveColors: ['#58358C', '#98C46A', '#E7E0D3'],
      isLight: true,
      accent: '#1E1612',
      accentText: '#FAF7F0',
      watermarkColor: 'rgba(30, 22, 18, 0.14)',
      cardBg: 'linear-gradient(165deg, #F4EFE4 0%, #D4CBB9 100%)',
    },
    toppings: [
      { id: 'ck1', src: './images/toppings/cookie-wedge-1.png?v=5', x: -195, y: -120, size: 102, rotate: -18, depth: 1.35, floatY: 15, floatDuration: 3.4, scatterX: -320, scatterY: -190 },
      { id: 'ck2', src: './images/toppings/cookie-wedge-2.png?v=5', x: 195, y: -135, size: 96, rotate: 22, depth: 1.45, floatY: 17, floatDuration: 3.9, scatterX: 310, scatterY: -200 },
      { id: 'ck3', src: './images/toppings/choco-shard.png?v=5', x: -182, y: 112, size: 92, rotate: 34, depth: 1.2, floatY: 13, floatDuration: 4.1, scatterX: -295, scatterY: 185 },
      { id: 'ck4', src: './images/toppings/choco-splash.png', x: 192, y: 108, size: 120, rotate: -15, depth: 1.5, floatY: 14, floatDuration: 3.2, scatterX: 315, scatterY: 175 },
    ],
  },
];

export const SCOOP_STACK_OPTIONS = [
  { id: 'single', label: 'Single Scoop', upcharge: 0 },
  { id: 'double', label: 'Double Stack', upcharge: 2.0 },
  { id: 'triple', label: 'Triple Tower', upcharge: 3.75 },
] as const;
