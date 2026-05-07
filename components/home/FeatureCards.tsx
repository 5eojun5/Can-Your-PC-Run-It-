'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const features = [
  {
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
    title: 'Instant FPS Estimates',
    description:
      'Get average FPS, 1% lows, and 0.1% lows for any CPU + GPU combination across 9 major titles.',
    accent: 'brand-cyan',
    glowClass: 'glow-cyan',
    href: '/analyzer',
  },
  {
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"
        />
      </svg>
    ),
    title: 'Bottleneck Detection',
    description:
      'Identify whether your CPU, GPU, or RAM is limiting performance — and see exactly how much headroom each component has.',
    accent: 'brand-violet',
    glowClass: 'glow-violet',
    href: '/analyzer',
  },
  {
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
        />
      </svg>
    ),
    title: 'Smart Optimization Tips',
    description:
      'Get personalized recommendations: DLSS, shadow quality, resolution scaling — each with estimated FPS gain.',
    accent: 'brand-green',
    glowClass: 'glow-green',
    href: '/analyzer',
  },
  {
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        />
      </svg>
    ),
    title: 'Side-by-Side Compare',
    description:
      'Compare two PC configurations head-to-head — see FPS differences across all resolutions with interactive charts.',
    accent: 'brand-orange',
    glowClass: 'glow-orange',
    href: '/compare',
  },
  {
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    title: 'Usage & Temperature',
    description:
      'Visualize real-time CPU %, GPU %, VRAM, and RAM usage — with estimated thermal output at your settings.',
    accent: 'brand-cyan',
    glowClass: 'glow-cyan',
    href: '/analyzer',
  },
  {
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4"
        />
      </svg>
    ),
    title: 'Game Database',
    description:
      'Browse 9 major titles from Cyberpunk 2077 to CS2 — each with detailed performance profiles.',
    accent: 'brand-violet',
    glowClass: 'glow-violet',
    href: '/games',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function FeatureCards() {
  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="section-label mb-4">What we analyze</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Everything your PC needs to{' '}
            <span className="text-gradient">perform</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            A complete performance analysis suite — not just a yes/no checker.
          </p>
        </div>

        {/* Cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={cardVariants}>
              <Link href={feature.href}>
                <div className="glass-card-hover p-6 h-full group">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-${feature.accent} bg-${feature.accent}/10 group-hover:bg-${feature.accent}/20 transition-colors duration-300`}
                  >
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-slate-100">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
