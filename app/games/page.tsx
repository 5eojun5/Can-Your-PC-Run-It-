import Link from 'next/link';
import { GAMES } from '@/lib/hardware-data';

const GENRE_COLORS: Record<string, string> = {
  RPG: 'text-brand-violet bg-brand-violet/10 border-brand-violet/20',
  FPS: 'text-brand-cyan bg-brand-cyan/10 border-brand-cyan/20',
  'Battle Royale': 'text-brand-orange bg-brand-orange/10 border-brand-orange/20',
  MOBA: 'text-brand-green bg-brand-green/10 border-brand-green/20',
  Sandbox: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  Action: 'text-brand-red bg-brand-red/10 border-brand-red/20',
  'Action RPG': 'text-pink-400 bg-pink-400/10 border-pink-400/20',
};

const GAME_ICONS: Record<string, string> = {
  'Cyberpunk 2077': '🌆',
  'Valorant': '🎯',
  'Minecraft': '⛏️',
  'GTA V': '🚗',
  'Fortnite': '🏝️',
  'Apex Legends': '🔥',
  'League of Legends': '⚔️',
  'Counter-Strike 2': '💣',
  'Elden Ring': '🗡️',
};

export default function GamesPage() {
  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <p className="section-label mb-3">Browse</p>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-3">
            Game <span className="text-gradient">Database</span>
          </h1>
          <p className="text-slate-400 text-lg">
            Select any game below to analyze it with your hardware.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GAMES.map((game) => (
            <Link key={game.id} href={`/analyzer?game=${game.slug}`}>
              <div className="glass-card-hover p-6 h-full group">
                <div className="text-4xl mb-4">{GAME_ICONS[game.name] || '🎮'}</div>
                <h3 className="text-lg font-semibold text-slate-100 mb-1 group-hover:text-brand-cyan transition-colors">
                  {game.name}
                </h3>
                <div className="flex items-center gap-2 mb-4">
                  <span
                    className={`text-xs px-2 py-0.5 rounded-md border font-medium ${
                      GENRE_COLORS[game.genre] || 'text-slate-400 bg-slate-400/10 border-slate-400/20'
                    }`}
                  >
                    {game.genre}
                  </span>
                  <span className="text-xs text-slate-500">{game.releaseYear}</span>
                </div>

                <div className="space-y-2 text-sm text-slate-400">
                  <div className="flex justify-between">
                    <span>GPU-bound</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-brand-cyan rounded-full"
                          style={{ width: `${game.gpuWeight * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-500 w-8">{Math.round(game.gpuWeight * 100)}%</span>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span>CPU-bound</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-brand-violet rounded-full"
                          style={{ width: `${game.cpuWeight * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-500 w-8">{Math.round(game.cpuWeight * 100)}%</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  {game.dlssSupport && (
                    <span className="text-xs bg-brand-green/10 text-brand-green px-2 py-0.5 rounded">
                      DLSS
                    </span>
                  )}
                  {game.rayTracing && (
                    <span className="text-xs bg-brand-violet/10 text-brand-violet px-2 py-0.5 rounded">
                      Ray Tracing
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
