import { motion } from 'framer-motion';
import { PenLine, Briefcase, Monitor, Printer, Package, ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { site } from '../config/site';
import Reveal from './Reveal';

const icons: Record<string, LucideIcon> = { pen: PenLine, brief: Briefcase, mon: Monitor, print: Printer, box: Package };

export default function Products() {
  return (
    <section id="products" className="mx-auto max-w-6xl px-5 py-24">
      <Reveal>
        <h2 className="text-3xl font-bold text-white sm:text-4xl">Product categories</h2>
        <p className="mt-3 max-w-xl text-slate-400">Sample categories only. Real inventory, brands and prices are not shown until verified by the owner.</p>
      </Reveal>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {site.categories.map((c, i) => {
          const I = icons[c.icon] ?? Package;
          return (
            <Reveal key={c.title} delay={i * 0.07}>
              <motion.article whileHover={{ y: -6 }} className="group h-full overflow-hidden rounded-3xl border border-white/10 bg-navy shadow-xl">
                <div className="flex h-36 items-center justify-center bg-gradient-to-br from-electric/30 via-navy to-brand/20 text-brand transition-transform duration-500 group-hover:scale-105"><I size={48} aria-hidden /></div>
                <div className="p-6">
                  <span className="rounded bg-amber-400/15 px-2 py-0.5 text-xs text-amber-300">Sample</span>
                  <h3 className="mt-3 text-xl font-semibold text-white">{c.title}</h3>
                  <p className="mt-2 text-slate-400">{c.text}</p>
                  <a href="#contact" className="mt-4 inline-flex min-h-11 items-center gap-2 font-medium text-brand">Explore <ArrowRight size={16} aria-hidden /></a>
                </div>
              </motion.article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
