import {useState,useCallback} from 'react'
import {ChevronDown,Lock,PlayCircle,Clock} from 'lucide-react'
import {useLang} from '../context/LangContext'
import VideoModal from '../Shared/VideoModal'
export default function CourseModules({c,onEnroll}){const {t,tx}=useLang(),[v,setV]=useState(null),close=useCallback(()=>setV(null),[])
 const about=name=>(c.learn||[]).find(x=>x.startsWith(`Understand ${name}:`))?.split(': ')[1]
 return <div><h2 id="modules" className="mb-3 mt-10 scroll-mt-28 text-2xl font-bold">{t('Course modules')}</h2>
 {c.modules.map((m,i)=><details key={i} open={i===0} className="group mb-4 overflow-hidden rounded-2xl border border-navy/20">
 <summary className="flex cursor-pointer items-center justify-between gap-3 bg-mist p-5"><span><small className="text-navy/60">Course {i+1} · {m.lessons.length} modules · {m.lessons.reduce((a,l)=>a+l.d,0)} min</small><b className="block text-xl">{m.t}</b>{i===0&&<span className="tag !bg-teal text-white">{tx({en:'Free preview',bn:'ফ্রি প্রিভিউ'})}</span>}</span><ChevronDown className="shrink-0 transition group-open:rotate-180"/></summary>
 <div className="grid gap-3 p-3 sm:p-5">{m.lessons.map((l,j)=>{const d=about(l.t);return <button type="button" key={j} onClick={(i===0||c.price===0)?()=>setV(l):onEnroll} className="flex w-full items-center gap-4 rounded-xl border border-navy/10 p-4 text-left transition hover:border-brand hover:bg-mist">
 <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${(i===0||c.price===0)?'bg-brand text-white':'bg-navy/10'}`}>{(i===0||c.price===0)?<PlayCircle/>:<Lock size={18}/>}</span>
 <span className="min-w-0 flex-1"><small className="text-navy/60">Module {i+1}.{j+1}</small><b className="block">{l.t}</b>{d&&<span className="block text-sm text-navy/70">{d}</span>}<small className="mt-1 flex items-center gap-1 text-navy/60"><Clock size={12}/>{l.d} min video</small></span>
 <span className="hidden text-sm font-semibold text-brand sm:block">{(i===0||c.price===0)?tx({en:'Watch free',bn:'ফ্রি দেখুন'}):tx({en:'Enroll to unlock',bn:'আনলক করতে ভর্তি হোন'})}</span></button>})}</div></details>)}
 {v&&<VideoModal lesson={v} onClose={close}/>}</div>}