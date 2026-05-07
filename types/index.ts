export type CPUBrand = 'Intel' | 'AMD' | 'Apple';
export type GPUBrand = 'NVIDIA' | 'AMD';
export type Resolution = '720p' | '1080p' | '1440p' | '4K';
export type GraphicsSettings = 'Low' | 'Medium' | 'High' | 'Ultra';
export type OperatingSystem = 'Windows' | 'macOS' | 'Linux';
export type Bottleneck = 'CPU' | 'GPU' | 'RAM' | 'Balanced';

export interface CPU {
  id: string;
  name: string;
  brand: CPUBrand;
  cores: number;
  threads: number;
  baseClock: number;
  boostClock: number;
  score: number;
}

export interface GPU {
  id: string;
  name: string;
  brand: GPUBrand;
  vram: number;
  score: number;
  rayTracingSupport: boolean;
}

export interface Game {
  id: string;
  name: string;
  slug: string;
  genre: string;
  releaseYear: number;
  baseFPS: number;
  gpuWeight: number;
  cpuWeight: number;
  minVRAM: number;
  dlssSupport: boolean;
  rayTracing: boolean;
}

export interface Recommendation {
  tip: string;
  fpsGain: number;
  category: 'settings' | 'driver' | 'hardware' | 'feature';
}

export interface SettingsBreakdownItem {
  settings: GraphicsSettings;
  avgFPS: number;
}

export interface ResolutionBreakdownItem {
  resolution: Resolution;
  avgFPS: number;
}

export interface FPSResult {
  avgFPS: number;
  low1Percent: number;
  low01Percent: number;
  cpuUsage: number;
  gpuUsage: number;
  vramUsage: number;
  ramUsage: number;
  cpuTemp: number;
  gpuTemp: number;
  bottleneck: Bottleneck;
  bottleneckSeverity: number;
  recommendations: Recommendation[];
  settingsBreakdown: SettingsBreakdownItem[];
  resolutionBreakdown: ResolutionBreakdownItem[];
}

export interface AnalyzerConfig {
  cpu: CPU;
  gpu: GPU;
  ramGB: number;
  os: OperatingSystem;
  resolution: Resolution;
  settings: GraphicsSettings;
  game: Game;
}
