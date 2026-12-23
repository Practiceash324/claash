import {Link} from 'react-router'
import site from '../data/site.json'
import {subjects} from '../data/training'
import {story,skills,beliefs} from '../data/about'
const List=({title,items,note})=><section className="wrap section"><h2>{title}</h2>{note&&<p className="mt-4 max-w-2xl text-muted">{note}</p>}<ul className="mt-8 grid gap-x-10 sm:grid-cols-2">{items.map(x=><li key={x} className="border-t border-white/15 py-3">{x}</li>)}</ul></section>
export default function About(){return <>
 <section className="hero wrap section grid items-center gap-10 md:grid-cols-[1.5fr_1fr]"><div><h1 className="max-w-3xl text-4xl sm:text-5xl">I teach digital marketing, and I implement it</h1><p className="mt-6 max-w-2xl">I’m Ashish Mishra, a performance marketing trainer, advanced tracking practitioner and consultant. What interests me is the link between an ad, what a person does next and the decision that follows.</p></div>{site.photo?<img src={site.photo} alt="Ashish Mishra" className="aspect-[4/5] w-full rounded-3xl object-cover"/>:<div className="glass grid aspect-[4/5] place-items-center p-6">[Your photograph]</div>}</section>
 {story.map(([h,p],i)=><section key={h} className={i%2?'bg-soft text-night':'bg-wine/50'}><div className="wrap section grid gap-6 md:grid-cols-2"><h2>{h}</h2><p>{p}</p></div></section>)}
 <List title="What I have taught" items={subjects}/>
 <List title="Practical expertise" items={skills} note="These are areas of practical interest and experience. My focus is marketing implementation; I don’t present myself as a software engineer."/>
 <section className="bg-wine/50"><div className="wrap section"><h2>How I teach</h2><p className="my-5 max-w-2xl">I have trained more than 5,000 learners online and offline. I break complex ideas into real scenarios and structured steps, and explain why each one matters. Seminars and student feedback are part of that record.</p><Link className="btn btn-primary" to="/training-seminars">See training and seminars</Link></div></section>
 <List title="What I believe in" items={beliefs}/>
 <section className="wrap section"><h2>What I’m exploring</h2><p className="mt-4 max-w-2xl">AI, marketing technology, automation and prompt engineering are interests I’m exploring as the field changes. They are not services I currently sell.</p></section></>}
