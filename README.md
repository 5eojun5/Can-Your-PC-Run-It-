# Can Your PC Run It? 🎮

A modern, visually immersive gaming performance analyzer built as a portfolio project. Select your CPU, GPU, and game — get instant FPS estimates, bottleneck analysis, and optimization recommendations.

## Overview

PCRUNNER is an interactive full-stack web application that analyzes gaming performance for any CPU + GPU combination. It's designed to feel premium and data-rich — think NVIDIA's product pages meets neal.fun interactivity.

## Features

- **FPS Estimation** — Average FPS, 1% lows, 0.1% lows for 9 major titles
- **Bottleneck Detection** — Identify CPU, GPU, or RAM bottlenecks with severity scores
- **Component Usage** — Animated circular meters for CPU%, GPU%, VRAM, and RAM
- **Temperature Estimates** — GPU and CPU thermal output at your settings
- **Performance Graph** — FPS at all 4 settings levels (Low → Ultra)
- **Optimization Tips** — Personalized recommendations with estimated FPS gains
- **PC Comparison** — Side-by-side hardware comparison with multi-resolution bar charts
- **Game Database** — Browse 9 titles with performance profiles
- **Dark Glassmorphism UI** — Animated backgrounds, glowing accents, smooth transitions

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Charts | Recharts |
| Data | Static TypeScript files |
| Deploy | Vercel |

## Supported Hardware

**CPUs (15):** Intel Core i5–i9 (12th–14th gen), AMD Ryzen 5–9 (5000/7000 X3D series), Apple M2/M3 Pro

**GPUs (15):** NVIDIA RTX 2060–4090, AMD RX 6700 XT–7900 XTX

**Games (9):** Cyberpunk 2077, Valorant, Minecraft, GTA V, Fortnite, Apex Legends, League of Legends, Counter-Strike 2, Elden Ring

## Local Setup

```bash
# Clone the repo
git clone https://github.com/5eojun5/can-your-pc-run-it-
cd can-your-pc-run-it-

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/
│   ├── page.tsx              # Homepage
│   ├── analyzer/page.tsx     # Performance Analyzer
│   ├── compare/page.tsx      # PC Comparison
│   ├── games/page.tsx        # Game Database
│   ├── about/page.tsx        # Methodology
│   └── api/                  # API Routes
├── components/
│   ├── layout/Navbar.tsx
│   ├── home/                 # Hero + Feature cards
│   ├── analyzer/             # FPS, meters, graphs, etc.
│   └── compare/              # Compare panel
├── lib/
│   ├── hardware-data.ts      # All CPU, GPU, game data
│   └── fps-calculator.ts     # FPS estimation algorithm
└── types/index.ts            # TypeScript interfaces
```

## FPS Algorithm

```
performanceMult = (gpuScore / 62 × gpuWeight) + (cpuScore / 75 × cpuWeight)
avgFPS = baseFPS × performanceMult × resolutionMult × settingsMult × ramPenalty
```

Multipliers:
- **Resolution:** 720p=2.0×, 1080p=1.0×, 1440p=0.62×, 4K=0.37×
- **Settings:** Low=1.8×, Medium=1.2×, High=1.0×, Ultra=0.65×

## Future Improvements

- [ ] User-submitted benchmark data (crowd-sourced)
- [ ] Auto PC detection via browser APIs
- [ ] AI optimization advisor (Claude API integration)
- [ ] Build recommendation engine
- [ ] Performance timeline visualization
- [ ] Price/performance ratio analysis
- [ ] More games and hardware
- [ ] PostgreSQL + Prisma database layer

## License

MIT
