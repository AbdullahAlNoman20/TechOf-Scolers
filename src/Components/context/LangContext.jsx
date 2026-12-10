import {createContext,useContext,useState} from 'react'
import {DICT,BN} from '../constants/i18n'
const Ctx=createContext(null)
export function LangProvider({children}){const [lang,set]=useState(()=>localStorage.getItem('scholar:lang')||'bn')
 const setLang=l=>{localStorage.setItem('scholar:lang',l);set(l)}
 return <Ctx.Provider value={{lang,setLang,t:k=>DICT[k]?.[lang]||(lang==='bn'&&BN[k])||k,tx:o=>o?.[lang]??o}}>{children}</Ctx.Provider>}
export const useLang=()=>useContext(Ctx)
