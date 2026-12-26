import {useState} from 'react'
import {Link} from 'react-router-dom'
import {PlayCircle,Star,Users,Clock,Layers} from 'lucide-react'
import {useLang} from '../context/LangContext'
import {bdt} from '../utils/helpers'
import Ph,{Avatar} from '../Shared/Ph'
import VideoModal from '../Shared/VideoModal'
export default function CourseHero({c,tc,onEnroll}){const {t,tx}=useLang(),[v,setV]=useState(null),first=c.modules[0]?.lessons[0]
 return <section className="relative -mx-4 overflow-hidden bg-navy text-white md:rounded-3xl">
 <Ph hd src={`courses/course-${c.id}.jpg`} className="absolute inset-0 h-full w-full"/><div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/85 to-navy/40 md:bg-gradient-to-r"/>
 <div className="relative flex min-h-[26rem] flex-col justify-end p-5 md:max-w-3xl md:p-10"><p className="text-sm text-white/70"><Link to="/" className="hover:underline">Home</Link> › {(c.cat||c.dept)}</p>
 <h1 className="mt-2 text-3xl font-bold md:text-5xl">{c.title}</h1><p className="mt-3 text-white/85">{c.about}</p>
 <p className="mt-4 flex items-center gap-2 text-sm"><Avatar u={tc} size={40}/><span>{tc.name}<small className="block text-white/70">{tx(tc.title)}</small></span></p>
 <div className="mt-4 flex flex-wrap gap-4 text-sm"><span className="flex items-center gap-1"><Star size={16} className="text-gold"/>{c.rating}</span><span className="flex items-center gap-1"><Users size={16}/>{c.students}</span><span className="flex items-center gap-1"><Clock size={16}/>{c.hours}h</span><span className="flex items-center gap-1"><Layers size={16}/>{c.modules.length} modules</span></div>
 <div className="mt-6 flex flex-wrap gap-3"><button className="btn btn-gold px-6 py-3" onClick={onEnroll}>{c.price?tx({en:'Buy this course',bn:'কোর্স কিনুন'})+' · '+bdt(c.price):tx({en:'Enroll for free',bn:'ফ্রি ভর্তি হোন'})}</button>{first&&<button className="btn !bg-white/15 px-6 py-3 hover:!bg-white/25" onClick={()=>setV(first)}><PlayCircle size={18}/>{tx({en:'Watch free preview',bn:'ফ্রি প্রিভিউ দেখুন'})}</button>}</div></div>
 {v&&<VideoModal lesson={v} onClose={()=>setV(null)}/>}</section>}