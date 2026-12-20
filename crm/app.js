/* SavdEx CRM — DEMO mini app. No backend: localStorage + fake demo data. */
(function () {
'use strict';
var KEY = 'savdex_crm_demo_v1';
var TG = window.Telegram && window.Telegram.WebApp;
var STAGES = ['new', 'contact', 'offer', 'pay', 'won'];
var SOURCES = ['telegram', 'instagram', 'bozor', 'call'];

var I = {
uz: {
 app:'SavdEx CRM', tab_home:'Bosh sahifa', tab_deals:'Sdelkalar', tab_clients:'Mijozlar', tab_tasks:'Vazifalar', tab_reports:'Hisobot',
 st_new:'Yangi', st_contact:'Aloqa', st_offer:'Taklif', st_pay:'To‘lov', st_won:'Yopildi',
 src_telegram:'Telegram', src_instagram:'Instagram', src_bozor:'Bozor', src_call:'Qo‘ng‘iroq',
 role_boss:'Rahbar', role_mgr:'Menejer', hello:'Salom! Bugungi holat', month_sales:'Shu oydagi savdo', new_leads:'Yangi lidlar', today_tasks:'Bugungi vazifalar',
 funnel:'Voronka', no_tasks_today:'Bugun vazifa yo‘q', add_deal:'+ Sdelka', add_client:'+ Mijoz', add_task:'+ Vazifa',
 name:'Ism / kompaniya', phone:'Telefon', tgname:'Telegram username (@siz)', source:'Manba', notes:'Izoh', save:'Saqlash', close:'Yopish',
 search:'Qidirish: ism, telefon...', no_clients:'Mijoz topilmadi', client:'Mijoz', deal_title:'Sdelka nomi', amount:'Summa (so‘m)', stage:'Bosqich', owner:'Mas’ul', no_client:'— mijozsiz —',
 write_tg:'Telegramda yozish', call_btn:'Qo‘ng‘iroq', history:'Tarix', del:'O‘chirish', move:'Bosqichni o‘zgartirish', next:'Keyingi →',
 task_title:'Vazifa', due:'Muddat', remind:'Botda eslatish', overdue:'Muddati o‘tgan', done:'Bajarildi', no_tasks:'Vazifalar yo‘q',
 rep_stage:'Bosqichlar bo‘yicha', rep_mgr:'Menejerlar bo‘yicha', won_sum:'Yopilgan', pipeline:'Jarayonda', deals_n:'{0} ta',
 settings:'Sozlamalar', language:'Til', role:'Rol', reset:'Demo ma’lumotlarni tiklash', reset_ok:'Demo ma’lumotlar tiklandi', reset_q:'Hamma o‘zgarishlar o‘chadi. Tiklaymizmi?',
 bot:'Bot xabarnomasi', bot_msg:'Vazifa vaqti keldi: {0}', demo_note:'DEMO: ma’lumotlar faqat shu qurilmada (localStorage), hammasi to‘qima.',
 h_client:'Mijoz qo‘shildi', h_deal:'Sdelka: {0}', h_stage:'«{0}» → {1}', h_task:'Vazifa: {0}', saved:'Saqlandi', required:'Nomni kiriting', sum:'so‘m'
},
ru: {
 app:'SavdEx CRM', tab_home:'Главная', tab_deals:'Сделки', tab_clients:'Клиенты', tab_tasks:'Задачи', tab_reports:'Отчёты',
 st_new:'Новая', st_contact:'Контакт', st_offer:'Предложение', st_pay:'Оплата', st_won:'Закрыта',
 src_telegram:'Telegram', src_instagram:'Instagram', src_bozor:'Базар', src_call:'Звонок',
 role_boss:'Руководитель', role_mgr:'Менеджер', hello:'Привет! Состояние на сегодня', month_sales:'Продажи за месяц', new_leads:'Новые лиды', today_tasks:'Задачи на сегодня',
 funnel:'Воронка', no_tasks_today:'На сегодня задач нет', add_deal:'+ Сделка', add_client:'+ Клиент', add_task:'+ Задача',
 name:'Имя / компания', phone:'Телефон', tgname:'Telegram username (@ник)', source:'Источник', notes:'Заметки', save:'Сохранить', close:'Закрыть',
 search:'Поиск: имя, телефон...', no_clients:'Клиенты не найдены', client:'Клиент', deal_title:'Название сделки', amount:'Сумма (сум)', stage:'Этап', owner:'Ответственный', no_client:'— без клиента —',
 write_tg:'Написать в Telegram', call_btn:'Позвонить', history:'История', del:'Удалить', move:'Сменить этап', next:'Дальше →',
 task_title:'Задача', due:'Срок', remind:'Напомнить в боте', overdue:'Просрочено', done:'Выполнено', no_tasks:'Задач нет',
 rep_stage:'По этапам', rep_mgr:'По менеджерам', won_sum:'Закрыто', pipeline:'В работе', deals_n:'{0} шт.',
 settings:'Настройки', language:'Язык', role:'Роль', reset:'Восстановить демо-данные', reset_ok:'Демо-данные восстановлены', reset_q:'Все изменения будут удалены. Восстановить?',
 bot:'Уведомление бота', bot_msg:'Пора выполнить задачу: {0}', demo_note:'DEMO: данные только на этом устройстве (localStorage), всё вымышлено.',
 h_client:'Клиент добавлен', h_deal:'Сделка: {0}', h_stage:'«{0}» → {1}', h_task:'Задача: {0}', saved:'Сохранено', required:'Введите название', sum:'сум'
}};

var S; // state
function t(k) { var s = (I[S && S.lang] || I.uz)[k]; if (s == null) s = k; for (var i = 1; i < arguments.length; i++) s = s.replace('{' + (i - 1) + '}', arguments[i]); return s; }
function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function fmt(n) { return String(Math.round(n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0') + '\u00A0' + t('sum'); }
function pad(n) { return (n < 10 ? '0' : '') + n; }
function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function localDT(d) { return ymd(d) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }
function showDT(ms) { var d = new Date(ms); return pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }
function hapt(k) { try { TG && TG.HapticFeedback && TG.HapticFeedback.impactOccurred(k || 'light'); } catch (e) {} }

/* ---------- demo data (all fake) ---------- */
function seed() {
  var now = Date.now(), H = 3600e3, D = 24 * H;
  var d0 = new Date(); d0.setHours(0, 0, 0, 0);
  var mStart = new Date(d0.getFullYear(), d0.getMonth(), 1).getTime();
  function inMonth(daysAgo) { return Math.max(mStart + H, now - daysAgo * D); }
  var m = [{ id: 'm1', name: 'Aziz (demo)' }, { id: 'm2', name: 'Malika (demo)' }];
  var names = [['Mebel Plus (demo)', 'telegram'], ['Mijoz 1 (demo)', 'instagram'], ['Qurilish Servis (demo)', 'bozor'], ['Mijoz 2 (demo)', 'call'], ['Oshxona Dizayn (demo)', 'telegram'], ['Mijoz 3 (demo)', 'bozor'], ['Texno Market (demo)', 'instagram'], ['Mijoz 4 (demo)', 'telegram'], ['Yog‘och Sanoat (demo)', 'call'], ['Mijoz 5 (demo)', 'instagram'], ['Ofis Mebel (demo)', 'bozor'], ['Mijoz 6 (demo)', 'telegram']];
  var clients = names.map(function (n, i) {
    return { id: 'c' + (i + 1), name: n[0], phone: '+998 90 000 00 ' + pad(i + 10), tg: i % 3 === 0 ? 'demo_user' + (i + 1) : '', source: n[1], notes: i % 2 ? '' : 'Demo izoh / демо заметка', owner: i % 2 ? 'm2' : 'm1', created: now - (30 - i * 2) * D };
  });
  var ds = [
    ['Oshxona mebeli', 1, 18500000, 'new'], ['Ofis stol-stullar', 11, 42000000, 'contact'], ['Shkaf-kupe', 2, 9800000, 'offer'], ['Mebel to‘plami', 3, 27500000, 'pay'],
    ['Yotoqxona jihozi', 4, 14200000, 'won'], ['Dizayn loyiha', 5, 6500000, 'contact'], ['Texnika partiyasi', 7, 33000000, 'offer'], ['Javon', 6, 3200000, 'new'],
    ['Restoran stollari', 9, 51000000, 'pay'], ['Bolalar xonasi', 8, 8700000, 'won'], ['Reklama paketi', 10, 4500000, 'new'], ['Yig‘ma mebel', 12, 12900000, 'won'], ['Partiya №2', 1, 22000000, 'won'], ['Konsultatsiya', 4, 1500000, 'offer']
  ];
  var deals = ds.map(function (r, i) {
    var won = r[3] === 'won';
    return { id: 'd' + (i + 1), title: r[0] + ' (demo)', clientId: 'c' + r[1], amount: r[2], stage: r[3], owner: i % 3 === 1 ? 'm2' : 'm1', created: now - (20 - i) * D, closed: won ? inMonth(i % 5) : 0 };
  });
  function at(h) { return now + h * H; }
  var tasks = [
    { t: 'Mijoz 1 (demo) ga qo‘ng‘iroq / позвонить', due: at(2), c: 'c2', o: 'm1' },
    { t: 'Taklif yuborish: Shkaf-kupe', due: at(5), c: 'c3', o: 'm1' },
    { t: 'To‘lovni tekshirish', due: at(-3), c: 'c4', o: 'm2' },
    { t: 'Katalog yuborish (muddati o‘tgan)', due: at(-26), c: 'c6', o: 'm1' },
    { t: 'Uchrashuv: Texno Market (demo)', due: at(30), c: 'c7', o: 'm2' },
    { t: 'Hisobot tayyorlash', due: at(52), c: '', o: 'm1' },
    { t: 'Demo eslatma — bot xabarnomasi', due: now + 25000, c: 'c1', o: 'm1' },
    { t: 'Shartnoma imzolandi', due: at(-60), c: 'c5', o: 'm1', done: 1 }
  ].map(function (r, i) { return { id: 't' + (i + 1), title: r.t, due: r.due, clientId: r.c, owner: r.o, done: !!r.done, remind: true, notified: r.due < now - 1000 }; });
  var hist = [{ ts: now - 3 * D, cid: 'c1', k: 'h_deal', a: ['Partiya №2 (demo)'] }, { ts: now - 2 * D, cid: 'c1', k: 'h_stage', a: ['Partiya №2 (demo)', 'won'] }];
  return { v: 1, lang: (S && S.lang) || 'uz', role: (S && S.role) || 'boss', me: 'm1', tab: 'home', managers: m, clients: clients, deals: deals, tasks: tasks, hist: hist, seq: 100 };
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function load() { try { var r = JSON.parse(localStorage.getItem(KEY)); if (r && r.v === 1) return r; } catch (e) {} return null; }

/* ---------- selectors (role filter) ---------- */
function boss() { return S.role === 'boss'; }
function mine(o) { return boss() || o.owner === S.me; }
function clientsV() { return S.clients.filter(mine); }
function dealsV() { return S.deals.filter(mine); }
function tasksV() { return S.tasks.filter(mine); }
function cl(id) { return S.clients.filter(function (c) { return c.id === id; })[0]; }
function mg(id) { var m = S.managers.filter(function (x) { return x.id === id; })[0]; return m ? m.name : '—'; }
function newId(p) { return p + (++S.seq); }
function ownerVal() { var e = document.getElementById('f-owner'); return boss() ? (e ? e.value : 'm1') : S.me; }
function ownerField() { return boss() ? '<label class="f" for="f-owner">' + t('owner') + '</label><select id="f-owner">' + S.managers.map(function (m) { return '<option value="' + m.id + '">' + esc(m.name) + '</option>'; }).join('') + '</select>' : ''; }
function monthWon() { var d = new Date(), s = new Date(d.getFullYear(), d.getMonth(), 1).getTime(); return dealsV().filter(function (x) { return x.stage === 'won' && x.closed >= s; }); }
function sumOf(a) { return a.reduce(function (s, x) { return s + (x.amount || 0); }, 0); }
function startToday() { var d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }
function isOver(tk) { return !tk.done && tk.due < Date.now(); }

/* ---------- render ---------- */
var TABS = [['home', '⌂'], ['deals', '◧'], ['clients', '☺'], ['tasks', '✓'], ['reports', '▥']];
function renderChrome() {
  document.documentElement.lang = S.lang;
  document.getElementById('btn-role').textContent = t(boss() ? 'role_boss' : 'role_mgr');
  document.getElementById('tabbar').innerHTML = TABS.map(function (x) {
    return '<button id="tab-' + x[0] + '" data-tab="' + x[0] + '" class="' + (S.tab === x[0] ? 'on' : '') + '"><span class="i">' + x[1] + '</span><span>' + esc(t('tab_' + x[0])) + '</span></button>';
  }).join('');
}
function render() {
  renderChrome();
  var v = document.getElementById('view'), top = v.scrollTop;
  v.innerHTML = ({ home: vHome, deals: vDeals, clients: vClients, tasks: vTasks, reports: vReports })[S.tab]();
  v.scrollTop = top;
  save();
}
function taskRow(tk) {
  var c = tk.clientId ? cl(tk.clientId) : null;
  return '<div class="row ' + (isOver(tk) ? 'over ' : '') + (tk.done ? 'done' : '') + '" data-task="' + tk.id + '">' +
    '<button class="chk ' + (tk.done ? 'on' : '') + '" data-act="toggle-task" data-id="' + tk.id + '" aria-label="' + t('done') + '"><i>' + (tk.done ? '✓' : '') + '</i></button>' +
    '<div class="grow"><div class="t">' + esc(tk.title) + '</div><div class="s">' + (isOver(tk) ? t('overdue') + ' · ' : '') + showDT(tk.due) + (c ? ' · ' + esc(c.name) : '') + '</div></div>' +
    '<button data-act="del-task" data-id="' + tk.id + '" class="ico" aria-label="' + t('del') + '" style="font-size:18px">✕</button></div>';
}
function vHome() {
  var won = monthWon(), ds = dealsV();
  var s1 = startToday() + 864e5;
  var tt = tasksV().filter(function (x) { return !x.done && x.due < s1; }).sort(function (a, b) { return a.due - b.due; });
  var cnt = STAGES.map(function (s) { return ds.filter(function (d) { return d.stage === s; }).length; });
  var max = Math.max.apply(null, cnt.concat([1]));
  return '<h2>' + t('hello') + '</h2><div class="kpis">' +
    '<div class="kpi wide"><small>' + t('month_sales') + '</small><b id="kpi-sales">' + fmt(sumOf(won)) + '</b></div>' +
    '<div class="kpi"><small>' + t('new_leads') + '</small><b id="kpi-leads">' + cnt[0] + '</b></div>' +
    '<div class="kpi"><small>' + t('today_tasks') + '</small><b id="kpi-tasks">' + tt.length + '</b></div></div>' +
    '<div class="card"><h3 style="margin-top:0">' + t('funnel') + '</h3>' + STAGES.map(function (s, i) {
      return '<div class="fr"><div class="top"><span>' + t('st_' + s) + '</span><span>' + cnt[i] + '</span></div><div class="bar"><i class="' + (s === 'won' ? 'l' : '') + '" style="width:' + Math.round(cnt[i] / max * 100) + '%"></i></div></div>';
    }).join('') + '</div>' +
    '<h3>' + t('today_tasks') + '</h3>' + (tt.length ? tt.map(taskRow).join('') : '<div class="empty">' + t('no_tasks_today') + '</div>') +
    '<p class="note">' + t('demo_note') + '</p>';
}
function dealCard(d) {
  var c = d.clientId ? cl(d.clientId) : null;
  return '<button class="deal" draggable="true" data-act="open-deal" data-id="' + d.id + '"><b>' + esc(d.title) + '</b><span class="s">' + (c ? esc(c.name) : '') + '</span><div class="sum">' + fmt(d.amount) + '</div></button>';
}
function vDeals() {
  var ds = dealsV();
  return '<h2>' + t('tab_deals') + '</h2><div class="board" id="board">' + STAGES.map(function (s) {
    var a = ds.filter(function (d) { return d.stage === s; });
    return '<div class="col" data-stage="' + s + '" id="col-' + s + '"><h4>' + t('st_' + s) + '<em>' + a.length + '</em></h4>' + a.map(dealCard).join('') + '</div>';
  }).join('') + '</div><div class="fab"><button class="btn" id="add-deal" data-act="add-deal">' + t('add_deal') + '</button></div>';
}
var q = '';
function clientMatches(c) { var s = q.trim().toLowerCase(); return !s || (c.name + ' ' + c.phone + ' ' + c.tg).toLowerCase().indexOf(s) >= 0; }
function clientList() {
  var a = clientsV().filter(clientMatches).sort(function (x, y) { return x.name.localeCompare(y.name); });
  return a.length ? a.map(function (c) {
    return '<button class="row" data-act="open-client" data-id="' + c.id + '"><span class="av">' + esc(c.name.charAt(0).toUpperCase()) + '</span><span class="grow"><div class="t">' + esc(c.name) + '</div><div class="s">' + esc(c.phone) + ' · ' + t('src_' + c.source) + '</div></span></button>';
  }).join('') : '<div class="empty">' + t('no_clients') + '</div>';
}
function vClients() {
  return '<h2>' + t('tab_clients') + '</h2><div class="search"><input id="client-search" type="search" placeholder="' + esc(t('search')) + '" value="' + esc(q) + '" autocomplete="off"></div><div id="client-list">' + clientList() + '</div><div class="fab"><button class="btn" id="add-client" data-act="add-client">' + t('add_client') + '</button></div>';
}
function vTasks() {
  var a = tasksV().slice().sort(function (x, y) { return ((x.done ? 1 : 0) - (y.done ? 1 : 0)) || (x.due - y.due); });
  return '<h2>' + t('tab_tasks') + '</h2><div id="task-list">' + (a.length ? a.map(taskRow).join('') : '<div class="empty">' + t('no_tasks') + '</div>') + '</div><div class="fab"><button class="btn" id="add-task" data-act="add-task">' + t('add_task') + '</button></div>';
}
function vReports() {
  var ds = dealsV(), tot = Math.max.apply(null, STAGES.map(function (s) { return sumOf(ds.filter(function (d) { return d.stage === s; })); }).concat([1]));
  var ms = boss() ? S.managers : S.managers.filter(function (m) { return m.id === S.me; });
  var mxm = Math.max.apply(null, ms.map(function (m) { return sumOf(ds.filter(function (d) { return d.owner === m.id; })); }).concat([1]));
  return '<h2>' + t('tab_reports') + '</h2><div class="card"><h3 style="margin-top:0">' + t('rep_stage') + '</h3>' + STAGES.map(function (s) {
    var a = ds.filter(function (d) { return d.stage === s; }), sm = sumOf(a);
    return '<div class="fr"><div class="top"><span>' + t('st_' + s) + ' · ' + t('deals_n', a.length) + '</span><span>' + fmt(sm) + '</span></div><div class="bar"><i class="' + (s === 'won' ? 'l' : '') + '" style="width:' + Math.round(sm / tot * 100) + '%"></i></div></div>';
  }).join('') + '</div><div class="card"><h3 style="margin-top:0">' + t('rep_mgr') + '</h3>' + ms.map(function (m) {
    var a = ds.filter(function (d) { return d.owner === m.id; }), w = sumOf(a.filter(function (d) { return d.stage === 'won'; })), p = sumOf(a) - w;
    return '<div class="fr"><div class="top"><span>' + esc(m.name) + '</span><span>' + t('deals_n', a.length) + '</span></div>' +
      '<div class="bar"><i class="l" style="width:' + Math.round(w / mxm * 100) + '%"></i></div><div class="bar"><i style="width:' + Math.round(p / mxm * 100) + '%"></i></div>' +
      '<div class="top" style="font-size:12px"><span>' + t('won_sum') + ': ' + fmt(w) + '</span><span>' + t('pipeline') + ': ' + fmt(p) + '</span></div></div>';
  }).join('') + '</div>';
}

/* ---------- sheets ---------- */
function sheet(html) {
  document.getElementById('sheet').innerHTML = html; document.getElementById('sheet-bg').hidden = false;
  try { TG && TG.BackButton && TG.BackButton.show(); } catch (e) {}
}
function closeSheet() {
  document.getElementById('sheet-bg').hidden = true; document.getElementById('sheet').innerHTML = '';
  try { TG && TG.BackButton && TG.BackButton.hide(); } catch (e) {}
}
function sheetOpen() { return !document.getElementById('sheet-bg').hidden; }
function head(title) { return '<div class="head"><h2>' + esc(title) + '</h2><button class="ico" data-act="close-sheet" aria-label="' + t('close') + '">✕</button></div>'; }
function opts(arr, sel) { return arr.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === sel ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join(''); }
function clientOpts(sel) { return opts([['', t('no_client')]].concat(clientsV().map(function (c) { return [c.id, c.name]; })), sel); }
function addHist(cid, k, a) { if (cid) S.hist.push({ ts: Date.now(), cid: cid, k: k, a: a || [] }); }
var SAVE = function () { return '<div class="btns"><button class="btn block" id="f-save" type="submit">' + t('save') + '</button></div></form>'; };

function formClient() {
  sheet(head(t('add_client')) + '<form id="frm" data-form="client"><label class="f" for="f-name">' + t('name') + '</label><input id="f-name" required autocomplete="off">' +
    '<label class="f" for="f-phone">' + t('phone') + '</label><input id="f-phone" type="tel" inputmode="tel" placeholder="+998 90 000 00 00">' +
    '<label class="f" for="f-tg">' + t('tgname') + '</label><input id="f-tg" autocapitalize="off" autocomplete="off">' +
    '<label class="f" for="f-source">' + t('source') + '</label><select id="f-source">' + opts(SOURCES.map(function (s) { return [s, t('src_' + s)]; })) + '</select>' +
    '<label class="f" for="f-notes">' + t('notes') + '</label><textarea id="f-notes" rows="2"></textarea>' + ownerField() + SAVE());
}
function formDeal(pre) {
  sheet(head(t('add_deal')) + '<form id="frm" data-form="deal"><label class="f" for="f-title">' + t('deal_title') + '</label><input id="f-title" required autocomplete="off">' +
    '<label class="f" for="f-client">' + t('client') + '</label><select id="f-client">' + clientOpts(pre || '') + '</select>' +
    '<label class="f" for="f-amount">' + t('amount') + '</label><input id="f-amount" type="number" inputmode="numeric" min="0" step="1000" value="0">' +
    '<label class="f" for="f-stage">' + t('stage') + '</label><select id="f-stage">' + opts(STAGES.map(function (s) { return [s, t('st_' + s)]; })) + '</select>' + ownerField() + SAVE());
}
function formTask(pre) {
  var d = new Date(Date.now() + 3600e3); d.setMinutes(0);
  sheet(head(t('add_task')) + '<form id="frm" data-form="task"><label class="f" for="f-title">' + t('task_title') + '</label><input id="f-title" required autocomplete="off">' +
    '<label class="f" for="f-due">' + t('due') + '</label><input id="f-due" type="datetime-local" value="' + localDT(d) + '" required>' +
    '<label class="f" for="f-client">' + t('client') + '</label><select id="f-client">' + clientOpts(pre || '') + '</select>' +
    '<label class="cb"><input type="checkbox" id="f-remind" checked> ' + t('remind') + '</label>' + ownerField() + SAVE());
}
function openDeal(id) {
  var d = S.deals.filter(function (x) { return x.id === id; })[0]; if (!d) return;
  var c = d.clientId ? cl(d.clientId) : null, nxt = STAGES[STAGES.indexOf(d.stage) + 1];
  var tg = c && c.tg ? c.tg.replace('@', '') : '';
  sheet(head(d.title) + '<div class="card"><div style="color:var(--muted);font-size:12.5px">' + t('client') + '</div><b>' + (c ? esc(c.name) : '—') + '</b>' +
    '<div style="font-size:20px;font-weight:800;color:var(--accent);margin-top:6px">' + fmt(d.amount) + '</div><div style="margin-top:4px;color:var(--muted);font-size:12.5px">' + esc(mg(d.owner)) + '</div></div>' +
    '<h3>' + t('move') + '</h3><div class="stages">' + STAGES.map(function (s) { return '<button data-act="set-stage" data-id="' + d.id + '" data-stage="' + s + '" class="' + (s === d.stage ? 'on' : '') + '">' + t('st_' + s) + '</button>'; }).join('') + '</div>' +
    '<div class="btns">' + (nxt ? '<button class="btn" data-act="set-stage" data-id="' + d.id + '" data-stage="' + nxt + '" id="deal-next">' + t('next') + '</button>' : '') +
    (tg ? '<a class="btn sec" target="_blank" rel="noopener" href="https://t.me/' + esc(tg) + '">' + t('write_tg') + '</a>' : '') +
    '<button class="btn danger" data-act="del-deal" data-id="' + d.id + '">' + t('del') + '</button></div>');
}
function openClient(id) {
  var c = cl(id); if (!c) return;
  var ev = [];
  S.hist.forEach(function (h) { if (h.cid === id) ev.push({ ts: h.ts, text: t.apply(null, [h.k].concat(h.a.map(function (x) { return I[S.lang]['st_' + x] || x; }))) }); });
  S.deals.forEach(function (d) { if (d.clientId === id) ev.push({ ts: d.created, text: t('h_deal', d.title) + ' · ' + t('st_' + d.stage) + ' · ' + fmt(d.amount) }); });
  S.tasks.forEach(function (x) { if (x.clientId === id) ev.push({ ts: x.due, text: t('h_task', x.title) + (x.done ? ' ✓' : '') }); });
  ev.push({ ts: c.created, text: t('h_client') });
  ev.sort(function (a, b) { return b.ts - a.ts; });
  var tg = c.tg ? c.tg.replace('@', '') : '';
  sheet(head(c.name) + '<div class="card"><div>' + esc(c.phone || '—') + '</div><div style="color:var(--muted);font-size:12.5px">' + t('src_' + c.source) + (tg ? ' · @' + esc(tg) : '') + ' · ' + esc(mg(c.owner)) + '</div>' + (c.notes ? '<p style="margin:8px 0 0">' + esc(c.notes) + '</p>' : '') + '</div>' +
    '<div class="btns">' + (tg ? '<a class="btn" id="client-tg" target="_blank" rel="noopener" href="https://t.me/' + esc(tg) + '">' + t('write_tg') + '</a>' : '') +
    (c.phone ? '<a class="btn sec" href="tel:' + esc(c.phone.replace(/[^+\d]/g, '')) + '">' + t('call_btn') + '</a>' : '') +
    '<button class="btn sec" data-act="deal-for" data-id="' + c.id + '">' + t('add_deal') + '</button><button class="btn sec" data-act="task-for" data-id="' + c.id + '">' + t('add_task') + '</button></div>' +
    '<h3>' + t('history') + '</h3><div class="hist">' + ev.map(function (e) { return '<div>' + esc(e.text) + '<small>' + showDT(e.ts) + '</small></div>'; }).join('') + '</div>');
}
function openSettings() {
  sheet(head(t('settings')) + '<h3>' + t('language') + '</h3><div class="seg"><button id="set-lang-uz" data-act="lang" data-v="uz" class="' + (S.lang === 'uz' ? 'on' : '') + '">O‘zbekcha</button><button id="set-lang-ru" data-act="lang" data-v="ru" class="' + (S.lang === 'ru' ? 'on' : '') + '">Русский</button></div>' +
    '<h3>' + t('role') + '</h3><div class="seg"><button id="set-role-boss" data-act="role" data-v="boss" class="' + (boss() ? 'on' : '') + '">' + t('role_boss') + '</button><button id="set-role-mgr" data-act="role" data-v="mgr" class="' + (!boss() ? 'on' : '') + '">' + t('role_mgr') + ' (' + esc(mg(S.me)) + ')</button></div>' +
    '<div class="btns"><button class="btn danger block" id="btn-reset" data-act="reset">' + t('reset') + '</button></div><p class="note">' + t('demo_note') + '</p>');
}

/* ---------- toasts / bot ---------- */
function toast(html, ms) {
  var el = document.createElement('div'); el.className = 'toast'; el.innerHTML = html;
  document.getElementById('toasts').appendChild(el);
  setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, ms || 6000);
}
function checkDue() {
  var n = Date.now(), ch = false;
  S.tasks.forEach(function (x) {
    if (!x.done && x.remind && !x.notified && x.due <= n && mine(x)) {
      x.notified = true; ch = true;
      toast('🔔 <b>' + t('bot') + '</b><br>' + t('bot_msg', esc(x.title)), 8000); hapt('medium');
    }
  });
  if (ch) { save(); if (!sheetOpen()) render(); }
}

/* ---------- actions ---------- */
function setStage(id, st) {
  var d = S.deals.filter(function (x) { return x.id === id; })[0]; if (!d || d.stage === st) return;
  d.stage = st; d.closed = st === 'won' ? Date.now() : 0;
  addHist(d.clientId, 'h_stage', [d.title, st]);
  hapt('light'); render();
}
function act(a, el) {
  var id = el.getAttribute('data-id');
  switch (a) {
    case 'close-sheet': closeSheet(); break;
    case 'settings': openSettings(); break;
    case 'role-toggle': S.role = boss() ? 'mgr' : 'boss'; render(); break;
    case 'role': S.role = el.getAttribute('data-v'); render(); openSettings(); break;
    case 'lang': S.lang = el.getAttribute('data-v'); render(); openSettings(); break;
    case 'reset':
      if (window.__noConfirm || confirm(t('reset_q'))) { var l = S.lang, r = S.role; S = null; S = seed(); S.lang = l; S.role = r; q = ''; closeSheet(); render(); toast(t('reset_ok'), 3000); }
      break;
    case 'add-client': formClient(); break;
    case 'add-deal': formDeal(); break;
    case 'add-task': formTask(); break;
    case 'deal-for': formDeal(id); break;
    case 'task-for': formTask(id); break;
    case 'open-deal': openDeal(id); break;
    case 'open-client': openClient(id); break;
    case 'set-stage': setStage(id, el.getAttribute('data-stage')); openDeal(id); break;
    case 'del-deal': S.deals = S.deals.filter(function (x) { return x.id !== id; }); closeSheet(); render(); break;
    case 'del-task': S.tasks = S.tasks.filter(function (x) { return x.id !== id; }); render(); break;
    case 'toggle-task': S.tasks.forEach(function (x) { if (x.id === id) { x.done = !x.done; if (x.done) addHist(x.clientId, 'h_task', [x.title]); } }); hapt('light'); render(); break;
  }
}
function submit(form) {
  var kind = form.getAttribute('data-form'), v = function (i) { var e = document.getElementById(i); return e ? e.value.trim() : ''; };
  var title = v(kind === 'client' ? 'f-name' : 'f-title');
  if (!title) { toast(t('required'), 2500); return; }
  var o = ownerVal();
  if (kind === 'client') {
    var c = { id: newId('c'), name: title, phone: v('f-phone'), tg: v('f-tg').replace(/^@/, ''), source: v('f-source'), notes: v('f-notes'), owner: o, created: Date.now() };
    S.clients.push(c); addHist(c.id, 'h_client', []); q = '';
  } else if (kind === 'deal') {
    var d = { id: newId('d'), title: title, clientId: v('f-client'), amount: Math.max(0, parseInt(v('f-amount'), 10) || 0), stage: v('f-stage'), owner: o, created: Date.now(), closed: 0 };
    if (d.stage === 'won') d.closed = Date.now();
    S.deals.push(d); addHist(d.clientId, 'h_deal', [d.title]);
  } else {
    var due = new Date(v('f-due')).getTime() || Date.now() + 3600e3;
    S.tasks.push({ id: newId('t'), title: title, due: due, clientId: v('f-client'), owner: o, done: false, remind: document.getElementById('f-remind').checked, notified: false });
  }
  hapt('medium'); closeSheet(); render(); toast(t('saved'), 1800); checkDue();
}

/* ---------- init ---------- */
function init() {
  S = load() || seed(); save();
  try { if (TG) { TG.ready(); TG.expand(); if (TG.setHeaderColor) TG.setHeaderColor('#ffffff'); if (TG.setBackgroundColor) TG.setBackgroundColor('#ffffff'); if (TG.BackButton) TG.BackButton.onClick(function () { closeSheet(); }); } } catch (e) {}
  document.addEventListener('click', function (e) {
    var tab = e.target.closest('[data-tab]');
    if (tab) { S.tab = tab.getAttribute('data-tab'); hapt('light'); render(); document.getElementById('view').scrollTop = 0; return; }
    var a = e.target.closest('[data-act]'); if (a) { act(a.getAttribute('data-act'), a); return; }
    if (e.target.id === 'sheet-bg') closeSheet();
  });
  document.addEventListener('submit', function (e) { e.preventDefault(); submit(e.target); });
  document.addEventListener('input', function (e) {
    if (e.target.id === 'client-search') { q = e.target.value; document.getElementById('client-list').innerHTML = clientList(); }
  });
  /* desktop drag & drop between kanban columns */
  document.addEventListener('dragstart', function (e) { var c = e.target.closest && e.target.closest('[data-act="open-deal"]'); if (c) e.dataTransfer.setData('text/plain', c.getAttribute('data-id')); });
  document.addEventListener('dragover', function (e) { if (e.target.closest && e.target.closest('.col')) e.preventDefault(); });
  document.addEventListener('drop', function (e) { var c = e.target.closest && e.target.closest('.col'); if (c) { e.preventDefault(); var id = e.dataTransfer.getData('text/plain'); if (id) setStage(id, c.getAttribute('data-stage')); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sheetOpen()) closeSheet(); });
  render(); checkDue();
  setInterval(checkDue, 5000);
  window.CRM = { state: function () { return S; }, checkDue: checkDue };
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
