import {Users,BookOpen,Wallet,LifeBuoy,GraduationCap,TrendingUp} from 'lucide-react'
import {AreaChart,Area,BarChart,Bar,PieChart,Pie,Cell,XAxis,YAxis,Tooltip,CartesianGrid,ResponsiveContainer,Legend} from 'recharts'
import {useAuth} from '../../../Components/hooks/useAuth'
import {useData} from '../../../Components/hooks/useData'
import {COLORS} from '../../../Components/constants/roles'
import {pct,bdt,fmt} from '../../../Components/utils/helpers'
import PageHeader from '../../../Components/Shared/PageHeader'
import StatCard from '../../../Components/Shared/StatCard'
import DataTable from '../../../Components/Shared/DataTable'
import Loader from '../../../Components/Shared/Loader'
const PAL=[COLORS.navy,COLORS.teal,COLORS.gold,COLORS.brand,'#7BA7D9']
export default function Dashboard(){const {user}=useAuth()
 const [stats]=useData('stats','stats.json'),[pay]=useData('payments','payments.json'),[dq]=useData('doubts','doubts.json'),[cs]=useData('courses','courses.json'),[us]=useData('users','users.json'),[en]=useData('enrol','enrol.json'),[ac]=useData('activity','activity.json')
 if(!stats||!pay||!dq||!cs||!us||!en||!ac)return <Loader/>
 const me=en[user.id]||{enrolled:[],progress:{}},mine=cs.filter(c=>me.enrolled.includes(c.id)),isS=user.role==='student'
 const byDept=Object.values(pay.reduce((a,p)=>{const d=cs.find(c=>c.id===p.cid)?.dept||'Other';a[d]=a[d]||{d,n:0};a[d].n++;return a},{}))
 const cat=Object.values(dq.reduce((a,x)=>{a[x.cat]=a[x.cat]||{name:x.cat,value:0};a[x.cat].value++;return a},{}))
 const avg=mine.length?Math.round(mine.reduce((a,c)=>a+pct(c,me.progress),0)/mine.length):0
 const cards=isS?[[BookOpen,'My courses',mine.length,'enrolled'],[TrendingUp,'Average progress',avg+'%','across courses'],[GraduationCap,'Classes done',Object.keys(me.progress).length,'auto-tracked'],[LifeBuoy,'My doubts',dq.filter(x=>x.uid===user.id).length,'asked so far']]
  :[[Users,'Students',us.filter(u=>u.role==='student').length,'registered'],[BookOpen,'Live courses',cs.filter(c=>c.status==='live').length,cs.filter(c=>c.status==='review').length+' in review'],[Wallet,'Revenue',bdt(pay.reduce((a,p)=>a+p.amt,0)),pay.length+' payments'],[LifeBuoy,'Open doubts',dq.filter(x=>x.status==='open').length,'auto-assigned']]
 return <><PageHeader title={`Welcome, ${user.name.split(' ')[0]}`} sub="Everything updates automatically as you work."/>
 <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{cards.map(c=><StatCard key={c[1]} icon={c[0]} label={c[1]} value={c[2]} note={c[3]}/>)}</div>
 <div className="mt-3 grid gap-3 lg:grid-cols-2">
 <div className="glass"><h3 className="mb-2 font-bold">{isS?'My progress by course':'Revenue and enrolments, last 12 months'}</h3><div className="h-64"><ResponsiveContainer>{isS?
  <BarChart data={mine.map(c=>({n:c.dept,p:pct(c,me.progress)}))}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="n"/><YAxis domain={[0,100]}/><Tooltip/><Bar dataKey="p" name="Progress %" fill={COLORS.teal} radius={[6,6,0,0]}/></BarChart>
  :<AreaChart data={stats.monthly}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="m"/><YAxis/><Tooltip/><Legend/><Area type="monotone" dataKey="revenue" name="Revenue (BDT)" stroke={COLORS.navy} fill={COLORS.navy} fillOpacity={.2}/><Area type="monotone" dataKey="enrol" name="Enrolments" stroke={COLORS.gold} fill={COLORS.gold} fillOpacity={.3}/></AreaChart>}</ResponsiveContainer></div></div>
 <div className="glass"><h3 className="mb-2 font-bold">Enrolments by department</h3><div className="h-64"><ResponsiveContainer><BarChart data={byDept} layout="vertical"><CartesianGrid strokeDasharray="3 3"/><XAxis type="number"/><YAxis type="category" dataKey="d" width={90} tick={{fontSize:11}}/><Tooltip/><Bar dataKey="n" name="Enrolments" fill={COLORS.brand} radius={[0,6,6,0]}/></BarChart></ResponsiveContainer></div></div>
 <div className="glass"><h3 className="mb-2 font-bold">Doubts by category</h3><div className="h-64"><ResponsiveContainer><PieChart><Pie data={cat} dataKey="value" nameKey="name" innerRadius={50} outerRadius={85} paddingAngle={3}>{cat.map((c,i)=><Cell key={c.name} fill={PAL[i%5]}/>)}</Pie><Tooltip/><Legend/></PieChart></ResponsiveContainer></div></div>
 <div className="glass"><h3 className="mb-2 font-bold">Recent activity</h3><DataTable size={5} rows={ac} cols={[{k:'at',label:'Date',render:r=>fmt(r.at)},{k:'who',label:'Who'},{k:'msg',label:'What happened'}]}/></div></div></>}
