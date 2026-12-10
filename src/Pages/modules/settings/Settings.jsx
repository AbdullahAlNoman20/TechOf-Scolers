import {useState} from 'react'
import {Save} from 'lucide-react'
import {useAuth} from '../../../Components/hooks/useAuth'
import {useToast} from '../../../Components/hooks/useToast'
import {useData} from '../../../Components/hooks/useData'
import {ROLE_LABELS} from '../../../Components/constants/roles'
import PageHeader from '../../../Components/Shared/PageHeader'
import AINote from '../../../Components/Shared/AINote'
import Loader from '../../../Components/Shared/Loader'
export default function Settings(){const {user}=useAuth(),{push}=useToast(),[us,setUs]=useData('users','users.json'),[pf,setPf]=useData('prefs','prefs.json'),[st,setSt]=useData('settings','settings.json'),[name,setName]=useState(user.name)
 if(!us||!pf||!st)return <Loader/>
 const p={email:true,sms:false,push:true,lang:'English',...pf[user.id]},set=(k,v)=>setPf(x=>({...x,[user.id]:{...p,[k]:v}}))
 const save=()=>{if(name.trim().length<3)return push('Name needs 3+ characters.','error');setUs(u=>u.map(x=>x.id===user.id?{...x,name:name.trim()}:x));localStorage.setItem('scholar:session',JSON.stringify({...user,name:name.trim()}));push('Saved. Reloading...');setTimeout(()=>location.reload(),600)}
 return <><PageHeader title="Scholar Settings" sub={`${ROLE_LABELS[user.role]} · ${user.email}`}/><div className="grid gap-3 lg:grid-cols-2">
 <div className="glass"><h3 className="mb-2 font-bold">Profile</h3><input className="field mb-2" value={name} maxLength={60} onChange={e=>setName(e.target.value)}/><button className="btn" onClick={save}><Save size={16}/>Save profile</button></div>
 <div className="glass"><h3 className="mb-2 font-bold">Alerts and language</h3>{[['email','Email alerts'],['sms','SMS alerts'],['push','Push alerts']].map(([k,l])=><label key={k} className="flex justify-between border-b border-navy/10 py-2 text-sm">{l}<input type="checkbox" checked={p[k]} onChange={e=>set(k,e.target.checked)}/></label>)}<select className="field mt-2" value={p.lang} onChange={e=>set('lang',e.target.value)}><option>English</option><option>Bangla</option></select><AINote note="Language: full Bangla interface and Bangla AI answers are added with the real backend and i18n files"/></div>
 {['admin','super'].includes(user.role)&&<div className="glass lg:col-span-2"><h3 className="mb-2 font-bold">Platform automation (Admin)</h3><label className="flex justify-between border-b border-navy/10 py-2 text-sm">Drip schedule: unlock one class per day after enrollment<input type="checkbox" checked={!!st.drip} onChange={()=>setSt(s=>({...s,drip:!s.drip}))}/></label></div>}</div></>}
