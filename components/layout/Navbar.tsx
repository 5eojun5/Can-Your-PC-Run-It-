'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { useState } from 'react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/analyzer', label: 'Analyzer' },
  { href: '/compare', label: 'Compare' },
  { href: '/games', label: 'Games' },
  { href: '/about', label: 'About' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 backdrop-blur-xl bg-dark/80 border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold tracking-tight">
          <span className="text-gradient">PC</span>
          <span className="text-slate-200">RUNNER</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={clsx(
                'text-sm font-medium transition-colors duration-200 relative',
                pathname === href
                  ? 'text-brand-cyan'
                  : 'text-slate-400 hover:text-slate-200'
              )}
            >
              {label}
              {pathname === href && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -bottom-[21px] left-0 right-0 h-[2px] bg-brand-cyan"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-4">
          <Link
            href="/analyzer"
            className="hidden md:block btn-primary text-sm py-2 px-5"
          >
            Analyze Now
          </Link>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-slate-400 hover:text-slate-200"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-16 left-0 right-0 bg-dark/95 backdrop-blur-xl border-b border-white/[0.06] py-4 px-6 space-y-3"
        >
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className={clsx(
                'block text-sm font-medium py-2',
                pathname === href ? 'text-brand-cyan' : 'text-slate-400'
              )}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/analyzer"
            onClick={() => setMobileOpen(false)}
            className="block btn-primary text-sm text-center mt-4"
          >
            Analyze Now
          </Link>
        </motion.div>
      )}
    </nav>
  );
}
