'use client';

import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { FPSResult } from '@/types';

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  const fps = payload[0].value;

  return (
    <div className="glass-card px-4 py-3 border border-white/[0.15] text-sm shadow-xl">
      <p className="text-slate-400 mb-1">{label} Settings</p>
      <p className="text-brand-cyan font-bold text-lg">{fps} FPS</p>
    </div>
  );
}

interface PerformanceGraphProps {
  result: FPSResult;
}

export default function PerformanceGraph({ result }: PerformanceGraphProps) {
  const data = result.settingsBreakdown.map((item) => ({
    settings: item.settings,
    fps: item.avgFPS,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-card p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="section-label mb-1">FPS by Settings</p>
          <h3 className="text-lg font-semibold text-slate-100">
            Performance Across Quality Levels
          </h3>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="w-3 h-0.5 bg-brand-cyan inline-block" />
          FPS
          <span className="ml-3 w-3 h-0.5 bg-white/30 inline-block border-dashed" />
          60 FPS
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="fpsGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(255,255,255,0.04)"
            vertical={false}
          />
          <XAxis
            dataKey="settings"
            tick={{ fill: '#94a3b8', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#94a3b8', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            width={40}
            tickFormatter={(v) => `${v}`}
          />
          <Tooltip content={<CustomTooltip />} cursor={false} />
          <ReferenceLine
            y={60}
            stroke="rgba(255,255,255,0.2)"
            strokeDasharray="4 4"
            label={{ value: '60', fill: '#64748b', fontSize: 10, position: 'right' }}
          />
          <Area
            type="monotone"
            dataKey="fps"
            stroke="#22d3ee"
            strokeWidth={2.5}
            fill="url(#fpsGradient)"
            dot={{ fill: '#22d3ee', strokeWidth: 0, r: 4 }}
            activeDot={{ fill: '#22d3ee', r: 6, stroke: 'rgba(34,211,238,0.4)', strokeWidth: 4 }}
            animationDuration={1000}
            animationEasing="ease-out"
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
