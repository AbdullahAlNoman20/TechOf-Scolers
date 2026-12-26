import {readFileSync,writeFileSync,existsSync} from 'node:fs'
const out={},R={ok:0,had:0,skip:[]}
const read=f=>{if(out[f]!==undefined)return out[f];if(!existsSync(f)){R.skip.push(f+' -> FILE MISSING');return out[f]=null}return out[f]=readFileSync(f,'utf8').replace(/\r\n/g,'\n')}
function sub(f,a,b,done){const s=read(f);if(s==null)return;if(done&&s.includes(done)){R.had++;return}
 if(!(typeof a==='string'?s.includes(a):a.test(s)))return R.skip.push(f+' -> '+a)
 out[f]=typeof a==='string'?s.split(a).join(b):s.replace(a,()=>b);R.ok++}
const P='src/Pages/Public/',H=P+'Home.jsx',L=P+'PublicLayout.jsx',F='scripts/fetch-images.mjs'
// category (new taxonomy) instead of subject for public filters
for(const f of [H,L,'src/Pages/modules/courses/Courses.jsx','src/Components/Course/CourseHero.jsx']){const s=read(f);if(s!=null)out[f]=s.replace(/(?<!\|\|)\bc\.dept\b/g,'(c.cat||c.dept)')}
sub(H,'<div className="mt-3"><HomeHero cms={cms}/></div>','<FeaturedProgram cs={live}/>\n <div className="mt-3"><HomeHero cms={cms}/></div>','<FeaturedProgram')
sub(H,'<CareerTiles cms={cms}/>','<CareerTiles/>','<CareerTiles/>')
{const s=read(H);if(s!=null&&!s.includes("Home/FeaturedProgram"))out[H]="import FeaturedProgram from '../../Components/Home/FeaturedProgram'\n"+out[H]}
// wording
sub(P+'Plus.jsx','Choose from courses in every honours department','Choose from courses in every category','Choose from courses in every category')
sub(P+'Plus.jsx','All honours courses, live classes and Scholar AI in one plan.','All courses, live classes and Scholar AI in one plan.','All courses, live classes and Scholar AI')
sub(P+'Plus.jsx','সব অনার্স কোর্স, লাইভ','সব কোর্স, লাইভ','সব কোর্স, লাইভ')
sub('src/Components/constants/i18n.js',/'p\.beg':d\('[^']*','Honours level'\)/,"'p.beg':d('সব স্তরের জন্য','All levels')","'p.beg':d('সব স্তরের")
sub('src/Pages/modules/courses/Courses.jsx','Honours-level courses launched by our teachers','Courses launched by our teachers','Courses launched by our teachers')
sub(P+'InfoPage.jsx',/^ about:.*\n/m," about:[{en:'About TechOf Scholar',bn:'টেকঅফ স্কলার সম্পর্কে'},{en:'TechOf Scholar is a learning platform for every stage: Class 1 to 12, university and NU Honours subjects, AI and software skills, personal development, business and governance, with recorded classes, live sessions, exams and AI study help.',bn:'টেকঅফ স্কলার প্রতিটি ধাপের শেখার প্ল্যাটফর্ম: ক্লাস ওয়ান থেকে টুয়েলভ, বিশ্ববিদ্যালয় ও এনইউ অনার্স বিষয়, এআই ও সফটওয়্যার দক্ষতা, ব্যক্তিগত উন্নয়ন, ব্যবসা ও গভর্নেন্স, রেকর্ডেড ক্লাস, লাইভ সেশন, পরীক্ষা ও এআই স্টাডি সাপোর্টসহ।'}],\n",'TechOf Scholar is a learning platform for every stage')
const IS='src/Components/Shared/InstructorShowcase.jsx'
sub(IS,/\{tx\(\{en:'Learn from teachers who know your syllabus'[^}]*\}\)\}/,"{tx({en:'Learn from expert teachers and industry mentors',bn:'বিশেষজ্ঞ শিক্ষক ও ইন্ডাস্ট্রি মেন্টরদের কাছে শিখুন'})}",'Learn from expert teachers and industry mentors')
sub(IS,/\{tx\(\{en:'Experienced honours teachers[^}]*\}\)\}/,"{tx({en:'From school lessons to AI and software careers, experienced teachers explain every topic clearly, share practice material and answer your doubts.',bn:'স্কুলের পাঠ থেকে এআই ও সফটওয়্যার ক্যারিয়ার পর্যন্ত, অভিজ্ঞ শিক্ষকরা প্রতিটি টপিক পরিষ্কার বোঝান, অনুশীলনের উপকরণ দেন ও ডাউটের উত্তর দেন।'})}",'From school lessons to AI and software careers')
// photos
sub('src/Components/hooks/useImages.js','u-(support|t0|t2|t4|s0|s2|a1)','u-(support|t0|t2|t4|t6|t8|s0|s2|a1)','t4|t6|t8')
sub(F,"['accountant working','data analyst dashboard','economist financial newspaper','teacher classroom']","['forward deployed engineer working with client laptop','machine learning engineer data screens','software engineer coding laptop','sales professional presenting to client']",'forward deployed engineer working')
sub(F,/^ *\.\.\.each\(seq\('courses\/course',12\),.*\n/m,"...each(COURSES.map(c=>`courses/course-${c.id}.jpg`),COURSES.map(c=>c.img||c.title),640,360),\n",'COURSES.map(c=>`courses/course-')
sub(F,'const JOBS=[\n',"const COURSES=JSON.parse(await readFile(new URL('../public/data/courses.json',import.meta.url),'utf8'))\nconst JOBS=[\n",'const COURSES=')
sub(F,"...ins('u-teacher','u-super','u-admin','u-t1','u-t3')","...ins('u-teacher','u-super','u-admin','u-t1','u-t3','u-t5','u-t7')",'u-t5')
sub(F,"...ins('u-support','u-t0','u-t2','u-t4','u-a1')","...ins('u-support','u-t0','u-t2','u-t4','u-a1','u-t6','u-t8')",'u-t6')
const miss=R.skip
for(const [f,s] of Object.entries(out))if(s!=null&&(!existsSync(f)||readFileSync(f,'utf8').replace(/\r\n/g,'\n')!==s))writeFileSync(f,s)
console.log(`APPLIED ${R.ok} | ALREADY DONE ${R.had} | SKIPPED ${miss.length}`);if(miss.length)console.log('SKIPPED (paste to Claude):\n'+miss.join('\n'))