import {Link} from 'react-router-dom'
import {ArrowRight,BadgeCheck} from 'lucide-react'
import {useLang} from '../context/LangContext'
import Ph from './Ph'
export default function InstructorShowcase({us,cs,only,id}){const {tx}=useLang()
 const list=us.filter(u=>only?u.id===only:u.role==='teacher').map(u=>({u,c:cs.filter(c=>c.tid===u.id&&c.status==='live')}))
 if(!list.length)return null
 return <section id={id} className="mt-12 scroll-mt-24 rounded-3xl bg-navy p-5 text-white md:p-10">
 <h2 className="text-2xl font-bold md:text-4xl">{tx({en:'Learn from teachers who know your syllabus',bn:'আপনার সিলেবাস জানেন, এমন শিক্ষকদের কাছে শিখুন'})}</h2>
 <p className="mt-2 text-white/80">{tx({en:'Clear explanations, regular classes and help when you are stuck.',bn:'সহজ ব্যাখ্যা, নিয়মিত ক্লাস আর আটকে গেলে সরাসরি সাহায্য।'})}</p>
 <div className={`mt-6 grid gap-5 ${only?'max-w-sm':'sm:grid-cols-2 lg:grid-cols-3'}`}>{list.map(({u,c})=><article key={u.id} className="overflow-hidden rounded-2xl bg-white text-navy">
 <Ph src={`instructors/${u.id}.jpg`} alt={u.name} className="aspect-[4/5] w-full object-top"/>
 <div className="p-4"><h3 className="flex items-center gap-1 text-lg font-bold">{u.name}<BadgeCheck size={18} className="text-teal"/></h3><p className="text-sm text-navy/70">{tx(u.title)}</p>
 {c.length>0&&<><p className="mt-2 text-sm"><b>{c.length}</b> course · <b>{c.reduce((a,x)=>a+x.students,0)}</b> learners</p>{!only&&<Link to={`/course/${c[0].id}`} className="btn mt-3 w-full">{tx({en:'View course',bn:'কোর্স দেখুন'})}<ArrowRight size={16}/></Link>}</>}</div></article>)}</div></section>}