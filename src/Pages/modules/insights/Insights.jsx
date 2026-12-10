import {BarChart,Bar,XAxis,YAxis,Tooltip,CartesianGrid,ResponsiveContainer,PieChart,Pie,Cell,Legend} from 'recharts'
import {TrendingDown,Users,Wallet,Video} from 'lucide-react'
import {useAuth} from '../../../Components/hooks/useAuth'
import {useData} from '../../../Components/hooks/useData'
import {COLORS} from '../../../Components/constants/roles'
import {pct,bdt} from '../../../Components/utils/helpers'
import PageHeader from '../../../Components/Shared/PageHeader'
import StatCard from '../../../Components/Shared/StatCard'
import AINote from '../../../Components/Shared/AINote'
import Loader from '../../../Components/Shared/Loader'
export default function Insights(){const {user}=useAuth(),[cs]=useData('courses','courses.json'),[en]=useData('enrol','enrol.json'),[pay]=useData('payments','payments.json'),[dq]=useData('doubts','doubts.json'),[ls]=useData('live','live.json'),[ac]=useData('assignments','assignments.json'),[sb]=useData('submissions','submissions.json')
 if(!cs||!en||!pay||!dq||!ls||!ac||!sb)return <Loader/>
 const my=user.role==='teacher'?cs.filter(c=>c.tid===user.id):cs.filter(c=>c.status==='live'),ids=my.map(c=>c.id),stuIds=Object.keys(en)
 const comp=my.map(c=>{const s=stuIds.filter(u=>en[u].enrolled.includes(c.id));return{n:c.dept,done:s.length?Math.round(s.reduce((a,u)=>a+pct(c,en[u].progress),0)/s.length):0,students:s.length}})
 const rev=my.map(c=>({n:c.dept,r:pay.filter(p=>p.cid===c.id).reduce((a,p)=>a+p.amt,0)}))
 const per=Object.values(dq.reduce((a,x)=>{a[x.to]=a[x.to]||{n:x.to,open:0,answered:0};a[x.to][x.status==='open'?'open':'answered']++;return a},{}))
 const att=ls.slice(0,8).map(l=>({n:l.title.split(' ')[0],v:l.joined.length}))
 const late=sb.filter(s=>ac.some(a=>a.id===s.aid&&ids.includes(a.cid))),pie=[{name:'On time',value:late.filter(s=>!s.late).length},{name:'Late',value:late.filter(s=>s.late).length}]
 const low=[...comp].sort((a,b)=>a.done-b.done)[0]
 return <><PageHeader title="Scholar Insights" sub={user.role==='teacher'?'Performance of your courses':'Learning, revenue and support performance'}/>
 <div className="grid grid-cols-2 gap-3 lg:grid-cols-4"><StatCard icon={Users} label="Students" value={comp.reduce((a,c)=>a+c.students,0)} note="in these courses"/><StatCard icon={Wallet} label="Revenue" value={bdt(rev.reduce((a,c)=>a+c.r,0))}/><StatCard icon={Video} label="Avg attendance" value={Math.round(att.reduce((a,c)=>a+c.v,0)/att.length)} note="per live class"/><StatCard icon={TrendingDown} label="Lowest completion" value={low?.n||'-'} note={(low?.done||0)+'% average'}/></div>
 <div className="mt-3 grid gap-3 lg:grid-cols-2">
 <div className="glass"><h3 className="mb-2 font-bold">Average completion by course (%)</h3><div className="h-64"><ResponsiveContainer><BarChart data={comp}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="n" tick={{fontSize:11}}/><YAxis domain={[0,100]}/><Tooltip/><Bar dataKey="done" name="Completion %" fill={COLORS.teal} radius={[6,6,0,0]}/></BarChart></ResponsiveContainer></div></div>
 <div className="glass"><h3 className="mb-2 font-bold">Revenue by course (BDT)</h3><div className="h-64"><ResponsiveContainer><BarChart data={rev}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="n" tick={{fontSize:11}}/><YAxis/><Tooltip/><Bar dataKey="r" name="Revenue" fill={COLORS.navy} radius={[6,6,0,0]}/></BarChart></ResponsiveContainer></div></div>
 <div className="glass"><h3 className="mb-2 font-bold">Doubts by support instructor</h3><div className="h-64"><ResponsiveContainer><BarChart data={per}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="n" tick={{fontSize:11}}/><YAxis allowDecimals={false}/><Tooltip/><Legend/><Bar dataKey="answered" stackId="a" fill={COLORS.teal} name="Answered"/><Bar dataKey="open" stackId="a" fill={COLORS.gold} name="Open" radius={[6,6,0,0]}/></BarChart></ResponsiveContainer></div></div>
 <div className="glass"><h3 className="mb-2 font-bold">Live attendance and submission timing</h3><div className="grid h-64 grid-cols-2"><ResponsiveContainer><BarChart data={att}><XAxis dataKey="n" tick={{fontSize:10}}/><YAxis/><Tooltip/><Bar dataKey="v" name="Joined" fill={COLORS.brand} radius={[6,6,0,0]}/></BarChart></ResponsiveContainer><ResponsiveContainer><PieChart><Pie data={pie} dataKey="value" nameKey="name" innerRadius={35} outerRadius={70}><Cell fill={COLORS.teal}/><Cell fill={COLORS.gold}/></Pie><Tooltip/><Legend/></PieChart></ResponsiveContainer></div></div></div>
 <AINote note="Class Insights and Ask-Data: weak topics, drop-off points and plain-language weekly reports will be written by AI. These charts use fixed formulas today"/></>}
