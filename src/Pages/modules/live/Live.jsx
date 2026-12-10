import {Video,BellRing,Check} from 'lucide-react'
import {useAuth} from '../../../Components/hooks/useAuth'
import {useToast} from '../../../Components/hooks/useToast'
import {useData} from '../../../Components/hooks/useData'
import {dataStore} from '../../../Components/services/dataStore'
import {fmt} from '../../../Components/utils/helpers'
import PageHeader from '../../../Components/Shared/PageHeader'
import DataTable from '../../../Components/Shared/DataTable'
import AINote from '../../../Components/Shared/AINote'
import Loader from '../../../Components/Shared/Loader'
export default function Live(){const {user}=useAuth(),{push}=useToast(),[ls,setLs]=useData('live','live.json')
 if(!ls)return <Loader/>
 const join=r=>{setLs(x=>x.map(s=>s.id===r.id?{...s,joined:[...new Set([...s.joined,user.id])]}:s));dataStore.notify(`${user.name} joined ${r.title}`);push('Attendance recorded automatically')}
 return <><PageHeader title="Scholar Live" sub="Scheduled live classes with automatic attendance and replay"/>
 <div className="glass"><p className="mb-3 flex items-center gap-2 text-sm"><BellRing size={16} className="text-teal"/>Reminders go out automatically 24 hours, 1 hour and 10 minutes before each class.</p>
 <DataTable rows={ls} cols={[{k:'title',label:'Class'},{k:'teacher',label:'Teacher'},{k:'at',label:'When',render:r=>fmt(r.at)+' · '+r.time},{k:'n',label:'Attended',render:r=>r.joined.length},{k:'a',label:'',render:r=>user.role==='student'?<button className="btn py-1" onClick={()=>join(r)}>{r.joined.includes(user.id)?<><Check size={14}/>Joined</>:<><Video size={14}/>Join</>}</button>:<span className="tag">{r.replay?'replay ready':'scheduled'}</span>}]}/>
 <AINote note="Live Notes: captions, summary and post-class quiz will use a live provider (Zoom SDK, LiveKit or Jitsi) later"/></div></>}
