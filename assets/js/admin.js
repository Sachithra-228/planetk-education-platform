/* Staff console prototype – CRM, cases, documents, finance, catalogue, access. All data is synthetic and in-memory. */
(function(){
const {$, $$, icon, esc, avatar, money, toast} = PK;
const TODAY = '2026-12-14';

/* ---------- Roles (Requirements §07) ---------- */
const ROLES = {
  director:{label:'Director / Super Admin', user:'Director (demo)', views:['dashboard','leads','cases','documents','finance','catalogue','access'], branch:'all', money:true, own:false, approve:true},
  manager:{label:'Branch Manager', user:'Ruwan Abeysekera', views:['dashboard','leads','cases','documents','catalogue'], branch:'Sri Lanka', money:false, own:false, approve:false},
  counsellor:{label:'Counsellor', user:'Nadeesha Perera', views:['dashboard','leads','cases'], branch:'Sri Lanka', money:false, own:true, approve:false},
  reviewer:{label:'Reviewer', user:'Hana Kim', views:['documents','cases'], branch:'all', money:false, own:false, approve:false},
  finance:{label:'Finance', user:'Dilani Wickramasinghe', views:['finance','cases'], branch:'Sri Lanka', money:true, own:false, approve:false}
};
let roleKey = 'director', branchSel = 'all', leadView = 'board', finTab = 'ledger', caseTab = 'gate', selDoc = 'D-301';
const R = () => ROLES[roleKey];
const AUDIT = [];
const audit = (a, e) => { AUDIT.unshift({t:new Date(), actor:R().user, role:R().label, a, e}); };
const NAV = [['dashboard','Dashboard','chart'],['leads','Leads (CRM)','users'],['cases','Student cases','layers'],['documents','Document review','file'],['finance','Finance','dollar'],['catalogue','University catalogue','cap'],['access','Access & audit','shield']];
const counsellors = PK.staff.filter(s => s.role === 'Counsellor').map(s => s.name);
let rr = 0;

/* ---------- Scoping helpers ---------- */
const branchOf = () => R().branch === 'all' ? branchSel : R().branch;
const scLeads = () => PK.leads.filter(l => (branchOf()==='all' || l.branch===branchOf()) && (!R().own || l.owner===R().user));
const scCases = () => PK.cases.filter(c => (!R().own || c.owner===R().user));
const overdueLeads = () => scLeads().filter(l => l.next!=null && l.next<0 && !['registered','closed'].includes(l.stage));
const stageBadge = id => { const s = PK.leadStages.find(x=>x.id===id); return `<span class="badge" style="background:${s.color}18;color:${s.color}"><i class="dot"></i>${s.label}</span>`; };
const srcDot = s => `<span class="src"><i style="background:${PK.sources[s]||'#999'}"></i>${s}</span>`;
const statusBadge = s => `<span class="badge ${{'On track':'green','At risk':'amber','On hold':'gray','Withdrawn':'red'}[s]||''}">${s}</span>`;
const miniSteps = n => `<span class="mini-steps" title="Stage ${n} of 11">${Array.from({length:11},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</span>`;
const fmtD = iso => new Date(iso+'T00:00:00').toLocaleDateString('en-GB',{day:'2-digit',month:'short'});
const locked = (what) => `<div class="lock-note card">${icon('lock',44)}<h3>Not available for this role</h3><p>${what}</p></div>`;

/* ---------- Shell ---------- */
function renderShell(){
  $('#role').innerHTML = Object.entries(ROLES).map(([k,r]) => `<option value="${k}" ${k===roleKey?'selected':''}>${r.label}</option>`).join('');
  const b = $('#branch'); b.innerHTML = ['all','Sri Lanka','Korea'].map(x=>`<option value="${x}">${x==='all'?'All branches':x}</option>`).join('');
  b.value = branchOf(); b.disabled = R().branch !== 'all';
  $('#me').innerHTML = avatar(R().user);
  $('#nav').innerHTML = `<div class="sec-l">Workspace</div>` + NAV.map(([id,l,ic]) => {
    const ok = R().views.includes(id); const cnt = id==='leads' ? overdueLeads().length : id==='documents' ? PK.docs.filter(d=>d.status==='under review').length : 0;
    return `<a class="nl ${ok?'':'locked'}" href="#/${id}" data-nav="${id}" ${ok?'':'title="Not permitted for this role" aria-disabled="true"'}>${icon(ic,19)}<span>${l}</span>${ok&&cnt?`<span class="cnt">${cnt}</span>`:''}${ok?'':icon('lock',14)}</a>`;
  }).join('');
}
$('#role').addEventListener('change', e => { roleKey = e.target.value; audit('Switched demo role', R().label); toast(`Signed in as <b>${R().label}</b>`,'ok'); go(); });
$('#branch').addEventListener('change', e => { branchSel = e.target.value; go(); });
$('#menu').onclick = () => $('#side').classList.toggle('open');
$('#bell').onclick = () => PK.modal(`<div class="modal-h"><h3>Notifications</h3><button class="btn btn-icon btn-ghost" data-close>${icon('x',20)}</button></div><div class="modal-b">${[['New lead L-1042 is unassigned','Assign within 30 business minutes','alert'],['Lead L-1037 follow-up overdue','Escalated to Branch Manager','clock'],['Document D-303 re-uploaded','Correction resubmitted – ready for review','file'],['Refund RF-0009 awaiting approval','Director approval required','dollar']].map(n=>`<div class="row"><span class="badge amber" style="padding:8px">${icon(n[2],16)}</span><div class="grow"><b>${n[0]}</b><small>${n[1]}</small></div></div>`).join('')}</div><div class="modal-f"><button class="btn btn-navy" data-close>Close</button></div>`);
document.addEventListener('keydown', e => { if(e.key==='/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){ e.preventDefault(); $('#gsearch').focus(); } });
$('#gsearch').addEventListener('keydown', e => { if(e.key==='Enter' && e.target.value.trim()){ const q = e.target.value.toLowerCase(); const l = PK.leads.find(x=>x.name.toLowerCase().includes(q)); const c = PK.cases.find(x=>x.student.toLowerCase().includes(q)); if(c){ location.hash = '#/cases/'+c.id; } else if(l && R().views.includes('leads')){ location.hash = '#/leads'; setTimeout(()=>openLead(l.id),100); } else toast('No match found','warn'); e.target.value=''; } });

/* ---------- Router ---------- */
function go(){
  const [v, arg] = (location.hash.replace(/^#\//,'') || 'dashboard').split('/');
  let view = NAV.some(n=>n[0]===v) ? v : 'dashboard';
  if(!R().views.includes(view)){ const f = R().views[0]; if(view!==f) toast(`<b>${R().label}</b> cannot open “${NAV.find(n=>n[0]===view)[1]}”. Redirected.`,'warn'); view = f; if(location.hash !== '#/'+f) history.replaceState(null,'','#/'+f); }
  renderShell(); $$('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav===view));
  $('#side').classList.remove('open');
  const fn = {dashboard:vDash, leads:vLeads, cases:()=>arg?vCase(arg):vCases(), documents:vDocs, finance:vFin, catalogue:vCat, access:vAccess}[view];
  $('#view').innerHTML = fn(); PK.hydrateIcons($('#view')); document.title = 'Planet K · ' + NAV.find(n=>n[0]===view)[1];
  if(view==='leads') bindBoard();
  window.scrollTo(0,0);
}
window.addEventListener('hashchange', go);
const refresh = () => { const y = scrollY; go(); scrollTo(0,y); };

/* ================= DASHBOARD ================= */
function vDash(){
  const leads = scLeads(), active = leads.filter(l=>!['registered','closed'].includes(l.stage)), od = overdueLeads(), cases = scCases();
  const eligibleCohort = leads.filter(l=>['eligible','registered'].includes(l.stage)).length, regd = leads.filter(l=>l.stage==='registered').length;
  const odCases = cases.filter(c=>c.due < TODAY && !['Withdrawn'].includes(c.status)).length;
  const regs = [2,3,1,4,3,2,0,3,4,5,2,3,4,3], labels = Array.from({length:14},(_,i)=>(i+1)+' Dec');
  const funnel = PK.leadStages.slice(0,6).map(s=>({label:s.label.replace('Consultation booked','Consult.').replace('Eligible / review','Eligible'), value:leads.filter(l=>l.stage===s.id).length, color:s.color}));
  const srcCount = Object.keys(PK.sources).map(s=>({label:s, value:leads.filter(l=>l.source===s).length, color:PK.sources[s]})).filter(x=>x.value);
  const deadlines = cases.slice().sort((a,b)=>a.due.localeCompare(b.due)).slice(0,5);
  const bar = R().own ? 'My workspace' : branchOf()==='all' ? 'All branches' : branchOf();
  const todayReg = 3;
  return `<div class="vh"><div><h1>Dashboard</h1><p>${bar} · 14 Dec 2026 · <span class="badge amber">Synthetic data</span></p></div><div style="display:flex;gap:10px"><button class="btn btn-outline" data-act="export">${icon('download',17)} Export</button>${R().views.includes('leads')?`<a class="btn btn-primary" href="#/leads" data-act="newlead">${icon('plus',17)} New lead</a>`:''}</div></div>
  <div class="kpis">
    <div class="card kpi"><span class="ic" style="background:var(--teal-100);color:var(--teal-700)">${icon('target',18)}</span><div class="l">Registrations today</div><div class="v">${todayReg}<span style="font-size:16px;color:var(--muted)"> / 4</span></div><div class="progress" style="margin:6px 0"><i style="width:${todayReg/4*100}%"></i></div><div class="s">Target 4/day · confirmed paid or authorised waiver</div></div>
    <div class="card kpi"><span class="ic" style="background:var(--blue-100);color:var(--blue-600)">${icon('users',18)}</span><div class="l">Active leads</div><div class="v">${active.length}</div><div class="s"><span class="up">▲ 3</span> since yesterday</div></div>
    <div class="card kpi"><span class="ic" style="background:var(--red-100);color:var(--red-600)">${icon('alert',18)}</span><div class="l">Overdue tasks</div><div class="v">${od.length + odCases}</div><div class="s">${od.length} lead follow-ups · ${odCases} cases</div></div>
    <div class="card kpi"><span class="ic" style="background:var(--violet-100);color:var(--violet-600)">${icon('trend',18)}</span><div class="l">Conversion</div><div class="v">${eligibleCohort?Math.round(regd/eligibleCohort*100):0}%</div><div class="s">${regd} registered ÷ ${eligibleCohort} eligible cohort</div></div>
    <div class="card kpi"><span class="ic" style="background:var(--green-100);color:var(--green-600)">${icon('award',18)}</span><div class="l">Visa grant rate</div><div class="v">5 / 6</div><div class="s">verified grants ÷ final decisions · pending excluded</div></div>
  </div>
  <div class="cols c21"><div class="card panel"><h3>Registrations · last 14 days <span class="badge gray">target line = 4</span></h3>${PK.charts.line(regs, labels, {target:4})}</div>
  <div class="card panel"><h3>Lead sources</h3><div class="donut-wrap">${PK.charts.donut(srcCount,{size:150,thick:24})}<div class="legend" style="flex:1;min-width:130px">${srcCount.map(s=>`<span><i style="background:${s.color}"></i>${s.label}<b>${s.value}</b></span>`).join('')}</div></div></div></div>
  <div class="cols c3"><div class="card panel"><h3>Pipeline</h3>${PK.charts.bars(funnel,{w:420,h:210})}</div>
  <div class="card panel"><h3>Overdue follow-ups ${od.length?`<span class="badge red">${od.length}</span>`:''}</h3>${od.length?od.slice(0,5).map(l=>`<div class="row" style="cursor:pointer" data-act="openlead" data-id="${l.id}">${avatar(l.name)}<div class="grow"><b>${esc(l.name)}</b><small>${l.owner||'Unassigned'} · ${PK.rel(l.next)}</small></div>${stageBadge(l.stage)}</div>`).join(''):'<p style="color:var(--muted)">Nothing overdue 🎉</p>'}</div>
  <div class="card panel"><h3>Upcoming case deadlines</h3>${deadlines.map(c=>`<a class="row" href="#/cases/${c.id}">${avatar(c.student)}<div class="grow"><b>${esc(c.student)}</b><small>Stage ${c.stage}: ${PK.caseStages[c.stage-1].name}</small></div><span class="badge ${c.due<TODAY?'red':c.due===TODAY?'amber':'gray'}">${fmtD(c.due)}</span></a>`).join('')}</div></div>
  ${R().money?`<div class="card panel"><h3>Finance snapshot <span class="badge gray">currencies are never mixed</span></h3><div class="grid g3" style="gap:14px">${['LKR','KRW'].map(c=>{const v=PK.ledger.filter(x=>x.cur===c&&x.kind==='Company revenue').reduce((a,x)=>a+x.amt,0);const p=PK.ledger.filter(x=>x.cur===c&&x.kind==='Pass-through').reduce((a,x)=>a+x.amt,0);return `<div><div class="hint">Company revenue collected (${c})</div><div style="font-size:24px;font-weight:800;color:var(--navy-900)">${money(v,c)}</div><div class="hint">Pass-through held: ${money(p,c)}</div></div>`}).join('')}<div><div class="hint">Refund liabilities pending</div><div style="font-size:24px;font-weight:800;color:var(--navy-900)">${PK.refunds.filter(r=>r.state!=='Approved').length}</div><div class="hint">Cash collected is not profit.</div></div></div></div>`:''}`;
}

/* ================= LEADS ================= */
const lcard = l => {
  let nx;
  if(l.stage==='new') nx = `<div class="nx none">${icon('alert',13)} Needs owner · waiting ${PK.rel(-l.age).replace(' overdue','')}</div>`;
  else if(l.next==null) nx = `<div class="nx">${icon('check',13)} No open task</div>`;
  else nx = `<div class="nx ${l.next<0?'od':''}">${icon('clock',13)} ${PK.rel(l.next)}</div>`;
  return `<div class="lcard" draggable="true" data-id="${l.id}"><div style="display:flex;justify-content:space-between;gap:8px"><b>${esc(l.name)}</b><span style="font-size:11px;color:var(--muted)">${l.id}</span></div><div class="m">${srcDot(l.source)}<span>· ${l.intake}</span></div><div class="m">${l.owner?avatar(l.owner,'sm')+'<span>'+l.owner.split(' ')[0]+'</span>':''}<span>${l.level}</span></div>${nx}</div>`;
};
function vLeads(){
  const leads = scLeads();
  const board = `<div class="board">${PK.leadStages.map(s => { const items = leads.filter(l=>l.stage===s.id); return `<div class="col" data-stage="${s.id}"><h4><i class="dot" style="color:${s.color}"></i>${s.label}<span class="n">${items.length}</span></h4>${items.map(lcard).join('')||`<p class="hint" style="text-align:center;padding:16px 0">Drop leads here</p>`}</div>`; }).join('')}</div>`;
  const list = `<div class="table-wrap"><table class="tbl"><thead><tr><th>Lead</th><th>Source</th><th>Stage</th><th>Owner</th><th>Intake</th><th>Next action</th></tr></thead><tbody>${leads.map(l=>`<tr class="click" data-act="openlead" data-id="${l.id}"><td><b>${esc(l.name)}</b><br><small style="color:var(--muted)">${l.id} · ${l.phone}</small></td><td>${srcDot(l.source)}</td><td>${stageBadge(l.stage)}</td><td>${l.owner?avatar(l.owner,'sm')+' '+l.owner:'<span class="badge amber">Unassigned</span>'}</td><td>${l.intake}</td><td>${l.next==null?'–':`<span class="badge ${l.next<0?'red':'gray'}">${PK.rel(l.next)}</span>`}</td></tr>`).join('')}</tbody></table></div>`;
  return `<div class="vh"><div><h1>Leads</h1><p>Every enquiry is one traceable record with an owner · drag cards to change stage · target first contact within 30 business minutes</p></div><div style="display:flex;gap:10px;flex-wrap:wrap"><div class="seg" id="lv"><button data-lv="board" class="${leadView==='board'?'active':''}">Board</button><button data-lv="list" class="${leadView==='list'?'active':''}">List</button></div><button class="btn btn-primary" data-act="newlead">${icon('plus',17)} New lead</button></div></div>${leadView==='board'?board:list}`;
}
function moveLead(id, stage){
  const l = PK.leads.find(x=>x.id===id); if(!l || l.stage===stage) return;
  if(stage==='closed') return closeLeadModal(l);
  if(stage==='registered') return registerModal(l);
  if(stage==='assigned' && !l.owner){ l.owner = counsellors[rr++ % counsellors.length]; toast(`Auto-assigned to <b>${l.owner}</b> (round-robin)`); }
  if(!l.owner && stage!=='new'){ l.owner = counsellors[rr++ % counsellors.length]; }
  const from = l.stage; l.stage = stage; l.next = ['assigned','contacted','consult','eligible'].includes(stage) ? 24 : null;
  l.notes.unshift({by:R().user, at:'just now', text:`Stage changed: ${from} → ${stage}`}); audit('Lead stage changed', `${l.id}: ${from} → ${stage}`); refresh();
}
function closeLeadModal(l){
  PK.modal(`<div class="modal-h"><h3>Mark ${esc(l.name)} as lost or deferred</h3></div><div class="modal-b"><div class="field"><label>Outcome</label><select class="select" id="cl-o"><option value="lost">Lost</option><option value="deferred">Deferred</option></select></div><div class="field" id="cl-f"><label>Reason <span class="req">*</span></label><select class="select" id="cl-r"><option value="">Select a reason…</option><option>Chose another country</option><option>Budget</option><option>Not eligible / requirements not met</option><option>No response after follow-ups</option><option>Applying for a later intake</option><option>Other</option></select><span class="err">A reason is required (audit)</span></div><div class="field"><label>Note</label><textarea class="textarea" id="cl-n" style="min-height:70px"></textarea></div><p class="hint">Owner and next action are kept in the record. Lost leads can be reopened.</p></div><div class="modal-f"><button class="btn btn-outline" data-close>Cancel</button><button class="btn btn-navy" id="cl-ok">Save</button></div>`);
  $('#cl-ok').onclick = () => { const r = $('#cl-r').value; if(!r){ $('#cl-f').classList.add('invalid'); return; } l.stage='closed'; l.closed=$('#cl-o').value; l.reason=r; l.next=null; l.notes.unshift({by:R().user,at:'just now',text:`Marked ${l.closed}: ${r}. ${$('#cl-n').value}`}); audit('Lead closed', `${l.id} ${l.closed} – ${r}`); PK.closeModal(); refresh(); toast(`Lead marked ${l.closed}`,'ok'); };
}
function registerModal(l){
  PK.modal(`<div class="modal-h"><h3>Register ${esc(l.name)}</h3></div><div class="modal-b"><p class="notice teal" style="margin-bottom:16px">${icon('shieldcheck',18)}<span>Registration = <b>confirmed paid</b> or <b>authorised fee-waived</b>. This creates the student account and case ID.</span></p><div class="field"><label>Basis <span class="req">*</span></label><select class="select" id="rg-b"><option value="">Select…</option><option>Payment verified by Finance</option><option>Fee waiver authorised by Director</option></select><span class="err">Choose how this registration is confirmed</span></div><div class="field"><label>Receipt / authorisation reference <span class="req">*</span></label><input class="input" id="rg-r" placeholder="e.g. RC-2026-0149"><span class="err">Reference required</span></div></div><div class="modal-f"><button class="btn btn-outline" data-close>Cancel</button><button class="btn btn-primary" id="rg-ok">Confirm registration</button></div>`);
  $('#rg-ok').onclick = () => { const b=$('#rg-b'), r=$('#rg-r'); b.closest('.field').classList.toggle('invalid',!b.value); r.closest('.field').classList.toggle('invalid',!r.value.trim()); if(!b.value||!r.value.trim()) return;
    l.stage='registered'; l.next=null; const id='PK-C-'+String(PK.cases.length+1).padStart(4,'0');
    PK.cases.unshift({id, student:l.name, visa:l.level==='Korean language'?'D-4-1':'D-2', programme:l.level, inst:'To be selected', intake:l.intake, stage:3, owner:l.owner||counsellors[0], due:'2026-12-28', status:'On track', checks:{}});
    l.notes.unshift({by:R().user,at:'just now',text:`Registered (${b.value}, ref ${r.value}). Student account and case ${id} created.`}); audit('Registration confirmed', `${l.id} → ${id}`); PK.closeModal(); refresh(); toast(`Student account created · case <b>${id}</b> opened`,'ok'); };
}
function newLeadModal(){
  PK.modal(`<div class="modal-h"><h3>New lead</h3><button class="btn btn-icon btn-ghost" data-close>${icon('x',20)}</button></div><div class="modal-b"><div class="frow"><div class="field"><label>Full name <span class="req">*</span></label><input class="input" id="nl-n"><span class="err">Required</span></div><div class="field"><label>Phone <span class="req">*</span></label><input class="input" id="nl-p" placeholder="+94 7X XXX XXXX"><span class="err">Enter a valid phone</span></div></div><div class="frow"><div class="field"><label>Source</label><select class="select" id="nl-s">${Object.keys(PK.sources).map(s=>`<option>${s}</option>`).join('')}</select></div><div class="field"><label>Intake</label><select class="select" id="nl-i"><option>Mar 2027</option><option>Sep 2027</option></select></div></div><div class="field"><label class="check"><input type="checkbox" id="nl-c"><span>Consent to contact recorded</span></label><span class="err">Consent is required</span></div><div id="nl-dup"></div></div><div class="modal-f"><button class="btn btn-outline" data-close>Cancel</button><button class="btn btn-primary" id="nl-ok">Create &amp; auto-assign</button></div>`);
  const create = (linkTo) => { const n=$('#nl-n').value.trim(); const id='L-'+(1043+PK.leads.filter(x=>x.id>'L-1042').length); const owner=counsellors[rr++%counsellors.length];
    PK.leads.unshift({id,name:n,phone:$('#nl-p').value,source:$('#nl-s').value,campaign:'manual',stage:'assigned',owner,branch:'Sri Lanka',intake:$('#nl-i').value,level:'Undergraduate',age:0,next:0.5,notes:[{by:'System',at:'just now',text:`Created${linkTo?` and linked to ${linkTo} (repeat enquiry)`:''}. Auto-assigned to ${owner} (round-robin).`}]});
    audit('Lead created', `${id}${linkTo?' linked to '+linkTo:''}`); PK.closeModal(); refresh(); toast(`Lead <b>${id}</b> assigned to <b>${owner}</b> · SLA 30 min`,'ok'); };
  $('#nl-ok').onclick = () => { const n=$('#nl-n'), p=$('#nl-p'), c=$('#nl-c'); n.closest('.field').classList.toggle('invalid',n.value.trim().length<2); p.closest('.field').classList.toggle('invalid',!/^[+\d][\d\s-]{8,}$/.test(p.value.trim())); c.closest('.field').classList.toggle('invalid',!c.checked); if($$('.invalid',$('#pk-overlay')).length) return;
    const dup = PK.leads.find(l=>l.name.toLowerCase()===n.value.trim().toLowerCase());
    if(dup && !$('#nl-dup').dataset.seen){ $('#nl-dup').dataset.seen=1; $('#nl-dup').innerHTML=`<div class="flag">${icon('alert',18)}<div><b>Possible duplicate: ${esc(dup.name)} (${dup.id})</b><br>Review before creating. Repeat enquiries are linked, never silently merged.<div style="margin-top:8px;display:flex;gap:8px"><button class="btn btn-sm btn-navy" id="nl-link">Link as repeat enquiry</button><button class="btn btn-sm btn-outline" id="nl-sep">Different person – create</button></div></div></div>`; $('#nl-link').onclick=()=>create(dup.id); $('#nl-sep').onclick=()=>create(); return; }
    create(); };
}
function openLead(id){
  const l = PK.leads.find(x=>x.id===id); if(!l) return;
  const f = (k,v) => `<dt>${k}</dt><dd>${v}</dd>`;
  PK.modal(`<div style="padding:22px 24px;background:linear-gradient(135deg,var(--navy-900),var(--navy-700));color:#fff"><div style="display:flex;gap:14px;align-items:center">${avatar(l.name,'lg')}<div style="flex:1"><div style="font-size:12px;opacity:.7">${l.id} · ${l.branch}</div><h3 style="color:#fff;font-size:20px">${esc(l.name)}</h3></div><button class="btn btn-icon btn-ghost" style="color:#fff" data-close aria-label="Close">${icon('x',20)}</button></div><div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">${stageBadge(l.stage)}${l.closed?`<span class="badge gray">${l.closed}: ${esc(l.reason||'')}</span>`:''}</div></div>
  <div style="padding:20px 24px"><dl class="kv">${f('Phone',l.phone)}${f('Source',srcDot(l.source))}${f('Campaign',`<code>${l.campaign}</code>`)}${f('Intake',l.intake+' · '+l.level)}${f('Owner',l.owner?avatar(l.owner,'sm')+' '+l.owner:'<span class="badge amber">Unassigned</span>')}${f('Next action',l.next==null?'–':PK.rel(l.next))}</dl>
  <div class="field" style="margin-top:18px"><label>Move to stage</label><select class="select" id="ld-st">${PK.leadStages.map(s=>`<option value="${s.id}" ${s.id===l.stage?'selected':''}>${s.label}</option>`).join('')}</select></div>
  <div class="field"><label>Reassign owner <span class="hint">(reason is logged)</span></label><select class="select" id="ld-ow"><option value="">${l.owner||'Unassigned'}</option>${counsellors.filter(c=>c!==l.owner).map(c=>`<option>${c}</option>`).join('')}</select></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px"><button class="btn btn-sm btn-outline" data-call="Answered">${icon('phone',15)} Log: answered</button><button class="btn btn-sm btn-outline" data-call="No answer">${icon('phone',15)} Log: no answer</button><button class="btn btn-sm btn-wa" data-call="WhatsApp sent">${icon('chat',15)} WhatsApp</button></div>
  <h4 style="margin-bottom:10px">Activity</h4><div class="field"><textarea class="textarea" id="ld-note" style="min-height:64px" placeholder="Add a note…"></textarea></div><button class="btn btn-sm btn-navy" id="ld-add" style="margin-bottom:18px">${icon('plus',15)} Add note</button>
  <div class="tline">${l.notes.length?l.notes.map(n=>`<div class="e"><b>${esc(n.text)}</b><small>${esc(n.by)} · ${n.at}</small></div>`).join(''):'<p class="hint">No activity yet.</p>'}<div class="e"><b>Lead created from ${l.source}</b><small>${PK.rel(-l.age).replace(' overdue',' ago')} · campaign ${l.campaign}</small></div></div></div>`, {drawer:true});
  $('#ld-st').onchange = e => { PK.closeModal(); moveLead(l.id, e.target.value); };
  $('#ld-ow').onchange = e => { const v=e.target.value; if(!v) return; PK.closeModal(); PK.modal(`<div class="modal-h"><h3>Reassign to ${v}</h3></div><div class="modal-b"><div class="field" id="ra-f"><label>Reason <span class="req">*</span></label><input class="input" id="ra-r" placeholder="e.g. Workload balancing"><span class="err">Reason required</span></div></div><div class="modal-f"><button class="btn btn-outline" data-close>Cancel</button><button class="btn btn-navy" id="ra-ok">Reassign</button></div>`); $('#ra-ok').onclick=()=>{ const r=$('#ra-r').value.trim(); if(!r){$('#ra-f').classList.add('invalid');return;} l.notes.unshift({by:R().user,at:'just now',text:`Reassigned ${l.owner||'unassigned'} → ${v}. Reason: ${r}`}); audit('Lead reassigned',`${l.id} → ${v}: ${r}`); l.owner=v; PK.closeModal(); refresh(); openLead(l.id); toast('Owner updated (logged)','ok'); }; };
  $('#ld-add').onclick = () => { const t=$('#ld-note').value.trim(); if(!t) return; l.notes.unshift({by:R().user,at:'just now',text:t}); audit('Note added',l.id); refresh(); openLead(id); };
  $$('[data-call]').forEach(b => b.onclick = () => { l.notes.unshift({by:R().user,at:'just now',text:`Contact attempt: ${b.dataset.call}`}); if(l.stage==='assigned') l.stage='contacted'; l.next=24; audit('Contact logged',`${l.id} – ${b.dataset.call}`); refresh(); openLead(id); toast('Contact logged · next follow-up set in 24 h'); });
}
function bindBoard(){
  $$('.lcard').forEach(c => { c.addEventListener('dragstart', e => { e.dataTransfer.setData('text/plain', c.dataset.id); c.classList.add('drag'); }); c.addEventListener('dragend', () => c.classList.remove('drag')); c.addEventListener('click', () => openLead(c.dataset.id)); });
  $$('.col').forEach(col => { col.addEventListener('dragover', e => { e.preventDefault(); col.classList.add('over'); }); col.addEventListener('dragleave', () => col.classList.remove('over')); col.addEventListener('drop', e => { e.preventDefault(); col.classList.remove('over'); moveLead(e.dataTransfer.getData('text/plain'), col.dataset.stage); }); });
}

/* ================= CASES ================= */
function vCases(){
  const cs = scCases();
  return `<div class="vh"><div><h1>Student cases</h1><p>One student ID, many cases · every stage has an owner, evidence and a next action</p></div><div class="seg"><button class="active">All ${cs.length}</button></div></div>
  <div class="table-wrap"><table class="tbl"><thead><tr><th>Case</th><th>Student</th><th>Visa</th><th>Programme</th><th>Intake</th><th>Progress</th><th>Owner</th><th>Due</th><th>Status</th></tr></thead><tbody>${cs.map(c=>`<tr class="click" onclick="location.hash='#/cases/${c.id}'"><td><b>${c.id}</b></td><td><span style="display:flex;gap:8px;align-items:center">${avatar(c.student,'sm')}${esc(c.student)}</span></td><td><span class="badge blue">${c.visa}</span></td><td>${c.programme}<br><small style="color:var(--muted)">${c.inst}</small></td><td>${c.intake}</td><td>${miniSteps(c.stage)}<br><small style="color:var(--muted)">${c.stage}/11 · ${PK.caseStages[c.stage-1].name}</small></td><td>${c.owner}</td><td><span class="badge ${c.due<TODAY?'red':'gray'}">${fmtD(c.due)}</span></td><td>${statusBadge(c.status)}</td></tr>`).join('')}</tbody></table></div>`;
}
function caseLog(c){ if(!c.log){ c.log=[{text:'Case opened',by:c.owner,at:'12 Dec'}]; for(let i=2;i<=c.stage;i++) c.log.unshift({text:`Stage ${i-1} completed: ${PK.caseStages[i-2].name}`,by:c.owner,at:`${12-Math.min(10,c.stage-i)} Dec`}); } return c.log; }
function vCase(id){
  const c = PK.cases.find(x=>x.id===id); if(!c) return `<p>Case not found. <a href="#/cases">Back</a></p>`;
  const st = PK.caseStages[c.stage-1], checks = (c.checks[c.stage] = c.checks[c.stage] || []), all = checks.length >= st.gate.length;
  const docs = PK.docs.filter(d=>d.caseId===c.id), inv = PK.invoices.find(i=>i.student===c.student);
  const tabs = [['gate','Stage gate'],['docs','Documents ('+docs.length+')'],['fin','Finance'],['log','Timeline']];
  let body = '';
  if(caseTab==='gate') body = c.stage===11&&all ? `<div class="notice teal">${icon('checkc',18)}<span>Final stage complete. Close the case.</span></div>` : `<div class="split"><div><h3 style="margin-bottom:4px">Stage ${c.stage}: ${st.name}</h3><p style="color:var(--muted);margin-bottom:14px">Owner: <b>${st.owner}</b> · tick each exit gate item (evidence is attached in the real system)</p><ul class="gate">${st.gate.map((g,i)=>`<li class="${checks.includes(i)?'ok':''}" data-act="gate" data-id="${c.id}" data-i="${i}"><span class="bx">${checks.includes(i)?icon('check',14):''}</span>${g}</li>`).join('')}</ul>
    ${c.stage===9?`<div class="field" style="margin-top:12px"><label>Visa outcome</label><select class="select"><option>Pending</option><option>Additional documents requested</option><option>Granted</option><option>Refused</option><option>Withdrawn</option></select><span class="hint">“Granted” cannot be saved without verified outcome evidence (gate item above). Reapplication opens a linked new case.</span></div>`:''}
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><button class="btn btn-primary" data-act="advance" data-id="${c.id}" ${all&&c.stage<11?'':'disabled'}>Advance to stage ${Math.min(11,c.stage+1)} ${icon('arrow',16)}</button><button class="btn btn-outline" data-act="exception" data-id="${c.id}" data-kind="hold">Hold</button><button class="btn btn-outline" data-act="exception" data-id="${c.id}" data-kind="withdraw">Withdraw</button></div>${all?'':`<p class="hint" style="margin-top:10px">${icon('lock',13)} ${st.gate.length-checks.length} gate item(s) remaining – the next stage is locked until complete.</p>`}</div>
    <div class="card panel" style="background:var(--navy-50);box-shadow:none"><h3>Case summary</h3><dl class="kv"><dt>Student</dt><dd>${esc(c.student)}</dd><dt>Visa category</dt><dd>${c.visa}</dd><dt>Programme</dt><dd>${c.programme}</dd><dt>Institution</dt><dd>${c.inst}</dd><dt>Intake</dt><dd>${c.intake}</dd><dt>Owner</dt><dd>${c.owner}</dd><dt>Next due</dt><dd>${fmtD(c.due)}</dd></dl><p class="hint" style="margin-top:12px">Requirements snapshot is frozen at shortlist so later catalogue edits do not change this case.</p></div></div>`;
  if(caseTab==='docs') body = docs.length?`<div class="table-wrap"><table class="tbl"><thead><tr><th>Document</th><th>Version</th><th>Status</th><th></th></tr></thead><tbody>${docs.map(d=>`<tr><td><b>${d.type}</b></td><td>v${d.ver}</td><td>${docStatus(d.status)}</td><td style="text-align:right">${R().views.includes('documents')?`<a class="btn btn-sm btn-outline" href="#/documents" data-act="seldoc" data-id="${d.id}">Review</a>`:''}</td></tr>`).join('')}</tbody></table></div>`:'<p class="hint">No documents uploaded for this case yet.</p>';
  if(caseTab==='fin') body = !R().money ? locked('Finance records are visible to Director and Finance roles only. Counsellors and reviewers see case progress, not payment evidence.') : inv ? `<div class="card panel" style="max-width:520px"><h3>${inv.id} <span class="badge ${inv.paid>=inv.total?'green':'amber'}">${inv.paid>=inv.total?'Paid':'Outstanding'}</span></h3><div class="progress"><i style="width:${inv.paid/inv.total*100}%"></i></div><dl class="kv" style="margin-top:14px"><dt>Invoice total</dt><dd>${money(inv.total,inv.cur)}</dd><dt>Paid (verified)</dt><dd>${money(inv.paid,inv.cur)}</dd><dt>Balance</dt><dd>${money(inv.total-inv.paid,inv.cur)}</dd><dt>Due</dt><dd>${inv.due}</dd></dl></div>` : '<p class="hint">No invoice issued for this case.</p>';
  if(caseTab==='log') body = `<div class="tline" style="max-width:560px">${caseLog(c).map(e=>`<div class="e"><b>${esc(e.text)}</b><small>${esc(e.by)} · ${e.at}</small></div>`).join('')}</div>`;
  return `<a href="#/cases" class="btn btn-ghost btn-sm" style="margin-bottom:12px">${icon('back',16)} All cases</a><div class="vh"><div style="display:flex;gap:14px;align-items:center">${avatar(c.student,'lg')}<div><h1>${esc(c.student)}</h1><p>${c.id} · ${c.visa} · ${c.programme} · ${c.intake}</p></div></div><div>${statusBadge(c.status)}</div></div>
  <div class="card panel" style="margin-bottom:18px"><div class="stepper">${PK.caseStages.map(s=>`<div class="st ${s.n<c.stage?'done':s.n===c.stage?'cur':''}"><div class="d">${s.n<c.stage?icon('check',15):s.n}</div>${s.name.replace(' & ',' &amp; ')}</div>`).join('')}</div></div>
  <div class="tabs" id="ctabs">${tabs.map(t=>`<button data-ct="${t[0]}" class="${caseTab===t[0]?'active':''}">${t[1]}</button>`).join('')}</div><div style="padding-top:20px">${body}</div>`;
}
function exceptionModal(c, kind){
  const label = kind==='hold'?'Place on hold':'Withdraw case';
  PK.modal(`<div class="modal-h"><h3>${label}</h3></div><div class="modal-b"><p class="notice" style="margin-bottom:14px">${icon('alert',18)}<span>Exceptions require a reason, owner, next action and create an audit entry.</span></p><div class="field" id="ex-f"><label>Reason <span class="req">*</span></label><textarea class="textarea" id="ex-r" style="min-height:70px"></textarea><span class="err">Reason required</span></div><div class="field"><label>Next action</label><input class="input" id="ex-n" placeholder="e.g. Call guardian on Monday"></div></div><div class="modal-f"><button class="btn btn-outline" data-close>Cancel</button><button class="btn btn-navy" id="ex-ok">${label}</button></div>`);
  $('#ex-ok').onclick = () => { const r=$('#ex-r').value.trim(); if(!r){ $('#ex-f').classList.add('invalid'); return; } c.status = kind==='hold'?'On hold':'Withdrawn'; caseLog(c).unshift({text:`${label}: ${r}. Next: ${$('#ex-n').value||'—'}`,by:R().user,at:'just now'}); audit(label, `${c.id}: ${r}`); PK.closeModal(); refresh(); toast(`${c.id} ${c.status.toLowerCase()} (logged)`,'warn'); };
}

/* ================= DOCUMENTS ================= */
const docStatus = s => ({'under review':'<span class="badge blue">Under review</span>',verified:'<span class="badge green">Verified internally</span>',correction:'<span class="badge red">Correction required</span>',approved:'<span class="badge teal">Approved for submission</span>'}[s]||s);
function vDocs(){
  const d = PK.docs.find(x=>x.id===selDoc) || PK.docs[0];
  const canAct = ['director','manager','reviewer'].includes(roleKey);
  return `<div class="vh"><div><h1>Document review</h1><p>Check completeness and consistency · automated flags assist, a human decides · every version and decision is kept</p></div><span class="badge blue">${PK.docs.filter(x=>x.status==='under review').length} awaiting review</span></div>
  <div class="split" style="grid-template-columns:.8fr 1.2fr"><div class="card" style="overflow:hidden">${PK.docs.map(x=>`<div class="row" style="padding:12px 16px;cursor:pointer;${x.id===d.id?'background:var(--teal-50)':''}" data-act="seldoc" data-id="${x.id}">${avatar(x.student,'sm')}<div class="grow"><b>${x.type}</b><small>${esc(x.student)} · v${x.ver} · ${x.up}</small></div>${docStatus(x.status)}</div>`).join('')}</div>
  <div class="card panel"><div style="display:flex;justify-content:space-between;gap:10px;align-items:start"><div><h3 style="margin:0">${d.type}</h3><small style="color:var(--muted)">${esc(d.student)} · ${d.caseId} · version ${d.ver}${d.expiry?' · expires '+d.expiry:''}</small></div>${docStatus(d.status)}</div>
  <div class="docprev" style="margin:16px 0;max-width:340px">${icon('file',40)}<br>Document preview<br><small>Private file · authenticated short-lived link</small></div>
  ${d.flags.length?`<h4 style="margin-bottom:8px">Automated flags <span class="hint">(assist only – cannot certify authenticity)</span></h4>${d.flags.map(f=>`<div class="flag">${icon('alert',18)}<span>${f}</span></div>`).join('')}`:`<p class="hint" style="margin-bottom:10px">${icon('checkc',14)} No automated flags.</p>`}
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin:14px 0 20px"><button class="btn btn-primary" data-act="docok" data-id="${d.id}" ${canAct&&d.status!=='verified'?'':'disabled'}>${icon('check',16)} Verify</button><button class="btn btn-outline" data-act="doccorr" data-id="${d.id}" ${canAct?'':'disabled'}>Request correction</button><button class="btn btn-outline" data-act="docesc" data-id="${d.id}" ${canAct?'':'disabled'}>Escalate concern</button></div>${canAct?'':`<p class="hint">${icon('lock',13)} Only Reviewer, Branch Manager and Director can decide on documents.</p>`}
  <h4 style="margin-bottom:10px">History</h4><div class="tline">${d.hist.slice().reverse().map(h=>`<div class="e"><b>${esc(h.what)}</b><small>v${h.v} · ${esc(h.who)} · ${h.at}</small></div>`).join('')}</div></div></div>`;
}
function docAction(id, kind){
  const d = PK.docs.find(x=>x.id===id);
  if(kind==='ok'){ d.status='verified'; d.hist.push({v:d.ver,who:R().user,what:'Verified internally',at:'just now'}); audit('Document verified',d.id); refresh(); return toast('Document verified internally'); }
  const title = kind==='corr' ? 'Request correction' : 'Escalate authenticity concern';
  PK.modal(`<div class="modal-h"><h3>${title}</h3></div><div class="modal-b"><div class="field" id="dc-f"><label>${kind==='corr'?'Reason shown to the student':'Concern (internal only)'} <span class="req">*</span></label><textarea class="textarea" id="dc-r" style="min-height:80px" placeholder="${kind==='corr'?'e.g. Page 2 is cut off. Please upload the full page.':'Describe what needs senior review…'}"></textarea><span class="err">A reason is required</span></div><p class="hint">${kind==='corr'?'The student sees this reason in the portal and uploads a new version. The previous version is kept.':'Visible to staff only. The document stays on hold until a senior reviewer decides.'}</p></div><div class="modal-f"><button class="btn btn-outline" data-close>Cancel</button><button class="btn btn-navy" id="dc-ok">Submit</button></div>`);
  $('#dc-ok').onclick = () => { const r=$('#dc-r').value.trim(); if(!r){ $('#dc-f').classList.add('invalid'); return; } if(kind==='corr'){ d.status='correction'; d.reason=r; } d.hist.push({v:d.ver,who:R().user,what:(kind==='corr'?'Correction requested – ':'Escalated – ')+r,at:'just now'}); audit(title,`${d.id}: ${r}`); PK.closeModal(); refresh(); toast(kind==='corr'?'Student notified via portal (queued)':'Escalated to senior reviewer','ok'); };
}

/* ================= FINANCE ================= */
let rcSeq = 149;
function vFin(){
  const sum = c => PK.ledger.filter(x=>x.cur===c&&x.kind==='Company revenue').reduce((a,x)=>a+x.amt,0);
  const out = PK.invoices.reduce((a,i)=>a+i.total-i.paid,0);
  const body = finTab==='ledger' ? `<div class="table-wrap"><table class="tbl"><thead><tr><th>Receipt</th><th>Date</th><th>Student</th><th>Description</th><th>Type</th><th class="num">Amount</th><th>Status</th><th></th></tr></thead><tbody>${PK.ledger.map(x=>`<tr><td><b>${x.id}</b> ${icon('lock',12)}</td><td>${x.date}</td><td>${esc(x.student)}</td><td>${x.desc}${x.rev?` <span class="badge red">reversal</span>`:''}</td><td><span class="badge ${x.kind==='Pass-through'?'violet':'teal'}">${x.kind}</span></td><td class="num ${x.amt<0?'dn':''}"><b>${money(x.amt,x.cur)}</b></td><td><span class="badge ${x.status==='Reconciled'?'green':x.status==='Verified'?'blue':'amber'}">${x.status}</span></td><td>${x.rev||x.reversed?'':`<button class="btn btn-sm btn-ghost" data-act="reverse" data-id="${x.id}">Reverse</button>`}</td></tr>`).join('')}</tbody></table></div><p class="hint" style="margin-top:10px">${icon('lock',13)} Posted transactions cannot be deleted. Corrections are reversals with a reason.</p>`
  : finTab==='inv' ? `<div class="table-wrap"><table class="tbl"><thead><tr><th>Invoice</th><th>Student</th><th class="num">Total</th><th class="num">Paid</th><th class="num">Balance</th><th>Due</th></tr></thead><tbody>${PK.invoices.map(i=>`<tr><td><b>${i.id}</b></td><td>${esc(i.student)}</td><td class="num">${money(i.total,i.cur)}</td><td class="num">${money(i.paid,i.cur)}</td><td class="num"><b>${money(i.total-i.paid,i.cur)}</b></td><td>${i.due}</td></tr>`).join('')}</tbody></table></div>`
  : `<div class="table-wrap"><table class="tbl"><thead><tr><th>Refund</th><th>Student</th><th>Reason</th><th class="num">Amount</th><th>Requested by</th><th>State</th></tr></thead><tbody>${PK.refunds.map(r=>`<tr><td><b>${r.id}</b></td><td>${esc(r.student)}</td><td>${esc(r.reason)}</td><td class="num">${money(r.amt,r.cur)}</td><td>${r.by}</td><td>${r.state==='Approved'?'<span class="badge green">Approved</span>':R().approve?`<button class="btn btn-sm btn-primary" data-act="approve" data-id="${r.id}">Approve</button>`:`<span class="badge amber">Awaiting Director</span>`}</td></tr>`).join('')}</tbody></table></div><p class="hint" style="margin-top:10px">Refunds, discounts and adjustments need approval. Only the Director role can approve in this prototype.</p>`;
  return `<div class="vh"><div><h1>Finance</h1><p>Branch-level responsibility with financial controls · LKR and KRW are never added together</p></div><button class="btn btn-primary" data-act="pay">${icon('plus',17)} Record payment</button></div>
  <div class="kpis" style="grid-template-columns:repeat(4,1fr)"><div class="card kpi"><div class="l">Company revenue (LKR)</div><div class="v" style="font-size:22px">${money(sum('LKR'))}</div><div class="s">collected, excludes pass-through</div></div><div class="card kpi"><div class="l">Company revenue (KRW)</div><div class="v" style="font-size:22px">${money(sum('KRW'),'KRW')}</div><div class="s">collected</div></div><div class="card kpi"><div class="l">Outstanding receivables</div><div class="v" style="font-size:22px">${money(out)}</div><div class="s">${PK.invoices.length} open invoices</div></div><div class="card kpi"><div class="l">Refunds awaiting approval</div><div class="v" style="font-size:22px">${PK.refunds.filter(r=>r.state!=='Approved').length}</div><div class="s">immutable history</div></div></div>
  <div class="tabs" id="ftabs" style="margin-bottom:18px">${[['ledger','Ledger'],['inv','Invoices'],['ref','Refunds']].map(t=>`<button data-ft="${t[0]}" class="${finTab===t[0]?'active':''}">${t[1]}</button>`).join('')}</div>${body}`;
}
function payModal(){
  PK.modal(`<div class="modal-h"><h3>Record payment</h3><button class="btn btn-icon btn-ghost" data-close>${icon('x',20)}</button></div><div class="modal-b"><div class="field"><label>Student</label><select class="select" id="py-s">${PK.cases.map(c=>`<option>${esc(c.student)}</option>`).join('')}</select></div><div class="frow"><div class="field"><label>Type</label><select class="select" id="py-k"><option>Company revenue</option><option>Pass-through</option></select></div><div class="field"><label>Currency</label><select class="select" id="py-c"><option>LKR</option><option>KRW</option></select></div></div><div class="field" id="py-af"><label>Amount <span class="req">*</span></label><input class="input" id="py-a" type="number" min="1"><span class="err">Enter an amount</span></div><div class="field" id="py-bf"><label>Bank / gateway reference <span class="req">*</span></label><input class="input" id="py-b"><span class="err">Reference required for reconciliation</span></div></div><div class="modal-f"><button class="btn btn-outline" data-close>Cancel</button><button class="btn btn-primary" id="py-ok">Record &amp; issue receipt</button></div>`);
  $('#py-ok').onclick = () => { const a=+$('#py-a').value, b=$('#py-b').value.trim(); $('#py-af').classList.toggle('invalid',!(a>0)); $('#py-bf').classList.toggle('invalid',!b); if(!(a>0)||!b) return; const id='RC-2026-0'+(++rcSeq);
    PK.ledger.unshift({id,date:'14 Dec',student:$('#py-s').value,desc:'Payment ('+b+')',kind:$('#py-k').value,cur:$('#py-c').value,amt:a,status:'Pending verification'}); audit('Payment recorded',`${id} ${$('#py-c').value} ${a}`); PK.closeModal(); refresh(); toast(`Receipt <b>${id}</b> issued after verification`,'ok'); };
}
function reverseModal(id){
  PK.modal(`<div class="modal-h"><h3>Reverse ${id}</h3></div><div class="modal-b"><p class="notice" style="margin-bottom:14px">${icon('lock',18)}<span>The original stays on the ledger. A negative reversal entry is posted.</span></p><div class="field" id="rv-f"><label>Reason <span class="req">*</span></label><input class="input" id="rv-r"><span class="err">Reason required</span></div></div><div class="modal-f"><button class="btn btn-outline" data-close>Cancel</button><button class="btn btn-danger" id="rv-ok">Post reversal</button></div>`);
  $('#rv-ok').onclick = () => { const r=$('#rv-r').value.trim(); if(!r){ $('#rv-f').classList.add('invalid'); return; } const o=PK.ledger.find(x=>x.id===id); o.reversed=true; PK.ledger.unshift({...o, id:id+'-R', date:'14 Dec', desc:'Reversal: '+r, amt:-o.amt, status:'Verified', rev:true}); audit('Transaction reversed',`${id}: ${r}`); PK.closeModal(); refresh(); toast('Reversal posted – history preserved','warn'); };
}

/* ================= CATALOGUE ================= */
function vCat(){
  return `<div class="vh"><div><h1>University catalogue</h1><p>Every entry has a source, last-checked date and review date · expired or unverified offers are labelled or unpublished</p></div></div>
  <p class="notice" style="margin-bottom:16px;background:var(--amber-100)">${icon('alert',18)}<span>Sample entries only. Partner status is <b>not verified</b>; do not publish until checked against the official source.</span></p>
  <div class="table-wrap"><table class="tbl"><thead><tr><th>Institution</th><th>City</th><th>Levels</th><th>Intakes</th><th>Verification</th><th>Last checked</th><th>Next review</th><th></th></tr></thead><tbody>${PK.unis.map(u=>`<tr><td><b>${u.name}</b><br><small style="color:var(--muted)">${u.ko}</small></td><td>${u.city}</td><td>${u.levels.length} levels</td><td>${u.intakes.join(' / ')}</td><td>${u.status==='Verified'?'<span class="badge green">Verified · published</span>':'<span class="badge amber">Unverified · labelled sample</span>'}</td><td>${u.checked}</td><td>${u.expires}</td><td style="text-align:right">${u.status==='Verified'?`<button class="btn btn-sm btn-ghost" data-act="unverify" data-id="${u.id}">Unpublish</button>`:`<button class="btn btn-sm btn-outline" data-act="verify" data-id="${u.id}">Mark verified</button>`}</td></tr>`).join('')}</tbody></table></div>`;
}

/* ================= ACCESS ================= */
function vAccess(){
  const M = ['Leads','Cases','Documents','Finance','Dashboard (all)','Config'];
  const mx = {'Director / Super Admin':['y','y','y','y','y','y'],'Branch Manager':['b','b','b','n','b','n'],'Counsellor / Marketing':['o','o','n','n','o','n'],'Admissions / Visa / Reviewer':['n','a','a','n','n','n'],'Finance':['n','r','n','y','n','n'],'Student / Partner':['n','o','o','o','n','n']};
  const cell = c => ({y:`<span class="yes">${icon('checkc',18)}</span>`,n:`<span class="no">${icon('x',16)}</span>`,b:'<span class="part">own branch</span>',o:'<span class="part">own / assigned</span>',a:'<span class="part">assigned</span>',r:'<span class="part">read only</span>'}[c]);
  return `<div class="vh"><div><h1>Access &amp; audit</h1><p>Server-side role and record-level permissions · MFA for staff · no shared accounts · every sensitive action is logged</p></div></div>
  <div class="card panel" style="margin-bottom:18px"><h3>Role matrix</h3><div class="table-wrap" style="border:0"><table class="tbl matrix"><thead><tr><th>Role</th>${M.map(m=>`<th>${m}</th>`).join('')}</tr></thead><tbody>${Object.entries(mx).map(([r,v])=>`<tr><td><b>${r}</b></td>${v.map(c=>`<td>${cell(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>
  <div class="cols c11"><div class="card panel"><h3>Security controls</h3>${[['MFA required for all staff','Planned · Release 1'],['Private file storage, short-lived links','Planned · Release 2'],['Exports are role-limited and logged','Planned · Release 1'],['Daily encrypted backups (RPO 24h / RTO 8h)','Tested before launch'],['Timely account revocation','Planned · Release 1']].map(x=>`<div class="row"><span class="badge teal" style="padding:6px">${icon('shieldcheck',16)}</span><div class="grow"><b>${x[0]}</b><small>${x[1]}</small></div></div>`).join('')}</div>
  <div class="card panel"><h3>Audit log <span class="badge gray">this session</span></h3>${AUDIT.length?AUDIT.slice(0,12).map(a=>`<div class="row"><div class="grow"><b>${esc(a.a)}</b><small>${esc(a.e)} · ${esc(a.actor)} (${esc(a.role)}) · ${a.t.toLocaleTimeString()}</small></div></div>`).join(''):'<p class="hint">Perform actions (move a lead, verify a document, record a payment) and they appear here with actor, role and time.</p>'}</div></div>`;
}

/* ---------- Event delegation ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act],[data-lv],[data-ct],[data-ft]'); if(!t) return;
  const d = t.dataset;
  if(d.lv){ leadView = d.lv; return refresh(); }
  if(d.ct){ caseTab = d.ct; return refresh(); }
  if(d.ft){ finTab = d.ft; return refresh(); }
  switch(d.act){
    case 'newlead': e.preventDefault(); if(location.hash!=='#/leads') location.hash='#/leads'; setTimeout(newLeadModal,60); break;
    case 'openlead': openLead(d.id); break;
    case 'export': audit('Export requested','Dashboard summary'); toast('Export logged in audit trail (role-limited)'); break;
    case 'gate': { const c = PK.cases.find(x=>x.id===d.id), arr = c.checks[c.stage] = c.checks[c.stage]||[], i=+d.i; arr.includes(i)?arr.splice(arr.indexOf(i),1):arr.push(i); refresh(); break; }
    case 'advance': { const c = PK.cases.find(x=>x.id===d.id); const prev=PK.caseStages[c.stage-1].name; c.stage++; caseLog(c).unshift({text:`Stage ${c.stage-1} completed: ${prev}`,by:R().user,at:'just now'}); audit('Case advanced',`${c.id} → stage ${c.stage}`); refresh(); toast(`Advanced to stage ${c.stage}: ${PK.caseStages[c.stage-1].name}`); break; }
    case 'exception': exceptionModal(PK.cases.find(x=>x.id===d.id), d.kind); break;
    case 'seldoc': selDoc = d.id; if(location.hash==='#/documents') refresh(); break;
    case 'docok': docAction(d.id,'ok'); break;
    case 'doccorr': docAction(d.id,'corr'); break;
    case 'docesc': docAction(d.id,'esc'); break;
    case 'pay': payModal(); break;
    case 'reverse': reverseModal(d.id); break;
    case 'approve': { const r = PK.refunds.find(x=>x.id===d.id); r.state='Approved'; audit('Refund approved',r.id); refresh(); toast(`Refund ${r.id} approved – immutable record created`); break; }
    case 'verify': { const u = PK.unis.find(x=>x.id===d.id); u.status='Verified'; u.checked='14 Dec 2026'; u.expires='14 Jun 2027'; audit('Catalogue entry verified',u.name); refresh(); toast(`${u.name} marked verified (review due 14 Jun 2027)`); break; }
    case 'unverify': { const u = PK.unis.find(x=>x.id===d.id); u.status='Unverified'; u.checked='—'; u.expires='—'; audit('Catalogue entry unpublished',u.name); refresh(); break; }
  }
});

go();
PK.proto('admin.html');
window.addEventListener('pk:ready', go);
})();
