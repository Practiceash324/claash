import {approach} from '../../data/home'
export default function Approach(){return <section className="wrap section grid gap-10 md:grid-cols-[1fr_1.4fr]"><h2>How I approach the work</h2><ul>{approach.map(([t,d])=><li key={t} className="border-b border-white/15 py-4"><h3>{t}</h3><p className="text-muted">{d}</p></li>)}</ul></section>}
