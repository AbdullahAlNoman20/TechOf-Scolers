import {useState} from 'react'
import {Lock,Unlock,Search,CreditCard} from 'lucide-react'
import {useAuth} from '../../../Components/hooks/useAuth'
import {useToast} from '../../../Components/hooks/useToast'
import {useData} from '../../../Components/hooks/useData'
import {dataStore} from '../../../Components/services/dataStore'
import {bdt,pct} from '../../../Components/utils/helpers'
import PageHeader from '../../../Components/Shared/PageHeader'
import Modal from '../../../Components/Shared/Modal'
import AINote from '../../../Components/Shared/AINote'
import Loader from '../../../Components/Shared/Loader'
import Thumb from '../../../Components/Shared/Thumb'
export default function Courses(){const {user}=useAuth(),{push}=useToast()
 const [cs]=useData('courses','courses.json'),[en,setEn]=useData('enrol','enrol.json'),[,setPay]=useData('payments','payments.json')
 const [q,setQ]=useState(''),[d,setD]=useState('All'),[sel,setSel]=useState(null),[buy,setBuy]=useState(false),[m,setM]=useState('bKash'),[cp,setCp]=useState('')
 if(!cs||!en)return <Loader/>
 const me=en[user.id]||{enrolled:[],progress:{},notes:{}},depts=['All',...new Set(cs.map(c=>(c.cat||c.dept)))],list=cs.filter(c=>c.status==='live'&&(d==='All'||c.dept===d)&&(c.title+c.by).toLowerCase().includes(q.toLowerCase()))
 const own=sel&&me.enrolled.includes(sel.id),amt=sel?Math.round(sel.price*(cp==='SCHOLAR10'?.9:1)):0
 const pay=()=>{setPay(p=>[{id:'p-'+Date.now(),uid:user.id,cid:sel.id,amt,method:m,at:new Date().toISOString()},...p]);setEn(e=>({...e,[user.id]:{...me,enrolled:[...me.enrolled,sel.id]}}));dataStore.notify(`${user.name} enrolled in ${sel.title}`);push(`Paid ${bdt(amt)}. Access unlocked.`);setBuy(false)}
 return <><PageHeader title="Scholar Showcase" sub="Courses launched by our teachers"/>
 <div className="mb-3 flex flex-wrap gap-2 print:hidden"><div className="relative min-w-48 flex-1"><Search size={16} className="absolute left-3 top-2.5"/><input className="field pl-9" placeholder="Search courses or teachers" value={q} onChange={e=>setQ(e.target.value)}/></div><select className="field w-auto" value={d} onChange={e=>setD(e.target.value)}>{depts.map(x=><option key={x}>{x}</option>)}</select></div>
 <AINote note="Course Guide: recommends the next course from department, year and goal. Currently plain search and filter."/>
 <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{list.map(c=><div key={c.id} className="glass tilt" onClick={()=>setSel(c)}><Thumb c={c}/><span className="tag mt-2">{(c.cat||c.dept)}</span><h3 className="mt-2 font-bold">{c.title}</h3><p className="text-sm text-navy/70">{c.by} · {c.modules.length} modules · {c.rating} rating</p><p className="mt-2 font-bold">{(c.price?bdt(c.price):'Free')}</p>{me.enrolled.includes(c.id)&&<div className="mt-2 h-2 overflow-hidden rounded-full bg-navy/15"><i className="block h-full bg-teal" style={{width:pct(c,me.progress)+'%'}}/></div>}</div>)}</div>
 {sel&&!buy&&<Modal title={sel.title} onClose={()=>setSel(null)}>{sel.modules.map((md,i)=><div key={i} className="border-b border-navy/10 py-2 text-sm"><b className="flex items-center gap-2">{i===0||own||sel.price===0?<Unlock size={14} className="text-teal"/>:<Lock size={14}/>}{md.t}{i===0&&!own&&<span className="tag">free preview</span>}</b><span className="text-navy/70">{i===0||own||sel.price===0?md.lessons.map(l=>l.t).join(', '):'Locked until you enroll'}</span></div>)}
  {user.role==='student'&&!own&&<button className="btn mt-3 w-full" onClick={()=>sel.price===0?pay():window.location.assign('/course/'+sel.id+'?buy=1')}><CreditCard size={16}/>Enroll for {(sel.price?bdt(sel.price):'Free')}</button>}</Modal>}
 {sel&&buy&&<Modal title="Scholar Checkout" onClose={()=>setBuy(false)}>{['bKash','Nagad','Rocket','Card'].map(x=><label key={x} className="flex justify-between border-b border-navy/10 py-2 text-sm">{x}<input type="radio" checked={m===x} onChange={()=>setM(x)}/></label>)}<input className="field mt-3" placeholder="Coupon (try SCHOLAR10)" value={cp} onChange={e=>setCp(e.target.value.toUpperCase())}/><p className="my-3">Total: <b>{bdt(amt)}</b></p><button className="btn btn-teal w-full" onClick={pay}>Pay now</button><AINote note="Pay Guard: fraud and duplicate-payment check once a real gateway (SSLCommerz or aamarPay) is connected"/></Modal>}</>}
