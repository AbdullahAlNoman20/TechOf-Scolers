import {useState} from 'react'
import {Send} from 'lucide-react'
import {useAuth} from '../../../Components/hooks/useAuth'
import {useToast} from '../../../Components/hooks/useToast'
import {useData} from '../../../Components/hooks/useData'
import {dataStore} from '../../../Components/services/dataStore'
import {triage,fmt} from '../../../Components/utils/helpers'
import PageHeader from '../../../Components/Shared/PageHeader'
import DataTable from '../../../Components/Shared/DataTable'
import AINote from '../../../Components/Shared/AINote'
import Loader from '../../../Components/Shared/Loader'
export default function Doubts(){const {user}=useAuth(),{push}=useToast(),[dq,setDq]=useData('doubts','doubts.json'),[us]=useData('users','users.json'),[t,setT]=useState(''),[r,setR]=useState({})
 if(!dq||!us)return <Loader/>
 const staff=user.role!=='student',sup=us.filter(u=>u.role==='support'),rows=staff?dq:dq.filter(x=>x.uid===user.id)
 const ask=()=>{if(t.trim().length<8)return push('Please write at least 8 characters.','error');const a=sup[dq.length%sup.length];setDq(d=>[{id:'d-'+Date.now(),uid:user.id,name:user.name,text:t.trim(),cat:triage(t),to:a.name,status:'open',at:new Date().toISOString(),reply:null,replyBy:null},...d]);dataStore.notify(`New doubt assigned to ${a.name}`);push('Sent to '+a.name);setT('')}
 const send=x=>{const v=(r[x.id]||'').trim();if(v.length<2)return push('Write a reply first.','error');setDq(d=>d.map(y=>y.id===x.id?{...y,status:'answered',reply:v,replyBy:user.name}:y));dataStore.notify(`${user.name} replied to ${x.name}`);push('Reply sent to '+x.name)}
 return <><PageHeader title="Scholar Doubt Desk" sub={staff?'Answer student questions. Replies appear instantly in their account.':'Ask any doubt. A Support Instructor replies here.'}/>
 {!staff&&<div className="glass mb-3"><textarea className="field" rows={3} placeholder="Write your doubt" value={t} onChange={e=>setT(e.target.value)}/><button className="btn mt-2" onClick={ask}><Send size={16}/>Ask doubt</button></div>}
 <div className="glass"><DataTable rows={rows} cols={[{k:'at',label:'Date',render:x=>fmt(x.at)},{k:'name',label:'Student'},{k:'text',label:'Question',render:x=><span>{x.text}{x.lesson&&<small className="block text-navy/60">Class: {x.lesson}</small>}</span>},{k:'cat',label:'Category',render:x=><span className="tag">{x.cat}</span>},{k:'to',label:'Assigned to'},{k:'reply',label:'Reply',render:x=>x.reply?<span><b>{x.replyBy}:</b> {x.reply}</span>:staff?<span className="flex gap-1"><input className="field py-1" placeholder="Reply" value={r[x.id]||''} onChange={e=>setR({...r,[x.id]:e.target.value})}/><button className="btn py-1" onClick={()=>send(x)} aria-label="Send"><Send size={14}/></button></span>:'Waiting'}]}/>
 <AINote note="Doubt Triage and Reply Copilot: category is keyword-based and assignment is round-robin now. AI will draft replies with class links"/></div></>}
