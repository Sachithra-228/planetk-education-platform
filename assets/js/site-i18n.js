/* Public website dictionary – English + Sinhala. Sinhala copy is a working draft: have a native reviewer approve before launch. */
(function(){
const E = {}, S = {}; const D = (k,en,si) => { E[k]=en; S[k]=si; };

D('nav.home','Home','මුල් පිටුව'); D('nav.about','About Us','අප ගැන'); D('nav.services','Services','සේවා');
D('nav.unis','Study in Korea','කොරියාවේ අධ්‍යයනය'); D('nav.courses','Courses & Scholarships','පාඨමාලා සහ ශිෂ්‍යත්ව');
D('nav.stories','Success Stories','සාර්ථක කථා'); D('nav.contact','Contact Us','අප අමතන්න');
D('nav.leadership','Leadership','නායකත්වය'); D('nav.locations','Locations','අපගේ කාර්යාල');
D('cta.consult','Free consultation','නොමිලේ උපදේශනය'); D('cta.wa','WhatsApp','WhatsApp'); D('cta.login','Student login','සිසු පිවිසුම');
D('cta.apply','Apply now','අයදුම් කරන්න'); D('cta.learn','Learn more','තව දැනගන්න'); D('cta.explore','Explore universities','විශ්වවිද්‍යාල බලන්න');

D('hero.eyebrow','Sri Lanka → South Korea','ශ්‍රී ලංකාව → දකුණු කොරියාව');
D('hero.h1','Your path to studying in <em>South Korea</em>, guided step by step','<em>දකුණු කොරියාවේ</em> අධ්‍යයනය සඳහා ඔබේ මග, පියවරෙන් පියවර');
D('hero.sub','Planet K Education supports Sri Lankan students and families with university selection, applications, documents and visa preparation – clearly, honestly and in your language.','Planet K Education ශ්‍රී ලාංකික සිසුන්ට සහ දෙමාපියන්ට විශ්වවිද්‍යාල තේරීම, අයදුම්පත්, ලේඛන සහ වීසා සූදානම සඳහා පැහැදිලිව, අවංකව, ඔබේ භාෂාවෙන් සහාය දෙයි.');
D('hero.slogan.en','Turn your educational dreams into a global future.','ඔබේ අධ්‍යාපන සිහින ගෝලීය අනාගතයක් බවට පත් කරගන්න.');
D('hero.note','We guide and prepare your application. Admission and visa decisions are made by universities and immigration authorities – nobody can guarantee them.','අපි ඔබේ අයදුම්පත සඳහා මඟ පෙන්වා සූදානම් කරමු. ඇතුළත් කර ගැනීම් සහ වීසා තීරණ ගන්නේ විශ්වවිද්‍යාල සහ ආගමන බලධාරීන් විසිනි. ඒවා කිසිවෙකුට සහතික කළ නොහැක.');
D('hero.c1','Your journey','ඔබේ ගමන'); D('hero.c1b','Step 3 of 7 · University shortlist','පියවර 7න් 3 · විශ්වවිද්‍යාල ලැයිස්තුව');
D('hero.c2','Typical intakes','සාමාන්‍ය intake'); D('hero.c2b','March & September','මාර්තු සහ සැප්තැම්බර්');
D('hero.c3','Documents','ලේඛන'); D('hero.c3b','8 of 10 reviewed','10න් 8ක් සමාලෝචනය කර ඇත');
D('hero.c4','Language support','භාෂා සහාය'); D('hero.c4b','English · සිංහල','English · සිංහල');
D('hero.big','Seoul, Busan, Daejeon & more','සෝල්, බුසාන්, දේජොන් සහ තවත්'); D('hero.ill','Illustrative','නිදර්ශන');
D('trust1','Transparent process','විනිවිද පෙනෙන ක්‍රියාවලිය'); D('trust1d','Every step and fee explained in writing.','සෑම පියවරක්ම සහ ගාස්තුවක්ම ලිඛිතව පැහැදිලි කෙරේ.');
D('trust2','Verified information','තහවුරු කළ තොරතුරු'); D('trust2d','University details are checked and dated.','විශ්වවිද්‍යාල තොරතුරු පරීක්ෂා කර දිනයක් සමඟ ඇත.');
D('trust3','Bilingual support','ද්විභාෂා සහාය'); D('trust3d','English and Sinhala, from first call to arrival.','පළමු ඇමතුමේ සිට පැමිණීම දක්වා English සහ සිංහල.');
D('trust4','Guidance at every step','සෑම පියවරකම මඟපෙන්වීම'); D('trust4d','One counsellor owns your case end to end.','එක් උපදේශකයෙකු ඔබේ case එක මුල සිට අග දක්වා භාරව සිටී.');

D('home.sv.h','Everything you need, in one place','ඔබට අවශ්‍ය සියල්ල, එක තැනකින්'); D('home.sv.p','From your first question to your flight to Seoul.','ඔබේ පළමු ප්‍රශ්නයේ සිට සෝල් වෙත ගුවන් ගමන දක්වා.');
D('s1','Initial consultation','පළමු උපදේශනය'); D('s1d','Discuss your goals, profile and options.','ඔබේ අරමුණු, පැතිකඩ සහ විකල්ප සාකච්ඡා කරමු.');
D('s2','University selection','විශ්වවිද්‍යාල තේරීම'); D('s2d','Shortlist programmes that fit your goals, intake and budget.','ඔබේ අරමුණු, intake සහ අයවැයට ගැළපෙන පාඨමාලා තෝරමු.');
D('s3','Application support','අයදුම්පත් සහාය'); D('s3d','Prepare and submit complete, accurate applications.','සම්පූර්ණ, නිවැරදි අයදුම්පත් සූදානම් කර ඉදිරිපත් කරමු.');
D('s4','Visa guidance','වීසා මඟපෙන්වීම'); D('s4d','Document preparation and checklists for your visa application.','ඔබේ වීසා අයදුම්පත සඳහා ලේඛන සූදානම සහ checklist.');
D('s5','Scholarship guidance','ශිෂ්‍යත්ව මඟපෙන්වීම'); D('s5d','Understand scholarship options and how to apply.','ශිෂ්‍යත්ව විකල්ප සහ අයදුම් කරන ආකාරය තේරුම් ගන්න.');
D('s6','Pre-departure support','පිටත්වීමට පෙර සහාය'); D('s6d','Briefings and practical preparation before you fly.','ගුවන් ගමනට පෙර අවවාද සහ ප්‍රායෝගික සූදානම.');
D('s1g','A clear picture of your options, costs and next steps.','ඔබේ විකල්ප, වියදම් සහ ඊළඟ පියවර පිළිබඳ පැහැදිලි චිත්‍රයක්.');
D('s2g','A shortlist with requirements and deadlines for each programme.','සෑම පාඨමාලාවකටම අවශ්‍යතා සහ අවසන් දින සහිත ලැයිස්තුවක්.');
D('s3g','A reviewed, complete application pack and submission tracking.','සමාලෝචනය කළ සම්පූර්ණ අයදුම්පත් පැකේජයක් සහ ඉදිරිපත් කිරීම් ලුහුබැඳීම.');
D('s4g','A visa checklist and organised documents ready for submission.','වීසා checklist එකක් සහ ඉදිරිපත් කිරීමට සූදානම් ලේඛන.');
D('s5g','Information on scholarship types, eligibility and timelines.','ශිෂ්‍යත්ව වර්ග, සුදුසුකම් සහ කාල සටහන් පිළිබඳ තොරතුරු.');
D('s6g','Pre-departure briefing, accommodation information and arrival support.','පිටත්වීමට පෙර අවවාද, නවාතැන් තොරතුරු සහ පැමිණීමේ සහාය.');

D('j.h','Your journey with Planet K','Planet K සමඟ ඔබේ ගමන'); D('j.p','Seven clear steps. Select a step to see what happens.','පැහැදිලි පියවර හතක්. එක් පියවරක් තෝරා කුමක් සිදුවේදැයි බලන්න.');
D('j1','Enquiry & consultation','විමසුම සහ උපදේශනය'); D('j1d','Tell us about your goals. We listen first and explain your options.','ඔබේ අරමුණු අපට කියන්න. අපි මුලින් ඇසුරු කර ඔබේ විකල්ප පහදා දෙමු.');
D('j2','Profile & eligibility','පැතිකඩ සහ සුදුසුකම්'); D('j2d','We review your results, language level and budget and discuss what is realistic.','ඔබේ ප්‍රතිඵල, භාෂා මට්ටම සහ අයවැය සමාලෝචනය කර යථාර්ථවාදී දේ සාකච්ඡා කරමු.');
D('j3','University shortlist','විශ්වවිද්‍යාල ලැයිස්තුව'); D('j3d','Together we choose programmes and intakes that fit you.','ඔබට ගැළපෙන පාඨමාලා සහ intake අපි එකට තෝරමු.');
D('j4','Application & documents','අයදුම්පත සහ ලේඛන'); D('j4d','We prepare a checklist, review every document and submit complete applications.','checklist එකක් සකසා, සෑම ලේඛනයක්ම සමාලෝචනය කර සම්පූර්ණ අයදුම්පත් ඉදිරිපත් කරමු.');
D('j5','Admission follow-up','ඇතුළත් කර ගැනීම පසු විපරම'); D('j5d','We track responses, conditions and deadlines for you.','ප්‍රතිචාර, කොන්දේසි සහ අවසන් දින අපි ලුහුබඳිමු.');
D('j6','Visa documentation','වීසා ලේඛන'); D('j6d','Case-specific checklists and document preparation for your visa application.','ඔබේ වීසා අයදුම්පත සඳහා අදාළ checklist සහ ලේඛන සූදානම.');
D('j7','Pre-departure','පිටත්වීමට පෙර'); D('j7d','Briefings, travel and accommodation guidance so you arrive prepared.','සූදානමින් පැමිණීමට අවවාද, ගමන් සහ නවාතැන් මඟපෙන්වීම.');
D('j.prev','Previous','පෙර'); D('j.next','Next step','ඊළඟ පියවර'); D('j.step','Step','පියවර'); D('j.of','of','න්');

D('home.u.h','Explore universities in Korea','කොරියාවේ විශ්වවිද්‍යාල ගවේෂණය කරන්න');
D('home.u.p','A sample of institutions you can discuss with us.','ඔබට අප සමඟ සාකච්ඡා කළ හැකි ආයතන කිහිපයක්.');
D('sample.note','Sample listing. Partner status, requirements and deadlines are verified and dated before publication.','නියැදි ලැයිස්තුවකි. හවුල්කාර තත්ත්වය, අවශ්‍යතා සහ අවසන් දින ප්‍රකාශනයට පෙර තහවුරු කර දිනයක් සමඟ දැක්වේ.');
D('badge.sample','Sample · unverified','නියැදි · තහවුරු නොකළ');
D('faq.h','Common questions','නිතර අසන ප්‍රශ්න');
D('q1','Do you guarantee admission or a visa?','ඔබ ඇතුළත් කර ගැනීම හෝ වීසා සහතික කරනවාද?');
D('a1','No. Universities decide admission and immigration authorities decide visas. We help you prepare a complete, accurate application and understand the process.','නැත. ඇතුළත් කර ගැනීම විශ්වවිද්‍යාල විසින්ද වීසා ආගමන බලධාරීන් විසින්ද තීරණය කරයි. සම්පූර්ණ, නිවැරදි අයදුම්පතක් සූදානම් කිරීමට සහ ක්‍රියාවලිය තේරුම් ගැනීමට අපි උදව් කරමු.');
D('q2','Which language tests do I need?','මට අවශ්‍ය භාෂා පරීක්ෂණ මොනවාද?');
D('a2','Requirements vary by university and programme. Many ask for TOPIK (Korean) or IELTS/TOEFL (English). We confirm the exact requirement for each shortlist.','අවශ්‍යතා විශ්වවිද්‍යාලය සහ පාඨමාලාව අනුව වෙනස් වේ. බොහෝ ඒවාට TOPIK (කොරියානු) හෝ IELTS/TOEFL (ඉංග්‍රීසි) අවශ්‍ය වේ. ඔබේ ලැයිස්තුවේ සෑම එකකටම නිවැරදි අවශ්‍යතාව අපි තහවුරු කරමු.');
D('q3','When are the intakes?','intake පවතින්නේ කවදාද?');
D('a3','Korean universities commonly admit in March (spring) and September (fall). Deadlines differ – confirm before planning.','කොරියානු විශ්වවිද්‍යාල සාමාන්‍යයෙන් මාර්තු (වසන්ත) සහ සැප්තැම්බර් (සරත්) මාසවල ඇතුළත් කරගනී. අවසන් දින වෙනස් වේ. සැලසුම් කිරීමට පෙර තහවුරු කරගන්න.');
D('q4','Can my parents follow my progress?','මගේ දෙමාපියන්ට මගේ ප්‍රගතිය බලා ගත හැකිද?');
D('a4','Yes, with your permission. You can share limited access with a parent or sponsor from your student portal.','ඔව්, ඔබේ අවසරය ඇතිව. ඔබේ සිසු portal එකෙන් දෙමාපියෙකුට හෝ අනුග්‍රහකයෙකුට සීමිත ප්‍රවේශයක් ලබාදිය හැක.');
D('q5','How much does it cost?','මෙයට කොපමණ ගාස්තුවක්ද?');
D('a5','Fees depend on the service plan and destination. We explain every fee in writing before you register.','ගාස්තු සේවා සැලැස්ම සහ ගමනාන්තය අනුව වෙනස් වේ. ලියාපදිංචියට පෙර සෑම ගාස්තුවක්ම ලිඛිතව පැහැදිලි කරමු.');
D('cta.h','Ready to start? Talk to a counsellor.','ආරම්භ කිරීමට සූදානම්ද? උපදේශකයෙකු සමඟ කතා කරන්න.'); D('cta.p','Your first consultation is free. No pressure, no promises we cannot keep.','ඔබේ පළමු උපදේශනය නොමිලේ. බලපෑමක් නැත, පිරිමැසිය නොහැකි පොරොන්දු නැත.');

D('about.h','About Planet K Education','Planet K Education ගැන');
D('about.p','We are an education consultancy helping Sri Lankan students and families explore and pursue higher education in South Korea – with clear information, honest advice and support at every step.','අපි ශ්‍රී ලාංකික සිසුන්ට සහ පවුල්වලට දකුණු කොරියාවේ උසස් අධ්‍යාපනය ගවේෂණය කර ලබාගැනීමට පැහැදිලි තොරතුරු, අවංක උපදෙස් සහ සෑම පියවරකම සහාය ලබාදෙන අධ්‍යාපන උපදේශන ආයතනයකි.');
D('mission','Our mission','අපගේ මෙහෙවර'); D('missiond','Make studying in Korea understandable, accessible and well-prepared for every student we serve.','අප සේවය කරන සෑම සිසුවෙකුටම කොරියාවේ අධ්‍යයනය තේරුම් ගත හැකි, ලඟාකරගත හැකි සහ හොඳින් සූදානම් වූ දෙයක් බවට පත් කිරීම.');
D('vision','Our vision','අපගේ දැක්ම'); D('visiond','A trusted bridge between Sri Lankan students and Korean education.','ශ්‍රී ලාංකික සිසුන් සහ කොරියානු අධ්‍යාපනය අතර විශ්වාසදායක පාලමක් වීම.');
D('values','Our values','අපගේ වටිනාකම්'); D('v1','Honesty','අවංකභාවය'); D('v2','Clarity','පැහැදිලිභාවය'); D('v3','Care','සැලකිල්ල'); D('v4','Accountability','වගවීම');
D('draft','Draft copy – to be replaced with Planet K approved text.','කෙටුම්පත් අන්තර්ගතයකි. Planet K අනුමත පෙළ සමඟ ප්‍රතිස්ථාපනය කෙරේ.');

D('svc.h','Our services','අපගේ සේවා'); D('svc.p','Support for every stage of your journey – explained clearly, delivered carefully.','ඔබේ ගමනේ සෑම අදියරකටම සහාය. පැහැදිලිව පහදා, ප්‍රවේශමෙන් ලබාදේ.');
D('svc.get','What you get','ඔබට ලැබෙන්නේ');
D('svc.no','We never guarantee admission, scholarships or visa approval.','ඇතුළත් කර ගැනීම, ශිෂ්‍යත්ව හෝ වීසා අනුමැතිය අපි කිසිවිටක සහතික නොකරමු.');

D('uni.h','Universities in Korea','කොරියාවේ විශ්වවිද්‍යාල'); D('uni.p','Explore institutions, locations and programme levels. Requirements and availability vary by institution and intake.','ආයතන, ස්ථාන සහ පාඨමාලා මට්ටම් ගවේෂණය කරන්න. අවශ්‍යතා සහ ලබාගත හැකි බව ආයතනය සහ intake අනුව වෙනස් වේ.');
D('uni.search','Search university or city…','විශ්වවිද්‍යාලය හෝ නගරය සොයන්න…'); D('uni.allc','All cities','සියලු නගර'); D('uni.alll','All levels','සියලු මට්ටම්');
D('lv.kl','Korean language','කොරියානු භාෂා'); D('lv.ug','Undergraduate','උපාධි පූර්ව'); D('lv.pg','Postgraduate','පශ්චාත් උපාධි');
D('uni.found','universities','විශ්වවිද්‍යාල'); D('uni.none','No universities match your search.','ඔබේ සෙවුමට ගැළපෙන විශ්වවිද්‍යාල නැත.');
D('uni.loc','Location','ස්ථානය'); D('uni.lev','Programme levels','පාඨමාලා මට්ටම්'); D('uni.fld','Fields (examples)','ක්ෂේත්‍ර (උදාහරණ)'); D('uni.lang','Teaching language','ඉගැන්වීමේ භාෂාව'); D('uni.int','Typical intakes','සාමාන්‍ය intake');
D('uni.ask','Ask about this university','මෙම විශ්වවිද්‍යාලය ගැන විමසන්න'); D('uni.warn','Requirements, fees and deadlines are confirmed individually before you decide.','අවශ්‍යතා, ගාස්තු සහ අවසන් දින ඔබ තීරණය කිරීමට පෙර වෙන වෙනම තහවුරු කෙරේ.');
D('uni.view','View details','විස්තර බලන්න'); D('mar','Mar','මාර්තු'); D('sep','Sep','සැප්');

D('crs.h','Courses & Scholarships','පාඨමාලා සහ ශිෂ්‍යත්ව'); D('crs.p','Understand programme levels, language requirements and how scholarships work.','පාඨමාලා මට්ටම්, භාෂා අවශ්‍යතා සහ ශිෂ්‍යත්ව ක්‍රියා කරන ආකාරය තේරුම් ගන්න.');
D('t.kl','Korean language','කොරියානු භාෂාව'); D('t.ug','Undergraduate','උපාධි පූර්ව'); D('t.pg','Postgraduate','පශ්චාත් උපාධි'); D('t.sc','Scholarships','ශිෂ්‍යත්ව');
D('t.kld','Intensive Korean courses at university language institutes, a common first step toward degree study. TOPIK preparation can start in Sri Lanka.','විශ්වවිද්‍යාල භාෂා ආයතනවල දැඩි කොරියානු භාෂා පාඨමාලා, උපාධි අධ්‍යයනය සඳහා සුලභ පළමු පියවරකි. TOPIK සූදානම ශ්‍රී ලංකාවේදීම ආරම්භ කළ හැක.');
D('t.ugd','Bachelor\'s programmes across engineering, business, humanities and more. Requirements and language of instruction vary.','ඉංජිනේරු, ව්‍යාපාර, මානවශාස්ත්‍ර ඇතුළු විෂයන් රැසක උපාධි පාඨමාලා. අවශ්‍යතා සහ ඉගැන්වීමේ භාෂාව වෙනස් වේ.');
D('t.pgd','Master\'s and doctoral research or coursework programmes. Many require a strong academic record and English or Korean proficiency.','ශාස්ත්‍රපති සහ දර්ශනපති පර්යේෂණ හෝ පාඨමාලා වැඩසටහන්. බොහෝමයකට ශක්තිමත් අධ්‍යයන වාර්තාවක් සහ ඉංග්‍රීසි හෝ කොරියානු භාෂා ප්‍රවීණතාවක් අවශ්‍ය වේ.');
D('t.scd','Scholarships may be offered by universities and governments. Eligibility, language scores (IELTS / TOPIK) and deadlines differ – we confirm them for each case.','ශිෂ්‍යත්ව විශ්වවිද්‍යාල සහ රජයන් මගින් පිරිනැමිය හැක. සුදුසුකම්, භාෂා ලකුණු (IELTS / TOPIK) සහ අවසන් දින වෙනස් වේ. සෑම අවස්ථාවකටම අපි ඒවා තහවුරු කරමු.');
D('tl.h','Typical application timeline','සාමාන්‍ය අයදුම් කාල සටහන'); D('tl.n','Indicative only. Always confirm each university\'s deadlines.','දළ මාර්ගෝපදේශයක් පමණි. සෑම විශ්වවිද්‍යාලයකම අවසන් දින තහවුරු කරගන්න.');
D('tl1','9–12 months before','මාස 9–12කට පෙර'); D('tl1d','Consult & shortlist','උපදේශනය සහ ලැයිස්තුව');
D('tl2','6–8 months before','මාස 6–8කට පෙර'); D('tl2d','Documents & language tests','ලේඛන සහ භාෂා පරීක්ෂණ');
D('tl3','4–6 months before','මාස 4–6කට පෙර'); D('tl3d','Submit applications','අයදුම්පත් ඉදිරිපත් කිරීම');
D('tl4','2–4 months before','මාස 2–4කට පෙර'); D('tl4d','Admission & visa','ඇතුළත් කර ගැනීම සහ වීසා');
D('tl5','Final month','අවසන් මාසය'); D('tl5d','Pre-departure','පිටත්වීමට පෙර සූදානම');

D('st.h','Student success stories','සිසු සාර්ථක කථා'); D('st.p','Real stories appear here only with the student\'s written consent. We never guarantee outcomes.','සිසුවාගේ ලිඛිත කැමැත්ත ඇති සැබෑ කථා පමණක් මෙහි පළ කෙරේ. ප්‍රතිඵල අපි කිසිවිටක සහතික නොකරමු.');
D('st.ph','Placeholder','තාවකාලික'); D('st.t','Student story coming soon. This card shows the layout for an approved testimonial, photo and programme.','සිසු කථාව ඉක්මනින්. අනුමත සාක්ෂියක්, ඡායාරූපයක් සහ පාඨමාලාවක් සඳහා පිරිසැලසුම මෙම කාඩ්පතෙන් පෙන්වයි.');
D('st.n','Name & programme','නම සහ පාඨමාලාව'); D('st.share','Share your story','ඔබේ කථාව බෙදාගන්න');
D('ld.h','Leadership','නායකත්වය'); D('ld.p','Meet the people behind Planet K Education.','Planet K Education පිටුපස සිටින අය හඳුනාගන්න.');
D('ld.t','Director profile coming soon','අධ්‍යක්ෂවරයාගේ පැතිකඩ ඉක්මනින්'); D('ld.d','Name, biography, professional photograph and welcome message will be added once approved.','නම, චරිතාපදානය, වෘත්තීය ඡායාරූපය සහ පිළිගැනීමේ පණිවිඩය අනුමත වූ පසු එක් කෙරේ.'); D('ld.photo','Approved portrait','අනුමත ඡායාරූපය');
D('loc.h','Our locations','අපගේ කාර්යාල'); D('loc.p','Visit us in Sri Lanka or connect with our team in Korea.','ශ්‍රී ලංකාවේදී අප බැහැදකින්න, නැතහොත් කොරියාවේ අපගේ කණ්ඩායම සම්බන්ධ කරගන්න.');
D('loc.sl','Sri Lanka office','ශ්‍රී ලංකා කාර්යාලය'); D('loc.kr','Korea office','කොරියා කාර්යාලය'); D('loc.tbc','Address to be confirmed','ලිපිනය තහවුරු කළ යුතුයි'); D('loc.hrs','Opening hours to be confirmed','විවෘත වේලාවන් තහවුරු කළ යුතුයි'); D('loc.map','Map appears once the address is verified','ලිපිනය තහවුරු වූ පසු සිතියම දිස්වේ');

D('ct.h','Talk to us','අප සමඟ කතා කරන්න'); D('ct.p','Send an enquiry and a counsellor will contact you. For the fastest reply, message us on WhatsApp.','විමසුමක් එවන්න, උපදේශකයෙකු ඔබව අමතයි. වේගවත්ම පිළිතුරට WhatsApp පණිවිඩයක් එවන්න.');
D('f.name','Full name','සම්පූර්ණ නම'); D('f.phone','Phone / WhatsApp number','දුරකථන / WhatsApp අංකය'); D('f.pref','Preferred contact','කැමති සම්බන්ධතා ක්‍රමය');
D('f.prefw','WhatsApp','WhatsApp'); D('f.prefp','Phone call','දුරකථන ඇමතුම'); D('f.prefe','Email','විද්‍යුත් තැපෑල');
D('f.branch','Nearest branch','ආසන්නතම ශාඛාව'); D('f.bsl','Sri Lanka','ශ්‍රී ලංකාව'); D('f.bkr','Korea','කොරියාව');
D('f.intake','Intended intake','බලාපොරොත්තු වන intake'); D('f.level','Study level','අධ්‍යයන මට්ටම'); D('f.msg','Message (optional)','පණිවිඩය (අත්‍යවශ්‍ය නොවේ)'); D('f.sel','Select…','තෝරන්න…');
D('f.consent','I agree to Planet K Education contacting me about my enquiry and storing my details as described in the Privacy Notice.','මගේ විමසුම සම්බන්ධයෙන් Planet K Education මා අමතන්නටත් රහස්‍යතා දැන්වීමේ සඳහන් පරිදි මගේ තොරතුරු ගබඩා කරන්නටත් මම එකඟ වෙමි.');
D('f.send','Send enquiry','විමසුම යවන්න'); D('f.req','This field is required','මෙම ක්ෂේත්‍රය අවශ්‍යයි'); D('f.badphone','Enter a valid phone number','වලංගු දුරකථන අංකයක් ඇතුළත් කරන්න'); D('f.badconsent','Consent is required to send your enquiry','විමසුම යැවීමට කැමැත්ත අවශ්‍යයි');
D('f.ok','Thank you! Your enquiry is received.','ස්තූතියි! ඔබේ විමසුම ලැබුණා.'); D('f.ref','Reference','යොමු අංකය'); D('f.okp','A counsellor will contact you. Our target is within 30 business minutes.','උපදේශකයෙකු ඔබව අමතයි. අපගේ ඉලක්කය ව්‍යාපාරික වේලාවන් තුළ මිනිත්තු 30කි.');
D('f.another','Send another enquiry','තවත් විමසුමක් යවන්න'); D('f.demo','Prototype: this form does not send data.','මූලාකෘතියකි: මෙම ෆෝරමය දත්ත යවන්නේ නැත.');
D('f.src','Campaign source captured','ලබාගත් campaign මූලාශ්‍රය');
D('ci.wa','Chat on WhatsApp','WhatsApp හරහා කතා කරන්න'); D('ci.fb','Follow us on Facebook','Facebook හරහා අප අනුගමනය කරන්න'); D('ci.em','Email (being set up)','විද්‍යුත් තැපෑල (සකසමින් පවතී)'); D('ci.priv','We use your details only to respond to your enquiry. See our Privacy Notice.','ඔබේ තොරතුරු භාවිතා කරන්නේ ඔබේ විමසුමට පිළිතුරු දීමට පමණි. රහස්‍යතා දැන්වීම බලන්න.');

D('ft.d','Education consultancy guiding Sri Lankan students to study in South Korea.','ශ්‍රී ලාංකික සිසුන්ට දකුණු කොරියාවේ අධ්‍යයනය සඳහා මඟ පෙන්වන අධ්‍යාපන උපදේශන ආයතනය.');
D('ft.q','Quick links','ඉක්මන් සබැඳි'); D('ft.c','Get in touch','සම්බන්ධ වන්න'); D('ft.l','Legal & language','නීතිමය සහ භාෂා');
D('ft.priv','Privacy Policy','රහස්‍යතා ප්‍රතිපත්තිය'); D('ft.terms','Terms of Service','සේවා කොන්දේසි'); D('ft.rights','© 2026 Planet K Education. All rights reserved.','© 2026 Planet K Education. සියලු හිමිකම් ඇවිරිණි.');
D('ft.tbc','Office address & hours to be confirmed','කාර්යාල ලිපිනය සහ වේලාවන් තහවුරු කළ යුතුයි');

PK.addDict(E, S);
})();
