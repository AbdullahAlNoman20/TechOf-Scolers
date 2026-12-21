import {ArrowRight} from 'lucide-react'
import Banner from './Banner'
import {useLang} from '../context/LangContext'
const LABEL={business:'For Businesses',university:'For Universities',government:'For Governments'}
export default function AudienceHero({k,a}){const {t,tx}=useLang()
 return <Banner src={`home/for-${a.img}.png`} className="min-h-[26rem]"><div className="max-w-2xl"><b className="text-sm text-gold">TechOf Scholar · {t(LABEL[k])}</b><h1 className="mt-2 text-3xl font-bold md:text-5xl">{tx(a.hero)}</h1><p className="mt-3 text-white/85">{tx(a.sub)}</p>
 <div className="mt-5 flex flex-wrap gap-2"><a href="#contact" className="btn btn-gold">{t('Get started')}<ArrowRight size={16}/></a><a href="#plans" className="btn !bg-white/15 hover:!bg-white/25">{tx({en:'Explore courses',bn:'কোর্স দেখুন'})}</a></div></div></Banner>}