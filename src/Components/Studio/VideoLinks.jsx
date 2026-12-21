import {useState} from 'react'
import {useToast} from '../hooks/useToast'
import {ytId} from '../Shared/VideoPlayer'
// rows = only the courses this user may edit
export default function VideoLinks({rows,setCs}){const {push}=useToast(),[cid,setCid]=useState(''),[at,setAt]=useState(''),[url,setUrl]=useState('')
 const c=rows.find(x=>String(x.id)===cid)
 const save=()=>{const [m,l]=at.split('.').map(Number),id=ytId(url.trim())
  if(!c?.modules[m]?.lessons[l])return push('Select a course and a class.','error')
  if(!id)return push('Enter a valid https YouTube link.','error')
  setCs(all=>all.map(x=>x.id!==c.id?x:{...x,modules:x.modules.map((md,i)=>i!==m?md:{...md,lessons:md.lessons.map((ls,j)=>j!==l?ls:{...ls,v:'https://youtu.be/'+id})})}))
  setUrl('');push('Video link saved')}
 return <div className="glass mb-3 grid gap-2 sm:grid-cols-2"><b className="sm:col-span-2">Class videos (YouTube)</b>
 <select className="field" value={cid} onChange={e=>{setCid(e.target.value);setAt('')}}><option value="">Select course</option>{rows.map(x=><option key={x.id} value={x.id}>{x.title}</option>)}</select>
 <select className="field" value={at} onChange={e=>setAt(e.target.value)} disabled={!c}><option value="">Select class</option>{c?.modules.flatMap((m,i)=>m.lessons.map((l,j)=><option key={i+'.'+j} value={i+'.'+j}>{m.t} › {l.t}</option>))}</select>
 <input className="field" type="url" maxLength={200} placeholder="https://youtu.be/..." value={url} onChange={e=>setUrl(e.target.value)}/><button className="btn" onClick={save}>Save link</button></div>}