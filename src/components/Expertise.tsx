'use client';

import { motion } from 'framer-motion';
import {
  Server,
  Cloud,
  Globe,
  ShieldCheck,
  Database,
  GitBranch,
  Lock,
  Zap,
  Box,
  Key,
  Cpu,
  LayoutTemplate,
} from 'lucide-react';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay, duration: 0.65, ease: 'easeOut' as const },
});

const DOMAINS = [
  {
    icon: <Server size={28} />,
    accent: 'from-blue-500 to-cyan-400',
    border: 'hover:border-blue-500/40',
    title: 'Backend Engineering',
    description:
      'Building the engine behind the product. I architect RESTful APIs from the ground up — request routing, middleware chains, data validation, error handling, and response design.',
    items: [
      { icon: <Box size={14} />,      text: 'REST API design & versioning' },
      { icon: <Database size={14} />, text: 'Relational & document DB modeling' },
      { icon: <Key size={14} />,      text: 'JWT auth, roles, and permissions' },
      { icon: <Zap size={14} />,      text: 'Webhooks, queues, background jobs' },
    ],
    stack: ['Node.js', 'Express', 'Spring Boot', 'Django', '.NET Core'],
  },
  {
    icon: <Cloud size={28} />,
    accent: 'from-cyan-400 to-teal-400',
    border: 'hover:border-cyan-500/40',
    title: 'Cloud & Infrastructure',
    description:
      'Deploying real applications to real servers. I configure cloud instances, manage domains, set up SSL, write environment configs, and keep production running reliably.',
    items: [
      { icon: <Cpu size={14} />,         text: 'AWS EC2 provisioning & configuration' },
      { icon: <Box size={14} />,          text: 'S3 file storage, RDS managed databases' },
      { icon: <GitBranch size={14} />,    text: 'CI/CD pipelines for automated deploys' },
      { icon: <Lock size={14} />,         text: 'Nginx reverse proxy, PM2 process mgmt' },
    ],
    stack: ['AWS EC2', 'S3', 'RDS', 'Docker', 'Nginx', 'PM2'],
  },
  {
    icon: <Globe size={28} />,
    accent: 'from-purple-500 to-pink-400',
    border: 'hover:border-purple-500/40',
    title: 'Full-Stack Products',
    description:
      'Owning the full lifecycle from database schema to deployed UI. I build complete products — not handed-off pieces — with clean separation between client, API, and data layers.',
    items: [
      { icon: <LayoutTemplate size={14} />, text: 'Next.js SSR, SSG, App Router' },
      { icon: <Zap size={14} />,            text: 'API-first architecture, typed contracts' },
      { icon: <Database size={14} />,       text: 'Data modeling, migrations, seeding' },
      { icon: <Box size={14} />,            text: 'Email, file uploads, payment hooks' },
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Nodemailer'],
  },
  {
    icon: <ShieldCheck size={28} />,
    accent: 'from-emerald-500 to-green-400',
    border: 'hover:border-emerald-500/40',
    title: 'Security & Reliability',
    description:
      "Writing software that doesn't break or leak. I implement authentication properly, sanitize inputs, protect against common vulnerabilities, and build systems that handle failure gracefully.",
    items: [
      { icon: <Lock size={14} />,       text: 'JWT, OAuth 2.0, Auth0 integration' },
      { icon: <ShieldCheck size={14} />, text: 'CSRF, XSS, SQL injection prevention' },
      { icon: <Key size={14} />,        text: 'HTTPS, TLS/SSL, secret management' },
      { icon: <Zap size={14} />,        text: 'Rate limiting, logging, error tracking' },
    ],
    stack: ['JWT', 'Auth0', 'TLS/SSL', 'OWASP', 'Socket.io'],
  },
];

export default function Expertise() {
  return (
    <section
      id="expertise"
      className="relative py-28 bg-[#070d1a] bg-grid px-6 sm:px-12 lg:px-24 overflow-hidden"
    >
      {/* Ambient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/4 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div {...fadeUp(0)} className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
            <Server size={22} />
          </div>
          <h2 className="text-4xl font-extrabold text-white">What I Build</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-blue-500/30 to-transparent ml-4" />
        </motion.div>

        <motion.p {...fadeUp(0.08)} className="text-slate-400 text-lg max-w-2xl mb-16">
          I don&apos;t just write code — I build systems. Here&apos;s where my engineering depth lives.
        </motion.p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DOMAINS.map(({ icon, accent, border, title, description, items, stack }, i) => (
            <motion.div
              key={title}
              {...fadeUp(i * 0.1)}
              className={`group relative glass rounded-2xl p-7 transition-all duration-300 hover:shadow-xl ${border} overflow-hidden`}
            >
              {/* Shimmer on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none shimmer-line" />

              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-5 bg-gradient-to-br ${accent} bg-opacity-10 text-white`}
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <span className={`bg-gradient-to-br ${accent} bg-clip-text`} style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  {icon}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-5">{description}</p>

              {/* Capability list */}
              <ul className="space-y-2 mb-6">
                {items.map(({ icon: itemIcon, text }) => (
                  <li key={text} className="flex items-center gap-2 text-slate-300 text-sm">
                    <span className="text-blue-400 flex-shrink-0">{itemIcon}</span>
                    {text}
                  </li>
                ))}
              </ul>

              {/* Stack pills */}
              <div className="flex flex-wrap gap-2">
                {stack.map((s) => (
                  <span
                    key={s}
                    className="text-xs px-2.5 py-1 rounded-md bg-slate-800/80 text-slate-400 border border-slate-700/50"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
