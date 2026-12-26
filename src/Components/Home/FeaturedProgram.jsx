import {Link} from 'react-router-dom'
import {ArrowRight,PlayCircle,Check,Clock,Layers} from 'lucide-react'
import Banner from '../Banner/Banner'
import {useLang} from '../context/LangContext'
import {bdt} from '../utils/helpers'
const PTS=[{en:'Work directly with customers on real deployments',bn:'বাস্তব ডিপ্লয়মেন্টে সরাসরি কাস্টমারের সাথে কাজ'},{en:'APIs, data pipelines and AI deployment',bn:'এপিআই, ডেটা পাইপলাইন ও এআই ডিপ্লয়মেন্ট'},{en:'Capstone customer project and career guidance',bn:'ক্যাপস্টোন প্রজেক্ট ও ক্যারিয়ার গাইডলাইন'}]
export default function FeaturedProgram({cs}){const {tx}=useLang(),c=cs.find(x=>x.featured)
 if(!c)return null
 return <Banner src={`courses/course-${c.id}.jpg`} className="mb-3 min-h-[24rem]"><div className="max-w-2xl">
 <span className="tag !bg-gold text-navy">{tx({en:'Featured career program',bn:'ফিচার্ড ক্যারিয়ার প্রোগ্রাম'})}</span>
 <h2 className="mt-3 text-3xl font-bold md:text-5xl">{c.title}</h2>
 <p className="mt-3 text-white/85">{tx({en:'The most in-demand hybrid engineering career: build, integrate and deploy technology inside real customer environments.',bn:'সবচেয়ে চাহিদাসম্পন্ন হাইব্রিড ইঞ্জিনিয়ারিং ক্যারিয়ার: বাস্তব কাস্টমার পরিবেশে প্রযুক্তি বানান, যুক্ত করুন ও ডিপ্লয় করুন।'})}</p>
 <ul className="mt-3 grid gap-1 text-sm">{PTS.map(p=><li key={p.en} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-gold"/>{tx(p)}</li>)}</ul>
 <p className="mt-3 flex flex-wrap gap-4 text-sm text-white/80"><span className="flex items-center gap-1"><Clock size={14}/>{c.hours}h</span><span className="flex items-center gap-1"><Layers size={14}/>{c.modules.length} modules</span><b className="text-gold">{c.price?bdt(c.price):'Free'}</b></p>
 <div className="mt-4 flex flex-wrap gap-3"><Link to={`/course/${c.id}`} className="btn btn-gold px-6 py-3">{tx({en:'View program',bn:'প্রোগ্রাম দেখুন'})}<ArrowRight size={16}/></Link><Link to={`/course/${c.id}#modules`} className="btn !bg-white/15 px-6 py-3 hover:!bg-white/25"><PlayCircle size={16}/>{tx({en:'Free preview',bn:'ফ্রি প্রিভিউ'})}</Link></div></div></Banner>}