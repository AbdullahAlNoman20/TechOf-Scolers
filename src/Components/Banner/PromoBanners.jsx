import {Link} from 'react-router-dom'
import Banner from './Banner'
import {useLang} from '../context/LangContext'
export default function PromoBanners({cms}){const {t,tx}=useLang()
 return <div className="mt-12 grid gap-3 md:grid-cols-2">
 <Banner src="home/banner-plus.png" className="min-h-60"><b className="text-gold">Scholar Plus</b><h3 className="text-2xl font-bold">{tx(cms.coupon.text)}</h3><Link to="/plus" className="btn mt-3 self-start !bg-white !text-brand">{t('Save now')}</Link></Banner>
 <Banner src="home/banner-teams.png" className="min-h-60"><b className="text-gold">Scholar {t('Teams')}</b><h3 className="text-2xl font-bold">{tx(cms.offers[1].title)}</h3><Link to="/?for=business" className="btn mt-3 self-start !bg-white !text-brand">{t('Get started')}</Link></Banner></div>}