import {useEffect,useRef} from 'react'
const YT='https://www.youtube-nocookie.com'
export function ytId(value){try{const u=new URL(value),h=u.hostname.replace(/^(www|m)\./,'')
 if(u.protocol!=='https:'||!['youtube.com','youtu.be','youtube-nocookie.com'].includes(h))return null
 const id=h==='youtu.be'?u.pathname.slice(1):u.searchParams.get('v')||u.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1]
 return /^[\w-]{11}$/.test(id||'')?id:null}catch{return null}}
export default function VideoPlayer({src,title,className='',autoPlay=false,onDone}){const ref=useRef(null),len=useRef(0),id=ytId(src)
 useEffect(()=>{if(!id)return;const on=e=>{if(e.origin!==YT||e.source!==ref.current?.contentWindow)return
   try{const i=JSON.parse(e.data).info;if(i?.duration)len.current=i.duration;if(i?.playerState===0||(len.current&&i?.currentTime/len.current>=.9))onDone?.()}catch{/* not a player message */}}
  window.addEventListener('message',on);return()=>window.removeEventListener('message',on)},[id,onDone])
 if(id)return <iframe ref={ref} title={title} className={className} src={`${YT}/embed/${id}?rel=0&enablejsapi=1&playsinline=1&autoplay=${autoPlay?1:0}&origin=${window.location.origin}`} onLoad={()=>ref.current.contentWindow.postMessage('{"event":"listening"}',YT)} allow="autoplay; encrypted-media; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"/>
 if(!/^(https:\/\/|\/(?!\/))/.test(src||''))return <p className="p-10 text-center">Video not available yet.</p>
 return <video src={src} className={className} controls autoPlay={autoPlay} playsInline controlsList="nodownload noremoteplayback" disablePictureInPicture onContextMenu={e=>e.preventDefault()} onTimeUpdate={e=>{const v=e.target;if(v.duration&&v.currentTime/v.duration>=.9)onDone?.()}} onEnded={()=>onDone?.()}/>}