import {useOutside} from '../../Components/hooks/useOutside'
import SiteFooter from '../../Components/Shared/SiteFooter'
import {useState} from 'react'
import {Link,Outlet,useNavigate,useSearchParams} from 'react-router-dom'
import {Search,Globe,ChevronDown,Facebook,Youtube,Linkedin,Instagram} from 'lucide-react'
import logo from '../../assets/TechOf_Logo.png'
import Ph from '../../Components/Shared/Ph'
import {useLang} from '../../Components/context/LangContext'
import {useData} from '../../Components/hooks/useData'
import {useAuth} from '../../Components/hooks/useAuth'
import {ROLE_HOME} from '../../Components/constants/roles'
const TABS=[['','For Individuals'],['business','For Businesses'],['university','For Universities'],['government','For Governments']]
export default function PublicLayout(){const {t,lang,setLang}=useLang(),{user}=useAuth(),[cs]=useData('courses','courses.json'),[q,setQ]=useState(''),[ex,setEx]=useState(false),exRef=useOutside(()=>setEx(false)),go=useNavigate(),[sp]=useSearchParams(),aud=TABS.some(([k])=>k&&k===sp.get('for'))?sp.get('for'):''
 const live=(cs||[]).filter(c=>c.status==='live'),depts=[...new Set(live.map(c=>(c.cat||c.dept)))]
 const col=(h,items)=><div><b className="text-sm">{h}</b>{items.map(x=><p key={x} className="mt-2 text-sm text-navy/80 hover:text-brand">{x}</p>)}</div>
 return <div className="min-h-screen bg-white">
 <div className="bg-navy text-xs text-white"><div className="mx-auto flex max-w-7xl gap-5 overflow-x-auto px-4 py-2 whitespace-nowrap">{TABS.map(([k,l])=><Link key={l} to={k?`/?for=${k}`:'/'} aria-current={aud===k?'page':undefined} className={`border-b-2 pb-0.5 transition ${aud===k?'border-white font-bold':'border-transparent text-white/75 hover:text-white'}`}>{t(l)}</Link>)}</div></div>
 <header className="sticky top-0 z-40 border-b border-navy/15 bg-white"><div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-2 sm:gap-3"><Link to="/" className="flex items-center gap-2 text-lg font-bold text-brand"><img src={logo} alt="TechOf" className="h-9"/>Scholar</Link>
 <div ref={exRef} className="relative"><button aria-expanded={ex} className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium hover:bg-mist" onClick={()=>setEx(!ex)}>{t('Explore')}<ChevronDown size={15}/></button>{ex&&<div className="pop absolute left-0 top-11 z-50 w-56 rounded-xl border border-navy/15 bg-white p-2">{depts.map(d=><Link key={d} onClick={()=>setEx(false)} to={{pathname:'/',search:'?dept='+encodeURIComponent(d),hash:'#courses'}} className="block rounded-lg px-3 py-2 text-sm hover:bg-mist">{d}</Link>)}</div>}</div>
 <Link to="/plus" className="hidden px-3 py-2 text-sm font-medium hover:bg-mist md:block rounded-lg">{t('Scholar Plus')}</Link><a href="/#team" className="hidden px-3 py-2 text-sm font-medium hover:bg-mist md:block rounded-lg">{t('Instructors')}</a>
 <form className="relative order-last w-full sm:order-none sm:w-auto sm:min-w-40 sm:flex-1" onSubmit={e=>{e.preventDefault();go('/?q='+encodeURIComponent(q)+'#courses')}}><input className="w-full rounded-full border border-navy/40 py-2 pl-4 pr-12 text-sm outline-none focus:border-brand" placeholder={t('p.search')} value={q} onChange={e=>setQ(e.target.value)}/><button className="absolute right-1 top-1 grid h-8 w-8 place-items-center rounded-full bg-brand text-white" aria-label="Search"><Search size={15}/></button></form>
 <button className="ml-auto grid h-9 w-9 place-items-center sm:ml-0 rounded-full hover:bg-mist" onClick={()=>setLang(lang==='bn'?'en':'bn')} aria-label="Language" title={lang==='bn'?'English':'বাংলা'}><Globe size={19}/></button>
 {user?<Link to={ROLE_HOME[user.role]} className="btn">Dashboard</Link>:<><Link to="/login" className="px-2 text-sm font-semibold text-brand">{t('Log In')}</Link><Link to="/login" className="btn btn-line !hidden sm:!inline-flex">{t('Join for Free')}</Link></>}</div></header>
 <main className="mx-auto max-w-7xl px-4 pb-10 pt-4"><Outlet/></main>
 <SiteFooter depts={depts} live={live}/></div>}
