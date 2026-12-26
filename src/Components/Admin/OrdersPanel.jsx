import {useState} from 'react'
import {Check,X,Mail,Copy} from 'lucide-react'
import {useData} from '../hooks/useData'
import {useToast} from '../hooks/useToast'
import {dataStore} from '../services/dataStore'
import {bdt,fmt} from '../utils/helpers'
import {genPassword,hashPw} from '../utils/auth'
export default function OrdersPanel(){const {push}=useToast(),[orders,setOrders]=useData('orders','orders.json'),[us,setUs]=useData('users','users.json'),[en,setEn]=useData('enrol','enrol.json'),[,setPay]=useData('payments','payments.json'),[f,setF]=useState('Pending'),[cred,setCred]=useState(null),[busy,setBusy]=useState('')
 if(!orders||!us||!en)return <p>Loading...</p>
 const list=orders.filter(o=>f==='All'||o.status===f),count=s=>orders.filter(o=>o.status===s).length
 const approve=async o=>{if(busy||o.status!=='Pending')return;setBusy(o.id)
  try{const email=o.email.trim().toLowerCase();let u=us.find(x=>x.email===email),pw=''
   if(u&&u.status!=='active')return push('This account is suspended.','error')
   if(!u){pw=genPassword();u={id:'u-'+Date.now(),name:o.name,email,role:'student',status:'active',demo:false,color:'#1456A8',perms:[],title:{en:'Student',bn:'শিক্ষার্থী'},bio:{en:'',bn:''},pwh:await hashPw(email,pw)};setUs(x=>[...x,u])}
   const uid=u.id
   setEn(e=>({...e,[uid]:{progress:{},notes:{},...e[uid],enrolled:[...new Set([...(e[uid]?.enrolled||[]),o.cid])]}}))
   if(o.amt>0)setPay(p=>[{id:'p-'+o.id,uid,cid:o.cid,amt:o.amt,method:o.method,trx:o.trx,at:new Date().toISOString()},...p])
   setOrders(l=>l.map(x=>x.id===o.id?{...x,status:'Approved',uid,decidedAt:new Date().toISOString()}:x))
   dataStore.notify(`${o.name} enrolled in ${o.course}`);setCred({o,email,pw});push('Purchase confirmed')}
  finally{setBusy('')}}
 const reject=o=>{if(o.status!=='Pending')return;setOrders(l=>l.map(x=>x.id===o.id?{...x,status:'Rejected',decidedAt:new Date().toISOString()}:x));push('Request rejected')}
 const mail=c=>{const body=`Hello ${c.o.name},\n\nYour purchase of "${c.o.course}" is confirmed.\n\nLogin: ${location.origin}/login\n`+(c.pw?`Email: ${c.email}\nPassword: ${c.pw}\n\nPlease change your password after your first login.`:`Use your existing account (${c.email}) to log in.`)+'\n\nThank you,\nTechOf Scholar';return `mailto:${encodeURIComponent(c.email)}?subject=${encodeURIComponent('Your TechOf Scholar login')}&body=${encodeURIComponent(body)}`}
 return <div><div className="mb-3 flex flex-wrap gap-2">{['Pending','Approved','Rejected','All'].map(s=><button key={s} onClick={()=>setF(s)} className={`rounded-full border px-4 py-1 text-sm ${f===s?'border-brand bg-brand text-white':'border-navy/30'}`}>{s}{s!=='All'&&` (${count(s)})`}</button>)}</div>
 {!list.length&&<p className="py-6 text-center text-navy/60">No requests here.</p>}
 <div className="grid gap-3">{list.map(o=><div key={o.id} className={`rounded-xl border p-4 text-sm ${o.status==='Pending'?'border-gold bg-[#FFF8E6]':'border-navy/15'}`}>
 <div className="flex flex-wrap items-start justify-between gap-2"><div><b className="text-base">{o.course}</b><span className="ml-2 tag">{o.status}</span><p className="text-navy/60">{o.id} · {fmt(o.at)}</p></div><b className="text-lg text-brand">{o.amt?bdt(o.amt):'Free'}</b></div>
 <div className="mt-2 grid gap-1 sm:grid-cols-2"><span><b>Name:</b> {o.name}</span><span><b>Phone:</b> {o.phone}</span><span><b>Email:</b> {o.email}</span><span><b>Address:</b> {o.address}</span>{o.amt>0&&<><span><b>Method:</b> {o.method}</span><span><b>Paid from:</b> {o.sender}</span><span><b>Transaction ID:</b> {o.trx}</span></>}</div>
 {o.status==='Pending'&&<div className="mt-3 flex flex-wrap gap-2"><button className="btn btn-teal py-1" disabled={busy===o.id} onClick={()=>approve(o)}><Check size={14}/>{o.amt>0?'Payment received, confirm purchase':'Approve'}</button><button className="btn btn-gold py-1" onClick={()=>reject(o)}><X size={14}/>Reject</button></div>}</div>)}</div>
 {cred&&<div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-3" role="dialog" aria-modal="true"><div className="pop w-full max-w-md rounded-2xl bg-white p-5"><b className="text-lg">Purchase confirmed</b>
 {cred.pw?<><p className="mt-2 text-sm">Account created. Copy or email these login details now. The password is shown only once.</p><div className="mt-3 rounded-xl bg-mist p-3 text-sm"><p><b>Email:</b> {cred.email}</p><p><b>Password:</b> <code>{cred.pw}</code></p></div></>:<p className="mt-2 text-sm">This student already has an account ({cred.email}). Course access was added.</p>}
 <div className="mt-4 flex flex-wrap gap-2">{cred.pw&&<button className="btn btn-line py-1" onClick={()=>navigator.clipboard?.writeText(`${cred.email} / ${cred.pw}`).then(()=>push('Copied'))}><Copy size={14}/>Copy</button>}<a className="btn py-1" href={mail(cred)}><Mail size={14}/>Send email</a><button className="btn btn-line py-1" onClick={()=>setCred(null)}>Close</button></div></div></div>}</div>}