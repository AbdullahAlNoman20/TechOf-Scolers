import {hashPw} from '../utils/auth'
import {createContext,useEffect,useState} from 'react'
import {dataStore} from '../services/dataStore'
import {DEMO_PASSWORD} from '../constants/roles'
export const AuthCtx=createContext(null)
export function AuthProvider({children}){
 const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem('scholar:session'))}catch{return null}})
 const login=async(email,pw)=>{const us=await dataStore.load('users','users.json');const u=us.find(x=>x.email===email.trim().toLowerCase()&&x.status==='active')
  if(!u||!(u.pwh?await hashPw(u.email,pw)===u.pwh:pw===DEMO_PASSWORD))return{success:false,message:'Email or password is wrong.'};localStorage.setItem('scholar:session',JSON.stringify(u));setUser(u);return{success:true,user:u}}
 useEffect(()=>{const sync=async()=>{const s=JSON.parse(localStorage.getItem('scholar:session')||'null');if(!s)return;const us=await dataStore.load('users','users.json'),u=us.find(x=>x.id===s.id);if(u&&JSON.stringify(u)!==JSON.stringify(s)){localStorage.setItem('scholar:session',JSON.stringify(u));setUser(u)}};sync();window.addEventListener('focus',sync);return()=>window.removeEventListener('focus',sync)},[])
 const logout=()=>{localStorage.removeItem('scholar:session');setUser(null)}
 return <AuthCtx.Provider value={{user,login,logout}}>{children}</AuthCtx.Provider>}
