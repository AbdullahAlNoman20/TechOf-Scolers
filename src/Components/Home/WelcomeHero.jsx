import {useEffect,useState} from 'react'
import {Link} from 'react-router-dom'
import {ArrowRight,PlayCircle} from 'lucide-react'
import Ph from '../Shared/Ph'
import logo from '../../assets/TechOf_Logo.png'
import {useLang} from '../context/LangContext'
import {useAuth} from '../hooks/useAuth'
const WORDS=[{en:'Learn',bn:'শিখুন'},{en:'Practice',bn:'অনুশীলন করুন'},{en:'Grow',bn:'এগিয়ে যান'},{en:'Succeed',bn:'সফল হোন'}]
const FEATS=[[{en:'Live classes',bn:'লাইভ ক্লাস'},'/#courses'],[{en:'AI study help',bn:'এআই স্টাডি হেল্প'},'/#courses'],[{en:'Online exams',bn:'অনলাইন পরীক্ষা'},'/#courses'],[{en:'Certificates',bn:'সার্টিফিকেট'},'/plus'],[{en:'Free courses',bn:'ফ্রি কোর্স'},'/#courses'],[{en:'Expert teachers',bn:'বিশেষজ্ঞ শিক্ষক'},'/#team']]
const CHIPS=[['School (Class 1-12)',{en:'Class 1 to 12',bn:'ক্লাস ১–১২'}],['Computer Science',{en:'University',bn:'বিশ্ববিদ্যালয়'}],['AI & Machine Learning',{en:'AI & ML',bn:'এআই ও এমএল'}],['Personal Development',{en:'Personal skills',bn:'ব্যক্তিগত দক্ষতা'}],['Business & Governance',{en:'Business',bn:'ব্যবসা'}]]
function Count({to}){const [n,setN]=useState(0)
 useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches){setN(to);return}let r,s;const f=t=>{s??=t;const p=Math.min(1,(t-s)/1200);setN(Math.round(to*p));if(p<1)r=requestAnimationFrame(f)};r=requestAnimationFrame(f);return()=>cancelAnimationFrame(r)},[to])
 return n.toLocaleString('en-US')}
function Ring({items,size,dur,rev}){const dir=rev?'reverse':'normal'
 return <div className="absolute rounded-full border border-white/30" style={{inset:`${(100-size)/2}%`,animation:`orbit-spin ${dur}s linear infinite ${dir}`}}>
 {items.map((it,i)=>{const a=360/items.length*i;return <div key={it.label} className="absolute inset-0" style={{transform:`rotate(${a}deg)`}}><Link to={it.to} className="orbit-pill max-w-[8rem] truncate whitespace-nowrap rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-navy shadow-lg transition hover:bg-gold sm:text-xs" style={{'--a':`${a}deg`,animation:`orbit-counter ${dur}s linear infinite ${dir}`}}>{it.label}</Link></div>})}</div>}
export default function WelcomeHero({cs,us}){const {tx,t}=useLang(),{user}=useAuth(),[w,setW]=useState(0)
 useEffect(()=>{const i=setInterval(()=>setW(x=>(x+1)%WORDS.length),2200);return()=>clearInterval(i)},[])
 const free=cs.find(c=>c.price===0)||cs[0],learners=cs.reduce((a,c)=>a+c.students,0),teachers=us.filter(u=>u.role==='teacher').length
 const top=[...cs].sort((a,b)=>!!b.featured-!!a.featured),outer=top.slice(0,6).map(c=>({label:c.title.length>22?c.title.slice(0,21)+'…':c.title,to:`/course/${c.id}`})),inner=FEATS.map(([l,to])=>({label:tx(l),to}))
 return <section className="relative mb-3 overflow-hidden rounded-3xl bg-navy text-white">
 <Ph hd src="home/welcome-hero.jpg" className="absolute inset-0 h-full w-full"/><div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/40"/>
 <div className="relative grid items-center gap-8 p-6 md:grid-cols-2 md:p-12">
 <div><b className="text-sm text-gold">{user?tx({en:`Welcome back, ${user.name.split(' ')[0]}`,bn:`আবার স্বাগতম, ${user.name.split(' ')[0]}`}):tx({en:'Welcome to TechOf Scholar',bn:'টেকঅফ স্কলারে স্বাগতম'})}</b>
 <h1 className="mt-2 text-4xl font-bold md:text-6xl">{tx({en:'Learning for every stage,',bn:'প্রতিটি ধাপের শেখা,'})}<span className="block text-gold" aria-live="polite">{tx(WORDS[w])}.</span></h1>
 <p className="mt-4 max-w-xl text-lg text-white/85">{tx({en:'Class 1 to 12, university subjects, AI and software skills, business and governance: recorded classes, live sessions, exams and AI study help in simple Bangla and English.',bn:'ক্লাস ওয়ান থেকে টুয়েলভ, বিশ্ববিদ্যালয়ের বিষয়, এআই ও সফটওয়্যার দক্ষতা, ব্যবসা ও গভর্নেন্স: সহজ বাংলা ও ইংরেজিতে রেকর্ডেড ক্লাস, লাইভ সেশন, পরীক্ষা ও এআই স্টাডি সাপোর্ট।'})}</p>
 <div className="mt-4 flex flex-wrap gap-2">{CHIPS.map(([c,l])=><Link key={c} to={`/?dept=${encodeURIComponent(c)}`} className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-sm transition hover:bg-white/25">{tx(l)}</Link>)}</div>
 <div className="mt-6 flex flex-wrap gap-3"><a href="#courses" className="btn btn-gold px-6 py-3">{tx({en:'Explore courses',bn:'কোর্স দেখুন'})}<ArrowRight size={16}/></a>{free&&<Link to={`/course/${free.id}`} className="btn !bg-white/15 px-6 py-3 hover:!bg-white/25"><PlayCircle size={16}/>{tx({en:'Watch a free class',bn:'ফ্রি ক্লাস দেখুন'})}</Link>}{!user&&<Link to="/login" className="btn !bg-white !text-brand px-6 py-3">{t('Join for Free')}</Link>}</div>
 <div className="mt-8 grid max-w-md grid-cols-3 gap-3 text-center">{[[cs.length,{en:'Courses',bn:'কোর্স'}],[learners,{en:'Learners',bn:'শিক্ষার্থী'}],[teachers,{en:'Teachers',bn:'শিক্ষক'}]].map(([n,l])=><div key={l.en} className="rounded-2xl bg-white/10 p-3 backdrop-blur"><b className="block text-2xl"><Count to={n}/></b><small className="text-white/70">{tx(l)}</small></div>)}</div></div>
 <div className="orbit relative mx-auto aspect-square w-[min(88vw,30rem)]" aria-label={tx({en:'Courses and features orbit',bn:'কোর্স ও ফিচার অরবিট'})}>
 <Ring items={outer} size={100} dur={60}/><Ring items={inner} size={64} dur={45} rev/>
 <div className="absolute inset-[34%] grid place-items-center rounded-full bg-white p-3 shadow-2xl"><img src={logo} alt="TechOf Scholar" className="max-h-full max-w-full object-contain"/></div></div></div></section>}