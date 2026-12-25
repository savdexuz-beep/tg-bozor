// Yordamchi / Помощник — поиск товаров сразу по всем базарам TG-Bozor (v0, без платного ИИ: правила + словарь).
// Только чтение: те же вызовы bozor-api action=catalog, что делает основной сайт. Секретов нет.
(function () {
  'use strict';
  const API = 'https://bozor.198-163-199-119.sslip.io/functions/v1/bozor-api';
  const KEY = 'tgbozor_app_v1'; // язык общий с основным сайтом
  const W = window.Telegram && window.Telegram.WebApp;
  const tg = W && W.initData ? W : null;

  // ---------- рынки ----------
  const MARKETS = {
    tgbozor: { bot: 'tgbozor_uz_bot', uz: 'TG-Bozor', ru: 'TG-Bozor', e: '🛍️', url: '../' },
    mebel: { bot: 'tg_mebel_bot', uz: 'Mebel', ru: 'Мебель', e: '🛋️', url: '../mebel/' },
    dizayn: { bot: 'dizaynbozor_bot', uz: 'Dizayn', ru: 'Дизайн', e: '🎨', url: '../dizayn/' },
    texnika: { bot: 'texnikabozoruz_bot', uz: 'Texnika', ru: 'Техника', e: '📱', url: '../texnika/' },
    material: { bot: 'materialbozor_bot', uz: 'Material', ru: 'Стройматериалы', e: '🧱', url: '../material/' },
    it: { bot: 'itbozor_bot', uz: 'IT', ru: 'IT', e: '💻', url: '../it/' },
    chegirma: { bot: 'chegirmabozor_bot', uz: 'Chegirma', ru: 'Скидки', e: '🏷️', url: '../chegirma/' },
  };
  const ALL = Object.keys(MARKETS);

  // ---------- нормализация (латиница без апострофов; кириллица -> латиница) ----------
  const CYR = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'j', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'x', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sh', ъ: '', ы: 'i', ь: '', э: 'e', ю: 'yu', я: 'ya', ў: 'o', қ: 'q', ғ: 'g', ҳ: 'h' };
  const norm = (s) => String(s == null ? '' : s).toLowerCase().replace(/[‘’ʻʼ'`´]/g, '').replace(/ö/g, 'o').replace(/ğ/g, 'g').replace(/ş/g, 'sh').replace(/ç/g, 'ch')
    .replace(/[а-яёўқғҳ]/g, (c) => CYR[c] != null ? CYR[c] : c).replace(/[^a-z0-9 \-–—.,]+/g, ' ').replace(/\s+/g, ' ').trim();
  const words = (s) => norm(s).replace(/[.,\-–—]+/g, ' ').split(' ').filter(Boolean);

  // ---------- словарь: группа синонимов (UZ|RU|EN) -> рынки; g = «общее слово рынка», по нему только выбираем рынок ----------
  // [слова через |, рынки через пробел или '', generic]
  const DICT = [
    // mebel
    ['divan|диван|sofa|софа|burchak divan', 'mebel'], ['kreslo|кресло', 'mebel'], ['shkaf|шкаф|javon|shkaf-kupe|шкаф-купе', 'mebel'], ['stol|стол|stolik|столик', 'mebel'],
    ['stul|стул|stulya|стулья', 'mebel'], ['krovat|кровать|karavot|yotoq|yotoqxona|спальня', 'mebel'], ['matras|матрас|матрац', 'mebel'], ['oshxona|кухня|kuxnya|oshxona mebeli', 'mebel'],
    ['tumba|тумба|komod|комод', 'mebel'], ['stenka|стенка|gostinaya|гостиная|mehmonxona', 'mebel'], ['polka|полка|stellaj|стеллаж', 'mebel'], ['prixojaya|прихожая|koridor', 'mebel'],
    ['garnitur|гарнитур', 'mebel'], ['mebel|мебель|mebellar', 'mebel', 1], ['furnitura|фурнитура', 'mebel'], ['ldsp|лдсп|dsp|мдф|mdf', 'mebel'],
    // texnika
    ['noutbuk|ноутбук|laptop|notebook|лэптоп', 'texnika'], ['telefon|телефон|smartfon|смартфон|iphone|айфон|samsung|самсунг|xiaomi|ксиоми', 'texnika'], ['planshet|планшет|ipad|айпад', 'texnika'],
    ['kompyuter|компьютер|pc|пк|sistemnik', 'texnika'], ['monitor|монитор', 'texnika'], ['televizor|телевизор|tv|тв', 'texnika'], ['konditsioner|кондиционер|kondisioner|split|сплит', 'texnika'],
    ['xolodilnik|холодильник|muzlatgich', 'texnika'], ['stiralnaya|стиральная|стиралка|kirmashina|kir yuvish', 'texnika'], ['changyutgich|пылесос|pylesos', 'texnika'],
    ['mikroto‘lqinli|микроволновка|mikrovolnovka|mikrovolnovaya', 'texnika'], ['printer|принтер', 'texnika'], ['kamera|камера|fotoapparat', 'texnika'], ['quloqchin|наушники|naushnik|airpods', 'texnika'],
    ['gaz plita|газовая плита|plita gaz|duxovka|духовка', 'texnika'], ['texnika|техника|elektronika|электроника', 'texnika', 1],
    // material
    ['kafel|кафель|plitka|плитка|keramika|керамика|keramogranit', 'material'], ['sement|цемент|tsement', 'material'], ['gipsokarton|гипсокартон|gipskarton|gkl|гкл', 'material'],
    ['g‘isht|кирпич|kirpich|gisht', 'material'], ['armatura|арматура', 'material'], ['boyoq|краска|kraska', 'material'], ['laminat|ламинат|parket|паркет|linoleum|линолеум', 'material'],
    ['oboy|обои|oboi', 'material'], ['santexnika|сантехника|unitaz|унитаз|vanna|ванна|smesitel|смеситель|kran|кран|dush', 'material'], ['truba|труба|polipropilen', 'material'],
    ['kabel|кабель|rozetka|розетка|elektr|электрика', 'material'], ['shifer|шифер|metallocherepitsa|металлочерепица|krovlya|кровля|tom yopish', 'material'],
    ['qum|песок|pesok|shag‘al|щебень|sheben', 'material'], ['penoplast|пенопласт|uteplitel|утеплитель', 'material'], ['eshik|дверь|dver|deraza|окно|okno', 'material'],
    ['shpaklyovka|шпаклевка|shpatlevka|kley|клей|gruntovka', 'material'], ['drel|дрель|perforator|перфоратор|shurupovert|asbob|инструмент|instrument', 'material'], ['material|материал|qurilish|строительный|remont|ремонт|ta‘mir', 'material', 1],
    // dizayn
    ['logo|лого|логотип|logotip', 'dizayn'], ['brend|бренд|brending|брендинг', 'dizayn'], ['interyer|интерьер|interer', 'dizayn'], ['eksteryer|экстерьер', 'dizayn'], ['vizualizatsiya|визуализация|render|рендер|3d', 'dizayn'],
    ['banner|баннер|vizitka|визитка|vizitki', 'dizayn'], ['qadoq|упаковка|upakovka', 'dizayn'], ['poligrafiya|полиграфия|pechat|печать|bosma', 'dizayn'], ['maket|макет', 'dizayn'],
    ['illyustratsiya|иллюстрация', 'dizayn'], ['grafik|график|figma|фигма|ui|ux', 'dizayn'], ['dizayn|дизайн|dizayner|дизайнер', 'dizayn it', 1],
    // it
    ['sayt|сайт|website|veb|veb-sayt|landing|лендинг|internet-magazin|интернет-магазин', 'it'], ['bot|бот|telegram-bot|chatbot', 'it'], ['dasturchi|программист|dasturlash|разработчик|developer|razrabotchik', 'it'],
    ['ilova|приложение|prilojenie|mobil|мобильное', 'it'], ['crm|срм|erp|1c|1с|avtomatlashtirish|автоматизация', 'it'], ['hosting|хостинг|domen|домен', 'it'],
    ['smm|смм|targetolog|таргетолог|target|таргет', 'it dizayn'], ['server|сервер|tarmoq|сеть|wifi|вайфай', 'it'], ['it|айти|ай-ти|kompyuter ustasi|системный администратор|sisadmin', 'it', 1],
    // chegirma
    ['chegirma|скидка|скидки|aksiya|акция|akciya|promokod|промокод|sale|распродажа|rasprodaja', 'chegirma', 1],
    // общий TG-Bozor
    ['kiyim|одежда|ko‘ylak|платье|plate|рубашка|kurtka|куртка|shim|брюки|djinsi|джинсы|palto|пальто', 'tgbozor'], ['krossovka|кроссовки|poyabzal|обувь|tufli|туфли|botinka|ботинки', 'tgbozor'],
    ['sumka|сумка|ryukzak|рюкзак', 'tgbozor'], ['kosmetika|косметика|parfyum|духи|krem|крем', 'tgbozor'], ['oyinchoq|игрушка|igrushka|bolalar kiyimi|детский', 'tgbozor'],
    ['asal|мед|мёд|yong‘oq|орехи|quruq meva|сухофрукты|oziq-ovqat|продукты', 'tgbozor'], ['avto|авто|mashina|машина|moshina|shina|шины|akkumulyator|аккумулятор', 'tgbozor'],
    ['kitob|книга|sport|спорт|velosiped|велосипед', 'tgbozor'],
    // работа и услуги — во всех базарах
    ['ish|работа|vakansiya|вакансия|ish o‘rni|usta|мастер|xizmat|услуга|uslugi', '', 1],
  ];
  const G = DICT.map((d, i) => ({ id: i, terms: d[0].split('|').map(norm).filter(Boolean), markets: d[1] ? d[1].split(' ') : [], generic: !!d[2] }));
  const STOP = new Set(('kerak nujen nujna nujno nuzhen nuzhno izlayapman izlayman qidiryapman qidiraman sotib olmoqchiman olmoqchi olaman xohlayman hochu xochu kupit ishchu poiskat naiti ' +
    'narxi narx narxda narxlarda cena tsena tseni stoimost sum som so‘m summa ichida ' + 'va i v na po dlya dlia za s so u ' + 'bor bormi bormi? iltimos pojaluysta pomogite yordam bering menga mne mozhno xohlardim ' +
    'ta dona shtuk sht ot do dan gacha gach tagacha dagi da ga ni ning bilan haqida hududida goroda gorode shaxrida shahrida shaxar shahar gorod').split(' ').map(norm).filter(Boolean));
  const CHEAP = new Set(['arzon', 'arzonroq', 'deshevo', 'deshevyj', 'deshevyy', 'deshevle', 'deshevaya', 'deshevye', 'byudjetnyy', 'budjet', 'kam', 'econom', 'ekonom']);
  const MAXW = ['gacha', 'gach', 'tagacha', 'do', 'ichida', 'arzonroq', 'deshevle', 'deshevl', 'maks', 'max', 'pastroq'];
  const MINW = ['dan', 'ot', 'ortiq', 'boshlab', 'dorozhe', 'doroje', 'qimmatroq', 'yuqori', 'minimum', 'min'];

  // ---------- города ----------
  const CITY = [['Toshkent', ['toshkent', 'tashkent']], ['Samarqand', ['samarqand', 'samarkand']], ['Buxoro', ['buxoro', 'buxara', 'bukhara', 'bukhoro']], ['Namangan', ['namangan']],
    ['Andijon', ['andijon', 'andijan']], ['Farg‘ona', ['fargona', 'fergana', 'qoqon', 'kokand', 'margilon', 'margilan']], ['Nukus', ['nukus']], ['Qarshi', ['qarshi', 'karshi']], ['Termiz', ['termiz', 'termez']],
    ['Jizzax', ['jizzax', 'djizak', 'dzhizak', 'jizak']], ['Guliston', ['guliston', 'gulistan']], ['Navoiy', ['navoiy', 'navoi']], ['Urganch', ['urganch', 'urgench']], ['Xiva', ['xiva']]];
  const NATIONAL = norm('Butun O‘zbekiston');
  const cityMatch = (q, shopCity) => {
    const c = norm(shopCity);
    if (!c || c === NATIONAL || c.startsWith('butun')) return 0.5; // вся страна: подходит, но слабее
    const stems = (CITY.find((x) => x[0] === q.city) || [q.city, [norm(q.city)]])[1];
    if (q.cityObl) return c === 'toshkent viloyati' ? 1 : 0;
    return stems.some((s) => c.startsWith(s)) ? 1 : 0;
  };

  // ---------- разбор запроса ----------
  const UNITS = [[/^(mlrd|milliard|миллиард)/, 1e9], [/^(mln|million|millon|milyon|mil\b)/, 1e6], [/^(ming|tis|tys|mingta)/, 1e3], [/^k$/, 1e3]];
  const unitOf = (u) => { if (!u) return 0; for (const x of UNITS) if (x[0].test(u)) return x[1]; return 0; };
  const fmtN = (n) => String(Math.round(n * 100) / 100).replace('.', ',');
  const cpl = (a, b) => { let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++; return i; }; // общий префикс (русские окончания)
  function parse(raw) {
    let n = norm(raw);
    const q = { raw: String(raw || ''), keywords: [], groups: [], markets: [], any: true, max: 0, min: 0, city: '', cityObl: false, cheap: false };
    // 1 500 000 -> 1500000
    for (let i = 0; i < 4; i++) n = n.replace(/(\d) (?=\d{3}(?!\d))/g, '$1');
    n = n.replace(/\b\d{1,3}(?:[.,]\d{3}){2,}(?!\d)/g, (x) => x.replace(/[.,]/g, '')); // 1.234.567 / 1,234,567 -> 1234567
    const re = /(\d+(?:[.,]\d+)?)\s*(mlrd\w*|mln\w*|million\w*|millon\w*|milyon\w*|ming\w*|tis\w*|tys\w*|k\b)?/g, ms = [];
    let m;
    while ((m = re.exec(n))) ms.push({ s: m.index, e: m.index + m[0].length, v: parseFloat(m[1].replace(',', '.')), u: unitOf(m[2]), has: !!m[2], raw: m[0] });
    const used = [], prices = [];
    const wordAfter = (e) => n.slice(e).trim().split(' ');
    const wordBefore = (s) => n.slice(0, s).trim().split(' ').pop();
    for (let i = 0; i < ms.length; i++) {
      if (used[i]) continue;
      const a = ms[i], b = ms[i + 1];
      if (b && !used[i + 1]) {
        const between = n.slice(a.e, b.s).trim();
        const prev = wordBefore(a.s), nxt = wordAfter(b.e)[0];
        if (/^(-|dan|do|to|dan do|dan-|ot do|-dan)$/.test(between) && (between === '-' || prev === 'ot' || between === 'do' || between === 'dan' || MAXW.includes(nxt))) {
          const u = a.has ? a.u : b.u, u2 = b.has ? b.u : a.u;
          if ((u || a.v >= 1000) && (u2 || b.v >= 1000)) { prices.push({ lo: a.v * (u || 1), hi: b.v * (u2 || 1), s: a.s, e: b.e + (MAXW.includes(nxt) ? 1 + nxt.length : 0) }); used[i] = used[i + 1] = true; continue; }
        }
      }
      const val = a.v * (a.u || 1);
      if (!a.has && a.v < 1000) continue; // «15 pro», «3 xonali» — не цена
      if (!a.has && a.v >= 1000 && a.v < 2100 && !(MAXW.concat(MINW).includes(wordAfter(a.e)[0]) || MAXW.concat(MINW).includes(wordBefore(a.s)))) continue; // год
      const nx = wordAfter(a.e), after = nx[0], pv = wordBefore(a.s);
      let dir = 'max', cut = a.e;
      if (after === 'dan' && ['arzon', 'kam', 'past', 'pastroq', 'arzonroq'].includes(nx[1])) { dir = 'max'; cut = n.indexOf(nx[1], a.e) + nx[1].length; }
      else if (MAXW.includes(after) || after === 'dan' && false) { dir = 'max'; cut = n.indexOf(after, a.e) + after.length; }
      else if (MINW.includes(after)) { dir = 'min'; cut = n.indexOf(after, a.e) + after.length; if (nx[1] && ['ortiq', 'yuqori', 'qimmat', 'qimmatroq', 'boshlab'].includes(nx[1])) cut = n.indexOf(nx[1], cut) + nx[1].length; }
      else if (['ot', 'dorozhe', 'doroje', 'qimmatroq'].includes(pv)) dir = 'min';
      else if (['do', 'deshevle', 'deshevl', 'arzonroq', 'maks', 'max'].includes(pv)) dir = 'max';
      prices.push(dir === 'max' ? { hi: val, s: a.s, e: cut } : { lo: val, s: a.s, e: cut });
    }
    prices.forEach((p) => { if (p.hi && (!q.max || p.hi < q.max)) q.max = Math.round(p.hi); if (p.lo && p.lo > q.min) q.min = Math.round(p.lo); });
    if (q.min && q.max && q.min > q.max) { const t = q.min; q.min = q.max; q.max = t; }
    // вырезаем цены из строки (с конца, чтобы индексы не плыли), остаток — слова
    let rest = n;
    prices.sort((x, y) => y.s - x.s).forEach((p) => { // текст до слова-направления «ot» тоже убираем
      let s = p.s; const pre = rest.slice(0, s).trimEnd(); const pw = pre.split(' ').pop();
      if (['ot', 'do', 'dorozhe', 'doroje', 'deshevle', 'maks', 'max'].includes(pw)) s = pre.length - pw.length;
      rest = rest.slice(0, s) + ' ' + rest.slice(p.e);
    });
    const toks = rest.replace(/[.,\-–—]+/g, ' ').split(' ').filter(Boolean);
    // город
    const kept = [];
    toks.forEach((t) => {
      const c = CITY.find((x) => x[1].some((s) => t.startsWith(s) && t.length <= s.length + 5));
      if (c && !q.city) { q.city = c[0]; return; }
      if (c) return;
      if (/^(viloyat|oblast|obl|viloyati|viloyatida|oblasti)/.test(t)) { q.cityObl = true; return; }
      kept.push(t);
    });
    if (!q.city) q.cityObl = false;
    // слова: словарь, дешёвое, стоп-слова, остальное — ключевые слова
    const seen = new Set(), kwSet = new Set(); // двух-словные фразы словаря ищем по склейке соседних токенов
    for (let i = 0; i < kept.length; i++) {
      const t = kept[i], two = i + 1 < kept.length ? t + ' ' + kept[i + 1] : '';
      if (CHEAP.has(t)) { q.cheap = true; continue; }
      let g = two && G.find((x) => x.terms.includes(two));
      if (g) i++;
      else g = G.find((x) => x.terms.some((tm) => tm === t || (tm.length >= 3 && t.length > tm.length && t.startsWith(tm) && t.length - tm.length <= 5 && !tm.includes(' ') || tm.length >= 5 && !tm.includes(' ') && cpl(t, tm) >= Math.max(5, tm.length - 3) && Math.abs(t.length - tm.length) <= 4)));
      if (g) { if (!seen.has(g.id)) { seen.add(g.id); q.groups.push({ id: g.id, label: g.terms[0], terms: g.terms, generic: g.generic, markets: g.markets }); } continue; }
      if (STOP.has(t) || t.length < 2 && !/\d/.test(t)) continue;
      if (!kwSet.has(t)) { kwSet.add(t); q.keywords.push(t); }
    }
    const mk = new Set(); q.groups.forEach((g) => g.markets.forEach((x) => mk.add(x)));
    q.markets = [...mk]; q.any = !q.markets.length;
    return q;
  }
  const marketsOf = (q) => (q.any ? ALL : q.markets);

  // ---------- нормализация записи каталога ----------
  const isUrl = (u) => typeof u === 'string' && /^(https:\/\/|\.{1,2}\/|\/(?!\/))[^\s"'<>]+$/i.test(u);
  function mapProduct(p, shops, market) {
    if (!p || p.id == null) return null;
    if (p.status && p.status !== 'ok') return null;
    if (p.expires_at && Date.parse(p.expires_at) < Date.now()) return null;
    const price = Number(p.price) || 0, old = Number(p.old_price) || 0;
    if (market === 'chegirma' && !(p.kind === 'deal' && old > price && price > 0)) return null;
    const sh = shops.get(p.shop) || {}, ph = Array.isArray(p.photos) ? p.photos.find(isUrl) : '';
    const o = { id: String(p.id), market, uz: String(p.title_uz || p.title_ru || ''), ru: String(p.title_ru || p.title_uz || ''), descr: String(p.descr || ''), price, old, cat: String(p.cat || ''),
      photo: ph || '', hasPhoto: !!ph || Number(p.photos_n) > 0, shop: String(sh.name || ''), city: String(sh.city || ''), contact: String(sh.contact || ''), created: Date.parse(p.created_at) || 0 };
    o._t = norm(o.uz + ' ' + o.ru); o._o = norm(o.descr + ' ' + o.cat + ' ' + o.shop);
    o._tw = o._t.split(' '); o._ow = o._o.split(' ');
    return o;
  }
  // слово запроса (term) совпало со словом текста
  const wordHit = (ws, term) => {
    if (!term) return false;
    if (term.includes(' ')) return false;
    if (term.length <= 3) return ws.some((w) => w === term || (w.startsWith(term) && /^\d/.test(w.slice(term.length)))); // «tv», «pc», «ui»
    const stem = term.length >= 6 ? term.slice(0, term.length - 2) : term;
    return ws.some((w) => w.startsWith(stem) || (w.length >= 4 && term.startsWith(w) && term.length - w.length <= 3));
  };
  const phraseHit = (txt, term) => term.includes(' ') && (' ' + txt + ' ').includes(' ' + term + ' ');
  function score(q, p) {
    const need = [];
    q.groups.filter((g) => !g.generic).forEach((g) => need.push(g.terms));
    q.keywords.forEach((k) => need.push([k]));
    let hit = 0, s = 0;
    need.forEach((terms) => {
      const inT = terms.some((t) => wordHit(p._tw, t) || phraseHit(p._t, t)), inO = !inT && terms.some((t) => wordHit(p._ow, t) || phraseHit(p._o, t));
      if (inT) { hit++; s += 10; } else if (inO) { hit++; s += 4; }
    });
    const must = need.length <= 2 ? need.length : need.length - 1;
    if (hit < must) return -1;
    if (q.max && p.price > 0 && p.price > q.max) return -1;
    if (q.min && p.price > 0 && p.price < q.min) return -1;
    if (q.max || q.min) s += p.price > 0 ? 3 + (q.max ? 2 * Math.min(1, p.price / q.max) : 0) : -1; // цена «kelishiladi» — слабее
    if (q.city) { const c = cityMatch(q, p.city); if (!c) return -1; s += 3 * c; }
    if (p.hasPhoto) s += 2;
    if (q.cheap && p.price > 0) s += 4 * (1 - Math.min(1, p.price / (q.max || Math.max(p.price, 1e7))));
    if (!q.any && q.markets.includes(p.market)) s += 2;
    return s;
  }
  function search(q, products) {
    const out = [];
    products.forEach((p) => { if (marketsOf(q).includes(p.market)) { const s = score(q, p); if (s >= 0) out.push({ p, s }); } });
    out.sort((a, b) => b.s - a.s || (q.cheap ? (a.p.price || 9e15) - (b.p.price || 9e15) : 0) || b.p.created - a.p.created || (a.p.id < b.p.id ? -1 : 1));
    return out.map((x) => x.p);
  }

  // ---------- сеть: каталоги рынков параллельно, с кэшем на время жизни страницы ----------
  const CACHE = {}; // market -> { at, list } | { err }
  async function loadMarket(id, ms) {
    const c = CACHE[id];
    if (c && c.list && Date.now() - c.at < 300000) return c.list;
    const ac = window.AbortController ? new AbortController() : null, tm = setTimeout(() => ac && ac.abort(), ms || 15000);
    try {
      const body = id === 'tgbozor' ? { action: 'catalog' } : { action: 'catalog', market: id };
      const r = await fetch(API, { method: 'POST', headers: { 'content-type': 'application/json', 'x-init-data': tg ? tg.initData : '' }, body: JSON.stringify(body), signal: ac ? ac.signal : undefined });
      const j = await r.json().catch(() => null);
      if (!r.ok || !j || !Array.isArray(j.products) || !Array.isArray(j.shops)) throw new Error('bad');
      if (id !== 'tgbozor' && (j.market === undefined || j.ready === false)) { CACHE[id] = { at: Date.now(), list: [], off: true }; return []; } // старый сервер/рынок не готов: не подмешиваем чужое
      const shops = new Map(j.shops.filter((s) => s && s.id != null).map((s) => [s.id, s]));
      const list = j.products.map((p) => mapProduct(p, shops, id)).filter(Boolean);
      CACHE[id] = { at: Date.now(), list };
      return list;
    } catch (e) { CACHE[id] = { err: true, at: Date.now() }; return []; } finally { clearTimeout(tm); }
  }
  const failed = (ids) => ids.filter((i) => CACHE[i] && CACHE[i].err);
  async function ensure(ids) { await Promise.all(ids.map((i) => loadMarket(i))); }
  const pool = () => { const seen = new Set(), out = []; ALL.forEach((m) => { const c = CACHE[m]; if (c && c.list) c.list.forEach((p) => { const k = p.market + ':' + p.id; if (!seen.has(k)) { seen.add(k); out.push(p); } }); }); return out; };

  // ---------- тексты ----------
  const T = {
    uz: {
      title: 'Yordamchi', sub: 'Barcha bozorlar bo‘yicha qidiruv', hello: 'Salom! Nima qidiryapsiz? Yozing: mahsulot, narx va shahar — barcha bozorlardan topib beraman.',
      ph: 'Masalan: divan 3 mln gacha Toshkent', send: 'Qidirish', ex: 'Misollar', back: 'Orqaga', lang: 'Til',
      u: 'Tushundim', from: 'dan', upto: 'gacha', any: 'Barcha bozorlardan', cheap: 'Arzonlari', city: 'Shahar', kw: 'So‘z', mkt: 'Bozor',
      mOne: '{m} bozoridan', mMany: '{m} bozorlaridan', found: '{n} ta natija', foundMore: '{n} ta natija (eng yaxshi {k} tasi)', loading: 'Bozorlardan qidiryapman…',
      view: 'Ko‘rish', write: 'Sotuvchiga yozish', negot: 'kelishiladi', sum: 'so‘m', more: 'Yana ko‘rsatish', rm: 'Olib tashlash', setP: 'Narxni o‘zgartirish',
      priceMln: 'mln so‘mgacha', apply: 'Saqlash', empty: 'Afsuski, aniq mos tovar topilmadi.', near: 'Yaqin variantlar', nearCity: '{c} bo‘lmasa ({n} ta)', nearPrice: 'Narx {p} gacha ({n} ta)',
      nearAll: 'Barcha bozorlardan qidirish', nearAllN: 'Barcha bozorlardan ({n} ta)', nearNoCity: 'Shaharsiz', nearNoPrice: 'Narx chegarasisiz ({n} ta)', req: 'Talab qoldirish', reqS: 'Sotuvchilar o‘zlari yozadi — bozorni oching: Profil → e’lon qo‘shish',
      partial: 'Ba’zi bozorlar javob bermadi: {m}. Natijalar to‘liq bo‘lmasligi mumkin.', retry: 'Qayta urinish', allFail: 'Bozorlar hozir javob bermayapti. Internetni tekshirib, qayta urinib ko‘ring.',
      noUnder: 'Tushunmadim — so‘zlarni boshqacha yozib ko‘ring.', sold: 'Eski narx',
    },
    ru: {
      title: 'Помощник', sub: 'Поиск по всем базарам', hello: 'Здравствуйте! Что ищете? Напишите товар, цену и город — найду по всем базарам.',
      ph: 'Например: нужен ноутбук до 5 млн', send: 'Искать', ex: 'Примеры', back: 'Назад', lang: 'Язык',
      u: 'Понял', from: 'от', upto: 'до', any: 'Все базары', cheap: 'Подешевле', city: 'Город', kw: 'Слово', mkt: 'Базар',
      mOne: 'в базаре «{m}»', mMany: 'в базарах: {m}', found: 'Найдено: {n}', foundMore: 'Найдено: {n} (лучшие {k})', loading: 'Ищу по базарам…',
      view: 'Смотреть', write: 'Написать продавцу', negot: 'договорная', sum: 'сум', more: 'Показать ещё', rm: 'Убрать', setP: 'Изменить цену',
      priceMln: 'млн сум максимум', apply: 'Сохранить', empty: 'К сожалению, точных совпадений нет.', near: 'Ближайшие варианты', nearCity: 'Без города «{c}» ({n})', nearPrice: 'Цена до {p} ({n})',
      nearAll: 'Искать по всем базарам', nearAllN: 'По всем базарам ({n})', nearNoCity: 'Без города', nearNoPrice: 'Без лимита цены ({n})', req: 'Оставить заявку', reqS: 'Продавцы напишут сами — откройте базар: Профиль → добавить объявление',
      partial: 'Часть базаров не ответила: {m}. Результаты могут быть неполными.', retry: 'Повторить', allFail: 'Базары сейчас не отвечают. Проверьте интернет и повторите.',
      noUnder: 'Не понял запрос — попробуйте написать иначе.', sold: 'Старая цена',
    },
  };
  const EX = { uz: ['divan 3 mln gacha Toshkent', 'noutbuk 5 mln gacha', 'kafel arzon', 'sayt yasash 2 mln dan'], ru: ['нужен ноутбук до 5 млн', 'диван до 3 млн Ташкент', 'плитка подешевле', 'сайт от 2 млн'] };

  // ---------- состояние ----------
  let lang = 'ru';
  try { const s = JSON.parse(localStorage.getItem(KEY) || '{}'); if (s.lang === 'uz' || s.lang === 'ru') lang = s.lang; else if ((navigator.language || '').startsWith('uz')) lang = 'uz'; } catch (e) {}
  const tr = (k, o) => { let s = T[lang][k] || T.ru[k] || k; if (o) Object.keys(o).forEach((x) => { s = s.split('{' + x + '}').join(o[x]); }); return s; };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (n) => Number(n).toLocaleString('ru-RU').replace(/[\s\u00a0,]/g, ' ') + ' ' + tr('sum');
  const limit = (n, dir) => { const v = n >= 1e6 ? fmtN(n / 1e6) + (lang === 'uz' ? ' mln' : ' млн') : fmtN(n / 1e3) + (lang === 'uz' ? ' ming' : ' тыс'); return lang === 'uz' ? v + ' ' + (dir === 'max' ? tr('upto') : tr('from')) : (dir === 'max' ? tr('upto') : tr('from')) + ' ' + v; };
  const mName = (id) => MARKETS[id][lang];
  const msgs = []; // {role:'u', text} | {role:'b', q, list, shown, loading, fail, id}
  let seq = 0;
  const $ = (id) => document.getElementById(id);
  const root = $('yd');

  // ---------- ссылки ----------
  const deepLink = (p) => { const mk = MARKETS[p.market]; return p.market === 'chegirma' ? 'https://t.me/' + mk.bot + '?startapp=home' : 'https://t.me/' + mk.bot + '?startapp=p_' + encodeURIComponent(p.id); };
  const sellerLink = (c) => {
    const s = String(c || '').trim(); if (!s) return '';
    const u = /^(?:https?:\/\/)?t\.me\/([A-Za-z0-9_]{4,32})\/?$/.exec(s) || /^@([A-Za-z0-9_]{4,32})$/.exec(s);
    if (u) return 'https://t.me/' + u[1];
    const ph = s.replace(/[^\d+]/g, ''); if (/^\+?\d{9,15}$/.test(ph)) return 'tel:' + ph;
    return '';
  };
  const reqLink = (q) => { const m = marketsOf(q)[0] || 'tgbozor'; return 'https://t.me/' + MARKETS[m].bot + '?startapp=home'; };

  // город и придуманные нами имена продавцов — на языке страницы (как cityName и snm в app.js)
  const CITY_RU = { Toshkent: 'Ташкент', 'Toshkent viloyati': 'Ташкентская область', Samarqand: 'Самарканд', Buxoro: 'Бухара', Namangan: 'Наманган', Andijon: 'Андижан', 'Farg‘ona': 'Фергана', Nukus: 'Нукус', Qarshi: 'Карши', Termiz: 'Термез', Jizzax: 'Джизак', Guliston: 'Гулистан', Navoiy: 'Навои', Urganch: 'Ургенч', Xiva: 'Хива', 'Butun O‘zbekiston': 'Весь Узбекистан' };
  const cityName = (c) => (lang === 'ru' && CITY_RU[c]) || c;
  const AUTOSH = /^\s*(?:(?:mebel|texnika|material|dizayn|it)\s+)?(sotuvchi|usta|ish beruvchi|ijrochi|продавец|мастер|работодатель|исполнитель)(?:\s*#?\s*(\d+|@\w+))?\s*$/i;
  const snm = (n) => { const m = AUTOSH.exec(n || ''); if (!m) return n; const k = /^(ij|исп)/i.test(m[1]) ? ['Ijrochi', 'Исполнитель'] : /^(u|м)/i.test(m[1]) ? ['Usta', 'Мастер'] : /^(i|р)/i.test(m[1]) ? ['Ish beruvchi', 'Работодатель'] : ['Sotuvchi', 'Продавец']; return k[lang === 'ru' ? 1 : 0] + (m[2] ? ' ' + m[2] : ''); };

  // ---------- рендер ----------
  const chip = (cls, label, data, rm) => '<span class="ydchip ' + cls + '"><button type="button" class="ydc-l" ' + data + '>' + esc(label) + '</button>' + (rm ? '<button type="button" class="ydc-x" ' + rm + ' aria-label="' + esc(tr('rm') + ': ' + label) + '">×</button>' : '') + '</span>';
  function understood(q) {
    const ms = marketsOf(q), parts = [];
    if (q.any) parts.push(tr('any'));
    else parts.push(ms.length === 1 ? tr('mOne', { m: mName(ms[0]) }) : tr('mMany', { m: ms.map(mName).join(', ') }));
    if (q.min) parts.push(limit(q.min, 'min'));
    if (q.max) parts.push(limit(q.max, 'max'));
    if (q.city) parts.push(cityName(q.city) + (q.cityObl ? ' ' + (lang === 'uz' ? 'viloyati' : 'обл.') : ''));
    if (q.cheap) parts.push(tr('cheap').toLowerCase());
    const kw = q.groups.filter((g) => !g.generic).map((g) => g.label).concat(q.keywords);
    return { text: parts.join(', '), kw };
  }
  function chipsHtml(m) {
    const q = m.q, id = m.id, h = [];
    q.groups.filter((g) => !g.generic).forEach((g) => h.push(chip('kw', g.label, 'data-act="kw"', 'data-act="rmg" data-id="' + id + '" data-v="' + g.id + '"').replace('data-act="kw"', 'data-act="noop"')));
    q.keywords.forEach((k) => h.push(chip('kw', k, 'data-act="noop"', 'data-act="rmk" data-id="' + id + '" data-v="' + esc(k) + '"')));
    if (!q.any) marketsOf(q).forEach((x) => h.push(chip('mk', MARKETS[x].e + ' ' + mName(x), 'data-act="noop"', 'data-act="rmm" data-id="' + id + '" data-v="' + x + '"')));
    if (q.max) h.push(chip('pr', limit(q.max, 'max'), 'data-act="editp" data-id="' + id + '" data-v="max" aria-label="' + esc(tr('setP')) + '"', 'data-act="rmp" data-id="' + id + '" data-v="max"'));
    if (q.min) h.push(chip('pr', limit(q.min, 'min'), 'data-act="editp" data-id="' + id + '" data-v="min" aria-label="' + esc(tr('setP')) + '"', 'data-act="rmp" data-id="' + id + '" data-v="min"'));
    if (q.city) h.push(chip('ct', '📍 ' + cityName(q.city), 'data-act="noop"', 'data-act="rmc" data-id="' + id + '"'));
    if (q.cheap) h.push(chip('ch', tr('cheap'), 'data-act="noop"', 'data-act="rmch" data-id="' + id + '"'));
    return h.join('');
  }
  function card(p) {
    const link = deepLink(p), sl = sellerLink(p.contact), title = lang === 'uz' ? p.uz : p.ru;
    const mk = MARKETS[p.market];
    const pr = p.price > 0 ? '<b class="ydp">' + esc(money(p.price)) + '</b>' + (p.old > p.price ? ' <s class="ydo" title="' + esc(tr('sold')) + '">' + esc(money(p.old)) + '</s>' : '') : '<b class="ydp ydn">' + esc(tr('negot')) + '</b>';
    return '<article class="ydcard"><div class="ydpic">' + (p.photo ? '<img src="' + esc(p.photo) + '" width="96" height="96" loading="lazy" decoding="async" alt="">' : '<span aria-hidden="true">' + mk.e + '</span>') + '</div>' +
      '<div class="ydbody"><span class="ydbadge">' + esc(mk.e + ' ' + mk[lang]) + '</span><h3 class="ydt">' + esc(title) + '</h3><div>' + pr + '</div>' +
      '<div class="ydmeta">' + esc([cityName(p.city), snm(p.shop)].filter(Boolean).join(' · ')) + '</div>' +
      '<div class="ydacts"><a class="ydbtn" href="' + esc(link) + '" data-act="open" data-url="' + esc(link) + '" rel="noopener" target="_blank">' + esc(tr('view')) + '</a>' +
      (sl ? '<a class="ydbtn sec" href="' + esc(sl) + '" data-act="open" data-url="' + esc(sl) + '" rel="noopener" target="_blank">' + esc(tr('write')) + '</a>' : '') + '</div></div></article>';
  }
  function emptyHtml(m) {
    const q = m.q, h = ['<div class="ydempty"><b>' + esc(tr('empty')) + '</b><div class="ydnear"><div class="ydmeta">' + esc(tr('near')) + '</div>'];
    const pl = pool(), btn = (a, label) => '<button type="button" class="ydchip near" data-act="' + a + '" data-id="' + m.id + '">' + esc(label) + '</button>';
    const rel = (f) => { const c = JSON.parse(JSON.stringify(q)); f(c); return search(c, pl).length; };
    if (q.city) { const n = rel((c) => { c.city = ''; }); if (n) h.push(btn('rmc', tr('nearCity', { c: cityName(q.city), n }))); else h.push(btn('rmc', tr('nearNoCity'))); }
    if (q.max) { const hi = Math.ceil(q.max * 1.3 / 1e5) * 1e5, n = rel((c) => { c.max = hi; }); if (n) h.push(btn('raise', tr('nearPrice', { p: limit(hi, 'max').replace(tr('upto'), '').trim(), n }).replace(/\s+/g, ' '))); }
    if (q.max || q.min) { const n = rel((c) => { c.max = 0; c.min = 0; }); if (n) h.push(btn('rmpall', tr('nearNoPrice', { n }))); }
    if (!q.any) { const n = rel((c) => { c.any = true; }); h.push(btn('allm', pl.length && ALL.every((x) => CACHE[x] && CACHE[x].list) ? tr('nearAllN', { n }) : tr('nearAll'))); }
    h.push('</div><a class="ydbtn sec ydreq" href="' + esc(reqLink(q)) + '" data-act="open" data-url="' + esc(reqLink(q)) + '" target="_blank" rel="noopener">' + esc(tr('req')) + '</a><div class="ydmeta">' + esc(tr('reqS')) + '</div></div>');
    return h.join('');
  }
  function botHtml(m) {
    const q = m.q, u = understood(q);
    let body = '';
    if (m.loading) body = '<div class="ydload" role="status">' + esc(tr('loading')) + '</div>';
    else if (m.fail) body = '<div class="ydwarn">' + esc(tr('allFail')) + '</div><button type="button" class="ydbtn" data-act="retry" data-id="' + m.id + '">' + esc(tr('retry')) + '</button>';
    else {
      if (m.partial && m.partial.length) body += '<div class="ydwarn">' + esc(tr('partial', { m: m.partial.map((x) => mName(x)).join(', ') })) + '</div>';
      if (!m.list.length) body += emptyHtml(m);
      else {
        const k = Math.min(m.shown, m.list.length);
        body += '<div class="ydmeta ydcount">' + esc(m.list.length > k ? tr('foundMore', { n: m.list.length, k }) : tr('found', { n: m.list.length })) + '</div><div class="ydlist">' + m.list.slice(0, k).map(card).join('') + '</div>';
        if (m.list.length > k) body += '<button type="button" class="ydbtn sec ydmore" data-act="more" data-id="' + m.id + '">' + esc(tr('more')) + '</button>';
      }
    }
    return '<div class="ydrow bot"><div class="ydbub"><div class="ydund"><span class="ydmeta">' + esc(tr('u')) + ':</span> <b>' + esc(u.text) + '</b></div><div class="ydchips" data-id="' + m.id + '">' + chipsHtml(m) + '</div>' +
      '<div class="ydeditp" id="ep' + m.id + '" hidden></div>' + body + '</div></div>';
  }
  function render(keepScroll) {
    const log = $('ydlog'); if (!log) return;
    const atEnd = log.scrollHeight - log.scrollTop - log.clientHeight < 80;
    let h = '<div class="ydrow bot"><div class="ydbub">' + esc(tr('hello')) + '<div class="ydchips">' + EX[lang].map((x) => '<button type="button" class="ydchip near" data-act="ex" data-v="' + esc(x) + '">' + esc(x) + '</button>').join('') + '</div></div></div>';
    msgs.forEach((m) => { h += m.role === 'u' ? '<div class="ydrow user"><div class="ydbub">' + esc(m.text) + '</div></div>' : botHtml(m); });
    log.innerHTML = h;
    if (!keepScroll || atEnd) log.scrollTop = log.scrollHeight;
    document.documentElement.lang = lang;
    $('ydin').placeholder = tr('ph'); $('ydsend').textContent = tr('send'); $('ydttl').textContent = tr('title'); $('ydsub').textContent = tr('sub');
    document.querySelectorAll('.lang button').forEach((b) => { b.classList.toggle('on', b.dataset.lang === lang); b.setAttribute('aria-pressed', b.dataset.lang === lang); });
    document.title = tr('title') + ' — TG-Bozor';
  }

  // ---------- логика ----------
  async function run(m) {
    const my = ++seq; m.seq = my; m.loading = true; m.fail = false; render();
    const ids = marketsOf(m.q), need = ids.filter((x) => !(CACHE[x] && CACHE[x].list));
    await ensure(need);
    if (m.seq !== my) return;
    m.loading = false; m.partial = failed(ids);
    if (m.partial.length === ids.length) { m.fail = true; m.list = []; } else m.list = search(m.q, pool());
    m.shown = 12; render(true);
  }
  function ask(text) {
    text = String(text || '').trim().slice(0, 300); if (!text) return;
    const q = parse(text);
    msgs.push({ role: 'u', text });
    const m = { role: 'b', id: ++uid, q, list: [], shown: 12 };
    msgs.push(m); run(m);
  }
  let uid = 0;
  const byId = (id) => msgs.find((x) => x.role === 'b' && x.id === +id);
  function mutate(id, f) { const m = byId(id); if (!m) return; f(m.q); const q = m.q; if (!q.groups.some((g) => g.markets.length) && !q.markets.length) q.any = true; run(m); }
  const recalcMarkets = (q) => { const s = new Set(); q.groups.forEach((g) => g.markets.forEach((x) => s.add(x))); q.markets = [...s]; q.any = !q.markets.length; };
  function onClick(e) {
    const el = e.target.closest('[data-act]'); if (!el) return;
    const a = el.dataset.act, id = el.dataset.id, v = el.dataset.v;
    if (a === 'open') {
      const url = el.dataset.url || el.href;
      if (tg && /^https:\/\/t\.me\//.test(url)) { e.preventDefault(); try { tg.openTelegramLink(url); } catch (x) { window.open(url, '_blank'); } }
      return;
    }
    if (a === 'noop') return;
    if (a === 'ex') { ask(v); return; }
    if (a === 'more') { const m = byId(id); if (m) { m.shown += 12; render(true); } return; }
    if (a === 'retry') { const m = byId(id); if (m) { ALL.forEach((x) => { if (CACHE[x] && CACHE[x].err) delete CACHE[x]; }); run(m); } return; }
    if (a === 'rmg') return mutate(id, (q) => { q.groups = q.groups.filter((g) => g.id !== +v); recalcMarkets(q); });
    if (a === 'rmk') return mutate(id, (q) => { q.keywords = q.keywords.filter((k) => k !== v); });
    if (a === 'rmm') return mutate(id, (q) => { const rest = marketsOf(q).filter((x) => x !== v); q.markets = rest; q.any = !rest.length; if (q.any) q.groups.forEach((g) => { g.markets = []; }); else q.groups.forEach((g) => { g.markets = g.markets.filter((x) => x !== v); }); });
    if (a === 'rmp') return mutate(id, (q) => { q[v] = 0; });
    if (a === 'rmpall') return mutate(id, (q) => { q.max = 0; q.min = 0; });
    if (a === 'rmc') return mutate(id, (q) => { q.city = ''; q.cityObl = false; });
    if (a === 'rmch') return mutate(id, (q) => { q.cheap = false; });
    if (a === 'raise') return mutate(id, (q) => { q.max = Math.ceil(q.max * 1.3 / 1e5) * 1e5; });
    if (a === 'allm') return mutate(id, (q) => { q.any = true; q.markets = []; q.groups.forEach((g) => { g.markets = []; }); });
    if (a === 'editp') {
      const box = $('ep' + id), m = byId(id); if (!box || !m) return;
      const cur = m.q[v] || 0;
      box.hidden = false;
      box.innerHTML = '<label class="ydmeta" for="epi' + id + '">' + esc(v === 'max' ? tr('upto') : tr('from')) + ', ' + esc(tr('priceMln').split(' ')[0]) + '</label><input id="epi' + id + '" class="ydnum" inputmode="decimal" autocomplete="off" value="' + esc(fmtN(cur / 1e6)) + '"><button type="button" class="ydbtn" data-act="savep" data-id="' + id + '" data-v="' + esc(v) + '">' + esc(tr('apply')) + '</button>';
      const inp = $('epi' + id); if (inp) inp.focus();
      return;
    }
    if (a === 'savep') { const inp = $('epi' + id), n = inp ? parseFloat(String(inp.value).replace(',', '.')) : NaN; if (isFinite(n) && n >= 0) mutate(id, (q) => { q[v] = Math.round(n * 1e6); if (q.min && q.max && q.min > q.max) { const t = q.min; q.min = q.max; q.max = t; } }); return; }
  }

  // ---------- старт ----------
  function init() {
    root.innerHTML = '<header class="top"><div class="toprow"><button type="button" class="back" id="ydback" aria-label="' + esc(tr('back')) + '">‹</button><div><h1 class="title" id="ydttl"></h1><div class="ydsub" id="ydsub"></div></div>' +
      '<div class="lang" role="group" aria-label="Til / Язык"><button type="button" data-lang="uz">UZ</button><button type="button" data-lang="ru">RU</button></div></div></header>' +
      '<main class="ydmain"><div id="ydlog" class="ydlog" aria-live="polite"></div></main>' +
      '<form class="ydform" id="ydform" autocomplete="off"><label class="ydsr" for="ydin">' + esc(tr('send')) + '</label><input id="ydin" type="text" maxlength="300" enterkeyhint="search" autocomplete="off"><button class="ydbtn" id="ydsend" type="submit"></button></form>';
    $('ydform').addEventListener('submit', (e) => { e.preventDefault(); const i = $('ydin'); const v = i.value; i.value = ''; ask(v); });
    root.addEventListener('click', onClick);
    root.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('ydnum')) { const b = e.target.parentNode.querySelector('[data-act="savep"]'); if (b) b.click(); } });
    document.querySelectorAll('.lang button').forEach((b) => b.addEventListener('click', () => {
      lang = b.dataset.lang; try { const s = JSON.parse(localStorage.getItem(KEY) || '{}'); s.lang = lang; localStorage.setItem(KEY, JSON.stringify(s)); } catch (x) {}
      render(true);
    }));
    const goBack = () => { if (history.length > 1 && document.referrer) history.back(); else location.href = '../'; };
    $('ydback').addEventListener('click', goBack);
    if (tg) {
      document.body.classList.add('tg');
      try { W.ready(); W.expand(); W.BackButton.show(); W.BackButton.onClick(goBack); } catch (x) {}
      try { const cs = getComputedStyle(document.documentElement).getPropertyValue('--brand-dark').trim(); if (/^#[0-9a-f]{6}$/i.test(cs)) { W.setHeaderColor(cs); } } catch (x) {}
    }
    const vv = window.visualViewport;
    if (vv) { const f = () => document.documentElement.style.setProperty('--kb', Math.max(0, window.innerHeight - vv.height - vv.offsetTop) + 'px'); vv.addEventListener('resize', f); f(); }
    render();
    const qs = new URLSearchParams(location.search).get('q'); if (qs) ask(qs);
  }
  window.YD = { parse, search, norm, mapProduct, marketsOf, MARKETS, DICT_SIZE: G.reduce((s, g) => s + g.terms.length, 0) };
  if (root) init();
})();
