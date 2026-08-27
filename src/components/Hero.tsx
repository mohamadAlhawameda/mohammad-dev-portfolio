'use client';

import Image from 'next/image';
import { useEffect, useState, useCallback } from 'react';
import { motion, useAnimation } from 'framer-motion';
import Particles from '@tsparticles/react';
import type { RecursivePartial, IOptions } from '@tsparticles/engine';
import { Github, Linkedin, Mail, Send, Code2, ArrowDown, FileText, Server, Cloud, Shield } from 'lucide-react';

const particleOptions: RecursivePartial<IOptions> = {
  fullScreen: { enable: false },
  fpsLimit: 60,
  particles: {
    number: { value: 55, density: { enable: true } },
    color: { value: ['#3b82f6', '#06b6d4', '#8b5cf6'] },
    shape: { type: 'circle' },
    opacity: { value: 0.12 },
    size: { value: 1.8 },
    links: {
      enable: true,
      distance: 160,
      color: '#3b82f6',
      opacity: 0.07,
      width: 1,
    },
    move: {
      enable: true,
      speed: 0.7,
      direction: 'none' as const,
      outModes: 'out' as const,
    },
  },
  interactivity: {
    events: { onHover: { enable: true, mode: 'repulse' } },
    modes: { repulse: { distance: 90, duration: 0.4 } },
  },
  detectRetina: true,
};

const TYPEWRITER_TEXTS = [
  'production-grade APIs.',
  'full-stack applications.',
  'cloud infrastructure.',
  'secure backend systems.',
  'end-to-end products.',
];

function Typewriter({ texts }: { texts: string[] }) {
  const [text, setText]           = useState('');
  const [idx, setIdx]             = useState(0);
  const [charIdx, setCharIdx]     = useState(0);
  const [isDeleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[idx];
    const timeout = setTimeout(() => {
      if (isDeleting) {
        setText(current.substring(0, charIdx - 1));
        setCharIdx((p) => p - 1);
      } else {
        setText(current.substring(0, charIdx + 1));
        setCharIdx((p) => p + 1);
      }
      if (!isDeleting && charIdx === current.length) {
        setTimeout(() => setDeleting(true), 1600);
      } else if (isDeleting && charIdx === 0) {
        setDeleting(false);
        setIdx((p) => (p + 1) % texts.length);
      }
    }, isDeleting ? 35 : 72);
    return () => clearTimeout(timeout);
  }, [charIdx, idx, isDeleting, texts]);

  return (
    <span className="text-gradient font-bold">
      {text}
      <span className="animate-blink text-blue-400">|</span>
    </span>
  );
}

const STATS = [
  { value: '2+',  label: 'Years Building' },
  { value: '10+', label: 'Projects Built' },
];

const PILLS = [
  { icon: <Server size={12} />, label: 'Backend-First' },
  { icon: <Cloud  size={12} />, label: 'Cloud-Ready' },
  { icon: <Shield size={12} />, label: 'Security-Aware' },
];

export default function Hero() {
  const controls = useAnimation();

  const onMouseMove = useCallback((e: MouseEvent) => {
    const x = (e.clientX / window.innerWidth  - 0.5) * 7;
    const y = (e.clientY / window.innerHeight - 0.5) * 7;
    controls.start({ rotateX: -y, rotateY: x, transition: { type: 'spring', stiffness: 55, damping: 15 } });
  }, [controls]);

  useEffect(() => {
    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [onMouseMove]);

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden bg-[#070d1a] bg-grid flex flex-col px-4 sm:px-8 md:px-12 lg:px-24 pt-[88px] pb-24"
    >
      {/* Particles */}
      <Particles options={particleOptions} className="absolute inset-0 -z-10 w-full h-full" />

      {/* Ambient blobs */}
      <div className="absolute -top-20 -left-40  w-[500px] h-[500px] bg-blue-600/8   rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0  -right-40 w-[500px] h-[500px] bg-cyan-500/6   rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2   left-1/2  w-[700px] h-[700px] bg-purple-600/4 rounded-full blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2" />

      {/* Floating tech icons */}
      <motion.img src="/react.svg" alt="React" draggable={false}
        className="absolute top-24 right-10 sm:right-24 w-10 sm:w-12 opacity-15 pointer-events-none"
        animate={{ y: [0, -14, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.img src="/node.svg" alt="Node.js" draggable={false}
        className="absolute bottom-36 left-6 sm:left-20 w-12 sm:w-14 opacity-10 pointer-events-none"
        animate={{ y: [0, 10, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.img src="/aws.svg" alt="AWS" draggable={false}
        className="absolute top-1/2 left-4 sm:left-12 w-12 sm:w-14 opacity-10 pointer-events-none"
        animate={{ y: [0, -18, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }} />

      {/* Main content */}
      <div className="w-full max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20 z-10 flex-1">

        {/* ── Left ── */}
        <div className="flex-1 text-center lg:text-left">

          {/* Available badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mb-5 inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-sm text-emerald-400 border border-emerald-500/20"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Available for New Opportunities
          </motion.div>

          {/* Name */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-tight"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Mohammad<br />
            <span className="text-gradient">Alhawamdeh</span>
          </motion.h1>

          {/* Typewriter */}
          <motion.p
            className="mt-4 text-xl sm:text-2xl text-slate-300 font-medium min-h-[2rem]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.8 }}
          >
            I build <Typewriter texts={TYPEWRITER_TEXTS} />
          </motion.p>

          {/* Description */}
          <motion.p
            className="mt-4 text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            4th-year Software Engineering student at McMaster University. I design,
            build, and ship complete software products — from database schema to cloud
            deployment.
          </motion.p>

          {/* Pill tags */}
          <motion.div
            className="mt-5 flex flex-wrap gap-2 justify-center lg:justify-start"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            {PILLS.map(({ icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-blue-300 border border-blue-500/25 bg-blue-500/8"
              >
                {icon} {label}
              </span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.8 }}
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-7 py-3 rounded-full font-semibold shadow-lg shadow-blue-700/30 hover:shadow-blue-500/40 hover:shadow-xl transition-all duration-300"
            >
              Get In Touch <Send size={15} />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 glass border border-slate-700/60 hover:border-blue-500/50 text-slate-200 hover:text-blue-300 px-7 py-3 rounded-full font-semibold transition-all duration-300"
            >
              View Projects <Code2 size={15} />
            </a>
            <a
              href="/MohammadAlhawamdeh.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 glass border border-slate-700/60 hover:border-slate-500 text-slate-300 hover:text-white px-7 py-3 rounded-full font-semibold transition-all duration-300"
            >
              Resume <FileText size={15} />
            </a>
          </motion.div>

          {/* Socials */}
          <motion.div
            className="mt-7 flex gap-5 justify-center lg:justify-start"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            {[
              { href: 'https://github.com/mohamadAlhawameda', label: 'GitHub',   icon: <Github   size={22} /> },
              { href: 'https://www.linkedin.com/in/mohammad-alhawamdeh/', label: 'LinkedIn', icon: <Linkedin size={22} /> },
              { href: 'mailto:alhawameda4@gmail.com', label: 'Email',    icon: <Mail     size={22} /> },
            ].map(({ href, label, icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                aria-label={label}
                className="text-slate-500 hover:text-blue-400 transition-colors duration-200"
              >
                {icon}
              </a>
            ))}
          </motion.div>

          {/* Stats */}
          <motion.div
            className="mt-10 flex gap-8 justify-center lg:justify-start border-t border-slate-800/60 pt-8"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.6 }}
          >
            {STATS.map(({ value, label }) => (
              <div key={label} className="text-center lg:text-left">
                <div className="text-2xl font-extrabold text-white">{value}</div>
                <div className="text-xs text-slate-500 mt-0.5">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── Photo ── */}
        <motion.div
          className="relative w-52 sm:w-64 md:w-72 lg:w-80 aspect-square flex-shrink-0"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {/* Outer glow */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500 via-cyan-400 to-purple-600 opacity-20 blur-2xl scale-125 animate-glow" />
          {/* Gradient ring */}
          <div className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-tr from-blue-500 via-cyan-400 to-purple-600">
            <div className="w-full h-full rounded-full bg-[#070d1a]" />
          </div>
          {/* Photo with 3D tilt */}
          <motion.div
            animate={controls}
            className="absolute inset-[3px] rounded-full overflow-hidden"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <Image
              src="/image.jpeg"
              alt="Mohammad Alhawamdeh"
              fill
              priority
              style={{ objectFit: 'cover' }}
              draggable={false}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-600 hover:text-blue-400 transition-colors z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.6 }}
        aria-label="Scroll down"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <ArrowDown size={18} />
        </motion.div>
      </motion.a>
    </section>
  );
}
