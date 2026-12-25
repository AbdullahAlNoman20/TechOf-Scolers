import {useEffect,useRef} from 'react'
import {Outlet,useLocation} from 'react-router-dom'
import EduBackground from './Components/Shared/EduBackground'
export default function Root(){const {pathname,search,hash}=useLocation(),prev=useRef(pathname)
 useEffect(()=>{const id=decodeURIComponent(hash.slice(1))||(pathname==='/'&&/[?&](dept|q)=/.test(search)?'courses':''),moved=prev.current!==pathname;prev.current=pathname
  const t=setTimeout(()=>id?document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'}):moved&&window.scrollTo(0,0),80);return()=>clearTimeout(t)},[pathname,search,hash])
 return <>{!pathname.startsWith('/app/')&&<EduBackground/>}<Outlet/></>}