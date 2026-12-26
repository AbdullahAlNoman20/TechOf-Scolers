import {useState} from 'react'
import {Link} from 'react-router-dom'
import {ShieldCheck,Award,BadgeCheck,Handshake} from 'lucide-react'
import {useLang} from '../context/LangContext'
import {useData} from '../hooks/useData'
function Logo({p}){const {tx}=useLang(),[bad,setBad]=useState(false)
 return <div className="mx-2 flex h-24 w-48 shrink-0 flex-col items-center justify-center gap-1 rounded-2xl border border-navy/10 bg-white p-3 shadow-sm transition hover:-translate-y-1 hover:border-brand hover:shadow-md">
 {!bad&&p.logo?<img src={p.logo} alt={p.name} loading="lazy" onError={()=>setBad(true)} className="max-h-12 w-full object-contain grayscale transition hover:grayscale-0"/>:<b className="text-center text-sm">{p.name}</b>}
 <small className="text-[11px] text-navy/60">{tx(p.type)}</small></div>}
const Row=({items,rev})=><div className="marquee overflow-hidden py-2" style={{maskImage:'linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)'}}><div className="marquee-track flex w-max" style={{animation:`${rev?'marquee-r':'marquee-l'} 45s linear infinite`}}>{[...items,...items].map((p,i)=><Logo key={i} p={p}/>)}</div></div>
export default function Partners(){const {tx}=useLang(),[d]=useData('partners','partners.json')
 if(!d?.items?.length)return null
 const half=Math.ceil(d.items.length/2),a=d.items.slice(0,half),b=d.items.slice(half)
 return <section className="mt-12 overflow-hidden rounded-3xl bg-mist p-5 md:p-10">
 <div className="mx-auto max-w-3xl text-center"><span className="tag">{tx({en:'Trusted learning partners',bn:'বিশ্বস্ত লার্নিং পার্টনার'})}</span><h2 className="mt-3 text-2xl font-bold md:text-4xl">{tx({en:'Universities, colleges and companies learn with us',bn:'বিশ্ববিদ্যালয়, কলেজ ও কোম্পানি আমাদের সাথে শিখছে'})}</h2><p className="mt-2 text-navy/70">{tx({en:'Our partners trust TechOf Scholar for job-relevant courses, measurable progress and verified certificates.',bn:'চাকরি-উপযোগী কোর্স, পরিমাপযোগ্য অগ্রগতি ও যাচাইযোগ্য সার্টিফিকেটের জন্য পার্টনাররা টেকঅফ স্কলারের ওপর ভরসা রাখে।'})}</p></div>
 {d.stats&&<div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">{d.stats.map(([n,l])=><div key={n+l.en} className="rounded-2xl bg-white p-4 text-center shadow-sm"><b className="block text-3xl text-brand">{n}</b><small className="text-navy/70">{tx(l)}</small></div>)}</div>}
 <div className="mt-6"><Row items={a}/><Row items={b.length?b:a} rev/></div>
 <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium">{[[ShieldCheck,{en:'Secure payments',bn:'নিরাপদ পেমেন্ট'}],[Award,{en:'Verified certificates',bn:'যাচাইযোগ্য সার্টিফিকেট'}],[BadgeCheck,{en:'Industry-aligned content',bn:'ইন্ডাস্ট্রি-উপযোগী কনটেন্ট'}]].map(([I,l])=><span key={l.en} className="flex items-center gap-1"><I size={18} className="text-teal"/>{tx(l)}</span>)}</div>
 <div className="mt-5 text-center"><Link to="/?for=business#contact" className="btn"><Handshake size={16}/>{tx({en:'Become a partner',bn:'পার্টনার হোন'})}</Link></div></section>}