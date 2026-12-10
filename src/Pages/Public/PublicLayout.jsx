import {useState} from 'react'
import {Link,Outlet,useNavigate} from 'react-router-dom'
import {Search,Globe,ChevronDown,Facebook,Youtube,Linkedin,Instagram} from 'lucide-react'
import logo from '../../assets/TechOf_Logo.png'
import Ph from '../../Components/Shared/Ph'
import {useLang} from '../../Components/context/LangContext'
import {useData} from '../../Components/hooks/useData'
import {useAuth} from '../../Components/hooks/useAuth'
import {ROLE_HOME} from '../../Components/constants/roles'
export default function PublicLayout(){const {t,lang,setLang}=useLang(),{user}=useAuth(),[cs]=useData('courses','courses.json'),[q,setQ]=useState(''),[ex,setEx]=useState(false),go=useNavigate()
 const live=(cs||[]).filter(c=>c.status==='live'),depts=[...new Set(live.map(c=>c.dept))]
 const col=(h,items)=><div><b className="text-sm">{h}</b>{items.map(x=><p key={x} className="mt-2 text-sm text-navy/80 hover:text-brand">{x}</p>)}</div>
 return <div className="min-h-screen bg-white">
 <div className="bg-navy text-xs text-white"><div className="mx-auto flex max-w-7xl gap-5 overflow-x-auto px-4 py-2 whitespace-nowrap"><b className="border-b-2 border-white pb-0.5">{t('For Individuals')}</b><span>{t('For Businesses')}</span><span>{t('For Universities')}</span><span>{t('For Governments')}</span></div></div>
 <header className="sticky top-0 z-40 border-b border-navy/15 bg-white"><div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-2"><Link to="/" className="flex items-center gap-2 text-lg font-bold text-brand"><img src={logo} alt="TechOf" className="h-9"/>Scholar</Link>
 <div className="relative"><button className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium hover:bg-mist" onClick={()=>setEx(!ex)}>{t('Explore')}<ChevronDown size={15}/></button>{ex&&<div className="pop absolute left-0 top-11 z-50 w-56 rounded-xl border border-navy/15 bg-white p-2">{depts.map(d=><Link key={d} onClick={()=>setEx(false)} to={{pathname:'/',search:'?dept='+encodeURIComponent(d),hash:'#courses'}} className="block rounded-lg px-3 py-2 text-sm hover:bg-mist">{d}</Link>)}</div>}</div>
 <Link to="/plus" className="hidden px-3 py-2 text-sm font-medium hover:bg-mist md:block rounded-lg">{t('Scholar Plus')}</Link><a href="/#team" className="hidden px-3 py-2 text-sm font-medium hover:bg-mist md:block rounded-lg">{t('Instructors')}</a>
 <form className="relative min-w-40 flex-1" onSubmit={e=>{e.preventDefault();go('/?q='+encodeURIComponent(q)+'#courses')}}><input className="w-full rounded-full border border-navy/40 py-2 pl-4 pr-12 text-sm outline-none focus:border-brand" placeholder={t('p.search')} value={q} onChange={e=>setQ(e.target.value)}/><button className="absolute right-1 top-1 grid h-8 w-8 place-items-center rounded-full bg-brand text-white" aria-label="Search"><Search size={15}/></button></form>
 <button className="grid h-9 w-9 place-items-center rounded-full hover:bg-mist" onClick={()=>setLang(lang==='bn'?'en':'bn')} aria-label="Language" title={lang==='bn'?'English':'বাংলা'}><Globe size={19}/></button>
 {user?<Link to={ROLE_HOME[user.role]} className="btn">Dashboard</Link>:<><Link to="/login" className="px-2 text-sm font-semibold text-brand">{t('Log In')}</Link><Link to="/login" className="btn btn-line">{t('Join for Free')}</Link></>}</div></header>
 <main className="mx-auto max-w-7xl px-4 pb-10 pt-4"><Outlet/></main>
 <footer className="border-t border-navy/15 bg-white"><div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-2 lg:grid-cols-5">{col(t('Departments'),depts.slice(0,8))}{col(t('Courses'),live.slice(0,6).map(c=>c.title))}{col(t('Community'),['Learners','Partners','Blog','Scholar Podcast','Social Impact'])}{col(t('Company'),['About','Leadership','Careers','Catalog','Scholar Plus','Certificates'])}<div>{col(t('More'),['Press','Terms','Privacy','Help','Accessibility','Contact'])}<b className="mt-4 block text-sm">{t('Get the app')}</b><div className="mt-2 grid gap-2"><Ph src="common/store-apple.png" className="h-10 w-32 rounded-lg"/><Ph src="common/store-google.png" className="h-10 w-32 rounded-lg"/></div></div></div>
 <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 border-t border-navy/15 px-4 py-4 text-xs"><span>© 2026 TechOf Solution. {t('f.rights')}</span><span className="flex gap-2">{[Facebook,Youtube,Linkedin,Instagram].map((I,i)=><span key={i} className="grid h-8 w-8 place-items-center rounded-full bg-navy text-white"><I size={14}/></span>)}</span></div></footer></div>}
