import {Link} from 'react-router'
import {seminars,testimonials,live} from '../../data/training'
import {Testimonial} from '../training/Cards'
export default function TrainingPreview(){const s=live(seminars)[0],t=live(testimonials)[0];return <section className="bg-wine/60"><div className="wrap section"><h2>Sharing knowledge beyond the classroom</h2><p className="mt-4 max-w-2xl">I have conducted digital marketing seminars in Agra, alongside my regular training work.</p><div className="mt-8 grid gap-5 md:grid-cols-2">{s&&<div className="glass p-6"><h3>{s.title}</h3><p className="mt-3">{s.institution}, {s.location}. {s.date}</p></div>}{t&&<Testimonial t={t}/>}</div><Link className="btn btn-primary mt-8" to="/training-seminars">See training and seminars</Link></div></section>}
