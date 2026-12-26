import PurchaseModal from '../../Components/Checkout/PurchaseModal'
import PromoBanners from '../../Components/Banner/PromoBanners'
import {Link,useParams,useNavigate,useSearchParams} from 'react-router-dom'
import {Check,Star,Award,Languages,RefreshCw,ChevronDown,Lock,PlayCircle} from 'lucide-react'
import {useLang} from '../../Components/context/LangContext'
import {useAuth} from '../../Components/hooks/useAuth'
import {useData} from '../../Components/hooks/useData'
import {bdt} from '../../Components/utils/helpers'
import Ph,{Avatar} from '../../Components/Shared/Ph'
import Thumb from '../../Components/Shared/Thumb'
import Loader from '../../Components/Shared/Loader'
import CourseHero from '../../Components/Course/CourseHero'
import CourseModules from '../../Components/Course/CourseModules'
import InstructorShowcase from '../../Components/Shared/InstructorShowcase'
export default function CourseDetail(){const {id}=useParams(),{t,tx}=useLang(),{user}=useAuth(),go=useNavigate(),[sp,setSp]=useSearchParams(),[cs]=useData('courses','courses.json'),[us]=useData('users','users.json'),[cms]=useData('cms','cms.json')
 if(!cs||!us||!cms)return <Loader/>
 const c=cs.find(x=>x.id==id);if(!c)return <div className="p-6">Course not found. <Link to="/" className="underline">Home</Link></div>
 const tc=us.find(u=>u.id===c.tid)||{id:'x',name:c.by,color:'#0B3A7A'},dist=[[5,68],[4,22],[3,7],[2,2],[1,1]],rel=cs.filter(x=>x.id!==c.id&&x.status==='live').slice(0,4)
 const enroll=()=>user?.role==='student'&&c.price===0?go('/app/student/courses'):setSp({buy:'1'})
 const Tab=({h,l})=><a href={h} className="border-b-2 border-transparent px-4 py-3 text-sm font-semibold hover:border-brand hover:text-brand">{t(l)}</a>
 const H=({id,children})=><h2 id={id} className="mb-3 mt-10 scroll-mt-28 text-2xl font-bold">{children}</h2>
 return <div className="page">
  <CourseHero c={c} tc={tc} onEnroll={enroll}/>
 {sp.get('buy')==='1'&&<PurchaseModal c={c} user={user?.role==='student'?user:null} onClose={()=>setSp({})}/>}
 <section className="mt-4 grid grid-cols-2 gap-4 rounded-2xl border border-navy/15 p-5 text-sm lg:grid-cols-4"><div><b className="block text-base">{c.modules.length} {t('p.mod')}</b>Gain in-depth knowledge</div><div><b className="block text-base">{c.rating} <Star size={14} className="inline text-gold"/></b>{c.students} ratings</div><div><b className="block text-base">{t('p.beg')}</b>Recommended experience</div><div><b className="block text-base">{c.hours} {t('p.hours')}</b>Flexible schedule</div></section>
 <nav className="sticky top-[6.5rem] z-30 sm:top-14 mt-4 flex overflow-x-auto border-b border-navy/15 bg-white"><Tab h="#about" l="About"/><Tab h="#outcomes" l="Outcomes"/><Tab h="#modules" l="Courses"/><Tab h="#testimonials" l="Testimonials"/><Tab h="#reviews" l="Reviews"/></nav>
 <H id="about">{t('What you will learn')}</H><div className="grid gap-3 sm:grid-cols-2">{c.learn.map(l=><p key={l} className="flex gap-2 text-sm"><Check size={17} className="mt-0.5 shrink-0 text-brand"/>{l}</p>)}</div>
 <h3 className="mb-2 mt-6 font-bold">{t('Skills you will gain')}</h3><div className="flex flex-wrap gap-2">{c.skills.map(s=><span key={s} className="rounded-lg bg-mist px-3 py-1 text-sm">{s}</span>)}</div>
 <h3 className="mb-2 mt-6 font-bold">{t('Details to know')}</h3><div className="grid gap-4 text-sm sm:grid-cols-3"><p className="flex gap-2"><Award size={20} className="text-brand"/><span><b className="block">{t('Shareable certificate')}</b>Printable on completion</span></p><p className="flex gap-2"><Languages size={20} className="text-brand"/><span><b className="block">{t('Taught in Bangla')}</b>With English terms</span></p><p className="flex gap-2"><RefreshCw size={20} className="text-brand"/><span><b className="block">{t('Recently updated')}</b>Nov 2026</span></p></div>
 <section className="mt-10 grid items-center gap-4 rounded-2xl border border-navy/15 p-5 md:grid-cols-2"><div><h3 className="text-xl font-bold">See how learners at top universities are mastering in-demand skills</h3><Link to="/?for=business" className="mt-2 block text-sm text-brand hover:underline">Learn more about TechOf for Business</Link></div><div className="grid grid-cols-4 gap-2">{[1,2,3,4].map(i=><Ph key={i} src={`partners/partner-${i}.png`} className="h-10 w-full rounded-lg"/>)}</div></section>
 <H id="outcomes">Advance your subject-matter expertise</H><div className="grid items-center gap-5 md:grid-cols-2"><ul className="space-y-2 text-sm">{['Learn in-demand skills from university and industry experts','Master a subject or tool with hands-on practice','Develop a deep understanding of key concepts','Earn a career certificate from TechOf Scholar'].map(x=><li key={x} className="flex gap-2"><Check size={17} className="text-brand"/>{x}</li>)}</ul><Ph src="detail/detail-outcomes.jpg" className="h-52 w-full rounded-2xl"/></div>
 <CourseModules c={c} onEnroll={enroll}/>
 <InstructorShowcase us={us} cs={cs} only={tc.id} onEnroll={enroll}/>
 <div className="mt-4 flex flex-wrap items-center gap-3"><b>{t('Offered by')}</b><Ph src="common/offered-by-logo.png" className="h-12 w-40 rounded-lg"/></div>
 <H id="testimonials">{t('Why people choose TechOf Scholar')}</H><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{cms.testimonials.slice(0,4).map((x,i)=><div key={x.name} className="rounded-2xl border border-navy/15 p-4"><div className="flex items-center gap-2"><Ph src={`home/testimonial-${i+1}.jpg`} className="h-10 w-10 rounded-full"/><b className="text-sm">{x.name}</b></div><p className="mt-2 text-sm">“{tx(x.text)}”</p></div>)}</div>
 <H id="reviews">{t('Learner reviews')}</H><div className="grid gap-5 lg:grid-cols-3"><div><b className="text-5xl">{c.rating}</b><p className="mb-3 text-sm">{c.students} ratings</p>{dist.map(([s,p])=><div key={s} className="flex items-center gap-2 text-sm"><span className="w-12">{s} stars</span><div className="h-2 flex-1 overflow-hidden rounded-full bg-navy/15"><i className="block h-full bg-navy" style={{width:p+'%'}}/></div>{p}%</div>)}</div><div className="space-y-4 lg:col-span-2">{cms.testimonials.slice(0,3).map(x=><div key={x.name} className="flex gap-3 border-b border-navy/10 pb-4"><Ph src={"home/testimonial-"+(cms.testimonials.indexOf(x)+1)+".jpg"} className="h-10 w-10 shrink-0 rounded-full"/><div><b className="text-sm">{x.name}</b> <span className="text-xs text-gold">{'★'.repeat(x.rating)}</span><p className="mt-1 text-sm">{tx(x.text)}</p></div></div>)}</div></div>
 <PromoBanners cms={cms}/>
 <h2 className="mb-3 mt-10 text-2xl font-bold">{t('p.rel')}</h2><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{rel.map(r=><Link key={r.id} to={`/course/${r.id}`} className="rounded-2xl border border-navy/15 p-2 transition hover:-translate-y-1 hover:border-brand"><Thumb c={r} h="h-28"/><b className="mt-2 block px-1 text-sm">{r.title}</b><small className="px-1">{(r.price?bdt(r.price):'Free')}</small></Link>)}</div>
 <h2 className="mb-3 mt-10 text-2xl font-bold">{t('Frequently asked questions')}</h2><div className="grid gap-4 lg:grid-cols-3"><div className="rounded-2xl border border-navy/15 px-4 lg:col-span-2">{cms.faq.slice(0,4).map(f=><details key={tx(f.q)} className="group border-b border-navy/10 py-3 last:border-0"><summary className="flex cursor-pointer items-center justify-between font-medium">{tx(f.q)}<ChevronDown size={16} className="transition group-open:rotate-180"/></summary><p className="mt-2 text-sm">{tx(f.a)}</p></details>)}</div><div className="rounded-2xl border border-navy/15 p-4"><b>More questions</b><Link to="/info/help" className="mt-2 block text-sm text-brand hover:underline">Visit the learner help center</Link></div></div></div>}
