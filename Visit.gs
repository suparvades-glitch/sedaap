/**
 * MI Sedaap — ระบบเช็คอิน / รายงาน / เช็คเอาท์ (หน้าพนักงาน)
 * ใช้คู่กับ Code.gs เดิม (ไม่ต้องแก้ Code.gs) และ Index.html ใหม่
 */
const VISIT = {
  SHEET: 'CheckInOut',
  TZ: 'Asia/Bangkok',
  // เปลี่ยนเป็น false ถ้าไม่ต้องการให้เด็กจัดเรียงกรอกยอดขาย (Promoter ยังกรอกเสมอ)
  MERCHANDISER_FILLS_SALES: true,
  HEAD: ['VisitID', 'Date', 'EmployeeName', 'Role', 'StoreNo', 'StoreName', 'Status',
    'CheckInAt', 'CheckInPhoto', 'CheckInMap', 'CheckInAccuracyM',
    'CheckOutAt', 'CheckOutPhoto', 'CheckOutMap', 'CheckOutAccuracyM', 'Minutes', 'ReportID'],
  PLAN: ['เป็นไปตามแผน', 'บางส่วน', 'ไม่เป็นไปตามแผน'],
  POSM: ['มี', 'ไม่มี', 'ชำรุด'],
  STOCK: ['มีสินค้า', 'Out of Stock']
};

/* ---------- เรียกจากหน้าเว็บ ---------- */

/** เข้าระบบครั้งเดียว ได้ข้อมูลที่หน้าเว็บต้องใช้ทั้งหมด */
function visitStart(pin) {
  const login = validatePin(pin);
  if (!login.ok) return { ok: false, message: login.message };
  const name = login.user.employeeName;
  const targets = {};
  obj_(CFG.S.TARGET).forEach(function (r) { targets[n_(r.No || r.StoreNo)] = Number(r['จำนวน'] || r.TargetSales || 0) || 0; });
  const seen = {};
  return {
    ok: true,
    user: { name: name, admin: login.user.role === 'ADMIN' },
    dashboardUrl: login.user.role === 'ADMIN' ? getAppUrl() + '?view=dashboard' : '',
    showSales: visitNeedsSales_(name),
    stores: getStoreList('', 'Makro', pin).map(function (s) {
      return { no: s.storeNo, name: s.storeName, province: s.province, target: targets[s.storeNo] || 0 };
    }),
    sku: obj_(CFG.S.SKU).map(function (r) { return n_(r.SKU || r.No); }).filter(function (x) { return x && !seen[x] && (seen[x] = 1); }),
    posm: posmMaster_().map(function (p) { return p.name; }),
    visits: visitRows_().filter(function (v) { return v.EmployeeName === name && visitIsToday_(v.CheckInAt) && v.Status !== 'Cancelled'; }).map(visitPublic_)
  };
}

/** รูปตัวอย่าง (โหลดทีหลัง เพื่อให้หน้าแรกเปิดเร็ว) */
function visitImages(pin) {
  visitUser_(pin);
  const cache = {};
  function small(url) {
    const m = n_(url).match(/[-\w]{25,}/);
    if (!m) return '';
    if (cache[m[0]] !== undefined) return cache[m[0]];
    let out = '';
    try {
      const b = DriveApp.getFileById(m[0]).getThumbnail();
      if (b) out = 'data:' + b.getContentType() + ';base64,' + Utilities.base64Encode(b.getBytes());
    } catch (e) { /* ไม่มีรูปก็ใช้งานต่อได้ */ }
    return (cache[m[0]] = out);
  }
  const sku = {}, posm = {};
  obj_(CFG.S.SKU).forEach(function (r) { const k = n_(r.SKU || r.No); if (k) sku[k] = small(r.URL); });
  posmMaster_().forEach(function (p) { posm[p.name] = small(p.url); });
  let plan = [];
  try { plan = getPanogramReferences(pin).map(function (r) { return r.imageData; }).filter(String); } catch (e) { /* ไม่มีรูปแผน */ }
  return { sku: sku, posm: posm, plan: plan };
}

function visitPhoto(pin, data, label) {
  visitUser_(pin);
  if (!/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(String(data)) || String(data).length > 8000000) throw new Error('รูปไม่ถูกต้อง กรุณาถ่ายใหม่');
  const name = n_(label).replace(/[\\\/:*?"<>|]/g, ' ').slice(0, 80) + ' ' + Utilities.formatDate(new Date(), VISIT.TZ, 'yyyy-MM-dd HHmmss') + '.jpg';
  return uploadPhoto(data, name, label, pin).url;
}

function visitCheckIn(pin, d) {
  const name = visitUser_(pin);
  d = d || {};
  if (!/^[a-zA-Z0-9-]{12,80}$/.test(n_(d.id))) throw new Error('รหัสเช็คอินไม่ถูกต้อง กรุณาลองใหม่');
  const store = assertStoreOwner_(pin, d.storeNo), photo = visitDriveUrl_(d.photo, 'รูปเช็คอิน');
  return visitLock_(function () {
    const sheet = visitSheet_(), rows = visitRows_();
    const same = rows.find(function (v) { return v.VisitID === d.id; });
    if (same) { // กดซ้ำหรือเน็ตหลุดระหว่างส่ง: ไม่สร้างแถวซ้ำ
      if (same.EmployeeName !== name) throw new Error('รหัสเช็คอินซ้ำ กรุณาลองใหม่');
      return visitPublic_(same);
    }
    const open = rows.find(function (v) { return v.EmployeeName === name && v.Status === 'Open' && visitIsToday_(v.CheckInAt); });
    if (open) throw new Error('ยังไม่ได้เช็คเอาท์จาก ' + open.StoreName + ' กรุณาเช็คเอาท์ก่อน');
    const t = new Date();
    const row = [d.id, Utilities.formatDate(t, VISIT.TZ, 'yyyy-MM-dd'), name, visitRole_(name), store.storeNo, store.storeName, 'Open',
      t, photo, visitMap_(d.gps), visitAcc_(d.gps), '', '', '', '', '', ''];
    visitAppend_(sheet, [row]);
    SpreadsheetApp.flush();
    return { id: d.id, storeNo: store.storeNo, status: 'Open', inAt: t.toISOString(), outAt: '' };
  });
}

/** เช็คอินผิดสาขา */
function visitCancel(pin, id) {
  const name = visitUser_(pin);
  return visitLock_(function () {
    const v = visitFind_(id, name);
    if (v.Status === 'Done') throw new Error('สาขานี้เช็คเอาท์แล้ว ยกเลิกไม่ได้');
    visitSheet_().getRange(v._row, VISIT.HEAD.indexOf('Status') + 1).setValue('Cancelled');
    return { ok: true };
  });
}

/** ส่งรายงานทั้งหมดและเช็คเอาท์ในครั้งเดียว กดซ้ำได้โดยข้อมูลไม่ซ้ำ */
function visitFinish(pin, id, report, out) {
  const name = visitUser_(pin);
  out = out || {};
  const photo = visitDriveUrl_(out.photo, 'รูปเช็คเอาท์');
  const clean = visitCheckReport_(report || {}, name);
  return visitLock_(function () {
    const v = visitFind_(id, name);
    if (v.Status === 'Done') return Object.assign(visitPublic_(v), { ok: true });
    if (v.Status !== 'Open') throw new Error('รายการนี้ถูกยกเลิกแล้ว กรุณาเช็คอินใหม่');
    const store = assertStoreOwner_(pin, v.StoreNo), reportId = 'MS-' + v.VisitID;
    visitSaveReport_(reportId, pin, name, store, clean);

    const t = new Date(), minutes = Math.max(0, Math.round((t - v.CheckInAt) / 60000));
    const sheet = visitSheet_(), c = VISIT.HEAD.indexOf('CheckOutAt') + 1;
    sheet.getRange(v._row, c, 1, 6).setValues([[t, photo, visitMap_(out.gps), visitAcc_(out.gps), minutes, reportId]]);
    sheet.getRange(v._row, VISIT.HEAD.indexOf('Status') + 1).setValue('Done');
    SpreadsheetApp.flush();
    return { ok: true, id: v.VisitID, storeNo: n_(v.StoreNo), status: 'Done', inAt: v.CheckInAt.toISOString(), outAt: t.toISOString(), reportId: reportId };
  });
}

/** ช่องทางให้หน้าเว็บบน GitHub Pages เรียกใช้ (เฉพาะคำสั่งในรายการนี้ ทุกคำสั่งตรวจ PIN) */
function doPost(e) {
  const allow = { visitStart: visitStart, visitImages: visitImages, visitPhoto: visitPhoto, visitCheckIn: visitCheckIn, visitCancel: visitCancel, visitFinish: visitFinish,
    viewData: viewData, viewPhotos: viewPhotos };
  let out;
  try {
    const q = JSON.parse(e.postData.contents);
    if (!Object.prototype.hasOwnProperty.call(allow, q.fn) || !Array.isArray(q.args)) throw new Error('คำสั่งไม่ถูกต้อง');
    out = { ok: true, result: allow[q.fn].apply(null, q.args) };
  } catch (err) {
    out = { ok: false, error: String(err && err.message || err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

/* ---------- ภายใน ---------- */

function visitUser_(pin) {
  const u = validatePin(pin);
  if (!u.ok) throw new Error(u.message);
  return u.user.employeeName;
}
function visitRole_(name) { return /promoter/i.test(name) ? 'PROMOTER' : /merchandiser/i.test(name) ? 'MERCHANDISER' : 'USER'; }
function visitNeedsSales_(name) { return VISIT.MERCHANDISER_FILLS_SALES || visitRole_(name) !== 'MERCHANDISER'; }
function visitLock_(fn) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) throw new Error('มีคนใช้งานพร้อมกันหลายคน กรุณากดอีกครั้ง');
  try { return fn(); } finally { lock.releaseLock(); }
}
function visitSheet_() {
  let s = ss_().getSheetByName(VISIT.SHEET);
  if (!s) s = ss_().insertSheet(VISIT.SHEET);
  if (!s.getLastRow()) {
    s.getRange(1, 1, 1, VISIT.HEAD.length).setValues([VISIT.HEAD]).setFontWeight('bold').setBackground('#0B2A9B').setFontColor('#ffffff');
    s.setFrozenRows(1);
    ['CheckInAt', 'CheckOutAt'].forEach(function (h) {
      s.getRange(2, VISIT.HEAD.indexOf(h) + 1, s.getMaxRows() - 1).setNumberFormat('dd/MM/yyyy HH:mm');
    });
  }
  return s;
}
function visitRows_() {
  const s = ss_().getSheetByName(VISIT.SHEET);
  if (!s || s.getLastRow() < 2) return [];
  return s.getRange(2, 1, s.getLastRow() - 1, VISIT.HEAD.length).getValues().map(function (r, i) {
    const o = { _row: i + 2 };
    VISIT.HEAD.forEach(function (h, j) { o[h] = r[j] instanceof Date ? r[j] : n_(r[j]); });
    return o;
  }).filter(function (o) { return o.VisitID && o.CheckInAt instanceof Date; });
}
function visitFind_(id, name) {
  const v = visitRows_().find(function (x) { return x.VisitID === n_(id); });
  if (!v || v.EmployeeName !== name) throw new Error('ไม่พบการเช็คอินนี้ กรุณาออกจากระบบแล้วเข้าใหม่');
  return v;
}
function visitPublic_(v) {
  return { id: v.VisitID, storeNo: v.StoreNo, status: v.Status, inAt: v.CheckInAt.toISOString(), outAt: v.CheckOutAt instanceof Date ? v.CheckOutAt.toISOString() : '', reportId: v.ReportID };
}
function visitIsToday_(d) {
  return Utilities.formatDate(d, VISIT.TZ, 'yyyyMMdd') === Utilities.formatDate(new Date(), VISIT.TZ, 'yyyyMMdd');
}
function visitMap_(g) {
  const a = g ? Number(g.lat) : NaN, b = g ? Number(g.lng) : NaN;
  return isFinite(a) && isFinite(b) && Math.abs(a) <= 90 && Math.abs(b) <= 180 ? 'https://www.google.com/maps?q=' + a.toFixed(6) + ',' + b.toFixed(6) : 'ไม่ได้ตำแหน่ง';
}
function visitAcc_(g) { const a = g ? Number(g.acc) : NaN; return isFinite(a) ? Math.round(a) : ''; }
function visitDriveUrl_(u, what) {
  if (!/^https:\/\/drive\.google\.com\/[-\w\/.?=&]+$/.test(n_(u))) throw new Error(what + ' ยังส่งไม่สำเร็จ กรุณาถ่ายใหม่');
  return n_(u);
}
/** กันข้อความที่ขึ้นต้นด้วย = + - @ กลายเป็นสูตรในชีท */
function visitText_(v) { const s = n_(v).slice(0, 1000); return /^[=+\-@]/.test(s) ? "'" + s : s; }

/** ต่อท้ายชีท และเพิ่มแถวให้เองเมื่อชีทเต็ม */
function visitAppend_(sheet, rows) {
  const at = sheet.getLastRow() + 1, need = at + rows.length - 1 - sheet.getMaxRows();
  if (need > 0) sheet.insertRowsAfter(sheet.getMaxRows(), need + 200);
  sheet.getRange(at, 1, rows.length, rows[0].length).setValues(rows);
}

function visitCheckReport_(d, name) {
  const p = d.planogram || {}, stock = d.stock || [], posm = d.posm || [], issues = d.issues || [];
  if (VISIT.PLAN.indexOf(p.status) < 0) throw new Error('กรุณาเลือกผลการจัดเรียง');
  const out = { planogram: { status: p.status, photo: visitDriveUrl_(p.photo, 'รูปชั้นวาง'), remark: visitText_(p.remark) } };

  const skus = obj_(CFG.S.SKU).map(function (r) { return n_(r.SKU || r.No); }).filter(function (x, i, a) { return x && a.indexOf(x) === i; });
  out.stock = skus.map(function (k) {
    const x = stock.find(function (s) { return s.sku === k; });
    if (!x || VISIT.STOCK.indexOf(x.status) < 0) throw new Error('ยังไม่ได้เช็คสินค้า ' + k);
    const oos = x.status === 'Out of Stock';
    return [k, x.status, oos ? visitText_(x.reason) : '', oos ? visitText_(x.action) : ''];
  });

  out.sales = null;
  if (visitNeedsSales_(name)) {
    out.sales = skus.map(function (k) {
      const x = (d.sales || []).find(function (s) { return s.sku === k; }), q = x ? Number(x.qty) : NaN;
      if (!isFinite(q) || q < 0) throw new Error('จำนวนขาย ' + k + ' ไม่ถูกต้อง');
      return [k, q];
    });
  }
  out.posm = posmMaster_().map(function (m) {
    const x = posm.find(function (s) { return s.name === m.name; });
    if (!x || VISIT.POSM.indexOf(x.status) < 0) throw new Error('ยังไม่ได้เช็คสื่อ ' + m.name);
    return [m.name, x.status, m.url];
  });
  if (!Array.isArray(issues) || issues.some(function (x) { return !n_(x.type) || !n_(x.detail); })) throw new Error('กรุณาเขียนรายละเอียดปัญหาให้ครบ');
  out.issues = issues.map(function (x) { return [visitText_(x.type), visitText_(x.detail), visitText_(x.action)]; });
  return out;
}

function visitSaveReport_(id, pin, name, store, d) {
  setupSystem_();
  const reports = sh_(CFG.S.R), old = rep_(id), t = new Date();
  if (!old) {
    visitAppend_(reports, [[id, t, t, pin, name, visitRole_(name), store.storeNo, store.storeName, store.account, store.province, store.region, store.storeFormat, 'Draft', '']]);
  } else {
    // ครั้งก่อนบันทึกค้างกลางทาง: ล้างของเดิมแล้วเขียนใหม่ให้ครบ
    [CFG.S.P, CFG.S.ST, CFG.S.SA, CFG.S.PH, CFG.S.I].forEach(function (n) { del_(n, id); });
  }
  visitAppend_(sh_(CFG.S.P), [[id, d.planogram.photo, d.planogram.status, d.planogram.remark, t]]);
  if (d.stock.length) visitAppend_(sh_(CFG.S.ST), d.stock.map(function (r) { return [id].concat(r, [t]); }));
  if (d.sales) {
    const total = d.sales.reduce(function (a, r) { return a + r[1]; }, 0);
    const hit = obj_(CFG.S.TARGET).find(function (x) { return n_(x.No || x.StoreNo) === store.storeNo; });
    const target = hit ? Number(hit['จำนวน'] || hit.TargetSales || 0) || 0 : 0;
    visitAppend_(sh_(CFG.S.SA), [[id, 'TOTAL', total, target, target ? total / target : 0, t]].concat(d.sales.map(function (r) { return [id, r[0], r[1], 0, 0, t]; })));
  }
  if (d.posm.length) visitAppend_(ensurePhotoSchema_(), d.posm.map(function (r) { return [id, 'POSM', '', '', t, r[0], r[1], r[2], 'POSM']; }));
  visitAppend_(sh_(CFG.S.I), d.issues.length
    ? d.issues.map(function (r) { return [id, 'Yes', r[0], r[1], r[2], '', '', 'Open', t]; })
    : [[id, 'No', '', '', '', '', '', 'No Issue', t]]);
  SpreadsheetApp.flush();
  const ids = reports.getRange(1, 1, reports.getLastRow(), 1).getValues();
  for (let i = ids.length - 1; i > 0; i--) if (n_(ids[i][0]) === id) {
    reports.getRange(i + 1, 3).setValue(t);
    reports.getRange(i + 1, 13, 1, 2).setValues([['Submitted', t]]);
    return;
  }
}

/* ==========================================================
   หน้าดูข้อมูล: ซุป / Agency / ลูกค้า
   สิทธิ์ดูจากชื่อในชีท USER: ขึ้นต้นด้วย SUP, AGENCY หรือ CLIENT (ADMIN เปิดได้ทุกหน้า)
   ========================================================== */
const VIEW_ROLE = { sup: /^(sup|ซุป)/i, agency: /^(agency|เอเจนซี)/i, client: /^(client|customer|ลูกค้า)/i };

function viewUser_(pin, page) {
  const u = validatePin(pin);
  if (!u.ok || !VIEW_ROLE[page] || !n_(pin)) throw new Error('รหัสไม่ถูกต้อง');
  if (u.user.role !== 'ADMIN' && !VIEW_ROLE[page].test(u.user.employeeName)) throw new Error('รหัสนี้ใช้กับหน้านี้ไม่ได้');
  return u.user.employeeName;
}
function viewDriveId_(url) { const m = n_(url).match(/\/d\/([-\w]{10,})/); return m ? m[1] : ''; }
function viewKind_(name, role) { return /promoter/i.test(n_(role) + ' ' + n_(name)) ? 'P' : 'M'; }
function viewGroup_(sheet, ids) {
  const g = {};
  obj_(sheet).forEach(function (r) { const k = n_(r.ReportID); if (ids[k]) (g[k] = g[k] || []).push(r); });
  return g;
}

/** ข้อมูลทั้งหมดของช่วงวันที่ (yyyy-MM-dd) ลูกค้าจะไม่ได้รับชื่อพนักงานและการลงเวลา */
function viewData(pin, page, from, to) {
  viewUser_(pin, page);
  if (!/^\d{4}-\d\d-\d\d$/.test(n_(from)) || !/^\d{4}-\d\d-\d\d$/.test(n_(to))) throw new Error('วันที่ไม่ถูกต้อง');
  const a = new Date(from + 'T00:00:00+07:00'), b = new Date(to + 'T23:59:59+07:00');
  if (!(a <= b)) throw new Error('วันเริ่มต้องไม่เกินวันสิ้นสุด');
  if (b - a > 93 * 864e5) throw new Error('เลือกช่วงได้ไม่เกิน 3 เดือน');
  const inside = function (d) { return d >= a && d <= b; }, staff = page !== 'client', ids = {};
  const reports = obj_(CFG.S.R).filter(function (r) {
    const ok = n_(r.Status) === 'Submitted' && inside(new Date(r.SubmittedAt || r.UpdatedAt));
    if (ok) ids[n_(r.ReportID)] = 1;
    return ok;
  });
  const P = viewGroup_(CFG.S.P, ids), ST = viewGroup_(CFG.S.ST, ids), SA = viewGroup_(CFG.S.SA, ids), PH = viewGroup_(CFG.S.PH, ids), IS = viewGroup_(CFG.S.I, ids);
  const out = {
    from: from, to: to, updatedAt: new Date().toISOString(),
    stores: obj_(CFG.S.STORE).map(function (s) {
      const o = { no: n_(s.No || s.StoreNo), name: n_(s['Loc Name'] || s.StoreName), province: n_(s['City/Province'] || s.Province), kind: viewKind_(s.USER) };
      if (staff) o.staff = n_(s.USER);
      return o;
    }).filter(function (s) { return s.no; }),
    reports: reports.map(function (r) {
      const id = n_(r.ReportID), p = (P[id] || [])[0], st = ST[id] || [], sa = SA[id] || [];
      const total = sa.find(function (x) { return n_(x.SKU) === 'TOTAL'; }), items = sa.filter(function (x) { return n_(x.SKU) !== 'TOTAL'; });
      const o = {
        id: id, at: r.SubmittedAt || r.UpdatedAt, storeNo: n_(r.StoreNo), store: n_(r.StoreName), province: n_(r.Province), kind: viewKind_(r.EmployeeName, r.Role),
        plan: p ? { status: n_(p.Status), photo: viewDriveId_(p.PhotoURL), remark: n_(p.Remark) } : null,
        checked: st.length,
        oos: st.filter(function (x) { return n_(x.StockStatus) === 'Out of Stock'; }).map(function (x) { return { sku: n_(x.SKU), reason: n_(x.OOSReason), action: n_(x.ActionTaken) }; }),
        actual: total ? Number(total.ActualSales) || 0 : items.reduce(function (n, x) { return n + (Number(x.ActualSales) || 0); }, 0),
        target: total ? Number(total.TargetSales) || 0 : 0,
        sales: items.filter(function (x) { return Number(x.ActualSales) > 0; }).map(function (x) { return [n_(x.SKU), Number(x.ActualSales)]; }),
        posm: (PH[id] || []).filter(function (x) { return n_(x.RecordType) === 'POSM'; }).map(function (x) { return [n_(x.POSMName), n_(x.POSMStatus)]; }),
        issues: (IS[id] || []).filter(function (x) { return n_(x.HasIssue) === 'Yes'; }).map(function (x) { return { type: n_(x.IssueType), detail: n_(x.Detail), action: n_(x.RecommendedAction) }; })
      };
      if (staff) o.staff = n_(r.EmployeeName);
      return o;
    })
  };
  if (staff) {
    out.staff = obj_(CFG.S.U).map(function (u) { return n_(u.USER || u.EmployeeName || u.Name); }).filter(function (n) {
      return n && !/admin/i.test(n) && !Object.keys(VIEW_ROLE).some(function (k) { return VIEW_ROLE[k].test(n); });
    });
    out.visits = visitRows_().filter(function (v) { return inside(v.CheckInAt); }).map(function (v) {
      const o = visitPublic_(v);
      o.staff = v.EmployeeName; o.store = v.StoreName; o.kind = viewKind_(v.EmployeeName, v.Role);
      o.inPhoto = viewDriveId_(v.CheckInPhoto); o.outPhoto = viewDriveId_(v.CheckOutPhoto);
      o.inMap = /^https:/.test(v.CheckInMap) ? v.CheckInMap : ''; o.outMap = /^https:/.test(v.CheckOutMap) ? v.CheckOutMap : '';
      return o;
    });
  }
  return out;
}

/** ส่งเฉพาะรูปที่อยู่ในรายงานจริงเท่านั้น เปิดไฟล์อื่นใน Drive ไม่ได้ */
function viewPhotos(pin, page, ids, full) {
  viewUser_(pin, page);
  if (!Array.isArray(ids) || ids.length > (full ? 1 : 12)) throw new Error('ขอรูปมากเกินไป');
  const ok = {};
  obj_(CFG.S.P).forEach(function (r) { ok[viewDriveId_(r.PhotoURL)] = 1; });
  if (page !== 'client') visitRows_().forEach(function (v) { ok[viewDriveId_(v.CheckInPhoto)] = ok[viewDriveId_(v.CheckOutPhoto)] = 1; });
  const out = {};
  ids.forEach(function (id) {
    out[id] = '';
    if (!id || !ok[id]) return;
    try {
      const f = DriveApp.getFileById(id), b = (!full && f.getThumbnail()) || f.getBlob();
      if (/^image\//.test(b.getContentType())) out[id] = 'data:' + b.getContentType() + ';base64,' + Utilities.base64Encode(b.getBytes());
    } catch (e) { /* ไฟล์ถูกลบ */ }
  });
  return out;
}
