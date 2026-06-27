'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { User, Layers, Zap, Lock, GraduationCap, Trophy } from 'lucide-react';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay, duration: 0.65, ease: 'easeOut' as const },
});

const EDUCATION = [
  {
    school: 'McMaster University',
    degree: 'Bachelor of Software Engineering Technology',
    period: 'Graduating August 2026',
    highlight: 'B.Eng.Tech',
    accent: 'from-blue-500 to-cyan-400',
    border: 'border-blue-500/20 hover:border-blue-500/40',
  },
  {
    school: 'Humber Polytechnic',
    degree: 'Advanced Diploma in Computer Programming & Analysis',
    period: 'Graduated with Honours',
    highlight: 'Honours',
    accent: 'from-purple-500 to-pink-400',
    border: 'border-purple-500/20 hover:border-purple-500/40',
  },
];

const SKILL_CATEGORIES = [
  { label: 'Languages',      skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C#', 'SQL', 'HTML/CSS'] },
  { label: 'Backend & APIs', skills: ['Node.js', 'Express', 'Spring Boot', 'Django', '.NET Core', 'REST APIs'] },
  { label: 'Databases',      skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Apache Hive', 'Spark'] },
  { label: 'Cloud & DevOps', skills: ['AWS EC2', 'S3', 'RDS', 'Docker', 'CI/CD', 'Nginx', 'PM2'] },
  { label: 'Frontend',       skills: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'React Native'] },
  { label: 'Security & Auth', skills: ['JWT', 'Auth0', 'OAuth 2.0', 'TLS/SSL', 'CSRF/XSS', 'Rate Limiting'] },
];

const PRINCIPLES = [
  {
    icon: <Layers size={20} />,
    title: 'Systems Thinking',
    body: 'I design with the full stack in mind — how data flows from the database through the API to the client, and how each layer affects performance, security, and maintainability.',
  },
  {
    icon: <Zap size={20} />,
    title: 'Production Mindset',
    body: 'Every project I build is treated as if it goes live tomorrow. That means proper error handling, environment configuration, logging, and deployment infrastructure.',
  },
  {
    icon: <Lock size={20} />,
    title: 'Security by Default',
    body: 'I bake security in from day one — input validation, authentication flows, JWT lifecycle management, HTTPS, and protection against common attack vectors.',
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-28 bg-[#0a0f1e] px-6 sm:px-12 lg:px-24 overflow-hidden"
    >
      {/* Ambient blobs */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <motion.div {...fadeUp(0)} className="flex items-center gap-3 mb-16">
          <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
            <User size={22} />
          </div>
          <h2 className="text-4xl font-extrabold text-white">About Me</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-blue-500/30 to-transparent ml-4" />
        </motion.div>

        {/* Bio */}
        <div className="max-w-4xl space-y-5 mb-20 text-slate-400 text-lg leading-relaxed">
          {[
            `I'm a software developer who focuses on building complete products — not just UI layers, but the systems that power them. I care about backend design, API architecture, database structure, and how everything connects from the server to the cloud to the client.`,
            `I've worked across multiple stacks: Node.js, Express, Spring Boot, Django, and .NET Core on the backend; MongoDB, PostgreSQL, and MySQL for data; AWS EC2 with Nginx and PM2 for deployment. I understand what it takes to move a project from a local environment to a real server with a real domain, real SSL, and real users.`,
            `Security is something I think about from the start — not something I bolt on at the end. JWT authentication, OAuth flows, input validation, rate limiting, and HTTPS are standard parts of how I build, not optional extras.`,
          ].map((text, i) => (
            <motion.p key={i} {...fadeUp(i * 0.1)}>
              {text}
            </motion.p>
          ))}
        </div>

        {/* Education */}
        <motion.div {...fadeUp(0.08)} className="mb-20">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-blue-400 tracking-widest uppercase mb-8">
            <GraduationCap size={16} /> Education
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {EDUCATION.map(({ school, degree, period, highlight, accent, border }) => (
              <motion.div
                key={school}
                {...fadeUp(0.05)}
                className={`glass rounded-xl p-6 border transition-colors duration-300 ${border}`}
              >
                <div className={`text-xs font-bold tracking-widest uppercase mb-3 bg-gradient-to-r ${accent} bg-clip-text`}
                  style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  {highlight}
                </div>
                <h4 className="text-white font-bold text-base mb-1">{school}</h4>
                <p className="text-slate-300 text-sm mb-2">{degree}</p>
                <span className="inline-block text-xs text-slate-500 bg-slate-800/60 border border-slate-700/50 px-2.5 py-1 rounded-full">
                  {period}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Ontario Skills Competition */}
        <motion.div {...fadeUp(0.1)} className="mb-20">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-blue-400 tracking-widest uppercase mb-8">
            <Trophy size={16} /> Recognition
          </h3>
          <div className="glass rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row gap-8 items-start border border-yellow-500/15 hover:border-yellow-500/30 transition-colors duration-300">
            {/* Text */}
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 text-yellow-400 text-xs font-bold tracking-widest uppercase bg-yellow-500/10 border border-yellow-500/20 px-3 py-1 rounded-full mb-4">
                <Trophy size={12} /> Ontario Skills Competition
              </div>
              <h4 className="text-white font-bold text-xl mb-2">Coding — Ontario Skills Competition</h4>
              <p className="text-slate-400 text-sm leading-relaxed max-w-lg">
                Participated in the Ontario Skills Competition in the Coding category, competing against
                top technical students from across the province. The competition tests real-world
                programming ability, problem-solving under pressure, and software development skills.
              </p>
              <p className="text-slate-500 text-xs mt-3">Province of Ontario · Skills Canada</p>
            </div>
            {/* Certificate */}
            <div className="flex-shrink-0 w-full md:w-64">
              <div className="relative rounded-xl overflow-hidden border border-yellow-500/20 shadow-lg shadow-yellow-500/5">
                <Image
                  src="/comp.png"
                  alt="Ontario Skills Competition Certificate"
                  width={320}
                  height={240}
                  className="w-full h-auto object-cover"
                  style={{ display: 'block' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
              </div>
              <p className="text-slate-600 text-[11px] text-center mt-2">Certificate of Participation</p>
            </div>
          </div>
        </motion.div>

        {/* Skills grid */}
        <motion.div {...fadeUp(0.12)} className="mb-20">
          <h3 className="text-sm font-semibold text-blue-400 tracking-widest uppercase mb-8">
            Tech Stack
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILL_CATEGORIES.map(({ label, skills }, i) => (
              <motion.div
                key={label}
                {...fadeUp(i * 0.07)}
                className="glass rounded-xl p-5 hover:border-blue-500/25 transition-colors duration-300"
              >
                <div className="text-xs font-bold text-blue-400 tracking-widest uppercase mb-3">
                  {label}
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-2.5 py-1 rounded-md bg-slate-800/70 text-slate-300 border border-slate-700/50 hover:border-blue-500/30 hover:text-blue-300 transition-colors duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Engineering principles */}
        <motion.div {...fadeUp(0.15)}>
          <h3 className="text-sm font-semibold text-blue-400 tracking-widest uppercase mb-8">
            Engineering Principles
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRINCIPLES.map(({ icon, title, body }, i) => (
              <motion.div
                key={title}
                {...fadeUp(i * 0.1)}
                className="glass rounded-xl p-6 border-b-2 border-blue-500/20 hover:border-blue-500/50 transition-colors duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4">
                  {icon}
                </div>
                <h4 className="text-white font-semibold mb-2">{title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{body}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
