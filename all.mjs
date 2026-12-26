import {readFileSync,writeFileSync,existsSync} from 'node:fs'
const out={},R={ok:[],had:[],skip:[]}
const read=f=>{if(out[f]!==undefined)return out[f];if(!existsSync(f)){R.skip.push(f+'  ->  FILE MISSING');return out[f]=null}return out[f]=readFileSync(f,'utf8').replace(/\r\n/g,'\n')}
function sub(f,a,b,done){const s=read(f);if(s==null)return;if(done&&s.includes(done))return R.had.push(f+' :: '+done)
 if(!(typeof a==='string'?s.includes(a):a.test(s)))return R.skip.push(f+'  ->  '+a)
 out[f]=typeof a==='string'?s.split(a).join(b):s.replace(a,typeof b==='function'?b:()=>b);R.ok.push(f+' :: '+(done||a))}
const gsub=(f,re,b)=>{const s=read(f);if(s!=null)out[f]=s.replace(re,b)}
const imp=(f,line)=>{const s=read(f);if(s!=null&&!s.includes(line))out[f]=line+'\n'+s}
const P='src/Pages/Public/',H=P+'Home.jsx',C=P+'CourseDetail.jsx',L=P+'PublicLayout.jsx',PL=P+'Plus.jsx',RT='src/Router.jsx',F='scripts/fetch-images.mjs',A='src/Pages/modules/admin/Admin.jsx',K='src/Pages/modules/courses/Courses.jsx',AU='src/Components/context/AuthContext.jsx',CH='src/Components/Course/CourseHero.jsx',LR='src/Pages/modules/learning/Learn.jsx',S='src/Pages/modules/studio/Studio.jsx',M='src/Components/Course/CourseModules.jsx',PH='src/Components/Shared/Ph.jsx',IS='src/Components/Shared/InstructorShowcase.jsx'
// ---- banners
sub(H,/ *<section className="grid gap-3 lg:grid-cols-2">.*\n.*\n/,' <HomeHero cms={cms}/>\n','<HomeHero')
sub(H,/ *<section className="grid min-h-64.*\n/,' <AudienceHero k={k} a={a}/>\n','<AudienceHero')
sub(H,/ *<div className="mt-12 grid gap-3 md:grid-cols-2">.*\n/,' <PromoBanners cms={cms}/>\n','<PromoBanners')
sub(C,/ *<div className="mt-10 grid gap-3 md:grid-cols-2">.*\n/,' <PromoBanners cms={cms}/>\n','<PromoBanners')
imp(H,"import HomeHero from '../../Components/Banner/HomeHero'");imp(H,"import AudienceHero from '../../Components/Banner/AudienceHero'")
imp(H,"import PromoBanners from '../../Components/Banner/PromoBanners'");imp(C,"import PromoBanners from '../../Components/Banner/PromoBanners'")
// ---- Home sections
sub(H,'<HomeHero cms={cms}/>','<WelcomeHero cs={live} us={us}/>\n <div className="mt-3"><HomeHero cms={cms}/></div>','<WelcomeHero')
sub(H,/ *<div className="mt-12 grid gap-3 md:grid-cols-3">.*\n/,' <PromoTiles/>\n','<PromoTiles/>')
sub(H,/ *<Head more=\{t\('Explore all'\)\}>.*\n/," <Head more={t('Explore all')}>{t('Explore careers')}</Head><CareerTiles cms={cms}/>\n",'<CareerTiles')
sub(H,/ *<Head id="blog">.*\n/," <Head id=\"blog\">{t('p.blogh')}</Head><BlogCards cms={cms}/>\n",'<BlogCards')
sub(H,'{more&&<span className="text-sm font-semibold text-brand">{more}</span>}','{more&&<a href="#courses" className="text-sm font-semibold text-brand hover:underline">{more}</a>}','<a href="#courses" className="text-sm')
gsub(H,/ *<Head>\{t\('Learn from our partners'\)\}<\/Head>.*\n/g,' <Partners/>\n')
sub(H,'<b className="mb-1 flex items-center justify-between">{t(k)}<ArrowRight size={16}/></b>','<a href="#courses" className="mb-1 flex items-center justify-between font-bold hover:text-brand">{t(k)}<ArrowRight size={16}/></a>','hover:text-brand">{t(k)}')
sub(H,'<b className="mb-1 flex items-center justify-between">{d}<ArrowRight size={16}/></b>','<Link to={`/?dept=${encodeURIComponent(d)}`} className="mb-1 flex items-center justify-between font-bold hover:text-brand">{d}<ArrowRight size={16}/></Link>','hover:text-brand">{d}')
sub(H,'className="h-32 w-full rounded-xl"/><b className="mt-2 block text-sm">{c.title}</b>','className="aspect-video w-full rounded-xl"/><b className="mt-2 block text-sm">{c.title}</b>','className="aspect-video w-full rounded-xl"/><b className="mt-2 block text-sm">')
sub(H,'a.feat.map(([I,h,d])=>','a.feat.map(([I,h,d],i)=>','a.feat.map(([I,h,d],i)')
sub(H,'<span className="grid h-11 w-11',`<Ph src={['plus/plus-feature-2.png','detail/detail-outcomes.jpg','plus/plus-feature-1.png','plus/plus-feature-3.png'][i]} className="mb-3 aspect-video w-full rounded-xl"/><span className="grid h-11 w-11`,"'plus/plus-feature-2.png','detail")
imp(H,"import {PromoTiles,CareerTiles,BlogCards} from '../../Components/Banner/Tiles'");imp(H,"import WelcomeHero from '../../Components/Home/WelcomeHero'");imp(H,"import Partners from '../../Components/Home/Partners'")
// ---- layout / footer / dropdown
sub(L,/ *<footer className="border-t.*\n.*<\/footer><\/div>\}/,' <SiteFooter depts={depts} live={live}/></div>}','<SiteFooter')
imp(L,"import SiteFooter from '../../Components/Shared/SiteFooter'")
gsub(L,/\{credits\.length>0&&<details.*?<\/details>\}/,'');gsub(L,/const credits=.*\n */,'');gsub(L,/import \{useImages\}.*\n/,'')
sub(L,'[ex,setEx]=useState(false),go=useNavigate()','[ex,setEx]=useState(false),exRef=useOutside(()=>setEx(false)),go=useNavigate()','exRef=useOutside')
sub(L,'<div className="relative"><button className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium hover:bg-mist" onClick={()=>setEx(!ex)}>','<div ref={exRef} className="relative"><button aria-expanded={ex} className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium hover:bg-mist" onClick={()=>setEx(!ex)}>','ref={exRef}')
imp(L,"import {useOutside} from '../../Components/hooks/useOutside'")
// ---- Plus + CourseDetail
sub(PL,'export default function Plus()',"const CTA={'Individual Courses':'/#courses','Scholar Teams':'/?for=business'}\nexport default function Plus()",'const CTA=')
sub(PL,"<Link to=\"/login\" className={`btn mt-4 w-full","<Link to={CTA[n]||'/login'} className={`btn mt-4 w-full",'CTA[n]')
sub(C,'<p className="mt-2 text-sm text-brand">Learn more about TechOf for Business</p>','<Link to="/?for=business" className="mt-2 block text-sm text-brand hover:underline">Learn more about TechOf for Business</Link>','hover:underline">Learn more')
sub(C,'<p className="mt-2 text-sm text-brand">Visit the learner help center</p>','<Link to="/info/help" className="mt-2 block text-sm text-brand hover:underline">Visit the learner help center</Link>','/info/help')
sub(C,'only={tc.id}/>','only={tc.id} onEnroll={enroll}/>','only={tc.id} onEnroll')
sub(C,/<span className="grid h-10 w-10[^>]*>\{x\.name\[0\]\}<\/span>/,'<Ph src={"home/testimonial-"+(cms.testimonials.indexOf(x)+1)+".jpg"} className="h-10 w-10 shrink-0 rounded-full"/>','indexOf(x)+1')
sub(C,'go=useNavigate(),[cs]','go=useNavigate(),[sp,setSp]=useSearchParams(),[cs]','useSearchParams(),[cs]')
sub(C,'useNavigate} from','useNavigate,useSearchParams} from','useSearchParams}')
sub(C,"const enroll=()=>go(user?.role==='student'?'/app/student/courses':'/login')","const enroll=()=>user?.role==='student'&&c.price===0?go('/app/student/courses'):setSp({buy:'1'})",'setSp({buy:')
sub(C,'<CourseHero c={c} tc={tc} onEnroll={enroll}/>',"<CourseHero c={c} tc={tc} onEnroll={enroll}/>\n {sp.get('buy')==='1'&&<PurchaseModal c={c} user={user?.role==='student'?user:null} onClose={()=>setSp({})}/>}",'<PurchaseModal c=')
imp(C,"import PurchaseModal from '../../Components/Checkout/PurchaseModal'")
// ---- routes (tolerant: object or JSX style)
sub(RT,/\{\s*path:\s*['"]\/plus['"][^}]*\}/,m=>m+",{path:'/info/:slug',element:<InfoPage/>},{path:'/blog/:id',element:<BlogPost/>}",'/blog/:id')
sub(RT,/<Route\s+path="\/plus"[^>]*\/>/,m=>m+'<Route path="/info/:slug" element={<InfoPage/>}/><Route path="/blog/:id" element={<BlogPost/>}/>','/blog/:id')
imp(RT,"import InfoPage from './Pages/Public/InfoPage'");imp(RT,"import BlogPost from './Pages/Public/BlogPost'")
// ---- photos
sub(PH,'video=false}){','video=false,hd=false}){','hd=false}')
sub(PH,'url=m&&[p?.url,',"url=m&&[hd?p?.url?.replace(/&w=\\d+&h=\\d+/,'&w=1600&h=700'):p?.url,",'hd?p?.url')
sub('src/Components/Shared/Thumb.jsx','className={`${h} w-full rounded-xl`}','className={`aspect-video w-full rounded-xl`}','aspect-video w-full rounded-xl')
gsub(PH,/title=\{p\?\.by&&url\.includes\('unsplash'\)\?'Photo: '\+p\.by\+' \/ Unsplash':undefined\} /,'')
// ---- YouTube + free courses
sub(LR,/<video key=\{cur\.k\}.*?bg-black"\/>/,'<VideoPlayer key={cur.k} src={cur.v} title={cur.t} onDone={()=>done(cur.k)} className="aspect-video w-full max-w-3xl rounded-xl bg-black"/>','<VideoPlayer')
sub(LR,'const open=i=>','const open=i=>c.price===0||','i=>c.price===0||')
imp(LR,"import VideoPlayer from '../../../Components/Shared/VideoPlayer'")
sub(M,'i===0?','(i===0||c.price===0)?','(i===0||c.price===0)?')
sub(K,'i===0||own','i===0||own||sel.price===0','own||sel.price===0')
sub(K,/onClick=\{\(\)\s*=>\s*(?:sel\.price===0\?pay\(\):)?setBuy\(true\)\}/,"onClick={()=>sel.price===0?pay():window.location.assign('/course/'+sel.id+'?buy=1')}","window.location.assign('/course/'")
for(const f of [C,CH,K]){const s=read(f);if(s!=null)out[f]=s.replace(/(?<!\?)bdt\((c|r|sel)\.price\)/g,"($1.price?bdt($1.price):'Free')")}
sub(CH,/\{t\('Enroll for Free'\)\}\s*·\s*\{[^}]*bdt\(c\.price\)[^}]*\}/,"{c.price?tx({en:'Buy this course',bn:'কোর্স কিনুন'})+' · '+bdt(c.price):tx({en:'Enroll for free',bn:'ফ্রি ভর্তি হোন'})}",'Buy this course')
sub(IS,"{t('Enroll for Free')}","{tx({en:'Enroll now',bn:'ভর্তি হোন'})}",'Enroll now')
sub(S,' <div className="glass"><DataTable',' <VideoLinks rows={rows} setCs={setCs}/>\n <div className="glass"><DataTable','<VideoLinks');imp(S,"import VideoLinks from '../../../Components/Studio/VideoLinks'")
sub(A,'  Payments:<DataTable','  Orders:<OrdersPanel/>,\n  Payments:<DataTable','<OrdersPanel/>');imp(A,"import OrdersPanel from '../../../Components/Admin/OrdersPanel'")
sub(AU,"if(!u||pw!==DEMO_PASSWORD)return{success:false,message:'Email or password is wrong.'};","if(!u||!(u.pwh?await hashPw(u.email,pw)===u.pwh:pw===DEMO_PASSWORD))return{success:false,message:'Email or password is wrong.'};",'hashPw(u.email,pw)');imp(AU,"import {hashPw} from '../utils/auth'")
const J='public/data/courses.json',jj=read(J);if(jj){const cs=JSON.parse(jj);cs.forEach(c=>{if(c.id===2||c.id===4)c.price=0});out[J]=JSON.stringify(cs,null,1)}
// ---- fetch-images
sub(F,'const each=','const face=(q,keys)=>({q,keys,w:600,h:750,face:true}),ins=(...a)=>a.map(i=>`instructors/${i}.jpg`)\nconst each=','const face=(q,keys)')
gsub(F,/^ *\{q:'south asian portrait face'.*\n/m,'');gsub(F,/^ *face\(.*\n/gm,'')
sub(F,'const JOBS=[\n',`const JOBS=[
 face('south asian male professor formal suit tie studio portrait',[...ins('u-teacher','u-super','u-admin','u-t1','u-t3')]),
 face('south asian female professor formal blazer studio portrait',[...ins('u-support','u-t0','u-t2','u-t4','u-a1')]),
 face('south asian male university student portrait smiling',['home/testimonial-1.jpg','home/testimonial-3.jpg','plus/plus-testimonial-1.jpg','plus/plus-testimonial-3.jpg',...ins('u-s1')]),
 face('south asian female university student portrait smiling',['home/testimonial-2.jpg','home/testimonial-4.jpg','plus/plus-testimonial-2.jpg',...ins('u-s0','u-s2')]),
`,'university student portrait')
sub(F,'!map[k])','!map[k]||map[k].q!==q)','map[k].q!==q');sub(F,'map[k]={id:p.id,','map[k]={q,id:p.id,','map[k]={q,')
sub(F,"...each(['home/login.jpg']","...each(['home/welcome-hero.jpg'],['university students campus learning together'],1600,900),\n ...each(['home/login.jpg']",'welcome-hero')
sub(F,"['accounting ledger calculator','economics market graph','programming code laptop','english literature books','business team meeting','digital marketing strategy','finance investment chart','physics laboratory','mathematics blackboard','sociology people community','parliament government building','bengali books library']","['accounting students calculator ledger','economics students market graph','computer science students programming','english language classroom students','management business team meeting','digital marketing team social media','finance stock market analysis','physics students laboratory experiment','mathematics students blackboard equations','sociology students group discussion','political science parliament debate students','bangla literature students reading books']",'accounting students')
sub(F,"['student exam preparation','job interview','taking notes laptop','artificial intelligence study','online exam computer','new student campus']","['student studying exam night','job interview handshake','student taking notes video lecture','student using ai chatbot laptop','student online exam laptop','new university students campus']",'student studying exam night')
sub(F,"['first day at office','career change planning','team leader meeting','hobby learning painting']","['young professional first day office smiling','woman career change laptop planning','manager leading team meeting','adult learning new skill online at home']",'young professional first day')
sub(F,"['university student laptop smiling','teacher online class']","['bangladeshi university student smiling laptop','teacher teaching online class camera']",'bangladeshi university')
// ---- needed new files
const NEED=['src/Components/Shared/VideoPlayer.jsx','src/Components/Shared/VideoModal.jsx','src/Components/Shared/InstructorShowcase.jsx','src/Components/Shared/SiteFooter.jsx','src/Components/Banner/Banner.jsx','src/Components/Banner/HomeHero.jsx','src/Components/Banner/AudienceHero.jsx','src/Components/Banner/PromoBanners.jsx','src/Components/Banner/Tiles.jsx','src/Components/Home/WelcomeHero.jsx','src/Components/Home/Partners.jsx','src/Components/Checkout/PurchaseModal.jsx','src/Components/Admin/OrdersPanel.jsx','src/Components/Studio/VideoLinks.jsx','src/Components/Course/CourseHero.jsx','src/Components/Course/CourseModules.jsx','src/Components/hooks/useOutside.js','src/Components/hooks/useImages.js','src/Components/utils/auth.js','src/Components/constants/site.js','src/Pages/Public/InfoPage.jsx','src/Pages/Public/BlogPost.jsx','public/data/orders.json','public/data/partners.json','public/data/articles.json','public/data/instructors.json']
const missing=NEED.filter(f=>!existsSync(f))
for(const [f,s] of Object.entries(out))if(s!=null&&(!existsSync(f)||readFileSync(f,'utf8').replace(/\r\n/g,'\n')!==s))writeFileSync(f,s)
console.log(`APPLIED ${R.ok.length} | ALREADY DONE ${R.had.length} | SKIPPED ${R.skip.length}`)
if(R.skip.length)console.log('\nSKIPPED (paste this list to Claude):\n'+R.skip.join('\n'))
if(missing.length)console.log('\nMISSING FILES (create from the earlier messages):\n'+missing.join('\n'))