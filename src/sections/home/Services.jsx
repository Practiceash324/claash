import {Target,Activity,Compass} from 'lucide-react'
import {Link} from 'react-router'
import {services} from '../../data/navigation'
export default function Services(){return <section id="services" className="wrap section scroll-mt-16"><h2>How I can help your business</h2><div className="mt-10 grid gap-5 md:grid-cols-3">{services.map((s,i)=>{const Icon=[Target,Activity,Compass][i];return <article key={s.to} className="glass p-6"><Icon aria-hidden="true" className="mb-4 size-8 text-cyan"/><h3 className="text-xl">{s.label}</h3><p className="my-4 text-muted">{s.text}</p><Link className="link" to={s.to}>About {s.label.toLowerCase()}</Link></article>})}</div></section>}
