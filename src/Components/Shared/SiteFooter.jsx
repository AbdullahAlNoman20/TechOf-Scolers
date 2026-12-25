import {Link} from 'react-router-dom'
import {Facebook,Youtube,Linkedin,Instagram} from 'lucide-react'
import {useLang} from '../context/LangContext'
import {useToast} from '../hooks/useToast'
import Ph from './Ph'
const SOCIAL=[[Facebook,'Facebook','https://www.facebook.com/'],[Youtube,'YouTube','https://www.youtube.com/'],[Linkedin,'LinkedIn','https://www.linkedin.com/'],[Instagram,'Instagram','https://www.instagram.com/']]
const I=s=>`/info/${s}`
export default function SiteFooter({depts,live}){const {t,tx}=useLang(),{push}=useToast()
 const col=(h,items)=><div><b className="text-sm">{h}</b>{items.map(([l,to])=><Link key={l} to={to} className="mt-2 block text-sm text-navy/80 hover:text-brand">{l}</Link>)}</div>
 const soon=()=>push(tx({en:'The app is coming soon.',bn:'অ্যাপ শীঘ্রই আসছে।'}))
 return <footer className="border-t border-navy/15 bg-white"><div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-2 lg:grid-cols-5">
 {col(t('Departments'),depts.slice(0,8).map(d=>[d,`/?dept=${encodeURIComponent(d)}`]))}{col(t('Courses'),live.slice(0,6).map(c=>[c.title,`/course/${c.id}`]))}
 {col(t('Community'),[['Learners','/#courses'],['Partners','/?for=business'],['Blog','/#blog'],['Scholar Podcast',I('podcast')],['Social Impact',I('impact')]])}
 {col(t('Company'),[['About',I('about')],['Leadership',I('leadership')],['Careers',I('careers')],['Catalog','/#courses'],['Scholar Plus','/plus'],['Certificates','/plus']])}
 <div>{col(t('More'),[['Press',I('press')],['Terms',I('terms')],['Privacy',I('privacy')],['Help',I('help')],['Accessibility',I('accessibility')],['Contact',I('contact')]])}<b className="mt-4 block text-sm">{t('Get the app')}</b><div className="mt-2 grid gap-2">{['apple','google'].map(s=><button key={s} type="button" onClick={soon} aria-label={s==='apple'?'App Store':'Google Play'}><Ph src={`common/store-${s}.png`} className="h-10 w-32 rounded-lg"/></button>)}</div></div></div>
 <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 border-t border-navy/15 px-4 py-4 text-xs"><span>© 2026 TechOf Solution. {t('f.rights')}</span><span className="flex gap-2">{SOCIAL.map(([Ic,n,u])=><a key={n} href={u} target="_blank" rel="noopener noreferrer" aria-label={n} className="grid h-8 w-8 place-items-center rounded-full bg-navy text-white transition hover:bg-brand"><Ic size={14}/></a>)}</span></div></footer>}