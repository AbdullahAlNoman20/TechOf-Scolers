import {useState} from 'react'
import {Pin,CheckCircle2,Send,MessagesSquare} from 'lucide-react'
import {useAuth} from '../../../Components/hooks/useAuth'
import {useToast} from '../../../Components/hooks/useToast'
import {useData} from '../../../Components/hooks/useData'
import {dataStore} from '../../../Components/services/dataStore'
import {fmt} from '../../../Components/utils/helpers'
import PageHeader from '../../../Components/Shared/PageHeader'
import AINote from '../../../Components/Shared/AINote'
import Loader from '../../../Components/Shared/Loader'
export default function Circle(){const {user}=useAuth(),{push}=useToast(),[th,setTh]=useData('circle','circle.json'),[f,setF]=useState({title:'',body:''}),[open,setOpen]=useState(null),[r,setR]=useState('')
 if(!th)return <Loader/>
 const staff=user.role!=='student',upd=(id,fn)=>setTh(t=>t.map(x=>x.id===id?fn(x):x))
 const post=()=>{if(f.title.trim().length<4||f.body.trim().length<8)return push('Add a title (4+ characters) and details (8+ characters).','error');setTh(t=>[{id:'c-'+Date.now(),title:f.title.trim(),body:f.body.trim(),by:user.name,uid:user.id,at:new Date().toISOString(),pinned:false,resolved:false,replies:[]},...t]);dataStore.notify(`New Circle thread: ${f.title}`);setF({title:'',body:''});push('Posted')}
 const reply=id=>{if(r.trim().length<2)return;upd(id,x=>({...x,replies:[...x.replies,{by:user.name,staff,text:r.trim(),at:new Date().toISOString()}]}));setR('')}
 return <><PageHeader title="Scholar Circle" sub="Course discussion and group help"/>
 <div className="glass mb-3 grid gap-2"><input className="field" placeholder="Thread title" value={f.title} onChange={e=>setF({...f,title:e.target.value})}/><textarea className="field" rows={2} placeholder="Share your question or idea" value={f.body} onChange={e=>setF({...f,body:e.target.value})}/><button className="btn w-fit" onClick={post}><MessagesSquare size={16}/>Post thread</button></div>
 <AINote note="Circle Digest and Moderation Assist: weekly summary of threads and spam or abuse flags will come from AI. Today pinning and resolving are manual"/>
 <div className="space-y-3">{[...th].sort((a,b)=>b.pinned-a.pinned||new Date(b.at)-new Date(a.at)).map(x=><div key={x.id} className="glass"><div className="flex flex-wrap items-start justify-between gap-2"><button className="text-left" onClick={()=>setOpen(open===x.id?null:x.id)}><b>{x.pinned&&<Pin size={14} className="mr-1 inline text-gold"/>}{x.title}</b><br/><small className="text-navy/60">{x.by} · {fmt(x.at)} · {x.replies.length} replies</small></button><span className="flex gap-2">{x.resolved&&<span className="tag"><CheckCircle2 size={12} className="mr-1 inline"/>resolved</span>}{staff&&<button className="btn py-1" onClick={()=>upd(x.id,y=>({...y,pinned:!y.pinned}))}>{x.pinned?'Unpin':'Pin'}</button>}{(staff||x.uid===user.id)&&<button className="btn btn-teal py-1" onClick={()=>upd(x.id,y=>({...y,resolved:!y.resolved}))}>{x.resolved?'Reopen':'Resolve'}</button>}</span></div>
 {open===x.id&&<div className="mt-2"><p className="text-sm">{x.body}</p>{x.replies.map((p,i)=><div key={i} className="mt-2 rounded-xl bg-white/60 p-2 text-sm"><b>{p.by}</b>{p.staff&&<span className="tag ml-2">staff</span>}<br/>{p.text}</div>)}<div className="mt-2 flex gap-2"><input className="field" placeholder="Write a reply" value={r} onChange={e=>setR(e.target.value)} onKeyDown={e=>e.key==='Enter'&&reply(x.id)}/><button className="btn" onClick={()=>reply(x.id)} aria-label="Send"><Send size={16}/></button></div></div>}</div>)}</div></>}
