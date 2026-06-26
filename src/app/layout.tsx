import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/ThemeProvider';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Interview Master — Ace Your Tech Interviews',
    template: '%s | Interview Master',
  },
  description:
    'Practice MCQ questions, take mock tests, and track your progress across JavaScript, React, Node.js, and more.',
  keywords: ['interview preparation', 'coding interview', 'MCQ', 'mock test', 'JavaScript', 'React'],
  openGraph: {
    title: 'Interview Master',
    description: 'Ace your tech interviews with practice questions and mock tests.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <Providers>{children}</Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
