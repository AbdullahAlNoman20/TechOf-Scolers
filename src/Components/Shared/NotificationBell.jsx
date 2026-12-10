import {useState} from 'react'
import {Bell} from 'lucide-react'
import {useData} from '../hooks/useData'
import {fmt} from '../utils/helpers'
export default function NotificationBell(){const [n]=useData('notifications','notifications.json'),[open,setOpen]=useState(false),[seen,setSeen]=useState(()=>+localStorage.getItem('scholar:seen')||0)
 const list=n||[],unread=list.filter(x=>+new Date(x.at)>seen).length
 const toggle=()=>{setOpen(!open);if(!open){const t=Date.now();localStorage.setItem('scholar:seen',t);setTimeout(()=>setSeen(t),1500)}}
 return <div className="relative"><button className="glass relative grid h-10 w-10 place-items-center p-0" onClick={toggle} aria-label="Notifications"><Bell size={18}/>{unread>0&&<b className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[11px]">{unread>99?'99+':unread}</b>}</button>
 {open&&<div className="glass pop absolute right-0 z-50 mt-2 max-h-96 w-72 overflow-y-auto bg-white/90"><b>Notifications</b>{list.slice(0,10).map(x=><div key={x.id} className="border-b border-navy/10 py-2 text-sm">{x.msg}<br/><small className="text-navy/60">{fmt(x.at)}</small></div>)}</div>}</div>}
