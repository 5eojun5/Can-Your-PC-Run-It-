import {
  AnalyzerConfig,
  FPSResult,
  Recommendation,
  Resolution,
  GraphicsSettings,
  Bottleneck,
} from '@/types';

const GPU_REF_SCORE = 62; // RTX 4070
const CPU_REF_SCORE = 75;

const RESOLUTION_MULTIPLIERS: Record<Resolution, number> = {
  '720p': 2.0,
  '1080p': 1.0,
  '1440p': 0.62,
  '4K': 0.37,
};

const SETTINGS_MULTIPLIERS: Record<GraphicsSettings, number> = {
  Low: 1.8,
  Medium: 1.2,
  High: 1.0,
  Ultra: 0.65,
};

const SETTINGS_VRAM_MULTIPLIERS: Record<GraphicsSettings, number> = {
  Low: 0.7,
  Medium: 0.85,
  High: 1.0,
  Ultra: 1.3,
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function calculateFPS(config: AnalyzerConfig): FPSResult {
  const { cpu, gpu, ramGB, resolution, settings, game } = config;

  const gpuRatio = gpu.score / GPU_REF_SCORE;
  const cpuRatio = cpu.score / CPU_REF_SCORE;
  const performanceMult =
    gpuRatio * game.gpuWeight + cpuRatio * game.cpuWeight;
  const resMult = RESOLUTION_MULTIPLIERS[resolution];
  const settingsMult = SETTINGS_MULTIPLIERS[settings];
  const ramPenalty = ramGB >= 16 ? 1.0 : ramGB >= 8 ? 0.85 : 0.65;

  const rawFPS =
    game.baseFPS * performanceMult * resMult * settingsMult * ramPenalty;
  const avgFPS = Math.max(1, Math.round(rawFPS));
  const low1Percent = Math.round(avgFPS * 0.65);
  const low01Percent = Math.round(avgFPS * 0.45);

  const gpuUsage = clamp(
    75 + game.gpuWeight * 20 - (gpuRatio - 1) * 15,
    20,
    98
  );
  const cpuUsage = clamp(
    60 + game.cpuWeight * 30 - (cpuRatio - 1) * 10,
    20,
    98
  );

  const vramUsage = Math.min(
    gpu.vram,
    game.minVRAM * SETTINGS_VRAM_MULTIPLIERS[settings]
  );
  const ramUsage =
    8 +
    (settings === 'Ultra' ? 4 : settings === 'High' ? 2 : 1);

  const gpuTemp = Math.round(45 + gpuUsage * 0.45);
  const cpuTemp = Math.round(40 + cpuUsage * 0.4);

  let bottleneck: Bottleneck;
  let bottleneckSeverity: number;

  if (ramGB < 8) {
    bottleneck = 'RAM';
    bottleneckSeverity = 80;
  } else if (cpuUsage > 85 && cpuUsage > gpuUsage + 10) {
    bottleneck = 'CPU';
    bottleneckSeverity = clamp(cpuUsage - gpuUsage, 0, 100);
  } else if (gpuUsage > 85 && gpuUsage > cpuUsage + 10) {
    bottleneck = 'GPU';
    bottleneckSeverity = clamp(gpuUsage - cpuUsage, 0, 100);
  } else {
    bottleneck = 'Balanced';
    bottleneckSeverity = 0;
  }

  // Settings breakdown: FPS at all 4 settings levels at the chosen resolution
  const allSettings: GraphicsSettings[] = ['Low', 'Medium', 'High', 'Ultra'];
  const settingsBreakdown = allSettings.map((s) => ({
    settings: s,
    avgFPS: Math.max(
      1,
      Math.round(
        game.baseFPS *
          performanceMult *
          resMult *
          SETTINGS_MULTIPLIERS[s] *
          ramPenalty
      )
    ),
  }));

  // Resolution breakdown: FPS at all 4 resolutions at the chosen settings
  const allResolutions: Resolution[] = ['720p', '1080p', '1440p', '4K'];
  const resolutionBreakdown = allResolutions.map((r) => ({
    resolution: r,
    avgFPS: Math.max(
      1,
      Math.round(
        game.baseFPS *
          performanceMult *
          RESOLUTION_MULTIPLIERS[r] *
          settingsMult *
          ramPenalty
      )
    ),
  }));

  const recommendations = generateRecommendations(
    config,
    bottleneck,
    avgFPS,
    gpuUsage,
    cpuUsage
  );

  return {
    avgFPS,
    low1Percent,
    low01Percent,
    cpuUsage: Math.round(cpuUsage),
    gpuUsage: Math.round(gpuUsage),
    vramUsage: Math.round(vramUsage * 10) / 10,
    ramUsage,
    cpuTemp,
    gpuTemp,
    bottleneck,
    bottleneckSeverity,
    recommendations,
    settingsBreakdown,
    resolutionBreakdown,
  };
}

function generateRecommendations(
  config: AnalyzerConfig,
  bottleneck: Bottleneck,
  avgFPS: number,
  gpuUsage: number,
  cpuUsage: number
): Recommendation[] {
  const { gpu, ramGB, resolution, settings, game } = config;
  const recs: Recommendation[] = [];

  if (settings === 'Ultra') {
    recs.push({
      tip: 'Switch from Ultra to High settings for a major performance boost with minimal visual difference',
      fpsGain: Math.round(avgFPS * 0.35),
      category: 'settings',
    });
  }

  if (game.rayTracing && gpu.rayTracingSupport && settings !== 'Low') {
    recs.push({
      tip: 'Disable ray tracing to significantly improve frame rates',
      fpsGain: Math.round(avgFPS * 0.25),
      category: 'settings',
    });
  }

  if (bottleneck === 'GPU' || gpuUsage > 85) {
    if (game.dlssSupport && gpu.brand === 'NVIDIA') {
      recs.push({
        tip: 'Enable DLSS Quality mode for near-native visuals with a major FPS boost',
        fpsGain: Math.round(avgFPS * 0.4),
        category: 'feature',
      });
    } else if (game.dlssSupport) {
      recs.push({
        tip: 'Enable FSR (FidelityFX Super Resolution) for a significant FPS improvement',
        fpsGain: Math.round(avgFPS * 0.3),
        category: 'feature',
      });
    }
  }

  if (resolution === '4K' && gpu.score < 70) {
    recs.push({
      tip: 'Drop to 1440p resolution for a massive FPS improvement at still-excellent visual quality',
      fpsGain: Math.round(avgFPS * 0.65),
      category: 'settings',
    });
  }

  if (ramGB < 16) {
    recs.push({
      tip: 'Upgrade to 16GB RAM to eliminate memory bottlenecks and reduce stuttering',
      fpsGain: Math.round(avgFPS * 0.15),
      category: 'hardware',
    });
  }

  if (bottleneck === 'CPU') {
    recs.push({
      tip: 'Close background applications (browser, Discord overlays) to free up CPU headroom',
      fpsGain: Math.round(avgFPS * 0.08),
      category: 'driver',
    });
  }

  if (settings === 'High' || settings === 'Ultra') {
    recs.push({
      tip: 'Reduce shadow quality to Medium — shadows are one of the heaviest settings to render',
      fpsGain: Math.round(avgFPS * 0.12),
      category: 'settings',
    });
  }

  recs.push({
    tip: 'Keep GPU drivers updated — new driver releases often include game-specific optimizations',
    fpsGain: Math.round(avgFPS * 0.04),
    category: 'driver',
  });

  return recs.slice(0, 5);
}
