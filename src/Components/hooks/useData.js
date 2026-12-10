import {useEffect,useState} from 'react'
import {dataStore} from '../services/dataStore'
export function useData(key,file){const [d,setD]=useState(null);useEffect(()=>{dataStore.load(key,file).then(setD)},[key,file])
 const set=f=>setD(p=>{const n=typeof f==='function'?f(p):f;dataStore.save(key,n);return n});return [d,set]}
