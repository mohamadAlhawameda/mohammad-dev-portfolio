import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Mohammad Alhawamdeh | Full-Stack & Backend Engineer',
  description:
    'Software engineer specializing in backend systems, REST APIs, cloud infrastructure (AWS), and full-stack development. Building production-grade applications with Node.js, Next.js, Spring Boot, and modern web technologies.',
  keywords: [
    'Mohammad Alhawamdeh',
    'Full-Stack Developer',
    'Backend Engineer',
    'Node.js',
    'React',
    'Next.js',
    'AWS',
    'Cloud Engineer',
    'Software Developer',
    'McMaster University',
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark scroll-smooth`}
    >
      <body className="bg-[#070d1a] text-slate-100 font-sans overflow-x-hidden antialiased">
        <div className="flex flex-col min-h-screen overflow-x-hidden">
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
