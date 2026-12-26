import {Link} from 'react-router-dom'
import {ArrowRight,BadgeCheck,Check,Star,GraduationCap,Users,Clock,PlayCircle} from 'lucide-react'
import {useLang} from '../context/LangContext'
import {useData} from '../hooks/useData'
import Ph from './Ph'
const sum=(a,f)=>a.reduce((n,x)=>n+f(x),0)
export default function InstructorShowcase({us,cs,only,id,onEnroll}){const {t,tx}=useLang(),[pf]=useData('instructors','instructors.json')
 const list=us.filter(u=>only?u.id===only:u.role==='teacher').map(u=>{const c=cs.filter(x=>x.tid===u.id&&x.status==='live'),p=pf?.[u.id]||{}
  return {u,c,p,learners:sum(c,x=>x.students),hours:sum(c,x=>x.hours),rating:c.length?(sum(c,x=>x.rating)/c.length).toFixed(1):'-',skills:(p.expertise||[...new Set(c.flatMap(x=>x.skills||[]))]).slice(0,8)}})
 if(!list.length)return null
 const all=sum(list,x=>x.learners),courses=sum(list,x=>x.c.length)
 const Photo=({u})=><Ph src={`instructors/${u.id}.jpg`} alt={u.name} className="aspect-[4/5] w-full object-top"/>
 if(only){const {u,c,p,learners,hours,rating,skills}=list[0],first=u.name.replace(/^Dr\.\s*/,'').split(' ')[0]
  return <section id={id} className="mt-12 rounded-3xl bg-navy p-5 text-white md:p-10">
  <b className="text-sm text-gold">{tx({en:'Your instructor',bn:'আপনার শিক্ষক'})}</b><h2 className="mt-1 text-2xl font-bold md:text-4xl">{tx({en:`Learn from ${u.name}`,bn:`${u.name}-এর কাছে শিখুন`})}</h2>
  <div className="mt-6 grid gap-6 lg:grid-cols-[18rem_1fr]"><article className="overflow-hidden rounded-2xl bg-white text-navy"><Photo u={u}/><div className="p-4"><h3 className="flex items-center gap-1 text-lg font-bold">{u.name}<BadgeCheck size={18} className="text-teal"/></h3><p className="text-sm text-navy/70">{tx(u.title)}</p>{p.degree&&<p className="mt-2 flex items-center gap-1 text-sm"><GraduationCap size={15} className="shrink-0 text-brand"/>{tx(p.degree)}</p>}</div></article>
  <div className="space-y-5"><p className="text-lg text-white/90">{tx(u.bio)}</p>
  {p.quote&&<blockquote className="border-l-4 border-gold pl-4 text-lg italic">“{tx(p.quote)}”</blockquote>}
  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{[[p.years&&`${p.years}+`,tx({en:'Years teaching',bn:'বছরের অভিজ্ঞতা'}),Clock],[learners,tx({en:'Learners',bn:'শিক্ষার্থী'}),Users],[rating,tx({en:'Avg. rating',bn:'গড় রেটিং'}),Star],[`${hours}h`,tx({en:'Of video classes',bn:'ভিডিও ক্লাস'}),PlayCircle]].filter(x=>x[0]).map(([n,l,I])=><div key={l} className="rounded-2xl bg-white/10 p-4"><I size={18} className="text-gold"/><b className="mt-1 block text-2xl">{n}</b><small className="text-white/70">{l}</small></div>)}</div>
  {skills.length>0&&<div><b>{tx({en:'Areas of expertise',bn:'বিশেষজ্ঞতার ক্ষেত্র'})}</b><div className="mt-2 flex flex-wrap gap-2">{skills.map(s=><span key={s} className="rounded-full bg-white/15 px-3 py-1 text-sm">{s}</span>)}</div></div>}
  {p.highlights&&<div><b>{tx({en:`Why learn with ${first}`,bn:`কেন ${first}-এর সাথে শিখবেন`})}</b><ul className="mt-2 grid gap-2 sm:grid-cols-3">{p.highlights.map(h=><li key={h.en} className="flex gap-2 rounded-xl bg-white/10 p-3 text-sm"><Check size={16} className="mt-0.5 shrink-0 text-gold"/>{tx(h)}</li>)}</ul></div>}
  <div className="flex flex-wrap gap-3">{onEnroll&&<button className="btn btn-gold" onClick={onEnroll}>{tx({en:'Enroll now',bn:'ভর্তি হোন'})}</button>}<a href="#modules" className="btn !bg-white/15 hover:!bg-white/25"><PlayCircle size={16}/>{tx({en:'Watch free preview',bn:'ফ্রি প্রিভিউ দেখুন'})}</a></div>
  {c.length>1&&<div><b>{tx({en:`More courses by ${first}`,bn:`${first}-এর আরও কোর্স`})}</b><div className="mt-2 flex flex-wrap gap-2">{c.map(x=><Link key={x.id} to={`/course/${x.id}`} className="rounded-lg bg-white/10 px-3 py-1 text-sm hover:bg-white/20">{x.title}</Link>)}</div></div>}</div></div></section>}
 return <section id={id} className="mt-12 scroll-mt-24 rounded-3xl bg-navy p-5 text-white md:p-10">
 <h2 className="text-2xl font-bold md:text-4xl">{tx({en:'Learn from expert teachers and industry mentors',bn:'বিশেষজ্ঞ শিক্ষক ও ইন্ডাস্ট্রি মেন্টরদের কাছে শিখুন'})}</h2>
 <p className="mt-2 max-w-2xl text-white/80">{tx({en:'From school lessons to AI and software careers, experienced teachers explain every topic clearly, share practice material and answer your doubts.',bn:'স্কুলের পাঠ থেকে এআই ও সফটওয়্যার ক্যারিয়ার পর্যন্ত, অভিজ্ঞ শিক্ষকরা প্রতিটি টপিক পরিষ্কার বোঝান, অনুশীলনের উপকরণ দেন ও ডাউটের উত্তর দেন।'})}</p>
 <div className="mt-5 grid grid-cols-3 gap-3 text-center">{[[list.length,tx({en:'Expert teachers',bn:'বিশেষজ্ঞ শিক্ষক'})],[courses,tx({en:'Live courses',bn:'লাইভ কোর্স'})],[all,tx({en:'Learners taught',bn:'শিক্ষার্থী'})]].map(([n,l])=><div key={l} className="rounded-2xl bg-white/10 p-3"><b className="block text-2xl text-gold md:text-3xl">{n}</b><small className="text-white/70">{l}</small></div>)}</div>
 <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map(({u,c,p,learners,rating,skills})=><article key={u.id} className="flex flex-col overflow-hidden rounded-2xl bg-white text-navy"><Photo u={u}/>
 <div className="flex flex-1 flex-col p-4"><h3 className="flex items-center gap-1 text-lg font-bold">{u.name}<BadgeCheck size={18} className="text-teal"/></h3><p className="text-sm text-navy/70">{tx(u.title)}</p>
 <p className="mt-2 text-sm">{p.years&&<><b>{p.years}+</b> {tx({en:'years',bn:'বছর'})} · </>}<b>{learners}</b> {tx({en:'learners',bn:'শিক্ষার্থী'})} · <Star size={12} className="inline text-gold"/> {rating}</p>
 <div className="mt-2 flex flex-wrap gap-1">{skills.slice(0,3).map(s=><span key={s} className="rounded-full bg-mist px-2 py-0.5 text-xs">{s}</span>)}</div>
 {p.highlights&&<p className="mt-2 flex gap-1 text-sm text-navy/80"><Check size={15} className="mt-0.5 shrink-0 text-teal"/>{tx(p.highlights[0])}</p>}
 {c[0]&&<Link to={`/course/${c[0].id}`} className="btn mt-auto w-full !mt-4">{tx({en:'View course',bn:'কোর্স দেখুন'})}<ArrowRight size={16}/></Link>}</div></article>)}</div></section>}