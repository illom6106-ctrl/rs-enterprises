import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { site } from '../config/site';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const bar = 'block h-0.5 w-6 bg-white rounded';
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <a href="#home" className="text-lg font-bold text-white">RS <span className="text-brand">Enterprises</span></a>
        <ul className="hidden gap-8 md:flex">
          {site.nav.map((n) => (<li key={n.href}><a className="text-sm text-slate-300 transition-colors hover:text-brand" href={n.href}>{n.label}</a></li>))}
        </ul>
        <button className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <motion.span className={bar} animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }} />
          <motion.span className={bar} animate={{ opacity: open ? 0 : 1 }} />
          <motion.span className={bar} animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }} />
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-white/10 bg-navy md:hidden">
            {site.nav.map((n) => (<li key={n.href}><a onClick={() => setOpen(false)} className="block px-6 py-4 text-base text-slate-200 hover:text-brand" href={n.href}>{n.label}</a></li>))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
