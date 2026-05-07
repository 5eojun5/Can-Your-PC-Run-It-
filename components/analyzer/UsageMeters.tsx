'use client';

import { motion } from 'framer-motion';
import clsx from 'clsx';
import { FPSResult } from '@/types';

interface CircularMeterProps {
  value: number;
  max: number;
  unit: string;
  label: string;
  color: string;
  strokeColor: string;
  delay?: number;
}

function CircularMeter({
  value,
  max,
  unit,
  label,
  color,
  strokeColor,
  delay = 0,
}: CircularMeterProps) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const percent = Math.min((value / max) * 100, 100);
  const offset = circumference * (1 - percent / 100);

  const getHeatColor = () => {
    if (percent >= 90) return '#f87171'; // red
    if (percent >= 75) return '#fb923c'; // orange
    return strokeColor;
  };

  const activeColor = getHeatColor();

  return (
    <div className="glass-card p-5 flex flex-col items-center gap-3">
      <div className="relative w-24 h-24">
        <svg
          className="w-full h-full -rotate-90"
          viewBox="0 0 88 88"
        >
          {/* Background ring */}
          <circle
            cx="44"
            cy="44"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="6"
          />
          {/* Animated progress ring */}
          <motion.circle
            cx="44"
            cy="44"
            r={radius}
            fill="none"
            stroke={activeColor}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, ease: 'easeOut', delay }}
          />
        </svg>
        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={clsx('text-xl font-bold tabular-nums', color)}>
            {Math.round(value)}
          </span>
          <span className="text-xs text-slate-500">{unit}</span>
        </div>
      </div>

      <div className="text-center">
        <div className="text-sm font-medium text-slate-200">{label}</div>
        <div
          className={clsx(
            'text-xs mt-0.5 font-medium',
            percent >= 90
              ? 'text-brand-red'
              : percent >= 75
              ? 'text-brand-orange'
              : color
          )}
        >
          {percent >= 90 ? 'Critical' : percent >= 75 ? 'High' : percent >= 50 ? 'Moderate' : 'Low'} Load
        </div>
      </div>
    </div>
  );
}

interface TemperatureBarProps {
  value: number;
  label: string;
  delay?: number;
}

function TemperatureBar({ value, label, delay = 0 }: TemperatureBarProps) {
  const percent = Math.min(((value - 30) / 60) * 100, 100);
  const isCritical = value >= 85;
  const isHigh = value >= 75;

  return (
    <div className="glass-card p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-slate-300">{label}</span>
        <span
          className={clsx(
            'text-lg font-bold',
            isCritical
              ? 'text-brand-red'
              : isHigh
              ? 'text-brand-orange'
              : 'text-brand-green'
          )}
        >
          {value}°C
        </span>
      </div>
      <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: isCritical
              ? '#f87171'
              : isHigh
              ? 'linear-gradient(90deg, #4ade80, #fb923c)'
              : 'linear-gradient(90deg, #4ade80, #22d3ee)',
          }}
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 1.2, ease: 'easeOut', delay }}
        />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-xs text-slate-600">30°C</span>
        <span className="text-xs text-slate-600">90°C</span>
      </div>
    </div>
  );
}

interface UsageMetersProps {
  result: FPSResult;
}

export default function UsageMeters({ result }: UsageMetersProps) {
  return (
    <div className="space-y-4">
      <div>
        <p className="section-label mb-4">Component Usage</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <CircularMeter
            value={result.gpuUsage}
            max={100}
            unit="%"
            label="GPU Usage"
            color="text-brand-cyan"
            strokeColor="#22d3ee"
            delay={0}
          />
          <CircularMeter
            value={result.cpuUsage}
            max={100}
            unit="%"
            label="CPU Usage"
            color="text-brand-violet"
            strokeColor="#8b5cf6"
            delay={0.1}
          />
          <CircularMeter
            value={result.vramUsage}
            max={16}
            unit="GB"
            label="VRAM Used"
            color="text-brand-orange"
            strokeColor="#fb923c"
            delay={0.2}
          />
          <CircularMeter
            value={result.ramUsage}
            max={32}
            unit="GB"
            label="RAM Used"
            color="text-brand-green"
            strokeColor="#4ade80"
            delay={0.3}
          />
        </div>
      </div>

      {/* Temperatures */}
      <div>
        <p className="section-label mb-4">Estimated Temperatures</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TemperatureBar value={result.gpuTemp} label="GPU Temperature" delay={0.4} />
          <TemperatureBar value={result.cpuTemp} label="CPU Temperature" delay={0.5} />
        </div>
      </div>
    </div>
  );
}
