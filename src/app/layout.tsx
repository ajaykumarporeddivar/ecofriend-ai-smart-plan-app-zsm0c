import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'EcoFriend AI Assistant — Smart Plantation Management',
  description: 'AI-powered assistant for plant care, disease detection, and personalized recommendations for gardeners.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-zinc-50 antialiased`}>
        <div className="fixed top-0 z-50 bg-zinc-900 text-zinc-100 text-xs px-4 py-2 w-full flex justify-between items-center">
          <span>⚡ Demo Mode — EcoFriend AI Assistant · Built with NEXUS OS</span>
          <Link href="/dashboard" className="text-zinc-300 hover:text-white">
            Open Dashboard →
          </Link>
        </div>
        <div className="pt-9">
          {children}
        </div>
      </body>
    </html>
  );
}