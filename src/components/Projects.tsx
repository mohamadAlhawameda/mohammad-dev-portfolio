'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Code2, Globe } from 'lucide-react';

type ProjectType = 'Full-Stack' | 'Backend' | 'Systems' | 'Frontend' | 'Freelance';

interface Project {
  id: number;
  title: string;
  type: ProjectType;
  status?: 'In Development' | 'Live' | 'Completed';
  description: string;
  detail: string;
  techStack: string[];
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

const TYPE_COLORS: Record<ProjectType, string> = {
  'Full-Stack': 'text-blue-400   bg-blue-500/10   border-blue-500/25',
  'Backend':    'text-cyan-400   bg-cyan-500/10   border-cyan-500/25',
  'Systems':    'text-purple-400 bg-purple-500/10 border-purple-500/25',
  'Frontend':   'text-emerald-400 bg-emerald-500/10 border-emerald-500/25',
  'Freelance':  'text-orange-400 bg-orange-500/10 border-orange-500/25',
};

const projectsData: Project[] = [
  {
    id: 7,
    title: 'Plicketz',
    type: 'Full-Stack',
    status: 'In Development',
    featured: true,
    description:
      'A full-stack event ticketing platform built from the ground up — covering every layer of the software stack.',
    detail:
      'Plicketz is a real-world ticketing platform I am actively architecting and building. The scope covers the complete engineering stack: Next.js frontend, Node.js/Express REST API, JWT + OAuth authentication with role-based permissions (organizer/buyer/admin), PostgreSQL relational data model for events, tickets, and orders, Stripe payment integration, AWS deployment, and security hardening throughout. Every design decision in this project reflects real production software thinking — not just making it work, but making it reliable, secure, and scalable.',
    techStack: ['Next.js', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'Stripe', 'AWS', 'TypeScript'],
  },
  {
    id: 1,
    title: 'Resume AI Builder',
    type: 'Full-Stack',
    status: 'Live',
    description:
      'SaaS application for AI-powered resume generation with real-time editing and live preview.',
    detail:
      'Built a full-stack SaaS product with Next.js and a Node.js/Express backend. Integrated OpenAI API for intelligent content generation, MongoDB for user sessions and persistent storage, and deployed to Vercel with environment-based configuration. Includes PDF export, live preview, and a clean editor experience.',
    techStack: ['Next.js', 'Node.js', 'Express', 'MongoDB', 'OpenAI API'],
    repoUrl: 'https://github.com/mohamadAlhawameda/resume-ai-builder',
    liveUrl: 'https://resume-ai-builder-mu.vercel.app/',
  },
  {
    id: 6,
    title: 'WebSolArch — Freelance Agency',
    type: 'Freelance',
    status: 'Live',
    description:
      'Founded and operated a freelance digital agency, helping businesses grow through custom websites, SEO, and digital strategy.',
    detail:
      'Managed the full client lifecycle: consultation, UI/UX design, development, and delivery. Built professional websites for business clients using Next.js and TypeScript, deployed to AWS EC2 with Nginx reverse proxy, SSL certificate configuration, and custom domain setup. Provided SEO optimization and digital branding to help clients attract more customers and improve their online presence. All infrastructure managed independently — from DNS to process management with PM2.',
    techStack: ['Next.js', 'TypeScript', 'AWS EC2', 'Nginx', 'Nodemailer', 'Tailwind CSS', 'SEO'],
    liveUrl: 'https://www.websolarch.com/',
  },
  {
    id: 2,
    title: 'Grade Submission API',
    type: 'Backend',
    status: 'Completed',
    description:
      'REST API for academic grade management with JWT authentication and role-based access control.',
    detail:
      'Designed and built a stateless REST API with Spring Boot and Spring Security. Implements JWT-based authentication, role-based authorization (admin / instructor / student), input validation, structured exception handling, and a clean layered architecture — Controller → Service → Repository. Follows REST conventions throughout.',
    techStack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'PostgreSQL'],
    repoUrl: 'https://github.com/mohamadAlhawameda/Grade-Submission',
  },
  {
    id: 3,
    title: 'Encrypted Chat App',
    type: 'Systems',
    status: 'Completed',
    description:
      'Real-time encrypted chat system built on Python socket programming with end-to-end SSL/TLS.',
    detail:
      'Built from the transport layer up using raw Python sockets over TCP with a custom application protocol. Implemented end-to-end SSL/TLS encryption, concurrent client handling via threading, and a Django backend for session management. No framework-level socket abstractions — full lifecycle management of the socket connection.',
    techStack: ['Python', 'Django', 'Socket Programming', 'SSL/TLS', 'Threading'],
    repoUrl: 'https://github.com/mohamadAlhawameda/Client-Server-Chat-application',
  },
  {
    id: 4,
    title: 'Workout Tracker',
    type: 'Frontend',
    status: 'Completed',
    description:
      'Geolocation-based fitness tracking app with interactive maps and OOP-driven architecture.',
    detail:
      'Built with vanilla JavaScript using an OOP class hierarchy for workout types (Running, Cycling). Integrates the Geolocation API for live position, Leaflet.js for interactive map rendering and route markers, and localStorage for persistence — demonstrating core JavaScript patterns without framework overhead.',
    techStack: ['JavaScript', 'Leaflet.js', 'Geolocation API', 'OOP', 'localStorage'],
    repoUrl: 'https://github.com/mohamadAlhawameda/Workout-Tracker-Application',
  },
  {
    id: 5,
    title: 'CareTrack Network',
    type: 'Full-Stack',
    status: 'Completed',
    description:
      'Healthcare network management system with relational data models, full CRUD, and clean MVC architecture.',
    detail:
      'Built with ASP.NET MVC and Entity Framework Code-First for a multi-entity healthcare platform. Full CRUD operations across patients, providers, and facilities with relational integrity, database migrations, and clean separation between controller logic, business rules, and data access.',
    techStack: ['C#', 'ASP.NET MVC', 'Entity Framework', 'SQL Server', 'Razor'],
    repoUrl: 'https://github.com/mohamadAlhawameda/CareTrack-Network',
  },
];

const STATUS_COLORS: Record<string, string> = {
  'In Development': 'text-amber-400  bg-amber-500/10  border-amber-500/30',
  'Live':           'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
  'Completed':      'text-slate-400  bg-slate-700/30   border-slate-600/30',
};

const allTags = Array.from(new Set(projectsData.flatMap((p) => p.techStack))).sort();

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay, duration: 0.6, ease: 'easeOut' as const },
});

export default function Projects() {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [expanded, setExpanded]       = useState<number | null>(null);

  const filtered = selectedTag
    ? projectsData.filter((p) => p.techStack.includes(selectedTag))
    : projectsData;

  return (
    <section
      id="projects"
      className="relative py-28 bg-[#0a0f1e] px-6 sm:px-12 lg:px-24 overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div {...fadeUp(0)} className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
            <Code2 size={22} />
          </div>
          <h2 className="text-4xl font-extrabold text-white">Projects</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-blue-500/30 to-transparent ml-4" />
        </motion.div>

        <motion.p {...fadeUp(0.07)} className="text-slate-400 text-lg max-w-2xl mb-12">
          Backend systems, full-stack products, freelance work, and ongoing builds — across multiple stacks and layers.
        </motion.p>

        {/* Tag filter */}
        <motion.div {...fadeUp(0.1)} className="mb-10 flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedTag(null)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all duration-200 ${
              selectedTag === null
                ? 'bg-blue-600 border-blue-600 text-white'
                : 'border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'
            }`}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all duration-200 ${
                selectedTag === tag
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'
              }`}
            >
              {tag}
            </button>
          ))}
        </motion.div>

        {/* Cards */}
        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
        >
          <AnimatePresence>
            {filtered.map((project) => {
              const isExpanded = expanded === project.id;
              const isFeatured = project.featured;

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 24 }}
                  transition={{ duration: 0.45 }}
                  className={`group relative glass rounded-2xl p-6 flex flex-col transition-all duration-300 overflow-hidden
                    ${isFeatured
                      ? 'border-blue-500/30 hover:border-blue-400/50 hover:shadow-xl hover:shadow-blue-500/10 sm:col-span-2 lg:col-span-1'
                      : 'hover:border-blue-500/20 hover:shadow-xl hover:shadow-blue-500/5'
                    }`}
                >
                  {/* Featured glow */}
                  {isFeatured && (
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 pointer-events-none" />
                  )}

                  {/* Shimmer on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none shimmer-line" />

                  {/* Badges row */}
                  <div className="flex items-center gap-2 mb-4 flex-wrap">
                    <span className={`text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full border ${TYPE_COLORS[project.type]}`}>
                      {project.type}
                    </span>
                    {project.status && (
                      <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border ${STATUS_COLORS[project.status]}`}>
                        {project.status === 'In Development' && <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400 mr-1 animate-pulse" />}
                        {project.status === 'Live' && <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1 animate-pulse" />}
                        {project.status}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors duration-200">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 text-sm leading-relaxed mb-3 flex-1">
                    {project.description}
                  </p>

                  {/* Expandable detail */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35 }}
                        className="text-slate-400 text-sm leading-relaxed mb-3 border-l-2 border-blue-500/40 pl-3 overflow-hidden"
                      >
                        {project.detail}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <button
                    onClick={() => setExpanded(isExpanded ? null : project.id)}
                    className="text-xs text-blue-400 hover:text-blue-300 font-semibold mb-4 text-left transition-colors"
                  >
                    {isExpanded ? '↑ Show less' : '↓ Engineering details'}
                  </button>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] px-2 py-0.5 rounded bg-slate-800/80 text-slate-400 border border-slate-700/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4 mt-auto pt-4 border-t border-slate-800/60">
                    {project.repoUrl && (
                      <a href={project.repoUrl} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors text-xs font-semibold">
                        <Github size={14} /> Code
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 transition-colors text-xs font-semibold">
                        <Globe size={14} /> Live Site
                      </a>
                    )}
                    {!project.repoUrl && !project.liveUrl && (
                      <span className="text-slate-600 text-xs italic">Repository coming soon</span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
