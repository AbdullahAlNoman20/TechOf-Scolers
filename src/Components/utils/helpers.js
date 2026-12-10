export const lessonKeys=c=>c.modules.flatMap((m,i)=>m.lessons.map((l,j)=>({...l,k:`${c.id}.${i}.${j}`})))
export const pct=(c,prog={})=>{const k=lessonKeys(c);return k.length?Math.round(100*k.filter(x=>prog[x.k]).length/k.length):0}
export const bdt=n=>'৳'+Number(n).toLocaleString('en-IN')
export const fmt=d=>new Date(d).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})
export const triage=t=>/pay|fee|bkash|nagad|refund/i.test(t)?'Billing':/video|class|lesson|live/i.test(t)?'Academic':/login|password|app/i.test(t)?'Technical':'General'
