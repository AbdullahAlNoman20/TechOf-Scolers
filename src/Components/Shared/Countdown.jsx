import {useEffect,useState} from 'react'
export default function Countdown({to}){const [n,setN]=useState(Date.now());useEffect(()=>{const t=setInterval(()=>setN(Date.now()),1000);return()=>clearInterval(t)},[])
 const ms=new Date(to)-n;if(ms<=0)return <span className="tag !bg-red-200">Closed</span>
 const s=Math.floor(ms/1000);return <span className="tag tabular-nums">{Math.floor(s/86400)}d {Math.floor(s%86400/3600)}h {Math.floor(s%3600/60)}m {s%60}s</span>}
