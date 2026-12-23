const Video=({src,url,poster,title})=>src?<figure><video controls playsInline preload="none" poster={poster} src={src} className="w-full rounded-xl"/><figcaption>{title}</figcaption></figure>:<a className="link block" href={url} target="_blank" rel="noreferrer">Watch: {title||'video'}</a>
export const Photo=({src,alt,caption})=><figure><img src={src} alt={alt} loading="lazy" className="aspect-[4/3] w-full rounded-xl object-cover"/>{caption&&<figcaption className="text-sm text-muted">{caption}</figcaption>}</figure>
export function Seminar({s}){return <article className="glass space-y-3 p-6">
 <h3 className="text-xl">{s.title}</h3><p className="text-muted">{s.institution}, {s.location}. {s.date}</p>
 <p>Topic: {s.topic}<br/>Audience: {s.audience}</p><p>{s.description}</p>
 <ul className="list-disc pl-5">{s.points.map(p=><li key={p}>{p}</li>)}</ul>
 {s.photos.length?<div className="grid grid-cols-2 gap-3">{s.photos.map(p=><Photo key={p.src} {...p}/>)}</div>:<p className="text-muted">[Event Photographs]</p>}
 {s.videos.map(v=><Video key={v.src||v.url} {...v}/>)}
 {s.documents.map(d=><a key={d.url} className="link block" href={d.url}>{d.label}</a>)}
</article>}
export function Testimonial({t}){const who=t.showName&&t.name?t.name:'Student';return <figure className="rounded-3xl border border-white/20 bg-night p-6 space-y-3">
 {t.showName&&t.photo&&<img src={t.photo} alt={who} loading="lazy" className="size-16 rounded-full object-cover"/>}
 <blockquote>{t.feedback}</blockquote>{t.edited&&<p className="text-sm text-muted">Edited summary</p>}
 <figcaption className="text-muted">{who}, {t.course} {t.batch}</figcaption>
 {t.description&&<p>{t.description}</p>}
 {t.screenshot&&<img src={t.screenshot} alt="Original message from a student" loading="lazy" className="rounded-xl"/>}
 {t.video&&<Video {...(t.video.startsWith('/')?{src:t.video}:{url:t.video})} poster={t.poster} title={t.videoTitle}/>}
 {t.transcript&&<details><summary>Transcript</summary>{t.transcript}</details>}
</figure>}
