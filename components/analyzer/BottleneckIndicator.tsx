'use client';

import { motion } from 'framer-motion';
import clsx from 'clsx';
import { FPSResult, Bottleneck } from '@/types';

const BOTTLENECK_CONFIG: Record<
  Bottleneck,
  {
    label: string;
    description: string;
    color: string;
    bgColor: string;
    borderColor: string;
    glowClass: string;
    icon: React.ReactNode;
  }
> = {
  CPU: {
    label: 'CPU Bottleneck',
    description:
      'Your CPU is limiting performance. The GPU is waiting on the CPU to finish processing game logic and physics.',
    color: 'text-brand-orange',
    bgColor: 'bg-brand-orange/10',
    borderColor: 'border-brand-orange/30',
    glowClass: 'glow-orange',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"
        />
      </svg>
    ),
  },
  GPU: {
    label: 'GPU Bottleneck',
    description:
      'Your GPU is the limiting factor. The CPU is waiting for the GPU to finish rendering each frame.',
    color: 'text-brand-orange',
    bgColor: 'bg-brand-orange/10',
    borderColor: 'border-brand-orange/30',
    glowClass: 'glow-orange',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"
        />
      </svg>
    ),
  },
  RAM: {
    label: 'RAM Bottleneck',
    description:
      'Low RAM is causing the game to use slower storage as virtual memory, causing severe stuttering.',
    color: 'text-brand-red',
    bgColor: 'bg-brand-red/10',
    borderColor: 'border-brand-red/30',
    glowClass: '',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
        />
      </svg>
    ),
  },
  Balanced: {
    label: 'Well Balanced',
    description:
      'Your CPU and GPU are both utilized efficiently. This is the ideal scenario for maximizing performance.',
    color: 'text-brand-green',
    bgColor: 'bg-brand-green/10',
    borderColor: 'border-brand-green/30',
    glowClass: 'glow-green',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
};

interface BottleneckIndicatorProps {
  result: FPSResult;
}

export default function BottleneckIndicator({ result }: BottleneckIndicatorProps) {
  const config = BOTTLENECK_CONFIG[result.bottleneck];
  const hasBottleneck = result.bottleneck !== 'Balanced';

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className={clsx(
        'glass-card p-6 border',
        config.borderColor,
        hasBottleneck && config.glowClass
      )}
    >
      <p className="section-label mb-4">Bottleneck Analysis</p>

      {/* Header */}
      <div className="flex items-start gap-4 mb-5">
        <div className={clsx('p-3 rounded-xl', config.bgColor, config.color)}>
          {config.icon}
        </div>
        <div>
          <h3 className={clsx('text-lg font-bold', config.color)}>
            {config.label}
          </h3>
          <p className="text-sm text-slate-400 mt-1 leading-relaxed">
            {config.description}
          </p>
        </div>
      </div>

      {/* Component load bars */}
      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-xs text-slate-400 mb-1.5">
            <span>GPU Load</span>
            <span className="font-mono">{result.gpuUsage}%</span>
          </div>
          <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-brand-cyan"
              initial={{ width: 0 }}
              animate={{ width: `${result.gpuUsage}%` }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs text-slate-400 mb-1.5">
            <span>CPU Load</span>
            <span className="font-mono">{result.cpuUsage}%</span>
          </div>
          <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-brand-violet"
              initial={{ width: 0 }}
              animate={{ width: `${result.cpuUsage}%` }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
            />
          </div>
        </div>
      </div>

      {/* Severity */}
      {hasBottleneck && result.bottleneckSeverity > 0 && (
        <div className={clsx('mt-4 p-3 rounded-xl text-sm', config.bgColor)}>
          <span className={clsx('font-semibold', config.color)}>
            {result.bottleneckSeverity}% performance gap
          </span>
          <span className="text-slate-400 ml-1">
            between components at this configuration.
          </span>
        </div>
      )}
    </motion.div>
  );
}
