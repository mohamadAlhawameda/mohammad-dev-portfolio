'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Linkedin, Github, Send, Calendar, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [calendlyOpen, setCalendlyOpen] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        const data = await res.json();
        setErrorMessage(data.error || 'Something went wrong');
        setStatus('error');
      }
    } catch {
      setErrorMessage('Network error — please try again');
      setStatus('error');
    }
  };

  const inputClass =
    'w-full px-4 py-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/30 transition-all duration-200 text-sm';

  return (
    <section id="contact" className="relative py-28 bg-[#0a0f1e] px-6 sm:px-12 lg:px-24 overflow-hidden">
      {/* Ambient */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: 'easeOut' as const }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
            <MessageSquare size={22} />
          </div>
          <h2 className="text-4xl font-extrabold text-white">Get In Touch</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-blue-500/30 to-transparent ml-4" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08, duration: 0.6, ease: 'easeOut' as const }}
          className="text-slate-400 text-lg max-w-xl mb-10"
        >
          Open to full-time roles, contract work, and interesting projects. Let&apos;s talk.
        </motion.p>

        {/* Schedule button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.12, duration: 0.6, ease: 'easeOut' as const }}
          className="mb-12"
        >
          <button
            onClick={() => setCalendlyOpen(true)}
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-3 rounded-full shadow-lg shadow-emerald-700/25 hover:shadow-emerald-500/30 transition-all duration-300"
          >
            <Calendar size={18} /> Schedule a Meeting
          </button>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-12">

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.65, ease: 'easeOut' as const }}
            className="md:w-1/3 space-y-6"
          >
            <p className="text-slate-400 leading-relaxed text-sm">
              Whether you have a role in mind, a project to discuss, or just want to connect — my inbox is open.
            </p>
            <div className="space-y-4">
              {[
                { icon: <Mail size={18} />,    href: 'mailto:alhawameda4@gmail.com',                         label: 'alhawameda4@gmail.com' },
                { icon: <Phone size={18} />,   href: 'tel:+16477394894',                                     label: '+1 (647) 739-4894' },
                { icon: <Linkedin size={18} />, href: 'https://linkedin.com/in/mohammad-alhawamdeh',          label: 'linkedin.com/in/mohammad-alhawamdeh' },
                { icon: <Github size={18} />,  href: 'https://github.com/mohamadAlhawameda',                 label: 'github.com/mohamadAlhawameda' },
              ].map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-3 text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm"
                >
                  <span className="text-blue-400 flex-shrink-0">{icon}</span>
                  {label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.65, ease: 'easeOut' as const }}
            className="md:w-2/3 flex flex-col gap-4 glass rounded-2xl p-8"
            noValidate
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input type="text" name="name" placeholder="Your Name" className={inputClass} required value={formData.name} onChange={handleChange} />
              <input type="email" name="email" placeholder="Your Email" className={inputClass} required value={formData.email} onChange={handleChange} />
            </div>
            <input type="text" name="subject" placeholder="Subject" className={inputClass} required value={formData.subject} onChange={handleChange} />
            <textarea name="message" rows={6} placeholder="Your Message" className={`${inputClass} resize-none`} required value={formData.message} onChange={handleChange} />

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={status === 'loading'}
              className={`inline-flex items-center justify-center gap-2 font-semibold rounded-xl px-6 py-3 transition-all duration-300 shadow-lg ${
                status === 'loading'
                  ? 'bg-blue-700 cursor-not-allowed text-white/70'
                  : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-700/25 hover:shadow-blue-500/30'
              }`}
            >
              {status === 'loading' ? 'Sending…' : 'Send Message'} <Send size={16} />
            </motion.button>

            {status === 'success' && (
              <p className="text-emerald-400 text-sm font-medium">Message sent — I&apos;ll get back to you soon.</p>
            )}
            {status === 'error' && (
              <p className="text-red-400 text-sm font-medium">Error: {errorMessage}</p>
            )}
          </motion.form>
        </div>
      </div>

      {/* Calendly Modal */}
      <AnimatePresence>
        {calendlyOpen && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCalendlyOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="glass rounded-2xl p-4 w-full max-w-3xl shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setCalendlyOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-slate-700/60 text-slate-300 hover:text-white hover:bg-slate-600 transition-colors text-lg font-bold"
                aria-label="Close"
              >
                ×
              </button>
              <iframe
                src="https://calendly.com/websolarch/30min"
                className="w-full h-[500px] sm:h-[600px] rounded-xl"
                frameBorder="0"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
