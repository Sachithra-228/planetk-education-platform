/* SYNTHETIC DEMO DATA – no real students, payments or institutions' partner status. */
(function(){
const PK = window.PK = window.PK || {};

PK.staff = [
  {id:'s1', name:'Nadeesha Perera', role:'Counsellor', branch:'Sri Lanka'},
  {id:'s2', name:'Kasun Fernando', role:'Counsellor', branch:'Sri Lanka'},
  {id:'s3', name:'Ishara Silva', role:'Admissions', branch:'Sri Lanka'},
  {id:'s4', name:'Tharindu Jayasinghe', role:'Visa Officer', branch:'Sri Lanka'},
  {id:'s5', name:'Minji Park', role:'Korea Support', branch:'Korea'},
  {id:'s6', name:'Dilani Wickramasinghe', role:'Finance', branch:'Sri Lanka'},
  {id:'s7', name:'Ruwan Abeysekera', role:'Branch Manager', branch:'Sri Lanka'},
  {id:'s8', name:'Hana Kim', role:'Reviewer', branch:'Korea'}
];

/* Lead pipeline stages (Requirements §02) */
PK.leadStages = [
  {id:'new', label:'New', color:'#2f6fe0'},
  {id:'assigned', label:'Assigned', color:'#7a4fe0'},
  {id:'contacted', label:'Contacted', color:'#d98a0b'},
  {id:'consult', label:'Consultation booked', color:'#0f7563'},
  {id:'eligible', label:'Eligible / review', color:'#1e4079'},
  {id:'registered', label:'Registered', color:'#1f9d55'},
  {id:'closed', label:'Lost / deferred', color:'#8794a8'}
];
PK.sources = {Website:'#1e4079', WhatsApp:'#1fa855', Facebook:'#2f6fe0', Instagram:'#c026d3', 'Walk-in':'#d98a0b', Referral:'#7a4fe0', Phone:'#5b6b82'};

/* next = hours until next action is due (negative = overdue) */
PK.leads = [
  {id:'L-1042', name:'Sanduni Rajapaksha', phone:'07x xxx 2210', source:'Facebook', campaign:'dec-intake-fb', stage:'new', owner:null, branch:'Sri Lanka', intake:'Mar 2027', level:'Korean language', age:0.3, next:null, notes:[]},
  {id:'L-1041', name:'Hasitha Gunawardena', phone:'07x xxx 8841', source:'Website', campaign:'organic', stage:'new', owner:null, branch:'Sri Lanka', intake:'Sep 2027', level:'Undergraduate', age:1.1, next:null, notes:[]},
  {id:'L-1040', name:'Pavithra Ekanayake', phone:'07x xxx 3067', source:'WhatsApp', campaign:'wa-click', stage:'assigned', owner:'Nadeesha Perera', branch:'Sri Lanka', intake:'Mar 2027', level:'Undergraduate', age:3, next:-0.8, notes:[{by:'System', at:'3 h ago', text:'Auto-assigned (round-robin).'}]},
  {id:'L-1039', name:'Dinesh Wijeratne', phone:'07x xxx 5530', source:'Website', campaign:'google-search', stage:'assigned', owner:'Kasun Fernando', branch:'Sri Lanka', intake:'Mar 2027', level:'Postgraduate', age:5, next:2, notes:[]},
  {id:'L-1038', name:'Thilini Amarasinghe', phone:'07x xxx 1195', source:'Referral', campaign:'alumni-ref', stage:'contacted', owner:'Nadeesha Perera', branch:'Sri Lanka', intake:'Sep 2027', level:'Korean language', age:26, next:5, notes:[{by:'Nadeesha Perera', at:'yesterday', text:'Called. Interested in TOPIK preparation first. Parent will join next call.'}]},
  {id:'L-1037', name:'Ravindu Senanayake', phone:'07x xxx 7742', source:'Instagram', campaign:'reel-seoul', stage:'contacted', owner:'Kasun Fernando', branch:'Sri Lanka', intake:'Mar 2027', level:'Undergraduate', age:30, next:-3, notes:[{by:'Kasun Fernando', at:'2 d ago', text:'No answer – WhatsApp sent.'}]},
  {id:'L-1036', name:'Malsha Dissanayake', phone:'07x xxx 4408', source:'Walk-in', campaign:'office', stage:'consult', owner:'Nadeesha Perera', branch:'Sri Lanka', intake:'Mar 2027', level:'Undergraduate', age:50, next:20, notes:[{by:'Nadeesha Perera', at:'2 d ago', text:'Consultation booked for Thursday 10:30.'}]},
  {id:'L-1035', name:'Chamod Liyanage', phone:'07x xxx 9021', source:'Website', campaign:'organic', stage:'consult', owner:'Kasun Fernando', branch:'Sri Lanka', intake:'Sep 2027', level:'Postgraduate', age:70, next:44, notes:[]},
  {id:'L-1034', name:'Yasodha Karunaratne', phone:'07x xxx 6613', source:'Facebook', campaign:'dec-intake-fb', stage:'eligible', owner:'Nadeesha Perera', branch:'Sri Lanka', intake:'Mar 2027', level:'Undergraduate', age:120, next:6, notes:[{by:'Nadeesha Perera', at:'1 d ago', text:'Profile reviewed. Needs IELTS/TOPIK evidence before shortlisting.'}]},
  {id:'L-1033', name:'Isuru Bandara', phone:'07x xxx 3350', source:'Referral', campaign:'school-visit', stage:'eligible', owner:'Kasun Fernando', branch:'Sri Lanka', intake:'Mar 2027', level:'Korean language', age:140, next:30, notes:[]},
  {id:'L-1032', name:'Nethmi Rathnayake', phone:'07x xxx 1827', source:'WhatsApp', campaign:'wa-click', stage:'registered', owner:'Nadeesha Perera', branch:'Sri Lanka', intake:'Mar 2027', level:'Undergraduate', age:200, next:null, notes:[{by:'Dilani W.', at:'2 d ago', text:'Registration fee verified. Student account created.'}]},
  {id:'L-1031', name:'Lakshan Herath', phone:'07x xxx 2299', source:'Website', campaign:'google-search', stage:'registered', owner:'Kasun Fernando', branch:'Sri Lanka', intake:'Mar 2027', level:'Postgraduate', age:260, next:null, notes:[]},
  {id:'L-1030', name:'Sachini Madushani', phone:'07x xxx 7714', source:'Instagram', campaign:'reel-seoul', stage:'closed', closed:'lost', reason:'Chose another country', owner:'Nadeesha Perera', branch:'Sri Lanka', intake:'Mar 2027', level:'Undergraduate', age:400, next:null, notes:[]},
  {id:'L-1029', name:'Oshada Vithanage', phone:'07x xxx 5081', source:'Phone', campaign:'office', stage:'closed', closed:'deferred', reason:'Applying for September intake instead', owner:'Kasun Fernando', branch:'Sri Lanka', intake:'Sep 2027', level:'Undergraduate', age:380, next:null, notes:[]},
  {id:'L-1028', name:'Jin-ah Kang (partner referral)', phone:'+82 10 xxxx 3321', source:'Referral', campaign:'korea-partner', stage:'contacted', owner:'Minji Park', branch:'Korea', intake:'Sep 2027', level:'Postgraduate', age:20, next:8, notes:[]}
];

/* Case workflow – 11 stages (Requirements §03) with exit gates */
PK.caseStages = [
  {n:1, name:'Enquiry & counselling', owner:'Counsellor', gate:['Contact log recorded','Goals & eligibility discussed','Consent recorded','Screening outcome saved']},
  {n:2, name:'Registration', owner:'Counsellor + Finance', gate:['Agreement approved','Fee plan set','Receipt issued or waiver authorised','Student account & case ID created']},
  {n:3, name:'University shortlist', owner:'Admissions', gate:['Programme & intake selected','Requirements & deadlines recorded','Student confirmed shortlist']},
  {n:4, name:'Document collection', owner:'Student / Document officer', gate:['Checklist assigned','All required files uploaded','Submission due dates set']},
  {n:5, name:'Quality review', owner:'Reviewer', gate:['Completeness verified','Consistency checked','Authenticity concerns resolved or escalated','Approved for submission (logged)']},
  {n:6, name:'Application submission', owner:'Admissions', gate:['Submitted to institution','Reference number recorded','Application fee & evidence saved']},
  {n:7, name:'Admission & tuition', owner:'Admissions / Finance', gate:['Admission letter attached','Conditions recorded','Invoice issued','Verified payment evidence (if applicable)']},
  {n:8, name:'Visa preparation & submission', owner:'Visa officer + Reviewer', gate:['Case-specific checklist complete','Independent review approval','Appointment / submission recorded','Official reference recorded']},
  {n:9, name:'Visa outcome', owner:'Visa officer', gate:['Outcome selected','Verified outcome evidence attached']},
  {n:10, name:'Departure & arrival', owner:'Korea support', gate:['Pre-departure briefing done','Travel & accommodation recorded','Arrival confirmed']},
  {n:11, name:'Close / alumni', owner:'Manager', gate:['Final outcome recorded','Balances settled or noted','Records retention set','Testimonial consent requested separately']}
];

PK.cases = [
  {id:'PK-C-0007', student:'Nethmi Rathnayake', visa:'D-4-1', programme:'Korean language course', inst:'Sample University A', intake:'Mar 2027', stage:2, owner:'Nadeesha Perera', due:'2026-12-22', status:'On track', checks:{}},
  {id:'PK-C-0006', student:'Lakshan Herath', visa:'D-2', programme:'MSc (Computer Science)', inst:'Sample University B', intake:'Mar 2027', stage:4, owner:'Ishara Silva', due:'2026-12-18', status:'At risk', checks:{}},
  {id:'PK-C-0005', student:'Amaya Fonseka', visa:'D-2', programme:'BA (Business)', inst:'Sample University C', intake:'Mar 2027', stage:5, owner:'Hana Kim', due:'2026-12-16', status:'On track', checks:{}},
  {id:'PK-C-0004', student:'Buddhika Samarasinghe', visa:'D-4-1', programme:'Korean language course', inst:'Sample University A', intake:'Mar 2027', stage:6, owner:'Ishara Silva', due:'2026-12-30', status:'On track', checks:{}},
  {id:'PK-C-0003', student:'Tharushi Weerasekara', visa:'D-2', programme:'BSc (Engineering)', inst:'Sample University D', intake:'Mar 2027', stage:8, owner:'Tharindu Jayasinghe', due:'2026-12-20', status:'On track', checks:{}},
  {id:'PK-C-0002', student:'Chathura Premadasa', visa:'D-2', programme:'MA (Design)', inst:'Sample University B', intake:'Sep 2026', stage:9, owner:'Tharindu Jayasinghe', due:'2026-12-14', status:'On hold', checks:{}},
  {id:'PK-C-0001', student:'Kavindi Alwis', visa:'D-4-1', programme:'Korean language course', inst:'Sample University C', intake:'Sep 2026', stage:10, owner:'Minji Park', due:'2027-01-05', status:'On track', checks:{}}
];

PK.docs = [
  {id:'D-301', student:'Lakshan Herath', caseId:'PK-C-0006', type:'Passport (bio page)', status:'under review', ver:1, up:'2 h ago', expiry:'2027-05-02', flags:['Passport expires within 6 months of intake – flagged for human review'], hist:[{v:1, who:'Student', what:'Uploaded', at:'2 h ago'}]},
  {id:'D-302', student:'Lakshan Herath', caseId:'PK-C-0006', type:'Degree certificate', status:'under review', ver:1, up:'3 h ago', expiry:null, flags:['Name differs from passport (spelling) – needs verification'], hist:[{v:1, who:'Student', what:'Uploaded', at:'3 h ago'}]},
  {id:'D-303', student:'Amaya Fonseka', caseId:'PK-C-0005', type:'A/L results', status:'under review', ver:2, up:'1 h ago', expiry:null, flags:[], hist:[{v:1, who:'Student', what:'Uploaded', at:'2 d ago'},{v:1, who:'Hana Kim', what:'Correction requested – image cut off', at:'1 d ago'},{v:2, who:'Student', what:'Re-uploaded', at:'1 h ago'}]},
  {id:'D-304', student:'Amaya Fonseka', caseId:'PK-C-0005', type:'Sponsor bank statement', status:'under review', ver:1, up:'5 h ago', expiry:'2027-01-31', flags:['Statement date older than 3 months soon – check requirement'], hist:[{v:1, who:'Student', what:'Uploaded', at:'5 h ago'}]},
  {id:'D-305', student:'Amaya Fonseka', caseId:'PK-C-0005', type:'Language certificate (TOPIK/IELTS)', status:'under review', ver:1, up:'6 h ago', expiry:null, flags:[], hist:[{v:1, who:'Student', what:'Uploaded', at:'6 h ago'}]},
  {id:'D-306', student:'Buddhika Samarasinghe', caseId:'PK-C-0004', type:'Passport photo', status:'verified', ver:1, up:'3 d ago', expiry:null, flags:[], hist:[{v:1, who:'Student', what:'Uploaded', at:'3 d ago'},{v:1, who:'Hana Kim', what:'Verified internally', at:'2 d ago'}]},
  {id:'D-307', student:'Tharushi Weerasekara', caseId:'PK-C-0003', type:'Visa application form', status:'correction', ver:1, up:'1 d ago', expiry:null, flags:[], hist:[{v:1, who:'Student', what:'Uploaded', at:'1 d ago'},{v:1, who:'Hana Kim', what:'Correction required – page 2 unsigned', at:'20 h ago'}]}
];

PK.ledger = [
  {id:'RC-2026-0148', date:'12 Dec', student:'Nethmi Rathnayake', desc:'Registration fee', kind:'Company revenue', cur:'LKR', amt:50000, status:'Reconciled'},
  {id:'RC-2026-0147', date:'11 Dec', student:'Lakshan Herath', desc:'Instalment 1 of 3', kind:'Company revenue', cur:'LKR', amt:75000, status:'Verified'},
  {id:'RC-2026-0146', date:'11 Dec', student:'Amaya Fonseka', desc:'University application fee', kind:'Pass-through', cur:'KRW', amt:100000, status:'Verified'},
  {id:'RC-2026-0145', date:'10 Dec', student:'Buddhika Samarasinghe', desc:'Instalment 2 of 3', kind:'Company revenue', cur:'LKR', amt:75000, status:'Pending verification'},
  {id:'RC-2026-0144', date:'09 Dec', student:'Tharushi Weerasekara', desc:'Tuition deposit (to institution)', kind:'Pass-through', cur:'KRW', amt:1200000, status:'Reconciled'},
  {id:'RC-2026-0143', date:'08 Dec', student:'Chathura Premadasa', desc:'Service fee – visa stage', kind:'Company revenue', cur:'LKR', amt:60000, status:'Reconciled'}
];
PK.refunds = [{id:'RF-0009', student:'Sachini Madushani', amt:25000, cur:'LKR', reason:'Withdrew before document stage (per agreement)', by:'Dilani Wickramasinghe', state:'Awaiting approval'}];

PK.invoices = [
  {id:'INV-0231', student:'Lakshan Herath', total:225000, paid:75000, cur:'LKR', due:'15 Jan'},
  {id:'INV-0228', student:'Buddhika Samarasinghe', total:225000, paid:150000, cur:'LKR', due:'05 Jan'},
  {id:'INV-0225', student:'Nethmi Rathnayake', total:225000, paid:50000, cur:'LKR', due:'20 Jan'}
];

/* University catalogue. Name, founding year, type, city/district and website are public facts.
   Programmes, requirements, fees and partner status are NOT verified: confirm per intake before quoting. */
PK.unis = [
  {id:'u1', name:'Seoul National University', ko:'서울대학교', abbr:'SNU', city:'Seoul', district:'Gwanak-gu', founded:1946, type:'National', web:'snu.ac.kr', kli:true, levels:['Korean language','Undergraduate','Postgraduate'], fields:['Engineering','Natural sciences','Humanities'], lang:['Korean','English'], intakes:['Mar','Sep'], checked:'—', expires:'—', status:'Unverified'},
  {id:'u2', name:'Yonsei University', ko:'연세대학교', abbr:'YONSEI', city:'Seoul', district:'Sinchon, Seodaemun-gu', founded:1885, type:'Private', web:'yonsei.ac.kr', kli:true, levels:['Korean language','Undergraduate','Postgraduate'], fields:['Business','Medicine','Social sciences'], lang:['Korean','English'], intakes:['Mar','Sep'], checked:'—', expires:'—', status:'Unverified'},
  {id:'u3', name:'Korea University', ko:'고려대학교', abbr:'KU', city:'Seoul', district:'Anam, Seongbuk-gu', founded:1905, type:'Private', web:'korea.ac.kr', kli:true, levels:['Korean language','Undergraduate','Postgraduate'], fields:['Business','Law','Engineering'], lang:['Korean','English'], intakes:['Mar','Sep'], checked:'—', expires:'—', status:'Unverified'},
  {id:'u4', name:'KAIST', ko:'한국과학기술원', abbr:'KAIST', city:'Daejeon', district:'Yuseong-gu', founded:1971, type:'Research', web:'kaist.ac.kr', kli:false, levels:['Undergraduate','Postgraduate'], fields:['Engineering','Computer science','Natural sciences'], lang:['Korean','English'], intakes:['Mar','Sep'], checked:'—', expires:'—', status:'Unverified'},
  {id:'u5', name:'Hanyang University', ko:'한양대학교', abbr:'HYU', city:'Seoul', district:'Seongdong-gu', founded:1939, type:'Private', web:'hanyang.ac.kr', kli:true, levels:['Korean language','Undergraduate','Postgraduate'], fields:['Engineering','Architecture','Business'], lang:['Korean','English'], intakes:['Mar','Sep'], checked:'—', expires:'—', status:'Unverified'},
  {id:'u6', name:'Sungkyunkwan University', ko:'성균관대학교', abbr:'SKKU', city:'Seoul', district:'Jongno-gu (and Suwon)', founded:1398, type:'Private', web:'skku.edu', kli:true, levels:['Korean language','Undergraduate','Postgraduate'], fields:['Business','Engineering','Humanities'], lang:['Korean','English'], intakes:['Mar','Sep'], checked:'—', expires:'—', status:'Unverified'},
  {id:'u7', name:'Pusan National University', ko:'부산대학교', abbr:'PNU', city:'Busan', district:'Geumjeong-gu', founded:1946, type:'National', web:'pusan.ac.kr', kli:true, levels:['Korean language','Undergraduate','Postgraduate'], fields:['Engineering','Natural sciences','Education'], lang:['Korean','English'], intakes:['Mar','Sep'], checked:'—', expires:'—', status:'Unverified'},
  {id:'u8', name:'Kyung Hee University', ko:'경희대학교', abbr:'KHU', city:'Seoul', district:'Dongdaemun-gu (and Yongin)', founded:1949, type:'Private', web:'khu.ac.kr', kli:true, levels:['Korean language','Undergraduate','Postgraduate'], fields:['Hospitality','Humanities','Business'], lang:['Korean','English'], intakes:['Mar','Sep'], checked:'—', expires:'—', status:'Unverified'},
  {id:'u9', name:'Inha University', ko:'인하대학교', abbr:'INHA', city:'Incheon', district:'Michuhol-gu', founded:1954, type:'Private', web:'inha.ac.kr', kli:true, levels:['Korean language','Undergraduate','Postgraduate'], fields:['Engineering','Logistics','Business'], lang:['Korean','English'], intakes:['Mar','Sep'], checked:'—', expires:'—', status:'Unverified'},
  {id:'u10', name:'Kyungpook National University', ko:'경북대학교', abbr:'KNU', city:'Daegu', district:'Buk-gu', founded:1946, type:'National', web:'knu.ac.kr', kli:true, levels:['Korean language','Undergraduate','Postgraduate'], fields:['Engineering','IT','Agriculture'], lang:['Korean','English'], intakes:['Mar','Sep'], checked:'—', expires:'—', status:'Unverified'},
  {id:'u11', name:'Chonnam National University', ko:'전남대학교', abbr:'CNU', city:'Gwangju', district:'Buk-gu', founded:1952, type:'National', web:'jnu.ac.kr', kli:true, levels:['Korean language','Undergraduate','Postgraduate'], fields:['Engineering','Agriculture','Humanities'], lang:['Korean','English'], intakes:['Mar','Sep'], checked:'—', expires:'—', status:'Unverified'},
  {id:'u12', name:'POSTECH', ko:'포항공과대학교', abbr:'POSTECH', city:'Pohang', district:'Nam-gu', founded:1986, type:'Private', web:'postech.ac.kr', kli:false, levels:['Undergraduate','Postgraduate'], fields:['Engineering','Natural sciences','Materials science'], lang:['Korean','English'], intakes:['Mar','Sep'], checked:'—', expires:'—', status:'Unverified'}
];
})();
