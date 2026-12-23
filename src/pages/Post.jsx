import {Link} from 'react-router'
export default function Post({post}){return <article className="wrap section max-w-3xl"><h1 className="text-4xl">{post.title}</h1><p className="mt-3 text-muted">{post.date}</p>{post.body.map((t,i)=><p key={i} className="mt-5">{t}</p>)}<Link className="link mt-10 inline-block" to="/blogs">All blogs</Link></article>}
