import {useEffect,useState} from 'react'
import {Link,useParams} from 'react-router-dom'
import {ArrowLeft,ArrowRight,Check} from 'lucide-react'
import {useLang} from '../../Components/context/LangContext'
import {useData} from '../../Components/hooks/useData'
import Ph from '../../Components/Shared/Ph'
import Loader from '../../Components/Shared/Loader'
import VideoPlayer from '../../Components/Shared/VideoPlayer'
export default function BlogPost(){const {id}=useParams(),{tx}=useLang(),[cms]=useData('cms','cms.json'),[ar]=useData('articles','articles.json'),[pg,setPg]=useState(0)
 useEffect(()=>{const f=()=>{const h=document.documentElement.scrollHeight-innerHeight;setPg(h>0?Math.min(100,scrollY/h*100):0)};f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[])
 if(!cms||!ar)return <Loader/>
 const i=cms.blog.findIndex(b=>String(b.id)===id),b=cms.blog[i]
 if(!b)return <div className="page py-10">Article not found. <Link to="/#blog" className="underline">Back to blog</Link></div>
 const a=Object.hasOwn(ar,id)?ar[id]:null,nx=cms.blog[(i+1)%cms.blog.length]
 return <div className="page"><div className="fixed left-0 top-0 z-50 h-1 bg-gold transition-[width]" style={{width:pg+'%'}}/>
 <article className="mx-auto max-w-3xl py-6"><Link to="/#blog" className="mb-4 inline-flex items-center gap-1 text-sm text-brand hover:underline"><ArrowLeft size={15}/>{tx({en:'All articles',bn:'সব আর্টিকেল'})}</Link>
 <Ph hd src={`blog/blog-${i+1}.jpg`} className="aspect-[21/9] w-full rounded-3xl"/>
 <span className="tag mt-6">{b.tag}</span><h1 className="mt-2 text-3xl font-bold md:text-5xl">{tx(b.title)}</h1><p className="mt-2 text-sm text-navy/60">{b.read} min read</p>
 {a?<>{a.intro&&<p className="mt-6 text-xl text-navy/80">{tx(a.intro)}</p>}
 {a.video&&<div className="mt-8"><VideoPlayer src={a.video} title={tx(b.title)} className="aspect-video w-full rounded-2xl bg-black"/></div>}
 {a.sections.map((s,k)=><section key={k} className="mt-8"><h2 className="text-2xl font-bold">{tx(s.h)}</h2>{s.p&&<p className="mt-2 text-lg leading-relaxed text-navy/85">{tx(s.p)}</p>}{s.l&&<ul className="mt-3 space-y-2">{s.l.map(x=><li key={x.en} className="flex gap-2 text-lg"><Check size={20} className="mt-1 shrink-0 text-teal"/>{tx(x)}</li>)}</ul>}</section>)}</>:<p className="mt-6 text-lg">{tx({en:'This article is being written.',bn:'আর্টিকেলটি লেখা হচ্ছে।'})}</p>}
 <div className="mt-10 rounded-2xl bg-mist p-5"><b className="text-lg">{tx({en:'Ready to put this into practice?',bn:'এবার হাতে-কলমে শুরু করবেন?'})}</b><div className="mt-3 flex flex-wrap gap-3"><Link to="/#courses" className="btn">{tx({en:'Explore courses',bn:'কোর্স দেখুন'})}</Link><Link to={`/blog/${nx.id}`} className="btn btn-line">{tx({en:'Next article',bn:'পরের আর্টিকেল'})}<ArrowRight size={16}/></Link></div></div></article></div>}