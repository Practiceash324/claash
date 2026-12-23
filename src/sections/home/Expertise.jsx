import {expertise} from '../../data/home'
export default function Expertise(){return <section className="wrap section"><h2>What I work on</h2><dl className="mt-10 grid gap-x-12 md:grid-cols-2">{expertise.map(([t,d])=><div key={t} className="border-t border-white/15 py-4"><dt className="font-display">{t}</dt><dd className="text-muted">{d}</dd></div>)}</dl></section>}
