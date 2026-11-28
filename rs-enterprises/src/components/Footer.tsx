import { site } from '../config/site';
export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy/80">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
        <div><p className="text-lg font-bold text-white">{site.name}</p><p className="mt-2 text-slate-400">{site.location}. Everything your business needs, in one place.</p></div>
        <ul className="space-y-2">{site.nav.map((n) => (<li key={n.href}><a className="text-slate-300 hover:text-brand" href={n.href}>{n.label}</a></li>))}</ul>
        <p className="text-slate-400">{site.contact.phone || 'Phone: placeholder'}<br />{site.contact.email || 'Email: placeholder'}</p>
      </div>
      <p className="border-t border-white/10 px-5 py-5 text-center text-sm text-slate-500">&copy; {new Date().getFullYear()} {site.name}. Independent demo concept, not endorsed by the business owner.</p>
    </footer>
  );
}
