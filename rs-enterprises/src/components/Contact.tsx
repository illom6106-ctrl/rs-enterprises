import { site } from '../config/site';
import Reveal from './Reveal';

const rows: [string, 'phone' | 'whatsapp' | 'email' | 'address' | 'hours'][] = [['Phone', 'phone'], ['WhatsApp', 'whatsapp'], ['Email', 'email'], ['Address', 'address'], ['Opening hours', 'hours']];

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-24">
      <Reveal>
        <h2 className="text-3xl font-bold text-white sm:text-4xl">Contact</h2>
        <p className="mt-3 max-w-xl text-slate-400">Only verified details are shown. Edit them in src/config/site.ts.</p>
        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          {rows.map(([label, key]) => (
            <div key={key} className="rounded-2xl border border-white/10 bg-navy p-5">
              <dt className="text-sm text-slate-400">{label}</dt>
              <dd className="mt-1 break-words text-white">{site.contact[key] || <span className="text-amber-300">Placeholder: not yet verified</span>}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
