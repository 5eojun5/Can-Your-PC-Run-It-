'use client';

import clsx from 'clsx';
import { CPU, GPU, Resolution, GraphicsSettings, FPSResult } from '@/types';
import HardwareSelector, { SelectorOption } from '@/components/analyzer/HardwareSelector';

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

export interface ComparePanelConfig {
  cpuId: string | null;
  gpuId: string | null;
  ramGB: number;
  resolution: Resolution;
  settings: GraphicsSettings;
}

interface ComparePanelProps {
  title: string;
  accent: 'cyan' | 'violet';
  cpuOptions: SelectorOption[];
  gpuOptions: SelectorOption[];
  config: ComparePanelConfig;
  result: FPSResult | null;
  onChange: (config: Partial<ComparePanelConfig>) => void;
}

function getFPSColor(fps: number): string {
  if (fps >= 144) return 'text-brand-cyan';
  if (fps >= 60) return 'text-brand-green';
  if (fps >= 30) return 'text-brand-orange';
  return 'text-brand-red';
}

export default function ComparePanel({
  title,
  accent,
  cpuOptions,
  gpuOptions,
  config,
  result,
  onChange,
}: ComparePanelProps) {
  const borderClass =
    accent === 'cyan' ? 'border-brand-cyan/20' : 'border-brand-violet/20';
  const accentText =
    accent === 'cyan' ? 'text-brand-cyan' : 'text-brand-violet';
  const activeClass =
    accent === 'cyan'
      ? 'bg-brand-cyan/20 text-brand-cyan border-brand-cyan/40'
      : 'bg-brand-violet/20 text-brand-violet border-brand-violet/40';

  return (
    <div className={clsx('glass-card border p-6 space-y-4', borderClass)}>
      {/* Panel header */}
      <h3 className={clsx('text-lg font-bold', accentText)}>{title}</h3>

      {/* CPU */}
      <HardwareSelector
        label="CPU"
        icon={CPU_ICON}
        options={cpuOptions}
        selected={config.cpuId}
        onSelect={(id) => onChange({ cpuId: id })}
        placeholder="Select CPU..."
        accentColor={accent}
      />

      {/* GPU */}
      <HardwareSelector
        label="GPU"
        icon={GPU_ICON}
        options={gpuOptions}
        selected={config.gpuId}
        onSelect={(id) => onChange({ gpuId: id })}
        placeholder="Select GPU..."
        accentColor={accent}
      />

      {/* RAM */}
      <div className="glass-card p-4 border border-white/[0.05]">
        <p className="text-sm font-medium text-slate-300 mb-3">RAM</p>
        <div className="grid grid-cols-4 gap-2">
          {[8, 16, 32, 64].map((gb) => (
            <button
              key={gb}
              onClick={() => onChange({ ramGB: gb })}
              className={clsx(
                'py-2 rounded-xl text-xs font-semibold border transition-all duration-200',
                config.ramGB === gb
                  ? activeClass
                  : 'bg-white/[0.04] text-slate-400 border-white/[0.08] hover:bg-white/[0.08]'
              )}
            >
              {gb}GB
            </button>
          ))}
        </div>
      </div>

      {/* Result FPS — shown after analysis */}
      {result && (
        <div className={clsx('p-4 rounded-xl border', borderClass, 'bg-white/[0.03]')}>
          <p className="text-xs text-slate-500 mb-2 uppercase tracking-wider">Result</p>
          <div className={clsx('text-5xl font-black tabular-nums', getFPSColor(result.avgFPS))}>
            {result.avgFPS}
            <span className="text-xl font-normal text-slate-400 ml-1">FPS</span>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="text-center">
              <div className="text-sm text-slate-400">1% Low</div>
              <div className={clsx('text-xl font-bold', getFPSColor(result.low1Percent))}>
                {result.low1Percent}
              </div>
            </div>
            <div className="text-center">
              <div className="text-sm text-slate-400">Bottleneck</div>
              <div
                className={clsx(
                  'text-sm font-semibold',
                  result.bottleneck === 'Balanced' ? 'text-brand-green' : 'text-brand-orange'
                )}
              >
                {result.bottleneck}
              </div>
            </div>
          </div>

          {/* GPU/CPU usage */}
          <div className="mt-4 space-y-2">
            <div>
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span>GPU</span>
                <span>{result.gpuUsage}%</span>
              </div>
              <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-brand-cyan transition-all duration-1000"
                  style={{ width: `${result.gpuUsage}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span>CPU</span>
                <span>{result.cpuUsage}%</span>
              </div>
              <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-brand-violet transition-all duration-1000"
                  style={{ width: `${result.cpuUsage}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
