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
      managedT: 'Biz yuritayotgan do‘konlar', managedHint: 'Sotuvchi hali kirmagan. Unga taklif havolasini yuboring: ochsa, do‘kon uniki bo‘ladi.', invite: 'Taklif', joinedT: 'Do‘koningiz tayyor!', joinedS: 'Mahsulotlaringizni biz qo‘shib qo‘ydik. Narx va qoldiqni tekshiring, ⚙️ da yetkazib berish va kartani yozing.', eClaim: 'Havola eskirgan yoki do‘kon egasi bor', eHas: 'Sizda do‘kon bor. Ikkinchisi uchun bizga yozing', eAdm: 'Bu havola sotuvchi uchun',
      queueShops: 'Tekshiruvdagi do‘konlar', queueProducts: 'Tekshiruvdagi mahsulotlar', queueEmpty: 'Navbat bo‘sh', allOrders: 'So‘nggi buyurtmalar', reason: 'Sabab (ixtiyoriy)',
      fSale: 'Chegirmali', fVideo: 'Videoli', fPrice: 'Narx', fFrom: 'dan', fTo: 'gacha', fReset: 'Tozalash', fP: ['100 000 gacha', '100–300 ming', '300 ming – 1 mln', '1 mln dan'], fEmpty: 'Bunday mahsulot hozircha yo‘q',
      askT: 'Sotuvchidan so‘rang', askH: 'Savolni bosing: sotuvchi bilan yozishma ochiladi, matn tayyor. Yuborishni o‘zingiz bosasiz.', askHi: 'Assalomu alaykum! TG-Bozordagi mahsulot bo‘yicha savolim bor:', askOk: 'Savol nusxalandi. Yozishmada matn bo‘lmasa, joylashtiring',
      ask: { stock: 'Hozir bormi?', size: 'Qanday o‘lchamlari bor?', color: 'Qanday ranglari bor?', deliv: 'Yetkazib berasizmi?', delivC: '{c} — yetkazib berasizmi?', photo: 'Yana rasm yoki video yubora olasizmi?', last: 'Oxirgi narxi qancha?', warr: 'Kafolati bormi?', fresh: 'Yaroqlilik muddati qancha?' },
      negot: 'Kelishiladi', noContact: 'Sotuvchi aloqa ma’lumotini ko‘rsatmagan',
      jobT: 'Vakansiyalar', jobLead: 'Ish beruvchilardan bo‘sh o‘rinlar', jobEmpty: 'Hozircha vakansiyalar yo‘q. Xodim kerakmi? Vakansiyangizni qo‘shing — bepul', jobAdd: 'Vakansiya qo‘shish', jobOrder: 'Murojaat qilish', jobHi: 'Assalomu alaykum! TG-Bozordagi vakansiyangiz bo‘yicha murojaat qilyapman:', askHiJ: 'Assalomu alaykum! TG-Bozordagi vakansiyangiz bo‘yicha savolim bor:',
      jobHint: 'Bu vakansiya: soni kerak emas. Maosh «…dan» deb ko‘rsatiladi, 0 yozsangiz — «Kelishiladi». Nomzod sizga to‘g‘ridan-to‘g‘ri yozadi.', jobPrice: 'Maosh (…dan), so‘m', jobVars: 'Ish turlari (vergul bilan)',
      askJ: { sched: 'Ish grafigi qanday?', pay: 'Maoshi qancha?', exp: 'Tajriba kerakmi?', where: 'Ish joyi qayerda?', start: 'Qachondan ishga chiqsa bo‘ladi?' },
      svcT: 'Xizmatlar', svcLead: 'Ustalar, ta’mirlash, tikuvchilik', svcAll: 'Hammasi', svcEmpty: 'Hozircha xizmatlar yo‘q. Birinchi bo‘lib o‘z xizmatingizni qo‘shing — bepul', svcAdd: 'Xizmat qo‘shish', svcFrom: 'dan', svcMore: 'Batafsil', svcOrder: 'Xizmatga buyurtma berish', svcHi: 'Assalomu alaykum! TG-Bozordagi xizmatingizga buyurtma bermoqchiman:', askHiS: 'Assalomu alaykum! TG-Bozordagi xizmatingiz bo‘yicha savolim bor:',
      svcHint: 'Bu xizmat: soni kerak emas, narx «…dan» deb ko‘rsatiladi, 0 yozsangiz — «Kelishiladi». Mijoz sizga to‘g‘ridan-to‘g‘ri yozadi, savat ishlatilmaydi.', svcVars: 'Xizmat turlari (vergul bilan)', svcPrice: 'Narx (…dan), so‘m',
      askS: { when: 'Qachon kela olasiz?', visit: 'Uyga kelib xizmat ko‘rsatasizmi?', cost: 'Mening ishim qanchaga tushadi?', guar: 'Ishingizga kafolat berasizmi?', works: 'Ishlaringizdan namuna ko‘rsata olasizmi?' },
      sum: 'so‘m', nothing: 'Hech narsa topilmadi', sPop: 'Ommabop', sCheap: 'Arzonroq', sExp: 'Qimmatroq', sNew: 'Yangi', products: 'mahsulot', seeAll: 'Hammasi', more: 'Yana ko‘rsatish', shown: '{n} / {m} ko‘rsatildi',
      banner1: 'Telegramdan chiqmasdan xarid qiling', banner1s: 'Do‘konlar va mahsulotlar bir joyda', banner2: 'Do‘koningizni 5 daqiqada oching', banner2s: 'Bepul. Komissiyasiz.', banner3: 'Sotuvchilar uchun', banner3s: 'O‘z havolangiz — Instagram va kanal uchun',
      copied: 'Havola nusxalandi', copiedMsg: 'Xabar nusxalandi. Yozishmada matn bo‘lmasa, joylashtiring', msgSeller: 'Sotuvchiga yozish', msgWa: 'WhatsApp’da yozish', msgTg: 'Telegram’da yozish', okGuest: 'Buyurtma sotuvchiga yuborildi. Tezroq javob olish uchun sotuvchiga yozing:', guestNote: 'Buyurtma holati shu yerda ko‘rinadi. Ro‘yxat faqat shu brauzerda saqlanadi.', rate: 'Baholang', thanks: 'Rahmat! Baho qabul qilindi', reviewQ: 'Izoh (ixtiyoriy):', reviewsT: 'Sharhlar', noReviews: 'Hali sharh yo‘q', webOrder: 'saytdan', hello: 'Assalomu alaykum! TG-Bozor orqali buyurtma', fromSite: 'Ism', postBtn: '📋 Guruhlar uchun matn', postCopied: 'E’lon matni nusxalandi — guruhga joylang', pasteLbl: 'Telegramdagi e’loningizni joylang — maydonlar o‘zi to‘ladi', pasteBtn: '✨ To‘ldirish', pasted: 'To‘ldirildi, tekshiring', dupBtn: '📄 Nusxa', allCities: 'Barcha shaharlar', similar: 'O‘xshash mahsulotlar', order: 'Buyurtma', added: 'Savatga qo‘shildi', welcome: 'Salom', guest: 'Mehmon', youPhone: 'Telefoningizni faqat sotuvchi, buyurtmani qabul qilgach ko‘radi.',
      openShop: 'Do‘konni ko‘rish', addFirst: 'Hali mahsulot yo‘q — birinchisini qo‘shing', empty: 'Hozircha mahsulotlar yo‘q', emptyS: 'Birinchi sotuvchi bo‘ling — do‘kon ochish bepul!',
      openTg: 'Bu amal uchun ilovani Telegramda oching', openTgBtn: 'Telegramda ochish', loading: 'Yuklanmoqda…', loadFail: 'Yuklab bo‘lmadi', loadFailS: 'Internetni tekshirib, qayta urinib ko‘ring', retry: 'Qayta urinish', staleNote: 'Saqlangan ma’lumotlar ko‘rsatilmoqda', noStock: 'hozir mavjud emas', rmItem: 'Olib tashlash', allShops: 'Barcha do‘konlar', shopsN: 'Do‘konlar: {n}', err: 'Xatolik. Qayta urinib ko‘ring.', saved: 'Saqlandi',
      gone: 'Ba’zi mahsulotlar sotuvdan chiqdi yoki tugadi — savat yangilandi', uploading: 'Rasm yuklanmoqda…', videoL: 'Video (30 soniyagacha)', addVideo: '+ Video', vLinkL: 'Yoki videoga havola (Instagram, YouTube, Telegram, TikTok)', vPrep: 'Tayyorlanmoqda', vUp: 'Yuklanmoqda', vWait: 'Video hali yuklanmoqda, biroz kuting', vOk: 'Video qo‘shildi', vCut: 'Video qo‘shildi: birinchi 30 soniyasi olindi', vBad: 'Bu video ochilmadi. Boshqa video tanlang yoki havola qo‘ying', vBig: 'Video juda katta. Qisqaroq video tanlang yoki havola qo‘ying', vFull: 'Video uchun joy tugadi. Havola qo‘ying', badLink: 'Havola Instagram, YouTube, Telegram yoki TikTok’dan bo‘lsin', vKeep: 'Video tayyor bo‘lguncha ekranni yopmang', watch: 'Videoni ko‘rish', buyer: 'Xaridor', newShopSent: 'Do‘kon tekshiruvga yuborildi', report: 'Shikoyat qilish', reported: 'Shikoyat yuborildi', reasonQ: 'Nima noto‘g‘ri?',
      youPhoneG: 'Telefoningizni faqat sotuvchi ko‘radi.',
      dSec: 'Yetkazib berish narxi', dHint: 'Shahar va narxni yozing (0 — bepul). Qo‘shmasangiz, xaridorga «sotuvchi bilan kelishiladi» deb ko‘rinadi.', dAdd: '＋ Shahar qo‘shish', dOther: 'Boshqa shaharlar', dPrice: 'Narx, so‘m', dFree: 'Shu summadan boshlab yetkazish bepul (ixtiyoriy)', dPick: 'Olib ketish mumkin', dNoPrice: 'Yetkazib berish narxini yozing (0 — bepul)',
      free: 'bepul', freeFrom: '%dan boshlab bepul', noDeliv: 'bu shaharga yetkazmaydi', noDelivT: 'Do‘kon bu shaharga yetkazmaydi. Boshqa shahar yoki olib ketishni tanlang', noPick: 'olib ketish yo‘q', noPickT: 'Bu do‘konda olib ketish yo‘q. Yetkazib berishni tanlang', cityBuy: 'Qaysi shaharga?', cityPick: 'Shaharni tanlang', dAtCheckout: 'rasmiylashtirishda hisoblanadi', plusDel: '+ yetkazib berish (sotuvchi bilan kelishiladi)', dTerms: 'Yetkazib berish va to‘lov',
      cardSec: 'To‘lov uchun karta (ixtiyoriy)', cardNum: 'Karta raqami (16 ta raqam)', cardName: 'Karta egasi (kartadagi ism)', cardHint: 'Karta raqamini faqat buyurtmasi qabul qilingan xaridor ko‘radi. Pul to‘g‘ridan-to‘g‘ri sizga tushadi. PIN va SMS kodni hech kimga aytmang.', badCard: 'Karta raqami 16 ta raqamdan iborat bo‘lsin', badCardName: 'Karta egasining ismini yozing',
      payNoteCard: 'Qabul qilganda naqd yoki sotuvchi kartasiga o‘tkazma. Karta raqami sotuvchi buyurtmani qabul qilgach, «Buyurtmalar» bo‘limida chiqadi.', canCard: 'kartaga o‘tkazish mumkin', payTo: 'Kartaga o‘tkazish', payWarn: 'Pul to‘g‘ridan-to‘g‘ri sotuvchiga tushadi, TG-Bozor pul qabul qilmaydi. O‘tkazishdan oldin qabul qiluvchi ismini tekshiring.', payAsk: 'Yetkazib berish narxini avval sotuvchidan so‘rang.', sendRc: '📎 Chek rasmini yuborish', againRc: 'Chekni qayta yuborish', rcSent: 'Chek yuborildi, sotuvchi tekshiryapti', rcOk: 'To‘lov tasdiqlandi', rcUp: 'Chek yuborilmoqda…', rcCheck: 'Chekni ko‘rish', rcWarn: 'Avval bank ilovasida pul tushganini tekshiring: chekni soxtalashtirish mumkin.', rcYes: 'Pul tushdi', rcNo: 'Pul tushmadi', rcNoQ: 'Pul tushmadimi? Xaridordan chekni qayta so‘raymiz.', payCancel: 'Pul o‘tkazgan bo‘lsangiz, qaytarish uchun sotuvchiga yozing.', cardCopied: 'Karta raqami nusxalandi', stateErr: 'Buyurtma holati o‘zgardi. Sahifani yangilang', badImg: 'Rasm ochilmadi. Boshqa rasm tanlang',
      rePend: 'Rasm yoki video o‘zgardi: mahsulot qayta tekshiriladi', reHint: 'Yangi rasm yoki video qo‘ysangiz, mahsulot qayta tekshiriladi va shu vaqtda xaridorlarga ko‘rinmaydi. Narx va sonini istalgan payt o‘zgartirish mumkin.', reBadge: '🔁 O‘zgartirildi, sotuvda',
      help: 'Sotuvchilar uchun qo‘llanma', helpLead: 'Do‘kon ochishdan birinchi sotuvgacha — 6 qadam.', helpShare: 'Qo‘llanmani ulashish', helpRules: 'Bilib qo‘ying',
      helpS: [['Do‘kon oching', '«Profil» → «Sotuvchi bo‘lish». Do‘kon nomi, shahar, kategoriya va aloqa uchun @username yoki telefonni yozing. Do‘kon tekshiriladi, odatda 24 soatgacha.'], ['Yetkazib berish va kartani sozlang', '«Mening do‘konim» → ⚙️. Shaharlar va narxini qo‘shing — xaridor umumiy summani darhol ko‘radi. Xohlasangiz, karta raqamini ham yozing.'], ['Mahsulot qo‘shing', '«Mahsulot qo‘shish» tugmasini bosing. Rasm, 30 soniyagacha video, nom va narxni kiriting. Tayyor e’loningiz bo‘lsa, matnini joylang — maydonlar o‘zi to‘ladi.'], ['Havolani tarqating', 'Do‘kon havolasini Instagram profiliga va kanalingizga qo‘ying. Mahsulot ichidagi «Guruhlar uchun matn» tugmasi tayyor e’lon beradi.'], ['Buyurtmani qabul qiling', 'Buyurtma «Mening do‘konim»da chiqadi. «Qabul qilish»ni bosing va xaridorga yozing. Jo‘natgach — «Yuborildi», topshirgach — «Bajarildi».'], ['To‘lovni tekshiring', 'Xaridor chek yuborsa, avval bank ilovasida pul tushganini ko‘ring, keyin «Pul tushdi»ni bosing. Chek rasmining o‘ziga ishonmang.']],
      helpR: ['Do‘kon ochish bepul, komissiya yo‘q. Pul to‘g‘ridan-to‘g‘ri sizga tushadi.', 'Yangi mahsulot, yangi rasm yoki video avval tekshiriladi, keyin xaridorlarga ko‘rinadi.', 'PIN va SMS kodni hech kimga aytmang. TG-Bozor ularni hech qachon so‘ramaydi.'],
      allCats: 'Barcha kategoriyalar', rulesMenu: 'Platforma qoidalari', rulesLink: 'Platforma qoidalari', rulesT: 'Qoidalar va e’lonlarni o‘chirish',
      rulesL: ['TG-Bozor bepul. Tovar uchun pulni biz qabul qilmaymiz: sotuvchiga to‘g‘ridan-to‘g‘ri to‘laysiz (kartaga o‘tkazma yoki olganda).', 'Ba’zi do‘konlarni ochiq Telegram guruhlaridagi ommaviy e’lonlar asosida o‘zimiz yaratganmiz. Unda «Telegram guruhidan olingan» deb yozilgan.', 'E’lon muallifi bunday do‘konni o‘ziga olishi yoki olib tashlashni so‘rashi mumkin: @savdex_admin ga yozing.', 'Murojaatdan keyin 24 soat ichida kartochka va aloqa raqamini o‘chiramiz va qayta joylamaymiz.', 'Biz sotuvchi emasmiz va tovarni kafolatlamaymiz. Tovar va tavsif uchun sotuvchi javob beradi. Tovarni olishda tekshiring.', 'Taqiqlangan: qurol va o‘q-dorilar, giyohvand moddalar, alkogol, tamaki va vayplar, dori-darmonlar, yovvoyi va Qizil kitobdagi hayvonlar, soxta tovarlar, hujjatlar, o‘g‘irlangan buyumlar.', 'Shikoyat: «Shikoyat qilish» tugmasi yoki @savdex_admin. 24 soat ichida javob beramiz.', 'Faqat muallif e’londa o‘zi ko‘rsatgan ma’lumotni joylaymiz, raqamdan reklama yuborish uchun foydalanmaymiz.', 'Aloqa: @savdex_admin'],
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
      managedT: 'Магазины, которые ведём мы', managedHint: 'Продавец ещё не заходил. Отправьте ему приглашение: откроет ссылку — магазин станет его.', invite: 'Приглашение', joinedT: 'Ваш магазин готов!', joinedS: 'Товары мы уже добавили. Проверьте цены и остаток, в ⚙️ укажите доставку и карту.', eClaim: 'Ссылка устарела или у магазина уже есть хозяин', eHas: 'У вас уже есть магазин. Напишите нам, чтобы добавить второй', eAdm: 'Эта ссылка — для продавца',
      queueShops: 'Магазины на проверке', queueProducts: 'Товары на проверке', queueEmpty: 'Очередь пуста', allOrders: 'Последние заказы', reason: 'Причина (необязательно)',
      fSale: 'Со скидкой', fVideo: 'С видео', fPrice: 'Цена', fFrom: 'от', fTo: 'до', fReset: 'Сбросить', fP: ['до 100 000', '100–300 тыс.', '300 тыс. – 1 млн', 'от 1 млн'], fEmpty: 'Таких товаров пока нет',
      askT: 'Спросить продавца', askH: 'Нажмите на вопрос: откроется чат с продавцом, текст уже готов. Отправляете вы сами.', askHi: 'Здравствуйте! Вопрос по товару на TG-Bozor:', askOk: 'Вопрос скопирован. Если в чате пусто, вставьте его',
      ask: { stock: 'Есть в наличии?', size: 'Какие размеры есть?', color: 'Какие цвета есть?', deliv: 'Есть доставка?', delivC: 'Доставка есть? Мой город: {c}', photo: 'Можно ещё фото или видео?', last: 'Какая последняя цена?', warr: 'Есть гарантия?', fresh: 'Какой срок годности?' },
      negot: 'Договорная', noContact: 'Продавец не указал контакт',
      jobT: 'Вакансии', jobLead: 'Работа от работодателей', jobEmpty: 'Вакансий пока нет. Ищете сотрудника? Добавьте вакансию — это бесплатно', jobAdd: 'Добавить вакансию', jobOrder: 'Откликнуться', jobHi: 'Здравствуйте! Хочу откликнуться на вакансию на TG-Bozor:', askHiJ: 'Здравствуйте! Вопрос по вакансии на TG-Bozor:',
      jobHint: 'Это вакансия: количество не нужно. Зарплата показывается как «от», если поставить 0 — «Договорная». Кандидат пишет вам напрямую.', jobPrice: 'Зарплата от, сум', jobVars: 'Виды работы (через запятую)',
      askJ: { sched: 'Какой график работы?', pay: 'Какая зарплата?', exp: 'Нужен ли опыт?', where: 'Где находится работа?', start: 'Когда можно выйти?' },
      svcT: 'Услуги', svcLead: 'Мастера, ремонт, пошив', svcAll: 'Все', svcEmpty: 'Услуг пока нет. Добавьте свою первой — это бесплатно', svcAdd: 'Добавить услугу', svcFrom: 'от', svcMore: 'Подробнее', svcOrder: 'Заказать услугу', svcHi: 'Здравствуйте! Хочу заказать услугу на TG-Bozor:', askHiS: 'Здравствуйте! Вопрос по услуге на TG-Bozor:',
      svcHint: 'Это услуга: количество не нужно, цена показывается как «от», если поставить 0 — «Договорная». Клиент пишет вам напрямую, корзина не используется.', svcVars: 'Виды услуги (через запятую)', svcPrice: 'Цена от, сум',
      askS: { when: 'Когда сможете приехать?', visit: 'Выезжаете на дом?', cost: 'Сколько будет стоить моя работа?', guar: 'Даёте гарантию на работу?', works: 'Можно примеры ваших работ?' },
      sum: 'сум', nothing: 'Ничего не найдено', sPop: 'Популярные', sCheap: 'Дешевле', sExp: 'Дороже', sNew: 'Новые', products: 'товаров', seeAll: 'Все', more: 'Показать ещё', shown: 'Показано {n} из {m}',
      banner1: 'Покупки, не выходя из Telegram', banner1s: 'Магазины и товары в одном месте', banner2: 'Откройте магазин за 5 минут', banner2s: 'Бесплатно. Без комиссии.', banner3: 'Для продавцов', banner3s: 'Своя ссылка-витрина для Instagram и канала',
      copied: 'Ссылка скопирована', copiedMsg: 'Сообщение скопировано. Если в чате пусто, вставьте его', msgSeller: 'Написать продавцу', msgWa: 'Написать в WhatsApp', msgTg: 'Написать в Telegram', okGuest: 'Заказ отправлен продавцу. Чтобы ответили быстрее, напишите продавцу:', guestNote: 'Статус заказа виден здесь. Список хранится только в этом браузере.', rate: 'Оцените', thanks: 'Спасибо! Оценка принята', reviewQ: 'Отзыв (необязательно):', reviewsT: 'Отзывы', noReviews: 'Отзывов пока нет', webOrder: 'с сайта', hello: 'Здравствуйте! Заказ через TG-Bozor', fromSite: 'Имя', postBtn: '📋 Текст для групп', postCopied: 'Текст объявления скопирован — вставьте в группу', pasteLbl: 'Вставьте ваше объявление из Telegram — поля заполнятся сами', pasteBtn: '✨ Заполнить', pasted: 'Заполнено, проверьте', dupBtn: '📄 Копия', allCities: 'Все города', similar: 'Похожие товары', order: 'Заказ', added: 'Добавлено в корзину', welcome: 'Привет', guest: 'Гость', youPhone: 'Телефон увидит только продавец и только после принятия заказа.',
      openShop: 'Посмотреть магазин', addFirst: 'Товаров пока нет — добавьте первый', empty: 'Товаров пока нет', emptyS: 'Станьте первым продавцом — открыть магазин бесплатно!',
      openTg: 'Для этого откройте приложение в Telegram', openTgBtn: 'Открыть в Telegram', loading: 'Загрузка…', loadFail: 'Не удалось загрузить', loadFailS: 'Проверьте интернет и попробуйте ещё раз', retry: 'Повторить', staleNote: 'Показаны сохранённые данные', noStock: 'нет в наличии', rmItem: 'Убрать', allShops: 'Все магазины', shopsN: 'Магазинов: {n}', err: 'Ошибка. Попробуйте ещё раз.', saved: 'Сохранено',
      gone: 'Часть товаров закончилась или снята с продажи — корзина обновлена', uploading: 'Загружаю фото…', videoL: 'Видео (до 30 секунд)', addVideo: '+ Видео', vLinkL: 'Или ссылка на видео (Instagram, YouTube, Telegram, TikTok)', vPrep: 'Готовлю', vUp: 'Загружаю', vWait: 'Видео ещё загружается, подождите немного', vOk: 'Видео добавлено', vCut: 'Видео добавлено: взяты первые 30 секунд', vBad: 'Это видео не открылось. Выберите другое или вставьте ссылку', vBig: 'Видео слишком большое. Выберите короче или вставьте ссылку', vFull: 'Место для видео закончилось. Вставьте ссылку', badLink: 'Нужна ссылка из Instagram, YouTube, Telegram или TikTok', vKeep: 'Не закрывайте экран, пока видео готовится', watch: 'Смотреть видео', buyer: 'Покупатель', newShopSent: 'Магазин отправлен на проверку', report: 'Пожаловаться', reported: 'Жалоба отправлена', reasonQ: 'Что не так?',
      youPhoneG: 'Телефон увидит только продавец.',
      dSec: 'Цена доставки', dHint: 'Укажите город и цену (0 — бесплатно). Если ничего не добавить, покупатель увидит «по договорённости с продавцом».', dAdd: '＋ Добавить город', dOther: 'Другие города', dPrice: 'Цена, сум', dFree: 'Бесплатная доставка от суммы (необязательно)', dPick: 'Есть самовывоз', dNoPrice: 'Укажите цену доставки (0 — бесплатно)',
      free: 'бесплатно', freeFrom: 'бесплатно при заказе от %', noDeliv: 'в этот город не доставляет', noDelivT: 'Магазин не доставляет в этот город. Выберите другой город или самовывоз', noPick: 'самовывоза нет', noPickT: 'У этого магазина нет самовывоза. Выберите доставку', cityBuy: 'В какой город?', cityPick: 'Выберите город', dAtCheckout: 'посчитаем при оформлении', plusDel: '+ доставка по договорённости', dTerms: 'Доставка и оплата',
      cardSec: 'Карта для оплаты (необязательно)', cardNum: 'Номер карты (16 цифр)', cardName: 'Владелец карты (имя как на карте)', cardHint: 'Номер карты увидит только покупатель, чей заказ вы приняли. Деньги приходят сразу вам. Никому не сообщайте PIN и код из СМС.', badCard: 'В номере карты должно быть 16 цифр', badCardName: 'Укажите имя владельца карты',
      payNoteCard: 'Наличными при получении или переводом на карту продавца. Номер карты появится в разделе «Заказы», когда продавец примет заказ.', canCard: 'можно перевести на карту', payTo: 'Перевод на карту', payWarn: 'Деньги идут сразу продавцу, TG-Bozor денег не принимает. Перед переводом проверьте имя получателя.', payAsk: 'Сначала уточните у продавца цену доставки.', sendRc: '📎 Отправить фото чека', againRc: 'Отправить чек ещё раз', rcSent: 'Чек отправлен, продавец проверяет', rcOk: 'Оплата подтверждена', rcUp: 'Отправляю чек…', rcCheck: 'Посмотреть чек', rcWarn: 'Сначала проверьте поступление в приложении банка: чек можно подделать.', rcYes: 'Деньги пришли', rcNo: 'Денег нет', rcNoQ: 'Деньги не пришли? Попросим покупателя отправить чек ещё раз.', payCancel: 'Если вы уже перевели деньги, напишите продавцу о возврате.', cardCopied: 'Номер карты скопирован', stateErr: 'Статус заказа изменился. Обновите страницу', badImg: 'Фото не открылось. Выберите другое',
      rePend: 'Фото или видео изменились: товар снова на проверке', reHint: 'Если поставить новое фото или видео, товар снова пройдёт проверку и на это время скроется. Цену и количество можно менять в любой момент.', reBadge: '🔁 Изменён, в продаже',
      help: 'Инструкция для продавцов', helpLead: 'От открытия магазина до первой продажи — 6 шагов.', helpShare: 'Поделиться инструкцией', helpRules: 'Важно знать',
      helpS: [['Откройте магазин', '«Профиль» → «Стать продавцом». Напишите название, город, категорию и контакт: @username или телефон. Магазин проверяется, обычно до 24 часов.'], ['Настройте доставку и карту', '«Мой магазин» → ⚙️. Добавьте города и цены — покупатель сразу увидит общую сумму. По желанию укажите номер карты.'], ['Добавьте товар', 'Нажмите «Добавить товар». Загрузите фото, видео до 30 секунд, название и цену. Если есть готовое объявление, вставьте его текст — поля заполнятся сами.'], ['Разместите ссылку', 'Поставьте ссылку на магазин в профиль Instagram и в свой канал. Кнопка «Текст для групп» внутри товара даёт готовое объявление.'], ['Примите заказ', 'Заказ появится в «Мой магазин». Нажмите «Принять» и напишите покупателю. Когда отправили — «Отправлен», когда вручили — «Выполнен».'], ['Проверьте оплату', 'Если покупатель прислал чек, сначала посмотрите поступление в приложении банка, потом нажмите «Деньги пришли». Одному фото чека не верьте.']],
      helpR: ['Открыть магазин бесплатно, комиссии нет. Деньги приходят сразу вам.', 'Новый товар, новое фото или видео сначала проверяются, потом их видят покупатели.', 'Никому не сообщайте PIN и код из СМС. TG-Bozor никогда их не спрашивает.'],
      allCats: 'Все категории', rulesMenu: 'Правила площадки', rulesLink: 'Правила площадки', rulesT: 'Правила и удаление объявлений',
      rulesL: ['TG-Bozor бесплатна. За товар мы деньги не принимаем: платите продавцу напрямую (переводом на карту или при получении).', 'Часть магазинов создана нами по публичным объявлениям из открытых Telegram-групп. Там написано: «Взято из Telegram-группы».', 'Автор может забрать такой магазин или попросить убрать его: напишите @savdex_admin.', 'Мы удалим карточку и контакт в течение 24 часов после обращения и не опубликуем их повторно.', 'Мы не продавец и не гарантируем товар. За описание и товар отвечает продавец. Проверяйте товар при получении.', 'Запрещены: оружие и боеприпасы, наркотики, алкоголь, табак и вейпы, лекарства, дикие и краснокнижные животные, подделки, документы, краденое.', 'Пожаловаться: кнопка «Пожаловаться» или @savdex_admin. Ответим в течение 24 часов.', 'Мы публикуем только то, что автор сам указал в объявлении, и не используем телефон для рассылок.', 'Связь: @savdex_admin'],
      catOther: 'Другое', rules: 'Запрещено: оружие, лекарства по рецепту, алкоголь и табак, подделки, товары для взрослых.'
    }
  };

  const CATS = [
    { id: 'kiyim', e: '👗', uz: 'Kiyim-kechak', ru: 'Одежда и обувь' }, { id: 'tech', e: '🎧', uz: 'Elektronika', ru: 'Электроника' },
    { id: 'uy', e: '🏠', uz: 'Uy-ro‘zg‘or', ru: 'Для дома' }, { id: 'mebel', e: '🛋️', uz: 'Mebel', ru: 'Мебель' },
    { id: 'bola', e: '🧸', uz: 'Bolalar uchun', ru: 'Детям' }, { id: 'gozal', e: '💄', uz: 'Go‘zallik', ru: 'Красота' },
    { id: 'ovqat', e: '🍯', uz: 'Oziq-ovqat', ru: 'Продукты' }, { id: 'hunar', e: '🪡', uz: 'Qo‘l mehnati', ru: 'Ручная работа' },
    { id: 'hayvon', e: '🐠', uz: 'Hayvonlar va o‘simliklar', ru: 'Животные и растения' }, { id: 'qurilish', e: '🧱', uz: 'Qurilish va ta’mir', ru: 'Стройка и ремонт' },
    { id: 'avto', e: '🚗', uz: 'Avtotovarlar', ru: 'Автотовары' }, { id: 'sport', e: '⚽', uz: 'Sport va xobbi', ru: 'Спорт и хобби' },
    { id: 'biznes', e: '🏭', uz: 'Biznes uchun uskunalar', ru: 'Оборудование для бизнеса' },
    { id: 'xizmat', e: '🛠️', uz: 'Xizmatlar', ru: 'Услуги' }, { id: 'ish', e: '💼', uz: 'Vakansiyalar', ru: 'Вакансии' },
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
  const KEYC = 'tgbozor_cat_v1';
  const save = () => { const v = JSON.stringify(S); try { localStorage.setItem(KEY, v); } catch (e) { try { localStorage.removeItem(KEYC); localStorage.setItem(KEY, v); } catch (x) {} } };
  const t = (k) => T[S.lang][k] || T.ru[k] || k;
  const L = (o) => (o && (o[S.lang] || o.ru)) || '';
  const D = { shops: [], products: [], loaded: false, me: null, myProducts: [], shopOrders: null, myOrders: null, admin: null, gst: {} };

  const pmap = (p) => ({ id: p.id, shop: p.shop, cat: p.cat, uz: p.title_uz, ru: p.title_ru, descr: p.descr || '', price: +p.price, old: +p.old_price || 0, e: p.emoji || '📦', vars: p.vars || [], stock: p.stock, sold: p.sold || 0, views: p.views || 0, photos: p.photos || [], video: p.video || '', vlink: p.video_link || '', status: p.status || 'ok', recheck: !!p.recheck, reason: p.reject_reason, created: Date.parse(p.created_at) || 0 });
  // индексы каталога: id→магазин/товар, число карточек у магазина, магазины с карточками, города; строятся один раз после загрузки
  const NOCITY = CITIES[CITIES.length - 1];
  const IX = { s: new Map(), p: new Map(), cnt: new Map(), shops: [], cities: [], home: null };
  const cityOf = (sh) => (sh && sh.city) || NOCITY; // магазин без города = вся страна
  const shopById = (id) => IX.s.get(id) || (D.me && D.me.shop && D.me.shop.id === id ? D.me.shop : null);
  const prodById = (id) => IX.p.get(id) || D.myProducts.find((p) => p.id === id);
  // товар в корзине, которого нет в каталоге (или сервер ответил gone), не заказывается, но и не удаляется молча
  const GONE = new Set();
  const avail = (c) => !GONE.has(c.pid) && !!prodById(c.pid);
  const catById = (id) => CATS.find((c) => c.id === id) || CATS[CATS.length - 1];
  const money = (n) => Number(n).toLocaleString('ru-RU').replace(/[ ,]/g, ' ') + ' ' + t('sum');
  const SVC = 'xizmat', JOB = 'ish', NOC = [SVC, JOB];
  const isS = (p) => !!p && NOC.includes(p.cat); // раздел без корзины: клиент пишет напрямую
  const isJ = (p) => !!p && p.cat === JOB;
  const K = (p, k) => t((isJ(p) || p === JOB ? 'job' : 'svc') + k); // ключ текста для услуги или вакансии
  // у услуги цена «от»: 50 000 so‘mdan / от 50 000 сум
  const pr = (p) => (!isS(p) ? money(p.price) : !(p.price > 0) ? t('negot') : S.lang === 'uz' ? money(p.price) + t('svcFrom') : t('svcFrom') + ' ' + money(p.price));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const color = (s) => (s && s.color) || '#F3F4F6';
  const cartCount = () => S.cart.reduce((a, c) => a + c.q, 0);
  const haptic = (k) => { try { tg && tg.HapticFeedback.impactOccurred(k || 'light'); } catch (e) {} };
  const plural = (n) => { if (S.lang === 'uz') return n + ' ' + t('products'); const m = n % 10, h = n % 100; return n + ' ' + (m === 1 && h !== 11 ? 'товар' : m >= 2 && m <= 4 && (h < 12 || h > 14) ? 'товара' : 'товаров'); };
  const shopLink = (id) => 'https://t.me/' + BOT + '?startapp=s_' + id;
  const inviteText = (s) => 'Assalomu alaykum! TG-Bozorda «' + s.name + '» do‘koningizni ochdik va mahsulotlaringizni qo‘ydik. Havolani oching, do‘kon sizniki bo‘ladi.\n\nЗдравствуйте! Мы открыли ваш магазин «' + s.name + '» в TG-Bozor и добавили товары. Откройте ссылку, и магазин станет вашим:\nhttps://t.me/' + BOT + '?startapp=c_' + s.claim;
  const prodLink = (id) => 'https://t.me/' + BOT + '?startapp=p_' + id;
  // готовый текст объявления для Telegram-групп (формат, к которому привыкли в барахолках)
  function postText(p) {
    const sh = shopById(p.shop) || (D.me && D.me.shop) || {};
    return (p.e || '📦') + ' ' + L(p) + '\n' + (p.descr ? p.descr.slice(0, 300) + '\n' : '') + (p.vars.length ? '📐 ' + p.vars.join(', ') + '\n' : '') +
      '💰 ' + pr(p) + (p.old ? ' (' + money(p.old) + ' ❌)' : '') + '\n' + (sh.city ? '📍 ' + sh.city + '\n' : '') +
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
  const norm = (s) => String(s).toLowerCase().replace(/[‘’ʻʼ'`]/g, '').replace(/ö/g, 'o').replace(/ğ/g, 'g').replace(/ş/g, 'sh').replace(/ç/g, 'ch').replace(/[а-яёўқғҳ]/g, (c) => CYR[c]);
  const sText = (p) => { if (p._n === undefined) { const sh = shopById(p.shop) || {}, c = catById(p.cat); p._n = norm(p.uz + ' ' + p.ru + ' ' + p.descr + ' ' + (sh.name || '') + ' ' + c.uz + ' ' + c.ru); } return p._n; };
  let mq = [null, ''];
  const match = (p, q) => { const n = mq[0] === q ? mq[1] : (mq = [q, norm(q).trim()])[1]; return !n || sText(p).includes(n); };
  const idle = (f) => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 800 }) : setTimeout(f, 40));
  // строки поиска досчитываем в простое порциями по ~8 мс, чтобы первый ввод в поиск не тормозил
  function warmSearch() { const l = D.products; let i = 0; const run = () => { const end = Date.now() + 8; while (i < l.length && Date.now() < end) sText(l[i++]); if (i < l.length && l === D.products) idle(run); }; idle(run); }

  // ---------- API ----------
  async function api(action, body, ms) {
    const ac = ms && window.AbortController ? new AbortController() : null, tm = ac ? setTimeout(() => ac.abort(), ms) : 0;
    try {
      const r = await fetch(API, { method: 'POST', headers: { 'content-type': 'application/json', 'x-init-data': tg ? tg.initData : '' }, body: JSON.stringify(Object.assign({ action: action }, body || {})), signal: ac ? ac.signal : undefined });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { const e = new Error(j.error || 'http ' + r.status); e.code = r.status; throw e; }
      return j;
    } finally { clearTimeout(tm); }
  }
  function reindex() {
    const sm = new Map(), pm = new Map(), cnt = new Map();
    D.shops.forEach((x) => sm.set(x.id, x)); D.products.forEach((p) => { pm.set(p.id, p); cnt.set(p.shop, (cnt.get(p.shop) || 0) + 1); });
    IX.s = sm; IX.p = pm; IX.cnt = cnt; IX.home = null;
    IX.shops = D.shops.filter((x) => cnt.get(x.id) > 0).sort((a, b) => cnt.get(b.id) - cnt.get(a.id)); // магазины без карточек не показываем
    const cs = new Set(IX.shops.map(cityOf)), hasN = cs.delete(NOCITY); IX.cities = [...cs].sort().concat(hasN ? [NOCITY] : []);
    warmSearch();
  }
  // ответ catalog: products/shops обязаны быть массивами (products:null = ошибка); дубли по id убираем
  function applyCat(d) {
    if (!d || !Array.isArray(d.products) || !Array.isArray(d.shops)) throw new Error('bad catalog');
    const sm = new Map(), pm = new Map();
    d.shops.forEach((x) => { if (x && x.id != null && !sm.has(x.id)) sm.set(x.id, x); });
    d.products.forEach((p) => { if (p && p.id != null && !pm.has(p.id)) pm.set(p.id, pmap(p)); });
    D.shops = [...sm.values()]; D.products = [...pm.values()]; reindex();
  }
  // последний удачный каталог — в localStorage; не помещается — пропускаем молча
  function saveCat(d) {
    idle(() => { try { const v = JSON.stringify({ at: Date.now(), shops: d.shops, products: d.products }); if (v.length > 3e6) throw new Error('big'); localStorage.setItem(KEYC, v); } catch (e) { try { localStorage.removeItem(KEYC); } catch (x) {} } });
  }
  function loadCached() {
    try { const c = JSON.parse(localStorage.getItem(KEYC) || 'null'); if (c && Array.isArray(c.products) && c.products.length) { applyCat(c); D.loaded = true; D.firstShown = true; } } catch (e) {}
  }
  let catSeq = 0;
  async function loadCatalog() {
    const my = ++catSeq; // устаревший ответ не затирает свежий
    try {
      const d = await api('catalog', null, 60000);
      if (my !== catSeq) return;
      applyCat(d); D.loaded = true; D.loadErr = false; D.stale = false; animNext = !D.firstShown; D.firstShown = true;
      saveCat(d);
    } catch (e) {
      if (my !== catSeq) return;
      D.loaded = true; if (D.products.length) D.stale = true; else D.loadErr = true; animNext = true;
    }
    rerender();
  }
  const noData = () => D.loadErr && !D.products.length;
  const errBlock = () => '<div class="empty"><div>📡</div><b>' + t('loadFail') + '</b><br>' + t('loadFailS') + '<br><br><button class="btn" style="padding:12px 22px" data-retry="1">' + t('retry') + '</button></div>';
  const staleBar = () => (D.stale ? '<div class="stale" role="status"><span>' + t('staleNote') + '</span><button class="link small" data-retry="1">' + t('retry') + '</button></div>' : '');
  let claimCode = '';
  async function loadMe() {
    if (!tg) return;
    let ce = null;
    if (claimCode) { try { await api('claim', { code: claimCode }); D.joined = true; } catch (e) { ce = e; } claimCode = ''; } // личная ссылка продавца: магазин становится его
    try { const d = await api('me'); D.me = d; D.myProducts = (d.products || []).map(pmap); if (d.joined) D.joined = true; } catch (e) { D.me = { error: true }; }
    if (ce && !D.joined) fail(ce);
    if (D.joined) D.shopOrders = null; // заказы, пришедшие до входа продавца
    rerender();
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
  const fail = (e) => { toast(t({ fill: 'fill', link: 'badLink', video: 'vBad', 'too big': 'vBig', 'storage full': 'vFull', card: 'badCard', cardname: 'badCardName', nodeliv: 'noDelivT', nopickup: 'noPickT', state: 'stateErr', image: 'badImg', claim: 'eClaim', hasshop: 'eHas', claimadmin: 'eAdm' }[e && e.message] || 'err'), '⚠️'); try { tg && tg.HapticFeedback.notificationOccurred('error'); } catch (x) {} };

  // ---------- общие куски ----------
  function header(o) {
    o = o || {};
    const back = o.back ? '<button class="back" data-act="back" aria-label="back">‹</button>' : '';
    const title = o.title ? '<div class="title">' + esc(o.title) + '</div>' : '<div class="logo">🛍️ <span>TG-<b>Bozor</b></span></div>';
    const lang = '<div class="lang"><button data-lang="uz" class="' + (S.lang === 'uz' ? 'on' : '') + '">UZ</button><button data-lang="ru" class="' + (S.lang === 'ru' ? 'on' : '') + '">RU</button></div>';
    const search = o.search ? '<div class="search"><span>🔍</span><input id="q" type="search" enterkeyhint="search" placeholder="' + t('search') + '" value="' + esc(o.q || '') + '"></div>' : '';
    return '<div class="top"><div class="toprow">' + back + title + lang + '</div>' + search + '</div>' + staleBar();
  }
  function tabbar(active) {
    const tabs = [['home', '🏠', t('home')], ['catalog', '🔍', t('catalog')], ['cart', '🛒', t('cart')], ['orders', '📦', t('orders')], ['profile', '👤', t('profile')]];
    return '<nav class="tabbar"><div class="in">' + tabs.map((x) => '<button class="tab ' + (active === x[0] ? 'on' : '') + '" data-go="#' + x[0] + '"><i>' + x[1] + '</i>' + x[2] + (x[0] === 'cart' && cartCount() ? '<em>' + cartCount() + '</em>' : '') + '</button>').join('') + '</div></nav>';
  }
  // картинка проявляется после загрузки; пока грузится — перелив (.shm). Уже загруженные адреса не мигают при повторном render()
  const LD = new Set();
  const pic = (p, cls) => p.photos && p.photos[0] ? (LD.has(p.photos[0]) ? '' : '<span class="shm"></span>') + '<img class="' + (cls || 'im') + ' fd' + (LD.has(p.photos[0]) ? ' ld' : '') + '" loading="lazy" src="' + esc(p.photos[0]) + '" alt="">' : p.e;
  const imgDone = (e) => { const im = e.target; if (!im || im.tagName !== 'IMG' || !im.classList.contains('fd')) return; if (e.type === 'load') LD.add(im.getAttribute('src')); im.classList.add('ld'); const s = im.previousElementSibling; if (s && s.classList.contains('shm')) s.remove(); };
  document.addEventListener('load', imgDone, true); document.addEventListener('error', imgDone, true);
  // ролик не качается, пока покупатель не нажал ▶ (бережём трафик)
  const vtag = (p) => '<video class="pv" src="' + esc(p.video) + '"' + (p.photos[0] ? ' poster="' + esc(p.photos[0]) + '" preload="none"' : ' preload="metadata"') + ' controls playsinline></video>';
  const VHOST = [['youtu', 'YouTube'], ['instagram', 'Instagram'], ['tiktok', 'TikTok'], ['t.me', 'Telegram']];
  const vbtn = (p) => p.vlink ? '<button class="chip" data-vlink="' + esc(p.vlink) + '">▶️ ' + t('watch') + ' · ' + (VHOST.find((h) => p.vlink.indexOf(h[0]) > 0) || ['', ''])[1] + '</button>' : '';
  function card(p) {
    const sh = shopById(p.shop) || {};
    const inCart = S.cart.some((c) => c.pid === p.id);
    const sale = p.old ? '<span class="badge">−' + Math.round((1 - p.price / p.old) * 100) + '%</span>' : '';
    return '<div class="card" data-go="#p/' + p.id + '"><div class="pic" style="background:' + color(sh) + '">' + pic(p) + sale + (p.video || p.vlink ? '<span class="vb">▶</span>' : '') + '<span class="fav" data-fav="' + p.id + '">' + (S.favs.includes(p.id) ? '❤️' : '🤍') + '</span></div><div class="ci">' +
      '<div class="price">' + pr(p) + '</div>' + (p.old ? '<div class="old">' + money(p.old) + '</div>' : '') +
      '<div class="pname">' + esc(L(p)) + '</div><div class="pshop">' + esc(sh.name || '') + (sh.city ? ' · ' + esc(sh.city) : '') + '</div>' +
      (isS(p) ? '<button class="addbtn in" data-go="#p/' + p.id + '">' + t('svcMore') + '</button>' : p.stock > 0 ? '<button class="addbtn ' + (inCart ? 'in' : '') + '" data-add="' + p.id + '">' + (inCart ? t('inCart') : t('add')) + '</button>' : '<div class="small muted">—</div>') + '</div></div>';
  }
  const grid = (list) => list.length ? '<div class="grid">' + list.map(card).join('') + '</div>' : '<div class="empty"><div>🔎</div>' + t('nothing') + '</div>';
  // постепенная отрисовка длинного списка: первые PGN карточек, остальные порциями при прокрутке
  const PGN = 40, PGMAX = 120, PG = { k: '', n: 0, list: [], fn: null };
  const pgMoreTxt = () => t('more') + ' (' + (PG.list.length - PG.n) + ')';
  const pgMoreBtn = () => '<div class="pgm" id="pgm"><button class="btn ghost" data-more="1">' + pgMoreTxt() + '</button></div>';
  function pgrid(list, fn, cls) {
    if (!list.length) return grid(list);
    PG.fn = fn || card;
    // ключ = экран + поиск + сортировка + фильтры; сменился — снова первые PGN
    const k = route() + '|' + (V._q || '') + '|' + sortMode + '|' + cityF + '|' + (F.sale ? 1 : 0) + '' + (F.video ? 1 : 0) + '|' + F.lo + '-' + F.hi;
    if (PG.k !== k) { PG.k = k; PG.n = PGN; }
    PG.list = list; PG.n = Math.min(Math.max(PG.n, PGN), list.length);
    return '<div class="' + (cls || 'grid') + '" id="pg">' + list.slice(0, PG.n).map(PG.fn).join('') + '</div><span class="vh" id="pgs" role="status" aria-live="polite"></span>' + (PG.n < list.length ? pgMoreBtn() : '');
  }
  function pgMore() {
    const g = document.getElementById('pg'), m = document.getElementById('pgm');
    if (!g || !m) return;
    const next = PG.list.slice(PG.n, PG.n + PGN);
    const first = g.children.length;
    g.insertAdjacentHTML('beforeend', next.map(PG.fn || card).join(''));
    PG.n += next.length;
    const st = document.getElementById('pgs'); if (st) st.textContent = t('shown').replace('{n}', PG.n).replace('{m}', PG.list.length);
    if (PG.n >= PG.list.length) {
      pgIO && pgIO.disconnect();
      const fc = g.children[first];
      if (fc && m.contains(document.activeElement)) { const f = fc.querySelector('button,a[href]') || (fc.setAttribute('tabindex', '-1'), fc); try { f.focus({ preventScroll: true }); } catch (x) {} }
      m.remove(); return;
    }
    const mb = m.firstChild; if (mb) mb.textContent = pgMoreTxt();
  }
  // сторож внизу списка: виден (с запасом 600px) — дорисовываем; без IntersectionObserver остаётся кнопка
  let pgIO = null;
  function pgWire() {
    const m = document.getElementById('pgm');
    pgIO && pgIO.disconnect();
    if (!m || !('IntersectionObserver' in window)) return;
    if (!pgIO) pgIO = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) pgMore(); }, { rootMargin: '600px 0px' });
    pgIO.observe(m);
  }
  const loading = () => '<div class="empty"><div class="spin"></div>' + t('loading') + '</div>';
  // скелетон каталога: серые карточки с переливом, пока не пришёл ответ catalog
  const skelGrid = (n) => '<div class="grid" aria-hidden="true">' + '<div class="card sk"><div class="pic"></div><div class="ci"><i class="b w1"></i><i class="b w2"></i><i class="b w3"></i><i class="b w4"></i></div></div>'.repeat(n || 6) + '</div><span class="vh" role="status">' + t('loading') + '</span>';
  const skelCatalog = () => '<div class="sec" aria-busy="true" style="padding-top:12px"><div class="chips sk-chips" aria-hidden="true" style="padding:0 0 12px"><i></i><i></i><i></i><i></i></div>' + skelGrid(6) + '</div>';
  const rulesFoot = () => '<div class="rfoot"><button class="link small" data-go="#rules">' + t('rulesLink') + '</button></div>';
  function addToCart(pid, v) {
    const p = prodById(pid); if (!p) return;
    if (isS(p)) { location.hash = '#p/' + pid; return; }
    if (p.vars.length && !v) { location.hash = '#p/' + pid; return; }
    const ex = S.cart.find((c) => c.pid === pid && c.v === (v || ''));
    if (ex) { if (ex.q < p.stock) ex.q++; } else S.cart.push({ pid: pid, v: v || '', q: 1, nm: [p.uz, p.ru] });
    save(); haptic('medium'); toast(t('added')); render(); cartFx(pid);
  }

  // ---------- доставка и оплата ----------
  const DC = CITIES.slice(0, -1);
  const dcName = (c) => (c === '*' ? t('dOther') : c);
  // цена доставки магазина: число, null — по договорённости, -1 — так получить нельзя (сервер считает заново)
  function dprice(sh, goods) {
    const l = sh.delivery || [];
    if (way === 'pickup') return sh.pickup === false && l.length ? -1 : 0;
    if (!l.length || !S.user.city) return null;
    const d = l.find((x) => x.c === S.user.city) || l.find((x) => x.c === '*');
    return !d ? -1 : sh.free_from > 0 && goods >= sh.free_from ? 0 : +d.p;
  }
  const dtext = (v) => (v === null ? t('byShop') : v === -1 ? t(way === 'pickup' ? 'noPick' : 'noDeliv') : v ? money(v) : t('free'));
  function terms(sh) {
    const l = sh.delivery || []; if (!l.length && !sh.pay_card) return '';
    return '<div class="terms"><b>' + t('dTerms') + '</b>' + (l.length ? l.map((d) => '<div>🚚 ' + esc(dcName(d.c)) + '<span>' + (+d.p ? money(d.p) : t('free')) + '</span></div>').join('') + (sh.free_from > 0 ? '<div>🎁 ' + t('freeFrom').replace('%', money(sh.free_from)) + '</div>' : '') + (sh.pickup === false ? '' : '<div>🏪 ' + t('pickup') + '<span>✓</span></div>') : '<div>🚚 ' + t('delivery') + '<span>' + t('byShop') + '</span></div>') + (sh.pay_card ? '<div>💳 ' + t('canCard') + '</div>' : '') + '</div>';
  }
  const delRow = (o) => (o.way === 'pickup' || o.delivery === undefined ? '' : '🚚 ' + t('delivery') + ': ' + (o.delivery === null ? t('byShop') : +o.delivery ? money(o.delivery) : t('free')) + '<br>');
  const card4 = (n) => String(n).replace(/(\d{4})(?=\d)/g, '$1 ');
  // ref: 'id:<заказ>' в Telegram или 'key:<ключ>' для заказа с сайта
  function payBlock(o, ref) {
    if (o.status === 'cancel') return o.pay && o.pay !== 'none' ? '<div class="note" style="margin:10px 0 0">💳 ' + t('payCancel') + '</div>' : '';
    if (o.pay === 'ok') return '<div class="payok">✅ ' + t('rcOk') + '</div>';
    const sent = o.pay === 'sent' ? '<div class="payok wait">🧾 ' + t('rcSent') + '</div>' : '';
    if (!o.card) return sent;
    const inp = '<input type="file" accept="image/*" data-rc="' + esc(ref) + '" hidden>';
    if (sent) return sent + '<label class="link small" style="display:inline-block;margin-top:6px">' + t('againRc') + inp + '</label>';
    return '<div class="paybox"><b>💳 ' + t('payTo') + ' · ' + money(o.total) + '</b><div class="linkbox"><code>' + card4(esc(o.card.n)) + '<br><span class="small muted">' + esc(o.card.name) + '</span></code><button class="chip on" data-copy="' + esc(o.card.n) + '" data-cp="cardCopied">' + t('copy') + '</button></div><div class="small muted">' + (o.way !== 'pickup' && o.delivery === null ? '🚚 ' + t('payAsk') + '<br>' : '') + t('payWarn') + '</div><label class="btn" style="display:block;margin-top:10px;padding:11px">' + t('sendRc') + inp + '</label></div>';
  }
  const rcView = (o) => (o.receipt_url ? '<details class="rc"><summary>' + t('rcCheck') + '</summary><img loading="lazy" src="' + esc(o.receipt_url) + '" alt=""></details>' : '');
  function paySeller(o) {
    if (o.pay === 'ok') return '<div class="payok">✅ ' + t('rcOk') + '</div>' + rcView(o);
    if (o.pay !== 'sent') return '';
    return '<div class="paybox">🧾 ' + t('rcWarn') + rcView(o) + '<div class="obtns"><button class="btn" data-paychk="' + o.id + ':1">' + t('rcYes') + '</button><button class="btn danger" data-paychk="' + o.id + ':0">' + t('rcNo') + '</button></div></div>';
  }
  async function sendReceipt(inp) {
    const f = (inp.files || [])[0]; if (!f) return;
    const [k, id] = inp.dataset.rc.split(':'); toast(t('rcUp'), '⏳');
    try {
      const data = await compress(f);
      if (k === 'id') { await api('payProof', { id: id, data: data }); D.myOrders = (await api('myOrders')).orders || []; } else { await api('guestPayProof', { key: id, data: data }); await loadGuest(); }
      haptic('medium'); toast(t('rcSent'), '🧾'); render();
    } catch (x) { fail(x); }
  }
  // заказы с сайта: статус по секретным ключам из этого браузера
  async function loadGuest() {
    const keys = (S.gorders || []).map((o) => o.key).filter(Boolean); if (!keys.length) return;
    const d = await api('guestStatus', { keys: keys }); D.gst = {}; (d.orders || []).forEach((o) => { D.gst[o.key] = o; });
  }

  // ---------- экраны ----------
  const V = {};
  // баннеры и категории не зависят от ответа сервера: показываем сразу, чтобы экран не прыгал
  const homeBanners = () => '<div class="banners">' +
    '<div class="banner" style="background:linear-gradient(135deg,#0E9F6E,#057A55)" data-go="#catalog"><b>' + t('banner1') + '</b><small>' + t('banner1s') + '</small><span class="be">🛍️</span></div>' +
    '<div class="banner" style="background:linear-gradient(135deg,#7E3AF2,#5521B5)" data-go="#seller"><b>' + t('banner2') + '</b><small>' + t('banner2s') + '</small><span class="be">🏪</span></div>' +
    '<div class="banner" style="background:linear-gradient(135deg,#FF8A4C,#D03801)" data-go="#seller"><b>' + t('banner3') + '</b><small>' + t('banner3s') + '</small><span class="be">🔗</span></div></div>' +
    '<div class="dots" aria-hidden="true"><i class="on"></i><i></i><i></i></div>';
  // 13 категорий в 4 колонки = неполный последний ряд; последнюю плитку дополняет широкая «Все категории» (3 колонки)
  const homeCats = () => { const l = CATS.filter((c) => !NOC.includes(c.id) && c.id !== 'boshqa'); return '<div class="sec"><div class="h2">' + t('cats') + '</div><div class="cats">' + l.map((c) => '<button class="cat" data-go="#catalog/' + c.id + '"><i>' + c.e + '</i>' + esc(L(c)) + '</button>').join('') + '<button class="cat wide" style="grid-column:span ' + (4 - l.length % 4) + '" data-go="#catalog"><i>🗂️</i>' + t('allCats') + ' ›</button></div></div>'; };
  V.home = () => {
    const banners = homeBanners(), cats = homeCats();
    if (!D.loaded) return header({ search: true }) + banners + cats + '<div class="sec" aria-busy="true"><div class="h2">' + t('newest') + '</div>' + skelGrid(4) + '</div>' + rulesFoot() + tabbar('home');
    if (noData()) return header({ search: true }) + banners + cats + errBlock() + rulesFoot() + tabbar('home');
    // списки главной считаем один раз на каталог, а не на каждую перерисовку
    const H = IX.home || (IX.home = (() => {
      const list = D.products.filter((p) => !isS(p)), svc = D.products.filter(isS).sort((a, b) => b.created - a.created);
      return { list: list, jobs: svc.filter(isJ), srv: svc.filter((p) => !isJ(p)), newest: list.slice().sort((a, b) => b.created - a.created).slice(0, 10), pop: list.slice().sort((a, b) => b.sold - a.sold).slice(0, 10) };
    })());
    const list = H.list, jobs = H.jobs, srv = H.srv;
    const sb = (id, ico) => '<button class="svcb" data-go="#catalog/' + id + '"><i>' + ico + '</i><div><b>' + K(id, 'T') + '</b><small>' + K(id, 'Lead') + '</small></div></button>';
    const svcBlock = '<div class="sec" style="padding-top:0"><div class="svcrow">' + sb(SVC, '🛠️') + sb(JOB, '💼') + '</div>' +
      (srv.length ? '<div class="h2">' + t('svcT') + '<a href="#catalog/' + SVC + '">' + t('seeAll') + ' ›</a></div>' + grid(srv.slice(0, 4)) : '') +
      (jobs.length ? '<div class="h2" style="margin-top:14px">' + t('jobT') + '<a href="#catalog/' + JOB + '">' + t('seeAll') + ' ›</a></div>' + grid(jobs.slice(0, 4)) : '') + '</div>';
    const newest = H.newest, pop = H.pop;
    if (!list.length) return header({ search: true }) + banners + cats + svcBlock + '<div class="empty"><div>🏪</div><b>' + t('empty') + '</b><br>' + t('emptyS') + '<br><br><button class="btn" style="padding:12px 22px" data-go="#seller">' + t('becomeSeller') + '</button></div>' + rulesFoot() + tabbar('home');
    return header({ search: true }) + banners + cats + svcBlock +
      '<div class="sec"><div class="h2">' + t('newest') + '<a href="#catalog">' + t('seeAll') + ' ›</a></div>' + grid(newest.slice(0, 6)) + '</div>' +
      (IX.shops.length ? '<div class="sec"><div class="h2">' + t('shops') + '</div><div class="chips" style="padding:0">' + IX.shops.slice(0, 20).map((s) => '<button class="chip" data-go="#shop/' + esc(s.id) + '">' + esc(s.emoji || '🏪') + ' ' + esc(s.name) + '</button>').join('') + (IX.shops.length > 20 ? '<button class="chip on" data-go="#shops">' + t('allShops') + ' ›</button>' : '') + '</div></div>' : '') +
      (list.length > 6 ? '<div class="sec"><div class="h2">' + t('popular') + '</div>' + grid(pop) + '</div>' : '') + rulesFoot() + tabbar('home');
  };
  const shopRow = (s) => '<button class="srow" data-go="#shop/' + esc(s.id) + '"><span class="se" style="background:' + color(s) + '">' + esc(s.emoji || '🏪') + '</span><span class="sn"><b>' + esc(s.name) + '</b><small>' + esc(cityOf(s)) + ' · ' + plural(IX.cnt.get(s.id) || 0) + '</small></span><i aria-hidden="true">›</i></button>';
  V.shops = () => {
    const h = header({ back: true, title: t('allShops') });
    if (!D.loaded) return h + loading() + tabbar('home');
    if (noData()) return h + errBlock() + tabbar('home');
    return h + '<div class="sec"><div class="muted small" style="margin-bottom:8px">' + t('shopsN').replace('{n}', IX.shops.length) + '</div>' + pgrid(IX.shops, shopRow, 'slist') + '</div>' + tabbar('home');
  };
  let sortMode = 'new', cityF = '';
  // фильтры каталога: скидка, видео, цена
  const F = { sale: false, video: false, lo: 0, hi: 0, open: false };
  const PR = [[0, 100000], [100000, 300000], [300000, 1000000], [1000000, 0]];
  const resetF = () => Object.assign(F, { sale: false, video: false, lo: 0, hi: 0, open: false });
  const fits = (p) => (!F.sale || p.old > p.price) && (!F.video || p.video || p.vlink) && p.price >= F.lo && (!F.hi || p.price <= F.hi);
  const fOn = () => F.sale || F.video || F.lo || F.hi;
  const n3 = (n) => money(n).replace(' ' + t('sum'), '');
  function filterBar() {
    const uz = S.lang === 'uz', a = F.lo ? (uz ? n3(F.lo) + ' ' + t('fFrom') : t('fFrom') + ' ' + n3(F.lo)) : '', b = F.hi ? (uz ? n3(F.hi) + ' ' + t('fTo') : t('fTo') + ' ' + n3(F.hi)) : '';
    const c = (k, on, txt) => '<button class="chip ' + (on ? 'on' : '') + '" data-flt="' + k + '">' + txt + '</button>';
    return c('sale', F.sale, '🔥 ' + t('fSale')) + c('video', F.video, '🎬 ' + t('fVideo')) + c('price', F.lo || F.hi, '💰 ' + (F.lo && F.hi ? n3(F.lo) + ' – ' + n3(F.hi) : a || b || t('fPrice')) + (F.open ? ' ▴' : ' ▾')) + (fOn() ? c('reset', false, '✕ ' + t('fReset')) : '');
  }
  const pricePanel = () => !F.open ? '' : '<div class="fprice"><div class="row"><input id="f_lo" inputmode="numeric" maxlength="13" aria-label="' + t('fPrice') + ' ' + t('fFrom') + '" placeholder="' + t('fFrom') + '" value="' + (F.lo ? n3(F.lo) : '') + '"><span>—</span><input id="f_hi" inputmode="numeric" maxlength="13" aria-label="' + t('fPrice') + ' ' + t('fTo') + '" placeholder="' + t('fTo') + '" value="' + (F.hi ? n3(F.hi) : '') + '"></div><div class="asks">' + PR.map((x, i) => '<button class="chip ' + (F.lo === x[0] && F.hi === x[1] ? 'on' : '') + '" data-fpr="' + i + '">' + t('fP')[i] + '</button>').join('') + '</div></div>';
  function catList(cat) {
    const q = (V._q || '').trim();
    const list = D.products.filter((p) => (cat ? p.cat === cat : q || !isS(p)) && (!cityF || cityOf(shopById(p.shop)) === cityF) && fits(p) && match(p, V._q || ''));
    list.sort(sortMode === 'cheap' ? (a, b) => a.price - b.price : sortMode === 'exp' ? (a, b) => b.price - a.price : sortMode === 'pop' ? (a, b) => b.sold - a.sold : (a, b) => b.created - a.created);
    if (!list.length && fOn()) return '<div class="empty"><div>🔎</div>' + t('fEmpty') + '<br><br><button class="btn ghost" style="padding:12px 22px" data-flt="reset">' + t('fReset') + '</button></div>';
    if (!list.length && NOC.includes(cat) && !q) return '<div class="empty"><div>' + (cat === JOB ? '💼' : '🛠️') + '</div>' + K(cat, 'Empty') + '<br><br><button class="btn" style="padding:12px 22px" data-go="#seller">' + K(cat, 'Add') + '</button></div>';
    return '<div class="muted small" style="margin-bottom:8px">' + (NOC.includes(cat) ? K(cat, 'T') + ': ' + list.length : plural(list.length)) + '</div>' + pgrid(list);
  }
  V.catalog = (cat) => {
    if (!D.loaded) return header({ search: true, q: V._q || '' }) + skelCatalog() + tabbar('catalog');
    if (noData()) return header({ search: true, q: V._q || '' }) + errBlock() + tabbar('catalog');
    const q = V._q || '';
    const cities = IX.cities;
    if (cityF && !cities.includes(cityF)) cityF = '';
    const chips = '<div class="chips" style="padding-top:12px"><button class="chip ' + (!cat ? 'on' : '') + '" data-go="#catalog">' + t('all') + '</button>' + CATS.filter((c) => NOC.includes(c.id)).concat(CATS.filter((c) => !NOC.includes(c.id))).map((c) => '<button class="chip ' + (cat === c.id ? 'on' : '') + '" data-go="#catalog/' + c.id + '">' + c.e + ' ' + esc(L(c)) + '</button>').join('') + '</div>';
    const sorts = '<div class="chips">' + [['new', t('sNew')], ['pop', t('sPop')], ['cheap', t('sCheap')], ['exp', t('sExp')]].map((x) => '<button class="chip ' + (sortMode === x[0] ? 'on' : '') + '" data-sort="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>';
    const cityRow = cities.length > 1 ? '<div class="chips"><button class="chip ' + (!cityF ? 'on' : '') + '" data-city="">📍 ' + t('allCities') + '</button>' + cities.map((c) => '<button class="chip ' + (cityF === c ? 'on' : '') + '" data-city="' + esc(c) + '">' + esc(c) + '</button>').join('') + '</div>' : '';
    return header({ search: true, q: q }) + chips + sorts + '<div class="chips" id="fbar">' + filterBar() + '</div>' + pricePanel() + cityRow + '<div class="sec" id="res" style="padding-top:0">' + catList(cat) + '</div>' + tabbar('catalog');
  };
  const sel = {}; const viewed = {};
  V.p = (id) => {
    const p = prodById(id);
    if (!p) return header({ back: true, title: '' }) + (!D.loaded ? loading() : noData() ? errBlock() : '<div class="empty"><div>🔎</div>' + t('nothing') + '</div>') + tabbar('catalog');
    const sh = shopById(p.shop) || {};
    if (!viewed[id]) { viewed[id] = 1; api('view', { pid: id }).catch(() => {}); }
    const gallery = p.photos.length || p.video ? '<div class="gallery">' + (p.video ? vtag(p) : '') + p.photos.map((u) => '<img class="fd' + (LD.has(u) ? ' ld' : '') + '" src="' + esc(u) + '" alt="">').join('') + '</div>' + (p.photos.length + (p.video ? 1 : 0) > 1 ? '<div class="small muted" style="text-align:center;margin-top:4px">' + (p.video ? '🎬 + ' : '') + p.photos.length + ' 📷 ⇆</div>' : '') : '<div class="ppic" style="background:' + color(sh) + '">' + p.e + '</div>';
    const vars = p.vars.length ? '<div class="small muted" style="font-weight:700">' + t('variant') + '</div><div class="vars">' + p.vars.map((v) => '<button class="var ' + (sel[id] === v ? 'on' : '') + '" data-var="' + esc(v) + '">' + esc(v) + '</button>').join('') + '</div>' : '';
    const more = D.products.filter((x) => x.shop === p.shop && x.id !== p.id).slice(0, 4);
    const simil = D.products.filter((x) => x.cat === p.cat && x.shop !== p.shop).sort((a, b) => Math.abs(a.price - p.price) - Math.abs(b.price - p.price)).slice(0, 4);
    return header({ back: true, title: L(catById(p.cat)) }) + gallery + '<div class="pp">' +
      '<div class="row"><div class="price">' + pr(p) + '</div>' + (p.old ? '<span class="old">' + money(p.old) + '</span>' : '') + '<span style="margin-left:auto;font-size:22px" data-fav="' + p.id + '">' + (S.favs.includes(p.id) ? '❤️' : '🤍') + '</span></div>' +
      '<h1>' + esc(L(p)) + '</h1>' + (isS(p) ? '' : '<div class="small muted">' + t('stock') + ': ' + p.stock + ' ' + t('pcs') + (p.sold ? ' · ' + p.sold + ' ' + t('sold') : '') + '</div>') + '<div style="height:10px"></div>' + (p.vlink ? '<div style="margin-bottom:12px">' + vbtn(p) + '</div>' : '') + vars +
      '<button class="shopbox" data-go="#shop/' + sh.id + '"><div class="slogo" style="background:' + color(sh) + '">' + esc(sh.emoji || '🏪') + '</div><div style="flex:1"><b>' + esc(sh.name || '') + '</b><div class="small muted">' + esc(sh.city || '') + (sh.reviews ? ' · ⭐ ' + (+sh.rating).toFixed(1) + ' (' + sh.reviews + ')' : '') + '</div></div>›</button>' +
      askBlock(p, sh) + '<div class="h2">' + t('desc') + '</div><div class="desc">' + (p.descr ? esc(p.descr).replace(/\n/g, '<br>') : isS(p) ? '' : t('noDesc')) + '</div>' + (isS(p) ? '' : terms(sh)) +
      '<div class="row" style="gap:8px;margin-top:14px"><button class="chip" data-sharep="' + p.id + '">🔗 ' + t('share') + '</button>' + (D.me && D.me.shop && D.me.shop.id === p.shop ? '<button class="chip" data-post="' + p.id + '">' + t('postBtn') + '</button>' : '') + '<button class="link small" style="margin-left:auto" data-report="' + p.id + '">⚑ ' + t('report') + '</button></div>' +
      (more.length ? '<div class="h2" style="margin-top:18px">' + esc(sh.name || '') + '</div>' + grid(more) : '') +
      (simil.length ? '<div class="h2" style="margin-top:18px">' + t('similar') + '</div>' + grid(simil) : '') + '<div style="height:70px"></div></div>' +
      '<div class="action"><div class="in">' + (sh.contact ? '<button class="btn sec2" data-contact-seller="' + esc(sh.contact) + '" aria-label="' + t('writeSeller') + '">💬</button>' : '') +
      (isS(p) && p.status === 'ok' ? '<button class="btn" data-svc="' + p.id + '">' + K(p, 'Order') + '</button>' : p.stock > 0 && p.status === 'ok' ? '<button class="btn" data-buy="' + p.id + '">' + t('buyNow') + '</button>' : '<button class="btn" disabled>' + (p.status !== 'ok' ? t('st')[p.status] || '' : '—') + '</button>') + '</div></div>' + tabbar('catalog');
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
    if (!sh) return header({ back: true, title: '' }) + (!D.loaded ? loading() : noData() ? errBlock() : '<div class="empty"><div>🏪</div>' + t('nothing') + '</div>') + tabbar('catalog');
    const list = D.products.filter((p) => p.shop === id);
    return header({ back: true, title: sh.name }) +
      '<div class="shead"><div class="slogo" style="background:' + color(sh) + '">' + esc(sh.emoji || '🏪') + '</div><div style="flex:1"><h1>' + esc(sh.name) + '</h1><div class="small muted">📍 ' + esc(cityOf(sh)) + (sh.reviews ? ' · ⭐ ' + (+sh.rating).toFixed(1) + ' (' + sh.reviews + ')' : '') + '</div>' + (sh.about ? '<div class="small" style="margin-top:4px">' + esc(sh.about) + '</div>' : '') + '</div></div>' +
      '<div class="sec" style="padding-top:0"><div class="row" style="margin-bottom:10px"><div class="muted small">' + plural(list.length) + '</div>' + (sh.contact ? '<button class="chip" style="margin-left:auto" data-contact-seller="' + esc(sh.contact) + '">💬 ' + t('writeSeller') + '</button>' : '') + '<button class="chip" data-share="' + sh.id + '">🔗 ' + t('share') + '</button></div>' + pgrid(list) + terms(sh) + reviewsBlock(sh) + '</div>' + tabbar('catalog');
  };
  const cName = (c) => (c.nm ? (S.lang === 'uz' ? c.nm[0] || c.nm[1] : c.nm[1] || c.nm[0]) : '') || '—';
  const offRow = (c) => '<div class="citem off"><div class="mini" aria-hidden="true">📦</div><div class="cn"><div class="nm">' + esc(cName(c)) + '</div>' + (c.v ? '<div class="small muted">' + esc(c.v) + '</div>' : '') + '<div class="na">' + t('noStock') + '</div></div><button class="chip rm" data-rm="' + c.i + '">' + t('rmItem') + '</button></div>';
  const offBlock = () => { const l = S.cart.map((c, i) => Object.assign({ i: i }, c)).filter((c) => !avail(c)); return l.length ? '<div class="cgroup">' + l.map(offRow).join('') + '</div>' : ''; };
  // корзину без каталога не показываем «пустой» и не помечаем всё недоступным
  const cartWait = (title) => (S.cart.length && !D.loaded ? header({ title: title }) + loading() + tabbar('cart') : S.cart.length && noData() ? header({ title: title }) + errBlock() + tabbar('cart') : '');
  V.cart = () => {
    const w = cartWait(t('cart')); if (w) return w;
    let fix = false;
    const items = S.cart.filter(avail).map((c) => { const p = prodById(c.pid); if (!c.nm) { c.nm = [p.uz, p.ru]; fix = true; } return Object.assign({ p: p }, c); });
    if (fix) save();
    const off = offBlock();
    if (!items.length) return header({ title: t('cart') }) + (off ? '<div class="sec">' + off + '</div>' : '') + '<div class="empty"' + (off ? ' style="padding-top:20px"' : '') + '><div>🛒</div>' + t('emptyCart') + '<br><br><button class="btn" style="padding:12px 20px" data-go="#catalog">' + t('toCatalog') + '</button></div>' + tabbar('cart');
    const by = {}; items.forEach((c) => { (by[c.p.shop] = by[c.p.shop] || []).push(c); });
    const total = items.reduce((a, c) => a + c.p.price * c.q, 0);
    return header({ title: t('cart') }) + '<div class="sec">' + Object.keys(by).map((sid) => {
      const sh = shopById(sid) || {};
      return '<div class="cgroup"><div class="gh">' + esc(sh.emoji || '🏪') + ' ' + esc(sh.name || '') + '<span class="muted small" style="margin-left:auto">' + esc(sh.city || '') + '</span></div>' + by[sid].map((c) => {
        const i = S.cart.findIndex((x) => x.pid === c.pid && x.v === c.v);
        return '<div class="citem"><div class="mini" style="background:' + color(sh) + '">' + pic(c.p, 'im') + '</div><div class="cn"><div>' + esc(L(c.p)) + '</div>' + (c.v ? '<div class="small muted">' + esc(c.v) + '</div>' : '') + '<b>' + money(c.p.price * c.q) + '</b></div>' +
          '<div class="qty"><button data-q="' + i + ':-1">−</button><span>' + c.q + '</span><button data-q="' + i + ':1">+</button></div></div>';
      }).join('') + '</div>';
    }).join('') + off +
      '<div class="sum"><span>' + t('goods') + ' (' + items.reduce((a, c) => a + c.q, 0) + ')</span><span>' + money(total) + '</span></div><div class="sum"><span>' + t('delivery') + '</span><span class="muted">' + t(Object.keys(by).some((id) => ((shopById(id) || {}).delivery || []).length) ? 'dAtCheckout' : 'byShop') + '</span></div>' +
      '<div class="sum total"><span>' + t('total') + '</span><span>' + money(total) + '</span></div><div style="height:70px"></div></div>' +
      '<div class="action"><div class="in"><button class="btn" data-go="#checkout">' + t('checkout') + ' · ' + money(total) + '</button></div></div>' + tabbar('cart');
  };
  let way = 'courier', busy = false;
  V.checkout = () => {
    if (!S.cart.length || !D.loaded || noData() || !S.cart.some(avail)) return V.cart();
    const by = {}; S.cart.filter(avail).forEach((c) => { const p = prodById(c.pid); by[p.shop] = (by[p.shop] || 0) + p.price * c.q; });
    const ds = Object.keys(by).map((id) => { const sh = shopById(id) || {}; return { sh: sh, v: dprice(sh, by[id]) }; });
    const goods = Object.values(by).reduce((a, b) => a + b, 0), total = goods + ds.reduce((a, x) => a + Math.max(0, x.v || 0), 0);
    const bad = ds.some((x) => x.v === -1), ask = way === 'courier' && ds.some((x) => x.v === null), cards = ds.some((x) => x.sh.pay_card);
    const needCity = way === 'courier' && !S.user.city && ds.some((x) => (x.sh.delivery || []).length);
    return header({ back: true, title: t('checkout') }) + '<div class="sec">' + offBlock() +
      '<div class="field"><label>' + t('name') + '</label><input id="f_name" autocomplete="name" value="' + esc(S.user.name) + '"></div>' +
      '<div class="field"><label>' + t('phone') + '</label><input id="f_phone" type="tel" autocomplete="tel" placeholder="+998 __ ___ __ __" value="' + esc(S.user.phone) + '"></div>' +
      (tg ? '<button class="btn ghost" style="width:100%;margin:-4px 0 6px" data-contact="1">📱 ' + t('shareContact') + '</button>' : '') +
      '<div class="small muted" style="margin:0 0 12px">' + t(tg ? 'youPhone' : 'youPhoneG') + '</div>' +
      '<div class="field"><label>' + t('way') + '</label><div class="seg"><button data-way="courier" class="' + (way === 'courier' ? 'on' : '') + '">🚚 ' + t('courier') + '</button><button data-way="pickup" class="' + (way === 'pickup' ? 'on' : '') + '">🏪 ' + t('pickup') + '</button></div></div>' +
      (way === 'courier' ? '<div class="field"><label>' + t('cityBuy') + '</label><select id="f_city"><option value="">' + t('cityPick') + '</option>' + DC.map((c) => '<option' + (c === S.user.city ? ' selected' : '') + '>' + c + '</option>').join('') + '</select></div><div class="field"><label>' + t('address') + '</label><input id="f_addr" autocomplete="street-address" value="' + esc(S.user.addr || '') + '" placeholder="Chilonzor 5, 12-uy"></div>' : '') +
      '<div class="field"><label>' + t('comment') + '</label><textarea id="f_com" rows="2"></textarea></div>' +
      '<div class="field"><label>' + t('pay') + '</label><div class="note">💵 ' + t(cards ? 'payNoteCard' : 'payNote') + '</div></div>' +
      '<div class="sum"><span>' + t('goods') + '</span><span>' + money(goods) + '</span></div>' +
      (way === 'pickup' && !bad ? '' : ds.map((x) => '<div class="sum"><span>' + (way === 'pickup' ? '🏪 ' : '🚚 ') + (ds.length > 1 || way === 'pickup' ? esc(x.sh.name || '') : t('delivery')) + '</span><span class="' + (x.v === -1 ? 'bad' : x.v === null ? 'muted' : '') + '">' + (needCity && (x.sh.delivery || []).length ? t('cityPick') : dtext(x.v)) + '</span></div>').join('')) +
      '<div class="sum total"><span>' + t('total') + '</span><span>' + money(total) + '</span></div>' + (ask && !needCity ? '<div class="small muted" style="text-align:right">' + t('plusDel') + '</div>' : '') + '<div style="height:70px"></div></div>' +
      '<div class="action"><div class="in"><button class="btn" data-place="1"' + (busy || bad ? ' disabled' : '') + '>' + t('place') + '</button></div></div>' + tabbar('cart');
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
    else if (mode === 'admin') who = '🏪 ' + esc(sh.name || '') + ' · 👤 ' + esc(o.name) + (sh.managed ? (o.phone ? ' · <a href="tel:' + esc(o.phone.replace(/[^\d+]/g, '')) + '">' + esc(o.phone) + '</a>' : '') + '<br>' + (o.way === 'pickup' ? '🏪 ' + t('pickup') : '📍 ' + esc((o.city ? o.city + ', ' : '') + o.addr)) + (o.comment ? '<br>💬 ' + esc(o.comment) : '') + (sh.contact ? '<br>🤝 <a data-contact-seller="' + esc(sh.contact) + '">' + t('writeSeller') + ': ' + esc(sh.contact) + '</a>' : '') : '');
    else who = (o.source === 'web' ? '<span class="st new">🌐 ' + t('webOrder') + '</span> ' : '') + '👤 ' + esc(o.name) + (o.phone ? ' · <a href="tel:' + esc(o.phone.replace(/[^\d+]/g, '')) + '">' + esc(o.phone) + '</a>' : '') + '<br>' + (o.way === 'pickup' ? '🏪 ' + t('pickup') : '📍 ' + esc((o.city ? o.city + ', ' : '') + o.addr)) + (o.comment ? '<br>💬 ' + esc(o.comment) : '');
    const date = new Date(o.created_at).toLocaleString(S.lang === 'uz' ? 'uz-UZ' : 'ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
    return '<div class="ocard"><div class="oh"><b>№' + o.no + ' <span class="small muted" style="font-weight:500">' + date + '</span></b><span class="st ' + o.status + '">' + t('st')[o.status] + '</span></div>' +
      '<div class="oi">' + who + '<br>' + (o.items || []).map((i) => esc(i.emoji || '') + ' ' + esc(S.lang === 'uz' ? i.title_uz : i.title_ru) + (i.v ? ' (' + esc(i.v) + ')' : '') + ' × ' + i.q).join('<br>') + '<br>' + delRow(o) + '<b>' + t('total') + ': ' + money(o.total) + '</b></div>' + steps + (mode === 'buyer' ? payBlock(o, 'id:' + o.id) : mode === 'seller' ? paySeller(o) : '') +
      (btns ? '<div class="obtns">' + btns + '</div>' : '') + '</div>';
  }
  function guestCard(o) {
    const x = Object.assign({}, o, D.gst[o.key] || {}), step = FLOW.indexOf(x.status);
    return '<div class="ocard"><div class="oh"><b>№' + o.no + ' <span class="small muted" style="font-weight:500">' + new Date(o.at).toLocaleDateString('ru-RU') + '</span></b>' + (x.status ? '<span class="st ' + x.status + '">' + t('st')[x.status] + '</span>' : '') + '</div><div class="oi">🏪 ' + esc(o.shop) + '<br>' + (o.items || []).map((i) => esc(S.lang === 'uz' ? i.tu || i.t : i.t) + (i.v ? ' (' + esc(i.v) + ')' : '') + ' × ' + i.q).join('<br>') + '<br>' + delRow(x) + '<b>' + t('total') + ': ' + money(x.total) + '</b></div>' +
      (step >= 0 ? '<div class="steps">' + FLOW.map((f, i) => '<i class="' + (i <= step ? 'on' : '') + '"></i>').join('') + '</div>' : '') + (x.status ? payBlock(x, 'key:' + o.key) : '') + msgBtns([o]) + '</div>';
  }
  V.orders = () => {
    if (!tg) {
      const g = S.gorders || [];
      return header({ title: t('myOrders') }) + '<div class="sec">' + (g.length ? '<div class="note">ℹ️ ' + t('guestNote') + '</div><div class="olist">' + g.map(guestCard).join('') + '</div>' : '<div class="empty"><div>📦</div>' + t('noOrders') + '</div>') + needTg() + '</div>' + tabbar('orders');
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
      (D.me && D.me.admin ? '<button data-go="#admin"><i>🛡️</i>' + t('admin') + '<span>' + (D.me.queue ? '<em class="cnt">' + D.me.queue + '</em> ' : '') + '›</span></button>' : '') +
      '<button data-go="#help"><i>📘</i>' + t('help') + '<span>›</span></button>' +
      '<button data-go="#rules"><i>📜</i>' + t('rulesMenu') + '<span>›</span></button></div>' +
      '<div class="small muted" style="margin-top:14px;line-height:1.5">ℹ️ ' + t('rules') + '</div>' +
      (favs.length ? '<div class="h2" style="margin-top:18px">❤️ ' + t('fav') + '</div>' + grid(favs) : '') + '</div>' + tabbar('profile');
  };
  let shopEmoji = '', prodEmoji = '', photos = [], editId = null, colorPick = '';
  let video = '', vstat = '', vjob = 0; // ролик в форме, ход загрузки, номер загрузки (чтобы не попал в другой товар)
  const setVideo = (p) => { vjob++; vstat = ''; video = (p && p.video) || ''; };
  const SEMO = ['🏪', '👗', '👜', '💄', '💐', '🧁', '🍯', '🛠️', '💎', '🌿', '🎀', '🧸', '📱', '🛋️', '🪡', '👟'];
  const PEMO = ['📦', '👗', '👟', '👜', '🧴', '💍', '🎧', '📱', '🧸', '🍰', '🛋️', '🪴', '🧶', '🎁', '⌚', '🍯'];
  let dl = null; // строки «город — цена» в форме магазина
  const readDl = () => { if (dl) dl.forEach((d, i) => { const c = document.getElementById('sd_c' + i), p = document.getElementById('sd_p' + i); if (c) { d.c = c.value; d.p = p.value; } }); };
  function shopForm(sh) {
    sh = sh || {};
    if (!dl) dl = (sh.delivery || []).map((d) => ({ c: d.c, p: String(d.p) }));
    if (!shopEmoji) shopEmoji = sh.emoji || '🏪';
    if (!colorPick) colorPick = sh.color || COLORS[0];
    return '<div class="field"><label>' + t('shopName') + '</label><input id="s_name" maxlength="60" value="' + esc(sh.name || '') + '" placeholder="Nafis Butik"></div>' +
      '<div class="field"><label>' + t('city') + '</label><select id="s_city">' + CITIES.map((c) => '<option' + (c === sh.city ? ' selected' : '') + '>' + c + '</option>').join('') + '</select></div>' +
      '<div class="field"><label>' + t('shopCat') + '</label><select id="s_cat">' + CATS.map((c) => '<option value="' + c.id + '"' + (c.id === sh.cat ? ' selected' : '') + '>' + c.e + ' ' + esc(L(c)) + '</option>').join('') + '</select></div>' +
      '<div class="field"><label>' + t('about') + '</label><textarea id="s_about" rows="2" maxlength="500">' + esc(sh.about || '') + '</textarea></div>' +
      '<div class="field"><label>' + t('contact') + '</label><input id="s_contact" maxlength="64" value="' + esc(sh.contact || (tgUser && tgUser.username ? '@' + tgUser.username : '')) + '"></div>' +
      '<div class="field"><label>' + t('logo') + '</label><div class="emojis">' + SEMO.map((e) => '<button data-semo="' + e + '" class="' + (shopEmoji === e ? 'on' : '') + '">' + e + '</button>').join('') + '</div>' +
      '<div class="emojis" style="margin-top:8px">' + COLORS.map((c) => '<button data-color="' + c + '" class="' + (colorPick === c ? 'on' : '') + '" style="background:' + c + '"></button>').join('') + '</div></div>' +
      '<div class="h2" style="margin-top:20px">🚚 ' + t('dSec') + '</div><div class="small muted fh">' + t('dHint') + '</div>' +
      dl.map((d, i) => '<div class="field drow"><select id="sd_c' + i + '">' + DC.concat('*').map((c) => '<option value="' + esc(c) + '"' + (c === d.c ? ' selected' : '') + '>' + esc(dcName(c)) + '</option>').join('') + '</select><input id="sd_p' + i + '" type="number" inputmode="numeric" min="0" placeholder="' + t('dPrice') + '" value="' + esc(d.p) + '"><button data-ddel="' + i + '" aria-label="✕">✕</button></div>').join('') +
      (dl.length <= DC.length ? '<button class="btn ghost" style="width:100%;margin-bottom:12px;padding:11px" data-dadd="1">' + t('dAdd') + '</button>' : '') +
      (dl.length ? '<div class="field"><label>' + t('dFree') + '</label><input id="s_free" type="number" inputmode="numeric" min="0" value="' + (+sh.free_from || '') + '"></div><label class="row small chk"><input type="checkbox" id="s_pickup"' + (sh.pickup === false ? '' : ' checked') + '> ' + t('dPick') + '</label>' : '') +
      '<div class="h2" style="margin-top:20px">💳 ' + t('cardSec') + '</div><div class="small muted fh">' + t('cardHint') + '</div>' +
      '<div class="field"><label>' + t('cardNum') + '</label><input id="s_card" inputmode="numeric" autocomplete="off" maxlength="23" placeholder="0000 0000 0000 0000" value="' + card4(esc(sh.card || '')) + '"></div>' +
      '<div class="field"><label>' + t('cardName') + '</label><input id="s_cname" autocomplete="off" maxlength="60" value="' + esc(sh.card_name || '') + '"></div>';
  }
  V.seller = (sub) => {
    if (!tg) return header({ back: true, title: t('myShop') }) + needTg() + tabbar('profile');
    if (!D.me) return header({ back: true, title: t('myShop') }) + loading() + tabbar('profile');
    const sh = D.me.shop;
    if (!sh || sub === 'edit') {
      return header({ back: true, title: sh ? t('shopEdit') : t('sellerForm') }) + '<div class="sec">' + (sh ? '' : '<div class="note">🏪 ' + t('banner2s') + '<br>' + t('rules') + '<br><button class="link" style="margin-top:6px" data-go="#help">📘 ' + t('help') + ' ›</button></div>') + shopForm(sh) +
        (sh ? '' : '<label class="row small" style="margin:6px 0 14px;align-items:flex-start"><input type="checkbox" id="s_offer" style="width:auto;margin-top:2px"> ' + t('offer') + '</label>') + '<div style="height:60px"></div></div>' +
        '<div class="action"><div class="in"><button class="btn" data-saveshop="1"' + (busy ? ' disabled' : '') + '>' + (sh ? t('save') : t('send')) + '</button></div></div>' + tabbar('profile');
    }
    if (sub === 'add' || sub === 'edit-p') {
      const p = sub === 'edit-p' ? D.myProducts.find((x) => x.id === editId) : null;
      if (!prodEmoji) prodEmoji = (p && p.e) || '📦';
      const cur = document.getElementById('n_cat'), pc = cur ? cur.value : p ? p.cat : sh.cat, sv = NOC.includes(pc);
      const trusted = D.me.admin || D.myProducts.filter((x) => x.status === 'ok').length >= 10;
      return header({ back: true, title: p ? t('editProduct') : t('addProduct') }) + '<div class="sec">' +
        (p && p.status === 'ok' && !trusted ? '<div class="note">🔁 ' + t('reHint') + '</div>' : '') +
        (sv ? '<div class="note">' + (pc === JOB ? '💼 ' : '🛠️ ') + K(pc, 'Hint') + '</div>' : '') +
        (p ? '' : '<div class="field"><label>' + t('pasteLbl') + '</label><textarea id="n_paste" rows="3" placeholder="📱 iPhone 13 128GB&#10;💰 6 500 000 so‘m"></textarea><button class="btn ghost" style="margin-top:6px" data-parse="1">' + t('pasteBtn') + '</button></div>') +
        '<div class="field"><label>' + t('photos') + '</label><div class="phs">' + photos.map((u, i) => '<div class="ph"><img src="' + esc(u) + '" alt=""><button data-rmph="' + i + '">✕</button></div>').join('') +
        (photos.length < 6 ? '<label class="ph add">' + t('addPhoto') + '<input id="n_file" type="file" accept="image/*" multiple hidden></label>' : '') + '</div></div>' +
        '<div class="field"><label>' + t('videoL') + '</label><div class="phs">' + (video ? '<div class="ph"><video src="' + esc(video) + '#t=0.1" preload="metadata" muted playsinline></video><button data-rmvid="1">✕</button></div>' : vstat ? '<div class="ph add"><span id="n_vst">' + esc(vstat) + '</span><button data-rmvid="1">✕</button></div>' : '<label class="ph add">' + t('addVideo') + '<input id="n_vid" type="file" accept="video/*" hidden></label>') + '</div></div>' +
        '<div class="field"><label>' + t('vLinkL') + '</label><input id="n_vlink" type="url" inputmode="url" maxlength="300" value="' + esc(p ? p.vlink : '') + '" placeholder="https://"></div>' +
        (photos.length ? '' : '<div class="field"><label>' + t('icon') + '</label><div class="emojis">' + PEMO.map((e) => '<button data-pemo="' + e + '" class="' + (prodEmoji === e ? 'on' : '') + '">' + e + '</button>').join('') + '</div></div>') +
        '<div class="field"><label>' + t('pTitleUz') + '</label><input id="n_uz" maxlength="120" value="' + esc(p ? p.uz : '') + '"></div><div class="field"><label>' + t('pTitleRu') + '</label><input id="n_ru" maxlength="120" value="' + esc(p ? p.ru : '') + '"></div>' +
        '<div class="row"><div class="field" style="flex:1"><label>' + (sv ? K(pc, 'Price') : t('price')) + '</label><input id="n_price" type="number" inputmode="numeric" value="' + (p ? p.price : '') + '"></div><div class="field" style="flex:1"><label>' + t('oldPrice') + '</label><input id="n_old" type="number" inputmode="numeric" value="' + (p && p.old ? p.old : '') + '"></div></div>' +
        '<div class="row">' + (sv ? '<input id="n_qty" type="hidden" value="1">' : '<div class="field" style="flex:1"><label>' + t('qty') + '</label><input id="n_qty" type="number" inputmode="numeric" value="' + (p ? p.stock : 1) + '"></div>') + '<div class="field" style="flex:1"><label>' + t('shopCat') + '</label><select id="n_cat">' + CATS.map((c) => '<option value="' + c.id + '"' + (c.id === pc ? ' selected' : '') + '>' + esc(L(c)) + '</option>').join('') + '</select></div></div>' +
        '<div class="field"><label>' + (sv ? K(pc, 'Vars') : t('variants')) + '</label><input id="n_vars" value="' + esc(p ? p.vars.join(', ') : '') + '" placeholder="' + (sv ? '' : 'S, M, L') + '"></div>' +
        '<div class="field"><label>' + t('descr') + '</label><textarea id="n_descr" rows="4" maxlength="2000">' + esc(p ? p.descr : '') + '</textarea></div>' +
        (p ? '<div class="row" style="gap:8px;margin-bottom:8px"><button class="btn ghost" data-post="' + p.id + '">' + t('postBtn') + '</button><button class="btn ghost" data-dupp="' + p.id + '">' + t('dupBtn') + '</button></div>' : '') +
        (p ? '<div class="row" style="gap:8px;margin-bottom:12px"><button class="btn ghost" data-hidep="' + p.id + '">' + (p.status === 'hidden' ? '👁 ' + t('show') : '🙈 ' + t('hide')) + '</button><button class="btn danger" data-delp="' + p.id + '">🗑 ' + t('del') + '</button></div>' : '') +
        '<div style="height:60px"></div></div><div class="action"><div class="in"><button class="btn" data-saveprod="' + (p ? p.id : '') + '"' + (busy ? ' disabled' : '') + '>' + t('save') + '</button></div></div>' + tabbar('profile');
    }
    if (!D.shopOrders) { api('shopOrders').then((d) => { D.shopOrders = d.orders || []; render(); }).catch(fail); }
    const prods = D.myProducts, inc = D.shopOrders || [];
    const rev = inc.filter((o) => o.status === 'done').reduce((a, o) => a + +o.total - (+o.delivery || 0), 0);
    const views = prods.reduce((a, p) => a + (p.views || 0), 0);
    const link = shopLink(sh.id);
    return header({ back: true, title: t('myShop') }) + '<div class="sec">' +
      '<div class="hello"><div class="slogo" style="background:' + color(sh) + ';width:52px;height:52px">' + esc(sh.emoji || '🏪') + '</div><div style="flex:1"><b>' + esc(sh.name) + '</b><div class="small muted">' + esc(sh.city) + ' · <span class="st ' + sh.status + '">' + t('st')[sh.status] + '</span></div></div><button class="chip" data-go="#seller/edit">⚙️</button></div>' +
      (D.joined ? '<div class="note">🎉 <b>' + t('joinedT') + '</b><br>' + t('joinedS') + '<br><span class="small muted">' + t('rules') + '</span></div>' : '') +
      (sh.status === 'pending' ? '<div class="note">⏳ ' + t('pendingShop') + '</div>' : '') + (sh.status === 'rejected' && sh.reject_reason ? '<div class="note">⚠️ ' + esc(sh.reject_reason) + '</div>' : '') +
      '<div class="stats"><div class="stat"><b>' + views + '</b><span>' + t('views') + '</span></div><div class="stat"><b>' + inc.length + '</b><span>' + t('orders') + '</span></div><div class="stat"><b>' + (rev >= 1e6 ? (rev / 1e6).toFixed(1) + 'M' : rev ? Math.round(rev / 1000) + 'k' : '0') + '</b><span>' + t('revenue') + '</span></div></div>' +
      (sh.status === 'ok' ? '<div class="field"><label>' + t('shopLink') + '</label><div class="linkbox"><code>' + link + '</code><button class="chip on" data-copy="' + link + '">' + t('copy') + '</button></div></div><div class="row" style="gap:8px;margin-bottom:14px"><button class="btn ghost" data-share="' + sh.id + '">🔗 ' + t('share') + '</button><button class="btn ghost" data-go="#shop/' + sh.id + '">👀 ' + t('openShop') + '</button></div>' : '') +
      '<button class="row helpl" data-go="#help">📘 ' + t('help') + '<span>›</span></button>' +
      '<div class="h2">' + t('incoming') + '</div>' + (D.shopOrders ? (inc.length ? '<div class="olist">' + inc.map((o) => orderCard(o, 'seller')).join('') + '</div>' : '<div class="muted small">' + t('noOrders') + '</div>') : loading()) +
      '<div class="h2" style="margin-top:18px">' + t('myProducts') + ' (' + prods.length + ')</div>' +
      (prods.length ? prods.map((p) => '<button class="prow" data-editp="' + p.id + '"><div class="mini" style="background:' + color(sh) + '">' + pic(p, 'im') + '</div><div class="cn"><b>' + esc(L(p)) + '</b><div class="small muted">' + pr(p) + (isS(p) ? '' : ' · ' + p.stock + ' ' + t('pcs')) + ' · 👁 ' + (p.views || 0) + '</div>' + (p.status === 'rejected' && p.reason ? '<div class="small" style="color:var(--danger)">' + esc(p.reason) + '</div>' : '') + '</div><span class="st ' + p.status + '">' + t('st')[p.status] + '</span></button>').join('') : '<div class="muted small">' + t('addFirst') + '</div>') +
      '<div style="height:70px"></div></div><div class="action"><div class="in"><button class="btn" data-newp="1">＋ ' + t('addProduct') + '</button></div></div>' + tabbar('profile');
  };
  V.admin = () => {
    if (!tg || !(D.me && D.me.admin)) return header({ back: true, title: t('admin') }) + (D.me ? needTg() : loading()) + tabbar('profile');
    if (!D.admin) { api('adminData').then((d) => { D.admin = d; render(); }).catch(fail); return header({ back: true, title: t('admin') }) + loading() + tabbar('profile'); }
    const a = D.admin;
    const shopQ = (a.shops || []).map((s) => '<div class="ocard"><div class="oh"><b>' + esc(s.emoji) + ' ' + esc(s.name) + '</b><span class="st pending">' + t('st').pending + '</span></div><div class="oi">📍 ' + esc(s.city) + ' · ' + esc(L(catById(s.cat))) + '<br>' + esc(s.about) + '<br>💬 ' + esc(s.contact) + '</div><div class="obtns"><button class="btn" data-mod="shop:' + s.id + ':ok">' + t('approve') + '</button><button class="btn danger" data-mod="shop:' + s.id + ':rejected">' + t('reject') + '</button></div></div>').join('');
    const prodQ = (a.products || []).map((p0) => { const p = pmap(p0); return '<div class="ocard"><div class="row" style="align-items:flex-start"><div class="mini" style="width:64px;height:64px;border-radius:10px;overflow:hidden;font-size:30px;display:flex;align-items:center;justify-content:center;background:#F3F4F6;flex:0 0 auto">' + pic(p, 'im') + '</div><div class="oi" style="flex:1"><b>' + esc(p.ru) + '</b> / ' + esc(p.uz) + '<br>' + money(p.price) + ' · ' + p.stock + ' ' + t('pcs') + '<br>🏪 ' + esc((p0.bz_shops || {}).name || '') + (p.status === 'ok' ? '<br><span class="st accepted">' + t('reBadge') + '</span>' : '') + (p.descr ? '<br><span class="small muted">' + esc(p.descr.slice(0, 160)) + '</span>' : '') + '</div></div>' + (p.video ? '<div class="avid">' + vtag(p) + '</div>' : '') + (p.vlink ? '<div style="margin-top:8px">' + vbtn(p) + '</div>' : '') + (p.photos.length > 1 ? '<div class="phs" style="margin-top:8px">' + p.photos.slice(1).map((u) => '<div class="ph"><img src="' + esc(u) + '" alt=""></div>').join('') + '</div>' : '') + '<div class="obtns"><button class="btn" data-mod="product:' + p.id + ':ok">' + t('approve') + '</button><button class="btn danger" data-mod="product:' + p.id + ':rejected">' + t('reject') + '</button></div></div>'; }).join('');
    return header({ back: true, title: t('admin') }) + '<div class="sec">' +
      '<div class="stats"><div class="stat"><b>' + a.stats.shops + '</b><span>' + t('shops') + '</span></div><div class="stat"><b>' + a.stats.products + '</b><span>' + t('products') + '</span></div><div class="stat"><b>' + a.stats.orders + '</b><span>' + t('orders') + '</span></div></div>' +
      '<div class="h2">' + t('queueShops') + ' (' + (a.shops || []).length + ')</div>' + (shopQ || '<div class="muted small">' + t('queueEmpty') + '</div>') +
      '<div class="h2" style="margin-top:16px">' + t('queueProducts') + ' (' + (a.products || []).length + ')</div>' + (prodQ || '<div class="muted small">' + t('queueEmpty') + '</div>') +
      ((a.managed || []).length ? '<div class="h2" style="margin-top:16px">' + t('managedT') + ' (' + a.managed.length + ')</div><div class="note">' + t('managedHint') + '</div>' + a.managed.map((s) => '<div class="ocard"><div class="oh"><b>' + esc(s.emoji) + ' ' + esc(s.name) + '</b><span class="small muted">' + s.count + ' ' + t('pcs') + '</span></div><div class="oi">📍 ' + esc(s.city) + '<br>💬 <a data-contact-seller="' + esc(s.contact) + '">' + esc(s.contact) + '</a></div><div class="obtns"><button class="btn" data-copy="' + esc(inviteText(s)) + '">🔗 ' + t('invite') + '</button><button class="btn ghost" data-go="#shop/' + s.id + '">👀 ' + t('openShop') + '</button></div></div>').join('') : '') +
      '<div class="h2" style="margin-top:16px">' + t('allOrders') + '</div>' + ((a.orders || []).length ? '<div class="olist">' + a.orders.map((o) => orderCard(o, 'admin')).join('') + '</div>' : '<div class="muted small">' + t('noOrders') + '</div>') +
      '</div>' + tabbar('profile');
  };

  // ---------- инструкция для продавцов ----------
  const HH = { uz: [616, 687, 781, 349, 228, 610], ru: [598, 704, 815, 370, 228, 610] }; // высота картинок шагов при ширине 390
  V.help = () => header({ back: true, title: t('help') }) + '<div class="sec"><div class="muted" style="margin-bottom:14px">' + t('helpLead') + '</div>' +
    t('helpS').map((x, i) => '<div class="hstep"><div class="hn">' + (i + 1) + '</div><div><b>' + x[0] + '</b><p>' + x[1] + '</p><img loading="lazy" width="390" height="' + HH[S.lang][i] + '" src="help/' + (i + 1) + '-' + S.lang + '.webp" alt="' + esc(x[0]) + '"></div></div>').join('') +
    '<div class="h2">' + t('helpRules') + '</div><ul class="hrules">' + t('helpR').map((x) => '<li>' + x + '</li>').join('') + '<li>' + t('rules') + '</li></ul>' +
    '<div class="row" style="gap:8px;margin-top:14px"><button class="btn" data-go="#seller">' + (D.me && D.me.shop ? t('myShop') : t('becomeSeller')) + '</button><button class="btn sec2" data-shareh="1" aria-label="' + t('helpShare') + '">🔗</button></div></div>' + tabbar('profile');

  // ---------- правила площадки ----------
  V.rules = () => { const l = t('rulesL'); return header({ back: true, title: t('rulesT') }) + '<div class="sec"><ol class="rules">' + l.slice(0, 8).map((x) => '<li>' + esc(x) + '</li>').join('') + '</ol><p class="rcont">' + esc(l[8]) + '</p></div>' + tabbar('profile'); };

  // ---------- движение ----------
  const RM = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  let bnTimer = 0, bnStop = false, animNext = false, okTimer = 0;
  const stopBn = () => { if (bnTimer) { clearInterval(bnTimer); bnTimer = 0; } };
  // автопрокрутка баннеров: один таймер, render() он не вызывает; пропадает вместе с главной
  function initBanners() {
    stopBn();
    const bn = document.querySelector('#app .banners'); if (!bn) return;
    const dots = bn.nextElementSibling && bn.nextElementSibling.classList.contains('dots') ? bn.nextElementSibling.children : [];
    const step = () => bn.children.length > 1 ? bn.children[1].getBoundingClientRect().left - bn.children[0].getBoundingClientRect().left : 0;
    let cur = -1;
    const idx = () => { const s = step(); if (!s) return 0; const max = bn.scrollWidth - bn.clientWidth; return bn.scrollLeft >= max - 2 ? bn.children.length - 1 : Math.min(bn.children.length - 1, Math.round(bn.scrollLeft / s)); };
    const mark = () => { const i = idx(); if (i === cur) return; cur = i; for (let k = 0; k < dots.length; k++) dots[k].classList.toggle('on', k === i); };
    bn.addEventListener('scroll', mark, { passive: true });
    const halt = () => { bnStop = true; stopBn(); };
    bn.addEventListener('touchstart', halt, { passive: true }); bn.addEventListener('pointerdown', halt, { passive: true }); bn.addEventListener('wheel', halt, { passive: true });
    mark();
    if (bnStop || RM.matches || bn.children.length < 2) return;
    bnTimer = setInterval(() => {
      if (!bn.isConnected) { stopBn(); return; }
      if (document.hidden) return;
      const n = bn.children.length, i = (idx() + 1) % n;
      bn.scrollTo({ left: i * step(), behavior: 'smooth' });
    }, 5000);
  }
  window.addEventListener('pagehide', stopBn);
  // короткие отклики на действие
  const bump = (els, cls) => { els.forEach((x) => { x.classList.remove(cls); void x.offsetWidth; x.classList.add(cls); }); };
  const byData = (attr, id) => [...document.querySelectorAll('#app [data-' + attr + ']')].filter((x) => x.dataset[attr] === id);
  function cartFx(pid) {
    bump(byData('add', pid), 'bump');
    bump([...document.querySelectorAll('#app .tab[data-go="#cart"] i')], 'bump');
    bump([...document.querySelectorAll('#app .tab[data-go="#cart"] em')], 'pop');
    byData('buy', pid).forEach((b) => { // кнопка товара на миг показывает ✓
      if (b.dataset.ok) return; const txt = b.textContent; b.dataset.ok = '1'; b.textContent = '✓ ' + t('added'); b.classList.add('okfx');
      clearTimeout(okTimer); okTimer = setTimeout(() => { if (b.isConnected) { b.textContent = txt; b.classList.remove('okfx'); delete b.dataset.ok; } }, 1200);
    });
  }

  // ---------- роутер ----------
  let focusQ = false, qTimer = 0;
  const route = () => { const h = location.hash.replace(/^#/, ''); return !h || h.indexOf('tgWebApp') >= 0 ? 'home' : h; };
  function render() {
    const [r, a] = route().split('/');
    const html = r === 'catalog' ? V.catalog(a) : r === 'p' ? V.p(a) : r === 'shop' ? V.shop(a) : r === 'shops' ? V.shops() : r === 'cart' ? V.cart() : r === 'checkout' ? V.checkout() : r === 'ok' ? V.ok() :
      r === 'orders' ? V.orders() : r === 'profile' ? V.profile() : r === 'seller' ? V.seller(a) : r === 'admin' ? V.admin() : r === 'help' ? V.help() : r === 'rules' ? V.rules() : V.home();
    const pv = document.querySelector('#app .pv'), playing = pv && !pv.paused;
    const cs = render.r === r ? [...document.querySelectorAll('#app .chips')].map((x) => x.scrollLeft) : []; render.r = r;
    const bo = document.querySelector('#app .banners'), bl = bo && render.k === route() ? bo.scrollLeft : 0;
    // плавное появление: при смене экрана и при первом показе данных, но не при вводе в поиск/фильтры
    const enter = render.k !== route() || animNext; render.k = route(); animNext = false;
    $app.classList.toggle('enter', enter);
    $app.innerHTML = html;
    const nb = bl && document.querySelector('#app .banners'); if (nb) nb.scrollLeft = bl;
    initBanners();
    if (cs.some(Boolean)) document.querySelectorAll('#app .chips').forEach((x, i) => { x.scrollLeft = cs[i] || 0; });
    // экран перерисован, пока ролик играл — возвращаем тот же плеер, чтобы просмотр не сбросился
    if (pv && (playing || pv.currentTime > 0)) { const nv = [...document.querySelectorAll('#app .pv')].find((x) => x.src === pv.src); if (nv) { nv.replaceWith(pv); if (playing) pv.play().catch(() => {}); } }
    document.documentElement.lang = S.lang;
    pgWire();
    if (tg) { if (r === 'home') tg.BackButton.hide(); else tg.BackButton.show(); }
    if (focusQ) { focusQ = false; const q = document.getElementById('q'); if (q) { q.focus(); const n = q.value.length; try { q.setSelectionRange(n, n); } catch (x) {} } }
  }
  // при каждом входе в заказы/кабинет/модерацию — тихо подтягиваем свежие данные
  const FRESH = { orders: ['myOrders', (d) => { D.myOrders = d.orders || []; }], seller: ['shopOrders', (d) => { D.shopOrders = d.orders || []; }], admin: ['adminData', (d) => { D.admin = d; }] };
  function refresh() {
    const r = route(), f = FRESH[r];
    if (r === 'orders' && !tg) { loadGuest().then(() => { if (route() === r) render(); }).catch(() => {}); return; }
    if (!f || !tg) return;
    api(f[0]).then((d) => { f[1](d); if (route() === r) rerender(); }).catch(() => {});
    if (r === 'seller') api('me').then((d) => { D.me = d; D.myProducts = (d.products || []).map(pmap); if (route() === r) rerender(); }).catch(() => {});
  }
  // у каждой записи истории свой номер: при «назад» возвращаем прокрутку и число показанных карточек
  const NAV = {}; let navId = 0, navSeq = Date.now();
  function navEnter() {
    let st = history.state;
    if (!st || !st.nav) { st = Object.assign({}, st || {}, { nav: ++navSeq }); try { history.replaceState(st, ''); } catch (x) {} }
    navId = st.nav; return NAV[navId];
  }
  window.addEventListener('hashchange', () => {
    if (navId) NAV[navId] = { y: window.scrollY, k: PG.k, n: PG.n };
    const old = navEnter();
    if (old) { PG.k = old.k; PG.n = Math.min(old.n, PGMAX); } else { PG.k = ''; PG.n = 0; }
    window.scrollTo(0, 0); dl = null; render(); refresh();
    if (old && old.y && PG.k === old.k) pgFill(old.n, old.y);
  });
  function pgFill(target, y) {
    const k = PG.k;
    const step = () => {
      if (PG.k !== k) return;
      if (document.documentElement.scrollHeight < y + innerHeight + 600 && PG.n < Math.min(target, PG.list.length) && document.getElementById('pgm')) { pgMore(); requestAnimationFrame(step); return; }
      window.scrollTo({ top: y, behavior: 'instant' });
    };
    step();
  }

  let formCache = {};
  function keepForm() { formCache = {}; readDl(); document.querySelectorAll('#app input,#app textarea,#app select').forEach((i) => { if (i.id && i.type !== 'file' && !i.id.startsWith('sd_')) formCache[i.id] = i.type === 'checkbox' ? i.checked : i.value; }); }
  function restoreForm() { Object.keys(formCache).forEach((id) => { const i = document.getElementById(id); if (i) { if (i.type === 'checkbox') i.checked = formCache[id]; else i.value = formCache[id]; } }); }
  const rerender = () => { keepForm(); render(); restoreForm(); };
  const val = (id) => { const e = document.getElementById(id); return e ? e.value.trim() : ''; };
  // ссылка «написать продавцу» с готовым текстом заказа: телефон → WhatsApp, @username → Telegram
  function sellerMsg(o) {
    const c = String(o.contact || '').trim(); if (!c) return null;
    const lines = (o.items || []).map((i) => '• ' + (S.lang === 'uz' ? i.tu || i.t : i.t) + (i.v ? ' (' + i.v + ')' : '') + ' × ' + i.q + ' — ' + money(i.p * i.q));
    const txt = t('hello') + ' №' + o.no + '\n' + lines.join('\n') + (+o.delivery ? '\n🚚 ' + t('delivery') + ': ' + money(o.delivery) : '') + '\n' + t('total') + ': ' + money(o.total) + '\n' + t('fromSite') + ': ' + (S.user.name || '') + ', ' + (S.user.phone || '') + ((o.way || way) === 'courier' && S.user.addr ? '\n📍 ' + (S.user.city ? S.user.city + ', ' : '') + S.user.addr : '');
    return chatLink(c, txt);
  }
  function chatLink(contact, txt) {
    const c = String(contact || '').trim(), ph = /^@|t\.me\//i.test(c) ? null : c.match(/\+?\d[\d\s().-]{7,}\d/), digits = ph ? ph[0].replace(/\D/g, '') : '';
    if (digits.length >= 9) { const num = digits.length === 9 ? '998' + digits : digits; return { kind: 'wa', url: 'https://wa.me/' + num + '?text=' + encodeURIComponent(txt), txt: txt }; }
    const u = c.replace(/^@/, '').replace(/^(https?:\/\/)?t\.me\//, '');
    return /^[a-z][\w]{3,}$/i.test(u) ? { kind: 'tg', url: 'https://t.me/' + u + '?text=' + encodeURIComponent(txt), txt: txt } : null;
  }
  function openChat(m, done) {
    if (m.kind === 'tg' && navigator.clipboard) navigator.clipboard.writeText(m.txt).then(() => toast(t(done)), () => {});
    if (tg && m.kind === 'tg') tg.openTelegramLink(m.url); else if (tg) tg.openLink(m.url); else window.open(m.url, '_blank');
  }
  // готовые вопросы продавцу: лишние не показываем (размер уже в вариантах, город известен)
  function askList(p) {
    const a = t('ask'), city = S.user.city;
    if (isS(p)) return Object.entries(t(isJ(p) ? 'askJ' : 'askS'));
    const l = [['stock', a.stock]];
    if (p.cat === 'ovqat' || p.cat === 'gozal') l.push(['fresh', a.fresh]);
    else if (p.cat === 'tech') l.push(['warr', a.warr], ['color', a.color]);
    else { if (!p.vars.length) l.push(['size', a.size]); l.push(['color', a.color]); }
    l.push(['deliv', city ? a.delivC.replace('{c}', city) : a.deliv], ['photo', a.photo], ['last', a.last]);
    return l;
  }
  function askBlock(p, sh) {
    if ((D.me && D.me.shop && D.me.shop.id === p.shop) || !chatLink(sh.contact, '')) return '';
    return '<div class="h2">' + t('askT') + '</div><div class="asks">' + askList(p).map((x) => '<button class="chip" data-ask="' + x[0] + '">' + esc(x[1]) + '</button>').join('') + '</div><div class="small muted" style="margin:8px 0 16px">' + t('askH') + '</div>';
  }
  function askSeller(id, k) {
    const p = prodById(id), q = p && askList(p).find((x) => x[0] === k); if (!q) return;
    const m = chatLink((shopById(p.shop) || {}).contact, t(isJ(p) ? 'askHiJ' : isS(p) ? 'askHiS' : 'askHi') + '\n«' + L(p) + '»' + (sel[id] ? ' (' + sel[id] + ')' : '') + ' — ' + pr(p) + '\n' + prodLink(id) + '\n\n' + q[1]);
    if (m) { haptic(); openChat(m, 'askOk'); }
  }
  // услугу не кладут в корзину: клиент пишет мастеру с готовым текстом
  function orderService(id) {
    const p = prodById(id); if (!p) return;
    const c = (shopById(p.shop) || {}).contact;
    const m = chatLink(c, K(p, 'Hi') + '\n«' + L(p) + '»' + (sel[id] ? ' (' + sel[id] + ')' : '') + ' — ' + pr(p) + '\n' + prodLink(id));
    haptic('medium');
    if (m) openChat(m, 'copiedMsg'); else if (c) openContact(c); else toast(t('noContact'), '💬');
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
    const el = e.target.closest('[data-more],[data-act],[data-go],[data-lang],[data-add],[data-fav],[data-var],[data-buy],[data-q],[data-way],[data-place],[data-contact],[data-sort],[data-semo],[data-pemo],[data-color],[data-saveshop],[data-saveprod],[data-newp],[data-editp],[data-hidep],[data-delp],[data-rmph],[data-copy],[data-share],[data-os],[data-mod],[data-contact-seller],[data-report],[data-sharep],[data-post],[data-parse],[data-dupp],[data-city],[data-rate],[data-msg],[data-vlink],[data-rmvid],[data-dadd],[data-ddel],[data-paychk],[data-shareh],[data-ask],[data-flt],[data-fpr],[data-svc],[data-retry],[data-rm]');
    if (!el) return;
    const d = el.dataset;
    if (d.fav) { e.stopPropagation(); const i = S.favs.indexOf(d.fav); i >= 0 ? S.favs.splice(i, 1) : S.favs.push(d.fav); save(); haptic(); render(); if (i < 0) bump(byData('fav', d.fav), 'pop'); return; }
    if (d.add) { e.stopPropagation(); addToCart(d.add, ''); return; }
    if (d.contactSeller) { e.stopPropagation(); openContact(d.contactSeller); return; }
    if (d.more) { pgMore(); return; }
    if (d.retry) { D.loadErr = false; D.stale = false; if (!D.products.length) D.loaded = false; render(); loadCatalog(); return; }
    if (d.rm !== undefined) { S.cart.splice(+d.rm, 1); save(); render(); return; }
    if (d.act === 'back') { history.length > 1 ? history.back() : (location.hash = '#home'); return; }
    if (d.lang) { S.lang = d.lang; save(); rerender(); return; }
    if (d.var) { sel[route().split('/')[1]] = d.var; render(); return; }
    if (d.buy) { const p = prodById(d.buy); if (p.vars.length && !sel[p.id]) { toast(t('variant'), '👆'); return; } addToCart(p.id, sel[p.id] || ''); return; }
    if (d.q) { const [i, k] = d.q.split(':').map(Number); const c = S.cart[i]; if (!c) return; const p = prodById(c.pid); c.q += k; if (p && c.q > p.stock) c.q = p.stock; if (c.q <= 0) S.cart.splice(i, 1); save(); render(); return; }
    if (d.way) { if (val('f_addr')) S.user.addr = val('f_addr'); way = d.way; rerender(); return; }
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
    if (d.delp) { if (!confirm(t('confirmDel'))) return; try { await api('deleteProduct', { id: d.delp }); D.myProducts = D.myProducts.filter((p) => p.id !== d.delp); D.products = D.products.filter((p) => p.id !== d.delp); reindex(); toast(t('saved')); location.hash = '#seller'; } catch (x) { fail(x); } return; }
    if (d.dadd) { readDl(); const used = dl.map((x) => x.c), home = val('s_city'); dl.push({ c: [home].concat('*', DC).find((c) => (c === '*' || DC.includes(c)) && !used.includes(c)), p: '' }); rerender(); const f = document.getElementById('sd_p' + (dl.length - 1)); if (f) f.focus(); return; }
    if (d.ddel) { readDl(); const keep = dl.filter((x, i) => i !== +d.ddel); dl = null; keepForm(); dl = keep; render(); restoreForm(); return; }
    if (d.shareh) { const url = 'https://t.me/share/url?url=' + encodeURIComponent('https://t.me/' + BOT + '?startapp=help') + '&text=' + encodeURIComponent('📘 TG-Bozor: ' + t('help')); if (tg) tg.openTelegramLink(url); else window.open(url, '_blank'); return; }
    if (d.paychk) {
      const [id, ok] = d.paychk.split(':'); if (ok === '0' && !confirm(t('rcNoQ'))) return;
      el.disabled = true;
      try { await api('payCheck', { id: id, ok: ok === '1' }); haptic('medium'); D.shopOrders = (await api('shopOrders')).orders || []; render(); } catch (x) { fail(x); el.disabled = false; }
      return;
    }
    if (d.vlink) { if (tg && d.vlink.startsWith('https://t.me/')) tg.openTelegramLink(d.vlink); else if (tg) tg.openLink(d.vlink); else window.open(d.vlink, '_blank', 'noopener'); return; }
    if (d.rmvid) { setVideo(null); rerender(); return; }
    if (d.rmph) { photos.splice(+d.rmph, 1); rerender(); return; }
    if (d.copy) { (navigator.clipboard ? navigator.clipboard.writeText(d.copy) : Promise.reject()).then(() => toast(t(d.cp || 'copied')), () => toast(d.copy, '🔗')); return; }
    if (d.share) { const sh = shopById(d.share) || {}; const url = 'https://t.me/share/url?url=' + encodeURIComponent(shopLink(d.share)) + '&text=' + encodeURIComponent('🛍️ ' + (sh.name || 'TG-Bozor')); if (tg) tg.openTelegramLink(url); else window.open(url, '_blank'); return; }
    if (d.msg) { const o = (V._okOrders || []).concat(S.gorders || []).find((x) => String(x.no) === d.msg); const m = o && sellerMsg(o); if (m) { e.preventDefault(); openChat(m, 'copiedMsg'); } return; }
    if (d.svc) { orderService(d.svc); return; }
    if (d.ask) { askSeller(route().split('/')[1], d.ask); return; }
    if (d.flt) { d.flt === 'reset' ? resetF() : d.flt === 'price' ? (F.open = !F.open) : (F[d.flt] = !F[d.flt]); haptic(); render(); return; }
    if (d.fpr) { const x = PR[+d.fpr], same = F.lo === x[0] && F.hi === x[1]; F.lo = same ? 0 : x[0]; F.hi = same ? 0 : x[1]; haptic(); render(); return; }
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
      try { await api('moderate', { type: type, id: id, status: st, reason: reason }); D.admin = null; if (D.me.queue) D.me.queue--; render(); loadCatalog(); } catch (x) { fail(x); el.disabled = false; }
      return;
    }
    if (d.go) { location.hash = d.go; return; }
  });
  document.addEventListener('input', (e) => {
    if (e.target.id === 'f_lo' || e.target.id === 'f_hi') {
      const n = +e.target.value.replace(/\D/g, '').slice(0, 10) || 0;
      F[e.target.id === 'f_lo' ? 'lo' : 'hi'] = n; e.target.value = n ? n3(n) : '';
      $app.classList.remove('enter'); document.getElementById('fbar').innerHTML = filterBar(); document.getElementById('res').innerHTML = catList(route().split('/')[1]); pgWire();
      document.querySelectorAll('[data-fpr]').forEach((b) => { const x = PR[+b.dataset.fpr]; b.classList.toggle('on', F.lo === x[0] && F.hi === x[1]); });
      return;
    }
    if (e.target.id === 'q') {
      V._q = e.target.value;
      if (!route().startsWith('catalog')) { focusQ = true; location.hash = '#catalog'; }
      else {
        clearTimeout(qTimer);
        qTimer = setTimeout(() => {
          const res = document.getElementById('res');
          if (!route().startsWith('catalog')) return;
          if (!res) { render(); return; }
          $app.classList.remove('enter'); res.innerHTML = catList(route().split('/')[1]); pgWire();
        }, 150);
      }
    }
  });
  document.addEventListener('change', async (e) => {
    if (e.target.dataset.rc) { sendReceipt(e.target); return; }
    if (e.target.id === 'f_city') { S.user.city = e.target.value; save(); rerender(); return; }
    if (e.target.id === 'n_cat') { rerender(); return; }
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
    const name = val('f_name'), phone = val('f_phone'), addr = val('f_addr'), comment = val('f_com'), city = way === 'courier' ? val('f_city') : '';
    if (!name || phone.replace(/\D/g, '').length < 9 || (way === 'courier' && !addr)) { fail({ message: 'fill' }); return; }
    if (way === 'courier' && !city) { toast(t('cityPick'), '📍'); return; }
    S.user = { name: name, phone: phone, addr: addr || S.user.addr || '', city: city || S.user.city || '' }; save();
    const sendL = S.cart.filter(avail); if (!sendL.length) { location.hash = '#cart'; return; }
    busy = true; keepForm(); render(); restoreForm();
    try {
      const r = await api(tg ? 'placeOrder' : 'guestOrder', { items: sendL.map((c) => ({ pid: c.pid, v: c.v, q: c.q })), name: name, phone: phone, way: way, city: city, addr: addr, comment: comment });
      V._okOrders = r.orders || [];
      if (!tg) { S.gorders = V._okOrders.map((o) => ({ no: o.no, key: o.key, way: o.way, delivery: o.delivery, shop: o.shop, total: o.total, at: Date.now(), contact: o.contact, items: o.items })).concat(S.gorders || []).slice(0, 30); }
      S.cart = S.cart.filter((c) => !sendL.includes(c)); save(); D.myOrders = null;
      V._okNos = (r.orders || []).map((o) => '№' + o.no + ' — ' + o.shop).join(', ');
      try { tg.HapticFeedback.notificationOccurred('success'); } catch (x) {}
      location.hash = '#ok'; loadCatalog();
    } catch (x) {
      if (x.message === 'nodeliv' || x.message === 'nopickup') { fail(x); loadCatalog(); } else if (x.code === 409) { const g = /^gone:(.+)$/.exec(x.message || ''); if (g) GONE.add(g[1]); toast(t('gone'), '⚠️'); await loadCatalog(); location.hash = '#cart'; } else fail(x);
    } finally { busy = false; if (route() === 'checkout') rerender(); }
  }
  async function saveShop() {
    if (busy) return;
    const isNew = !(D.me && D.me.shop);
    if (val('s_name').length < 2) { toast(t('shopName'), '⚠️'); return; }
    if (isNew && !(document.getElementById('s_offer') || {}).checked) { toast(t('offer'), '⚠️'); return; }
    readDl(); if (dl && dl.some((x) => String(x.p).trim() === '')) { toast(t('dNoPrice'), '🚚'); return; }
    const card = val('s_card').replace(/\D/g, ''), pk = document.getElementById('s_pickup');
    if (card && card.length !== 16) { fail({ message: 'card' }); return; }
    if (card && val('s_cname').length < 3) { fail({ message: 'cardname' }); return; }
    const extra = { delivery: (dl || []).map((x) => ({ c: x.c, p: +x.p })), free_from: +val('s_free') || 0, pickup: pk ? pk.checked : true, card: card, card_name: val('s_cname') };
    busy = true; rerender();
    try {
      const r = await api('saveShop', Object.assign(extra, { name: val('s_name'), city: val('s_city'), cat: val('s_cat'), about: val('s_about'), contact: val('s_contact'), emoji: shopEmoji, color: colorPick }));
      D.me.shop = r.shop; toast(isNew && r.shop.status === 'pending' ? t('newShopSent') : t('saved')); location.hash = '#seller'; loadCatalog();
    } catch (x) { fail(x); } finally { busy = false; if (route().startsWith('seller')) rerender(); }
  }
  async function saveProduct(id, hidden) {
    if (busy) return;
    let body;
    if (route() === 'seller/add' || route() === 'seller/edit-p') {
      body = { title_uz: val('n_uz'), title_ru: val('n_ru'), price: val('n_price').replace(/\s/g, ''), old_price: val('n_old').replace(/\s/g, ''), stock: val('n_qty'), cat: val('n_cat'), vars: val('n_vars').split(',').map((s) => s.trim()).filter(Boolean), descr: val('n_descr'), photos: photos, video: video, video_link: val('n_vlink'), emoji: prodEmoji || '📦' };
      if (vstat) { toast(t('vWait'), '⏳'); return; }
      if ((!body.title_uz && !body.title_ru) || (!(+body.price > 0) && !NOC.includes(body.cat))) { toast(t('pTitleRu') + ' / ' + t('price'), '⚠️'); return; }
    } else { const p = D.myProducts.find((x) => x.id === id); body = { title_uz: p.uz, title_ru: p.ru, price: p.price, old_price: p.old, stock: p.stock, cat: p.cat, vars: p.vars, descr: p.descr, photos: p.photos, video: p.video, video_link: p.vlink, emoji: p.e }; }
    if (id) { body.id = id; body.hidden = !!hidden; }
    busy = true; rerender();
    try {
      const r = await api('saveProduct', body);
      const was = id && D.myProducts.find((x) => x.id === id), np = pmap(r.product); const i = D.myProducts.findIndex((x) => x.id === np.id); if (i >= 0) D.myProducts[i] = np; else D.myProducts.unshift(np);
      toast(np.status === 'pending' ? (was && was.status === 'ok' ? t('rePend') : t('st').pending) : t('saved')); photos = []; setVideo(null); location.hash = '#seller'; loadCatalog();
    } catch (x) { fail(x); } finally { busy = false; if (route().startsWith('seller')) rerender(); }
  }

  // ---------- запуск ----------
  if (W) { try { W.ready(); W.expand(); W.setHeaderColor('#ffffff'); W.setBackgroundColor('#ffffff'); } catch (x) {} }
  if (tg) { document.body.classList.add('tg'); tg.BackButton.onClick(() => (history.length > 1 ? history.back() : (location.hash = '#home'))); try { tg.disableVerticalSwipes(); } catch (x) {} }
  const sp = (tg && tg.initDataUnsafe.start_param) || new URLSearchParams(location.search).get('startapp') || '';
  const go = new URLSearchParams(location.search).get('go') || '';
  if (sp.startsWith('s_')) location.hash = '#shop/' + sp.slice(2);
  else if (sp.startsWith('p_')) location.hash = '#p/' + sp.slice(2);
  else if (sp.startsWith('c_')) { claimCode = sp.slice(2); location.hash = '#seller'; }
  else if (sp === 'help') location.hash = '#help';
  else if (/^(seller|orders|admin|catalog|cart|help)$/.test(go)) location.hash = '#' + go;
  else if (location.hash.indexOf('tgWebApp') >= 0) history.replaceState(null, '', location.pathname + location.search + '#home');
  navEnter(); loadCached(); render(); loadCatalog(); loadMe(); if (!tg) refresh();
})();
