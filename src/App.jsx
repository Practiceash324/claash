import {useEffect} from 'react'
import {Routes,Route,useLocation} from 'react-router'
import pages from './data/pages.json'
import About from './pages/About'
import Service from './pages/Service'
import servicePages from './data/servicePages'
import Training from './pages/Training'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Blogs from './pages/Blogs'
import Post from './pages/Post'
import Contact from './pages/Contact'
import {posts} from './data/posts'
export default function App(){
 const {pathname}=useLocation()
 useEffect(()=>{window.scrollTo(0,0);const p=pathname.replace(/(.)\/$/,'$1');document.title=pages[p]?.[0]||posts.find(x=>`/blogs/${x.slug}`===p)?.title||'Page not found'},[pathname])
 return <><Header/><main><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/training-seminars" element={<Training/>}/>{Object.keys(servicePages).map(k=><Route key={k} path={`/services/${k}`} element={<Service key={k} slug={k}/>}/>)}<Route path="/blogs" element={<Blogs/>}/>{posts.map(p=><Route key={p.slug} path={`/blogs/${p.slug}`} element={<Post post={p}/>}/>)}<Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes></main><Footer/></>}
