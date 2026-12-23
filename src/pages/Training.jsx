import {seminars,testimonials,classroom,subjects,live} from '../data/training'
import {Seminar,Testimonial,Photo} from '../sections/training/Cards'
import CTA from '../sections/home/CTA'
export default function Training(){return <>
 <section className="wrap section"><h1 className="text-4xl sm:text-5xl">Training and seminars</h1>
  <p className="mt-5 max-w-2xl">I have trained more than 5,000 learners online and offline, including students, business owners, homemakers and working professionals. I connect theory with practice, so learners understand why something works as well as how to do it.</p>
  <h2 className="mt-12">What I have taught</h2><ul className="mt-6 flex flex-wrap gap-3">{subjects.map(s=><li key={s} className="rounded-full border border-white/20 px-4 py-2">{s}</li>)}</ul></section>
 {live(seminars).length>0&&<section id="seminars" className="bg-wine/50"><div className="wrap section"><h2>Seminars and speaking engagements</h2><p className="mt-4 max-w-2xl">I have shared practical digital marketing awareness with student and academic audiences at seminars in Agra.</p><div className="mt-8 grid gap-6 md:grid-cols-2">{live(seminars).map(s=><Seminar key={s.id} s={s}/>)}</div></div></section>}
 <section className="wrap section"><h2>Classroom moments</h2>{classroom.length?<div className="mt-8 grid gap-4 md:grid-cols-3">{classroom.map(p=><Photo key={p.src} {...p}/>)}</div>:<p className="mt-6 rounded-3xl border border-dashed border-white/30 p-10">[Classroom photographs]</p>}</section>
 {live(testimonials).length>0&&<section id="experiences" className="wrap section"><h2>Student experiences</h2><div className="mt-8 grid gap-6 md:grid-cols-2">{live(testimonials).map(t=><Testimonial key={t.id} t={t}/>)}</div></section>}
 <CTA/></>}
