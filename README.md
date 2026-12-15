# SCOOP / UNIVERSE — Small-Batch Creamery

![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-06B6D4?style=flat-square&logo=tailwindcss)
![GSAP](https://img.shields.io/badge/GSAP-3.12-88CE02?style=flat-square&logo=greensock)
![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?style=flat-square&logo=vite)
![Streamlit](https://img.shields.io/badge/Streamlit-1.38+-FF4B4B?style=flat-square&logo=streamlit)

> **Six handcrafted flavour worlds. Zero ordinary scoops.**
> An interactive small-batch creamery campaign built with React, TypeScript, Tailwind CSS, GSAP (`Draggable` & `ScrollTrigger`), Lenis smooth scrolling, and a self-contained Streamlit static-serving host.

---

## Preview Gallery

### Hero Universe — Streamlit Live View
![SCOOP / UNIVERSE Streamlit Hero](screenshots/streamlit-hero.png)

| Chocolate Avalanche Transition | Six-Flavour Collection |
| :---: | :---: |
| ![Chocolate Avalanche World](screenshots/world-showcase.png) | ![Six Flavours Collection](screenshots/sections.png) |

---

## Six Flavour Universes

| # | Flavour | Eyebrow | Notes | Base Price |
| :--- | :--- | :--- | :--- | :--- |
| `01` | **Strawberry Cloud** | `A LITTLE BERRY MAGIC.` | Ripe strawberry · Sweet cream · Berry ripple | `$5.50` |
| `02` | **Chocolate Avalanche** | `MELT INTO HAPPINESS.` | Dark cocoa · Fudge ribbon · Chocolate shavings | `$5.75` |
| `03` | **Pistachio Paradise** | `GO NUTS FOR HAPPINESS.` | Roasted pistachio · Sweet cream · Crushed kernels | `$5.75` |
| `04` | **Mango Sunshine** | `TROPICAL GOLD.` | Alphonso mango · Golden cream · Citrus zest | `$5.50` |
| `05` | **Berry Blast** | `WILD & VELVETY.` | Wild blueberry · Violet cream · Berry swirl | `$5.75` |
| `06` | **Cookies Blizzard** | `CRUNCH INTO HAPPINESS.` | Vanilla cream · Cocoa cookies · Cookie shards | `$5.75` |

Available scoop stacks (`SCOOP_STACK_OPTIONS`): **Single Scoop**, **Double Stack** (`+$2.00`), and **Triple Tower** (`+$3.75`).

---

## Highlights & Motion Choreography

- **Full-Viewport Cone Stage (`HeroScoop.tsx`)**: High-impact display typography behind floating waffle-cone compositions, multi-depth swirling toppings (`TOPPING_SLOTS` with foreground depth-of-field blur), flavour meters (`Sweetness`, `Creaminess`, `Crunch`), drag/swipe navigation, and Auto-Reel playback.
- **Factory Tour & Craft Storytelling (`CraftSections.tsx`)**: Scroll-scrubbed rotating swirl emblem, horizontally scrubbed cone-catcher reveal (`#scooped-by-hand`), and staggered six-flavour cone showcase (`#six-flavours`).
- **Demo Bag & Quick Order (`BagDrawer.tsx`)**: Instant stack ordering and live subtotal drawer.
- **Zero-Node Streamlit Deployment (`streamlit_app.py`)**: Serves the prebuilt Vite bundle (`static/`) via Streamlit's `enableStaticServing = true`, running identically on `localhost` and Streamlit Community Cloud.

---

## Repository Structure

```text
scoop-universe/
├── .streamlit/
│   └── config.toml            # Enables Streamlit static serving & headless mode
├── public/images/             # Cones, ribbons, swirls & floating topping PNG assets
├── screenshots/               # Verified Streamlit preview screenshots
├── src/
│   ├── components/
│   │   ├── BagDrawer.tsx      # Slide-over scoop bag & demo checkout
│   │   ├── CraftSections.tsx  # Factory reveal, craft swirl & 6-flavour showcase
│   │   ├── HeroScoop.tsx      # 6-universe GSAP cone stage & flavour meter UI
│   │   └── Navbar.tsx         # Flavour dot switcher & adaptive top navigation
│   ├── data/flavors.ts        # Flavour universe palettes, notes, metrics & toppings
│   ├── App.tsx                # Lenis + ScrollTrigger orchestration & bag state
│   ├── index.css              # Display typography & Tailwind CSS styles
│   └── main.tsx               # React root entry point
├── static/                    # Prebuilt Vite production bundle served by Streamlit
├── index.html
├── package.json
├── requirements.txt           # Python dependency (streamlit>=1.38.0)
├── streamlit_app.py           # Full-bleed Streamlit iframe host (/app/static/index.html)
└── vite.config.ts             # Configured with base: './' & static/ watcher ignore
```

---

## Quick Start

### 1. Run Locally on Streamlit
```bash
pip install -r requirements.txt
streamlit run streamlit_app.py
```
Then open `http://localhost:8501` in your browser.

### 2. Frontend Development & Rebuilding Assets (Optional)
If you edit files under `src/`, rebuild `static/` before committing:
```bash
npm install
npm run dev                        # Local Vite dev server
npm run build -- --outDir static   # Rebuild static/ bundle for Streamlit
```

---

## Private GitHub & Streamlit Community Cloud Deployment

1. Push to your **Private** GitHub repository (`PiyushVasaikar/scoop-universe`):
   ```bash
   git push -u origin main
   ```
2. Sign in to [Streamlit Community Cloud](https://share.streamlit.io/) with GitHub (`PiyushVasaikar`).
3. Click **Create app** and configure:
   - **Repository**: `PiyushVasaikar/scoop-universe`
   - **Branch**: `main`
   - **Main file path**: `streamlit_app.py`
4. Keep app visibility set to **Private / Restricted** in **Settings -> Sharing** while testing.
