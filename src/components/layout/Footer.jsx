import {Link} from 'react-router'
import site from '../../data/site.json'
import {nav} from '../../data/navigation'
export default function Footer(){
 return <footer className="border-t border-white/10 bg-black"><div className="wrap py-10">
  <p className="font-display font-bold">Ashish Mishra</p><p className="text-muted">Performance Marketing. Advanced Measurement. Practical Growth.</p>
  <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">{nav.flatMap(n=>n.children||n).map(n=><li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}<li><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li></ul>
 </div></footer>
}
