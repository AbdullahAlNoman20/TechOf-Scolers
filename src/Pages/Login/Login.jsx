import {useEffect,useState} from 'react'
import {Navigate,useNavigate} from 'react-router-dom'
import {Eye,EyeOff,LogIn,FlaskConical} from 'lucide-react'
import logo from '../../assets/TechOf_Logo.png'
import Ph from '../../Components/Shared/Ph'
import {useAuth} from '../../Components/hooks/useAuth'
import {useToast} from '../../Components/hooks/useToast'
import {dataStore} from '../../Components/services/dataStore'
import {ROLE_HOME,ROLE_LABELS,DEMO_PASSWORD} from '../../Components/constants/roles'
export default function Login(){const {user,login}=useAuth(),{push}=useToast(),go=useNavigate()
 const [f,setF]=useState({email:'',pw:''}),[show,setShow]=useState(false),[demo,setDemo]=useState([]),[err,setErr]=useState('')
 useEffect(()=>{dataStore.load('users','users.json').then(u=>setDemo(u.filter(x=>x.demo)))},[])
 if(user)return <Navigate to={ROLE_HOME[user.role]} replace/>
 const submit=async e=>{e.preventDefault();if(!/^\S+@\S+\.\S+$/.test(f.email)||f.pw.length<6)return setErr('Enter a valid email and a password of 6+ characters.');setErr('');const r=await login(f.email,f.pw);if(!r.success)return push(r.message,'error');push(`Welcome back, ${r.user.name}`);go(ROLE_HOME[r.user.role])}
 return <div className="grid min-h-screen place-items-center p-4"><div className="grid w-full max-w-4xl gap-4 lg:grid-cols-2"><Ph src="home/login.jpg" className="h-36 w-full rounded-2xl lg:col-span-2"/>
 <form onSubmit={submit} noValidate className="glass space-y-4 p-8"><div className="text-center"><img src={logo} alt="TechOf" className="mx-auto h-16"/><h1 className="mt-2 text-xl font-bold">TechOf Scholar</h1><p className="text-sm text-navy/70">Learn deeper. Prepare faster. Rise higher.</p></div>
 <input className="field" type="email" autoComplete="username" placeholder="Email" maxLength={254} value={f.email} onChange={e=>setF({...f,email:e.target.value})}/>
 <div className="relative"><input className="field pr-10" type={show?'text':'password'} autoComplete="current-password" placeholder="Password" maxLength={128} value={f.pw} onChange={e=>setF({...f,pw:e.target.value})}/><button type="button" className="absolute right-3 top-2.5" onClick={()=>setShow(!show)} aria-label="Toggle password">{show?<EyeOff size={18}/>:<Eye size={18}/>}</button></div>
 {err&&<p className="text-sm text-red-700">{err}</p>}<button className="btn w-full"><LogIn size={16}/>Sign in</button></form>
 <div className="glass border-2 border-dashed border-gold p-6"><p className="mb-3 flex items-center gap-2 font-bold"><FlaskConical size={18} className="text-gold"/>Testing accounts</p><p className="mb-3 text-xs">Click an account to fill the login. Password: {DEMO_PASSWORD}</p>
 {demo.map(u=><button key={u.id} type="button" onClick={()=>setF({email:u.email,pw:DEMO_PASSWORD})} className="mb-2 flex w-full items-center justify-between rounded-xl border border-navy/10 bg-white/60 px-3 py-2 text-left transition hover:bg-white"><span className="flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-full text-xs font-bold text-white" style={{background:u.color}}>{u.name[0]}</span><span><b className="block text-sm">{u.name}</b><small>{ROLE_LABELS[u.role]}</small></span></span><small>{u.email}</small></button>)}</div></div></div>}
