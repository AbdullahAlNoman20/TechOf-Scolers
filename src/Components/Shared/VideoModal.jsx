import {useEffect} from 'react'
import {X} from 'lucide-react'
import VideoPlayer from './VideoPlayer'
export default function VideoModal({lesson,onClose}){
 useEffect(()=>{const esc=e=>e.key==='Escape'&&onClose(),o=document.body.style.overflow;document.body.style.overflow='hidden';window.addEventListener('keydown',esc);return()=>{document.body.style.overflow=o;window.removeEventListener('keydown',esc)}},[onClose])
 return <div className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-3" onClick={onClose} role="dialog" aria-modal="true" aria-label={lesson.t}><div className="pop w-full max-w-3xl overflow-hidden rounded-2xl bg-black text-white" onClick={e=>e.stopPropagation()}>
 <div className="flex items-center justify-between gap-3 p-3"><b className="truncate">{lesson.t}</b><button onClick={onClose} aria-label="Close" autoFocus><X/></button></div>
 <VideoPlayer key={lesson.v} src={lesson.v} title={lesson.t} autoPlay className="aspect-video w-full"/></div></div>}