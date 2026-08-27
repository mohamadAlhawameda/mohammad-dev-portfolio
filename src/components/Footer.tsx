'use client';

import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#050b18] border-t border-slate-800/50 py-12 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10 mb-10">

          {/* Brand */}
          <div>
            <div className="text-xl font-extrabold tracking-tight mb-1">
              <span className="text-white">Mohammad</span>
              <span className="text-gradient-blue font-semibold">.dev</span>
            </div>
            <p className="text-slate-500 text-sm">Full-Stack &amp; Backend Engineer</p>
            <p className="text-slate-600 text-xs mt-1">McMaster University · Hamilton, ON</p>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium">
            {[
              { label: 'About',     href: '#about' },
              { label: 'Expertise', href: '#expertise' },
              { label: 'Projects',  href: '#projects' },
              { label: 'Contact',   href: '#contact' },
              { label: 'Resume',    href: '/MohammadAlhawamdeh.pdf', external: true },
            ].map(({ label, href, external }) => (
              <a
                key={label}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="text-slate-400 hover:text-blue-400 transition-colors duration-200"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex gap-5">
            {[
              { href: 'https://github.com/mohamadAlhawameda',                   label: 'GitHub',   icon: <Github   size={20} /> },
              { href: 'https://www.linkedin.com/in/mohammad-alhawamdeh/',        label: 'LinkedIn', icon: <Linkedin size={20} /> },
              { href: 'mailto:alhawameda4@gmail.com',                            label: 'Email',    icon: <Mail     size={20} /> },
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
          </div>
        </div>

        <div className="border-t border-slate-800/50 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-600 text-xs">
            &copy; {year} Mohammad Alhawamdeh. All rights reserved.
          </p>
          <p className="text-slate-700 text-xs">
            Built with Next.js · Deployed on Vercel
          </p>
        </div>
      </div>
    </footer>
  );
}
