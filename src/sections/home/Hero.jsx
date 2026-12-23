import {Link} from 'react-router'
const path=['Someone clicks your ad','They act on your website','The event is tagged and checked','Analytics and ad platforms receive it','You decide what to change']
export default function Hero(){
 return <section className="hero wrap section grid items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
  <div><p className="mb-4 text-lg">I’m Ashish Mishra.</p>
   <h1 className="text-4xl sm:text-6xl">Advertising that you can <span className="gradient-text">actually measure</span></h1>
   <p className="mt-6 max-w-xl text-muted">I’m a performance marketing trainer, advanced tracking practitioner and digital marketing consultant. I help connect campaigns with reliable measurement.</p>
   <div className="mt-8 flex flex-wrap gap-3"><a className="btn btn-primary" href="#services">Explore services</a><a className="btn" href="#work">View my work</a><Link className="btn" to="/contact">Contact me</Link></div></div>
  <div className="glass p-6"><h2 className="!text-lg">From click to decision</h2>
   <ol className="mt-5 border-l-2 border-violet">{path.map(s=><li key={s} className="relative py-3 pl-6 before:absolute before:-left-[7px] before:top-6 before:size-3 before:rounded-full before:bg-cyan">{s}</li>)}</ol></div>
 </section>
}
