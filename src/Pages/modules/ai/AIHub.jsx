import {useState} from 'react'
import {CalendarClock,MessageCircle} from 'lucide-react'
import {useAuth} from '../../../Components/hooks/useAuth'
import {useData} from '../../../Components/hooks/useData'
import {lessonKeys} from '../../../Components/utils/helpers'
import PageHeader from '../../../Components/Shared/PageHeader'
import AINote from '../../../Components/Shared/AINote'
import Loader from '../../../Components/Shared/Loader'
export default function AIHub(){const {user}=useAuth(),[cs]=useData('courses','courses.json'),[en]=useData('enrol','enrol.json'),[st]=useData('settings','settings.json'),[ex,setEx]=useState(''),[h,setH]=useState(2),[plan,setPlan]=useState(null),[q,setQ]=useState(''),[chat,setChat]=useState([])
 if(!cs||!en||!st)return <Loader/>
 const me=en[user.id]?.enrolled||[],n=cs.filter(c=>me.includes(c.id)).flatMap(lessonKeys).length||12,days=ex?Math.ceil((new Date(ex)-Date.now())/864e5):0
 const build=()=>{if(days<1)return setPlan({err:'Pick an exam date in the future.'});const span=Math.min(days,14),per=Math.ceil(n/span);setPlan({days,per,rows:Array.from({length:Math.min(span,7)},(_,i)=>`Day ${i+1}: ${per} class(es), ${h}h study, 20 min revision`)})}
 const ask=()=>{if(q.trim().length<3)return;const t=cs.flatMap(c=>c.modules.flatMap(m=>m.lessons)).find(l=>q.toLowerCase().includes(l.t.toLowerCase().split(' ')[0]));setChat(c=>[...c,{q,a:t?`Revisit the class "${t.t}". If it is still unclear, ask in Doubt Desk.`:'I could not find this in your courses. Ask in Doubt Desk and an instructor will reply.'}]);setQ('')}
 return <><PageHeader title="Scholar AI" sub="Fast-Track planner and Tutor"/><div className="grid gap-3 lg:grid-cols-2">
 <div className="glass"><h3 className="flex items-center gap-2 font-bold"><CalendarClock size={18}/>Scholar Fast-Track</h3>{!st.ai.fast?<p className="mt-2 text-sm">Switched off by Admin.</p>:<><div className="my-2 grid grid-cols-2 gap-2"><input className="field" type="date" value={ex} onChange={e=>setEx(e.target.value)}/><input className="field" type="number" min="1" max="12" value={h} onChange={e=>setH(e.target.value)}/></div><button className="btn" onClick={build}>Build my plan</button>
  <AINote note="Fast-Track: classes are split evenly across days left. AI will weigh weak topics and exam weight later">{plan&&(plan.err?plan.err:<><b>{plan.days} days left.</b><ul className="mt-1 list-disc pl-5">{plan.rows.map(r=><li key={r}>{r}</li>)}<li>Last 2 days: full revision and a mock exam</li></ul></>)}</AINote></>}</div>
 <div className="glass"><h3 className="flex items-center gap-2 font-bold"><MessageCircle size={18}/>Scholar Tutor</h3>{!st.ai.tutor?<p className="mt-2 text-sm">Switched off by Admin.</p>:<><div className="my-2 flex gap-2"><input className="field" placeholder="Ask a doubt" value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==='Enter'&&ask()}/><button className="btn" onClick={ask}>Ask</button></div>
  {chat.map((c,i)=><div key={i} className="mb-2 text-sm"><b>You:</b> {c.q}<br/><b className="text-teal">Tutor:</b> {c.a}</div>)}<AINote note="Tutor: answers must be grounded in the Scholar Content Index. This stub only matches class titles"/></>}</div></div></>}
