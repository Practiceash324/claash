// published:false hides an entry. Put media in public/images and use paths like "/images/a.webp".
export const seminars=[1,2].map(n=>({id:n,published:true,title:'[Seminar Title]',institution:'[Institution Name]',location:'Agra',date:'[Event Date]',audience:'[Audience Type]',topic:'[Seminar Topic]',description:'[Brief event description]',points:['[Key discussion point]'],
 photos:[], // {src,alt,caption}
 videos:[], // {src or url,title,poster}
 documents:[] // {url,label}
}))
export const testimonials=[{id:1,published:true,showName:false,name:'',course:'[Course or subject]',batch:'',feedback:'[Original student feedback, published with permission]',edited:false,photo:'',screenshot:'',video:'',poster:'',videoTitle:'',description:'',transcript:''}]
export const classroom=[] // {src,alt,caption}
export const subjects=['Content Marketing','Email Marketing','Website Creation','Search Engine Optimisation','Social Media Marketing','Google Ads','Meta Ads','Google Analytics 4','Google Tag Manager','Advanced Tracking Concepts']
export const live=list=>list.filter(x=>x.published)
