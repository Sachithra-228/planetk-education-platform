/* Public website dictionary: English + Sinhala.
   Rule: English mode shows only English, Sinhala mode shows only Sinhala (no mixed words).
   The Sinhala copy is a working draft: have a native reviewer approve it before launch. */
(function(){
const E = {}, S = {}; const D = (k,en,si) => { E[k]=en; S[k]=si; };

/* Brand, chrome */
D('brand','Planet K','ප්ලැනට් කේ'); D('brand.s','EDUCATION','අධ්‍යාපන ආයතනය');
D('brand.full','Planet K Education','ප්ලැනට් කේ අධ්‍යාපන ආයතනය'); D('nav.main','Main navigation','ප්‍රධාන සංචාලනය');
D('skip','Skip to content','අන්තර්ගතයට යන්න'); D('lang','Language','භාෂාව'); D('menu','Menu','මෙනුව');
D('scroll','Scroll down','පහළට යන්න'); D('totop','Back to top','ඉහළට යන්න'); D('ok','OK','හරි'); D('close','Close','වසන්න');

/* Page titles */
D('t.home','Planet K Education – Study in South Korea','ප්ලැනට් කේ අධ්‍යාපන ආයතනය – දකුණු කොරියාවේ අධ්‍යාපනය');
D('t.about','About us – Planet K Education','අප ගැන – ප්ලැනට් කේ');
D('t.services','Services – Planet K Education','සේවා – ප්ලැනට් කේ');
D('t.unis','Study in Korea – Planet K Education','කොරියාවේ අධ්‍යාපනය – ප්ලැනට් කේ');
D('t.courses','Courses & scholarships – Planet K Education','පාඨමාලා සහ ශිෂ්‍යත්ව – ප්ලැනට් කේ');
D('t.stories','Success stories – Planet K Education','සාර්ථක කථා – ප්ලැනට් කේ');
D('t.leadership','Leadership – Planet K Education','නායකත්වය – ප්ලැනට් කේ');
D('t.locations','Locations – Planet K Education','කාර්යාල – ප්ලැනට් කේ');
D('t.contact','Contact us – Planet K Education','අප අමතන්න – ප්ලැනට් කේ');

/* Navigation */
D('nav.home','Home','මුල් පිටුව'); D('nav.about','About','අප ගැන'); D('nav.services','Services','සේවා');
D('nav.unis','Study in Korea','කොරියාවේ අධ්‍යාපනය'); D('nav.courses','Courses','පාඨමාලා'); D('nav.coursesFull','Courses & Scholarships','පාඨමාලා සහ ශිෂ්‍යත්ව');
D('nav.stories','Success Stories','සාර්ථක කථා'); D('nav.contact','Contact','අමතන්න');
D('nav.leadership','Leadership','නායකත්වය'); D('nav.locations','Locations','අපගේ කාර්යාල');
D('cta.consult','Free consultation','නොමිලේ උපදේශනය'); D('cta.wa','WhatsApp','වට්ස්ඇප්'); D('cta.login','Student login','සිසු පිවිසුම');
D('cta.explore','Explore universities','විශ්වවිද්‍යාල බලන්න'); D('cta.courses','See courses & scholarships','පාඨමාලා සහ ශිෂ්‍යත්ව බලන්න');

/* Hero */
D('hero.eyebrow','Sri Lanka → South Korea','ශ්‍රී ලංකාව → දකුණු කොරියාව');
D('hero.h1','Study in South Korea,|guided step by step','දකුණු කොරියාවේ|අධ්‍යාපනය,|පියවරෙන් පියවර');
D('hero.sub','We help Sri Lankan students and families with university selection, applications, documents and visa preparation – clearly, honestly and in your language.','ශ්‍රී ලාංකික සිසුන්ට සහ දෙමාපියන්ට විශ්වවිද්‍යාල තේරීම, අයදුම්පත්, ලේඛන සහ වීසා සූදානම සඳහා අපි පැහැදිලිව, අවංකව, ඔබේ භාෂාවෙන් සහාය දෙමු.');
D('slogan','Turn your educational dreams into a global future.','ඔබේ අධ්‍යාපන සිහින ගෝලීය අනාගතයක් බවට පත් කරගන්න.');
D('hero.note','We guide and prepare your application. Universities and immigration authorities make the final decisions – nobody can guarantee them.','අපි ඔබේ අයදුම්පත සූදානම් කර මඟ පෙන්වමු. අවසන් තීරණ ගන්නේ විශ්වවිද්‍යාල සහ ආගමන බලධාරීන්ය. ඒවා කිසිවෙකුට සහතික කළ නොහැක.');
D('hero.c1','Your journey','ඔබේ ගමන'); D('hero.c1b','7 clear steps','පැහැදිලි පියවර 7ක්');
D('hero.c2','Typical intakes','සාමාන්‍ය ඇතුළත්වීමේ වාර'); D('hero.c2b','March & September','මාර්තු සහ සැප්තැම්බර්');
D('hero.c4','Guidance in','මඟපෙන්වීම'); D('hero.c4b','English & Sinhala','සිංහලෙන් සහ ඉංග්‍රීසියෙන්');
D('cap.1','Seoul at night','රාත්‍රියේ සෝල් නගරය'); D('cap.2','Traditional Korean rooftops','සාම්ප්‍රදායික කොරියානු වහලවල්');
D('cap.3','A traditional hanok street','සාම්ප්‍රදායික කොරියානු නිවාස වීථියක්'); D('cap.4','A Korean city at dusk','සන්ධ්‍යාවේ කොරියානු නගරයක්');
D('city.seoul','Seoul','සෝල්'); D('city.busan','Busan','බුසාන්'); D('city.daejeon','Daejeon','දේජොන්'); D('city.incheon','Incheon','ඉන්චියොන්'); D('city.daegu','Daegu','දේගු'); D('city.gwangju','Gwangju','ග්වාංජු');

/* Intro */
D('stmt','We make studying in Korea clear, honest and achievable – explaining every step, every document and every fee in the language you are most comfortable with.','කොරියාවේ අධ්‍යාපනය පැහැදිලි, අවංක සහ ළඟාකරගත හැකි දෙයක් බවට අපි පත් කරමු. සෑම පියවරක්ම, සෑම ලේඛනයක්ම සහ සෑම ගාස්තුවක්ම ඔබට වඩාත් පහසු භාෂාවෙන් අපි පහදා දෙමු.');
D('fact1','clear steps from first enquiry to departure','පළමු විමසුමේ සිට පිටත්වීම දක්වා පැහැදිලි පියවර');
D('fact2','typical intakes each year – March and September','වසරකට සාමාන්‍ය ඇතුළත්වීමේ වාර – මාර්තු සහ සැප්තැම්බර්');
D('fact3','languages of support – Sinhala and English','සහාය ලබාදෙන භාෂා – සිංහල සහ ඉංග්‍රීසි');
D('fact4','dedicated counsellor who owns your application','ඔබේ අයදුම්පත භාරව සිටින කැපවූ උපදේශකයා');

/* Services */
D('home.sv.h','Everything you need, in one place','ඔබට අවශ්‍ය සියල්ල, එකම තැනකින්'); D('home.sv.p','From your first question to your flight to Seoul, one team guides you.','ඔබේ පළමු ප්‍රශ්නයේ සිට සෝල් වෙත ගුවන් ගමන දක්වා එකම කණ්ඩායමක් ඔබට මඟ පෙන්වයි.');
D('s1','Initial consultation','පළමු උපදේශනය'); D('s1d','Discuss your goals, profile and options.','ඔබේ අරමුණු, පසුබිම සහ විකල්ප සාකච්ඡා කරමු.');
D('s2','University selection','විශ්වවිද්‍යාල තේරීම'); D('s2d','Shortlist programmes that fit your goals, intake and budget.','ඔබේ අරමුණු, ඇතුළත්වීමේ වාරය සහ අයවැයට ගැළපෙන පාඨමාලා තෝරමු.');
D('s3','Application support','අයදුම්පත් සහාය'); D('s3d','Prepare and submit complete, accurate applications.','සම්පූර්ණ, නිවැරදි අයදුම්පත් සූදානම් කර ඉදිරිපත් කරමු.');
D('s4','Visa guidance','වීසා මඟපෙන්වීම'); D('s4d','Document preparation and checklists for your visa application.','ඔබේ වීසා අයදුම්පත සඳහා ලේඛන සූදානම සහ පරීක්ෂා ලැයිස්තු.');
D('s5','Scholarship guidance','ශිෂ්‍යත්ව මඟපෙන්වීම'); D('s5d','Understand scholarship options and how to apply.','ශිෂ්‍යත්ව විකල්ප සහ අයදුම් කරන ආකාරය තේරුම් ගන්න.');
D('s6','Pre-departure support','පිටත්වීමට පෙර සහාය'); D('s6d','Briefings and practical preparation before you fly.','ගුවන් ගමනට පෙර දැනුවත් කිරීම් සහ ප්‍රායෝගික සූදානම.');
D('s1g','A clear picture of your options, costs and next steps.','ඔබේ විකල්ප, වියදම් සහ ඊළඟ පියවර පිළිබඳ පැහැදිලි චිත්‍රයක්.');
D('s2g','A shortlist with requirements and deadlines for each programme.','සෑම පාඨමාලාවකටම අවශ්‍යතා සහ අවසන් දින සහිත කෙටි ලැයිස්තුවක්.');
D('s3g','A reviewed, complete application pack and submission tracking.','සමාලෝචනය කළ සම්පූර්ණ අයදුම්පත් කට්ටලයක් සහ ඉදිරිපත් කිරීම් ලුහුබැඳීම.');
D('s4g','A visa checklist and organised documents ready for submission.','වීසා පරීක්ෂා ලැයිස්තුවක් සහ ඉදිරිපත් කිරීමට සූදානම් ලේඛන.');
D('s5g','Information on scholarship types, eligibility and timelines.','ශිෂ්‍යත්ව වර්ග, සුදුසුකම් සහ කාල සටහන් පිළිබඳ තොරතුරු.');
D('s6g','Pre-departure briefing, accommodation information and arrival support.','පිටත්වීමට පෙර දැනුවත් කිරීම, නවාතැන් තොරතුරු සහ පැමිණීමේ සහාය.');
D('svc.get','What you get','ඔබට ලැබෙන්නේ'); D('svc.more','Learn more','තව දැනගන්න');

/* Journey */
D('j.e','How it works','ක්‍රියාවලිය'); D('j.h','Your journey with Planet K','ප්ලැනට් කේ සමඟ ඔබේ ගමන');
D('j1','Enquiry & consultation','විමසුම සහ උපදේශනය'); D('j1d','Tell us about your goals. We listen first and explain your options.','ඔබේ අරමුණු අපට කියන්න. අපි මුලින්ම සවන් දී ඔබේ විකල්ප පහදා දෙමු.');
D('j2','Profile & eligibility','පසුබිම සහ සුදුසුකම්'); D('j2d','We review your results, language level and budget and discuss what is realistic.','ඔබේ ප්‍රතිඵල, භාෂා මට්ටම සහ අයවැය සමාලෝචනය කර යථාර්ථවාදී දේ සාකච්ඡා කරමු.');
D('j3','University shortlist','විශ්වවිද්‍යාල කෙටි ලැයිස්තුව'); D('j3d','Together we choose programmes and intakes that fit you.','ඔබට ගැළපෙන පාඨමාලා සහ ඇතුළත්වීමේ වාර අපි එකට තෝරමු.');
D('j4','Application & documents','අයදුම්පත සහ ලේඛන'); D('j4d','We prepare a checklist, review every document and submit complete applications.','පරීක්ෂා ලැයිස්තුවක් සකසා, සෑම ලේඛනයක්ම සමාලෝචනය කර සම්පූර්ණ අයදුම්පත් ඉදිරිපත් කරමු.');
D('j5','Admission follow-up','ඇතුළත් කර ගැනීමේ පසු විපරම'); D('j5d','We track responses, conditions and deadlines for you.','ප්‍රතිචාර, කොන්දේසි සහ අවසන් දින අපි ඔබ වෙනුවෙන් ලුහුබඳිමු.');
D('j6','Visa documentation','වීසා ලේඛන'); D('j6d','Checklists and document preparation for your visa application.','ඔබේ වීසා අයදුම්පත සඳහා පරීක්ෂා ලැයිස්තු සහ ලේඛන සූදානම.');
D('j7','Pre-departure','පිටත්වීමට පෙර'); D('j7d','Briefings, travel and accommodation guidance so you arrive prepared.','සූදානමින් පැමිණීමට දැනුවත් කිරීම්, ගමන් සහ නවාතැන් මඟපෙන්වීම.');
D('j.step','Step {n}','පියවර {n}');

/* Why Korea */
D('wk.e','Why South Korea','ඇයි දකුණු කොරියාව'); D('wk.h','A modern, welcoming place to learn and grow','ඉගෙනීමට සහ වර්ධනය වීමට නවීන, සුහදශීලී රටක්');
D('wk.p','Korea combines strong universities, modern cities and a rich culture. We help you understand the options and plan realistically.','ශක්තිමත් විශ්වවිද්‍යාල, නවීන නගර සහ පොහොසත් සංස්කෘතියක් කොරියාවේ ඇත. විකල්ප තේරුම් ගෙන යථාර්ථවාදීව සැලසුම් කිරීමට අපි උදව් කරමු.');
D('wk1','Programmes taught in Korean and in English','කොරියානු සහ ඉංග්‍රීසි භාෂාවලින් උගන්වන පාඨමාලා');
D('wk2','University language institutes as a first step','පළමු පියවර ලෙස විශ්වවිද්‍යාල භාෂා ආයතන');
D('wk3','Two main intakes every year','වසරකට ප්‍රධාන ඇතුළත්වීමේ වාර දෙකක්');
D('wk4','Scholarship options for eligible students','සුදුසු සිසුන් සඳහා ශිෂ්‍යත්ව අවස්ථා');
D('wk.spin','STUDY IN KOREA • PLANET K • ','කොරියාවේ අධ්‍යාපනය • ප්ලැනට් කේ • ');

/* Universities */
D('home.u.h','Explore universities in Korea','කොරියාවේ විශ්වවිද්‍යාල ගවේෂණය කරන්න');
D('sample.note','Founding year, type and location are public information from each university. Programmes, fees and deadlines change every intake, so we confirm them with you before you apply.','Founding year, type and location are public information from each university. Programmes, fees and deadlines change every intake, so we confirm them with you before you apply.');
D('badge.sample','Sample · unverified','නියැදි · තහවුරු නොකළ');
D('uni.h','Universities in Korea','කොරියාවේ විශ්වවිද්‍යාල'); D('uni.p','Explore institutions, cities and programme levels. Requirements vary by institution and intake.','ආයතන, නගර සහ පාඨමාලා මට්ටම් ගවේෂණය කරන්න. අවශ්‍යතා ආයතනය සහ ඇතුළත්වීමේ වාරය අනුව වෙනස් වේ.');
D('uni.search','Search university or city…','විශ්වවිද්‍යාලය හෝ නගරය සොයන්න…'); D('uni.allc','All cities','සියලු නගර'); D('uni.alll','All levels','සියලු මට්ටම්');
D('lv.kl','Korean language','කොරියානු භාෂාව'); D('lv.ug','Undergraduate','උපාධි අපේක්ෂක'); D('lv.pg','Postgraduate','පශ්චාත් උපාධි'); D('lv.ns','Not sure yet','තවම විශ්වාස නැත');
D('uni.found','{n} universities','විශ්වවිද්‍යාල {n}ක්'); D('uni.none','No universities match your search.','ඔබේ සෙවුමට ගැළපෙන විශ්වවිද්‍යාල නැත.');
D('uni.loc','Location','ස්ථානය'); D('uni.lev','Programme levels','පාඨමාලා මට්ටම්'); D('uni.fld','Fields (examples)','ක්ෂේත්‍ර (උදාහරණ)'); D('uni.lang','Teaching language','ඉගැන්වීමේ භාෂාව'); D('uni.int','Typical intakes','සාමාන්‍ය ඇතුළත්වීමේ වාර');
D('uni.ask','Ask about this university','මෙම විශ්වවිද්‍යාලය ගැන විමසන්න'); D('uni.warn','Requirements, fees and deadlines are confirmed individually before you decide.','අවශ්‍යතා, ගාස්තු සහ අවසන් දින ඔබ තීරණය කිරීමට පෙර වෙන වෙනම තහවුරු කෙරේ.');
D('uni.view','View details','විස්තර බලන්න'); D('mar','March','මාර්තු'); D('sep','September','සැප්තැම්බර්');
D('l.Korean','Korean','කොරියානු'); D('l.English','English','ඉංග්‍රීසි');

/* FAQ, CTA */
D('faq.e','Questions','ප්‍රශ්න'); D('faq.h','Common questions','නිතර අසන ප්‍රශ්න'); D('faq.p','Can\'t find your answer? Message a counsellor and we will reply.','ඔබේ පිළිතුර හමු නොවූයේද? උපදේශකයෙකුට පණිවිඩයක් එවන්න, අපි පිළිතුරු දෙන්නෙමු.');
D('q1','Do you guarantee admission or a visa?','ඔබ ඇතුළත් කර ගැනීම හෝ වීසා සහතික කරනවාද?');
D('a1','No. Universities decide admission and immigration authorities decide visas. We help you prepare a complete, accurate application and understand the process.','නැත. ඇතුළත් කර ගැනීම විශ්වවිද්‍යාලද, වීසා ආගමන බලධාරීන්ද තීරණය කරයි. සම්පූර්ණ, නිවැරදි අයදුම්පතක් සූදානම් කිරීමට සහ ක්‍රියාවලිය තේරුම් ගැනීමට අපි උදව් කරමු.');
D('q2','Which language tests do I need?','මට අවශ්‍ය භාෂා පරීක්ෂණ මොනවාද?');
D('a2','Requirements vary by university and programme. Many ask for TOPIK (Korean) or IELTS / TOEFL (English). We confirm the exact requirement for each shortlist.','අවශ්‍යතා විශ්වවිද්‍යාලය සහ පාඨමාලාව අනුව වෙනස් වේ. බොහෝ ඒවාට කොරියානු භාෂා ප්‍රවීණතා පරීක්ෂණය හෝ ඉංග්‍රීසි භාෂා ප්‍රවීණතා පරීක්ෂණයක් අවශ්‍ය වේ. ඔබේ ලැයිස්තුවේ සෑම එකකටම නිවැරදි අවශ්‍යතාව අපි තහවුරු කරමු.');
D('q3','When are the intakes?','ඇතුළත්වීමේ වාර පවතින්නේ කවදාද?');
D('a3','Korean universities commonly admit in March (spring) and September (autumn). Deadlines differ, so confirm before planning.','කොරියානු විශ්වවිද්‍යාල සාමාන්‍යයෙන් මාර්තු (වසන්තය) සහ සැප්තැම්බර් (සරත් සමය) මාසවල සිසුන් ඇතුළත් කරගනී. අවසන් දින වෙනස් බැවින් සැලසුම් කිරීමට පෙර තහවුරු කරගන්න.');
D('q4','Can my parents follow my progress?','මගේ දෙමාපියන්ට මගේ ප්‍රගතිය බලාගත හැකිද?');
D('a4','Yes, with your permission. You can share limited access with a parent or sponsor from your student account.','ඔව්, ඔබේ අවසරය ඇතිව. ඔබේ සිසු ගිණුමෙන් දෙමාපියෙකුට හෝ අනුග්‍රාහකයෙකුට සීමිත ප්‍රවේශයක් ලබාදිය හැක.');
D('q5','How much does it cost?','මේ සඳහා කොපමණ වැය වේද?');
D('a5','Fees depend on the service plan and destination. We explain every fee in writing before you register.','ගාස්තු සේවා සැලැස්ම සහ ගමනාන්තය අනුව වෙනස් වේ. ලියාපදිංචියට පෙර සෑම ගාස්තුවක්ම ලිඛිතව පැහැදිලි කරමු.');
D('cta.h','Ready to start?|Talk to a counsellor.','ආරම්භ කිරීමට සූදානම්ද?|උපදේශකයෙකු සමඟ කතා කරන්න.');
D('cta.p','Your first consultation is free. No pressure, and no promises we cannot keep.','ඔබේ පළමු උපදේශනය නොමිලේ. කිසිදු බලපෑමක් නැත, ඉටු කළ නොහැකි පොරොන්දු ද නැත.');

/* About */
D('about.h','About Planet K Education','ප්ලැනට් කේ ගැන');
D('about.p','An education consultancy helping Sri Lankan students and families explore and pursue higher education in South Korea.','ශ්‍රී ලාංකික සිසුන්ට සහ පවුල්වලට දකුණු කොරියාවේ උසස් අධ්‍යාපනය ගවේෂණය කර ලබාගැනීමට සහාය දෙන අධ්‍යාපන උපදේශන ආයතනයකි.');
D('mission','Our mission','අපගේ මෙහෙවර'); D('missiond','Make studying in Korea understandable, accessible and well-prepared for every student we serve.','අප සේවය කරන සෑම සිසුවෙකුටම කොරියාවේ අධ්‍යාපනය තේරුම් ගත හැකි, ළඟාකරගත හැකි සහ හොඳින් සූදානම් වූ ගමනක් බවට පත් කිරීම.');
D('vision','Our vision','අපගේ දැක්ම'); D('visiond','A trusted bridge between Sri Lankan students and Korean education.','ශ්‍රී ලාංකික සිසුන් සහ කොරියානු අධ්‍යාපනය අතර විශ්වාසදායක පාලමක් වීම.');
D('values','Our values','අපගේ වටිනාකම්');
D('v1','Honesty','අවංකභාවය'); D('v1d','We never promise outcomes we cannot control.','අපට පාලනය කළ නොහැකි ප්‍රතිඵල අපි කිසිදා පොරොන්දු නොවෙමු.');
D('v2','Clarity','පැහැදිලිභාවය'); D('v2d','Every step and fee explained in writing.','සෑම පියවරක්ම සහ ගාස්තුවක්ම ලිඛිතව පැහැදිලි කෙරේ.');
D('v3','Care','සැලකිල්ල'); D('v3d','We support families as well as students.','සිසුන්ට මෙන්ම පවුල්වලටද අපි සහාය දෙමු.');
D('v4','Accountability','වගවීම'); D('v4d','One counsellor owns your application end to end.','එක් උපදේශකයෙකු ඔබේ අයදුම්පත මුල සිට අග දක්වා භාරව සිටී.');
D('draft','Draft text – to be replaced with Planet K approved wording.','කෙටුම්පත් පෙළකි. ප්ලැනට් කේ අනුමත පෙළ සමඟ ප්‍රතිස්ථාපනය කෙරේ.');

/* Services page */
D('svc.h','Our services','අපගේ සේවා'); D('svc.p','Support for every stage of your journey – explained clearly, delivered carefully.','ඔබේ ගමනේ සෑම අදියරකටම සහාය. පැහැදිලිව පහදා, ප්‍රවේශමෙන් ලබාදේ.');
D('svc.no','We never guarantee admission, scholarships or visa approval.','ඇතුළත් කර ගැනීම, ශිෂ්‍යත්ව හෝ වීසා අනුමැතිය අපි කිසිවිටක සහතික නොකරමු.');

/* Courses */
D('crs.h','Courses & Scholarships','පාඨමාලා සහ ශිෂ්‍යත්ව'); D('crs.p','Understand programme levels, language requirements and how scholarships work.','පාඨමාලා මට්ටම්, භාෂා අවශ්‍යතා සහ ශිෂ්‍යත්ව ක්‍රියා කරන ආකාරය තේරුම් ගන්න.');
D('t.kl','Korean language','කොරියානු භාෂාව'); D('t.ug','Undergraduate','උපාධි අපේක්ෂක'); D('t.pg','Postgraduate','පශ්චාත් උපාධි'); D('t.sc','Scholarships','ශිෂ්‍යත්ව');
D('t.kld','Intensive Korean courses at university language institutes – a common first step toward degree study. Korean test preparation can start in Sri Lanka.','විශ්වවිද්‍යාල භාෂා ආයතනවල දැඩි කොරියානු භාෂා පාඨමාලා, උපාධි අධ්‍යාපනය සඳහා සුලභ පළමු පියවරකි. කොරියානු භාෂා පරීක්ෂණයට සූදානම ශ්‍රී ලංකාවේදීම ආරම්භ කළ හැක.');
D('t.ugd','Bachelor\'s programmes across engineering, business, humanities and more. Requirements and language of instruction vary.','ඉංජිනේරු, ව්‍යාපාර, මානවශාස්ත්‍ර ඇතුළු විෂයයන් රැසක උපාධි පාඨමාලා. අවශ්‍යතා සහ ඉගැන්වීමේ භාෂාව වෙනස් වේ.');
D('t.pgd','Master\'s and doctoral programmes. Many require a strong academic record and English or Korean proficiency.','ශාස්ත්‍රපති සහ ආචාර්ය උපාධි වැඩසටහන්. බොහොමයකට ශක්තිමත් අධ්‍යයන වාර්තාවක් සහ ඉංග්‍රීසි හෝ කොරියානු භාෂා ප්‍රවීණතාවක් අවශ්‍ය වේ.');
D('t.scd','Scholarships may be offered by universities and governments. Eligibility, language scores and deadlines differ – we confirm them for each student.','විශ්වවිද්‍යාල සහ රජයන් මගින් ශිෂ්‍යත්ව පිරිනැමිය හැක. සුදුසුකම්, භාෂා ලකුණු සහ අවසන් දින වෙනස් වේ. සෑම සිසුවෙකුටම අපි ඒවා තහවුරු කරමු.');
D('x.topik','TOPIK (Korean test)','කොරියානු භාෂා පරීක්ෂණය'); D('x.ielts','IELTS / TOEFL (English test)','ඉංග්‍රීසි භාෂා පරීක්ෂණය');
D('tl.h','Typical application timeline','සාමාන්‍ය අයදුම් කාල සටහන'); D('tl.n','Indicative only. Always confirm each university\'s deadlines.','දළ මඟපෙන්වීමක් පමණි. සෑම විශ්වවිද්‍යාලයකම අවසන් දින තහවුරු කරගන්න.');
D('tl1','9–12 months before','මාස 9–12කට පෙර'); D('tl1d','Consult & shortlist','උපදේශනය සහ කෙටි ලැයිස්තුව');
D('tl2','6–8 months before','මාස 6–8කට පෙර'); D('tl2d','Documents & language tests','ලේඛන සහ භාෂා පරීක්ෂණ');
D('tl3','4–6 months before','මාස 4–6කට පෙර'); D('tl3d','Submit applications','අයදුම්පත් ඉදිරිපත් කිරීම');
D('tl4','2–4 months before','මාස 2–4කට පෙර'); D('tl4d','Admission & visa','ඇතුළත් කර ගැනීම සහ වීසා');
D('tl5','Final month','අවසන් මාසය'); D('tl5d','Pre-departure','පිටත්වීමට පෙර සූදානම');

/* Stories, leadership, locations */
D('st.h','Student success stories','සිසු සාර්ථක කථා'); D('st.p','Real stories appear here only with the student\'s written consent. We never guarantee outcomes.','සිසුවාගේ ලිඛිත කැමැත්ත ඇති සැබෑ කථා පමණක් මෙහි පළ කෙරේ. ප්‍රතිඵල අපි කිසිවිටක සහතික නොකරමු.');
D('st.ph','Placeholder','තාවකාලික'); D('st.t','Student story coming soon. This card shows the layout for an approved testimonial, photo and programme.','සිසු කථාව ඉක්මනින්. අනුමත අදහසක්, ඡායාරූපයක් සහ පාඨමාලාවක් සඳහා පිරිසැලසුම මෙම කාඩ්පතෙන් පෙන්වයි.');
D('st.n','Name & programme','නම සහ පාඨමාලාව'); D('st.share','Share your story','ඔබේ කථාව බෙදාගන්න');
D('ld.h','Leadership','නායකත්වය'); D('ld.p','Meet the people behind Planet K Education.','ප්ලැනට් කේ පිටුපස සිටින අය හඳුනාගන්න.');
D('ld.t','Director profile coming soon','අධ්‍යක්ෂවරයාගේ පැතිකඩ ඉක්මනින්'); D('ld.d','Name, biography, professional photograph and welcome message will be added once approved.','නම, චරිතාපදානය, වෘත්තීය ඡායාරූපය සහ පිළිගැනීමේ පණිවිඩය අනුමත වූ පසු එක් කෙරේ.'); D('ld.photo','Approved portrait','අනුමත ඡායාරූපය');
D('loc.h','Our locations','අපගේ කාර්යාල'); D('loc.p','Visit us in Sri Lanka or connect with our team in Korea.','ශ්‍රී ලංකාවේදී අප හමුවන්න, නැතහොත් කොරියාවේ අපගේ කණ්ඩායම සම්බන්ධ කරගන්න.');
D('loc.sl','Sri Lanka office','ශ්‍රී ලංකා කාර්යාලය'); D('loc.kr','Korea office','කොරියා කාර්යාලය'); D('loc.tbc','Address to be confirmed','ලිපිනය තහවුරු කළ යුතුයි'); D('loc.tbc2','Contact number to be confirmed','දුරකථන අංකය තහවුරු කළ යුතුයි'); D('loc.hrs','Opening hours to be confirmed','විවෘත වේලාවන් තහවුරු කළ යුතුයි'); D('loc.map','Map appears once the address is verified','ලිපිනය තහවුරු වූ පසු සිතියම දිස්වේ');

/* Contact */
D('ct.h','Talk to us','අප සමඟ කතා කරන්න'); D('ct.p','Send an enquiry and a counsellor will contact you. For the fastest reply, message us on WhatsApp.','විමසුමක් එවන්න, උපදේශකයෙකු ඔබව අමතයි. ඉක්මන්ම පිළිතුර සඳහා වට්ස්ඇප් පණිවිඩයක් එවන්න.');
D('f.name','Full name','සම්පූර්ණ නම'); D('f.phone','Phone / WhatsApp number','දුරකථන / වට්ස්ඇප් අංකය'); D('f.pref','Preferred contact','කැමති සම්බන්ධතා ක්‍රමය');
D('f.prefp','Phone call','දුරකථන ඇමතුම'); D('f.prefe','Email','විද්‍යුත් තැපෑල');
D('f.intake','Intended intake','බලාපොරොත්තු වන ඇතුළත්වීමේ වාරය'); D('f.level','Study level','අධ්‍යාපන මට්ටම'); D('f.msg','Message (optional)','පණිවිඩය (අත්‍යවශ්‍ය නොවේ)'); D('f.sel','Select…','තෝරන්න…');
D('int.m27','March 2027','2027 මාර්තු'); D('int.s27','September 2027','2027 සැප්තැම්බර්'); D('int.m28','March 2028','2028 මාර්තු');
D('f.consent','I agree to Planet K Education contacting me about my enquiry and storing my details as described in the Privacy Notice.','මගේ විමසුම සම්බන්ධයෙන් ප්ලැනට් කේ ආයතනය මා අමතන්නටත්, රහස්‍යතා දැන්වීමේ සඳහන් පරිදි මගේ තොරතුරු ගබඩා කරන්නටත් මම එකඟ වෙමි.');
D('f.send','Send enquiry','විමසුම යවන්න'); D('f.req','This field is required','මෙම ක්ෂේත්‍රය අවශ්‍යයි'); D('f.badphone','Enter a valid phone number','වලංගු දුරකථන අංකයක් ඇතුළත් කරන්න'); D('f.badconsent','Consent is required to send your enquiry','විමසුම යැවීමට ඔබේ කැමැත්ත අවශ්‍යයි');
D('f.ok','Thank you! Your enquiry is received.','ස්තූතියි! ඔබේ විමසුම ලැබුණා.'); D('f.ref','Reference','යොමු අංකය'); D('f.okp','A counsellor will contact you. Our target is within 30 minutes during business hours.','උපදේශකයෙකු ඔබව අමතයි. අපගේ ඉලක්කය කාර්යාල වේලාවන් තුළ මිනිත්තු 30ක් ඇතුළතයි.');
D('f.another','Send another enquiry','තවත් විමසුමක් යවන්න'); D('f.demo','Prototype: this form does not send data.','මූලාකෘතියකි: මෙම පෝරමය දත්ත යවන්නේ නැත.');
D('f.src','Campaign source captured','ප්‍රචාරක මූලාශ්‍රය සටහන් විය');
D('ci.wa','Chat on WhatsApp','වට්ස්ඇප් හරහා කතා කරන්න'); D('ci.fbn','Planet K on Facebook','ෆේස්බුක් හි ප්ලැනට් කේ'); D('ci.fb','Follow us for updates','යාවත්කාලීන තොරතුරු සඳහා අප අනුගමනය කරන්න'); D('ci.em','Email (being set up)','විද්‍යුත් තැපෑල (සකසමින් පවතී)'); D('ci.priv','We use your details only to respond to your enquiry. See our Privacy Notice.','ඔබේ තොරතුරු භාවිතා කරන්නේ ඔබේ විමසුමට පිළිතුරු දීමට පමණි. රහස්‍යතා දැන්වීම බලන්න.');

/* Footer */
D('ft.big','Study in Korea','කොරියාවේ අධ්‍යාපනය');
D('ft.d','Education consultancy guiding Sri Lankan students to study in South Korea.','ශ්‍රී ලාංකික සිසුන්ට දකුණු කොරියාවේ අධ්‍යාපනය සඳහා මඟ පෙන්වන අධ්‍යාපන උපදේශන ආයතනය.');
D('ft.q','Explore','ගවේෂණය'); D('ft.a','Company','ආයතනය'); D('ft.c','Get in touch','සම්බන්ධ වන්න');
D('ft.priv','Privacy Policy','රහස්‍යතා ප්‍රතිපත්තිය'); D('ft.terms','Terms of Service','සේවා කොන්දේසි'); D('ft.rights','© 2026 Planet K Education. All rights reserved.','© 2026 ප්ලැනට් කේ අධ්‍යාපන ආයතනය. සියලු හිමිකම් ඇවිරිණි.');
D('ft.tbc','Office address & hours to be confirmed','කාර්යාල ලිපිනය සහ වේලාවන් තහවුරු කළ යුතුයි');

/* Prototype switcher (prototype only, not part of the real site) */
D('pr.btn','Prototype','මූලාකෘතිය'); D('pr.v','Design baseline v1.0','සැලසුම් පදනම 1.0');
D('pr.1','Public website','පොදු වෙබ් අඩවිය'); D('pr.1d','Visitor-facing site','අමුත්තන් සඳහා');
D('pr.2','Staff console','කාර්ය මණ්ඩල පද්ධතිය'); D('pr.2d','Leads, cases, finance','විමසුම්, ගොනු, මූල්‍ය');
D('pr.3','Student portal','සිසු ද්වාරය'); D('pr.3d','Mobile-first student view','ජංගම දුරකථන සඳහා සිසු දසුන');
D('pr.4','Design system','සැලසුම් පද්ධතිය'); D('pr.4d','Tokens & components','වර්ණ සහ සංරචක');
D('pr.5','Launch timeline','දියත් කිරීමේ කාල සටහන'); D('pr.5d','14 Dec – 1 Jan','දෙසැ. 14 – ජන. 1');

/* Intro boarding pass */
D('pass.t','Boarding pass','Boarding pass'); D('pass.from','From','From'); D('pass.to','To','To');
D('pass.cmb','Colombo','Colombo'); D('pass.icn','Seoul','Seoul');
D('pass.who','Passenger','Passenger'); D('pass.you','Future student','Future student');
D('pass.l1','Steps','Steps'); D('pass.l2','Intakes','Intakes'); D('pass.l3','Languages','Languages'); D('pass.l4','Counsellor','Counsellor');
D('pass.stub','Your journey starts here','Your journey starts here');
/* Journey + universities (stage 1, English) */
D('j.hint','Scroll, or tap a stop on the route','Scroll, or tap a stop on the route');
D('j.prev','Previous step','Previous step'); D('j.next','Next step','Next step');
D('home.u.p','A few well-known universities across Korea. Pick a city to see who is there.','A few well-known universities across Korea. Pick a city to see who is there.');
D('cta.allunis','All universities','All universities'); D('uni.all','All','All');
D('uni.est','Est.','Est.'); D('uni.type','Type','Type'); D('uni.campus','Campus','Campus'); D('uni.web','Official website','Official website');
D('uni.kli','Korean language institute','Korean language institute'); D('uni.known','Known for','Known for');
D('ut.National','National','National'); D('ut.Private','Private','Private'); D('ut.Research','National research','National research');
/* Contact extras */
D('f.topics','I want to ask about','I want to ask about');
D('tp1','Korean language course','Korean language course'); D('tp2','A degree','A degree'); D('tp3','Scholarships','Scholarships'); D('tp4','Costs','Costs'); D('tp5','Visa documents','Visa documents');
D('fp.n','{n} of {t} done','{n} of {t} done'); D('fp.ok','Ready to send','Ready to send');
D('f.wa','Also send on WhatsApp','Also send on WhatsApp');

/* ===== Real content from the Planet K company profile (Dec 2026). English only; overrides the drafts above. ===== */
const R = (k, en) => { E[k] = en; S[k] = en; };
R('about.p','A reputed Korean student agency guiding Sri Lankan students toward quality higher education in South Korea. We specialise in university placements, Korean language programmes and complete student visa assistance.');
R('missiond','To provide reliable guidance, ethical counselling and end-to-end support that ensures student success, from application to graduation.');
R('visiond','To become Sri Lanka\u2019s leading gateway for students aspiring to study in South Korea.');
R('ft.d','A Korean student agency guiding Sri Lankan students to study in South Korea. Branches in Panadura, Matara and Ulsan.');
R('ft.tbc','Head branch: No. 571, Galle Road, Panadura');
/* Services (8, as in the profile) */
R('s1','Free student consultation'); R('s1d','Talk through your goals, qualifications and options with a counsellor, free of charge.'); R('s1g','A clear picture of your options, costs and next steps.');
R('s2','University & programme selection'); R('s2d','Choose the right partner university and programme for your goals, results and budget.'); R('s2g','A shortlist with requirements and intake dates for each programme.');
R('s3','Application processing'); R('s3d','We prepare, check and submit your university application.'); R('s3g','A complete application pack, submitted and tracked to the result.');
R('s4','Korean student visa assistance'); R('s4d','Step-by-step help with your D-2 or D-4 student visa application.'); R('s4g','A visa checklist and organised documents ready for submission.');
R('s5','Scholarship guidance'); R('s5d','Find the scholarships you qualify for and apply on time.'); R('s5g','Scholarship options, language-score targets and deadlines.');
R('s7','Document preparation'); R('s7d','Certificates, translations, bank statements and every document your file needs.'); R('s7g','A complete, correctly ordered document file.');
R('s6','Pre-departure briefing'); R('s6d','Practical briefing on travel, arrival, rules and student life in Korea.'); R('s6g','A pre-departure session and arrival checklist.');
R('s8','Accommodation support'); R('s8d','Help arranging a dormitory or housing before you arrive.'); R('s8g','Accommodation arranged and confirmed before you fly.');
/* Boarding-pass facts */
R('pass.l1','Partner universities'); R('fact1','universities across Korea, from Seoul to Busan');
R('pass.l2','Visa approvals'); R('fact2','student visas approved for the March 2026 intake');
R('pass.l3','Intakes'); R('fact3','intakes a year – March and September');
R('pass.l4','Branches'); R('fact4','branches – Panadura, Matara and Ulsan (Korea)');
/* Universities */
R('home.u.h','Our partner universities'); R('home.u.p','Planet K works with 10+ universities across South Korea. Pick a city to see who is there.');
R('uni.h','Partner universities'); R('uni.p','Universities Planet K works with, with the courses currently available through us.');
R('uni.ug',"Bachelor's degrees"); R('uni.pg',"Master's degrees"); R('uni.d4','D-4 Korean Language Training Program');
R('uni.req','Requirements'); R('uni.rug',"Pass the A/Ls, and IELTS 5.5 or TOPIK 3"); R('uni.rpg',"Bachelor's degree, and IELTS 5.5 or TOPIK 3"); R('uni.rd4','Studied up to A/Ls');
R('uni.asknow','Ask us about the programmes currently available at this university.');
R('uni.sch','Scholarships'); R('uni.dorm','Dormitory');
R('uni.schd',"Bachelor's: 100% for the first semester with IELTS 6.5 or above, 50% with IELTS 6.0. Master's: 30–50% for the 1st–2nd semesters (higher rate for students who meet the language criteria).");
R('uni.dormd','1,142,000 – 1,488,500 KRW per semester (4 months), including 100 meals and deposit. Subject to change.');
R('uni.fall','Fall intake dates');
R('uni.falld','Round 1: apply Feb–Mar, interview Apr, tuition May. Round 2: apply Apr–May, interview Jun, tuition Jul. Semester starts in September.');
R('uni.partner','Partner');
/* Courses */
R('t.kld','The D-4 Korean Language Training Program at partner universities such as BUFS, Ansan and Dongshin – a common first step toward a degree. Requirement: studied up to A/Ls.');
R('t.ugd',"Bachelor's degrees in business, hospitality, IT, engineering and more. Usually requires passing the A/Ls and IELTS 5.5 or TOPIK 3.");
R('t.pgd',"Master's degrees in business, IT, engineering, education and more. Usually requires a Bachelor's degree and IELTS 5.5 or TOPIK 3.");
R('t.scd',"Partner universities offer tuition scholarships. For example, Dong-Eui University offers up to 100% for the first semester of a Bachelor's degree with IELTS 6.5 or above.");
R('x.topik','TOPIK 3 (Korean)'); R('x.ielts','IELTS 5.5 (English)');
R('tl.h','Example: September (fall) intake timeline');
R('tl1','February – March'); R('tl1d','Round 1: application & documents');
R('tl2','April'); R('tl2d','Interview');
R('tl3','May'); R('tl3d','Tuition fee payment');
R('tl4','April – July'); R('tl4d','Round 2: apply, interview, pay');
R('tl5','September'); R('tl5d','Semester starts in Korea');
/* FAQ */
R('a2',"Most partner degree programmes ask for IELTS 5.5 or TOPIK level 3. The D-4 Korean language programme only requires that you studied up to A/Ls.");
R('a3','Partner universities take students in March (spring) and September (fall). For a September start, applications usually open in February.');
/* Stories */
R('st.h','Student success stories'); R('st.p','Helping Sri Lankan students reach Korea since 2020.');
R('st.r1','Student visas approved'); R('st.r1d','September 2025 intake'); R('st.r2d','March 2026 intake');
R('st.since','Since 2020'); R('st.more','Student stories will be added here with each student\u2019s written consent.');
/* Leadership */
R('ld.p','Meet the person who leads Planet K Education.');
R('ld.role','Director'); R('ld.t','Mrs. Nishari Vidanapathirana');
R('ld.q','I believe education is the passport that turns dreams into global realities.');
R('ld.edu','Qualifications');
R('ld.e1','Ph.D. (Reading)'); R('ld.e2','Master of Science in Global Business Administration – Kyungsung University, Korea');
R('ld.e3','Bachelor of Information & Communication Technology – University of Colombo School of Computing');
/* Locations */
R('loc.p','Visit our branches in Sri Lanka, or our head branch in Korea.');
R('loc.hb','Head branch'); R('loc.2b','2nd branch'); R('loc.kb','Head branch · Korea');
R('loc.pan','Panadura'); R('loc.mat','Matara'); R('loc.uls','Ulsan, South Korea');
R('loc.pana','No. 571, Galle Road, Panadura'); R('loc.mata','No. 23/2/1, Sri Rathnapala Mawatha, Nupe, Matara'); R('loc.ulsa','Ulsan, South Korea');
R('loc.dir','Get directions'); R('loc.ph','Inside our offices');
/* Contact */
R('ci.call','Call us'); R('ci.calls','071 153 8677 · 071 335 8677 · 077 853 8677'); R('ci.kr','Korea office'); R('ci.krs','Ulsan, South Korea');
PK.addDict(E, S);

/* Sinhala data for the sample university list */
PK.uniSi = {
  names:{'Seoul National University':'සෝල් ජාතික විශ්වවිද්‍යාලය','Yonsei University':'යොන්සේ විශ්වවිද්‍යාලය','Korea University':'කොරියා විශ්වවිද්‍යාලය','KAIST':'කොරියා උසස් විද්‍යා හා තාක්ෂණ ආයතනය','Hanyang University':'හන්යං විශ්වවිද්‍යාලය','Sungkyunkwan University':'සුංක්යුන්ක්වාන් විශ්වවිද්‍යාලය','Pusan National University':'පුසාන් ජාතික විශ්වවිද්‍යාලය','Kyung Hee University':'ක්යුං හී විශ්වවිද්‍යාලය','Inha University':'ඉන්හා විශ්වවිද්‍යාලය'},
  cities:{Seoul:'සෝල්',Daejeon:'දේජොන්',Busan:'බුසාන්',Incheon:'ඉන්චියොන්'},
  fields:{'Engineering':'ඉංජිනේරු','Natural sciences':'ස්වභාවික විද්‍යා','Humanities':'මානවශාස්ත්‍ර','Business':'ව්‍යාපාර','Social sciences':'සමාජ විද්‍යා','Law':'නීතිය','Computer science':'පරිගණක විද්‍යාව','Architecture':'ගෘහ නිර්මාණ ශිල්පය','Education':'අධ්‍යාපනය','Hospitality':'ආගන්තුක සත්කාර','Logistics':'සැපයුම් කළමනාකරණය'}
};
})();
