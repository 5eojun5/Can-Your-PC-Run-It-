import { NextRequest, NextResponse } from 'next/server';
import { CPUS, GPUS, GAMES } from '@/lib/hardware-data';
import { calculateFPS } from '@/lib/fps-calculator';
import { Resolution, GraphicsSettings, OperatingSystem } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { cpuId, gpuId, ramGB, os, resolution, settings, gameSlug } = body;

    if (!cpuId || !gpuId || !gameSlug) {
      return NextResponse.json(
        { error: 'cpuId, gpuId, and gameSlug are required' },
        { status: 400 }
      );
    }

    const cpu = CPUS.find((c) => c.id === cpuId);
    const gpu = GPUS.find((g) => g.id === gpuId);
    const game = GAMES.find((g) => g.slug === gameSlug);

    if (!cpu) {
      return NextResponse.json({ error: 'CPU not found' }, { status: 404 });
    }
    if (!gpu) {
      return NextResponse.json({ error: 'GPU not found' }, { status: 404 });
    }
    if (!game) {
      return NextResponse.json({ error: 'Game not found' }, { status: 404 });
    }

    const result = calculateFPS({
      cpu,
      gpu,
      ramGB: Number(ramGB) || 16,
      os: (os as OperatingSystem) || 'Windows',
      resolution: (resolution as Resolution) || '1080p',
      settings: (settings as GraphicsSettings) || 'High',
      game,
    });

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
