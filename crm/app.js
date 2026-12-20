/* SavdEx CRM — DEMO mini app. No backend: localStorage + fake demo data. v2 */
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
 role_boss:'Rahbar', role_mgr:'Menejer', role_ops:'Operator', hello:'Salom! Bugungi holat', hello_n:'Salom, {0}! Bugungi holat', month_sales:'Shu oydagi savdo', new_leads:'Yangi lidlar', today_tasks:'Bugungi vazifalar',
 funnel:'Voronka', no_tasks_today:'Bugun vazifa yo‘q', add_deal:'+ Sdelka', add_client:'+ Mijoz', add_task:'+ Vazifa',
 name:'Ism / kompaniya', phone:'Telefon', tgname:'Telegram username (@siz)', source:'Manba', notes:'Izoh', save:'Saqlash', close:'Yopish', back:'Orqaga', cancel:'Bekor qilish',
 search:'Qidirish: ism, telefon...', no_clients:'Mijoz topilmadi', client:'Mijoz', deal_title:'Sdelka nomi', amount:'Summa (so‘m)', stage:'Bosqich', owner:'Mas’ul', no_client:'— mijozsiz —',
 write_tg:'Telegramda yozish', call_btn:'Qo‘ng‘iroq', history:'Tarix', del:'O‘chirish', move:'Bosqichni o‘zgartirish', next:'Keyingi →',
 task_title:'Vazifa', due:'Muddat', remind:'Botda eslatish', overdue:'Muddati o‘tgan', done:'Bajarildi', no_tasks:'Vazifalar yo‘q',
 rep_stage:'Bosqichlar bo‘yicha', rep_mgr:'Menejerlar bo‘yicha', won_sum:'Yopilgan', pipeline:'Jarayonda', deals_n:'{0} ta',
 settings:'Sozlamalar', language:'Til', role:'Rol', reset:'Demo ma’lumotlarni tiklash', reset_ok:'Demo ma’lumotlar tiklandi', reset_q:'Hamma o‘zgarishlar o‘chadi. Tiklaymizmi?',
 bot:'Bot xabarnomasi', bot_msg:'Vazifa vaqti keldi: {0}', demo_note:'DEMO: ma’lumotlar faqat shu qurilmada (localStorage), hammasi to‘qima.',
 h_client:'Mijoz qo‘shildi', h_deal:'Sdelka: {0}', h_stage:'«{0}» → {1}', h_task:'Vazifa: {0}', saved:'Saqlandi', required:'Nomni kiriting', sum:'so‘m',
 edit:'Tahrirlash', edit_client:'Mijozni tahrirlash', edit_deal:'Sdelkani tahrirlash', edit_task:'Vazifani tahrirlash', confirm_t:'Tasdiqlang', deleted:'O‘chirildi',
 del_client_q:'«{0}» mijozi o‘chirilsinmi? Uning sdelkalari mijozsiz qoladi.', del_deal_q:'«{0}» sdelkasi o‘chirilsinmi?', del_task_q:'«{0}» vazifasi o‘chirilsinmi?',
 deal_hist:'Bosqichlar tarixi', created:'Yaratildi', deal_tasks:'Sdelka vazifalari', no_deal_tasks:'Vazifa yo‘q',
 leads_t:'Yangi so‘rovlar', leads_sub:'Bot, TG-Bozor, Instagram', leads_none:'Yangi so‘rovlar yo‘q', convert:'Mijozga aylantirish', converted:'Mijoz va sdelka yaratildi',
 ls_bot:'Bot', ls_bozor:'TG-Bozor', ls_instagram:'Instagram',
 ld1_msg:'Oshxona mebeli narxini bilmoqchiman', ld1_deal:'Oshxona mebeli so‘rovi', ld2_msg:'TG-Bozordagi e’lon bo‘yicha: stol mavjudmi?', ld2_deal:'Stol buyurtmasi',
 ld3_msg:'Direct: ofis mebeli katalogi kerak', ld3_deal:'Ofis mebeli katalogi',
 team:'Jamoa', team_open:'Jamoa a’zolari', me_picker:'Men — menejer', team_note:'Demo: jamoa a’zolari to‘qima.',
 export_clients:'Excel’ga yuklab olish: mijozlar', export_deals:'Excel’ga yuklab olish: sdelkalar', export_ok:'Fayl tayyor', export_h:'Eksport',
 onb_h:'Boshlash · {0}/3', onb_1:'Sdelkalar bosqichlar bo‘yicha yuritiladi: kartani bosing va bosqichni o‘zgartiring.', onb_2:'Yangi so‘rovlar (bot, TG-Bozor, Instagram) bir bosishda mijozga aylanadi.', onb_3:'Vazifa vaqti kelganda bot eslatadi. ⚙ — til, jamoa va eksport.',
 onb_next:'Keyingi', onb_ok:'Tushunarli',
 demo_link:'Bu demo — haqiqiy versiya tez orada', about_t:'Demo haqida', about_txt:'Bu demo — haqiqiy versiya tez orada. Hozircha ma’lumotlar faqat shu qurilmada saqlanadi va hammasi to‘qima.', about_q:'Savol bo‘lsa yozing:'
},
ru: {
 app:'SavdEx CRM', tab_home:'Главная', tab_deals:'Сделки', tab_clients:'Клиенты', tab_tasks:'Задачи', tab_reports:'Отчёты',
 st_new:'Новая', st_contact:'Контакт', st_offer:'Предложение', st_pay:'Оплата', st_won:'Закрыта',
 src_telegram:'Telegram', src_instagram:'Instagram', src_bozor:'Базар', src_call:'Звонок',
 role_boss:'Руководитель', role_mgr:'Менеджер', role_ops:'Оператор', hello:'Привет! Состояние на сегодня', hello_n:'Привет, {0}! Состояние на сегодня', month_sales:'Продажи за месяц', new_leads:'Новые лиды', today_tasks:'Задачи на сегодня',
 funnel:'Воронка', no_tasks_today:'На сегодня задач нет', add_deal:'+ Сделка', add_client:'+ Клиент', add_task:'+ Задача',
 name:'Имя / компания', phone:'Телефон', tgname:'Telegram username (@ник)', source:'Источник', notes:'Заметки', save:'Сохранить', close:'Закрыть', back:'Назад', cancel:'Отмена',
 search:'Поиск: имя, телефон...', no_clients:'Клиенты не найдены', client:'Клиент', deal_title:'Название сделки', amount:'Сумма (сум)', stage:'Этап', owner:'Ответственный', no_client:'— без клиента —',
 write_tg:'Написать в Telegram', call_btn:'Позвонить', history:'История', del:'Удалить', move:'Сменить этап', next:'Дальше →',
 task_title:'Задача', due:'Срок', remind:'Напомнить в боте', overdue:'Просрочено', done:'Выполнено', no_tasks:'Задач нет',
 rep_stage:'По этапам', rep_mgr:'По менеджерам', won_sum:'Закрыто', pipeline:'В работе', deals_n:'{0} шт.',
 settings:'Настройки', language:'Язык', role:'Роль', reset:'Восстановить демо-данные', reset_ok:'Демо-данные восстановлены', reset_q:'Все изменения будут удалены. Восстановить?',
 bot:'Уведомление бота', bot_msg:'Пора выполнить задачу: {0}', demo_note:'DEMO: данные только на этом устройстве (localStorage), всё вымышлено.',
 h_client:'Клиент добавлен', h_deal:'Сделка: {0}', h_stage:'«{0}» → {1}', h_task:'Задача: {0}', saved:'Сохранено', required:'Введите название', sum:'сум',
 edit:'Изменить', edit_client:'Изменить клиента', edit_deal:'Изменить сделку', edit_task:'Изменить задачу', confirm_t:'Подтвердите', deleted:'Удалено',
 del_client_q:'Удалить клиента «{0}»? Его сделки останутся без клиента.', del_deal_q:'Удалить сделку «{0}»?', del_task_q:'Удалить задачу «{0}»?',
 deal_hist:'История этапов', created:'Создана', deal_tasks:'Задачи по сделке', no_deal_tasks:'Задач нет',
 leads_t:'Новые заявки', leads_sub:'Бот, TG-Bozor, Instagram', leads_none:'Новых заявок нет', convert:'Сделать клиентом', converted:'Клиент и сделка созданы',
 ls_bot:'Бот', ls_bozor:'TG-Bozor', ls_instagram:'Instagram',
 ld1_msg:'Хочу узнать цену кухонной мебели', ld1_deal:'Запрос: кухонная мебель', ld2_msg:'Вопрос по объявлению в TG-Bozor: стол в наличии?', ld2_deal:'Заказ стола',
 ld3_msg:'Директ: нужен каталог офисной мебели', ld3_deal:'Каталог офисной мебели',
 team:'Команда', team_open:'Участники команды', me_picker:'Я — менеджер', team_note:'Демо: участники команды вымышлены.',
 export_clients:'Скачать CSV: клиенты', export_deals:'Скачать CSV: сделки', export_ok:'Файл готов', export_h:'Экспорт',
 onb_h:'Начало · {0}/3', onb_1:'Сделки ведутся по этапам: откройте карточку и смените этап.', onb_2:'Новые заявки (бот, TG-Bozor, Instagram) превращаются в клиентов в один тап.', onb_3:'Когда наступит срок задачи, бот напомнит. ⚙ — язык, команда и экспорт.',
 onb_next:'Дальше', onb_ok:'Понятно',
 demo_link:'Это демо — настоящая версия скоро', about_t:'О демо', about_txt:'Это демо — настоящая версия скоро. Пока данные хранятся только на этом устройстве, всё вымышлено.', about_q:'Вопросы — пишите:'
}};

var S; // state
function t(k) {
  var s = (I[S && S.lang] || I.uz)[k]; if (s == null) s = k;
  for (var i = 1; i < arguments.length; i++) (function (n, a) { s = s.replace('{' + n + '}', function () { return a; }); })(i - 1, arguments[i]);
  return s;
}
function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function fmt(n) { return String(Math.round(n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0') + '\u00A0' + t('sum'); }
function pad(n) { return (n < 10 ? '0' : '') + n; }
function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function localDT(d) { return ymd(d) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }
function showDT(ms) { var d = new Date(ms); return pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }
function hapt(k) { try { TG && TG.HapticFeedback && TG.HapticFeedback.impactOccurred(k || 'light'); } catch (e) {} }
function haptStage(st) { try { var h = TG && TG.HapticFeedback; if (!h) return; if (st === 'won' && h.notificationOccurred) h.notificationOccurred('success'); else if (h.selectionChanged) h.selectionChanged(); } catch (e) {} }
function tgName() { try { var u = TG && TG.initDataUnsafe && TG.initDataUnsafe.user; return u && u.first_name ? String(u.first_name).slice(0, 40) : ''; } catch (e) { return ''; } }
function useMB() { return !!(TG && TG.MainButton && TG.initData); }

/* ---------- demo data (all fake) ---------- */
function team() {
  return [{ id: 'm1', name: 'Aziz (demo)', r: 'mgr' }, { id: 'm2', name: 'Malika (demo)', r: 'mgr' }, { id: 'm3', name: 'Jasur (demo)', r: 'mgr' },
    { id: 'm4', name: 'Direktor (demo)', r: 'boss' }, { id: 'm5', name: 'Operator (demo)', r: 'ops' }];
}
function seedLeads() {
  var now = Date.now(), M = 60e3;
  return [
    { id: 'l1', src: 'bot', name: 'Mijoz 7 (demo)', phone: '+998 90 000 00 77', tg: 'demo_lead7', k: 'ld1', ts: now - 6 * M },
    { id: 'l2', src: 'bozor', name: 'Qurilish Market (demo)', phone: '+998 90 000 00 78', tg: '', k: 'ld2', ts: now - 48 * M },
    { id: 'l3', src: 'instagram', name: 'Mijoz 8 (demo)', phone: '', tg: '', k: 'ld3', ts: now - 190 * M }
  ];
}
function stageHist(created, stage, closed) {
  var i = STAGES.indexOf(stage), a = [], D = 864e5, now = Date.now();
  for (var j = 0; j <= i; j++) a.push({ ts: Math.min(now - 36e5, created + j * 1.2 * D), st: STAGES[j] });
  if (stage === 'won' && closed) a[a.length - 1].ts = closed;
  return a;
}
function seed() {
  var now = Date.now(), H = 3600e3, D = 24 * H;
  var d0 = new Date(); d0.setHours(0, 0, 0, 0);
  var mStart = new Date(d0.getFullYear(), d0.getMonth(), 1).getTime();
  function inMonth(daysAgo) { return Math.max(mStart + H, now - daysAgo * D); }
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
    var won = r[3] === 'won', cr = now - (20 - i) * D, cl_ = won ? inMonth(i % 5) : 0;
    return { id: 'd' + (i + 1), title: r[0] + ' (demo)', clientId: 'c' + r[1], amount: r[2], stage: r[3], owner: i % 3 === 1 ? 'm2' : 'm1', created: cr, closed: cl_, notes: i % 4 === 0 ? 'Demo izoh / демо заметка' : '', sh: stageHist(cr, r[3], cl_) };
  });
  function at(h) { return now + h * H; }
  var tasks = [
    { t: 'Mijoz 1 (demo) ga qo‘ng‘iroq / позвонить', due: at(2), c: 'c2', o: 'm1' },
    { t: 'Taklif yuborish: Shkaf-kupe', due: at(5), c: 'c3', o: 'm1', d: 'd3' },
    { t: 'To‘lovni tekshirish', due: at(-3), c: 'c4', o: 'm2' },
    { t: 'Katalog yuborish (muddati o‘tgan)', due: at(-26), c: 'c6', o: 'm1' },
    { t: 'Uchrashuv: Texno Market (demo)', due: at(30), c: 'c7', o: 'm2' },
    { t: 'Hisobot tayyorlash', due: at(52), c: '', o: 'm1' },
    { t: 'Demo eslatma — bot xabarnomasi', due: now + 25000, c: 'c1', o: 'm1' },
    { t: 'Shartnoma imzolandi', due: at(-60), c: 'c5', o: 'm1', done: 1 }
  ].map(function (r, i) { return { id: 't' + (i + 1), title: r.t, due: r.due, clientId: r.c, dealId: r.d || '', owner: r.o, done: !!r.done, remind: true, notified: r.due < now - 1000 }; });
  var hist = [{ ts: now - 3 * D, cid: 'c1', k: 'h_deal', a: ['Partiya №2 (demo)'] }, { ts: now - 2 * D, cid: 'c1', k: 'h_stage', a: ['Partiya №2 (demo)', 'won'] }];
  return { v: 2, lang: (S && S.lang) || 'uz', role: (S && S.role) || 'boss', me: 'm1', tab: 'home', onb: 0, managers: team(), leads: seedLeads(), clients: clients, deals: deals, tasks: tasks, hist: hist, seq: 100 };
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function upgrade(r) {
  if (r.v === 1) {
    r.v = 2; r.onb = 0; r.leads = seedLeads(); r.managers = team();
    r.deals.forEach(function (d) { d.notes = d.notes || ''; d.sh = d.sh || stageHist(d.created, d.stage, d.closed); });
    r.tasks.forEach(function (x) { x.dealId = x.dealId || ''; });
  }
  return r;
}
function load() { try { var r = JSON.parse(localStorage.getItem(KEY)); if (r && (r.v === 1 || r.v === 2)) return upgrade(r); } catch (e) {} return null; }

/* ---------- selectors (role filter) ---------- */
function boss() { return S.role === 'boss'; }
function mine(o) { return boss() || o.owner === S.me; }
function clientsV() { return S.clients.filter(mine); }
function dealsV() { return S.deals.filter(mine); }
function tasksV() { return S.tasks.filter(mine); }
function cl(id) { return S.clients.filter(function (c) { return c.id === id; })[0]; }
function dl(id) { return S.deals.filter(function (c) { return c.id === id; })[0]; }
function tk(id) { return S.tasks.filter(function (c) { return c.id === id; })[0]; }
function mgrs() { return S.managers.filter(function (m) { return m.r === 'mgr'; }); }
function mg(id) { var m = S.managers.filter(function (x) { return x.id === id; })[0]; return m ? m.name : '—'; }
function newId(p) { return p + (++S.seq); }
function ownerVal() { var e = document.getElementById('f-owner'); return boss() ? (e ? e.value : 'm1') : S.me; }
function ownerField(sel) { return boss() ? '<label class="f" for="f-owner">' + t('owner') + '</label><select id="f-owner">' + opts(mgrs().map(function (m) { return [m.id, m.name]; }), sel || 'm1') + '</select>' : ''; }
function monthWon() { var d = new Date(), s = new Date(d.getFullYear(), d.getMonth(), 1).getTime(); return dealsV().filter(function (x) { return x.stage === 'won' && x.closed >= s; }); }
function sumOf(a) { return a.reduce(function (s, x) { return s + (x.amount || 0); }, 0); }
function startToday() { var d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }
function isOver(x) { return !x.done && x.due < Date.now(); }

/* ---------- render ---------- */
var TABS = [['home', '⌂'], ['deals', '◧'], ['clients', '☺'], ['tasks', '✓'], ['reports', '▥']];
function renderChrome() {
  document.documentElement.lang = S.lang;
  document.getElementById('btn-role').textContent = t(boss() ? 'role_boss' : 'role_mgr');
  var dl_ = document.getElementById('demo-link'); if (dl_) dl_.textContent = t('demo_link');
  document.getElementById('tabbar').innerHTML = TABS.map(function (x) {
    return '<button id="tab-' + x[0] + '" data-tab="' + x[0] + '" class="' + (S.tab === x[0] ? 'on' : '') + '"><span class="i">' + x[1] + '</span><span>' + esc(t('tab_' + x[0])) + '</span></button>';
  }).join('');
}
function render() {
  renderChrome();
  var v = document.getElementById('view'), top = v.scrollTop;
  v.innerHTML = ({ home: vHome, deals: vDeals, clients: vClients, tasks: vTasks, reports: vReports })[S.tab]();
  v.scrollTop = top;
  updateBack(); save();
}
function taskRow(x) {
  var c = x.clientId ? cl(x.clientId) : null;
  return '<div class="row ' + (isOver(x) ? 'over ' : '') + (x.done ? 'done' : '') + '" data-task="' + esc(x.id) + '">' +
    '<button class="chk ' + (x.done ? 'on' : '') + '" data-act="toggle-task" data-id="' + esc(x.id) + '" aria-label="' + esc(t('done')) + '"><i>' + (x.done ? '✓' : '') + '</i></button>' +
    '<button class="grow tl" data-act="edit-task" data-id="' + esc(x.id) + '"><div class="t">' + esc(x.title) + '</div><div class="s">' + (isOver(x) ? t('overdue') + ' · ' : '') + showDT(x.due) + (c ? ' · ' + esc(c.name) : '') + '</div></button>' +
    '<button data-act="del-task" data-id="' + esc(x.id) + '" class="ico" aria-label="' + esc(t('del')) + '" style="font-size:18px">✕</button></div>';
}
function onbHtml() {
  var n = S.onb; if (!(n >= 0 && n <= 2)) return '';
  return '<div class="card onb" id="onb"><div class="orow"><b>' + t('onb_h', n + 1) + '</b><button class="ico" id="onb-close" data-act="onb-close" aria-label="' + esc(t('close')) + '">✕</button></div>' +
    '<p id="onb-text">' + t('onb_' + (n + 1)) + '</p><button class="btn block" id="onb-next" data-act="onb-next">' + t(n < 2 ? 'onb_next' : 'onb_ok') + '</button></div>';
}
function vHome() {
  var won = monthWon(), ds = dealsV(), nm = tgName();
  var s1 = startToday() + 864e5;
  var tt = tasksV().filter(function (x) { return !x.done && x.due < s1; }).sort(function (a, b) { return a.due - b.due; });
  var cnt = STAGES.map(function (s) { return ds.filter(function (d) { return d.stage === s; }).length; });
  var max = Math.max.apply(null, cnt.concat([1]));
  return onbHtml() + '<h2 id="hello">' + (nm ? esc(t('hello_n', nm)) : t('hello')) + '</h2><div class="kpis">' +
    '<div class="kpi wide"><small>' + t('month_sales') + '</small><b id="kpi-sales">' + fmt(sumOf(won)) + '</b></div>' +
    '<div class="kpi"><small>' + t('new_leads') + '</small><b id="kpi-leads">' + cnt[0] + '</b></div>' +
    '<div class="kpi"><small>' + t('today_tasks') + '</small><b id="kpi-tasks">' + tt.length + '</b></div></div>' +
    '<button class="row lead-entry" id="open-leads" data-act="leads"><span class="av">✉</span><span class="grow"><div class="t">' + t('leads_t') + '</div><div class="s">' + t('leads_sub') + '</div></span><b class="cnt" id="leads-cnt">' + S.leads.length + '</b></button>' +
    '<div class="card"><h3 style="margin-top:0">' + t('funnel') + '</h3>' + STAGES.map(function (s, i) {
      return '<div class="fr"><div class="top"><span>' + t('st_' + s) + '</span><span>' + cnt[i] + '</span></div><div class="bar"><i class="' + (s === 'won' ? 'l' : '') + '" style="width:' + Math.round(cnt[i] / max * 100) + '%"></i></div></div>';
    }).join('') + '</div>' +
    '<h3>' + t('today_tasks') + '</h3>' + (tt.length ? tt.map(taskRow).join('') : '<div class="empty">' + t('no_tasks_today') + '</div>') +
    '<p class="note">' + t('demo_note') + '</p>';
}
function dealCard(d) {
  var c = d.clientId ? cl(d.clientId) : null;
  return '<button class="deal" draggable="true" data-act="open-deal" data-id="' + esc(d.id) + '"><b>' + esc(d.title) + '</b><span class="s">' + (c ? esc(c.name) : '') + '</span><div class="sum">' + fmt(d.amount) + '</div></button>';
}
function h2r(title, act, id) { return '<div class="h2r"><h2>' + title + '</h2><button class="ico" id="' + id + '" data-act="' + act + '" aria-label="' + esc(t(act === 'export-clients' ? 'export_clients' : 'export_deals')) + '">⬇</button></div>'; }
function vDeals() {
  var ds = dealsV();
  return h2r(t('tab_deals'), 'export-deals', 'exp-deals-top') + '<div class="board" id="board">' + STAGES.map(function (s) {
    var a = ds.filter(function (d) { return d.stage === s; });
    return '<div class="col" data-stage="' + s + '" id="col-' + s + '"><h4>' + t('st_' + s) + '<em>' + a.length + '</em></h4>' + a.map(dealCard).join('') + '</div>';
  }).join('') + '</div><div class="fab"><button class="btn" id="add-deal" data-act="add-deal">' + t('add_deal') + '</button></div>';
}
var q = '';
function clientMatches(c) { var s = q.trim().toLowerCase(); return !s || (c.name + ' ' + c.phone + ' ' + c.tg).toLowerCase().indexOf(s) >= 0; }
function clientList() {
  var a = clientsV().filter(clientMatches).sort(function (x, y) { return x.name.localeCompare(y.name); });
  return a.length ? a.map(function (c) {
    return '<button class="row" data-act="open-client" data-id="' + esc(c.id) + '"><span class="av">' + esc(c.name.charAt(0).toUpperCase()) + '</span><span class="grow"><div class="t">' + esc(c.name) + '</div><div class="s">' + esc(c.phone) + ' · ' + t('src_' + c.source) + '</div></span></button>';
  }).join('') : '<div class="empty">' + t('no_clients') + '</div>';
}
function vClients() {
  return h2r(t('tab_clients'), 'export-clients', 'exp-clients-top') + '<div class="search"><input id="client-search" type="search" placeholder="' + esc(t('search')) + '" value="' + esc(q) + '" autocomplete="off"></div><div id="client-list">' + clientList() + '</div><div class="fab"><button class="btn" id="add-client" data-act="add-client">' + t('add_client') + '</button></div>';
}
function vTasks() {
  var a = tasksV().slice().sort(function (x, y) { return ((x.done ? 1 : 0) - (y.done ? 1 : 0)) || (x.due - y.due); });
  return '<h2>' + t('tab_tasks') + '</h2><div id="task-list">' + (a.length ? a.map(taskRow).join('') : '<div class="empty">' + t('no_tasks') + '</div>') + '</div><div class="fab"><button class="btn" id="add-task" data-act="add-task">' + t('add_task') + '</button></div>';
}
function vReports() {
  var ds = dealsV(), tot = Math.max.apply(null, STAGES.map(function (s) { return sumOf(ds.filter(function (d) { return d.stage === s; })); }).concat([1]));
  var ms = boss() ? mgrs() : mgrs().filter(function (m) { return m.id === S.me; });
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

/* ---------- sheets / Telegram buttons ---------- */
var sheetBack = null, afterSave = null, pend = null;
function sheetOpen() { return !document.getElementById('sheet-bg').hidden; }
function updateBack() { try { if (TG && TG.BackButton) { if (sheetOpen() || S.tab !== 'home') TG.BackButton.show(); else TG.BackButton.hide(); } } catch (e) {} }
function setMB(on) {
  try {
    if (!useMB()) return;
    if (on) { TG.MainButton.setText(t('save')); if (TG.MainButton.setParams) TG.MainButton.setParams({ color: '#15803D', text_color: '#FFFFFF' }); TG.MainButton.show(); }
    else TG.MainButton.hide();
  } catch (e) {}
}
function sheet(html, back, mb) {
  sheetBack = back || null; afterSave = null;
  document.getElementById('sheet').innerHTML = html; document.getElementById('sheet-bg').hidden = false;
  setMB(!!mb); updateBack();
}
function closeSheet() {
  document.getElementById('sheet-bg').hidden = true; document.getElementById('sheet').innerHTML = '';
  sheetBack = null; afterSave = null; pend = null; setMB(false); updateBack();
}
function onBack() {
  if (sheetOpen()) { if (sheetBack) { var b = sheetBack; b(); } else closeSheet(); }
  else if (S.tab !== 'home') { S.tab = 'home'; render(); }
  updateBack();
}
function mbClick() { var f = document.getElementById('frm'); if (f && sheetOpen()) submit(f); }
function head(title, back) { return '<div class="head">' + (back ? '<button class="ico" id="sheet-back" data-act="sheet-back" aria-label="' + esc(t('back')) + '">←</button>' : '') + '<h2>' + esc(title) + '</h2><button class="ico" data-act="close-sheet" aria-label="' + esc(t('close')) + '">✕</button></div>'; }
function opts(arr, sel) { return arr.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === sel ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join(''); }
function clientOpts(sel) { return opts([['', t('no_client')]].concat(S.clients.filter(function (c) { return mine(c) || c.id === sel; }).map(function (c) { return [c.id, c.name]; })), sel); }
function addHist(cid, k, a) { if (cid) S.hist.push({ ts: Date.now(), cid: cid, k: k, a: a || [] }); }
function saveBtn() { return '<div class="btns' + (useMB() ? ' mbhide' : '') + '"><button class="btn block" id="f-save" type="submit">' + t('save') + '</button></div></form>'; }
function confirmDel(msg, yes, back) {
  pend = yes;
  sheet(head(t('confirm_t'), !!back) + '<p id="confirm-msg" class="cmsg">' + esc(msg) + '</p><div class="btns"><button class="btn danger" id="confirm-yes" data-act="confirm-yes">' + t('del') + '</button><button class="btn sec" id="confirm-no" data-act="confirm-no">' + t('cancel') + '</button></div>', back, false);
  pend = yes; sheetBack = back || null;
}

function formClient(c, back) {
  var e = c || {};
  sheet(head(t(c ? 'edit_client' : 'add_client'), !!back) + '<form id="frm" data-form="client" data-edit="' + esc(e.id || '') + '"><label class="f" for="f-name">' + t('name') + '</label><input id="f-name" required autocomplete="off" value="' + esc(e.name || '') + '">' +
    '<label class="f" for="f-phone">' + t('phone') + '</label><input id="f-phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+998 90 000 00 00" value="' + esc(e.phone || '') + '">' +
    '<label class="f" for="f-tg">' + t('tgname') + '</label><input id="f-tg" autocapitalize="off" autocomplete="off" value="' + esc(e.tg ? '@' + e.tg : '') + '">' +
    '<label class="f" for="f-source">' + t('source') + '</label><select id="f-source">' + opts(SOURCES.map(function (s) { return [s, t('src_' + s)]; }), e.source) + '</select>' +
    '<label class="f" for="f-notes">' + t('notes') + '</label><textarea id="f-notes" rows="2">' + esc(e.notes || '') + '</textarea>' + ownerField(e.owner) + saveBtn(), back, true);
  if (c) afterSave = function () { openClient(c.id); };
}
function formDeal(pre, d, back) {
  var e = d || {};
  sheet(head(t(d ? 'edit_deal' : 'add_deal'), !!back) + '<form id="frm" data-form="deal" data-edit="' + esc(e.id || '') + '"><label class="f" for="f-title">' + t('deal_title') + '</label><input id="f-title" required autocomplete="off" value="' + esc(e.title || '') + '">' +
    '<label class="f" for="f-client">' + t('client') + '</label><select id="f-client">' + clientOpts(d ? d.clientId : (pre || '')) + '</select>' +
    '<label class="f" for="f-amount">' + t('amount') + '</label><input id="f-amount" type="number" inputmode="numeric" min="0" step="1000" value="' + (e.amount || 0) + '">' +
    '<label class="f" for="f-stage">' + t('stage') + '</label><select id="f-stage">' + opts(STAGES.map(function (s) { return [s, t('st_' + s)]; }), e.stage) + '</select>' +
    '<label class="f" for="f-dnotes">' + t('notes') + '</label><textarea id="f-dnotes" rows="2">' + esc(e.notes || '') + '</textarea>' + ownerField(e.owner) + saveBtn(), back, true);
  if (d) afterSave = function () { openDeal(d.id); };
}
function formTask(pre, x, back, preTitle, dealId) {
  var e = x || {}, d = new Date(Date.now() + 3600e3); d.setMinutes(0);
  sheet(head(t(x ? 'edit_task' : 'add_task'), !!back) + '<form id="frm" data-form="task" data-edit="' + esc(e.id || '') + '" data-deal="' + esc(x ? x.dealId : (dealId || '')) + '"><label class="f" for="f-title">' + t('task_title') + '</label><input id="f-title" required autocomplete="off" value="' + esc(x ? x.title : (preTitle || '')) + '">' +
    '<label class="f" for="f-due">' + t('due') + '</label><input id="f-due" type="datetime-local" value="' + localDT(x ? new Date(x.due) : d) + '" required>' +
    '<label class="f" for="f-client">' + t('client') + '</label><select id="f-client">' + clientOpts(x ? x.clientId : (pre || '')) + '</select>' +
    '<label class="cb"><input type="checkbox" id="f-remind"' + (!x || x.remind ? ' checked' : '') + '> ' + t('remind') + '</label>' + ownerField(e.owner) + saveBtn(), back, true);
  if (!x && dealId) afterSave = function () { openDeal(dealId); };
}
function openDeal(id) {
  var d = dl(id); if (!d) return;
  var c = d.clientId ? cl(d.clientId) : null, nxt = STAGES[STAGES.indexOf(d.stage) + 1];
  var tg = c && c.tg ? c.tg.replace('@', '') : '';
  var ts = S.tasks.filter(function (x) { return x.dealId === id; }).sort(function (a, b) { return a.due - b.due; });
  var sh = (d.sh || []).slice();
  sheet(head(d.title) + '<div class="card"><div style="color:var(--muted);font-size:12.5px">' + t('client') + '</div>' +
    (c ? '<button class="lnk" id="deal-client" data-act="client-from-deal" data-id="' + esc(c.id) + '" data-deal="' + esc(d.id) + '">' + esc(c.name) + '</button>' : '<b>—</b>') +
    '<div style="font-size:20px;font-weight:800;color:var(--accent);margin-top:6px">' + fmt(d.amount) + '</div><div style="margin-top:4px;color:var(--muted);font-size:12.5px">' + esc(mg(d.owner)) + '</div>' +
    (d.notes ? '<p id="deal-notes" style="margin:8px 0 0;overflow-wrap:anywhere">' + esc(d.notes) + '</p>' : '') + '</div>' +
    '<h3>' + t('move') + '</h3><div class="stages">' + STAGES.map(function (s) { return '<button data-act="set-stage" data-id="' + esc(d.id) + '" data-stage="' + s + '" class="' + (s === d.stage ? 'on' : '') + '">' + t('st_' + s) + '</button>'; }).join('') + '</div>' +
    '<div class="btns">' + (nxt ? '<button class="btn" data-act="set-stage" data-id="' + esc(d.id) + '" data-stage="' + nxt + '" id="deal-next">' + t('next') + '</button>' : '') +
    (tg ? '<a class="btn sec" id="deal-tg" target="_blank" rel="noopener" href="https://t.me/' + esc(tg) + '">' + t('write_tg') + '</a>' : '') +
    '<button class="btn sec" id="deal-task" data-act="task-deal" data-id="' + esc(d.id) + '">' + t('add_task') + '</button>' +
    '<button class="btn sec" id="deal-edit" data-act="edit-deal" data-id="' + esc(d.id) + '">' + t('edit') + '</button>' +
    '<button class="btn danger" id="deal-del" data-act="ask-del-deal" data-id="' + esc(d.id) + '">' + t('del') + '</button></div>' +
    '<h3>' + t('deal_tasks') + '</h3><div id="deal-tasks" class="hist">' + (ts.length ? ts.map(function (x) { return '<div>' + (x.done ? '✓ ' : '') + esc(x.title) + '<small>' + showDT(x.due) + '</small></div>'; }).join('') : '<div>' + t('no_deal_tasks') + '</div>') + '</div>' +
    '<h3>' + t('deal_hist') + '</h3><div id="deal-hist" class="hist">' + sh.slice().reverse().map(function (e, i, a) { return '<div>' + (i === a.length - 1 ? t('created') + ': ' : '') + '<b>' + esc(t('st_' + e.st)) + '</b><small>' + showDT(e.ts) + '</small></div>'; }).join('') + '</div>');
}
function openClient(id, back) {
  var c = cl(id); if (!c) return;
  var ev = [];
  S.hist.forEach(function (h) { if (h.cid === id) ev.push({ ts: h.ts, text: t.apply(null, [h.k].concat(h.a.map(function (x) { return I[S.lang]['st_' + x] || x; }))) }); });
  S.deals.forEach(function (d) { if (d.clientId === id) ev.push({ ts: d.created, text: t('h_deal', d.title) + ' · ' + t('st_' + d.stage) + ' · ' + fmt(d.amount) }); });
  S.tasks.forEach(function (x) { if (x.clientId === id) ev.push({ ts: x.due, text: t('h_task', x.title) + (x.done ? ' ✓' : '') }); });
  ev.push({ ts: c.created, text: t('h_client') });
  ev.sort(function (a, b) { return b.ts - a.ts; });
  var tg = c.tg ? c.tg.replace('@', '') : '';
  sheet(head(c.name, !!back) + '<div class="card"><div>' + esc(c.phone || '—') + '</div><div style="color:var(--muted);font-size:12.5px">' + t('src_' + c.source) + (tg ? ' · @' + esc(tg) : '') + ' · ' + esc(mg(c.owner)) + '</div>' + (c.notes ? '<p style="margin:8px 0 0;overflow-wrap:anywhere">' + esc(c.notes) + '</p>' : '') + '</div>' +
    '<div class="btns">' + (tg ? '<a class="btn" id="client-tg" target="_blank" rel="noopener" href="https://t.me/' + esc(tg) + '">' + t('write_tg') + '</a>' : '') +
    (c.phone ? '<a class="btn sec" href="tel:' + esc(c.phone.replace(/[^+\d]/g, '')) + '">' + t('call_btn') + '</a>' : '') +
    '<button class="btn sec" data-act="deal-for" data-id="' + esc(c.id) + '">' + t('add_deal') + '</button><button class="btn sec" data-act="task-for" data-id="' + esc(c.id) + '">' + t('add_task') + '</button>' +
    '<button class="btn sec" id="client-edit" data-act="edit-client" data-id="' + esc(c.id) + '">' + t('edit') + '</button><button class="btn danger" id="client-del" data-act="ask-del-client" data-id="' + esc(c.id) + '">' + t('del') + '</button></div>' +
    '<h3>' + t('history') + '</h3><div class="hist">' + ev.map(function (e) { return '<div>' + esc(e.text) + '<small>' + showDT(e.ts) + '</small></div>'; }).join('') + '</div>', back);
}
function openLeads() {
  sheet(head(t('leads_t')) + '<div id="leads-list">' + (S.leads.length ? S.leads.map(function (l) {
    return '<div class="lead" data-lead="' + esc(l.id) + '"><div class="orow"><span class="badge b-' + esc(l.src) + '">' + t('ls_' + l.src) + '</span><small>' + showDT(l.ts) + '</small></div>' +
      '<b class="ln">' + esc(l.name) + '</b><div class="lm">' + esc(t(l.k + '_msg')) + '</div>' + (l.phone ? '<div class="s">' + esc(l.phone) + '</div>' : '') +
      '<button class="btn block" id="conv-' + esc(l.id) + '" data-act="convert" data-id="' + esc(l.id) + '">' + t('convert') + '</button></div>';
  }).join('') : '<div class="empty" id="leads-empty">' + t('leads_none') + '</div>') + '</div><p class="note">' + t('demo_note') + '</p>');
}
function openTeam() {
  sheet(head(t('team'), true) + '<div id="team-list">' + S.managers.map(function (m) {
    var n = S.deals.filter(function (d) { return d.owner === m.id; }).length;
    return '<div class="row" data-member="' + esc(m.id) + '"><span class="av">' + esc(m.name.charAt(0)) + '</span><span class="grow"><div class="t">' + esc(m.name) + '</div><div class="s">' + t('role_' + m.r) + (m.r === 'mgr' ? ' · ' + t('deals_n', n) : '') + '</div></span></div>';
  }).join('') + '</div><p class="note">' + t('team_note') + '</p>', openSettings);
}
function openAbout() {
  sheet(head(t('about_t')) + '<div class="card"><p id="about-txt" style="margin:0">' + t('about_txt') + '</p><p style="margin:10px 0 0">' + t('about_q') + ' <a href="https://t.me/savdex_admin" target="_blank" rel="noopener">@savdex_admin</a></p></div>');
}
function openSettings() {
  sheet(head(t('settings')) + '<h3>' + t('language') + '</h3><div class="seg"><button id="set-lang-uz" data-act="lang" data-v="uz" class="' + (S.lang === 'uz' ? 'on' : '') + '">O‘zbekcha</button><button id="set-lang-ru" data-act="lang" data-v="ru" class="' + (S.lang === 'ru' ? 'on' : '') + '">Русский</button></div>' +
    '<h3>' + t('role') + '</h3><div class="seg"><button id="set-role-boss" data-act="role" data-v="boss" class="' + (boss() ? 'on' : '') + '">' + t('role_boss') + '</button><button id="set-role-mgr" data-act="role" data-v="mgr" class="' + (!boss() ? 'on' : '') + '">' + t('role_mgr') + '</button></div>' +
    '<label class="f" for="set-me">' + t('me_picker') + '</label><select id="set-me">' + opts(mgrs().map(function (m) { return [m.id, m.name]; }), S.me) + '</select>' +
    '<div class="btns"><button class="btn sec block" id="btn-team" data-act="team">' + t('team_open') + '</button></div>' +
    '<h3>' + t('export_h') + '</h3><div class="btns"><button class="btn sec block" id="exp-clients" data-act="export-clients">' + t('export_clients') + '</button><button class="btn sec block" id="exp-deals" data-act="export-deals">' + t('export_deals') + '</button></div>' +
    '<div class="btns"><button class="btn danger block" id="btn-reset" data-act="reset">' + t('reset') + '</button></div><p class="note">' + t('demo_note') + '</p>');
}

/* ---------- CSV export (generated in browser) ---------- */
function csvCell(v) {
  var s = String(v == null ? '' : v);
  if (/^[=+\-@\t\r]/.test(s) && !/^\+?\d[\d\s()-]*$/.test(s)) s = "'" + s;
  return /[";\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
function csvText(rows) { return '\ufeff' + rows.map(function (r) { return r.map(csvCell).join(';'); }).join('\r\n') + '\r\n'; }
function dateOnly(ms) { return ms ? ymd(new Date(ms)) : ''; }
function csvFor(kind) {
  if (kind === 'clients') {
    return csvText([[t('name'), t('phone'), 'Telegram', t('source'), t('owner'), t('notes'), t('created')]].concat(clientsV().map(function (c) {
      return [c.name, c.phone, c.tg || '', t('src_' + c.source), mg(c.owner), c.notes, dateOnly(c.created)];
    })));
  }
  return csvText([[t('deal_title'), t('client'), t('amount'), t('stage'), t('owner'), t('created'), t('st_won'), t('notes')]].concat(dealsV().map(function (d) {
    var c = d.clientId ? cl(d.clientId) : null;
    return [d.title, c ? c.name : '', Math.round(d.amount || 0), t('st_' + d.stage), mg(d.owner), dateOnly(d.created), dateOnly(d.closed), d.notes];
  })));
}
function exportCsv(kind) {
  var text = csvFor(kind), name = 'savdex-crm-' + kind + '-' + ymd(new Date()) + '.csv';
  var u = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' })), a = document.createElement('a');
  a.href = u; a.download = name; a.style.display = 'none'; document.body.appendChild(a); a.click();
  setTimeout(function () { URL.revokeObjectURL(u); if (a.parentNode) a.parentNode.removeChild(a); }, 1500);
  hapt('light'); toast(esc(t('export_ok')) + ': ' + esc(name), 2500);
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
function moveStage(d, st) {
  d.stage = st; d.closed = st === 'won' ? Date.now() : 0;
  (d.sh = d.sh || []).push({ ts: Date.now(), st: st });
  addHist(d.clientId, 'h_stage', [d.title, st]); haptStage(st);
}
function setStage(id, st) { var d = dl(id); if (!d || d.stage === st) return; moveStage(d, st); render(); }
function convertLead(id) {
  var l = S.leads.filter(function (x) { return x.id === id; })[0]; if (!l) return;
  var o = boss() ? 'm1' : S.me, now = Date.now();
  var c = { id: newId('c'), name: l.name, phone: l.phone, tg: l.tg, source: l.src === 'bot' ? 'telegram' : l.src, notes: t(l.k + '_msg'), owner: o, created: now };
  var d = { id: newId('d'), title: t(l.k + '_deal') + ' (demo)', clientId: c.id, amount: 0, stage: 'new', owner: o, created: now, closed: 0, notes: '', sh: [{ ts: now, st: 'new' }] };
  S.clients.push(c); S.deals.push(d); addHist(c.id, 'h_client', []); addHist(c.id, 'h_deal', [d.title]);
  S.leads = S.leads.filter(function (x) { return x.id !== id; });
  try { if (TG && TG.HapticFeedback && TG.HapticFeedback.notificationOccurred) TG.HapticFeedback.notificationOccurred('success'); } catch (e) {}
  render(); openLeads(); toast(esc(t('converted')), 2500);
}
function act(a, el) {
  var id = el.getAttribute('data-id');
  switch (a) {
    case 'close-sheet': closeSheet(); break;
    case 'sheet-back': onBack(); break;
    case 'settings': openSettings(); break;
    case 'about': openAbout(); break;
    case 'role-toggle': S.role = boss() ? 'mgr' : 'boss'; render(); break;
    case 'role': S.role = el.getAttribute('data-v'); render(); openSettings(); break;
    case 'lang': S.lang = el.getAttribute('data-v'); render(); openSettings(); break;
    case 'team': openTeam(); break;
    case 'reset':
      confirmDel(t('reset_q'), function () {
        var keep = { lang: S.lang, role: S.role, me: S.me, onb: S.onb }; q = ''; S = null; S = seed();
        S.lang = keep.lang; S.role = keep.role; S.me = keep.me; S.onb = keep.onb; closeSheet(); render(); toast(esc(t('reset_ok')), 3000);
      }, openSettings);
      break;
    case 'add-client': formClient(); break;
    case 'add-deal': formDeal(); break;
    case 'add-task': formTask(); break;
    case 'deal-for': formDeal(id, null, function () { openClient(id); }); break;
    case 'task-for': formTask(id, null, function () { openClient(id); }); break;
    case 'task-deal': var dd = dl(id); if (dd) formTask(dd.clientId, null, function () { openDeal(id); }, dd.title, id); break;
    case 'edit-client': formClient(cl(id), function () { openClient(id); }); break;
    case 'edit-deal': formDeal('', dl(id), function () { openDeal(id); }); break;
    case 'edit-task': if (tk(id)) formTask('', tk(id)); break;
    case 'open-deal': openDeal(id); break;
    case 'open-client': openClient(id); break;
    case 'client-from-deal': var did = el.getAttribute('data-deal'); openClient(id, function () { openDeal(did); }); break;
    case 'set-stage': setStage(id, el.getAttribute('data-stage')); openDeal(id); break;
    case 'leads': openLeads(); break;
    case 'convert': convertLead(id); break;
    case 'onb-next': S.onb = S.onb >= 2 ? -1 : S.onb + 1; render(); break;
    case 'onb-close': S.onb = -1; render(); break;
    case 'export-clients': exportCsv('clients'); break;
    case 'export-deals': exportCsv('deals'); break;
    case 'ask-del-client': var c = cl(id); if (c) confirmDel(t('del_client_q', c.name), function () {
      S.clients = S.clients.filter(function (x) { return x.id !== id; });
      S.deals.forEach(function (x) { if (x.clientId === id) x.clientId = ''; }); S.tasks.forEach(function (x) { if (x.clientId === id) x.clientId = ''; });
      S.hist = S.hist.filter(function (h) { return h.cid !== id; }); closeSheet(); render(); toast(esc(t('deleted')), 1800);
    }, function () { openClient(id); }); break;
    case 'ask-del-deal': var d = dl(id); if (d) confirmDel(t('del_deal_q', d.title), function () {
      S.deals = S.deals.filter(function (x) { return x.id !== id; }); S.tasks.forEach(function (x) { if (x.dealId === id) x.dealId = ''; }); closeSheet(); render(); toast(esc(t('deleted')), 1800);
    }, function () { openDeal(id); }); break;
    case 'del-task': var k = tk(id); if (k) confirmDel(t('del_task_q', k.title), function () {
      S.tasks = S.tasks.filter(function (x) { return x.id !== id; }); closeSheet(); render(); toast(esc(t('deleted')), 1800);
    }, null); break;
    case 'confirm-yes': if (pend) { var f = pend; pend = null; f(); } break;
    case 'confirm-no': if (sheetBack) { var b = sheetBack; b(); } else closeSheet(); break;
    case 'toggle-task': S.tasks.forEach(function (x) { if (x.id === id) { x.done = !x.done; if (x.done) addHist(x.clientId, 'h_task', [x.title]); } }); hapt('light'); render(); break;
  }
}
function submit(form) {
  var kind = form.getAttribute('data-form'), eid = form.getAttribute('data-edit') || '', v = function (i) { var e = document.getElementById(i); return e ? e.value.trim() : ''; };
  var title = v(kind === 'client' ? 'f-name' : 'f-title');
  if (!title) { toast(esc(t('required')), 2500); return; }
  var o = ownerVal();
  if (kind === 'client') {
    var c = eid ? cl(eid) : null;
    if (c) { c.name = title; c.phone = v('f-phone'); c.tg = v('f-tg').replace(/^@/, ''); c.source = v('f-source'); c.notes = v('f-notes'); if (boss()) c.owner = o; }
    else { c = { id: newId('c'), name: title, phone: v('f-phone'), tg: v('f-tg').replace(/^@/, ''), source: v('f-source'), notes: v('f-notes'), owner: o, created: Date.now() }; S.clients.push(c); addHist(c.id, 'h_client', []); q = ''; }
  } else if (kind === 'deal') {
    var d = eid ? dl(eid) : null, am = Math.max(0, parseInt(v('f-amount'), 10) || 0);
    if (d) {
      d.title = title; d.clientId = v('f-client'); d.amount = am; d.notes = v('f-dnotes'); if (boss()) d.owner = o;
      if (v('f-stage') !== d.stage) moveStage(d, v('f-stage'));
    } else {
      d = { id: newId('d'), title: title, clientId: v('f-client'), amount: am, stage: v('f-stage'), owner: o, created: Date.now(), closed: 0, notes: v('f-dnotes'), sh: [] };
      if (d.stage === 'won') d.closed = Date.now();
      d.sh.push({ ts: d.created, st: d.stage }); S.deals.push(d); addHist(d.clientId, 'h_deal', [d.title]);
    }
  } else {
    var due = new Date(v('f-due')).getTime() || Date.now() + 3600e3, x = eid ? tk(eid) : null;
    if (x) { x.title = title; x.due = due; x.clientId = v('f-client'); x.remind = document.getElementById('f-remind').checked; x.notified = false; if (boss()) x.owner = o; }
    else S.tasks.push({ id: newId('t'), title: title, due: due, clientId: v('f-client'), dealId: form.getAttribute('data-deal') || '', owner: o, done: false, remind: document.getElementById('f-remind').checked, notified: false });
  }
  var fn = afterSave; hapt('medium'); closeSheet(); render(); if (fn) fn(); toast(esc(t('saved')), 1800); checkDue();
}

/* ---------- init ---------- */
function init() {
  S = load() || seed(); save();
  try {
    if (TG) {
      TG.ready(); TG.expand();
      if (TG.setHeaderColor) TG.setHeaderColor('#ffffff'); if (TG.setBackgroundColor) TG.setBackgroundColor('#ffffff');
      if (TG.BackButton) TG.BackButton.onClick(onBack);
      if (TG.MainButton) TG.MainButton.onClick(mbClick);
    }
  } catch (e) {}
  document.addEventListener('click', function (e) {
    var tab = e.target.closest('[data-tab]');
    if (tab) { S.tab = tab.getAttribute('data-tab'); hapt('light'); render(); document.getElementById('view').scrollTop = 0; return; }
    var a = e.target.closest('[data-act]'); if (a) { if (a.tagName === 'A') e.preventDefault(); act(a.getAttribute('data-act'), a); return; }
    if (e.target.id === 'sheet-bg') closeSheet();
  });
  document.addEventListener('submit', function (e) { e.preventDefault(); submit(e.target); });
  document.addEventListener('input', function (e) {
    if (e.target.id === 'client-search') { q = e.target.value; document.getElementById('client-list').innerHTML = clientList(); }
  });
  document.addEventListener('change', function (e) {
    if (e.target.id === 'set-me') { S.me = e.target.value; render(); openSettings(); }
  });
  /* desktop drag & drop between kanban columns */
  document.addEventListener('dragstart', function (e) { var c = e.target.closest && e.target.closest('[data-act="open-deal"]'); if (c) e.dataTransfer.setData('text/plain', c.getAttribute('data-id')); });
  document.addEventListener('dragover', function (e) { if (e.target.closest && e.target.closest('.col')) e.preventDefault(); });
  document.addEventListener('drop', function (e) { var c = e.target.closest && e.target.closest('.col'); if (c) { e.preventDefault(); var id = e.dataTransfer.getData('text/plain'); if (id) setStage(id, c.getAttribute('data-stage')); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sheetOpen()) closeSheet(); });
  render(); checkDue();
  setInterval(checkDue, 5000);
  window.CRM = { state: function () { return S; }, checkDue: checkDue, csv: csvFor };
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
