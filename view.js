/* Mi Sedaap: หน้าซุป / Agency / ลูกค้า (ใช้ร่วมกันโดย sup.html, agency.html, client.html) */
(()=>{
'use strict';
const API='https://script.google.com/macros/s/AKfycbygBHRlnJDg2Oc1dnWNBv3sLyrPuen9fhI5zODWrnVQ3O-wl4ru8P_XWrJk-bJTMtaF8w/exec';
const PAGE=document.body.dataset.page,SUP=PAGE==='sup',CLIENT=PAGE==='client',KEY='sedaap:view:'+PAGE;
const TITLE={sup:'ดูแลทีมจัดเรียง',agency:'แดชบอร์ด Agency',client:'รายงานหน้าร้าน'}[PAGE];
const TZ='Asia/Bangkok';
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:`
:root{color-scheme:light;--blue:#0B2A9B;--tint:#E9EEFC;--red:#C00F18;--red-t:#FDEBEB;--gold:#FFC62B;--gold-t:#FFF1C2;--green:#0B7A4B;--green-t:#E2F5EB;--ink:#101A3A;--mute:#566080;--line:#CFD7EA;--bg:#F3F5FB}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:500 16px/1.5 'Anuphan Variable','Noto Sans Thai',system-ui,sans-serif}
button,input,select{font:inherit;color:inherit}button{cursor:pointer}
h1,h2,h3,p{margin:0}h1{font-size:clamp(20px,5.4vw,24px);line-height:1.3}h2{font-size:19px;line-height:1.35}h3{font-size:17px}
:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
.m{color:var(--mute);font-size:14px}
.wrap{max-width:${SUP?'720px':'1180px'};margin:0 auto;padding:0 16px}
header{background:var(--blue);color:#fff;padding:14px 0 16px}
header .r{display:flex;align-items:center;gap:12px;flex-wrap:wrap}header img{width:56px;height:56px;border-radius:12px}
header .r>div{flex:1;min-width:0}header .m{color:#CBD5F7}
.lk{background:none;border:0;color:inherit;text-decoration:underline;text-underline-offset:4px;min-height:44px;font-weight:600;padding:0 6px}
.f{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.f select,.f input,.f button{min-height:44px;border:0;border-radius:10px;padding:0 12px;background:#fff;color:var(--ink);font-weight:600}
.f .seg{display:flex;background:#3450B5;border-radius:10px;padding:3px}
.f .seg button{background:none;color:#fff;min-height:38px;border-radius:8px}
.f .seg button[aria-pressed=true]{background:#fff;color:var(--blue)}
main{padding:18px 0 40px;display:grid;gap:16px}
.box{background:#fff;border:1px solid var(--line);border-radius:14px;padding:16px;min-width:0}
.box>h2{margin-bottom:10px}
.kpi{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));background:#fff;border:1px solid var(--line);border-radius:14px;overflow:hidden;gap:1px;background:var(--line)}
.kpi div{background:#fff;padding:14px 16px}.kpi b{display:block;font-size:30px;line-height:1.25;color:var(--blue);font-weight:700}.kpi b small{display:inline-block;line-height:1.4;font-size:15px;font-weight:500;color:var(--mute)}
.two{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:16px;align-items:start}
.cols{display:flex;align-items:flex-end;gap:2px;height:170px;border-bottom:1px solid var(--line);position:relative}
.cols button{flex:1;max-width:46px;min-width:0;height:100%;border:0;background:none;padding:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:center}
.cols i{display:block;width:100%;max-width:24px;background:var(--blue);border-radius:4px 4px 0 0}
.cols button:hover i,.cols button:focus i{background:#3F66E0}.cols span{font-size:13px;font-weight:600}
.xs{display:flex;justify-content:space-between;font-size:13px;color:var(--mute);margin-top:6px}
.tip{min-height:24px;font-size:14px;font-weight:600;margin-top:4px}
.bar{display:grid;grid-template-columns:minmax(70px,30%) 1fr auto;gap:10px;align-items:center;padding:5px 0}
.bar span{overflow-wrap:anywhere}.bar u{display:block;height:14px}.bar u i{display:block;height:100%;background:var(--blue);border-radius:0 4px 4px 0;min-width:3px}.bar b{font-variant-numeric:tabular-nums}
.tw{overflow-x:auto;margin:0 -16px -16px}table{border-collapse:collapse;width:100%;font-size:15px}
th{text-align:left;font-size:14px;color:var(--mute);font-weight:600;white-space:nowrap;background:var(--bg)}
th,td{padding:10px 12px;border-bottom:1px solid var(--line);vertical-align:top}th:first-child,td:first-child{padding-left:16px}
td.n,th.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}tr:last-child td{border-bottom:0}
td .lk{color:var(--blue);padding:0;min-height:0;text-align:left;text-decoration-thickness:1px}
.tag{display:inline-block;border-radius:7px;padding:2px 8px;font-size:14px;font-weight:600;background:var(--tint);white-space:nowrap}
.tag.g{background:var(--green-t);color:#07573A}.tag.r{background:var(--red-t);color:#8E0B12}.tag.y{background:var(--gold-t);color:#5C4100}
.pics{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.pic{border:0;background:none;padding:0;text-align:left;font-size:14px;line-height:1.4;min-width:0}
.pic img,.pic .ph{display:grid;place-items:center;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:10px;background:var(--tint);margin-bottom:5px;color:var(--mute);font-size:14px}
.iss{padding:12px 0;border-bottom:1px solid var(--line)}.iss:last-child{border:0;padding-bottom:0}
.none{color:var(--mute);padding:8px 0}
.count{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.count button{background:#fff;border:2px solid var(--line);border-radius:14px;padding:10px 6px;text-align:center}.count button[aria-pressed=true]{border-color:var(--blue)}
.count b{display:block;font-size:30px;line-height:1.2;color:var(--blue)}
.tabs{display:flex;border-bottom:2px solid var(--line)}.tabs button{flex:1;background:none;border:0;min-height:48px;font-weight:700;color:var(--mute);border-bottom:4px solid transparent;margin-bottom:-2px}.tabs button[aria-pressed=true]{color:var(--blue);border-color:var(--blue)}
.st .h{display:flex;justify-content:space-between;gap:10px;align-items:center;margin-bottom:6px}
.v{display:flex;gap:12px;align-items:center;width:100%;min-height:58px;background:none;border:0;border-top:1px solid var(--line);text-align:left;padding:8px 0}
.v .t{flex:1;min-width:0}.v .t b{display:block}.v .tm{text-align:right;font-variant-numeric:tabular-nums;font-weight:600;white-space:nowrap}
.v .s{display:flex;gap:5px;flex-wrap:wrap;margin-top:3px}
#dlg{position:fixed;inset:0;background:rgba(7,20,75,.7);display:none;align-items:flex-end;justify-content:center;z-index:9}#dlg.on{display:flex}
#dlg>div{background:#fff;width:100%;max-width:720px;max-height:92vh;overflow:auto;border-radius:18px 18px 0 0;padding:0 16px 28px}
@media(min-width:760px){#dlg{align-items:center}#dlg>div{border-radius:18px}}
#dlg .top{position:sticky;top:0;background:#fff;display:flex;gap:10px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line);z-index:1}#dlg .top h2{flex:1}
#dlg .big{width:100%;border-radius:10px;margin-top:12px;display:block}
dl{display:grid;grid-template-columns:auto 1fr;gap:8px 16px;margin:14px 0 0}dt{color:var(--mute)}dd{margin:0;font-weight:600;overflow-wrap:anywhere}
.btn{background:var(--blue);color:#fff;border:0;border-radius:12px;min-height:54px;font-weight:700;font-size:18px;width:100%}
.login{min-height:100vh;min-height:100dvh;background:var(--blue);color:#fff;display:grid;place-items:center;padding:20px}
.login form{width:100%;max-width:340px;display:grid;gap:14px;text-align:center}.login img{width:130px;height:130px;border-radius:28px;margin:0 auto}
.login input{width:100%;min-height:56px;border:0;border-radius:12px;text-align:center;font-size:20px;font-weight:600;background:#fff;color:var(--ink)}
.login .btn{background:var(--gold);color:var(--ink)}.login .btn:disabled{opacity:.7}.login .e{color:var(--gold);font-weight:600;min-height:24px}
.err{background:var(--red-t);color:#8E0B12;border-radius:12px;padding:12px 14px;font-weight:600}
.dim{opacity:.45;pointer-events:none}
`}));
const root=document.createElement('div');document.body.appendChild(root);
const dlg=Object.assign(document.createElement('div'),{id:'dlg',innerHTML:'<div role="dialog" aria-modal="true"></div>'});document.body.appendChild(dlg);

const esc=v=>String(v??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const num=n=>Number(n||0).toLocaleString('en-US');
const pct=(a,b)=>b?Math.round(a/b*100)+'%':'-';
const th=n=>{const m=String(n).match(/^([^(]*)\((.+)\)\s*$/);return m?m[2]:n};
const ymd=d=>new Date(d).toLocaleDateString('sv-SE',{timeZone:TZ});
const add=(s,n)=>{const d=new Date(s+'T12:00:00+07:00');d.setUTCDate(d.getUTCDate()+n);return ymd(d)};
const day=(s,o)=>new Date(s.length===10?s+'T12:00:00+07:00':s).toLocaleDateString('th-TH',Object.assign({day:'numeric',month:'short',timeZone:TZ},o));
const clock=t=>t?new Date(t).toLocaleTimeString('th-TH',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:TZ}):'';
const mins=v=>Math.max(0,Math.round((new Date(v.outAt||Date.now())-new Date(v.inAt))/6e4));
const dur=m=>m<60?m+' นาที':Math.floor(m/60)+' ชม. '+m%60+' นาที';
const sum=(a,f)=>a.reduce((n,x)=>n+f(x),0);
const by=(a,f)=>a.reduce((o,x)=>((o[f(x)]=o[f(x)]||[]).push(x),o),{});
const OK='เป็นไปตามแผน',planTag=s=>s===OK?'<span class="tag g">ตรงตามแบบ</span>':s==='บางส่วน'?'<span class="tag y">ตรงบางส่วน</span>':'<span class="tag r">ไม่ตรงตามแบบ</span>';

let pin='',D=null,err='',load=false,U={};
{const t=ymd(Date.now());U=SUP?{from:t,to:t,tab:'team',st:''}:{from:t.slice(0,8)+'01',to:t,rg:'month',kind:'',prov:''}}
try{pin=sessionStorage.getItem(KEY)||''}catch(e){}

async function call(fn,...args){
  let t;try{t=await(await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({fn,args:[pin,PAGE,...args]})})).text()}catch(e){throw new Error('เชื่อมต่อไม่ได้ ตรวจอินเทอร์เน็ตแล้วลองอีกครั้ง')}
  let r;try{r=JSON.parse(t)}catch(e){throw new Error('ระบบหลังบ้านตอบกลับไม่ถูกต้อง ลองอีกครั้ง')}
  if(!r.ok)throw new Error(r.error==='คำสั่งไม่ถูกต้อง'?'ระบบหลังบ้านยังเป็นเวอร์ชันเก่า ต้องอัปเดต Visit.gs ก่อน':r.error);return r.result;
}
let seq=0;
async function refresh(){
  const q=++seq;load=true;err='';draw();
  try{const r=await call('viewData',U.from,U.to);if(q!==seq)return;D=r;try{sessionStorage.setItem(KEY,pin)}catch(e){}}
  catch(e){if(q!==seq)return;err=e.message;if(/รหัส/.test(err)){D=null;pin='';try{sessionStorage.removeItem(KEY)}catch(x){}}}
  load=false;draw();
}

/* รูป: โหลดทีละชุดเมื่อต้องแสดง */
const pics={};let job=false;
const pic=(id,cap,cls)=>'<button class="pic" data-a="photo" data-k="'+esc(id)+'" data-c="'+esc(cap.replace(/<[^>]+>/g,' '))+'">'+img(id)+cap+'</button>';
const img=id=>pics[id]?'<img alt="" src="'+pics[id]+'">':'<span class="ph" data-p="'+esc(id)+'">'+(pics[id]===''?'ไม่พบรูป':id?'กำลังโหลด':'ไม่มีรูป')+'</span>';
async function fill(){
  if(job)return;job=true;
  try{for(;;){
    const ids=[...new Set([...document.querySelectorAll('[data-p]')].map(e=>e.dataset.p).filter(i=>i&&pics[i]===undefined))].slice(0,12);
    if(!ids.length)break;
    let r={};try{r=await call('viewPhotos',ids,false)}catch(e){}
    ids.forEach(i=>{pics[i]=r[i]||'';document.querySelectorAll('[data-p="'+i+'"]').forEach(e=>e.outerHTML=img(i))});
  }}finally{job=false}
}
let back=null;
function open(t,h){if(!dlg.classList.contains('on'))back=document.activeElement;dlg.firstChild.innerHTML='<div class="top"><h2>'+t+'</h2><button class="lk" data-a="close">ปิด</button></div>'+h;dlg.classList.add('on');dlg.firstChild.scrollTop=0;dlg.querySelector('[data-a=close]').focus();fill()}
function close(){dlg.classList.remove('on');if(back&&back.isConnected)back.focus()}

function reportHtml(r){
  return '<dl><dt>การจัดเรียง</dt><dd>'+(r.plan?planTag(r.plan.status)+(r.plan.remark?' '+esc(r.plan.remark):''):'-')+'</dd>'+
  '<dt>สินค้าหมด</dt><dd>'+(r.oos.length?r.oos.map(x=>esc(x.sku)+(x.reason?' <span class="m">'+esc(x.reason)+(x.action?', แก้ไข: '+esc(x.action):'')+'</span>':'')).join('<br>'):'ไม่มี จากที่เช็ค '+r.checked+' รายการ')+'</dd>'+
  '<dt>ป้ายและสื่อ</dt><dd>'+(r.posm.map(x=>esc(x[0])+' <span class="tag '+({'มี':'g','ชำรุด':'y'}[x[1]]||'r')+'">'+esc(x[1])+'</span>').join('<br>')||'-')+'</dd>'+
  '<dt>ยอดขาย</dt><dd>'+num(r.actual)+(r.target?' จากเป้า '+num(r.target)+' ('+pct(r.actual,r.target)+')':'')+(r.sales.length?'<br><span class="m">'+r.sales.map(x=>esc(x[0])+' '+num(x[1])).join(', ')+'</span>':'')+'</dd>'+
  '<dt>ปัญหา</dt><dd>'+(r.issues.map(x=>esc(x.type)+': '+esc(x.detail)+(x.action?' <span class="m">อยากให้ช่วย: '+esc(x.action)+'</span>':'')).join('<br>')||'ไม่มี')+'</dd></dl>'+
  (r.plan&&r.plan.photo?'<div class="pics" style="margin-top:14px">'+pic(r.plan.photo,'ชั้นวาง')+'</div>':'');
}
function visitHtml(v){
  const r=D.reports.find(x=>x.id===v.reportId),map=(u,t)=>u?'<a href="'+esc(u)+'" target="_blank" rel="noopener">'+t+'</a>':'<span class="m">ไม่ได้ตำแหน่ง</span>';
  return '<dl><dt>พนักงาน</dt><dd>'+esc(v.staff)+'</dd><dt>เข้า</dt><dd>'+clock(v.inAt)+' น. '+map(v.inMap,'ดูแผนที่')+'</dd><dt>ออก</dt><dd>'+(v.outAt?clock(v.outAt)+' น. '+map(v.outMap,'ดูแผนที่'):v.status==='Cancelled'?'ยกเลิกเช็คอิน':'ยังไม่เช็คเอาท์')+'</dd>'+(v.outAt?'<dt>อยู่ในสาขา</dt><dd>'+dur(mins(v))+'</dd>':'')+'</dl>'+
  '<div class="pics" style="margin-top:14px">'+pic(v.inPhoto,'ตอนเข้า')+(v.outPhoto?pic(v.outPhoto,'ตอนออก'):'')+'</div>'+(r?reportHtml(r):v.status==='Open'?'<p class="m" style="margin-top:14px">รายงานจะขึ้นหลังเช็คเอาท์</p>':'');
}

/* ---------- ซุป ---------- */
const NAME={idle:'ยังไม่เข้า',now:'อยู่ในสาขา',part:'เข้าแล้วบางสาขา',done:'เข้าครบแล้ว'};
function team(){
  return D.staff.map(n=>{
    const all=D.visits.filter(v=>v.staff===n),vs=all.filter(v=>v.status!=='Cancelled'),mine=D.stores.filter(s=>s.staff.toLowerCase()===n.toLowerCase());
    const left=mine.filter(s=>!vs.some(v=>v.storeNo===s.no)),stay=vs.find(v=>v.status==='Open');
    return{n,all,mine,left,s:stay?'now':!vs.length?'idle':left.length?'part':'done'};
  });
}
function supMain(){
  const T=team(),c=k=>T.filter(t=>k.includes(t.s)).length,today=U.from===ymd(Date.now());
  const cnt=[['idle','ยังไม่เข้า',['idle']],['now','อยู่ในสาขา',['now']],['went','ออกแล้ว',['part','done']]];
  const iss=D.reports.filter(r=>r.issues.length||r.oos.length);
  let h='<div class="count">'+cnt.map(x=>'<button data-a="st" data-k="'+x[0]+'" aria-pressed="'+(U.st===x[0])+'"><b>'+c(x[2])+'</b>'+x[1]+'</button>').join('')+'</div>'+
  '<div class="tabs">'+[['team','น้อง '+T.length+' คน'],['iss','ต้องตาม '+iss.length],['pic','รูป']].map(x=>'<button data-a="tab" data-k="'+x[0]+'" aria-pressed="'+(U.tab===x[0])+'">'+x[1]+'</button>').join('')+'</div>';
  if(U.tab==='team'){
    const pick=(cnt.find(x=>x[0]===U.st)||[])[2],O=['now','idle','part','done'];
    const L=T.filter(t=>!pick||pick.includes(t.s)).sort((a,b)=>O.indexOf(a.s)-O.indexOf(b.s));
    h+=L.map(t=>'<section class="box st"><div class="h"><h3>'+esc(t.n)+'</h3><span class="tag '+({now:'y',idle:'r',done:'g'}[t.s]||'')+'">'+NAME[t.s]+' '+(t.mine.length-t.left.length)+'/'+t.mine.length+'</span></div>'+
      t.all.sort((a,b)=>a.inAt<b.inAt?-1:1).map(v=>{const r=D.reports.find(x=>x.id===v.reportId);return '<button class="v" data-a="visit" data-k="'+esc(v.id)+'"><span class="t"><b>'+esc(th(v.store))+'</b><span class="s">'+
        (v.status==='Cancelled'?'<span class="tag">ยกเลิก</span>':v.status==='Open'?'<span class="tag y">'+(today?'อยู่มาแล้ว '+dur(mins(v)):'ไม่ได้เช็คเอาท์')+'</span>':'')+
        (r?(r.plan&&r.plan.status!==OK?planTag(r.plan.status):'')+(r.oos.length?'<span class="tag r">หมด '+r.oos.length+'</span>':'')+(r.issues.length?'<span class="tag r">ปัญหา '+r.issues.length+'</span>':''):'')+'</span></span><span class="tm">'+clock(v.inAt)+' – '+(clock(v.outAt)||'--:--')+'</span></button>'}).join('')+
      (t.left.length?'<p class="m" style="border-top:1px solid var(--line);padding-top:8px">ยังไม่เข้า: '+t.left.map(s=>esc(th(s.name))).join(', ')+'</p>':'')+'</section>').join('')||'<p class="none">ไม่มีน้องในกลุ่มนี้</p>';
  }else if(U.tab==='iss')h+='<section class="box">'+(iss.map(r=>'<div class="iss"><button class="lk" style="color:var(--blue);padding:0;min-height:36px" data-a="report" data-k="'+esc(r.id)+'">'+esc(th(r.store))+'</button> <span class="m">'+esc(r.staff)+' '+clock(r.at)+'</span>'+r.issues.map(x=>'<p><b>'+esc(x.type)+'</b> '+esc(x.detail)+(x.action?' <span class="m">อยากให้ช่วย: '+esc(x.action)+'</span>':'')+'</p>').join('')+(r.oos.length?'<p><b>สินค้าหมด</b> '+r.oos.map(x=>esc(x.sku)+(x.reason?' <span class="m">('+esc(x.reason)+')</span>':'')).join(', ')+'</p>':'')+'</div>').join('')||'<p class="none">ยังไม่มีสินค้าหมดหรือปัญหาที่น้องแจ้ง</p>')+'</section>';
  else{const P=D.visits.filter(v=>v.status!=='Cancelled').flatMap(v=>{const r=D.reports.find(x=>x.id===v.reportId),n=esc(th(v.store))+'<br><span class="m">'+esc(v.staff);return[[v.inPhoto,n+' เข้า '+clock(v.inAt)+'</span>'],r&&r.plan&&[r.plan.photo,n+' ชั้นวาง</span>'],[v.outPhoto,n+' ออก '+clock(v.outAt)+'</span>']].filter(x=>x&&x[0])});
    h+='<section class="box">'+(P.length?'<div class="pics">'+P.map(x=>pic(x[0],x[1])).join('')+'</div>':'<p class="none">วันนี้ยังไม่มีรูป</p>')+'</section>'}
  return h;
}

/* ---------- แดชบอร์ด ---------- */
const pass=x=>(!U.kind||x.kind===U.kind)&&(!U.prov||(D.stores.find(s=>s.no===x.storeNo)||x).province===U.prov);
function dashMain(){
  const R=D.reports.filter(pass),S=D.stores.filter(s=>(!U.kind||s.kind===U.kind)&&(!U.prov||s.province===U.prov));
  const seen=new Set(R.map(r=>r.storeNo)),went=S.filter(s=>seen.has(s.no)).length,chk=sum(R,r=>r.checked),oos=sum(R,r=>r.oos.length);
  const pl=R.filter(r=>r.plan),po=R.flatMap(r=>r.posm),ac=sum(R,r=>r.actual),tg=sum(R,r=>r.target),iss=R.flatMap(r=>r.issues.map(x=>({r,x})));
  let h='<div class="kpi">'+[
    ['สาขาที่เข้าแล้ว',went+' <small>จาก '+S.length+' สาขา</small>'],['รายงานที่ส่ง',num(R.length)],
    ['สินค้าพร้อมขาย',pct(chk-oos,chk)+(chk?' <small>หมด '+num(oos)+'</small>':'')],['จัดเรียงตรงตามแบบ',pct(pl.filter(r=>r.plan.status===OK).length,pl.length)],
    ['ป้ายและสื่อครบ',pct(po.filter(x=>x[1]==='มี').length,po.length)],['ยอดขายเทียบเป้า',pct(ac,tg)+' <small>'+num(ac)+' / '+num(tg)+'</small>']].map(x=>'<div><span class="m">'+x[0]+'</span><b>'+x[1]+'</b></div>').join('')+'</div>';
  if(!R.length)h+='<div class="box"><h2>ยังไม่มีรายงานในช่วงนี้</h2><p class="m">ลองเลือกช่วงวันที่ให้กว้างขึ้น หรือเปลี่ยนตัวกรองด้านบน</p></div>';
  else{
    const g=by(R,r=>ymd(r.at)),days=[];for(let d=U.from;d<=U.to&&days.length<95;d=add(d,1))days.push(d);
    const mx=Math.max(...days.map(d=>(g[d]||[]).length)),few=days.length<=14;
    const o=by(R.flatMap(r=>r.oos),x=>x.sku),ol=Object.keys(o).map(k=>[k,o[k].length]).sort((a,b)=>b[1]-a[1]).slice(0,8);
    h+='<div class="two">'+(days.length>1?'<section class="box"><h2>รายงานที่ส่งแต่ละวัน</h2><div class="cols">'+days.map(d=>{const n=(g[d]||[]).length;return '<button data-tip="'+day(d,{weekday:'long'})+': '+n+' รายงาน" aria-label="'+day(d)+' '+n+' รายงาน">'+(n&&(few||n===mx)?'<span>'+n+'</span>':'')+'<i style="height:'+(n/mx*86)+'%"></i></button>'}).join('')+'</div><div class="xs"><span>'+day(U.from)+'</span><span>'+day(U.to)+'</span></div><p class="tip" id="tip"></p></section>':'')+
    '<section class="box"><h2>สินค้าที่หมดบ่อย</h2>'+(ol.length?ol.map(x=>'<div class="bar"><span>'+esc(x[0])+'</span><u><i style="width:'+x[1]/ol[0][1]*100+'%"></i></u><b>'+x[1]+' ครั้ง</b></div>').join(''):'<p class="none">ไม่พบสินค้าหมดในช่วงนี้</p>')+'</section></div>';
  }
  if(!CLIENT){
    const V=D.visits.filter(v=>v.status!=='Cancelled'&&pass(v)),T=D.staff.map(n=>{const vs=V.filter(v=>v.staff===n),dn=vs.filter(v=>v.outAt),mine=S.filter(s=>s.staff.toLowerCase()===n.toLowerCase());return{n,mine,vs,hit:mine.filter(s=>vs.some(v=>v.storeNo===s.no)).length,avg:dn.length?Math.round(sum(dn,mins)/dn.length):null,miss:vs.filter(v=>!v.outAt&&ymd(v.inAt)<ymd(Date.now())).length}}).filter(t=>t.mine.length||t.vs.length);
    h+='<section class="box"><h2>การเข้างานของทีม</h2><div class="tw"><table><thead><tr><th>พนักงาน</th><th class="n">เช็คอิน</th><th class="n">สาขาที่เข้าแล้ว</th><th class="n">เวลาเฉลี่ยต่อสาขา</th><th class="n">ลืมเช็คเอาท์</th></tr></thead><tbody>'+T.map(t=>'<tr><td>'+esc(t.n)+'</td><td class="n">'+t.vs.length+'</td><td class="n">'+t.hit+' / '+t.mine.length+'</td><td class="n">'+(t.avg===null?'-':dur(t.avg))+'</td><td class="n">'+(t.miss?'<span class="tag r">'+t.miss+'</span>':'0')+'</td></tr>').join('')+'</tbody></table></div></section>';
  }
  const G=by(R,r=>r.storeNo),miss=S.filter(s=>!seen.has(s.no));
  if(R.length){
    h+='<section class="box"><h2>ผลรายสาขา</h2><div class="tw"><table><thead><tr><th>สาขา</th><th>ล่าสุด</th><th>การจัดเรียงล่าสุด</th><th class="n">สินค้าพร้อมขาย</th><th class="n">ป้ายและสื่อ</th><th class="n">ขาย / เป้า</th><th class="n">ปัญหา</th></tr></thead><tbody>'+Object.keys(G).map(k=>G[k].sort((a,b)=>a.at<b.at?1:-1)).sort((a,b)=>a[0].at<b[0].at?1:-1).map(L=>{const r=L[0],c=sum(L,x=>x.checked),p=L.flatMap(x=>x.posm),i=sum(L,x=>x.issues.length);return '<tr><td><button class="lk" data-a="store" data-k="'+esc(r.storeNo)+'">'+esc(th(r.store))+'</button><br><span class="m">Makro '+esc(r.storeNo)+' '+esc(r.province)+'</span></td><td style="white-space:nowrap">'+day(r.at)+'<br><span class="m">'+L.length+' รายงาน</span></td><td>'+(r.plan?planTag(r.plan.status):'-')+'</td><td class="n">'+pct(c-sum(L,x=>x.oos.length),c)+'</td><td class="n">'+pct(p.filter(x=>x[1]==='มี').length,p.length)+'</td><td class="n">'+num(sum(L,x=>x.actual))+' / '+num(sum(L,x=>x.target))+'</td><td class="n">'+(i?'<span class="tag r">'+i+'</span>':'0')+'</td></tr>'}).join('')+'</tbody></table></div></section>'+
    '<div class="two"><section class="box"><h2>ปัญหาที่แจ้ง '+iss.length+' เรื่อง'+(iss.length>10?' (แสดง 10 ล่าสุด)':'')+'</h2>'+(iss.sort((a,b)=>a.r.at<b.r.at?1:-1).slice(0,10).map(({r,x})=>'<div class="iss"><b>'+esc(x.type)+'</b> '+esc(x.detail)+'<br><span class="m">'+esc(th(r.store))+', '+day(r.at)+(x.action?', อยากให้ช่วย: '+esc(x.action):'')+'</span></div>').join('')||'<p class="none">ไม่มีปัญหาที่แจ้งในช่วงนี้</p>')+'</section>'+
    '<section class="box"><h2>สาขาที่ยังไม่ได้เข้า '+miss.length+' สาขา</h2>'+(miss.length?'<p>'+miss.map(s=>esc(th(s.name))).join(', ')+'</p>':'<p class="none">เข้าครบทุกสาขาแล้ว</p>')+'</section></div>'+
    '<section class="box"><h2>รูปชั้นวางล่าสุด</h2><div class="pics">'+pl.filter(r=>r.plan.photo).sort((a,b)=>a.at<b.at?1:-1).slice(0,24).map(r=>pic(r.plan.photo,esc(th(r.store))+'<br><span class="m">'+day(r.at)+'</span>')).join('')+'</div></section>';
  }
  return h;
}

/* ---------- หน้าจอ ---------- */
function draw(){
  if(!D){
    root.innerHTML='<div class="login"><form><img src="icon-512.png" alt="Mi Sedaap"><h1>'+TITLE+'</h1><input id="code" type="password" autocomplete="current-password" placeholder="ใส่รหัส" aria-label="รหัสเข้าใช้งาน" value="'+esc(pin)+'"><p class="e" role="alert">'+esc(err)+'</p><button class="btn"'+(load?' disabled':'')+'>'+(load?'กำลังเข้าระบบ':'เข้าดูข้อมูล')+'</button></form></div>';
    root.querySelector('form').onsubmit=e=>{e.preventDefault();pin=root.querySelector('#code').value.trim();if(pin&&!load)refresh()};
    if(!load)root.querySelector('#code').focus();return;
  }
  const t=ymd(Date.now()),pr=[...new Set(D.stores.map(s=>s.province))].filter(Boolean).sort();
  const f=SUP?'<button data-a="day" data-k="-1" aria-label="วันก่อนหน้า">‹</button><input type="date" data-c="day" value="'+U.from+'" max="'+t+'" aria-label="เลือกวัน">'+(U.from<t?'<button data-a="day" data-k="1" aria-label="วันถัดไป">›</button><button data-a="today">วันนี้</button>':'')
   :'<div class="seg">'+[['today','วันนี้'],['week','7 วัน'],['month','เดือนนี้'],['own','เลือกเอง']].map(x=>'<button data-a="rg" data-k="'+x[0]+'" aria-pressed="'+(U.rg===x[0])+'">'+x[1]+'</button>').join('')+'</div>'+(U.rg==='own'?'<input type="date" data-c="from" value="'+U.from+'" aria-label="ตั้งแต่วันที่"><input type="date" data-c="to" value="'+U.to+'" aria-label="ถึงวันที่">':'')+
    '<select data-c="kind" aria-label="ประเภทพนักงาน">'+[['','จัดเรียงและ Promoter'],['M','จัดเรียง'],['P','Promoter']].map(x=>'<option value="'+x[0]+'"'+(U.kind===x[0]?' selected':'')+'>'+x[1]+'</option>').join('')+'</select><select data-c="prov" aria-label="จังหวัด"><option value="">ทุกจังหวัด</option>'+pr.map(p=>'<option'+(U.prov===p?' selected':'')+'>'+esc(p)+'</option>').join('')+'</select>';
  root.innerHTML='<header><div class="wrap"><div class="r"><img src="icon-192.png" alt="Mi Sedaap"><div><h1>'+TITLE+'</h1><p class="m">'+(load?'กำลังโหลดข้อมูล':'ข้อมูลเมื่อ '+clock(D.updatedAt)+' น.')+'</p></div><button class="lk" data-a="reload">โหลดใหม่</button><button class="lk" data-a="logout">ออก</button></div><div class="f">'+f+'</div></div></header><div class="wrap"><main'+(load?' class="dim"':'')+'>'+(err?'<p class="err" role="alert">'+esc(err)+'</p>':'')+(SUP?supMain():dashMain())+'</main></div>';
  fill();
}
const ACT={
 reload:refresh,close,logout(){pin='';D=null;err='';try{sessionStorage.removeItem(KEY)}catch(e){}draw()},
 day(k){U.from=U.to=add(U.from,+k);refresh()},today(){U.from=U.to=ymd(Date.now());refresh()},
 st(k){U.st=U.st===k?'':k;U.tab='team';draw()},tab(k){U.tab=k;draw()},
 rg(k){U.rg=k;const t=ymd(Date.now());if(k==='own')return draw();U.to=t;U.from=k==='today'?t:k==='week'?add(t,-6):t.slice(0,8)+'01';refresh()},
 visit(k){const v=D.visits.find(x=>x.id===k);open(esc(th(v.store)),visitHtml(v))},
 report(k){const r=D.reports.find(x=>x.id===k),v=D.visits&&D.visits.find(x=>x.reportId===k);open(esc(th(r.store)),v?visitHtml(v):reportHtml(r))},
 store(k){const L=D.reports.filter(r=>r.storeNo===k).sort((a,b)=>a.at<b.at?1:-1);open(esc(th(L[0].store)),L.slice(0,10).map(r=>'<h3 style="margin-top:18px">'+day(r.at,{weekday:'long'})+' '+clock(r.at)+' น.'+(r.staff?' <span class="m">'+esc(r.staff)+'</span>':'')+'</h3>'+reportHtml(r)).join('<hr style="border:0;border-top:1px solid var(--line);margin:18px 0 0">'))},
 async photo(k,b){if(!k)return;const c=b.dataset.c;open(esc(c),"<img class=\"big\" alt=\"\" src=\""+(pics[k]||"")+"\"><p class=\"none\" id=\"pl\">กำลังโหลดรูปใหญ่</p>");let r={};try{r=await call("viewPhotos",[k],true)}catch(e){}const p=document.getElementById("pl");if(!p)return;if(r[k]){dlg.querySelector(".big").src=r[k];p.remove()}else p.textContent="เปิดรูปนี้ไม่ได้"}
};
document.addEventListener('click',e=>{if(e.target===dlg)return close();const b=e.target.closest('[data-a]');if(b)ACT[b.dataset.a](b.dataset.k,b)});
document.addEventListener('change',e=>{const k=e.target.dataset.c,v=e.target.value;if(!k||e.target.tagName==='BUTTON')return;if(k==='kind'||k==='prov'){U[k]=v;return draw()}if(!v)return;if(k==='day')U.from=U.to=v;else U[k]=v;refresh()});
const tip=e=>{const b=e.target.closest&&e.target.closest('[data-tip]'),t=document.getElementById('tip');if(b&&t)t.textContent=b.dataset.tip};
document.addEventListener('pointerover',tip);document.addEventListener('focusin',tip);
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
if(SUP)setInterval(()=>{if(D&&!load&&!document.hidden&&!dlg.classList.contains('on')&&U.from===ymd(Date.now()))refresh()},18e4);
draw();if(pin)refresh();
})();
