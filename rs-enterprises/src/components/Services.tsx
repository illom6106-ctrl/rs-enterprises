import { site } from '../config/site';
import Reveal from './Reveal';

export default function Services() {
  return (
    <section id="services" className="bg-navy/60 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Services</h2>
          <p className="mt-3 max-w-xl text-slate-400">These are unconfirmed and shown as demo content until the owner approves them.</p>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {site.services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur transition-colors hover:border-brand/40">
                <span className="rounded bg-amber-400/15 px-2 py-0.5 text-xs text-amber-300">Demo content</span>
                <h3 className="mt-3 text-xl font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-slate-400">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
