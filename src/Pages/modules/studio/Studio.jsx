import VideoLinks from '../../../Components/Studio/VideoLinks'
import {useState} from 'react'
import {Plus,Sparkles} from 'lucide-react'
import {useAuth} from '../../../Components/hooks/useAuth'
import {useToast} from '../../../Components/hooks/useToast'
import {useData} from '../../../Components/hooks/useData'
import {dataStore} from '../../../Components/services/dataStore'
import {bdt} from '../../../Components/utils/helpers'
import PageHeader from '../../../Components/Shared/PageHeader'
import DataTable from '../../../Components/Shared/DataTable'
import AINote from '../../../Components/Shared/AINote'
import Loader from '../../../Components/Shared/Loader'
export default function Studio(){const {user}=useAuth(),{push}=useToast(),[cs,setCs]=useData('courses','courses.json'),[f,setF]=useState({title:'',dept:'',price:''}),[e,setE]=useState('')
 if(!cs)return <Loader/>
 const rows=user.role==='teacher'?cs.filter(c=>c.tid===user.id):cs
 const add=arch=>{if(f.title.trim().length<3||f.price===''||+f.price<0)return setE('Title needs 3+ characters and price must be 0 or more.');setE('')
  const mods=arch?['Introduction (free preview)','Core Concepts','Revision'].map(t=>({t,lessons:[{t:t+' class',d:20},{t:t+' practice',d:15}]})):[{t:'Module 1 (free preview)',lessons:[{t:'Introduction',d:10}]}]
  setCs(c=>[{id:Date.now(),title:f.title.trim(),dept:f.dept.trim()||'General',by:user.name,tid:user.id,price:+f.price,rating:0,status:'review',modules:mods},...c]);dataStore.notify(`Course "${f.title}" sent for admin review`);push('Sent for review');setF({title:'',dept:'',price:''})}
 return <><PageHeader title="Scholar Studio" sub="Create courses. Admin reviews and publishes."/>
 <div className="glass mb-3 grid gap-2 sm:grid-cols-3"><input className="field" placeholder="Course title" value={f.title} onChange={x=>setF({...f,title:x.target.value})}/><input className="field" placeholder="Department" value={f.dept} onChange={x=>setF({...f,dept:x.target.value})}/><input className="field" type="number" min="0" placeholder="Price (BDT)" value={f.price} onChange={x=>setF({...f,price:x.target.value})}/>
 {e&&<p className="text-sm text-red-700 sm:col-span-3">{e}</p>}<div className="flex flex-wrap gap-2 sm:col-span-3"><button className="btn" onClick={()=>add(false)}><Plus size={16}/>Create course</button><button className="btn btn-teal" onClick={()=>add(true)}><Sparkles size={16}/>Create with Course Architect</button></div>
 <div className="sm:col-span-3"><AINote note="Course Architect: modules come from a template for now. AI will draft modules and the daily class plan from a syllabus"/></div></div>
 <VideoLinks rows={rows} setCs={setCs}/>
 <div className="glass"><DataTable rows={rows} cols={[{k:'title',label:'Course'},{k:'dept',label:'Department'},{k:'by',label:'Teacher'},{k:'price',label:'Price',render:r=>bdt(r.price)},{k:'m',label:'Modules',render:r=>r.modules.length},{k:'status',label:'Status',render:r=><span className="tag">{r.status}</span>}]}/></div></>}
