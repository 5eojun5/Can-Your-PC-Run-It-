'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { CPUS, GPUS, GAMES } from '@/lib/hardware-data';
import { Game, FPSResult, Resolution, GraphicsSettings } from '@/types';
import ComparePanel, { ComparePanelConfig } from '@/components/compare/ComparePanel';
import GameSearch from '@/components/analyzer/GameSearch';

const DEFAULT_CONFIG: ComparePanelConfig = {
  cpuId: null,
  gpuId: null,
  ramGB: 16,
  resolution: '1080p',
  settings: 'High',
};

const cpuOptions = CPUS.map((c) => ({
  id: c.id,
  name: c.name,
  badge: c.brand,
}));

const gpuOptions = GPUS.map((g) => ({
  id: g.id,
  name: g.name,
  badge: `${g.vram}GB`,
}));

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card px-4 py-3 border border-white/[0.15] text-sm shadow-xl">
      <p className="text-slate-400 mb-2">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }} className="font-bold">
          {p.name}: {p.value} FPS
        </p>
      ))}
    </div>
  );
}

export default function ComparePage() {
  const [config1, setConfig1] = useState<ComparePanelConfig>(DEFAULT_CONFIG);
  const [config2, setConfig2] = useState<ComparePanelConfig>(DEFAULT_CONFIG);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [result1, setResult1] = useState<FPSResult | null>(null);
  const [result2, setResult2] = useState<FPSResult | null>(null);
  const [isComparing, setIsComparing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canCompare =
    !!config1.cpuId &&
    !!config1.gpuId &&
    !!config2.cpuId &&
    !!config2.gpuId &&
    !!selectedGame;

  const handleCompare = async () => {
    if (!canCompare) return;
    setIsComparing(true);
    setError(null);
    setResult1(null);
    setResult2(null);

    const makeRequest = (config: ComparePanelConfig) =>
      fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cpuId: config.cpuId,
          gpuId: config.gpuId,
          ramGB: config.ramGB,
          os: 'Windows',
          resolution: config.resolution,
          settings: config.settings,
          gameSlug: selectedGame!.slug,
        }),
      }).then((r) => r.json() as Promise<FPSResult>);

    try {
      const [r1, r2] = await Promise.all([
        makeRequest(config1),
        makeRequest(config2),
      ]);
      setResult1(r1);
      setResult2(r2);

      setTimeout(() => {
        document
          .getElementById('compare-results')
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } catch {
      setError('Comparison failed. Please try again.');
    } finally {
      setIsComparing(false);
    }
  };

  // Build chart data from resolution breakdowns
  const chartData =
    result1 && result2
      ? result1.resolutionBreakdown.map((item, i) => ({
          resolution: item.resolution,
          'PC 1': item.avgFPS,
          'PC 2': result2.resolutionBreakdown[i].avgFPS,
        }))
      : [];

  const winner =
    result1 && result2
      ? result1.avgFPS > result2.avgFPS
        ? 1
        : result2.avgFPS > result1.avgFPS
        ? 2
        : 0
      : null;

  const sharedResolution: Resolution = '1080p';
  const sharedSettings: GraphicsSettings = 'High';

  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <p className="section-label mb-3">Head-to-Head</p>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-3">
            Compare{' '}
            <span className="text-gradient">Two PCs</span>
          </h1>
          <p className="text-slate-400 text-lg">
            Put two hardware configurations head-to-head and see exactly which
            performs better.
          </p>
        </motion.div>

        {/* Game selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <p className="section-label mb-3">Select Game (shared)</p>
          <GameSearch
            games={GAMES}
            selected={selectedGame}
            onSelect={setSelectedGame}
          />
        </motion.div>

        {/* Resolution / Settings (shared) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-8 grid grid-cols-2 gap-4"
        >
          <div className="glass-card p-4">
            <p className="text-sm font-medium text-slate-300 mb-3">Resolution (both PCs)</p>
            <div className="grid grid-cols-4 gap-2">
              {(['720p', '1080p', '1440p', '4K'] as Resolution[]).map((r) => (
                <button
                  key={r}
                  onClick={() => {
                    setConfig1((c) => ({ ...c, resolution: r }));
                    setConfig2((c) => ({ ...c, resolution: r }));
                  }}
                  className={clsx(
                    'py-2 rounded-xl text-xs font-semibold border transition-all duration-200',
                    config1.resolution === r
                      ? 'bg-brand-cyan/20 text-brand-cyan border-brand-cyan/40'
                      : 'bg-white/[0.04] text-slate-400 border-white/[0.08] hover:bg-white/[0.08]'
                  )}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
          <div className="glass-card p-4">
            <p className="text-sm font-medium text-slate-300 mb-3">Settings (both PCs)</p>
            <div className="grid grid-cols-4 gap-2">
              {(['Low', 'Medium', 'High', 'Ultra'] as GraphicsSettings[]).map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setConfig1((c) => ({ ...c, settings: s }));
                    setConfig2((c) => ({ ...c, settings: s }));
                  }}
                  className={clsx(
                    'py-2 rounded-xl text-xs font-semibold border transition-all duration-200',
                    config1.settings === s
                      ? 'bg-brand-violet/20 text-brand-violet border-brand-violet/40'
                      : 'bg-white/[0.04] text-slate-400 border-white/[0.08] hover:bg-white/[0.08]'
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Two panels side by side */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8"
        >
          <ComparePanel
            title="PC 1"
            accent="cyan"
            cpuOptions={cpuOptions}
            gpuOptions={gpuOptions}
            config={config1}
            result={result1}
            onChange={(partial) => setConfig1((c) => ({ ...c, ...partial }))}
          />
          <ComparePanel
            title="PC 2"
            accent="violet"
            cpuOptions={cpuOptions}
            gpuOptions={gpuOptions}
            config={config2}
            result={result2}
            onChange={(partial) => setConfig2((c) => ({ ...c, ...partial }))}
          />
        </motion.div>

        {/* Compare button */}
        <div className="flex flex-col items-center gap-3 mb-8">
          <motion.button
            onClick={handleCompare}
            disabled={!canCompare || isComparing}
            whileHover={canCompare && !isComparing ? { scale: 1.02 } : {}}
            whileTap={canCompare && !isComparing ? { scale: 0.98 } : {}}
            className={clsx(
              'px-12 py-4 rounded-2xl font-bold text-lg transition-all duration-300',
              canCompare && !isComparing
                ? 'btn-primary cursor-pointer text-dark'
                : 'bg-white/[0.05] text-slate-600 cursor-not-allowed border border-white/[0.06]'
            )}
          >
            {isComparing ? (
              <span className="flex items-center gap-3">
                <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Comparing...
              </span>
            ) : (
              'Compare Performance'
            )}
          </motion.button>

          {!canCompare && (
            <p className="text-xs text-slate-600">
              Configure both PCs and select a game to compare
            </p>
          )}
          {error && <p className="text-sm text-brand-red">{error}</p>}
        </div>

        {/* Results comparison */}
        <AnimatePresence>
          {result1 && result2 && (
            <motion.div
              id="compare-results"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              {/* Winner banner */}
              {winner !== 0 && (
                <div
                  className={clsx(
                    'glass-card p-6 text-center border',
                    winner === 1 ? 'border-brand-cyan/30' : 'border-brand-violet/30'
                  )}
                >
                  <p className="section-label mb-2">Winner</p>
                  <h2
                    className={clsx(
                      'text-3xl font-black',
                      winner === 1 ? 'text-brand-cyan' : 'text-brand-violet'
                    )}
                  >
                    PC {winner} wins
                  </h2>
                  <p className="text-slate-400 mt-2">
                    {Math.abs(result1.avgFPS - result2.avgFPS)} FPS faster at{' '}
                    {config1.resolution} {config1.settings} —{' '}
                    {(
                      (Math.abs(result1.avgFPS - result2.avgFPS) /
                        Math.min(result1.avgFPS, result2.avgFPS)) *
                      100
                    ).toFixed(0)}
                    % improvement
                  </p>
                </div>
              )}

              {/* FPS comparison bar chart */}
              <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="section-label mb-1">Resolution Comparison</p>
                    <h3 className="text-lg font-semibold text-slate-100">
                      FPS at All Resolutions
                    </h3>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-sm bg-brand-cyan inline-block" />
                      PC 1
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-sm bg-brand-violet inline-block" />
                      PC 2
                    </span>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart
                    data={chartData}
                    margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                    barGap={4}
                    barCategoryGap="30%"
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(255,255,255,0.04)"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="resolution"
                      tick={{ fill: '#94a3b8', fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: '#94a3b8', fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                      width={40}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={false} />
                    <Bar
                      dataKey="PC 1"
                      fill="#22d3ee"
                      radius={[4, 4, 0, 0]}
                      maxBarSize={60}
                    />
                    <Bar
                      dataKey="PC 2"
                      fill="#8b5cf6"
                      radius={[4, 4, 0, 0]}
                      maxBarSize={60}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Side-by-side metric comparison */}
              <div className="glass-card p-6">
                <p className="section-label mb-5">Detailed Comparison</p>
                <div className="space-y-4">
                  {[
                    {
                      label: 'Average FPS',
                      v1: result1.avgFPS,
                      v2: result2.avgFPS,
                      unit: 'FPS',
                      higherIsBetter: true,
                    },
                    {
                      label: '1% Low FPS',
                      v1: result1.low1Percent,
                      v2: result2.low1Percent,
                      unit: 'FPS',
                      higherIsBetter: true,
                    },
                    {
                      label: 'GPU Usage',
                      v1: result1.gpuUsage,
                      v2: result2.gpuUsage,
                      unit: '%',
                      higherIsBetter: false,
                    },
                    {
                      label: 'CPU Usage',
                      v1: result1.cpuUsage,
                      v2: result2.cpuUsage,
                      unit: '%',
                      higherIsBetter: false,
                    },
                    {
                      label: 'GPU Temp',
                      v1: result1.gpuTemp,
                      v2: result2.gpuTemp,
                      unit: '°C',
                      higherIsBetter: false,
                    },
                  ].map(({ label, v1, v2, unit, higherIsBetter }) => {
                    const pc1Wins = higherIsBetter ? v1 > v2 : v1 < v2;
                    const pc2Wins = higherIsBetter ? v2 > v1 : v2 < v1;
                    return (
                      <div
                        key={label}
                        className="flex items-center gap-4 py-2 border-b border-white/[0.04] last:border-0"
                      >
                        <div
                          className={clsx(
                            'w-20 text-right font-bold tabular-nums',
                            pc1Wins ? 'text-brand-cyan' : 'text-slate-400'
                          )}
                        >
                          {v1}
                          {unit}
                        </div>
                        <div className="flex-1 text-center text-sm text-slate-500">
                          {label}
                        </div>
                        <div
                          className={clsx(
                            'w-20 font-bold tabular-nums',
                            pc2Wins ? 'text-brand-violet' : 'text-slate-400'
                          )}
                        >
                          {v2}
                          {unit}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
