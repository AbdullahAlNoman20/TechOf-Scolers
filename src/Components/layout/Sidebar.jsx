import {NavLink} from 'react-router-dom'
import {LogOut} from 'lucide-react'
import logo from '../../assets/TechOf_Logo.png'
import {NAV,can} from '../constants/navigation'
import {useLang} from '../context/LangContext'
import {ROLE_LABELS} from '../constants/roles'
import {useAuth} from '../hooks/useAuth'
export default function Sidebar(){const {user,logout}=useAuth(),{t}=useLang(),items=NAV.filter(n=>can(user,n))
 return <aside className="glass sticky top-0 m-3 hidden h-[calc(100vh-1.5rem)] w-60 shrink-0 flex-col gap-1 md:flex print:hidden"><div className="mb-2 flex items-center gap-2"><img src={logo} alt="TechOf" className="h-11"/><b>TechOf Scholar</b></div>
 {items.map(n=><NavLink key={n.to} to={n.to} className={({isActive})=>`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition hover:translate-x-1 ${isActive?'bg-navy text-white':'hover:bg-white/70'}`}><n.icon size={18}/>{t('nav.'+n.to)}</NavLink>)}
 <div className="mt-auto border-t border-navy/15 pt-3"><div className="flex items-center gap-2 text-sm"><span className="grid h-9 w-9 place-items-center rounded-full text-xs font-bold text-white" style={{background:user.color}}>{user.name[0]}</span><span><b className="block">{user.name}</b><small>{ROLE_LABELS[user.role]}</small></span></div>
 <button className="btn mt-3 w-full" onClick={logout}><LogOut size={16}/>Logout</button></div></aside>}
