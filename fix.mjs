import {readFileSync,writeFileSync,copyFileSync} from 'node:fs'
const cut=end=>l=>l.slice(0,l.indexOf(end)+end.length)
function fix(file,rules){const old=readFileSync(file,'utf8'),eol=old.includes('\r\n')?'\r\n':'\n'
 const out=old.split(/\r?\n/).flatMap(l=>{const r=rules.find(([has])=>l.includes(has));if(!r)return[l]
  if(!r[1])return[]
  const n=r[1](l);if(!n.includes(r[0]))throw new Error(`${file}: unexpected line "${r[0]}"`);return[n]}).join(eol)
 if(out===old)return console.log('ok (no change)',file)
 copyFileSync(file,file+'.bak');writeFileSync(file,out);console.log('fixed',file)}
const keep=(end)=>l=>{if(!l.includes(end))throw new Error('End not found: '+end);return cut(end)(l)}
fix('src/Pages/Public/Home.jsx',[
 ["<Head>{t('Explore categories')}",keep("{t('p.all')}</button></div>")],
 ["<Head>{t('What brings you",keep('{t(k)}</span></a>)}</div>')],
 ['<InstructorShowcase id="team"',keep('cs={cs}/>')]])
fix('src/Pages/Public/CourseDetail.jsx',[
 ['</aside>',null],
 ['<CourseHero c={c}',keep('onEnroll={enroll}/>')],
 ["{t('Offered by')}",()=>` <div className="mt-4 flex flex-wrap items-center gap-3"><b>{t('Offered by')}</b><Ph src="common/offered-by-logo.png" className="h-12 w-40 rounded-lg"/></div>`]])
fix('scripts/fetch-images.mjs',[["['home/login.jpg']",keep('1200,400),')]])