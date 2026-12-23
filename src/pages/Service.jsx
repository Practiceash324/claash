import {Link} from 'react-router'
import data from '../data/servicePages'
const heads={'performance-marketing':['Metrics that matter','Who it can help'],'advanced-tracking':['What reliable measurement supports','Who it can help'],'marketing-consultation':['How a consultation works','Who it can help']}
export default function Service({slug}){const s=data[slug],[termsTitle,fitTitle]=heads[slug];return <>
 <section className="wrap section"><h1 className="max-w-3xl text-4xl sm:text-5xl">{s.title}</h1><p className="mt-6 max-w-2xl">{s.intro}</p><Link className="btn btn-primary mt-8" to="/contact">{s.cta}</Link></section>
 <section className="wrap section"><h2>What the work covers</h2><div className="mt-8 grid gap-x-12 md:grid-cols-2">{s.blocks.map(([h,p])=><div key={h} className="border-t border-white/15 py-5"><h3>{h}</h3><p className="mt-2 text-muted">{p}</p></div>)}</div></section>
 <section className="bg-soft text-night"><div className="wrap section"><h2>{termsTitle}</h2><dl className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{s.terms.map(([t,d])=><div key={t}><dt className="font-display text-xl text-burgundy">{t}</dt><dd>{d}</dd></div>)}</dl></div></section>
 <section className="wrap section"><h2>{fitTitle}</h2><ul className="mt-6 flex flex-wrap gap-3">{s.fit.map(f=><li key={f} className="rounded-full border border-white/20 px-4 py-2">{f}</li>)}</ul></section>
 <section className="bg-wine/60"><div className="wrap section"><p className="max-w-2xl">{s.note}</p><Link className="btn btn-primary mt-6" to="/contact">{s.cta}</Link></div></section></>}
