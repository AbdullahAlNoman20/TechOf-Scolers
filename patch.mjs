import {readFileSync,writeFileSync} from 'node:fs'
const out={},miss=[]
const read=f=>out[f]??=readFileSync(f,'utf8').replace(/\r\n/g,'\n')
// sub(file, find, replace, marker that proves it is already applied)
function sub(f,a,b,done){const s=read(f);if(done&&s.includes(done))return
 if(typeof a==='string'?!s.includes(a):!s.match(a))return miss.push(f+'  ->  '+a)
 out[f]=typeof a==='string'?s.split(a).join(b):s.replace(a,b)}
const H='src/Pages/Public/Home.jsx',C='src/Pages/Public/CourseDetail.jsx',L='src/Pages/Public/PublicLayout.jsx',LR='src/Pages/modules/learning/Learn.jsx',K='src/Pages/modules/courses/Courses.jsx',S='src/Pages/modules/studio/Studio.jsx',M='src/Components/Course/CourseModules.jsx',CH='src/Components/Course/CourseHero.jsx'
const imp=(f,line)=>{const s=read(f);if(!s.includes(line))out[f]=line+'\n'+s}
// banners
sub(H,/ *<section className="grid gap-3 lg:grid-cols-2">.*\n.*\n/,' <HomeHero cms={cms}/>\n','<HomeHero')
sub(H,/ *<section className="grid min-h-64.*\n/,' <AudienceHero k={k} a={a}/>\n','<AudienceHero')
sub(H,/ *<div className="mt-12 grid gap-3 md:grid-cols-2">.*\n/,' <PromoBanners cms={cms}/>\n','<PromoBanners')
sub(C,/ *<div className="mt-10 grid gap-3 md:grid-cols-2">.*\n/,' <PromoBanners cms={cms}/>\n','<PromoBanners')
imp(H,"import HomeHero from '../../Components/Banner/HomeHero'");imp(H,"import AudienceHero from '../../Components/Banner/AudienceHero'")
imp(H,"import PromoBanners from '../../Components/Banner/PromoBanners'");imp(C,"import PromoBanners from '../../Components/Banner/PromoBanners'")
// photos
sub(H,'a.feat.map(([I,h,d])=>','a.feat.map(([I,h,d],i)=>','a.feat.map(([I,h,d],i)')
sub(H,'<span className="grid h-11 w-11',`<Ph src={['plus/plus-feature-2.png','detail/detail-outcomes.jpg','plus/plus-feature-1.png','plus/plus-feature-3.png'][i]} className="mb-3 aspect-video w-full rounded-xl"/><span className="grid h-11 w-11`,"'plus/plus-feature-2.png','detail")
sub(C,/<span className="grid h-10 w-10[^>]*>\{x\.name\[0\]\}<\/span>/,'<Ph src={"home/testimonial-"+(cms.testimonials.indexOf(x)+1)+".jpg"} className="h-10 w-10 shrink-0 rounded-full"/>','indexOf(x)+1')
sub('src/Components/Shared/Ph.jsx','loading="lazy" decoding="async"',`title={p?.by&&url.includes('unsplash')?'Photo: '+p.by+' / Unsplash':undefined} loading="lazy" decoding="async"`,"'Photo: '")
// footer credit
read(L);out[L]=out[L].replace(/\{credits\.length>0&&<details.*?<\/details>\}/,'').replace(/const credits=.*\n */,'').replace(/import \{useImages\}.*\n/,'')
// YouTube + free courses
sub(LR,/<video key=\{cur\.k\}.*?bg-black"\/>/,'<VideoPlayer key={cur.k} src={cur.v} title={cur.t} onDone={()=>done(cur.k)} className="aspect-video w-full max-w-3xl rounded-xl bg-black"/>','<VideoPlayer')
sub(LR,'const open=i=>','const open=i=>c.price===0||','i=>c.price===0||')
imp(LR,"import VideoPlayer from '../../../Components/Shared/VideoPlayer'")
sub(M,'i===0?','(i===0||c.price===0)?','(i===0||c.price===0)?')
sub(K,'i===0||own','i===0||own||sel.price===0','own||sel.price===0')
sub(K,'onClick={()=>setBuy(true)}','onClick={()=>sel.price===0?pay():setBuy(true)}','sel.price===0?pay()')
for(const f of [C,CH,K])out[f]=read(f).replace(/(?<!\?)bdt\((c|r|sel)\.price\)/g,"($1.price?bdt($1.price):'Free')")
sub(S,' <div className="glass"><DataTable',' <VideoLinks rows={rows} setCs={setCs}/>\n <div className="glass"><DataTable','<VideoLinks')
imp(S,"import VideoLinks from '../../../Components/Studio/VideoLinks'")
const J='public/data/courses.json',cs=JSON.parse(read(J));cs.forEach(c=>{if(c.id===2||c.id===4)c.price=0});out[J]=JSON.stringify(cs,null,1)
if(miss.length){console.error('Not found, nothing changed:\n'+miss.join('\n'));process.exit(1)}
for(const [f,s] of Object.entries(out)){writeFileSync(f,s);console.log('ok',f)}