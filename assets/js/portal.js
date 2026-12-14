/* Student portal prototype – mobile-first, EN / සිංහල. Student: synthetic "Lakshan Herath", case PK-C-0006 (stage 4). */
(function(){
const {$, $$, icon, esc, avatar, toast, t, money} = PK;
const D = (k,en,si) => PK.addDict({[k]:en},{[k]:si});
D('n.home','Home','මුල් පිටුව'); D('n.docs','Documents','ලේඛන'); D('n.pay','Payments','ගෙවීම්'); D('n.msg','Messages','පණිවිඩ');
D('hi','Hello','ආයුබෝවන්'); D('case','Application case','අයදුම්පත් case එක'); D('stage','Current stage','වත්මන් පියවර'); D('of','of','න්');
D('next','Next action','ඊළඟ ක්‍රියාව'); D('nextd','Upload 2 missing documents and fix 1 correction','අඩුවෙන් ඇති ලේඛන 2ක් උඩුගත කර නිවැරදි කිරීමක් 1ක් සිදු කරන්න'); D('due','Due','නියමිත දිනය'); D('go','Go to documents','ලේඛන වෙත යන්න');
D('cou','Your counsellor','ඔබේ උපදේශකයා'); D('appt','Appointments','හමුවීම්'); D('appt1','Document check-in · Thu 17 Dec, 10:30','ලේඛන සමාලෝචන හමුව · බ්‍රහස්පතින්දා දෙසැ 17, 10:30'); D('dl','Deadlines','අවසන් දින');
D('tl','Your timeline','ඔබේ කාල රේඛාව'); D('tl.done','Completed','අවසන්'); D('tl.cur','In progress','සිදුවෙමින්'); D('tl.up','Coming up','ඉදිරියට');
D('share','Share access','ප්‍රවේශය බෙදාගන්න'); D('shared','A parent or sponsor can view your progress only. They cannot see documents or messages unless you allow it.','දෙමාපියෙකුට හෝ අනුග්‍රහකයෙකුට ඔබේ ප්‍රගතිය පමණක් බැලිය හැක. ඔබ අවසර දෙන තුරු ලේඛන හෝ පණිවිඩ දැකිය නොහැක.'); D('shareon','Parent access on','දෙමාපිය ප්‍රවේශය සක්‍රීයයි'); D('shareoff','Parent access off','දෙමාපිය ප්‍රවේශය අක්‍රීයයි');
D('d.h','Your documents','ඔබේ ලේඛන'); D('d.sub','Required for your case. Requirements differ by university and visa category.','ඔබේ case එකට අවශ්‍යයි. අවශ්‍යතා විශ්වවිද්‍යාලය සහ වීසා වර්ගය අනුව වෙනස් වේ.');
D('st.missing','Missing','අඩුයි'); D('st.review','Under review','සමාලෝචනයේ'); D('st.corr','Correction required','නිවැරදි කිරීම අවශ්‍යයි'); D('st.ok','Verified','තහවුරු කළා');
D('up','Upload','උඩුගත කරන්න'); D('upn','Upload new version','නව version උඩුගත කරන්න'); D('v','version','version'); D('prev','Previous version is kept for your team.','පෙර version එක ඔබේ කණ්ඩායම සඳහා රඳවා ගැනේ.');
D('priv','Files are private and encrypted. Only you and your assigned team can see them.','ගොනු පෞද්ගලික සහ සංකේතනය කර ඇත. ඔබටත් ඔබේ පවරන ලද කණ්ඩායමටත් පමණක් ඒවා දැකිය හැක.'); D('drag','Drag a file here or tap to choose (PDF, JPG, PNG · max 10 MB)','ගොනුවක් මෙතැනට ඇද දමන්න හෝ තෝරන්න (PDF, JPG, PNG · උපරිම 10 MB)'); D('uploaded','Uploaded – sent for review','උඩුගත කළා – සමාලෝචනයට යැවුණා'); D('badtype','Only PDF, JPG or PNG files up to 10 MB are accepted.','PDF, JPG හෝ PNG ගොනු (උපරිම 10 MB) පමණක් පිළිගනී.');
D('p.h','Fees & receipts','ගාස්තු සහ රිසිට්පත්'); D('p.total','Total','මුළු මුදල'); D('p.paid','Paid (verified)','ගෙවූ (තහවුරු කළ)'); D('p.bal','Balance','ඉතිරි'); D('p.inst','Instalments','වාරික'); D('p.rec','Receipts','රිසිට්පත්'); D('p.slip','Upload payment slip','ගෙවීම් රිසිට්පත උඩුගත කරන්න'); D('p.note','Payments count only after Finance verifies them.','ගෙවීම් ගණන් ගන්නේ මූල්‍ය අංශය තහවුරු කළ පසුවය.'); D('p.dl','Download','බාගන්න'); D('p.paidb','Paid','ගෙවා ඇත'); D('p.due','Due','නියමිත'); D('p.slipok','Slip received – Finance will verify it','රිසිට්පත ලැබුණා – මූල්‍ය අංශය තහවුරු කරයි');
D('m.h','Messages','පණිවිඩ'); D('m.ph','Write a message…','පණිවිඩයක් ලියන්න…'); D('m.send','Send','යවන්න'); D('m.note','Only messages meant for you appear here. Internal staff notes are never shown.','ඔබට අදාළ පණිවිඩ පමණක් මෙහි දිස්වේ. කාර්ය මණ්ඩලයේ අභ්‍යන්තර සටහන් කිසිවිටක නොපෙන්වයි.'); D('m.auto','Thanks – your counsellor will reply during office hours.','ස්තූතියි – ඔබේ උපදේශකයා කාර්යාල වේලාවන් තුළ පිළිතුරු දෙයි.');
const STAGES_SI = ['විමසුම සහ උපදේශනය','ලියාපදිංචිය','විශ්වවිද්‍යාල ලැයිස්තුව','ලේඛන එකතු කිරීම','ගුණාත්මක සමාලෝචනය','අයදුම්පත භාර දීම','ඇතුළත් කර ගැනීම සහ ගාස්තු','වීසා සූදානම','වීසා ප්‍රතිඵලය','පිටත්වීම සහ පැමිණීම','අවසන් කිරීම'];
const stageName = n => PK.lang==='si' ? STAGES_SI[n-1] : PK.caseStages[n-1].name;

const ME = {name:'Lakshan Herath', stage:4, counsellor:'Nadeesha Perera'};
const DOCS = [
  {k:'Passport (bio page)', si:'ගමන් බලපත්‍රය (පළමු පිටුව)', st:'ok', v:1},
  {k:'Passport photo', si:'ගමන් බලපත්‍ර ඡායාරූපය', st:'ok', v:1},
  {k:'Degree certificate', si:'උපාධි සහතිකය', st:'review', v:1},
  {k:'Sponsor bank statement', si:'අනුග්‍රහකයාගේ බැංකු ප්‍රකාශය', st:'corr', v:1, reason:{en:'The last page is cut off. Please upload the full statement.', si:'අවසාන පිටුව කැපී ඇත. කරුණාකර සම්පූර්ණ ප්‍රකාශය උඩුගත කරන්න.'}},
  {k:'Academic transcript', si:'අධ්‍යයන ප්‍රතිඵල පත්‍රය', st:'missing', v:0},
  {k:'Language certificate (TOPIK / IELTS)', si:'භාෂා සහතිකය (TOPIK / IELTS)', st:'missing', v:0}
];
const STM = {ok:['badge green','st.ok','check'], review:['badge blue','st.review','clock'], corr:['badge red','st.corr','alert'], missing:['badge gray','st.missing','upload']};
const INST = [['Registration fee',50000,'paid'],['Instalment 1',75000,'paid'],['Instalment 2',75000,'due'],['Instalment 3',25000,'later']];
const RECEIPTS = [['RC-2026-0121','02 Dec',50000],['RC-2026-0147','11 Dec',75000]];
let tab = 'home', parent = false;
const chat = [{who:'in', text:'Hi Lakshan! Your degree certificate is under review. Please re-upload the full bank statement when you can.', at:'Yesterday'}];

function nav(){
  const items = [['home','n.home','home'],['docs','n.docs','file'],['pay','n.pay','dollar'],['msg','n.msg','chat']];
  $('#bnav').innerHTML = items.map(([id,k,ic]) => `<button data-tab="${id}" class="${tab===id?'active':''}">${icon(ic,22)}<span>${t(k)}</span></button>`).join('');
}
function home(){
  const pct = Math.round(ME.stage / 11 * 100);
  return `<section class="hello"><span class="badge" style="background:rgba(255,255,255,.18);color:#fff">${t('case')} · PK-C-0006</span><h1 style="margin-top:10px">${t('hi')}, ${ME.name.split(' ')[0]} 👋</h1><p>D-2 · MSc (Computer Science) · Mar 2027</p><div class="ring"><div><div style="font-size:12px;opacity:.8">${t('stage')}</div><b style="font-size:18px">${ME.stage} ${t('of')} 11 · ${stageName(ME.stage)}</b></div><div class="progress"><i style="width:${pct}%"></i></div><b>${pct}%</b></div></section>
  <div class="pgrid"><div>
    <div class="next"><span class="ic">${icon('alert',22)}</span><div style="flex:1"><b>${t('next')}</b><div style="font-size:14px">${t('nextd')}</div><small style="color:#6b4500">${t('due')}: 18 Dec</small></div><button class="btn btn-sm btn-navy" data-tab="docs">${t('go')}</button></div>
    <div class="card panel"><h3>${t('tl')}</h3><div class="tline">${PK.caseStages.map(s=>`<div class="e" style="${s.n>ME.stage?'opacity:.5':''}"><b>${stageName(s.n)} ${s.n<ME.stage?`<span class="badge green" style="margin-left:6px">${t('tl.done')}</span>`:s.n===ME.stage?`<span class="badge teal" style="margin-left:6px">${t('tl.cur')}</span>`:''}</b></div>`).join('')}</div></div>
  </div><div>
    <div class="card panel" style="margin-bottom:14px"><h3>${t('cou')}</h3><div class="row" style="border:0;padding:0">${avatar(ME.counsellor,'lg')}<div class="grow"><b>${ME.counsellor}</b><small>Planet K Education · Sri Lanka</small></div><a class="btn btn-icon btn-wa" href="https://wa.me/94711538677" target="_blank" rel="noopener" aria-label="WhatsApp">${icon('chat',18)}</a></div></div>
    <div class="card panel" style="margin-bottom:14px"><h3>${t('appt')}</h3><div class="row" style="border:0;padding:0"><span class="badge teal" style="padding:10px">${icon('cal',18)}</span><div class="grow"><b style="white-space:normal">${t('appt1')}</b></div></div></div>
    <div class="card panel" style="margin-bottom:14px"><h3>${t('dl')}</h3>${[['Upload remaining documents','18 Dec'],['University shortlist confirmation','22 Dec']].map(d=>`<div class="row"><div class="grow"><b>${d[0]}</b></div><span class="badge amber">${d[1]}</span></div>`).join('')}</div>
    <div class="card panel"><h3>${t('share')}</h3><label class="check" style="align-items:center"><input type="checkbox" id="par" ${parent?'checked':''}><span><b>${t(parent?'shareon':'shareoff')}</b></span></label><p class="hint" style="margin-top:8px">${t('shared')}</p></div>
  </div></div>`;
}
function docs(){
  return `<div class="vh" style="margin-top:6px"><div><h1>${t('d.h')}</h1><p>${t('d.sub')}</p></div></div>
  ${DOCS.map((d,i)=>{ const [cls,key,ic] = STM[d.st]; return `<div class="dl"><span class="ic" style="background:${d.st==='ok'?'var(--green-100)':d.st==='corr'?'var(--red-100)':d.st==='review'?'var(--blue-100)':'var(--navy-100)'};color:${d.st==='ok'?'var(--green-600)':d.st==='corr'?'var(--red-600)':d.st==='review'?'var(--blue-600)':'var(--navy-700)'}">${icon(ic,20)}</span><div class="grow"><b>${PK.lang==='si'?d.si:d.k}</b><small>${d.v?t('v')+' '+d.v:''}</small>${d.reason?`<div class="reason">${d.reason[PK.lang]}<br><small>${t('prev')}</small></div>`:''}<div class="upbar" id="ub${i}" hidden><i></i></div></div><div style="display:flex;flex-direction:column;gap:8px;align-items:flex-end"><span class="${cls}">${t(key)}</span>${d.st==='missing'||d.st==='corr'?`<label class="btn btn-sm ${d.st==='corr'?'btn-primary':'btn-outline'}" style="cursor:pointer">${icon('upload',15)} ${t(d.st==='corr'?'upn':'up')}<input type="file" data-up="${i}" accept=".pdf,.jpg,.jpeg,.png" hidden></label>`:''}</div></div>`; }).join('')}
  <div class="drop" id="drop">${icon('upload',30)}<p style="margin-top:6px">${t('drag')}</p></div><p class="pill-note" style="margin-top:14px">${icon('lock',16)}<span>${t('priv')}</span></p>`;
}
function pay(){
  const total = INST.reduce((a,x)=>a+x[1],0), paid = INST.filter(x=>x[2]==='paid').reduce((a,x)=>a+x[1],0);
  return `<div class="vh" style="margin-top:6px"><div><h1>${t('p.h')}</h1><p>${t('p.note')}</p></div></div>
  <div class="grid g3" style="gap:14px;margin-bottom:18px"><div class="card kpi"><div class="l">${t('p.total')}</div><div class="v" style="font-size:22px">${money(total)}</div></div><div class="card kpi"><div class="l">${t('p.paid')}</div><div class="v" style="font-size:22px;color:var(--green-600)">${money(paid)}</div></div><div class="card kpi"><div class="l">${t('p.bal')}</div><div class="v" style="font-size:22px">${money(total-paid)}</div></div></div>
  <div class="pgrid"><div class="card panel"><h3>${t('p.inst')}</h3>${INST.map(x=>`<div class="row"><div class="grow"><b>${x[0]}</b><small>${money(x[1])}</small></div><span class="badge ${x[2]==='paid'?'green':x[2]==='due'?'amber':'gray'}">${x[2]==='paid'?t('p.paidb'):x[2]==='due'?t('p.due')+' · 15 Jan':'—'}</span></div>`).join('')}<label class="btn btn-outline btn-block" style="margin-top:14px;cursor:pointer">${icon('upload',16)} ${t('p.slip')}<input type="file" id="slip" accept=".pdf,.jpg,.jpeg,.png" hidden></label></div>
  <div class="card panel"><h3>${t('p.rec')}</h3>${RECEIPTS.map(r=>`<div class="row"><span class="badge teal" style="padding:8px">${icon('file',16)}</span><div class="grow"><b>${r[0]}</b><small>${r[1]} · ${money(r[2])}</small></div><button class="btn btn-sm btn-ghost" data-dl="${r[0]}">${icon('download',15)} ${t('p.dl')}</button></div>`).join('')}</div></div>`;
}
function msg(){
  return `<div class="vh" style="margin-top:6px"><div><h1>${t('m.h')}</h1></div></div><div class="card panel"><div class="row" style="padding-top:0">${avatar(ME.counsellor)}<div class="grow"><b>${ME.counsellor}</b><small>Counsellor · Planet K</small></div></div><div class="chatbox" id="chat">${chat.map(m=>`<div class="msg ${m.who}">${esc(m.text)}<small>${m.at}</small></div>`).join('')}</div><form class="chatin" id="cf"><input class="input" id="ci" placeholder="${t('m.ph')}" aria-label="${t('m.ph')}"><button class="btn btn-primary" type="submit">${icon('send',16)} ${t('m.send')}</button></form></div><p class="pill-note" style="margin-top:14px">${icon('eye',16)}<span>${t('m.note')}</span></p>`;
}
function render(){ nav(); $('#pv').innerHTML = {home,docs,pay,msg}[tab](); PK.hydrateIcons(); PK.applyLang(); $('#who').innerHTML = avatar(ME.name); const c=$('#chat'); if(c) c.scrollTop=c.scrollHeight; }
document.addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if(b){ tab = b.dataset.tab; render(); scrollTo(0,0); } const d = e.target.closest('[data-dl]'); if(d) toast('Receipt '+d.dataset.dl+' prepared (prototype)'); });
document.addEventListener('change', e => {
  if(e.target.id==='par'){ parent = e.target.checked; render(); toast(parent?'Parent access enabled (view progress only)':'Parent access removed','ok'); }
  if(e.target.dataset.up!==undefined) upload(+e.target.dataset.up, e.target.files[0]);
  if(e.target.id==='slip' && e.target.files[0]){ toast(t('p.slipok')); }
});
function upload(i, f){
  if(!f) return; if(!/\.(pdf|jpe?g|png)$/i.test(f.name) || f.size > 10*1024*1024){ toast(t('badtype'),'err'); return; }
  const bar = $('#ub'+i); bar.hidden = false; let p = 0; const iv = setInterval(() => { p += 14 + Math.random()*16; bar.firstElementChild.style.width = Math.min(100,p)+'%'; if(p>=100){ clearInterval(iv); DOCS[i].st='review'; DOCS[i].v++; DOCS[i].reason=null; setTimeout(()=>{ render(); toast(t('uploaded')); },250); } }, 120);
}
const drop = () => $('#drop');
document.addEventListener('dragover', e => { if(drop() && e.target.closest('#drop')){ e.preventDefault(); drop().classList.add('over'); } });
document.addEventListener('dragleave', e => { if(drop()) drop().classList.remove('over'); });
document.addEventListener('drop', e => { if(drop() && e.target.closest('#drop')){ e.preventDefault(); drop().classList.remove('over'); const f = e.dataTransfer.files[0]; const i = DOCS.findIndex(d=>d.st==='missing'||d.st==='corr'); if(f && i>-1) upload(i,f); } });
document.addEventListener('submit', e => { if(e.target.id!=='cf') return; e.preventDefault(); const v = $('#ci').value.trim(); if(!v) return; chat.push({who:'out',text:v,at:'Now'}); render(); setTimeout(()=>{ chat.push({who:'in',text:t('m.auto'),at:'Now'}); if(tab==='msg') render(); },900); });
document.addEventListener('pk:lang', render);
render(); PK.proto('portal.html');
})();
