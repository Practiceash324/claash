import {useState} from 'react'
import {Link} from 'react-router'
import {nav} from '../../data/navigation'
export default function Header(){
 const [open,setOpen]=useState(false)
 const item=n=><Link key={n.to} to={n.to} onClick={()=>setOpen(false)} className={`${n.to==='/contact'?'btn btn-primary inline-block':'block py-2 hover:text-cyan'} text-sm`}>{n.label}</Link>
 return <header className="sticky top-0 z-20 border-b border-white/10 bg-night/85 backdrop-blur-xl">
  <div className="wrap flex flex-wrap items-center justify-between py-3">
   <Link to="/" className="font-display font-bold">Ashish Mishra</Link>
   <button className="btn lg:hidden" aria-expanded={open} aria-controls="menu" onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}</button>
   <nav id="menu" aria-label="Main" className={`${open?'block':'hidden'} w-full lg:flex lg:w-auto lg:items-center lg:gap-6`}>
    {nav.map(n=>n.children?<details key={n.label} className="relative" onClick={e=>e.target.closest('a')&&(e.currentTarget.open=false)}><summary className="cursor-pointer py-2 text-sm">{n.label}</summary><div className="pl-4 lg:absolute lg:w-64 lg:rounded-2xl lg:border lg:border-white/15 lg:bg-night lg:p-4">{n.children.map(item)}</div></details>:item(n))}
   </nav>
  </div>
 </header>
}
