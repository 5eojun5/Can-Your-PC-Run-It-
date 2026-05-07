'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { Game } from '@/types';

const GENRE_COLORS: Record<string, string> = {
  RPG: 'text-brand-violet bg-brand-violet/10',
  FPS: 'text-brand-cyan bg-brand-cyan/10',
  'Battle Royale': 'text-brand-orange bg-brand-orange/10',
  MOBA: 'text-brand-green bg-brand-green/10',
  Sandbox: 'text-yellow-400 bg-yellow-400/10',
  Action: 'text-brand-red bg-brand-red/10',
  'Action RPG': 'text-pink-400 bg-pink-400/10',
};

const GAME_ICONS: Record<string, string> = {
  'Cyberpunk 2077': '🌆',
  Valorant: '🎯',
  Minecraft: '⛏️',
  'GTA V': '🚗',
  Fortnite: '🏝️',
  'Apex Legends': '🔥',
  'League of Legends': '⚔️',
  'Counter-Strike 2': '💣',
  'Elden Ring': '🗡️',
};

interface GameSearchProps {
  games: Game[];
  selected: Game | null;
  onSelect: (game: Game) => void;
}

export default function GameSearch({ games, selected, onSelect }: GameSearchProps) {
  const [search, setSearch] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const filtered = games.filter((g) =>
    g.name.toLowerCase().includes(search.toLowerCase()) ||
    g.genre.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="glass-card p-4 relative" ref={containerRef}>
      <div className="flex items-center gap-2 mb-3">
        <span className="w-8 h-8 rounded-lg flex items-center justify-center text-brand-green bg-brand-green/10">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"
            />
          </svg>
        </span>
        <span className="text-sm font-medium text-slate-300">Select Game</span>
        {selected && (
          <span className="ml-auto text-xs text-slate-500">
            {selected.releaseYear}
          </span>
        )}
      </div>

      {/* Selected game display or search */}
      {selected && !isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="w-full flex items-center gap-3 px-3 py-3 rounded-xl bg-brand-green/10 border border-brand-green/20 hover:bg-brand-green/15 transition-all duration-200"
        >
          <span className="text-2xl">{GAME_ICONS[selected.name] || '🎮'}</span>
          <div className="text-left min-w-0">
            <div className="text-sm font-semibold text-slate-100 truncate">
              {selected.name}
            </div>
            <div className="text-xs text-slate-400">{selected.genre} · {selected.releaseYear}</div>
          </div>
          <svg className="w-4 h-4 text-slate-500 ml-auto flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
        </button>
      ) : (
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            autoFocus={isOpen}
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setIsOpen(true); }}
            onFocus={() => setIsOpen(true)}
            placeholder="Search games... (e.g. Cyberpunk, CS2)"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.08] text-slate-200 placeholder-slate-500 focus:outline-none focus:border-brand-green/50 text-sm"
          />
        </div>
      )}

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 right-0 top-full mt-2 z-50 glass-card border border-white/[0.12] p-2 shadow-2xl shadow-black/50"
          >
            <div className="max-h-64 overflow-y-auto space-y-1">
              {filtered.map((game) => (
                <button
                  key={game.id}
                  onClick={() => {
                    onSelect(game);
                    setIsOpen(false);
                    setSearch('');
                  }}
                  className={clsx(
                    'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150',
                    selected?.id === game.id
                      ? 'bg-brand-green/20 border border-brand-green/20'
                      : 'hover:bg-white/[0.05]'
                  )}
                >
                  <span className="text-xl">{GAME_ICONS[game.name] || '🎮'}</span>
                  <div className="text-left min-w-0">
                    <div className="text-sm font-medium text-slate-200 truncate">
                      {game.name}
                    </div>
                    <div className="text-xs text-slate-500">{game.releaseYear}</div>
                  </div>
                  <span
                    className={clsx(
                      'ml-auto text-xs px-2 py-0.5 rounded-md font-medium flex-shrink-0',
                      GENRE_COLORS[game.genre] || 'text-slate-400 bg-slate-400/10'
                    )}
                  >
                    {game.genre}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
