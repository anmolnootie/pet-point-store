(function(){
'use strict';
var CFG=window.PP_CONFIG||{}, DEMO=!!CFG.demo, API=CFG.apiUrl||'';
var $=function(id){return document.getElementById(id)};
var tok='', me=null, store='', STORES=[], INFO=null, CORE=null, DASH=undefined, coreAt=0, W=0, page='home';
var svc='Grooming', selDay='', view='cal', wk=0, rfilter='all', q='';
var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
var DOWL=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], MONL=['January','February','March','April','May','June','July','August','September','October','November','December'];
var ICON={home:'<path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/>',calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',chart:'<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',plus:'<path d="M12 5v14M5 12h14"/>',logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',refresh:'<path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',l:'<path d="M15 18l-6-6 6-6"/>',r:'<path d="M9 18l6-6-6-6"/>',alert:'<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/>',groom:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12"/>',clinic:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',cash:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',msg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',check:'<path d="M20 6L9 17l-5-5"/>',cal0:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M9 15l2 2 4-4"/>'};
function ic(n,c){return '<svg class="i'+(c?' '+c:'')+'" viewBox="0 0 24 24" aria-hidden="true">'+ICON[n]+'</svg>'}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function inr(n){n=Number(n);return isFinite(n)?'₹'+n.toLocaleString('en-IN',{maximumFractionDigits:0}):''}
function inrk(n){n=Number(n);if(!isFinite(n))return '';return n>=100000?'₹'+(n/100000).toFixed(n>=1000000?1:2).replace(/\.?0+$/,'')+'L':n>=1000?'₹'+Math.round(n/1000)+'k':'₹'+n}
function p2(n){return(n<10?'0':'')+n}
function pd(s){var p=String(s).split('-');return new Date(Date.UTC(+p[0],+p[1]-1,+p[2]))}
function addD(s,n){var d=pd(s);d.setUTCDate(d.getUTCDate()+n);return d.getUTCFullYear()+'-'+p2(d.getUTCMonth()+1)+'-'+p2(d.getUTCDate())}
var BREEDS={Dog:["Indie / Mixed", "Labrador Retriever", "Golden Retriever", "German Shepherd", "Beagle", "Shih Tzu", "Pug", "Lhasa Apso", "Pomeranian", "Rottweiler", "Doberman", "Siberian Husky", "Cocker Spaniel", "Dachshund", "Boxer", "Great Dane", "Saint Bernard", "Maltese", "Toy Poodle", "Standard Poodle", "French Bulldog", "English Bulldog", "Chihuahua", "Yorkshire Terrier", "Labradoodle", "Cavalier King Charles Spaniel", "Border Collie", "Dalmatian", "Indian Spitz", "Rajapalayam", "Mudhol Hound", "Chippiparai", "Kombai", "Himalayan Sheepdog", "Akita", "Shiba Inu", "Samoyed", "Belgian Malinois", "Bullmastiff", "Pit Bull", "American Bully", "Bichon Frise", "Jack Russell Terrier", "Pekingese", "Chow Chow", "Alaskan Malamute", "Welsh Corgi", "Basset Hound", "Weimaraner", "Other"],Cat:["Indie / Mixed", "Persian", "Himalayan", "Siamese", "Maine Coon", "British Shorthair", "Ragdoll", "Bengal", "Exotic Shorthair", "Scottish Fold", "Sphynx", "Russian Blue", "American Shorthair", "Abyssinian", "Birman", "Bombay", "Other"]};
function dlab(s){var d=pd(s);return DOW[d.getUTCDay()]+' '+d.getUTCDate()+' '+MON[d.getUTCMonth()]}
function dlong(s){var d=pd(s);return DOWL[d.getUTCDay()]+', '+d.getUTCDate()+' '+MONL[d.getUTCMonth()]+' '+d.getUTCFullYear()}
function t12(t){var p=String(t).split(':'),h=+p[0];return (h%12||12)+':'+p[1]+' '+(h<12?'am':'pm')}
function t12s(t){var p=String(t).split(':'),h=+p[0];return (h%12||12)+(p[1]==='00'?'':':'+p[1])+(h<12?'am':'pm')}
function toast(m){var o=$('toast');if(o)o.remove();var t=document.createElement('div');t.id='toast';t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.remove()},2600)}
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k));if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function clearCache(){try{Object.keys(localStorage).filter(function(k){return k.indexOf('pps')===0}).forEach(function(k){localStorage.removeItem(k)})}catch(e){}}
var ckey=function(n){return 'pps3|'+(DEMO?'d|':'')+(me?me.id:'')+'|'+store+'|'+n};
var SC={groom:'var(--groom)',clinic:'var(--clin)'};
var HO=function(){return me&&me.roles.some(function(r){return r==='Owner'||r==='Head Office'})};
var FLOAT=function(){return !!me&&String(me.store||'').toUpperCase()==='ALL'&&!HO()&&me.roles.indexOf('HR')<0}; var pickStore=function(){return me&&(HO()||me.roles.indexOf('HR')>=0||FLOAT())};
var sp=function(){return pickStore()?{store:store}:{}};
var canEdit=function(){return CORE?CORE.L.canEdit:false};
var today=function(){return CORE?CORE.R.dates[0]:''};
var DAYS=function(s){return CORE?(s==='Grooming'?CORE.DG:CORE.DC).days:[]};
var CLR={manager:'#6B7280',vet:'#2B66E0',paravet:'#5B8DEF',head:'#0E9384',groomer:'#14A89A',helper:'#8B5CF6'};

/* ---------- api ---------- */
function call(action,params){
  if(DEMO) return window.PPDemo.call(action,params||{},{me:me,store:store});
  var body=JSON.stringify(Object.assign({action:action,token:tok},params||{}));
  return fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:body}).then(function(r){return r.json()}).then(function(j){
    if(!j.ok){ if(/^SESSION/.test(j.error||'')) logout(); throw new Error(String(j.error||'Something went wrong.').replace(/^SESSION: /,'')); }
    return j;
  });
}
function logout(){ tok=''; me=null; CORE=null; DASH=undefined; sessionStorage.clear(); clearCache(); $('app').classList.add('hide'); $('login').classList.remove('hide'); }

/* ---------- data: one shared bundle for Overview, Appointments and Roster ---------- */
function localToday(){var d=new Date();return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())}
function fetchCore(){
  var t=localToday(), P=sp();
  return Promise.all([call('apptList',Object.assign({from:t,to:addD(t,INFO.days||28)},P)),call('rosterView',Object.assign({days:28},P)),call('apptDays',Object.assign({service:'Grooming'},P)),call('apptDays',Object.assign({service:'Clinic'},P))])
   .then(function(r){return{L:r[0],R:r[1],DG:r[2],DC:r[3]}});
}
function refreshCore(force){
  var my=W; if(!force&&CORE&&Date.now()-coreAt<45000) return Promise.resolve();
  return fetchCore().then(function(c){
    var changed=JSON.stringify(c)!==JSON.stringify(CORE); CORE=c; coreAt=Date.now(); ls(ckey('core'),c);
    if(changed&&my===W) repaint();
  }).catch(function(e){ if(!CORE) $('view').innerHTML='<div class="card"><b>'+esc(e.message)+'</b><p class="mut">Check your connection and press Refresh.</p></div>'; });
}
function refreshDash(){
  return call('dash',sp()).then(function(r){ var b=r.view==='store'?r.store:(r.stores||[]).filter(function(x){return x.code===store})[0]||null;
    var d={b:b,month:r.month}; var ch=JSON.stringify(d)!==JSON.stringify(DASH); DASH=d; ls(ckey('dash'),d); if(ch&&(page==='home'||page==='perf')) repaint();
  }).catch(function(){ if(DASH===undefined){DASH=null; if(page==='perf') repaint();} });
}
function loadInfo(){ return call('apptInfo',sp()).then(function(r){INFO=r;store=r.store.code;$('storeName').textContent=r.store.name;ls('pps3|info|'+(me?me.id:'')+'|'+store,r)}); }

/* ---------- shell ---------- */
var NAV0=[['home','Overview','home'],['appt','Appointments','calendar'],['cust','Customers','heart'],['roster','Team roster','users'],['perf','Numbers','chart']];
var canCust=function(){return me&&me.roles.some(function(r){return r==='Manager'||r==='Owner'||r==='Head Office'})};
var NAV=[];function setNav(){NAV=NAV0.filter(function(n){return n[0]!=='cust'||canCust()})}
var TITLES={home:'Overview',appt:'Appointments',cust:'Customers',roster:'Team roster',perf:'Numbers'};
var CUST,CUSTS=null,cseg='quiet',cq='',chide=true;
function buildNav(){
  setNav();
  var cnt=CORE?CORE.L.rows.filter(function(b){return b.date===today()&&b.status==='Booked'}).length:0;
  $('nav').innerHTML=NAV.map(function(n){return '<a data-p="'+n[0]+'" class="'+(n[0]===page?'on':'')+'">'+ic(n[2])+n[1]+(n[0]==='appt'&&cnt?'<em>'+cnt+'</em>':'')+'</a>'}).join('');
  $('bnav').innerHTML=NAV.map(function(n){return '<a data-p="'+n[0]+'" class="'+(n[0]===page?'on':'')+'">'+ic(n[2])+({'Team roster':'Roster','Appointments':'Bookings','Overview':'Home','Performance':'Sales'}[n[1]]||n[1])+'</a>'}).join('');
  $('pgT').textContent=TITLES[page];
  $('nbtn').classList.toggle('hide',!canEdit()||page==='perf'||page==='cust');
}
function nav(e){var a=e.target.closest('[data-p]');if(!a)return;go(a.getAttribute('data-p'))}
$('nav').onclick=nav;$('bnav').onclick=nav;
function go(p){page=p;W++;buildNav();repaint();window.scrollTo(0,0);refreshCore(false);if(p==='home'||p==='perf')refreshDash();if(p==='perf')refreshSales();if(p==='cust')loadCust()}
function skel(){var b=function(h,w){return '<div class="sk" style="height:'+h+'px;'+(w?'width:'+w:'')+'"></div>'};
  return '<div class="grid g4">'+[1,2,3,4].map(function(){return '<div class="card kpi">'+b(14,'55%')+'<div style="height:10px"></div>'+b(30,'40%')+'<div style="height:8px"></div>'+b(12,'70%')+'</div>'}).join('')+'</div><div class="grid g2" style="margin-top:16px"><div class="card">'+b(16,'30%')+[1,2,3,4].map(function(){return '<div style="height:14px"></div>'+b(44)}).join('')+'</div><div class="card">'+b(16,'40%')+[1,2,3].map(function(){return '<div style="height:14px"></div>'+b(38)}).join('')+'</div></div>'}
function repaint(){
  if(!CORE){ $('view').innerHTML=skel(); return; }
  var a=document.activeElement; if(a&&a.closest&&a.closest('#view')&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)) return;
  var y=window.scrollY; buildNav();
  ({home:pHome,appt:pAppt,cust:pCust,roster:pRoster,perf:pPerf})[page](); window.scrollTo(0,y);
}


/* ---------- customers: who to call or text today ---------- */
var CSEG=[['quiet','Regulars gone quiet','Regular gone quiet','t-bad'],['low','Running low','Running low','t-warn'],['slip','Slipping (30–60 days)','Slipping (30-60 days)','t-warn'],['lapsed','Not seen in 60+ days','Lapsed (60+ days)','t-mut'],['once','Came once, not back','One-time, not back','t-mut'],['new','New, say thanks','New (last 30 days)','t-ok']];
function loadCust(force){
  var my=W; if(!force&&CUST&&Date.now()-(CUSTS||0)<120000) return;
  call('custList',sp()).then(function(r){CUST=r;CUSTS=Date.now();if(my===W&&page==='cust')repaint()}).catch(function(e){CUST={err:e.message};if(page==='cust')repaint()});
}
function why(c){
  var t=[];
  if(c.g==='Regular gone quiet') t.push('Normally buys every '+(c.gap||'few')+' days · last visit '+c.ds+' days ago');
  else if(c.g==='Running low') t.push('Likely running low on '+esc(c.d.split(' | ')[0]));
  else if(c.g==='New (last 30 days)') t.push('First visit '+c.ds+' days ago');
  else if(c.g==='One-time, not back') t.push('Came once, '+c.ds+' days ago');
  else t.push('Last visit '+c.ds+' days ago ('+c.lv+')');
  if(!c.mo&&c.g!=='New (last 30 days)') t.push('no purchase this month');
  return t.join(' · ');
}
function cRow(c,i){
  var wa='https://wa.me/91'+c.m+'?text='+encodeURIComponent(c.msg||'');
  var done=c.c?'<span class="tag t-ok">'+ic('check')+esc(c.c.st)+' · '+esc(c.c.at)+'</span>':'';
  var mk=c.c?'':'<select class="mk" data-i="'+i+'" aria-label="Mark result"><option value="">Mark…</option>'+CUST.statuses.map(function(s){return '<option>'+esc(s)+'</option>'}).join('')+'</select>';
  return '<div class="cu'+(c.c?' dn':'')+'"><div class="cm"><div class="nm">'+esc(c.n||'Customer')+' <span class="mut" style="font-weight:500">· '+c.m+'</span> '+done+'</div>'+
   '<div class="sm" style="color:var(--ink2)">'+why(c)+'</div>'+
   '<div class="mut sm">'+(c.b?'Usually buys: '+esc(c.b.split(' | ').join(', ')):'')+(c.sv?' · Services: '+esc(c.sv.split(' | ').join(', ')):'')+' · '+c.v+' visit'+(c.v>1?'s':'')+' · avg bill '+inr(c.ab)+'</div></div>'+
   '<div class="ca"><a class="btn sec sm" href="tel:+91'+c.m+'">'+ic('phone')+'Call</a><a class="btn sm" style="background:#1F9D55" target="_blank" rel="noopener" href="'+wa+'" data-wa="'+i+'">'+ic('msg')+'WhatsApp</a>'+mk+'</div></div>';
}
function cFilter(sel){return CUST.rows.map(function(c,i){c._i=i;return c}).filter(function(c){return c.g===sel[2]&&!(chide&&c.c)&&(!cq||(c.n+' '+c.m+' '+c.b).toLowerCase().indexOf(cq.toLowerCase())>=0)})}
function cListHtml(list){return (list.length?list.slice(0,150).map(function(c){return cRow(c,c._i)}).join('')+(list.length>150?'<div class="mut sm" style="text-align:center;margin:10px">Showing the first 150 of '+list.length+'. Search to find others.</div>':''):'<div class="empty"><div class="b" style="color:var(--ink2)">Nobody left in this list</div><div class="sm">Pick another chip or untick Hide done.</div></div>')}
function pCust(){
  if(!CUST){ $('view').innerHTML=skel(); loadCust(); return; }
  if(CUST.err){ $('view').innerHTML='<div class="card"><b>'+esc(CUST.err)+'</b><p class="mut">Press Refresh to try again.</p></div>'; return; }
  var sel=CSEG.filter(function(s){return s[0]===cseg})[0]||CSEG[0], n=CUST.counts||{};
  $('pgS').textContent=(CUST.asOf?'Updated '+CUST.asOf+' · ':'')+'one list per day, call or WhatsApp from here';
  var list=cFilter(sel);
  var chips=CSEG.map(function(s){return '<button class="chip '+(cseg===s[0]?'on':'')+'" data-s="'+s[0]+'">'+s[1]+' <b>'+(n[s[2]]||0)+'</b></button>'}).join('');
  var tot=(n['Regular gone quiet']||0)+(n['Running low']||0)+(n['Slipping (30-60 days)']||0);
  $('view').innerHTML='<div class="card" style="margin-bottom:14px;padding:14px 16px"><div class="b">'+tot+' customers to call first</div><div class="mut sm">Regulars who stopped coming, people likely to be running low, and customers slipping away. Start at the top chip and work down.</div></div>'+
   '<div class="row" style="margin-bottom:12px;gap:10px;flex-wrap:wrap"><div class="chips" id="cs">'+chips+'</div><span class="sp"></span><input id="cq" placeholder="Search name or mobile" value="'+esc(cq)+'" style="max-width:230px"><label class="sm mut" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="ch" '+(chide?'checked':'')+' style="width:auto">Hide done</label></div>'+
   '<div class="card" style="padding:4px 16px" id="cl">'+cListHtml(list)+'</div>'+
   '<div class="mut xs" style="margin:12px 2px">Customer numbers are for calling and messaging one to one about their pet. Please do not share this list.</div>';
  $('cs').onclick=function(e){var b=e.target.closest('[data-s]');if(!b)return;cseg=b.getAttribute('data-s');repaint()};
  $('cq').oninput=function(){cq=this.value;$('cl').innerHTML=cListHtml(cFilter(sel))};
  $('ch').onchange=function(){chide=this.checked;rp()};
  $('view').onchange=function(e){var s=e.target.closest('select.mk');if(!s||!s.value)return;var c=CUST.rows[+s.getAttribute('data-i')],st=s.value;s.disabled=true;
    call('custMark',Object.assign({mobile:c.m,status:st},sp())).then(function(){c.c={st:st,by:me.name,at:'today'};toast('Saved: '+st);rp()}).catch(function(er){s.disabled=false;s.value='';toast(er.message)})};
}
function rp(){var a=document.activeElement;if(a&&a.blur)a.blur();repaint()}

/* ---------- shared bits ---------- */
function svcOf(b){return b.service==='Grooming'?'groom':'clinic'}
function typeLabel(b){var t=((INFO&&INFO.services[b.service])||[]).filter(function(x){return x.k===b.type})[0];return t?t.label:b.type}
function evRow(b,edit,showDate){
  var cx=b.status==='Cancelled'||b.status==='No-show', dn=b.status==='Done';
  var tg=b.status==='Booked'?'':'<span class="tag '+(dn?'t-ok':b.status==='Cancelled'?'t-mut':'t-bad')+'">'+esc(b.status)+'</span>';
  var act=edit&&b.status==='Booked'?'<span class="act row" style="gap:6px;flex-wrap:nowrap"><button class="btn ok sm" data-set="'+esc(b.id)+'|Done">Done</button><button class="btn sec sm" data-set="'+esc(b.id)+'|No-show">No-show</button><button class="btn bad sm" data-set="'+esc(b.id)+'|Cancelled">Cancel</button></span>':'<span class="act">'+tg+'</span>';
  return '<div class="ev click'+(dn?' done':'')+(cx?' cx':'')+'" data-bk="'+esc(b.id)+'" tabindex="0"><div class="tm">'+t12(b.start)+'<small>'+(showDate?dlab(b.date):'to '+t12s(b.end))+'</small></div><div class="bar4" style="background:'+SC[svcOf(b)]+'"></div>'+
    '<div><div class="nm">'+esc(b.pet)+' <span class="mut" style="font-weight:500">· '+esc(b.customer)+'</span></div><div class="mut sm">'+esc(typeLabel(b))+' · '+b.mins+' min'+(b.notes?' · <i>'+esc(b.notes)+'</i>':'')+'</div></div>'+act+'</div>';
}
function av(name,cls,size){var p=String(name).replace(/^Dr\.\s*/,'').split(' ');return '<div class="av" style="background:'+(CLR[cls]||'#6B7280')+(size?';width:'+size+'px;height:'+size+'px':'')+'">'+esc((p[0][0]||'')+((p[1]||'')[0]||''))+'</div>'}
function onDuty(R,date){return R.people.filter(function(p){return /\d/.test(p.days[date]||'')})}
function short(c){var m=/^(\d+):(\d+)-(\d+):(\d+)$/.exec(c);if(!m)return c;var f=function(h,mi){h=+h;return (h%12||12)+(mi==='00'?'':':'+mi)};return f(m[1],m[2])+'–'+f(m[3],m[4])}
var CELL={WO:'Off',L:'Leave',A:'Absent',HD:'Half day','?':'Not set'};
function stateTag(d,s){return d.state==='closed'?'<span class="tag t-bad">'+esc(d.note||'Closed')+'</span>':d.state==='limited'?'<span class="tag t-warn">'+esc(d.note)+'</span>':d.state==='full'?'<span class="tag t-bad">Fully booked</span>':'<span class="tag t-ok">'+d.free+' slots free</span>'}
function sLabel(d,s){return d.state==='closed'?'Closed':d.state==='full'?'Full':d.state==='limited'?(s==='Grooming'?'Washes only':'Paravet only'):d.free+' free'}

/* ---------- overview ---------- */
function pHome(){
  var C=CORE,T=today(),edit=canEdit(),rows=C.L.rows.filter(function(b){return b.date===T}),live=rows.filter(function(b){return b.status!=='Cancelled'}),
   g=live.filter(function(b){return b.service==='Grooming'}).length,c=live.length-g,on=onDuty(C.R,T),tot=C.R.people.length,
   leave=C.R.people.filter(function(p){return p.days[T]==='L'}).length,off=tot-on.length-leave,B=DASH&&DASH.b;
  var hr=new Date().getHours(), gr=hr<12?'Good morning':hr<17?'Good afternoon':'Good evening';
  var sn=(INFO&&INFO.store&&INFO.store.name)||'Store';$('pgT').textContent=sn;$('pgS').textContent='Store dashboard · '+dlong(T);document.title=sn+' · Store Desk';
  var k3,k4;
  if(B&&B.last7){ var pc=B.top?Math.min(100,Math.round(B.mtd*100/B.top)):0;
    k3='<div class="card kpi"><div class="k"><span class="ic" style="background:#FFF1EA;color:var(--brand)">'+ic('cash')+'</span>Sales today</div><div class="v">'+(B.filledToday?inr(B.todaySale):'Pending')+'</div><div class="s">'+(B.filledToday?'Day-end report received':'Day-end report not sent yet')+'</div></div>';
    k4='<div class="card kpi"><div class="k"><span class="ic" style="background:#E7F6EE;color:var(--ok)">'+ic('chart')+'</span>Month target</div><div class="v">'+pc+'%</div><div class="s">'+inr(B.mtd)+' of '+inr(B.top)+'</div><div class="bar"><i style="width:'+pc+'%"></i></div></div>';
  } else {
    var fg=C.DG.days[0],fc=C.DC.days[0];
    k3='<div class="card kpi"><div class="k"><span class="ic" style="background:var(--groomb);color:var(--groom)">'+ic('groom')+'</span>Grooming slots free</div><div class="v">'+fg.free+'</div><div class="s">Left today</div></div>';
    k4='<div class="card kpi"><div class="k"><span class="ic" style="background:var(--clinb);color:var(--clin)">'+ic('clinic')+'</span>Clinic slots free</div><div class="v">'+fc.free+'</div><div class="s">Left today</div></div>';
  }
  var kpis='<div class="grid g4"><div class="card kpi"><div class="k"><span class="ic" style="background:#FFF1EA;color:var(--brand)">'+ic('cal0')+'</span>Bookings today</div><div class="v">'+live.length+'</div><div class="s">'+g+' grooming · '+c+' clinic</div></div>'+
   '<div class="card kpi"><div class="k"><span class="ic" style="background:#EEF0FD;color:#5B6BE0">'+ic('users')+'</span>Team on duty</div><div class="v">'+on.length+' <span class="mut" style="font-size:16px;font-weight:600">of '+tot+'</span></div><div class="s">'+off+' off · '+leave+' on leave</div></div>'+k3+k4+'</div>';
  var sched='<div class="card"><div class="hd"><h2>Today\'s schedule</h2><span class="mut sm">'+live.length+' booking'+(live.length===1?'':'s')+'</span><span class="sp"></span><span class="tag t-g">'+ic('groom')+g+'</span><span class="tag t-c">'+ic('clinic')+c+'</span></div>'+
   (rows.length?'<div class="tl">'+rows.map(function(b){return evRow(b,edit)}).join('')+'</div>':'<div class="empty">'+ic('calendar','big')+'<div class="b" style="color:var(--ink2)">No bookings yet today</div><div class="sm">Use “New booking” to add one for a walk-in or phone customer.</div></div>')+'</div>';
  var av7=function(s,arr){return '<div class="b sm" style="margin:2px 0 7px">'+(s==='Grooming'?'Grooming':'Clinic')+'</div><div class="av7">'+arr.days.slice(0,7).map(function(d,i){return '<button class="dc '+d.state+'" data-goday="'+s+'|'+d.date+'"><small>'+(i===0?'Today':DOW[pd(d.date).getUTCDay()])+'</small><b>'+pd(d.date).getUTCDate()+'</b><span>'+(d.state==='closed'?'Closed':d.state==='full'?'Full':d.state==='limited'?'Limited':d.free+' free')+'</span></button>'}).join('')+'</div>'}
  var avail='<div class="card"><div class="hd"><h2>Availability · next 7 days</h2></div>'+av7('Grooming',C.DG)+'<div style="height:14px"></div>'+av7('Clinic',C.DC)+'</div>';
  var al=alerts(); var alh=al.length?'<div class="card"><div class="hd"><h2>Heads-up</h2></div><div class="alerts">'+al.map(function(a){return '<div class="al'+(a.bad?' bad':'')+'">'+ic('alert')+'<div><b>'+esc(a.t)+'</b>'+esc(a.d)+'</div></div>'}).join('')+'</div></div>':'';
  var team='<div class="card"><div class="hd"><h2>Team today</h2><span class="sp"></span><a class="sm b" style="color:var(--brand);cursor:pointer" data-p="roster">Full roster</a></div><div class="ppl">'+C.R.people.map(function(p){var cc=p.days[T]||'',w=/\d/.test(cc);return '<div class="pp'+(w?'':' off')+'">'+av(p.name,p.cls)+'<div><div class="nm">'+esc(p.name)+'</div><div class="rl">'+esc(p.role)+'</div></div><span class="sp"></span>'+(w?'<span class="sh">'+short(cc)+'</span>':'<span class="sh '+cc+'">'+(CELL[cc]||'Off')+'</span>')+'</div>'}).join('')+'</div></div>';
  $('view').innerHTML=kpis+'<div class="grid g2" style="margin-top:16px"><div class="grid" style="align-content:start">'+sched+avail+'</div><div class="grid" style="align-content:start">'+alh+team+'</div></div>';
}
function alerts(){
  var out=[];
  [['Grooming',CORE.DG],['Clinic',CORE.DC]].forEach(function(x){
    var run=null; x[1].days.slice(0,14).forEach(function(d,i){
      var key=(d.state==='closed'||d.state==='limited')?d.note:(d.state==='full'?'Fully booked':'');
      if(run&&run.key===key&&key){run.to=d.date;return}
      if(run) out.push(run); run=key?{s:x[0],key:key,from:d.date,to:d.date,bad:d.state!=='limited'}:null;
    }); if(run) out.push(run);
  });
  out.sort(function(a,b){return a.from<b.from?-1:1});
  return out.slice(0,5).map(function(r){return{t:r.s+' · '+dlab(r.from)+(r.to!==r.from?' – '+dlab(r.to):''),d:r.key,bad:r.bad}});
}
function openDetail(id){
  var b=CORE.L.rows.filter(function(x){return x.id===id})[0]; if(!b) return;
  var m=$('modal'), edit=canEdit(), ph=String(b.phone||'').replace(/\D/g,'').slice(-10);
  var st=b.status, tg=st==='Booked'?'<span class="tag t-ok" style="background:#EEF4FF;color:#2B66E0">Booked</span>':'<span class="tag '+(st==='Done'?'t-ok':st==='Cancelled'?'t-mut':'t-bad')+'">'+esc(st)+'</span>';
  function r(k,v){return '<div class="dr"><span>'+k+'</span><b>'+v+'</b></div>'}
  var acts=edit&&st==='Booked'?'<div class="row" style="gap:8px;margin-top:16px;flex-wrap:wrap"><button class="btn ok" data-set="'+esc(b.id)+'|Done">Mark done</button><button class="btn sec" data-set="'+esc(b.id)+'|No-show">No-show</button><button class="btn bad" data-set="'+esc(b.id)+'|Cancelled">Cancel booking</button></div>':'';
  m.innerHTML='<div class="ov" id="dov"><div class="box" style="max-width:440px"><div class="row"><h2 style="font-size:18px">'+esc(b.pet)+'</h2>'+tg+'<span class="sp"></span><button class="btn sec sm" id="bx">Close</button></div>'+
   '<div class="mut sm" style="margin:2px 0 12px">'+esc(typeLabel(b))+' · '+esc(b.service)+'</div>'+
   '<div class="dl">'+(b.species||b.breed?r('Pet',esc([b.species,b.breed].filter(Boolean).join(' · '))):'')+r('Customer',esc(b.customer))+r('Phone',ph?'<a href="tel:+91'+ph+'">'+ph+'</a> <a class="mut" href="https://wa.me/91'+ph+'" target="_blank" rel="noopener">· WhatsApp</a>':'–')+r('Date',dlong(b.date))+r('Time',t12(b.start)+' to '+t12s(b.end)+' ('+b.mins+' min)')+r('Notes',b.notes?esc(b.notes):'<span class="mut">None</span>')+r('Booking ID','<span class="mut">'+esc(b.id)+'</span>')+'</div>'+acts+'</div></div>';
  $('bx').onclick=function(){m.innerHTML=''}; $('dov').onclick=function(e){if(e.target===this)m.innerHTML=''};
}
document.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.classList&&e.target.classList.contains('ev')&&e.target.getAttribute('data-bk'))openDetail(e.target.getAttribute('data-bk'))});
document.addEventListener('click',function(e){
  var s=e.target.closest('[data-set]'); if(s){ var p=s.getAttribute('data-set').split('|'); if(p[1]==='Cancelled'&&!confirm('Cancel this booking?')) return; s.disabled=true;
    call('apptSet',Object.assign({id:p[0],status:p[1]},sp())).then(function(){$('modal').innerHTML='';toast('Marked '+p[1].toLowerCase());return refreshCore(true)}).catch(function(er){toast(er.message);s.disabled=false}); return; }
  if(e.target.closest('#modal')===null){var v=e.target.closest('[data-bk]'); if(v&&!e.target.closest('a,button')){openDetail(v.getAttribute('data-bk'));return}}
  var g=e.target.closest('[data-goday]'); if(g){ var a=g.getAttribute('data-goday').split('|'); svc=a[0]; selDay=a[1]; view='cal'; go('appt'); return; }
  var l=e.target.closest('a[data-p]'); if(l&&!l.closest('#nav')&&!l.closest('#bnav')) go(l.getAttribute('data-p'));
});

/* ---------- appointments ---------- */
function pAppt(){
  var ds=DAYS(svc); if(!selDay||!ds.some(function(d){return d.date===selDay})) selDay=ds[0].date;
  $('pgS').textContent='Book grooming and clinic slots up to 4 weeks ahead';
  var head='<div class="row" style="margin-bottom:16px"><div class="seg" id="svcSeg"><button data-s="Grooming" class="'+(svc==='Grooming'?'on':'')+'">'+ic('groom')+'Grooming</button><button data-s="Clinic" class="'+(svc==='Clinic'?'on':'')+'">'+ic('clinic')+'Clinic</button></div>'+
    '<div class="seg" id="vSeg"><button data-v="cal" class="'+(view==='cal'?'on':'')+'">Calendar</button><button data-v="list" class="'+(view==='list'?'on':'')+'">List</button></div>'+(view==='list'?'<div class="srch">'+ic('search')+'<input id="q" placeholder="Search customer, pet or phone" value="'+esc(q)+'"></div>':'')+'</div>';
  $('view').innerHTML=head+(view==='cal'?calView(ds):listView());
  $('svcSeg').onclick=function(e){var b=e.target.closest('[data-s]');if(!b)return;svc=b.getAttribute('data-s');selDay='';repaint()};
  $('vSeg').onclick=function(e){var b=e.target.closest('[data-v]');if(!b)return;view=b.getAttribute('data-v');repaint()};
  if($('q')) $('q').oninput=function(){q=this.value;var f=$('lst');f.innerHTML=listRows();};
  document.querySelectorAll('.cd[data-d]').forEach(function(c){c.onclick=function(){selDay=c.getAttribute('data-d');repaint()}});
  document.querySelectorAll('[data-nb]').forEach(function(b){b.onclick=function(){openBook()}});
}
function calView(ds){
  var first=pd(ds[0].date), lead=(first.getUTCDay()+6)%7, cells='',i;
  for(i=0;i<lead;i++) cells+='<div class="cd none"></div>';
  ds.forEach(function(d,i){var dt=pd(d.date);cells+='<button class="cd '+d.state+(d.date===selDay?' sel':'')+(i===0?' today':'')+'" data-d="'+d.date+'"><b>'+dt.getUTCDate()+(dt.getUTCDate()===1||i===0?'<i>'+MON[dt.getUTCMonth()]+'</i>':'')+'</b><small>'+sLabel(d,svc)+'</small>'+(d.booked?'<span class="bk">'+d.booked+'<span class="w"> booked</span></span>':'')+'</button>'});
  var cal='<div class="card"><div class="cal">'+['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(function(x){return '<div class="dh">'+x+'</div>'}).join('')+cells+'</div>'+
   '<div class="leg"><span><i style="background:#F4FBF7;border-color:#C9EAD7"></i>Open</span><span><i style="background:#FFFAEE;border-color:#F3DFAE"></i>Limited</span><span><i style="background:#FEF4F4;border-color:#F4CACC"></i>Fully booked</span><span><i style="background:#F3F4F6;border-color:#E5E7EB"></i>Closed</span><span>Number = bookings that day</span></div></div>';
  var d=ds.filter(function(x){return x.date===selDay})[0], edit=canEdit(), rows=CORE.L.rows.filter(function(b){return b.date===selDay&&b.service===svc});
  var want=svc==='Grooming'?(d.state==='open'||d.state==='full'?['groomer','head']:['groomer','head','helper']):['vet','paravet'];
  var staff=CORE.R.people.filter(function(p){return want.indexOf(p.cls)>=0}), can=edit&&d.state!=='closed'&&d.state!=='full';
  var chips=staff.map(function(p){var c=p.days[selDay],w=c&&/\d/.test(c);return '<div class="pp'+(w?'':' off')+'" style="padding:5px 0">'+av(p.name,p.cls,28)+'<div><div class="nm sm">'+esc(p.name)+'</div><div class="rl xs">'+esc(p.role)+'</div></div><span class="sp"></span>'+(w?'<span class="sh">'+short(c)+'</span>':'<span class="sh '+c+'">'+(CELL[c]||'Off')+'</span>')+'</div>'}).join('');
  var live=rows.filter(function(b){return b.status!=='Cancelled'}).length;
  var pane='<div class="grid narrow" style="align-content:start;position:sticky;top:14px"><div class="card"><div class="hd"><h2>'+dlong(selDay)+'</h2></div><div class="row" style="margin-bottom:10px">'+stateTag(d,svc)+'<span class="mut sm">'+live+' booked</span><span class="sp"></span>'+(edit?'<button class="btn sm" data-nb '+(can?'':'disabled')+'>'+ic('plus')+'New booking</button>':'')+'</div>'+
   '<div class="b sm mut" style="margin:12px 0 2px">On duty for '+(svc==='Grooming'?'grooming':'the clinic')+'</div>'+(chips||'<div class="mut sm">Nobody on the roster for this service.</div>')+'</div>'+
   '<div class="card"><div class="hd"><h2>Bookings</h2></div>'+(rows.length?'<div class="tl">'+rows.map(function(b){return evRow(b,edit)}).join('')+'</div>':'<div class="empty" style="padding:18px 0">No bookings for this day yet.</div>')+'</div></div>';
  return '<div class="grid" style="grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);align-items:start" id="apg">'+cal+pane+'</div><style>@media(max-width:980px){#apg{grid-template-columns:1fr!important}}</style>';
}
function listRows(){
  var s=q.trim().toLowerCase(), rows=CORE.L.rows.filter(function(b){return b.service===svc&&(!s||(b.customer+' '+b.pet+' '+b.phone).toLowerCase().indexOf(s)>=0)}), edit=canEdit(), cur='', h='';
  rows.forEach(function(b){ if(b.date!==cur){cur=b.date;h+='<div class="dg">'+(cur===today()?'Today · ':'')+dlong(cur)+'</div>'} h+=evRow(b,edit,true)});
  return h||'<div class="empty">'+ic('search','big')+'<div class="b" style="color:var(--ink2)">No bookings found</div></div>';
}
function listView(){return '<div class="card" id="lst">'+listRows()+'</div>'}

/* ---------- booking modal ---------- */
function openBook(){
  var m=$('modal'), S=function(){return INFO.services[bk.svc]};
  var bk={svc:svc,date:selDay&&page==='appt'?selDay:today(),type:'',start:'',slots:null,step:1};
  function dayList(){return DAYS(bk.svc)}
  function curDay(){return dayList().filter(function(d){return d.date===bk.date})[0]}
  if(!curDay()||curDay().state==='closed'||curDay().state==='full'){var f=dayList().filter(function(d){return d.state==='open'||d.state==='limited'})[0]; if(f) bk.date=f.date}
  function lvlOk(t){var d=curDay();if(d.state==='limited')return bk.svc==='Grooming'?t.level==='wash':t.level==='clinic';return true}
  function paint(){
    var d=curDay(),t=S().filter(function(x){return x.k===bk.type})[0],body='';
    if(bk.step===1){
      body='<label class="l">Service</label><div class="seg" id="ms" style="margin-bottom:4px"><button data-s="Grooming" class="'+(bk.svc==='Grooming'?'on':'')+'">'+ic('groom')+'Grooming</button><button data-s="Clinic" class="'+(bk.svc==='Clinic'?'on':'')+'">'+ic('clinic')+'Clinic</button></div>'+
       '<label class="l">Date</label><select id="md">'+dayList().map(function(x){var dis=x.state==='closed'||x.state==='full';return '<option value="'+x.date+'" '+(x.date===bk.date?'selected':'')+(dis?' disabled':'')+'>'+dlab(x.date)+' — '+(x.state==='closed'?'closed':x.state==='full'?'fully booked':x.state==='limited'?'limited':x.free+' free')+'</option>'}).join('')+'</select>'+
       (d.state==='limited'?'<div class="al" style="margin-top:10px">'+ic('alert')+'<div>'+esc(d.note)+'</div></div>':'')+
       '<label class="l">What does the pet need?</label><div class="types" id="tp">'+S().map(function(x){return '<button data-k="'+x.k+'" class="'+(bk.type===x.k?'on':'')+'" '+(lvlOk(x)?'':'disabled')+'><b>'+esc(x.label)+'</b><span>'+(x.price?'₹'+x.price.toLocaleString('en-IN')+' · ':'')+x.mins+' min'+(lvlOk(x)?'':' · not available that day')+'</span></button>'}).join('')+'</div>'+
       '<button class="btn lg" id="nx" '+(bk.type?'':'disabled')+'>Choose a time</button>';
    } else if(bk.step===2){
      var sl=bk.slots; body='<div class="sum"><b>'+esc(t.label)+'</b> · '+dlab(bk.date)+' · '+t.mins+' min'+(t.price?' · ₹'+t.price.toLocaleString('en-IN'):'')+'</div>';
      if(!sl) body+='<div class="sk" style="height:120px;margin-top:14px"></div>';
      else if(sl.error) body+='<div class="err">'+esc(sl.error)+'</div>';
      else if(sl.state==='closed'||!sl.slots.length) body+='<div class="al bad" style="margin-top:12px">'+ic('alert')+'<div>'+esc(sl.note||'No times available')+'</div></div>';
      else { var n=sl.slots.filter(function(x){return x.ok}).length; body+='<label class="l">'+n+' free times</label><div class="slots" id="sb">'+sl.slots.map(function(x){return '<button class="sl'+(x.ok?'':' no')+(bk.start===x.t?' on':'')+'" data-t="'+x.t+'" '+(x.ok?'':'disabled')+'>'+t12(x.t)+'</button>'}).join('')+'</div>'; }
      body+='<div class="row" style="margin-top:18px"><button class="btn sec" id="bkb">Back</button><button class="btn sp" id="nx" '+(bk.start?'':'disabled')+'>Continue</button></div>';
    } else {
      body='<div class="sum"><b>'+esc(t.label)+'</b> · '+dlab(bk.date)+' at '+t12(bk.start)+' · '+t.mins+' min'+(t.price?' · ₹'+t.price.toLocaleString('en-IN'):'')+'</div><div class="g2f"><div><label class="l">Customer name</label><input id="bc" maxlength="80" autocomplete="off"></div><div><label class="l">Phone (10 digits)</label><input id="bp" inputmode="numeric" maxlength="14" autocomplete="off"></div></div>'+
       '<label class="l">Pet name</label><input id="bpt" maxlength="60" autocomplete="off">'+(bk.svc==='Clinic'?'<div class="g2f"><div><label class="l">Species</label><select id="bsp"><option>Dog</option><option>Cat</option><option>Other</option></select></div><div><label class="l">Breed</label><input id="bbr" list="bbrL" maxlength="40" autocomplete="off" placeholder="Search or type"><datalist id="bbrL"></datalist></div></div>':'')+'<label class="l">Notes <span class="mut" style="font-weight:500">(optional)</span></label><textarea id="bn" maxlength="200" placeholder="Breed, coat condition, allergies…"></textarea><div class="err" id="be"></div>'+
       '<div class="row" style="margin-top:6px"><button class="btn sec" id="bkb">Back</button><button class="btn sp" id="bgo">Confirm booking</button></div>';
    }
    m.innerHTML='<div class="ov"><div class="box"><div class="row"><h2 style="font-size:18px">New booking</h2><span class="sp"></span><button class="btn sec sm" id="bx">Close</button></div><div class="steps"><i class="on"></i><i class="'+(bk.step>1?'on':'')+'"></i><i class="'+(bk.step>2?'on':'')+'"></i></div><div class="steplab">Step '+bk.step+' of 3 · '+['Service and date','Pick a time','Customer details'][bk.step-1]+'</div>'+body+'</div></div>';
    wire();
  }
  function loadSlots(){bk.slots=null;call('apptSlots',Object.assign({service:bk.svc,type:bk.type,date:bk.date},sp())).then(function(r){bk.slots=r;if(bk.step===2)paint()}).catch(function(er){bk.slots={error:er.message};if(bk.step===2)paint()})}
  function wire(){
    $('bx').onclick=function(){m.innerHTML=''};
    if($('ms')) $('ms').onclick=function(e){var b=e.target.closest('[data-s]');if(!b)return;bk.svc=b.getAttribute('data-s');bk.type='';var f=curDay();if(!f||f.state==='closed'||f.state==='full'){var o=dayList().filter(function(x){return x.state==='open'||x.state==='limited'})[0];if(o)bk.date=o.date}paint()};
    if($('md')) $('md').onchange=function(){bk.date=this.value;bk.type='';paint()};
    if($('tp')) $('tp').onclick=function(e){var b=e.target.closest('[data-k]');if(!b||b.disabled)return;bk.type=b.getAttribute('data-k');paint()};
    if($('sb')) $('sb').onclick=function(e){var b=e.target.closest('[data-t]');if(!b||b.disabled)return;bk.start=b.getAttribute('data-t');paint()};
    if($('bkb')) $('bkb').onclick=function(){bk.step--;paint()};
    if($('nx')) $('nx').onclick=function(){bk.step++;if(bk.step===2){bk.start='';loadSlots()}paint()};
    if($('bsp')){ var fillBr=function(){ var l=BREEDS[$('bsp').value]||[]; $('bbrL').innerHTML=l.map(function(b){return '<option value="'+esc(b)+'">'}).join(''); }; $('bsp').onchange=fillBr; fillBr(); }
    if($('bgo')) $('bgo').onclick=function(){
      if($('bbr')&&$('bbr').value.trim()==='Other'){$('be').textContent='Type the breed name in place of Other.';return}
      var btn=this;$('be').textContent='';btn.disabled=true;btn.textContent='Booking…';
      call('apptBook',Object.assign({service:bk.svc,type:bk.type,date:bk.date,start:bk.start,customer:$('bc').value.trim(),phone:$('bp').value.trim(),pet:$('bpt').value.trim(),species:$('bsp')?$('bsp').value:'',breed:$('bbr')?$('bbr').value.trim():'',notes:$('bn').value.trim()},sp())).then(function(r){
        m.innerHTML='';svc=bk.svc;selDay=bk.date;toast('Booked for '+t12(r.start));return refreshCore(true);
      }).catch(function(er){$('be').textContent=er.message;btn.disabled=false;btn.textContent='Confirm booking';if(/taken|available|offered/i.test(er.message)){bk.step=2;bk.start='';loadSlots();setTimeout(paint,50)}});
    };
  }
  paint();
}
$('nbtn').innerHTML=ic('plus')+'<span class="nbl">New booking</span>';$('nbtn').onclick=function(){openBook()};
$('reload').innerHTML=ic('refresh');$('reload').onclick=function(){refreshCore(true).then(function(){toast('Up to date')});if(page==='home'||page==='perf')refreshDash();if(page==='perf')refreshSales();if(page==='cust')loadCust(true)};
$('out').innerHTML=ic('logout');$('out').onclick=function(){logout();if(DEMO)location.reload()};

/* ---------- roster ---------- */
function pRoster(){
  var R=CORE.R, T=today(), dates=R.dates.slice(wk*7,wk*7+7), F={all:null,doc:['vet','paravet'],groom:['head','groomer','helper'],mgr:['manager']}[rfilter];
  var people=R.people.filter(function(p){return !F||F.indexOf(p.cls)>=0});
  $('pgS').textContent=dlab(dates[0])+' – '+dlab(dates[dates.length-1]);
  var head=dates.map(function(d){var x=pd(d);return '<th class="'+(d===T?'today':'')+'">'+DOW[x.getUTCDay()]+'<b>'+x.getUTCDate()+'</b></th>'}).join('');
  var rows=people.map(function(p){return '<tr><td class="nm"><div class="pp">'+av(p.name,p.cls)+'<div><div class="nm">'+esc(p.name)+'</div><div class="rl">'+esc(p.role)+'</div></div></div></td>'+dates.map(function(d){var c=p.days[d]||'?',w=/\d/.test(c);return '<td class="'+(d===T?'today':'')+'"><span class="sh '+(w?'':(c==='?'?'q':c))+'">'+(w?short(c):(CELL[c]||c))+'</span></td>'}).join('')+'</tr>'}).join('');
  var foot=dates.map(function(d){var n=people.filter(function(p){return /\d/.test(p.days[d]||'')}).length;return '<td class="'+(d===T?'today':'')+'">'+n+'</td>'}).join('');
  var fl=[['all','Everyone'],['doc','Clinic team'],['groom','Grooming team'],['mgr','Manager']];
  $('view').innerHTML='<div class="row" style="margin-bottom:16px"><div class="seg" id="wkSeg"><button data-w="-1" '+(wk===0?'disabled':'')+'>'+ic('l')+'</button><button style="cursor:default">'+(wk===0?'This week':wk===1?'Next week':'In '+wk+' weeks')+'</button><button data-w="1" '+(wk>=3?'disabled':'')+'>'+ic('r')+'</button></div><div class="chips" id="rf">'+fl.map(function(f){return '<button class="chip '+(rfilter===f[0]?'on':'')+'" data-f="'+f[0]+'">'+f[1]+'</button>'}).join('')+'</div></div>'+
   '<div class="card" style="padding:0"><div class="rw"><table><thead><tr><th class="nm" style="text-align:left">Team member</th>'+head+'</tr></thead><tbody>'+(rows||'<tr><td colspan="8" class="mut">No team members found.</td></tr>')+'</tbody><tfoot><tr><td class="nm" style="text-align:left">On duty</td>'+foot+'</tr></tfoot></table></div></div>'+
   '<div class="leg" style="margin-top:14px"><span class="sh" style="min-width:0;padding:2px 8px">10–7</span><span>Working (shift time)</span><span class="sh WO" style="min-width:0;padding:2px 8px">Off</span><span>Weekly off</span><span class="sh L" style="min-width:0;padding:2px 8px">Leave</span><span>On leave</span></div>';
  $('wkSeg').onclick=function(e){var b=e.target.closest('[data-w]');if(!b||b.disabled)return;wk+=+b.getAttribute('data-w');repaint()};
  $('rf').onclick=function(e){var b=e.target.closest('[data-f]');if(!b)return;rfilter=b.getAttribute('data-f');repaint()};
}

/* ---------- performance ---------- */
var SALES={}, salesM='total', salesSel=0, salesAll=false;
function salesKey(){return (salesAll&&HO()?'ALL':store)}
function refreshSales(){
  var my=W;
  var m=NUM_M;
  return call('numDash',m?{month:m}:{}).then(function(r){if(m!==NUM_M)return;var ch=JSON.stringify(r)!==JSON.stringify(NUM_D);NUM_D=r;NUM_C[m||'cur']=r;if(!m){try{ls(ckey('num'),r)}catch(e){}}if(page==='perf'&&my===W){if(numApi&&$('numx')){if(ch){numApi.set(r);numChips()}}else repaint()}}).catch(function(e){if(m!==NUM_M)return;if(!NUM_D||NUM_D.err){NUM_D={err:e.message};if(page==='perf'&&my===W)repaint()}else toast(e.message)});
}
/* Numbers month: '' = this month (the server falls back to last month until this month's register exists); 'YYYY-MM' = a month picked on the chips */
var NUM_D=null, numApi=null, NUM_M='', NUM_C={};
function numThis(){return localToday().slice(0,7)}
function numPrev(ym){var y=+ym.slice(0,4),mo=+ym.slice(5,7)-1;if(mo<1){mo=12;y--}return y+'-'+p2(mo)}
function numLab(ym){return MON[+ym.slice(5,7)-1]+' '+ym.slice(0,4)}
function numChipsHtml(){
  var cm=numThis(),pm=numPrev(cm),S=NUM_D;
  var on=NUM_M||(S&&!S.err&&S.ym)||cm;
  var b=function(ym,extra){return '<button class="chip'+(on===ym?' on':'')+'" data-nm="'+ym+'">'+numLab(ym)+(extra||'')+'</button>'};
  var notYet=!NUM_M&&S&&!S.err&&S.fellBack;
  return b(cm,notYet?' <b>not loaded yet</b>':'')+b(pm);
}
function numChips(){var c=$('numChips');if(c)c.innerHTML=numChipsHtml();$('pgS').textContent=NUM_D&&NUM_D.month?NUM_D.month:''}
function numPick(ym){
  var m=ym===numThis()?'':ym; if(m===NUM_M) return;
  NUM_M=m; NUM_D=NUM_C[m||'cur']||null; numApi=null; repaint(); refreshSales();
}
function numAsk(x,done){
  call('demand',{items:[{product:x.product,sku:'',brand:x.brand||'',mrp:0,qty:1,reason:'Out of stock',urgency:'Normal'}]}).then(function(){toast('Stock demand sent for '+x.product);done(true)}).catch(function(e){toast(e.message);done(false)});
}
function pPerf(){
  $('pgS').textContent=NUM_D&&NUM_D.month?NUM_D.month:'';
  if(DASH===undefined){ $('view').innerHTML=skel(); return; }
  var B=DASH&&DASH.b;
  if(!B||!B.last7){ $('view').innerHTML='<div class="card empty">'+ic('chart','big')+'<div class="b" style="color:var(--ink2)">Store numbers are shown to the store manager and head office</div><div class="sm">Your bookings and roster are on the other tabs.</div></div>'; return; }
  var S=NUM_D; if(!S&&!NUM_M){var c=ls(ckey('num'));if(c&&!c.err&&(c.ym===numThis()||c.fellBack)){S=NUM_D=c}}
  var today=B.filledToday?'Today so far: <b style="color:var(--ink)">'+inr(B.todaySale)+'</b> from the day-end report':'Today: the day-end report is not sent yet';
  var h='<div class="row" style="margin:0 2px 8px;gap:8px"><div class="chips" id="numChips">'+numChipsHtml()+'</div><span class="sp"></span><div class="sm mut">'+today+'</div></div>';
  if(!S) h+='<div class="card"><div class="sk" style="height:220px"></div></div>';
  else if(S.err) h+='<div class="card"><div class="hd"><h2>Store numbers</h2></div><p class="mut sm">'+esc(S.err)+'</p></div>';
  else h+='<div class="card" style="padding:0;overflow:hidden"><div id="numx"></div></div>';
  h+='<div style="margin-top:12px"><div class="card"><div class="hd"><h2>Store health</h2></div><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px">'+
    hl('Open issues',B.issues.open,B.issues.urgent?B.issues.urgent+' urgent':'None urgent',B.issues.urgent)+hl('Stock demands',B.demands.open,B.demands.urgent?B.demands.urgent+' urgent':'None urgent',B.demands.urgent)+
    hl('Google reviews',B.reviews,'This month',0)+'</div></div></div>';
  $('view').innerHTML=h;
  $('numChips').onclick=function(e){var b=e.target.closest('[data-nm]');if(b)numPick(b.getAttribute('data-nm'))};
  numApi=(S&&!S.err&&$('numx')&&window.NUM)?NUM.mount($('numx'),S,{ho:HO(),store:HO()?undefined:String(S.stores&&S.stores[1]?S.stores[1].code:store).toUpperCase(),onAsk:numAsk}):null;
}
function sdbBlock(S,B){
  var today=B.filledToday?'Today: <b style="color:var(--ink)">'+inr(B.todaySale)+'</b> from the day-end report':'Today: day-end report not sent yet';
  if(!S) return '<div class="card"><div class="hd"><h2>Sales</h2></div><div class="sk" style="height:160px"></div></div>';
  if(S.err) return '<div class="card"><div class="hd"><h2>Sales</h2></div><p class="mut sm">'+esc(S.err)+'</p></div>';
  return '<div class="card" style="padding:14px"><div class="hd" style="margin-bottom:6px"><h2>Sales</h2><span class="sp"></span><span class="sm mut">'+today+'</span></div><div id="sdbx"></div></div>';
}
function salesBlock(S,B){
  var ho=HO(), sname=(INFO&&INFO.store&&INFO.store.name)||store;
  var chips=ho?'<div class="chips"><button class="chip'+(salesAll?'':' on')+'" data-sall="0">'+esc(sname)+'</button><button class="chip'+(salesAll?' on':'')+'" data-sall="1">All stores</button></div>':'';
  var today='<div class="sm mut">Today: '+(B.filledToday?'<b style="color:var(--ink)">'+inr(B.todaySale)+'</b> from the day-end report':'day-end report not sent yet')+'</div>';
  if(salesAll) today='';
  if(!S) return '<div class="card"><div class="hd"><h2>Sales this month</h2><span class="sp"></span>'+chips+'</div><div class="sk" style="height:120px"></div></div>';
  if(S.err) return '<div class="card"><div class="hd"><h2>Sales this month</h2><span class="sp"></span>'+chips+'</div><p class="mut sm">'+esc(S.err)+'</p></div>';
  var T=S.totals,G=S.targets,pc=function(a,t){return t>0?Math.max(0,Math.min(100,Math.round(a*100/t))):0};
  var thr=S.through?dlab(S.through):'';
  var y=+S.month.slice(0,4),mo=+S.month.slice(5,7),dim=new Date(y,mo,0).getDate();
  var kp=function(l,col,v,s,p,x){return '<div class="card kpi sk2"><div class="k"><i style="width:9px;height:9px;border-radius:3px;background:'+col+';display:inline-block"></i>'+l+'</div><div class="v">'+v+'</div><div class="s">'+s+'</div>'+(p!=null?'<div class="bar"><i style="width:'+p+'%;background:'+col+'"></i></div>':'')+(x||'')+'</div>'};
  var COL={total:'#E8431F',nootie:'#F58A20',groom:'#0E9384',clinic:'#2B66E0'};
  var h='<div class="card"><div class="hd"><h2>Sales this month</h2><span class="sp"></span>'+chips+'</div><div class="sm mut" style="margin:-4px 0 10px">From the billing register'+(thr?', till '+thr:'')+(salesAll?' · all 8 stores':'')+'.</div>'+
   '<div class="grid g4">'+
    kp('Total sales',COL.total,inr(T.net),(G.net?pc(T.net,G.net)+'% of '+inrk(G.net)+' target':T.bills+' bills'),G.net?pc(T.net,G.net):null)+
    kp('Nootie',COL.nootie,inr(T.nootie),(T.net?Math.round(T.nootie*100/T.net):0)+'% of sales'+(G.nootie?' · '+pc(T.nootie,G.nootie)+'% of target':''),G.nootie?pc(T.nootie,G.nootie):null)+
    kp('Grooming',COL.groom,inr(T.groom),T.groomCases+' cases'+(G.groom?' · '+pc(T.groom,G.groom)+'% of target':''),G.groom?pc(T.groom,G.groom):null)+
    kp('Clinic',COL.clinic,inr(T.clinic),T.vetCases+' vet cases'+(G.clinic?' · '+pc(T.clinic,G.clinic)+'% of target':''),G.clinic?pc(T.clinic,G.clinic):null,'<div class="xs mut" style="margin-top:6px">What counts as clinic is still to be confirmed with the doctors.</div>')+
   '</div><div class="sm mut" style="margin-top:8px">Other products (food and other brands): <b style="color:var(--ink)">'+inr(T.other)+'</b> · '+T.bills+' bills · avg bill '+inr(T.bills?T.net/T.bills:0)+'</div>'+today+'</div>';
  var key={total:1,nootie:2,groom:4,clinic:5}[salesM], tgtM={total:G.net,nootie:G.nootie,groom:G.groom,clinic:G.clinic}[salesM];
  var byD={};S.days.forEach(function(x){byD[x[0]]=x});
  var vals=S.days.map(function(x){return x[key]}), daily=tgtM?tgtM/dim:0, mx=Math.max.apply(null,vals.concat([daily*1.1,1]));
  var bars='';for(var d=1;d<=dim;d++){var x=byD[d],v=x?x[key]:null,hh=v>0?Math.max(2,Math.round(v/mx*100)):0;bars+='<button class="db'+(salesSel===d?' on':'')+(x?'':' nd')+'" data-sd="'+d+'" title="'+d+'"><i style="height:'+hh+'%;background:'+COL[salesM]+'"></i><span>'+((d===1||d%5===0||d===dim)?d:'')+'</span></button>'}
  var tl=daily?Math.round(daily/mx*100):0;
  var det='';
  var sx=salesSel&&byD[salesSel];
  if(sx) det='<div class="sm" style="margin-top:10px;padding:10px 12px;border:1px solid var(--line);border-radius:12px"><b>'+dlab(S.month+'-'+p2(salesSel))+'</b> · Total '+inr(sx[1])+' · Nootie '+inr(sx[2])+' · Grooming '+inr(sx[4])+' ('+sx[7]+') · Clinic '+inr(sx[5])+' ('+sx[8]+') · Other '+inr(sx[3])+' · '+sx[6]+' bills</div>';
  else if(salesSel) det='<div class="sm mut" style="margin-top:10px">No register figures for that day yet.</div>';
  h+='<div class="card" style="margin-top:12px"><div class="hd"><h2>Daily sales</h2><span class="sp"></span><div class="chips">'+[['total','Total'],['nootie','Nootie'],['groom','Grooming'],['clinic','Clinic']].map(function(c){return '<button class="chip'+(salesM===c[0]?' on':'')+'" data-sm="'+c[0]+'">'+c[1]+'</button>'}).join('')+'</div></div>'+
   '<div class="dbars">'+bars+(daily?'<div class="tgt" style="bottom:calc('+tl+'% * (100% - 20px) / 100 + 20px)"><span>'+inrk(Math.round(daily))+' a day</span></div>':'')+'</div>'+
   '<div class="xs mut" style="margin-top:6px">Tap a day to see its split.'+(daily?' Dashed line = daily target.':'')+'</div>'+det+'</div>';
  return h;
}
function dlab(iso){var p=iso.split('-'),M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];return (+p[2])+' '+M[+p[1]-1]}
function hl(l,v,s,warn){return '<div style="border:1px solid var(--line);border-radius:12px;padding:12px 14px"><div class="mut sm">'+l+'</div><div style="font-size:22px;font-weight:700;margin:2px 0">'+v+'</div><span class="tag '+(warn?'t-warn':'t-ok')+'">'+s+'</span></div>'}

/* ---------- start / login ---------- */
var DEMO_ROLES=[['Store manager (Rohini)','Ritu Sharma',['Manager'],'E10','RHN'],['Store manager (Chandigarh)','Simran Kaur',['Manager'],'E10','CHD'],['Helper (Rohini)','Deepak Yadav',['Helper'],'E16','RHN'],['Head office','Anmol Mishra',['Head Office'],'HO1'],['HR (view only)','Riya Kapoor',['HR'],'HR1']];
function start(){
  $('login').classList.add('hide');$('app').classList.remove('hide');
  $('uname').textContent=me.name;$('urole').textContent=me.roles.join(', ');$('uav').textContent=me.name.replace(/^Dr\.\s*/,'').split(' ').map(function(x){return x[0]}).slice(0,2).join('');
  $('demoBox').classList.toggle('hide',!DEMO);$('ribbon').classList.toggle('hide',!DEMO);
  page='home';svc='Grooming';selDay='';wk=0;rfilter='all';q='';CORE=null;DASH=undefined;W++;NUM_D=null;NUM_M='';NUM_C={};numApi=null;
  $('storeSel').classList.toggle('hide',!pickStore());
  var boot=function(){
    INFO=ls('pps3|info|'+me.id+'|'+store)||null; var cc=ls(ckey('core')),cd=ls(ckey('dash')); if(cd) DASH=cd;
    var run=function(){ if(cc&&INFO){CORE=cc;buildNav();repaint()} else {buildNav();repaint()}
      var p=INFO?Promise.resolve():loadInfo(); p.then(function(){ if(INFO&&INFO.store){$('storeName').textContent=INFO.store.name} return refreshCore(true)}).then(function(){buildNav();repaint()}); refreshDash(); };
    if(INFO&&INFO.store) $('storeName').textContent=INFO.store.name; run();
  };
  if(pickStore()){
    var list=DEMO?window.PPDemo.stores:ls('pps3|stores|'+me.id);
    var fin=function(l){STORES=l;$('storeSel').innerHTML=l.map(function(s){return '<option value="'+esc(s.code)+'">'+esc(s.name)+'</option>'}).join('');var hs=(location.hash||'').replace('#','').toUpperCase(),sv=l.some(function(s){return s.code===hs})?hs:sessionStorage.getItem('ps_store');store=(sv&&l.some(function(s){return s.code===sv}))?sv:(l[0]||{}).code;$('storeSel').value=store;boot()};
    if(list&&!FLOAT()) fin(list); else call(FLOAT()?'me':'dash',{}).then(function(r){var l=(r.stores||[]).map(function(s){return{code:s.code,name:s.name}});ls('pps3|stores|'+me.id,l);if(FLOAT()&&r.store&&r.store.code&&!(location.hash||'').replace('#',''))sessionStorage.setItem('ps_store',r.store.code);fin(l)}).catch(function(e){$('view').innerHTML='<div class="card"><b>'+esc(e.message)+'</b></div>'});
  } else { store=DEMO?(DEMO_ROLES[+(sessionStorage.getItem('ppdemo_role')||0)][4]||'RHN'):''; boot(); }
}
$('storeSel').onchange=function(){store=this.value;sessionStorage.setItem('ps_store',store);try{history.replaceState(null,'','#'+store)}catch(e){}INFO=null;CORE=null;DASH=undefined;selDay='';salesSel=0;NUM_C={};if(!HO()){NUM_D=null;numApi=null}W++;start2();if(page==='perf')refreshSales()};
function start2(){ var cc=ls(ckey('core')); INFO=ls('pps3|info|'+me.id+'|'+store); if(cc&&INFO){CORE=cc;buildNav();repaint()} else {$('view').innerHTML=skel()} (INFO?Promise.resolve():loadInfo()).then(function(){$('storeName').textContent=INFO.store.name;return refreshCore(true)}).then(function(){buildNav();repaint()}); refreshDash(); }

/* A reset password has to be replaced before the site opens. */
function mustChange(tkey, done){
  if(DEMO){ done(); return; }
  call('pwStatus',{}).then(function(r){
    if(!r||!r.mustChange){ done(); return; }
    var m=$('modal');
    m.innerHTML='<div class="ov"><div class="box" style="max-width:380px"><h3 style="margin:0 0 4px">Set your own password</h3>'+
      '<div class="mut xs" style="margin-bottom:8px">Your password was reset. Choose a new one that only you know.</div>'+
      '<label class="l">Temporary password</label><input id="mc0" type="password" autocomplete="current-password">'+
      '<label class="l">New password (8 or more characters)</label><input id="mc1" type="password" autocomplete="new-password">'+
      '<label class="l">New password again</label><input id="mc2" type="password" autocomplete="new-password">'+
      '<div class="err" id="mce"></div><div class="row" style="justify-content:flex-end;gap:8px;margin-top:8px"><button class="btn sec" id="mcx">Sign out</button><button class="btn" id="mcok">Save password</button></div></div></div>';
    $('mcx').onclick=function(){ m.innerHTML=''; logout(); };
    $('mcok').onclick=function(){
      var a=$('mc0').value,b=$('mc1').value,c=$('mc2').value; $('mce').textContent='';
      if(b.length<8){ $('mce').textContent='Use 8 or more characters.'; return; }
      if(b!==c){ $('mce').textContent='The two new passwords are not the same.'; return; }
      $('mcok').disabled=true;
      call('changePassword',{old:a,next:b}).then(function(j){ tok=j.token; sessionStorage.setItem(tkey,tok); m.innerHTML=''; done(); })
        .catch(function(e){ $('mce').textContent=e.message; $('mcok').disabled=false; });
    };
  }).catch(function(){ done(); });
}
$('lf').onsubmit=function(ev){
  ev.preventDefault();$('lerr').textContent='';$('lbtn').disabled=true;$('lbtn').textContent='Signing in…';
  fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'login',emp:$('emp').value.trim(),password:$('pw').value})}).then(function(r){return r.json()}).then(function(j){
    if(!j.ok) throw new Error(j.error||'Could not sign in.');
    tok=j.token;me=j.me;sessionStorage.setItem('ps_tok',tok);sessionStorage.setItem('ps_me',JSON.stringify(me));$('pw').value='';mustChange('ps_tok',start);
  }).catch(function(e){$('lerr').textContent=e.message}).then(function(){$('lbtn').disabled=false;$('lbtn').textContent='Sign in'});
};
function init(){
  if(DEMO){
    var s=document.createElement('script');s.src='demo.js?v=4';
    s.onload=function(){
      $('roleSel').innerHTML=DEMO_ROLES.map(function(r,i){return '<option value="'+i+'">'+r[0]+'</option>'}).join('');
      var i=+(sessionStorage.getItem('ppdemo_role')||0);$('roleSel').value=i;var r=DEMO_ROLES[i];me={id:r[3],name:r[1],roles:r[2]};
      $('roleSel').onchange=function(){sessionStorage.setItem('ppdemo_role',this.value);clearCache();sessionStorage.removeItem('ps_store');var r=DEMO_ROLES[+this.value];me={id:r[3],name:r[1],roles:r[2]};start()};
      start();
    };document.head.appendChild(s);return;
  }
  tok=sessionStorage.getItem('ps_tok')||'';try{me=JSON.parse(sessionStorage.getItem('ps_me')||'null')}catch(e){me=null}
  if(tok&&me) start(); else $('login').classList.remove('hide');
}
/* A Store Desk tab left open for days keeps running old code. Look for a newer version now and then, and offer a reload. */
var APPV=(function(){var a=[];document.querySelectorAll('script[src]').forEach(function(x){var m=/([\w-]+\.js)\?v=(\d+)/.exec(x.getAttribute('src')||'');if(m)a.push(m[1]+m[2])});return a.sort().join(',')})();
function verCheck(){
  if(DEMO||!APPV||!window.fetch) return;
  fetch('index.html?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.text():''}).then(function(t){
    var a=[],re=/src="([\w-]+\.js)\?v=(\d+)"/g,m;while((m=re.exec(t||'')))a.push(m[1]+m[2]);
    if(a.length&&a.sort().join(',')!==APPV) verBar();
  }).catch(function(){});
}
function verBar(){
  if($('verBar')) return;
  var d=document.createElement('div');d.id='verBar';
  d.style.cssText='position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:90;background:#1f1a17;color:#fff;border-radius:12px;padding:9px 10px 9px 14px;display:flex;gap:12px;align-items:center;font-size:13.5px;box-shadow:0 6px 24px rgba(0,0,0,.25);max-width:calc(100% - 24px)';
  d.innerHTML='<span>A newer Store Desk is ready.</span><button class="btn sm" id="verGo">Reload</button>';
  document.body.appendChild(d); $('verGo').onclick=function(){location.reload()};
}
setTimeout(verCheck,20000); setInterval(verCheck,15*60*1000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)verCheck()});
init();
})();
