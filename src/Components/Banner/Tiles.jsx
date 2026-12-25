import {Link} from 'react-router-dom'
import {useLang} from '../context/LangContext'
import {useToast} from '../hooks/useToast'
import Ph from '../Shared/Ph'
export function PromoTiles(){const {t}=useLang()
 return <div className="mt-12 grid gap-3 md:grid-cols-3">{[['Launch a new career','home/promo-career.png','/#courses'],['Try for Business','home/promo-business.png','/?for=business'],['Earn a degree','home/promo-degree.png','/?for=university']].map(([k,i,to])=><Link key={k} to={to} className="flex items-center justify-between gap-2 rounded-2xl bg-[#EAF1FB] p-4 transition hover:-translate-y-1 hover:shadow"><b className="text-lg">{t(k)}</b><Ph src={i} className="h-16 w-24 rounded-lg"/></Link>)}</div>}
const CAR=[['Accountant','Accounting'],['Data Analyst','CSE'],['Economist','Economics'],['Teacher','English']]
export function CareerTiles({cms}){const {tx}=useLang()
 return <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{CAR.map(([c,q],i)=><Link key={c} to={`/?q=${q}`} className="rounded-2xl bg-[#FFF3DC] p-3 transition hover:-translate-y-1 hover:shadow"><Ph src={`home/career-${i+1}.jpg`} className="h-36 w-full rounded-xl"/><b className="mt-2 block">{c}</b><p className="text-sm text-navy/70">{tx(cms.features[i].desc)}</p></Link>)}</div>}
export function BlogCards({cms}){const {tx}=useLang(),{push}=useToast()
 return <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{cms.blog.map((b,i)=><button key={b.id} type="button" onClick={()=>push(tx({en:'Full article is coming soon.',bn:'পূর্ণ আর্টিকেল শীঘ্রই আসছে।'}))} className="rounded-2xl border border-navy/15 p-3 text-left transition hover:-translate-y-1 hover:border-brand"><Ph src={`blog/blog-${i+1}.jpg`} className="h-32 w-full rounded-xl"/><span className="tag mt-2">{b.tag}</span><b className="mt-1 block">{tx(b.title)}</b><small className="text-navy/60">{b.read} min</small></button>)}</div>}