import {useState} from 'react'
import {Image as Im,Play} from 'lucide-react'
// Image placeholder: shows /public/images/<src>. If the file is missing, a flat box prints the file name to use.
export default function Ph({src,alt='',className='',video=false}){const [e,setE]=useState(false)
 if(!e)return <img src={`/images/${src}`} alt={alt} loading="lazy" onError={()=>setE(true)} className={`object-cover ${className}`}/>
 return <div className={`grid place-items-center overflow-hidden bg-[#DCE8F7] text-center text-brand ${className}`} title={src}><div className="p-1">{video?<Play className="mx-auto" size={22}/>:<Im className="mx-auto" size={20}/>}<small className="block break-all text-[10px] leading-tight text-navy/60">{src}</small></div></div>}
export function Avatar({u,size=48}){const [e,setE]=useState(false)
 return e?<span className="grid shrink-0 place-items-center rounded-full font-bold text-white" style={{width:size,height:size,background:u.color||'#0B3A7A'}}>{u.name[0]}</span>:<img src={`/images/instructors/${u.id}.jpg`} alt={u.name} onError={()=>setE(true)} className="shrink-0 rounded-full object-cover" style={{width:size,height:size}}/>}
