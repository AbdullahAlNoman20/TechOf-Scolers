import {useEffect,useState} from 'react'
import {X,CheckCircle2,Clock,Layers} from 'lucide-react'
import {useLang} from '../context/LangContext'
import {useToast} from '../hooks/useToast'
import {useData} from '../hooks/useData'
import {dataStore} from '../services/dataStore'
import {bdt} from '../utils/helpers'
import {SITE} from '../constants/site'
import Thumb from '../Shared/Thumb'
const BD=/^(\+?88)?01[3-9]\d{8}$/,EM=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,clean=s=>s.replace(/[\s-]/g,'')
export default function PurchaseModal({c,user,onClose}){const {tx}=useLang(),{push}=useToast(),[orders,setOrders]=useData('orders','orders.json'),paid=c.price>0
 const [f,setF]=useState({name:user?.name||'',phone:'',email:user?.email||'',address:'',method:'bKash',sender:'',trx:''}),[done,setDone]=useState(null)
 useEffect(()=>{const k=e=>e.key==='Escape'&&onClose(),o=document.body.style.overflow;document.body.style.overflow='hidden';addEventListener('keydown',k);return()=>{document.body.style.overflow=o;removeEventListener('keydown',k)}},[onClose])
 const up=e=>setF(x=>({...x,[e.target.name]:e.target.value}))
 const submit=e=>{e.preventDefault();if(!orders)return
  const name=f.name.trim(),email=f.email.trim().toLowerCase(),phone=clean(f.phone),sender=clean(f.sender),trx=f.trx.trim().toUpperCase(),address=f.address.trim()
  const err=name.length<2?'Enter your full name.':!BD.test(phone)?'Enter a valid Bangladeshi phone number.':!EM.test(email)?'Enter a valid email.':address.length<5?'Enter your address or institution.':paid&&!SITE.pay[f.method]?'Select a payment method.':paid&&!BD.test(sender)?'Enter the number you paid from.':paid&&!/^[A-Z0-9]{6,20}$/.test(trx)?'Enter a valid Transaction ID.':null
  if(err)return push(err,'error')
  if(paid&&orders.some(o=>o.trx===trx))return push('This Transaction ID was already used.','error')
  if(orders.some(o=>o.status==='Pending'&&o.cid===c.id&&o.email===email))return push('You already have a pending request for this course.','error')
  const o={id:'o-'+Date.now(),cid:c.id,course:c.title,amt:c.price,uid:user?.id||null,name,phone,email,address,method:paid?f.method:'Free',sender:paid?sender:'',trx:paid?trx:'',status:'Pending',at:new Date().toISOString()}
  setOrders(l=>[o,...(Array.isArray(l)?l:[])]);dataStore.notify(`New purchase request: ${name} for ${c.title}`);setDone(o)}
 return <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 p-3" onClick={onClose} role="dialog" aria-modal="true"><div className="pop mx-auto my-6 w-full max-w-2xl rounded-2xl bg-white p-5 text-navy" onClick={e=>e.stopPropagation()}>
 <div className="flex items-start justify-between gap-3"><h2 className="text-xl font-bold">{paid?tx({en:'Purchase request',bn:'কোর্স কেনার আবেদন'}):tx({en:'Free enrolment request',bn:'ফ্রি ভর্তির আবেদন'})}</h2><button onClick={onClose} aria-label="Close"><X/></button></div>
 {done?<div className="py-8 text-center"><CheckCircle2 className="mx-auto text-teal" size={48}/><b className="mt-3 block text-xl">{tx({en:'Request received',bn:'আবেদন গ্রহণ করা হয়েছে'})}</b><p className="mt-2 text-navy/70">{tx({en:'We will check your information and payment. After confirmation your login details will be sent to your email.',bn:'আমরা আপনার তথ্য ও পেমেন্ট যাচাই করব। নিশ্চিত হলে লগইন তথ্য আপনার ইমেইলে পাঠানো হবে।'})}</p><p className="mt-2 text-sm">{tx({en:'Reference',bn:'রেফারেন্স'})}: <b>{done.id}</b></p><button className="btn mt-5" onClick={onClose}>OK</button></div>
 :<form onSubmit={submit} noValidate className="mt-4 grid gap-3">
 <div className="flex gap-3 rounded-xl bg-mist p-3"><div className="w-28 shrink-0"><Thumb c={c}/></div><div className="min-w-0 text-sm"><b className="block">{c.title}</b><span className="text-navy/70">{c.by}</span><span className="mt-1 flex gap-3 text-navy/70"><span className="flex items-center gap-1"><Clock size={13}/>{c.hours}h</span><span className="flex items-center gap-1"><Layers size={13}/>{c.modules.length}</span></span><b className="text-brand">{c.price?bdt(c.price):'Free'}</b></div></div>
 <div className="grid gap-2 sm:grid-cols-2"><input className="field" name="name" maxLength={60} autoComplete="name" placeholder={tx({en:'Full name *',bn:'পূর্ণ নাম *'})} value={f.name} onChange={up} readOnly={!!user}/><input className="field" name="phone" type="tel" inputMode="tel" maxLength={16} autoComplete="tel" placeholder={tx({en:'Phone (01XXXXXXXXX) *',bn:'ফোন (01XXXXXXXXX) *'})} value={f.phone} onChange={up}/><input className="field" name="email" type="email" maxLength={100} autoComplete="email" placeholder={tx({en:'Email (login details come here) *',bn:'ইমেইল (লগইন তথ্য এখানে আসবে) *'})} value={f.email} onChange={up} readOnly={!!user}/><input className="field" name="address" maxLength={120} autoComplete="street-address" placeholder={tx({en:'Address / institution *',bn:'ঠিকানা / প্রতিষ্ঠান *'})} value={f.address} onChange={up}/></div>
 {paid&&<fieldset className="grid gap-2 rounded-xl border border-navy/15 p-3"><legend className="px-1 text-sm font-semibold">{tx({en:'Payment',bn:'পেমেন্ট'})}</legend>
 <div className="flex flex-wrap gap-2">{Object.keys(SITE.pay).map(m=><label key={m} className={`cursor-pointer rounded-full border px-4 py-1 text-sm ${f.method===m?'border-brand bg-brand text-white':'border-navy/30'}`}><input type="radio" name="method" value={m} checked={f.method===m} onChange={up} className="sr-only"/>{m}</label>)}</div>
 <p className="text-sm">{tx({en:`Send ${bdt(c.price)} to`,bn:`${bdt(c.price)} পাঠান`})} <b>{SITE.pay[f.method]}</b> ({f.method}, {SITE.payNote}), {tx({en:'then enter the details below.',bn:'তারপর নিচের তথ্য দিন।'})}</p>
 <div className="grid gap-2 sm:grid-cols-2"><input className="field" name="sender" type="tel" inputMode="tel" maxLength={16} placeholder={tx({en:'Number you paid from *',bn:'যে নম্বর থেকে পাঠিয়েছেন *'})} value={f.sender} onChange={up}/><input className="field uppercase" name="trx" maxLength={20} placeholder={tx({en:'Transaction ID *',bn:'ট্রানজেকশন আইডি *'})} value={f.trx} onChange={up}/></div></fieldset>}
 <button className="btn" disabled={!orders}>{paid?tx({en:'Submit request',bn:'আবেদন জমা দিন'}):tx({en:'Request free access',bn:'ফ্রি অ্যাক্সেস চান'})}</button></form>}</div></div>}