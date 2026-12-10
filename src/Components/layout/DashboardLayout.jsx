import {Outlet,useLocation} from 'react-router-dom'
import Sidebar from './Sidebar'
import BottomBar from './BottomBar'
import Letterhead from '../Shared/Letterhead'
import NotificationBell from '../Shared/NotificationBell'
import {useAuth} from '../hooks/useAuth'
import {useLang} from '../context/LangContext'
import {Globe} from 'lucide-react'
import {ROLE_LABELS} from '../constants/roles'
export default function DashboardLayout(){const {pathname}=useLocation(),{user}=useAuth(),{lang,setLang}=useLang()
 return <div className="flex min-h-screen"><Sidebar/><main className="min-w-0 flex-1 px-3 pb-28 pt-4 md:px-6 md:pb-8" style={{perspective:1000}}><header className="mb-3 flex items-center justify-end gap-2 print:hidden"><button className="btn btn-gold py-1.5" onClick={()=>setLang(lang==='bn'?'en':'bn')}><Globe size={15}/>{lang==='bn'?'EN':'বাংলা'}</button><span className="tag">{ROLE_LABELS[user.role]}</span><NotificationBell/></header><Letterhead/><div key={pathname} className="page"><Outlet/></div></main><BottomBar/></div>}
