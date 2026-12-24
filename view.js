/* Mi Sedaap: หน้าซุป / Agency / ลูกค้า (ใช้ร่วมกันโดย sup.html, agency.html, client.html) */
(()=>{
'use strict';
const API='https://script.google.com/macros/s/AKfycbygBHRlnJDg2Oc1dnWNBv3sLyrPuen9fhI5zODWrnVQ3O-wl4ru8P_XWrJk-bJTMtaF8w/exec';
const PAGE=document.body.dataset.page,SUP=PAGE==='sup',CLIENT=PAGE==='client',OPEN=!SUP,KEY='sedaap:view:'+PAGE;
const TZ='Asia/Bangkok',LOC=CLIENT?'en-GB':'th-TH';
const L=(t,e)=>CLIENT?e:t;                       // หน้าลูกค้าเป็นภาษาอังกฤษ
const EN={'สินค้า':'Product','โปรโมชั่น':'Promotion','ราคา':'Price','พื้นที่ Shelf / Display':'Shelf / display space','อื่น ๆ':'Other','หมดทั้งสาขา':'Out of stock in the store','มีหลังร้าน รอเติม':'In back store, awaiting refill','มีหลังร้าน แต่หาไม่เจอ':'In back store, could not be located','สั่งแล้ว รอของส่ง':'Ordered, awaiting delivery','สาขาไม่รับสินค้านี้':'Not listed at this store','มี':'Available','ไม่มี':'Missing','ชำรุด':'Damaged','พื้นที่ไม่พอ':'Not enough shelf space','สาขาไม่ให้ย้าย':'Store did not allow the move','ของไม่พอเต็มชั้น':'Not enough stock to fill the shelf','ไม่พบสินค้าบนชั้น':'Product not on shelf'};
const tr=v=>CLIENT&&EN[v]||v;
const TITLE={sup:'ดูแลทีมจัดเรียง',agency:'แดชบอร์ดทีมจัดเรียง',client:'Merchandiser Dashboard'}[PAGE];
(document.querySelector('meta[name=theme-color]')||{}).content='#C2141B';document.title='Mi Sedaap '+TITLE;document.documentElement.lang=L('th','en');
/* หัวข้อเดียวกับที่น้องทำในแอป */
const STEP=[L('ถ่ายรูปและจัดชั้นวาง','Shelf photos and planogram'),L('เช็คสินค้าบนชั้น','On-shelf availability'),L('เช็คป้ายและสื่อ','POSM check'),L('แจ้งปัญหา','Issues reported')];

document.head.appendChild(Object.assign(document.createElement('style'),{textContent:`
:root{color-scheme:light;--blue:#2F2A78;--deep:#1F1B57;--brand:#C9151D;--tint:#F4F5F7;--red:#C00F18;--red-t:#FDECEC;--gold:#FFC62B;--gold-t:#FFF3CC;--green:#0B7A4B;--green-t:#E4F6ED;--ink:#1C1F2E;--mute:#5A5F6E;--line:#E7E9EB}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:#FAFAFB;color:var(--ink);font:500 16px/1.5 'Anuphan Variable','Noto Sans Thai',system-ui,sans-serif}
button,input,select{font:inherit;color:inherit}button{cursor:pointer}
h1,h2,h3,p{margin:0}h1{font-size:clamp(20px,5.4vw,25px);line-height:1.3;color:var(--deep)}h2{font-size:21px;line-height:1.35;color:var(--deep)}h3{font-size:17px}
:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
.m{color:var(--mute);font-size:14px;font-weight:500}
.wrap{max-width:${SUP?'720px':'1120px'};margin:0 auto;padding:0 18px}
header{border-bottom:1px solid var(--line);padding:14px 0;background:#fff}
header .r{display:flex;align-items:center;gap:12px}header img{width:54px;height:54px;border-radius:12px}header .r>div{flex:1;min-width:0}
.lk{background:none;border:0;color:var(--blue);text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px;min-height:44px;font-weight:600;padding:0 6px}
.f{display:flex;flex-wrap:wrap;gap:12px;margin-top:14px;align-items:end}
.f label{display:grid;gap:3px;font-size:14px;color:var(--mute);flex:1 1 145px;min-width:0;max-width:260px}
.f select,.f input{min-height:48px;width:100%;border:1.5px solid #C8CCD1;border-radius:10px;padding:0 12px;background:#fff;color:var(--ink);font-size:16px;font-weight:600}
.f button{min-height:48px;border:1.5px solid var(--blue);border-radius:10px;background:#fff;color:var(--blue);padding:0 18px;font-weight:600}
.f button:disabled{border-color:var(--line);color:#8B8F94;cursor:default}
.box{border:1.5px solid #CBCFD4;border-radius:16px;padding:18px;background:#fff;min-width:0}
.grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}@media(max-width:820px){.grid2{grid-template-columns:minmax(0,1fr)}}
.alb{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:16px;margin-top:14px}.alb .pic{border:1.5px solid #CBCFD4;border-radius:14px;padding:8px 8px 12px}.ph0{aspect-ratio:1;border:2px dashed #D6D9DD;border-radius:14px}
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
.cub s{background:rgba(48,40,60,.055);border:1px solid rgba(48,40,60,.38);backface-visibility:visible}
.fil s:nth-child(1){background:linear-gradient(var(--a),var(--b))}.fil s:nth-child(2),.fil s:nth-child(3){background:var(--c)}.fil s:nth-child(4){background:var(--t)}
.blue{--a:#5A53AE;--b:#37317F;--c:#231F5C;--t:#A6A1DA}.green{--a:#22B573;--b:#0E8A55;--c:#0A6A41;--t:#7FE0B2}.gold{--a:#FFD25A;--b:#F2AE0B;--c:#C58A00;--t:#FFE9A8}.red{--a:#EE4850;--b:#C9151F;--c:#980D15;--t:#FBA3A8}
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
.pic .ph{border:1.5px dashed #CBCFD4}.pic:disabled{cursor:default;color:var(--mute)}.pic img,.pic .ph{display:grid;place-items:center;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:10px;background:var(--tint);margin-bottom:6px;color:var(--mute);font-size:14px}
.iss{padding:12px 0;border-bottom:1px solid var(--line)}
.none{color:var(--mute);padding:6px 0}
summary{cursor:pointer;font-weight:600;color:var(--blue);min-height:44px;display:flex;align-items:center}
.count{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.count button{background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:10px 6px;text-align:center}.count button[aria-pressed=true]{border-color:var(--blue);background:var(--tint)}
.count b{display:block;font-size:30px;line-height:1.2;color:var(--deep)}
.tabs{display:flex;border-bottom:1.5px solid var(--line)}.tabs button{flex:1;background:none;border:0;min-height:48px;font-weight:700;color:var(--mute);border-bottom:3px solid transparent;margin-bottom:-1.5px}.tabs button[aria-pressed=true]{color:var(--blue);border-color:var(--blue)}
main.sup{gap:18px}
.st{border:1.5px solid #CBCFD4;border-radius:16px;padding:16px;background:#fff}.st .h{display:flex;justify-content:space-between;gap:10px;align-items:center;margin-bottom:8px}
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
.mid input{width:100%;min-height:56px;border:1.5px solid #C8CCD1;border-radius:12px;text-align:center;font-size:20px;font-weight:600}
.mid .wait img{animation:beat 1.4s ease-in-out infinite}@keyframes beat{50%{transform:scale(1.07)}}
.e{color:var(--red);font-weight:600;min-height:24px}.err{background:var(--red-t);color:#8E0B12;border-radius:12px;padding:12px 14px;font-weight:600}
.kpi{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}@media(max-width:1000px){.kpi{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:560px){.kpi{grid-template-columns:minmax(0,1fr)}}
.kpi .box{display:flex;flex-direction:column;gap:2px}.kpi h3{color:var(--deep);line-height:1.35}.kpi .v{display:block;font-size:40px;line-height:1.2;font-weight:700;color:var(--deep);font-variant-numeric:tabular-nums}.kpi .v small{font-size:20px;font-weight:600;color:var(--mute)}.kpi .tube{max-width:none;width:100%;margin:6px 0 8px}
.tube i.g{background:linear-gradient(#5FD39F,#0E8A55)}
.map3{margin-top:14px}.stage{position:relative;border-radius:18px;overflow:hidden;background:radial-gradient(circle at 50% 40%,#EEF0F2,#D9DCE0);box-shadow:inset 0 3px 10px rgba(16,26,58,.22)}.stage canvas{display:block;width:100%;touch-action:pan-y;cursor:grab}.stage canvas:active{cursor:grabbing}.stage canvas:focus-visible{outline-offset:-4px}
.ctl{position:absolute;right:12px;top:12px;display:grid;gap:8px}.ctl button{width:44px;height:44px;border-radius:12px;border:1px solid #C6CAD1;background:linear-gradient(#fff,#EFF0F2);color:var(--blue);display:grid;place-items:center;padding:0;box-shadow:inset 0 1.5px 0 #fff,0 2px 0 #C6CAD1,0 7px 12px -5px rgba(48,40,60,.45)}.ctl svg{width:22px;height:22px}.ctl button:active{transform:translateY(2px);box-shadow:none}
@media(max-width:600px){.ctl{position:static;display:flex;justify-content:center;gap:12px;padding:10px;background:#EDEFF1}}
.zchip{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}.zchip button{min-height:44px;padding:0 16px;border-radius:12px;border:1px solid #C6CAD1;background:linear-gradient(#fff,#EFF0F2);font-weight:600;box-shadow:inset 0 1.5px 0 #fff,0 2px 0 #C6CAD1}.zchip button[aria-pressed=true]{background:linear-gradient(#E5323A,#C9151D);color:#fff;border-color:#8F0C12;box-shadow:0 2px 0 #8F0C12}
.leg{display:flex;flex-wrap:wrap;gap:8px 20px;padding:14px 2px 4px;font-size:15px}.leg span{display:flex;align-items:center;gap:7px}.leg i{width:16px;height:16px;border-radius:5px;box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 1px 2px rgba(16,26,58,.35)}
.info{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;min-height:56px;padding-top:6px}.info b,.info div .m{display:block}
header h1{color:#fff}header .m{color:#FFE3E4}header .lk{color:#fff}header .f label{color:#FFF1F1}header .f button{color:#A50F16}
.tabs button[aria-pressed=true]{color:var(--brand)!important}.kpi .box{border-top:5px solid var(--brand)!important}
.duo{display:grid;grid-template-columns:1fr 1fr;gap:4px}.duo>span{position:relative;display:block;min-width:0}.duo em{position:absolute;left:6px;top:6px;font-style:normal;font-size:13px;font-weight:700;line-height:1;padding:5px 9px;border-radius:7px;background:rgba(40,43,54,.88);color:#fff}.duo em.g{background:#0B7A4B}
.pics .two{grid-column:span 2}.alb.wide{grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}
.big2{gap:10px;margin-top:14px}.big2 figure{margin:0;min-width:0;position:relative}.big2 img,.big2 .ph{width:100%;border-radius:12px;display:grid;place-items:center;min-height:160px;background:var(--tint)}.big2 figcaption{font-weight:700;text-align:center;padding-top:6px}@media(max-width:560px){.big2{grid-template-columns:1fr}}
.btn.line{background:linear-gradient(#fff,#EDEFF2);color:#A50F16;border:1px solid #C6CAD1;box-shadow:inset 0 1.5px 0 #fff,0 2px 0 #C6CAD1}.btn:disabled{opacity:.55}.dl label{max-width:none}
/* ผิวนูน */
body{background:#EFF0F2}
.box,.st,.count button,.alb .pic{border:1px solid #D5D8DD;background:linear-gradient(#fff,#F8F8F9);box-shadow:inset 0 1.5px 0 #fff,inset 0 -2px 0 #E7E9EC,0 1px 2px rgba(16,26,58,.10),0 5px 9px -2px rgba(16,26,58,.09),0 18px 30px -14px rgba(48,40,60,.34)}
.box,.st{border-radius:20px}.box{padding:20px}
header{background:linear-gradient(#DF1F27,#BF131A);color:#fff;box-shadow:0 8px 22px -14px rgba(48,40,60,.45);position:relative;border-bottom-color:#D5D8DD}
header img,.mid img{box-shadow:0 2px 3px rgba(16,26,58,.25),0 9px 16px -6px rgba(11,42,155,.55)}
.f select,.f input{border:1px solid #C6CAD1;background-color:#F6F7F8;box-shadow:inset 0 2px 4px rgba(16,26,58,.13),0 1px 0 #fff}
.f button{border:1px solid #C6CAD1;background:linear-gradient(#fff,#EFF0F2);box-shadow:inset 0 1.5px 0 #fff,0 2px 0 #C6CAD1,0 7px 12px -5px rgba(48,40,60,.45)}
.f button:active,.count button:active,.alb .pic:active{transform:translateY(2px);box-shadow:inset 0 2px 5px rgba(16,26,58,.2)}
.f button:disabled{background:#F3F4F5;box-shadow:none;transform:none}
.btn{background:linear-gradient(#E5323A,#C9151D);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.4),0 3px 0 #8F0C12,0 12px 18px -8px rgba(165,15,22,.7)}
.tabs{border:1px solid #CED2D8;border-radius:15px;padding:5px;gap:5px;background:#E7E9EB;box-shadow:inset 0 2px 5px rgba(16,26,58,.15)}
.tabs button{border:0;border-radius:11px;margin:0;color:#4A4F5C}.tabs button[aria-pressed=true]{background:linear-gradient(#fff,#F7F8F9);color:var(--blue);box-shadow:inset 0 1px 0 #fff,0 1px 2px rgba(16,26,58,.18),0 6px 10px -4px rgba(48,40,60,.45)}
.count button[aria-pressed=true]{background:linear-gradient(#F5F6F7,#ECEDEF);border-color:var(--blue)}
.sec>.hd i{background:linear-gradient(#E5323A,#BF131A);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.45),0 0 0 3px #fff,0 0 0 4px #D5D8DD,0 5px 9px -2px rgba(48,40,60,.6)}
.tag{box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 1px 2px rgba(16,26,58,.16)}
.pic img{box-shadow:0 1px 2px rgba(16,26,58,.25),0 7px 12px -5px rgba(16,26,58,.4)}
.top4 b{text-shadow:0 1px 0 #fff}
.ghd{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;flex-wrap:wrap}.ghd>div{flex:1 1 200px}
.alb{grid-template-columns:repeat(auto-fill,minmax(136px,1fr))}.alb .pic{padding:9px 9px 13px;border-radius:16px;display:flex;flex-direction:column;justify-content:flex-start;align-items:stretch}.alb .pic br{display:none}.cov{display:block;position:relative}.cov em{position:absolute;left:7px;bottom:13px;font-style:normal;font-weight:600;font-size:14px;background:rgba(47,42,120,.9);color:#fff;border-radius:7px;padding:2px 9px}
.ph0{background:#F3F4F6;border-color:#CBCFD4;box-shadow:inset 0 2px 6px rgba(16,26,58,.08)}
.zones{display:grid;gap:14px;margin-top:14px}
.zone{border:1px solid #D5D8DD;border-radius:16px;background:linear-gradient(#fff,#F6F7F8);box-shadow:inset 0 1.5px 0 #fff,0 2px 0 #D8DBE0,0 10px 16px -9px rgba(48,40,60,.4);overflow:hidden}
.zone>button{display:flex;align-items:center;gap:20px;width:100%;border:0;background:none;text-align:left;padding:14px 18px;min-height:76px}.zn{flex:1;min-width:0}.zn b{display:block;font-size:18px;color:var(--deep)}.zn .m{display:block}
.zk{text-align:right;min-width:56px}.zk .m{display:block}.zk b{font-size:20px;color:var(--deep);font-variant-numeric:tabular-nums}
.tube{display:block;height:10px;max-width:320px;border-radius:5px;margin-top:7px;background:#E7E9EB;box-shadow:inset 0 2px 3px rgba(16,26,58,.2);overflow:hidden}.tube i{display:block;height:100%;border-radius:5px;background:linear-gradient(#7A73C4,#37317F)}
.arr{flex:none;width:12px;height:12px;border:solid var(--blue);border-width:0 3px 3px 0;transform:rotate(45deg);margin:-6px 6px 0 0;transition:transform .2s}[aria-expanded=true] .arr{transform:rotate(-135deg);margin-top:6px}
.zone .tw{margin:0;padding:4px 18px 8px;border-top:1px solid #D5D8DD;background:#fff}
@media(max-width:620px){.zone>button{flex-wrap:wrap;gap:8px 18px;position:relative;padding-right:46px}.zn{flex:1 0 100%}.zk{text-align:left}.arr{position:absolute;right:20px;top:28px}.zone .tw{padding:4px 14px 8px}}
#dlg>div{box-shadow:0 30px 60px -10px rgba(30,12,16,.6)}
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
const OK='เป็นไปตามแผน',FIX='แก้ไขแล้ว',NO='ไม่เป็นไปตามแผน',planName=s=>s===OK?L('ตรงตามแบบ','Compliant'):s===FIX?L('แก้ไขแล้ว','Corrected'):L('ยังไม่ตรงแบบ','Not compliant');
const planTag=s=>'<span class="tag '+(s===OK?'g':s===FIX?'y':'r')+'">'+planName(s)+'</span>';
/* ผลรวมของรายงาน: มีตัวที่ยังไม่ตรง = ยังไม่ตรง */
const lines=r=>r.shelf.flatMap(s=>s.items),planOf=r=>{const a=lines(r);return!a.length?'':a.some(x=>x.status!==OK&&x.status!==FIX)?NO:a.some(x=>x.status===FIX)?FIX:OK};
const secName=s=>({Local:L('โซนบะหมี่ในประเทศ','Local noodle section'),Import:L('โซนบะหมี่นำเข้า','Import noodle section')}[s]||L('ชั้นวาง','Shelf'));
const good=x=>x[1]==='มี'||x[2]===FIX;
/* F4 */
const vis=no=>D.f4.n[no]||0,cap=no=>Math.min(D.f4.need,vis(no)),monthName=()=>new Date(D.f4.month+'-15T12:00:00+07:00').toLocaleDateString(LOC,{month:'long',timeZone:TZ});
const f4Tag=(n,need)=>'<span class="tag '+(n>=need?'g':n?'y':'')+'">'+(n>=need?L('ครบ F'+need,'F'+need+' complete'):L('เข้าแล้ว '+n+' จาก '+need+' ครั้ง',n+' of '+need+' visits'))+'</span>';
/* ให้ใช้กับข้อมูลที่จำไว้หรือหลังบ้านรุ่นก่อนได้ */
function norm(d){d.f4=d.f4||{month:d.to.slice(0,7),need:4,n:{}};d.reports.forEach(r=>{r.shelf=r.shelf||(r.plan?[{section:'',photo:r.plan.photo,after:'',items:[{sku:'',status:r.plan.status,reason:r.plan.remark}]}]:[]);r.shelf.sort((a,b)=>(b.section==='Local')-(a.section==='Local'));r.low=r.low||[]});return d}
const posmTag=s=>'<span class="tag '+({'มี':'g','ชำรุด':'y'}[s]||'r')+'">'+esc(tr(s))+'</span>';

let pin='',D=null,err='',load=false;
const today=()=>ymd(Date.now()),base=()=>({tab:'sum',rg:'month',from:today().slice(0,8)+'01',to:today(),store:'',prov:'',ps:''});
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
const LAST='sedaap:v5:'+PAGE,sign=d=>JSON.stringify(Object.assign({},d,{updatedAt:0}));
async function refresh(fresh){
  const q=++seq,k=U.from+'|'+U.to;err='';
  if(!D||D.from!==U.from||D.to!==U.to){
    let c=null;try{c=JSON.parse(localStorage.getItem(LAST))}catch(e){}
    const mine=c&&(OPEN||c.p===pin);
    // วันใหม่หรือช่วงใหม่: วางโครงหน้าให้ก่อน ตัวเลขตามมา
    D=mine&&c.k===k?norm(c.D):D||(mine?Object.assign(norm(c.D),{from:'',visits:c.D.visits?[]:undefined,reports:[],live:[],f4:Object.assign({},c.D.f4,{n:{}})}):D);
  }
  load=true;draw();
  try{
    const r=norm(await call('viewData',U.from,U.to,fresh===true));if(q!==seq)return;
    const T=r.thumbs||{},old=r.stale;delete r.thumbs;delete r.stale;
    await Promise.all(Object.keys(T).filter(i=>!pics[i]).map(async i=>{try{const b=await toBlob(T[i]);pics[i]=URL.createObjectURL(b);cput(i,b)}catch(e){}}));if(q!==seq)return;
    const same=D&&sign(D)===sign(r);D=r;if(!OPEN)box.set(pin);
    try{localStorage.setItem(LAST,JSON.stringify({k,p:OPEN?'':pin,D:r}))}catch(e){}
    if(old){draw();return refresh(true)}   // ได้ชุดล่าสุดที่จำไว้ก่อน แล้วขอชุดใหม่ต่อทันที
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
const duo=(a,b,cap)=>'<button class="pic two" data-a="pair" data-k="'+esc(a||'')+'" data-j="'+esc(b||'')+'" data-cap="'+esc(cap.replace(/<[^>]+>/g,' ').replace(/ +/g,' ').trim())+'"><span class="duo"><span>'+img(a)+'<em>'+L('ก่อน','Before')+'</em></span><span>'+img(b)+'<em class="g">'+L('หลัง','After')+'</em></span></span>'+cap+'</button>';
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
  return (r.edited?'<p class="m" style="padding-top:10px">'+L('แก้ไขล่าสุด ','Last edited ')+clock(r.edited)+'</p>':'')+'<dl>'+(r.type?'<dt>'+L('แบบสาขา','Store type')+'</dt><dd>'+esc(r.type)+'</dd>':'')+'<dt>'+STEP[0]+'</dt><dd>'+(lines(r).map(x=>esc(x.sku)+' '+planTag(x.status)+(x.reason?' <span class="m">'+esc(tr(x.reason))+'</span>':'')).join('<br>')||'-')+'</dd>'+
  '<dt>'+STEP[1]+'</dt><dd>'+pct(r.checked-r.oos.length,r.checked)+(r.low.length?'<br>'+L('เหลือน้อย: ','Low stock: ')+esc(r.low.join(', ')):'')+(r.oos.length?'<br>'+L('หมด: ','Out of stock: ')+r.oos.map(oosText).join('<br>'):' <span class="m">'+L('มีครบ '+r.checked+' รายการ','all '+r.checked+' products available')+'</span>')+'</dd>'+
  '<dt>'+STEP[2]+'</dt><dd>'+(r.posm.map(x=>esc(x[0])+' '+posmTag(x[1])+(x[1]!=='มี'&&x[2]?' <span class="m">'+(x[2]===FIX?L('แก้แล้ว','corrected'):L('ยังแก้ไม่ได้','not yet corrected'))+'</span>':'')).join('<br>')||'-')+'</dd>'+
  '<dt>'+STEP[3]+'</dt><dd>'+(r.issues.map(issText).join('<br>')||L('ไม่มี','None'))+'</dd></dl>'+
  (r.shelf.length?'<div class="pics" style="margin-top:14px">'+r.shelf.map(s=>s.after?duo(s.photo,s.after,secName(s.section)):pic(s.photo,secName(s.section))).join('')+'</div>':'');
}
function visitHtml(v){
  const r=D.reports.find(x=>x.id===v.reportId),map=u=>u?'<a href="'+esc(u)+'" target="_blank" rel="noopener">ดูแผนที่</a>':'<span class="m">ไม่ได้ตำแหน่ง</span>';
  return '<dl><dt>พนักงาน</dt><dd>'+esc(v.staff)+'</dd><dt>เช็คอิน</dt><dd>'+clock(v.inAt)+' น. '+map(v.inMap)+(v.inKm==null?'':' <span class="m">ห่างสาขาราว '+v.inKm.toFixed(1)+' กม.</span>')+'</dd><dt>เช็คเอาท์</dt><dd>'+(v.outAt?clock(v.outAt)+' น. '+map(v.outMap):v.status==='Cancelled'?'ยกเลิกเช็คอิน':'ยังไม่เช็คเอาท์')+'</dd>'+(v.outAt?'<dt>อยู่ในสาขา</dt><dd>'+dur(mins(v))+'</dd>':'')+'</dl>'+
  '<div class="io" style="margin-top:14px">'+pic(v.inPhoto,'เช็คอิน '+clock(v.inAt))+pic(v.outPhoto,'เช็คเอาท์ '+(clock(v.outAt)||'--:--'))+'</div>'+(r?reportHtml(r):v.status==='Open'?'<p class="m" style="margin-top:14px">รายงานจะขึ้นหลังเช็คเอาท์</p>':'');
}

/* ---------- แกลเลอรี: แยกตามชนิดรูป แล้วแยกตามสาขา ---------- */
const CAT=SUP?[['in','รูปเช็คอิน','ถ่ายตอนเข้าสาขา'],['ba','รูปก่อน–หลัง','ชั้นวางที่ไม่ตรงแบบ และน้องแก้แล้ว'],['shelf','รูปชั้นวาง','ชั้นวางที่ไม่ได้แก้ แยกตามโซน'],['out','รูปเช็คเอาท์','ถ่ายก่อนออกจากสาขา']]:[['ba',L('รูปก่อน–หลัง','Before and after'),L('ชั้นวางที่ไม่ตรงแบบ และน้องแก้ให้ตรงแล้วในวันนั้น','Shelves corrected by the merchandiser during the visit')],['shelf',L('รูปชั้นวาง','Shelf photos'),L('การจัดเรียงสินค้าจริงบนชั้น ที่น้องถ่ายจากสาขา','Actual product display on the shelf, taken in store by the merchandiser')]];
const catName=k=>CAT.find(c=>c[0]===k)[1];
function albums(){
  const o={},put=(cat,x,id,at,more,id2)=>{if(!id)return;const k=cat+'|'+x.storeNo;(o[k]=o[k]||{k,cat,no:x.storeNo,name:nm(x.store),list:[]}).list.push({id,id2,at,cap:'<b>'+catName(cat)+'</b><br>'+(more?more+'<br>':'')+'<span class="m">'+day(at)+' '+clock(at)+(SUP?' น.':'')+'</span>'})};
  const shelves=(r,v)=>r.shelf.forEach(s=>{const n=secName(s.section)+'<br>'+planTag(planOf({shelf:[s]}));s.after?put('ba',v,s.photo,r.at,n,s.after):put('shelf',v,s.photo,r.at,n)});
  if(SUP)D.visits.filter(v=>v.status!=='Cancelled').forEach(v=>{put('in',v,v.inPhoto,v.inAt,esc(v.staff));const r=D.reports.find(x=>x.id===v.reportId);if(r)shelves(r,v);put('out',v,v.outPhoto,v.outAt,esc(v.staff))});
  else rows().forEach(r=>shelves(r,r));
  return Object.values(o).map(a=>{a.list.sort(last);return a}).sort((a,b)=>a.name.localeCompare(b.name,L('th','en')));
}
const nPic=(n,c)=>num(n)+(c==='ba'?L(' คู่',n===1?' pair':' pairs'):L(' รูป',n===1?' photo':' photos'));
function galleryHtml(){
  const A=albums();
  return CAT.map(([k,t,d])=>{const a=A.filter(x=>x.cat===k);return '<section class="box"><div class="ghd"><div><h2>'+t+'</h2><p class="m">'+d+'</p></div><span class="tag">'+(a.length?nPic(sum(a,x=>x.list.length),k)+L(' จาก '+a.length+' สาขา',' from '+a.length+(a.length===1?' store':' stores')):L('ยังไม่มีรูป','No photos yet'))+'</span></div><div class="alb'+(k==='ba'?' wide':'')+'">'+
    (a.map(x=>'<button class="pic" data-a="album" data-k="'+esc(x.k)+'">'+(k==='ba'?'<span class="duo"><span>'+img(x.list[0].id)+'<em>'+L('ก่อน','Before')+'</em></span><span>'+img(x.list[0].id2)+'<em class="g">'+L('หลัง','After')+'</em></span></span>':'<span class="cov">'+img(x.list[0].id)+'<em>'+t+'</em></span>')+'<b>'+esc(x.name)+'</b><br><span class="m">'+nPic(x.list.length,k)+L(', ล่าสุด ',', latest ')+day(x.list[0].at)+'</span></button>').join('')||'<span class="ph0"></span>'.repeat(4))+'</div></section>'}).join('');
}
const tabs=(on,a)=>'<div class="tabs">'+a.map(x=>'<button data-a="tab" data-k="'+x[0]+'" aria-pressed="'+(on===x[0])+'">'+x[1]+'</button>').join('')+'</div>';

/* ---------- ซุป ---------- */
const FAR=2,km=v=>Math.max(v.inKm||0,v.outKm||0),farTag=v=>km(v)>FAR?'<span class="tag r">ห่างสาขา '+km(v).toFixed(1)+' กม.</span>':'';
const NAME={idle:'ยังไม่เข้า',now:'อยู่ในสาขา',went:'ออกแล้ว'};
function supMain(){
  const T=D.staff.map(n=>{const all=D.visits.filter(v=>v.staff===n).sort((a,b)=>a.inAt<b.inAt?1:-1),vs=all.filter(v=>v.status!=='Cancelled');return{n,all,vs,s:vs.some(v=>v.status==='Open')?'now':vs.length?'went':'idle',own:D.stores.filter(s=>s.staff.toLowerCase()===n.toLowerCase()).length}});
  const iss=D.reports.filter(r=>r.issues.length||r.oos.length),now=U.from===today(),far=D.visits.filter(v=>v.status!=='Cancelled'&&km(v)>FAR);
  let h='<div class="count">'+Object.keys(NAME).map(k=>'<button data-a="st" data-k="'+k+'" aria-pressed="'+(U.st===k)+'"><b>'+T.filter(t=>t.s===k).length+'</b>'+NAME[k]+'</button>').join('')+'</div>'+
  tabs(U.tab,[['team','น้อง '+T.length+' คน'],['iss','ต้องตาม '+(iss.length+far.length)],['map','แผนที่ F4'],['pic','แกลเลอรี']]);
  if(U.tab==='pic')return h+galleryHtml();
  if(U.tab==='map')return h+mapBox();
  if(U.tab==='team')h+=T.filter(t=>!U.st||t.s===U.st).map(t=>'<section class="st"><div class="h"><h3>'+esc(t.n)+'</h3><span class="tag '+({now:'y',idle:'r',went:'g'}[t.s])+'">'+NAME[t.s]+'</span></div>'+
    t.all.map(v=>{const r=D.reports.find(x=>x.id===v.reportId);return '<div class="vis"><button class="v" data-a="visit" data-k="'+esc(v.id)+'"><span class="t"><b>'+esc(nm(v.store))+'</b><span class="s">'+
      (v.status==='Cancelled'?'<span class="tag">ยกเลิก</span>':v.status==='Open'?'<span class="tag y">'+(now?'อยู่มาแล้ว '+dur(mins(v)):'ไม่ได้เช็คเอาท์')+'</span>':'<span class="tag">'+dur(mins(v))+'</span>')+farTag(v)+
      (r?(planOf(r)?planTag(planOf(r)):'')+(r.oos.length?'<span class="tag r">สินค้าหมด '+r.oos.length+'</span>':'')+(r.issues.length?'<span class="tag r">ปัญหา '+r.issues.length+'</span>':''):'')+'</span></span></button><div class="io">'+pic(v.inPhoto,'เช็คอิน '+clock(v.inAt))+pic(v.outPhoto,'เช็คเอาท์ '+(clock(v.outAt)||'--:--'))+'</div></div>'}).join('')+
    (t.all.length?'':'<div class="vis"><p class="m" style="padding-bottom:10px">ดูแล '+t.own+' สาขา '+(now?'วันนี้ยังไม่เช็คอิน':'ไม่ได้เช็คอินวันนี้')+'</p><div class="io">'+pic('','เช็คอิน --:--')+pic('','เช็คเอาท์ --:--')+'</div></div>')+'</section>').join('')||'<p class="none">ไม่มีน้องในกลุ่มนี้</p>';
  else h+='<section class="box">'+far.map(v=>'<div class="iss"><button class="lk" style="padding:0" data-a="visit" data-k="'+esc(v.id)+'">'+esc(nm(v.store))+'</button> <span class="m">'+esc(v.staff)+' '+clock(v.inAt)+' น.</span><p><b>ลงเวลาห่างสาขา</b> ราว '+km(v).toFixed(1)+' กม. ควรเปิดแผนที่ตรวจ</p></div>').join('')+(iss.map(r=>'<div class="iss"><button class="lk" style="padding:0" data-a="report" data-k="'+esc(r.id)+'">'+esc(nm(r.store))+'</button> <span class="m">'+esc(r.staff)+' '+clock(r.at)+' น.</span>'+r.issues.map(x=>'<p>'+issText(x)+'</p>').join('')+(r.oos.length?'<p><b>สินค้าหมด</b> '+r.oos.map(oosText).join(', ')+'</p>':'')+'</div>').join('')||'<p class="none">ยังไม่มีสินค้าหมดหรือปัญหาที่น้องแจ้ง</p>'.repeat(far.length?0:1))+'</section>';
  return h;
}

/* ---------- แดชบอร์ด ---------- */
const was={};
/* v = 0-100, start = ค่าที่แท่งเริ่มก่อนขยับ */
const col=(k,v,label,name,sub,tone,start)=>'<button class="col" data-a="spin" aria-label="'+esc(name+' '+label+(sub?' '+sub.replace(/<[^>]+>/g,''):''))+'"><span class="hold"><span class="cub"><s></s><s></s><s></s><s></s></span>'+(v?'<span class="fil '+tone+'" data-h="'+v+'" data-id="'+esc(k)+'" style="--h:'+(was[k]??start)+'%"><s></s><s></s><s></s><s></s></span>':'')+'</span><b>'+label+'</b><span class="nm">'+esc(name)+'</span>'+(sub?'<span class="m">'+sub+'</span>':'')+'</button>';
const sec=(i,note,body)=>'<section class="sec box"><div class="hd"><i>'+(i+1)+'</i><h2>'+STEP[i]+'</h2></div><p class="m">'+note+'</p>'+body+'</section>';
const isPs=no=>!!(D.stores.find(s=>s.no===no)||{}).perfect;
const pass=x=>(!U.ps||isPs(x.storeNo||x.no)===(U.ps==='y'))&&(!U.store||(x.storeNo||x.no)===U.store)&&(!U.prov||(D.stores.find(s=>s.no===(x.storeNo||x.no))||x).province===U.prov);
const rows=()=>D.reports.filter(pass);
const zones=new Set(),who=n=>String(n||'').replace(/([^\d\s])(\d+)$/,'$1 $2');
/* สาขาที่เช็คอินแล้วแต่ยังไม่ส่งรายงาน */
const openAt=no=>(D.live||[]).filter(v=>v.no===no&&v.open).sort(last)[0],been=no=>(D.live||[]).some(v=>v.no===no);
const liveTag=v=>ymd(v.at)===today()?'<span class="tag y">'+L('อยู่ในสาขา','In store now')+'</span><br><span class="m">'+L('เข้า ','since ')+clock(v.at)+'</span>':'<span class="tag r">'+L('ยังไม่ส่งรายงาน','Report pending')+'</span><br><span class="m">'+day(v.at)+'</span>';
const storeTable=(S,G)=>'<div class="tw"><table><thead><tr><th>'+L('สาขา','Store')+'</th><th>'+L('ล่าสุด','Latest report')+'</th><th>'+L('ชั้นวางล่าสุด','Latest shelf status')+'</th><th>'+L('F4 เดือน','F4 ')+monthName()+'</th><th class="n">OSA</th><th class="n">POSM</th><th class="n">'+L('ปัญหา','Issues')+'</th></tr></thead><tbody>'+S.map(s=>({s,a:(G[s.no]||[]).slice().sort(last)})).sort((x,y)=>(y.a.length>0)-(x.a.length>0)||!!openAt(y.s.no)-!!openAt(x.s.no)||(x.a.length?last(x.a[0],y.a[0]):0)).map(({s,a})=>{const r=a[0],c=sum(a,x=>x.checked),p=a.flatMap(x=>x.posm),i=sum(a,x=>x.issues.length),no='<span class="m">-</span>';return '<tr><td>'+(r?'<button class="lk" data-a="store" data-k="'+esc(s.no)+'">'+esc(nm(s.name))+'</button>':'<b>'+esc(nm(s.name))+'</b>')+'<br><span class="m">Makro '+esc(s.no)+(s.zone?' '+esc(s.province):'')+(s.perfect?', Perfect Store':'')+'</span></td><td style="white-space:nowrap">'+(r?day(r.at)+'<br><span class="m">'+a.length+L(' รายงาน',a.length===1?' report':' reports')+'</span>':openAt(s.no)?liveTag(openAt(s.no)):'<span class="tag">'+L('ยังไม่เข้า','Not visited')+'</span>')+'</td><td>'+(r&&planOf(r)?planTag(planOf(r)):no)+'</td><td>'+f4Tag(vis(s.no),D.f4.need)+'</td><td class="n">'+(r?pct(c-sum(a,x=>x.oos.length),c):no)+'</td><td class="n">'+(r?pct(p.filter(good).length,p.length):no)+'</td><td class="n">'+(!r?no:i?'<span class="tag r">'+i+'</span>':'0')+'</td></tr>'}).join('')+'</tbody></table></div>';
const mapBox=()=>'<section class="box"><h2>'+L('แผนที่การเข้าสาขา เดือน','Store visit map, ')+monthName()+'</h2><p class="m">'+L('แท่งสูงขึ้นและเปลี่ยนสีตามจำนวนครั้งที่เข้า ครบ '+D.f4.need+' ครั้งเป็นสีเขียว','Columns grow and change colour with each visit, and turn green at '+D.f4.need+' visits')+'</p><div id="map3"></div></section>';
function putMap(){
  const e=document.getElementById('map3');if(!e)return;const G=by(D.reports,r=>r.storeNo);
  MAP.put(e,D.stores.filter(s=>pass(s)&&s.lat&&s.lng).map(s=>{const o=openAt(s.no);return Object.assign({},s,{n:vis(s.no),need:D.f4.need,open:!!o&&ymd(o.at)===today(),rep:!!G[s.no]})}),monthName());
}
/* KPI 4 ข้อที่ตกลงกับลูกค้า */
function kpi(R,S){
  const need=S.length*D.f4.need,got=sum(S,s=>cap(s.no)),full=S.filter(s=>vis(s.no)>=D.f4.need).length;
  const V=(D.live||[]).filter(v=>S.some(s=>s.no===v.no)&&!(v.open&&ymd(v.at)===today())),sent=V.filter(v=>!v.open).length,inNow=S.filter(s=>{const v=openAt(s.no);return v&&ymd(v.at)===today()}).length;
  const ln=R.flatMap(lines),pm=R.flatMap(r=>r.posm),all=ln.length+pm.length,bad=ln.filter(x=>x.status!==OK).length+pm.filter(x=>x[1]!=='มี').length,fx=ln.filter(x=>x.status===FIX).length+pm.filter(x=>x[1]!=='มี'&&x[2]===FIX).length;
  const ck=sum(R,r=>r.checked),oo=sum(R,r=>r.oos.length),lw=sum(R,r=>r.low.length),NO0=L('ยังไม่มีข้อมูลในช่วงนี้','No data in this period');
  const card=(t,v,p,n)=>'<div class="box"><h3>'+t+'</h3><span class="v">'+v+'</span><span class="tube"><i class="'+(p>=100?'g':'')+'" style="width:'+Math.min(100,p||0)+'%"></i></span><span class="m">'+n+'</span></div>';
  return '<div class="kpi">'+
   card(L('เข้าสาขาตามแผน F'+D.f4.need,'F'+D.f4.need+' store coverage'),num(got)+' <small>/ '+num(need)+L(' ครั้ง',' visits')+'</small>',need?got/need*100:0,L('เดือน'+monthName()+' ครบแล้ว '+full+' จาก '+S.length+' สาขา',monthName()+', '+full+' of '+S.length+' stores complete')+(inNow?L(', อยู่ในสาขาตอนนี้ ',', in store now ')+inNow:''))+
   card(L('รายงานและรูปครบ','Reports and photos'),pct(sent,V.length),P(sent,V.length),V.length?L('ส่งแล้ว '+sent+' จาก '+V.length+' ครั้งที่เช็คอิน',sent+' of '+V.length+' visits reported'):NO0)+
   card(L('Planogram และ POSM','Planogram and POSM'),pct(all-bad+fx,all),P(all-bad+fx,all),!all?NO0:bad?L('พบไม่ตรง '+bad+' จุด แก้แล้ว '+fx+' จุด',num(bad)+(bad===1?' gap':' gaps')+' found, '+num(fx)+' corrected'):L('ตรงมาตรฐานทุกจุดที่ตรวจ','All checked points meet the standard'))+
   card(L('สินค้ามีบนชั้น','Stock visibility'),pct(ck-oo,ck),P(ck-oo,ck),!ck?NO0:L('จากที่ตรวจ '+ck+' ครั้ง เหลือน้อย '+lw+', หมด '+oo,ck+' checks, '+lw+' low, '+oo+' out of stock'))+'</div>';
}
function dashMain(){
  const R=rows(),S=D.stores.filter(pass),G=by(R,r=>r.storeNo),n=R.length,NO0=L('ยังไม่มีข้อมูล','No data yet'),rep=c=>c?L('จาก '+num(c)+' รายงาน','from '+num(c)+' report'+(c===1?'':'s')):L('ยังไม่มีข้อมูล','no data yet');
  const iss=R.flatMap(r=>r.issues.map(x=>({r,x})));
  let h=tabs(U.tab,[['sum',L('ภาพรวม','Overview')],['pic',L('แกลเลอรีรูป','Photo gallery')]]);
  if(U.tab==='pic')return h+galleryHtml();
  h+=kpi(R,S)+mapBox()+'<div class="grid2">';
  /* 1 */
  const pl=R.flatMap(lines),pc=k=>pl.filter(x=>k===2?x.status!==OK&&x.status!==FIX:x.status===[OK,FIX][k]).length,ph=sum(R,r=>r.shelf.filter(s=>s.photo).length);
  h+=sec(0,L('ตรวจแยกทีละสินค้า ','Checked product by product, ')+rep(R.length),'<div class="cols c3">'+[[OK,'green'],[FIX,'gold'],[NO,'red']].map((x,k)=>col('p'+k,P(pc(k),pl.length),pct(pc(k),pl.length),planName(x[0]),pl.length?num(pc(k))+L(' จาก '+pl.length+' จุด',' of '+pl.length):'',x[1],0)).join('')+'</div>'+(ph?'<button class="lk" data-a="gallery">'+L('ดูรูปชั้นวาง '+ph+' รูป','View '+ph+' shelf photo'+(ph===1?'':'s'))+'</button>':''));
  /* 2 OSA รายสินค้า */
  const seen={},out={},low={};R.forEach(r=>{r.low.forEach(k=>low[k]=(low[k]||0)+1);(r.skus||[]).forEach(k=>seen[k]=(seen[k]||0)+1);r.oos.forEach(x=>out[x.sku]=(out[x.sku]||0)+1)});
  const sk=(D.sku||[]).length?D.sku:Object.keys(seen);
  h+=sec(1,L('แต่ละสินค้าเริ่มที่ 100% ลดลงเมื่อพบว่าหมด ','Each product starts at 100% and drops when out of stock, ')+rep(n),'<div class="cols">'+sk.map(k=>{const c=seen[k]||0,o=out[k]||0,v=P(c-o,c);return col('s'+k,v,v===null?'-':v+'%',k,!c?NO0:o?'<span class="tag r">'+L('หมด '+o+' จาก '+c+' ครั้ง','Out '+o+' of '+c+' checks')+'</span>'+(low[k]?' <span class="tag y">'+L('เหลือน้อย ','Low ')+low[k]+'</span>':''):low[k]?'<span class="tag y">'+L('เหลือน้อย '+low[k]+' จาก '+c+' ครั้ง','Low '+low[k]+' of '+c+' checks')+'</span>':L('มีครบทุกครั้ง','Always available'),'blue',100)}).join('')+'</div>');
  /* 3 */
  const po=by(R.flatMap(r=>r.posm),x=>x[0]);
  h+=sec(2,L('มีและสภาพดี รวมที่น้องติดใหม่แล้ว ','In place and in good condition, including corrected, ')+rep(n),'<div class="cols">'+[...new Set((D.posm||[]).concat(Object.keys(po)))].map(k=>{const a=po[k]||[],c=t=>a.filter(x=>x[1]===t&&!good(x)).length,g=a.filter(good).length,f=a.filter(x=>x[1]!=='มี'&&good(x)).length;return col('m'+k,P(g,a.length),pct(g,a.length),k,!a.length?NO0:[f&&'<span class="tag y">'+L('แก้แล้ว ','Corrected ')+f+'</span>',c('ชำรุด')&&'<span class="tag y">'+tr('ชำรุด')+' '+c('ชำรุด')+'</span>',c('ไม่มี')&&'<span class="tag r">'+tr('ไม่มี')+' '+c('ไม่มี')+'</span>'].filter(Boolean).join(' ')||L('ครบทุกครั้ง','Always in place'),'blue',0)}).join('')+'</div>');
  /* 4 */
  const tc=by(iss,x=>x.x.type),ty=[...new Set(['สินค้า','โปรโมชั่น','ราคา','พื้นที่ Shelf / Display','อื่น ๆ'].concat(Object.keys(tc)))],tm=Math.max(1,...ty.map(k=>(tc[k]||[]).length));
  h+=sec(3,num(iss.length)+L(' เรื่อง ',' issue'+(iss.length===1?'':'s')+' ')+(n?rep(n):''),'<div class="cols c5">'+ty.map(k=>{const c=(tc[k]||[]).length;return col('i'+k,Math.round(c/tm*100),num(c),tr(k),'','red',0)}).join('')+'</div>'+iss.sort((a,b)=>last(a.r,b.r)).slice(0,3).map(({r,x})=>'<div class="iss">'+issText(x)+'<br><span class="m">'+esc(nm(r.store))+', '+day(r.at)+'</span></div>').join('')+(iss.length>3?'<p class="m" style="padding-top:10px">'+L('แสดง 3 เรื่องล่าสุด ดูทั้งหมดได้ในไฟล์ดาวน์โหลด','Showing the latest 3. The full list is in the download.')+'</p>':''));
  /* รายสาขา: ขึ้นครบทุกสาขา */
  h+='</div><section class="box"><h2>'+L('ผลราย Merchandiser','Results by zone')+'</h2><p class="m">'+L('แตะชื่อเพื่อดูสาขาที่ดูแล','Select a zone to see its stores')+'</p><div class="zones">'+Object.entries(by(S,s=>CLIENT?s.zone||s.province||'No zone':who(s.staff)||'ยังไม่ระบุคนดูแล')).sort((a,b)=>CLIENT?b[1].length-a[1].length:a[0].localeCompare(b[0],'en',{numeric:true})).map(([z,ss])=>{
    const a=ss.flatMap(s=>G[s.no]||[]),v=sum(ss,s=>cap(s.no)),w=ss.length*D.f4.need,c=sum(a,x=>x.checked),p=a.flatMap(x=>x.posm),i=sum(a,x=>x.issues.length),on=zones.has(z)||!!U.store;
    return '<div class="zone"><button data-a="zone" data-k="'+esc(z)+'" aria-expanded="'+on+'"><span class="zn"><b>'+esc(z)+'</b><span class="m">'+L('เข้าแล้ว '+v+' จาก '+w+' ครั้ง, '+ss.length+' สาขา',v+' of '+w+' visits, '+ss.length+' stores')+'</span><span class="tube"><i class="'+(v>=w?'g':'')+'" style="width:'+v/w*100+'%"></i></span></span><span class="zk"><span class="m">OSA</span><b>'+pct(c-sum(a,x=>x.oos.length),c)+'</b></span><span class="zk"><span class="m">POSM</span><b>'+pct(p.filter(good).length,p.length)+'</b></span><span class="zk"><span class="m">'+L('ปัญหา','Issues')+'</span><b>'+i+'</b></span><span class="arr" aria-hidden="true"></span></button>'+(on?storeTable(ss,G):'')+'</div>'}).join('')+'</div></section>';
  if(!CLIENT){
    const V=D.visits.filter(v=>v.status!=='Cancelled'&&pass(v)),T=D.staff.map(n=>{const vs=V.filter(v=>v.staff===n),dn=vs.filter(v=>v.outAt),mine=S.filter(s=>s.staff.toLowerCase()===n.toLowerCase());return{n,mine,vs,hit:sum(mine,s=>cap(s.no)),avg:dn.length?Math.round(sum(dn,mins)/dn.length):null,bad:vs.filter(v=>!v.outAt&&ymd(v.inAt)<today()).length}}).filter(t=>t.mine.length||t.vs.length);
    h+='<section class="box"><h2>เช็คอินและเช็คเอาท์ของน้อง</h2><div class="tw"><table><thead><tr><th>พนักงาน</th><th class="n">เช็คอิน</th><th class="n">F4 เดือน'+monthName()+'</th><th class="n">เวลาเฉลี่ยต่อสาขา</th><th class="n">ลืมเช็คเอาท์</th></tr></thead><tbody>'+T.map(t=>'<tr><td>'+esc(who(t.n))+'</td><td class="n">'+t.vs.length+'</td><td class="n">'+t.hit+' / '+t.mine.length*D.f4.need+'</td><td class="n">'+(t.avg===null?'-':dur(t.avg))+'</td><td class="n">'+(t.bad?'<span class="tag r">'+t.bad+'</span>':'0')+'</td></tr>').join('')+'</tbody></table></div></section>';
  }
  return h;
}

/* ---------- แผนที่ 3 มิติ: แท่งสูงขึ้นและไล่สีตามจำนวนครั้งที่เข้า ครบ F4 เป็นสีเขียว ---------- */
const PROV=[["ปทุมธานี","Pathum Thani",[100.68,14.17],[[100.912,14.214],[100.914,14.021],[100.905,13.955],[100.905,13.95],[100.886,13.945],[100.862,13.943],[100.837,13.937],[100.679,13.918],[100.663,13.92],[100.585,13.942],[100.552,13.948],[100.507,13.946],[100.494,13.949],[100.485,13.956],[100.474,13.961],[100.409,13.986],[100.397,13.989],[100.387,13.99],[100.38,13.991],[100.363,14.0],[100.36,14.003],[100.34,14.044],[100.338,14.05],[100.337,14.061],[100.336,14.068],[100.337,14.076],[100.338,14.082],[100.346,14.095],[100.349,14.105],[100.35,14.114],[100.459,14.114],[100.491,14.111],[100.497,14.111],[100.502,14.112],[100.523,14.123],[100.528,14.123],[100.531,14.122],[100.539,14.118],[100.547,14.114],[100.55,14.113],[100.554,14.113],[100.603,14.123],[100.613,14.126],[100.619,14.129],[100.631,14.144],[100.651,14.162],[100.656,14.165],[100.823,14.242],[100.866,14.261],[100.871,14.261],[100.877,14.26],[100.896,14.246]]],["กรุงเทพฯ","Bangkok",[100.79,13.83],[[100.855,13.692],[100.837,13.69],[100.828,13.691],[100.818,13.696],[100.815,13.697],[100.807,13.699],[100.799,13.701],[100.797,13.703],[100.788,13.708],[100.781,13.711],[100.773,13.713],[100.756,13.714],[100.727,13.711],[100.713,13.712],[100.709,13.71],[100.705,13.707],[100.7,13.7],[100.697,13.691],[100.696,13.687],[100.688,13.663],[100.686,13.66],[100.683,13.657],[100.679,13.655],[100.67,13.653],[100.664,13.653],[100.606,13.656],[100.602,13.657],[100.598,13.658],[100.585,13.667],[100.591,13.677],[100.592,13.68],[100.595,13.682],[100.597,13.685],[100.598,13.691],[100.596,13.697],[100.591,13.7],[100.587,13.701],[100.584,13.705],[100.58,13.709],[100.571,13.708],[100.561,13.704],[100.557,13.698],[100.549,13.682],[100.538,13.681],[100.53,13.674],[100.522,13.665],[100.519,13.663],[100.516,13.662],[100.507,13.666],[100.503,13.667],[100.501,13.667],[100.499,13.665],[100.498,13.662],[100.501,13.647],[100.501,13.64],[100.496,13.607],[100.494,13.6],[100.489,13.594],[100.481,13.589],[100.475,13.586],[100.463,13.584],[100.46,13.566],[100.467,13.496],[100.467,13.496],[100.43,13.489],[100.401,13.491],[100.401,13.491],[100.404,13.496],[100.407,13.5],[100.409,13.502],[100.41,13.505],[100.412,13.508],[100.412,13.512],[100.405,13.56],[100.39,13.612],[100.385,13.621],[100.373,13.633],[100.369,13.636],[100.366,13.637],[100.362,13.638],[100.354,13.64],[100.349,13.649],[100.346,13.657],[100.332,13.73],[100.327,13.751],[100.329,13.762],[100.333,13.773],[100.336,13.799],[100.432,13.8],[100.47,13.795],[100.478,13.795],[100.481,13.796],[100.488,13.798],[100.491,13.801],[100.493,13.804],[100.494,13.812],[100.495,13.818],[100.497,13.823],[100.516,13.841],[100.522,13.848],[100.552,13.948],[100.585,13.942],[100.663,13.92],[100.679,13.918],[100.837,13.937],[100.862,13.943],[100.886,13.945],[100.905,13.95],[100.897,13.847],[100.899,13.841],[100.901,13.837],[100.913,13.83],[100.918,13.826],[100.921,13.821],[100.924,13.818],[100.924,13.813],[100.921,13.808],[100.899,13.784],[100.894,13.777],[100.857,13.719],[100.849,13.709],[100.849,13.704]]],["นนทบุรี","Nonthaburi",[100.36,14.02],[[100.35,14.114],[100.349,14.105],[100.346,14.095],[100.338,14.082],[100.337,14.076],[100.336,14.068],[100.337,14.061],[100.338,14.05],[100.34,14.044],[100.36,14.003],[100.363,14.0],[100.38,13.991],[100.387,13.99],[100.397,13.989],[100.409,13.986],[100.474,13.961],[100.485,13.956],[100.494,13.949],[100.507,13.946],[100.552,13.948],[100.522,13.848],[100.516,13.841],[100.497,13.823],[100.495,13.818],[100.494,13.812],[100.493,13.804],[100.491,13.801],[100.488,13.798],[100.481,13.796],[100.478,13.795],[100.47,13.795],[100.432,13.8],[100.336,13.799],[100.316,13.839],[100.307,13.865],[100.3,13.878],[100.291,13.892],[100.29,13.895],[100.288,13.901],[100.286,13.929],[100.291,13.956],[100.295,13.969],[100.295,13.974],[100.294,13.98],[100.291,13.99],[100.288,13.995],[100.286,13.998],[100.283,14.001],[100.281,14.004],[100.279,14.006],[100.273,14.014],[100.269,14.019],[100.264,14.029],[100.263,14.036],[100.265,14.044],[100.275,14.066],[100.279,14.075],[100.28,14.08],[100.283,14.116],[100.288,14.122],[100.299,14.134],[100.303,14.136],[100.309,14.136],[100.333,14.13],[100.34,14.125]]],["นครปฐม","Nakhon Pathom",[100.05,14.0],[[100.283,14.116],[100.28,14.08],[100.279,14.075],[100.275,14.066],[100.265,14.044],[100.263,14.036],[100.264,14.029],[100.269,14.019],[100.273,14.014],[100.279,14.006],[100.281,14.004],[100.283,14.001],[100.286,13.998],[100.288,13.995],[100.291,13.99],[100.294,13.98],[100.295,13.974],[100.295,13.969],[100.291,13.956],[100.286,13.929],[100.288,13.901],[100.29,13.895],[100.291,13.892],[100.3,13.878],[100.307,13.865],[100.316,13.839],[100.336,13.799],[100.333,13.773],[100.329,13.762],[100.327,13.751],[100.332,13.73],[100.327,13.725],[100.322,13.722],[100.275,13.705],[100.273,13.704],[100.272,13.703],[100.274,13.694],[100.274,13.691],[100.273,13.689],[100.271,13.687],[100.268,13.685],[100.266,13.683],[100.265,13.681],[100.264,13.678],[100.264,13.674],[100.267,13.669],[100.267,13.666],[100.265,13.663],[100.259,13.661],[100.226,13.659],[100.222,13.658],[100.217,13.657],[100.214,13.658],[100.205,13.662],[100.197,13.668],[100.19,13.675],[100.181,13.677],[100.111,13.678],[100.079,13.684],[100.072,13.692],[100.059,13.694],[100.045,13.695],[100.04,13.697],[100.038,13.701],[100.038,13.705],[100.04,13.712],[100.04,13.716],[100.039,13.722],[100.036,13.728],[100.03,13.738],[100.025,13.741],[100.021,13.741],[100.016,13.738],[99.993,13.719],[99.99,13.716],[99.985,13.715],[99.977,13.713],[99.972,13.715],[99.967,13.718],[99.96,13.724],[99.952,13.737],[99.949,13.741],[99.948,13.745],[99.949,13.749],[99.953,13.763],[99.955,13.77],[99.955,13.774],[99.955,13.778],[99.953,13.786],[99.952,13.792],[99.951,13.796],[99.951,13.8],[99.954,13.813],[99.96,13.828],[99.961,13.832],[99.961,13.844],[99.96,13.849],[99.959,13.853],[99.955,13.864],[99.951,13.879],[99.951,13.883],[99.951,13.897],[99.951,13.904],[99.948,13.916],[99.945,13.922],[99.942,13.926],[99.934,13.931],[99.931,13.933],[99.924,13.936],[99.89,13.944],[99.88,13.945],[99.877,13.956],[99.861,13.965],[99.858,13.97],[99.852,13.988],[99.849,13.993],[99.843,13.996],[99.837,13.997],[99.827,14.003],[99.821,14.009],[99.813,14.023],[99.81,14.029],[99.808,14.035],[99.809,14.048],[99.812,14.062],[99.864,14.062],[99.879,14.066],[99.927,14.11],[99.979,14.143],[99.986,14.146],[99.989,14.146],[100.003,14.145],[100.017,14.141],[100.023,14.141],[100.129,14.144],[100.14,14.141],[100.152,14.14],[100.158,14.141],[100.162,14.143],[100.165,14.146],[100.166,14.149],[100.168,14.152],[100.171,14.154],[100.176,14.157],[100.221,14.177],[100.232,14.175],[100.26,14.172],[100.277,14.167],[100.281,14.161],[100.283,14.156]]],["สมุทรปราการ","Samut Prakan",[100.82,13.585],[[100.837,13.69],[100.855,13.692],[100.922,13.668],[100.94,13.658],[100.942,13.654],[100.945,13.644],[100.948,13.637],[100.947,13.633],[100.946,13.63],[100.93,13.613],[100.928,13.61],[100.921,13.598],[100.919,13.596],[100.916,13.594],[100.908,13.593],[100.905,13.592],[100.902,13.588],[100.901,13.582],[100.901,13.571],[100.901,13.565],[100.9,13.561],[100.898,13.559],[100.895,13.557],[100.892,13.556],[100.889,13.556],[100.885,13.556],[100.881,13.555],[100.878,13.554],[100.876,13.552],[100.874,13.549],[100.872,13.541],[100.87,13.538],[100.867,13.533],[100.865,13.528],[100.864,13.522],[100.86,13.5],[100.86,13.499],[100.859,13.498],[100.858,13.496],[100.852,13.493],[100.846,13.488],[100.841,13.478],[100.841,13.478],[100.814,13.486],[100.771,13.491],[100.75,13.5],[100.68,13.509],[100.65,13.52],[100.61,13.548],[100.592,13.555],[100.59,13.562],[100.592,13.572],[100.597,13.583],[100.599,13.597],[100.598,13.612],[100.587,13.592],[100.583,13.576],[100.584,13.534],[100.576,13.52],[100.556,13.511],[100.467,13.496],[100.467,13.496],[100.46,13.566],[100.463,13.584],[100.475,13.586],[100.481,13.589],[100.489,13.594],[100.494,13.6],[100.496,13.607],[100.501,13.64],[100.501,13.647],[100.498,13.662],[100.499,13.665],[100.501,13.667],[100.503,13.667],[100.507,13.666],[100.516,13.662],[100.519,13.663],[100.522,13.665],[100.53,13.674],[100.538,13.681],[100.549,13.682],[100.557,13.698],[100.561,13.704],[100.571,13.708],[100.58,13.709],[100.584,13.705],[100.587,13.701],[100.591,13.7],[100.596,13.697],[100.598,13.691],[100.597,13.685],[100.595,13.682],[100.592,13.68],[100.591,13.677],[100.585,13.667],[100.598,13.658],[100.602,13.657],[100.606,13.656],[100.664,13.653],[100.67,13.653],[100.679,13.655],[100.683,13.657],[100.686,13.66],[100.688,13.663],[100.696,13.687],[100.697,13.691],[100.7,13.7],[100.705,13.707],[100.709,13.71],[100.713,13.712],[100.727,13.711],[100.756,13.714],[100.773,13.713],[100.781,13.711],[100.788,13.708],[100.797,13.703],[100.799,13.701],[100.807,13.699],[100.815,13.697],[100.818,13.696],[100.828,13.691]]],["สมุทรสาคร","Samut Sakhon",[100.17,13.545],[[100.401,13.491],[100.381,13.492],[100.356,13.49],[100.337,13.482],[100.29,13.505],[100.275,13.517],[100.265,13.498],[100.253,13.486],[100.237,13.477],[100.15,13.444],[100.113,13.437],[100.089,13.426],[100.082,13.446],[100.077,13.455],[100.038,13.504],[100.039,13.529],[100.044,13.548],[100.045,13.574],[100.049,13.599],[100.053,13.606],[100.054,13.609],[100.059,13.614],[100.067,13.62],[100.071,13.624],[100.075,13.63],[100.077,13.638],[100.076,13.644],[100.079,13.684],[100.111,13.678],[100.181,13.677],[100.19,13.675],[100.197,13.668],[100.205,13.662],[100.214,13.658],[100.217,13.657],[100.222,13.658],[100.226,13.659],[100.259,13.661],[100.265,13.663],[100.267,13.666],[100.267,13.669],[100.264,13.674],[100.264,13.678],[100.265,13.681],[100.266,13.683],[100.268,13.685],[100.271,13.687],[100.273,13.689],[100.274,13.691],[100.274,13.694],[100.272,13.703],[100.273,13.704],[100.275,13.705],[100.322,13.722],[100.327,13.725],[100.332,13.73],[100.346,13.657],[100.349,13.649],[100.354,13.64],[100.362,13.638],[100.366,13.637],[100.369,13.636],[100.373,13.633],[100.385,13.621],[100.39,13.612],[100.405,13.56],[100.412,13.512],[100.412,13.508],[100.41,13.505],[100.409,13.502],[100.407,13.5],[100.404,13.496],[100.401,13.491]]]];
const TONE=[['#DEE0E3','#C0C4C9','#EDEEF0','#4A4F5C'],['#FFE9AE','#EBC25A','#FFF4D3','#5C4100'],['#FFC247','#DE9106','#FFDC8F','#4A3000'],['#C5DB62','#8FAE22','#DDEB9C','#33420A'],['#25B878','#0B7F4E','#74DBAB','#fff']];
const tone=(n,need)=>n<=0?0:n>=need?4:Math.min(3,Math.max(1,Math.round(n/need*4)));
const MAP=(()=>{
  const el=document.createElement('div');el.className='map3';
  el.innerHTML='<div class="zchip"></div><div class="stage"><canvas tabindex="0" role="img"></canvas><div class="ctl">'+[['left',L('หมุนซ้าย','Rotate left'),'M9 5 4 10l5 5M4 10h9a6 6 0 0 1 6 6v2'],['right',L('หมุนขวา','Rotate right'),'m15 5 5 5-5 5M20 10h-9a6 6 0 0 0-6 6v2'],['in',L('ดูใกล้ขึ้น','Zoom in'),'M12 5v14M5 12h14'],['out',L('ดูไกลออก','Zoom out'),'M5 12h14']].map(b=>'<button data-m="'+b[0]+'" aria-label="'+b[1]+'" title="'+b[1]+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="'+b[2]+'"/></svg></button>').join('')+'</div></div><div class="leg"></div><div class="info" aria-live="polite"></div>';
  const cv=el.querySelector('canvas'),x=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const K=[107.9,110.6],km=(lng,lat)=>[(lng-100.5)*K[0],(lat-13.78)*K[1]];
  const land=PROV.map(p=>({n:L(p[0],p[1]),c:km(...p[2]),q:p[3].map(a=>km(...a))}));
  let S=[],zone='',sel='',W=0,H=0,cam={x:0,y:0,s:6,yaw:-.35,p:.92},to=Object.assign({},cam),raf=0,seen=false,grow=0,T0=0,hit=[],month='',zoom=1;
  const short=s=>nm(s.name).replace(/^makro\s*(food\s*service)?\s*-?\s*/i,'');
  const AG=PAGE==='agency',grp=s=>AG?who(s.staff):s.zone,near=()=>S.filter(s=>!zone||grp(s)===zone);
  const P=(X,Y,z)=>{const a=X-cam.x,b=Y-cam.y,c=Math.cos(cam.yaw),d=Math.sin(cam.yaw);return[W/2+(a*c-b*d)*cam.s,H*.56-(a*d+b*c)*cam.s*Math.sin(cam.p)-(z||0)*Math.cos(cam.p),a*d+b*c]};
  function fit(){
    const a=near();if(!a.length||!W)return;const c=Math.cos(to.yaw),d=Math.sin(to.yaw),u=a.map(s=>s.k[0]*c-s.k[1]*d),v=a.map(s=>s.k[0]*d+s.k[1]*c),m=q=>[Math.min(...q),Math.max(...q)],[u0,u1]=m(u),[v0,v1]=m(v),U1=(u0+u1)/2,V1=(v0+v1)/2;
    to.x=U1*c+V1*d;to.y=-U1*d+V1*c;to.s=Math.min(34,(W-(W<600?56:150))/Math.max(8,u1-u0),(H-150)/Math.max(6,(v1-v0)*Math.sin(to.p)))*zoom;
  }
  function size(){const w=el.clientWidth;if(!w)return;const h=Math.round(Math.max(330,Math.min(560,w*.62))),r=Math.min(2,devicePixelRatio||1);if(w===W&&h===H)return;W=w;H=h;cv.width=w*r;cv.height=h*r;cv.style.height=h+'px';x.setTransform(r,0,0,r,0,0);fit();Object.assign(cam,to);kick()}
  const path=a=>{x.beginPath();a.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath()};
  function paint(t){
    x.clearRect(0,0,W,H);const e=Math.sin(cam.p),D1=16;
    const tops=land.map(l=>l.q.map(q=>P(q[0],q[1])));
    /* ขอบแผ่นดินหนา */
    x.fillStyle='rgba(16,26,58,.13)';tops.forEach(a=>{path(a.map(p=>[p[0]+5,p[1]+D1+9]));x.fill()});
    tops.forEach(a=>{a.forEach((p,i)=>{const q=a[(i+1)%a.length];x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1]);x.lineTo(q[0],q[1]+D1);x.lineTo(p[0],p[1]+D1);x.closePath();x.fillStyle=x.strokeStyle=q[0]>p[0]?'#B3121A':'#DD4A50';x.lineWidth=.7;x.fill();x.stroke()})});
    tops.forEach((a,i)=>{path(a);x.fillStyle=['#F8F9FA','#FFFFFF','#FBFBFB','#F4F5F7','#F7F8F9','#FBFBFC'][i%6];x.fill();x.strokeStyle='#D1D5DB';x.lineWidth=1.4;x.lineJoin='round';x.stroke()});
    x.textAlign='center';x.textBaseline='middle';x.font="600 "+(W<600?13:15)+"px 'Anuphan Variable','Noto Sans Thai',sans-serif";x.fillStyle='#6B7080';
    land.forEach(l=>{const p=P(l.c[0],l.c[1]),w=x.measureText(l.n).width/2+8;if(p[0]>-20&&p[0]<W+20)x.fillText(l.n,Math.max(w,Math.min(W-w,p[0])),p[1]>-40?Math.max(20,p[1]):p[1])});
    /* แท่ง */
    const r=Math.max(W<600?6:8,Math.min(17,cam.s*.95)),lh=r*1.35,A=S.map(s=>({s,p:P(s.k[0],s.k[1])})).sort((a,b)=>b.p[2]-a.p[2]);hit=[];
    A.forEach(({s,p})=>{
      const off=zone&&grp(s)!==zone,c=TONE[tone(s.n,s.need)],lv=Math.min(4,s.n/s.need*4),h=Math.max(4,lv*lh*(still?1:grow))*Math.cos(cam.p)*1.55,X=p[0],Y=p[1],rr=off?r*.7:r;
      if(X<-30||X>W+30||Y<-30||Y>H+90)return;x.globalAlpha=off?.3:1;
      x.fillStyle='rgba(16,26,58,.17)';x.beginPath();x.ellipse(X+rr*.45,Y+rr*.22,rr*1.25,rr*1.25*e,0,0,7);x.fill();
      if(s.open){const w=still?.5:(t/1500)%1;x.strokeStyle='rgba(47,42,120,'+(1-w)+')';x.lineWidth=3;x.beginPath();x.ellipse(X,Y,rr*(1.2+w*1.5),rr*(1.2+w*1.5)*e,0,0,7);x.stroke()}
      if(s.no===sel){x.strokeStyle='#2F2A78';x.lineWidth=3.5;x.beginPath();x.ellipse(X,Y,rr*1.65,rr*1.65*e,0,0,7);x.stroke()}
      const g=x.createLinearGradient(X-rr,0,X+rr,0);g.addColorStop(0,c[0]);g.addColorStop(.35,c[2]);g.addColorStop(1,c[1]);
      x.fillStyle=g;x.beginPath();x.moveTo(X-rr,Y-h);x.lineTo(X-rr,Y);x.ellipse(X,Y,rr,rr*e,0,Math.PI,0,true);x.lineTo(X+rr,Y-h);x.closePath();x.fill();
      if(!off)for(let i=1;i<Math.floor(lv);i++){x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=1.3;x.beginPath();x.ellipse(X,Y-h*i/lv,rr,rr*e,0,Math.PI,0,true);x.stroke()}
      x.fillStyle=c[2];x.beginPath();x.ellipse(X,Y-h,rr,rr*e,0,0,7);x.fill();x.strokeStyle=c[1];x.lineWidth=.8;x.stroke();
      if(!off&&s.n&&r>=8){x.fillStyle=s.n>=s.need?'#054A2C':c[3];x.font='700 '+Math.round(r*1.15)+"px 'Anuphan Variable',sans-serif";x.fillText(s.n,X,Y-h+.5)}
      x.globalAlpha=1;hit.push({s,X,Y,h,r:rr,off});
    });
    /* ชื่อสาขา เมื่อดูใกล้หรือเลือกไว้ */
    const used=[],lab=hit.filter(q=>!q.off&&(q.s.no===sel||zone&&r>=9||cam.s>15)).sort((a,b)=>(b.s.no===sel)-(a.s.no===sel)||b.Y-a.Y);
    x.font="600 14px 'Anuphan Variable','Noto Sans Thai',sans-serif";
    lab.forEach(q=>{const t=short(q.s),w=x.measureText(t).width+14,b=[q.X-w/2,q.Y+q.r*e+5,w,22];if(b[0]<2)b[0]=2;if(b[0]+w>W-2)b[0]=W-2-w;
      if(q.s.no!==sel&&(used.some(u=>b[0]<u[0]+u[2]&&u[0]<b[0]+b[2]&&b[1]<u[1]+u[3]&&u[1]<b[1]+b[3])||hit.some(o=>o!==q&&!o.off&&o.X+o.r>b[0]&&o.X-o.r<b[0]+w&&o.Y+o.r*e>b[1]&&o.Y-o.h-o.r*e<b[1]+22)))return;used.push(b);
      x.fillStyle=q.s.no===sel?'#2F2A78':'rgba(255,255,255,.93)';x.beginPath();x.roundRect?x.roundRect(b[0],b[1],b[2],b[3],7):x.rect(...b);x.fill();x.fillStyle=q.s.no===sel?'#fff':'#101A3A';x.fillText(t,b[0]+w/2,b[1]+11.5)});
  }
  function frame(t){
    raf=0;if(!el.isConnected||!seen)return;if(!T0)T0=t;grow=1-Math.pow(1-Math.min(1,(t-T0)/1100),3);
    let mv=grow<1;for(const k in to){const d=to[k]-cam[k];if(Math.abs(d)>(k==='s'?.02:k==='x'||k==='y'?.02:.002)&&!still){cam[k]+=d*.16;mv=true}else cam[k]=to[k]}
    paint(t);if(mv||!still&&S.some(s=>s.open))kick();
  }
  const kick=()=>{if(!raf)raf=requestAnimationFrame(frame)};
  function info(){
    const s=S.find(s=>s.no===sel),b=el.querySelector('.info');
    if(!s){b.innerHTML='<p class="m">'+L('แตะแท่งเพื่อดูชื่อสาขา ลากซ้ายขวาเพื่อหมุนแผนที่ ตำแหน่งสาขาเป็นค่าประมาณ','Select a column to see the store. Drag sideways to rotate. Store positions are approximate.')+'</p>';return}
    b.innerHTML='<div><b>'+esc(nm(s.name))+'</b><span class="m">Makro '+esc(s.no)+(s.zone&&!AG?', '+L('โซน ','Zone ')+esc(s.zone):'')+(s.perfect?', Perfect Store':'')+(s.staff&&!CLIENT?', '+esc(who(s.staff)):'')+'</span></div>'+f4Tag(s.n,s.need)+(s.open?'<span class="tag y">'+L('อยู่ในสาขาตอนนี้','In store now')+'</span>':'')+(s.rep?'<button class="lk" data-a="store" data-k="'+esc(s.no)+'">'+L('ดูรายงาน','View reports')+'</button>':'');
  }
  function ui(){
    const zs=[...new Set(S.map(grp).filter(Boolean))];if(AG)zs.sort((a,b)=>a.localeCompare(b,'en',{numeric:true}));if(zone&&!zs.includes(zone))zone='';
    el.querySelector('.zchip').innerHTML=zs.length>1?[['',AG?'ทุกคน':L('ทุกโซน','All zones')],...zs.map(z=>[z,z])].map(z=>'<button data-z="'+esc(z[0])+'" aria-pressed="'+(zone===z[0])+'">'+esc(z[1])+'</button>').join(''):'';
    const a=near(),need=a.length?a[0].need:4,c=[0,0,0,0,0];a.forEach(s=>c[tone(s.n,s.need)]++);
    el.querySelector('.leg').innerHTML=c.map((n,i)=>'<span><i style="background:linear-gradient('+TONE[i][0]+','+TONE[i][1]+')"></i>'+(i===0?L('ยังไม่เข้า','Not visited'):i===4?L('ครบ F'+need,'F'+need+' complete'):L('เข้า '+i+' ครั้ง',i+(i===1?' visit':' visits')))+' <b>'+n+'</b></span>').join('');
    cv.setAttribute('aria-label',L('แผนที่สาขา ','Store map, ')+month+': '+el.querySelector('.leg').textContent);info();
  }
  el.addEventListener('click',e=>{
    const z=e.target.closest('[data-z]'),m=e.target.closest('[data-m]');
    if(z){zone=z.dataset.z;sel='';zoom=1;fit();ui();kick()}
    if(m){const k=m.dataset.m;if(k==='left')to.yaw-=.5;else if(k==='right')to.yaw+=.5;else zoom=Math.max(.6,Math.min(4,zoom*(k==='in'?1.4:1/1.4)));if(sel&&k==='in'){const s=S.find(s=>s.no===sel);fit();to.x=s.k[0];to.y=s.k[1]}else fit();kick()}
  });
  let d0=null;
  cv.addEventListener('pointerdown',e=>{d0={x:e.clientX,y:e.clientY,yaw:to.yaw,p:to.p,mv:false,m:e.pointerType==='mouse'};cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',e=>{if(!d0)return;const a=e.clientX-d0.x,b=e.clientY-d0.y;if(!d0.mv&&Math.hypot(a,b)<7)return;d0.mv=true;to.yaw=d0.yaw+a*.007;if(d0.m)to.p=Math.max(.55,Math.min(1.3,d0.p+b*.004));kick()});
  cv.addEventListener('pointercancel',()=>{d0=null});
  cv.addEventListener('pointerup',e=>{const d=d0;d0=null;if(!d||d.mv)return;const b=cv.getBoundingClientRect(),X=e.clientX-b.left,Y=e.clientY-b.top,q=hit.filter(h=>!h.off).map(h=>({h,d:Math.hypot(X-h.X,Y<h.Y-h.h?h.Y-h.h-Y:Y>h.Y?Y-h.Y:0)})).sort((a,b)=>a.d-b.d)[0];sel=q&&q.d<Math.max(22,q.h.r*1.4)?q.h.s.no:'';info();kick()});
  cv.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')to.yaw-=.25;else if(e.key==='ArrowRight')to.yaw+=.25;else return;e.preventDefault();kick()});
  new ResizeObserver(size).observe(el);
  new IntersectionObserver(a=>{seen=a[a.length-1].isIntersecting;if(seen)kick()},{threshold:.15}).observe(el);
  document.fonts&&document.fonts.ready.then(kick);
  /* ภาพนิ่งสำหรับรายงาน แล้วคืนค่าหน้าจอเดิม */
  function image(list){
    const k=[S,zone,sel,W,H,cam,to,grow,zoom,seen];
    try{S=list.map(s=>Object.assign({},s,{open:false,k:km(s.lng,s.lat)}));zone='';sel='';zoom=1;W=1000;H=620;cam={x:0,y:0,s:6,yaw:-.35,p:.92};to=Object.assign({},cam);fit();Object.assign(cam,to);grow=1;cv.width=W*2;cv.height=H*2;x.setTransform(2,0,0,2,0,0);paint(0);return cv.toDataURL('image/png')}
    finally{[S,zone,sel,W,H,cam,to,grow,zoom,seen]=k;const r=Math.min(2,devicePixelRatio||1);if(W){cv.width=W*r;cv.height=H*r;x.setTransform(r,0,0,r,0,0);paint(0);kick()}}
  }
  return{image,put(box,stores,mon){
    const key=a=>a.map(s=>s.no).join();const same=key(S)===key(stores);S=stores;month=mon;if(!S.some(s=>s.no===sel))sel='';S.forEach(s=>s.k=km(s.lng,s.lat));box.appendChild(el);size();if(!same){zoom=1;fit()}ui();kick()}};
})();

/* ---------- หน้าจอ ---------- */
const opt=(v,t,on)=>'<option value="'+esc(v)+'"'+(v===on?' selected':'')+'>'+esc(t)+'</option>';
function filters(){
  if(SUP){const t=today();return '<button data-a="day" data-k="-1">วันก่อนหน้า</button><label>วันที่<input type="date" data-c="day" value="'+U.from+'" max="'+t+'"></label>'+(U.from<t?'<button data-a="day" data-k="1">วันถัดไป</button><button data-a="today">วันนี้</button>':'')}
  const pr=[...new Set(D.stores.map(s=>s.province))].filter(Boolean).sort(),st=D.stores.filter(s=>(!U.prov||s.province===U.prov)&&(!U.ps||s.perfect===(U.ps==='y'))).sort((a,b)=>nm(a.name).localeCompare(nm(b.name),L('th','en'))),clean=U.rg==='month'&&!U.store&&!U.prov&&!U.ps,np=D.stores.filter(s=>s.perfect).length;
  return '<label>'+L('ช่วงวันที่','Date range')+'<select data-c="rg">'+[['today',L('วันนี้','Today')],['week',L('7 วันล่าสุด','Last 7 days')],['month',L('เดือนนี้','This month')],['prev',L('เดือนที่แล้ว','Last month')],['own',L('เลือกวันที่เอง','Custom dates')]].map(x=>opt(x[0],x[1],U.rg)).join('')+'</select></label>'+
   (U.rg==='own'?'<label>'+L('ตั้งแต่','From')+'<input type="date" data-c="from" value="'+U.from+'"></label><label>'+L('ถึง','To')+'<input type="date" data-c="to" value="'+U.to+'"></label>':'')+
   '<label>'+L('จังหวัด','Province')+'<select data-c="prov">'+opt('',L('ทุกจังหวัด','All provinces'),U.prov)+pr.map(p=>opt(p,p,U.prov)).join('')+'</select></label><label>Perfect Store<select data-c="ps">'+opt('',L('ทั้งหมด ('+D.stores.length+' สาขา)','All ('+D.stores.length+' stores)'),U.ps)+opt('y','Perfect Store ('+np+')',U.ps)+opt('n','Non-Perfect Store ('+(D.stores.length-np)+')',U.ps)+'</select></label><label>'+L('สาขา','Store')+'<select data-c="store">'+opt('',L('ทุกสาขา','All stores'),U.store)+st.map(s=>opt(s.no,nm(s.name)+' ('+s.no+')',U.store)).join('')+'</select></label>'+
   '<button data-a="clear"'+(clean?' disabled':'')+'>'+L('ล้างตัวเลือก','Clear filters')+'</button><button data-a="dl">'+L('ดาวน์โหลด','Download')+'</button>';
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
  putMap();grow();fill();
}
/* แท่งขยับเมื่อเลื่อนมาถึง */
const eye=new IntersectionObserver(a=>a.forEach(x=>{if(!x.isIntersecting)return;eye.unobserve(x.target);x.target.querySelectorAll('.fil').forEach(e=>{was[e.dataset.id]=e.dataset.h;e.style.setProperty('--h',e.dataset.h+'%')})}),{threshold:.35});
function grow(){eye.disconnect();requestAnimationFrame(()=>requestAnimationFrame(()=>document.querySelectorAll('.col').forEach(e=>eye.observe(e))))}

function range(k){const t=today();U.rg=k;if(k==='own')return false;U.to=t;if(k==='today')U.from=t;else if(k==='week')U.from=add(t,-6);else if(k==='month')U.from=t.slice(0,8)+'01';else{U.to=add(t.slice(0,8)+'01',-1);U.from=U.to.slice(0,8)+'01'}return true}
/* ---------- รายงานรายเดือน PDF ภาษาอังกฤษ ---------- */
const thaiChar=/[\u0E00-\u0E7F]/,toEn=v=>{v=String(EN[v]||v||'').trim();return thaiChar.test(v)?'':v};
let pdfBusy=false;
const months=()=>{const a=[],t=today();let[y,m]=t.split('-').map(Number);for(let i=0;i<6;i++){a.push(y+'-'+String(m).padStart(2,'0'));if(!--m){m=12;y--}}return a};
const monthEn=m=>new Date(m+'-15T12:00:00+07:00').toLocaleDateString('en-GB',{month:'long',year:'numeric',timeZone:TZ});
function dlHtml(){
  return '<h3 style="margin-top:18px">'+L('รายงานรายเดือนพร้อมรูป (PDF ภาษาอังกฤษ)','Monthly report with photos (PDF)')+'</h3><p class="m">'+L('สรุป KPI แผนที่ รูปก่อน–หลัง และผลรายสาขา ครบทั้ง '+D.stores.length+' สาขา','KPI summary, map, before and after photos, and results for all '+D.stores.length+' stores')+'</p>'+
   '<div class="f dl"><label style="color:var(--mute)">'+L('เดือน','Month')+'<select id="pm">'+months().map(m=>opt(m,CLIENT?monthEn(m):new Date(m+'-15T12:00:00+07:00').toLocaleDateString('th-TH',{month:'long',year:'numeric',timeZone:TZ}),months()[0])).join('')+'</select></label></div><button class="btn" id="pgo" data-a="pdf" style="margin-top:14px">'+L('ดาวน์โหลด PDF','Download PDF')+'</button><p class="m" id="pst" role="status" style="min-height:24px;margin-top:8px"></p>'+
   '<h3 style="margin-top:22px;border-top:1px solid var(--line);padding-top:18px">'+L('ข้อมูลดิบ (CSV เปิดด้วย Excel)','Data file (CSV, opens in Excel)')+'</h3><p class="m">'+L('ตามตัวกรองที่เลือกอยู่บนหน้าจอ','Uses the filters currently selected on the page')+'</p><button class="btn line" data-a="csv" style="margin-top:12px">'+L('ดาวน์โหลด CSV','Download CSV')+'</button>';
}
const jspdf=()=>window.jspdf?Promise.resolve(window.jspdf.jsPDF):new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/jspdf@4.2.1/dist/jspdf.umd.min.js';s.onload=()=>ok(window.jspdf.jsPDF);s.onerror=()=>{s.remove();no(new Error('lib'))};document.head.append(s)});
async function jpg(src,max){const i=new Image();i.src=src;await i.decode();const k=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);return{d:c.toDataURL('image/jpeg',.8),w:c.width,h:c.height}}
/* ทำทีละหลายงานพร้อมกันไม่เกิน n */
async function pool(a,n,fn){let i=0;await Promise.all(Array.from({length:Math.min(n,a.length)},async()=>{while(i<a.length){const x=a[i++];await fn(x)}}))}
async function makePdf(m,say){
  const from=m+'-01',last=new Date(Date.UTC(+m.slice(0,4),+m.slice(5),0)).toISOString().slice(0,10),to=last>today()?today():last;
  say(L('กำลังดึงข้อมูล','Loading data'));
  let d=await call('viewData',from,to,false);if(d.stale)d=await call('viewData',from,to,true);norm(d);
  if(!d.reports.length)throw Object.assign(new Error('none'),{none:true});
  const J=await jspdf(),pd=new J({orientation:'landscape',unit:'mm',format:'a4',compress:true}),W=297,H=210,X=14;
  const need=d.f4.need,v=no=>d.f4.n[no]||0,cp=no=>Math.min(need,v(no)),R=d.reports.slice().sort((a,b)=>a.at<b.at?1:-1),ST=d.stores,name=n=>nm(n).replace(/[\u0E00-\u0E7F]+/g,'').trim();
  const RED=[201,21,29],NAVY=[47,42,120],INK=[28,31,46],MUTE=[90,95,110],LINE=[213,216,221],SOFT=[243,244,246],GREEN=[14,138,85],GOLD=[240,170,20];
  const tx=(s,x,y,z,c,b,o)=>{pd.setFont('helvetica',b?'bold':'normal');pd.setFontSize(z);pd.setTextColor(...(c||INK));pd.text(String(s),x,y,o||{})};
  const box=(x,y,w,h,f,r)=>{pd.setFillColor(...f);r?pd.roundedRect(x,y,w,h,r,r,'F'):pd.rect(x,y,w,h,'F')};
  const fit=(s,w,z,b)=>{pd.setFont('helvetica',b?'bold':'normal');pd.setFontSize(z);s=String(s);if(pd.getTextWidth(s)<=w)return s;while(s&&pd.getTextWidth(s+'...')>w)s=s.slice(0,-1);return s.trim()+'...'};
  const dt=a=>new Date(a).toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:TZ}),pc=(a,b)=>b?Math.round(a/b*100)+'%':'-';
  let first=true;const page=t=>{first?first=false:pd.addPage();if(t)tx(t,X,20,20,NAVY,1)};
  const meter=(x,y,w,p,c)=>{box(x,y,w,3.2,[226,229,234],1.6);if(p>0)box(x,y,Math.max(3.2,w*Math.min(1,p)),3.2,c,1.6)};
  const pict=(p,x,y,w,h)=>{box(x,y,w,h,[232,234,238],2);if(!p){tx('Photo not available',x+w/2,y+h/2,9,MUTE,0,{align:'center'});return}const k=Math.min(w/p.w,h/p.h),a=p.w*k,b=p.h*k;pd.addImage(p.d,'JPEG',x+(w-a)/2,y+(h-b)/2,a,b,undefined,'FAST')};
  /* ตารางขึ้นหน้าใหม่เอง */
  const table=(title,cols,data,y0,rh=7.4)=>{let y=y0;const hd=()=>{box(X,y,W-2*X,8,NAVY);let x=X;cols.forEach(c=>{tx(c.t,c.r?x+c.w-3:x+3,y+5.4,9.5,[255,255,255],1,c.r?{align:'right'}:{});x+=c.w});y+=8};hd();
    data.forEach((row,i)=>{if(y+rh>H-16){page(title);y=28;hd()}if(i%2)box(X,y,W-2*X,rh,SOFT);let x=X;row.forEach((c,j)=>{const o=c&&c.s!==undefined?c:{s:c},k=cols[j];tx(fit(o.s,k.w-5,9.5,o.b),k.r?x+k.w-3:x+3,y+rh/2+1.6,9.5,o.c,o.b,k.r?{align:'right'}:{});x+=k.w});y+=rh});return y};

  /* ตัวเลข */
  const got=sum(ST,s=>cp(s.no)),full=ST.filter(s=>v(s.no)>=need).length,vs=(d.live||[]).filter(q=>!(q.open&&ymd(q.at)===today())),sent=vs.filter(q=>!q.open).length;
  const ln=R.flatMap(lines),pm=R.flatMap(r=>r.posm),all=ln.length+pm.length,bad=ln.filter(q=>q.status!==OK).length+pm.filter(q=>q[1]!=='มี').length,fx=ln.filter(q=>q.status===FIX).length+pm.filter(q=>!(q[1]==='มี')&&q[2]===FIX).length;
  const ck=sum(R,r=>r.checked),oo=sum(R,r=>r.oos.length),lw=sum(R,r=>r.low.length);
  const pairs=R.flatMap(r=>r.shelf.filter(s=>s.photo&&s.after).map(s=>({r,s}))),uniq=[],seen={};pairs.forEach(p=>{if(!seen[p.r.storeNo]){seen[p.r.storeNo]=1;uniq.push(p)}});pairs.forEach(p=>{if(!uniq.includes(p))uniq.push(p)});
  const show2=uniq.slice(0,12),lastOf={};R.forEach(r=>{const s=r.shelf.find(q=>q.after||q.photo);if(s&&!lastOf[r.storeNo])lastOf[r.storeNo]={r,s,id:s.after||s.photo}});
  const gal=ST.filter(s=>lastOf[s.no]).map(s=>lastOf[s.no]);

  /* รูป */
  const P={},big=[...new Set(show2.flatMap(p=>[p.s.photo,p.s.after]))],sm=[...new Set(gal.map(g=>g.id))],tot=big.length+sm.length+1;let n=0;const step=k=>say(L('กำลังเตรียมรูป ','Preparing photos ')+Math.min(n+=k,tot)+L(' จาก ',' of ')+tot);step(1);
  await pool(big,5,async i=>{let u=await cget('f-'+i);for(let t=0;!u&&t<2;t++)try{const r=await call('viewPhotos',[i],true);if(!r[i])break;const b=await toBlob(r[i]);cput('f-'+i,b);u=URL.createObjectURL(b)}catch(e){}if(u)try{P[i]=await jpg(u,1000)}catch(e){}step(1)});
  const grp=[];for(let i=0;i<sm.length;i+=6)grp.push(sm.slice(i,i+6));
  await pool(grp,3,async g=>{const miss=[];for(const i of g){const u=pics[i]||await cget(i);if(u)try{P['s'+i]=await jpg(u,420)}catch(e){miss.push(i)}else miss.push(i)}
    if(miss.length)try{const r=await call('viewPhotos',miss,false);for(const i of miss)if(r[i]){const b=await small(r[i]);cput(i,b);P['s'+i]=await jpg(URL.createObjectURL(b),420)}}catch(e){}step(g.length)});
  say(L('กำลังสร้างไฟล์','Building the file'));
  let logo;try{logo=await(async()=>{const i=new Image();i.src='icon-192.png';await i.decode();const c=document.createElement('canvas');c.width=c.height=192;const x=c.getContext('2d');x.beginPath();x.roundRect?x.roundRect(1,1,190,190,42):x.rect(0,0,192,192);x.clip();x.drawImage(i,0,0,192,192);return c.toDataURL('image/png')})()}catch(e){}

  /* 1 ปกและสรุป */
  page();box(0,0,W,78,RED);if(logo)pd.addImage(logo,'PNG',X,12,24,24);
  tx('Merchandising Report',X,52,30,[255,255,255],1);tx(monthEn(m)+(to<last?' (1 to '+(+to.slice(8))+' '+monthEn(m).split(' ')[0]+', month to date)':''),X,63,15,[255,255,255]);
  tx('Makro Thailand, '+ST.length+' stores',W-X,63,13,[255,255,255],0,{align:'right'});
  [['F'+need+' store coverage',num(got)+' / '+num(ST.length*need),got/(ST.length*need||1),full+' of '+ST.length+' stores complete'],['Reports and photos',pc(sent,vs.length),vs.length?sent/vs.length:0,sent+' of '+vs.length+' visits reported'],['Planogram and POSM',pc(all-bad+fx,all),all?(all-bad+fx)/all:0,num(bad)+' gaps found, '+num(fx)+' corrected'],['Stock visibility',pc(ck-oo,ck),ck?(ck-oo)/ck:0,num(ck)+' checks, '+lw+' low, '+oo+' out']].forEach((k,i)=>{const w=(W-2*X-18)/4,x=X+i*(w+6),y=90;box(x,y,w,46,SOFT,3);tx(k[0],x+6,y+10,11,NAVY,1);tx(k[1],x+6,y+25,23,NAVY,1);meter(x+6,y+30,w-12,k[2],k[2]>=.995?GREEN:NAVY);tx(fit(k[3],w-12,9.5),x+6,y+40,9.5,MUTE)});
  const oc={};R.forEach(r=>r.oos.forEach(q=>oc[q.sku]=(oc[q.sku]||0)+1));const it={};R.forEach(r=>r.issues.forEach(q=>{const t=toEn(q.type)||'Other';it[t]=(it[t]||0)+1}));const top=o=>Object.entries(o).sort((a,b)=>b[1]-a[1])[0],nv=ST.filter(s=>!v(s.no)).length;
  tx('Highlights',X,152,15,NAVY,1);
  [num(got)+' of '+num(ST.length*need)+' planned visits completed. '+(nv?nv+' store'+(nv===1?' has':'s have')+' not been visited yet.':'Every store has been visited at least once.'),
   bad?num(bad)+' planogram and POSM gap'+(bad===1?' was':'s were')+' found, and '+num(fx)+' ('+pc(fx,bad)+') corrected during the same visit.':'No planogram or POSM gaps were found.',
   oo?'Out of stock was recorded '+num(oo)+' time'+(oo===1?'':'s')+', most often '+top(oc)[0]+' ('+top(oc)[1]+').':'No out of stock was recorded.',
   top(it)?num(sum(Object.values(it),q=>q))+' issue'+(sum(Object.values(it),q=>q)===1?' was':'s were')+' reported, most often '+top(it)[0].toLowerCase()+' ('+top(it)[1]+').':'No issues were reported.'].forEach((s,i)=>{pd.setFillColor(...RED);pd.circle(X+1.5,161+i*8.6-1.3,1.1,'F');tx(fit(s,W-2*X-8,11.5),X+6,161+i*8.6,11.5)});

  /* 2 การเข้าสาขา */
  page('Store coverage');
  const mw=168,mapPng=MAP.image(ST.filter(s=>s.lat&&s.lng).map(s=>Object.assign({},s,{n:v(s.no),need})));if(mapPng)pd.addImage(mapPng,'PNG',X,27,mw,mw*.62,undefined,'FAST');
  const lg=[['Not visited',[190,199,222]],['1 visit',[245,208,110]],['2 visits',[240,165,35]],['3 visits',[165,195,55]],['F'+need+' complete',GREEN]],cn=[0,0,0,0,0];ST.forEach(s=>cn[tone(v(s.no),need)]++);
  lg.forEach((q,i)=>{const x=X+i*34;box(x,137,4,4,q[1],1);tx(q[0]+'  '+cn[i],x+6,140.4,9.5)});tx('Store positions are approximate.',X,148,8.5,MUTE);
  const rx=X+mw+10,rw=W-X-rx;let y=32;const grpBar=(t,A)=>{tx(t,rx,y,13,NAVY,1);y+=8;A.forEach(([l,s])=>{const g=sum(s,q=>cp(q.no)),w=s.length*need;tx(l,rx,y,10.5,INK,1);tx(g+' / '+w+' visits, '+s.length+' stores',rx+rw,y,9.5,MUTE,0,{align:'right'});meter(rx,y+2.2,rw,w?g/w:0,g>=w&&w?GREEN:NAVY);y+=12.5});y+=5};
  grpBar('By zone',Object.entries(by(ST,s=>s.zone||'Other')));grpBar('By store group',[['Perfect Store',ST.filter(s=>s.perfect)],['Non-Perfect Store',ST.filter(s=>!s.perfect)]].filter(q=>q[1].length));

  /* 3 ผลบนชั้นวาง */
  page('On-shelf results');
  const sk=(d.sku||[]).length?d.sku:[...new Set(ln.map(q=>q.sku))];
  y=table('On-shelf results',[{t:'Product',w:69},{t:'Compliant',w:28,r:1},{t:'Corrected',w:28,r:1},{t:'Not corrected',w:32,r:1},{t:'After correction',w:36,r:1},{t:'On-shelf availability',w:42,r:1},{t:'Low / out',w:34,r:1}],sk.map(k=>{const a=ln.filter(q=>q.sku===k),o=a.filter(q=>q.status===OK).length,f=a.filter(q=>q.status===FIX).length,c=R.filter(r=>(r.skus||[]).includes(k)||a.length&&!r.skus).length,u=oc[k]||0,l=R.filter(r=>r.low.includes(k)).length;return[{s:k,b:1},o,f,{s:a.length-o-f,c:a.length-o-f?RED:INK,b:a.length-o-f>0},{s:pc(o+f,a.length),b:1},{s:pc(c-u,c),b:1},l+' / '+u]}),28,10);
  y+=14;const half=(W-2*X-12)/2;tx('POSM in place, including corrected',X,y,13,NAVY,1);tx('Issues reported by type',X+half+12,y,13,NAVY,1);
  let y1=y+10,y2=y+10;[...new Set(pm.map(q=>q[0]))].forEach(k=>{const a=pm.filter(q=>q[0]===k),g=a.filter(good).length;tx(toEn(k)||'POSM',X,y1,10.5,INK,1);tx(pc(g,a.length)+'  ('+g+' of '+a.length+')',X+half,y1,10.5,INK,0,{align:'right'});meter(X,y1+2.2,half,g/a.length,g===a.length?GREEN:NAVY);y1+=13});
  const im=Math.max(1,...Object.values(it));Object.entries(it).sort((a,b)=>b[1]-a[1]).forEach(([k,c])=>{tx(k,X+half+12,y2,10.5,INK,1);tx(c,W-X,y2,10.5,INK,0,{align:'right'});meter(X+half+12,y2+2.2,half,c/im,RED);y2+=13});if(!Object.keys(it).length)tx('None reported',X+half+12,y2,10.5,MUTE);

  /* 4 ก่อน–หลัง */
  show2.forEach((p,i)=>{const k=i%2;if(!k)page('Before and after');const y=30+k*86,w=100,h=75,x1=W-X-2*w-6;
    const items=p.s.items.filter(q=>q.status===FIX).map(q=>q.sku);pd.setFont('helvetica','bold');pd.setFontSize(13);const nl=pd.splitTextToSize(name(p.r.store),x1-X-6).slice(0,3),o=(nl.length-1)*5.6;nl.forEach((s,j)=>tx(s,X,y+6+j*5.6,13,NAVY,1));
    tx('Makro '+p.r.storeNo+', '+dt(p.r.at),X,y+12+o,10,MUTE);tx({Local:'Local noodle section',Import:'Import noodle section'}[p.s.section]||'Shelf',X,y+18+o,10);tx('Corrected:',X,y+27+o,10,GREEN,1);items.forEach((s,j)=>tx(fit(s,x1-X-6,9.5),X,y+32.5+o+j*5.2,9.5));
    [[p.s.photo,'Before',MUTE],[p.s.after,'After',GREEN]].forEach((q,j)=>{const x=x1+j*(w+6);pict(P[q[0]],x,y,w,h);box(x+3,y+3,20,7.4,q[2],1.6);tx(q[1],x+13,y+8.1,10,[255,255,255],1,{align:'center'})})});
  if(pairs.length>show2.length)tx('Showing '+show2.length+' of '+pairs.length+' corrected shelves. See the online gallery for the rest.',X,H-13,9,MUTE);

  /* 5 รูปล่าสุดของแต่ละสาขา */
  gal.forEach((g,i)=>{const k=i%8;if(!k)page('Latest shelf photo by store');const w=(W-2*X-18)/4,x=X+(k%4)*(w+6),y=28+Math.floor(k/4)*84,h=w*.75;pict(P['s'+g.id],x,y,w,h);tx(fit(name(g.r.store).replace(/^Makro\s*(Foodservice)?\s*-\s*/i,''),w,11,1),x,y+h+6.5,11,INK,1);const st=planOf({shelf:[g.s]});tx('Makro '+g.r.storeNo+', '+dt(g.r.at),x,y+h+12,9,MUTE);tx(st===OK?'Compliant':st===FIX?'Corrected':'Not compliant',x,y+h+17.5,9.5,st===NO?RED:GREEN,1)});

  /* 6 ต้องติดตาม */
  const fu=[];R.forEach(r=>{lines(r).filter(q=>q.status!==OK&&q.status!==FIX).forEach(q=>fu.push([r,'Planogram',q.sku+(toEn(q.reason)?': '+toEn(q.reason):'')]));r.oos.forEach(q=>fu.push([r,'Out of stock',q.sku+(toEn(q.reason)?': '+toEn(q.reason):'')]));r.posm.filter(q=>!good(q)).forEach(q=>fu.push([r,'POSM',(toEn(q[0])||'POSM')+': '+(toEn(q[1])||'').toLowerCase()]));r.issues.forEach(q=>fu.push([r,'Issue',(toEn(q.type)||'Other')+(toEn(q.detail)?': '+toEn(q.detail):'')]))});
  if(fu.length){page('Items to follow up');table('Items to follow up',[{t:'Date',w:24},{t:'Store',w:92},{t:'Type',w:34},{t:'Detail',w:119}],fu.slice(0,60).map(q=>[dt(q[0].at),name(q[0].store),{s:q[1],b:1},q[2]]),28);if(fu.length>60)tx('Showing the latest 60 of '+fu.length+'. The full list is in the data file.',X,H-13,9,MUTE)}

  /* 7 ทุกสาขา */
  const G=by(R,r=>r.storeNo);page('Results by store');table('Results by store',[{t:'No.',w:16},{t:'Store',w:88},{t:'Zone',w:24},{t:'Perfect Store',w:30},{t:'Visits',w:22,r:1},{t:'Latest shelf status',w:41},{t:'OSA',w:24,r:1},{t:'POSM',w:24,r:1}],ST.slice().sort((a,b)=>(a.zone||'').localeCompare(b.zone||'')||name(a.name).localeCompare(name(b.name))).map(s=>{const a=G[s.no]||[],c=sum(a,r=>r.checked),o=sum(a,r=>r.oos.length),q=a.flatMap(r=>r.posm),st=a[0]?planOf(a[0]):'';return[s.no,name(s.name),toEn(s.zone),s.perfect?'Yes':'No',{s:v(s.no)+' / '+need,b:1,c:v(s.no)>=need?GREEN:v(s.no)?INK:MUTE},{s:!st?'-':st===OK?'Compliant':st===FIX?'Corrected':'Not compliant',c:!st?MUTE:st===NO?RED:GREEN},pc(c-o,c),pc(q.filter(good).length,q.length)]}),28);

  const N=pd.getNumberOfPages();for(let i=1;i<=N;i++){pd.setPage(i);tx('Mi Sedaap | Makro Thailand | '+monthEn(m),X,H-7,8.5,MUTE);tx(i+' / '+N,W-X,H-7,8.5,MUTE,0,{align:'right'});if(i>1&&logo)pd.addImage(logo,'PNG',W-X-11,9,11,11)}
  pd.setProperties({title:'Mi Sedaap Merchandising Report '+monthEn(m),creator:'Mi Sedaap'});
  pd.save('Mi Sedaap Report '+monthEn(m)+'.pdf');
}

const ACT={
 dl(){open(L('ดาวน์โหลด','Download'),dlHtml())},
 async pdf(){if(pdfBusy)return;const m=(document.getElementById('pm')||{}).value;if(!m)return;pdfBusy=true;const say=t=>{const e=document.getElementById('pst'),b=document.getElementById('pgo');if(e)e.textContent=t;if(b)b.disabled=pdfBusy};
  try{await makePdf(m,say);pdfBusy=false;say(L('ดาวน์โหลดแล้ว ดูในโฟลเดอร์ดาวน์โหลดของเครื่อง','Downloaded. Check your downloads folder.'))}catch(e){pdfBusy=false;say(e.none?L('เดือนนี้ยังไม่มีรายงาน','There are no reports for this month.'):L('สร้างไฟล์ไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วลองอีกครั้ง','The file could not be created. Check your connection and try again.'));if(!e.none)console.warn(e)}},
 pair(k,b){const c=b.dataset.cap;open(L('ก่อนและหลัง','Before and after'),'<div class="duo big2">'+[[k,L('ก่อน','Before')],[b.dataset.j,L('หลัง','After')]].map(x=>'<figure>'+img(x[0])+'<figcaption>'+x[1]+'</figcaption></figure>').join('')+'</div><p style="margin-top:12px">'+esc(c)+'</p>');
  const F=[...dlg.querySelectorAll('figure')];[k,b.dataset.j].forEach(async(i,n)=>{let u=await cget('f-'+i);if(!u)try{const r=await call('viewPhotos',[i],true);if(r[i]){const x=await toBlob(r[i]);cput('f-'+i,x);u=URL.createObjectURL(x)}}catch(e){}if(u&&F[n].isConnected){const q=F[n].querySelector('img')||F[n].firstChild;const z=new Image();z.alt=n?L('หลัง','After'):L('ก่อน','Before');z.src=u;try{await z.decode()}catch(e){return}q.replaceWith(z)}})},
 csv(){
  const A=rows().sort((a,b)=>last(b,a));if(!A.length)return open(L('ดาวน์โหลดรายงาน','Download report'),'<p class="none">'+L('ช่วงนี้ยังไม่มีรายงานให้ดาวน์โหลด','There are no reports to download for this selection.')+'</p>');
  const q=v=>{v=String(v??'');if(/^[=+\-@]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'},who=CLIENT?[]:['พนักงาน'];
  const T=[[...L(['วันที่','เวลา','เลขสาขา','สาขา','จังหวัด'],['Date','Time','Store no.','Store','Province']),...who,...L(['Perfect Store','แบบสาขา','การจัดเรียง','หมายเหตุ','รูปหลังแก้','สินค้าที่เช็ค','สินค้าหมด','OSA','รายการที่หมด','เหลือน้อย','ป้ายและสื่อ','ปัญหา'],['Perfect Store','Store type','Planogram','Remark','Corrected photo','Products checked','Out of stock','OSA','Out-of-stock products','Low stock','POSM','Issues'])]].concat(A.map(r=>[ymd(r.at),clock(r.at),r.storeNo,nm(r.store),r.province,...(CLIENT?[]:[r.staff]),isPs(r.storeNo)?'Yes':'No',r.type||'',planOf(r)?planName(planOf(r)):'',lines(r).map(x=>(x.sku?x.sku+': ':'')+planName(x.status)+(x.reason?' ('+tr(x.reason)+')':'')).join(', '),r.shelf.some(s=>s.after)?L('มี','Yes'):'',r.checked,r.oos.length,pct(r.checked-r.oos.length,r.checked),r.oos.map(x=>x.sku+(x.reason?' ('+tr(x.reason)+')':'')).join(', '),r.low.join(', '),r.posm.map(x=>x[0]+': '+tr(x[1])+(x[1]!=='มี'&&x[2]===FIX?L(' แก้แล้ว',', corrected'):'')).join(', '),r.issues.map(x=>tr(x.type)+': '+x.detail).join(', ')]));
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+T.map(x=>x.map(q).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='Sedaap report '+U.from+' to '+U.to+'.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)},
 reload(){refresh(true)},close,logout(){pin='';D=null;err='';box.set('');history.replaceState(null,'',location.pathname);draw()},
 clear(){const same=U.rg==='month',t=U.tab;U=base();U.tab=t;same?draw():refresh()},
 spin(k,b){b.classList.toggle('on')},
 day(k){U.from=U.to=add(U.from,+k);refresh()},today(){U.from=U.to=today();refresh()},
 st(k){U.st=U.st===k?'':k;U.tab='team';draw()},tab(k){U.tab=k;draw()},
 visit(k){const v=D.visits.find(x=>x.id===k);open(esc(nm(v.store)),visitHtml(v))},
 report(k){const r=D.reports.find(x=>x.id===k),v=D.visits&&D.visits.find(x=>x.reportId===k);open(esc(nm(r.store)),v?visitHtml(v):reportHtml(r))},
 store(k){const A=rows().filter(r=>r.storeNo===k).sort(last);open(esc(nm(A[0].store)),A.slice(0,10).map(r=>'<h3 style="margin-top:18px">'+day(r.at,{weekday:'long'})+' '+clock(r.at)+(r.staff?' <span class="m">'+esc(who(r.staff))+'</span>':'')+'</h3>'+reportHtml(r)).join('<hr style="border:0;border-top:1px solid var(--line);margin:18px 0 0">'))},
 async photo(k,b){
  if(!k)return;const a=album;open(esc(a?(albums().find(x=>x.k===a)||{name:''}).name:b.dataset.cap),(a?'<p style="padding-top:12px">'+esc(b.dataset.cap)+'</p>':'')+(a?'<button class="lk" data-a="album" data-k="'+esc(a)+'">'+L('กลับไปแกลเลอรี','Back to gallery')+'</button>':'')+'<img class="big" alt="" src="'+(pics[k]||'')+'"><p class="none" id="pl">'+L('กำลังโหลดรูปชัด','Loading full photo')+'</p>');
  let u=await cget('f-'+k);
  if(!u)try{const r=await call('viewPhotos',[k],true);if(r[k]){const x=await toBlob(r[k]);cput('f-'+k,x);u=URL.createObjectURL(x)}}catch(e){}
  const p=document.getElementById('pl');if(!p)return;if(u){dlg.querySelector('.big').src=u;p.remove()}else p.textContent=L('เปิดรูปนี้ไม่ได้','This photo could not be opened')},
 album(k){const a=albums().find(x=>x.k===k);if(!a)return;album=k;open(esc(a.name),'<p style="padding-top:12px"><b>'+catName(a.cat)+'</b> <span class="m">'+nPic(a.list.length,a.cat)+L(', แตะรูปเพื่อดูใหญ่',', select a photo to enlarge')+'</span></p><div class="pics" style="margin-top:12px">'+a.list.map(x=>x.id2?duo(x.id,x.id2,x.cap):pic(x.id,x.cap)).join('')+'</div>')},
 zone(k){zones.has(k)?zones.delete(k):zones.add(k);const y=scrollY;draw();scrollTo(0,y);const b=[...document.querySelectorAll('[data-a=zone]')].find(e=>e.dataset.k===k);if(b)b.focus({preventScroll:true})},
 gallery(){U.tab='pic';draw();scrollTo(0,0)}
};
document.addEventListener('click',e=>{if(e.target===dlg)return close();const b=e.target.closest('[data-a]');if(b)ACT[b.dataset.a](b.dataset.k,b)});
document.addEventListener('change',e=>{
  const k=e.target.dataset.c,v=e.target.value;if(!k)return;
  if(k==='rg')return range(v)?refresh():draw();
  if(k==='store'){U.store=v;return draw()}
  if(k==='prov'||k==='ps'){U[k]=v;const s=D.stores.find(x=>x.no===U.store);if(s&&!pass(Object.assign({},s)))U.store='';return draw()}
  if(!v)return;if(k==='day')U.from=U.to=v;else U[k]=v;refresh();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
/* อัปเดตเองทุก 1 นาที และทันทีที่กลับมาเปิดหน้านี้ */
const tick=()=>{if(D&&!load&&!document.hidden&&!dlg.classList.contains('on')&&U.to===today()&&!/^(INPUT|SELECT)$/.test((document.activeElement||{}).tagName))refresh()};
setInterval(tick,6e4);let seenAt=Date.now();document.addEventListener('visibilitychange',()=>{if(document.hidden)seenAt=Date.now();else if(Date.now()-seenAt>15e3)tick()});
addEventListener('hashchange',()=>{const k=OPEN?'':fromLink();if(k&&k!==pin){pin=k;D=null;refresh()}});
if(pin||OPEN)refresh();else draw();
})();
