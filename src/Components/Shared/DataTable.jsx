import {useState} from 'react'
import {Search,ChevronLeft,ChevronRight} from 'lucide-react'
export default function DataTable({cols,rows,size=8,empty='No records match your search.'}){
 const [q,setQ]=useState(''),[p,setP]=useState(0),f=rows.filter(r=>JSON.stringify(r).toLowerCase().includes(q.toLowerCase())),n=Math.max(1,Math.ceil(f.length/size)),v=f.slice(p*size,p*size+size)
 return <div><div className="relative mb-3 print:hidden"><Search size={16} className="absolute left-3 top-2.5 text-navy/50"/><input className="field pl-9" placeholder="Search" value={q} onChange={e=>{setQ(e.target.value);setP(0)}}/></div>
 <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b border-navy/20">{cols.map(c=><th key={c.k} className="py-2 pr-3 font-semibold">{c.label}</th>)}</tr></thead>
 <tbody>{v.map((r,i)=><tr key={r.id||i} className="border-b border-navy/10">{cols.map(c=><td key={c.k} className="py-2 pr-3">{c.render?c.render(r):r[c.k]}</td>)}</tr>)}{!v.length&&<tr><td colSpan={cols.length} className="py-6 text-center text-navy/60">{empty}</td></tr>}</tbody></table></div>
 <div className="mt-3 flex items-center justify-between text-xs print:hidden"><span>{f.length} records</span><span className="flex items-center gap-2"><button disabled={p===0} onClick={()=>setP(p-1)} aria-label="Previous"><ChevronLeft size={16}/></button>{p+1}/{n}<button disabled={p>=n-1} onClick={()=>setP(p+1)} aria-label="Next"><ChevronRight size={16}/></button></span></div></div>}
