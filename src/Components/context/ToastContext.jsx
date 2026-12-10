import {createContext,useState,useCallback} from 'react'
import {CheckCircle2,AlertCircle} from 'lucide-react'
export const ToastCtx=createContext(null)
export function ToastProvider({children}){const [t,setT]=useState([])
 const push=useCallback((m,type='success')=>{const id=Date.now()+Math.random();setT(x=>[...x,{id,m,type}]);setTimeout(()=>setT(x=>x.filter(y=>y.id!==id)),3200)},[])
 return <ToastCtx.Provider value={{push}}>{children}<div className="fixed right-3 top-3 z-[60] space-y-2 print:hidden">{t.map(x=><div key={x.id} className="glass pop flex items-center gap-2 bg-white/90 py-2 text-sm">{x.type==='error'?<AlertCircle size={16} className="text-red-600"/>:<CheckCircle2 size={16} className="text-teal"/>}{x.m}</div>)}</div></ToastCtx.Provider>}
