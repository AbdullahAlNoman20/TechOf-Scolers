import {readFileSync,writeFileSync} from 'node:fs'
const rd=f=>JSON.parse(readFileSync(f,'utf8')),wr=(f,d)=>writeFileSync(f,JSON.stringify(d,null,1))
const V='https://www.w3schools.com/html/mov_bbb.mp4'
// ---------- teachers
const T={
 'u-teacher':['Finance, Accounting & Entrepreneurship','ফাইন্যান্স, অ্যাকাউন্টিং ও উদ্যোক্তা উন্নয়ন'],
 'u-t0':['Engineering Physics, Electrical & Economics','ইঞ্জিনিয়ারিং ফিজিক্স, ইলেকট্রিক্যাল ও অর্থনীতি'],
 'u-t1':['Computer Science & Mathematics','কম্পিউটার সায়েন্স ও গণিত'],
 'u-t2':['English, IELTS & Sociology','ইংরেজি, আইইএলটিএস ও সমাজবিজ্ঞান'],
 'u-t3':['Management, Project Management & Governance','ম্যানেজমেন্ট, প্রজেক্ট ম্যানেজমেন্ট ও গভর্নেন্স'],
 'u-t4':['Marketing, Digital Marketing & Bangla','মার্কেটিং, ডিজিটাল মার্কেটিং ও বাংলা'],
 'u-t5':['AI & Machine Learning','এআই ও মেশিন লার্নিং'],
 'u-t6':['Sales, Communication & Personal Development','সেলস, যোগাযোগ ও ব্যক্তিগত দক্ষতা উন্নয়ন'],
 'u-t7':['Software & Forward Deployed Engineering','সফটওয়্যার ও ফরোয়ার্ড ডিপ্লয়েড ইঞ্জিনিয়ারিং'],
 'u-t8':['School Curriculum, Class 1 to 12','স্কুল কারিকুলাম, ক্লাস ওয়ান থেকে টুয়েলভ']}
const NEWT=[['u-t5','Arif Rahman','#0F766E'],['u-t6','Maliha Sultana','#B45309'],['u-t7','Imran Hasan','#1456A8'],['u-t8','Rubina Khatun','#7C3AED']]
const BIO={en:'Teaches in simple language with years of classroom and industry experience.',bn:'বছরের পর বছর ক্লাসরুম ও ইন্ডাস্ট্রির অভিজ্ঞতা নিয়ে সহজ ভাষায় পড়ান।'}
let us=rd('public/data/users.json')
const base=us.find(u=>u.id==='u-t1')
for(const [id,name,color] of NEWT)if(!us.some(u=>u.id===id))us.push({...base,id,name,color,email:`${id}@scholar.test`})
us=us.map(u=>{if(u.bio?.en?.includes('honours students'))u={...u,bio:BIO};if(T[u.id])u={...u,title:{en:'Course Teacher, '+T[u.id][0],bn:'কোর্স শিক্ষক, '+T[u.id][1]}};return u})
wr('public/data/users.json',us)
const by=Object.fromEntries(us.map(u=>[u.id,u.name]))
// ---------- instructor profiles
const ins=rd('public/data/instructors.json')
const X=(id,o)=>ins[id]={...(ins[id]||{}),...o}
X('u-teacher',{expertise:['Financial Accounting','Corporate Finance','Investment','Entrepreneurship']})
X('u-t0',{expertise:['Engineering Physics','Electrical Circuits','Mechanics','Economics']})
X('u-t1',{expertise:['Data Structures','Databases and SQL','Python','Engineering Mathematics']})
X('u-t2',{expertise:['English Literature','IELTS','Spoken English','Sociology']})
X('u-t3',{expertise:['Management','Project Management','Public Policy','Critical Thinking']})
X('u-t4',{expertise:['Marketing Management','Digital Marketing','Branding','Bangla Literature']})
const H3=(a,b,c)=>[a,b,c].map(([en,b2])=>({en,bn:b2}))
X('u-t5',{years:8,degree:{en:'MSc in Computer Science (AI)',bn:'কম্পিউটার সায়েন্সে এমএসসি (এআই)'},expertise:['Machine Learning','Deep Learning','Generative AI','Data Science'],quote:{en:'AI is a tool. Learn the basics well and you can build with any model.',bn:'এআই একটি টুল। বেসিক ভালো বুঝলে যেকোনো মডেল দিয়েই বানাতে পারবেন।'},highlights:H3(['Hands-on Python projects in every module','প্রতি মডিউলে হাতে-কলমে পাইথন প্রজেক্ট'],['Plain-language explanation of the maths','গণিতের সহজ ভাষায় ব্যাখ্যা'],['Portfolio-ready capstone','পোর্টফোলিওর উপযোগী ক্যাপস্টোন'])})
X('u-t6',{years:12,degree:{en:'MBA in Marketing and Sales',bn:'মার্কেটিং ও সেলসে এমবিএ'},expertise:['Sales','Negotiation','Public Speaking','Productivity'],quote:{en:'Great sellers listen first. Great speakers prepare first.',bn:'ভালো বিক্রেতা আগে শোনেন। ভালো বক্তা আগে প্রস্তুতি নেন।'},highlights:H3(['Role-play practice with feedback','ফিডব্যাকসহ রোল-প্লে অনুশীলন'],['Real sales scripts and templates','বাস্তব সেলস স্ক্রিপ্ট ও টেমপ্লেট'],['Habits you can start today','আজই শুরু করা যায় এমন অভ্যাস'])})
X('u-t7',{years:10,degree:{en:'BSc in Computer Science and Engineering',bn:'কম্পিউটার সায়েন্স ও ইঞ্জিনিয়ারিংয়ে বিএসসি'},expertise:['Full-Stack Development','APIs and Integration','Cloud Deployment','Customer-Facing Engineering'],quote:{en:'The best engineers solve problems where the customer actually is.',bn:'সেরা ইঞ্জিনিয়াররা কাস্টমারের কাছে গিয়েই সমস্যার সমাধান করেন।'},highlights:H3(['Real deployment scenarios and mock clients','বাস্তব ডিপ্লয়মেন্ট ও মক ক্লায়েন্ট'],['Code reviews and project feedback','কোড রিভিউ ও প্রজেক্ট ফিডব্যাক'],['Interview and career guidance','ইন্টারভিউ ও ক্যারিয়ার গাইডলাইন'])})
X('u-t8',{years:14,degree:{en:'MEd in Primary and Secondary Education',bn:'প্রাথমিক ও মাধ্যমিক শিক্ষায় এমএড'},expertise:['NCTB Curriculum','SSC and HSC Preparation','Cambridge IGCSE','Foundation Learning'],quote:{en:'Every child can learn when the lesson is clear and kind.',bn:'পাঠ পরিষ্কার ও আন্তরিক হলে প্রতিটি শিশুই শিখতে পারে।'},highlights:H3(['Lessons matched to the school syllabus','স্কুল সিলেবাস অনুযায়ী পাঠ'],['Worksheets and revision tests','ওয়ার্কশিট ও রিভিশন টেস্ট'],['Parent progress updates','অভিভাবকদের জন্য অগ্রগতির আপডেট'])})
wr('public/data/instructors.json',ins)
// ---------- courses
const old=rd('public/data/courses.json')
const OLD={1:['Financial Accounting Complete Course','Finance','University','accounting students calculator ledger'],2:['Principles of Economics (NU Honours)','NU Honours','National University Honours','economics students market graph'],3:['Data Structures & Algorithms','Computer Science','University','computer science students programming'],4:['English Literature (NU Honours)','NU Honours','National University Honours','english language classroom students'],5:['Principles of Management (BBA)','BBA','BBA','management business team meeting'],6:['Marketing Management (BBA)','BBA','BBA','digital marketing team social media'],7:['Corporate Finance Essentials','Finance','University','finance stock market analysis'],8:['Engineering Physics','Engineering','University','physics students laboratory experiment'],9:['Engineering Mathematics','Engineering','University','mathematics students blackboard equations'],10:['Sociology (NU Honours)','NU Honours','National University Honours','sociology students group discussion'],11:['Political Science (NU Honours)','NU Honours','National University Honours','political science parliament debate students'],12:['Bangla Language & Literature (NU Honours)','NU Honours','National University Honours','bangla literature students reading books']}
const N=(id,title,cat,dept,tid,price,rating,students,level,img,skills,about,mods,extra={})=>({id,title,cat,dept,tid,price,rating,students,level,img,skills,about,mods,...extra})
const NEW=[
N(13,'Forward Deployed Engineer: Complete Career Program','Forward Deployed Engineering','Forward Deployed Engineering','u-t7',4500,4.9,1840,'Career program','engineer working with client laptop whiteboard',['Customer Discovery','API Integration','Data Pipelines','LLM Deployment','Production Debugging','Stakeholder Communication'],'A hands-on career program for Forward Deployed Engineers: engineers who work with customers, integrate products into real systems and turn unclear requirements into working solutions. Includes a capstone customer deployment.',[
 'What is a Forward Deployed Engineer|The FDE Role=how FDEs differ from software, solutions and support engineers;Customer Discovery=interviewing stakeholders and turning needs into requirements;Scoping and Success Metrics=defining a small first version with measurable outcomes',
 'Integration and Data|REST APIs and Webhooks=connecting customer systems with secure, reliable APIs;Data Pipelines=moving and cleaning customer data with SQL and Python;Authentication and Security=handling keys, roles and sensitive data safely',
 'Deploying AI in the Field|LLM Application Deployment=shipping retrieval and agent workflows into customer environments;Evaluation and Monitoring=testing outputs, tracking errors and measuring quality;Production Debugging=finding root causes under time pressure at the customer site',
 'Delivery and Communication|Stakeholder Communication=explaining technical trade-offs to non-technical teams;Handover and Documentation=writing runbooks and training the customer team;Capstone Customer Deployment=build and present an end-to-end deployment for a mock client'],{featured:true,dm:2.2}),
N(14,'Artificial Intelligence & Machine Learning Foundations','AI & Machine Learning','AI/ML','u-t5',3500,4.8,1320,'Beginner to intermediate','machine learning engineer data screens',['Python','Data Preparation','Regression','Classification','Model Evaluation','scikit-learn'],'Learn how machines learn from data: core algorithms, model evaluation and a complete Python workflow, finishing with a small prediction project.',[
 'Machine Learning Basics|What is Machine Learning=supervised, unsupervised and reinforcement learning explained;Data Preparation=cleaning data, handling missing values and scaling features;Train Validate and Test=splitting data and avoiding overfitting',
 'Core Algorithms|Linear and Logistic Regression=predicting numbers and classes with simple models;Decision Trees and Random Forests=tree-based models for tabular data;Clustering and Dimensionality Reduction=finding structure with k-means and PCA',
 'Build and Evaluate|Model Evaluation Metrics=accuracy, precision, recall, F1 and ROC curves;Python ML Workflow=scikit-learn pipelines from data to prediction;Mini Project Prediction App=build and present a small ML project'],{dm:1.6}),
N(15,'Deep Learning & Generative AI Applications','AI & Machine Learning','Deep Learning','u-t5',4000,4.7,980,'Intermediate','artificial intelligence neural network visualization',['Neural Networks','Transformers','Prompt Engineering','RAG','Chatbots','Responsible AI'],'From neural networks to transformers and retrieval-augmented generation, build practical generative AI applications and learn to deploy them responsibly.',[
 'Neural Networks|Neurons and Backpropagation=how networks learn from errors;Training Deep Models=optimizers, batch size and regularization;CNNs for Images=classifying images with convolutional networks',
 'Language Models|Transformers Explained=attention and why transformers work;Prompt Engineering=writing clear prompts and using examples;Retrieval Augmented Generation=grounding answers in your own documents',
 'AI Applications|Build a Chatbot=design a chat assistant with memory and tools;Responsible AI=bias, privacy and safe deployment;Capstone AI Product=plan and demo a generative AI application'],{dm:1.6}),
N(16,'Become a Software Engineer: Full-Stack Web Development','Software Engineering','Software Engineering','u-t7',3800,4.8,1510,'Beginner to job-ready','software engineer coding laptop',['HTML and CSS','JavaScript','React','Node.js','SQL','Git'],'A complete path to your first software engineering job: web foundations, React, Node.js, databases, testing, deployment and interview preparation.',[
 'Web Foundations|HTML and CSS=structure and style responsive pages;JavaScript Essentials=variables, functions and the DOM;Git and GitHub=version control for team work',
 'Frontend and Backend|React Basics=components, state and props;Node.js and REST APIs=building servers and endpoints;Databases and SQL=storing and querying application data',
 'Professional Practice|Testing and Debugging=unit tests and finding bugs fast;Deployment and CI/CD=shipping apps to the cloud automatically;Portfolio and Interview Prep=projects, resume and coding interviews'],{dm:1.6}),
N(17,'Python Programming for Beginners','Software Engineering','Python','u-t1',0,4.6,2860,'Beginner','python programming student laptop',['Python','Variables','Loops','Functions','Problem Solving'],'Start programming from zero. Learn Python step by step and finish with your first small project. Completely free.',[
 'Getting Started|Variables and Data Types=numbers, strings and lists;Conditions and Loops=making decisions and repeating tasks',
 'Functions and Data|Functions=reusable blocks of code;Files and Dictionaries=reading files and storing key-value data',
 'First Projects|Problem Solving with Python=breaking problems into small steps;Mini Project Expense Tracker=build a simple command-line app']),
N(18,'Become a Good Seller: Sales Skills Mastery','Sales & Marketing','Sales','u-t6',2000,4.7,1120,'Beginner','sales professional presenting to client',['Customer Discovery','Negotiation','Objection Handling','Closing','Follow-up'],'Learn the practical skills of a good seller: understanding customers, asking better questions, presenting value, handling objections and closing with trust.',[
 'Sales Mindset|Understanding Customers=needs, pain points and buying motives;Building Trust=honest communication and first impressions',
 'Selling Skills|Asking Better Questions=discovery questions that uncover real needs;Presenting Value=explaining benefits instead of features;Handling Objections=responding calmly to price and trust concerns',
 'Closing and Growth|Negotiation and Closing=reaching fair agreements and asking for the sale;Follow-up and Retention=turning one sale into repeat business'],{dm:1.3}),
N(19,'Digital Marketing & Social Media Growth','Sales & Marketing','Digital Marketing','u-t4',2500,4.5,870,'Beginner','social media marketing team planning',['Branding','Content Strategy','Facebook Ads','SEO','Analytics'],'Plan, publish and measure marketing campaigns on social media and search, and learn how to offer these skills as a freelancer.',[
 'Marketing Foundations|Audience and Branding=defining who you serve and how you sound;Content Strategy=planning posts that people want to read',
 'Channels|Facebook and Instagram Ads=budgeting and targeting paid campaigns;SEO Basics=getting found on Google',
 'Measure and Grow|Analytics and Reporting=reading results and improving campaigns;Freelancing and Client Work=packaging your marketing skills as a service']),
N(20,'Communication & Public Speaking','Personal Development','Communication','u-t6',0,4.6,2140,'All levels','public speaking confident speaker stage',['Speaking','Body Language','Storytelling','Listening'],'Speak clearly and confidently in class, interviews and meetings. Completely free.',[
 'Confident Communication|Clear Speaking=structure, pace and tone;Body Language=posture, eye contact and gestures',
 'Speaking in Public|Overcoming Stage Fear=calming nerves before you speak;Storytelling for Presentations=using stories to make ideas memorable',
 'Everyday Skills|Active Listening=understanding before replying;Professional Email and Interviews=writing and speaking for work']),
N(21,'Time Management & Productivity','Personal Development','Productivity','u-t6',1200,4.5,960,'All levels','student planning schedule notebook desk',['Planning','Focus','Habits','Self Discipline'],'Take control of your time with simple planning, focus and habit systems that work for students and professionals.',[
 'Plan Your Time|Goals and Priorities=choosing what matters most;Weekly Planning=turning goals into a realistic schedule',
 'Focus|Deep Work and Focus=avoiding distractions while studying or working;Beating Procrastination=starting tasks and finishing them',
 'Build Habits|Habit Building=small routines that last;Review and Improve=tracking progress every week']),
N(22,'Critical Thinking & Problem Solving','Personal Development','Critical Thinking','u-t3',1500,4.5,730,'All levels','team problem solving whiteboard discussion',['Logic','Decision Making','Root Cause Analysis','Creativity'],'Learn to question assumptions, analyse problems and make better decisions in study, work and life.',[
 'Think Clearly|Facts Opinions and Bias=spotting weak arguments and common biases;Asking the Right Questions=framing a problem before solving it',
 'Solve Problems|Root Cause Analysis=finding why problems happen;Decision Making Frameworks=comparing options with simple tools',
 'Apply|Case Studies=practicing on real-world problems;Creative Thinking=generating and testing new ideas']),
N(23,'Project Management Fundamentals','Business & Governance','Project Management','u-t3',3000,4.6,640,'Intermediate','project manager team planning board',['Scope','Scheduling','Risk Management','Agile','Leadership'],'Plan, run and close projects with proven tools: scope, schedules, budgets, risks, Agile and team leadership.',[
 'Project Basics|Project Life Cycle=initiating, planning, executing and closing;Scope and Stakeholders=defining deliverables and who is involved',
 'Plan and Track|Schedules and Gantt Charts=planning tasks and deadlines;Budget and Risk Management=costing work and preparing for problems;Agile and Scrum=working in sprints with fast feedback',
 'Lead the Team|Team Leadership=motivating people and resolving conflict;Reporting and Closure=communicating progress and finishing well']),
N(24,'Public Policy & Good Governance','Business & Governance','Public Administration','u-t3',2500,4.4,410,'Intermediate','government office public service meeting',['Policy Analysis','Public Finance','E-Governance','Ethics'],'Understand how public policy is made and how good governance works, with a focus on transparency, accountability and digital public services.',[
 'Foundations of Governance|Principles of Good Governance=transparency, accountability and participation;Institutions and the Rule of Law=how states and public bodies function',
 'Policy Making|Policy Cycle=from agenda setting to evaluation;Public Finance Basics=budgets, taxes and public spending',
 'Governance in Practice|E-Governance and Digital Services=technology for citizen services;Anti-Corruption and Ethics=integrity in public service']),
N(25,'Entrepreneurship & Startup Basics','Business & Governance','Entrepreneurship','u-teacher',2800,4.5,780,'Beginner','startup founders brainstorming office',['Idea Validation','Business Model','Pricing','Funding'],'Turn an idea into a business: validate with customers, design a business model, price, fund and grow your first team.',[
 'Idea to Business|Finding Problems Worth Solving=validating ideas with real customers;Business Model Canvas=describing how your business creates value',
 'Launch|Pricing and Basic Finance=setting prices and tracking cash;Marketing Your Startup=reaching first customers',
 'Grow|Funding Options=bootstrapping, loans and investors;Building a Team=hiring and leading early employees']),
N(26,'Investment & Financial Markets','Finance','Investment','u-teacher',3200,4.6,690,'Intermediate','investor analyzing stock charts screens',['Risk and Return','Financial Statements','Valuation','Portfolio'],'Understand markets, read financial statements, value assets and build a diversified personal investment plan.',[
 'Markets|How Financial Markets Work=stocks, bonds and funds explained;Risk and Return=balancing safety and growth',
 'Analysis|Reading Financial Statements=income statement, balance sheet and cash flow;Valuation Basics=estimating what an asset is worth',
 'Portfolio|Portfolio Diversification=spreading risk wisely;Personal Investment Plan=setting goals and building a plan']),
N(27,'Basic Electrical Circuits (EEE)','Engineering','Electrical Engineering','u-t0',2600,4.5,560,'University','electrical engineering circuit board lab',['Ohm Law','Kirchhoff Laws','Nodal Analysis','AC Circuits'],'The essential first course in electrical engineering: circuit laws, analysis methods and AC basics with solved examples.',[
 'Circuit Fundamentals|Voltage Current and Resistance=the basic quantities and Ohm law;Kirchhoff Laws=analysing series and parallel circuits',
 'Analysis Methods|Nodal and Mesh Analysis=solving circuits systematically;Thevenin and Norton Theorems=simplifying complex networks',
 'AC Basics|Capacitors and Inductors=energy storage in circuits;AC Circuits and Phasors=sinusoidal signals and impedance']),
N(28,'Engineering Mechanics (Statics)','Engineering','Mechanics','u-t0',2400,4.4,480,'University','civil engineering structure bridge students',['Force Vectors','Equilibrium','Trusses','Friction'],'Forces, equilibrium, trusses and friction for civil and mechanical engineering students, with free body diagram practice.',[
 'Forces|Force Vectors=resolving and adding forces;Equilibrium of Particles=balancing forces in 2D and 3D',
 'Rigid Bodies|Moments and Couples=turning effect of forces;Support Reactions=free body diagrams and reactions',
 'Structures|Trusses=method of joints and sections;Friction=static and kinetic friction problems']),
N(29,'Database Systems & SQL','Computer Science','Database','u-t1',2800,4.6,920,'University','database server data center',['SQL','ER Diagrams','Normalization','Transactions'],'Design and query relational databases with SQL, from ER diagrams and normalization to transactions and indexing.',[
 'Relational Basics|Relational Model=tables, keys and relationships;SQL Queries=SELECT, WHERE, JOIN and GROUP BY',
 'Design|ER Diagrams=modelling data before building;Normalization=removing redundancy from tables',
 'Beyond Basics|Transactions and Indexing=keeping data correct and fast;NoSQL Overview=when to use document and key-value stores']),
N(30,'Class 1-5 Foundation: Mathematics & English','School (Class 1-12)','School Foundation','u-t8',800,4.7,1650,'Class 1-5','primary school children learning classroom',['Numbers','Phonics','Reading','Shapes'],'Gentle, activity-based lessons that build strong maths and English foundations for primary school learners.',[
 'Mathematics Basics|Numbers and Counting=reading, writing and comparing numbers;Addition and Subtraction=solving simple problems step by step',
 'English Basics|Alphabet and Phonics=sounds and letters;Simple Sentences=reading and writing short sentences',
 'Practice|Shapes and Patterns=spotting shapes in daily life;Reading Stories=building vocabulary through short stories']),
N(31,'Class 6-8 Science & Mathematics','School (Class 1-12)','Junior School','u-t8',1000,4.6,1210,'Class 6-8','middle school students science experiment',['Fractions','Algebra','Matter','Scientific Method'],'Clear explanations and practice for junior school science and mathematics, aligned with the school curriculum.',[
 'Mathematics|Fractions and Decimals=working with parts of a whole;Algebra Introduction=using letters for unknown numbers',
 'Science|Matter and Materials=solids, liquids and gases;Living World=cells, plants and animals',
 'Skills|Scientific Method=asking questions and testing ideas;Problem Solving Practice=applying maths to real situations']),
N(32,'SSC (Class 9-10) Mathematics & Science','School (Class 1-12)','SSC','u-t8',1500,4.7,1480,'Class 9-10','secondary school students studying exam',['General Mathematics','Physics','Chemistry','Exam Technique'],'SSC preparation with concept lessons, creative question practice and MCQ strategy for mathematics and science.',[
 'General Mathematics|Algebraic Expressions=factorisation and simplification;Geometry and Mensuration=angles, triangles and areas',
 'Physics and Chemistry|Motion and Force=Newton laws for SSC;Chemical Reactions=equations, acids and bases',
 'Exam Preparation|Creative Question Practice=writing complete answers;MCQ Strategy=time management for MCQ papers']),
N(33,'HSC (Class 11-12) Higher Mathematics','School (Class 1-12)','HSC','u-t8',1800,4.6,1130,'Class 11-12','college students mathematics calculus classroom',['Calculus','Matrices','Vectors','Integration'],'HSC higher mathematics from limits and differentiation to matrices, vectors and integration, with model test practice.',[
 'Calculus|Limits and Continuity=the idea of a limit;Differentiation=rules and applications',
 'Algebra and Vectors|Matrices and Determinants=operations and solving equations;Vectors=vector algebra in 2D and 3D',
 'Exam Preparation|Integration=techniques and areas under curves;Model Test Practice=timed practice on past patterns']),
N(34,'Cambridge IGCSE Mathematics','School (Class 1-12)','IGCSE','u-t8',2200,4.6,540,'IGCSE','international school student mathematics exam',['Algebra','Trigonometry','Statistics','Past Papers'],'International curriculum mathematics for IGCSE learners: algebra, geometry, statistics and exam technique.',[
 'Number and Algebra|Number and Ratio=percentages, ratio and proportion;Algebra and Graphs=equations and graph sketching',
 'Geometry and Statistics|Trigonometry and Geometry=sine, cosine and circle theorems;Probability and Statistics=handling data and chance',
 'Exam Skills|Paper 2 and 4 Techniques=structured working and marks;Past Paper Practice=applying methods under timed conditions']),
N(35,'IELTS & Spoken English','Language & Exams','IELTS','u-t2',2000,4.6,1380,'Intermediate','ielts english language class students',['Speaking','Listening','Reading Strategies','Academic Writing'],'Build fluent spoken English and prepare for all four IELTS modules with strategies, samples and a full mock test.',[
 'Speaking and Listening|Everyday Spoken English=fluency for daily conversations;IELTS Speaking Parts 1 to 3=structure and sample answers',
 'Reading and Writing|IELTS Reading Strategies=skimming, scanning and question types;IELTS Writing Tasks 1 and 2=reports and essays with clear structure',
 'Test Day|Listening Practice=note-taking and accuracy;Full Mock Test=a timed IELTS-style practice test'])]
const build=c=>{const mods=c.mods.map((s,mi)=>{const [t,ls]=s.split('|');return {t,lessons:ls.split(';').map((l,li)=>{const [lt,d]=l.split('=');return {t:lt,d:Math.round((14+((c.id*7+mi*5+li*3)%17))*(c.dm||1)),v:V,_d:d}})}})
 const learn=mods.flatMap(m=>m.lessons.map(l=>`Understand ${l.t}: ${l._d}`));mods.forEach(m=>m.lessons.forEach(l=>delete l._d))
 const mins=mods.reduce((a,m)=>a+m.lessons.reduce((b,l)=>b+l.d,0),0)
 const {mods:_m,dm,...rest}=c;return {...rest,by:by[c.tid],status:'live',modules:mods,learn,hours:Math.round(mins/6)/10}}
const fresh=NEW.map(build)
const kept=old.filter(c=>c.id<=12).map(c=>{const [title,cat,level,img]=OLD[c.id];return {...c,title,cat,level,img,by:by[c.tid]||c.by,about:`Video classes, live doubt sessions, quizzes and assignments for ${title}, taught by ${by[c.tid]||c.by}.`}})
const order=[13,14,15,16,17,18,20,19,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35]
wr('public/data/courses.json',[...order.map(i=>fresh.find(c=>c.id===i)),...kept])
// ---------- cms
const cms=rd('public/data/cms.json')
cms.hero={title:{en:'Learn for every stage, from Class 1 to career',bn:'ক্লাস ওয়ান থেকে ক্যারিয়ার, প্রতিটি ধাপের শেখা এক জায়গায়'},sub:{en:'School, university, professional skills and business learning with video classes, live sessions, doubt support and an AI coach.',bn:'স্কুল, বিশ্ববিদ্যালয়, পেশাগত দক্ষতা ও ব্যবসা শেখা: ভিডিও ক্লাস, লাইভ সেশন, ডাউট সাপোর্ট ও এআই কোচ।'}}
if(cms.blog[1])cms.blog[1].title={en:'Job preparation after graduation',bn:'গ্র্যাজুয়েশনের পর চাকরির প্রস্তুতি'}
if(cms.faq[0])cms.faq[0].a={en:'For learners of every stage: Class 1 to 12 students, university and NU Honours students, working professionals, businesses and governments.',bn:'সব স্তরের শিক্ষার্থীর জন্য: ক্লাস ওয়ান থেকে টুয়েলভ, বিশ্ববিদ্যালয় ও এনইউ অনার্স, পেশাজীবী, ব্যবসা ও সরকারি প্রতিষ্ঠান।'}
;['Finance','NU Honours','Software Engineering','BBA'].forEach((d,i)=>{if(cms.testimonials[i])cms.testimonials[i].dept=d})
wr('public/data/cms.json',cms)
// ---------- partners (name + logo; put real logo files in public/images/partners/)
wr('public/data/partners.json',{_note:'DEMO partners. Replace names and add the real logo file named in "logo" (png/svg/webp). Missing logo shows a letter badge.',stats:[['40+',{en:'Partner institutions',bn:'পার্টনার প্রতিষ্ঠান'}],['30K+',{en:'Learners trained',bn:'প্রশিক্ষিত শিক্ষার্থী'}],['85%',{en:'Job placement',bn:'চাকরি প্রাপ্তির হার'}],['4.7/5',{en:'Average rating',bn:'গড় রেটিং'}]],
 items:[['Northbridge University','northbridge-university','University','বিশ্ববিদ্যালয়'],['Eastern Valley University','eastern-valley-university','University','বিশ্ববিদ্যালয়'],['Greenfield College','greenfield-college','College','কলেজ'],['Riverside Government College','riverside-government-college','College','কলেজ'],['Bright Future School & College','bright-future-school','School','স্কুল'],['Skyline Technologies','skyline-technologies','Hiring partner','নিয়োগ পার্টনার'],['Nova Digital','nova-digital','Hiring partner','নিয়োগ পার্টনার'],['Metro Bank Training Institute','metro-bank-training','Corporate partner','কর্পোরেট পার্টনার'],['Digital Skills Development Council','digital-skills-council','Government','সরকারি'],['Bright Future Foundation','bright-future-foundation','NGO','এনজিও']].map(([name,s,en,b])=>({name,type:{en,bn:b},logo:`/images/partners/${s}.png`}))})
console.log('done')