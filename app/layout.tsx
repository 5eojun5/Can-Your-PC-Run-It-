import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Can Your PC Run It? | Gaming Performance Analyzer',
  description:
    'Analyze your PC gaming performance. Estimate FPS, detect CPU/GPU bottlenecks, and get personalized optimization recommendations for any game.',
  keywords: [
    'gaming performance',
    'FPS calculator',
    'can my PC run it',
    'GPU benchmark',
    'CPU bottleneck',
    'game settings optimizer',
  ],
  openGraph: {
    title: 'Can Your PC Run It?',
    description: 'Analyze gaming performance, bottlenecks, and FPS in real time.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} bg-dark text-slate-100 min-h-screen antialiased`}
      >
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
