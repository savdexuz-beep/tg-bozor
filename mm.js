// Мульти-базар (Mebel, Dizayn, Texnika, Material, IT Bozor) поверх движка app.js — DESIGN-multimarket.md §6.2, §6.5.
// Грузится только страницами /<id>/ после markets/<id>.js; корень (TG-Bozor) этот файл не грузит, там MM = null.
// app.js вызывает: pm, isS, isJ, K, pr, plural, link, invite, req, got, err, ready, soon, fail, logo, tab, cline, fits, fN, inAll, kind.
window.BOZOR_MM = function (E) {
  'use strict';
  const MK = E.MK, T = E.T, S = E.S, D = E.D, F = E.F, V = E.V, t = E.t, esc = E.esc, L = E.L;
  const KINDS = MK.kinds, CART = !!(KINDS.product && KINDS.product.cart), ORDER = ['product', 'service', 'request', 'vacancy'];
  const KL = ORDER.filter((k) => KINDS[k]); // активные виды в постоянном порядке
  const CAT = new Map(MK.categories.map((c) => [c.id, c]));
  const uz = () => S.lang === 'uz';
  const LL = (o) => (o ? (uz() ? o.uz : o.ru) || o.uz || o.ru || '' : '');
  const route = E.route;
  const I = (x) => (window.bzIco ? window.bzIco(x) : esc(x));
  const CI = (c) => (window.bzCat ? I(window.bzCat(MK.id, c.id)) : esc(c.e));
  const art = (k, e) => (window.bzEmpty ? '<span class="art">' + window.bzEmpty(k) + '</span>' : '<div>' + e + '</div>');
  const NAME = MK.name, CHAN = (MK.telegram.channels || [])[0] || '';

  // ---------- тексты: «TG-Bozor» → имя базара, новые строки ----------
  const rep = (v, nm) => (typeof v === 'string' ? v.split('TG-Bozor').join(nm) : Array.isArray(v) ? v.map((x) => rep(x, nm)) : v && typeof v === 'object' ? Object.keys(v).reduce((a, k) => { a[k] = rep(v[k], nm); return a; }, {}) : v);
  const X = {
    uz: {
      search: 'E’lon yoki do‘kon qidirish', searchPh: 'E’lon qidirish', newest: 'Yangi e’lonlar', addProduct: 'E’lon qo‘shish', editProduct: 'E’lonni tahrirlash', myProducts: 'E’lonlarim',
      banner1: NAME.uz, banner1s: MK.tagline.uz,
      kproduct: 'Mahsulotlar', kservice: 'Xizmatlar', krequest: 'So‘rovlar', kvacancy: 'Vakansiyalar',
      kproductL: 'Yangi va ishlatilgan', kserviceL: 'Ustalar va mutaxassislar', krequestL: 'Mijozlar topshiriqlari', kvacancyL: 'Ish beruvchilardan bo‘sh o‘rinlar',
      mmAllK: 'Barcha turlar', mmAllL: 'Barcha e’lonlar', mmMyReq: 'So‘rovlarim', reqPost: 'Javob berish', reqReHint: 'Matn yoki rasm o‘zgarsa, so‘rov qayta tekshiriladi.', mmReq: 'So‘rov', reqOrder: 'Taklif yuborish', reqHi: 'Assalomu alaykum! ' + NAME.uz + 'dagi so‘rovingiz bo‘yicha taklifim bor:', reqAdd: 'So‘rov qo‘shish',
      reqHint: 'So‘rov: nima kerakligini, muddat va byudjetni yozing. Aloqangiz ko‘rsatilmaydi. Tekshiruvdan keyin so‘rov ijrochilar ko‘radigan ro‘yxatda chiqadi; kimdir ishni olsa, javob ilova ichida keladi. So‘rov 30 kun turadi.', reqVars: 'Qo‘shimcha (vergul bilan)',
      perfHint: 'Javob berish uchun xizmatingizni qo‘shing', reqLimit: 'Bir vaqtda 5 tagacha faol so‘rov bo‘lishi mumkin',
      mmUnitHint: 'Narx bitta birlik uchun — pastda o‘lchov birligini tanlang. Xaridor sizga to‘g‘ridan-to‘g‘ri yozadi, savat ishlatilmaydi.',
      reqSell: 'Men sotaman, do‘kon ochish', reqBtn: 'So‘rov qoldirish', reqWhat: 'Nima kerak', reqDetails: 'Batafsil (ixtiyoriy)', reqSend: 'So‘rovni yuborish', reqSent: 'So‘rov tekshiruvga yuborildi',
      mmClient: 'Sotish uchun yuqoridagi sozlamalarda do‘kon ma’lumotlarini to‘ldiring. Tekshiruvdan keyin e’lon qo‘sha olasiz.',
      mkL: 'Tayyor yoki buyurtma', mkAll: 'Hammasi', mkReady: 'Tayyor', mkOrder: 'Buyurtma',
      mmTo: 'gacha', specs: 'Xususiyatlari', yes: 'Ha', no: 'Yo‘q', kindL: 'E’lon turi', addLink: '＋ Havola', tagsHint: 'vergul bilan',
      soonT: 'Tez orada', soonBtn: 'Kanalga obuna bo‘lish', mmFill: 'To‘ldiring: ', mmBad: 'Tekshiring: ', mmLinkBad: 'Havola https:// bilan boshlanib, sayt manzili bo‘lsin',
      mmTgSeller: 'Mahsulotlaringiz TG-Bozorda turibdimi? Ular TG-Bozorda boshqariladi va bu yerda ham ko‘rinadi.', mmTgBtn: 'TG-Bozorni ochish',
      expired: 'Muddati o‘tdi', renew: 'Uzaytirish', renewed: 'So‘rov yana 30 kun ko‘rinadi', expT: 'Muddati o‘tgan so‘rovlar', mmNoCart: 'Bu bozorda savat yo‘q — sotuvchiga yozing',
      mmPrice: 'Narxni yozing', variants: 'Variantlar (vergul bilan)', mmAttrs: 'Ma’lumotlar juda uzun', mmKind: 'Bu bo‘limda bunday e’lon turi yo‘q'
    },
    ru: {
      search: 'Поиск объявлений и магазинов', searchPh: 'Найти объявление', newest: 'Новые объявления', addProduct: 'Добавить объявление', editProduct: 'Изменить объявление', myProducts: 'Мои объявления',
      banner1: NAME.ru, banner1s: MK.tagline.ru,
      kproduct: 'Товары', kservice: 'Услуги', krequest: 'Заявки', kvacancy: 'Вакансии',
      kproductL: 'Новое и б/у', kserviceL: 'Мастера и специалисты', krequestL: 'Задачи от клиентов', kvacancyL: 'Свободные места от работодателей',
      mmAllK: 'Все типы', mmAllL: 'Все объявления', mmMyReq: 'Мои заявки', reqPost: 'Откликнуться', reqReHint: 'Если изменить текст или фото, заявка снова пройдёт проверку.', mmReq: 'Заявка', reqOrder: 'Откликнуться', reqHi: 'Здравствуйте! Откликаюсь на вашу заявку в ' + NAME.ru + ':', reqAdd: 'Добавить заявку',
      reqHint: 'Заявка: напишите, что нужно, срок и бюджет. Ваш контакт не показывается. После проверки заявка появится в списке для исполнителей; если кто-то возьмётся, ответ придёт внутри приложения. Заявка живёт 30 дней.', reqVars: 'Дополнительно (через запятую)',
      perfHint: 'Чтобы ответить, добавьте свою услугу', reqLimit: 'Одновременно можно держать до 5 активных заявок',
      mmUnitHint: 'Цена за одну единицу — ниже выберите единицу измерения. Покупатель пишет вам напрямую, корзины нет.',
      reqSell: 'Я продаю, открыть магазин', reqBtn: 'Оставить заявку', reqWhat: 'Что именно нужно', reqDetails: 'Подробности (по желанию)', reqSend: 'Отправить заявку', reqSent: 'Заявка отправлена на проверку',
      mmClient: 'Чтобы продавать, заполните данные магазина в настройках выше. После проверки можно добавлять объявления.',
      mkL: 'Готовая или на заказ', mkAll: 'Все', mkReady: 'Готовая', mkOrder: 'На заказ',
      mmTo: 'до', specs: 'Характеристики', yes: 'Да', no: 'Нет', kindL: 'Тип объявления', addLink: '＋ Ссылка', tagsHint: 'через запятую',
      soonT: 'Скоро', soonBtn: 'Подписаться на канал', mmFill: 'Заполните: ', mmBad: 'Проверьте: ', mmLinkBad: 'Ссылка должна начинаться с https:// и вести на сайт',
      mmTgSeller: 'Ваши товары уже на TG-Bozor? Они управляются в TG-Bozor и видны здесь тоже.', mmTgBtn: 'Открыть TG-Bozor',
      expired: 'Срок истёк', renew: 'Продлить', renewed: 'Заявка снова видна 30 дней', expT: 'Заявки с истёкшим сроком', mmNoCart: 'На этом базаре нет корзины — напишите продавцу',
      mmPrice: 'Укажите цену', variants: 'Варианты (через запятую)', mmAttrs: 'Слишком много данных', mmKind: 'В этом разделе нет такого типа объявления'
    }
  };
  // площадка заявок (dizayn, it): кабинет — «профиль», а не «магазин»
  const XP = {
    uz: { myShop: 'Mening profilim', becomeSeller: 'Ijrochi bo‘lish', sellerForm: 'Profil ochish', shopEdit: 'Profil sozlamalari', shopName: 'Ism yoki studiya nomi', shops: 'Ijrochilar', allShops: 'Barcha ijrochilar', openShop: 'Profilni ko‘rish', shopLink: 'Profil havolasi (Instagram va kanal uchun)', banner2: 'Xizmatingizni 5 daqiqada qo‘shing', banner3: 'Topshiriq bormi?', banner3s: 'So‘rov qoldiring: tekshiruvdan keyin u ro‘yxatda chiqadi', reqSell: 'Men ijrochiman, profil ochish', adminSc: 'To‘ldirishga vaqt yo‘qmi? Rasm va narxlarni Telegramda @savdex_admin ga yuboring, profilingizni siz uchun yig‘ib beramiz' },
    ru: { myShop: 'Мой профиль', becomeSeller: 'Стать исполнителем', sellerForm: 'Создать профиль', shopEdit: 'Настройки профиля', shopName: 'Имя или название студии', shops: 'Исполнители', allShops: 'Все исполнители', openShop: 'Открыть профиль', shopLink: 'Ссылка на профиль (для Instagram и канала)', banner2: 'Добавьте свою услугу за 5 минут', banner3: 'Есть задача?', banner3s: 'Оставьте заявку: после проверки она появится в списке', reqSell: 'Я исполнитель, создать профиль', adminSc: 'Нет времени заполнять? Пришлите фото и цены в Telegram @savdex_admin, соберём профиль за вас' }
  };
  // базары товаров: на заявку отвечают продавцы, а не «исполнители»; свои подсказки в каждом
  const goods = !!KINDS.product;
  const XG = {
    mebel: { uz: { ph: 'Masalan: oshxona mebeli 3 m', hint: 'Buyurtma mebel: nima kerakligini yozing (masalan, oshxona 3 m yoki shkaf-kupe), o‘lcham, shahar, byudjet va muddat.' }, ru: { ph: 'Например: кухня 3 м', hint: 'Мебель на заказ: напишите, что нужно (например, кухня 3 м или шкаф-купе), размер, город, бюджет и срок.' } },
    material: { uz: { ph: 'Masalan: sement M400', hint: 'Nima kerakligini yozing: material, miqdori, yetkazib berish kerakmi, shahar, byudjet va muddat.' }, ru: { ph: 'Например: цемент М400', hint: 'Напишите, что нужно: материал, количество, нужна ли доставка, город, бюджет и срок.' } },
    texnika: { uz: { ph: 'Masalan: kir yuvish mashinasi', hint: 'Qaysi texnika kerakligini yozing: model, yangi yoki ishlatilgan, shahar, byudjet va muddat.' }, ru: { ph: 'Например: стиральная машина', hint: 'Напишите, какая техника нужна: модель, новая или б/у, город, бюджет и срок.' } }
  }[MK.id];
  if (goods && KINDS.request) [['uz', ' Aloqangiz ko‘rsatilmaydi. So‘rov 30 kun turadi. Tekshiruvdan keyin u sotuvchilar ko‘radigan ro‘yxatda chiqadi; kimdadir kerakli narsa bo‘lsa, javob ilova ichida keladi.', 'Javob berish uchun e’loningizni qo‘shing', 'Xaridorlar so‘rovlari'], ['ru', ' Ваш контакт не показывается. Заявка живёт 30 дней. После проверки она появится в списке для продавцов; если у кого-то есть нужное, ответ придёт внутри приложения.', 'Чтобы ответить, добавьте своё объявление', 'Что ищут покупатели']].forEach((x) => {
    const l = x[0];
    if (XG) X[l].reqHint = XG[l].hint + x[1];
    X[l].perfHint = x[2]; X[l].krequestL = x[3];
  });
  // инструкция продавца: те же названия кнопок, что на этом базаре
  const HS = {
    uz: {
      open: ['Do‘kon oching', '«Profil» → «Sotuvchi bo‘lish». Nomi, shahar, kategoriya va aloqa uchun @username yoki telefonni yozing. Do‘kon tekshiruvdan o‘tadi.'],
      cart: ['Yetkazib berish va kartani sozlang', '«Mening do‘konim» → ⚙️. Shaharlar va yetkazib berish narxini qo‘shing, xohlasangiz karta raqamini ham yozing.'],
      add: ['E’lon qo‘shing', '«E’lon qo‘shish» tugmasini bosing. Rasm, 30 soniyagacha video, nom va narxni kiriting. Yangi e’lon tekshiriladi, keyin bot sizga yozadi.'],
      link: ['Havolani tarqating', 'Do‘kon havolasini Instagram profiliga va kanalingizga qo‘ying. Tekshiruvdan o‘tgan e’londagi «Guruhlar uchun matn» tugmasi tayyor post beradi.'],
      orders: ['Buyurtmani qabul qiling', 'Buyurtma «Mening do‘konim»da chiqadi. «Qabul qilish»ni bosing va xaridorga yozing.'],
      talk: ['Xaridorlarga javob bering', 'Xaridor sizga to‘g‘ridan-to‘g‘ri yozadi. Ilova ichidagi xabarlar «Xabarlar»da turadi.'],
      sold: ['Sotdingizmi — belgilang', 'E’lonni oching va «Sotildi»ni bosing. «Sotuvga qaytarish» bilan yana chiqarish mumkin.'],
      lead: 'Do‘kon ochishdan birinchi sotuvgacha.'
    },
    ru: {
      open: ['Откройте магазин', '«Профиль» → «Стать продавцом». Напишите название, город, категорию и контакт: @username или телефон. Магазин проходит проверку.'],
      cart: ['Настройте доставку и карту', '«Мой магазин» → ⚙️. Добавьте города и цену доставки, по желанию — номер карты.'],
      add: ['Добавьте объявление', 'Нажмите «Добавить объявление». Фото, видео до 30 секунд, название и цена. Новое объявление проходит проверку, после неё бот напишет вам.'],
      link: ['Поделитесь ссылкой', 'Ссылку на магазин поставьте в профиль Instagram и в свой канал. Кнопка «Текст для групп» в проверенном объявлении даёт готовый пост.'],
      orders: ['Принимайте заказы', 'Заказ появится в «Мой магазин». Нажмите «Принять» и напишите покупателю.'],
      talk: ['Отвечайте покупателям', 'Покупатель пишет вам напрямую. Сообщения из приложения лежат в «Сообщениях».'],
      sold: ['Продали — отметьте', 'Откройте объявление и нажмите «Продано». Кнопка «Вернуть в продажу» покажет его снова.'],
      lead: 'От открытия магазина до первой продажи.'
    }
  };
  // площадка услуг: без доставки, заказов и чека
  const HSP = {
    uz: {
      open: ['Profil oching', '«Profil» → «Ijrochi bo‘lish». Ism yoki studiya nomi, shahar, kategoriya va aloqani yozing. Profil tekshiruvdan o‘tadi.'],
      add: ['Xizmatingizni qo‘shing', '«Mening profilim» → «E’lon qo‘shish». Nima qilishingizni va narxni yozing, ishlaringizni rasm yoki havola bilan ko‘rsating. Yangi e’lon tekshiriladi, keyin bot sizga yozadi.'],
      link: ['Havolani tarqating', 'Profil havolasini Instagram va kanalingizga qo‘ying. Tekshiruvdan o‘tgan e’londagi «Guruhlar uchun matn» tugmasi tayyor post beradi.'],
      talk: ['Mijozlarga javob bering', 'Mijoz sizga to‘g‘ridan-to‘g‘ri yozadi. Ilova ichidagi xabarlar «Xabarlar»da turadi. Mijozlar so‘rovlariga ham javob bering.'],
      sold: ['Xizmatni vaqtincha to‘xtatish', 'E’londagi «Sotuvdan olish» uni yashiradi, «Ko‘rsatish» qaytaradi.'],
      lead: 'Profil ochishdan birinchi mijozgacha.'
    },
    ru: {
      open: ['Создайте профиль', '«Профиль» → «Стать исполнителем». Напишите имя или название студии, город, категорию и контакт. Профиль проходит проверку.'],
      add: ['Добавьте услугу', '«Мой профиль» → «Добавить объявление». Напишите, что делаете и сколько стоит, покажите работы фото или ссылками. Новое объявление проходит проверку, после неё бот напишет вам.'],
      link: ['Поделитесь ссылкой', 'Ссылку на профиль поставьте в Instagram и в свой канал. Кнопка «Текст для групп» в проверенном объявлении даёт готовый пост.'],
      talk: ['Отвечайте клиентам', 'Клиент пишет вам напрямую. Сообщения из приложения лежат в «Сообщениях». Откликайтесь и на заявки клиентов.'],
      sold: ['Пауза в услуге', 'Кнопка «Снять с продажи» в объявлении прячет его, «Показать» возвращает.'],
      lead: 'От создания профиля до первого клиента.'
    }
  };
  ['uz', 'ru'].forEach((l) => {
    const h = goods ? HS[l] : HSP[l];
    X[l].helpS = (goods ? [h.open].concat(CART ? [h.cart] : [], [h.add, h.link, CART ? h.orders : h.talk, h.sold]) : [h.open, h.add, h.link, h.talk, h.sold]);
    X[l].helpLead = h.lead;
  });
  if (!goods) { XP.uz.pendingShop = 'Profilingiz tekshiruvda. Hozirdan xizmat qo‘shishingiz mumkin: u ham tekshiriladi.'; XP.ru.pendingShop = 'Профиль на проверке. Услуги можно добавлять уже сейчас: они тоже проходят проверку.'; }
  ['uz', 'ru'].forEach((l) => { Object.keys(T[l]).forEach((k) => { T[l][k] = rep(T[l][k], NAME[l]); }); Object.assign(T[l], X[l], KINDS.request && !goods ? XP[l] : {}); T[l].reqHint += l === 'uz' ? ' Matnga telefon raqamini yozmang.' : ' Не пишите телефон в тексте.'; });
  const de = document.documentElement.style; de.setProperty('--accent', MK.theme.accent); de.setProperty('--accent2', MK.theme.accent2); de.setProperty('--accent-soft', MK.theme.accent_soft);

  // ---------- вид объявления, поля ----------
  const tgKind = (c) => (c === 'xizmat' ? 'service' : c === 'ish' ? 'vacancy' : 'product');
  const kindOfCat = (id) => { const c = CAT.get(id); return c ? c.kinds[0] : KL[0]; };
  const kind = (p) => (p && p.kind && KINDS[p.kind] ? p.kind : p ? kindOfCat(p.cat) : KL[0]);
  const fieldsOf = (k, cat) => ((KINDS[k] && KINDS[k].fields) || []).filter((f) => !f.cats || f.cats.includes(cat));
  const field = (k, key) => ((KINDS[k] && KINDS[k].fields) || []).find((f) => f.key === key);
  const optL = (f, v) => { const o = f && f.options && f.options.find((x) => x.v === v); return o ? LL(o) : ''; };
  const has = (v) => v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && !v.length);
  const num = (n) => (Math.abs(n) >= 10000 ? Number(n).toLocaleString('ru-RU').replace(/[ ,]/g, ' ') : String(n).replace('.', ','));
  const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
  // на кнопке ссылки — адрес, а не только домен: t.me/имя
  const short = (u) => { try { const s = host(u) + new URL(u).pathname.replace(/\/$/, ''); return s.length > 24 ? s.slice(0, 23) + '…' : s; } catch (e) { return ''; } };
  function show(f, v) { // значение поля текстом (без HTML)
    if (f.type === 'enum') return optL(f, v);
    if (f.type === 'multi') return (Array.isArray(v) ? v : []).map((x) => optL(f, x)).filter(Boolean).join(', ');
    if (f.type === 'bool') return v === true ? t('yes') : v === false ? t('no') : '';
    if (f.type === 'number') return Number.isFinite(+v) ? num(+v) : '';
    if (f.type === 'dims') return Array.isArray(v) && v.length === 3 ? v.map((x) => num(+x)).join(' × ') : '';
    if (f.type === 'tags') return (Array.isArray(v) ? v : []).map(E.bi).join(', ');
    return typeof v === 'string' ? E.bi(v) : '';
  }
  const unitOf = (f) => { const m = /,\s*([^,]{1,12})$/.exec(LL(f)); return m ? m[1] : ''; }; // «Qalinligi, mm» → «mm»

  // ---------- живые объявления TG-Bozor (read-through, D20). Пока сервер не знает market — отбор здесь, по тем же правилам ----------
  // <feed-match> — тот же алгоритм, что server/bozor-api/feed.ts (normFeed, hasWord, feedCat); паритет проверяет markets_sync_test.ts
  const nrm = (s) => String(s == null ? '' : s).normalize('NFKC').toLowerCase().replace(/['`\u00b4\u02bb\u02bc\u02bd\u2018\u2019\u201b\u2032]/g, '').replace(/\s+/g, ' ').trim();
  const rxl = (l) => (l && l.length ? new RegExp('(?:^|[^\\p{L}\\p{N}])(?:' + l.map((k) => nrm(k).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'u') : null);
  const FEED = MK.feed ? { rules: MK.feed.rules.map((r) => ({ from: r.from, kw: rxl(r.kw), not: rxl(r.not), to: r.to })), hide: rxl(MK.feed.hide_kw) } : null;
  function feedCat(p) {
    if (!FEED || !p) return null;
    const txt = nrm((p.title_uz == null ? '' : p.title_uz) + ' ' + (p.title_ru == null ? '' : p.title_ru));
    if (FEED.hide && FEED.hide.test(txt)) return null;
    const r = FEED.rules.find((x) => x.from.includes(p.cat) && (!x.kw || x.kw.test(txt)) && !(x.not && x.not.test(txt)));
    const c = r && CAT.get(r.to), k = tgKind(p.cat);
    return c && c.kinds.includes(k) ? { cat: c.id, kind: k } : null;
  }
  // </feed-match>
  const mapTg = (p) => { const f = feedCat(p); if (!f) return false; p.kind = f.kind; p.cat = f.cat; p.src = 'tg'; p.attrs = {}; return true; };

  // ---------- готовность базара: нет токена бота / сервер ещё старый → «Tez orada» на действиях со входом ----------
  let ready = S.mmRd !== false; D.ready = ready;
  function setReady(v) { if (ready === v) return; ready = v; D.ready = v; S.mmRd = v; E.save(); setTimeout(E.rerender, 0); }
  const link = (param) => (ready ? 'https://t.me/' + MK.telegram.bot + '?startapp=' + param : MK.app_url + '?startapp=' + param);
  const chanBtn = () => (CHAN ? '<a class="btn" style="display:inline-block;padding:12px 22px" href="https://t.me/' + esc(CHAN) + '" target="_blank" rel="noopener">' + t('soonBtn') + '</a>' : '');
  const soon = (x) => '<div class="empty">' + art('soon', '⏳') + esc(LL(MK.texts.soon)) + '<br><br>' + chanBtn() + (x ? '<br><br>' + x : '') + '</div>';
  const soonPage = (title, tab) => E.header({ back: true, title: title }) + soon() + E.tabbar(tab || 'profile');

  // ---------- форма объявления: вид и поля ----------
  let fk = '', preKind = '', nLinks = {};
  const formOpen = () => route() === 'seller/add' || route() === 'seller/edit-p';
  let fpId = ''; // id объявления в форме «изменить» (app.js держит его в своей переменной editId)
  const curP = () => (route() === 'seller/edit-p' ? D.myProducts.find((x) => x.id === fpId) || null : null);
  const $ = (id) => document.getElementById(id);
  function formKinds(cat) { const c = CAT.get(cat) || MK.categories[0]; return D.me && !(D.me.shop && D.me.shop.id && !D.me.shop.client) ? c.kinds.filter((k) => k === 'request') : c.kinds; }
  const reqForm = () => formOpen() && !!$('n_cat') && formKind($('n_cat').value, curP()) === 'request';
  // раздел заявки, если его не подсказали: в базаре товаров «на заказ» или «другое», а не первый по списку
  const defCat = () => ((goods && ['buyurtma', 'boshqa'].map((id) => CAT.get(id)).find((c) => c && c.kinds.includes('request'))) || MK.categories.find((c) => c.kinds.includes('request'))).id;
  // заявка из поиска: что искали и где; живёт, пока открыта форма
  let ask = null;
  window.addEventListener('hashchange', () => { if (route() !== 'seller/add') { ask = null; preKind = ''; } });
  function formKind(cat, p) { const ks = formKinds(cat); return [fk, p && p.kind, preKind].find((k) => k && ks.includes(k)) || ks[0] || kindOfCat(cat); }
  const fid = (f, i) => 'a_' + f.key + (i === undefined ? '' : '_' + i);
  function fieldHtml(f, v) {
    const lab = esc(LL(f)) + (f.required ? ' *' : ''), id = fid(f);
    if (f.type === 'enum') return '<div class="field"><label for="' + id + '">' + lab + '</label><select id="' + id + '"><option value="">—</option>' + f.options.map((o) => '<option value="' + esc(o.v) + '"' + (v === o.v ? ' selected' : '') + '>' + esc(LL(o)) + '</option>').join('') + '</select></div>';
    if (f.type === 'multi') return '<fieldset class="field mmfs"><legend>' + lab + '</legend><div class="mmchk">' + f.options.map((o, i) => '<label><input type="checkbox" id="' + fid(f, i) + '"' + (Array.isArray(v) && v.includes(o.v) ? ' checked' : '') + '> ' + esc(LL(o)) + '</label>').join('') + '</div></fieldset>';
    if (f.type === 'bool') return f.required ? '<div class="field"><label for="' + id + '">' + lab + '</label><select id="' + id + '"><option value="">—</option><option value="1"' + (v === true ? ' selected' : '') + '>' + t('yes') + '</option><option value="0"' + (v === false ? ' selected' : '') + '>' + t('no') + '</option></select></div>'
      : '<label class="row small chk mmbool"><input type="checkbox" id="' + id + '"' + (v === true ? ' checked' : '') + '> ' + lab + '</label>';
    if (f.type === 'number') return '<div class="field"><label for="' + id + '">' + lab + '</label><input id="' + id + '" type="number" inputmode="decimal"' + (f.min != null ? ' min="' + f.min + '"' : '') + (f.max != null ? ' max="' + f.max + '"' : '') + ' value="' + (has(v) ? esc(v) : '') + '"></div>';
    if (f.type === 'dims') return '<fieldset class="field mmfs"><legend>' + lab + '</legend><div class="mmdims">' + [0, 1, 2].map((i) => '<input id="' + fid(f, i) + '" type="number" inputmode="decimal" aria-label="' + esc(LL(f)) + ' ' + (i + 1) + '" value="' + (Array.isArray(v) && has(v[i]) ? esc(v[i]) : '') + '">').join('<span aria-hidden="true">×</span>') + '</div></fieldset>';
    if (f.type === 'links') {
      const l = Array.isArray(v) ? v : [], max = f.max || 5, n = Math.min(max, Math.max(nLinks[f.key] || 0, l.length + (l.length ? 0 : 1), 1));
      return '<fieldset class="field mmfs"><legend>' + lab + '</legend>' + Array.from({ length: n }, (x, i) => '<input id="' + fid(f, i) + '" type="url" inputmode="url" maxlength="200" placeholder="https://" aria-label="' + esc(LL(f)) + ' ' + (i + 1) + '" value="' + esc(l[i] || '') + '"' + (i ? ' style="margin-top:6px"' : '') + '>').join('') + (n < max ? '<button class="link small" style="margin-top:6px" data-mmaddl="' + esc(f.key) + ':' + n + '">' + t('addLink') + '</button>' : '') + '</fieldset>';
    }
    if (f.type === 'tags') return '<div class="field"><label for="' + id + '">' + lab + ' <span class="muted">(' + t('tagsHint') + ')</span></label><input id="' + id + '" maxlength="300" value="' + esc(Array.isArray(v) ? v.join(', ') : '') + '"></div>';
    return '<div class="field"><label for="' + id + '">' + lab + '</label><input id="' + id + '" maxlength="' + (f.max || 80) + '" value="' + esc(typeof v === 'string' ? v : '') + '"></div>';
  }
  // поля формы: выбор вида, обязательные — на первом экране, остальные — в «Дополнительно»
  function formParts(cat, p) {
    const k = formKind(cat, p), ks = formKinds(cat), a = (p && p.attrs) || {}, list = fieldsOf(k, cat), opt = list.filter((f) => !f.required);
    const seg = ks.length > 1 ? '<div class="field"><label>' + t('kindL') + '</label><div class="mmseg" role="group">' + ks.map((x) => '<button type="button" data-mmk="' + x + '" class="' + (x === k ? 'on' : '') + '" aria-pressed="' + (x === k) + '">' + t('k' + x) + '</button>').join('') + '</div></div>' : '';
    const html = (l) => l.map((f) => fieldHtml(f, a[f.key])).join('');
    return { seg: seg, req: html(list.filter((f) => f.required)), opt: html(opt), product: k === 'product', rq: k === 'request', ph: XG ? XG[S.lang === 'uz' ? 'uz' : 'ru'].ph : '', filled: opt.some((f) => has(a[f.key]) && a[f.key] !== false) };
  }
  const RX_LINK = /(https?:\/\/|www\.|t\.me\/|@[a-z0-9_]{4,})/i;
  const okUrl = (u) => { if (u.length > 200 || !/^https:\/\//i.test(u)) return false; try { const x = new URL(u); return !x.username && !x.port && !/^\d+(\.\d+){3}$/.test(x.hostname) && !x.hostname.startsWith('[') && !/(^|\.)xn--/.test(x.hostname) && x.hostname.includes('.'); } catch (e) { return false; } };
  function stop(key, msg, f) { E.fieldErr(key, msg + (f ? LL(f) : '')); const e = new Error('mm'); e.mm = 1; throw e; }
  function formData(body) { // поля вида → attrs; проверки как на сервере (DESIGN §2)
    const cat = body.cat, k = formKind(cat, D.myProducts.find((x) => x.id === body.id)), K = KINDS[k] || {}, attrs = {};
    if ((K.price_mode === 'fixed' || K.price_mode === 'per_unit') && !(+body.price > 0)) stop('n_price', t('mmPrice'));
    for (const f of fieldsOf(k, cat)) {
      const id = fid(f), el = $(id); let v;
      if (f.type === 'enum') v = el && el.value ? el.value : undefined;
      else if (f.type === 'multi') v = f.options.filter((o, i) => { const c = $(fid(f, i)); return c && c.checked; }).map((o) => o.v);
      else if (f.type === 'bool') v = !el ? undefined : el.type === 'checkbox' ? el.checked : el.value === '1' ? true : el.value === '0' ? false : undefined;
      else if (f.type === 'number') { const s = el ? el.value.trim().replace(',', '.') : ''; if (s) { v = Math.round(+s * 100) / 100; if (!Number.isFinite(v) || (f.min != null && v < f.min) || (f.max != null && v > f.max)) stop(id, t('mmBad'), f); } }
      else if (f.type === 'dims') { const l = [0, 1, 2].map((i) => { const c = $(fid(f, i)); return c ? c.value.trim().replace(',', '.') : ''; }); if (l.some(Boolean)) { v = l.map(Number); if (v.some((x) => !l.every(Boolean) || !Number.isFinite(x) || (f.min != null && x < f.min) || (f.max != null && x > f.max))) stop(fid(f, 0), t('mmBad'), f); } }
      else if (f.type === 'links') { v = []; for (let i = 0; $(fid(f, i)); i++) { const u = $(fid(f, i)).value.trim(); if (!u) continue; if (!okUrl(u)) stop(fid(f, i), t('mmLinkBad')); if (!v.includes(u)) v.push(u); } v = v.slice(0, f.max || 5); }
      else if (f.type === 'tags') { const seen = new Set(); v = (el ? el.value : '').split(',').map((x) => x.trim()).filter((x) => x && !seen.has(x.toLowerCase()) && seen.add(x.toLowerCase())); if (v.some((x) => Array.from(x).length > (f.max_len || 30) || RX_LINK.test(x))) stop(id, t('mmBad'), f); v = v.slice(0, f.max || 10); }
      else { v = el ? el.value.trim() : ''; if (v && (Array.from(v).length > (f.max || 80) || RX_LINK.test(v))) stop(id, t('mmBad'), f); if (!v) v = undefined; }
      if (!has(v)) { if (f.required && f.type !== 'bool') stop(f.type === 'multi' || f.type === 'dims' || f.type === 'links' ? fid(f, 0) : id, t('mmFill'), f); if (f.required && f.type === 'bool') stop(id, t('mmFill'), f); continue; }
      attrs[f.key] = v;
    }
    if (JSON.stringify(attrs).length > 3000) stop('n_descr', t('mmAttrs'));
    return { kind: k, attrs: attrs };
  }

  // ---------- хуки app.js ----------
  const H = {
    kind: kind,
    fields: formParts,
    edit: (id) => { fk = ''; nLinks = {}; fpId = id; ask = null; preKind = ''; }, // форму открывает app.js сам («Показать» без обязательных полей)
    state: (v) => { if (v === undefined) return { fk: fk, nl: nLinks }; fk = v.fk || ''; nLinks = v.nl || {}; return null; }, // для черновика
    pm: (o, p) => { o.kind = p.kind || ''; o.attrs = p.attrs && typeof p.attrs === 'object' && !Array.isArray(p.attrs) ? p.attrs : {}; o.exp = p.expires_at || null; o.src = p.src || ''; o.client = !!p.client; return o; },
    isS: (p) => !!p && !(kind(p) === 'product' && CART),
    isJ: (p) => !!p && kind(p) === 'vacancy',
    K: (p, k) => {
      const kd = typeof p === 'string' ? (formOpen() ? formKind(p, curP()) : kindOfCat(p)) : kind(p);
      if (k === 'T') return typeof p === 'string' && !formOpen() ? L(E.catById(p)) : t('k' + kd);
      if (k === 'Lead') return t('k' + kd + 'L');
      if (k === 'Empty') { const e = MK.texts.empty; return LL((kd === 'vacancy' && e.vacancies) || (kd === 'service' && e.services) || (kd === 'request' && e.requests) || e.category); }
      if (k === 'Price') return LL(KINDS[kd] && KINDS[kd].price_label) || t('price');
      const m = { vacancy: 'job', service: 'svc', request: 'req' }[kd];
      if (kd === 'product') return t({ Add: 'addProduct', Hint: 'mmUnitHint', Vars: 'variants', Order: 'writeSeller', Hi: 'askHi' }[k] || 'svc' + k);
      if (m === 'req' && !T.uz['req' + k]) return t('svc' + k);
      return t(m + k);
    },
    pr: (p) => {
      const k = kind(p), mode = (KINDS[k] && KINDS[k].price_mode) || 'fixed', a = p.attrs || {}, m = E.money(p.price);
      const u = (key) => optL(field(k, key), a[key]);
      if ((mode === 'fixed' || mode === 'per_unit') && !(p.price > 0)) return t('negot');
      if (mode === 'fixed') return m;
      if (mode === 'per_unit') { const x = u('unit'); return m + (x ? ' / ' + x : ''); }
      if (!(p.price > 0)) return t('negot');
      const x = u('price_unit'), suf = x ? ' / ' + x : '';
      if (mode === 'budget') return (uz() ? m + t('mmTo') : t('mmTo') + ' ' + m) + suf;
      return (uz() ? m + t('svcFrom') : t('svcFrom') + ' ' + m) + suf;
    },
    plural: (n) => { if (uz()) return n + ' e’lon'; const m = n % 10, h = n % 100; return n + ' ' + (m === 1 && h !== 11 ? 'объявление' : m >= 2 && m <= 4 && (h < 12 || h > 14) ? 'объявления' : 'объявлений'); },
    link: link,
    invite: (s) => 'Assalomu alaykum! ' + NAME.uz + 'da «' + s.name + '» do‘koningizni ochdik va e’lonlaringizni qo‘ydik. Havolani oching, do‘kon sizniki bo‘ladi.\n\nЗдравствуйте! Мы открыли ваш магазин «' + s.name + '» в ' + NAME.ru + ' и добавили объявления. Откройте ссылку, и магазин станет вашим:\n' + link('c_' + s.claim),
    req: (action, body) => {
      // req: 1 — this client can show buyer requests; without it the server leaves them out of the bazaars of goods
      if (action === 'catalog' || (action === 'view' && body && body.full)) return Object.assign({ req: 1 }, body);
      if (action !== 'saveProduct' || !body) return body;
      if (body.hidden && body.title_uz === undefined && body.title_ru === undefined) return body; // только снять с продажи: форму не читаем
      if (formOpen() && !body.renew) return Object.assign({}, body, formData(body));
      const p = body.id && D.myProducts.find((x) => x.id === body.id); // «скрыть/показать»: вид и поля — те, что уже сохранены
      return p ? Object.assign({ kind: kind(p), attrs: p.attrs || {} }, body) : body;
    },
    got: (action, body, j) => {
      if (action === 'catalog' && j && j.same) return j;
      if (action === 'catalog' && j) {
        const legacy = j.market === undefined; // сервер v13: market не знает, прислал весь TG-Bozor
        setReady(legacy ? false : j.ready !== false);
        if (legacy && body && body.top) { const e = new Error('legacy'); e.code = 1; throw e; } // первая порция по всему TG-Bozor почти пуста — сразу полный каталог
        if (!Array.isArray(j.products) || !Array.isArray(j.shops)) return j;
        j.products = j.products.filter((p) => p && (p.src ? true : legacy ? mapTg(p) : ((p.src = MK.id), true)));
        if (legacy) { const ids = new Set(j.products.map((p) => p.shop)); j.shops = j.shops.filter((s) => s && ids.has(s.id)); }
      }
      if (action === 'view' && j && j.product && !j.product.src) {
        if (j.market !== undefined) j.product.src = MK.id;
        else if (!mapTg(j.product)) { const e = new Error('product'); e.code = 404; throw e; } // в этом базаре такого объявления нет
      }
      if (action === 'me' && j && j.market === undefined) setReady(false);
      return j;
    },
    err: (e) => { if (e && (e.message === 'market_not_ready' || e.message === 'market_off')) setReady(false); },
    ready: () => ready,
    soon: soon,
    fail: (e) => {
      const m = (e && e.message) || '';
      if (e && e.mm) return true;
      if (m === 'market_not_ready' || m === 'market_off') { toast(t('soonT') + ': ' + LL(MK.texts.soon), '⏳'); return true; }
      if (m === 'nocart') { toast(t('mmNoCart'), '💬'); return true; }
      if (m === 'performer') { toast(t('perfHint'), 'ℹ️'); return true; }
      if (m === 'kind') { toast(t('mmKind'), '⚠️'); return true; }
      if (m === 'attrs') { toast(t('mmAttrs'), '⚠️'); return true; }
      if (m === 'price') { E.fieldErr('n_price', t('mmPrice')); return true; }
      if (m === 'limit' && formOpen()) { toast(t('reqLimit'), '⚠️'); return true; }
      const a = /^attr:([a-z0-9_]+)$/.exec(m);
      if (a) { const f = KL.map((k) => field(k, a[1])).find(Boolean); E.fieldErr($('a_' + a[1]) ? 'a_' + a[1] : 'a_' + a[1] + '_0', t('mmFill') + (f ? LL(f) : a[1])); return true; }
      return false;
    },
    logo: () => { const n = LL(NAME), i = n.lastIndexOf(' '), mk = { mebel: 'i-sofa', dizayn: 'i-palette', texnika: 'i-device-mobile', material: 'i-wall', it: 'i-device-laptop' }[MK.id]; return '<div class="logo mmlogo">' + (window.bzIco && mk ? '<i class="mk" aria-hidden="true">' + I(mk) + '</i>' : '') + '<span>' + (i > 0 ? esc(n.slice(0, i)) + ' <b>' + esc(n.slice(i + 1)) + '</b>' : esc(n)) + '</span></div>'; },
    tab: (id) => id !== 'cart' || CART,
    cline: (p) => {
      const k = kind(p), a = p.attrs || {}, parts = [];
      fieldsOf(k, p.cat).forEach((f) => {
        if (!f.card || (k === 'request' && f.key === 'city') || f.key === 'unit' || f.key === 'price_unit' || !has(a[f.key]) || parts.length >= 3) return;
        if (f.type === 'bool') { if (a[f.key] === true) parts.push(LL(f)); return; }
        const s = show(f, a[f.key]); if (!s) return;
        parts.push(f.type === 'number' ? (unitOf(f) ? s + ' ' + unitOf(f) : LL(f) + ': ' + s) : s);
      });
      // заявку без фото называет сама заглушка, второй раз не пишем
      const rq = k === 'request' && ((p.photos && p.photos[0]) || p.pn > 0) ? '<span class="mmrq">' + t('mmReq') + '</span>' : '';
      return rq || parts.length ? '<div class="mmcl">' + rq + esc(parts.join(' · ')) + '</div>' : '';
    },
    reqForm: reqForm,
    ask: () => { // раздел: из списка, иначе раздел магазина, если в нём бывают заявки, иначе первый такой
      if (!ask) return null;
      const can = (id) => { const c = CAT.get(id); return !!c && c.kinds.includes('request'); }, sh = D.me && D.me.shop;
      return { title: ask.title, cat: ask.cat || (sh && can(sh.cat) ? sh.cat : defCat()) };
    },
    city: (p) => (kind(p) === 'request' && p.attrs && p.attrs.city) || '',
    anywhere: (p) => kind(p) === 'request' && !!p.attrs && p.attrs.city === 'Butun O‘zbekiston',
    key: () => '|' + F.kind + '|' + F.mk + '|' + JSON.stringify(F.at || {}),
    reqList: () => F.kind === 'request',
    reqOnly: (sh) => goods && !!(sh && sh.client), // a buyer's profile: requests only, no shop
    reqEmpty: () => LL(MK.texts.empty.requests) || t('nothing'),
    // кнопка «Оставить заявку»: на пустом результате и над списком заявок
    askBtn: (q, cat, empty) => {
      if (!KINDS.request || (!empty && F.kind !== 'request')) return '';
      const c = CAT.get(cat);
      // список заявок: продавцу без магазина тоже есть что нажать
      const sh = D.me && D.me.shop, sell = F.kind === 'request' && !(sh && !sh.client) && !(E.tg && !D.me);
      return '<button class="btn mmask" data-newp="1" data-mmask="' + esc(c && c.kinds.includes('request') ? c.id : '') + '" data-mmq="' + esc(String(q || '').slice(0, 120)) + '">' + t('reqBtn') + '</button>' +
        (sell ? '<button class="btn ghost mmask mmsell" data-go="#seller">' + t('reqSell') + '</button>' : '');
    },
    intent: () => (KINDS.request && (fk === 'request' || preKind === 'request') ? 'post' : ''), // для ссылки «Открыть в Telegram» из браузера
    sw: () => (MK.id !== 'mebel' ? '' : '<span class="mmsw" role="group" aria-label="' + esc(t('mkL')) + '">' + [['', t('mkAll')], ['ready', t('mkReady')], ['order', t('mkOrder')]].map((x) => '<button type="button" data-mmsw="' + x[0] + '" class="' + (F.mk === x[0] ? 'on' : '') + '" aria-pressed="' + (F.mk === x[0]) + '">' + x[1] + '</button>').join('') + '</span>'),
    fits: (p) => {
      if (F.kind && kind(p) !== F.kind) return false;
      // в базарах товаров заявки не смешиваются с товарами: своя плитка и свой тип в фильтрах (поиск их находит)
      if (goods && !F.kind && !(E.V._q || '').trim() && kind(p) === 'request') return false;
      // мебель: «на заказ» — раздел «Buyurtma asosida» и карточки услуг; «готовая» — остальные товары
      if (F.mk) { const k = kind(p), order = p.cat === 'buyurtma' || k === 'service'; if (k === 'request' || F.mk === 'order' ? !order : order || k !== 'product') return false; }
      return fitsAt(p, F.at || {});
    },
    fN: () => Object.keys(F.at || {}).length + (F.mk ? 1 : 0),
    chips: (c) => { const el = $('mmf'), h = el && attrChips(c); if (el) el.innerHTML = h || ''; },
    inAll: (p, q) => !!q || !!F.kind || kind(p) !== 'vacancy'
  };
  F.kind = ''; F.at = {}; F.mk = '';
  const toast = E.toast;

  // ---------- экраны ----------
  const o = Object.assign({}, V);
  const mainCard = () => '<div class="sec"><button class="svcb" data-tgl="https://t.me/tgbozor_uz_bot?startapp=home" style="width:100%"><i>' + I('🛍') + '</i><div><b>' + t('moreMain') + '</b><small>' + t('moreMainS') + '</small></div></button></div>';
  const toHome = () => { setTimeout(() => location.replace('#home'), 0); return V.home(); };
  const byKind = () => { const by = {}; D.products.forEach((p) => { (by[kind(p)] = by[kind(p)] || []).push(p); }); Object.keys(by).forEach((k) => { by[k] = E.topFirst(by[k].sort((a, b) => b.created - a.created)); }); return by; };
  const homeCats = () => E.catTop(MK.categories.filter((c) => c.kinds[0] !== 'vacancy'));
  const MAIN = KINDS.product ? 'product' : 'service';
  const kindBtns = () => { const l = KL.filter((k) => k !== MAIN); if (!l.length) return ''; const ico = { service: '🛠️', request: '📝', vacancy: '💼' }; return '<div class="sec" style="padding-top:0;padding-bottom:0"><div class="svcrow' + (l.length > 2 ? ' mm3' : '') + '"' + (l.length === 1 ? ' style="grid-template-columns:1fr"' : '') + '>' + l.map((k) => '<button class="svcb" data-mmgo="' + k + '"><i>' + I(ico[k]) + '</i><div><b>' + t('k' + k) + '</b><small>' + t('k' + k + 'L') + '</small></div></button>').join('') + '</div></div>'; };
  V.home = () => {
    // the type picked by a home tile must not outlive the list: from the home page everything is searched again
    if (F.kind) { F.kind = ''; F.at = {}; }
    const hd = E.header({ search: true }) + E.homeHero() + E.partBar(), top = E.homeBanners() + kindBtns(), cats = homeCats();
    // разделы сразу под поиском, под ними баннер, потом новые объявления (решение владельца 25.12)
    if (!D.loaded && !D.part) return hd + cats + top + '<div class="sec newest" aria-busy="true"><div class="h2">' + t('newest') + '</div>' + E.skelGrid(4) + '</div>' + E.rulesFoot() + E.tabbar('home');
    if (E.noData()) return hd + E.errBlock() + cats + top + E.rulesFoot() + E.tabbar('home');
    const by = byKind(), main = by[MAIN] || [];
    if (!D.products.length && !D.part) return hd + cats + top + '<div class="empty">' + art('shop', esc(MK.emoji)) + esc(LL(MK.texts.empty.home)) + '<br><br><button class="btn" style="padding:12px 22px" data-go="#seller">' + t('becomeSeller') + '</button></div>' + mainCard() + E.rulesFoot() + E.tabbar('home');
    const more = (k) => '<a href="#catalog" data-mmgo="' + k + '">' + t('seeAll') + ' ›</a>';
    const secs = KL.filter((k) => k !== MAIN && (by[k] || []).length).map((k) => '<div class="sec" style="padding-top:4px"><div class="h2">' + t('k' + k) + more(k) + '</div>' + E.grid(by[k].slice(0, 4)) + '</div>').join('');
    const pop = MAIN === 'product' && main.length > 6 && main.some((p) => p.sold > 0) && !D.part ? '<div class="sec"><div class="h2">' + t('popular') + '</div>' + E.grid(main.slice().sort((a, b) => b.sold - a.sold).slice(0, 10)) + '</div>' : '';
    const shops = E.IX.shops.filter((s) => !s.client);
    return hd + cats + top + (main.length ? '<div class="sec newest"><div class="h2">' + t('newest') + more(MAIN) + '</div>' + E.grid(main.slice(0, 6)) + '</div>' : '') + secs +
      (shops.length && !D.part ? '<div class="sec"><div class="h2">' + t('shops') + '</div><div class="chips" style="padding:0">' + shops.slice(0, 20).map((s) => '<button class="chip" data-go="#shop/' + esc(s.id) + '">' + I(s.emoji || '🏪') + ' ' + esc(E.snm(s)) + '</button>').join('') + (shops.length > 20 ? '<button class="chip on" data-go="#shops">' + t('allShops') + ' ›</button>' : '') + '</div></div>' : '') + pop + (D.products.length < 20 && !D.part ? mainCard() : '') + E.rulesFoot() + E.tabbar('home');
  };
  const fitsAt = (p, at) => Object.keys(at).every((key) => { const v = (p.attrs || {})[key], w = at[key]; return w === true ? v === true : Array.isArray(v) ? v.includes(w) : v === w; });
  function attrChips(c) { // null — у раздела нет полей-фильтров
    const cat = CAT.get(c), kl = cat ? cat.kinds : KL, seen = new Set(), list = [];
    (F.kind ? [F.kind] : kl).forEach((k) => ((KINDS[k] && KINDS[k].fields) || []).forEach((f) => {
      if (!f.filter || seen.has(f.key) || (cat && f.cats && !f.cats.includes(cat.id))) return; seen.add(f.key);
      if (f.type === 'bool') list.push([f.key, true, LL(f), f.key + ':1']);
      if (f.type === 'enum' || f.type === 'multi') f.options.forEach((x) => list.push([f.key, x.v, LL(x), f.key + ':' + x.v]));
    }));
    if (!list.length) return null;
    const at = F.at; let base;
    F.at = {}; try { base = E.pickList(c); } finally { F.at = at; }
    return list.map((x) => {
      const on = at[x[0]] === x[1], want = Object.assign({}, at); want[x[0]] = x[1];
      const n = base.reduce((a, p) => a + (fitsAt(p, want) ? 1 : 0), 0);
      return n || on ? '<button class="chip ' + (on ? 'on' : '') + '" data-mmf="' + esc(x[3]) + '" aria-pressed="' + on + '">' + esc(x[2]) + ' · ' + n + '</button>' : '';
    }).join('');
  }
  V.catalog = (c) => {
    let h = o.catalog(c);
    if (!D.loaded || E.noData()) return h;
    const cat = CAT.get(c), kl = cat ? cat.kinds : KL;
    // ряд типов: пока тип не выбран — внутри «Фильтров», выбранный — на виду, чтобы его было легко снять
    if (kl.length > 1) { const at = F.kind ? '<div class="chips" id="frow">' : '<div class="chips" id="fbar">'; h = h.replace(at, '<div class="chips mmk" role="group" aria-label="' + esc(t('kindL')) + '"><button class="chip ' + (!F.kind ? 'on' : '') + '" data-mmkind="">' + t('mmAllK') + '</button>' + kl.map((k) => '<button class="chip ' + (F.kind === k ? 'on' : '') + '" data-mmkind="' + k + '">' + t('k' + k) + '</button>').join('') + '</div>' + at); }
    const chips = attrChips(c);
    if (chips !== null) h = h.replace('<div class="chips" id="fbar">', '<div class="chips" id="mmf">' + chips + '</div><div class="chips" id="fbar">');
    return h;
  };
  V.p = (id) => {
    let h = o.p(id); const p = E.prodById(id); if (!p) return h;
    const k = kind(p), a = p.attrs || {}, rows = fieldsOf(k, p.cat).filter((f) => has(a[f.key])).map((f) => {
      const v = f.type === 'links' ? '<span class="mmlinks">' + a[f.key].filter(okUrl).map((u) => '<button class="chip" data-mmlink="' + esc(u) + '">' + I('🔗') + ' ' + esc(short(u)) + '</button>').join('') + '</span>' : esc(show(f, a[f.key]));
      // у ссылок скобки — подсказка тому, кто заполняет: покупателю не нужна
      return v ? '<div><dt>' + esc(LL(f).replace(f.type === 'links' ? /\s*\([^)]*\)/ : /\s*\((?:например|masalan)[^)]*\)/i, '')) + '</dt><dd>' + v + '</dd></div>' : '';
    }).join('');
    const sp = (k === 'request' ? '<div style="margin:-4px 0 10px"><span class="mmrq">' + t('mmReq') + '</span></div>' : '') + (rows ? '<div class="mmspecs"><div class="h2">' + t('specs') + '</div><dl>' + rows + '</dl></div>' : '');
    if (sp) h = h.replace('<!--specs-->', () => sp);
    const sh = E.shopById(p.shop); if (sh && sh.client) h = h.replace('<button class="shopbox" data-go="#shop/' + sh.id + '"', '<button class="shopbox" disabled');
    return h;
  };
  V.cart = () => (CART ? o.cart() : toHome());
  V.checkout = () => (CART ? o.checkout() : toHome());
  V.ok = () => (CART ? o.ok() : toHome());
  V.admin = () => (ready ? o.admin() : soonPage(t('admin')));
  V.chats = () => (ready ? o.chats() : soonPage(t('chats'), 'chats'));
  V.chat = (a, b, c) => (ready ? o.chat(a, b, c) : soonPage(t('chats'), 'chats'));
  V.orders = () => (ready || !E.tg ? o.orders() : soonPage(t('myOrders')));
  V.profile = () => { const h = o.profile(); return ready ? h : h.replace(/<div class="note tgnote">[\s\S]*?<\/div>/, '<div class="note">' + I('⏳') + ' ' + esc(LL(MK.texts.soon)) + '</div>'); };
  V.seller = (a) => {
    if (!ready) return soonPage(t('myShop'));
    if (!E.tg || !D.me || D.me.error) return o.seller(a);
    let h;
    if ((a === 'add') && !D.me.shop && KINDS.request) { // заявка без магазина: профиль клиента создаст сервер (DESIGN §4.6)
      const first = (ask && CAT.get(ask.cat)) || CAT.get(defCat());
      D.me.shop = { id: '', cat: first.id, status: 'ok', name: '' }; fk = 'request';
      try { h = o.seller(a); } finally { D.me.shop = null; }
    } else h = o.seller(a);
    if (!a && D.me.shop) {
      const now = Date.now(), ex = D.myProducts.filter((p) => kind(p) === 'request' && p.exp && Date.parse(p.exp) <= now);
      const at = goods && D.me.shop.client ? '<div class="h2" style="margin-top:18px">' : '<div class="h2">' + t('incoming') + '</div>';
      if (ex.length) h = h.replace(at, '<div class="h2"><span>' + I('⌛') + ' ' + t('expT') + '</span></div>' + ex.map((p) => '<div class="ocard"><div class="oh"><b>' + esc(L(p)) + '</b><span class="st rejected">' + t('expired') + '</span></div><button class="btn ghost" style="margin-top:8px" data-mmrenew="' + esc(p.id) + '">' + t('renew') + '</button></div>').join('') + at);
    }
    if (!D.me.shop && (!a || a === 'edit')) h = h.replace('<div class="sec">', '<div class="sec"><div class="note">' + I('ℹ') + ' ' + t('mmTgSeller') + '<br><a class="link" href="https://t.me/tgbozor_uz_bot" target="_blank" rel="noopener">' + t('mmTgBtn') + ' ›</a></div>');
    return h;
  };
  V.help = () => E.header({ back: true, title: t('help') }) + '<div class="sec"><div class="muted" style="margin-bottom:14px">' + t('helpLead') + '</div>' +
    t('helpS').map((x, i) => '<div class="hstep"><div class="hn">' + (i + 1) + '</div><div><b>' + x[0] + '</b><p>' + E.th(x[1]) + '</p></div></div>').join('') +
    '<div class="h2">' + t('helpRules') + '</div><ul class="hrules">' + t('helpR').map((x) => '<li>' + x + '</li>').join('') + '<li>' + t('rules') + '</li></ul>' +
    '<div class="row" style="gap:8px;margin-top:14px"><button class="btn" data-go="#seller">' + (D.me && D.me.shop ? t('myShop') : t('becomeSeller')) + '</button><button class="btn sec2" data-shareh="1" aria-label="' + t('helpShare') + '">' + '<span class="io" data-g="🔗">' + I('🔗') + '</span></button></div></div>' + E.tabbar('profile');

  // ---------- клики (фаза захвата: раньше общего обработчика app.js) ----------
  const openUrl = (u) => { if (E.tg) E.tg.openLink(u); else window.open(u, '_blank', 'noopener'); };
  document.addEventListener('click', async (e) => {
    const el = e.target.closest('[data-mmsw],[data-mmkind],[data-mmf],[data-mmgo],[data-mmlink],[data-mmk],[data-mmaddl],[data-mmrenew],[data-shareh],[data-svc],[data-flt],[data-newp],[data-editp],[data-dupp]');
    if (!el) return;
    const d = el.dataset, done = () => { e.preventDefault(); e.stopPropagation(); };
    if (d.flt === 'reset') { F.at = {}; F.mk = ''; return; } // дальше — общий сброс фильтров
    if (d.flt !== undefined) return;
    if (d.newp !== undefined || d.editp !== undefined) {
      fk = ''; nLinks = {}; fpId = d.editp || ''; ask = null; preKind = '';
      if (d.mmask !== undefined) { ask = { title: d.mmq || '', cat: d.mmask }; fk = 'request'; }
      return; // дальше — общий обработчик app.js: открывает форму
    }
    if (d.dupp !== undefined) { const src = D.myProducts.find((x) => x.id === d.dupp); fk = src ? kind(src) : ''; fpId = ''; return; } // копия: вид тот же, поля вернёт restoreForm
    if (d.mmsw !== undefined) { done(); F.mk = d.mmsw; F.kind = ''; F.at = {}; E.haptic(); E.render(); return; }
    if (d.mmkind !== undefined) { done(); F.kind = d.mmkind; F.at = {}; F.mk = ''; E.haptic(); E.render(); return; }
    if (d.mmf) { done(); const i = d.mmf.indexOf(':'), key = d.mmf.slice(0, i), v = d.mmf.slice(i + 1), w = v === '1' && !KL.some((k) => (field(k, key) || {}).type === 'enum') ? true : v; if (F.at[key] === w) delete F.at[key]; else F.at[key] = w; E.haptic(); E.render(); return; }
    if (d.mmgo) { done(); F.kind = d.mmgo; F.at = {}; F.mk = ''; location.hash = '#catalog'; return; }
    if (d.mmlink) { done(); if (okUrl(d.mmlink)) openUrl(d.mmlink); return; }
    if (d.mmk) { done(); fk = d.mmk; E.rerender(); return; }
    if (d.mmaddl) { done(); const [k, n] = d.mmaddl.split(':'); nLinks[k] = +n + 1; E.rerender(); const f = $('a_' + k + '_' + n); if (f) f.focus(); return; }
    if (d.mmrenew) {
      done(); const p = D.myProducts.find((x) => x.id === d.mmrenew); if (!p) return; el.disabled = true;
      try { const r = await E.api('saveProduct', { id: p.id, renew: 1, hidden: false, kind: 'request', attrs: p.attrs, title_uz: p.uz, title_ru: p.ru, price: p.price, old_price: p.old, stock: p.stock, cat: p.cat, vars: p.vars, descr: p.descr, photos: p.photos, video: p.video, video_link: p.vlink, emoji: p.e }); p.exp = (r.product && r.product.expires_at) || null; toast(t('renewed')); E.render(); } catch (x) { if (!H.fail(x)) toast(t('err'), '⚠️'); el.disabled = false; }
      return;
    }
    if (d.shareh) { done(); const url = 'https://t.me/share/url?url=' + encodeURIComponent(link('help')) + '&text=' + encodeURIComponent('📘 ' + LL(NAME) + ': ' + t('help')); if (E.tg) E.tg.openTelegramLink(url); else window.open(url, '_blank'); return; }
    if (d.svc) {
      const p = E.prodById(d.svc); if (!p || kind(p) !== 'request') return; // услуги, вакансии, товары без корзины — как в TG-Bozor
      if (!ready || !E.tg) { done(); toast(t('soonT') + ': ' + LL(MK.texts.soon), '⏳'); return; }
      if (!(D.me && D.me.performer)) { done(); toast(t('perfHint'), 'ℹ️'); location.hash = '#seller'; }
    }
  }, true);
  // ?go=post — сразу форма заявки (кнопка бота «So‘rov qoldirish»); startapp=post открывает её же из app.js
  H.post = () => { if (!KINDS.request) return false; preKind = 'request'; location.hash = '#seller/add'; return true; };
  if (new URLSearchParams(location.search).get('go') === 'post') H.post();
  return H;
};
