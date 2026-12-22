/* Mi Sedaap: หน้าซุป / Agency / ลูกค้า (ใช้ร่วมกันโดย sup.html, agency.html, client.html) */
(()=>{
'use strict';
const API='https://script.google.com/macros/s/AKfycbygBHRlnJDg2Oc1dnWNBv3sLyrPuen9fhI5zODWrnVQ3O-wl4ru8P_XWrJk-bJTMtaF8w/exec';
const PAGE=document.body.dataset.page,SUP=PAGE==='sup',CLIENT=PAGE==='client',OPEN=!SUP,KEY='sedaap:view:'+PAGE;
const TZ='Asia/Bangkok',LOC=CLIENT?'en-GB':'th-TH';
const L=(t,e)=>CLIENT?e:t;                       // หน้าลูกค้าเป็นภาษาอังกฤษ
const EN={'สินค้า':'Product','โปรโมชั่น':'Promotion','ราคา':'Price','พื้นที่ Shelf / Display':'Shelf / display space','อื่น ๆ':'Other','หมดทั้งสาขา':'Out of stock in the store','มีหลังร้าน รอเติม':'In back store, awaiting refill','สั่งแล้ว รอของส่ง':'Ordered, awaiting delivery','สาขาไม่รับสินค้านี้':'Not listed at this store','มี':'Available','ไม่มี':'Missing','ชำรุด':'Damaged'};
const tr=v=>CLIENT&&EN[v]||v;
const TITLE={sup:'ดูแลทีมจัดเรียง',agency:'แดชบอร์ดทีมจัดเรียง',client:'Merchandiser Dashboard'}[PAGE];
document.title='Mi Sedaap '+TITLE;document.documentElement.lang=L('th','en');
/* หัวข้อเดียวกับที่น้องทำในแอป */
const STEP=[L('ถ่ายรูปชั้นวาง','Shelf photos and planogram'),L('เช็คสินค้าบนชั้น','On-shelf availability'),L('เช็คป้ายและสื่อ','POSM check'),L('แจ้งปัญหา','Issues reported')];

document.head.appendChild(Object.assign(document.createElement('style'),{textContent:`
:root{color-scheme:light;--blue:#1C41C4;--deep:#0B2A9B;--tint:#EEF2FD;--red:#C00F18;--red-t:#FDECEC;--gold:#FFC62B;--gold-t:#FFF3CC;--green:#0B7A4B;--green-t:#E4F6ED;--ink:#101A3A;--mute:#566080;--line:#DFE5F3}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:#F7F9FE;color:var(--ink);font:500 16px/1.5 'Anuphan Variable','Noto Sans Thai',system-ui,sans-serif}
button,input,select{font:inherit;color:inherit}button{cursor:pointer}
h1,h2,h3,p{margin:0}h1{font-size:clamp(20px,5.4vw,25px);line-height:1.3;color:var(--deep)}h2{font-size:21px;line-height:1.35;color:var(--deep)}h3{font-size:17px}
:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
.m{color:var(--mute);font-size:14px;font-weight:500}
.wrap{max-width:${SUP?'720px':'1120px'};margin:0 auto;padding:0 18px}
header{border-bottom:1px solid var(--line);padding:14px 0;background:#fff}
header .r{display:flex;align-items:center;gap:12px}header img{width:54px;height:54px;border-radius:12px}header .r>div{flex:1;min-width:0}
.lk{background:none;border:0;color:var(--blue);text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px;min-height:44px;font-weight:600;padding:0 6px}
.f{display:flex;flex-wrap:wrap;gap:12px;margin-top:14px;align-items:end}
.f label{display:grid;gap:3px;font-size:14px;color:var(--mute);flex:1 1 170px;min-width:0;max-width:260px}
.f select,.f input{min-height:48px;width:100%;border:1.5px solid #B9C4E0;border-radius:10px;padding:0 12px;background:#fff;color:var(--ink);font-size:16px;font-weight:600}
.f button{min-height:48px;border:1.5px solid var(--blue);border-radius:10px;background:#fff;color:var(--blue);padding:0 18px;font-weight:600}
.f button:disabled{border-color:var(--line);color:#7C86A3;cursor:default}
.box{border:1.5px solid #B9C6E6;border-radius:16px;padding:18px;background:#fff;min-width:0}
.grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}@media(max-width:820px){.grid2{grid-template-columns:minmax(0,1fr)}}
.alb{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:16px;margin-top:14px}.alb .pic{border:1.5px solid #B9C6E6;border-radius:14px;padding:8px 8px 12px}.ph0{aspect-ratio:1;border:2px dashed #C9D3EA;border-radius:14px}
main{padding:20px 0 60px;display:grid;grid-template-columns:minmax(0,1fr);gap:18px}main.dim{opacity:.45;pointer-events:none}
.top4{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px}
.top4 b{display:block;font-size:38px;line-height:1.2;font-weight:700;color:var(--deep);font-variant-numeric:tabular-nums}
.sec>.hd{display:flex;gap:12px;align-items:center;margin-bottom:4px}.sec>.hd i{flex:none;width:34px;height:34px;border-radius:50%;background:var(--blue);color:#fff;font-style:normal;font-weight:700;display:grid;place-items:center}
.sec>p.m:not(.hd+p){margin-left:0}.sec>.hd+p.m{margin:0 0 16px 46px}

/* แท่ง 3 มิติ: กล่องใสคือ 100% แท่งทึบคือค่าจริง */
.cols{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(118px,30%),1fr));gap:26px 10px;padding-top:12px;align-items:start}.col .tag{white-space:normal;line-height:1.35}
.col{border:0;background:none;padding:0;text-align:center;display:block;perspective:900px;min-width:0;cursor:default}
.cub,.fil{position:absolute;left:0;bottom:0;width:48px;transform-style:preserve-3d}
.hold{display:block;position:relative;width:48px;height:176px;margin:14px auto 26px;transform-style:preserve-3d;transform:rotateX(-14deg) rotateY(-32deg);transition:transform .7s cubic-bezier(.2,.9,.3,1.2)}
.col:hover .hold,.col:focus-visible .hold,.col.on .hold{transform:rotateX(-14deg) rotateY(38deg)}
.cub{height:100%}.fil{height:var(--h);transition:height 1.3s cubic-bezier(.3,.8,.3,1)}
.hold s{position:absolute;left:0;top:0;width:48px;height:100%;text-decoration:none;backface-visibility:hidden}
.hold s:nth-child(1){transform:translateZ(24px)}.hold s:nth-child(2){transform:rotateY(90deg) translateZ(24px)}.hold s:nth-child(3){transform:rotateY(-90deg) translateZ(24px)}
.hold s:nth-child(4){height:48px;top:-24px;transform:rotateX(90deg)}
.cub s{background:rgba(28,65,196,.055);border:1px solid rgba(28,65,196,.38);backface-visibility:visible}
.fil s:nth-child(1){background:linear-gradient(var(--a),var(--b))}.fil s:nth-child(2),.fil s:nth-child(3){background:var(--c)}.fil s:nth-child(4){background:var(--t)}
.blue{--a:#3E66E8;--b:#1C41C4;--c:#12309B;--t:#8AA5FB}.green{--a:#22B573;--b:#0E8A55;--c:#0A6A41;--t:#7FE0B2}.gold{--a:#FFD25A;--b:#F2AE0B;--c:#C58A00;--t:#FFE9A8}.red{--a:#EE4850;--b:#C9151F;--c:#980D15;--t:#FBA3A8}
.col b{display:block;font-size:25px;line-height:1.2;color:var(--deep);font-variant-numeric:tabular-nums}.col .nm{display:block;font-weight:600;line-height:1.35;overflow-wrap:anywhere;padding:0 4px}
.cols.c3{grid-template-columns:repeat(3,minmax(0,1fr))}@media(min-width:1000px){.cols.c5{grid-template-columns:repeat(5,minmax(0,1fr))}.c5 .nm{font-size:15px}}
.tw{overflow-x:auto;margin:6px -18px -8px;padding:0 18px}tr:last-child td{border-bottom:0}table{border-collapse:collapse;width:100%;font-size:15px}
th{text-align:left;font-size:14px;color:var(--mute);font-weight:600;white-space:nowrap}
th,td{padding:12px 14px 12px 0;border-bottom:1px solid var(--line);vertical-align:top}
td.n,th.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
td .lk{padding:0;min-height:0;text-align:left}
.tag{display:inline-block;border-radius:7px;padding:2px 9px;font-size:14px;font-weight:600;background:var(--tint);white-space:nowrap}
.tag.g{background:var(--green-t);color:#07573A}.tag.r{background:var(--red-t);color:#8E0B12}.tag.y{background:var(--gold-t);color:#5C4100}
.pics{display:grid;grid-template-columns:repeat(auto-fill,minmax(138px,1fr));gap:14px 12px}
.pic{border:0;background:none;padding:0;text-align:left;font-size:15px;line-height:1.4;min-width:0}
.pic .ph{border:1.5px dashed #B9C6E6}.pic:disabled{cursor:default;color:var(--mute)}.pic img,.pic .ph{display:grid;place-items:center;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:10px;background:var(--tint);margin-bottom:6px;color:var(--mute);font-size:14px}
.iss{padding:12px 0;border-bottom:1px solid var(--line)}
.none{color:var(--mute);padding:6px 0}
summary{cursor:pointer;font-weight:600;color:var(--blue);min-height:44px;display:flex;align-items:center}
.count{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.count button{background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:10px 6px;text-align:center}.count button[aria-pressed=true]{border-color:var(--blue);background:var(--tint)}
.count b{display:block;font-size:30px;line-height:1.2;color:var(--deep)}
.tabs{display:flex;border-bottom:1.5px solid var(--line)}.tabs button{flex:1;background:none;border:0;min-height:48px;font-weight:700;color:var(--mute);border-bottom:3px solid transparent;margin-bottom:-1.5px}.tabs button[aria-pressed=true]{color:var(--blue);border-color:var(--blue)}
main.sup{gap:18px}
.st{border:1.5px solid #B9C6E6;border-radius:16px;padding:16px;background:#fff}.st .h{display:flex;justify-content:space-between;gap:10px;align-items:center;margin-bottom:8px}
.vis{border-top:1px solid var(--line);padding:12px 0}
.v{display:flex;gap:12px;align-items:center;width:100%;min-height:48px;background:none;border:0;text-align:left;padding:0 0 10px}
.v .t{flex:1;min-width:0}.v .t b{display:block;color:var(--blue);text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px}.v .s{display:flex;gap:5px;flex-wrap:wrap;margin-top:3px}
.io{display:grid;grid-template-columns:1fr 1fr;gap:12px}.io .pic{text-align:center;font-weight:600}
#dlg{position:fixed;inset:0;background:rgba(16,26,58,.6);display:none;align-items:flex-end;justify-content:center;z-index:9}#dlg.on{display:flex}
#dlg>div{background:#fff;width:100%;max-width:720px;max-height:92vh;overflow:auto;border-radius:18px 18px 0 0;padding:0 18px 28px}
@media(min-width:760px){#dlg{align-items:center}#dlg>div{border-radius:18px}}
#dlg .top{position:sticky;top:0;background:#fff;display:flex;gap:10px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line);z-index:1}#dlg .top h2{flex:1}
#dlg .big{width:100%;border-radius:10px;margin-top:12px;display:block}
dl{display:grid;grid-template-columns:auto 1fr;gap:8px 16px;margin:14px 0 0}dt{color:var(--mute)}dd{margin:0;font-weight:600;overflow-wrap:anywhere}
.btn{background:var(--blue);color:#fff;border:0;border-radius:12px;min-height:54px;font-weight:700;font-size:18px;width:100%}.btn:disabled{opacity:.6}
.mid{min-height:100vh;min-height:100dvh;display:grid;place-content:center;justify-items:center;gap:20px;padding:20px;text-align:center;font-weight:600}
.mid img{width:120px;height:120px;border-radius:27px}.mid form{width:min(340px,86vw);display:grid;gap:14px;justify-items:center}
.mid input{width:100%;min-height:56px;border:1.5px solid #B9C4E0;border-radius:12px;text-align:center;font-size:20px;font-weight:600}
.mid .wait img{animation:beat 1.4s ease-in-out infinite}@keyframes beat{50%{transform:scale(1.07)}}
.e{color:var(--red);font-weight:600;min-height:24px}.err{background:var(--red-t);color:#8E0B12;border-radius:12px;padding:12px 14px;font-weight:600}
/* ผิวนูน */
body{background:#E8EDF9}
.box,.st,.count button,.alb .pic{border:1px solid #C6D1EC;background:linear-gradient(#fff,#F3F6FE);box-shadow:inset 0 1.5px 0 #fff,inset 0 -2px 0 #DCE4F7,0 1px 2px rgba(16,26,58,.10),0 5px 9px -2px rgba(16,26,58,.09),0 18px 30px -14px rgba(28,65,196,.34)}
.box,.st{border-radius:20px}.box{padding:20px}
header{background:linear-gradient(#fff,#F6F8FE);box-shadow:0 8px 22px -14px rgba(28,65,196,.45);position:relative;border-bottom-color:#C6D1EC}
header img,.mid img{box-shadow:0 2px 3px rgba(16,26,58,.25),0 9px 16px -6px rgba(11,42,155,.55)}
.f select,.f input{border:1px solid #B4C1E3;background-color:#F1F4FD;box-shadow:inset 0 2px 4px rgba(16,26,58,.13),0 1px 0 #fff}
.f button{border:1px solid #B4C1E3;background:linear-gradient(#fff,#E6ECFB);box-shadow:inset 0 1.5px 0 #fff,0 2px 0 #B4C1E3,0 7px 12px -5px rgba(28,65,196,.45)}
.f button:active,.count button:active,.alb .pic:active{transform:translateY(2px);box-shadow:inset 0 2px 5px rgba(16,26,58,.2)}
.f button:disabled{background:#EEF1FA;box-shadow:none;transform:none}
.btn{background:linear-gradient(#3E66E8,#1C41C4);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.4),0 3px 0 #12309B,0 12px 18px -8px rgba(28,65,196,.7)}
.tabs{border:1px solid #BECAE8;border-radius:15px;padding:5px;gap:5px;background:#DCE4F6;box-shadow:inset 0 2px 5px rgba(16,26,58,.15)}
.tabs button{border:0;border-radius:11px;margin:0;color:#46517A}.tabs button[aria-pressed=true]{background:linear-gradient(#fff,#F1F5FF);color:var(--blue);box-shadow:inset 0 1px 0 #fff,0 1px 2px rgba(16,26,58,.18),0 6px 10px -4px rgba(28,65,196,.45)}
.count button[aria-pressed=true]{background:linear-gradient(#EDF2FF,#DCE6FF);border-color:var(--blue)}
.sec>.hd i{background:linear-gradient(#4A71EE,#1537B4);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.45),0 0 0 3px #fff,0 0 0 4px #C6D1EC,0 5px 9px -2px rgba(28,65,196,.6)}
.tag{box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 1px 2px rgba(16,26,58,.16)}
.pic img{box-shadow:0 1px 2px rgba(16,26,58,.25),0 7px 12px -5px rgba(16,26,58,.4)}
.top4 b{text-shadow:0 1px 0 #fff}
.ghd{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;flex-wrap:wrap}.ghd>div{flex:1 1 200px}
.alb{grid-template-columns:repeat(auto-fill,minmax(136px,1fr))}.alb .pic{padding:9px 9px 13px;border-radius:16px;display:flex;flex-direction:column;justify-content:flex-start;align-items:stretch}.alb .pic br{display:none}.cov{display:block;position:relative}.cov em{position:absolute;left:7px;bottom:13px;font-style:normal;font-weight:600;font-size:14px;background:rgba(7,28,107,.88);color:#fff;border-radius:7px;padding:2px 9px}
.ph0{background:#EEF2FB;border-color:#B9C6E6;box-shadow:inset 0 2px 6px rgba(16,26,58,.08)}
.zones{display:grid;gap:14px;margin-top:14px}
.zone{border:1px solid #C6D1EC;border-radius:16px;background:linear-gradient(#fff,#F0F4FE);box-shadow:inset 0 1.5px 0 #fff,0 2px 0 #C9D4EF,0 10px 16px -9px rgba(28,65,196,.4);overflow:hidden}
.zone>button{display:flex;align-items:center;gap:20px;width:100%;border:0;background:none;text-align:left;padding:14px 18px;min-height:76px}.zn{flex:1;min-width:0}.zn b{display:block;font-size:18px;color:var(--deep)}.zn .m{display:block}
.zk{text-align:right;min-width:56px}.zk .m{display:block}.zk b{font-size:20px;color:var(--deep);font-variant-numeric:tabular-nums}
.tube{display:block;height:10px;max-width:320px;border-radius:5px;margin-top:7px;background:#DCE4F6;box-shadow:inset 0 2px 3px rgba(16,26,58,.2);overflow:hidden}.tube i{display:block;height:100%;border-radius:5px;background:linear-gradient(#6E8FF7,#1C41C4)}
.arr{flex:none;width:12px;height:12px;border:solid var(--blue);border-width:0 3px 3px 0;transform:rotate(45deg);margin:-6px 6px 0 0;transition:transform .2s}[aria-expanded=true] .arr{transform:rotate(-135deg);margin-top:6px}
.zone .tw{margin:0;padding:4px 18px 8px;border-top:1px solid #C6D1EC;background:#fff}
@media(max-width:620px){.zone>button{flex-wrap:wrap;gap:8px 18px;position:relative;padding-right:46px}.zn{flex:1 0 100%}.zk{text-align:left}.arr{position:absolute;right:20px;top:28px}.zone .tw{padding:4px 14px 8px}}
#dlg>div{box-shadow:0 30px 60px -10px rgba(7,20,75,.6)}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`}));
const root=document.createElement('div');document.body.appendChild(root);
const dlg=Object.assign(document.createElement('div'),{id:'dlg',innerHTML:'<div role="dialog" aria-modal="true"></div>'});document.body.appendChild(dlg);

const esc=v=>String(v??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const num=n=>Number(n||0).toLocaleString('en-US');
const P=(a,b)=>b?Math.round(a/b*100):null,pct=(a,b)=>b?P(a,b)+'%':'-';
/* ชื่อสาขา: ไทยใช้ชื่อในวงเล็บ อังกฤษใช้ชื่อหน้าวงเล็บ */
const nm=n=>{const s=String(n),m=s.match(/^(.*?)\s*\(([^()]*[\u0E00-\u0E7F].*)\)\s*$/);return m?(CLIENT?m[1]:m[2]):s};
const ymd=d=>new Date(d).toLocaleDateString('sv-SE',{timeZone:TZ});
const add=(s,n)=>{const d=new Date(s+'T12:00:00+07:00');d.setUTCDate(d.getUTCDate()+n);return ymd(d)};
const day=(s,o)=>new Date(s.length===10?s+'T12:00:00+07:00':s).toLocaleDateString(LOC,Object.assign({day:'numeric',month:'short',timeZone:TZ},o));
const clock=t=>t?new Date(t).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:TZ}):'';
const mins=v=>Math.max(0,Math.round((new Date(v.outAt||Date.now())-new Date(v.inAt))/6e4));
const dur=m=>m<60?m+' นาที':Math.floor(m/60)+' ชม. '+m%60+' นาที';
const sum=(a,f)=>a.reduce((n,x)=>n+f(x),0);
const by=(a,f)=>a.reduce((o,x)=>((o[f(x)]=o[f(x)]||[]).push(x),o),{});
const last=(a,b)=>a.at<b.at?1:-1;
const OK='เป็นไปตามแผน',HALF='บางส่วน',planName=s=>s===OK?L('ตรงตามแบบ','Compliant'):s===HALF?L('ตรงบางส่วน','Partial'):L('ไม่ตรงตามแบบ','Not compliant');
const planTag=s=>'<span class="tag '+(s===OK?'g':s===HALF?'y':'r')+'">'+planName(s)+'</span>';
const posmTag=s=>'<span class="tag '+({'มี':'g','ชำรุด':'y'}[s]||'r')+'">'+esc(tr(s))+'</span>';

let pin='',D=null,err='',load=false;
const today=()=>ymd(Date.now()),base=()=>({tab:'sum',rg:'month',from:today().slice(0,8)+'01',to:today(),store:'',prov:''});
let U=SUP?{from:today(),to:today(),tab:'team',st:''}:base();
const box={get(){try{return localStorage.getItem(KEY)||''}catch(e){return''}},set(v){try{v?localStorage.setItem(KEY,v):localStorage.removeItem(KEY)}catch(e){}}};
const fromLink=()=>{try{return decodeURIComponent(location.hash.slice(1)).trim()}catch(e){return location.hash.slice(1)}};
pin=OPEN?'':fromLink()||box.get();

async function call(fn,...args){
  let t;try{t=await(await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({fn,args:[pin,PAGE,...args]})})).text()}catch(e){throw new Error(L('เชื่อมต่อไม่ได้ ตรวจอินเทอร์เน็ตแล้วลองอีกครั้ง','Cannot connect. Check your internet connection and try again.'))}
  let r;try{r=JSON.parse(t)}catch(e){throw new Error(L('ระบบหลังบ้านตอบกลับไม่ถูกต้อง ลองอีกครั้ง','The server did not respond correctly. Please try again.'))}
  if(!r.ok)throw new Error(CLIENT?(/3 เดือน/.test(r.error)?'Choose a range of up to 3 months.':/วันเริ่ม/.test(r.error)?'The start date must be before the end date.':'Data could not be loaded. Please try again.'):r.error);
  return r.result;
}
let seq=0;
const LAST='sedaap:v3:'+PAGE,sign=d=>JSON.stringify(Object.assign({},d,{updatedAt:0}));
async function refresh(fresh){
  const q=++seq,k=U.from+'|'+U.to;err='';
  if(!D||D.from!==U.from||D.to!==U.to){
    let c=null;try{c=JSON.parse(localStorage.getItem(LAST))}catch(e){}
    D=c&&c.k===k&&(OPEN||c.p===pin)?c.D:D;
  }
  load=true;draw();
  try{
    const r=await call('viewData',U.from,U.to,fresh===true);if(q!==seq)return;
    const same=D&&sign(D)===sign(r);D=r;if(!OPEN)box.set(pin);
    try{localStorage.setItem(LAST,JSON.stringify({k,p:OPEN?'':pin,D:r}))}catch(e){}
    load=false;if(same)return stamp();
  }catch(e){if(q!==seq)return;err=e.message;if(!OPEN&&/รหัส/.test(err)){D=null;pin='';box.set('');try{localStorage.removeItem(LAST)}catch(x){}}}
  load=false;draw();
}
const head=()=>load?L('กำลังอัปเดตข้อมูล','Updating'):SUP?day(U.from,{weekday:'long',month:'long'})+', อัปเดต '+clock(D.updatedAt):day(U.from,{year:'numeric'})+(U.from===U.to?'':L(' ถึง ',' to ')+day(U.to,{year:'numeric'}))+L(', อัปเดต ',', updated ')+clock(D.updatedAt);
const stale=()=>load&&D&&(D.from!==U.from||D.to!==U.to);
function stamp(){const e=document.getElementById('when'),m=root.querySelector('main');if(e)e.textContent=head();if(m)m.classList.remove('dim')}

/* รูป: โหลดทีละชุดเมื่อต้องแสดง */
const pics={},want=new Set(),queue=new Set();let jobs=0;
const local=k=>location.origin+location.pathname+'_pic/'+k;
const cget=async k=>{try{const c=await caches.open('sedaap-pic'),x=await c.match(local(k));return x?URL.createObjectURL(await x.blob()):''}catch(e){return''}};
const cput=async(k,b)=>{try{(await caches.open('sedaap-pic')).put(local(k),new Response(b))}catch(e){}};
const toBlob=async d=>(await fetch(d)).blob();
async function small(d){
  if(d.length<70000)return toBlob(d);
  const i=new Image();i.src=d;await i.decode();const k=Math.min(1,400/i.width),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);
  return new Promise(ok=>c.toBlob(ok,'image/jpeg',.7));
}
const pic=(id,cap)=>'<button class="pic" data-a="photo" data-k="'+esc(id||'')+'" data-cap="'+esc(cap.replace(/<[^>]+>/g,' '))+'"'+(id?'':' disabled')+'>'+img(id)+cap+'</button>';
const img=id=>pics[id]?'<img alt="" src="'+pics[id]+'">':'<span class="ph"'+(id?' data-p="'+esc(id)+'"':'')+'>'+(!id?L('ยังไม่มีรูป','No photo yet'):pics[id]===''?L('ไม่พบรูป','Photo not found'):L('กำลังโหลด','Loading'))+'</span>';
const show=(i,u)=>{pics[i]=u;want.delete(i);document.querySelectorAll('[data-p="'+i+'"]').forEach(e=>e.outerHTML=img(i))};
const near=new IntersectionObserver(a=>{let n=0;a.forEach(x=>{if(!x.isIntersecting)return;near.unobserve(x.target);const i=x.target.dataset.p;if(i&&pics[i]===undefined&&!want.has(i)){want.add(i);n++}});if(n)pull()},{rootMargin:'300px'});
async function pull(){
  for(const i of [...want])if(!queue.has(i)){queue.add(i);const u=await cget(i);if(u)show(i,u);else queue.add('?'+i)}
  while(jobs<3){
    const ids=[...want].filter(i=>queue.has('?'+i)&&!queue.has('*'+i)).slice(0,4);if(!ids.length)return;
    ids.forEach(i=>queue.add('*'+i));jobs++;
    call('viewPhotos',ids,false).catch(()=>({})).then(async r=>{for(const i of ids){try{if(!r[i])throw 0;const b=await small(r[i]);cput(i,b);show(i,URL.createObjectURL(b))}catch(e){show(i,'')}}jobs--;pull()});
  }
}
const fill=()=>document.querySelectorAll('[data-p]').forEach(e=>near.observe(e));
let back=null;
function open(t,h){if(!dlg.classList.contains('on'))back=document.activeElement;dlg.firstChild.innerHTML='<div class="top"><h2>'+t+'</h2><button class="lk" data-a="close">'+L('ปิด','Close')+'</button></div>'+h;dlg.classList.add('on');dlg.firstChild.scrollTop=0;dlg.querySelector('[data-a=close]').focus();fill()}
let album='';
function close(){album='';dlg.classList.remove('on');if(back&&back.isConnected)back.focus()}

const oosText=x=>esc(x.sku)+(x.reason||x.action?' <span class="m">'+esc(tr(x.reason))+(x.action?L(', แก้ไข: ',', action: ')+esc(x.action):'')+'</span>':'');
const issText=x=>'<b>'+esc(tr(x.type))+'</b> '+esc(x.detail)+(x.action?' <span class="m">'+L('อยากให้ช่วย: ','Support needed: ')+esc(x.action)+'</span>':'');
function reportHtml(r){
  return (r.edited?'<p class="m" style="padding-top:10px">'+L('แก้ไขล่าสุด ','Last edited ')+clock(r.edited)+'</p>':'')+'<dl><dt>'+STEP[0]+'</dt><dd>'+(r.plan?planTag(r.plan.status)+(r.plan.remark?' '+esc(r.plan.remark):''):'-')+'</dd>'+
  '<dt>'+STEP[1]+'</dt><dd>'+pct(r.checked-r.oos.length,r.checked)+(r.oos.length?'<br>'+L('หมด: ','Out of stock: ')+r.oos.map(oosText).join('<br>'):' <span class="m">'+L('มีครบ '+r.checked+' รายการ','all '+r.checked+' products available')+'</span>')+'</dd>'+
  '<dt>'+STEP[2]+'</dt><dd>'+(r.posm.map(x=>esc(x[0])+' '+posmTag(x[1])).join('<br>')||'-')+'</dd>'+
  '<dt>'+STEP[3]+'</dt><dd>'+(r.issues.map(issText).join('<br>')||L('ไม่มี','None'))+'</dd></dl>'+
  (r.plan&&r.plan.photo?'<div class="pics" style="margin-top:14px">'+pic(r.plan.photo,L('รูปชั้นวาง','Shelf photo'))+'</div>':'');
}
function visitHtml(v){
  const r=D.reports.find(x=>x.id===v.reportId),map=u=>u?'<a href="'+esc(u)+'" target="_blank" rel="noopener">ดูแผนที่</a>':'<span class="m">ไม่ได้ตำแหน่ง</span>';
  return '<dl><dt>พนักงาน</dt><dd>'+esc(v.staff)+'</dd><dt>เช็คอิน</dt><dd>'+clock(v.inAt)+' น. '+map(v.inMap)+(v.inKm==null?'':' <span class="m">ห่างสาขาราว '+v.inKm.toFixed(1)+' กม.</span>')+'</dd><dt>เช็คเอาท์</dt><dd>'+(v.outAt?clock(v.outAt)+' น. '+map(v.outMap):v.status==='Cancelled'?'ยกเลิกเช็คอิน':'ยังไม่เช็คเอาท์')+'</dd>'+(v.outAt?'<dt>อยู่ในสาขา</dt><dd>'+dur(mins(v))+'</dd>':'')+'</dl>'+
  '<div class="io" style="margin-top:14px">'+pic(v.inPhoto,'เช็คอิน '+clock(v.inAt))+pic(v.outPhoto,'เช็คเอาท์ '+(clock(v.outAt)||'--:--'))+'</div>'+(r?reportHtml(r):v.status==='Open'?'<p class="m" style="margin-top:14px">รายงานจะขึ้นหลังเช็คเอาท์</p>':'');
}

/* ---------- แกลเลอรี: แยกตามชนิดรูป แล้วแยกตามสาขา ---------- */
const CAT=SUP?[['in','รูปเช็คอิน','ถ่ายตอนเข้าสาขา'],['shelf','รูปชั้นวาง','การจัดเรียงสินค้าจริงบนชั้น'],['out','รูปเช็คเอาท์','ถ่ายก่อนออกจากสาขา']]:[['shelf',L('รูปชั้นวาง','Shelf photos'),L('การจัดเรียงสินค้าจริงบนชั้น ที่น้องถ่ายจากสาขา','Actual product display on the shelf, taken in store by the merchandiser')]];
const catName=k=>CAT.find(c=>c[0]===k)[1];
function albums(){
  const o={},put=(cat,x,id,at,more)=>{if(!id)return;const k=cat+'|'+x.storeNo;(o[k]=o[k]||{k,cat,no:x.storeNo,name:nm(x.store),list:[]}).list.push({id,at,cap:'<b>'+catName(cat)+'</b><br>'+(more?more+'<br>':'')+'<span class="m">'+day(at)+' '+clock(at)+(SUP?' น.':'')+'</span>'})};
  if(SUP)D.visits.filter(v=>v.status!=='Cancelled').forEach(v=>{put('in',v,v.inPhoto,v.inAt,esc(v.staff));const r=D.reports.find(x=>x.id===v.reportId);if(r&&r.plan)put('shelf',v,r.plan.photo,r.at,planTag(r.plan.status));put('out',v,v.outPhoto,v.outAt,esc(v.staff))});
  else rows().forEach(r=>r.plan&&put('shelf',r,r.plan.photo,r.at,planTag(r.plan.status)));
  return Object.values(o).map(a=>{a.list.sort(last);return a}).sort((a,b)=>a.name.localeCompare(b.name,L('th','en')));
}
const nPic=n=>num(n)+L(' รูป',n===1?' photo':' photos');
function galleryHtml(){
  const A=albums();
  return CAT.map(([k,t,d])=>{const a=A.filter(x=>x.cat===k);return '<section class="box"><div class="ghd"><div><h2>'+t+'</h2><p class="m">'+d+'</p></div><span class="tag">'+(a.length?nPic(sum(a,x=>x.list.length))+L(' จาก '+a.length+' สาขา',' from '+a.length+(a.length===1?' store':' stores')):L('ยังไม่มีรูป','No photos yet'))+'</span></div><div class="alb">'+
    (a.map(x=>'<button class="pic" data-a="album" data-k="'+esc(x.k)+'"><span class="cov">'+img(x.list[0].id)+'<em>'+t+'</em></span><b>'+esc(x.name)+'</b><br><span class="m">'+nPic(x.list.length)+L(', ล่าสุด ',', latest ')+day(x.list[0].at)+'</span></button>').join('')||'<span class="ph0"></span>'.repeat(4))+'</div></section>'}).join('');
}
const tabs=(on,a)=>'<div class="tabs">'+a.map(x=>'<button data-a="tab" data-k="'+x[0]+'" aria-pressed="'+(on===x[0])+'">'+x[1]+'</button>').join('')+'</div>';

/* ---------- ซุป ---------- */
const FAR=2,km=v=>Math.max(v.inKm||0,v.outKm||0),farTag=v=>km(v)>FAR?'<span class="tag r">ห่างสาขา '+km(v).toFixed(1)+' กม.</span>':'';
const NAME={idle:'ยังไม่เข้า',now:'อยู่ในสาขา',went:'ออกแล้ว'};
function supMain(){
  const T=D.staff.map(n=>{const all=D.visits.filter(v=>v.staff===n).sort((a,b)=>a.inAt<b.inAt?1:-1),vs=all.filter(v=>v.status!=='Cancelled');return{n,all,vs,s:vs.some(v=>v.status==='Open')?'now':vs.length?'went':'idle',own:D.stores.filter(s=>s.staff.toLowerCase()===n.toLowerCase()).length}});
  const iss=D.reports.filter(r=>r.issues.length||r.oos.length),now=U.from===today(),far=D.visits.filter(v=>v.status!=='Cancelled'&&km(v)>FAR);
  let h='<div class="count">'+Object.keys(NAME).map(k=>'<button data-a="st" data-k="'+k+'" aria-pressed="'+(U.st===k)+'"><b>'+T.filter(t=>t.s===k).length+'</b>'+NAME[k]+'</button>').join('')+'</div>'+
  tabs(U.tab,[['team','น้อง '+T.length+' คน'],['iss','ต้องตาม '+(iss.length+far.length)],['pic','แกลเลอรีรูป']]);
  if(U.tab==='pic')return h+galleryHtml();
  if(U.tab==='team')h+=T.filter(t=>!U.st||t.s===U.st).map(t=>'<section class="st"><div class="h"><h3>'+esc(t.n)+'</h3><span class="tag '+({now:'y',idle:'r',went:'g'}[t.s])+'">'+NAME[t.s]+'</span></div>'+
    t.all.map(v=>{const r=D.reports.find(x=>x.id===v.reportId);return '<div class="vis"><button class="v" data-a="visit" data-k="'+esc(v.id)+'"><span class="t"><b>'+esc(nm(v.store))+'</b><span class="s">'+
      (v.status==='Cancelled'?'<span class="tag">ยกเลิก</span>':v.status==='Open'?'<span class="tag y">'+(now?'อยู่มาแล้ว '+dur(mins(v)):'ไม่ได้เช็คเอาท์')+'</span>':'<span class="tag">'+dur(mins(v))+'</span>')+farTag(v)+
      (r?(r.plan?planTag(r.plan.status):'')+(r.oos.length?'<span class="tag r">สินค้าหมด '+r.oos.length+'</span>':'')+(r.issues.length?'<span class="tag r">ปัญหา '+r.issues.length+'</span>':''):'')+'</span></span></button><div class="io">'+pic(v.inPhoto,'เช็คอิน '+clock(v.inAt))+pic(v.outPhoto,'เช็คเอาท์ '+(clock(v.outAt)||'--:--'))+'</div></div>'}).join('')+
    (t.all.length?'':'<div class="vis"><p class="m" style="padding-bottom:10px">ดูแล '+t.own+' สาขา '+(now?'วันนี้ยังไม่เช็คอิน':'ไม่ได้เช็คอินวันนี้')+'</p><div class="io">'+pic('','เช็คอิน --:--')+pic('','เช็คเอาท์ --:--')+'</div></div>')+'</section>').join('')||'<p class="none">ไม่มีน้องในกลุ่มนี้</p>';
  else h+='<section class="box">'+far.map(v=>'<div class="iss"><button class="lk" style="padding:0" data-a="visit" data-k="'+esc(v.id)+'">'+esc(nm(v.store))+'</button> <span class="m">'+esc(v.staff)+' '+clock(v.inAt)+' น.</span><p><b>ลงเวลาห่างสาขา</b> ราว '+km(v).toFixed(1)+' กม. ควรเปิดแผนที่ตรวจ</p></div>').join('')+(iss.map(r=>'<div class="iss"><button class="lk" style="padding:0" data-a="report" data-k="'+esc(r.id)+'">'+esc(nm(r.store))+'</button> <span class="m">'+esc(r.staff)+' '+clock(r.at)+' น.</span>'+r.issues.map(x=>'<p>'+issText(x)+'</p>').join('')+(r.oos.length?'<p><b>สินค้าหมด</b> '+r.oos.map(oosText).join(', ')+'</p>':'')+'</div>').join('')||'<p class="none">ยังไม่มีสินค้าหมดหรือปัญหาที่น้องแจ้ง</p>'.repeat(far.length?0:1))+'</section>';
  return h;
}

/* ---------- แดชบอร์ด ---------- */
const was={};
/* v = 0-100, start = ค่าที่แท่งเริ่มก่อนขยับ */
const col=(k,v,label,name,sub,tone,start)=>'<button class="col" data-a="spin" aria-label="'+esc(name+' '+label+(sub?' '+sub.replace(/<[^>]+>/g,''):''))+'"><span class="hold"><span class="cub"><s></s><s></s><s></s><s></s></span>'+(v?'<span class="fil '+tone+'" data-h="'+v+'" data-id="'+esc(k)+'" style="--h:'+(was[k]??start)+'%"><s></s><s></s><s></s><s></s></span>':'')+'</span><b>'+label+'</b><span class="nm">'+esc(name)+'</span>'+(sub?'<span class="m">'+sub+'</span>':'')+'</button>';
const sec=(i,note,body)=>'<section class="sec box"><div class="hd"><i>'+(i+1)+'</i><h2>'+STEP[i]+'</h2></div><p class="m">'+note+'</p>'+body+'</section>';
const pass=x=>(!U.store||(x.storeNo||x.no)===U.store)&&(!U.prov||(D.stores.find(s=>s.no===(x.storeNo||x.no))||x).province===U.prov);
const rows=()=>D.reports.filter(pass);
const zones=new Set();
/* สาขาที่เช็คอินแล้วแต่ยังไม่ส่งรายงาน */
const openAt=no=>(D.live||[]).filter(v=>v.no===no&&v.open).sort(last)[0],been=no=>(D.live||[]).some(v=>v.no===no);
const liveTag=v=>ymd(v.at)===today()?'<span class="tag y">'+L('อยู่ในสาขา','In store now')+'</span><br><span class="m">'+L('เข้า ','since ')+clock(v.at)+'</span>':'<span class="tag r">'+L('ยังไม่ส่งรายงาน','Report pending')+'</span><br><span class="m">'+day(v.at)+'</span>';
const storeTable=(S,G)=>'<div class="tw"><table><thead><tr><th>'+L('สาขา','Store')+'</th><th>'+L('ล่าสุด','Latest report')+'</th><th>'+L('ชั้นวางล่าสุด','Latest shelf status')+'</th><th class="n">OSA</th><th class="n">POSM</th><th class="n">'+L('ปัญหา','Issues')+'</th></tr></thead><tbody>'+S.map(s=>({s,a:(G[s.no]||[]).slice().sort(last)})).sort((x,y)=>(y.a.length>0)-(x.a.length>0)||!!openAt(y.s.no)-!!openAt(x.s.no)||(x.a.length?last(x.a[0],y.a[0]):0)).map(({s,a})=>{const r=a[0],c=sum(a,x=>x.checked),p=a.flatMap(x=>x.posm),i=sum(a,x=>x.issues.length),no='<span class="m">-</span>';return '<tr><td>'+(r?'<button class="lk" data-a="store" data-k="'+esc(s.no)+'">'+esc(nm(s.name))+'</button>':'<b>'+esc(nm(s.name))+'</b>')+'<br><span class="m">Makro '+esc(s.no)+(s.zone?' '+esc(s.province):'')+'</span></td><td style="white-space:nowrap">'+(r?day(r.at)+'<br><span class="m">'+a.length+L(' รายงาน',a.length===1?' report':' reports')+'</span>':openAt(s.no)?liveTag(openAt(s.no)):'<span class="tag">'+L('ยังไม่เข้า','Not visited')+'</span>')+'</td><td>'+(r&&r.plan?planTag(r.plan.status):no)+'</td><td class="n">'+(r?pct(c-sum(a,x=>x.oos.length),c):no)+'</td><td class="n">'+(r?pct(p.filter(x=>x[1]==='มี').length,p.length):no)+'</td><td class="n">'+(!r?no:i?'<span class="tag r">'+i+'</span>':'0')+'</td></tr>'}).join('')+'</tbody></table></div>';
function dashMain(){
  const R=rows(),S=D.stores.filter(pass),G=by(R,r=>r.storeNo),went=S.filter(s=>G[s.no]||been(s.no)).length,inNow=S.filter(s=>{const v=openAt(s.no);return v&&ymd(v.at)===today()}).length,n=R.length,NO=L('ยังไม่มีข้อมูล','No data yet'),rep=c=>c?L('จาก '+num(c)+' รายงาน','from '+num(c)+' report'+(c===1?'':'s')):L('ยังไม่มีข้อมูล','no data yet');
  const chk=sum(R,r=>r.checked),oos=sum(R,r=>r.oos.length),iss=R.flatMap(r=>r.issues.map(x=>({r,x})));
  let h=tabs(U.tab,[['sum',L('ภาพรวม','Overview')],['pic',L('แกลเลอรีรูป','Photo gallery')]]);
  if(U.tab==='pic')return h+galleryHtml();
  h+='<div class="top4">'+[[L('สาขาที่เข้าแล้ว','Stores visited'),num(went),L('จาก ','of ')+num(S.length)+L(' สาขา',' stores')+(inNow?L(', อยู่ในสาขา ',', in store now ')+inNow:'')],[L('รายงานที่ส่ง','Reports submitted'),num(n),L('ฉบับ','in this period')],['OSA',pct(chk-oos,chk),L('สินค้าพร้อมขายเฉลี่ย','average on-shelf availability')],[STEP[3],num(iss.length),L('เรื่อง','in this period')]].map(x=>'<div class="box"><span class="m">'+x[0]+'</span><b>'+x[1]+'</b><span class="m">'+x[2]+'</span></div>').join('')+'</div><div class="grid2">';
  /* 1 */
  const pl=R.filter(r=>r.plan),pc=k=>pl.filter(r=>k===2?![OK,HALF].includes(r.plan.status):r.plan.status===[OK,HALF][k]).length,ph=pl.filter(r=>r.plan.photo).length;
  h+=sec(0,L('ชั้นวางตรงตามแบบแค่ไหน ','How closely shelves match the planogram, ')+rep(pl.length),'<div class="cols c3">'+[[OK,'green'],[HALF,'gold'],['x','red']].map((x,k)=>col('p'+k,P(pc(k),pl.length),pct(pc(k),pl.length),planName(x[0]),pl.length?num(pc(k))+L(' รายงาน',pc(k)===1?' report':' reports'):'',x[1],0)).join('')+'</div>'+(ph?'<button class="lk" data-a="gallery">'+L('ดูรูปชั้นวาง '+ph+' รูป','View '+ph+' shelf photo'+(ph===1?'':'s'))+'</button>':''));
  /* 2 OSA รายสินค้า */
  const seen={},out={};R.forEach(r=>{(r.skus||[]).forEach(k=>seen[k]=(seen[k]||0)+1);r.oos.forEach(x=>out[x.sku]=(out[x.sku]||0)+1)});
  const sk=[...new Set((D.sku||[]).concat(Object.keys(seen)))];
  h+=sec(1,L('แต่ละสินค้าเริ่มที่ 100% ลดลงเมื่อพบว่าหมด ','Each product starts at 100% and drops when out of stock, ')+rep(n),'<div class="cols">'+sk.map(k=>{const c=seen[k]||0,o=out[k]||0,v=P(c-o,c);return col('s'+k,v,v===null?'-':v+'%',k,!c?NO:o?'<span class="tag r">'+L('หมด '+o+' จาก '+c+' ครั้ง','Out '+o+' of '+c+' checks')+'</span>':L('มีครบทุกครั้ง','Always available'),'blue',100)}).join('')+'</div>');
  /* 3 */
  const po=by(R.flatMap(r=>r.posm),x=>x[0]);
  h+=sec(2,L('ชิ้นงานที่มีและอยู่ในสภาพดี ','Materials in place and in good condition, ')+rep(n),'<div class="cols">'+[...new Set((D.posm||[]).concat(Object.keys(po)))].map(k=>{const a=po[k]||[],c=t=>a.filter(x=>x[1]===t).length;return col('m'+k,P(c('มี'),a.length),pct(c('มี'),a.length),k,!a.length?NO:[c('ชำรุด')&&'<span class="tag y">'+tr('ชำรุด')+' '+c('ชำรุด')+'</span>',c('ไม่มี')&&'<span class="tag r">'+tr('ไม่มี')+' '+c('ไม่มี')+'</span>'].filter(Boolean).join(' ')||L('ครบทุกครั้ง','Always in place'),'blue',0)}).join('')+'</div>');
  /* 4 */
  const tc=by(iss,x=>x.x.type),ty=[...new Set(['สินค้า','โปรโมชั่น','ราคา','พื้นที่ Shelf / Display','อื่น ๆ'].concat(Object.keys(tc)))],tm=Math.max(1,...ty.map(k=>(tc[k]||[]).length));
  h+=sec(3,num(iss.length)+L(' เรื่อง ',' issue'+(iss.length===1?'':'s')+' ')+(n?rep(n):''),'<div class="cols c5">'+ty.map(k=>{const c=(tc[k]||[]).length;return col('i'+k,Math.round(c/tm*100),num(c),tr(k),'','red',0)}).join('')+'</div>'+iss.sort((a,b)=>last(a.r,b.r)).slice(0,3).map(({r,x})=>'<div class="iss">'+issText(x)+'<br><span class="m">'+esc(nm(r.store))+', '+day(r.at)+'</span></div>').join('')+(iss.length>3?'<p class="m" style="padding-top:10px">'+L('แสดง 3 เรื่องล่าสุด ดูทั้งหมดได้ในไฟล์ดาวน์โหลด','Showing the latest 3. The full list is in the download.')+'</p>':''));
  /* รายสาขา: ขึ้นครบทุกสาขา */
  h+='</div><section class="box"><h2>'+L('ผลรายโซน','Results by zone')+'</h2><p class="m">'+L('แตะโซนเพื่อดูสาขา','Select a zone to see its stores')+'</p><div class="zones">'+Object.entries(by(S,s=>s.zone||s.province||L('ไม่ระบุโซน','No zone'))).sort((a,b)=>b[1].length-a[1].length).map(([z,ss])=>{
    const a=ss.flatMap(s=>G[s.no]||[]),v=ss.filter(s=>G[s.no]||been(s.no)).length,c=sum(a,x=>x.checked),p=a.flatMap(x=>x.posm),i=sum(a,x=>x.issues.length),on=zones.has(z)||!!U.store;
    return '<div class="zone"><button data-a="zone" data-k="'+esc(z)+'" aria-expanded="'+on+'"><span class="zn"><b>'+esc(z)+'</b><span class="m">'+L('เข้าแล้ว '+v+' จาก '+ss.length+' สาขา',v+' of '+ss.length+' stores visited')+'</span><span class="tube"><i style="width:'+P(v,ss.length)+'%"></i></span></span><span class="zk"><span class="m">OSA</span><b>'+pct(c-sum(a,x=>x.oos.length),c)+'</b></span><span class="zk"><span class="m">POSM</span><b>'+pct(p.filter(x=>x[1]==='มี').length,p.length)+'</b></span><span class="zk"><span class="m">'+L('ปัญหา','Issues')+'</span><b>'+i+'</b></span><span class="arr" aria-hidden="true"></span></button>'+(on?storeTable(ss,G):'')+'</div>'}).join('')+'</div></section>';
  if(!CLIENT){
    const V=D.visits.filter(v=>v.status!=='Cancelled'&&pass(v)),T=D.staff.map(n=>{const vs=V.filter(v=>v.staff===n),dn=vs.filter(v=>v.outAt),mine=S.filter(s=>s.staff.toLowerCase()===n.toLowerCase());return{n,mine,vs,hit:mine.filter(s=>vs.some(v=>v.storeNo===s.no)).length,avg:dn.length?Math.round(sum(dn,mins)/dn.length):null,bad:vs.filter(v=>!v.outAt&&ymd(v.inAt)<today()).length}}).filter(t=>t.mine.length||t.vs.length);
    h+='<section class="box"><h2>เช็คอินและเช็คเอาท์ของน้อง</h2><div class="tw"><table><thead><tr><th>พนักงาน</th><th class="n">เช็คอิน</th><th class="n">สาขาที่เข้าแล้ว</th><th class="n">เวลาเฉลี่ยต่อสาขา</th><th class="n">ลืมเช็คเอาท์</th></tr></thead><tbody>'+T.map(t=>'<tr><td>'+esc(t.n)+'</td><td class="n">'+t.vs.length+'</td><td class="n">'+t.hit+' / '+t.mine.length+'</td><td class="n">'+(t.avg===null?'-':dur(t.avg))+'</td><td class="n">'+(t.bad?'<span class="tag r">'+t.bad+'</span>':'0')+'</td></tr>').join('')+'</tbody></table></div></section>';
  }
  return h;
}

/* ---------- หน้าจอ ---------- */
const opt=(v,t,on)=>'<option value="'+esc(v)+'"'+(v===on?' selected':'')+'>'+esc(t)+'</option>';
function filters(){
  if(SUP){const t=today();return '<button data-a="day" data-k="-1">วันก่อนหน้า</button><label>วันที่<input type="date" data-c="day" value="'+U.from+'" max="'+t+'"></label>'+(U.from<t?'<button data-a="day" data-k="1">วันถัดไป</button><button data-a="today">วันนี้</button>':'')}
  const pr=[...new Set(D.stores.map(s=>s.province))].filter(Boolean).sort(),st=D.stores.filter(s=>!U.prov||s.province===U.prov).sort((a,b)=>nm(a.name).localeCompare(nm(b.name),L('th','en'))),clean=U.rg==='month'&&!U.store&&!U.prov;
  return '<label>'+L('ช่วงวันที่','Date range')+'<select data-c="rg">'+[['today',L('วันนี้','Today')],['week',L('7 วันล่าสุด','Last 7 days')],['month',L('เดือนนี้','This month')],['prev',L('เดือนที่แล้ว','Last month')],['own',L('เลือกวันที่เอง','Custom dates')]].map(x=>opt(x[0],x[1],U.rg)).join('')+'</select></label>'+
   (U.rg==='own'?'<label>'+L('ตั้งแต่','From')+'<input type="date" data-c="from" value="'+U.from+'"></label><label>'+L('ถึง','To')+'<input type="date" data-c="to" value="'+U.to+'"></label>':'')+
   '<label>'+L('จังหวัด','Province')+'<select data-c="prov">'+opt('',L('ทุกจังหวัด','All provinces'),U.prov)+pr.map(p=>opt(p,p,U.prov)).join('')+'</select></label><label>'+L('สาขา','Store')+'<select data-c="store">'+opt('',L('ทุกสาขา','All stores'),U.store)+st.map(s=>opt(s.no,nm(s.name)+' ('+s.no+')',U.store)).join('')+'</select></label>'+
   '<button data-a="clear"'+(clean?' disabled':'')+'>'+L('ล้างตัวเลือก','Clear filters')+'</button><button data-a="csv">'+L('ดาวน์โหลด','Download')+'</button>';
}
function draw(){
  const logo='<img src="icon-192.png" alt="Mi Sedaap">';
  if(!D){
    if(load){root.innerHTML='<div class="mid"><div class="wait">'+logo+'</div><p role="status">'+L('กำลังเปิดข้อมูล','Loading data')+'</p></div>';return}
    if(OPEN){root.innerHTML='<div class="mid">'+logo+'<p role="alert">'+esc(err)+'</p><button class="btn" data-a="reload">'+L('ลองอีกครั้ง','Try again')+'</button></div>';return}
    root.innerHTML='<div class="mid"><form>'+logo+'<h1>'+TITLE+'</h1><input id="code" type="password" autocomplete="current-password" placeholder="ใส่รหัส" aria-label="รหัสเข้าใช้งาน"><p class="e" role="alert">'+esc(err)+'</p><button class="btn">เข้าดูข้อมูล</button></form></div>';
    root.querySelector('form').onsubmit=e=>{e.preventDefault();pin=root.querySelector('#code').value.trim();if(pin)refresh()};
    root.querySelector('#code').focus();return;
  }
  const f=document.activeElement,fk=f&&f.dataset&&f.dataset.c;
  root.innerHTML='<header><div class="wrap"><div class="r"><img src="icon-192.png" alt="Mi Sedaap"><div><h1>'+TITLE+'</h1><p class="m" id="when">'+head()+'</p></div><button class="lk" data-a="reload">'+L('โหลดใหม่','Refresh')+'</button>'+(OPEN?'':'<button class="lk" data-a="logout">ออก</button>')+'</div><div class="f">'+filters()+'</div></div></header><div class="wrap"><main class="'+(SUP?'sup ':'')+(stale()?'dim':'')+'">'+(err?'<p class="err" role="alert">'+esc(err)+'</p>':'')+(SUP?supMain():dashMain())+'</main></div>';
  if(fk){const e=root.querySelector('[data-c="'+fk+'"]');if(e)e.focus({preventScroll:true})}
  grow();fill();
}
/* แท่งขยับเมื่อเลื่อนมาถึง */
const eye=new IntersectionObserver(a=>a.forEach(x=>{if(!x.isIntersecting)return;eye.unobserve(x.target);x.target.querySelectorAll('.fil').forEach(e=>{was[e.dataset.id]=e.dataset.h;e.style.setProperty('--h',e.dataset.h+'%')})}),{threshold:.35});
function grow(){eye.disconnect();requestAnimationFrame(()=>requestAnimationFrame(()=>document.querySelectorAll('.col').forEach(e=>eye.observe(e))))}

function range(k){const t=today();U.rg=k;if(k==='own')return false;U.to=t;if(k==='today')U.from=t;else if(k==='week')U.from=add(t,-6);else if(k==='month')U.from=t.slice(0,8)+'01';else{U.to=add(t.slice(0,8)+'01',-1);U.from=U.to.slice(0,8)+'01'}return true}
const ACT={
 csv(){
  const A=rows().sort((a,b)=>last(b,a));if(!A.length)return open(L('ดาวน์โหลดรายงาน','Download report'),'<p class="none">'+L('ช่วงนี้ยังไม่มีรายงานให้ดาวน์โหลด','There are no reports to download for this selection.')+'</p>');
  const q=v=>{v=String(v??'');if(/^[=+\-@]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'},who=CLIENT?[]:['พนักงาน'];
  const T=[[...L(['วันที่','เวลา','เลขสาขา','สาขา','จังหวัด'],['Date','Time','Store no.','Store','Province']),...who,...L(['การจัดเรียง','หมายเหตุ','สินค้าที่เช็ค','สินค้าหมด','OSA','รายการที่หมด','ป้ายและสื่อ','ปัญหา'],['Planogram','Remark','Products checked','Out of stock','OSA','Out-of-stock products','POSM','Issues'])]].concat(A.map(r=>[ymd(r.at),clock(r.at),r.storeNo,nm(r.store),r.province,...(CLIENT?[]:[r.staff]),r.plan?planName(r.plan.status):'',r.plan?r.plan.remark:'',r.checked,r.oos.length,pct(r.checked-r.oos.length,r.checked),r.oos.map(x=>x.sku+(x.reason?' ('+tr(x.reason)+')':'')).join(', '),r.posm.map(x=>x[0]+': '+tr(x[1])).join(', '),r.issues.map(x=>tr(x.type)+': '+x.detail).join(', ')]));
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+T.map(x=>x.map(q).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='Sedaap report '+U.from+' to '+U.to+'.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)},
 reload(){refresh(true)},close,logout(){pin='';D=null;err='';box.set('');history.replaceState(null,'',location.pathname);draw()},
 clear(){const same=U.rg==='month',t=U.tab;U=base();U.tab=t;same?draw():refresh()},
 spin(k,b){b.classList.toggle('on')},
 day(k){U.from=U.to=add(U.from,+k);refresh()},today(){U.from=U.to=today();refresh()},
 st(k){U.st=U.st===k?'':k;U.tab='team';draw()},tab(k){U.tab=k;draw()},
 visit(k){const v=D.visits.find(x=>x.id===k);open(esc(nm(v.store)),visitHtml(v))},
 report(k){const r=D.reports.find(x=>x.id===k),v=D.visits&&D.visits.find(x=>x.reportId===k);open(esc(nm(r.store)),v?visitHtml(v):reportHtml(r))},
 store(k){const A=rows().filter(r=>r.storeNo===k).sort(last);open(esc(nm(A[0].store)),A.slice(0,10).map(r=>'<h3 style="margin-top:18px">'+day(r.at,{weekday:'long'})+' '+clock(r.at)+(r.staff?' <span class="m">'+esc(r.staff)+'</span>':'')+'</h3>'+reportHtml(r)).join('<hr style="border:0;border-top:1px solid var(--line);margin:18px 0 0">'))},
 async photo(k,b){
  if(!k)return;const a=album;open(esc(a?(albums().find(x=>x.k===a)||{name:''}).name:b.dataset.cap),(a?'<p style="padding-top:12px">'+esc(b.dataset.cap)+'</p>':'')+(a?'<button class="lk" data-a="album" data-k="'+esc(a)+'">'+L('กลับไปแกลเลอรี','Back to gallery')+'</button>':'')+'<img class="big" alt="" src="'+(pics[k]||'')+'"><p class="none" id="pl">'+L('กำลังโหลดรูปชัด','Loading full photo')+'</p>');
  let u=await cget('f-'+k);
  if(!u)try{const r=await call('viewPhotos',[k],true);if(r[k]){const x=await toBlob(r[k]);cput('f-'+k,x);u=URL.createObjectURL(x)}}catch(e){}
  const p=document.getElementById('pl');if(!p)return;if(u){dlg.querySelector('.big').src=u;p.remove()}else p.textContent=L('เปิดรูปนี้ไม่ได้','This photo could not be opened')},
 album(k){const a=albums().find(x=>x.k===k);if(!a)return;album=k;open(esc(a.name),'<p style="padding-top:12px"><b>'+catName(a.cat)+'</b> <span class="m">'+nPic(a.list.length)+L(', แตะรูปเพื่อดูใหญ่',', select a photo to enlarge')+'</span></p><div class="pics" style="margin-top:12px">'+a.list.map(x=>pic(x.id,x.cap)).join('')+'</div>')},
 zone(k){zones.has(k)?zones.delete(k):zones.add(k);const y=scrollY;draw();scrollTo(0,y);const b=[...document.querySelectorAll('[data-a=zone]')].find(e=>e.dataset.k===k);if(b)b.focus({preventScroll:true})},
 gallery(){U.tab='pic';draw();scrollTo(0,0)}
};
document.addEventListener('click',e=>{if(e.target===dlg)return close();const b=e.target.closest('[data-a]');if(b)ACT[b.dataset.a](b.dataset.k,b)});
document.addEventListener('change',e=>{
  const k=e.target.dataset.c,v=e.target.value;if(!k)return;
  if(k==='rg')return range(v)?refresh():draw();
  if(k==='store'){U.store=v;return draw()}
  if(k==='prov'){U.prov=v;const s=D.stores.find(x=>x.no===U.store);if(s&&v&&s.province!==v)U.store='';return draw()}
  if(!v)return;if(k==='day')U.from=U.to=v;else U[k]=v;refresh();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
/* อัปเดตเองทุก 1 นาที และทันทีที่กลับมาเปิดหน้านี้ */
const tick=()=>{if(D&&!load&&!document.hidden&&!dlg.classList.contains('on')&&U.to===today()&&!/^(INPUT|SELECT)$/.test((document.activeElement||{}).tagName))refresh()};
setInterval(tick,6e4);let seenAt=Date.now();document.addEventListener('visibilitychange',()=>{if(document.hidden)seenAt=Date.now();else if(Date.now()-seenAt>15e3)tick()});
addEventListener('hashchange',()=>{const k=OPEN?'':fromLink();if(k&&k!==pin){pin=k;D=null;refresh()}});
if(pin||OPEN)refresh();else draw();
})();
