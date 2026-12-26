// Run: npm run images  (Node 20.6+). Stock faces are for demo only: use real photos before launch.
import {readFile,writeFile} from 'node:fs/promises'
const KEY=process.env.UNSPLASH_ACCESS_KEY,OUT=new URL('../public/data/images.json',import.meta.url)
if(!KEY){console.error('UNSPLASH_ACCESS_KEY missing in .env.local');process.exit(1)}
const UTM='utm_source=techof_scholar&utm_medium=referral'
const seq=(p,n,ext='jpg')=>Array.from({length:n},(_,i)=>`${p}-${i+1}.${ext}`)
const each=(keys,qs,w,h)=>keys.map((k,i)=>({q:qs[i],keys:[k],w,h}))
const face=(q,keys)=>({q,keys,w:600,h:750,face:true}),ins=(...a)=>a.map(i=>`instructors/${i}.jpg`)
const JOBS=[
 face('south asian male professor formal suit tie studio portrait',[...ins('u-teacher','u-super','u-admin','u-t1','u-t3')]),
 face('south asian female professor formal blazer studio portrait',[...ins('u-support','u-t0','u-t2','u-t4','u-a1')]),
 face('south asian male university student portrait smiling',['home/testimonial-1.jpg','home/testimonial-3.jpg','plus/plus-testimonial-1.jpg','plus/plus-testimonial-3.jpg',...ins('u-s1')]),
 face('south asian female university student portrait smiling',['home/testimonial-2.jpg','home/testimonial-4.jpg','plus/plus-testimonial-2.jpg',...ins('u-s0','u-s2')]),
 ...each(seq('courses/course',12),['accounting students calculator ledger','economics students market graph','computer science students programming','english language classroom students','management business team meeting','digital marketing team social media','finance stock market analysis','physics students laboratory experiment','mathematics students blackboard equations','sociology students group discussion','political science parliament debate students','bangla literature students reading books'],640,360),
 ...each(seq('blog/blog',6),['student studying exam night','job interview handshake','student taking notes video lecture','student using ai chatbot laptop','student online exam laptop','new university students campus'],480,260),
 ...each(seq('home/ai-series',4),['artificial intelligence','machine learning code','robot technology','data visualization screen'],480,260),
 ...each(seq('home/career',4),['accountant working','data analyst dashboard','economist financial newspaper','teacher classroom'],480,300),
 ...each(seq('home/hero-banner',2,'png'),['bangladeshi university student smiling laptop','teacher teaching online class camera'],600,500),
 ...each(['home/banner-plus.png','home/banner-teams.png'],['student headphones online learning','office team learning'],400,260),
 ...each(['home/promo-career.png','home/promo-business.png','home/promo-degree.png'],['young professional office','business presentation','graduation cap ceremony'],200,140),
 ...each(['home/for-business.png','home/for-university.png','home/for-government.png'],['corporate training workshop','university lecture hall','government office training'],800,520),
 ...each(['detail/detail-outcomes.jpg','plus/plus-hero.png','plus/plus-cta.png'],['students studying classroom','student success celebration','focused study desk'],800,420),
 ...each(seq('plus/plus-feature',3,'png'),['certificate achievement','study planner calendar','portfolio project laptop'],800,420),
 ...each([1,2,3,4].map(i=>`home/goal-${i}.jpg`),['young professional first day office smiling','woman career change laptop planning','manager leading team meeting','adult learning new skill online at home'],480,300),
  ...each(['home/welcome-hero.jpg'],['university students campus learning together'],1600,900),
 ...each(['home/login.jpg'],['students learning together laptop'],1200,400),
]
const api=async u=>{const url=new URL(u,'https://api.unsplash.com')
 if(url.origin!=='https://api.unsplash.com')throw new Error('Blocked host')
 const r=await fetch(url,{headers:{Authorization:`Client-ID ${KEY}`,'Accept-Version':'v1'},signal:AbortSignal.timeout(15000)})
 if(r.status===403||r.status===429)throw new Error('Rate limit (50/hour). Run again after 1 hour.')
 if(!r.ok)throw new Error(`Unsplash ${r.status}`)
 return r.json()}
const map=await readFile(OUT,'utf8').then(JSON.parse).catch(()=>({}))
const used=new Set(Object.values(map).map(v=>v.id))
try{for(const {q,keys,w,h,face} of JOBS){
 const todo=keys.filter(k=>!map[k]||map[k].q!==q);if(!todo.length)continue
 const {results}=await api(`/search/photos?query=${encodeURIComponent(q)}&per_page=30&content_filter=high&orientation=${face?'squarish':'landscape'}`)
 const free=results.filter(p=>!used.has(p.id))
 for(const k of todo){const p=free.shift();if(!p){console.warn('No photo:',k);continue}
  await api(p.links.download_location);used.add(p.id)
  map[k]={q,id:p.id,url:`${p.urls.raw}&w=${w}&h=${h}&fit=crop${face?'&crop=faces':''}&auto=format&q=75`,alt:(p.alt_description||q).slice(0,120),by:p.user.name,link:`${p.user.links.html}?${UTM}`}
  await writeFile(OUT,JSON.stringify(map,null,1));console.log('✓',k)}}}
catch(e){console.error(e.message);process.exitCode=1}
console.log(`${Object.keys(map).length}/${JOBS.reduce((n,j)=>n+j.keys.length,0)} photos ready`)