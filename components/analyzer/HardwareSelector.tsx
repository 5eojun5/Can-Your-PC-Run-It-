'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

export interface SelectorOption {
  id: string;
  name: string;
  badge?: string;
}

interface HardwareSelectorProps {
  label: string;
  icon: React.ReactNode;
  options: SelectorOption[];
  selected: string | null;
  onSelect: (id: string) => void;
  placeholder?: string;
  accentColor?: 'cyan' | 'violet';
}

export default function HardwareSelector({
  label,
  icon,
  options,
  selected,
  onSelect,
  placeholder = 'Search and select...',
  accentColor = 'cyan',
}: HardwareSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const selectedOption = options.find((o) => o.id === selected);
  const filtered = options.filter((o) =>
    o.name.toLowerCase().includes(search.toLowerCase())
  );

  const accentStyle =
    accentColor === 'cyan'
      ? 'text-brand-cyan bg-brand-cyan/10 border-brand-cyan/30'
      : 'text-brand-violet bg-brand-violet/10 border-brand-violet/30';

  const selectedAccent =
    accentColor === 'cyan'
      ? 'bg-brand-cyan/20 text-brand-cyan'
      : 'bg-brand-violet/20 text-brand-violet';

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
        setSearch('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  return (
    <div className="glass-card p-4 relative" ref={containerRef}>
      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <span
          className={clsx(
            'w-8 h-8 rounded-lg flex items-center justify-center',
            accentStyle
          )}
        >
          {icon}
        </span>
        <span className="text-sm font-medium text-slate-300">{label}</span>
      </div>

      {/* Trigger button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left px-3 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.08] hover:bg-white/[0.08] hover:border-white/[0.14] transition-all duration-200 flex items-center justify-between"
      >
        <span
          className={clsx(
            'text-sm truncate',
            selectedOption ? 'text-slate-100' : 'text-slate-500'
          )}
        >
          {selectedOption?.name ?? placeholder}
        </span>
        <svg
          className={clsx(
            'w-4 h-4 text-slate-500 transition-transform duration-200 flex-shrink-0 ml-2',
            isOpen && 'rotate-180'
          )}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Selected badge */}
      {selectedOption?.badge && (
        <div className="mt-2">
          <span
            className={clsx(
              'text-xs px-2 py-0.5 rounded-md font-medium',
              selectedAccent
            )}
          >
            {selectedOption.badge}
          </span>
        </div>
      )}

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 right-0 top-full mt-2 z-50 glass-card border border-white/[0.12] p-2 shadow-2xl shadow-black/50"
            style={{ minWidth: '100%' }}
          >
            {/* Search */}
            <div className="relative mb-2">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded-lg bg-white/[0.06] border border-white/[0.08] text-slate-200 placeholder-slate-500 focus:outline-none focus:border-brand-cyan/50"
              />
            </div>

            {/* Options */}
            <div className="max-h-52 overflow-y-auto space-y-0.5">
              {filtered.length > 0 ? (
                filtered.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => {
                      onSelect(option.id);
                      setIsOpen(false);
                      setSearch('');
                    }}
                    className={clsx(
                      'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors duration-150 flex items-center justify-between',
                      selected === option.id
                        ? selectedAccent
                        : 'text-slate-300 hover:bg-white/[0.06]'
                    )}
                  >
                    <span className="truncate">{option.name}</span>
                    {option.badge && (
                      <span className="text-xs text-slate-500 ml-2 flex-shrink-0">
                        {option.badge}
                      </span>
                    )}
                  </button>
                ))
              ) : (
                <p className="text-center text-slate-500 text-sm py-4">
                  No results found
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
