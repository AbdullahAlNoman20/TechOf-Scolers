import {readFileSync,writeFileSync} from 'node:fs'
const out={},miss=[]
const read=f=>out[f]??=readFileSync(f,'utf8').replace(/\r\n/g,'\n')
function sub(f,a,b,done){const s=read(f);if(done&&s.includes(done))return
 if(typeof a==='string'?!s.includes(a):!s.match(a))return miss.push(f+'  ->  '+a)
 out[f]=typeof a==='string'?s.split(a).join(b):s.replace(a,b)}
const imp=(f,line)=>{const s=read(f);if(!s.includes(line))out[f]=line+'\n'+s}
const H='src/Pages/Public/Home.jsx',C='src/Pages/Public/CourseDetail.jsx',L='src/Pages/Public/PublicLayout.jsx',R='src/Router.jsx',F='scripts/fetch-images.mjs',A='src/Pages/modules/admin/Admin.jsx',K='src/Pages/modules/courses/Courses.jsx',AU='src/Components/context/AuthContext.jsx',CH='src/Components/Course/CourseHero.jsx'
// Home: welcome hero, partners, arrows, taller images
sub(H,'<HomeHero cms={cms}/>','<WelcomeHero cs={live} us={us}/>\n <div className="mt-3"><HomeHero cms={cms}/></div>','<WelcomeHero')
read(H);out[H]=out[H].replace(/ *<Head>\{t\('Learn from our partners'\)\}<\/Head>.*\n/g,' <Partners/>\n')
sub(H,'<b className="mb-1 flex items-center justify-between">{t(k)}<ArrowRight size={16}/></b>','<a href="#courses" className="mb-1 flex items-center justify-between font-bold hover:text-brand">{t(k)}<ArrowRight size={16}/></a>','className="mb-1 flex items-center justify-between font-bold hover:text-brand">{t(k)}')
sub(H,'<b className="mb-1 flex items-center justify-between">{d}<ArrowRight size={16}/></b>','<Link to={`/?dept=${encodeURIComponent(d)}`} className="mb-1 flex items-center justify-between font-bold hover:text-brand">{d}<ArrowRight size={16}/></Link>','className="mb-1 flex items-center justify-between font-bold hover:text-brand">{d}')
sub(H,'className="h-32 w-full rounded-xl"/><b className="mt-2 block text-sm">{c.title}</b>','className="aspect-video w-full rounded-xl"/><b className="mt-2 block text-sm">{c.title}</b>','className="aspect-video w-full rounded-xl"/><b className="mt-2 block text-sm">')
imp(H,"import WelcomeHero from '../../Components/Home/WelcomeHero'");imp(H,"import Partners from '../../Components/Home/Partners'")
// routes + navbar dropdown
sub(R,"{path:'/info/:slug',element:<InfoPage/>}","{path:'/info/:slug',element:<InfoPage/>},{path:'/blog/:id',element:<BlogPost/>}",'/blog/:id');imp(R,"import BlogPost from './Pages/Public/BlogPost'")
sub(L,'[ex,setEx]=useState(false),go=useNavigate()','[ex,setEx]=useState(false),exRef=useOutside(()=>setEx(false)),go=useNavigate()','exRef=useOutside')
sub(L,'<div className="relative"><button className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium hover:bg-mist" onClick={()=>setEx(!ex)}>','<div ref={exRef} className="relative"><button aria-expanded={ex} className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium hover:bg-mist" onClick={()=>setEx(!ex)}>','ref={exRef}')
imp(L,"import {useOutside} from '../../Components/hooks/useOutside'")
// no stock-site name anywhere in UI
read('src/Components/Shared/Ph.jsx');out['src/Components/Shared/Ph.jsx']=out['src/Components/Shared/Ph.jsx'].replace(/title=\{p\?\.by&&url\.includes\('unsplash'\)\?'Photo: '\+p\.by\+' \/ Unsplash':undefined\} /,'')
// purchase flow
sub(C,'go=useNavigate(),[cs]','go=useNavigate(),[sp,setSp]=useSearchParams(),[cs]','useSearchParams(),[cs]')
sub(C,'useNavigate} from','useNavigate,useSearchParams} from','useSearchParams}')
sub(C,"const enroll=()=>go(user?.role==='student'?'/app/student/courses':'/login')","const enroll=()=>user?.role==='student'&&c.price===0?go('/app/student/courses'):setSp({buy:'1'})",'setSp({buy:')
sub(C,'<CourseHero c={c} tc={tc} onEnroll={enroll}/>',"<CourseHero c={c} tc={tc} onEnroll={enroll}/>\n {sp.get('buy')==='1'&&<PurchaseModal c={c} user={user?.role==='student'?user:null} onClose={()=>setSp({})}/>}",'<PurchaseModal c=')
imp(C,"import PurchaseModal from '../../Components/Checkout/PurchaseModal'")
sub(K,'sel.price===0?pay():setBuy(true)',"sel.price===0?pay():window.location.assign('/course/'+sel.id+'?buy=1')","window.location.assign('/course/'")
sub(CH,/\{t\('Enroll for Free'\)\} · \{\(c\.price\?bdt\(c\.price\):'Free'\)\}/,"{c.price?tx({en:'Buy this course',bn:'কোর্স কিনুন'})+' · '+bdt(c.price):tx({en:'Enroll for free',bn:'ফ্রি ভর্তি হোন'})}",'Buy this course')
sub('src/Components/Shared/InstructorShowcase.jsx',"{t('Enroll for Free')}","{tx({en:'Enroll now',bn:'ভর্তি হোন'})}","Enroll now")
sub(A,'  Payments:<DataTable','  Orders:<OrdersPanel/>,\n  Payments:<DataTable','<OrdersPanel/>');imp(A,"import OrdersPanel from '../../../Components/Admin/OrdersPanel'")
sub(AU,"if(!u||pw!==DEMO_PASSWORD)return{success:false,message:'Email or password is wrong.'};","if(!u||!(u.pwh?await hashPw(u.email,pw)===u.pwh:pw===DEMO_PASSWORD))return{success:false,message:'Email or password is wrong.'};",'hashPw(u.email,pw)');imp(AU,"import {hashPw} from '../utils/auth'")
// photos
sub(F,/ *face\('south asian businessman.*\n *face\('south asian businesswoman.*\n/,` face('south asian male professor formal suit tie studio portrait',[...ins('u-teacher','u-super','u-admin','u-t1','u-t3')]),
 face('south asian female professor formal blazer studio portrait',[...ins('u-support','u-t0','u-t2','u-t4','u-a1')]),
 face('south asian male university student portrait smiling',['home/testimonial-1.jpg','home/testimonial-3.jpg','plus/plus-testimonial-1.jpg','plus/plus-testimonial-3.jpg',...ins('u-s1')]),
 face('south asian female university student portrait smiling',['home/testimonial-2.jpg','home/testimonial-4.jpg','plus/plus-testimonial-2.jpg',...ins('u-s0','u-s2')]),
`,'university student portrait')
sub(F,"...each(['home/login.jpg']","...each(['home/welcome-hero.jpg'],['university students campus learning together'],1600,900),\n ...each(['home/login.jpg']",'welcome-hero')
if(miss.length){console.error('Not found, nothing changed:\n'+miss.join('\n'));process.exit(1)}
for(const [f,s] of Object.entries(out)){writeFileSync(f,s);console.log('ok',f)}