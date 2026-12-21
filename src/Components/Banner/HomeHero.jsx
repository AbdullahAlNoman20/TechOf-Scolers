import {Link} from 'react-router-dom'
import Banner from './Banner'
import {useLang} from '../context/LangContext'
export default function HomeHero({cms}){const {t,tx}=useLang()
 return <div className="grid gap-3 lg:grid-cols-2">
 <Banner src="home/hero-banner-1.png" className="min-h-80"><b className="text-sm text-gold">Scholar Plus</b><h1 className="mt-1 text-3xl font-bold">{tx(cms.coupon.text)}</h1><p className="mt-2 text-white/85">{tx(cms.hero.sub)}</p><Link to="/plus" className="btn mt-4 self-start !bg-white !text-brand">{t('Save now')}</Link></Banner>
 <Banner src="home/hero-banner-2.png" className="min-h-80"><h2 className="text-3xl font-bold">{tx(cms.hero.title)}</h2><p className="mt-2 text-white/85">{tx({en:'Free courses and free previews, start today.',bn:'ফ্রি কোর্স ও ফ্রি প্রিভিউ দিয়ে আজই শুরু করুন।'})}</p><Link to="/login" className="btn btn-gold mt-4 self-start">{t('Join for Free')}</Link></Banner></div>}