import HeroSection from '@/components/home/HeroSection';
import FeatureCards from '@/components/home/FeatureCards';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <FeatureCards />

      {/* CTA Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute inset-0 opacity-5"
            style={{
              background:
                'linear-gradient(135deg, #22d3ee 0%, #8b5cf6 50%, #4ade80 100%)',
            }}
          />
        </div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to analyze your{' '}
            <span className="text-gradient">rig?</span>
          </h2>
          <p className="text-slate-400 text-lg mb-10">
            Select your CPU, GPU, and game — get a full performance breakdown in
            seconds.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/analyzer"
              className="btn-primary text-base py-4 px-10 inline-block text-center"
            >
              Start Analysis
            </Link>
            <Link
              href="/compare"
              className="btn-ghost text-base py-4 px-10 inline-block text-center"
            >
              Compare Two PCs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
