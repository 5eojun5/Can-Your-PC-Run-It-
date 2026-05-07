import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-10">
          <p className="section-label mb-3">Methodology</p>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-3">
            How It <span className="text-gradient">Works</span>
          </h1>
          <p className="text-slate-400 text-lg">
            The FPS estimation algorithm, data sources, and design decisions behind PCRUNNER.
          </p>
        </div>

        <div className="space-y-8">
          <div className="glass-card p-6">
            <h2 className="text-xl font-bold text-slate-100 mb-3">
              FPS Estimation Algorithm
            </h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              FPS is estimated using a weighted performance multiplier combining GPU and CPU
              benchmark scores, scaled by resolution and graphics settings:
            </p>
            <div className="bg-dark-card rounded-xl p-4 font-mono text-sm text-brand-cyan border border-white/[0.06]">
              <p>performanceMult = (gpuScore / refGPU × gpuWeight)</p>
              <p className="ml-20">+ (cpuScore / refCPU × cpuWeight)</p>
              <p className="mt-2">avgFPS = baseFPS × performanceMult</p>
              <p className="ml-14">× resolutionMult × settingsMult</p>
            </div>
            <p className="text-slate-500 text-sm mt-4">
              Reference GPU: NVIDIA RTX 4070 (score 62). Reference CPU: mid-high tier (score 75).
              Base FPS values are set at 1080p / High settings with the reference GPU.
            </p>
          </div>

          <div className="glass-card p-6">
            <h2 className="text-xl font-bold text-slate-100 mb-3">
              Resolution & Settings Multipliers
            </h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-slate-400 mb-2 font-medium">Resolution</p>
                {[['720p', '2.0×'], ['1080p', '1.0×'], ['1440p', '0.62×'], ['4K', '0.37×']].map(([r, m]) => (
                  <div key={r} className="flex justify-between py-1.5 border-b border-white/[0.04] last:border-0">
                    <span className="text-slate-300">{r}</span>
                    <span className="text-brand-cyan font-mono">{m}</span>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-slate-400 mb-2 font-medium">Graphics Settings</p>
                {[['Low', '1.8×'], ['Medium', '1.2×'], ['High', '1.0×'], ['Ultra', '0.65×']].map(([s, m]) => (
                  <div key={s} className="flex justify-between py-1.5 border-b border-white/[0.04] last:border-0">
                    <span className="text-slate-300">{s}</span>
                    <span className="text-brand-violet font-mono">{m}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-card p-6">
            <h2 className="text-xl font-bold text-slate-100 mb-3">Bottleneck Detection</h2>
            <p className="text-slate-400 leading-relaxed">
              Bottlenecks are detected by comparing simulated GPU and CPU utilization percentages.
              If one component exceeds 85% load while the other has more than 10% headroom,
              a bottleneck is flagged. RAM below 8GB triggers an automatic RAM bottleneck warning.
            </p>
          </div>

          <div className="glass-card p-6">
            <h2 className="text-xl font-bold text-slate-100 mb-3">Data Sources</h2>
            <p className="text-slate-400 leading-relaxed">
              Hardware benchmark scores are derived from published benchmarks across multiple
              trusted hardware review sites. Game performance profiles (GPU/CPU weight ratios and
              base FPS values) are calibrated against real-world benchmark data collected from
              public hardware community databases.
            </p>
            <p className="text-slate-500 text-sm mt-3">
              Note: All FPS values are estimates. Actual performance may vary based on drivers,
              game updates, system configuration, and background workloads.
            </p>
          </div>

          <div className="glass-card p-6">
            <h2 className="text-xl font-bold text-slate-100 mb-3">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Recharts'].map((tech) => (
                <span key={tech} className="px-3 py-1 text-sm glass-card border border-white/[0.1] text-slate-300">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link href="/analyzer" className="btn-primary inline-block">
            Start Analyzing
          </Link>
        </div>
      </div>
    </div>
  );
}
