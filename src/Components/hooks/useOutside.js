import {useEffect,useRef} from 'react'
export function useOutside(cb){const ref=useRef(null),fn=useRef(cb);fn.current=cb
 useEffect(()=>{const d=e=>{if(ref.current&&!ref.current.contains(e.target))fn.current()},k=e=>{if(e.key==='Escape')fn.current()}
  document.addEventListener('pointerdown',d);document.addEventListener('keydown',k);return()=>{document.removeEventListener('pointerdown',d);document.removeEventListener('keydown',k)}},[])
 return ref}