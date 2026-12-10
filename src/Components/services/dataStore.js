// Central data layer. Today: JSON in /public/data + localStorage. Later: swap these methods for API calls.
const P='scholar2:'
export const dataStore={
 async load(key,file){const raw=localStorage.getItem(P+key);if(raw)return JSON.parse(raw);const r=await fetch(`/data/${file}`);const d=await r.json();localStorage.setItem(P+key,JSON.stringify(d));return d},
 save(key,d){localStorage.setItem(P+key,JSON.stringify(d));return d},
 async update(key,file,fn){return this.save(key,fn(await this.load(key,file)))},
 async notify(msg,type='info'){return this.update('notifications','notifications.json',n=>[{id:'n-'+Date.now(),msg,type,at:new Date().toISOString()},...n])},
 reset(){Object.keys(localStorage).filter(k=>k.startsWith(P)).forEach(k=>localStorage.removeItem(k))}}
