import fs from 'node:fs'
import {render} from '../dist-ssr/entry-server.js'
import pages from '../src/data/pages.json' with {type:'json'}
import {posts} from '../src/data/posts.js'
import site from '../src/data/site.json' with {type:'json'}
for(const p of posts)pages[`/blogs/${p.slug}`]=[p.title,p.summary]
const all={...pages,'/404':['Page not found','Page not found']}
const base=fs.readFileSync('dist/index.html','utf8')
for(const [url,[title,desc]] of Object.entries(all)){
 const html=base.replace(/<title>.*?<\/title>/,`<title>${title}</title>`)
  .replace(/(name="description" content=")[^"]*/,`$1${desc}`)
  .replace(/(og:title" content=")[^"]*/,`$1${title}`)
  .replace(/(og:description" content=")[^"]*/,`$1${desc}`)
  .replace('</head>',site.url&&url!=='/404'?`<link rel="canonical" href="${site.url}${url}"></head>`:'</head>')
  .replace('<div id="root"><!--app-->',`<div id="root" data-path="${url}">${render(url)}`)
 fs.mkdirSync(`dist${url.slice(0,url.lastIndexOf('/'))}`,{recursive:true})
 fs.writeFileSync(`dist${url==='/'?'/index':url}.html`,html)
}
let robots='User-agent: *\nAllow: /\n'
if(site.url){
 fs.writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(pages).filter(u=>!u.includes('sample-post')).map(u=>`<url><loc>${site.url}${u}</loc></url>`).join('')}</urlset>`)
 robots+=`Sitemap: ${site.url}/sitemap.xml\n`
}
fs.writeFileSync('dist/robots.txt',robots)
