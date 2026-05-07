'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { FPSResult } from '@/types';

function getFPSColor(fps: number): string {
  if (fps >= 144) return 'text-brand-cyan';
  if (fps >= 60) return 'text-brand-green';
  if (fps >= 30) return 'text-brand-orange';
  return 'text-brand-red';
}

function getFPSLabel(fps: number): string {
  if (fps >= 144) return 'Excellent';
  if (fps >= 60) return 'Smooth';
  if (fps >= 30) return 'Playable';
  return 'Poor';
}

function getFPSGlow(fps: number): string {
  if (fps >= 144) return 'glow-cyan';
  if (fps >= 60) return 'glow-green';
  if (fps >= 30) return 'glow-orange';
  return '';
}

function useCountUp(target: number, duration = 1200): number {
  const [current, setCurrent] = useState(0);
  const frameRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    setCurrent(0);
    startTimeRef.current = 0;

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const progress = Math.min(
        (timestamp - startTimeRef.current) / duration,
        1
      );
      // cubic ease out
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(eased * target));

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [target, duration]);

  return current;
}

interface FPSCounterProps {
  result: FPSResult;
}

export default function FPSCounter({ result }: FPSCounterProps) {
  const displayFPS = useCountUp(result.avgFPS);
  const color = getFPSColor(result.avgFPS);
  const label = getFPSLabel(result.avgFPS);
  const glow = getFPSGlow(result.avgFPS);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="glass-card p-8"
    >
      <div className="flex flex-col lg:flex-row items-center gap-8">
        {/* Main FPS display */}
        <div className={clsx('text-center', glow && `rounded-3xl p-6 ${glow}`)}>
          <p className="section-label mb-3">Estimated Average FPS</p>
          <div
            className={clsx(
              'text-8xl md:text-9xl font-black tabular-nums',
              color
            )}
          >
            {displayFPS}
          </div>
          <div
            className={clsx(
              'mt-2 text-sm font-semibold px-3 py-1 rounded-full inline-block',
              color,
              'bg-current/10'
            )}
          >
            {label}
          </div>
        </div>

        {/* FPS breakdown */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
          {[
            {
              label: 'Average FPS',
              value: result.avgFPS,
              desc: 'Overall performance',
              color: color,
            },
            {
              label: '1% Low',
              value: result.low1Percent,
              desc: 'Worst 1% frames',
              color: getFPSColor(result.low1Percent),
            },
            {
              label: '0.1% Low',
              value: result.low01Percent,
              desc: 'Extreme drops',
              color: getFPSColor(result.low01Percent),
            },
          ].map(({ label: lbl, value, desc, color: c }) => (
            <div
              key={lbl}
              className="glass-card p-4 text-center border border-white/[0.06]"
            >
              <div className={clsx('text-3xl font-bold tabular-nums', c)}>
                {value}
              </div>
              <div className="text-sm font-medium text-slate-200 mt-1">
                {lbl}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
