import {useState} from 'react'
import {NavLink} from 'react-router-dom'
import {MoreHorizontal} from 'lucide-react'
import {NAV,can} from '../constants/navigation'
import {useLang} from '../context/LangContext'
import {useAuth} from '../hooks/useAuth'
export default function BottomBar(){const {user,logout}=useAuth(),{t}=useLang(),[more,setMore]=useState(false),all=NAV.filter(n=>can(user,n)),main=all.slice(0,4),rest=all.slice(4)
 const cls=({isActive})=>`flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 text-[11px] transition ${isActive?'bg-navy text-white':''}`
 return <><nav className="glass fixed inset-x-2 z-40 flex justify-around p-1.5 md:hidden print:hidden" style={{bottom:'calc(0.5rem + env(safe-area-inset-bottom))'}}>{main.map(n=><NavLink key={n.to} to={n.to} className={cls}><n.icon size={20}/>{t('nav.'+n.to).split(' ')[0]}</NavLink>)}<button className={cls({isActive:more})} onClick={()=>setMore(!more)}><MoreHorizontal size={20}/>More</button></nav>
 {more&&<div className="fixed inset-0 z-30 md:hidden print:hidden" onClick={()=>setMore(false)}><div className="glass pop absolute inset-x-2 bg-white/90" style={{bottom:'calc(5rem + env(safe-area-inset-bottom))'}}><div className="grid grid-cols-3 gap-2">{rest.map(n=><NavLink key={n.to} to={n.to} className={cls}><n.icon size={22}/>{t('nav.'+n.to)}</NavLink>)}</div><button className="btn mt-3 w-full" onClick={logout}>Logout</button></div></div>}</>}
