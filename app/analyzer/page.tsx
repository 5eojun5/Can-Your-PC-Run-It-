'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { CPUS, GPUS, GAMES } from '@/lib/hardware-data';
import {
  Game,
  FPSResult,
  Resolution,
  GraphicsSettings,
  OperatingSystem,
} from '@/types';
import HardwareSelector from '@/components/analyzer/HardwareSelector';
import GameSearch from '@/components/analyzer/GameSearch';
import FPSCounter from '@/components/analyzer/FPSCounter';
import UsageMeters from '@/components/analyzer/UsageMeters';
import PerformanceGraph from '@/components/analyzer/PerformanceGraph';
import BottleneckIndicator from '@/components/analyzer/BottleneckIndicator';
import RecommendationCard from '@/components/analyzer/RecommendationCard';

const CPU_ICON = (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
      d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"
    />
  </svg>
);

const GPU_ICON = (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
    />
  </svg>
);

type ToggleGroupProps<T extends string> = {
  label: string;
  options: T[];
  value: T;
  onChange: (v: T) => void;
  accent?: 'cyan' | 'violet';
};

function ToggleGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  accent = 'cyan',
}: ToggleGroupProps<T>) {
  const activeClass =
    accent === 'cyan'
      ? 'bg-brand-cyan/20 text-brand-cyan border-brand-cyan/40'
      : 'bg-brand-violet/20 text-brand-violet border-brand-violet/40';
  const inactiveClass =
    'bg-white/[0.04] text-slate-400 border-white/[0.08] hover:bg-white/[0.08]';

  return (
    <div className="glass-card p-4">
      <p className="text-sm font-medium text-slate-300 mb-3">{label}</p>
      <div className={clsx('grid gap-2', `grid-cols-${options.length}`)}>
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={clsx(
              'py-2 rounded-xl text-xs font-semibold border transition-all duration-200',
              value === opt ? activeClass : inactiveClass
            )}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function AnalyzerPage() {
  const [selectedCpuId, setSelectedCpuId] = useState<string | null>(null);
  const [selectedGpuId, setSelectedGpuId] = useState<string | null>(null);
  const [ramGB, setRamGB] = useState<number>(16);
  const [os, setOS] = useState<OperatingSystem>('Windows');
  const [resolution, setResolution] = useState<Resolution>('1080p');
  const [settings, setSettings] = useState<GraphicsSettings>('High');
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [result, setResult] = useState<FPSResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canAnalyze = !!selectedCpuId && !!selectedGpuId && !!selectedGame;

  const handleAnalyze = async () => {
    if (!canAnalyze) return;
    setIsAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cpuId: selectedCpuId,
          gpuId: selectedGpuId,
          ramGB,
          os,
          resolution,
          settings,
          gameSlug: selectedGame!.slug,
        }),
      });

      if (!response.ok) throw new Error('Analysis failed');
      const data: FPSResult = await response.json();
      setResult(data);

      setTimeout(() => {
        document
          .getElementById('results-section')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    } catch {
      setError('Analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const cpuOptions = CPUS.map((c) => ({
    id: c.id,
    name: c.name,
    badge: c.brand,
  }));

  const gpuOptions = GPUS.map((g) => ({
    id: g.id,
    name: g.name,
    badge: `${g.vram}GB VRAM`,
  }));

  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p className="section-label mb-3">Step 1 of 2 — Configure</p>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-3">
            Performance{' '}
            <span className="text-gradient">Analyzer</span>
          </h1>
          <p className="text-slate-400 text-lg">
            Select your hardware and game to get an instant performance breakdown.
          </p>
        </motion.div>

        {/* Hardware configuration grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <p className="section-label mb-4">Hardware Configuration</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            {/* OS */}
            <ToggleGroup
              label="Operating System"
              options={['Windows', 'macOS', 'Linux'] as OperatingSystem[]}
              value={os}
              onChange={setOS}
              accent="violet"
            />

            {/* CPU */}
            <HardwareSelector
              label="CPU"
              icon={CPU_ICON}
              options={cpuOptions}
              selected={selectedCpuId}
              onSelect={setSelectedCpuId}
              placeholder="Select your CPU..."
              accentColor="cyan"
            />

            {/* GPU */}
            <HardwareSelector
              label="GPU"
              icon={GPU_ICON}
              options={gpuOptions}
              selected={selectedGpuId}
              onSelect={setSelectedGpuId}
              placeholder="Select your GPU..."
              accentColor="violet"
            />

            {/* RAM */}
            <ToggleGroup
              label="RAM"
              options={['8', '16', '32', '64'] as unknown as ('8' | '16' | '32' | '64')[]}
              value={String(ramGB) as '8' | '16' | '32' | '64'}
              onChange={(v) => setRamGB(Number(v))}
              accent="cyan"
            />

            {/* Resolution */}
            <ToggleGroup
              label="Resolution"
              options={['720p', '1080p', '1440p', '4K'] as Resolution[]}
              value={resolution}
              onChange={setResolution}
              accent="violet"
            />

            {/* Settings */}
            <ToggleGroup
              label="Graphics Settings"
              options={['Low', 'Medium', 'High', 'Ultra'] as GraphicsSettings[]}
              value={settings}
              onChange={setSettings}
              accent="cyan"
            />
          </div>

          {/* Game selector — full width */}
          <GameSearch
            games={GAMES}
            selected={selectedGame}
            onSelect={setSelectedGame}
          />
        </motion.div>

        {/* Analyze button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 flex flex-col items-center gap-3"
        >
          <motion.button
            onClick={handleAnalyze}
            disabled={!canAnalyze || isAnalyzing}
            whileHover={canAnalyze && !isAnalyzing ? { scale: 1.02 } : {}}
            whileTap={canAnalyze && !isAnalyzing ? { scale: 0.98 } : {}}
            className={clsx(
              'px-12 py-4 rounded-2xl font-bold text-lg transition-all duration-300',
              canAnalyze && !isAnalyzing
                ? 'btn-primary cursor-pointer text-dark'
                : 'bg-white/[0.05] text-slate-600 cursor-not-allowed border border-white/[0.06]'
            )}
          >
            {isAnalyzing ? (
              <span className="flex items-center gap-3">
                <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Analyzing...
              </span>
            ) : (
              'Analyze Performance'
            )}
          </motion.button>

          {!canAnalyze && (
            <p className="text-xs text-slate-600">
              {!selectedCpuId && !selectedGpuId && !selectedGame
                ? 'Select a CPU, GPU, and game to continue'
                : !selectedCpuId
                ? 'Select a CPU to continue'
                : !selectedGpuId
                ? 'Select a GPU to continue'
                : 'Select a game to continue'}
            </p>
          )}

          {error && (
            <p className="text-sm text-brand-red">{error}</p>
          )}
        </motion.div>

        {/* Results section */}
        <AnimatePresence>
          {result && (
            <motion.div
              id="results-section"
              initial={{ opacity: 0, y: 48 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 48 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="mt-16 space-y-6"
            >
              {/* Divider */}
              <div className="flex items-center gap-4">
                <div className="flex-1 h-px bg-white/[0.06]" />
                <p className="section-label">
                  Step 2 — Results
                  {selectedGame && ` · ${selectedGame.name}`}
                </p>
                <div className="flex-1 h-px bg-white/[0.06]" />
              </div>

              {/* Main FPS display */}
              <FPSCounter result={result} />

              {/* Usage meters + temperatures */}
              <UsageMeters result={result} />

              {/* Performance graph */}
              <PerformanceGraph result={result} />

              {/* Bottleneck + Recommendations */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <BottleneckIndicator result={result} />
                <RecommendationCard recommendations={result.recommendations} />
              </div>

              {/* Re-analyze CTA */}
              <div className="flex justify-center pt-4">
                <button
                  onClick={() => {
                    setResult(null);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="btn-ghost text-sm py-2.5 px-6"
                >
                  ← Adjust Settings
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
