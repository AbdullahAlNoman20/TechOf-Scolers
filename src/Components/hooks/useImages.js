import {useEffect,useState} from 'react'
let cache=null,req
const safe=v=>typeof v?.url==='string'&&v.url.startsWith('https://images.unsplash.com/')
const OK=/^(https:\/\/|\/(?!\/))/,get=u=>fetch(u).then(r=>r.ok?r.json():{}).catch(()=>({}))
// instructors.json "photo" overrides any stock photo
const load=()=>req??=Promise.all([get('/data/images.json'),get('/data/instructors.json')]).then(([d,ins])=>{
 const m=Object.fromEntries(Object.entries(d||{}).filter(([,v])=>safe(v)))
 for(const [k,v] of Object.entries(ins||{}))if(typeof v?.photo==='string'&&OK.test(v.photo))m[`instructors/${k}.jpg`]={url:v.photo}
 return cache=m})
export function useImages(){const [m,setM]=useState(cache)
 useEffect(()=>{let on=true;if(!m)load().then(d=>on&&setM(d));return()=>{on=false}},[m])
 return m}
const FACE=/^(instructors\/|home\/testimonial|plus\/plus-testimonial)/,WOMEN=/u-(support|t0|t2|t4|t6|t8|s0|s2|a1)\.|testimonial-(2|4)\.|plus-testimonial-2\./
const hash=s=>[...s].reduce((a,ch)=>(a*31+ch.charCodeAt(0))>>>0,7)
export function pick(m,src){if(!m||/^(partners|common)\//.test(src))return
 const hit=m[src]||m[src.replace(/course-(\d+)\./,(_,n)=>`course-${(n-1)%12+1}.`)]
 if(hit)return hit
 if(FACE.test(src))return {url:`https://randomuser.me/api/portraits/${WOMEN.test(src)?'women':'men'}/${hash(src)%90}.jpg`}
 const pool=Object.entries(m).filter(([k])=>!FACE.test(k)).map(([,v])=>v)
 return pool[hash(src)%pool.length]}