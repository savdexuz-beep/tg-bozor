// TG-Bozor — Telegram Mini App (рабочая версия, данные с сервера bozor-api).
(function () {
  'use strict';
  const API = 'https://xprotusvwqzngxxpysrm.supabase.co/functions/v1/bozor-api';
  const BOT = 'tgbozor_uz_bot';
  const W = window.Telegram && window.Telegram.WebApp;
  const tg = W && W.initData ? W : null;
  const KEY = 'tgbozor_app_v1';
  const $app = document.getElementById('app');

  // ---------- тексты ----------
  const T = {
    uz: {
      search: 'Mahsulot yoki do‘kon qidirish', home: 'Bosh sahifa', catalog: 'Katalog', cart: 'Savat', orders: 'Buyurtmalar', profile: 'Profil',
      cats: 'Kategoriyalar', newest: 'Yangi mahsulotlar', popular: 'Ommabop', all: 'Hammasi', shops: 'Do‘konlar',
      add: 'Savatga', inCart: 'Savatda ✓', buyNow: 'Savatga qo‘shish', variant: 'Variantni tanlang',
      stock: 'Omborda', pcs: 'dona', sold: 'sotilgan', writeSeller: 'Sotuvchiga yozish', desc: 'Tavsif', noDesc: 'Sotuvchi buyurtmani tasdiqlagach, yetkazib berish va to‘lovni siz bilan kelishadi.',
      emptyCart: 'Savat bo‘sh', toCatalog: 'Katalogga o‘tish', checkout: 'Rasmiylashtirish', total: 'Jami', goods: 'Mahsulotlar', delivery: 'Yetkazib berish',
      byShop: 'sotuvchi bilan kelishiladi', name: 'Ismingiz', phone: 'Telefon', shareContact: 'Telegram raqamini ulashish', way: 'Qabul qilish usuli',
      courier: 'Yetkazib berish', pickup: 'Olib ketish', address: 'Manzil', comment: 'Izoh (ixtiyoriy)', pay: 'To‘lov',
      payNote: 'To‘lov — qabul qilganda naqd yoki o‘tkazma orqali, sotuvchi bilan kelishasiz.',
      place: 'Buyurtma berish', fill: 'Ism, telefon va manzilni kiriting', okTitle: 'Buyurtma qabul qilindi!', okText: 'Sotuvchi tasdiqlashi bilan bot xabar yuboradi.',
      myOrders: 'Mening buyurtmalarim', noOrders: 'Hali buyurtmalar yo‘q', cancelOrder: 'Bekor qilish',
      st: { new: 'Yangi', accepted: 'Qabul qilindi', shipped: 'Yo‘lda', done: 'Bajarildi', cancel: 'Bekor qilindi', pending: 'Tekshiruvda', ok: 'Faol', rejected: 'Rad etildi', hidden: 'Yashirilgan', blocked: 'Bloklangan' },
      fav: 'Saralanganlar', becomeSeller: 'Sotuvchi bo‘lish', myShop: 'Mening do‘konim', admin: 'Moderatsiya', lang: 'Til',
      sellerForm: 'Do‘kon ochish', shopEdit: 'Do‘kon sozlamalari', shopName: 'Do‘kon nomi', city: 'Shahar', shopCat: 'Kategoriya', about: 'Do‘kon haqida', logo: 'Belgi',
      contact: 'Xaridorlar uchun aloqa (@username yoki telefon)', offer: 'Qoidalarga roziman: taqiqlangan mahsulotlar yo‘q, ma’lumotlar to‘g‘ri', send: 'Yuborish', save: 'Saqlash',
      pendingShop: 'Do‘koningiz tekshiruvda (odatda 24 soatgacha). Hozirdan mahsulot qo‘shishingiz mumkin — tasdiqlangach ko‘rinadi.',
      addProduct: 'Mahsulot qo‘shish', editProduct: 'Mahsulotni tahrirlash', pTitleUz: 'Nomi (o‘zbekcha)', pTitleRu: 'Nomi (ruscha)', price: 'Narx, so‘m', oldPrice: 'Eski narx (chegirma)', qty: 'Soni', variants: 'Variantlar (vergul bilan: S, M, L)',
      photos: 'Rasmlar (6 tagacha)', addPhoto: '+ Rasm', descr: 'Tavsif', icon: 'Rasm bo‘lmasa — belgi',
      myProducts: 'Mahsulotlarim', incoming: 'Kelgan buyurtmalar', views: 'ko‘rish', revenue: 'tushum', shopLink: 'Do‘kon havolasi (Instagram va kanal uchun)', copy: 'Nusxa', share: 'Ulashish',
      accept: 'Qabul qilish', decline: 'Rad etish', ship: 'Yuborildi', finish: 'Bajarildi', approve: 'Tasdiqlash', reject: 'Rad etish', edit: 'Tahrirlash', hide: 'Yashirish', show: 'Ko‘rsatish', del: 'O‘chirish', confirmDel: 'Mahsulotni o‘chirasizmi?',
      queueShops: 'Tekshiruvdagi do‘konlar', queueProducts: 'Tekshiruvdagi mahsulotlar', queueEmpty: 'Navbat bo‘sh', allOrders: 'So‘nggi buyurtmalar', reason: 'Sabab (ixtiyoriy)',
      sum: 'so‘m', nothing: 'Hech narsa topilmadi', sPop: 'Ommabop', sCheap: 'Arzonroq', sExp: 'Qimmatroq', sNew: 'Yangi', products: 'mahsulot', seeAll: 'Hammasi',
      banner1: 'Telegramdan chiqmasdan xarid qiling', banner1s: 'Do‘konlar va mahsulotlar bir joyda', banner2: 'Do‘koningizni 5 daqiqada oching', banner2s: 'Bepul. Komissiyasiz.', banner3: 'Sotuvchilar uchun', banner3s: 'O‘z havolangiz — Instagram va kanal uchun',
      copied: 'Havola nusxalandi', msgSeller: 'Sotuvchiga yozish', msgWa: 'WhatsApp’da yozish', msgTg: 'Telegram’da yozish', okGuest: 'Buyurtma sotuvchiga yuborildi. Tezroq javob olish uchun sotuvchiga yozing:', guestNote: 'Holatni sotuvchidan so‘rang. Telegram’da ochsangiz, holat avtomatik ko‘rinadi.', rate: 'Baholang', thanks: 'Rahmat! Baho qabul qilindi', reviewQ: 'Izoh (ixtiyoriy):', reviewsT: 'Sharhlar', noReviews: 'Hali sharh yo‘q', webOrder: 'saytdan', hello: 'Assalomu alaykum! TG-Bozor orqali buyurtma', fromSite: 'Ism', postBtn: '📋 Guruhlar uchun matn', postCopied: 'E’lon matni nusxalandi — guruhga joylang', pasteLbl: 'Telegramdagi e’loningizni joylang — maydonlar o‘zi to‘ladi', pasteBtn: '✨ To‘ldirish', pasted: 'To‘ldirildi, tekshiring', dupBtn: '📄 Nusxa', allCities: 'Barcha shaharlar', similar: 'O‘xshash mahsulotlar', order: 'Buyurtma', added: 'Savatga qo‘shildi', welcome: 'Salom', guest: 'Mehmon', youPhone: 'Telefoningizni faqat sotuvchi, buyurtmani qabul qilgach ko‘radi.',
      openShop: 'Do‘konni ko‘rish', addFirst: 'Hali mahsulot yo‘q — birinchisini qo‘shing', empty: 'Hozircha mahsulotlar yo‘q', emptyS: 'Birinchi sotuvchi bo‘ling — do‘kon ochish bepul!',
      openTg: 'Bu amal uchun ilovani Telegramda oching', openTgBtn: 'Telegramda ochish', loading: 'Yuklanmoqda…', err: 'Xatolik. Qayta urinib ko‘ring.', saved: 'Saqlandi',
      gone: 'Ba’zi mahsulotlar sotuvdan chiqdi yoki tugadi — savat yangilandi', uploading: 'Rasm yuklanmoqda…', videoL: 'Video (30 soniyagacha)', addVideo: '+ Video', vLinkL: 'Yoki videoga havola (Instagram, YouTube, Telegram, TikTok)', vPrep: 'Tayyorlanmoqda', vUp: 'Yuklanmoqda', vWait: 'Video hali yuklanmoqda, biroz kuting', vOk: 'Video qo‘shildi', vCut: 'Video qo‘shildi: birinchi 30 soniyasi olindi', vBad: 'Bu video ochilmadi. Boshqa video tanlang yoki havola qo‘ying', vBig: 'Video juda katta. Qisqaroq video tanlang yoki havola qo‘ying', vFull: 'Video uchun joy tugadi. Havola qo‘ying', badLink: 'Havola Instagram, YouTube, Telegram yoki TikTok’dan bo‘lsin', vKeep: 'Video tayyor bo‘lguncha ekranni yopmang', watch: 'Videoni ko‘rish', buyer: 'Xaridor', newShopSent: 'Do‘kon tekshiruvga yuborildi', report: 'Shikoyat qilish', reported: 'Shikoyat yuborildi', reasonQ: 'Nima noto‘g‘ri?',
      catOther: 'Boshqa', rules: 'Taqiqlangan: qurol, dori-darmon (retsept bo‘yicha), alkogol va tamaki, qalbaki mahsulotlar, kattalar uchun mahsulotlar.'
    },
    ru: {
      search: 'Поиск товаров и магазинов', home: 'Главная', catalog: 'Каталог', cart: 'Корзина', orders: 'Заказы', profile: 'Профиль',
      cats: 'Категории', newest: 'Новинки', popular: 'Популярное', all: 'Все', shops: 'Магазины',
      add: 'В корзину', inCart: 'В корзине ✓', buyNow: 'Добавить в корзину', variant: 'Выберите вариант',
      stock: 'В наличии', pcs: 'шт.', sold: 'продано', writeSeller: 'Написать продавцу', desc: 'Описание', noDesc: 'После того как продавец примет заказ, он свяжется с вами насчёт доставки и оплаты.',
      emptyCart: 'Корзина пуста', toCatalog: 'В каталог', checkout: 'Оформить', total: 'Итого', goods: 'Товары', delivery: 'Доставка',
      byShop: 'по договорённости с продавцом', name: 'Ваше имя', phone: 'Телефон', shareContact: 'Поделиться номером из Telegram', way: 'Способ получения',
      courier: 'Доставка', pickup: 'Самовывоз', address: 'Адрес', comment: 'Комментарий (необязательно)', pay: 'Оплата',
      payNote: 'Оплата — при получении наличными или переводом, по договорённости с продавцом.',
      place: 'Оформить заказ', fill: 'Заполните имя, телефон и адрес', okTitle: 'Заказ оформлен!', okText: 'Когда продавец примет заказ, бот пришлёт сообщение.',
      myOrders: 'Мои заказы', noOrders: 'Заказов пока нет', cancelOrder: 'Отменить',
      st: { new: 'Новый', accepted: 'Принят', shipped: 'В пути', done: 'Выполнен', cancel: 'Отменён', pending: 'На проверке', ok: 'Активен', rejected: 'Отклонён', hidden: 'Скрыт', blocked: 'Заблокирован' },
      fav: 'Избранное', becomeSeller: 'Стать продавцом', myShop: 'Мой магазин', admin: 'Модерация', lang: 'Язык',
      sellerForm: 'Открыть магазин', shopEdit: 'Настройки магазина', shopName: 'Название магазина', city: 'Город', shopCat: 'Категория', about: 'О магазине', logo: 'Значок',
      contact: 'Контакт для покупателей (@username или телефон)', offer: 'Согласен с правилами: нет запрещённых товаров, данные верны', send: 'Отправить', save: 'Сохранить',
      pendingShop: 'Магазин на проверке (обычно до 24 часов). Товары можно добавлять уже сейчас — они появятся после одобрения.',
      addProduct: 'Добавить товар', editProduct: 'Изменить товар', pTitleUz: 'Название (узбекский)', pTitleRu: 'Название (русский)', price: 'Цена, сум', oldPrice: 'Старая цена (скидка)', qty: 'Количество', variants: 'Варианты (через запятую: S, M, L)',
      photos: 'Фото (до 6)', addPhoto: '+ Фото', descr: 'Описание', icon: 'Если нет фото — значок',
      myProducts: 'Мои товары', incoming: 'Входящие заказы', views: 'просмотров', revenue: 'выручка', shopLink: 'Ссылка на магазин (для Instagram и канала)', copy: 'Копировать', share: 'Поделиться',
      accept: 'Принять', decline: 'Отклонить', ship: 'Отправлен', finish: 'Выполнен', approve: 'Одобрить', reject: 'Отклонить', edit: 'Изменить', hide: 'Скрыть', show: 'Показать', del: 'Удалить', confirmDel: 'Удалить товар?',
      queueShops: 'Магазины на проверке', queueProducts: 'Товары на проверке', queueEmpty: 'Очередь пуста', allOrders: 'Последние заказы', reason: 'Причина (необязательно)',
      sum: 'сум', nothing: 'Ничего не найдено', sPop: 'Популярные', sCheap: 'Дешевле', sExp: 'Дороже', sNew: 'Новые', products: 'товаров', seeAll: 'Все',
      banner1: 'Покупки, не выходя из Telegram', banner1s: 'Магазины и товары в одном месте', banner2: 'Откройте магазин за 5 минут', banner2s: 'Бесплатно. Без комиссии.', banner3: 'Для продавцов', banner3s: 'Своя ссылка-витрина для Instagram и канала',
      copied: 'Ссылка скопирована', msgSeller: 'Написать продавцу', msgWa: 'Написать в WhatsApp', msgTg: 'Написать в Telegram', okGuest: 'Заказ отправлен продавцу. Чтобы ответили быстрее, напишите продавцу:', guestNote: 'Статус уточняйте у продавца. В Telegram статус виден автоматически.', rate: 'Оцените', thanks: 'Спасибо! Оценка принята', reviewQ: 'Отзыв (необязательно):', reviewsT: 'Отзывы', noReviews: 'Отзывов пока нет', webOrder: 'с сайта', hello: 'Здравствуйте! Заказ через TG-Bozor', fromSite: 'Имя', postBtn: '📋 Текст для групп', postCopied: 'Текст объявления скопирован — вставьте в группу', pasteLbl: 'Вставьте ваше объявление из Telegram — поля заполнятся сами', pasteBtn: '✨ Заполнить', pasted: 'Заполнено, проверьте', dupBtn: '📄 Копия', allCities: 'Все города', similar: 'Похожие товары', order: 'Заказ', added: 'Добавлено в корзину', welcome: 'Привет', guest: 'Гость', youPhone: 'Телефон увидит только продавец и только после принятия заказа.',
      openShop: 'Посмотреть магазин', addFirst: 'Товаров пока нет — добавьте первый', empty: 'Товаров пока нет', emptyS: 'Станьте первым продавцом — открыть магазин бесплатно!',
      openTg: 'Для этого откройте приложение в Telegram', openTgBtn: 'Открыть в Telegram', loading: 'Загрузка…', err: 'Ошибка. Попробуйте ещё раз.', saved: 'Сохранено',
      gone: 'Часть товаров закончилась или снята с продажи — корзина обновлена', uploading: 'Загружаю фото…', videoL: 'Видео (до 30 секунд)', addVideo: '+ Видео', vLinkL: 'Или ссылка на видео (Instagram, YouTube, Telegram, TikTok)', vPrep: 'Готовлю', vUp: 'Загружаю', vWait: 'Видео ещё загружается, подождите немного', vOk: 'Видео добавлено', vCut: 'Видео добавлено: взяты первые 30 секунд', vBad: 'Это видео не открылось. Выберите другое или вставьте ссылку', vBig: 'Видео слишком большое. Выберите короче или вставьте ссылку', vFull: 'Место для видео закончилось. Вставьте ссылку', badLink: 'Нужна ссылка из Instagram, YouTube, Telegram или TikTok', vKeep: 'Не закрывайте экран, пока видео готовится', watch: 'Смотреть видео', buyer: 'Покупатель', newShopSent: 'Магазин отправлен на проверку', report: 'Пожаловаться', reported: 'Жалоба отправлена', reasonQ: 'Что не так?',
      catOther: 'Другое', rules: 'Запрещено: оружие, лекарства по рецепту, алкоголь и табак, подделки, товары для взрослых.'
    }
  };

  const CATS = [
    { id: 'kiyim', e: '👗', uz: 'Kiyim-kechak', ru: 'Одежда и обувь' }, { id: 'gozal', e: '💄', uz: 'Go‘zallik', ru: 'Красота' },
    { id: 'uy', e: '🏠', uz: 'Uy-ro‘zg‘or', ru: 'Для дома' }, { id: 'tech', e: '🎧', uz: 'Elektronika', ru: 'Электроника' },
    { id: 'bola', e: '🧸', uz: 'Bolalar uchun', ru: 'Детям' }, { id: 'hunar', e: '🪡', uz: 'Qo‘l mehnati', ru: 'Ручная работа' },
    { id: 'mebel', e: '🛋️', uz: 'Mebel', ru: 'Мебель' }, { id: 'ovqat', e: '🍯', uz: 'Oziq-ovqat', ru: 'Продукты' },
    { id: 'boshqa', e: '📦', uz: 'Boshqa', ru: 'Другое' }
  ];
  const CITIES = ['Toshkent', 'Toshkent viloyati', 'Samarqand', 'Buxoro', 'Namangan', 'Andijon', 'Farg‘ona', 'Nukus', 'Qarshi', 'Termiz', 'Jizzax', 'Guliston', 'Navoiy', 'Urganch', 'Butun O‘zbekiston'];
  const COLORS = ['#FDE2E4', '#FCE7F3', '#E0F2FE', '#E0E7FF', '#FEF3C7', '#FFEDD5', '#DCFCE7', '#FEF9C3', '#EDE9FE', '#CCFBF1'];

  // ---------- состояние ----------
  const def = () => ({ lang: '', cart: [], favs: [], user: { name: '', phone: '', addr: '' }, gorders: [] });
  let S; try { S = Object.assign(def(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = def(); }
  const tgUser = (W && W.initDataUnsafe && W.initDataUnsafe.user) || null;
  if (!S.lang) S.lang = tgUser && tgUser.language_code === 'uz' ? 'uz' : (navigator.language || '').startsWith('uz') ? 'uz' : 'ru';
  if (!S.user.name && tgUser) S.user.name = [tgUser.first_name, tgUser.last_name].filter(Boolean).join(' ');
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));
  const t = (k) => T[S.lang][k] || T.ru[k] || k;
  const L = (o) => (o && (o[S.lang] || o.ru)) || '';
  const D = { shops: [], products: [], loaded: false, me: null, myProducts: [], shopOrders: null, myOrders: null, admin: null };

  const pmap = (p) => ({ id: p.id, shop: p.shop, cat: p.cat, uz: p.title_uz, ru: p.title_ru, descr: p.descr || '', price: +p.price, old: +p.old_price || 0, e: p.emoji || '📦', vars: p.vars || [], stock: p.stock, sold: p.sold || 0, views: p.views || 0, photos: p.photos || [], video: p.video || '', vlink: p.video_link || '', status: p.status || 'ok', reason: p.reject_reason, created: Date.parse(p.created_at) || 0 });
  const shopById = (id) => D.shops.find((s) => s.id === id) || (D.me && D.me.shop && D.me.shop.id === id ? D.me.shop : null);
  const prodById = (id) => D.products.find((p) => p.id === id) || D.myProducts.find((p) => p.id === id);
  const catById = (id) => CATS.find((c) => c.id === id) || CATS[CATS.length - 1];
  const money = (n) => Number(n).toLocaleString('ru-RU').replace(/[ ,]/g, ' ') + ' ' + t('sum');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const color = (s) => (s && s.color) || '#F3F4F6';
  const cartCount = () => S.cart.reduce((a, c) => a + c.q, 0);
  const haptic = (k) => { try { tg && tg.HapticFeedback.impactOccurred(k || 'light'); } catch (e) {} };
  const plural = (n) => { if (S.lang === 'uz') return n + ' ' + t('products'); const m = n % 10, h = n % 100; return n + ' ' + (m === 1 && h !== 11 ? 'товар' : m >= 2 && m <= 4 && (h < 12 || h > 14) ? 'товара' : 'товаров'); };
  const shopLink = (id) => 'https://t.me/' + BOT + '?startapp=s_' + id;
  const prodLink = (id) => 'https://t.me/' + BOT + '?startapp=p_' + id;
  // готовый текст объявления для Telegram-групп (формат, к которому привыкли в барахолках)
  function postText(p) {
    const sh = shopById(p.shop) || (D.me && D.me.shop) || {};
    return (p.e || '📦') + ' ' + L(p) + '\n' + (p.descr ? p.descr.slice(0, 300) + '\n' : '') + (p.vars.length ? '📐 ' + p.vars.join(', ') + '\n' : '') +
      '💰 ' + money(p.price) + (p.old ? ' (' + money(p.old) + ' ❌)' : '') + '\n' + (sh.city ? '📍 ' + sh.city + '\n' : '') +
      '🛒 ' + t('order') + ': ' + prodLink(p.id) + (sh.contact ? '\n💬 ' + sh.contact : '');
  }
  // разбор вставленного объявления: название, цена, старая цена, варианты, описание
  function parseAd(txt) {
    const lines = txt.split(/\n/).map((l) => l.trim()).filter(Boolean);
    const num = (x) => { let m = /(\d[\d\s.,]*)\s*(mln|млн|million|ming|тыс|tys|k|к)?(?!\p{L})/iu.exec(x); if (!m) return 0; let n = parseFloat(m[1].replace(/\s/g, '').replace(/[.,](?=\d{3}(\D|$))/g, '').replace(',', '.')); const u = (m[2] || '').toLowerCase(); if (/mln|млн|million/.test(u)) n *= 1e6; else if (u) n *= 1e3; return Math.round(n); };
    let price = 0, old = 0, vars = '', title = '';
    const rest = [];
    for (const l of lines) {
      const clean = l.replace(/^[^\p{L}\d]+/u, '');
      if (/\$|dollar|долл|у\.е|y\.e/i.test(l)) { rest.push(l); continue; }
      if (/(eski|старая|было|chegirma)/i.test(l) && !old) { old = num(l); continue; }
      if (/(narx|нарх|цена|price|💰|сум|so.?m|sum\b|\$)/i.test(l) && !price) { price = num(l.replace(/.*?(narx|нарх|цена|price|💰)\W*/i, '')); continue; }

      if (/(razmer|размер|o.lcham|variant|rang|цвет|xotira|память)/i.test(l) && !vars) { vars = clean.replace(/^[^:]*:\s*/, ''); continue; }
      if (/(t\.me\/|@\w|\+?998|\d{2}[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2})/.test(l)) continue;
      if (!title) { title = clean.replace(/^(продаю|продается|продаётся|продам|sotaman|sotiladi|sotuvda)[\s:,-]*/i, '').replace(/^./, (c) => c.toUpperCase()).slice(0, 120); continue; }
      rest.push(l);
    }
    if (!price) { const j = rest.findIndex((l) => num(l) >= 1000); if (j >= 0) { price = num(rest[j]); if (rest[j].replace(/[\d\s.,]|mln|млн|тыс|ming|so.?m|сум|sum/gi, '').length < 4) rest.splice(j, 1); } }
    return { title: title, price: price, old: old > price ? old : 0, vars: vars, descr: rest.join('\n').slice(0, 2000) };
  }

  // поиск: латиница/кириллица, o‘/g‘/ö/ş/ç
  const CYR = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'j', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'x', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sh', ъ: '', ы: 'i', ь: '', э: 'e', ю: 'yu', я: 'ya', ў: 'o', қ: 'q', ғ: 'g', ҳ: 'h' };
  const norm = (s) => String(s).toLowerCase().replace(/[‘’ʻʼ'`]/g, '').replace(/ö/g, 'o').replace(/ğ/g, 'g').replace(/ş/g, 'sh').replace(/ç/g, 'ch').split('').map((c) => (CYR[c] !== undefined ? CYR[c] : c)).join('');
  const match = (p, q) => { const n = norm(q).trim(); if (!n) return true; const sh = shopById(p.shop) || {}; return norm(p.uz + ' ' + p.ru + ' ' + p.descr + ' ' + sh.name + ' ' + L(catById(p.cat))).includes(n); };

  // ---------- API ----------
  async function api(action, body) {
    const r = await fetch(API, { method: 'POST', headers: { 'content-type': 'application/json', 'x-init-data': tg ? tg.initData : '' }, body: JSON.stringify(Object.assign({ action: action }, body || {})) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { const e = new Error(j.error || 'http ' + r.status); e.code = r.status; throw e; }
    return j;
  }
  async function loadCatalog() {
    try {
      const d = await api('catalog');
      D.shops = d.shops || []; D.products = (d.products || []).map(pmap); D.loaded = true;
      const live = new Set(D.products.map((p) => p.id));
      const before = S.cart.length; S.cart = S.cart.filter((c) => live.has(c.pid)); if (before !== S.cart.length) save();
    } catch (e) { D.loaded = true; D.loadErr = true; }
    render();
  }
  async function loadMe() {
    if (!tg) return;
    try { const d = await api('me'); D.me = d; D.myProducts = (d.products || []).map(pmap); } catch (e) { D.me = { error: true }; }
    render();
  }
  const needTg = () => '<div class="empty"><div>📱</div>' + t('openTg') + '<br><br><a class="btn" style="display:inline-block;padding:12px 22px" href="https://t.me/' + BOT + '?startapp=home">' + t('openTgBtn') + '</a></div>';

  // ---------- уведомления ----------
  let toastTimer;
  function toast(text, icon) {
    let el = document.querySelector('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
    el.innerHTML = '<i>' + (icon || '✅') + '</i><div>' + esc(text) + '</div>';
    el.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
  }
  const fail = (e) => { toast(t({ fill: 'fill', link: 'badLink', video: 'vBad', 'too big': 'vBig', 'storage full': 'vFull' }[e && e.message] || 'err'), '⚠️'); try { tg && tg.HapticFeedback.notificationOccurred('error'); } catch (x) {} };

  // ---------- общие куски ----------
  function header(o) {
    o = o || {};
    const back = o.back ? '<button class="back" data-act="back" aria-label="back">‹</button>' : '';
    const title = o.title ? '<div class="title">' + esc(o.title) + '</div>' : '<div class="logo">🛍️ <span>TG-<b>Bozor</b></span></div>';
    const lang = '<div class="lang"><button data-lang="uz" class="' + (S.lang === 'uz' ? 'on' : '') + '">UZ</button><button data-lang="ru" class="' + (S.lang === 'ru' ? 'on' : '') + '">RU</button></div>';
    const search = o.search ? '<div class="search"><span>🔍</span><input id="q" type="search" enterkeyhint="search" placeholder="' + t('search') + '" value="' + esc(o.q || '') + '"></div>' : '';
    return '<div class="top"><div class="toprow">' + back + title + lang + '</div>' + search + '</div>';
  }
  function tabbar(active) {
    const tabs = [['home', '🏠', t('home')], ['catalog', '🔍', t('catalog')], ['cart', '🛒', t('cart')], ['orders', '📦', t('orders')], ['profile', '👤', t('profile')]];
    return '<nav class="tabbar"><div class="in">' + tabs.map((x) => '<button class="tab ' + (active === x[0] ? 'on' : '') + '" data-go="#' + x[0] + '"><i>' + x[1] + '</i>' + x[2] + (x[0] === 'cart' && cartCount() ? '<em>' + cartCount() + '</em>' : '') + '</button>').join('') + '</div></nav>';
  }
  const pic = (p, cls) => p.photos && p.photos[0] ? '<img class="' + (cls || 'im') + '" loading="lazy" src="' + esc(p.photos[0]) + '" alt="">' : p.e;
  // ролик не качается, пока покупатель не нажал ▶ (бережём трафик)
  const vtag = (p) => '<video class="pv" src="' + esc(p.video) + '"' + (p.photos[0] ? ' poster="' + esc(p.photos[0]) + '" preload="none"' : ' preload="metadata"') + ' controls playsinline></video>';
  const VHOST = [['youtu', 'YouTube'], ['instagram', 'Instagram'], ['tiktok', 'TikTok'], ['t.me', 'Telegram']];
  const vbtn = (p) => p.vlink ? '<button class="chip" data-vlink="' + esc(p.vlink) + '">▶️ ' + t('watch') + ' · ' + (VHOST.find((h) => p.vlink.indexOf(h[0]) > 0) || ['', ''])[1] + '</button>' : '';
  function card(p) {
    const sh = shopById(p.shop) || {};
    const inCart = S.cart.some((c) => c.pid === p.id);
    const sale = p.old ? '<span class="badge">−' + Math.round((1 - p.price / p.old) * 100) + '%</span>' : '';
    return '<div class="card" data-go="#p/' + p.id + '"><div class="pic" style="background:' + color(sh) + '">' + pic(p) + sale + (p.video || p.vlink ? '<span class="vb">▶</span>' : '') + '<span class="fav" data-fav="' + p.id + '">' + (S.favs.includes(p.id) ? '❤️' : '🤍') + '</span></div><div class="ci">' +
      '<div class="price">' + money(p.price) + '</div>' + (p.old ? '<div class="old">' + money(p.old) + '</div>' : '') +
      '<div class="pname">' + esc(L(p)) + '</div><div class="pshop">' + esc(sh.name || '') + (sh.city ? ' · ' + esc(sh.city) : '') + '</div>' +
      (p.stock > 0 ? '<button class="addbtn ' + (inCart ? 'in' : '') + '" data-add="' + p.id + '">' + (inCart ? t('inCart') : t('add')) + '</button>' : '<div class="small muted">—</div>') + '</div></div>';
  }
  const grid = (list) => list.length ? '<div class="grid">' + list.map(card).join('') + '</div>' : '<div class="empty"><div>🔎</div>' + t('nothing') + '</div>';
  const loading = () => '<div class="empty"><div class="spin"></div>' + t('loading') + '</div>';
  function addToCart(pid, v) {
    const p = prodById(pid); if (!p) return;
    if (p.vars.length && !v) { location.hash = '#p/' + pid; return; }
    const ex = S.cart.find((c) => c.pid === pid && c.v === (v || ''));
    if (ex) { if (ex.q < p.stock) ex.q++; } else S.cart.push({ pid: pid, v: v || '', q: 1 });
    save(); haptic('medium'); toast(t('added')); render();
  }

  // ---------- экраны ----------
  const V = {};
  V.home = () => {
    if (!D.loaded) return header({ search: true }) + loading() + tabbar('home');
    const list = D.products;
    const newest = list.slice().sort((a, b) => b.created - a.created).slice(0, 10);
    const pop = list.slice().sort((a, b) => b.sold - a.sold).slice(0, 10);
    const banners = '<div class="banners">' +
      '<div class="banner" style="background:linear-gradient(135deg,#0E9F6E,#057A55)" data-go="#catalog"><b>' + t('banner1') + '</b><small>' + t('banner1s') + '</small><span class="be">🛍️</span></div>' +
      '<div class="banner" style="background:linear-gradient(135deg,#7E3AF2,#5521B5)" data-go="#seller"><b>' + t('banner2') + '</b><small>' + t('banner2s') + '</small><span class="be">🏪</span></div>' +
      '<div class="banner" style="background:linear-gradient(135deg,#FF8A4C,#D03801)" data-go="#seller"><b>' + t('banner3') + '</b><small>' + t('banner3s') + '</small><span class="be">🔗</span></div></div>';
    const cats = '<div class="sec"><div class="h2">' + t('cats') + '</div><div class="cats">' + CATS.slice(0, 8).map((c) => '<button class="cat" data-go="#catalog/' + c.id + '"><i>' + c.e + '</i>' + esc(L(c)) + '</button>').join('') + '</div></div>';
    if (!list.length) return header({ search: true }) + banners + cats + '<div class="empty"><div>🏪</div><b>' + t('empty') + '</b><br>' + t('emptyS') + '<br><br><button class="btn" style="padding:12px 22px" data-go="#seller">' + t('becomeSeller') + '</button></div>' + tabbar('home');
    return header({ search: true }) + banners + cats +
      '<div class="sec"><div class="h2">' + t('newest') + '<a href="#catalog">' + t('seeAll') + ' ›</a></div>' + grid(newest.slice(0, 6)) + '</div>' +
      (D.shops.length ? '<div class="sec"><div class="h2">' + t('shops') + '</div><div class="chips" style="padding:0">' + D.shops.map((s) => '<button class="chip" data-go="#shop/' + s.id + '">' + esc(s.emoji || '🏪') + ' ' + esc(s.name) + '</button>').join('') + '</div></div>' : '') +
      (list.length > 6 ? '<div class="sec"><div class="h2">' + t('popular') + '</div>' + grid(pop) + '</div>' : '') + tabbar('home');
  };
  let sortMode = 'new', cityF = '';
  V.catalog = (cat) => {
    if (!D.loaded) return header({ search: true }) + loading() + tabbar('catalog');
    const q = V._q || '';
    const cities = [...new Set(D.shops.map((s) => s.city).filter(Boolean))].sort();
    if (cityF && !cities.includes(cityF)) cityF = '';
    const list = D.products.filter((p) => (!cat || p.cat === cat) && (!cityF || (shopById(p.shop) || {}).city === cityF) && match(p, q));
    list.sort(sortMode === 'cheap' ? (a, b) => a.price - b.price : sortMode === 'exp' ? (a, b) => b.price - a.price : sortMode === 'pop' ? (a, b) => b.sold - a.sold : (a, b) => b.created - a.created);
    const chips = '<div class="chips" style="padding-top:12px"><button class="chip ' + (!cat ? 'on' : '') + '" data-go="#catalog">' + t('all') + '</button>' + CATS.map((c) => '<button class="chip ' + (cat === c.id ? 'on' : '') + '" data-go="#catalog/' + c.id + '">' + c.e + ' ' + esc(L(c)) + '</button>').join('') + '</div>';
    const sorts = '<div class="chips">' + [['new', t('sNew')], ['pop', t('sPop')], ['cheap', t('sCheap')], ['exp', t('sExp')]].map((x) => '<button class="chip ' + (sortMode === x[0] ? 'on' : '') + '" data-sort="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>';
    const cityRow = cities.length > 1 ? '<div class="chips"><button class="chip ' + (!cityF ? 'on' : '') + '" data-city="">📍 ' + t('allCities') + '</button>' + cities.map((c) => '<button class="chip ' + (cityF === c ? 'on' : '') + '" data-city="' + esc(c) + '">' + esc(c) + '</button>').join('') + '</div>' : '';
    return header({ search: true, q: q }) + chips + sorts + cityRow + '<div class="sec" style="padding-top:0"><div class="muted small" style="margin-bottom:8px">' + plural(list.length) + '</div>' + grid(list) + '</div>' + tabbar('catalog');
  };
  const sel = {}; const viewed = {};
  V.p = (id) => {
    const p = prodById(id);
    if (!p) return header({ back: true, title: '' }) + (D.loaded ? '<div class="empty"><div>🔎</div>' + t('nothing') + '</div>' : loading()) + tabbar('catalog');
    const sh = shopById(p.shop) || {};
    if (!viewed[id]) { viewed[id] = 1; api('view', { pid: id }).catch(() => {}); }
    const gallery = p.photos.length || p.video ? '<div class="gallery">' + (p.video ? vtag(p) : '') + p.photos.map((u) => '<img src="' + esc(u) + '" alt="">').join('') + '</div>' + (p.photos.length + (p.video ? 1 : 0) > 1 ? '<div class="small muted" style="text-align:center;margin-top:4px">' + (p.video ? '🎬 + ' : '') + p.photos.length + ' 📷 ⇆</div>' : '') : '<div class="ppic" style="background:' + color(sh) + '">' + p.e + '</div>';
    const vars = p.vars.length ? '<div class="small muted" style="font-weight:700">' + t('variant') + '</div><div class="vars">' + p.vars.map((v) => '<button class="var ' + (sel[id] === v ? 'on' : '') + '" data-var="' + esc(v) + '">' + esc(v) + '</button>').join('') + '</div>' : '';
    const more = D.products.filter((x) => x.shop === p.shop && x.id !== p.id).slice(0, 4);
    const simil = D.products.filter((x) => x.cat === p.cat && x.shop !== p.shop).sort((a, b) => Math.abs(a.price - p.price) - Math.abs(b.price - p.price)).slice(0, 4);
    return header({ back: true, title: L(catById(p.cat)) }) + gallery + '<div class="pp">' +
      '<div class="row"><div class="price">' + money(p.price) + '</div>' + (p.old ? '<span class="old">' + money(p.old) + '</span>' : '') + '<span style="margin-left:auto;font-size:22px" data-fav="' + p.id + '">' + (S.favs.includes(p.id) ? '❤️' : '🤍') + '</span></div>' +
      '<h1>' + esc(L(p)) + '</h1><div class="small muted">' + t('stock') + ': ' + p.stock + ' ' + t('pcs') + (p.sold ? ' · ' + p.sold + ' ' + t('sold') : '') + '</div><div style="height:10px"></div>' + (p.vlink ? '<div style="margin-bottom:12px">' + vbtn(p) + '</div>' : '') + vars +
      '<button class="shopbox" data-go="#shop/' + sh.id + '"><div class="slogo" style="background:' + color(sh) + '">' + esc(sh.emoji || '🏪') + '</div><div style="flex:1"><b>' + esc(sh.name || '') + '</b><div class="small muted">' + esc(sh.city || '') + (sh.reviews ? ' · ⭐ ' + (+sh.rating).toFixed(1) + ' (' + sh.reviews + ')' : '') + '</div></div>›</button>' +
      '<div class="h2">' + t('desc') + '</div><div class="desc">' + (p.descr ? esc(p.descr).replace(/\n/g, '<br>') : t('noDesc')) + '</div>' +
      '<div class="row" style="gap:8px;margin-top:14px"><button class="chip" data-sharep="' + p.id + '">🔗 ' + t('share') + '</button>' + (D.me && D.me.shop && D.me.shop.id === p.shop ? '<button class="chip" data-post="' + p.id + '">' + t('postBtn') + '</button>' : '') + '<button class="link small" style="margin-left:auto" data-report="' + p.id + '">⚑ ' + t('report') + '</button></div>' +
      (more.length ? '<div class="h2" style="margin-top:18px">' + esc(sh.name || '') + '</div>' + grid(more) : '') +
      (simil.length ? '<div class="h2" style="margin-top:18px">' + t('similar') + '</div>' + grid(simil) : '') + '<div style="height:70px"></div></div>' +
      '<div class="action"><div class="in">' + (sh.contact ? '<button class="btn sec2" data-contact-seller="' + esc(sh.contact) + '" aria-label="' + t('writeSeller') + '">💬</button>' : '') +
      (p.stock > 0 && p.status === 'ok' ? '<button class="btn" data-buy="' + p.id + '">' + t('buyNow') + '</button>' : '<button class="btn" disabled>' + (p.status !== 'ok' ? t('st')[p.status] || '' : '—') + '</button>') + '</div></div>' + tabbar('catalog');
  };
  const REV = {};
  function reviewsBlock(sh) {
    if (!sh.reviews) return '';
    if (!REV[sh.id]) { REV[sh.id] = 'loading'; api('shopReviews', { shop: sh.id }).then((d) => { REV[sh.id] = d.reviews || []; if (route() === 'shop/' + sh.id) render(); }).catch(() => { REV[sh.id] = []; }); }
    const r = Array.isArray(REV[sh.id]) ? REV[sh.id] : [];
    return '<div class="h2" style="margin-top:18px">⭐ ' + t('reviewsT') + ' · ' + (+sh.rating).toFixed(1) + '</div>' + (r.length ? r.map((x) => '<div class="rev"><b>' + '★'.repeat(x.stars) + '<span class="muted">' + '★'.repeat(5 - x.stars) + '</span></b> <span class="small muted">' + esc(x.name || '') + ' · ' + new Date(x.at).toLocaleDateString('ru-RU') + '</span>' + (x.text ? '<div>' + esc(x.text) + '</div>' : '') + '</div>').join('') : '<div class="muted small">' + (REV[sh.id] === 'loading' ? t('loading') : t('noReviews')) + '</div>');
  }
  V.shop = (id) => {
    const sh = shopById(id);
    if (!sh) return header({ back: true, title: '' }) + (D.loaded ? '<div class="empty"><div>🏪</div>' + t('nothing') + '</div>' : loading()) + tabbar('catalog');
    const list = D.products.filter((p) => p.shop === id);
    return header({ back: true, title: sh.name }) +
      '<div class="shead"><div class="slogo" style="background:' + color(sh) + '">' + esc(sh.emoji || '🏪') + '</div><div style="flex:1"><h1>' + esc(sh.name) + '</h1><div class="small muted">📍 ' + esc(sh.city) + (sh.reviews ? ' · ⭐ ' + (+sh.rating).toFixed(1) + ' (' + sh.reviews + ')' : '') + '</div>' + (sh.about ? '<div class="small" style="margin-top:4px">' + esc(sh.about) + '</div>' : '') + '</div></div>' +
      '<div class="sec" style="padding-top:0"><div class="row" style="margin-bottom:10px"><div class="muted small">' + plural(list.length) + '</div>' + (sh.contact ? '<button class="chip" style="margin-left:auto" data-contact-seller="' + esc(sh.contact) + '">💬 ' + t('writeSeller') + '</button>' : '') + '<button class="chip" data-share="' + sh.id + '">🔗 ' + t('share') + '</button></div>' + grid(list) + reviewsBlock(sh) + '</div>' + tabbar('catalog');
  };
  V.cart = () => {
    const items = S.cart.map((c) => Object.assign({ p: prodById(c.pid) }, c)).filter((c) => c.p);
    if (!items.length) return header({ title: t('cart') }) + '<div class="empty"><div>🛒</div>' + t('emptyCart') + '<br><br><button class="btn" style="padding:12px 20px" data-go="#catalog">' + t('toCatalog') + '</button></div>' + tabbar('cart');
    const by = {}; items.forEach((c) => { (by[c.p.shop] = by[c.p.shop] || []).push(c); });
    const total = items.reduce((a, c) => a + c.p.price * c.q, 0);
    return header({ title: t('cart') }) + '<div class="sec">' + Object.keys(by).map((sid) => {
      const sh = shopById(sid) || {};
      return '<div class="cgroup"><div class="gh">' + esc(sh.emoji || '🏪') + ' ' + esc(sh.name || '') + '<span class="muted small" style="margin-left:auto">' + esc(sh.city || '') + '</span></div>' + by[sid].map((c) => {
        const i = S.cart.findIndex((x) => x.pid === c.pid && x.v === c.v);
        return '<div class="citem"><div class="mini" style="background:' + color(sh) + '">' + pic(c.p, 'im') + '</div><div class="cn"><div>' + esc(L(c.p)) + '</div>' + (c.v ? '<div class="small muted">' + esc(c.v) + '</div>' : '') + '<b>' + money(c.p.price * c.q) + '</b></div>' +
          '<div class="qty"><button data-q="' + i + ':-1">−</button><span>' + c.q + '</span><button data-q="' + i + ':1">+</button></div></div>';
      }).join('') + '</div>';
    }).join('') +
      '<div class="sum"><span>' + t('goods') + ' (' + cartCount() + ')</span><span>' + money(total) + '</span></div><div class="sum"><span>' + t('delivery') + '</span><span class="muted">' + t('byShop') + '</span></div>' +
      '<div class="sum total"><span>' + t('total') + '</span><span>' + money(total) + '</span></div><div style="height:70px"></div></div>' +
      '<div class="action"><div class="in"><button class="btn" data-go="#checkout">' + t('checkout') + ' · ' + money(total) + '</button></div></div>' + tabbar('cart');
  };
  let way = 'courier', busy = false;
  V.checkout = () => {
    if (!S.cart.length) return V.cart();
    const total = S.cart.reduce((a, c) => a + ((prodById(c.pid) || { price: 0 }).price * c.q), 0);
    return header({ back: true, title: t('checkout') }) + '<div class="sec">' +
      '<div class="field"><label>' + t('name') + '</label><input id="f_name" autocomplete="name" value="' + esc(S.user.name) + '"></div>' +
      '<div class="field"><label>' + t('phone') + '</label><input id="f_phone" type="tel" autocomplete="tel" placeholder="+998 __ ___ __ __" value="' + esc(S.user.phone) + '"></div>' +
      (tg ? '<button class="btn ghost" style="width:100%;margin:-4px 0 6px" data-contact="1">📱 ' + t('shareContact') + '</button>' : '') +
      '<div class="small muted" style="margin:0 0 12px">' + t('youPhone') + '</div>' +
      '<div class="field"><label>' + t('way') + '</label><div class="seg"><button data-way="courier" class="' + (way === 'courier' ? 'on' : '') + '">🚚 ' + t('courier') + '</button><button data-way="pickup" class="' + (way === 'pickup' ? 'on' : '') + '">🏪 ' + t('pickup') + '</button></div></div>' +
      (way === 'courier' ? '<div class="field"><label>' + t('address') + '</label><input id="f_addr" autocomplete="street-address" value="' + esc(S.user.addr || '') + '" placeholder="Toshkent, ..."></div>' : '') +
      '<div class="field"><label>' + t('comment') + '</label><textarea id="f_com" rows="2"></textarea></div>' +
      '<div class="field"><label>' + t('pay') + '</label><div class="note">💵 ' + t('payNote') + '</div></div>' +
      '<div class="sum total"><span>' + t('total') + '</span><span>' + money(total) + '</span></div><div style="height:70px"></div></div>' +
      '<div class="action"><div class="in"><button class="btn" data-place="1"' + (busy ? ' disabled' : '') + '>' + t('place') + '</button></div></div>' + tabbar('cart');
  };
  const msgBtns = (list) => (list || []).map((o) => { const m = sellerMsg(o); return m ? '<a class="btn ' + (m.kind === 'wa' ? 'wa' : '') + '" style="display:block;margin:8px auto;max-width:320px;padding:12px" data-msg="' + o.no + '" href="' + esc(m.url) + '" target="_blank" rel="noopener">' + (m.kind === 'wa' ? '🟢 ' + t('msgWa') : '✈️ ' + t('msgTg')) + ' · №' + o.no + '</a>' : ''; }).join('');
  V.ok = () => header({ title: t('orders') }) + '<div class="ok-screen"><div>🎉</div><h2>' + t('okTitle') + '</h2><p class="muted">' + (tg ? t('okText') : t('okGuest')) + '</p>' + msgBtns(V._okOrders) + (V._okNos ? '<p><b>' + esc(V._okNos) + '</b></p>' : '') + '<br><button class="btn" style="padding:12px 22px" data-go="#orders">' + t('myOrders') + '</button></div>' + tabbar('orders');
  const FLOW = ['new', 'accepted', 'shipped', 'done'];
  function orderCard(o, mode) {
    const step = FLOW.indexOf(o.status);
    const steps = o.status === 'cancel' ? '' : '<div class="steps">' + FLOW.map((x, i) => '<i class="' + (i <= step ? 'on' : '') + '"></i>').join('') + '</div>';
    let btns = '';
    if (mode === 'seller' || mode === 'admin') {
      if (o.status === 'new') btns = '<button class="btn" data-os="' + o.id + ':accepted">' + t('accept') + '</button><button class="btn danger" data-os="' + o.id + ':cancel">' + t('decline') + '</button>';
      else if (o.status === 'accepted') btns = '<button class="btn" data-os="' + o.id + ':shipped">' + t('ship') + '</button><button class="btn danger" data-os="' + o.id + ':cancel">' + t('decline') + '</button>';
      else if (o.status === 'shipped') btns = '<button class="btn" data-os="' + o.id + ':done">' + t('finish') + '</button>';
    } else if (o.status === 'new') btns = '<button class="btn danger" data-os="' + o.id + ':cancel">' + t('cancelOrder') + '</button>';
    else if (o.status === 'done' && !o.rated) btns = '<div class="rate"><span class="small muted">' + t('rate') + ':</span>' + [1, 2, 3, 4, 5].map((n) => '<button data-rate="' + o.id + ':' + n + '">⭐</button>').join('') + '</div>';
    const sh = o.bz_shops || {};
    let who;
    if (mode === 'buyer') who = esc(sh.emoji || '🏪') + ' ' + esc(sh.name || '') + (sh.contact && o.status !== 'cancel' ? ' · <a data-contact-seller="' + esc(sh.contact) + '">💬 ' + t('writeSeller') + '</a>' : '');
    else if (mode === 'admin') who = '🏪 ' + esc(sh.name || '') + ' · 👤 ' + esc(o.name);
    else who = (o.source === 'web' ? '<span class="st new">🌐 ' + t('webOrder') + '</span> ' : '') + '👤 ' + esc(o.name) + (o.phone ? ' · <a href="tel:' + esc(o.phone.replace(/[^\d+]/g, '')) + '">' + esc(o.phone) + '</a>' : '') + '<br>' + (o.way === 'pickup' ? '🏪 ' + t('pickup') : '📍 ' + esc(o.addr)) + (o.comment ? '<br>💬 ' + esc(o.comment) : '');
    const date = new Date(o.created_at).toLocaleString(S.lang === 'uz' ? 'uz-UZ' : 'ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
    return '<div class="ocard"><div class="oh"><b>№' + o.no + ' <span class="small muted" style="font-weight:500">' + date + '</span></b><span class="st ' + o.status + '">' + t('st')[o.status] + '</span></div>' +
      '<div class="oi">' + who + '<br>' + (o.items || []).map((i) => esc(i.emoji || '') + ' ' + esc(S.lang === 'uz' ? i.title_uz : i.title_ru) + (i.v ? ' (' + esc(i.v) + ')' : '') + ' × ' + i.q).join('<br>') + '<br><b>' + money(o.total) + '</b></div>' + steps +
      (btns ? '<div class="obtns">' + btns + '</div>' : '') + '</div>';
  }
  V.orders = () => {
    if (!tg) {
      const g = S.gorders || [];
      return header({ title: t('myOrders') }) + '<div class="sec">' + (g.length ? '<div class="note">ℹ️ ' + t('guestNote') + '</div><div class="olist">' + g.map((o) => '<div class="ocard"><div class="oh"><b>№' + o.no + ' <span class="small muted" style="font-weight:500">' + new Date(o.at).toLocaleDateString('ru-RU') + '</span></b></div><div class="oi">🏪 ' + esc(o.shop) + '<br>' + (o.items || []).map((i) => esc(S.lang === 'uz' ? i.tu || i.t : i.t) + (i.v ? ' (' + esc(i.v) + ')' : '') + ' × ' + i.q).join('<br>') + '<br><b>' + money(o.total) + '</b></div>' + msgBtns([o]) + '</div>').join('') + '</div>' : '<div class="empty"><div>📦</div>' + t('noOrders') + '</div>') + needTg() + '</div>' + tabbar('orders');
    }
    if (!D.myOrders) { api('myOrders').then((d) => { D.myOrders = d.orders || []; render(); }).catch(fail); return header({ title: t('myOrders') }) + loading() + tabbar('orders'); }
    return header({ title: t('myOrders') }) + '<div class="sec">' + (D.myOrders.length ? '<div class="olist">' + D.myOrders.map((o) => orderCard(o, 'buyer')).join('') + '</div>' : '<div class="empty"><div>📦</div>' + t('noOrders') + '</div>') + '</div>' + tabbar('orders');
  };
  V.profile = () => {
    const name = S.user.name || (tgUser && tgUser.first_name) || t('guest');
    const shop = D.me && D.me.shop;
    const favs = D.products.filter((p) => S.favs.includes(p.id));
    return header({ title: t('profile') }) + '<div class="sec"><div class="hello"><div class="ava">' + (tgUser && tgUser.photo_url ? '<img src="' + esc(tgUser.photo_url) + '" alt="">' : '🙂') + '</div><div><b>' + t('welcome') + ', ' + esc(name) + '!</b><div class="small muted">' + (tgUser && tgUser.username ? '@' + esc(tgUser.username) : '') + '</div></div></div>' +
      (!tg ? '<div class="note">📱 ' + t('openTg') + ' — <a href="https://t.me/' + BOT + '?startapp=home">@' + BOT + '</a></div>' : '') +
      '<div class="menu">' + (shop ? '<button data-go="#seller"><i>🏪</i>' + t('myShop') + '<span>' + t('st')[shop.status] + ' ›</span></button>' : '<button data-go="#seller"><i>🏪</i>' + t('becomeSeller') + '<span>›</span></button>') +
      '<button data-go="#orders"><i>📦</i>' + t('myOrders') + '<span>›</span></button>' +
      (D.me && D.me.admin ? '<button data-go="#admin"><i>🛡️</i>' + t('admin') + '<span>›</span></button>' : '') + '</div>' +
      '<div class="small muted" style="margin-top:14px;line-height:1.5">ℹ️ ' + t('rules') + '</div>' +
      (favs.length ? '<div class="h2" style="margin-top:18px">❤️ ' + t('fav') + '</div>' + grid(favs) : '') + '</div>' + tabbar('profile');
  };
  let shopEmoji = '', prodEmoji = '', photos = [], editId = null, colorPick = '';
  let video = '', vstat = '', vjob = 0; // ролик в форме, ход загрузки, номер загрузки (чтобы не попал в другой товар)
  const setVideo = (p) => { vjob++; vstat = ''; video = (p && p.video) || ''; };
  const SEMO = ['🏪', '👗', '👜', '💄', '💐', '🧁', '🍯', '🛠️', '💎', '🌿', '🎀', '🧸', '📱', '🛋️', '🪡', '👟'];
  const PEMO = ['📦', '👗', '👟', '👜', '🧴', '💍', '🎧', '📱', '🧸', '🍰', '🛋️', '🪴', '🧶', '🎁', '⌚', '🍯'];
  function shopForm(sh) {
    sh = sh || {};
    if (!shopEmoji) shopEmoji = sh.emoji || '🏪';
    if (!colorPick) colorPick = sh.color || COLORS[0];
    return '<div class="field"><label>' + t('shopName') + '</label><input id="s_name" maxlength="60" value="' + esc(sh.name || '') + '" placeholder="Nafis Butik"></div>' +
      '<div class="field"><label>' + t('city') + '</label><select id="s_city">' + CITIES.map((c) => '<option' + (c === sh.city ? ' selected' : '') + '>' + c + '</option>').join('') + '</select></div>' +
      '<div class="field"><label>' + t('shopCat') + '</label><select id="s_cat">' + CATS.map((c) => '<option value="' + c.id + '"' + (c.id === sh.cat ? ' selected' : '') + '>' + c.e + ' ' + esc(L(c)) + '</option>').join('') + '</select></div>' +
      '<div class="field"><label>' + t('about') + '</label><textarea id="s_about" rows="2" maxlength="500">' + esc(sh.about || '') + '</textarea></div>' +
      '<div class="field"><label>' + t('contact') + '</label><input id="s_contact" maxlength="64" value="' + esc(sh.contact || (tgUser && tgUser.username ? '@' + tgUser.username : '')) + '"></div>' +
      '<div class="field"><label>' + t('logo') + '</label><div class="emojis">' + SEMO.map((e) => '<button data-semo="' + e + '" class="' + (shopEmoji === e ? 'on' : '') + '">' + e + '</button>').join('') + '</div>' +
      '<div class="emojis" style="margin-top:8px">' + COLORS.map((c) => '<button data-color="' + c + '" class="' + (colorPick === c ? 'on' : '') + '" style="background:' + c + '"></button>').join('') + '</div></div>';
  }
  V.seller = (sub) => {
    if (!tg) return header({ back: true, title: t('myShop') }) + needTg() + tabbar('profile');
    if (!D.me) return header({ back: true, title: t('myShop') }) + loading() + tabbar('profile');
    const sh = D.me.shop;
    if (!sh || sub === 'edit') {
      return header({ back: true, title: sh ? t('shopEdit') : t('sellerForm') }) + '<div class="sec">' + (sh ? '' : '<div class="note">🏪 ' + t('banner2s') + '<br>' + t('rules') + '</div>') + shopForm(sh) +
        (sh ? '' : '<label class="row small" style="margin:6px 0 14px;align-items:flex-start"><input type="checkbox" id="s_offer" style="width:auto;margin-top:2px"> ' + t('offer') + '</label>') + '<div style="height:60px"></div></div>' +
        '<div class="action"><div class="in"><button class="btn" data-saveshop="1"' + (busy ? ' disabled' : '') + '>' + (sh ? t('save') : t('send')) + '</button></div></div>' + tabbar('profile');
    }
    if (sub === 'add' || sub === 'edit-p') {
      const p = sub === 'edit-p' ? D.myProducts.find((x) => x.id === editId) : null;
      if (!prodEmoji) prodEmoji = (p && p.e) || '📦';
      return header({ back: true, title: p ? t('editProduct') : t('addProduct') }) + '<div class="sec">' +
        (p ? '' : '<div class="field"><label>' + t('pasteLbl') + '</label><textarea id="n_paste" rows="3" placeholder="📱 iPhone 13 128GB&#10;💰 6 500 000 so‘m"></textarea><button class="btn ghost" style="margin-top:6px" data-parse="1">' + t('pasteBtn') + '</button></div>') +
        '<div class="field"><label>' + t('photos') + '</label><div class="phs">' + photos.map((u, i) => '<div class="ph"><img src="' + esc(u) + '" alt=""><button data-rmph="' + i + '">✕</button></div>').join('') +
        (photos.length < 6 ? '<label class="ph add">' + t('addPhoto') + '<input id="n_file" type="file" accept="image/*" multiple hidden></label>' : '') + '</div></div>' +
        '<div class="field"><label>' + t('videoL') + '</label><div class="phs">' + (video ? '<div class="ph"><video src="' + esc(video) + '#t=0.1" preload="metadata" muted playsinline></video><button data-rmvid="1">✕</button></div>' : vstat ? '<div class="ph add"><span id="n_vst">' + esc(vstat) + '</span><button data-rmvid="1">✕</button></div>' : '<label class="ph add">' + t('addVideo') + '<input id="n_vid" type="file" accept="video/*" hidden></label>') + '</div></div>' +
        '<div class="field"><label>' + t('vLinkL') + '</label><input id="n_vlink" type="url" inputmode="url" maxlength="300" value="' + esc(p ? p.vlink : '') + '" placeholder="https://"></div>' +
        (photos.length ? '' : '<div class="field"><label>' + t('icon') + '</label><div class="emojis">' + PEMO.map((e) => '<button data-pemo="' + e + '" class="' + (prodEmoji === e ? 'on' : '') + '">' + e + '</button>').join('') + '</div></div>') +
        '<div class="field"><label>' + t('pTitleUz') + '</label><input id="n_uz" maxlength="120" value="' + esc(p ? p.uz : '') + '"></div><div class="field"><label>' + t('pTitleRu') + '</label><input id="n_ru" maxlength="120" value="' + esc(p ? p.ru : '') + '"></div>' +
        '<div class="row"><div class="field" style="flex:1"><label>' + t('price') + '</label><input id="n_price" type="number" inputmode="numeric" value="' + (p ? p.price : '') + '"></div><div class="field" style="flex:1"><label>' + t('oldPrice') + '</label><input id="n_old" type="number" inputmode="numeric" value="' + (p && p.old ? p.old : '') + '"></div></div>' +
        '<div class="row"><div class="field" style="flex:1"><label>' + t('qty') + '</label><input id="n_qty" type="number" inputmode="numeric" value="' + (p ? p.stock : 1) + '"></div><div class="field" style="flex:1"><label>' + t('shopCat') + '</label><select id="n_cat">' + CATS.map((c) => '<option value="' + c.id + '"' + (c.id === (p ? p.cat : sh.cat) ? ' selected' : '') + '>' + esc(L(c)) + '</option>').join('') + '</select></div></div>' +
        '<div class="field"><label>' + t('variants') + '</label><input id="n_vars" value="' + esc(p ? p.vars.join(', ') : '') + '" placeholder="S, M, L"></div>' +
        '<div class="field"><label>' + t('descr') + '</label><textarea id="n_descr" rows="4" maxlength="2000">' + esc(p ? p.descr : '') + '</textarea></div>' +
        (p ? '<div class="row" style="gap:8px;margin-bottom:8px"><button class="btn ghost" data-post="' + p.id + '">' + t('postBtn') + '</button><button class="btn ghost" data-dupp="' + p.id + '">' + t('dupBtn') + '</button></div>' : '') +
        (p ? '<div class="row" style="gap:8px;margin-bottom:12px"><button class="btn ghost" data-hidep="' + p.id + '">' + (p.status === 'hidden' ? '👁 ' + t('show') : '🙈 ' + t('hide')) + '</button><button class="btn danger" data-delp="' + p.id + '">🗑 ' + t('del') + '</button></div>' : '') +
        '<div style="height:60px"></div></div><div class="action"><div class="in"><button class="btn" data-saveprod="' + (p ? p.id : '') + '"' + (busy ? ' disabled' : '') + '>' + t('save') + '</button></div></div>' + tabbar('profile');
    }
    if (!D.shopOrders) { api('shopOrders').then((d) => { D.shopOrders = d.orders || []; render(); }).catch(fail); }
    const prods = D.myProducts, inc = D.shopOrders || [];
    const rev = inc.filter((o) => o.status === 'done').reduce((a, o) => a + +o.total, 0);
    const views = prods.reduce((a, p) => a + (p.views || 0), 0);
    const link = shopLink(sh.id);
    return header({ back: true, title: t('myShop') }) + '<div class="sec">' +
      '<div class="hello"><div class="slogo" style="background:' + color(sh) + ';width:52px;height:52px">' + esc(sh.emoji || '🏪') + '</div><div style="flex:1"><b>' + esc(sh.name) + '</b><div class="small muted">' + esc(sh.city) + ' · <span class="st ' + sh.status + '">' + t('st')[sh.status] + '</span></div></div><button class="chip" data-go="#seller/edit">⚙️</button></div>' +
      (sh.status === 'pending' ? '<div class="note">⏳ ' + t('pendingShop') + '</div>' : '') + (sh.status === 'rejected' && sh.reject_reason ? '<div class="note">⚠️ ' + esc(sh.reject_reason) + '</div>' : '') +
      '<div class="stats"><div class="stat"><b>' + views + '</b><span>' + t('views') + '</span></div><div class="stat"><b>' + inc.length + '</b><span>' + t('orders') + '</span></div><div class="stat"><b>' + (rev >= 1e6 ? (rev / 1e6).toFixed(1) + 'M' : rev ? Math.round(rev / 1000) + 'k' : '0') + '</b><span>' + t('revenue') + '</span></div></div>' +
      (sh.status === 'ok' ? '<div class="field"><label>' + t('shopLink') + '</label><div class="linkbox"><code>' + link + '</code><button class="chip on" data-copy="' + link + '">' + t('copy') + '</button></div></div><div class="row" style="gap:8px;margin-bottom:14px"><button class="btn ghost" data-share="' + sh.id + '">🔗 ' + t('share') + '</button><button class="btn ghost" data-go="#shop/' + sh.id + '">👀 ' + t('openShop') + '</button></div>' : '') +
      '<div class="h2">' + t('incoming') + '</div>' + (D.shopOrders ? (inc.length ? '<div class="olist">' + inc.map((o) => orderCard(o, 'seller')).join('') + '</div>' : '<div class="muted small">' + t('noOrders') + '</div>') : loading()) +
      '<div class="h2" style="margin-top:18px">' + t('myProducts') + ' (' + prods.length + ')</div>' +
      (prods.length ? prods.map((p) => '<button class="prow" data-editp="' + p.id + '"><div class="mini" style="background:' + color(sh) + '">' + pic(p, 'im') + '</div><div class="cn"><b>' + esc(L(p)) + '</b><div class="small muted">' + money(p.price) + ' · ' + p.stock + ' ' + t('pcs') + ' · 👁 ' + (p.views || 0) + '</div>' + (p.status === 'rejected' && p.reason ? '<div class="small" style="color:var(--danger)">' + esc(p.reason) + '</div>' : '') + '</div><span class="st ' + p.status + '">' + t('st')[p.status] + '</span></button>').join('') : '<div class="muted small">' + t('addFirst') + '</div>') +
      '<div style="height:70px"></div></div><div class="action"><div class="in"><button class="btn" data-newp="1">＋ ' + t('addProduct') + '</button></div></div>' + tabbar('profile');
  };
  V.admin = () => {
    if (!tg || !(D.me && D.me.admin)) return header({ back: true, title: t('admin') }) + (D.me ? needTg() : loading()) + tabbar('profile');
    if (!D.admin) { api('adminData').then((d) => { D.admin = d; render(); }).catch(fail); return header({ back: true, title: t('admin') }) + loading() + tabbar('profile'); }
    const a = D.admin;
    const shopQ = (a.shops || []).map((s) => '<div class="ocard"><div class="oh"><b>' + esc(s.emoji) + ' ' + esc(s.name) + '</b><span class="st pending">' + t('st').pending + '</span></div><div class="oi">📍 ' + esc(s.city) + ' · ' + esc(L(catById(s.cat))) + '<br>' + esc(s.about) + '<br>💬 ' + esc(s.contact) + '</div><div class="obtns"><button class="btn" data-mod="shop:' + s.id + ':ok">' + t('approve') + '</button><button class="btn danger" data-mod="shop:' + s.id + ':rejected">' + t('reject') + '</button></div></div>').join('');
    const prodQ = (a.products || []).map((p0) => { const p = pmap(p0); return '<div class="ocard"><div class="row" style="align-items:flex-start"><div class="mini" style="width:64px;height:64px;border-radius:10px;overflow:hidden;font-size:30px;display:flex;align-items:center;justify-content:center;background:#F3F4F6;flex:0 0 auto">' + pic(p, 'im') + '</div><div class="oi" style="flex:1"><b>' + esc(p.ru) + '</b> / ' + esc(p.uz) + '<br>' + money(p.price) + ' · ' + p.stock + ' ' + t('pcs') + '<br>🏪 ' + esc((p0.bz_shops || {}).name || '') + (p.descr ? '<br><span class="small muted">' + esc(p.descr.slice(0, 160)) + '</span>' : '') + '</div></div>' + (p.video ? '<div class="avid">' + vtag(p) + '</div>' : '') + (p.vlink ? '<div style="margin-top:8px">' + vbtn(p) + '</div>' : '') + (p.photos.length > 1 ? '<div class="phs" style="margin-top:8px">' + p.photos.slice(1).map((u) => '<div class="ph"><img src="' + esc(u) + '" alt=""></div>').join('') + '</div>' : '') + '<div class="obtns"><button class="btn" data-mod="product:' + p.id + ':ok">' + t('approve') + '</button><button class="btn danger" data-mod="product:' + p.id + ':rejected">' + t('reject') + '</button></div></div>'; }).join('');
    return header({ back: true, title: t('admin') }) + '<div class="sec">' +
      '<div class="stats"><div class="stat"><b>' + a.stats.shops + '</b><span>' + t('shops') + '</span></div><div class="stat"><b>' + a.stats.products + '</b><span>' + t('products') + '</span></div><div class="stat"><b>' + a.stats.orders + '</b><span>' + t('orders') + '</span></div></div>' +
      '<div class="h2">' + t('queueShops') + ' (' + (a.shops || []).length + ')</div>' + (shopQ || '<div class="muted small">' + t('queueEmpty') + '</div>') +
      '<div class="h2" style="margin-top:16px">' + t('queueProducts') + ' (' + (a.products || []).length + ')</div>' + (prodQ || '<div class="muted small">' + t('queueEmpty') + '</div>') +
      '<div class="h2" style="margin-top:16px">' + t('allOrders') + '</div>' + ((a.orders || []).length ? '<div class="olist">' + a.orders.map((o) => orderCard(o, 'admin')).join('') + '</div>' : '<div class="muted small">' + t('noOrders') + '</div>') +
      '</div>' + tabbar('profile');
  };

  // ---------- роутер ----------
  let focusQ = false;
  const route = () => { const h = location.hash.replace(/^#/, ''); return !h || h.indexOf('tgWebApp') >= 0 ? 'home' : h; };
  function render() {
    const [r, a] = route().split('/');
    const html = r === 'catalog' ? V.catalog(a) : r === 'p' ? V.p(a) : r === 'shop' ? V.shop(a) : r === 'cart' ? V.cart() : r === 'checkout' ? V.checkout() : r === 'ok' ? V.ok() :
      r === 'orders' ? V.orders() : r === 'profile' ? V.profile() : r === 'seller' ? V.seller(a) : r === 'admin' ? V.admin() : V.home();
    const pv = document.querySelector('#app .pv'), playing = pv && !pv.paused;
    $app.innerHTML = html;
    // экран перерисован, пока ролик играл — возвращаем тот же плеер, чтобы просмотр не сбросился
    if (pv && (playing || pv.currentTime > 0)) { const nv = [...document.querySelectorAll('#app .pv')].find((x) => x.src === pv.src); if (nv) { nv.replaceWith(pv); if (playing) pv.play().catch(() => {}); } }
    document.documentElement.lang = S.lang;
    if (tg) { if (r === 'home') tg.BackButton.hide(); else tg.BackButton.show(); }
    if (focusQ) { focusQ = false; const q = document.getElementById('q'); if (q) { q.focus(); const n = q.value.length; try { q.setSelectionRange(n, n); } catch (x) {} } }
  }
  // при каждом входе в заказы/кабинет/модерацию — тихо подтягиваем свежие данные
  const FRESH = { orders: ['myOrders', (d) => { D.myOrders = d.orders || []; }], seller: ['shopOrders', (d) => { D.shopOrders = d.orders || []; }], admin: ['adminData', (d) => { D.admin = d; }] };
  function refresh() {
    const r = route(), f = FRESH[r]; if (!f || !tg) return;
    api(f[0]).then((d) => { f[1](d); if (route() === r) render(); }).catch(() => {});
    if (r === 'seller') api('me').then((d) => { D.me = d; D.myProducts = (d.products || []).map(pmap); if (route() === r) render(); }).catch(() => {});
  }
  window.addEventListener('hashchange', () => { window.scrollTo(0, 0); render(); refresh(); });

  let formCache = {};
  function keepForm() { formCache = {}; document.querySelectorAll('#app input,#app textarea,#app select').forEach((i) => { if (i.id && i.type !== 'file') formCache[i.id] = i.type === 'checkbox' ? i.checked : i.value; }); }
  function restoreForm() { Object.keys(formCache).forEach((id) => { const i = document.getElementById(id); if (i) { if (i.type === 'checkbox') i.checked = formCache[id]; else i.value = formCache[id]; } }); }
  const rerender = () => { keepForm(); render(); restoreForm(); };
  const val = (id) => { const e = document.getElementById(id); return e ? e.value.trim() : ''; };
  // ссылка «написать продавцу» с готовым текстом заказа: телефон → WhatsApp, @username → Telegram
  function sellerMsg(o) {
    const c = String(o.contact || '').trim(); if (!c) return null;
    const lines = (o.items || []).map((i) => '• ' + (S.lang === 'uz' ? i.tu || i.t : i.t) + (i.v ? ' (' + i.v + ')' : '') + ' × ' + i.q + ' — ' + money(i.p * i.q));
    const txt = t('hello') + ' №' + o.no + '\n' + lines.join('\n') + '\n' + t('total') + ': ' + money(o.total) + '\n' + t('fromSite') + ': ' + (S.user.name || '') + ', ' + (S.user.phone || '') + (way === 'courier' && S.user.addr ? '\n📍 ' + S.user.addr : '');
    const digits = c.replace(/\D/g, '');
    if (!c.startsWith('@') && digits.length >= 9) { const num = digits.length === 9 ? '998' + digits : digits; return { kind: 'wa', url: 'https://wa.me/' + num + '?text=' + encodeURIComponent(txt), txt: txt }; }
    const u = c.replace(/^@/, '').replace(/^https?:\/\/t\.me\//, '');
    if (/^[a-z][\w]{3,}$/i.test(u)) return { kind: 'tg', url: 'https://t.me/' + u, txt: txt };
    return null;
  }
  function openContact(c) {
    c = String(c).trim();
    const digits = c.replace(/[^\d+]/g, '');
    const url = c.startsWith('@') || /^[a-z][\w]{3,}$/i.test(c) ? 'https://t.me/' + c.replace(/^@/, '') : digits.length >= 9 ? 'tel:' + digits : '';
    if (!url) { toast(c, '💬'); return; }
    if (url.startsWith('https://t.me/') && tg) tg.openTelegramLink(url); else window.location.href = url;
  }

  // ---------- действия ----------
  document.addEventListener('click', async (e) => {
    const el = e.target.closest('[data-act],[data-go],[data-lang],[data-add],[data-fav],[data-var],[data-buy],[data-q],[data-way],[data-place],[data-contact],[data-sort],[data-semo],[data-pemo],[data-color],[data-saveshop],[data-saveprod],[data-newp],[data-editp],[data-hidep],[data-delp],[data-rmph],[data-copy],[data-share],[data-os],[data-mod],[data-contact-seller],[data-report],[data-sharep],[data-post],[data-parse],[data-dupp],[data-city],[data-rate],[data-msg],[data-vlink],[data-rmvid]');
    if (!el) return;
    const d = el.dataset;
    if (d.fav) { e.stopPropagation(); const i = S.favs.indexOf(d.fav); i >= 0 ? S.favs.splice(i, 1) : S.favs.push(d.fav); save(); haptic(); render(); return; }
    if (d.add) { e.stopPropagation(); addToCart(d.add, ''); return; }
    if (d.contactSeller) { e.stopPropagation(); openContact(d.contactSeller); return; }
    if (d.act === 'back') { history.length > 1 ? history.back() : (location.hash = '#home'); return; }
    if (d.lang) { S.lang = d.lang; save(); rerender(); return; }
    if (d.var) { sel[route().split('/')[1]] = d.var; render(); return; }
    if (d.buy) { const p = prodById(d.buy); if (p.vars.length && !sel[p.id]) { toast(t('variant'), '👆'); return; } addToCart(p.id, sel[p.id] || ''); return; }
    if (d.q) { const [i, k] = d.q.split(':').map(Number); const c = S.cart[i]; if (!c) return; const p = prodById(c.pid); c.q += k; if (p && c.q > p.stock) c.q = p.stock; if (c.q <= 0) S.cart.splice(i, 1); save(); render(); return; }
    if (d.way) { way = d.way; rerender(); return; }
    if (d.contact) {
      try { tg.requestContact((ok, res) => { const ph = res && res.responseUnsafe && res.responseUnsafe.contact && res.responseUnsafe.contact.phone_number; if (ph) { const f = document.getElementById('f_phone'); if (f) f.value = '+' + String(ph).replace(/^\+/, ''); } }); } catch (x) {}
      return;
    }
    if (d.place) { placeOrder(); return; }
    if (d.sort) { sortMode = d.sort; render(); return; }
    if (d.semo) { shopEmoji = d.semo; rerender(); return; }
    if (d.color) { colorPick = d.color; rerender(); return; }
    if (d.pemo) { prodEmoji = d.pemo; rerender(); return; }
    if (d.saveshop !== undefined) { saveShop(); return; }
    if (d.newp) { editId = null; photos = []; setVideo(null); prodEmoji = ''; location.hash = '#seller/add'; return; }
    if (d.editp) { const p = D.myProducts.find((x) => x.id === d.editp); editId = d.editp; photos = p ? p.photos.slice() : []; setVideo(p); prodEmoji = p ? p.e : ''; location.hash = '#seller/edit-p'; return; }
    if (d.saveprod !== undefined) { saveProduct(d.saveprod || null, false); return; }
    if (d.hidep) { const p = D.myProducts.find((x) => x.id === d.hidep); saveProduct(d.hidep, p && p.status !== 'hidden'); return; }
    if (d.delp) { if (!confirm(t('confirmDel'))) return; try { await api('deleteProduct', { id: d.delp }); D.myProducts = D.myProducts.filter((p) => p.id !== d.delp); D.products = D.products.filter((p) => p.id !== d.delp); toast(t('saved')); location.hash = '#seller'; } catch (x) { fail(x); } return; }
    if (d.vlink) { if (tg && d.vlink.startsWith('https://t.me/')) tg.openTelegramLink(d.vlink); else if (tg) tg.openLink(d.vlink); else window.open(d.vlink, '_blank', 'noopener'); return; }
    if (d.rmvid) { setVideo(null); rerender(); return; }
    if (d.rmph) { photos.splice(+d.rmph, 1); rerender(); return; }
    if (d.copy) { (navigator.clipboard ? navigator.clipboard.writeText(d.copy) : Promise.reject()).then(() => toast(t('copied')), () => toast(d.copy, '🔗')); return; }
    if (d.share) { const sh = shopById(d.share) || {}; const url = 'https://t.me/share/url?url=' + encodeURIComponent(shopLink(d.share)) + '&text=' + encodeURIComponent('🛍️ ' + (sh.name || 'TG-Bozor')); if (tg) tg.openTelegramLink(url); else window.open(url, '_blank'); return; }
    if (d.msg) { e.preventDefault(); const url = el.getAttribute('href'); if (tg && url.startsWith('https://t.me/')) tg.openTelegramLink(url); else if (tg) tg.openLink(url); else window.open(url, '_blank'); if (url.startsWith('https://t.me/') && navigator.clipboard) { const o = (V._okOrders || []).concat(S.gorders || []).find((x) => String(x.no) === d.msg); const m = o && sellerMsg(o); if (m) navigator.clipboard.writeText(m.txt).then(() => toast(t('copied')), () => {}); } return; }
    if (d.rate) {
      const [id, n] = d.rate.split(':'); const txt = prompt(t('reviewQ'), ''); if (txt === null) return;
      el.disabled = true;
      try { await api('review', { id: id, stars: +n, text: txt }); haptic('medium'); toast(t('thanks'), '⭐'); D.myOrders = null; render(); loadCatalog(); } catch (x) { fail(x); el.disabled = false; }
      return;
    }
    if (d.city !== undefined) { cityF = d.city; render(); return; }
    if (d.sharep) { const p = prodById(d.sharep) || {}; const url = 'https://t.me/share/url?url=' + encodeURIComponent(prodLink(d.sharep)) + '&text=' + encodeURIComponent((p.e || '🛍️') + ' ' + L(p) + ' — ' + money(p.price)); if (tg) tg.openTelegramLink(url); else window.open(url, '_blank'); return; }
    if (d.post) { const p = prodById(d.post) || D.myProducts.find((x) => x.id === d.post); if (!p) return; const txt = postText(p); (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast(t('postCopied'), '📋'), () => { prompt('', txt); }); return; }
    if (d.parse) {
      const a = parseAd(val('n_paste')); const setv = (id, v) => { const f = document.getElementById(id); if (f && v) f.value = v; };
      const cyr = /[а-яё]/i.test(a.title);
      setv(cyr ? 'n_ru' : 'n_uz', a.title); setv('n_price', a.price || ''); setv('n_old', a.old || ''); setv('n_vars', a.vars); setv('n_descr', a.descr);
      toast(t('pasted'), '✨'); return;
    }
    if (d.dupp) { const p = D.myProducts.find((x) => x.id === d.dupp); if (!p) return; keepForm(); editId = null; photos = p.photos.slice(); setVideo(p); prodEmoji = p.e; location.hash = '#seller/add'; setTimeout(() => { restoreForm(); }, 60); return; }
    if (d.report) { const r = prompt(t('reasonQ')); if (r === null) return; if (!tg) { toast(t('openTg'), '📱'); return; } api('report', { pid: d.report, reason: r }).then(() => toast(t('reported')), fail); return; }
    if (d.os) {
      const [id, st] = d.os.split(':');
      if (st === 'cancel' && !confirm(t('cancelOrder') + '?')) return;
      el.disabled = true;
      try { await api('setOrderStatus', { id: id, status: st }); haptic('medium'); D.shopOrders = null; D.myOrders = null; D.admin = null; render(); } catch (x) { fail(x); el.disabled = false; }
      return;
    }
    if (d.mod) {
      const [type, id, st] = d.mod.split(':');
      let reason = '';
      if (st !== 'ok') { reason = prompt(t('reason')); if (reason === null) return; }
      el.disabled = true;
      try { await api('moderate', { type: type, id: id, status: st, reason: reason }); D.admin = null; render(); loadCatalog(); } catch (x) { fail(x); el.disabled = false; }
      return;
    }
    if (d.go) { location.hash = d.go; return; }
  });
  document.addEventListener('input', (e) => {
    if (e.target.id === 'q') {
      V._q = e.target.value;
      if (!route().startsWith('catalog')) { focusQ = true; location.hash = '#catalog'; }
      else { const pos = e.target.selectionStart; render(); const q = document.getElementById('q'); q.focus(); try { q.setSelectionRange(pos, pos); } catch (x) {} }
    }
  });
  document.addEventListener('change', async (e) => {
    if (e.target.id === 'n_vid') { addVideo((e.target.files || [])[0]); return; }
    if (e.target.id !== 'n_file') return;
    const files = Array.from(e.target.files || []).slice(0, 6 - photos.length);
    if (!files.length) return;
    keepForm(); toast(t('uploading'), '⏳');
    for (const f of files) {
      try { const data = await compress(f); const r = await api('upload', { data: data }); photos.push(r.url); render(); restoreForm(); } catch (x) { fail(x); }
    }
  });
  // ---------- видео товара: сжимаем прямо в телефоне (до 960 px, 30 секунд), потом грузим в хранилище ----------
  const VSEC = 30, VRAW = 5e6, VMAX = 10e6;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const within = (pr, ms) => Promise.race([pr, wait(ms).then(() => { throw new Error('video'); })]);
  const on = (el, ev) => new Promise((res, rej) => { el.addEventListener(ev, res, { once: true }); el.addEventListener('error', () => rej(new Error('video')), { once: true }); });
  // H.265 с части телефонов не открывается у других — такие ролики всегда пересохраняем
  async function isHevc(f) { const k = 1 << 20; for (const p of [f.slice(0, k), f.slice(Math.max(0, f.size - k))]) if (/hvc1|hev1|dvh1|dvhe/.test(new TextDecoder('latin1').decode(await p.arrayBuffer()))) return true; return false; }
  async function openVideo(file) {
    const v = document.createElement('video'); v.playsInline = true; v.muted = true; v.preload = 'auto';
    v.style.cssText = 'position:fixed;left:0;top:0;width:2px;height:2px;opacity:.01;pointer-events:none'; v.src = URL.createObjectURL(file); document.body.appendChild(v);
    try { await within(on(v, 'loadedmetadata'), 20000); if (!v.videoWidth) throw new Error('video'); } catch (x) { closeVideo(v); throw x; }
    return v;
  }
  function closeVideo(v) { try { v.pause(); URL.revokeObjectURL(v.src); v.remove(); } catch (x) {} }
  function canvasOf(v, max) { const k = Math.min(1, max / Math.max(v.videoWidth, v.videoHeight)); const c = document.createElement('canvas'); c.width = Math.round(v.videoWidth * k / 2) * 2; c.height = Math.round(v.videoHeight * k / 2) * 2; return c; }
  async function frameOf(v) { // кадр для карточки, если продавец не добавил фото
    if (v.readyState < 2) await within(on(v, 'loadeddata'), 5000);
    const s = within(on(v, 'seeked'), 5000); v.currentTime = Math.min(1, (isFinite(v.duration) ? v.duration : 2) / 2); await s;
    const c = canvasOf(v, 1280); c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
    const d = c.toDataURL('image/webp', 0.82); return d.startsWith('data:image/webp') ? d : c.toDataURL('image/jpeg', 0.85);
  }
  async function shrink(v, onp, alive) {
    if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) throw new Error('too big');
    const c = canvasOf(v, 960), g = c.getContext('2d'), stream = c.captureStream(30);
    let ac = null, sound = false;
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); await Promise.race([ac.resume(), wait(700)]); if (ac.state === 'running') { const dst = ac.createMediaStreamDestination(); ac.createMediaElementSource(v).connect(dst); stream.addTrack(dst.stream.getAudioTracks()[0]); sound = true; } } catch (x) {}
    const H = 'video/mp4;codecs=avc1.42E01F';
    const type = (sound ? [H + ',mp4a.40.2', H + ',opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4'] : [H, 'video/webm;codecs=vp8', 'video/webm', 'video/mp4']).find((x) => MediaRecorder.isTypeSupported(x));
    if (!type) throw new Error('too big');
    try {
      v.currentTime = 0; v.muted = !sound;
      try { await within(v.play(), 8000); } catch (x) { v.muted = true; await within(v.play(), 8000); }
      const rec = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 1100000, audioBitsPerSecond: 64000 }), parts = [];
      rec.ondataavailable = (e) => { if (e.data.size) parts.push(e.data); };
      const end = isFinite(v.duration) ? Math.min(VSEC, v.duration) : VSEC;
      await new Promise((res, rej) => {
        let last = -1, lastAt = Date.now();
        const tick = setInterval(() => {
          g.drawImage(v, 0, 0, c.width, c.height); onp(Math.min(99, Math.round(v.currentTime / end * 100)));
          if (v.currentTime !== last) { last = v.currentTime; lastAt = Date.now(); } else if (v.paused && !v.ended) v.play().catch(() => {});
          const bad = !alive() ? 'stop' : Date.now() - lastAt > 15000 && !v.ended ? 'video' : '';
          if (bad || v.ended || v.currentTime >= VSEC) { clearInterval(tick); if (bad) { try { rec.stop(); } catch (x) {} rej(new Error(bad)); } else rec.stop(); }
        }, 33);
        rec.onstop = res; rec.onerror = () => { clearInterval(tick); rej(new Error('video')); };
        rec.start(1000);
      });
      return new Blob(parts, { type: type.split(';')[0] });
    } finally { stream.getTracks().forEach((x) => x.stop()); if (ac) ac.close().catch(() => {}); }
  }
  function putFile(url, blob, onp) {
    return new Promise((res, rej) => {
      const x = new XMLHttpRequest(); x.open('PUT', url); x.setRequestHeader('content-type', blob.type); x.setRequestHeader('cache-control', 'max-age=31536000');
      x.upload.onprogress = (e) => { if (e.lengthComputable) onp(Math.round(e.loaded / e.total * 100)); };
      x.onload = () => (x.status < 300 ? res() : rej(new Error('upload ' + x.status))); x.onerror = () => rej(new Error('network')); x.send(blob);
    });
  }
  async function addVideo(file) {
    if (!file) return;
    const job = ++vjob, alive = () => job === vjob;
    const show = (k, n) => { if (!alive()) return; vstat = t(k) + ' ' + n + '%'; const el = document.getElementById('n_vst'); if (el) el.textContent = vstat; };
    vstat = t('vPrep') + ' 0%'; rerender(); toast(t('vKeep'), '🎬');
    let v = null;
    try {
      v = await openVideo(file);
      const long = !isFinite(v.duration) || v.duration > VSEC + 1, hevc = await isHevc(file);
      const raw = () => file.slice(0, file.size, /webm/.test(file.type) ? 'video/webm' : 'video/mp4');
      let frame = ''; if (!photos.length) { try { frame = await frameOf(v); } catch (x) {} }
      let blob;
      if (file.size <= VRAW && !long && !hevc) blob = raw();
      else { try { blob = await shrink(v, (n) => show('vPrep', n), alive); if (!blob.size) throw new Error('video'); } catch (x) { if (!alive()) return; if (file.size <= VMAX && !long && !hevc) blob = raw(); else throw new Error(file.size > VMAX || long ? 'too big' : 'video'); } }
      if (!alive()) return;
      if (blob.size > VMAX) throw new Error('too big');
      show('vUp', 0);
      const r = await api('videoUpload', { type: blob.type, size: blob.size });
      await putFile(r.put, blob, (n) => show('vUp', n));
      if (!alive()) return;
      if (frame && !photos.length) { try { const f = await api('upload', { data: frame }); if (alive() && !photos.length) photos.push(f.url); } catch (x) {} }
      if (!alive()) return;
      video = r.url; toast(t(long ? 'vCut' : 'vOk'), '🎬');
    } catch (x) { if (alive()) fail(x); } finally { if (v) closeVideo(v); if (alive()) { vstat = ''; if (/^seller\/(add|edit-p)$/.test(route())) rerender(); } }
  }
  function compress(file) {
    return new Promise((res, rej) => {
      const img = new Image(); const url = URL.createObjectURL(file);
      img.onload = () => {
        const max = 1280; let w = img.naturalWidth, h = img.naturalHeight; const k = Math.min(1, max / Math.max(w, h)); w = Math.round(w * k); h = Math.round(h * k);
        const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(img, 0, 0, w, h); URL.revokeObjectURL(url);
        let d = c.toDataURL('image/webp', 0.82); if (!d.startsWith('data:image/webp')) d = c.toDataURL('image/jpeg', 0.85);
        res(d);
      };
      img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('image')); };
      img.src = url;
    });
  }

  async function placeOrder() {
    if (busy) return;
    const name = val('f_name'), phone = val('f_phone'), addr = val('f_addr'), comment = val('f_com');
    if (!name || phone.replace(/\D/g, '').length < 9 || (way === 'courier' && !addr)) { fail({ message: 'fill' }); return; }
    S.user = { name: name, phone: phone, addr: addr || S.user.addr || '' }; save();
    busy = true; keepForm(); render(); restoreForm();
    try {
      const r = await api(tg ? 'placeOrder' : 'guestOrder', { items: S.cart, name: name, phone: phone, way: way, addr: addr, comment: comment });
      V._okOrders = r.orders || [];
      if (!tg) { S.gorders = V._okOrders.map((o) => ({ no: o.no, shop: o.shop, total: o.total, at: Date.now(), contact: o.contact, items: o.items })).concat(S.gorders || []).slice(0, 30); }
      S.cart = []; save(); D.myOrders = null;
      V._okNos = (r.orders || []).map((o) => '№' + o.no + ' — ' + o.shop).join(', ');
      try { tg.HapticFeedback.notificationOccurred('success'); } catch (x) {}
      location.hash = '#ok'; loadCatalog();
    } catch (x) {
      if (x.code === 409) { toast(t('gone'), '⚠️'); await loadCatalog(); location.hash = '#cart'; } else fail(x);
    } finally { busy = false; if (route() === 'checkout') rerender(); }
  }
  async function saveShop() {
    if (busy) return;
    const isNew = !(D.me && D.me.shop);
    if (val('s_name').length < 2) { toast(t('shopName'), '⚠️'); return; }
    if (isNew && !(document.getElementById('s_offer') || {}).checked) { toast(t('offer'), '⚠️'); return; }
    busy = true; rerender();
    try {
      const r = await api('saveShop', { name: val('s_name'), city: val('s_city'), cat: val('s_cat'), about: val('s_about'), contact: val('s_contact'), emoji: shopEmoji, color: colorPick });
      D.me.shop = r.shop; toast(isNew && r.shop.status === 'pending' ? t('newShopSent') : t('saved')); location.hash = '#seller'; loadCatalog();
    } catch (x) { fail(x); } finally { busy = false; if (route().startsWith('seller')) rerender(); }
  }
  async function saveProduct(id, hidden) {
    if (busy) return;
    let body;
    if (route() === 'seller/add' || route() === 'seller/edit-p') {
      body = { title_uz: val('n_uz'), title_ru: val('n_ru'), price: val('n_price').replace(/\s/g, ''), old_price: val('n_old').replace(/\s/g, ''), stock: val('n_qty'), cat: val('n_cat'), vars: val('n_vars').split(',').map((s) => s.trim()).filter(Boolean), descr: val('n_descr'), photos: photos, video: video, video_link: val('n_vlink'), emoji: prodEmoji || '📦' };
      if (vstat) { toast(t('vWait'), '⏳'); return; }
      if ((!body.title_uz && !body.title_ru) || !(+body.price > 0)) { toast(t('pTitleRu') + ' / ' + t('price'), '⚠️'); return; }
    } else { const p = D.myProducts.find((x) => x.id === id); body = { title_uz: p.uz, title_ru: p.ru, price: p.price, old_price: p.old, stock: p.stock, cat: p.cat, vars: p.vars, descr: p.descr, photos: p.photos, video: p.video, video_link: p.vlink, emoji: p.e }; }
    if (id) { body.id = id; body.hidden = !!hidden; }
    busy = true; rerender();
    try {
      const r = await api('saveProduct', body);
      const np = pmap(r.product); const i = D.myProducts.findIndex((x) => x.id === np.id); if (i >= 0) D.myProducts[i] = np; else D.myProducts.unshift(np);
      toast(np.status === 'pending' ? t('st').pending : t('saved')); photos = []; setVideo(null); location.hash = '#seller'; loadCatalog();
    } catch (x) { fail(x); } finally { busy = false; if (route().startsWith('seller')) rerender(); }
  }

  // ---------- запуск ----------
  if (W) { try { W.ready(); W.expand(); W.setHeaderColor('#ffffff'); W.setBackgroundColor('#ffffff'); } catch (x) {} }
  if (tg) { document.body.classList.add('tg'); tg.BackButton.onClick(() => (history.length > 1 ? history.back() : (location.hash = '#home'))); try { tg.disableVerticalSwipes(); } catch (x) {} }
  const sp = (tg && tg.initDataUnsafe.start_param) || new URLSearchParams(location.search).get('startapp') || '';
  const go = new URLSearchParams(location.search).get('go') || '';
  if (sp.startsWith('s_')) location.hash = '#shop/' + sp.slice(2);
  else if (sp.startsWith('p_')) location.hash = '#p/' + sp.slice(2);
  else if (/^(seller|orders|admin|catalog|cart)$/.test(go)) location.hash = '#' + go;
  else if (location.hash.indexOf('tgWebApp') >= 0) history.replaceState(null, '', location.pathname + location.search + '#home');
  render(); loadCatalog(); loadMe();
})();
