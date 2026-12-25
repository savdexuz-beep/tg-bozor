// SavdEx Yordamchi (agent): отдельный мини-апп. Только чтение каталогов базаров (bozor-api action=catalog). Секретов нет.
// Движок разбора запроса и поиска скопирован из ../yordamchi/yordamchi.js и адаптирован (без Chegirma).
(function () {
  'use strict';
  const API = 'https://bozor.198-163-199-119.sslip.io/functions/v1/bozor-api';
  const KEY = 'tgbozor_app_v1'; // язык общий с основным сайтом
  const W = window.Telegram && window.Telegram.WebApp;
  const tg = W && W.initData ? W : null;

  // ---------- рынки ----------
  const MARKETS = {
    tgbozor: { bot: 'tgbozor_uz_bot', uz: 'TG-Bozor', ru: 'TG-Bozor', e: '🛍️' },
    mebel: { bot: 'tg_mebel_bot', uz: 'Mebel', ru: 'Мебель', e: '🛋️' },
    dizayn: { bot: 'dizaynbozor_bot', uz: 'Dizayn', ru: 'Дизайн', e: '🎨' },
    texnika: { bot: 'texnikabozoruz_bot', uz: 'Texnika', ru: 'Техника', e: '📱' },
    material: { bot: 'materialbozor_bot', uz: 'Material', ru: 'Стройматериалы', e: '🧱' },
    it: { bot: 'itbozor_bot', uz: 'IT', ru: 'IT', e: '💻' },
  }; // Chegirma пока не запущена: в поиск и в запуск не входит
  const ALL = Object.keys(MARKETS);

  // ---------- нормализация (латиница без апострофов; кириллица -> латиница) ----------
  const CYR = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'j', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'x', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sh', ъ: '', ы: 'i', ь: '', э: 'e', ю: 'yu', я: 'ya', ў: 'o', қ: 'q', ғ: 'g', ҳ: 'h' };
  const norm = (s) => String(s == null ? '' : s).toLowerCase().replace(/[‘’ʻʼʿ′'`´]/g, '').replace(/ö/g, 'o').replace(/ğ/g, 'g').replace(/ş/g, 'sh').replace(/ç/g, 'ch')
    .replace(/[а-яёўқғҳ]/g, (c) => CYR[c] != null ? CYR[c] : c).replace(/[^a-z0-9 \-–—.,]+/g, ' ').replace(/\s+/g, ' ').trim();
  const words = (s) => norm(s).replace(/[.,\-–—]+/g, ' ').split(' ').filter(Boolean);

  // ---------- словарь: группа синонимов (UZ|RU|EN) -> рынки; g = «общее слово рынка», по нему только выбираем рынок ----------
  // [слова через |, рынки через пробел или '', generic, признаки: end — только с настоящим окончанием, person — это мастер, job — вакансии, svc — услуги, all — искать везде]
  const DICT = [
    // mebel
    ['divan|диван|sofa|софа|burchak divan', 'mebel'], ['kreslo|кресло', 'mebel'], ['shkaf|шкаф|javon|shkaf-kupe|шкаф-купе', 'mebel'], ['stol|стол|stolik|столик', 'mebel'],
    ['stul|стул|stulya|стулья', 'mebel'], ['krovat|кровать|karavot|yotoq|yotoqxona|спальня', 'mebel'], ['matras|матрас|матрац', 'mebel'], ['oshxona|кухня|kuxnya|oshxona mebeli', 'mebel'],
    ['tumba|тумба|komod|комод', 'mebel'], ['stenka|стенка|gostinaya|гостиная|mehmonxona', 'mebel'], ['polka|полка|stellaj|стеллаж', 'mebel'], ['prixojaya|прихожая|koridor', 'mebel'],
    ['garnitur|гарнитур', 'mebel'], ['mebel|мебель|mebellar', 'mebel', 1], ['furnitura|фурнитура', 'mebel'], ['ldsp|лдсп|dsp|мдф|mdf', 'mebel'],
    // texnika
    ['noutbuk|ноутбук|laptop|notebook|лэптоп', 'texnika'], ['telefon|телефон|smartfon|смартфон', 'texnika'], ['iphone|айфон', 'texnika'], ['samsung|самсунг', 'texnika'], ['xiaomi|ксиоми|сяоми|redmi|редми', 'texnika'], ['planshet|планшет|ipad|айпад', 'texnika'],
    ['kompyuter|компьютер|pc|пк|sistemnik', 'texnika'], ['monitor|монитор', 'texnika'], ['televizor|телевизор|tv|тв|телик', 'texnika'], ['konditsioner|кондиционер|kondisioner|split|сплит|кондер|кондёр', 'texnika'],
    ['xolodilnik|холодильник|muzlatgich', 'texnika'], ['stiralnaya|стиральная|стиралка|kirmashina|kir yuvish', 'texnika'], ['changyutgich|пылесос|pylesos', 'texnika'],
    ['mikroto‘lqinli|микроволновка|mikrovolnovka|mikrovolnovaya', 'texnika'], ['printer|принтер', 'texnika'], ['kamera|камера|fotoapparat', 'texnika'], ['quloqchin|наушники|naushnik|airpods', 'texnika'],
    ['apple|эпл|macbook|макбук', 'texnika'], ['lenovo|леново', 'texnika'], ['asus|асус', 'texnika'], ['acer|эйсер', 'texnika'], ['huawei|хуавей', 'texnika'], ['nokia|нокиа', 'texnika'], ['realme|реалми', 'texnika'], ['oppo|оппо', 'texnika'],
    ['artel|артель', 'texnika'], ['shivaki|шивaки', 'texnika'], ['hisense|хайсенс', 'texnika'], ['bosch|бош', 'texnika'],
    ['gaz plita|газовая плита|plita gaz|duxovka|духовка', 'texnika'], ['texnika|техника|elektronika|электроника', 'texnika', 1],
    // material
    ['kafel|кафель|plitka|плитка|keramika|керамика|keramogranit', 'material'], ['sement|цемент|tsement', 'material'], ['gipsokarton|гипсокартон|gipskarton|gkl|гкл', 'material'],
    ['g‘isht|кирпич|kirpich|gisht', 'material'], ['armatura|арматура', 'material'], ['boyoq|краска|kraska', 'material'], ['laminat|ламинат|parket|паркет|linoleum|линолеум', 'material'],
    ['oboy|обои|oboi', 'material'], ['santexnika|сантехника|unitaz|унитаз|vanna|ванна|smesitel|смеситель|kran|кран|dush', 'material'], ['truba|труба|polipropilen', 'material'],
    ['kabel|кабель|rozetka|розетка|elektr|электрика', 'material'], ['shifer|шифер|metallocherepitsa|металлочерепица|krovlya|кровля|tom yopish', 'material'],
    ['qum|песок|pesok|shag‘al|щебень|sheben', 'material'], ['penoplast|пенопласт|uteplitel|утеплитель', 'material'], ['eshik|дверь|dver|deraza|окно|okno', 'material'],
    ['shpaklyovka|шпаклевка|shpatlevka|kley|клей|gruntovka', 'material'], ['drel|дрель|perforator|перфоратор|shurupovert|asbob|инструмент|instrument', 'material'], ['material|материал|qurilish|строительный', 'material', 1],
    // dizayn
    ['logo|лого|логотип|logotip', 'dizayn'], ['brend|бренд|brending|брендинг', 'dizayn'], ['interyer|интерьер|interer', 'dizayn'], ['eksteryer|экстерьер', 'dizayn'], ['vizualizatsiya|визуализация|render|рендер|3d', 'dizayn'],
    ['banner|баннер|vizitka|визитка|vizitki', 'dizayn'], ['qadoq|упаковка|upakovka', 'dizayn'], ['poligrafiya|полиграфия|pechat|печать|bosma', 'dizayn'], ['maket|макет', 'dizayn'],
    ['illyustratsiya|иллюстрация', 'dizayn'], ['grafik|график|figma|фигма|ui|ux', 'dizayn'], ['dizayn|дизайн|dizayner|дизайнер', 'dizayn it', 1],
    // it
    ['sayt|sajt|сайт|website|veb|veb-sayt|landing|лендинг|internet-magazin|интернет-магазин', 'it'], ['bot|бот|telegram-bot|chatbot', 'it'], ['dasturchi|программист|dasturlash|разработчик|developer|razrabotchik', 'it'],
    ['ilova|приложение|prilojenie|mobil|мобильное', 'it'], ['crm|срм|erp|1c|1с|avtomatlashtirish|автоматизация', 'it'], ['hosting|хостинг|domen|домен', 'it'],
    ['smm|смм|targetolog|таргетолог|target|таргет', 'it dizayn'], ['server|сервер|tarmoq|сеть|wifi|вайфай', 'it'], ['it|айти|ай-ти|kompyuter ustasi|системный администратор|sisadmin', 'it', 1],
    // общий TG-Bozor
    ['kiyim|одежда|ko‘ylak|платье|plate|рубашка|kurtka|куртка|shim|брюки|djinsi|джинсы|palto|пальто', 'tgbozor'], ['krossovka|кроссовки|poyabzal|обувь|tufli|туфли|botinka|ботинки', 'tgbozor'],
    ['sumka|сумка|ryukzak|рюкзак', 'tgbozor'], ['kosmetika|косметика|parfyum|духи|krem|крем', 'tgbozor'], ['oyinchoq|игрушка|igrushka|bolalar kiyimi|детский', 'tgbozor'],
    ['asal|мед|мёд|yong‘oq|орехи|quruq meva|сухофрукты|oziq-ovqat|продукты', 'tgbozor'], ['avto|авто|mashina|машина|moshina|shina|шины|akkumulyator|аккумулятор', 'tgbozor'],
    ['kitob|книга|sport|спорт', 'tgbozor'], ['velosiped|велосипед|velik|велик', 'tgbozor', 0, 'end'], ['gilam|ковер|ковёр|ковры|ковров', 'tgbozor mebel'], ['haydovchi|водитель|voditel|shofyor|шофер', 'tgbozor', 0, 'exact'],
    // работа и услуги — во всех базарах
    ['santexnik|сантехник', 'tgbozor material', 0, 'person'], ['elektrik|электрик|elektromontaj|электромонтаж', 'tgbozor material', 0, 'person'],
    ['remont|ремонт|ta‘mir|tamirlash', '', 0, 'svc all'],
    ['ish|работа|работу|работы|vakansiya|вакансия|вакансии|ish o‘rni', '', 1, 'end job'], ['usta|мастер|xizmat|услуга|услугу|услуги|uslugi', '', 1, 'end svc'],
  ];
  const G = DICT.map((d, i) => ({ id: i, ru: d[0].split('|').find((x) => /[а-яё]/i.test(x)) || '', terms: d[0].split('|').map(norm).filter(Boolean), markets: d[1] ? d[1].split(' ') : [], generic: !!d[2], f: d[3] ? d[3].split(' ') : [] }));
  // «ustanovka» — не «usta», «santexnika» — не «santexnik»
  const ENDING = /^(|lar|lari|larni|i|si|ni|ga|da|dan|ning|a|u|y|e|ov|om|am|ami)$/, PERSON_END = /^(|lar|lari|larni|i|ni|ga|ov|om|am|ami)$/;
  const PERSON_VERB = /^(ishu|ishchu|nujen|nuzhen|vizvat|vizovite)$/;
  const prefixOf = (t, tm) => tm === t || (!tm.includes(' ') && ((tm.length >= 3 && t.length > tm.length && t.startsWith(tm) && t.length - tm.length <= 5) || (tm.length >= 5 && cpl(t, tm) >= Math.max(5, tm.length - 3) && Math.abs(t.length - tm.length) <= 4)));
  const PERSON_NEAR = /^(usta|uslug|xizmat|master|servis)/; // «услуги сантехника», «santexnika xizmati» — мастер, а не товар
  function groupOf(t, before, after) {
    const person = G.find((x) => x.f.includes('person') && x.terms.some((tm) => t === tm + 'a'));
    if (person && (before.some((w) => PERSON_VERB.test(w) || PERSON_NEAR.test(w)) || (after || []).some((w) => PERSON_NEAR.test(w)))) return person; // «ищу сантехника» — мастер, «нужна сантехника» — товар
    return G.find((x) => x.terms.includes(t)) ||
      G.find((x) => (x.f.includes('end') || x.f.includes('person')) && x.terms.some((tm) => t.startsWith(tm) && (x.f.includes('person') ? PERSON_END : ENDING).test(t.slice(tm.length)))) ||
      G.find((x) => !x.f.includes('end') && !x.f.includes('person') && x.terms.some((tm) => prefixOf(t, tm)));
  }
  const STOP = new Set(('yasash yaratish podeshevle byudjet atrofida okolo srochno mne trebuetsya trebuyutsya kerak nujen nujna nujno nuzhen nuzhno izlayapman izlayman qidiryapman qidiraman sotib olmoqchiman olmoqchi olaman xohlayman hochu xochu kupit ishchu poiskat naiti ' +
    'narxi narx narxda narxlarda cena tsena tseni stoimost sum som so‘m summa ichida ' + 'va i v na po dlya dlia za s so u ' + 'bor bormi bormi? iltimos pojaluysta pomogite yordam bering menga mne mozhno xohlardim ' +
    'ta dona shtuk sht ot do dan gacha gach tagacha dagi da ga ni ning bilan haqida hududida goroda gorode shaxrida shahrida shaxar shahar gorod chegirma skidka skidki aksiya akciya promokod sale rasprodaja ishu ishchu').split(' ').map(norm).filter(Boolean));
  const CHEAP = new Set(['podeshevle', 'arzon', 'arzonroq', 'deshevo', 'deshevyj', 'deshevyy', 'deshevle', 'deshevaya', 'deshevye', 'byudjetnyy', 'budjet', 'kam', 'econom', 'ekonom']);
  const MAXW = ['gacha', 'gach', 'tagacha', 'do', 'ichida', 'arzonroq', 'deshevle', 'deshevl', 'maks', 'max', 'pastroq'];
  const MINW = ['dan', 'ot', 'ortiq', 'boshlab', 'dorozhe', 'doroje', 'qimmatroq', 'yuqori', 'minimum', 'min'];

  // ---------- города ----------
  const DISTRICTS = ['chilonzor', 'chilanzar', 'yunusobod', 'yunusabad', 'sergeli'];
  const CITY = [['Toshkent', ['toshkent', 'tashkent'].concat(DISTRICTS)], ['Samarqand', ['samarqand', 'samarkand']], ['Buxoro', ['buxoro', 'buxara', 'bukhara', 'bukhoro']], ['Namangan', ['namangan']],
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
    n = n.replace(/\bne (doroje|dorozhe|bolee|bolshe)\b/g, 'do').replace(/\bne deshevle\b/g, 'ot').replace(/\bna dom\b/g, ' '); // «не дороже» — потолок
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
      const d = DISTRICTS.find((s) => t.startsWith(s)); if (d) q.district = d; // район не теряется: такие объявления выше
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
      else g = groupOf(t, kept.slice(0, i), kept.slice(i + 1));
      if (g) { if (!seen.has(g.id)) { seen.add(g.id); q.groups.push({ id: g.id, label: g.terms[0], ru: g.ru, terms: g.terms, generic: g.generic, markets: g.markets, f: g.f }); } continue; }
      if (STOP.has(t) || t.length < 2 && !/\d/.test(t)) continue;
      if (!kwSet.has(t)) { kwSet.add(t); q.keywords.push(t); }
    }
    const mk = new Set(); q.groups.forEach((g) => g.markets.forEach((x) => mk.add(x)));
    if (q.groups.some((g) => g.f.includes('all'))) mk.clear(); // ремонт чего угодно — по всем базарам
    q.markets = [...mk]; q.any = !q.markets.length;
    return q;
  }
  const marketsOf = (q) => (q.any ? ALL : q.markets);

  // =====================================================================
  //  Устойчивость к опечаткам (без платного ИИ). Алгоритм — в fuzzy.js.
  //  correct(raw) -> { text, changes:[{from,to,disp}] }: исправленный текст и список правок.
  //  Порядок для каждого неизвестного слова: раскладка клавиатуры -> числовой контекст (mln/gacha) -> словарь/города/служебные слова
  //  (скелет x/h q/k, Дамерау–Левенштейн, триграммы) -> слова каталога -> склейка «di van» -> разрыв «divantoshkent».
  //  Слова с цифрами не трогаем; города не превращаем в категории.
  // =====================================================================
  const FZ = window.SDXFuzzy;
  const LEX = ('salom assalom assalomu privet zdravstvuyte zdravstvuy hello rahmat raxmat spasibo blagodaryu thanks kuzat kuzatish kuzatib sledi sledit slezhu otslezhivat uvedomlenie podpiska xabarnoma ' +
    'taqqosla taqqoslash solishtir solishtirish sravni sravnit sravnenie pochem narxlar narxi tsena tseni ortacha srednyaya srednie arzon arzonroq deshevo deshevle deshevyj byudjetnyj ' +
    'ilova ilovalar prilozhenie prilozheniya bozorlar bazary yordam pomosh spravka savol vopros qidiruv poisk izlash izlayman izlayapman qidiryapman qidiraman kerak olmoqchiman nuzhen nujen nujna hochu xochu kupit nayti naiti pokazhi pokaji korsat bormi ' +
    'shikoyat zhaloba pojalovatsya dostavka yetkazib yetkazish oplata tolov kontakt aloqa komissiya bepul pravila qoidalar taqiqlangan magazin dokon sotmoqchiman prodat').split(' ').map(norm).filter(Boolean);
  const LEXSET = new Set(LEX);
  const KNOWN_EXTRA = new Set(('yaxshi yaxshisi katta kichik yangi eski rangli sifatli qimmat qora oq qizil sariq yashil kerakli yoq nima qanday qayerda nega qachon srochno tez tezda bugun ertaga hozir sizga novyj staryj novoe bolshoj malenkij krasivyj ' +
    'haydovchi voditel konsultant telik konder kover velik chilonzor svyazatsya prodavshitsa ishlatilgan ishlangan bunday shunday arzonlari bor gosht go‘sht myaso firma firmalar sinij siniy sinyaya goluboj').split(' ').map(norm));
  const CTXW = ['mln', 'million', 'milyon', 'ming', 'mlrd', 'milliard', 'gacha', 'tagacha', 'ichida', 'boshlab', 'ortiq', 'yuqori', 'pastroq', 'arzonroq', 'qimmatroq', 'dorozhe', 'deshevle'];
  const IDX = FZ ? new FZ.Index() : null;
  if (IDX) {
    G.forEach((g) => g.terms.forEach((t) => {
      if (t.includes(' ')) { const j = t.replace(/ /g, ''); if (/^[a-z]+$/.test(j) && j.length >= 6) IDX.add({ w: j, out: t, kind: 'dict', gid: g.id }); }
      else if (/^[a-z]+$/.test(t) && t.length >= 3) IDX.add({ w: t, out: t, kind: 'dict', gid: g.id });
    }));
    CITY.forEach((c) => c[1].forEach((s) => IDX.add({ w: s, out: s, kind: 'city', city: c[0] })));
    LEX.forEach((w) => { if (/^[a-z]+$/.test(w)) IDX.add({ w, out: w, kind: 'lex' }); });
    CTXW.forEach((w) => IDX.add({ w, out: w, kind: 'ctx' }));
  }
  let CIDX = FZ ? new FZ.Index() : null, catVer = -1, CATV = 0; // индекс слов из названий товаров (пересобирается при загрузке каталога)
  function catIndex() {
    if (!FZ || catVer === CATV) return CIDX;
    CIDX = new FZ.Index(); const cnt = new Map();
    ALL.forEach((m) => { const c = CACHE[m]; if (c && c.list) c.list.forEach((p) => p._tw.forEach((w) => { if (/^[a-z]{4,}$/.test(w)) cnt.set(w, (cnt.get(w) || 0) + 1); })); });
    cnt.forEach((n, w) => CIDX.add({ w, out: w, kind: 'cat', n }));
    catVer = CATV; return CIDX;
  }
  const unitRe = /^(mlrd|mln|million|millon|milyon|milliard|ming|tis|tys)/, dirW = new Set(MAXW.concat(MINW));
  const cityKnown = (t) => /^(viloyat|oblast|obl)/.test(t) || CITY.some((c) => c[1].some((s) => t.startsWith(s) && t.length <= s.length + 5));
  // слово из словаря: точное, с суффиксом (divanlar) или русским окончанием (плитку). Более короткое слово «noutbk» — уже опечатка.
  const dictKnown = (t) => G.some((g) => g.terms.some((tm) => tm === t || (!tm.includes(' ') && ((tm.length >= 3 && t.length > tm.length && t.startsWith(tm) && t.length - tm.length <= 5) ||
    (tm.length >= 5 && t.length >= tm.length && cpl(t, tm) >= Math.max(5, tm.length - 3) && t.length - tm.length <= 4)))));
  const knownWord = (t) => /\d/.test(t) || STOP.has(t) || CHEAP.has(t) || dirW.has(t) || unitRe.test(t) || KNOWN_EXTRA.has(t) || LEXSET.has(t) || cityKnown(t) || dictKnown(t) || (catIndex() && catIndex().has(t));
  const dispOf = (it) => {
    if (it.kind === 'dict') { const raw = DICT[it.gid][0].split('|')[0]; return { uz: raw, ru: G[it.gid].ru || raw }; }
    if (it.kind === 'city') return { uz: it.city, ru: { Toshkent: 'Ташкент', 'Toshkent viloyati': 'Ташкентская область', Samarqand: 'Самарканд', Buxoro: 'Бухара', Namangan: 'Наманган', Andijon: 'Андижан', 'Farg‘ona': 'Фергана', Nukus: 'Нукус', Qarshi: 'Карши', Termiz: 'Термез', Jizzax: 'Джизак', Guliston: 'Гулистан', Navoiy: 'Навои', Urganch: 'Ургенч', Xiva: 'Хива' }[it.city] || it.city };
    return { uz: it.out, ru: it.out };
  };
  const numLike = (s) => /^\d[\d.,]*$/.test(s);
  function layoutHit(low) {
    const c = [];
    if (/^[a-z\[\];',.`]+$/.test(low)) { const r = FZ.swapEN(low); if (r) c.push(norm(r)); } // ghbdtn -> привет -> privet
    if (/^[а-яё]+$/.test(low)) { const r = FZ.swapRU(low); if (r) c.push(r); } // вшмфт -> divan
    let best = null;
    for (const w of c) { if (w.length < 3 || !/^[a-z]+$/.test(w)) continue; const h = IDX.find(w, {}); if (h && (h.how === 'sk' || w.length >= 6) && (!best || h.d < best.d)) best = h; }
    return best;
  }
  function correct(raw) {
    const text0 = String(raw == null ? '' : raw).trim(), res = { text: text0, changes: [] };
    if (!FZ || !IDX || !text0) return res;
    const CI = catIndex(), T = [];
    text0.split(/\s+/).forEach((p) => {
      const nt = norm(p).replace(/^[.,\-–—]+|[.,\-–—]+$/g, '');
      if (/^[a-z]+$/.test(nt)) { T.push({ raw: p, nt, low: p.toLowerCase() }); return; }
      if (/^[a-z0-9]+$/.test(nt) && /[a-z]{3}\d|\d[a-z]{2}/.test(nt)) { // склеено с цифрами: divan3mln -> divan 3 mln
        nt.replace(/([a-z]{3})(\d)/g, '$1 $2').replace(/(\d)([a-z]{2})/g, '$1 $2').split(' ').forEach((x) => T.push({ raw: x, nt: /^[a-z]+$/.test(x) ? x : null, low: x, sp: true }));
        return;
      }
      T.push({ raw: p, nt: null, low: p.toLowerCase() });
    });
    const O = [], ch = []; let mod = false, prev = '';
    const find = (w, ctx) => IDX.find(w, { ctx }) || CI.find(w, {});
    const rec = (from, it, out) => { ch.push({ from, to: out, disp: dispOf(it) }); mod = true; };
    const push = (s) => { O.push(s); prev = norm(s); };
    for (let i = 0; i < T.length; i++) {
      const t = T[i], nt = t.nt;
      if (!nt) { // слово с знаками раскладки (ноутбук = «yjen,er»): пробуем только смену раскладки
        const lh0 = t.low && /^[a-z\[\];',.`]{3,}$/.test(t.low) && /[\[\];',.`]/.test(t.low) && /[a-z]/.test(t.low) ? layoutHit(t.low) : null;
        if (lh0 && lh0.how === 'sk') { rec(t.raw, lh0.it, lh0.it.out); push(lh0.it.out); } else { push(t.raw); if (t.sp) mod = true; }
        continue;
      }
      if (t.sp) mod = true;
      const ctx = numLike(prev) || unitRe.test(prev);
      // склейка «di van», «te le fon»: 2–3 слова подряд неизвестны, вместе — слово словаря
      let merged = false;
      for (let k = 3; k >= 2 && !merged; k--) {
        const grp = T.slice(i, i + k);
        if (grp.length < k || !grp.every((x) => x.nt && x.nt.length >= 2 && !knownWord(x.nt))) continue;
        const j = grp.map((x) => x.nt).join('');
        if (j.length < 5) continue;
        const h = find(j, false);
        if (h && (h.how === 'sk' || h.d <= 1) && h.it.kind !== 'ctx') {
          if (grp.map((x) => x.nt).join(' ') === h.it.out) { grp.forEach((x) => push(x.raw)); i += k - 1; merged = true; break; } // «gaz plita» набрано как есть: оставляем, слова не трогаем
          rec(grp.map((x) => x.raw).join(' '), h.it, h.it.out); push(h.it.out); i += k - 1; merged = true;
        }
      }
      if (merged) continue;
      if (nt.length < 3 || knownWord(nt)) { push(t.raw); continue; }
      const lh = layoutHit(t.low); // точное совпадение после смены раскладки сильнее любых правок букв
      let h = lh && lh.how === 'sk' ? lh : find(nt, ctx) || lh;
      if (h) { rec(t.raw.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''), h.it, h.it.out); push(h.it.out); continue; }
      if (nt.length >= 7) { // слитно: divantoshkent, mlngacha
        let sp = null;
        for (let k = 3; k <= nt.length - 3 && !sp; k++) {
          const a = nt.slice(0, k), b = nt.slice(k), ok = (x) => unitRe.test(x) || dirW.has(x) || cityKnown(x) || (x.length >= 4 && dictKnown(x));
          if (ok(a) && ok(b)) sp = [a, b];
        }
        if (sp) {
          const ds = sp.map((x) => { const f = IDX.find(x, { ctx: true }); return f ? dispOf(f.it) : { uz: x, ru: x }; });
          ch.push({ from: t.raw, to: sp.join(' '), disp: { uz: ds.map((d) => d.uz).join(' '), ru: ds.map((d) => d.ru).join(' ') } }); mod = true;
          sp.forEach(push); continue;
        }
      }
      push(t.raw);
    }
    if (mod) res.text = O.join(' ');
    res.changes = ch;
    return res;
  }
  // откат правок: вернуть то, что человек набрал
  const undoText = (text, corr) => { let s = text; (corr || []).forEach((c) => { s = s.replace(new RegExp('(^|\\s)' + c.to.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?=\\s|$)', 'i'), (m0, a0) => a0 + c.from); }); return s; };

  // ---------- нормализация записи каталога ----------
  const isUrl = (u) => typeof u === 'string' && /^(https:\/\/|\.{1,2}\/|\/(?!\/))[^\s"'<>]+$/i.test(u);
  function mapProduct(p, shops, market) {
    if (!p || p.id == null) return null;
    if (p.status && p.status !== 'ok') return null;
    if (p.expires_at && Date.parse(p.expires_at) < Date.now()) return null;
    const price = Number(p.price) || 0, old = Number(p.old_price) || 0;
    const sh = shops.get(p.shop) || {}, ph = Array.isArray(p.photos) ? p.photos.find(isUrl) : '';
    const o = { id: String(p.id), kind: p.kind || '', market, uz: String(p.title_uz || p.title_ru || ''), ru: String(p.title_ru || p.title_uz || ''), descr: String(p.descr || ''), price, old, usd: p.usd === 1, cat: String(p.cat || ''),
      photo: ph || '', hasPhoto: !!ph || Number(p.photos_n) > 0, shop: String(sh.name || ''), city: String(sh.city || ''), contact: String(sh.contact || ''), tgu: String(sh.tg || ''), created: Date.parse(p.created_at) || 0 };
    o._t = norm(o.uz + ' ' + o.ru); o._o = norm(o.descr + ' ' + o.cat + ' ' + o.shop);
    o._tw = o._t.split(' '); o._ow = o._o.split(' ');
    return o;
  }
  // слово запроса (term) совпало со словом текста
  const wordHit = (ws, term) => {
    if (!term) return false;
    if (term.includes(' ')) return false;
    if (term.length <= 3) return ws.some((w) => w === term || (w.startsWith(term) && /^\d/.test(w.slice(term.length)))); // «tv», «pc», «ui»
    if (term === 'keramika') return ws.some((w) => w.startsWith(term)); // без основы: иначе «плитка» тянет «keramik g‘isht»
    const stem = term.length >= 6 ? term.slice(0, term.length - 2) : term;
    return ws.some((w) => w.startsWith(stem) || (w.length >= 4 && term.startsWith(w) && term.length - w.length <= 3));
  };
  const phraseHit = (txt, term) => term.includes(' ') && (' ' + txt + ' ').includes(' ' + term + ' ');
  function score(q, p) {
    const need = [];
    q.groups.filter((g) => !g.generic).forEach((g) => need.push({ terms: g.terms, exact: g.f.includes('person') || g.f.includes('exact') }));
    q.keywords.forEach((k) => need.push({ terms: [k] }));
    const has = (f) => q.groups.some((g) => g.f.includes(f));
    const service = p.cat === 'xizmat' || p.kind === 'service';
    // запрос только из «работа» / «мастер, услуга»: не весь каталог
    if (!need.length && (has('job') || has('svc')) && !((has('job') && (p.cat === 'ish' || p.kind === 'vacancy')) || (has('svc') && service))) return -1;
    let hit = 0, s = 0;
    need.forEach((x) => {
      const hitIn = (ws, txt) => x.terms.some((t) => (x.exact ? ws.some((w) => w.startsWith(t)) : wordHit(ws, t)) || phraseHit(txt, t));
      const inT = hitIn(p._tw, p._t), inO = !inT && hitIn(p._ow, p._o);
      if (inT) { hit++; s += 10; } else if (inO) { hit++; s += 4; }
    });
    const must = need.length <= 2 ? need.length : need.length - 1;
    if (hit < must) return -1;
    if (q.max && p.price > 0 && p.price > q.max) return -1;
    if (q.min && p.price > 0 && p.price < q.min) return -1;
    if (q.max || q.min) s += p.price > 0 ? 3 + (q.max ? 2 * Math.min(1, p.price / q.max) : 0) : -1; // цена «kelishiladi» — слабее
    if (q.city) { const c = cityMatch(q, p.city); if (!c) return -1; s += 3 * c; }
    if (service && (has('person') || q.groups.some((g) => g.f.includes('svc') && !g.generic))) s += 6; // ищут мастера — услуги выше товаров
    if (q.district && (p._t.includes(q.district) || p._o.includes(q.district))) s += 3;
    if (p.hasPhoto) s += 2;
    if (q.cheap && p.price > 0) s += 4 * (1 - Math.min(1, p.price / (q.max || Math.max(p.price, 1e7))));
    if (!q.any && q.markets.includes(p.market)) s += 2;
    return s;
  }
  // выбран город: сначала он, потом «город не указан», потом «вся страна»
  const cityTier = (q, p) => (cityMatch(q, p.city) === 1 ? 0 : norm(p.city) ? 2 : 1);
  // фраза без слов словаря — это поиск, только если её слова (все или все кроме одного, не меньше двух) есть в названии объявления
  const softOk = (q, products) => { const need = Math.max(Math.min(2, q.keywords.length), q.keywords.length - 1); return search(q, products).some((p) => { const tw = p._t.split(/[ \-–—.,]+/); return q.keywords.filter((k) => wordHit(tw, k)).length >= need; }); };
  function search(q, products) {
    const out = [];
    products.forEach((p) => { if (marketsOf(q).includes(p.market)) { const s = score(q, p); if (s >= 0) out.push({ p, s }); } });
    out.sort((a, b) => (q.city && !q.cityObl ? cityTier(q, a.p) - cityTier(q, b.p) : 0) || b.s - a.s || (q.cheap ? (a.p.price || 9e15) - (b.p.price || 9e15) : 0) || b.p.created - a.p.created || (a.p.id < b.p.id ? -1 : 1));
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
      CACHE[id] = { at: Date.now(), list }; CATV++;
      return list;
    } catch (e) { CACHE[id] = { err: true, at: Date.now() }; return []; } finally { clearTimeout(tm); }
  }
  const failed = (ids) => ids.filter((i) => CACHE[i] && CACHE[i].err);
  async function ensure(ids) { await Promise.all(ids.map((i) => loadMarket(i))); }
  const pool = () => { const seen = new Set(), out = []; ALL.forEach((m) => { const c = CACHE[m]; if (c && c.list) c.list.forEach((p) => { const k = p.market + ':' + p.id; if (!seen.has(k)) { seen.add(k); out.push(p); } }); }); return out; };

  // =====================================================================
  //  SavdEx Yordamchi (agent): отдельный мини-апп, читает каталоги базаров (только чтение).
  //  Ниже — всё, что написано для агента: намерения, FAQ, сравнение, слежение, запуск приложений, UI.
  // =====================================================================
  const STORE = 'sdx_agent_v1', CRM_URL = 'https://t.me/savdex_crm_bot/crm', ADMIN_URL = 'https://t.me/savdex_admin';
  const MAX_WATCH = 10;
  const SUB = {
    tgbozor: { uz: 'Umumiy bozor', ru: 'Общий базар' },
    mebel: { uz: 'Tayyor va buyurtma mebel, furnitura va ustalar', ru: 'Готовая мебель и на заказ, фурнитура и мастера' },
    dizayn: { uz: 'Interyer, logo, 3D', ru: 'Интерьер, логотипы, 3D' },
    texnika: { uz: 'Telefon, maishiy va maxsus texnika', ru: 'Телефоны, бытовая и спецтехника' },
    material: { uz: 'Sement, g‘isht, armatura — yetkazib berish bilan', ru: 'Цемент, кирпич, арматура — с доставкой' },
    it: { uz: 'Sayt, bot, ilova va SMM', ru: 'Сайты, боты, приложения и SMM' },
  };

  // ---------- тексты ----------
  const T = {
    uz: {
      title: 'SavdEx Yordamchi', sub: 'Bozorlar bo‘yicha yordamchi', lang: 'Til', back: 'Boshiga qaytish', skip: 'Yozish maydoniga o‘tish',
      hello: 'Salom! Men SavdEx Yordamchiman. Barcha bozorlardan mahsulot va xizmat qidiraman, narxlarni solishtiraman va yangi e’lonlarni kuzataman.',
      helloS: 'Yozing yoki tugmani tanlang:', ph: 'Masalan: divan 3 mln gacha Toshkent', send: 'Yuborish', quick: 'Tezkor amallar',
      q_search: 'Qidiruv', q_compare: 'Taqqoslash', q_watch: 'Kuzatuv', q_apps: 'Mini-ilovalar', q_help: 'Yordam',
      searchHint: 'Nima qidiryapsiz? Mahsulot yoki xizmat, narx va shaharni yozing. Misollar:',
      cmpHint: 'Qaysi mahsulot narxlarini solishtiray? Masalan:',
      greet: 'Salom! Nima qidiramiz?', thanks: 'Marhamat! Yana nima kerak bo‘lsa, yozing.',
      caps: 'Men quyidagilarni bilaman:', caps1: 'Qidiruv: barcha bozorlardan mahsulot va xizmat', caps2: 'Taqqoslash: eng arzon, o‘rtacha va eng qimmat narx', caps3: 'Kuzatuv: yangi e’lonlar chiqsa, ko‘rsataman', caps4: 'Mini-ilovalar: bozorlarni bir bosishda ochish', caps5: 'Yordam: do‘kon ochish, sotib olish, yetkazib berish haqida savollar',
      fallback: 'Buni to‘liq tushunmadim. Men bozorlardan qidirishni, narxlarni solishtirishni, yangi e’lonlarni kuzatishni va savollarga javob berishni bilaman. Pastdan tanlang yoki mahsulot nomini yozing.',
      u: 'Tushundim', from: 'dan', upto: 'gacha', any: 'Barcha bozorlardan', cheap: 'arzonlari', mOne: '{m} bozoridan', mMany: '{m} bozorlaridan',
      noCityT: 'Shahar ko‘rsatilmagan', allCountry: 'Butun O‘zbekiston', nearNone: 'Qisqaroq yoki boshqa so‘z bilan yozib ko‘ring.', found: '{n} ta natija', foundMore: '{n} ta natija (eng yaxshi {k} tasi)', loading: 'Bozorlardan qidiryapman…',
      view: 'Ko‘rish', write: 'Sotuvchiga yozish', negot: 'kelishiladi', sum: 'so‘m', sold: 'Eski narx', more: 'Yana ko‘rsatish', retry: 'Qayta urinish',
      empty: 'Afsuski, aniq mos e’lon topilmadi.', near: 'Yaqin variantlar', nearCity: 'Shaharsiz ({n} ta)', nearCityN: 'Shaharsiz', nearPrice: 'Narx {p} gacha ({n} ta)', nearNoPrice: 'Narx chegarasisiz ({n} ta)', nearAll: 'Barcha bozorlardan',
      partial: 'Ba’zi bozorlar javob bermadi: {m}. Natijalar to‘liq bo‘lmasligi mumkin.', allFail: 'Bozorlar hozir javob bermayapti. Internetni tekshirib, qayta urinib ko‘ring.',
      cmpT: 'Narxlar: {n} ta e’lon', cmpMin: 'Eng arzon', cmpMed: 'O‘rtacha (median)', cmpMax: 'Eng qimmat', cmpBy: 'Bozorlar bo‘yicha', cmpFrom: '{p} dan · {n} ta', cmpNeg: 'Narxi kelishiladigan e’lonlar: {n}', cmpNone: 'Narxi ko‘rsatilgan e’lon topilmadi.', cmpCheap: 'Eng arzon variantlar',
      wSave: 'Kuzatuvga qo‘shish', wSaved: 'Kuzatuvda ✓', wAdd: 'Kuzatuvga qo‘shildi: «{t}». Yangi e’lon chiqsa, keyingi ochishda ko‘rsataman.', wDup: 'Bu so‘rov allaqachon kuzatuvda.', wMax: 'Kuzatuv limiti — 10 ta. Avval bittasini olib tashlang.',
      wNone: 'Hozircha kuzatuvlar yo‘q. Yozing: «kuzat divan 3 mln gacha» yoki natijadagi «Kuzatuvga qo‘shish» tugmasini bosing.', wList: 'Mening kuzatuvlarim', wShow: 'Ko‘rish', wDel: 'Olib tashlash', wDeleted: 'Kuzatuv olib tashlandi.',
      dT: 'Kuzatuv: yangi e’lonlar', dN: '{n} ta yangi', dSeen: 'Ko‘rdim', dAll: 'Hammasini ko‘rish', hasW: 'Kuzatuvlarim ({n})',
      appsT: 'Mini-ilovalar', appsS: 'Bosing — Telegram’da ochiladi.', open: 'Ochish',
      faqMenu: 'Qaysi savol qiziqtiradi?', faqMore: 'Boshqa savollar', faqUnknown: 'Bu haqida aniq ma’lumotim yo‘q. Administratorga yozing.', faqAdmin: '@savdex_admin ga yozish',
      ex1: 'divan 3 mln gacha Toshkent', ex2: 'noutbuk 5 mln gacha', ex3: 'kafel arzon', ex4: 'sayt yasash 2 mln dan', ex5: 'eng arzon konditsioner', ex6: 'kuzat iphone 15',
      inLabel: 'So‘rovingiz', olx: 'OLX.uz da qidirish', olxNote: 'OLX — alohida sayt, u yerdagi e’lonlarni biz tekshirmaymiz.',
      dym: 'Ehtimol, siz shuni nazarda tutdingiz: {w}?', dymNo: 'Yozilganidek qidirish', dymOff: 'Yozilganidek qidiryapman: «{w}».', dymRe: 'Tuzatishni qaytarish', welcomeT: 'Nima topamiz?',
      cx1: 'eng arzon divan', cx2: 'noutbuk narxlarini taqqosla', cx3: 'kafel narxlari',
    },
    ru: {
      title: 'SavdEx Помощник', sub: 'Помощник по базарам', lang: 'Язык', back: 'В начало', skip: 'Перейти к полю ввода',
      hello: 'Здравствуйте! Я SavdEx Помощник. Ищу товары и услуги по всем базарам, сравниваю цены и слежу за новыми объявлениями.',
      helloS: 'Напишите или выберите кнопку:', ph: 'Например: диван до 3 млн Ташкент', send: 'Отправить', quick: 'Быстрые действия',
      q_search: 'Поиск', q_compare: 'Сравнить', q_watch: 'Слежу', q_apps: 'Мои приложения', q_help: 'Помощь',
      searchHint: 'Что ищете? Напишите товар или услугу, цену и город. Примеры:',
      cmpHint: 'Цены на что сравнить? Например:',
      greet: 'Здравствуйте! Что ищем?', thanks: 'Пожалуйста! Если что-то ещё нужно, пишите.',
      caps: 'Вот что я умею:', caps1: 'Поиск: товары и услуги по всем базарам', caps2: 'Сравнение: минимум, медиана и максимум цены', caps3: 'Слежение: покажу, если появятся новые объявления', caps4: 'Мои приложения: открыть базары в один клик', caps5: 'Помощь: вопросы про магазин, покупку и доставку',
      fallback: 'Не совсем понял. Я умею искать по базарам, сравнивать цены, следить за новыми объявлениями и отвечать на вопросы. Выберите ниже или напишите название товара.',
      u: 'Понял', from: 'от', upto: 'до', any: 'Все базары', cheap: 'подешевле', mOne: 'в базаре «{m}»', mMany: 'в базарах: {m}',
      noCityT: 'Город не указан', allCountry: 'Вся страна', nearNone: 'Напишите короче или другим словом.', found: 'Найдено: {n}', foundMore: 'Найдено: {n} (лучшие {k})', loading: 'Ищу по базарам…',
      view: 'Смотреть', write: 'Написать продавцу', negot: 'договорная', sum: 'сум', sold: 'Старая цена', more: 'Показать ещё', retry: 'Повторить',
      empty: 'К сожалению, точных совпадений нет.', near: 'Ближайшие варианты', nearCity: 'Без города ({n})', nearCityN: 'Без города', nearPrice: 'Цена до {p} ({n})', nearNoPrice: 'Без лимита цены ({n})', nearAll: 'По всем базарам',
      partial: 'Часть базаров не ответила: {m}. Результаты могут быть неполными.', allFail: 'Базары сейчас не отвечают. Проверьте интернет и повторите.',
      cmpT: 'Цены: объявлений {n}', cmpMin: 'Минимум', cmpMed: 'Медиана', cmpMax: 'Максимум', cmpBy: 'По базарам', cmpFrom: 'от {p} · {n} шт.', cmpNeg: 'С договорной ценой: {n}', cmpNone: 'Объявлений с указанной ценой не нашлось.', cmpCheap: 'Самые дешёвые',
      wSave: 'Следить за этим', wSaved: 'Слежу ✓', wAdd: 'Слежу: «{t}». Если появятся новые объявления, покажу при следующем открытии.', wDup: 'Этот запрос уже отслеживается.', wMax: 'Лимит слежения — 10. Сначала уберите один.',
      wNone: 'Пока ничего не отслеживается. Напишите: «следи за диван до 3 млн» или нажмите «Следить за этим» под результатами.', wList: 'За чем я слежу', wShow: 'Показать', wDel: 'Убрать', wDeleted: 'Слежение убрано.',
      dT: 'Слежение: новые объявления', dN: 'новых: {n}', dSeen: 'Просмотрено', dAll: 'Показать все', hasW: 'Мои слежения ({n})',
      appsT: 'Мои приложения', appsS: 'Нажмите — откроется в Telegram.', open: 'Открыть',
      faqMenu: 'Что вас интересует?', faqMore: 'Другие вопросы', faqUnknown: 'Точного ответа на это у меня нет. Напишите администратору.', faqAdmin: 'Написать @savdex_admin',
      ex1: 'диван до 3 млн Ташкент', ex2: 'нужен ноутбук до 5 млн', ex3: 'плитка подешевле', ex4: 'сайт от 2 млн', ex5: 'сравни цены на кондиционер', ex6: 'следи за iphone 15',
      inLabel: 'Ваш запрос', olx: 'Искать на OLX', olxNote: 'OLX — отдельный сайт, объявления там мы не проверяем.',
      dym: 'Возможно, вы имели в виду: {w}?', dymNo: 'Искать как написано', dymOff: 'Ищу как написано: «{w}».', dymRe: 'Вернуть исправление', welcomeT: 'Что найдём?',
      cx1: 'самый дешёвый диван', cx2: 'сравни цены на ноутбук', cx3: 'цены на плитку',
    },
  };

  // ---------- FAQ: только факты из текстов сайта (help, rulesL, helpR) ----------
  const FAQ = [
    { id: 'complaint', strong: 1, rx: /shikoyat|pojalo|pozhalo|jaloba|zhaloba|complain|aldov|moshen|obman|firib|scam/,
      q: { uz: 'Shikoyat', ru: 'Пожаловаться' },
      a: { uz: ['Shikoyat: «Shikoyat qilish» tugmasi yoki @savdex_admin. 24 soat ichida javob beramiz.', 'PIN va SMS kodni hech kimga aytmang. TG-Bozor ularni hech qachon so‘ramaydi.'],
        ru: ['Пожаловаться: кнопка «Пожаловаться» или @savdex_admin. Ответим в течение 24 часов.', 'Никому не сообщайте PIN и код из СМС. TG-Bozor никогда их не спрашивает.'] }, admin: 1 },
    { id: 'data', strong: 1, rx: /(malumot|dann|kartochk|magazin|dokon)\w*.*(ochir|udal|ubra|olib tash)|(ochir|udal|ubra|olib tash)\w*.*(malumot|dann|kartochk|magazin|dokon)/,
      q: { uz: 'Ma’lumotni o‘chirish', ru: 'Удалить данные' },
      a: { uz: ['Ba’zi do‘konlarni ochiq Telegram guruhlaridagi ommaviy e’lonlar asosida o‘zimiz yaratganmiz. Unda «Telegram guruhidan olingan» deb yozilgan.', 'E’lon muallifi bunday do‘konni o‘ziga olishi yoki olib tashlashni so‘rashi mumkin: @savdex_admin ga yozing. Murojaatdan keyin 24 soat ichida kartochka va aloqa raqamini o‘chiramiz va qayta joylamaymiz.'],
        ru: ['Часть магазинов создана нами по публичным объявлениям из открытых Telegram-групп. Там написано: «Взято из Telegram-группы».', 'Автор может забрать такой магазин или попросить убрать его: напишите @savdex_admin. Мы удалим карточку и контакт в течение 24 часов после обращения и не опубликуем их повторно.'] }, admin: 1 },
    { id: 'open', strong: 1, rx: /(dokon|magazin|shop)\w* (och|otkr|yarat|sozd)|(och|otkr|sozd|yarat)\w* (dokon|magazin)|sotuvchi bol|stat\w* prodav|sotmoqchiman|sotaman|prodat|prodavat|prodayu|sotish|elon qosh|razmest|dobavit\w* tovar|mahsulot qosh|how to sell|ochmoqchiman/,
      q: { uz: 'Do‘kon ochish', ru: 'Открыть магазин' },
      a: { uz: ['TG-Bozorda: «Profil» → «Sotuvchi bo‘lish». Do‘kon nomi, shahar, kategoriya va aloqa uchun @username yoki telefonni yozing. Do‘kon tekshiriladi, odatda 24 soatgacha.', 'Do‘kon ochish bepul, komissiya yo‘q. Pul to‘g‘ridan-to‘g‘ri sizga tushadi.', 'Mahsulot qo‘shish: «Mahsulot qo‘shish» tugmasi — rasm, 30 soniyagacha video, nom va narx.'],
        ru: ['В TG-Bozor: «Профиль» → «Стать продавцом». Напишите название, город, категорию и контакт: @username или телефон. Магазин проверяется, обычно до 24 часов.', 'Открыть магазин бесплатно, комиссии нет. Деньги приходят сразу вам.', 'Добавить товар: кнопка «Добавить товар» — фото, видео до 30 секунд, название и цена.'] }, app: 'tgbozor' },
    { id: 'buy', strong: 1, rx: /(kak|qanday)( \w+)? (kup|pokup|zakaz|sotib|buyurtma|xarid)|sotib olish|buyurtma ber|xarid qil|how to buy/,
      q: { uz: 'Qanday sotib olaman', ru: 'Как купить' },
      a: { uz: ['Mahsulotni oching va 💬 tugmasi orqali sotuvchiga yozing (masalan: «Yetkazib berasizmi?») yoki buyurtma bering.', 'Sotuvchi buyurtmani tasdiqlagach, yetkazib berish va to‘lovni siz bilan kelishadi.', 'TG-Bozor tovar uchun pul qabul qilmaydi: sotuvchiga to‘g‘ridan-to‘g‘ri to‘laysiz (kartaga o‘tkazma yoki olganda). Tovarni olishda tekshiring.'],
        ru: ['Откройте товар и нажмите 💬, чтобы написать продавцу (например: «Есть доставка?»), или оформите заказ.', 'Когда продавец примет заказ, он свяжется с вами по доставке и оплате.', 'TG-Bozor за товар деньги не принимает: платите продавцу напрямую (переводом на карту или при получении). Проверяйте товар при получении.'] } },
    { id: 'pay', rx: /tolov|tolash|oplat|platit|kartaga|nalich|perevod|payment/,
      q: { uz: 'To‘lov', ru: 'Оплата' },
      a: { uz: ['TG-Bozor bepul. Tovar uchun pulni biz qabul qilmaymiz: sotuvchiga to‘g‘ridan-to‘g‘ri to‘laysiz (kartaga o‘tkazma yoki olganda).', 'TG-Bozor pul qabul qilmaydi va qaytarmaydi. PIN va SMS kodni hech kimga aytmang.'],
        ru: ['TG-Bozor бесплатна. За товар мы деньги не принимаем: платите продавцу напрямую (переводом на карту или при получении).', 'TG-Bozor не принимает и не возвращает деньги. Никому не сообщайте PIN и код из СМС.'] } },
    { id: 'delivery', rx: /yetkaz|dostav|yetib kel|delivery|samovyvoz|olib ketish/,
      q: { uz: 'Yetkazib berish', ru: 'Доставка' },
      a: { uz: ['Sotuvchi yetkazib berish shaharlari va narxini o‘zi belgilaydi — xaridor umumiy summani darhol ko‘radi. Narx ko‘rsatilmasa, «sotuvchi bilan kelishuv bo‘yicha» deb chiqadi.', 'Do‘kon sizning shaharga yetkazmasligi yoki olib ketish bo‘lmasligi mumkin — buyurtma paytida ilova ogohlantiradi. Sotuvchidan chatda so‘rang: «Yetkazib berasizmi?»'],
        ru: ['Продавец сам указывает города доставки и цены — покупатель сразу видит общую сумму. Если цена не указана, будет «по договорённости с продавцом».', 'Магазин может не доставлять в ваш город или не иметь самовывоза — при оформлении заказа приложение предупредит. Спросить можно в чате с продавцом: «Есть доставка?»'] } },
    { id: 'free', rx: /bepul|besplat|komissi|commission|pulli|platno/,
      q: { uz: 'Narx va komissiya', ru: 'Цена и комиссия' },
      a: { uz: ['TG-Bozor bepul. Do‘kon ochish bepul, komissiya yo‘q. Pul to‘g‘ridan-to‘g‘ri sotuvchiga tushadi.'],
        ru: ['TG-Bozor бесплатна. Открыть магазин бесплатно, комиссии нет. Деньги приходят сразу продавцу.'] } },
    { id: 'rules', rx: /taqiqla|zapresh|zapret|prohibit|qoida|pravil|nelzya|kafolat|garant/,
      q: { uz: 'Qoidalar', ru: 'Правила' },
      a: { uz: ['Taqiqlangan: qurol va o‘q-dorilar, giyohvand moddalar, alkogol, tamaki va vayplar, dori-darmonlar, yovvoyi va Qizil kitobdagi hayvonlar, soxta tovarlar, hujjatlar, o‘g‘irlangan buyumlar.', 'Biz sotuvchi emasmiz va tovarni kafolatlamaymiz. Tovar va tavsif uchun sotuvchi javob beradi. Tovarni olishda tekshiring.'],
        ru: ['Запрещены: оружие и боеприпасы, наркотики, алкоголь, табак и вейпы, лекарства, дикие и краснокнижные животные, подделки, документы, краденое.', 'Мы не продавец и не гарантируем товар. За описание и товар отвечает продавец. Проверяйте товар при получении.'] } },
    { id: 'contacts', strong: 1, rx: /aloqa|kontakt|svyaz|admin|boglan|podderj|support|s operator|operator bilan|swyaz/,
      q: { uz: 'Aloqa', ru: 'Связаться' },
      a: { uz: ['Aloqa: @savdex_admin'], ru: ['Связь: @savdex_admin'] }, admin: 1 },
  ];
  const faqById = (id) => FAQ.find((f) => f.id === id);

  // ---------- намерения ----------
  const RX = {
    greet: /^(salom\w*|assalom\w*|hayrli|privet\w*|zdravstv\w*|zdrast\w*|hello|hi|hey|salam|dobr\w+)\b/,
    thanks: /\b(rahmat|raxmat|spasibo|blagodar\w*|thanks?|thank)\b/,
    caps: /kimsan|kim siz|kimsiz|kto ti|kto vi|chto umee|chto ti umee|chto mozhesh|chto mozhete|chto mojesh|chto mojete|nima qila olas|nima qilasiz|nima qilasan|imkoniyat|vozmojnost|what can you|chem zanim/,
    watch: /\b(kuzat\w*|sled\w*|slezh\w*|slej\w*|otsle\w*|uvedom\w*|podpis\w*|xabarnoma\w*)\b/,
    compare: /taqqosl|solishtir|sravn|narxlar|\btseni\b|\btseny\b|tsen\w* na\b|pochem|pochyom|skolko stoit|qancha tur|ortacha|srednyaya|srednie|eng arzon|eng past|samiy desh|samyy desh|samuyu desh|naibolee desh/,
    apps: /\b(ilovalar\w*|mini-?ilova\w*|prilojen\w*|mini-?app\w*|miniapp\w*|bozorlar\w*|bazar\w*|bazaar\w*|bazary|crm)\b/,
    help: /\b(yordam|pomosh\w*|pomog\w*|help|spravka|savol\w*|vopros\w*|faq|qollanma|instrukts\w*)\b/,
    searchHint: /^(qidiruv|poisk|search|izlash)$/,
    verb: /izla|qidir|topib|topin|kerak|olmoqchi|olaman|sotib ol|nujen|nujna|nujno|nuzhen|nuzhna|ishu\b|ishchu|nayd|naiti|kupl|kupit|hochu|xochu|pokaj|pokaz|bormi|est li|korsat/,
    question: /qanday|qayerda|qaerda|\bnima\b|nega|\bkim\b|qachon|\bkak\b|\bgde\b|\bchto\b|pochemu|kogda|\bkto\b|ob.?havo|pogod|\bkurs\b|dollar|anekdot|shutk/,
  };
  const SW = /^(kuzat\w*|sled\w*|slezh\w*|slej\w*|otsle\w*|uvedom\w*|podpis\w*|xabarnoma\w*|yangi\w*|novi\w*|novy\w*|novoe|novinki|za|o|ob|qosh\w*|dobav\w*|moi|moy|moe|mening|menya|meni|menga|mne|haqida|haqidagi|bildir\w*|ber|qil\w*|saqla\w*|sohran\w*|xabar|habar|sozdai|sozdat|pojaluysta|iltimos)$/;
  const CW = /^(taqqosl\w*|solishtir\w*|sravn\w*|narxlar\w*|tsen\w*|pochem\w*|pochyom|skolko|stoit|qancha|tur\w*|ortacha|srednyaya|srednie|eng|samiy|samyy|samuyu|naibolee|desh\w*|arzon\w*|past|na|ni|ning|dagi|mne|menga|iltimos|pojaluysta)$/;
  const AW = /^(ilova\w*|mini-?ilova\w*|mini|prilojen\w*|mini-?app\w*|miniapp\w*|bozor\w*|bazar\w*|bazaar\w*|bazary|crm|moi|moy|moe|mening|menga|ochish|otkr\w*|ochib|och|zapust\w*|korsat\w*|pokaz\w*|pokaj\w*|spisok|list|barcha|vse|vsex|hamma|all|nujn\w*|nuzhn\w*|kerak|iltimos|pojaluysta)$/;
  const GW = /^(bot|agent|yordamchi|pomoshnik|assistant|savdex|sdx)$/;
  const stripTok = (raw, rx) => String(raw).split(/\s+/).filter((t) => t && !rx.test(norm(t))).join(' ');
  const subj = (q) => q.groups.some((g) => !g.generic) || q.keywords.length > 0;
  const hasNonGen = (q) => q.groups.some((g) => !g.generic);

  // опечатки исправляем до разбора намерения; список правок едет вместе с ответом (для «Возможно, вы имели в виду»)
  function intent(raw0) {
    const fx = correct(String(raw0 || '').trim().slice(0, 300)), r = intentCore(fx.text);
    if (fx.changes.length) r.corr = fx.changes;
    return r;
  }
  function intentCore(raw) {
    raw = String(raw || '').trim().slice(0, 300);
    const n = norm(raw); if (!n) return { t: 'fallback' };
    const nw = n.split(' ').length, q0 = parse(raw);
    if (RX.greet.test(n) && nw <= 3 && !hasNonGen(parse(stripTok(raw, GW))) && !q0.max && !q0.min) return { t: 'greet' };
    if (RX.thanks.test(n) && nw <= 4) return { t: 'thanks' };
    if (RX.caps.test(n)) return { t: 'caps' };
    if (RX.searchHint.test(n)) return { t: 'hint', k: 'search' };
    if (RX.watch.test(n)) { const rest = stripTok(raw, SW); return subj(parse(rest)) ? { t: 'watch', text: rest } : { t: 'watchlist' }; }
    if (RX.compare.test(n)) { const rest = stripTok(raw, CW); return subj(parse(rest)) ? { t: 'compare', text: rest } : { t: 'hint', k: 'compare' }; }
    if (RX.apps.test(n)) { const rest = stripTok(raw, AW); if (!subj(parse(rest)) && !/^\d/.test(rest)) return { t: 'apps' }; }
    for (const f of FAQ) if (f.rx.test(n) && (f.strong || !hasNonGen(q0))) return { t: 'faq', id: f.id };
    if (RX.help.test(n) && !hasNonGen(q0)) return { t: 'faqmenu' };
    if (q0.groups.length || q0.max || q0.min || q0.city || RX.verb.test(n)) return { t: 'search', text: raw };
    if (!RX.question.test(n) && q0.keywords.length === 1 && nw === 1 && n.length >= 3) return { t: 'search', text: raw };
    // «yuk tashish», «13 pro»: ищем, но если таких объявлений нет — отвечаем «не понял»
    if (!RX.question.test(n) && nw > 1 && q0.keywords.length >= 1 && q0.keywords.length <= 4 && q0.keywords.every((k) => k.length > 2 || /\d/.test(k)) && q0.keywords.some((k) => /[a-z]{3}/.test(k))) return { t: 'search', text: raw, soft: true };
    if (RX.question.test(n)) return { t: 'unknown' };
    return { t: 'fallback' };
  }

  // ---------- состояние ----------
  let lang = 'ru';
  try { const s = JSON.parse(localStorage.getItem(KEY) || '{}'); if (s.lang === 'uz' || s.lang === 'ru') lang = s.lang; else if ((navigator.language || '').toLowerCase().startsWith('uz')) lang = 'uz'; } catch (e) {}
  // пришли из базара кнопкой «Искать во всех базарах»: язык оттуда, «назад» ведёт туда же
  const QS = new URLSearchParams(location.search), FROM = ['tg', 'mebel', 'material', 'texnika', 'dizayn', 'it'].includes(QS.get('from')) ? QS.get('from') : '';
  if (QS.get('lang') === 'uz' || QS.get('lang') === 'ru') lang = QS.get('lang');
  const tr = (k, o) => { let s = (T[lang] && T[lang][k]) || T.ru[k] || k; if (o) Object.keys(o).forEach((x) => { s = s.split('{' + x + '}').join(o[x]); }); return s; };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = (n) => Number(n).toLocaleString('ru-RU').replace(/[\s\u00a0,]/g, ' ');
  const money = (n) => num(n) + ' ' + tr('sum');
  const moneyH = (n) => esc(num(n)) + ' <span class="cur">' + esc(tr('sum')) + '</span>';
  const limit = (n, dir) => { const v = n >= 1e6 ? fmtN(n / 1e6) + (lang === 'uz' ? ' mln' : ' млн') : fmtN(n / 1e3) + (lang === 'uz' ? ' ming' : ' тыс'); return lang === 'uz' ? v + ' ' + (dir === 'max' ? tr('upto') : tr('from')) : (dir === 'max' ? tr('upto') : tr('from')) + ' ' + v; };
  const mName = (id) => MARKETS[id][lang];
  const $ = (id) => document.getElementById(id);
  const root = $('ag');
  const msgs = []; let uid = 0, seq = 0;
  const hap = (k) => { try { if (k === 'ok') W.HapticFeedback.notificationOccurred('success'); else W.HapticFeedback.impactOccurred('light'); } catch (e) {} };

  // слежение: localStorage, каждое поле проверяется
  const clean = (j) => (Array.isArray(j && j.watches) ? j.watches : []).filter((w) => w && typeof w.id === 'string' && typeof w.text === 'string' && w.text.length && w.text.length <= 300).slice(0, MAX_WATCH)
    .map((w) => ({ id: w.id.slice(0, 24).replace(/[^\w-]/g, ''), text: w.text, seen: Array.isArray(w.seen) ? w.seen.filter((x) => typeof x === 'string').slice(-400) : [], at: Number(w.at) || 0 }));
  let watches = [];
  try { watches = clean(JSON.parse(localStorage.getItem(STORE) || '{}')); } catch (e) { watches = []; }
  const saveW = () => { try { localStorage.setItem(STORE, JSON.stringify({ watches })); } catch (e) {} };
  const pkey = (p) => p.market + ':' + p.id;
  const wnorm = (s) => norm(s).replace(/ /g, '');

  // город и придуманные нами имена продавцов — на языке страницы (как cityName и snm в app.js)
  const CITY_RU = { Toshkent: 'Ташкент', 'Toshkent viloyati': 'Ташкентская область', Samarqand: 'Самарканд', Buxoro: 'Бухара', Namangan: 'Наманган', Andijon: 'Андижан', 'Farg‘ona': 'Фергана', Nukus: 'Нукус', Qarshi: 'Карши', Termiz: 'Термез', Jizzax: 'Джизак', Guliston: 'Гулистан', Navoiy: 'Навои', Urganch: 'Ургенч', Xiva: 'Хива', 'Butun O‘zbekiston': 'Весь Узбекистан' };
  const cityName = (c) => (lang === 'ru' && CITY_RU[c]) || c;
  const AUTOSH = /^\s*(?:(?:mebel|texnika|material|dizayn|it)\s+)?(sotuvchi|usta|ish beruvchi|ijrochi|продавец|мастер|работодатель|исполнитель)(?:\s*#?\s*(\d+|@\w+))?\s*$/i;
  const snm = (n) => { const m = AUTOSH.exec(n || ''); if (!m) return n; const k = /^(ij|исп)/i.test(m[1]) ? ['Ijrochi', 'Исполнитель'] : /^(u|м)/i.test(m[1]) ? ['Usta', 'Мастер'] : /^(i|р)/i.test(m[1]) ? ['Ish beruvchi', 'Работодатель'] : ['Sotuvchi', 'Продавец']; return k[lang === 'ru' ? 1 : 0] + (m[2] ? ' ' + m[2] : ''); };

  // ---------- ссылки ----------
  const deepLink = (p) => 'https://t.me/' + MARKETS[p.market].bot + '?startapp=p_' + encodeURIComponent(p.id);
  const appLink = (id) => id === 'crm' ? CRM_URL : 'https://t.me/' + MARKETS[id].bot + '?startapp=home';
  // переписка с продавцом — всегда Telegram (sh.tg → @имя → номер); звонок и WhatsApp только отдельными ссылками
  const TGNAME = /^[a-z]\w{3,31}$/i;
  function parseContact(contact) {
    const c = String(contact || '').trim(), re = /(^|[^\w.])(?:@|(?:https?:\/\/)?(?:t|telegram)\.me\/)([a-z]\w{3,31})(?!\w|\.\w)/gi, at = re.exec(c);
    const user = at ? at[2] : TGNAME.test(c) ? c : '';
    const m = c.replace(re, '$1 ').replace(/\S*@\S*/g, ' ').match(/\+?\d(?:[\s().-]*\d){8,}/);
    let d = m ? m[0].replace(/\D/g, '') : '';
    if (d.length === 9) d = '998' + d; else if (d.length === 18 && m[0][0] !== '+') d = '998' + d.slice(0, 9); else if (d.startsWith('998')) d = d.slice(0, 12);
    return { user: user, phone: d.length >= 10 && d.length <= 15 ? d : '' };
  }
  const sellerText = (p) => (lang === 'uz' ? 'Assalomu alaykum! TG-Bozordagi e’loningiz bo‘yicha savolim bor:' : 'Здравствуйте! Вопрос по вашему объявлению на TG-Bozor:') + '\n«' + (lang === 'uz' ? p.uz : p.ru) + '»\n' + deepLink(p);
  const sellerLink = (p) => {
    const c = parseContact(p.contact), own = String(p.tgu || '').trim().replace(/^@/, ''), user = TGNAME.test(own) ? own : c.user;
    const to = user || (c.phone ? '+' + c.phone : '');
    return to ? 'https://t.me/' + to + '?text=' + encodeURIComponent(sellerText(p)) : '';
  };
  const altRow = (p) => {
    const n = parseContact(p.contact).phone; if (!n) return '';
    const wa = 'https://wa.me/' + n + '?text=' + encodeURIComponent(sellerText(p)), ru = lang !== 'uz';
    return '<div class="alt"><span>' + esc(ru ? 'Нет ответа в Telegram?' : 'Telegramda javob yo‘qmi?') + '</span><a href="tel:+' + n + '">' + esc(ru ? 'Позвонить' : 'Qo‘ng‘iroq qilish') + '</a><a href="' + esc(wa) + '" data-act="open" data-url="' + esc(wa) + '" target="_blank" rel="noopener">WhatsApp</a></div>';
  };
  const a = (cls, url, label) => '<a class="' + cls + '" href="' + esc(url) + '" data-act="open" data-url="' + esc(url) + '" target="_blank" rel="noopener">' + esc(label) + '</a>';

  // ---------- отрисовка ----------
  function understood(q) {
    const ms = marketsOf(q), parts = [];
    if (q.any) parts.push(tr('any')); else parts.push(ms.length === 1 ? tr('mOne', { m: mName(ms[0]) }) : tr('mMany', { m: ms.map(mName).join(', ') }));
    const kw = q.groups.filter((g) => !g.generic).map((g) => (lang === 'ru' && g.ru) || g.label).concat(q.keywords); if (kw.length) parts.push(kw.join(' '));
    if (q.min) parts.push(limit(q.min, 'min')); if (q.max) parts.push(limit(q.max, 'max'));
    if (q.city) parts.push(cityName(q.city) + (q.cityObl ? ' ' + (lang === 'uz' ? 'viloyati' : 'обл.') : ''));
    if (q.cheap) parts.push(tr('cheap'));
    return parts.join(' · ');
  }
  const SVG_CHAT = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-4.2 3.4c-.5.4-1.3 0-1.3-.7V6a1 1 0 0 1 1-1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
  function card(p) {
    const link = deepLink(p), sl = sellerLink(p), title = lang === 'uz' ? p.uz : p.ru, mk = MARKETS[p.market];
    const pr = p.price > 0 ? '<b class="p">' + (p.usd ? '≈\u00a0' : '') + moneyH(p.price) + '</b>' + (p.old > p.price ? ' <s class="o" title="' + esc(tr('sold')) + '">' + esc(money(p.old)) + '</s>' : '') : '<b class="p n">' + esc(tr('negot')) + '</b>';
    return '<article class="card"><div class="pic">' + (p.photo ? '<img src="' + esc(p.photo) + '" width="320" height="240" loading="lazy" decoding="async" alt="">' : '<span class="ph" aria-hidden="true">' + mk.e + '</span>') +
      '<span class="badge m-' + esc(p.market) + '">' + esc(mk.e + ' ' + mk[lang]) + '</span></div>' +
      '<div class="cb"><h3>' + esc(title) + '</h3><div class="pr">' + pr + '</div><div class="mut loc">' + esc([cityName(p.city), snm(p.shop)].filter(Boolean).join(' · ')) + '</div>' +
      '<div class="acts">' + a('btn', link, tr('view')) + (sl ? '<a class="btn sec ic" href="' + esc(sl) + '" data-act="open" data-url="' + esc(sl) + '" data-copy="' + esc(sellerText(p)) + '" target="_blank" rel="noopener" aria-label="' + esc(tr('write')) + '" title="' + esc(tr('write')) + '">' + SVG_CHAT + '</a>' : '') + '</div>' + altRow(p) + '</div></article>';
  }
  // OLX: только ссылка на поиск (скрапинга нет). Формат https://www.olx.uz/list/q-<запрос>/ — единственный, который видно в открытых ссылках OLX;
  // параметры цены и города нигде не документированы, поэтому их не добавляем.
  function olxUrl(m) {
    const q = m.q, orig = {};
    String(m.text || '').split(/\s+/).forEach((w) => { const k = norm(w); if (k && !orig[k]) orig[k] = w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''); });
    let gs = q.groups.filter((g) => !g.generic); if (!gs.length) gs = q.groups;
    const ws = gs.map((g) => (lang === 'ru' && g.ru) || g.label).concat(q.keywords.map((k) => orig[k] || k)).filter((x, i, arr) => x && arr.indexOf(x) === i).slice(0, 6);
    return ws.length ? 'https://www.olx.uz/list/q-' + encodeURIComponent(ws.join('-').toLowerCase()) + '/' : '';
  }
  const olxHtml = (m) => { const u = olxUrl(m); return u ? '<div class="olx"><a class="btn sec olxb" href="' + esc(u) + '" data-act="open" data-url="' + esc(u) + '" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">🔎</span> ' + esc(tr('olx')) + '</a><div class="mut">' + esc(tr('olxNote')) + '</div></div>' : ''; };
  const dymHtml = (m) => {
    if (!m.corr || !m.corr.length) return '';
    const w = m.corr.map((c) => c.disp[lang] || c.to).filter((x, i, arr) => arr.indexOf(x) === i).join(', ');
    return m.fixOn !== false ? '<div class="dym" role="note"><span>' + esc(tr('dym', { w: '' })).replace(/\s*\?$/, '') + ' <b>' + esc(w) + '</b>?</span>' + cb('fixtoggle', m.id, tr('dymNo')) + '</div>'
      : '<div class="dym" role="note"><span>' + esc(tr('dymOff', { w: m.textOrig })) + '</span>' + cb('fixtoggle', m.id, tr('dymRe')) + '</div>';
  };
  const cb = (act, id, label, v) => '<button type="button" class="chip" data-act="' + act + '"' + (id != null ? ' data-id="' + esc(id) + '"' : '') + (v != null ? ' data-v="' + esc(v) + '"' : '') + '>' + esc(label) + '</button>';
  const chipsOf = (arr) => '<div class="chips">' + arr.join('') + '</div>';
  const exChips = (keys) => chipsOf(keys.map((k) => cb('ex', null, tr(k), tr(k))));

  function emptyHtml(m) {
    const q = m.q, pl = pool(), h = [];
    const rel = (f) => { const c = JSON.parse(JSON.stringify(q)); f(c); return search(c, pl).length; };
    if (q.city) { const n = rel((c) => { c.city = ''; }); h.push(cb('rmc', m.id, n ? tr('nearCity', { n }) : tr('nearCityN'))); }
    if (q.max) { const hi = Math.ceil(q.max * 1.3 / 1e5) * 1e5, n = rel((c) => { c.max = hi; }); if (n) h.push(cb('raise', m.id, tr('nearPrice', { p: limit(hi, 'max').replace(tr('upto'), '').trim(), n }).replace(/\s+/g, ' '))); }
    if (q.max || q.min) { const n = rel((c) => { c.max = 0; c.min = 0; }); if (n) h.push(cb('rmpall', m.id, tr('nearNoPrice', { n }))); }
    if (!q.any) h.push(cb('allm', m.id, tr('nearAll')));
    return '<div class="empty"><b>' + esc(tr('empty')) + '</b>' + (h.length ? '<div class="mut">' + esc(tr('near')) + '</div>' + chipsOf(h) : '<div class="mut">' + esc(tr('nearNone')) + '</div>') + '</div>';
  }
  function cmpHtml(m) {
    const pr = m.list.filter((p) => p.price > 0).slice().sort((x, y) => x.price - y.price || (x.id < y.id ? -1 : 1));
    if (!pr.length) return '<div class="empty"><b>' + esc(tr('cmpNone')) + '</b></div>';
    const v = pr.map((p) => p.price), n = v.length, med = n % 2 ? v[(n - 1) / 2] : Math.round((v[n / 2 - 1] + v[n / 2]) / 2);
    const by = {}; pr.forEach((p) => { const b = by[p.market] || (by[p.market] = { min: p.price, n: 0 }); b.n++; if (p.price < b.min) b.min = p.price; });
    let h = '<div class="mut cnt">' + esc(tr('cmpT', { n: pr.length })) + '</div><div class="stats"><div class="st" data-s="min"><span>' + esc(tr('cmpMin')) + '</span><b>' + esc(money(v[0])) + '</b></div><div class="st" data-s="med"><span>' + esc(tr('cmpMed')) + '</span><b>' + esc(money(med)) + '</b></div><div class="st" data-s="max"><span>' + esc(tr('cmpMax')) + '</span><b>' + esc(money(v[n - 1])) + '</b></div></div>';
    h += '<div class="mut">' + esc(tr('cmpBy')) + '</div><ul class="by">' + Object.keys(by).sort((x, y) => by[x].min - by[y].min).map((k) => '<li><span>' + esc(MARKETS[k].e + ' ' + mName(k)) + '</span><b>' + esc(tr('cmpFrom', { p: money(by[k].min), n: by[k].n })) + '</b></li>').join('') + '</ul>';
    if (m.list.length > n) h += '<div class="mut">' + esc(tr('cmpNeg', { n: m.list.length - n })) + '</div>';
    h += '<div class="mut">' + esc(tr('cmpCheap')) + '</div><div class="list">' + pr.slice(0, 5).map(card).join('') + '</div>';
    return h;
  }
  // перед объявлениями без города и «на всю страну» — подпись с числом
  function cityCard(m) {
    const q = m.q; if (!q.city || q.cityObl) return card;
    const n = [0, 0, 0]; m.list.forEach((p) => n[cityTier(q, p)]++);
    return (p, i) => { const t = cityTier(q, p); return (t && (!i || cityTier(q, m.list[i - 1]) !== t) ? '<div class="ncity">' + esc(tr(t === 1 ? 'noCityT' : 'allCountry')) + ' · ' + n[t] + '</div>' : '') + card(p); };
  }
  function resHtml(m) {
    let body = '';
    if (m.loading) body = '<div class="load" role="status"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span>' + esc(tr('loading')) + '</span></div><div class="skl" aria-hidden="true"><div class="skc"></div><div class="skc"></div></div>';
    else if (m.fail) body = '<div class="warn">' + esc(tr('allFail')) + '</div><button type="button" class="btn" data-act="retry" data-id="' + m.id + '">' + esc(tr('retry')) + '</button>';
    else {
      if (m.partial && m.partial.length) body += '<div class="warn">' + esc(tr('partial', { m: m.partial.map(mName).join(', ') })) + '</div>';
      if (m.mode === 'compare') body += cmpHtml(m);
      else if (!m.list.length) body += emptyHtml(m);
      else {
        const k = Math.min(m.shown, m.list.length);
        body += '<div class="mut cnt">' + esc(m.list.length > k ? tr('foundMore', { n: m.list.length, k }) : tr('found', { n: m.list.length })) + '</div><div class="list">' + m.list.slice(0, k).map(cityCard(m)).join('') + '</div>';
        if (m.list.length > k) body += '<button type="button" class="btn sec" data-act="more" data-id="' + m.id + '">' + esc(tr('more')) + '</button>';
      }
      body += olxHtml(m);
      if (m.note) body += '<div class="ok">' + esc(tr(m.note.k, m.note.o)) + '</div>';
      else if (m.mode !== 'compare' && m.text) body += '<div class="acts2">' + (m.saved ? '<span class="chip on">' + esc(tr('wSaved')) + '</span>' : cb('wsave', m.id, tr('wSave'))) + '</div>';
    }
    return dymHtml(m) + '<div class="und"><span class="mut">' + esc(tr('u')) + ':</span> <b>' + esc(understood(m.q)) + '</b></div>' + body;
  }
  const appsHtml = () => '<b>' + esc(tr('appsT')) + '</b><div class="mut">' + esc(tr('appsS')) + '</div><div class="apps">' +
    APP_LIST.map((x) => a('app', appLink(x.id), '').replace('></a>', '><i aria-hidden="true">' + x.e + '</i><span><b>' + esc(x.name[lang]) + '</b><small>' + esc(x.sub[lang]) + '</small></span><em>' + esc(tr('open')) + '</em></a>')).join('') + '</div>';
  const APP_LIST = ALL.map((id) => ({ id, e: MARKETS[id].e, name: { uz: MARKETS[id].uz, ru: MARKETS[id].ru }, sub: SUB[id] })).concat([{ id: 'crm', e: '📇', name: { uz: 'CRM', ru: 'CRM' }, sub: { uz: 'SavdEx CRM', ru: 'SavdEx CRM' } }]);
  const faqChips = (skip) => chipsOf(FAQ.filter((f) => f.id !== skip).map((f) => cb('faq', null, f.q[lang], f.id)));
  const faqHtml = (f) => f.a[lang].map((s) => '<p>' + esc(s) + '</p>').join('') + (f.app ? '<div class="acts2">' + a('btn', appLink(f.app), mName(f.app) + ' · ' + tr('open')) + '</div>' : '') + (f.admin ? '<div class="acts2">' + a('btn', ADMIN_URL, tr('faqAdmin')) + '</div>' : '') + '<div class="mut">' + esc(tr('faqMore')) + '</div>' + faqChips(f.id);
  const watchListHtml = () => !watches.length ? '<p>' + esc(tr('wNone')) + '</p>' :
    '<b>' + esc(tr('wList')) + '</b><ul class="wl">' + watches.map((w) => '<li><span class="wt">' + esc(w.text) + '</span><span class="acts">' + cb('wshow', w.id, tr('wShow')) + cb('wdel', w.id, tr('wDel')) + '</span></li>').join('') + '</ul>';
  const digestHtml = (m) => '<b>' + esc(tr('dT')) + '</b>' + m.items.map((it) => '<section class="dg" data-w="' + esc(it.wid) + '"><div class="und"><b>' + esc(it.text) + '</b> <span class="mut">' + esc(tr('dN', { n: it.fresh.length })) + '</span></div><div class="list">' + it.fresh.slice(0, 3).map(card).join('') + '</div><div class="acts2">' + cb('wseen', null, tr('dSeen'), it.wid) + cb('wall', null, tr('dAll'), it.wid) + '</div></section>').join('');

  function bubble(m) {
    const nw = m._a ? '' : ' new';
    if (m.role === 'u') return '<div class="row user' + nw + '"><div class="bub">' + esc(m.text) + '</div></div>';
    let inner = '';
    if (m.kind === 'search' || m.kind === 'compare') inner = resHtml(m);
    else if (m.kind === 'digest') inner = digestHtml(m);
    else inner = m.f();
    return '<div class="row bot' + nw + '" data-kind="' + esc(m.kind) + '"><div class="bub">' + inner + '</div></div>';
  }
  const EXE = { ex1: '🛋️', ex2: '💻', ex3: '🧱', ex4: '🌐', ex5: '⚖️', ex6: '🔔' }, QE = { search: '🔎', compare: '⚖️', watch: '🔔', apps: '🧩', help: '💬' };
  let helloDone = false, forceScroll = false; // forceScroll: человек только что отправил сообщение — прокрутить, даже если он листал выше
  function render(keep) {
    const log = $('log'); if (!log) return;
    const atEnd = log.scrollHeight - log.scrollTop - log.clientHeight < 90;
    let h = '<div class="row bot' + (helloDone ? '' : ' new') + '" data-kind="hello"><div class="bub welcome"><div class="wtop"><img class="wlogo" src="savdex-logo.png" width="52" height="52" alt="SavdEx"><div><b class="wh1">' + esc(tr('welcomeT')) + '</b><p>' + esc(tr('hello')) + '</p></div></div><div class="mut">' + esc(tr('helloS')) + '</div><div class="exg">' +
      ['ex1', 'ex2', 'ex3', 'ex4', 'ex5', 'ex6'].map((k) => '<button type="button" class="exb" data-act="ex" data-v="' + esc(tr(k)) + '"><i aria-hidden="true">' + EXE[k] + '</i><span>' + esc(tr(k)) + '</span></button>').join('') + '</div>' +
      (watches.length ? chipsOf([cb('quick', null, tr('hasW', { n: watches.length }), 'watch')]) : '') + '</div></div>';
    helloDone = true;
    msgs.forEach((m) => { h += bubble(m); });
    log.innerHTML = h;
    msgs.forEach((m) => { m._a = 1; });
    if (!keep || atEnd || forceScroll) { forceScroll = false; // к концу ленты; если ответ выше экрана — к началу вопроса, чтобы видеть «Понял» и первые карточки
      const us = log.querySelectorAll('.row.user'), lu = us[us.length - 1], bottom = log.scrollHeight;
      const top = lu ? lu.getBoundingClientRect().top - log.getBoundingClientRect().top + log.scrollTop - 8 : 0;
      log.scrollTop = lu && bottom - top > log.clientHeight ? top : bottom;
    }
    document.documentElement.lang = lang;
    $('in').placeholder = tr('ph'); $('sendl').textContent = tr('send'); $('ttl').textContent = tr('title'); $('subt').textContent = tr('sub');
    $('skip').textContent = tr('skip'); $('back').setAttribute('aria-label', FROM ? (lang === 'uz' ? 'Bozorga qaytish' : 'Назад в базар') : tr('back')); $('back').hidden = !msgs.length && !FROM; document.body.classList.toggle('chat', msgs.length > 0); $('lab').textContent = tr('inLabel');
    $('quick').setAttribute('aria-label', tr('quick'));
    $('quick').innerHTML = ['search', 'compare', 'watch', 'apps', 'help'].map((k) => '<button type="button" class="qc" data-act="quick" data-v="' + k + '"><span aria-hidden="true">' + QE[k] + '</span> ' + esc(tr('q_' + k)) + '</button>').join('');
    document.querySelectorAll('.lang button').forEach((b) => { b.classList.toggle('on', b.dataset.lang === lang); b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false'); });
    document.title = tr('title');
    if (tg) { try { if (msgs.length || FROM) W.BackButton.show(); else W.BackButton.hide(); } catch (e) {} }
  }

  // ---------- логика ----------
  async function run(m) {
    const my = ++seq; m.seq = my; m.loading = true; m.fail = false; render(true);
    const ids = marketsOf(m.q), need = ids.filter((x) => !(CACHE[x] && CACHE[x].list));
    await ensure(need);
    if (m.seq !== my) return;
    if (m.fixOn !== false && !m.mutated) { // каталог загрузился: слова из названий товаров тоже участвуют в исправлении опечаток
      const c = correct(m.text);
      if (c.changes.length) { m.corr = (m.corr || []).concat(c.changes); m.textFix = c.text; m.text = c.text; m.textOrig = undoText(c.text, m.corr); m.q = parse(c.text); m.fixOn = true; }
    }
    m.loading = false; m.partial = failed(ids);
    if (m.partial.length === ids.length) { m.fail = true; m.list = []; } else m.list = search(m.q, pool());
    if (m.soft && !m.fail && !softOk(m.q, pool())) { const i = msgs.indexOf(m); if (i >= 0) msgs.splice(i, 1); return answer({ t: 'fallback' }); }
    m.shown = 12;
    if (m.wid) markSeen(m.wid, m.list);
    if (m.autoWatch && !m.fail) { m.autoWatch = false; addWatch(m); }
    render(true);
  }
  function addWatch(m) {
    const k = wnorm(m.text), dup = watches.find((w) => wnorm(w.text) === k);
    if (dup) { m.saved = true; m.note = { k: 'wDup' }; return; }
    if (watches.length >= MAX_WATCH) { m.note = { k: 'wMax' }; return; }
    watches.push({ id: 'w' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), text: m.text, seen: m.list.map(pkey).slice(-400), at: Date.now() });
    saveW(); m.saved = true; m.note = { k: 'wAdd', o: { t: m.text } }; hap('ok');
  }
  function markSeen(wid, list) {
    const w = watches.find((x) => x.id === wid); if (!w) return;
    const s = new Set(w.seen); list.forEach((p) => s.add(pkey(p))); w.seen = [...s].slice(-400); saveW();
  }
  function startSearch(text, mode, extra) {
    const corr = (extra && extra.corr) || [];
    const m = Object.assign({ role: 'b', kind: mode === 'compare' ? 'compare' : 'search', mode: mode || 'search', id: ++uid, q: parse(text), text, textFix: text, textOrig: undoText(text, corr), corr, fixOn: true, list: [], shown: 12 }, extra || {});
    msgs.push(m); run(m); return m;
  }
  const botFn = (kind, f) => { msgs.push({ role: 'b', kind, f }); render(); };
  function answer(it, raw) {
    switch (it.t) {
      case 'greet': return botFn('greet', () => '<p>' + esc(tr('greet')) + '</p>' + exChips(['ex1', 'ex2']));
      case 'thanks': return botFn('thanks', () => '<p>' + esc(tr('thanks')) + '</p>');
      case 'caps': return botFn('caps', () => '<p>' + esc(tr('caps')) + '</p><ul class="caps">' + [1, 2, 3, 4, 5].map((i) => '<li>' + esc(tr('caps' + i)) + '</li>').join('') + '</ul>' + exChips(['ex1', 'ex2']));
      case 'hint': return botFn('hint', () => it.k === 'compare' ? '<p>' + esc(tr('cmpHint')) + '</p>' + exChips(['cx1', 'cx2', 'cx3']) : '<p>' + esc(tr('searchHint')) + '</p>' + exChips(['ex1', 'ex2', 'ex3', 'ex4']));
      case 'watchlist': return botFn('watchlist', watchListHtml);
      case 'watch': return startSearch(it.text, 'search', { autoWatch: true, corr: it.corr });
      case 'compare': return startSearch(it.text, 'compare', { corr: it.corr });
      case 'apps': return botFn('apps', appsHtml);
      case 'faqmenu': return botFn('faqmenu', () => '<p>' + esc(tr('faqMenu')) + '</p>' + faqChips(''));
      case 'faq': return botFn('faq', () => faqHtml(faqById(it.id)));
      case 'search': return startSearch(it.text, 'search', { corr: it.corr, soft: it.soft });
      case 'unknown': return botFn('unknown', () => '<p>' + esc(tr('faqUnknown')) + '</p><div class="acts2">' + a('btn', ADMIN_URL, tr('faqAdmin')) + '</div><div class="mut">' + esc(tr('faqMore')) + '</div>' + faqChips(''));
      default: return botFn('fallback', () => '<p>' + esc(tr('fallback')) + '</p>' + chipsOf(['search', 'compare', 'watch', 'apps', 'help'].map((k) => cb('quick', null, tr('q_' + k), k))));
    }
  }
  function ask(text) {
    text = String(text || '').trim().slice(0, 300); if (!text) return;
    hap('light'); forceScroll = true; msgs.push({ role: 'u', text }); answer(intent(text), text);
  }
  const QI = { search: { t: 'hint', k: 'search' }, compare: { t: 'hint', k: 'compare' }, watch: { t: 'watchlist' }, apps: { t: 'apps' }, help: { t: 'faqmenu' } };
  const byId = (id) => msgs.find((x) => x.role === 'b' && x.id === +id);
  function mutate(id, f) { const m = byId(id); if (!m) return; m.mutated = true; f(m.q); run(m); }
  function reset() { seq++; msgs.length = 0; render(); }
  const goBack = () => { if (!FROM) reset(); else if (history.length > 1) history.back(); else location.href = FROM === 'tg' ? '../' : '../' + FROM + '/'; };

  function onClick(e) {
    const el = e.target.closest('[data-act]'); if (!el) return;
    const act = el.dataset.act, id = el.dataset.id, v = el.dataset.v;
    if (act === 'open') {
      hap('light');
      const url = el.dataset.url || el.href;
      if (el.dataset.copy && navigator.clipboard) navigator.clipboard.writeText(el.dataset.copy).catch(() => {});
      if (tg && /^https:\/\/t\.me\//.test(url)) { e.preventDefault(); try { tg.openTelegramLink(url); } catch (x) { window.open(url, '_blank'); } }
      else if (tg && /^https:\/\/(www\.olx\.uz|wa\.me)\//.test(url)) { e.preventDefault(); try { tg.openLink(url); } catch (x) { window.open(url, '_blank'); } }
      return;
    }
    if (act === 'ex') return ask(v);
    if (act === 'fixtoggle') { const m = byId(id); if (m) { hap('light'); m.fixOn = m.fixOn === false; m.text = m.fixOn ? m.textFix : m.textOrig; m.q = parse(m.text); m.mutated = false; m.saved = false; m.note = null; run(m); } return; }
    if (act === 'quick') { hap('light'); forceScroll = true; msgs.push({ role: 'u', text: tr('q_' + v) }); return answer(QI[v] || { t: 'fallback' }); }
    if (act === 'faq') { const f = faqById(v); if (f) { hap('light'); forceScroll = true; msgs.push({ role: 'u', text: f.q[lang] }); botFn('faq', () => faqHtml(f)); } return; }
    if (act === 'more') { const m = byId(id); if (m) { m.shown += 12; render(true); } return; }
    if (act === 'retry') { const m = byId(id); if (m) { ALL.forEach((x) => { if (CACHE[x] && CACHE[x].err) delete CACHE[x]; }); run(m); } return; }
    if (act === 'rmc') return mutate(id, (q) => { q.city = ''; q.cityObl = false; });
    if (act === 'rmpall') return mutate(id, (q) => { q.max = 0; q.min = 0; });
    if (act === 'raise') return mutate(id, (q) => { q.max = Math.ceil(q.max * 1.3 / 1e5) * 1e5; });
    if (act === 'allm') return mutate(id, (q) => { q.any = true; q.markets = []; q.groups.forEach((g) => { g.markets = []; }); });
    if (act === 'wsave') { const m = byId(id); if (m && !m.saved) { addWatch(m); render(true); } return; }
    if (act === 'wdel') { watches = watches.filter((w) => w.id !== id); saveW(); msgs.forEach((m) => { if (m.kind === 'watchlist') m.f = watchListHtml; }); botFn('wdel', () => '<p>' + esc(tr('wDeleted')) + '</p>'); return; }
    if (act === 'wshow') { const w = watches.find((x) => x.id === id); if (w) { msgs.push({ role: 'u', text: w.text }); startSearch(w.text, 'search', { wid: w.id, saved: true }); } return; }
    if (act === 'wseen' || act === 'wall') {
      const w = watches.find((x) => x.id === v);
      msgs.forEach((m) => { if (m.kind === 'digest') { const it = m.items.find((x) => x.wid === v); if (it) { w && markSeen(v, it.fresh.concat([])); if (w) { const s = new Set(w.seen); it.all.forEach((k) => s.add(k)); w.seen = [...s].slice(-400); saveW(); } m.items = m.items.filter((x) => x.wid !== v); } } });
      for (let i = msgs.length - 1; i >= 0; i--) if (msgs[i].kind === 'digest' && !msgs[i].items.length) msgs.splice(i, 1);
      if (act === 'wall' && w) { msgs.push({ role: 'u', text: w.text }); startSearch(w.text, 'search', { wid: w.id, saved: true }); } else render(true);
    }
  }
  async function checkWatches() {
    if (!watches.length) return;
    const ids = new Set(); watches.forEach((w) => marketsOf(parse(w.text)).forEach((x) => ids.add(x)));
    await ensure([...ids]);
    const pl = pool(), items = [];
    watches.forEach((w) => {
      const q = parse(w.text); if (marketsOf(q).every((x) => CACHE[x] && CACHE[x].err)) return;
      const list = search(q, pl), seen = new Set(w.seen), fresh = list.filter((p) => !seen.has(pkey(p)));
      if (fresh.length) items.push({ wid: w.id, text: w.text, fresh, all: list.map(pkey) });
    });
    if (items.length) { msgs.push({ role: 'b', kind: 'digest', items }); render(true); }
  }

  // ---------- старт ----------
  function init() {
    root.innerHTML = '<a class="skip" id="skip" href="#in"></a><header class="top"><div class="toprow"><button type="button" class="back" id="back" hidden><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
      '<img class="logo" src="savdex-logo.png" width="40" height="40" alt="SavdEx"><div class="brand"><h1 class="title" id="ttl"></h1><div class="subt" id="subt"></div></div>' +
      '<div class="lang" role="group" aria-label="Til / Язык"><button type="button" data-lang="uz">UZ</button><button type="button" data-lang="ru">RU</button></div></div></header>' +
      '<main class="main"><div id="log" class="log" role="log" aria-live="polite"></div></main><div class="quick" id="quick" role="group"></div>' +
      '<form class="form" id="form" autocomplete="off"><label class="sr" id="lab" for="in"></label><input id="in" type="text" maxlength="300" enterkeyhint="send" autocomplete="off" autocapitalize="none" spellcheck="false">' +
      '<button class="send" id="send" type="submit"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M3.4 11.2 19.6 4.3c.8-.3 1.5.4 1.2 1.2L13.9 20.6c-.4.9-1.7.8-1.9-.2l-1.4-5.6-5.7-1.5c-1-.3-1.1-1.5-.2-2z" fill="currentColor"/></svg><span class="sr" id="sendl"></span></button></form>';
    $('form').addEventListener('submit', (e) => { e.preventDefault(); const i = $('in'); const v = i.value; i.value = ''; ask(v); });
    root.addEventListener('click', onClick);
    document.querySelectorAll('.lang button').forEach((b) => b.addEventListener('click', () => {
      lang = b.dataset.lang; try { const s = JSON.parse(localStorage.getItem(KEY) || '{}'); s.lang = lang; localStorage.setItem(KEY, JSON.stringify(s)); } catch (x) {}
      render(true);
    }));
    $('back').addEventListener('click', goBack);
    $('in').addEventListener('focus', () => { ensure(ALL); }, { once: true }); // каталоги подгружаем, пока человек печатает: слова из них помогают исправлять опечатки
    if (tg) {
      document.body.classList.add('tg');
      try { W.ready(); W.expand(); W.BackButton.onClick(goBack); } catch (x) {}
      // Светлая белая тема всегда (брендбук): цвета Telegram-темы не используем, шапку, фон и нижнюю панель красим в белый
      ['setHeaderColor', 'setBackgroundColor', 'setBottomBarColor'].forEach((f) => { try { W[f]('#ffffff'); } catch (x) {} });
      const vh = () => { try { if (W.viewportStableHeight) document.documentElement.style.setProperty('--vh', W.viewportStableHeight + 'px'); } catch (x) {} };
      vh(); try { W.onEvent('viewportChanged', vh); } catch (x) {}
    }
    render();
    checkWatches();
    const qs = (QS.get('q') || '').slice(0, 300); if (qs) ask(qs);
  }
  // для тестов: что понял помощник после исправления опечаток
  function analyze(text) {
    const it = intent(text), q = parse(it.text != null ? it.text : text);
    return { t: it.t, text: it.text != null ? it.text : '', corr: (it.corr || []).map((c) => c.from + '>' + c.to), groups: q.groups.map((g) => g.label), generic: q.groups.filter((g) => g.generic).map((g) => g.label), keywords: q.keywords, max: q.max, min: q.min, city: q.city, markets: marketsOf(q) };
  }
  window.AG = { intent, parse, search, norm, mapProduct, marketsOf, MARKETS, softOk, FAQ_IDS: FAQ.map((f) => f.id), STORE, correct, analyze, undoText, olxUrl: (t) => olxUrl({ q: parse(t), text: t }) };
  if (root) init();
})();
