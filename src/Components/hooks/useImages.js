import {useEffect,useState} from 'react'
let cache=null,req
const safe=v=>typeof v?.url==='string'&&v.url.startsWith('https://images.unsplash.com/')
const load=()=>req??=fetch('/data/images.json').then(r=>r.ok?r.json():{}).catch(()=>({})).then(d=>cache=Object.fromEntries(Object.entries(d||{}).filter(([,v])=>safe(v))))
export function useImages(){const [m,setM]=useState(cache)
 useEffect(()=>{let on=true;if(!m)load().then(d=>on&&setM(d));return()=>{on=false}},[m])
 return m}
const FACE=/^(instructors\/|home\/testimonial|plus\/plus-testimonial)/,WOMEN=/u-(support|t0|t2|t4|s0|s2|a1)\.|testimonial-(2|4)\.|plus-testimonial-2\./
const hash=s=>[...s].reduce((a,ch)=>(a*31+ch.charCodeAt(0))>>>0,7)
// Never leaves a slot blank: exact photo > demo portrait (faces) > any fetched photo. Logos are skipped.
export function pick(m,src){if(!m||/^(partners|common)\//.test(src))return
 const hit=m[src]||m[src.replace(/course-(\d+)\./,(_,n)=>`course-${(n-1)%12+1}.`)]
 if(hit)return hit
 if(FACE.test(src))return {url:`https://randomuser.me/api/portraits/${WOMEN.test(src)?'women':'men'}/${hash(src)%90}.jpg`}
 const pool=Object.entries(m).filter(([k])=>!FACE.test(k)).map(([,v])=>v)
 return pool[hash(src)%pool.length]}