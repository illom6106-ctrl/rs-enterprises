import { motion } from 'framer-motion';
import { Package, Printer, Monitor, PenLine } from 'lucide-react';
import { site } from '../config/site';

const tiles = [{ I: PenLine, c: 'left-2 top-4' }, { I: Printer, c: 'right-2 top-16' }, { I: Monitor, c: 'left-10 bottom-6' }, { I: Package, c: 'right-8 bottom-0' }];

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden">
      <div className="drift absolute -left-24 top-20 h-72 w-72 rounded-full bg-electric/25 blur-3xl" />
      <div className="drift absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-brand/20 blur-3xl [animation-delay:-6s]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="mb-4 inline-block rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-sm text-brand">{site.name}, {site.location}</p>
          <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">{site.tagline}</h1>
          <p className="mt-6 max-w-lg text-lg text-slate-300">RS Enterprises is a Trincomalee business serving local customers. This page is an independent demo concept; products and services shown are samples.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <motion.a whileTap={{ scale: 0.96 }} whileHover={{ y: -2 }} href="#products" className="rounded-xl bg-brand px-6 py-3.5 text-center font-semibold text-ink shadow-lg shadow-brand/20">Explore Our Products</motion.a>
            <motion.a whileTap={{ scale: 0.96 }} whileHover={{ y: -2 }} href="#contact" className="rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-center font-semibold text-white backdrop-blur">Contact Us</motion.a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.2 }} className="relative mx-auto h-72 w-full max-w-md sm:h-96">
          <div className="absolute inset-6 rounded-[2rem] border border-white/10 bg-gradient-to-br from-electric/30 to-brand/10 backdrop-blur-md" />
          {tiles.map(({ I, c }, i) => (
            <div key={i} className={`drift absolute ${c} flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-navy/80 text-brand shadow-xl sm:h-24 sm:w-24`} style={{ animationDelay: `${-i * 3}s` }}>
              <I size={34} aria-hidden />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
