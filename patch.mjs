import {readFileSync,writeFileSync} from 'node:fs'
const out={},miss=[]
const read=f=>out[f]??=readFileSync(f,'utf8').replace(/\r\n/g,'\n')
function sub(f,a,b,done){const s=read(f);if(done&&s.includes(done))return
 if(typeof a==='string'?!s.includes(a):!s.match(a))return miss.push(f+'  ->  '+a)
 out[f]=typeof a==='string'?s.split(a).join(b):s.replace(a,b)}
const imp=(f,line)=>{const s=read(f);if(!s.includes(line))out[f]=line+'\n'+s}
const H='src/Pages/Public/Home.jsx',C='src/Pages/Public/CourseDetail.jsx',L='src/Pages/Public/PublicLayout.jsx',PL='src/Pages/Public/Plus.jsx',R='src/Router.jsx',F='scripts/fetch-images.mjs'
// dead UI -> real links
sub(H,/ *<div className="mt-12 grid gap-3 md:grid-cols-3">.*\n/,' <PromoTiles/>\n','<PromoTiles/>')
sub(H,/ *<Head more=\{t\('Explore all'\)\}>.*\n/," <Head more={t('Explore all')}>{t('Explore careers')}</Head><CareerTiles cms={cms}/>\n",'<CareerTiles')
sub(H,/ *<Head id="blog">.*\n/," <Head id=\"blog\">{t('p.blogh')}</Head><BlogCards cms={cms}/>\n",'<BlogCards')
sub(H,'{more&&<span className="text-sm font-semibold text-brand">{more}</span>}','{more&&<a href="#courses" className="text-sm font-semibold text-brand hover:underline">{more}</a>}','<a href="#courses" className="text-sm')
imp(H,"import {PromoTiles,CareerTiles,BlogCards} from '../../Components/Banner/Tiles'")
sub(L,/ *<footer className="border-t.*\n.*<\/footer><\/div>\}/,' <SiteFooter depts={depts} live={live}/></div>}','<SiteFooter')
imp(L,"import SiteFooter from '../../Components/Shared/SiteFooter'")
sub(PL,'export default function Plus()',"const CTA={'Individual Courses':'/#courses','Scholar Teams':'/?for=business'}\nexport default function Plus()",'const CTA=')
sub(PL,"<Link to=\"/login\" className={`btn mt-4 w-full","<Link to={CTA[n]||'/login'} className={`btn mt-4 w-full",'CTA[n]')
sub(C,'<p className="mt-2 text-sm text-brand">Learn more about TechOf for Business</p>','<Link to="/?for=business" className="mt-2 block text-sm text-brand hover:underline">Learn more about TechOf for Business</Link>','className="mt-2 block text-sm text-brand hover:underline">Learn')
sub(C,'<p className="mt-2 text-sm text-brand">Visit the learner help center</p>','<Link to="/info/help" className="mt-2 block text-sm text-brand hover:underline">Visit the learner help center</Link>','/info/help')
sub(C,'only={tc.id}/>','only={tc.id} onEnroll={enroll}/>','only={tc.id} onEnroll')
sub(R,"{path:'/plus',element:<Plus/>}","{path:'/plus',element:<Plus/>},{path:'/info/:slug',element:<InfoPage/>}",'/info/:slug')
imp(R,"import InfoPage from './Pages/Public/InfoPage'")
// photos: relevant + formal faces, auto-refetch when query changes
sub(F,'!map[k])','!map[k]||map[k].q!==q)','map[k].q!==q')
sub(F,'map[k]={id:p.id,','map[k]={q,id:p.id,','map[k]={q,')
sub(F,"face('south asian man portrait'","face('south asian businessman formal suit professional headshot'",'formal suit')
sub(F,"face('south asian woman portrait'","face('south asian businesswoman formal blazer professional headshot'",'formal blazer')
sub(F,"['accounting ledger calculator','economics market graph','programming code laptop','english literature books','business team meeting','digital marketing strategy','finance investment chart','physics laboratory','mathematics blackboard','sociology people community','parliament government building','bengali books library']","['accounting students calculator ledger','economics students market graph','computer science students programming','english language classroom students','management business team meeting','digital marketing team social media','finance stock market analysis','physics students laboratory experiment','mathematics students blackboard equations','sociology students group discussion','political science parliament debate students','bangla literature students reading books']",'accounting students')
sub(F,"['student exam preparation','job interview','taking notes laptop','artificial intelligence study','online exam computer','new student campus']","['student studying exam night','job interview handshake','student taking notes video lecture','student using ai chatbot laptop','student online exam laptop','new university students campus']",'student studying exam night')
sub(F,"['first day at office','career change planning','team leader meeting','hobby learning painting']","['young professional first day office smiling','woman career change laptop planning','manager leading team meeting','adult learning new skill online at home']",'young professional first day')
sub(F,"['university student laptop smiling','teacher online class']","['bangladeshi university student smiling laptop','teacher teaching online class camera']",'bangladeshi university')
if(miss.length){console.error('Not found, nothing changed:\n'+miss.join('\n'));process.exit(1)}
for(const [f,s] of Object.entries(out)){writeFileSync(f,s);console.log('ok',f)}