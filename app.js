// TG-Bozor — Telegram Mini App (рабочая версия, данные с сервера bozor-api).
(function () {
  'use strict';
  const API = 'https://bozor.198-163-199-119.sslip.io/functions/v1/bozor-api';
  const MK = window.BOZOR_MARKET || null, V2 = !!MK; // другой базар (markets/<id>.js + mm.js); без конфига — TG-Bozor как есть
  const BOT = V2 ? MK.telegram.bot : 'tgbozor_uz_bot';
  const W = window.Telegram && window.Telegram.WebApp;
  const tg = W && W.initData ? W : null;
  const KEY = V2 ? 'bozor_' + MK.id + '_app_v1' : 'tgbozor_app_v1';
  const $app = document.getElementById('app');

  // ---------- значки (g/icons.js, g/placeholder.js, g/empty.js); файл не пришёл — остаётся прежний эмодзи ----------
  const BZ = V2 ? MK.id : 'tg';
  const I = (x, cls) => (window.bzIco ? window.bzIco(x, cls) : esc(x));
  const Is = (x) => I(x) + ' '; // значок перед словом
  const Io = (x, cls) => '<span class="io" data-g="' + x + '">' + I(x, cls) + '</span>'; // кнопка из одного значка: спрайт не загрузился — виден знак
  // эмодзи внутри НАШИХ строк перевода -> значок; к тексту продавца и покупателя не применять
  const th = (s) => String(s).replace(/(\p{Extended_Pictographic})\uFE0F?/gu, (m) => I(m));
  const CI = (c) => (window.bzCat ? I(window.bzCat(BZ, c.id)) : esc(c.e)); // значок категории по id
  const art = (k, e) => (window.bzEmpty ? '<span class="art">' + window.bzEmpty(k) + '</span>' : '<div>' + e + '</div>'); // рисунок пустого экрана

  // ---------- тексты ----------
  const T = {
    uz: {
      trAuto: 'Avtomatik tarjima', trOrig: 'Asl matnni ko‘rsatish', trShow: 'Tarjimani ko‘rsatish',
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
      pendingShop: 'Do‘koningiz tekshiruvda. Hozirdan mahsulot qo‘shishingiz mumkin: har biri ham tekshiriladi.',
      addProduct: 'Mahsulot qo‘shish', editProduct: 'Mahsulotni tahrirlash', pTitleUz: 'Nomi (o‘zbekcha)', pTitleRu: 'Nomi (ruscha)', price: 'Narx, so‘m', oldPrice: 'Eski narx (chegirma)', qty: 'Soni', variants: 'Variantlar (vergul bilan: S, M, L)',
      photos: 'Rasmlar (6 tagacha)', addPhoto: '+ Rasm', descr: 'Tavsif', icon: 'Rasm bo‘lmasa — belgi',
      myProducts: 'Mahsulotlarim', incoming: 'Kelgan buyurtmalar', views: 'ko‘rish', revenue: 'tushum', shopLink: 'Do‘kon havolasi (Instagram va kanal uchun)', copy: 'Nusxa', share: 'Ulashish', buyHint: 'Qanday xarid qilinadi: mahsulotni tanlang → sotuvchiga yozing', shareBz: 'Ulashish', shareAd: 'E’lonni ulashish', shSent: 'Yuborildi', moreMain: 'Ko‘proq e’lonlar asosiy TG-Bozorda', moreMainS: 'Barcha do‘konlar va mahsulotlar — bir joyda',
      accept: 'Qabul qilish', decline: 'Rad etish', ship: 'Yuborildi', finish: 'Bajarildi', approve: 'Tasdiqlash', reject: 'Rad etish', edit: 'Tahrirlash', hide: 'Yashirish', show: 'Ko‘rsatish', del: 'O‘chirish', confirmDel: 'Mahsulotni o‘chirasizmi?',
      managedT: 'Biz yuritayotgan do‘konlar', managedHint: 'Sotuvchi hali kirmagan. Unga taklif havolasini yuboring: ochsa, do‘kon uniki bo‘ladi.', invite: 'Taklif', joinedT: 'Do‘koningiz tayyor!', joinedS: 'Mahsulotlaringizni biz qo‘shib qo‘ydik. Narx va qoldiqni tekshiring, ⚙️ da yetkazib berish va kartani yozing.', eClaim: 'Havola eskirgan yoki do‘kon egasi bor', eHas: 'Sizda do‘kon bor. Ikkinchisi uchun bizga yozing', eAdm: 'Bu havola sotuvchi uchun',
      queueShops: 'Tekshiruvdagi do‘konlar', queueProducts: 'Tekshiruvdagi mahsulotlar', queueEmpty: 'Navbat bo‘sh', allOrders: 'So‘nggi buyurtmalar', reason: 'Sabab (ixtiyoriy)',
      fSale: 'Chegirmali', fVideo: 'Videoli', fPrice: 'Narx', fFrom: 'dan', fTo: 'gacha', fReset: 'Tozalash', fP: ['100 000 gacha', '100–300 ming', '300 ming – 1 mln', '1 mln dan'], fEmpty: 'Bunday mahsulot hozircha yo‘q',
      askT: 'Sotuvchidan so‘rang', askH: 'Savolni bosing: sotuvchi bilan yozishma ochiladi, matn tayyor. Yuborishni o‘zingiz bosasiz.', askHi: 'Assalomu alaykum! TG-Bozordagi mahsulot bo‘yicha savolim bor:', askOk: 'Savol nusxalandi. Yozishmada matn bo‘lmasa, joylashtiring',
      ask: { stock: 'Hozir bormi?', size: 'Qanday o‘lchamlari bor?', color: 'Qanday ranglari bor?', deliv: 'Yetkazib berasizmi?', delivC: '{c} — yetkazib berasizmi?', photo: 'Yana rasm yoki video yubora olasizmi?', last: 'Oxirgi narxi qancha?', warr: 'Kafolati bormi?', fresh: 'Yaroqlilik muddati qancha?' },
      negot: 'Narx kelishiladi', noContact: 'Sotuvchi aloqa ma’lumotini ko‘rsatmagan',
      jobT: 'Vakansiyalar', jobLead: 'Ish beruvchilardan bo‘sh o‘rinlar', jobEmpty: 'Hozircha vakansiyalar yo‘q. Xodim kerakmi? Vakansiyangizni qo‘shing — bepul', jobAdd: 'Vakansiya qo‘shish', jobOrder: 'Murojaat qilish', jobHi: 'Assalomu alaykum! TG-Bozordagi vakansiyangiz bo‘yicha murojaat qilyapman:', askHiJ: 'Assalomu alaykum! TG-Bozordagi vakansiyangiz bo‘yicha savolim bor:',
      jobHint: 'Bu vakansiya: soni kerak emas. Maosh «…dan» deb ko‘rsatiladi, 0 yozsangiz — «Kelishiladi». Nomzod sizga to‘g‘ridan-to‘g‘ri yozadi.', jobPrice: 'Maosh (…dan), so‘m', jobVars: 'Ish turlari (vergul bilan)',
      askJ: { sched: 'Ish grafigi qanday?', pay: 'Maoshi qancha?', exp: 'Tajriba kerakmi?', where: 'Ish joyi qayerda?', start: 'Qachondan ishga chiqsa bo‘ladi?' },
      svcT: 'Xizmatlar', svcLead: 'Ustalar, ta’mirlash, tikuvchilik', svcAll: 'Hammasi', svcEmpty: 'Hozircha xizmatlar yo‘q. Birinchi bo‘lib o‘z xizmatingizni qo‘shing — bepul', svcAdd: 'Xizmat qo‘shish', svcFrom: 'dan', svcMore: 'Batafsil', svcOrder: 'Xizmatga buyurtma berish', svcHi: 'Assalomu alaykum! TG-Bozordagi xizmatingizga buyurtma bermoqchiman:', askHiS: 'Assalomu alaykum! TG-Bozordagi xizmatingiz bo‘yicha savolim bor:',
      svcHint: 'Bu xizmat: soni kerak emas, narx «…dan» deb ko‘rsatiladi, 0 yozsangiz — «Kelishiladi». Mijoz sizga to‘g‘ridan-to‘g‘ri yozadi, savat ishlatilmaydi.', svcVars: 'Xizmat turlari (vergul bilan)', svcPrice: 'Narx (…dan), so‘m',
      askS: { when: 'Qachon kela olasiz?', visit: 'Uyga kelib xizmat ko‘rsatasizmi?', cost: 'Mening ishim qanchaga tushadi?', guar: 'Ishingizga kafolat berasizmi?', works: 'Ishlaringizdan namuna ko‘rsata olasizmi?' },
      sum: 'so‘m', nothing: 'Hech narsa topilmadi', sPop: 'Ommabop', sCheap: 'Arzonroq', sExp: 'Qimmatroq', sNew: 'Yangi', products: 'mahsulot', seeAll: 'Barchasi', more: 'Yana ko‘rsatish', shown: '{n} / {m} ko‘rsatildi',
      banner1: 'Telegramdan chiqmasdan xarid qiling', banner1s: 'Do‘konlar va mahsulotlar bir joyda', banner2: 'Do‘koningizni 5 daqiqada oching', banner2s: 'Bepul. Komissiyasiz.', banner3: 'Sotuvchilar uchun', banner3s: 'O‘z havolangiz — Instagram va kanal uchun',
      stockLeft: '«{p}»: faqat {n} dona qoldi', stockOut: '«{p}» qolmadi', stockShort: '«{p}»: omborda yetarli emas. Miqdorini kamaytiring.', stockHave: 'Omborda {n} dona, savatda {m} dona. Miqdorini kamaytiring.', fixQty: 'Miqdorini kamaytiring',
      wantL: 'Yangi so‘rovlar haqida xabar', wantH: 'Bo‘limingizda xaridor so‘rov qoldirsa, bot yozadi: kuniga 3 tagacha, kechasi yozmaydi. Barcha bozorlar uchun bitta sozlama.', wantT: 'So‘rov xabarlari', wantOff: 'Yangi so‘rovlar haqidagi xabarlar o‘chirildi', wantOn: 'Yangi so‘rovlar haqidagi xabarlar yoqildi', wantErr: 'Sozlama saqlanmadi. Internetni tekshirib, yana urinib ko‘ring.',
      copied: 'Havola nusxalandi', copiedMsg: 'Xabar nusxalandi. Yozishmada matn bo‘lmasa, joylashtiring', msgSeller: 'Sotuvchiga yozish', wrMaster: 'Ustaga yozish', wrJob: 'Ish beruvchiga yozish', cartOff: 'Savat orqali buyurtma hozircha yo‘q. Sotuvchiga yozing', aTg: 'Telegram’da yozish', aWa: 'WhatsApp’da yozish', aIg: 'Instagram’da yozish', aCall: 'Qo‘ng‘iroq qilish', aRow: 'Bog‘lanish', buyerHi: 'Assalomu alaykum! TG-Bozordagi buyurtmangiz bo‘yicha yozyapman: №', shopHi: 'Assalomu alaykum! TG-Bozordagi do‘koningiz bo‘yicha yozyapman:', ordHi: 'Assalomu alaykum! TG-Bozordagi buyurtmam bo‘yicha yozyapman:', msgTg: 'Telegram’da yozish', okGuest: 'Buyurtma sotuvchiga yuborildi. Tezroq javob olish uchun sotuvchiga yozing:', guestNote: 'Buyurtma holati shu yerda ko‘rinadi. Ro‘yxat faqat shu brauzerda saqlanadi.', rate: 'Baholang', thanks: 'Rahmat! Baho qabul qilindi', reviewQ: 'Izoh (ixtiyoriy):', reviewsT: 'Sharhlar', noReviews: 'Hali sharh yo‘q', webOrder: 'saytdan', hello: 'Assalomu alaykum! TG-Bozor orqali buyurtma', fromSite: 'Ism', postBtn: '📋 Guruhlar uchun matn', postCopied: 'E’lon matni nusxalandi — guruhga joylang', pasteLbl: 'Telegramdagi e’loningizni joylang — maydonlar o‘zi to‘ladi', pasteBtn: '✨ To‘ldirish', pasted: 'To‘ldirildi, tekshiring', dupBtn: '📄 Nusxa', allCities: 'Barcha shaharlar', similar: 'O‘xshash mahsulotlar', order: 'Buyurtma', added: 'Savatga qo‘shildi', welcome: 'Salom', guest: 'Mehmon', youPhone: 'Telefoningizni faqat sotuvchi, buyurtmani qabul qilgach ko‘radi.',
      openShop: 'Do‘konni ko‘rish', addFirst: 'Hali mahsulot yo‘q — birinchisini qo‘shing', empty: 'Hozircha mahsulotlar yo‘q', emptyS: 'Birinchi sotuvchi bo‘ling — do‘kon ochish bepul!',
      openTg: 'Bu amal uchun ilovani Telegramda oching', openTgBtn: 'Telegramda ochish', loading: 'Yuklanmoqda…', loadFail: 'Yuklab bo‘lmadi', loadFailS: 'Internetni tekshirib, qayta urinib ko‘ring', retry: 'Qayta urinish', staleNote: 'Saqlangan ma’lumotlar ko‘rsatilmoqda', noStock: 'hozir mavjud emas', rmItem: 'Olib tashlash', allShops: 'Barcha do‘konlar', shopsN: 'Do‘konlar: {n}', err: 'Xatolik. Qayta urinib ko‘ring.', saved: 'Saqlandi',
      gone: 'Ba’zi mahsulotlar sotuvdan chiqdi yoki tugadi — savat yangilandi', uploading: 'Rasm yuklanmoqda…', videoL: 'Video (30 soniyagacha)', addVideo: '+ Video', vLinkL: 'Yoki videoga havola (Instagram, YouTube, Telegram, TikTok)', vPrep: 'Tayyorlanmoqda', vUp: 'Yuklanmoqda', vWait: 'Video hali yuklanmoqda, biroz kuting', vOk: 'Video qo‘shildi', vCut: 'Video qo‘shildi: birinchi 30 soniyasi olindi', vBad: 'Bu video ochilmadi. Boshqa video tanlang yoki havola qo‘ying', vBig: 'Video juda katta. Qisqaroq video tanlang yoki havola qo‘ying', vFull: 'Video uchun joy tugadi. Havola qo‘ying', badLink: 'Havola Instagram, YouTube, Telegram yoki TikTok’dan bo‘lsin', vKeep: 'Video tayyor bo‘lguncha ekranni yopmang', watch: 'Videoni ko‘rish', buyer: 'Xaridor', newShopSent: 'Do‘kon tekshiruvga yuborildi', report: 'Shikoyat qilish', reported: 'Shikoyat yuborildi', reasonQ: 'Nima noto‘g‘ri?',
      youPhoneG: 'Telefoningizni faqat sotuvchi ko‘radi.',
      dSec: 'Yetkazib berish narxi', dHint: 'Shahar va narxni yozing (0 — bepul). Qo‘shmasangiz, xaridorga «sotuvchi bilan kelishiladi» deb ko‘rinadi.', dAdd: '＋ Shahar qo‘shish', dOther: 'Boshqa shaharlar', dPrice: 'Narx, so‘m', dFree: 'Shu summadan boshlab yetkazish bepul (ixtiyoriy)', dPick: 'Olib ketish mumkin', dNoPrice: 'Yetkazib berish narxini yozing (0 — bepul)',
      free: 'bepul', freeFrom: '%dan boshlab bepul', noDeliv: 'bu shaharga yetkazmaydi', noDelivT: 'Do‘kon bu shaharga yetkazmaydi. Boshqa shahar yoki olib ketishni tanlang', noPick: 'olib ketish yo‘q', noPickT: 'Bu do‘konda olib ketish yo‘q. Yetkazib berishni tanlang', cityBuy: 'Qaysi shaharga?', cityPick: 'Shaharni tanlang', dAtCheckout: 'rasmiylashtirishda hisoblanadi', plusDel: '+ yetkazib berish (sotuvchi bilan kelishiladi)', dTerms: 'Yetkazib berish va to‘lov',
      cardSec: 'To‘lov uchun karta (ixtiyoriy)', cardNum: 'Karta raqami (16 ta raqam)', cardName: 'Karta egasi (kartadagi ism)', cardHint: 'Karta raqamini faqat buyurtmasi qabul qilingan xaridor ko‘radi. Pul to‘g‘ridan-to‘g‘ri sizga tushadi. PIN va SMS kodni hech kimga aytmang.', badCard: 'Karta raqami 16 ta raqamdan iborat bo‘lsin', badCardName: 'Karta egasining ismini yozing',
      payNoteCard: 'Qabul qilganda naqd yoki sotuvchi kartasiga o‘tkazma. Karta raqami sotuvchi buyurtmani qabul qilgach, «Profil → Mening buyurtmalarim»da chiqadi.', canCard: 'kartaga o‘tkazish mumkin', payTo: 'Kartaga o‘tkazish', payWarn: 'Pul to‘g‘ridan-to‘g‘ri sotuvchiga tushadi, TG-Bozor pul qabul qilmaydi. O‘tkazishdan oldin qabul qiluvchi ismini tekshiring.', payAsk: 'Yetkazib berish narxini avval sotuvchidan so‘rang.', sendRc: '📎 Chek rasmini yuborish', againRc: 'Chekni qayta yuborish', rcSent: 'Chek yuborildi, sotuvchi tekshiryapti', rcOk: 'To‘lov tasdiqlandi', rcUp: 'Chek yuborilmoqda…', rcCheck: 'Chekni ko‘rish', rcWarn: 'Avval bank ilovasida pul tushganini tekshiring: chekni soxtalashtirish mumkin.', rcYes: 'Pul tushdi', rcNo: 'Pul tushmadi', rcNoQ: 'Pul tushmadimi? Xaridordan chekni qayta so‘raymiz.', payCancel: 'Pul o‘tkazgan bo‘lsangiz, qaytarish uchun sotuvchiga yozing.', cardCopied: 'Karta raqami nusxalandi', stateErr: 'Buyurtma holati o‘zgardi. Sahifani yangilang', badImg: 'Rasm ochilmadi. Boshqa rasm tanlang',
      rePend: 'Rasm yoki video o‘zgardi: mahsulot qayta tekshiriladi', reHint: 'Yangi rasm yoki video qo‘ysangiz, mahsulot qayta tekshiriladi va shu vaqtda xaridorlarga ko‘rinmaydi. Narx va sonini istalgan payt o‘zgartirish mumkin.', reBadge: '🔁 O‘zgartirildi, sotuvda',
      help: 'Sotuvchilar uchun qo‘llanma', helpLead: 'Do‘kon ochishdan birinchi sotuvgacha — 6 qadam.', helpShare: 'Qo‘llanmani ulashish', helpRules: 'Bilib qo‘ying',
      helpS: [['Do‘kon oching', '«Profil» → «Sotuvchi bo‘lish». Do‘kon nomi, shahar, kategoriya va aloqa uchun @username yoki telefonni yozing. Do‘kon tekshiriladi, odatda 24 soatgacha.'], ['Yetkazib berish va kartani sozlang', '«Mening do‘konim» → ⚙️. Shaharlar va narxini qo‘shing — xaridor umumiy summani darhol ko‘radi. Xohlasangiz, karta raqamini ham yozing.'], ['Mahsulot qo‘shing', '«Mahsulot qo‘shish» tugmasini bosing. Rasm, 30 soniyagacha video, nom va narxni kiriting. Tayyor e’loningiz bo‘lsa, matnini joylang — maydonlar o‘zi to‘ladi.'], ['Havolani tarqating', 'Do‘kon havolasini Instagram profiliga va kanalingizga qo‘ying. Mahsulot ichidagi «Guruhlar uchun matn» tugmasi tayyor e’lon beradi.'], ['Buyurtmani qabul qiling', 'Buyurtma «Mening do‘konim»da chiqadi. «Qabul qilish»ni bosing va xaridorga yozing. Jo‘natgach — «Yuborildi», topshirgach — «Bajarildi».'], ['To‘lovni tekshiring', 'Xaridor chek yuborsa, avval bank ilovasida pul tushganini ko‘ring, keyin «Pul tushdi»ni bosing. Chek rasmining o‘ziga ishonmang.']],
      helpR: ['Do‘kon ochish bepul, komissiya yo‘q. Pul to‘g‘ridan-to‘g‘ri sizga tushadi.', 'Yangi mahsulot, yangi rasm yoki video avval tekshiriladi, keyin xaridorlarga ko‘rinadi.', 'PIN va SMS kodni hech kimga aytmang. TG-Bozor ularni hech qachon so‘ramaydi.'],
      allCats: 'Barcha kategoriyalar', rulesMenu: 'Platforma qoidalari', rulesLink: 'Platforma qoidalari', rulesT: 'Qoidalar va e’lonlarni o‘chirish',
      rulesL: ['TG-Bozor bepul. Tovar uchun pulni biz qabul qilmaymiz: sotuvchiga to‘g‘ridan-to‘g‘ri to‘laysiz (kartaga o‘tkazma yoki olganda).', 'Ba’zi do‘konlarni ochiq Telegram guruhlaridagi ommaviy e’lonlar asosida o‘zimiz yaratganmiz. Unda «Telegram guruhidan olingan» deb yozilgan.', 'E’lon muallifi bunday do‘konni o‘ziga olishi yoki olib tashlashni so‘rashi mumkin: @savdex_admin ga yozing.', 'Murojaatdan keyin 24 soat ichida kartochka va aloqa raqamini o‘chiramiz va qayta joylamaymiz.', 'Biz sotuvchi emasmiz va tovarni kafolatlamaymiz. Tovar va tavsif uchun sotuvchi javob beradi. Tovarni olishda tekshiring.', 'Taqiqlangan: qurol va o‘q-dorilar, giyohvand moddalar, alkogol, tamaki va vayplar, dori-darmonlar, yovvoyi va Qizil kitobdagi hayvonlar, soxta tovarlar, hujjatlar, o‘g‘irlangan buyumlar.', 'Shikoyat: «Shikoyat qilish» tugmasi yoki @savdex_admin. 24 soat ichida javob beramiz.', 'Faqat muallif e’londa o‘zi ko‘rsatgan ma’lumotni joylaymiz, raqamdan reklama yuborish uchun foydalanmaymiz.', 'Aloqa: @savdex_admin'],
      chatWrite: '💬 Sotuvchiga yozish', chatExtTg: 'Telegram’da yozish ↗', chatExtNote: 'Sotuvchi hali TG-Bozorga ulanmagan — savol uning Telegram’ida ochiladi',
      askHIn: 'Savolni bosing — u maydonga tushadi, «Yuborish»ni bosing', chats: 'Xabarlar', chatsBuy: 'Xarid qilaman', chatsSell: 'Sotaman',
      chatRoleB: 'Xaridor', chatRoleS: 'Do‘kon', chatIn: 'Xabar yozing…', chatSend: 'Yuborish',
      chatEmpty: 'Sotuvchiga savol bering — javob kelganda bot xabar beradi', chatEmptyNoBot: 'Sotuvchiga savol bering. U TG-Bozorni ochganda ko‘radi', chatNoBotHint: 'Bildirishnoma kelmaydi. Javobni pastdagi «Xabarlar» bo‘limida ko‘ring', chatNoBotHintS: 'Xaridor javobni TG-Bozorni ochganda ko‘radi — bildirishnoma kelmaydi', chatQ1: 'Assalomu alaykum! Bu hali bormi?',
      chatQ2: 'Narxi oxirgimi?', chatQ3: 'Yetkazib berasizmi?', chatNoneB: 'Hali yozishmalar yo‘q. Mahsulot sahifasida 💬 tugmasini bosing', chatNoneS: 'Xaridorlar yozganda xabarlar shu yerda chiqadi',
      chatSending: 'Yuborilmoqda…', chatFailed: 'Yuborilmadi', chatRetry: 'Qayta yuborish', chatRead: 'O‘qildi',
      chatNew: 'Yangi xabarlar', chatEarlier: 'Avvalgilarini ko‘rsatish', chatLoadErr: 'Aloqa yo‘q', chatTry: 'Qayta urinish',
      chatNotFound: 'Yozishma topilmadi', chatToList: 'Xabarlarga', chatOffline: 'Internet yo‘q — aloqa tiklanganda xabar yuboriladi', chatBlock: 'Bloklash',
      chatUnblock: 'Blokdan chiqarish', chatYouBlocked: 'Siz bu suhbatdoshni blokladingiz', chatBlocked: 'Yozishma mavjud emas', chatShopClosed: 'Do‘kon yopilgan — yozishma faqat o‘qish uchun',
      chatSilent: 'Sotuvchi hali javob bermadi. Unga to‘g‘ridan-to‘g‘ri yozishingiz mumkin', chatSilentNo: 'Sotuvchi hali javob bermadi', chatSaved: 'Xabar saqlandi. Tez javob kerak bo‘lsa — to‘g‘ridan-to‘g‘ri yozing', chatReport: 'Shikoyat qilish', chatReported: 'Shikoyat yuborildi', chatReportWhy: 'Nima bo‘lganini qisqa yozing',
      chatHide: 'O‘zimda o‘chirish', chatGone: 'Mahsulot endi sotilmayapti', goneT: 'E’lon olib tashlangan yoki mavjud emas', usdNote: 'Sotuvchi narxni y.e.da ko‘rsatgan, so‘mdagi summa taxminiy', zoomOpen: 'Rasmni kattalashtirish', zoomClose: 'Yopish', zoomT: 'Rasm', chatWarnPay: '⚠️ TG-Bozor pul qabul qilmaydi va qaytarmaydi. Faqat qabul qilingan buyurtma bo‘yicha («Mening buyurtmalarim») yoki olganda to‘lang', chatWarnLink: '⚠️ Xabarda havola bor. Notanish saytlarda karta ma’lumoti va SMS-kodni kiritmang',
      chatOff: 'Chat vaqtincha o‘chirilgan', chatSelf: 'Bu sizning do‘koningiz', chatLimit: 'Juda tez. Birozdan keyin yozing', chatBanned: 'Sizga yozish cheklangan. @savdex_admin ga yozing',
      chatOffSaved: 'Xabar hali sotuvchiga yetib bormadi', chatOffPass: 'Telegramda yuboring — javob shu yerga keladi', chatOffSend: 'Sotuvchi hali bozorga kirmagan. Xabar yozing, keyin uni sotuvchiga Telegramda yuboring — u shu yerda javob beradi', chatOffRow: 'Sotuvchi hali ko‘rmadi',

      claimQ: 'Bu sizning «{name}» do‘koningizmi?', claimLead: 'Xabarni o‘qish va javob berish uchun raqamingizni tasdiqlang', claimBtn: 'Raqamni tasdiqlash', claimWait: 'Tekshirilmoqda…', claimNote: 'Raqam faqat do‘kon sizniki ekanini tekshirish uchun kerak',
      claimNo: 'Raqam e’londagi raqamga mos kelmadi. Do‘kon sizniki bo‘lsa, @savdex_admin ga yozing', claimAdmin: 'Administrator do‘konni o‘ziga ololmaydi', claimHas: 'Sizda allaqachon do‘kon bor. @savdex_admin ga yozing', claimBad: 'Raqamni tekshirib bo‘lmadi. Yana bir marta urinib ko‘ring', claimCancel: 'Raqamsiz tasdiqlab bo‘lmaydi. Tugmani bosib, raqamni ulashing', claimLimit: 'Urinishlar ko‘p bo‘ldi. Bir soatdan keyin qayta urinib ko‘ring', claimOld: 'Telegram ilovasini yangilang va qayta urinib ko‘ring', claimDone: 'Tasdiqlandi, do‘kon endi sizniki',
      chatReopen: 'Ilovani qayta oching', chatTooLong: 'Xabar 1000 belgidan oshmasin', chatWriteN: 'Sotuvchiga yozish, {n} ta yangi', chatsBuyN: 'Xarid qilaman: {n} · Sotaman: {m}',
      chatOrder: 'Buyurtma №{n} · {st}', chatOrderNo: 'Buyurtma №{n}', chatFull: 'Chat vaqtincha yangi xabar qabul qilmayapti. Sotuvchiga to‘g‘ridan-to‘g‘ri yozing', chatCancel: 'Bekor qilish',
      chatMenu: 'Menyu', chatBack: 'Orqaga', badName: 'Do‘kon nomida havola, @nom va «Admin», «Support» kabi so‘zlar bo‘lmasin', chatGeo: 'Joylashuvni yuborish',
      geoMine: 'Hozirgi joylashuvim', geoPaste: 'Havola yoki koordinatalarni qo‘yish', geoPasteHint: 'Xaritada nuqtani bosib turing va koordinatalarni nusxalang, masalan «41.31108, 69.27974». Yandex yoki Google Xaritaning to‘liq havolasi ham bo‘ladi', geoNext: 'Davom etish',
      geoWait: 'Joylashuv aniqlanmoqda…', geoConfirm: 'Bu nuqtani suhbatdoshga yuborasizmi?', geoLabel: 'Izoh: mo‘ljal, kirish (ixtiyoriy)', geoApprox: 'Taxminan (~100 m)',
      geoCheck: 'Xaritada tekshirish ↗', geoTitle: 'Joylashuv', geoOpen: 'Xaritada ochish ↗', geoGoogle: 'Google Maps ↗',
      geoShow: '📍 Xaritada ko‘rsatish', geoDenied: 'Joylashuvga ruxsat berilmagan. Sozlamalarda yoqing yoki havolani qo‘ying', geoSettings: 'Sozlamalarni ochish', geoNoDev: 'Joylashuvni aniqlab bo‘lmadi — havola yoki koordinatalarni qo‘ying',
      geoLowAcc: 'Aniqlik past (~{m} m) — nuqtani xaritada tekshiring', geoBad: 'Koordinatalarni tanib bo‘lmadi', geoShort: 'Qisqa havola to‘g‘ri kelmaydi. Xaritada nuqtani bosib turing, koordinatalarni nusxalab, shu yerga qo‘ying', geoOut: 'Nuqta O‘zbekistondan tashqarida',
      geoSwap: 'Kenglik va uzunlik almashib qolganga o‘xshaydi — tuzatdik, tekshiring', geoShopT: '📍 Do‘kon joylashuvi (ixtiyoriy)', geoHere: 'Shu yerda aniqlash', geoHereHint: 'Do‘konda turganingizda bosing',
      geoAddr: 'Manzil yoki mo‘ljal', geoClear: 'Nuqtani olib tashlash', geoShopNote: 'Nuqtani barcha xaridorlar ko‘radi. Uy manzilini ko‘rsatmoqchi bo‘lmasangiz, qo‘ymang', geoAddrBad: 'Manzilda havola bo‘lmasin, 120 belgigacha',
      partNote: 'Katalog to‘liq yuklanmadi', fullErr: 'Tavsif va rasmlar to‘liq yuklanmadi',
      admRep: 'Yozishmalarga shikoyatlar', admView: 'Yozishmani ko‘rish', admHide: 'Yozishmani yig‘ish', admDone: 'Shikoyatni yopish', admDoneOk: 'Shikoyat yopildi', admNoWhy: 'sabab yozilmagan', admEmpty: 'Xabarlar yo‘q', admLog: 'Yozishmaning har bir ochilishi jurnalga yoziladi.',
      admBanB: 'Xaridorga chatni taqiqlash', admBanS: 'Do‘konga chatni taqiqlash', admUnbB: 'Xaridorga chatni qaytarish', admUnbS: 'Do‘konga chatni qaytarish', admBanQ: 'Chatni taqiqlaysizmi? Bu odam hech kimga yoza olmaydi.', admBanOk: 'Chat taqiqlandi', admUnbOk: 'Chat yana ochiq', admNoOwner: 'Do‘kon egasi hali kirmagan — taqiqlaydigan odam yo‘q',
      admNames: 'Do‘konlarning yangi nomlari', admNamesH: 'Rad etsangiz, butun do‘kon katalogdan olinadi.', admRejQ: 'Do‘kon va uning barcha mahsulotlari katalogdan olinadi. Sotuvchi uchun sababini yozing:', admRejNo: 'Avval sababini yozing',
      filters: 'Filtrlar', seen: 'Ko‘rilgan', revN: 'ta sharh',
      greet: 'Assalomu alaykum!', greetQ: 'Bugun nima xarid qilamiz?', bNew: 'YANGI', bGo1: 'Xarid qilish', bGo2: 'Do‘kon ochish', bGo3: 'Havolani olish',
      catOther: 'Boshqa', rules: 'Taqiqlangan: qurol, dori-darmon (retsept bo‘yicha), alkogol va tamaki, qalbaki mahsulotlar, kattalar uchun mahsulotlar.'
    },
    ru: {
      trAuto: 'Переведено автоматически', trOrig: 'Показать оригинал', trShow: 'Показать перевод',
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
      contact: 'Контакт: @username или телефон', offer: 'Согласен с правилами: нет запрещённых товаров, данные верны', send: 'Отправить', save: 'Сохранить',
      pendingShop: 'Магазин на проверке. Товары можно добавлять уже сейчас: каждый тоже проходит проверку.',
      addProduct: 'Добавить товар', editProduct: 'Изменить товар', pTitleUz: 'Название (узбекский)', pTitleRu: 'Название (русский)', price: 'Цена, сум', oldPrice: 'Старая цена (скидка)', qty: 'Количество', variants: 'Варианты (через запятую: S, M, L)',
      photos: 'Фото (до 6)', addPhoto: '+ Фото', descr: 'Описание', icon: 'Если нет фото — значок',
      myProducts: 'Мои товары', incoming: 'Входящие заказы', views: 'просмотров', revenue: 'выручка', shopLink: 'Ссылка на магазин (для Instagram и канала)', copy: 'Копировать', share: 'Поделиться', buyHint: 'Как купить: выберите товар → напишите продавцу', shareBz: 'Поделиться', shareAd: 'Поделиться объявлением', shSent: 'Отправлено', moreMain: 'Больше объявлений в основном TG-Bozor', moreMainS: 'Все магазины и товары в одном месте',
      accept: 'Принять', decline: 'Отклонить', ship: 'Отправлен', finish: 'Выполнен', approve: 'Одобрить', reject: 'Отклонить', edit: 'Изменить', hide: 'Скрыть', show: 'Показать', del: 'Удалить', confirmDel: 'Удалить товар?',
      managedT: 'Магазины, которые ведём мы', managedHint: 'Продавец ещё не заходил. Отправьте ему приглашение: откроет ссылку — магазин станет его.', invite: 'Приглашение', joinedT: 'Ваш магазин готов!', joinedS: 'Товары мы уже добавили. Проверьте цены и остаток, в ⚙️ укажите доставку и карту.', eClaim: 'Ссылка устарела или у магазина уже есть хозяин', eHas: 'У вас уже есть магазин. Напишите нам, чтобы добавить второй', eAdm: 'Эта ссылка — для продавца',
      queueShops: 'Магазины на проверке', queueProducts: 'Товары на проверке', queueEmpty: 'Очередь пуста', allOrders: 'Последние заказы', reason: 'Причина (необязательно)',
      fSale: 'Со скидкой', fVideo: 'С видео', fPrice: 'Цена', fFrom: 'от', fTo: 'до', fReset: 'Сбросить', fP: ['до 100 000', '100–300 тыс.', '300 тыс. – 1 млн', 'от 1 млн'], fEmpty: 'Таких товаров пока нет',
      askT: 'Спросить продавца', askH: 'Нажмите на вопрос: откроется чат с продавцом, текст уже готов. Отправляете вы сами.', askHi: 'Здравствуйте! Вопрос по товару на TG-Bozor:', askOk: 'Вопрос скопирован. Если в чате пусто, вставьте его',
      ask: { stock: 'Есть в наличии?', size: 'Какие размеры есть?', color: 'Какие цвета есть?', deliv: 'Есть доставка?', delivC: 'Доставка есть? Мой город: {c}', photo: 'Можно ещё фото или видео?', last: 'Какая последняя цена?', warr: 'Есть гарантия?', fresh: 'Какой срок годности?' },
      negot: 'Цена договорная', noContact: 'Продавец не указал контакт',
      jobT: 'Вакансии', jobLead: 'Работа от работодателей', jobEmpty: 'Вакансий пока нет. Ищете сотрудника? Добавьте вакансию — это бесплатно', jobAdd: 'Добавить вакансию', jobOrder: 'Откликнуться', jobHi: 'Здравствуйте! Хочу откликнуться на вакансию на TG-Bozor:', askHiJ: 'Здравствуйте! Вопрос по вакансии на TG-Bozor:',
      jobHint: 'Это вакансия: количество не нужно. Зарплата показывается как «от», если поставить 0 — «Договорная». Кандидат пишет вам напрямую.', jobPrice: 'Зарплата от, сум', jobVars: 'Виды работы (через запятую)',
      askJ: { sched: 'Какой график работы?', pay: 'Какая зарплата?', exp: 'Нужен ли опыт?', where: 'Где находится работа?', start: 'Когда можно выйти?' },
      svcT: 'Услуги', svcLead: 'Мастера, ремонт, пошив', svcAll: 'Все', svcEmpty: 'Услуг пока нет. Добавьте свою первой — это бесплатно', svcAdd: 'Добавить услугу', svcFrom: 'от', svcMore: 'Подробнее', svcOrder: 'Заказать услугу', svcHi: 'Здравствуйте! Хочу заказать услугу на TG-Bozor:', askHiS: 'Здравствуйте! Вопрос по услуге на TG-Bozor:',
      svcHint: 'Это услуга: количество не нужно, цена показывается как «от», если поставить 0 — «Договорная». Клиент пишет вам напрямую, корзина не используется.', svcVars: 'Виды услуги (через запятую)', svcPrice: 'Цена от, сум',
      askS: { when: 'Когда сможете приехать?', visit: 'Выезжаете на дом?', cost: 'Сколько будет стоить моя работа?', guar: 'Даёте гарантию на работу?', works: 'Можно примеры ваших работ?' },
      sum: 'сум', nothing: 'Ничего не найдено', sPop: 'Популярные', sCheap: 'Дешевле', sExp: 'Дороже', sNew: 'Новые', products: 'товаров', seeAll: 'Все', more: 'Показать ещё', shown: 'Показано {n} из {m}',
      banner1: 'Покупки, не выходя из Telegram', banner1s: 'Магазины и товары в одном месте', banner2: 'Откройте магазин за 5 минут', banner2s: 'Бесплатно. Без комиссии.', banner3: 'Для продавцов', banner3s: 'Своя ссылка-витрина для Instagram и канала',
      stockLeft: '«{p}»: осталось только {n} шт.', stockOut: '«{p}» закончился', stockShort: '«{p}»: столько нет в наличии. Уменьшите количество.', stockHave: 'В наличии {n} шт., в корзине {m} шт. Уменьшите количество.', fixQty: 'Уменьшите количество',
      wantL: 'Сообщать о новых заявках', wantH: 'Бот напишет, если покупатель оставил заявку в вашем разделе: не больше 3 в день, ночью не пишет. Настройка одна для всех базаров.', wantT: 'Сообщения о заявках', wantOff: 'Сообщения о новых заявках отключены', wantOn: 'Сообщения о новых заявках включены', wantErr: 'Настройка не сохранилась. Проверьте интернет и повторите.',
      copied: 'Ссылка скопирована', copiedMsg: 'Сообщение скопировано. Если в чате пусто, вставьте его', msgSeller: 'Написать продавцу', wrMaster: 'Написать мастеру', wrJob: 'Написать работодателю', cartOff: 'Заказ через корзину пока недоступен. Напишите продавцу', aTg: 'Написать в Telegram', aWa: 'Написать в WhatsApp', aIg: 'Написать в Instagram', aCall: 'Позвонить', aRow: 'Связаться', buyerHi: 'Здравствуйте! Пишу по вашему заказу на TG-Bozor: №', shopHi: 'Здравствуйте! Пишу по вашему магазину на TG-Bozor:', ordHi: 'Здравствуйте! Пишу по моему заказу на TG-Bozor:', msgTg: 'Написать в Telegram', okGuest: 'Заказ отправлен продавцу. Чтобы ответили быстрее, напишите продавцу:', guestNote: 'Статус заказа виден здесь. Список хранится только в этом браузере.', rate: 'Оцените', thanks: 'Спасибо! Оценка принята', reviewQ: 'Отзыв (необязательно):', reviewsT: 'Отзывы', noReviews: 'Отзывов пока нет', webOrder: 'с сайта', hello: 'Здравствуйте! Заказ через TG-Bozor', fromSite: 'Имя', postBtn: '📋 Текст для групп', postCopied: 'Текст объявления скопирован — вставьте в группу', pasteLbl: 'Вставьте ваше объявление из Telegram — поля заполнятся сами', pasteBtn: '✨ Заполнить', pasted: 'Заполнено, проверьте', dupBtn: '📄 Копия', allCities: 'Все города', similar: 'Похожие товары', order: 'Заказ', added: 'Добавлено в корзину', welcome: 'Привет', guest: 'Гость', youPhone: 'Телефон увидит только продавец и только после принятия заказа.',
      openShop: 'Посмотреть магазин', addFirst: 'Товаров пока нет — добавьте первый', empty: 'Товаров пока нет', emptyS: 'Станьте первым продавцом — открыть магазин бесплатно!',
      openTg: 'Для этого откройте приложение в Telegram', openTgBtn: 'Открыть в Telegram', loading: 'Загрузка…', loadFail: 'Не удалось загрузить', loadFailS: 'Проверьте интернет и попробуйте ещё раз', retry: 'Повторить', staleNote: 'Показаны сохранённые данные', noStock: 'нет в наличии', rmItem: 'Убрать', allShops: 'Все магазины', shopsN: 'Магазинов: {n}', err: 'Ошибка. Попробуйте ещё раз.', saved: 'Сохранено',
      gone: 'Часть товаров закончилась или снята с продажи — корзина обновлена', uploading: 'Загружаю фото…', videoL: 'Видео (до 30 секунд)', addVideo: '+ Видео', vLinkL: 'Или ссылка на видео (Instagram, YouTube, Telegram, TikTok)', vPrep: 'Готовлю', vUp: 'Загружаю', vWait: 'Видео ещё загружается, подождите немного', vOk: 'Видео добавлено', vCut: 'Видео добавлено: взяты первые 30 секунд', vBad: 'Это видео не открылось. Выберите другое или вставьте ссылку', vBig: 'Видео слишком большое. Выберите короче или вставьте ссылку', vFull: 'Место для видео закончилось. Вставьте ссылку', badLink: 'Нужна ссылка из Instagram, YouTube, Telegram или TikTok', vKeep: 'Не закрывайте экран, пока видео готовится', watch: 'Смотреть видео', buyer: 'Покупатель', newShopSent: 'Магазин отправлен на проверку', report: 'Пожаловаться', reported: 'Жалоба отправлена', reasonQ: 'Что не так?',
      youPhoneG: 'Телефон увидит только продавец.',
      dSec: 'Цена доставки', dHint: 'Укажите город и цену (0 — бесплатно). Если ничего не добавить, покупатель увидит «по договорённости с продавцом».', dAdd: '＋ Добавить город', dOther: 'Другие города', dPrice: 'Цена, сум', dFree: 'Бесплатная доставка от суммы (необязательно)', dPick: 'Есть самовывоз', dNoPrice: 'Укажите цену доставки (0 — бесплатно)',
      free: 'бесплатно', freeFrom: 'бесплатно при заказе от %', noDeliv: 'в этот город не доставляет', noDelivT: 'Магазин не доставляет в этот город. Выберите другой город или самовывоз', noPick: 'самовывоза нет', noPickT: 'У этого магазина нет самовывоза. Выберите доставку', cityBuy: 'В какой город?', cityPick: 'Выберите город', dAtCheckout: 'посчитаем при оформлении', plusDel: '+ доставка по договорённости', dTerms: 'Доставка и оплата',
      cardSec: 'Карта для оплаты (необязательно)', cardNum: 'Номер карты (16 цифр)', cardName: 'Владелец карты (имя как на карте)', cardHint: 'Номер карты увидит только покупатель, чей заказ вы приняли. Деньги приходят сразу вам. Никому не сообщайте PIN и код из СМС.', badCard: 'В номере карты должно быть 16 цифр', badCardName: 'Укажите имя владельца карты',
      payNoteCard: 'Наличными при получении или переводом на карту продавца. Номер карты появится в «Профиль → Мои заказы», когда продавец примет заказ.', canCard: 'можно перевести на карту', payTo: 'Перевод на карту', payWarn: 'Деньги идут сразу продавцу, TG-Bozor денег не принимает. Перед переводом проверьте имя получателя.', payAsk: 'Сначала уточните у продавца цену доставки.', sendRc: '📎 Отправить фото чека', againRc: 'Отправить чек ещё раз', rcSent: 'Чек отправлен, продавец проверяет', rcOk: 'Оплата подтверждена', rcUp: 'Отправляю чек…', rcCheck: 'Посмотреть чек', rcWarn: 'Сначала проверьте поступление в приложении банка: чек можно подделать.', rcYes: 'Деньги пришли', rcNo: 'Денег нет', rcNoQ: 'Деньги не пришли? Попросим покупателя отправить чек ещё раз.', payCancel: 'Если вы уже перевели деньги, напишите продавцу о возврате.', cardCopied: 'Номер карты скопирован', stateErr: 'Статус заказа изменился. Обновите страницу', badImg: 'Фото не открылось. Выберите другое',
      rePend: 'Фото или видео изменились: товар снова на проверке', reHint: 'Если поставить новое фото или видео, товар снова пройдёт проверку и на это время скроется. Цену и количество можно менять в любой момент.', reBadge: '🔁 Изменён, в продаже',
      help: 'Инструкция для продавцов', helpLead: 'От открытия магазина до первой продажи — 6 шагов.', helpShare: 'Поделиться инструкцией', helpRules: 'Важно знать',
      helpS: [['Откройте магазин', '«Профиль» → «Стать продавцом». Напишите название, город, категорию и контакт: @username или телефон. Магазин проверяется, обычно до 24 часов.'], ['Настройте доставку и карту', '«Мой магазин» → ⚙️. Добавьте города и цены — покупатель сразу увидит общую сумму. По желанию укажите номер карты.'], ['Добавьте товар', 'Нажмите «Добавить товар». Загрузите фото, видео до 30 секунд, название и цену. Если есть готовое объявление, вставьте его текст — поля заполнятся сами.'], ['Разместите ссылку', 'Поставьте ссылку на магазин в профиль Instagram и в свой канал. Кнопка «Текст для групп» внутри товара даёт готовое объявление.'], ['Примите заказ', 'Заказ появится в «Мой магазин». Нажмите «Принять» и напишите покупателю. Когда отправили — «Отправлен», когда вручили — «Выполнен».'], ['Проверьте оплату', 'Если покупатель прислал чек, сначала посмотрите поступление в приложении банка, потом нажмите «Деньги пришли». Одному фото чека не верьте.']],
      helpR: ['Открыть магазин бесплатно, комиссии нет. Деньги приходят сразу вам.', 'Новый товар, новое фото или видео сначала проверяются, потом их видят покупатели.', 'Никому не сообщайте PIN и код из СМС. TG-Bozor никогда их не спрашивает.'],
      allCats: 'Все категории', rulesMenu: 'Правила площадки', rulesLink: 'Правила площадки', rulesT: 'Правила и удаление объявлений',
      rulesL: ['TG-Bozor бесплатна. За товар мы деньги не принимаем: платите продавцу напрямую (переводом на карту или при получении).', 'Часть магазинов создана нами по публичным объявлениям из открытых Telegram-групп. Там написано: «Взято из Telegram-группы».', 'Автор может забрать такой магазин или попросить убрать его: напишите @savdex_admin.', 'Мы удалим карточку и контакт в течение 24 часов после обращения и не опубликуем их повторно.', 'Мы не продавец и не гарантируем товар. За описание и товар отвечает продавец. Проверяйте товар при получении.', 'Запрещены: оружие и боеприпасы, наркотики, алкоголь, табак и вейпы, лекарства, дикие и краснокнижные животные, подделки, документы, краденое.', 'Пожаловаться: кнопка «Пожаловаться» или @savdex_admin. Ответим в течение 24 часов.', 'Мы публикуем только то, что автор сам указал в объявлении, и не используем телефон для рассылок.', 'Связь: @savdex_admin'],
      chatWrite: '💬 Написать продавцу', chatExtTg: 'Написать в Telegram ↗', chatExtNote: 'Продавец ещё не подключён к TG-Bozor — вопрос откроется в его Telegram',
      askHIn: 'Нажмите на вопрос — он появится в поле, нажмите «Отправить»', chats: 'Сообщения', chatsBuy: 'Покупаю', chatsSell: 'Продаю',
      chatRoleB: 'Покупатель', chatRoleS: 'Магазин', chatIn: 'Напишите сообщение…', chatSend: 'Отправить',
      chatEmpty: 'Задайте вопрос продавцу — когда он ответит, бот пришлёт уведомление', chatEmptyNoBot: 'Задайте вопрос продавцу. Он увидит его, когда откроет TG-Bozor', chatNoBotHint: 'Уведомления не придут. Ответ смотрите во вкладке «Сообщения» внизу', chatNoBotHintS: 'Покупатель увидит ответ, когда откроет TG-Bozor — уведомление не придёт', chatQ1: 'Здравствуйте! Ещё в наличии?',
      chatQ2: 'Цена окончательная?', chatQ3: 'Есть доставка?', chatNoneB: 'Переписок пока нет. Нажмите 💬 на странице товара', chatNoneS: 'Здесь появятся сообщения покупателей',
      chatSending: 'Отправляется…', chatFailed: 'Не отправлено', chatRetry: 'Повторить', chatRead: 'Прочитано',
      chatNew: 'Новые сообщения', chatEarlier: 'Показать раньше', chatLoadErr: 'Нет связи', chatTry: 'Повторить',
      chatNotFound: 'Переписка не найдена', chatToList: 'К сообщениям', chatOffline: 'Нет интернета — сообщение уйдёт, когда появится связь', chatBlock: 'Заблокировать',
      chatUnblock: 'Разблокировать', chatYouBlocked: 'Вы заблокировали собеседника', chatBlocked: 'Переписка недоступна', chatShopClosed: 'Магазин закрыт — переписка только для чтения',
      chatSilent: 'Продавец пока не ответил. Можно написать ему напрямую', chatSilentNo: 'Продавец пока не ответил', chatSaved: 'Сообщение сохранено. Нужен быстрый ответ — напишите напрямую', chatReport: 'Пожаловаться', chatReported: 'Жалоба отправлена', chatReportWhy: 'Напишите коротко, что случилось',
      chatHide: 'Удалить у себя', chatGone: 'Товар больше не продаётся', goneT: 'Объявление снято или недоступно', usdNote: 'Продавец указал цену в у.е., сумма примерная', zoomOpen: 'Увеличить фото', zoomClose: 'Закрыть', zoomT: 'Фото', chatWarnPay: '⚠️ TG-Bozor не принимает деньги и не возвращает их. Платите только по принятому заказу («Мои заказы») или при получении', chatWarnLink: '⚠️ В сообщении ссылка. Не вводите данные карты и коды из SMS на незнакомых сайтах',
      chatOffSaved: 'Продавец ещё не получил сообщение', chatOffPass: 'Перешлите в Telegram — ответ придёт сюда', chatOffSend: 'Продавец ещё не подключён. Напишите сообщение, потом отправьте его продавцу в Telegram — он ответит здесь', chatOffRow: 'Продавец ещё не видел',

      claimQ: 'Это ваш магазин «{name}»?', claimLead: 'Подтвердите номер, чтобы прочитать сообщение и ответить', claimBtn: 'Подтвердить номер', claimWait: 'Проверяем…', claimNote: 'Номер нужен только для проверки, что магазин ваш',
      claimNo: 'Номер не совпал с номером в объявлении. Если магазин ваш, напишите @savdex_admin', claimAdmin: 'Администратор не может забрать магазин', claimHas: 'У вас уже есть магазин. Напишите @savdex_admin', claimBad: 'Не получилось проверить номер. Попробуйте ещё раз', claimCancel: 'Без номера подтвердить нельзя. Нажмите кнопку и поделитесь номером', claimLimit: 'Слишком много попыток. Попробуйте через час', claimOld: 'Обновите Telegram и попробуйте ещё раз', claimDone: 'Подтверждено, магазин теперь ваш',
      chatOff: 'Чат временно отключён', chatSelf: 'Это ваш магазин', chatLimit: 'Слишком часто. Попробуйте чуть позже', chatBanned: 'Вам ограничена переписка. Напишите @savdex_admin',
      chatReopen: 'Откройте приложение заново', chatTooLong: 'Сообщение не длиннее 1000 символов', chatWriteN: 'Написать продавцу, {n} новых', chatsBuyN: 'Покупаю: {n} · Продаю: {m}',
      chatOrder: 'Заказ №{n} · {st}', chatOrderNo: 'Заказ №{n}', chatFull: 'Чат временно не принимает новые сообщения. Напишите продавцу напрямую', chatCancel: 'Отмена',
      chatMenu: 'Меню', chatBack: 'Назад', badName: 'В названии магазина не должно быть ссылок, @имён и слов вроде «Admin», «Support»', chatGeo: 'Отправить геопозицию',
      geoMine: 'Моё текущее местоположение', geoPaste: 'Вставить ссылку или координаты', geoPasteHint: 'Нажмите и удерживайте точку на карте и скопируйте координаты, например «41.31108, 69.27974». Подойдёт и полная ссылка из Яндекс или Google Карт', geoNext: 'Далее',
      geoWait: 'Определяем местоположение…', geoConfirm: 'Отправить эту точку собеседнику?', geoLabel: 'Подпись: ориентир, подъезд (необязательно)', geoApprox: 'Примерно (~100 м)',
      geoCheck: 'Проверить на карте ↗', geoTitle: 'Геопозиция', geoOpen: 'Открыть на карте ↗', geoGoogle: 'Google Maps ↗',
      geoShow: '📍 Показать на карте', geoDenied: 'Доступ к геопозиции не разрешён. Включите в настройках или вставьте ссылку', geoSettings: 'Открыть настройки', geoNoDev: 'Не удалось определить местоположение — вставьте ссылку или координаты',
      geoLowAcc: 'Точность низкая (~{m} м) — проверьте точку на карте', geoBad: 'Не удалось распознать координаты', geoShort: 'Короткая ссылка не подходит. Нажмите и удерживайте точку на карте, скопируйте координаты и вставьте сюда', geoOut: 'Точка за пределами Узбекистана',
      geoSwap: 'Похоже, широта и долгота перепутаны — исправили, проверьте', geoShopT: '📍 Местоположение магазина (необязательно)', geoHere: 'Определить здесь', geoHereHint: 'Нажимайте, находясь в магазине',
      geoAddr: 'Адрес или ориентир', geoClear: 'Убрать точку', geoShopNote: 'Точку увидят все покупатели. Не ставьте домашний адрес, если не хотите его показывать', geoAddrBad: 'Адрес без ссылок, до 120 символов',
      partNote: 'Каталог загрузился не полностью', fullErr: 'Описание и фото загрузились не полностью',
      admRep: 'Жалобы на переписку', admView: 'Посмотреть переписку', admHide: 'Свернуть переписку', admDone: 'Закрыть жалобу', admDoneOk: 'Жалоба закрыта', admNoWhy: 'причина не указана', admEmpty: 'Сообщений нет', admLog: 'Каждое открытие переписки записывается в журнал.',
      admBanB: 'Запретить чат покупателю', admBanS: 'Запретить чат магазину', admUnbB: 'Вернуть чат покупателю', admUnbS: 'Вернуть чат магазину', admBanQ: 'Запретить чат? Этот человек не сможет писать никому.', admBanOk: 'Чат запрещён', admUnbOk: 'Чат снова открыт', admNoOwner: 'Продавец ещё не заходил — запрещать некому',
      admNames: 'Новые названия магазинов', admNamesH: 'Если отклонить, весь магазин пропадёт из каталога.', admRejQ: 'Магазин и все его товары пропадут из каталога. Напишите причину для продавца:', admRejNo: 'Сначала напишите причину',
      filters: 'Фильтры', seen: 'Просмотрено', revN: 'отзывов',
      greet: 'Здравствуйте!', greetQ: 'Что купим сегодня?', bNew: 'НОВОЕ', bGo1: 'За покупками', bGo2: 'Открыть магазин', bGo3: 'Получить ссылку',
      catOther: 'Другое', rules: 'Запрещено: оружие, лекарства по рецепту, алкоголь и табак, подделки, товары для взрослых.'
    }
  };

  // продавец: цена, черновики, первый экран формы, подтверждение магазина
  Object.assign(T.uz, {
    priceAsk: 'Narxni so‘mda yozing, masalan 3 500 000', priceUsd: 'Narx dollarda. So‘mda yozing', offSale: 'Sotuvdan olindi. Xaridorlar uni ko‘rmaydi',
    choose: 'Tanlang…', wCity: 'Shaharni tanlang', wCat: 'Kategoriyani tanlang', bzNav: 'Boshqa bozorlar',
    adminSc: 'To‘ldirishga vaqt yo‘qmi? Rasm va narxlarni Telegramda @savdex_admin ga yuboring, do‘koningizni siz uchun yig‘ib beramiz', adminScBtn: '@savdex_admin ga yozish',
    drNote: 'Avval yozganlaringiz qaytarildi', drClear: 'Tozalash', fMore: 'Qo‘shimcha', titleL: 'Nomi', wTitle: 'Nomini yozing', wPrice: 'Narxni yozing', wShop: 'Do‘kon nomini yozing', wOffer: 'Qoidalarga rozilik belgisini qo‘ying', wContact: 'Aloqa uchun telefon yoki @username yozing',
    newShopSent: 'Tekshiruvga yuborildi. Tasdiqlangach bot sizga yozadi', botWill: 'Botga sizga yozishga ruxsat bering: tasdiqlangach xabar beradi.', asBuyer: 'Xaridor ko‘zi bilan ko‘rish', chg: 'O‘zgartirish', offBtn: 'Sotuvdan olish', prevNote: 'Buni hozircha faqat siz ko‘rasiz', shopNamePh: 'Do‘koningiz nomi',
    claimFree: 'Bu bepul', claimAdded: 'Do‘koningizni ochiq Telegram guruhi yoki kanalidan olib qo‘shdik', claimAddedUs: 'Do‘koningizni bazarga biz qo‘shdik', claimWhy: 'Raqam faqat do‘kon sizniki ekanini tekshirish uchun so‘raladi', claimNoSms: 'SMS-kod ham, karta ham kerak emas', claimAdm: '@savdex_admin’ga yozish',
    saveBack: 'Saqlash va sotuvga qaytarish', backOn: 'Saqlandi. E’lon yana sotuvda', soldBtn: 'Sotildi', unsold: 'Sotuvga qaytarish', soldDone: 'Sotilgan deb belgilandi. Xaridorlar uni ko‘rmaydi', noStock: 'Tugagan', linkLater: 'Havola tekshiruvdan keyin ishlaydi', rejFix: 'Tuzating va «Saqlash»ni bosing: qayta tekshiramiz.', pendSent: 'Tekshiruvga yuborildi. Tekshirib bo‘lgach, bot sizga yozadi', netSave: 'Aloqa yo‘q. Yozganlaringiz yo‘qolmaydi: internet chiqqach, yana bosing', netPhoto: 'Rasm yuklanmadi: aloqa yo‘q. Uni yana qo‘shing', upWait: 'Biroz kuting, rasmlar hali yuklanmoqda', upN: 'Yuklanmoqda {i} / {n}', cBad: 'Telefon yoki @username yozing, masalan +998 90 123 45 67', myAd: 'Bu sizning e’loningizmi? Egallash yoki olib tashlash',
    claimTxtNo: 'Assalomu alaykum! {app}da «{name}» do‘konini tasdiqlay olmayapman: raqam mos kelmadi. Suhbat: {id}', claimTxtHas: 'Assalomu alaykum! {app}da menda allaqachon do‘kon bor, «{name}» do‘koni ham meniki. Suhbat: {id}'
  });
  Object.assign(T.ru, {
    priceAsk: 'Напишите цену в сумах, например 3 500 000', priceUsd: 'Это цена в долларах. Напишите цену в сумах', offSale: 'Снято с продажи. Покупатели его не видят',
    choose: 'Выберите…', wCity: 'Выберите город', wCat: 'Выберите категорию', bzNav: 'Другие базары',
    adminSc: 'Нет времени заполнять? Пришлите фото и цены в Telegram @savdex_admin, соберём магазин за вас', adminScBtn: 'Написать @savdex_admin',
    drNote: 'Вернули то, что вы уже заполнили', drClear: 'Очистить', fMore: 'Дополнительно', titleL: 'Название', wTitle: 'Напишите название', wPrice: 'Укажите цену', wShop: 'Напишите название магазина', wOffer: 'Отметьте согласие с правилами', wContact: 'Напишите контакт: телефон или @username',
    newShopSent: 'Отправлено на проверку. Когда одобрят, бот напишет вам', botWill: 'Разрешите боту писать вам: он сообщит об одобрении.', asBuyer: 'Посмотреть как покупатель', chg: 'Изменить', offBtn: 'Снять с продажи', prevNote: 'Пока это видите только вы', shopNamePh: 'Название вашего магазина',
    saveBack: 'Сохранить и вернуть в продажу', backOn: 'Сохранено. Объявление снова в продаже', soldBtn: 'Продано', unsold: 'Вернуть в продажу', soldDone: 'Отмечено: продано. Покупатели объявление не видят', noStock: 'Нет в наличии', linkLater: 'Ссылка заработает после проверки', rejFix: 'Исправьте и нажмите «Сохранить»: проверим ещё раз.', pendSent: 'Отправлено на проверку. Когда проверим, бот напишет вам', netSave: 'Нет связи. Заполненное не пропадёт: нажмите ещё раз, когда появится интернет', netPhoto: 'Фото не загрузилось: нет связи. Добавьте его ещё раз', upWait: 'Подождите, фото ещё загружаются', upN: 'Загружаю {i} из {n}', cBad: 'Напишите телефон или @username, например +998 90 123 45 67', myAd: 'Это ваше объявление? Забрать или убрать',
    claimFree: 'Это бесплатно', claimAdded: 'Мы добавили ваш магазин из открытой Telegram-группы или канала', claimAddedUs: 'Мы сами добавили ваш магазин на базар', claimWhy: 'Номер спрашиваем только, чтобы убедиться, что магазин ваш', claimNoSms: 'Ни SMS-код, ни карта не нужны', claimAdm: 'Написать @savdex_admin',
    claimTxtNo: 'Здравствуйте! Не получается подтвердить магазин «{name}» в {app}: номер не совпал. Диалог: {id}', claimTxtHas: 'Здравствуйте! У меня в {app} уже есть магазин, а «{name}» тоже мой. Диалог: {id}'
  });
  Object.assign(T.uz, { today: 'bugun', yesterday: 'kecha', fWeek: 'So‘nggi 7 kun' });
  Object.assign(T.ru, { today: 'сегодня', yesterday: 'вчера', fWeek: 'За неделю' });
  Object.assign(T.uz, { recentT: 'Yaqinda ko‘rilganlar', recentClear: 'Tozalash' });
  Object.assign(T.ru, { recentT: 'Недавно смотрели', recentClear: 'Очистить' });
  Object.assign(T.uz, { findQ: 'Topa olmadingizmi?', findBtn: 'Nima izlayotganingizni yozing', findText: 'Assalomu alaykum! {m}da topa olmadim. Izlayapman:' });
  Object.assign(T.ru, { findQ: 'Не нашли?', findBtn: 'Напишите, что ищете', findText: 'Здравствуйте! В {m} не нашлось. Ищу:' });
  Object.assign(T.uz, { noCity: 'Shahar ko‘rsatilmagan' });
  Object.assign(T.ru, { noCity: 'Город не указан' });
  Object.assign(T.uz, {
    searchPh: 'Mahsulot qidirish', favTab: 'Saralangan', btnWrite: 'Yozish', btnMore: 'Batafsil', slowNet: 'Internet sekin, yuklanmoqda…', noPriceN: 'Narxi yozilmagan', allMk: 'Barcha bozorlardan qidirish', cityT: 'Shahar', favEmpty: 'Hozircha hech narsa saqlanmagan. Mahsulotdagi yurakchani bosing', notJoined: 'Telegramdagi e’lon, sotuvchi hali bozorga kirmagan',
    salary: 'Maosh kelishiladi', askTJ: 'Ish beruvchidan so‘rang', askTS: 'Ustadan so‘rang', askHJ: 'Savolni bosing: ish beruvchi bilan yozishma ochiladi, matn tayyor. Yuborishni o‘zingiz bosasiz.', askHS: 'Savolni bosing: usta bilan yozishma ochiladi, matn tayyor. Yuborishni o‘zingiz bosasiz.',
    tgAbout: 'Telegramdan olingan e’lon. Sizniki bo‘lsa, yozing:', offSend: 'Sotuvchiga Telegramda yuborish', offWa: 'WhatsApp', offCall: 'Qo‘ng‘iroq',
    offAbout: '«{t}»{p} bo‘yicha ', offMsg: 'Assalomu alaykum! {about}savolim bor{q}. E’loningiz Telegramdagi bepul {app}da turibdi. Javob berish: {link}', mln: 'mln', th: 'ming'
  });
  Object.assign(T.ru, {
    searchPh: 'Найти товар', favTab: 'Избранное', btnWrite: 'Написать', btnMore: 'Подробнее', slowNet: 'Интернет медленный, загружаем…', noPriceN: 'Цена не указана', allMk: 'Искать во всех базарах', cityT: 'Город', favEmpty: 'В избранном пусто. Нажмите сердечко на товаре', notJoined: 'объявление из Telegram, продавца ещё нет в TG-Bozor',
    salary: 'Зарплата по договорённости', askTJ: 'Спросить работодателя', askTS: 'Спросить мастера', askHJ: 'Нажмите на вопрос: откроется чат с работодателем, текст уже готов. Отправляете вы сами.', askHS: 'Нажмите на вопрос: откроется чат с мастером, текст уже готов. Отправляете вы сами.',
    tgAbout: 'Объявление из Telegram. Ваше? Напишите', offSend: 'Отправить продавцу в Telegram', offWa: 'WhatsApp', offCall: 'Позвонить',
    offAbout: ' про «{t}»{p}', offMsg: 'Здравствуйте! Хочу спросить{about}{q}. Ваше объявление есть в бесплатном базаре {app} в Telegram. Ответить: {link}', mln: 'млн', th: 'тыс.'
  });
  const CATS = V2 ? MK.categories : [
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
  const def = () => ({ lang: '', cart: [], favs: [], user: { name: '', phone: '', addr: '' }, gorders: [], seen: [] });
  let S; try { S = Object.assign(def(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = def(); }
  S.seen = Array.isArray(S.seen) ? S.seen.filter((x) => typeof x === 'string').slice(0, 200) : []; // открытые товары, новые первыми; только на этом устройстве
  const tgUser = (W && W.initDataUnsafe && W.initDataUnsafe.user) || null;
  S.recent = Array.isArray(S.recent) ? S.recent.filter((x) => typeof x === 'string').slice(0, 10) : []; // «Недавно смотрели», только на этом устройстве
  if (!S.lang) S.lang = tgUser && tgUser.language_code === 'uz' ? 'uz' : (navigator.language || '').startsWith('uz') ? 'uz' : 'ru';
  if (!S.user.name && tgUser) S.user.name = [tgUser.first_name, tgUser.last_name].filter(Boolean).join(' ');
  const KEYC = V2 ? 'bozor_' + MK.id + '_cat_v1' : 'tgbozor_cat_v1';
  const save = () => { const v = JSON.stringify(S); try { localStorage.setItem(KEY, v); } catch (e) { try { localStorage.removeItem(KEYC); localStorage.setItem(KEY, v); } catch (x) {} } };
  // пришли со страницы поиска: базар продолжает на её языке; метка уходит из адреса, чтобы не спорить с кнопками UZ/RU
  const lgq = (/[?&]lang=(uz|ru)(?=&|$)/.exec(location.search) || [])[1];
  if (lgq) { S.lang = lgq; save(); try { const u = new URL(location.href); u.searchParams.delete('lang'); history.replaceState(history.state, '', u.pathname + u.search + u.hash); } catch (x) {} }
  const t = (k) => T[S.lang][k] || T.ru[k] || k;
  const L = (o) => (o && (o[S.lang] || o.ru || o.uz)) || '';
  // «Sariq / жёлтый», «Toshkent. / Ташкент.»: one side Latin, the other Cyrillic — show the part of the UI language; data and orders keep the whole string
  const scr = (x) => { const c = (x.match(/[а-яё]/gi) || []).length, l = (x.match(/[a-z]/gi) || []).length; return c > 1 && c > l * 2 ? 'ru' : l > 1 && l > c * 2 ? 'uz' : ''; };
  const bi = (s) => { const v = String(s == null ? '' : s), a = v.split(/\s+\/\s+/); if (a.length !== 2) return v; const k = a.map(scr); return k[0] && k[1] && k[0] !== k[1] && a[0].replace(/\D/g, '') === a[1].replace(/\D/g, '') ? a[k.indexOf(S.lang)] : v; };
  const D = { shops: [], products: [], loaded: false, me: null, myProducts: [], shopOrders: null, myOrders: null, admin: null, gst: {} };

  const pmap = (p) => (MM ? MM.pm(pmap0(p), p) : pmap0(p));
  const pmap0 = (p) => ({ id: p.id, shop: p.shop, cat: p.cat, uz: p.title_uz, ru: p.title_ru, descr: p.descr || '', price: +p.price, old: +p.old_price || 0, e: p.emoji || '📦', vars: p.vars || [], q: p.q || '', stock: p.stock, sold: p.sold || 0, views: p.views || 0, photos: p.photos || [], video: p.video || '', vlink: p.video_link || '', top: p.top_until ? Date.parse(p.top_until) || 0 : 0, status: p.status || 'ok', recheck: !!p.recheck, reason: p.reject_reason, so: !!p.sold_out, created: Date.parse(p.created_at) || 0, usd: p.usd === 1, lite: !!p.lite, tr: !!p.tr, orig: p.orig || '', pn: p.lite ? +p.photos_n || 0 : (p.photos || []).length });
  // каталог приходит кратким (lite: начало описания и первое фото); полные описание и фото товара догружает loadFull при открытии.
  // FULL — полные ответы по id, FS — ход догрузки (load | ok | err | no — сервер полного не отдал | gone — не продаётся), XP/XS — открытые по ссылке товар и магазин, которых ещё нет в каталоге.
  // Форма продавца, «скрыть» и копия берут данные только из D.myProducts (ответ me, он всегда полный).
  const FULL = new Map(), XP = new Map(), XS = new Map(), FS = {};
  // p.lg — на каком языке пришло описание (сервер переводит по lang); ORIG — у кого сейчас открыт оригинал вместо перевода
  const ORIG = new Set(), oldLang = (p) => p.lg !== undefined && p.lg !== S.lang;
  const LDESC = 160, TOP = 60; // длина краткого описания на сервере; сколько новых товаров просим для первого показа
  const hasMedia = (p) => (p.pn > 0 || !!p.video) ? 1 : 0; // объявления с фото/видео выше (владелец 18.12)
  const mediaFirst = (cmp) => (a, b) => (hasMedia(b) - hasMedia(a)) || cmp(a, b);
  const isTop = (p) => p.top > Date.now(); // оплаченный (или выданный админом) ТОП ещё действует
  // ТОП-карточки выше обычных (порядок внутри каждых прежний), но не больше 10 подряд
  function topFirst(list) {
    const up = list.filter(isTop).slice(0, 10); if (!up.length) return list;
    const rest = list.filter((p) => !up.includes(p));
    for (let i = 0, run = up.length; i < rest.length; i++) {
      if (run >= 10 && isTop(rest[i])) { const j = rest.findIndex((x, k) => k > i && !isTop(x)); if (j > 0) rest.splice(i, 0, rest.splice(j, 1)[0]); }
      run = isTop(rest[i]) ? run + 1 : 0;
    }
    return up.concat(rest);
  }
  const fill = (p, x) => { p.descr = x.descr || ''; p.photos = x.photos || []; p.pn = p.photos.length; p.lite = false; p.tr = !!x.tr; p.orig = x.orig || ''; p.lg = S.lang; p._n = undefined; if (+x.price === p.price) p.usd = x.usd === 1; };
  const sameAs = (p, x) => (x.descr || '').startsWith(p.descr) && (x.photos || []).length === p.pn && (x.photos || [])[0] === p.photos[0]; // товар с тех пор не меняли
  // индексы каталога: id→магазин/товар, число карточек у магазина, магазины с карточками, города; строятся один раз после загрузки
  const NOCITY = CITIES[CITIES.length - 1];
  const IX = { s: new Map(), p: new Map(), cnt: new Map(), shops: [], cities: [], home: null };
  const cityOf = (sh) => (sh && sh.city) || NOCITY; // магазин без города = вся страна
  const shopById = (id) => IX.s.get(id) || XS.get(id) || (D.me && D.me.shop && D.me.shop.id === id ? D.me.shop : null);
  const prodById = (id) => IX.p.get(id) || XP.get(id) || D.myProducts.find((p) => p.id === id);
  // товар в корзине, которого нет в каталоге (или сервер ответил gone), не заказывается, но и не удаляется молча
  const GONE = new Set();
  // контакты из отдельной функции: { id магазина: { tg, ig } }; без неё всё работает по данным каталога
  const EXTRA_URL = API.replace('bozor-api', 'bozor-extra');
  let EXTRA = {}, extraRun = false;
  function loadExtra() {
    if (extraRun) return; extraRun = true;
    const ac = window.AbortController ? new AbortController() : null, tm = ac ? setTimeout(() => ac.abort(), 4000) : 0;
    fetch(EXTRA_URL, ac ? { signal: ac.signal } : {}).then((r) => (r.ok ? r.json() : null)).then((j) => {
      if (j && j.v === 1 && j.shops && Object.keys(j.shops).length) { EXTRA = j.shops; stay(rerender); }
    }).catch(() => { extraRun = false; }).finally(() => clearTimeout(tm));
  }
  // корзина и заказ работают только у подключённого магазина (есть чат или владелец), иначе заказ никому не придёт
  const linked = (sh) => !!sh && (sh.chat === true || !!sh.owner || !!(D.me && D.me.shop && D.me.shop.id === sh.id));
  const avail = (c) => { const p = !GONE.has(c.pid) && prodById(c.pid); return !!p && linked(shopById(p.shop)); };
  const catById = (id) => CATS.find((c) => c.id === id) || CATS[CATS.length - 1];
  const money = (n) => Number(n).toLocaleString('ru-RU').replace(/[ ,]/g, ' ') + ' ' + t('sum');
  const SVC = 'xizmat', JOB = 'ish', NOC = V2 ? MK.categories.filter((c) => c.kinds[0] !== 'product' || !(MK.kinds.product && MK.kinds.product.cart)).map((c) => c.id) : [SVC, JOB];
  const isS = (p) => (MM ? MM.isS(p) : !!p && NOC.includes(p.cat)); // раздел без корзины: клиент пишет напрямую
  const isJ = (p) => (MM ? MM.isJ(p) : !!p && p.cat === JOB);
  const K = (p, k) => MM ? MM.K(p, k) : t((isJ(p) || p === JOB ? 'job' : 'svc') + k); // ключ текста для услуги или вакансии
  // у услуги цена «от»: 50 000 so‘mdan / от 50 000 сум
  // usd — сумму пересчитали из цены продавца в у.е.: показываем как примерную
  const pr = (p) => (p.usd && p.price > 0 ? '≈\u00a0' : '') + pr0(p);
  const pr0 = (p) => isJ(p) && !(p.price > 0) ? t('salary') : MM ? MM.pr(p) : (!isS(p) ? (p.price > 0 ? money(p.price) : t('negot')) : !(p.price > 0) ? t('negot') : S.lang === 'uz' ? money(p.price) + t('svcFrom') : t('svcFrom') + ' ' + money(p.price));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // сердечко «избранное»: SVG вместо эмодзи (на разных системах эмодзи разного цвета)
  const heart = (on, sz) => '<svg class="hrt' + (on ? ' on' : '') + '" viewBox="0 0 24 24" width="' + (sz || 18) + '" height="' + (sz || 18) + '" aria-hidden="true"><path d="M12 20.3s-7.4-4.5-9.2-9.1C1.6 8 3.6 4.6 7 4.6c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.4 0 5.4 3.4 4.2 6.6-1.8 4.6-9.2 9.1-9.2 9.1z"/></svg>';
  const color = (s) => (s && /^#[0-9A-Fa-f]{6}$/.test(s.color) ? s.color : 'var(--bg2)'); // значение идёт в style: только #rrggbb
  const favBtn = (id, cls, sz) => { const on = S.favs.includes(id); return '<button class="' + cls + '" data-fav="' + esc(id) + '" aria-pressed="' + on + '" aria-label="' + t('fav') + '">' + heart(on, sz) + '</button>'; };
  // цвет магазина — лёгкий оттенок фона картинки (только #RRGGBB из палитры)
  const tint = (sh) => (sh && /^#[0-9a-f]{6}$/i.test(sh.color) ? ' style="--shop:' + sh.color + '"' : '');
  const cartCount = () => S.cart.reduce((a, c) => a + c.q, 0);
  const haptic = (k) => { try { tg && tg.HapticFeedback.impactOccurred(k || 'light'); } catch (e) {} };
  const plural = (n) => { if (MM) return MM.plural(n); if (S.lang === 'uz') return n + ' ' + t('products'); const m = n % 10, h = n % 100; return n + ' ' + (m === 1 && h !== 11 ? 'товар' : m >= 2 && m <= 4 && (h < 12 || h > 14) ? 'товара' : 'товаров'); };
  const revs = (n) => { if (S.lang === 'uz') return n + ' ' + t('revN'); const m = n % 10, h = n % 100; return n + ' ' + (m === 1 && h !== 11 ? 'отзыв' : m >= 2 && m <= 4 && (h < 12 || h > 14) ? 'отзыва' : 'отзывов'); };
  // рейтинг магазина считает сервер по оценкам покупателей выполненных заказов (review); нет отзывов — звёзд нет
  const hasRev = (sh) => !!sh && +sh.reviews > 0 && Number.isFinite(+sh.rating) && +sh.rating > 0;
  const r1 = (sh) => (+sh.rating).toFixed(1).replace('.', ',');
  // город по-русски в русском интерфейсе; в данных и формах — узбекское имя
  const CITY_RU = { Toshkent: 'Ташкент', 'Toshkent viloyati': 'Ташкентская область', Samarqand: 'Самарканд', Buxoro: 'Бухара', Namangan: 'Наманган', Andijon: 'Андижан', 'Farg‘ona': 'Фергана', Nukus: 'Нукус', Qarshi: 'Карши', Termiz: 'Термез', Jizzax: 'Джизак', Guliston: 'Гулистан', Navoiy: 'Навои', Urganch: 'Ургенч', 'Butun O‘zbekiston': 'Весь Узбекистан' };
  const cityName = (c) => (S.lang === 'ru' ? CITY_RU[c] : Object.keys(CITY_RU).find((k) => CITY_RU[k] === c)) || c;
  // имена, которые мы сами дали собранным объявлениям («Texnika sotuvchi 0110»), показываем на языке страницы
  const AUTOSH = /^\s*(?:(?:mebel|texnika|material|dizayn|it)\s+)?(sotuvchi|usta|ish beruvchi|ijrochi|продавец|мастер|работодатель|исполнитель)(?:\s*#?\s*(\d+|@\w+))?\s*$/i;
  const snm = (sh) => { const n = bi((sh && sh.name) || ''), m = AUTOSH.exec(n); if (!m) return n; const k = /^(ij|исп)/i.test(m[1]) ? ['Ijrochi', 'Исполнитель'] : /^(u|м)/i.test(m[1]) ? ['Usta', 'Мастер'] : /^(i|р)/i.test(m[1]) ? ['Ish beruvchi', 'Работодатель'] : ['Sotuvchi', 'Продавец']; return k[S.lang === 'ru' ? 1 : 0] + (m[2] ? ' ' + m[2] : ''); };
  const cityLbl = (sh) => (sh && sh.city ? cityName(sh.city) : t('noCity')); // город не известен — не пишем «вся страна»
  // у заявки — город, который написал покупатель
  const cityAt = (p, sh) => (MM && MM.city(p) ? cityName(MM.city(p)) : cityLbl(sh));
  // магазин из Telegram: автоматическое двуязычное описание заменяет одна строка на языке интерфейса
  const fromTg = (sh) => !!sh.about_tg || (/olindi\.[\s\S]*@savdex_admin/.test(sh.about || '') && /Объявление взято/.test(sh.about));
  const aboutHtml = (sh) => (fromTg(sh) ? (sh.chat === true ? '' : '<div class="small muted tgab">' + t('tgAbout') + ' <a href="https://t.me/savdex_admin" data-cl="1" target="_blank" rel="noopener">@savdex_admin</a></div>') : sh.about ? '<div class="small tgab">' + esc(bi(sh.about)) + '</div>' : '');
  const rateTxt = (sh) => (hasRev(sh) ? ' · ' + Io('★', 'st-ic') + ' ' + r1(sh) + ' · ' + revs(+sh.reviews) : '');
  const shopLink = (id) => MM ? MM.link('s_' + id) : 'https://t.me/' + BOT + '?startapp=s_' + id;
  const inviteText = (s) => MM ? MM.invite(s) : 'Assalomu alaykum! TG-Bozorda «' + s.name + '» do‘koningizni ochdik va mahsulotlaringizni qo‘ydik. Havolani oching, do‘kon sizniki bo‘ladi.\n\nЗдравствуйте! Мы открыли ваш магазин «' + s.name + '» в TG-Bozor и добавили товары. Откройте ссылку, и магазин станет вашим:\nhttps://t.me/' + BOT + '?startapp=c_' + s.claim;
  const prodLink = (id) => MM ? MM.link('p_' + id) : 'https://t.me/' + BOT + '?startapp=p_' + id;
  // «Поделиться»: карточка с фото в Telegram 8.0+ (bozor-api share + shareMessage); не вышло — ссылка, как раньше
  const SHC = new Map(); let shWait = false, shLast = null, justSaved = '', shGen = 0;
  const SHDROP = { saveProduct: 1, saveShop: 1, deleteProduct: 1, moderate: 1 }; // после этих действий старые карточки не годятся
  const canCard = () => { try { return !!tg && !!tg.shareMessage && tg.isVersionAtLeast('8.0'); } catch (x) { return false; } };
  function shareLink(kind, id) {
    let link, text;
    if (kind === 'p') { const p = prodById(id) || D.myProducts.find((x) => x.id === id); link = prodLink(id); text = p ? (p.e || '🛍️') + ' ' + L(p) + ' — ' + pr(p) : '🛍️ ' + (V2 ? MK.name[S.lang] || MK.name.ru : 'TG-Bozor'); } // цена — та же, что на странице
    else { const sh = shopById(id) || {}; link = shopLink(id); text = '🛍️ ' + (snm(sh) || 'TG-Bozor'); }
    const url = 'https://t.me/share/url?url=' + encodeURIComponent(link) + '&text=' + encodeURIComponent(text);
    if (tg) tg.openTelegramLink(url);
    else if (navigator.share) navigator.share({ text: text, url: link }).catch((e) => { if (!e || e.name !== 'AbortError') window.open(url, '_blank'); });
    else window.open(url, '_blank');
  }
  function sendCard(kind, id, prepared) {
    shLast = { kind: kind, id: id, key: kind + ':' + id + ':' + S.lang };
    try { tg.shareMessage(prepared, (sent) => { if (sent) toast(t('shSent')); }); } catch (x) { if (!x || x.message !== 'WebAppShareMessageOpened') shareLink(kind, id); } // список чатов уже открыт — второй раз не открываем
  }
  async function share(kind, id, el) {
    if (!canCard()) return shareLink(kind, id);
    if (shWait) return;
    const lang = S.lang, key = kind + ':' + id + ':' + lang, c = SHC.get(key), at = location.hash;
    if (c && c.exp - 60 > Date.now() / 1000) return sendCard(kind, id, c.prepared);
    shWait = true; el.disabled = true; el.setAttribute('aria-busy', 'true');
    const gen = shGen;
    let r = null;
    try { r = await api('share', { market: V2 ? MK.id : 'tg', kind: kind, id: id, lang: lang }, 7000); } catch (x) {}
    shWait = false; el.disabled = false; el.removeAttribute('aria-busy');
    if (location.hash !== at) return; // ушли с экрана — окно не открываем
    if (!r || !r.prepared) return shareLink(kind, id);
    if (gen === shGen) SHC.set(key, { prepared: r.prepared, exp: +r.exp || 0 }); // пока ждали, объявление не меняли
    sendCard(kind, id, r.prepared);
  }
  // закрыл список чатов — тишина; другая ошибка отправки — забыть карточку и дать ссылку
  if (tg && tg.onEvent) tg.onEvent('shareMessageFailed', (e) => { const l = shLast; shLast = null; if (l && e && e.error && e.error !== 'USER_DECLINED') { SHC.delete(l.key); shareLink(l.kind, l.id); } });
  // готовый текст объявления для Telegram-групп (формат, к которому привыкли в барахолках)
  function postText(p) {
    const sh = shopById(p.shop) || (D.me && D.me.shop) || {};
    return (p.e || '📦') + ' ' + L(p) + '\n' + (p.descr ? (p.orig || p.descr).slice(0, 300) + '\n' : '') + (p.vars.length ? '📐 ' + p.vars.map(bi).join(', ') + '\n' : '') +
      '💰 ' + pr(p) + (p.old ? ' (' + money(p.old) + ' ❌)' : '') + '\n' + (sh.city ? '📍 ' + cityName(sh.city) + '\n' : '') +
      (isReq(p) ? '👉 ' + t('reqPost') : '🛒 ' + t('order')) + ': ' + prodLink(p.id) + (sh.contact ? '\n💬 ' + sh.contact : '');
  }
  // разбор вставленного объявления: название, цена, старая цена, варианты, описание
  function parseAd(txt) {
    const lines = txt.split(/\n/).map((l) => l.trim()).filter(Boolean);
    const num = (x) => { let m = /(\d[\d\s.,]*)\s*(mln|млн|million|ming|тыс|tys|k|к)?(?!\p{L})/iu.exec(x); if (!m) return 0; let n = parseFloat(m[1].replace(/\s/g, '').replace(/[.,](?=\d{3}(\D|$))/g, '').replace(',', '.')); const u = (m[2] || '').toLowerCase(); if (/mln|млн|million/.test(u)) n *= 1e6; else if (u) n *= 1e3; return Math.round(n); };
    let price = 0, old = 0, vars = '', title = '', usd = false;
    const rest = [];
    const USD = /\$|dollar|долл|у\.е|y\.e/i;
    for (const l of lines) {
      const clean = l.replace(/^[^\p{L}\d]+/u, '');
      if (USD.test(l)) { usd = true; rest.push(l); continue; }
      if (/(eski|старая|было|chegirma)/i.test(l) && !old) { old = num(l); continue; }
      if (/(narx|нарх|цена|price|💰|сум|so.?m|sum\b|\$)/i.test(l) && !price) { price = num(l.replace(/.*?(narx|нарх|цена|price|💰)\W*/i, '')); continue; }

      if (/(razmer|размер|o.lcham|variant|rang|цвет|xotira|память)/i.test(l) && !vars) { vars = clean.replace(/^[^:]*:\s*/, ''); continue; }
      if (/(t\.me\/|@\w|\+?998|\d{2}[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2})/.test(l)) continue;
      if (!title) { title = clean.replace(/^(продаю|продается|продаётся|продам|sotaman|sotiladi|sotuvda)[\s:,-]*/i, '').replace(/^./, (c) => c.toUpperCase()).slice(0, 120); continue; }
      rest.push(l);
    }
    if (!price) { const j = rest.findIndex((l) => !USD.test(l) && num(l) >= 1000); if (j >= 0) { price = num(rest[j]); if (rest[j].replace(/[\d\s.,]|mln|млн|тыс|ming|so.?m|сум|sum/gi, '').length < 4) rest.splice(j, 1); } }
    return { usd: usd && !price, title: title, price: price, old: old > price ? old : 0, vars: vars, descr: rest.join('\n').slice(0, 2000) };
  }

  // поиск: латиница/кириллица, o‘/g‘/ö/ş/ç
  const CYR = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'j', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'x', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sh', ъ: '', ы: 'i', ь: '', э: 'e', ю: 'yu', я: 'ya', ў: 'o', қ: 'q', ғ: 'g', ҳ: 'h' };
  const norm = (s) => String(s).toLowerCase().replace(/[‘’ʻʼ'`]/g, '').replace(/ö/g, 'o').replace(/ğ/g, 'g').replace(/ş/g, 'sh').replace(/ç/g, 'ch').replace(/[а-яёўқғҳ]/g, (c) => CYR[c]);
  // контактные строки и номера в поиске не участвуют: иначе «telefon» находит двери по строке «Телефон: …»
  const PHONE = /\+?\d(?:[\s().-]*\d){8,}/g;
  // «тел:», «telefon 90…» внутри строки — тоже подпись контакта, а не товар
  const LABEL = /(^|[^\p{L}])(?:телефон|тел|telefon|tel)(?:\s*\.)?\s*(?::|(?=\+?\d[\d\s().-]{6}))/giu;
  const noContacts = (s) => String(s || '').split('\n').filter((l) => !/^[^\p{L}\p{N}+@]*(телефон|тел(?!\p{L})|telefon(lar)?\s*(raqam|nomer|:)|tel(?!\p{L})|контакт|aloqa|murojaat)/iu.test(l) && !/@\w{3}|t\.me\//i.test(l) && !(l.match(PHONE) && l.replace(PHONE, '').replace(/[^\p{L}]/gu, '').length < 25)).join(' ').replace(LABEL, '$1').replace(PHONE, ' ');
  const AUTONAME = /^\s*(?:(?:(?:mebel|texnika|material|dizayn|it) )?sotuvchi|ish beruvchi|продавец|владелец|работодатель)(?:\s*#?\d+)?\s*$/i;
  // p._t — название, p._n — всё остальное (описание, магазин, категория)
  const sText = (p) => { if (p._n === undefined) { const sh = shopById(p.shop) || {}, c = catById(p.cat); p._t = norm(String(p.uz + ' ' + p.ru).replace(PHONE, ' ')); p._f = [norm(p.uz || ''), norm(p.ru || '')]; p._c = norm(c.uz + ' ' + c.ru); p._n = norm(noContacts(p.descr) + ' ' + (p.q || '') + ' ' + (AUTONAME.test(sh.name || '') ? '' : String(sh.name || '').replace(PHONE, ' ')) + ' ' + c.uz + ' ' + c.ru); } return p._n; };
  // синонимы UZ/RU (после norm кириллица уже латиницей): «что набрали» → «что ещё искать». «!» — только целое слово
  const SYN = [
    ['telefon smartfon', 'telefon smartfon iphone ayfon redmi'], ['iphone ayfon', 'iphone ayfon'], ['samsung samsunk samsun', 'samsung'], ['redmi', 'redmi'],
    ['divan devan divon', 'divan devan'], ['ish! rabota vakansiya', 'ish! vakansiya'], ['usta! master', 'usta! master'],
    ['muzlatgich muzlatkich xolodilnik xaladilnik xalodilnik', 'muzlatgich xolodilnik'], ['televizor', 'televizor tv!'], ['konditsioner kondisioner kondicioner kanditsioner kandisioner kandicioner', 'konditsioner kondisioner kondicioner'],
    ['noutbuk laptop notebook', 'noutbuk laptop notebook'], ['shkaf shkap shifoner javon jovon', 'shkaf shifoner javon'], ['krovat kravat karavot karovat karavat', 'krovat kravat karavot'],
    ['kuxnya kuxni kuxniya kuxonniy kuxon oshxona oshhona ashxona', 'kuxn kuxon oshxona'], ['spalnya spalni spalniy spalne spalnyu yotoqxona yotoqhona yotogxona', 'spaln yotoqxona yotoqhona'],
    ['petlya petli petel', 'petlya petli petel'], ['matras matrac matrass', 'matras matrac'],
    ['eshik dver', 'eshik! dver'], ['gilam kovyor kover', 'gilam kovyor kover'], ['velosiped velasiped velik', 'velosiped velasiped velik'], ['stiral kir!', 'stiral kir!'],
    ['remont tamir', 'remont tamir'], ['santexnik', 'santexnik'], ['mashina! avtomobil', 'mashina avtomobil'],
    ['haydovchi voditel shofyor shofer', 'haydovchi voditel shofyor'], ['sotuvchi prodavets', 'sotuvchi prodavets'], ['deraza okno', 'deraza! okno okna'],
    ['gisht kirpich', 'gisht kirpich'], ['sement tsement', 'sement tsement'], ['qum pesok', 'qum! pesok'], ['asal myod med!', 'asal! myod med!'],
    ['tovuq kuritsa kuri!', 'tovuq kuritsa kuri!'], ['dasturchi programmist razrabotchik', 'dasturchi programmist razrabotchik'], ['koylak platye plate', 'koylak plate'],
    ['uglov ugolok ugolak ugalok ugolk burchak', 'uglov ugolok ugolak ugalok ugolk burchak'],
    // частые написания: находят то же, что правильное слово
    ['holodilnik halodilnik', 'muzlatgich xolodilnik holodilnik'], ['santehnik', 'santexnik santehnik'], ['kondyor konder kanditsaner konditsaner', 'konditsioner kondisioner kondicioner'],
    ['syaomi ksiaomi ksiomi', 'xiaomi syaomi ksiaomi'], ['notbuk notebuk', 'noutbuk laptop notebook'], ['tilifon telfon', 'telefon smartfon iphone redmi'], ['aifon aiphone', 'iphone ayfon'], ['yasash yaratish', 'yasash yaratish']
  ];
  // цена, город, «дешёвый» и служебные слова в запросе — это условия поиска, а не слова объявления
  const FILL = /^(kerak|narx|narxi|narxlari|tsena|tseni|nujen|nujna|nujno|nuzhen|nuzhna|ishu|ishchu|kuplyu|kupit|mne|menga|srochno|bormi)$/;
  const CHEAPW = /^(arzon|arzonroq|arzonlari|arzonidan|deshev[a-z]*|podeshevle|nedorog[a-z]*)$/;
  const CITYW = [['Toshkent', 'toshkent|tashkent'], ['Samarqand', 'samarqand|samarkand'], ['Buxoro', 'buxoro|buxara|bukhara|buhar'], ['Andijon', 'andijon|andijan'], ['Namangan', 'namangan'], ['Farg‘ona', 'fargona|fergan'], ['Nukus', 'nukus'], ['Qarshi', 'qarshi|karshi'], ['Termiz', 'termiz|termez'], ['Jizzax', 'jizzax|jizak|djizak'], ['Guliston', 'guliston|gulistan'], ['Navoiy', 'navoiy|navoi'], ['Urganch', 'urganch|urgench'], ['Xiva', 'xiva|hiva']].map((x) => [x[0], new RegExp('^(?:' + x[1] + ')[a-z]{0,6}$')]);
  const DISTR = /^(chilonzor|chilanzar|yunusobod|yunusabad|sergeli|olmazor|almazar|yakkasaroy|mirobod|uchtepa|shayxontohur|yashnobod|bektemir)[a-z]{0,4}$/;
  const AMOUNT = '(\\d{1,3}(?:[ .,]\\d{3})+|\\d+(?:[.,]\\d+)?) ?(mln|milion|million[a-z]*|ming|tis[a-z]*|tys[a-z]*)?\\.?(?: ?(?:som|sum)(?:ov|a|lik)?(?=(?:ta)?gacha|dan|[^a-z]|$))?'; // «сумка» — не валюта
  const NOUSD = '(?! ?(?:\\$|dollar|usd))';
  // [выражение, это потолок?, нужна единица «mln»?]; порядок важен: сначала явные «до», потом «от», последним голое «3 mln»
  const PRICES = [['(^| )(?:do|ne doroje|ne dorozhe) ' + AMOUNT + NOUSD, 1], ['(^| )' + AMOUNT + ' ?(?:(?:tagacha|gacha|gach)(?![a-z])|dan (?:arzon[a-z]*|oshmagan))', 1],
    ['(^| )(?:ot|ne deshevle) ' + AMOUNT + NOUSD, 0], ['(^| )' + AMOUNT + ' ?dan(?![a-z])', 0], ['(^| )' + AMOUNT + NOUSD + '(?= |$)', 1, 1]];
  const MODELW = /^(iphone|ayfon|aifon|redmi|samsung|galaxy|xiaomi|poco|honor|note|realme|tecno|infinix|[a-z])$/;
  let qOff = null, smKey, smVal; // qOff — запрос, который человек велел искать как написано
  function smart(raw) {
    const off = String(raw).trim() === qOff, key = raw + '\n' + off; // пробел в конце набранного — тот же запрос
    if (key === smKey) return smVal;
    smKey = key;
    const low = String(raw).toLowerCase().trim(), r = { q: low, lo: 0, hi: 0, city: '', cheap: false, hints: [], whole: null };
    if (off || !low) return (smVal = r);
    const words = low.split(/\s+/), n = words.map((w) => norm(w).replace(/^[.,;:!?()«»"]+|[.,;:!?()«»"]+$/g, '')), gone = words.map(() => false);
    const text = () => n.map((w, i) => (gone[i] ? '|' : w)).join(' ');
    const cut = (from, to) => { let at = 0; n.forEach((w, i) => { const len = gone[i] ? 1 : w.length; if (at < to && at + len > from) gone[i] = true; at += len + 1; }); };
    const val = (d, unit) => Math.round(parseFloat(d.replace(/[ .,](?=\d{3}(?!\d))/g, '').replace(',', '.')) * (/^(mln|mil)/.test(unit) ? 1e6 : unit ? 1e3 : 1));
    // «от 2 до 5 млн», «2-5 mln», «2 dan 5 mln gacha»: единица в конце относится к обоим числам
    const rg = new RegExp('(^| )(?:(ot) )?' + AMOUNT + ' ?(do|dan|-|–) ?' + AMOUNT + NOUSD + '(?: ?(?:ta)?gach?a?)?(?= |$)').exec(text());
    if (rg && (rg[5] !== 'do' || rg[2]) && rg[7]) {
      const a = val(rg[3], rg[4] || rg[7]), b = val(rg[6], rg[7]);
      if (a >= 10000 && a < b) { r.lo = a; r.hi = b; cut(rg.index + rg[1].length, rg.index + rg[0].length); }
    }
    PRICES.forEach((x) => {
      const m = new RegExp(x[0]).exec(text()); if (!m) return;
      const unit = m[3] || '', md = unit && MODELW.test(text().slice(0, m.index + m[1].length).trim().split(' ').pop()) && /^\d{1,2} (?=\d{3})/.exec(m[2]); // «redmi 9 800 ming» — модель 9 и цена 800 ming
      const v = val(md ? m[2].slice(md[0].length) : m[2], unit);
      if (v < 10000 || (x[2] && !/^(mln|mil)/.test(unit)) || (x[1] ? r.hi : r.lo)) return; // меньше 10 000 — модель, размер или объём, не цена
      r[x[1] ? 'hi' : 'lo'] = v; cut(m.index + m[1].length + (md ? md[0].length : 0), m.index + m[0].length);
    });
    n.forEach((w, i) => {
      if (gone[i] || !w) return;
      const c = CITYW.find((x) => x[1].test(w));
      if (c && !(w === 'qarshi' && /(ga|qa|ka)$/.test(n[i - 1] || ''))) { // «chivinga qarshi» — «против», не город
        r.city = c[0]; gone[i] = true;
        if (/^(v|vo|iz|po)$/.test(n[i - 1] || '')) gone[i - 1] = true; // «диван в Самарканде»
        [i - 1, i + 1].forEach((j) => { if (/^(shahar|shahr|shaxar|shaxr|gorod)[a-z]{0,4}$/.test(n[j] || '')) gone[j] = true; });
        if (/^(v|vo|iz)$/.test(n[i - 2] || '') && gone[i - 1]) gone[i - 2] = true;
        if (/^(viloyat|oblast|obl)/.test(n[i + 1] || '')) { gone[i + 1] = true; if (c[0] === 'Toshkent') r.city = 'Toshkent viloyati'; }
      } else if (DISTR.test(w)) { r.city = r.city || 'Toshkent'; r.hints.push(w); gone[i] = true; }
      else if (CHEAPW.test(w)) { r.cheap = true; gone[i] = true; }
      else if ((r.hi || r.lo) && /^(atrofida|okolo|byudjet[a-z]*|budjet[a-z]*)$/.test(w)) gone[i] = true;
    });
    const real = () => n.some((w, i) => !gone[i] && w && !FILL.test(w));
    if (real() || r.hi || r.lo || r.city || r.cheap) n.forEach((w, i) => {
      if (!gone[i] && FILL.test(w)) { r.hints.push(w); gone[i] = true; }
      if (w === 'na' && n[i + 1] === 'dom' && !gone[i] && n.some((v, j) => j !== i && j !== i + 1 && !gone[j] && !FILL.test(v))) gone[i] = gone[i + 1] = true;
    });
    // «iphone13pro» → «iphone 13 pro»; слитное написание из названия тоже находится
    let glued = false;
    const rest = words.map((w, i) => (gone[i] ? '' : /^[a-z]{3,}\d/.test(n[i]) ? (glued = true, n[i].replace(/^([a-z]+)(\d)/, '$1 $2').replace(/(\d)(pro|max|plus|mini)/g, '$1 $2')) : w)).filter(Boolean);
    if (glued) r.whole = n.filter((w, i) => !gone[i] && w);
    r.q = rest.join(' ');
    return (smVal = r);
  }
  const wre = (w) => { const ex = w.slice(-1) === '!', x = (ex ? w.slice(0, -1) : w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); return '(?:^|[^a-z0-9])' + x + (ex ? '(?:lar|i|a|y)?(?![a-z0-9])' : ''); };
  let mq = [null, []];
  const reEsc = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // целое слово (с коротким окончанием: divani, диванов) и начало слова — для порядка выдачи
  const whole = (w) => '(?:^|[^a-z0-9])' + reEsc(w) + '(?:lar|lari|ni|ga|ov|om|i|a|y|u|e)?(?![a-z0-9])';
  const head = (w) => '(?:^|[^a-z0-9])' + reEsc(w);
  // дешёвое приведение русских окончаний к основе: «угловые», «углового» → «углов»; «диваны», «дивана» → «диван»
  const stem = (w) => { if (!/^[а-яё]{5,}$/.test(w)) return w; const s = w.replace(/(?:ыми|ими|ами|ями|ого|его|ому|ему|ая|яя|ое|ее|ые|ие|ый|ий|ой|ую|юю|ов|ев|ам|ям|ах|ях|ы|и|а|я|у|ю|е|о|ь)$/, ''); return s.length >= 4 ? s : w; };
  // запрос → по одной проверке на слово; все слова должны найтись
  const qTerms = (q) => { const k = smart(q).q; if (mq[0] !== k) mq = [k, k.split(/\s+/).map((raw) => ({ w: norm(raw), s: norm(stem(raw)) })).filter((x) => x.w).map((term) => {
    const w = term.w, s = term.s, cut = s !== w;
    const find = (v) => SYN.find((x) => x[0].split(' ').some((k) => (k.slice(-1) === '!' ? v === k.slice(0, -1) : v === k || (k.length > 4 && v.startsWith(k)))));
    const g = find(w) || (cut ? find(s) : undefined);
    const syn = g ? g[1].split(' ') : [], alt = syn.map(wre), words = [w].concat(syn.map((x) => x.replace('!', '')));
    const own = cut ? head(s) : w.length > 3 && !(g && g[0].split(' ').includes(w + '!')) ? head(w) : wre(w + '!');
    const wh = words.map(whole).concat(cut ? ['(?:^|[^a-z0-9])' + reEsc(s) + '[a-z]{0,3}(?![a-z0-9])'] : []);
    return { first: new RegExp('^(?:' + [cut ? s : w].concat(syn).map((x) => reEsc(x.replace('!', ''))).join('|') + ')'), re: new RegExp([own].concat(alt).join('|')), whole: new RegExp(wh.join('|')), head: new RegExp((w.length > 3 ? [head(cut ? s : w)] : [whole(w)]).concat(alt).join('|')), job: !!g && g[1].indexOf('vakansiya') >= 0, svc: /^(usta|master|tamir|remont)/.test(w) };
  })]; return mq[1]; };
  let qNP = false, qNC = false; // временно не учитывать цену / город из слов запроса
  const match = (p, q) => {
    const s = smart(q);
    if (!qNP && (s.hi || s.lo) && !(p.price > 0 && p.price >= s.lo && (!s.hi || p.price <= s.hi))) return false;
    const l = qTerms(q); if (!l.length) return true; sText(p);
    return l.every((x) => x.re.test(p._t) || x.re.test(p._n)) || (!!s.whole && s.whole.every((w) => p._t.indexOf(w) >= 0));
  };
  // вес слова: вакансии по «ish» > целое слово в названии > начало слова в названии > то же в описании > середина слова;
  // совпадение с названием раздела — только добавка меньше шага; по «usta», «ta’mir», «remont» выше услуги
  const isSvc = (p) => (MM ? MM.kind(p) === 'service' : p.cat === SVC);
  const score = (p, x) => (x.job && isJ(p) ? 9 : x.whole.test(p._t) ? 6 : x.head.test(p._t) ? 5 : x.whole.test(p._n) ? 4 : x.head.test(p._n) ? 3 : x.re.test(p._t) ? 2 : 1) + (p._f.some((v) => x.first.test(v)) ? 2 : 0) + (x.head.test(p._c) ? 0.5 : 0) + (x.svc && isSvc(p) ? 4.5 : 0);
  const rank = (p, q) => { const l = qTerms(q), h = smart(q).hints; if (!l.length) return 0; sText(p); return l.reduce((a, x) => a + score(p, x), 0) + (h.some((w) => p._t.indexOf(w) >= 0) ? 3 : 0); }; // «kerak», район: такие названия выше
  const idle = (f) => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 800 }) : setTimeout(f, 40));
  // строки поиска досчитываем в простое порциями по ~8 мс, чтобы первый ввод в поиск не тормозил
  function warmSearch() { const l = D.products; let i = 0; const run = () => { const end = Date.now() + 8; while (i < l.length && Date.now() < end) sText(l[i++]); if (i < l.length && l === D.products) idle(run); }; idle(run); }

  // ---------- API ----------
  // счётчики без личных данных (stat.js); нет файла или старый сервер — всё работает как раньше
  const ST = window.BZS || { ev() {}, search() {}, init() {}, box: () => '' }, STEV = { chatOpen: 'chat', guestOrder: 'order', placeOrder: 'order', saveProduct: 'sell' }, stSeen = {};
  const stCat = () => { const m = /^#p\/([\w-]+)/.exec(location.hash), p = m && IX.p.get(m[1]); return (p && p.cat) || ''; };
  async function api(action, body, ms) {
    const ac = ms && window.AbortController ? new AbortController() : null, tm = ac ? setTimeout(() => ac.abort(), ms) : 0;
    try {
      if (MM) body = MM.req(action, body);
      if (action !== 'view' || (body && body.full)) body = Object.assign({ lang: S.lang }, body); // the server keeps it: bot notices come in this language
      const early = window.bzFirst; // the first page asked by the page itself (index.html) before this script arrived
      if (early && action === 'catalog') {
        window.bzFirst = null;
        const want = Object.assign({ action: action }, body, V2 ? { market: MK.id } : null), keys = Object.keys(want);
        if (keys.length === Object.keys(early.body).length && keys.every((k) => want[k] === early.body[k])) {
          const got = await early.res;
          if (got) return MM ? MM.got(action, body, got) : got;
        }
      }
      const r = await fetch(API, { method: 'POST', headers: { 'content-type': 'application/json', 'x-init-data': tg ? tg.initData : '' }, body: JSON.stringify(Object.assign({ action: action }, body || {}, V2 ? { market: MK.id } : null)), signal: ac ? ac.signal : undefined });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { const e = new Error(j.error || 'http ' + r.status); e.code = r.status; e.data = j; throw e; }
      if (STEV[action] && !(body && body.chat) && !(action === 'saveProduct' && body && body.id)) ST.ev(STEV[action], stCat());
      return MM ? MM.got(action, body, j) : j;
    } catch (e) { if (e.name === 'AbortError') throw new Error('timeout'); if (MM) MM.err(e); throw e; } finally { clearTimeout(tm); if (SHDROP[action]) { SHC.clear(); shGen++; } } // у AbortError свой code = 20, его нельзя путать с ответом сервера
  }
  function reindex() {
    const sm = new Map(), pm = new Map(), cnt = new Map();
    D.shops.forEach((x) => sm.set(x.id, x)); D.products.forEach((p) => pm.set(p.id, p));
    // повтор «магазин + название + цена + описание» в списках показываем один раз (остаётся с фото и новее); по ссылке и в корзине открывается любой
    const one = new Set();
    D.products.slice().sort((a, b) => (isTop(b) - isTop(a)) || mediaFirst((x, y) => y.created - x.created)(a, b)).forEach((p) => { const k = [p.shop, String(p.uz || '').trim().toLowerCase(), String(p.ru || '').trim().toLowerCase(), p.price, p.tr ? String(p.descr || '').replace(/\D/g, '') : String(p.descr || '').replace(/\s+/g, ' ').trim().toLowerCase(), p.tr ? '' : p.q || ''].join('|'); p.dup = one.has(k); one.add(k); if (!p.dup) cnt.set(p.shop, (cnt.get(p.shop) || 0) + 1); });
    IX.s = sm; IX.p = pm; IX.cnt = cnt; IX.home = null;
    IX.shops = D.shops.filter((x) => cnt.get(x.id) > 0).sort((a, b) => cnt.get(b.id) - cnt.get(a.id)); // магазины без карточек не показываем
    const cs = new Set(IX.shops.map((x) => x.city).filter(Boolean)); if (MM) D.products.forEach((p) => { if (MM.city(p)) cs.add(MM.city(p)); }); IX.cities = CITIES.filter((c) => cs.delete(c)).concat([...cs].sort());
    warmSearch();
  }
  // лёгкий каталог (slim): пустые поля сервер не шлёт — возвращаем обычный вид здесь и только здесь, копиями: в кеш уходит краткий ответ как есть
  const PDEF = { title_uz: '', title_ru: '', descr: '', price: 0, old_price: 0, stock: 0, vars: [], photos: [], video: '', video_link: '', sold: 0, views: 0, status: 'ok', q: '' };
  const SDEF = { name: '', city: '', contact: '', about: '', emoji: '', color: '', delivery: [], chat: false, reviews: 0 };
  const fullShape = (d) => (!d.slim ? d : { products: d.products.map((p) => p && Object.assign({}, PDEF, p)), shops: d.shops.map((s) => s && Object.assign({}, SDEF, s)) });
  let VER = '', VERL = ''; // версия и язык полного каталога, что сейчас на экране: с ними сервер может ответить «не изменился»
  // ответ catalog: products/shops обязаны быть массивами (products:null = ошибка); дубли по id убираем
  function applyCat(d, part, lg) {
    if (!d || !Array.isArray(d.products) || !Array.isArray(d.shops)) throw new Error('bad catalog');
    d = fullShape(d);
    const sm = new Map(), pm = new Map();
    d.shops.forEach((x) => { if (x && x.id != null && !sm.has(x.id)) sm.set(x.id, x); });
    d.products.forEach((p) => { if (p && p.id != null && !pm.has(p.id)) { const x = pmap(p); x.lg = lg; pm.set(p.id, x); } });
    pm.forEach((p, id) => { const x = (p.lite || p.tr) && lg === S.lang && FULL.get(id); if (!x) return; if (p.lite ? sameAs(p, x) : x.descr === p.descr) fill(p, x); else { FULL.delete(id); if (FS[id] !== 'load') delete FS[id]; } });
    if (!part) { XP.forEach((x, id) => { if (!pm.has(id)) delete FS[id]; }); XP.clear(); XS.clear(); } // открыт по ссылке, а в каталоге его нет — спросим сервер ещё раз, а не скажем «не найдено»
    D.part = !!part; D.shops = [...sm.values()]; D.products = [...pm.values()]; reindex();
  }
  // последний удачный каталог — в localStorage; не помещается — пропускаем молча
  function saveCat(d, lg) {
    idle(() => { try { const v = JSON.stringify({ at: Date.now(), slim: d.slim, ver: d.ver, lang: lg, shops: d.shops, products: d.products }); if (v.length > (d.slim ? 4.5e6 : 3e6)) throw new Error('big'); localStorage.setItem(KEYC, v); } catch (e) { try { localStorage.removeItem(KEYC); } catch (x) {} } });
  }
  function loadCached() {
    try { const c = JSON.parse(localStorage.getItem(KEYC) || 'null'); if (c && Array.isArray(c.products) && c.products.length) { applyCat(c, false, c.lang || ''); D.loaded = true; D.firstShown = true; VER = c.slim && c.ver ? c.ver : ''; VERL = c.lang || ''; } } catch (e) {}
  }
  let catSeq = 0, catRun = null, catAgain = false;
  // D.part — показана только первая порция, весь каталог ещё в пути; D.wait — запрос каталога идёт; D.loaded — каталог целиком (или сбой)
  // загрузка уже идёт — новый вызов ждёт её (на медленном интернете второй запрос всего каталога только мешает)
  // fresh — после своей правки (заказ, отзыв, модерация): ответ, который уже в пути, мог быть собран до неё — после него один раз ещё
  function loadCatalog(fresh) {
    if (catRun) { if (fresh) catAgain = true; return catRun; }
    // 8 секунд без ответа — говорим об этом и даём «Повторить»
    const slow = setTimeout(() => { if (D.wait && catRun === run) { D.slow = true; stay(rerender); } }, 8000);
    const run = catRun = loadCat().finally(() => { clearTimeout(slow); if (catRun !== run) return; catRun = null; if (D.slow) { D.slow = false; stay(rerender); } if (catAgain) { catAgain = false; loadCatalog(); } });
    return run;
  }
  async function loadCat() {
    const my = ++catSeq, lg = S.lang; D.wait = true; // устаревший ответ не затирает свежий
    try {
      let d = null;
      if (!D.products.length) { // показать нечего: сначала самые новые товары, потом весь каталог
        try { d = await api('catalog', { top: TOP, lite: 1, slim: 1 }, 20000); } catch (e) { if (!e.code) throw e; }
        if (my !== catSeq) return;
        // нет top в ответе — старый сервер прислал всё сразу; товаров меньше, чем просили, — это и есть весь каталог
        if (d && d.top && Array.isArray(d.products) && Array.isArray(d.shops) && d.products.length >= d.top) { applyCat(d, 1, lg); animNext = !D.firstShown; D.firstShown = true; stay(rerender); d = null; }
      }
      // весь каталог — полностью (без lite): поиск идёт по всему описанию, а в кеше лежат те же данные, что у прежних версий
      if (!d) d = await api('catalog', Object.assign({ slim: 1 }, VER && VERL === lg ? { have: VER } : null), 60000);
      if (my !== catSeq) return;
      if (d && d.same) { D.loaded = true; D.loadErr = false; D.stale = false; }
      else {
        applyCat(d, false, lg); D.loaded = true; D.loadErr = false; D.stale = false; animNext = !D.firstShown; D.firstShown = true;
        VER = d.slim && d.ver ? d.ver : ''; VERL = lg;
        saveCat(d, lg);
      }
      loadExtra();
    } catch (e) {
      if (my !== catSeq) return;
      D.loaded = true; animNext = !D.part; if (D.products.length && !D.part) D.stale = true; else D.loadErr = true;
    }
    D.wait = false; stay(rerender);
  }
  // полная карточка открытого товара; again — повтор, просмотр второй раз не считаем
  async function loadFull(id, again) {
    const lg = S.lang; FS[id] = 'load';
    try {
      const r = await api('view', again ? { pid: id, full: 1, nocount: 1 } : { pid: id, full: 1 }, 30000), x = r.product, p = IX.p.get(id);
      if (lg !== S.lang) return; // язык уже сменили — ответ на старом языке не нужен
      if (!r.ok) throw new Error('bad');
      if (x && x.id === id && Array.isArray(x.photos)) {
        FULL.set(id, x); FS[id] = 'ok';
        if (p) fill(p, x); else { const n = pmap(x); n.lg = lg; XP.set(id, n); if (r.shop && r.shop.id) XS.set(r.shop.id, r.shop); }
      } else FS[id] = 'no';
    } catch (e) { if (lg !== S.lang) return; FS[id] = e.code === 404 ? 'gone' : 'err'; }
    fullDraw(id);
  }
  const fsClear = () => Object.keys(FS).forEach((k) => { if (FS[k] === 'err' || FS[k] === 'no') delete FS[k]; }); // новый вход на экран — новая попытка
  // дорисовываем на месте: галерея и прокрутка не сбрасываются
  function fullDraw(id) {
    const [r, a] = route().split('/'); if (r !== 'p' || a !== id) return;
    const p = prodById(id), ds = document.getElementById('pdesc'), g = document.querySelector('#app .gallery'), im = g && g.querySelector('img'), ph = g ? [...g.querySelectorAll('.gph')] : [];
    const same = p && ds && !!document.querySelector('#app .usdn') === !!(p.usd && p.price > 0) && (g ? !!im && im.getAttribute('src') === p.photos[0] && ph.length === p.pn - 1 : !p.pn);
    if (!same) { stay(rerender); return; }
    stay(() => { ds.innerHTML = descHtml(p); ph.forEach((x, i) => { x.outerHTML = p.lite ? gph(p) : gimg(p.photos[i + 1]); }); });
  }
  function setLang(l) {
    S.lang = l; save(); FULL.clear(); ORIG.clear(); Object.keys(FS).forEach((k) => delete FS[k]);
    catSeq++; catRun = null; catAgain = false; D.slow = false; loadCatalog(); stay(rerender);
  }
  const noData = () => D.loadErr && !D.products.length; // есть что показать — показываем
  const errBlock = () => '<div class="empty">' + art('offline', '📡') + '<b>' + t('loadFail') + '</b><br>' + t('loadFailS') + '<br><br><button class="btn" style="padding:12px 22px" data-retry="1">' + t('retry') + '</button></div>';
  const staleBar = () => (D.stale || D.slow ? '<div class="stale" role="status"><span>' + t(D.stale ? 'staleNote' : 'slowNet') + '</span><button class="link small" data-retry="1">' + t('retry') + '</button></div>' : '');
  const partBar = () => (D.part && D.loadErr ? '<div class="stale" role="status"><span>' + t('partNote') + '</span><button class="link small" data-retry="1">' + t('retry') + '</button></div>' : '');
  let claimCode = '';
  async function loadMe() {
    if (!tg) return;
    let ce = null;
    if (claimCode) { try { await api('claim', { code: claimCode }); D.joined = true; } catch (e) { ce = e; } claimCode = ''; } // личная ссылка продавца: магазин становится его
    try { const d = await api('me'); meIn(d); D.myProducts = (d.products || []).map(pmap); if (d.joined) D.joined = true; } catch (e) { D.me = { error: true }; }
    if (ce && !D.joined) fail(ce);
    if (wantsOffAsked) { wantsOffAsked = false; wantsOffNow(); }
    if (D.joined) D.shopOrders = null; // заказы, пришедшие до входа продавца
    rerender(); chatMe();
  }
  // из браузера «Открыть в Telegram» ведёт туда же: заявка, кабинет продавца (с личной ссылкой), та же карточка
  const tgLink = (sp) => 'https://t.me/' + BOT + '?startapp=' + sp;
  const tgIntent = () => { const [r, a] = route().split('/'); return r === 'seller' ? (claimCode ? 'c_' + claimCode : (a === 'add' && MM && MM.intent()) || 'seller') : r === 'p' && a ? 'p_' + a : 'home'; };
  // кому некогда заполнять форму: магазин соберём сами по фото и ценам
  const adminSc = () => '<div class="note adminsc">' + t('adminSc') + '<br><a class="btn ghost" data-cl="1" href="https://t.me/savdex_admin" target="_blank" rel="noopener">' + t('adminScBtn') + '</a></div>';
  const needTg = (x) => MM && !MM.ready() ? MM.soon(x) : '<div class="empty">' + art('telegram', '📱') + t('openTg') + '<br><br><a class="btn" style="display:inline-block;padding:12px 22px" href="' + esc(tgLink(tgIntent())) + '">' + t('openTgBtn') + '</a>' + (x ? '<br><br>' + x : '') + '</div>';
  const ordBtn = () => '<button class="btn ghost cbtn" data-go="#orders">' + Is('📦') + t('myOrders') + '</button>';

  // ---------- уведомления ----------
  let toastTimer;
  function toast(text, icon) {
    let el = document.querySelector('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
    el.innerHTML = '<i>' + I(icon || '✅') + '</i><div>' + esc(text) + '</div>';
    el.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
  }
  const fail = (e) => { if (MM && MM.fail(e)) return; toast(t({ fill: 'fill', link: 'badLink', video: 'vBad', 'too big': 'vBig', 'storage full': 'vFull', card: 'badCard', cardname: 'badCardName', nodeliv: 'noDelivT', nopickup: 'noPickT', state: 'stateErr', image: 'badImg', claim: 'eClaim', hasshop: 'eHas', claimadmin: 'eAdm', limit: 'chatLimit', text: 'chatTooLong', geo: 'geoBad', addr: 'geoAddrBad', chatoff: 'chatOff', name: 'badName', auth: 'chatReopen', user: 'admNoOwner' }[e && e.message] || 'err'), '⚠️'); try { tg && tg.HapticFeedback.notificationOccurred('error'); } catch (x) {} };

  // ---------- общие куски ----------
  function header(o) {
    o = o || {};
    const back = o.back ? '<button class="back" data-act="back" aria-label="' + t('chatBack') + '">‹</button>' : '';
    const title = o.title ? '<div class="title">' + esc(o.title) + '</div>' : MM ? MM.logo() : '<div class="logo"><img src="logo.svg" alt="" width="43" height="33"><span>TG-<b>Bozor</b></span></div>';
    const lang = '<div class="lang"><button data-lang="uz" class="' + (S.lang === 'uz' ? 'on' : '') + '">UZ</button><button data-lang="ru" class="' + (S.lang === 'ru' ? 'on' : '') + '">RU</button></div>';
    // кнопка фильтров в поиске — только в большой шапке главной: обычная ссылка в каталог (там своя кнопка фильтров #fbtn)
    const fb = !o.hero ? '' : '<a class="sfb" href="#catalog" aria-label="' + t('catalog') + '"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/></svg></a>';
    const search = o.search ? '<div class="search' + (fb ? ' hasf' : '') + '"><span aria-hidden="true">' + I('🔍') + '</span><input id="q" type="search" enterkeyhint="search" aria-label="' + t('search') + '" placeholder="' + t('searchPh') + '" value="' + esc(o.q || '') + '">' + fb + '</div>' : '';
    const greet = o.hero ? '<div class="greet"><span>' + t('greet') + '</span><b>' + t('greetQ') + '</b></div>' : '';
    if (o.hero) return '<div class="top hero"><div class="toprow">' + title + lang + '</div>' + greet + '</div><div class="hsearch">' + search + '</div>' + staleBar();
    return '<div class="top"><div class="toprow">' + back + title + lang + '</div>' + search + '</div>' + staleBar();
  }
  function tabbar(active) {
    // «Заказы» — в профиле; вкладка «Сообщения» видна всегда (без чата там подсказка и выход в заказы), чтобы панель не прыгала
    // пока корзина пуста — вместо неё «Избранное»; корзина появляется, когда в ней есть товар
    const withCart = cartCount() > 0;
    const tabs = [['home', '🏠', t('home')], ['catalog', '🔍', t('catalog')], withCart ? ['cart', '🛒', t('cart')] : ['favs', '❤️', t('favTab')], ['chats', '💬', t('chats')], ['profile', '👤', t('profile')]].filter((x) => !MM || x[0] === 'favs' || MM.tab(x[0]));
    return '<nav class="tabbar"><div class="in">' + tabs.map((x) => '<button class="tab ' + (active === x[0] ? 'on' : '') + '" data-go="#' + x[0] + '"' + (active === x[0] ? ' aria-current="page"' : '') + '><i aria-hidden="true">' + I(x[1]) + '</i><span class="tl">' + x[2] + '</span>' + (x[0] === 'cart' && cartCount() ? '<em>' + cartCount() + '</em>' : x[0] === 'chats' ? chatTab() : '') + '</button>').join('') + '</div></nav>';
  }
  // картинка проявляется после загрузки; пока грузится — перелив (.shm). Уже загруженные адреса не мигают при повторном render()
  const LD = new Set();
  // в списках — маленькая копия фото с нашего сервера; нет её ещё (свежее фото) — один раз берём оригинал
  const thumb = (u) => (typeof u === 'string' && u.indexOf(API.split('/functions/')[0] + '/') === 0 ? u.replace(/\/files\/photos\/([^?#]+)\.[a-zA-Z0-9]+(?=$|[?#])/, '/files/thumbs/$1.webp') : u);
  const imgSrc = (u) => { const s = thumb(u); return ' src="' + esc(s) + '"' + (s !== u ? ' data-orig="' + esc(u) + '"' : ''); };
  const pic = (p, cls) => { const u = p.photos && p.photos[0]; if (!u) return I(p.e); const ld = LD.has(u) || LD.has(thumb(u)); return (ld ? '' : '<span class="shm"></span>') + '<img class="' + (cls || 'im') + ' fd' + (ld ? ' ld' : '') + '" loading="lazy"' + imgSrc(u) + ' alt="">'; };
  const imgDone = (e) => { const im = e.target; if (!im || im.tagName !== 'IMG') return; const orig = e.type === 'error' && im.getAttribute('data-orig'); if (orig) { im.removeAttribute('data-orig'); im.src = orig; return; } if (!im.classList.contains('fd')) return; if (e.type === 'load') LD.add(im.getAttribute('src')); im.classList.add('ld'); const s = im.previousElementSibling; if (s && s.classList.contains('shm')) s.remove(); };
  document.addEventListener('load', imgDone, true); document.addEventListener('error', imgDone, true);
  // ролик не качается, пока покупатель не нажал ▶ (бережём трафик)
  const vtag = (p) => '<video class="pv" src="' + esc(p.video) + '"' + (p.photos[0] ? ' poster="' + esc(p.photos[0]) + '" preload="none"' : ' preload="metadata"') + ' controls playsinline></video>';
  const VHOST = [['youtu', 'YouTube'], ['instagram', 'Instagram'], ['tiktok', 'TikTok'], ['t.me', 'Telegram']];
  const vbtn = (p) => p.vlink ? '<button class="chip" data-vlink="' + esc(p.vlink) + '">' + Is('▶') + t('watch') + ' · ' + (VHOST.find((h) => p.vlink.indexOf(h[0]) > 0) || ['', ''])[1] + '</button>' : '';
  // дата объявления из created_at каталога; нет даты — нет строки. Месяцы uz свои: Chrome отдаёт «2026 M12 11»
  const UZM = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
  const dayNo = (d) => Math.round(new Date(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  function when(p) {
    if (!p.created) return '';
    const d = new Date(p.created), now = new Date(), n = dayNo(now) - dayNo(d), y = d.getFullYear() !== now.getFullYear();
    if (n === 0) return t('today');
    if (n === 1) return t('yesterday');
    return S.lang === 'uz' ? (y ? d.getFullYear() + '-yil ' : '') + d.getDate() + '-' + UZM[d.getMonth()] : d.toLocaleDateString('ru-RU', y ? { day: 'numeric', month: 'long', year: 'numeric' } : { day: 'numeric', month: 'long' });
  }
  const fresh = (p) => p.created > 0 && dayNo(new Date()) - dayNo(new Date(p.created)) < 7;
  // чип «За неделю» есть, только если он что-то отсеивает и что-то оставляет
  const weekChip = () => { const n = D.products.filter(fresh).length; return F.week || (n > 0 && n < D.products.length) ? '<button class="chip ' + (F.week ? 'on' : '') + '" data-flt="week" aria-pressed="' + !!F.week + '">' + t('fWeek') + '</button>' : ''; };
  // телефон в названии не показываем в карточке (формат узбекских номеров; цены без «сум» под него не попадают)
  // без (?<!…): айфоны с iOS до 16.4 такой файл не читают целиком
  const TELRE = /(^|[^\d+])(?:(?:тел(?:ефон)?|tel(?:efon)?)[\s.:]*)?(?:\+?998[\s().-]*)?\(?(?:20|33|50|55|6[1-9]|7[0-9]|88|9[0134579])\)?[\s().-]*\d{3}[\s.-]*\d{2}[\s.-]*\d{2}(?!\d)(?!\s*(?:сум|so.m|sum|\$))/gi;
  const noTel = (s) => String(s).replace(TELRE, '$1').replace(/\(\s*\)/g, '').replace(/\s{2,}/g, ' ').replace(/^[\s,.;:|\/-]+|[\s,;:|\/(-]+$/g, '') || String(s);
  // на странице убираем номер, только если он есть в контакте магазина (кнопки связи), иначе он бы пропал совсем
  const h1Name = (p, sh) => { const c = String(sh.contact || '').replace(/\D/g, ''); return String(L(p)).match(TELRE) && L(p).match(TELRE).every((x) => c.includes(x.replace(/\D/g, '').slice(-9))) ? noTel(L(p)) : L(p); };
  // заглушка вместо фото: значок категории в цветах базара
  const noPhoto = (p) => (window.bzNoPhoto ? window.bzNoPhoto({ icon: window.bzCat ? window.bzCat(BZ, p.cat) : 'i-package', kind: MM ? MM.kind(p) : isJ(p) ? 'job' : isS(p) ? 'svc' : 'goods', lang: S.lang }) : I(p.e));
  // в списке: фото, цена, название, одна строка «город · когда» (нет города — продавец вместо него), кнопка
  function card(p) {
    const sh = shopById(p.shop) || {};
    const inCart = S.cart.some((c) => c.pid === p.id);
    const sale = p.old ? '<span class="badge">−' + Math.round((1 - p.price / p.old) * 100) + '%</span>' : '';
    const seen = S.seen.includes(p.id);
    const ct = (MM && MM.city(p)) || sh.city, who = ct ? cityName(ct) : AUTOSH.test(sh.name || '') ? '' : sh.name || '', date = when(p); // длинное имя сокращается, дата видна целиком
    const line = who || date ? '<div class="pshop">' + (who ? '<span>' + esc(who) + '</span>' : '') + (date ? '<b>' + (who ? ' · ' : '') + date + '</b>' : '') + '</div>' : '';
    return '<div class="card" data-go="#p/' + p.id + '"><div class="pic"' + tint(sh) + '>' + ((p.photos && p.photos[0]) || p.pn > 0 ? pic(p) : noPhoto(p)) + sale + (p.video || p.vlink ? '<span class="vb">' + I('▶') + '</span>' : '') + (seen ? '<span class="seen" aria-hidden="true">' + t('seen') + '</span>' : '') + favBtn(p.id, 'fav') + '</div><div class="ci">' +
      '<div class="price' + (p.price > 0 ? '' : ' neg') + '">' + pr(p) + '</div>' + (p.old ? '<div class="old">' + money(p.old) + '</div>' : '') +
      '<div class="pname">' + esc(noTel(L(p))) + (seen ? '<span class="vh"> · ' + t('seen') + '</span>' : '') + '</div>' + (MM ? MM.cline(p) : '') + line + (isTop(p) ? '<div class="adtag">' + t('adMark') + '</div>' : '') +
      '<div class="cfoot">' +
      (isS(p) || !(p.price > 0) ? '<button class="addbtn in" data-go="#p/' + p.id + '" aria-label="' + t('svcMore') + '"><span aria-hidden="true">→</span><span class="abl" aria-hidden="true">' + t('btnMore') + '</span></button>' : !linked(sh) ? msgIco(p, sh) : p.stock > 0 ? '<button class="addbtn ' + (inCart ? 'in' : '') + '" data-add="' + p.id + '" aria-label="' + (inCart ? t('inCart') : t('add')) + '"><span aria-hidden="true">' + (inCart ? '✓' : '+') + '</span></button>' : '<div class="small muted">—</div>') + '</div></div></div>';
  }
  const grid = (list) => list.length ? '<div class="grid">' + list.map(card).join('') + '</div>' : '<div class="empty">' + art('search', '🔎') + t('nothing') + '</div>';
  // постепенная отрисовка длинного списка: первые PGN карточек, остальные порциями при прокрутке
  const PGN = 40, PGMAX = 120, PG = { k: '', n: 0, list: [], fn: null };
  const pgMoreTxt = () => t('more') + ' (' + (PG.list.length - PG.n) + ')';
  const pgMoreBtn = () => '<div class="pgm" id="pgm"><button class="btn ghost" data-more="1">' + pgMoreTxt() + '</button></div>';
  function pgrid(list, fn, cls) {
    if (!list.length) return grid(list);
    PG.fn = fn || card;
    // ключ = экран + поиск + сортировка + фильтры; сменился — снова первые PGN
    const k = route() + '|' + (V._q || '') + '|' + sortMode + '|' + cityF + '|' + (F.sale ? 1 : 0) + '' + (F.video ? 1 : 0) + (F.week ? 'w' : '') + '|' + F.lo + '-' + F.hi + (MM ? MM.key() : '');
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
  // all sizes and colours of one product share one stock (the server counts them together)
  const inCartQ = (pid) => S.cart.reduce((a, c) => a + (c.pid === pid ? c.q : 0), 0);
  const overStock = (pid) => { const p = prodById(pid); return !!p && inCartQ(pid) > p.stock; };
  const overAny = () => S.cart.some((c) => avail(c) && overStock(c.pid));
  const stockMsg = (p) => t(p.stock > 0 ? 'stockLeft' : 'stockOut').replace('{p}', () => L(p)).replace('{n}', p.stock);
  function addToCart(pid, v) {
    { const p0 = prodById(pid); if (p0 && !(p0.price > 0)) { toast(t('negot'), '💬'); return; } }
    const p = prodById(pid); if (!p) return;
    if (isS(p) || !linked(shopById(p.shop))) { location.hash = '#p/' + pid; return; }
    if (p.vars.length && !v) { location.hash = '#p/' + pid; return; }
    const ex = S.cart.find((c) => c.pid === pid && c.v === (v || ''));
    if (inCartQ(pid) >= p.stock) { toast(stockMsg(p), '⚠️'); return; }
    if (ex) ex.q++; else S.cart.push({ pid: pid, v: v || '', q: 1, nm: [p.uz, p.ru] });
    save(); haptic('medium'); toast(t('added')); render(); cartFx(pid);
  }

  // ---------- доставка и оплата ----------
  const DC = CITIES.slice(0, -1);
  const dcName = (c) => (c === '*' ? t('dOther') : cityName(c));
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
    return '<div class="terms"><b>' + t('dTerms') + '</b>' + (l.length ? l.map((d) => '<div>' + Is('🚚') + esc(dcName(d.c)) + '<span>' + (+d.p ? money(d.p) : t('free')) + '</span></div>').join('') + (sh.free_from > 0 ? '<div>' + Is('🎁') + t('freeFrom').replace('%', money(sh.free_from)) + '</div>' : '') + (sh.pickup === false ? '' : '<div>' + Is('🏪') + t('pickup') + '<span>✓</span></div>') : '<div>' + Is('🚚') + t('delivery') + '<span>' + t('byShop') + '</span></div>') + (sh.pay_card ? '<div>' + Is('💳') + t('canCard') + '</div>' : '') + '</div>';
  }
  const delRow = (o) => (o.way === 'pickup' || o.delivery === undefined ? '' : Is('🚚') + t('delivery') + ': ' + (o.delivery === null ? t('byShop') : +o.delivery ? money(o.delivery) : t('free')) + '<br>');
  const card4 = (n) => String(n).replace(/(\d{4})(?=\d)/g, '$1 ');
  // ref: 'id:<заказ>' в Telegram или 'key:<ключ>' для заказа с сайта
  function payBlock(o, ref) {
    if (o.status === 'cancel') return o.pay && o.pay !== 'none' ? '<div class="note" style="margin:10px 0 0">' + Is('💳') + t('payCancel') + '</div>' : '';
    if (o.pay === 'ok') return '<div class="payok">' + Is('✅') + t('rcOk') + '</div>';
    const sent = o.pay === 'sent' ? '<div class="payok wait">' + Is('🧾') + t('rcSent') + '</div>' : '';
    if (!o.card) return sent;
    const inp = '<input type="file" accept="image/*" data-rc="' + esc(ref) + '" hidden>';
    if (sent) return sent + '<label class="link small" style="display:inline-block;margin-top:6px">' + th(t('againRc')) + inp + '</label>';
    return '<div class="paybox"><b>' + Is('💳') + t('payTo') + ' · ' + money(o.total) + '</b><div class="linkbox"><code>' + card4(esc(o.card.n)) + '<br><span class="small muted">' + esc(o.card.name) + '</span></code><button class="chip on" data-copy="' + esc(o.card.n) + '" data-cp="cardCopied">' + t('copy') + '</button></div><div class="small muted">' + (o.way !== 'pickup' && o.delivery === null ? Is('🚚') + t('payAsk') + '<br>' : '') + t('payWarn') + '</div><label class="btn" style="display:block;margin-top:10px;padding:11px">' + th(t('sendRc')) + inp + '</label></div>';
  }
  const rcView = (o) => (o.receipt_url ? '<details class="rc"><summary>' + t('rcCheck') + '</summary><img loading="lazy" src="' + esc(o.receipt_url) + '" alt=""></details>' : '');
  function paySeller(o) {
    if (o.pay === 'ok') return '<div class="payok">' + Is('✅') + t('rcOk') + '</div>' + rcView(o);
    if (o.pay !== 'sent') return '';
    return '<div class="paybox">' + Is('🧾') + t('rcWarn') + rcView(o) + '<div class="obtns"><button class="btn" data-paychk="' + o.id + ':1">' + t('rcYes') + '</button><button class="btn danger" data-paychk="' + o.id + ':0">' + t('rcNo') + '</button></div></div>';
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

  // ---------- ТОП объявления за Telegram Stars (products/payments/CONTRACT.md) ----------
  // Режим решает сервер (payPlans.mode). Пока он off, у продавца на экране ничего не появляется и не перерисовывается.
  Object.assign(T.uz, {
    topBtn: 'TOPga chiqarish', topUntil: 'TOPda: {d}gacha', topName: 'E’lonni TOPga chiqarish',
    topDays: '{n} kun', topNote: 'To‘lov Telegram yulduzlari bilan. {n} davomida boshqalardan yuqorida ko‘rsatiladi, xaridorlar sonini va’da qilmaymiz',
    topMark: 'Kartochkada «Reklama» belgisi bo‘ladi. Narx bo‘yicha saralashda tartib o‘zgarmaydi.', topAdds: 'Yangi kunlar qolgan muddatga qo‘shiladi.',
    topTest: 'Sinov rejimi: tugmani faqat adminlar ko‘radi, narxi 1 yulduz.', topTerms: 'Shartlar va qaytarish: botda /terms va /paysupport', topPay: 'To‘lash · {n} ⭐', topOpen: 'Hisob ochilmoqda…',
    topWait: 'To‘lov tekshirilmoqda…', topLate: 'To‘lov hali tasdiqlanmadi. Yulduzlar yechilgan bo‘lsa, ikkinchi marta to‘lamang: e’lon TOPga chiqqach, bot xabar beradi.',
    topCancel: 'To‘lov bekor qilindi', topFail: 'To‘lov o‘tmadi', topBad: 'To‘lov hisobga olinmadi. @savdex_admin ga yozing', topOff: 'To‘lovlar hozir o‘chirilgan',
    topClose: 'Yopish', topFree: 'TOP bepul (admin)', topDel: 'TOPdan olish', topDelQ: 'TOP olib tashlansinmi? To‘langan kunlar ham yo‘qoladi.', topDeld: 'TOPdan olindi',
    adMark: 'Reklama', paysT: 'To‘lovlar', paysNo: 'Hali to‘lovlar yo‘q', paysBack: 'Pulni qaytarish', paysBackQ: '{n} qaytarilsinmi? E’londan to‘langan TOP kunlari olinadi.', paysBacked: 'Qaytarildi', paysBackQm: '{n} qaytarilsinmi?',
    paysSt: { new: 'Kutilmoqda', paid: 'To‘langan', refunded: 'Qaytarilgan', canceled: 'Bekor qilingan', mismatch: 'Mos kelmadi' }
  });
  Object.assign(T.ru, {
    topBtn: 'Поднять в ТОП', topUntil: 'В ТОПе до {d}', topName: 'Поднять объявление в ТОП',
    topDays: '{n}', topNote: 'Оплата звёздами Telegram. Показ выше других {n}, число покупателей не обещаем',
    topMark: 'На карточке будет пометка «Реклама». При сортировке по цене порядок не меняется.', topAdds: 'Новые дни добавятся к оставшемуся сроку.',
    topTest: 'Тестовый режим: кнопку видят только админы, цена 1 звезда.', topTerms: 'Условия и возврат: команды /terms и /paysupport в боте', topPay: 'Оплатить · {n} ⭐', topOpen: 'Открываю счёт…',
    topWait: 'Проверяю оплату…', topLate: 'Оплата ещё не подтверждена. Если звёзды списались, второй раз не платите: когда объявление поднимется, бот напишет.',
    topCancel: 'Оплата отменена', topFail: 'Оплата не прошла', topBad: 'Платёж не засчитан. Напишите @savdex_admin', topOff: 'Платежи сейчас выключены',
    topClose: 'Закрыть', topFree: 'ТОП бесплатно (админ)', topDel: 'Снять из ТОПа', topDelQ: 'Снять ТОП? Оплаченные дни тоже пропадут.', topDeld: 'ТОП снят',
    adMark: 'Реклама', paysT: 'Платежи', paysNo: 'Платежей пока нет', paysBack: 'Вернуть оплату', paysBackQ: 'Вернуть {n}? Оплаченные дни ТОПа у объявления снимутся.', paysBacked: 'Оплата возвращена', paysBackQm: 'Вернуть {n}?',
    paysSt: { new: 'Ждёт оплаты', paid: 'Оплачен', refunded: 'Возвращён', canceled: 'Отменён', mismatch: 'Не совпал' }
  });
  const daysTxt = (n) => (S.lang === 'uz' ? t('topDays').replace('{n}', n) : n + ' ' + (n % 10 === 1 && n % 100 !== 11 ? 'день' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'дня' : 'дней'));
  const dayTxt = (ms) => { const d = new Date(ms); return S.lang === 'uz' ? d.getDate() + '-' + UZM[d.getMonth()] : d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' }); };
  const untilTxt = (ms) => t('topUntil').replace('{d}', dayTxt(ms));
  const TOPP = {}; // id товара → ответ payPlans; пока ответа нет (или сбой) mode = off
  let TS = null, PAYS = null; // TS — лист оплаты { pid, plan, step }; PAYS — админский список: null | 'load' | 'err' | массив
  const topHere = (pid) => { const r = route(); return r === 'p/' + pid || (r === 'seller/edit-p' && editId === pid); };
  async function loadTop(pid) {
    TOPP[pid] = { mode: 'off' };
    try { const r = await api('payPlans', { pid: pid }, 20000); if (!r || !Array.isArray(r.plans)) return; TOPP[pid] = r; if (r.mode !== 'off' && topHere(pid)) stay(rerender); } catch (e) { TOPP[pid] = { mode: 'off', err: 1 }; }
  }
  // блок на странице товара и в форме своего объявления: кнопка продавца и бесплатный ТОП админа
  function topBox(p) {
    if (!tg || !D.me || p.status !== 'ok') return '';
    let h = '', shown = false;
    const own = ownShop(p.shop);
    if (own || D.me.admin) { // админ видит оплату на любом товаре только в пробном режиме
      if (!TOPP[p.id]) loadTop(p.id);
      const x = TOPP[p.id];
      if (x.mode === 'test' || (own && x.mode !== 'off')) { const u = Date.parse(x.top_until) || 0; shown = u > Date.now(); h += (shown ? '<div class="topu">' + Is('⭐') + untilTxt(u) + '</div>' : '') + '<button class="btn" data-tp="open:' + p.id + '">' + Is('⭐') + t('topBtn') + '</button>'; }
    }
    if (D.me.admin) {
      const c = IX.p.get(p.id) || p;
      h += '<div class="small muted">' + t('topFree') + (isTop(c) && !shown ? ' · ' + untilTxt(c.top) : '') + '</div><div class="topfree">' + [3, 7, 30].map((n) => '<button class="chip" data-tp="free:' + p.id + ':' + n + '">' + daysTxt(n) + '</button>').join('') + '<button class="chip" data-tp="free:' + p.id + ':0">' + t('topDel') + '</button></div>';
    }
    return h && '<div class="topbox">' + h + '</div>';
  }
  function topApply(pid, until) { // срок изменился: карточка и порядок каталога
    const ms = Date.parse(until) || 0;
    [IX.p.get(pid), XP.get(pid)].forEach((p) => { if (p) p.top = ms; });
    if (TOPP[pid]) TOPP[pid].top_until = until;
    IX.home = null; stay(rerender); loadCatalog(1);
  }
  function topDraw() {
    const x = TS; if (!x || G !== x) return;
    let s = $id('sheet'); if (!s) { s = document.createElement('div'); s.id = 'sheet'; document.body.appendChild(s); }
    $app.inert = true;
    const info = TOPP[x.pid], p = prodById(x.pid), plan = info.plans.find((y) => y.id === x.plan) || info.plans[0];
    const close = (k) => '<button class="btn ghost" data-ch="gclose">' + t(k) + '</button>';
    let h = '<b class="sht">' + Is('⭐') + t('topName') + '</b><div class="small muted shn">' + esc(p ? noTel(L(p)) : '') + '</div>';
    if (x.step === 'wait') h += '<div class="empty shw" role="status"><div class="spin"></div>' + t('topWait') + '</div><div class="shb">' + close('topClose') + '</div>';
    else if (x.step) h += '<div class="note topmsg" role="alert">' + t(x.step === 'bad' ? 'topBad' : 'topLate') + '</div><div class="shb">' + close('topClose') + '</div>';
    else h += (info.mode === 'test' ? '<div class="note topmsg">' + t('topTest') + '</div>' : '') +
      '<div class="topplans">' + info.plans.map((y) => '<button data-tp="plan:' + esc(y.id) + '" aria-pressed="' + (y === plan) + '"' + (x.busy ? ' disabled' : '') + '><span>' + daysTxt(y.days) + '</span><b>' + +y.stars + ' ' + I('⭐') + (y.uzs > 0 ? '<small>≈ ' + money(y.uzs) + '</small>' : '') + '</b></button>').join('') + '</div>' +
      '<p class="topnote">' + t('topNote').replace('{n}', daysTxt(plan.days)) + '.</p><p class="small muted">' + t('topMark') + ' ' + t('topTerms') + '.' + (Date.parse(info.top_until) > Date.now() ? ' ' + t('topAdds') : '') + '</p>' +
      '<div class="shb">' + close('chatCancel') + '<button class="btn" data-tp="pay"' + (x.busy ? ' disabled' : '') + '>' + (x.busy ? t('topOpen') : th(t('topPay').replace('{n}', +plan.stars))) + '</button></div>';
    s.innerHTML = '<div class="shbg" data-ch="gclose"></div><div class="shp" role="dialog" aria-modal="true" aria-label="' + t('topName') + '">' + h + '</div>';
    const f = s.querySelector('[aria-pressed=true]:not([disabled]),.shb button:not([disabled])'); if (f) try { f.focus({ preventScroll: true }); } catch (e) {}
  }
  async function topPay() {
    const x = TS; if (!x || x.busy) return; x.busy = true; topDraw();
    try {
      const r = await api('payStart', { pid: x.pid, plan: x.plan }, 20000);
      if (G !== x) return; // лист закрыли, пока открывался счёт: окно оплаты не показываем
      if (!r.link || !r.pay_id) throw new Error('bad pay');
      let inv = false; try { inv = !!tg.openInvoice && tg.isVersionAtLeast('6.1'); } catch (e) {}
      if (!inv) { tg.openTelegramLink(r.link); topWait(x, r.pay_id); return; } // старый Telegram: счёт открывается ссылкой, ответа окна не будет
      tg.openInvoice(r.link, (st) => {
        if (st === 'paid' || st === 'pending') { topWait(x, r.pay_id); return; }
        x.busy = false; toast(t(st === 'failed' ? 'topFail' : 'topCancel'), '⚠️'); topDraw();
      });
    } catch (e) {
      x.busy = false;
      if (e.message === 'pay_off') { TOPP[x.pid] = { mode: 'off' }; if (G === x) sheetClose(); toast(t('topOff'), '⚠️'); stay(rerender); } else { fail(e); topDraw(); }
    }
  }
  // подтверждение приходит боту не мгновенно: спрашиваем до 30 секунд; лист можно закрыть, итог покажет уведомление
  async function topWait(x, payId) {
    x.step = 'wait'; topDraw();
    let st = '';
    for (const end = Date.now() + 30000; Date.now() < end; await wait(2000)) {
      let r = null; try { r = await api('payStatus', { pay_id: payId }, 8000); } catch (e) {}
      st = (r && r.status) || '';
      if (st === 'paid') { haptic('medium'); if (G === x) sheetClose(); toast(untilTxt(Date.parse(r.top_until)), '⭐'); topApply(x.pid, r.top_until); return; }
      if (st && st !== 'new') break;
    }
    x.step = st && st !== 'new' ? 'bad' : 'late';
    if (G === x) topDraw(); else toast(t(x.step === 'bad' ? 'topBad' : 'topLate'), '⚠️');
  }
  async function topFree(pid, days, el) {
    if (!days && !confirm(t('topDelQ'))) return;
    el.disabled = true;
    try { const r = await api('topSet', { pid: pid, days: days }); toast(days ? untilTxt(Date.parse(r.top_until)) : t('topDeld'), '⭐'); topApply(pid, r.top_until); } catch (e) { fail(e); el.disabled = false; }
  }
  const payAmt = (x) => (x.currency === 'XTR' ? x.amount + ' ⭐' : money(x.amount));
  async function loadPays() {
    PAYS = 'load';
    try { PAYS = (await api('payList', null, 20000)).payments || []; } catch (e) { PAYS = 'err'; }
    if (route() === 'admin') stay(render);
  }
  function paysHtml() {
    if (PAYS === null) loadPays();
    const l = Array.isArray(PAYS) ? PAYS : null;
    return '<div class="h2" style="margin-top:16px">' + t('paysT') + (l ? ' (' + l.length + ')' : '') + '</div>' +
      (PAYS === 'err' ? '<div class="small muted">' + t('loadFail') + ' <button class="link" data-tp="pays">' + t('retry') + '</button></div>' : !l ? loading() : !l.length ? '<div class="muted small">' + t('paysNo') + '</div>' :
        '<div class="olist">' + l.map((x) => '<div class="ocard pay"><div class="oh"><b>' + th(payAmt(x)) + ' · ' + daysTxt(x.days) + '</b><span class="st ' + ({ paid: 'done', new: 'new', mismatch: 'accepted' }[x.status] || 'cancel') + '">' + (t('paysSt')[x.status] || esc(x.status)) + '</span></div><div class="oi">' + esc((S.lang === 'uz' ? x.product_title_uz || x.product_title_ru : x.product_title_ru || x.product_title_uz) || '—') + '<br>' + Is('🏪') + esc(x.shop_name || '') + '<br><span class="muted">' + admAt(x.paid_at || x.created_at) + ' · ' + esc(x.provider) + '</span></div>' +
          (x.status === 'paid' || x.status === 'mismatch' ? '<div class="obtns"><button class="btn danger" data-tp="back:' + esc(x.id) + '">' + t('paysBack') + '</button></div>' : '') + '</div>').join('') + '</div>');
  }
  async function payBack(id, el) {
    const x = Array.isArray(PAYS) && PAYS.find((y) => y.id === id); if (!x || !confirm(t(x.status === 'mismatch' ? 'paysBackQm' : 'paysBackQ').replace('{n}', payAmt(x)))) return;
    el.disabled = true;
    try { const r = await api('payRefund', { pay_id: id }, 30000); x.status = r.status || 'refunded'; toast(t('paysBacked')); stay(render); loadCatalog(1); } catch (e) { fail(e); el.disabled = false; }
  }
  window.addEventListener('hashchange', () => { if (PAYS !== 'load') PAYS = null; Object.keys(TOPP).forEach((k) => { if (TOPP[k].err) delete TOPP[k]; }); });
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-tp]'); if (!el || el.disabled) return;
    const [k, id, n] = el.dataset.tp.split(':');
    if (k === 'open') { const x = TOPP[id]; if (!x || !x.plans.length) return; TS = G = { pid: id, plan: x.plans[0].id, step: '', back: el }; topDraw(); }
    else if (k === 'plan') { if (TS) { TS.plan = id; topDraw(); } }
    else if (k === 'pay') topPay();
    else if (k === 'free') topFree(id, +n, el);
    else if (k === 'back') payBack(id, el);
    else { loadPays(); stay(render); }
  });

  // ---------- экраны ----------
  const V = {};
  // баннеры и категории не зависят от ответа сервера: показываем сразу, чтобы экран не прыгал
  const bnImg = (k, lazy) => '<span class="be" aria-hidden="true"><img src="' + (V2 ? '../g/' : 'g/') + 'banners/' + BZ + '-' + k + '.svg" width="72" height="72" alt=""' + (lazy ? ' loading="lazy"' : '') + '></span>';
  // на корневой главной вместо строки-подсказки — пять базаров (высота та же, поиск/категории/баннер/товары не сдвигаются, D129)
  const BZS = [['mebel', 'tg_mebel_bot', 'Mebel', 'Мебель'], ['texnika', 'texnikabozoruz_bot', 'Texnika', 'Техника'], ['material', 'materialbozor_bot', 'Material', 'Материалы'], ['dizayn', 'dizaynbozor_bot', 'Dizayn', 'Дизайн'], ['it', 'itbozor_bot', 'IT', 'IT']];
  const bzRow = () => '<nav class="bzrow" aria-label="' + t('bzNav') + '">' + BZS.map((b) => '<a ' + (tg ? 'data-cl="1" href="https://t.me/' + b[1] + '?startapp=home--hub"' : 'href="' + b[0] + '/"') + '>' + (S.lang === 'uz' ? b[2] : b[3]) + '</a>').join('') + '</nav>';
  // объёмная картинка; не загрузилась — показывается прежний значок
  const p3 = (k, lazy) => '<img class="p3" src="../g/a/' + k + '.webp" alt="" decoding="async"' + (lazy ? ' loading="lazy"' : '') + ' onerror="this.parentNode.classList.add(\'no3\');this.remove()">';
  const b3 = (k) => '<span class="b3i" aria-hidden="true">' + p3('b_' + BZ + '_' + k) + '</span>';
  // большая шапка-баннер под поиском (владелец, 27.12): первый баннер ленты крупно, с картинкой на весь блок
  const homeHero = () => {
    if (!V2) return '';
    return '<div class="uhero" data-go="#catalog"><span class="uimg" aria-hidden="true">' + p3('hero_' + BZ) + '</span><b>' + t('greetQ') + '</b><small>' + t('banner1s') + '</small><span class="ugo">' + t('bGo1') + ' ›</span></div>';
  };
  const homeBanners = () => {
    const sellerFirst = V2 && ['mebel', 'texnika', 'material'].includes(MK.id); // вход продавца виден сразу
    const buy = '<div class="banner b1" data-go="#catalog"><span class="bnew">' + t('bNew') + '</span><b>' + t('banner1') + '</b><small>' + t('banner1s') + '</small><span class="bgo">' + t('bGo1') + ' →</span>' + (V2 ? '' : bnImg('buy')) + '</div>';
    const open = '<div class="banner b2" data-go="#seller"><b>' + t('banner2') + '</b><small>' + t('banner2s') + '</small><span class="bgo">' + t('bGo2') + ' →</span>' + (V2 ? b3('seller') : bnImg('seller', !sellerFirst)) + '</div>';
    const share = '<div class="banner b3" data-go="#seller"><b>' + t('banner3') + '</b><small>' + t('banner3s') + '</small><span class="bgo">' + t('bGo3') + ' →</span>' + (V2 ? b3('share') : bnImg('share', 1)) + '</div>';
    return '<div class="banners">' + (V2 ? open : sellerFirst ? open + buy : buy + open) + share + '</div>' +
      '<div class="dots" aria-hidden="true"><i class="on"></i><i></i>' + (V2 ? '' : '<i></i>') + '</div>' +
      (V2 ? '<div class="bhint"><span>' + t('buyHint') + '</span><button class="chip" data-sharehome="1">' + Is('🔗') + t('shareBz') + '</button></div>'
        : '<div class="bhint bzhint">' + bzRow() + '<button class="chip" data-sharehome="1" aria-label="' + t('shareBz') + '" title="' + t('shareBz') + '">' + Is('🔗') + '</button></div>');
  };
  // как в макете: первые 8 категорий (2 ряда по 4); все остальные — по ссылке «Barchasi →» и в каталоге
  // категории всегда сразу под поиском: крупные значки в два ряда, вбок листаются (владелец, 25.12)
  // длинные слова не наезжают на соседнюю плитку: мягкий перенос или чуть уже буквы
  const catName = (s) => esc(s).replace(/(металло|пило|автома|avtomat)(?=прокат|материал|тизац|lashtir)/gi, '$1&shy;');
  const catTop = (l) => '<div class="cattop"><div class="h2">' + t('cats') + '<a href="#catalog">' + t('seeAll') + ' →</a></div><div class="chips homecats">' + l.map((c) => '<button class="cat' + (/[^\s\/-]{12,}/.test(L(c)) ? ' lw' : '') + '" data-go="#catalog/' + esc(c.id) + '"><i>' + CI(c) + (V2 ? p3('c_' + BZ + '_' + c.id, l.indexOf(c) > 9) : '') + '</i>' + catName(L(c)) + '</button>').join('') + '</div></div>';
  const homeCats = () => catTop(CATS.filter((c) => !NOC.includes(c.id)));
  // «Популярное»: по просмотрам (или продажам), без того, что уже стоит в «Новинках»; меньше 4 таких — блока нет
  const popular = (list) => { const skip = new Set(topFirst(list.slice().sort(mediaFirst((a, b) => b.created - a.created))).slice(0, 6)), w = (p) => p.views || p.sold; const l = list.filter((p) => w(p) > 0 && !skip.has(p)).sort((a, b) => w(b) - w(a)).slice(0, 6); return l.length < 4 ? [] : l; };
  const recentBlock = () => { const l = S.recent.map(prodById).filter(Boolean); return l.length ? '<div class="sec"><div class="h2">' + t('recentT') + '<button class="link small" data-rclear="1">' + t('recentClear') + '</button></div><div class="rstrip">' + l.map(card).join('') + '</div></div>' : ''; };
  document.addEventListener('click', (e) => { if (!e.target.closest('[data-rclear]')) return; S.recent = []; save(); render(); });
  V.home = () => {
    const banners = homeBanners(), cats = homeCats();
    if (!D.loaded && !D.part) return header({ search: true, hero: true }) + cats + banners + '<div class="sec" aria-busy="true"><div class="h2">' + t('newest') + '</div>' + skelGrid(4) + '</div>' + rulesFoot() + tabbar('home');
    if (noData()) return header({ search: true, hero: true }) + errBlock() + cats + banners + rulesFoot() + tabbar('home');
    // списки главной считаем один раз на каталог, а не на каждую перерисовку
    const H = IX.home || (IX.home = (() => {
      const list = D.products.filter((p) => !p.dup && !isS(p)), svc = D.products.filter((p) => !p.dup && isS(p)).sort(mediaFirst((a, b) => b.created - a.created));
      return { list: list, jobs: topFirst(svc.filter(isJ)), srv: topFirst(svc.filter((p) => !isJ(p))), newest: topFirst(list.slice().sort(mediaFirst((a, b) => b.created - a.created))).slice(0, 10), pop: popular(list) };
    })());
    const list = H.list, jobs = H.jobs, srv = H.srv;
    const sb = (id, ico) => '<button class="svcb" data-go="#catalog/' + id + '"><i>' + I(ico) + '</i><div><b>' + K(id, 'T') + '</b><small>' + K(id, 'Lead') + '</small></div></button>';
    const tiles = '<div class="sec tilesec"><div class="svcrow tiles">' + sb(SVC, '🛠️') + sb(JOB, '💼') + '</div></div>';
    const svcBlock = '<div class="sec" style="padding-top:0">' +
      (srv.length ? '<div class="h2">' + t('svcT') + '<a href="#catalog/' + SVC + '">' + t('seeAll') + ' →</a></div>' + grid(srv.slice(0, 4)) : '') +
      (jobs.length ? '<div class="h2" style="margin-top:14px">' + t('jobT') + '<a href="#catalog/' + JOB + '">' + t('seeAll') + ' →</a></div>' + grid(jobs.slice(0, 4)) : '') + '</div>';
    const newest = H.newest, pop = H.pop;
    // магазины и «Популярное» по первой порции не считаем: список целиком другой
    if (!list.length && !D.part) return header({ search: true, hero: true }) + cats + banners + tiles + svcBlock + '<div class="empty">' + art('shop', '🏪') + '<b>' + t('empty') + '</b><br>' + t('emptyS') + '<br><br><button class="btn" style="padding:12px 22px" data-go="#seller">' + t('becomeSeller') + '</button></div>' + rulesFoot() + tabbar('home');
    return header({ search: true, hero: true }) + partBar() + cats + banners + tiles +
      (!list.length ? '' : '<div class="sec newest"><div class="h2">' + t('newest') + '<a href="#catalog">' + t('seeAll') + ' →</a></div>' + grid(newest.slice(0, 6)) + '</div>') + recentBlock() + svcBlock +
      (IX.shops.length && !D.part ? '<div class="sec"><div class="h2">' + t('shops') + '</div><div class="chips" style="padding:0">' + IX.shops.slice(0, 20).map((s) => '<button class="chip" data-go="#shop/' + esc(s.id) + '">' + I(s.emoji || '🏪') + ' ' + esc(snm(s)) + '</button>').join('') + (IX.shops.length > 20 ? '<button class="chip on" data-go="#shops">' + t('allShops') + ' ›</button>' : '') + '</div></div>' : '') +
      (pop.length && !D.part ? '<div class="sec"><div class="h2">' + t('popular') + '</div>' + grid(pop) + '</div>' : '') + rulesFoot() + tabbar('home');
  };
  const shopRow = (s) => '<button class="srow" data-go="#shop/' + esc(s.id) + '"><span class="se" style="background:' + color(s) + '">' + I(s.emoji || '🏪') + '</span><span class="sn"><b>' + esc(snm(s)) + '</b><small>' + esc(cityLbl(s)) + (hasRev(s) ? ' · ' + Io('★', 'st-ic') + ' ' + r1(s) + ' (' + +s.reviews + ')' : '') + ' · ' + plural(IX.cnt.get(s.id) || 0) + '</small></span><i aria-hidden="true">›</i></button>';
  V.shops = () => {
    const h = header({ back: true, title: t('allShops') });
    if (!D.loaded) return h + loading() + tabbar('home');
    if (noData()) return h + errBlock() + tabbar('home');
    return h + '<div class="sec"><div class="muted small" style="margin-bottom:8px">' + t('shopsN').replace('{n}', IX.shops.filter((s) => !s.client).length) + '</div>' + pgrid(IX.shops.filter((s) => !s.client), shopRow, 'slist') + '</div>' + tabbar('home');
  };
  let sortMode = 'new', cityF = typeof S.fcity === 'string' ? S.fcity : '', cityOpen = false;
  const setCity = (c) => { cityF = c; cityOpen = false; if (c) S.fcity = c; else delete S.fcity; save(); };
  window.addEventListener('hashchange', () => { cityOpen = false; });
  // фильтры каталога: скидка, видео, цена
  const F = { sale: false, video: false, lo: 0, hi: 0, open: false, panel: false }; // open — поля цены, panel — вся панель фильтров
  // готовые промежутки цены: мебель — по брифу, техника и материалы — по квартилям живого каталога (24.12), остальные — как в TG-Bozor
  const PRM = { mebel: [[0, 2e6], [2e6, 5e6], [5e6, 8e6], [8e6, 15e6], [15e6, 0]], texnika: [[0, 1e6], [1e6, 2.5e6], [2.5e6, 5e6], [5e6, 0]], material: [[0, 150000], [150000, 1200000], [1200000, 4e6], [4e6, 0]] };
  const PR = (V2 && PRM[MK.id]) || [[0, 100000], [100000, 300000], [300000, 1000000], [1000000, 0]];
  const short = (n) => (n >= 1e6 ? String(n / 1e6).replace('.', ',') + ' ' + t('mln') : n / 1000 + ' ' + t('th'));
  const prLabel = (x, i) => {
    if (!(V2 && PRM[MK.id])) return t('fP')[i];
    const ru = S.lang === 'ru';
    if (!x[0]) return ru ? t('fTo') + ' ' + short(x[1]) : short(x[1]) + ' ' + t('fTo');
    if (!x[1]) return ru ? t('fFrom') + ' ' + short(x[0]) : short(x[0]) + ' ' + t('fFrom') + ' yuqori';
    const same = (x[0] >= 1e6) === (x[1] >= 1e6);
    return (same ? short(x[0]).split(' ')[0] : short(x[0])) + '–' + short(x[1]);
  };
  const resetF = () => { Object.assign(F, { week: false, sale: false, video: false, lo: 0, hi: 0, open: false }); setCity(''); };
  const fits = (p) => (!F.week || fresh(p)) && (!MM || MM.fits(p)) && (!F.sale || p.old > p.price) && (!F.video || p.video || p.vlink) && (!(F.lo || F.hi) || p.price > 0) && p.price >= F.lo && (!F.hi || p.price <= F.hi);
  const fOn = () => F.week || F.sale || F.video || F.lo || F.hi || cityF || (MM ? MM.fN() : 0);
  const fN = () => (MM ? MM.fN() : 0) + (F.sale ? 1 : 0) + (F.video ? 1 : 0) + (F.lo || F.hi ? 1 : 0) + (cityF ? 1 : 0); // число активных фильтров на кнопке
  const fBtn = () => { const n = fN(); return '<button class="chip fbtn' + (n ? ' on' : '') + '" id="fbtn" data-fpanel="1" aria-expanded="' + F.panel + '" aria-controls="fpanel">' + t('filters') + (n ? ' · ' + n : F.panel ? ' ▴' : ' ▾') + '</button>'; };
  const n3 = (n) => money(n).replace(' ' + t('sum'), '');
  function filterBar() {
    const uz = S.lang === 'uz', a = F.lo ? (uz ? n3(F.lo) + ' ' + t('fFrom') : t('fFrom') + ' ' + n3(F.lo)) : '', b = F.hi ? (uz ? n3(F.hi) + ' ' + t('fTo') : t('fTo') + ' ' + n3(F.hi)) : '';
    const c = (k, on, txt) => '<button class="chip ' + (on ? 'on' : '') + '" data-flt="' + k + '">' + txt + '</button>';
    return c('sale', F.sale, Is('🔥') + t('fSale')) + c('video', F.video, Is('🎬') + t('fVideo')) + c('price', F.lo || F.hi, Is('💰') + (F.lo && F.hi ? n3(F.lo) + ' – ' + n3(F.hi) : a || b || t('fPrice')) + (F.open ? ' ▴' : ' ▾')) + (fOn() ? c('reset', false, '✕ ' + t('fReset')) : '');
  }
  const pricePanel = () => !F.open ? '' : '<div class="fprice"><div class="row"><input id="f_lo" inputmode="numeric" maxlength="13" aria-label="' + t('fPrice') + ' ' + t('fFrom') + '" placeholder="' + t('fFrom') + '" value="' + (F.lo ? n3(F.lo) : '') + '"><span>—</span><input id="f_hi" inputmode="numeric" maxlength="13" aria-label="' + t('fPrice') + ' ' + t('fTo') + '" placeholder="' + t('fTo') + '" value="' + (F.hi ? n3(F.hi) : '') + '"></div><div class="asks">' + PR.map((x, i) => '<button class="chip ' + (F.lo === x[0] && F.hi === x[1] ? 'on' : '') + '" data-fpr="' + i + '">' + prLabel(x, i) + '</button>').join('') + '</div></div>';
  function findBlock(q) {
    const m = V2 ? L(MK.name) : 'TG-Bozor', url = 'https://t.me/savdex_admin?text=' + encodeURIComponent(t('findText').replace('{m}', m) + ' ' + q.slice(0, 100));
    return '<div class="find"><b>' + t('findQ') + '</b><a class="btn ghost" data-find="1" href="' + esc(url) + '" target="_blank" rel="noopener">' + Is('✈') + t('findBtn') + '</a></div>';
  }
  document.addEventListener('click', (e) => { const a = e.target.closest('[data-find]'); if (a && tg) { e.preventDefault(); tg.openTelegramLink(a.href); } });
  const cityP = (p) => (MM && MM.city(p)) || (shopById(p.shop) || {}).city;
  const noCity = (p) => !cityP(p);
  const qCity = () => (!qNC && smart((V._q || '').trim()).city) || '';
  const atCity = (p, c) => { sText(p); const k = norm(c); return cityP(p) === c || p._t.indexOf(k) >= 0 || p._n.indexOf(k) >= 0; };
  const cityNow = () => qCity() || cityF; // город, названный в запросе, важнее выбранного в фильтре
  const inCity = (p) => { const c = cityNow(); return !c || cityP(p) === c || noCity(p) || (!!MM && MM.anywhere(p)) || (c === qCity() && atCity(p, c)); }; // заявка «весь Узбекистан» видна в любом городе
  // товары раздела под поиском и фильтрами, без сортировки (по ним же mm.js считает, какие чипы свойств показать)
  const pickList = (cat) => { const q = (V._q || '').trim(); return D.products.filter((p) => !p.dup && (cat ? p.cat === cat : MM ? MM.inAll(p, q) : q || !isS(p)) && inCity(p) && fits(p) && match(p, V._q || '')); };
  // не больше двух карточек подряд одного магазина с одним названием: лишние уходят ниже, ничего не прячем
  function spread(list) {
    const key = (p) => p.shop + '|' + L(p), out = [], wait = [];
    const full = (k) => out.length > 1 && key(out[out.length - 1]) === k && key(out[out.length - 2]) === k;
    list.forEach((p) => {
      if (full(key(p))) { wait.push(p); return; }
      out.push(p);
      if (wait.length) { const i = wait.findIndex((w) => key(w) !== key(p)); if (i >= 0) out.push(wait.splice(i, 1)[0]); }
    });
    return out.concat(wait);
  }
  // при фильтре по цене товары без цены не в выдаче, а свёрнутым блоком под ней
  let npOpen = false;
  function noPriceBlock(cat) {
    const s = smart((V._q || '').trim());
    if (!(F.lo || F.hi || s.lo || s.hi)) return '';
    const lo = F.lo, hi = F.hi; let l;
    F.lo = 0; F.hi = 0; qNP = true; try { l = pickList(cat).filter((p) => !(p.price > 0)); } finally { F.lo = lo; F.hi = hi; qNP = false; }
    return !l.length ? '' : '<div class="nopr"><button class="chip" data-noprice="1" aria-expanded="' + npOpen + '">' + t('noPriceN') + ': ' + l.length + (npOpen ? ' ▴' : ' ▾') + '</button>' + (npOpen ? grid(l.slice(0, 100)) : '') + '</div>';
  }
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-noprice]'); if (!b) return; npOpen = !npOpen; const r = document.getElementById('res'); if (r) { r.innerHTML = catList(route().split('/')[1]); pgWire(); } });
  // мало результатов — тот же запрос сразу по всем базарам; «назад» там возвращает сюда
  const everywhere = (q) => !q ? '' : '<div class="find"><a class="btn ghost" href="' + (V2 ? '../' : '') + 'agent/?from=' + (V2 ? MK.id : 'tg') + '&amp;lang=' + S.lang + '&amp;q=' + encodeURIComponent([...q].slice(0, 100).join('')) + '">' + Is('🔎') + t('allMk') + '</a></div>';
  // вернулись из помощника: тот же поиск на месте, набирать заново не надо (хранится один раз, только в этой вкладке)
  const backQ = KEY + '_backq';
  document.addEventListener('click', (e) => { if (e.target.closest('a[href*="agent/?from="]')) try { sessionStorage.setItem(backQ, (V._q || '').slice(0, 200)); } catch (x) {} });
  try { const b = sessionStorage.getItem(backQ); if (b !== null) { sessionStorage.removeItem(backQ); if (/^#catalog/.test(location.hash)) V._q = b; } } catch (x) {}
  // что понято из слов запроса — видно над выдачей, одним нажатием отменяется
  function qLine(s) {
    const uz = S.lang === 'uz', city = !s.city ? '' : !uz && s.city === 'Xiva' ? 'Хива' : cityName(s.city), sum = (v, from) => (uz ? money(v) + (from ? 'dan' : 'gacha') : (from ? 'от ' : 'до ') + money(v));
    const parts = [s.lo ? sum(s.lo, 1) : '', s.hi ? sum(s.hi) : '', qNC ? '' : city, s.cheap && sortMode === 'new' ? (uz ? 'avval arzonlari' : 'сначала дешёвые') : ''].filter(Boolean);
    if (!parts.length && !qNC) return '';
    const miss = !qNC ? '' : uz ? city + ' bo‘yicha e’lon topilmadi — ' + (cityF ? 'filtrdagi shahar ko‘rsatildi: ' + cityName(cityF) : 'barcha shaharlar ko‘rsatildi') + '. ' : 'В городе ' + city + ' ничего нет — ' + (cityF ? 'показан город из фильтра: ' + cityName(cityF) : 'показаны все города') + '. ';
    return '<div class="small" style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:8px"><span>' + esc(miss) + (parts.length ? (uz ? 'So‘rovdan: ' : 'Из запроса: ') + '<b>' + esc(parts.join(' · ')) + '</b>' : '') + '</span><button class="chip" data-asis="1">✕ ' + (uz ? 'Yozilganidek qidirish' : 'Искать как написано') + '</button></div>';
  }
  document.addEventListener('click', (e) => { if (!e.target.closest('[data-asis]')) return; qOff = (V._q || '').trim(); const r = document.getElementById('res'), c = route().split('/')[1]; if (r) { r.innerHTML = catList(c); if (MM) MM.chips(c); pgWire(); } });
  function catList(cat) {
    const q = (V._q || '').trim(), s = smart(q);
    qNC = false;
    // в названном городе пусто — город не прячет всё остальное
    if (s.city && !pickList(cat).some((p) => atCity(p, s.city))) { qNC = true; if (!pickList(cat).length) qNC = false; }
    return qLine(s) + catRes(cat, q, s);
  }
  function catRes(cat, q, s) {
    let list = pickList(cat);
    if (q && !D.wait) ST.search(q, list.length || (cat || cityF || fOn() || s.hi || s.lo || s.city ? 1 : 0)); // пусто из-за фильтра — не «нет товара»
    // без цены — в конце сортировки «дешевле»
    const low = (p) => (p.price > 0 ? p.price : 1e15);
    list.sort(sortMode === 'cheap' ? (a, b) => low(a) - low(b) : sortMode === 'exp' ? (a, b) => b.price - a.price : sortMode === 'pop' ? mediaFirst((a, b) => b.sold - a.sold) : mediaFirst((a, b) => b.created - a.created));
    if (q && sortMode !== 'cheap' && sortMode !== 'exp') list.sort((a, b) => rank(b, q) - rank(a, q)); // сортировка устойчивая: внутри ранга порядок прежний
    if (s.cheap && sortMode === 'new') { const top = (p) => (!qTerms(q).length || rank(p, q) >= 5 ? 1 : 0); list.sort((a, b) => top(b) - top(a) || low(a) - low(b)); } // «arzon»: сначала совпавшие по названию, по цене
    if (sortMode !== 'cheap' && sortMode !== 'exp') list = topFirst(list); // по цене порядок не трогаем
    const np = noPriceBlock(cat), few = list.length < 5 && !D.part && D.loaded ? everywhere(q) : '';
    // выбран город: сначала его объявления, потом отдельным блоком те, где город не указан
    const byPrice = sortMode === 'cheap' || sortMode === 'exp', even = byPrice ? (l) => l : spread;
    const rest = even(cityNow() ? list.filter(noCity) : []), own = even(rest.length ? list.filter((p) => !noCity(p)) : list);
    const all = rest.length ? own.concat(rest) : own, cardC = rest.length ? (p) => (p === rest[0] ? '<div class="nocity">' + t('noCity') + ' · ' + rest.length + '</div>' : '') + card(p) : card;
    if (!list.length && D.wait) return loading(); // показан сохранённый каталог, свежий ещё в пути
    const ask = MM ? MM.askBtn(q, cat, !list.length) : ''; // «Оставить заявку»: там, где ничего не нашлось, и над списком заявок
    if (!list.length && MM && MM.reqList()) return '<div class="empty mmnone">' + art('search', '🔎') + esc(MM.reqEmpty()) + '<br><br>' + ask + (fOn() ? '<br><button class="link" data-flt="reset">' + t('fReset') + '</button>' : '') + '<br><button class="link" data-mmkind="">' + t('mmAllL') + '</button></div>';
    if (!list.length && fOn()) return '<div class="empty' + (ask ? ' mmnone' : '') + '">' + art('search', '🔎') + t('fEmpty') + '<br><br><button class="btn ghost" style="padding:12px 22px" data-flt="reset">' + t('fReset') + '</button>' + (ask ? '<br><br>' + ask : '') + '</div>' + np + few + findBlock(q);
    if (!list.length && NOC.includes(cat) && !q) return '<div class="empty">' + art('shop', cat === JOB ? '💼' : '🛠️') + K(cat, 'Empty') + '<br><br><button class="btn" style="padding:12px 22px" data-go="#seller">' + K(cat, 'Add') + '</button>' + (ask ? '<br><br>' + ask : '') + '</div>';
    return '<div class="muted small" style="margin-bottom:8px">' + (NOC.includes(cat) ? K(cat, 'T') + ': ' + own.length : plural(own.length)) + '</div>' +
      (ask && !list.length ? '<div class="empty mmnone">' + art('search', '🔎') + t('nothing') + '<br><br>' + ask + '</div>' : (ask ? '<div style="margin-bottom:10px">' + ask + '</div>' : '') + pgrid(all, cardC)) + np + few + findBlock(q);
  }
  V.catalog = (cat) => {
    if (!D.loaded) return header({ search: true, q: V._q || '' }) + skelCatalog() + tabbar('catalog');
    if (noData()) return header({ search: true, q: V._q || '' }) + errBlock() + tabbar('catalog');
    const q = V._q || '';
    const cities = IX.cities;
    if (cityF && !cities.includes(cityF) && !D.part) cityF = ''; // в этом каталоге такого города нет; выбор в памяти остаётся
    const chips = '<div class="chips catchips" style="padding-top:8px"><button class="chip ' + (!cat ? 'on' : '') + '" data-go="#catalog">' + t('all') + '</button>' + CATS.filter((c) => NOC.includes(c.id)).concat(CATS.filter((c) => !NOC.includes(c.id))).map((c) => '<button class="chip ' + (cat === c.id ? 'on' : '') + '" data-go="#catalog/' + c.id + '">' + CI(c) + ' ' + esc(L(c)) + '</button>').join('') + '</div>';
    const cityOn = cities.length || cityF;
    const cityChip = cityOn ? '<button class="chip citych' + (cityF ? ' on' : '') + (MM && MM.sw() ? ' mmpin' : '') + '" data-cityopen="1" aria-expanded="' + cityOpen + '">' + Is('📍') + (cityF ? '<span class="ctn">' + esc(cityName(cityF)) + '</span>' : MM && MM.sw() ? '<span class="vh">' + t('cityT') + '</span>' : esc(t('cityT'))) + '</button>' + (cityF ? '<button class="chip on cityx" data-city="" aria-label="' + t('fReset') + '">✕</button>' : '') : '';
    const sorts = '<div class="chips' + (MM && cityF ? ' mmcity' : '') + '" id="frow">' + fBtn() + (MM ? (cityF ? MM.sw() + cityChip : cityChip + MM.sw()) : '') + weekChip() + [['new', t('sNew')], ['pop', t('sPop')], ['cheap', t('sCheap')], ['exp', t('sExp')]].map((x) => '<button class="chip ' + (sortMode === x[0] ? 'on' : '') + '" data-sort="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>';
    const cbtn = (c, txt, cls) => '<button class="chip ' + (cityF === c ? 'on' : '') + (cls || '') + '" data-city="' + esc(c) + '">' + txt + '</button>';
    const cityGrid = cityOn && cityOpen ? '<div class="citygrid" role="group" aria-label="' + t('cityT') + '">' + cbtn('', t('allCities'), ' wide') + cities.map((c) => cbtn(c, esc(cityName(c)))).join('') + '</div>' : '';
    const cityBar = !MM && cityOn ? '<div class="citybar">' + cityChip + '</div>' + cityGrid : '';
    return header({ search: true, q: q }) + partBar() + cityBar + chips + sorts + (MM ? cityGrid : '') + '<div id="fpanel"' + (F.panel ? '' : ' hidden') + '><div class="chips" id="fbar">' + filterBar() + '</div>' + pricePanel() + '</div><div class="sec" id="res" style="padding-top:0">' + catList(cat) + '</div>' + tabbar('catalog');
  };
  const sel = {}; const viewed = {};
  // «просмотрено»: id в начало списка, не больше 200; на сервер не уходит (viewed — другое: счётчик просмотров на сервере за сеанс)
  const seenAdd = (id) => { if (S.seen[0] === id) return; S.seen = [id].concat(S.seen.filter((x) => x !== id)).slice(0, 200); save(); };
  const gimg = (u) => '<img class="fd' + (LD.has(u) ? ' ld' : '') + '" src="' + esc(u) + '" alt="" tabindex="0" role="button" aria-label="' + t('zoomOpen') + '">';
  // точки под галереей, как у баннеров: по одной на слайд (видео и места недогруженных фото тоже); больше 10 — «3 / 12»
  const gdots = (n) => (n < 2 ? '' : n > 10 ? '<div class="gcnt small muted" aria-hidden="true">1 / ' + n + '</div>' : '<div class="dots gdots" aria-hidden="true"><i class="on"></i>' + '<i></i>'.repeat(n - 1) + '</div>');
  const gph = (p) => '<div class="gph">' + (FS[p.id] === 'load' ? '<span class="shm"></span>' : '<span aria-hidden="true">' + I('📷') + '</span>') + '</div>'; // место фото, которое ещё не догрузилось
  function linkify(p, s) {
    const txt = prodText(p), re = /(^|[^\w@.\/])(?:@([a-z]\w{3,31})(?!\w|\.\w)|(\+?\d[\d ()-]{7,}\d))(?![\d])/gi;
    let out = '', last = 0, m;
    while ((m = re.exec(s))) {
      const at = m.index + m[1].length, raw = m[0].slice(m[1].length);
      let to = m[2] || '';
      if (!to) {
        let d = raw.replace(/\D/g, '');
        const money = /^\s*(so.m|сум|sum|у\.?е|\$)/i.test(s.slice(at + raw.length)) || /( 000){2}$/.test(raw);
        if (d.length === 9 && /^(20|33|50|55|77|87|88|9\d)/.test(d)) d = '998' + d; else if (!(raw[0] === '+' && d.length >= 10 && d.length <= 15) && !(d.length === 12 && d.startsWith('998'))) continue;
        if (money) continue;
        to = '+' + d;
      }
      out += esc(s.slice(last, at)) + '<a class="dlink" data-cl="1" href="' + esc('https://t.me/' + to + '?text=' + encodeURIComponent(txt)) + '" target="_blank" rel="noopener">' + esc(raw) + '</a>';
      last = at + raw.length;
    }
    return out + esc(s.slice(last));
  }
  const descHtml = (p) => {
    const st = FS[p.id], bad = st === 'gone' || st === 'err' || st === 'no', stale = oldLang(p), o = ORIG.has(p.id), own = o && !!p.orig;
    const s = stale && !bad ? '' : own ? p.orig : p.descr; // пока едет перевод, текст на прежнем языке не показываем
    const body = s ? linkify(p, s).replace(/\n/g, '<br>') + (p.lite && !own && Array.from(s).length >= LDESC ? '…' : '') : stale || isS(p) ? '' : t('noDesc');
    const line = p.tr && !stale ? '<button type="button" class="link trline" data-tr="' + esc(p.id) + '" aria-pressed="' + o + '">' + (o ? t('trShow') : t('trAuto') + ' · ' + t('trOrig')) + '</button>' : '';
    return body + line + (!p.lite && !stale && !(o && p.tr && !p.orig) ? '' :
      st === 'gone' ? '<div class="note fnote" role="status">' + t('chatGone') + '</div>' : bad ? '<div class="note fnote" role="status">' + t('fullErr') + ' <button class="link" data-full="' + esc(p.id) + '">' + t('retry') + '</button></div>' : '<div class="small muted" role="status">' + t('loading') + '</div>');
  };
  // ссылка на снятое объявление: что случилось, выход в каталог и свежие объявления
  const goneBlock = () => { const l = D.products.filter((x) => !x.dup).sort(mediaFirst((a, b) => b.created - a.created)).slice(0, 4); return '<div class="empty gone">' + art('search', '🔎') + '<b>' + t('goneT') + '</b><br><br><button class="btn" data-go="#catalog">' + t('toCatalog') + '</button></div>' + (l.length ? '<div class="sec"><div class="h2">' + t('newest') + '</div>' + grid(l) + '</div>' : '') + tabbar('catalog'); };
  // ---------- та же модель телефона: сколько просят на базаре ----------
  const BR = { iphone: 'iPhone', samsung: 'Samsung', redmi: 'Redmi', poco: 'Poco', honor: 'Honor' };
  // «Смартфон Iphone 13pro 128GB» → «iPhone 13 Pro»; чехол, «11pr» и незнакомое — пусто
  const modelOf = (title) => {
    const n = norm(title || '').replace(/[^a-z0-9+]+/g, ' ').trim(), sam = /\b(?:samsung|galaxy)\b/.test(n);
    const x = n.replace(/^(?:(?:yangi|smartfon|telefon|apple|xiaomi|mi|samsung|galaxy) )+/, '');
    let m = /^i ?phone ?(\d{1,2}|xs|xr|x|se) ?(pro ?max|pro ?plus|pro|plus|mini|max|air|e)?(?![a-z0-9])/.exec(x), out = '';
    if (m) out = 'iphone ' + m[1].toUpperCase() + (m[2] ? ' ' + m[2].replace(/^pro ?(max|plus)$/, 'pro $1') : '');
    else if (sam && (m = /^([asmfz]) ?(\d{1,2}) ?(s|e|fe)? ?(ultra|plus|\+|fe)?(?![a-z0-9])/.exec(x))) out = 'samsung ' + (m[1] + m[2]).toUpperCase() + (m[3] === 'fe' ? ' FE' : m[3] || '') + (m[4] ? ' ' + (m[4] === 'fe' ? 'FE' : m[4] === '+' ? 'plus' : m[4]) : '');
    else if ((m = /^redmi ?(note ?)?(\d{1,2}) ?([a-z])?(?![a-z0-9]) ?(pro)? ?(plus|\+|max)?(?![a-z0-9])/.exec(x))) out = 'redmi ' + (m[1] ? 'note ' : '') + m[2] + (m[3] || '').toUpperCase() + (m[4] ? ' pro' : '') + (m[5] ? ' ' + (m[5] === '+' ? 'plus' : m[5]) : '');
    else if ((m = /^(poco|honor) ?([a-z]?\d{1,3}[a-z]?) ?(pro|lite|plus|gt)?(?![a-z0-9])/.exec(x))) out = m[1] + ' ' + m[2].toUpperCase() + (m[3] ? ' ' + m[3] : '');
    return out.replace(/^[a-z]+/, (w) => BR[w]).replace(/ ([a-z])/g, (_, c) => ' ' + c.toUpperCase());
  };
  const PHCAT = ['telefon', 'tech'];
  const modelP = (p) => { if (p._mt !== p.ru) { p._mt = p.ru; p._m = PHCAT.includes(p.cat) && goods(p) ? modelOf(p.ru) || modelOf(p.uz) : ''; } return p._m; };
  // цены модели: без ошибок ввода (в 2,5 раза дальше от середины); меньше пяти цен или трёх продавцов — не показываем
  function modelStat(m, id) {
    if (!m) return null;
    const all = D.products.filter((x) => modelP(x) === m && !x.dup), pr = all.filter((x) => x.price > 0).map((x) => x.price).sort((a, b) => a - b), c = pr[pr.length >> 1], ok = pr.filter((v) => v >= c * 0.4 && v <= c * 2.5);
    if (ok.length < 5 || new Set(all.map((x) => x.shop)).size < 3) return null;
    return { m: m, n: all.length, k: ok.length, lo: ok[0], hi: ok[ok.length - 1], mid: ok[(ok.length - 1) >> 1], pr: ok, oth: all.filter((x) => x.id !== id && x.price >= c * 0.4 && x.price <= c * 2.5).map((x) => x.price) };
  }
  const mlnS = (v) => (v >= 1e6 ? String(Math.round(v / 1e5) / 10).replace('.', ',') + ' ' + t('mln') : Math.round(v / 1e3) + ' ' + t('th'));
  const cmpTxt = (x) => (S.lang === 'uz' ? x.m + ': bozorda ' + mlnS(x.lo) + ' so‘mdan ' + mlnS(x.hi) + ' so‘mgacha, yarmi ' + mlnS(x.mid) + ' so‘mdan oshmaydi (' + x.k + ' ta narx)' : x.m + ' на базаре: от ' + mlnS(x.lo) + ' до ' + mlnS(x.hi) + ' сум, половина не дороже ' + mlnS(x.mid) + ' сум (цен: ' + x.k + ')');
  function cmpBox(p) {
    const x = modelStat(modelP(p), p.id); if (!x || x.hi <= x.lo) return '';
    const uz = S.lang === 'uz', at = (v) => Math.round((v - x.lo) / (x.hi - x.lo) * 1000) / 10, inn = p.price >= x.lo && p.price <= x.hi, n = x.oth.length;
    const more = x.oth.filter((v) => v > p.price).length, less = x.oth.filter((v) => v < p.price).length;
    const say = !(p.price > 0) || !n ? '' : more >= less ? (uz ? n + ' ta boshqa e’londan ' + more + ' tasidan arzon' : 'Дешевле, чем ' + more + ' из ' + n + ' других') : (uz ? n + ' ta boshqa e’londan ' + less + ' tasidan qimmat' : 'Дороже, чем ' + less + ' из ' + n + ' других');
    return '<div class="pcmp"><div class="pch"><b>' + esc(x.m) + (uz ? ' bozorda' : ' на базаре') + '</b><span class="small muted">' + (uz ? x.k + ' ta narx' : 'цен: ' + x.k) + '</span></div>' +
      '<div class="pbar" aria-hidden="true">' + x.pr.map((v) => '<i style="left:' + at(v) + '%"></i>').join('') + (inn ? '<b style="left:' + at(p.price) + '%"></b>' : '') + '</div>' +
      '<div class="pch small"><span>' + mlnS(x.lo) + '</span><span class="muted">' + (uz ? 'yarmi ' + mlnS(x.mid) + ' so‘mgacha' : 'половина до ' + mlnS(x.mid) + ' сум') + '</span><span>' + mlnS(x.hi) + '</span></div>' +
      (say ? '<div class="pcs">' + say + '</div>' : '') + '<div class="small muted">' + (uz ? 'Xotirasi va holati har xil, tavsifni solishtiring' : 'Память и состояние разные, сравните описания') + '</div>' +
      '<button class="chip" data-go="#same/' + p.id + '">' + (uz ? x.n + ' ta e’lonni solishtirish' : 'Сравнить объявления: ' + x.n) + '</button></div>';
  }
  // #same/<номер объявления> или #same/iphone-13-pro
  V.same = (id) => {
    const p = prodById(id), m = p ? modelP(p) : UUID.test(id) ? '' : modelOf(id); if (!m) return header({ back: true, title: '' }) + (D.loaded && !D.wait ? goneBlock() : loading());
    const low = (x) => (x.price > 0 ? x.price : 1e15), list = D.products.filter((x) => modelP(x) === m && !x.dup).sort((a, b) => low(a) - low(b)), x = modelStat(m, id);
    if (!list.length && (!D.loaded || D.wait || D.part)) return header({ back: true, title: m }) + loading();
    return header({ back: true, title: m }) + '<div class="sec"><div class="muted small" style="margin-bottom:8px">' + (x ? esc(cmpTxt(x)) : plural(list.length)) + (S.lang === 'uz' ? '. Avval arzonlari' : '. Сначала дешёвые') + '</div>' + pgrid(list) + '</div>' + tabbar('catalog');
  };
  // подсказка продавцу под полем цены
  const cmpHint = () => { const el = document.getElementById('n_cmp'); if (!el) return; const v = (i) => (document.getElementById(i) || {}).value || '', x = modelStat(modelOf(v('n_ru')) || modelOf(v('n_uz')), ''); el.textContent = x ? cmpTxt(x) : ''; };
  document.addEventListener('input', (e) => { if (e.target.id === 'n_ru' || e.target.id === 'n_uz') cmpHint(); });
  // похожие: сначала та же модель, потом больше общих слов в названии, потом ближе цена
  const twords = (p) => { if (p._wt !== p.ru) { p._wt = p.ru; p._w = [...new Set(norm(p.ru || p.uz).split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !/^\d+(?:gb|tb|sm|mm|m)?$/.test(w)))]; } return p._w; };
  function similOf(p) {
    const m = modelP(p), w = twords(p), sc = new Map(), near = (x) => (p.price > 0 && x.price > 0 ? Math.abs(Math.log(x.price / p.price)) : 9);
    const list = D.products.filter((x) => x.cat === p.cat && x.shop !== p.shop && !x.dup);
    list.forEach((x) => { const xw = twords(x); sc.set(x, (m && modelP(x) === m ? 100 : 0) + w.filter((y) => xw.includes(y)).length); });
    return list.sort((a, b) => sc.get(b) - sc.get(a) || (b.pn > 0) - (a.pn > 0) || near(a) - near(b)).slice(0, 4);
  }
  V.p = (id) => {
    const p = prodById(id);
    // полное описание: краткая карточка, другой язык или перевод без оригинала
    if (!p || p.lite || oldLang(p) || (p.tr && !p.orig)) { if (!FS[id]) loadFull(id, viewed[id] || !!(p && ownShop(p.shop) && !p.lite)); viewed[id] = 1; }
    if (!p) return header({ back: true, title: '' }) + (!D.loaded || D.wait || FS[id] === 'load' ? loading() : D.loadErr || FS[id] === 'err' ? errBlock() : goneBlock());
    const sh = shopById(p.shop) || {};
    seenAdd(id);
    if (S.recent[0] !== id) { S.recent = [id].concat(S.recent.filter((x) => x !== id)).slice(0, 10); save(); }
    const mine = ownShop(p.shop) ? D.myProducts.find((x) => x.id === p.id) : null; // свой товар: «Изменить» и «Снять с продажи» вместо корзины
    if (!mine && !stSeen[id]) { stSeen[id] = 1; ST.ev('view', p.cat); }
    if (!viewed[id] && !mine) { viewed[id] = 1; api('view', { pid: id }).catch(() => {}); }
    const gallery = p.photos.length || p.video ? '<div class="gallery">' + (p.video ? vtag(p) : '') + p.photos.map(gimg).join('') + gph(p).repeat(Math.max(0, p.pn - p.photos.length)) + '</div>' + gdots(Math.max(p.pn, p.photos.length) + (p.video ? 1 : 0)) : '<div class="ppic noimg"' + tint(sh) + '>' + noPhoto(p) + '</div>';
    const vars = p.vars.length ? '<div class="small muted" style="font-weight:700">' + t('variant') + '</div><div class="vars">' + p.vars.map((v) => '<button class="var ' + (sel[id] === v ? 'on' : '') + '" data-var="' + esc(v) + '">' + esc(bi(v)) + '</button>').join('') + '</div>' : '';
    const more = D.products.filter((x) => x.shop === p.shop && x.id !== p.id && !x.dup).slice(0, 4);
    const simil = similOf(p);
    // продавец не подключён: вместо остатка на складе (его никто не проверял) — одна строка «город · дата · объявление из Telegram»
    const joined = sh.chat === true || ownShop(sh.id);
    const meta = joined ? (p.created ? '<div class="small muted">' + Is('🕒') + when(p) + '</div>' : '') + (isS(p) ? '' : '<div class="small muted">' + t('stock') + ': ' + p.stock + ' ' + t('pcs') + (p.sold ? ' · ' + p.sold + ' ' + t('sold') : '') + '</div>')
      : '<div class="small muted pmeta">' + [cityAt(p, sh), when(p), t('notJoined')].filter(Boolean).map(esc).join(' · ') + '</div>' +
        (fromTg(sh) && sh.chat !== true ? '<a class="link small myad" data-cl="1" href="https://t.me/savdex_admin?text=' + encodeURIComponent(p.id) + '" target="_blank" rel="noopener">' + t('myAd') + '</a>' : ''); // только у собранных карточек
    return header({ back: true, title: L(catById(p.cat)) }) + gallery + '<div class="pp">' + (mine && mine.status !== 'ok' ? '<div class="note">' + Is('👁') + t('prevNote') + ' · ' + esc(stLbl(mine)) + '</div>' : '') +
      '<div class="row"><div class="price">' + pr(p) + '</div>' + (p.old ? '<span class="old">' + money(p.old) + '</span>' : '') + favBtn(p.id, 'pfav', 24) + '</div>' + (p.usd && p.price > 0 ? '<div class="small muted usdn">' + t('usdNote') + '</div>' : '') +
      '<h1>' + esc(h1Name(p, sh)) + '</h1>' + meta + '<div style="height:10px"></div>' + (p.vlink ? '<div style="margin-bottom:12px">' + vbtn(p) + '</div>' : '') + vars + cmpBox(p) + topBox(p) +
      '<div class="h2">' + t('desc') + '</div><div class="desc" id="pdesc">' + descHtml(p) + '</div><!--specs-->' + (isS(p) ? '' : terms(sh)) +
      askBlock(p, sh) +
      '<button class="shopbox" data-go="#shop/' + sh.id + '"><div class="slogo" style="background:' + color(sh) + '">' + I(sh.emoji || '🏪') + '</div><div style="flex:1"><b>' + esc(snm(sh)) + '</b><div class="small muted">' + Is('📍') + esc(cityAt(p, sh)) + rateTxt(sh) + '</div></div>›</button>' + shopGeo(sh) + extNote(sh) +
      '<div class="row" style="gap:8px;margin-top:14px;flex-wrap:wrap">' + (p.status === 'ok' && !(mine && D.me.shop.status !== 'ok') ? '<button class="chip" data-sharep="' + p.id + '">' + Is('🔗') + t('share') + '</button>' : '') + (D.me && D.me.shop && D.me.shop.id === p.shop && p.status === 'ok' && D.me.shop.status === 'ok' ? '<button class="chip" data-post="' + p.id + '">' + th(t('postBtn')) + '</button>' : '') + (mine ? '' : '<button class="link small" style="margin-left:auto" data-report="' + p.id + '">' + Is('⚑') + t('report') + '</button>') + '</div>' +
      (more.length ? '<div class="h2" style="margin-top:18px"><span class="clamp2">' + esc(snm(sh)) + '</span></div>' + grid(more) : '') +
      (simil.length ? '<div class="h2" style="margin-top:18px">' + t('similar') + '</div>' + grid(simil) : '') + '<div class="pspace"></div></div>' +
      '<div class="action nob"><div class="in' + (!mine && prodAlt(sh, p) ? ' walt' : '') + '">' + (mine ? '<button class="btn" data-editp="' + mine.id + '">' + Is('✏') + t('chg') + '</button><button class="btn ghost" data-hidep="' + mine.id + '"' + (busy ? ' disabled' : '') + '>' + hideLbl(mine) + '</button>' : prodIcon(sh, p) + prodMain(sh, p) + prodAlt(sh, p)) + '</div></div>';
  };
  // «Продано» — только у товаров; услугу, вакансию и заявку просто снимают
  const goods = (p) => (MM ? MM.kind(p) === 'product' : !NOC.includes(p.cat));
  const hideLbl = (p) => (p.status === 'hidden' ? Is('👁') + t(p.so ? 'unsold' : 'show') : goods(p) && p.status === 'ok' ? Is('✅') + t('soldBtn') : Is('🙈') + t('offBtn')); // «Продано» — только для прошедшего проверку
  const stLbl = (p) => (p.status === 'hidden' && p.so ? t('soldBtn') : t('st')[p.status] || '');
  const isReq = (p) => !!MM && MM.kind(p) === 'request'; // заявка клиента: отклик идёт через правила mm.js, прямых ссылок нет
  const writeLbl = (p) => ((MM ? MM.kind(p) === 'vacancy' : p.cat === JOB) ? t('wrJob') : (MM ? MM.kind(p) === 'service' : p.cat === SVC) ? t('wrMaster') : t('writeSeller'));
  function prodMain(sh, p) {
    const own = ownShop(sh.id), label = p.status !== 'ok' ? t('st')[p.status] || '' : '';
    if (p.status !== 'ok') return '<button class="btn" disabled>' + label + '</button>';
    if (!tg && isReq(p) && (!MM || MM.ready())) return '<a class="btn tgopen" href="' + esc(tgLink('p_' + p.id)) + '">' + t('openTgBtn') + '</a>';
    if (isS(p)) return '<button class="btn" data-svc="' + p.id + '">' + (isReq(p) ? K(p, 'Order') : writeLbl(p)) + '</button>';
    if (!own && (!linked(sh) || !(p.price > 0))) return '<button class="btn" data-svc="' + p.id + '">' + writeLbl(p) + '</button>';
    return p.stock > 0 && p.price > 0 ? '<button class="btn" data-buy="' + p.id + '">' + t('buyNow') + '</button>' : '<button class="btn" disabled>' + (p.price > 0 ? t('noStock') : '—') + '</button>';
  }
  const prodAlt = (sh, p) => (sh.id && !ownShop(sh.id) && !isReq(p) ? icons(sh.contact, prodText(p), sh) : '');
  function msgIco(p, sh) {
    const inn = chatOn(sh), m = !ownShop(sh.id) && !inn && chatLink(sh.contact, prodText(p), sh), lb = esc(writeLbl(p));
    const svg = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><span class="abl" aria-hidden="true">' + t('btnWrite') + '</span>';
    if (inn) return '<button class="addbtn in" data-ch="open" data-s="' + esc(sh.id) + '" data-p="' + esc(p.id) + '" data-t="' + esc(greet(p)) + '" aria-label="' + lb + '">' + svg + '</button>';
    return m ? '<a class="addbtn in" data-cl="1" href="' + esc(m.url) + '" target="_blank" rel="noopener" aria-label="' + lb + '">' + svg + '</a>' : '<button class="addbtn in" data-go="#p/' + p.id + '" aria-label="' + lb + '">' + svg + '</button>';
  }
  // страница магазина: главная кнопка и значки
  function shopBar(sh) {
    if (ownShop(sh.id)) return '';
    const row = icons(sh.contact, t('shopHi') + '\n' + shopLink(sh.id), sh);
    const big = chatOn(sh) ? (sh.chat === true ? '' : chatBtn(sh, 'btn cbig', t('writeSeller'))) : sh.contact || row ? '<button class="btn cbig"' + extAttr(sh.contact || '', { s: sh.id }) + '>' + t('writeSeller') + '</button>' : '';
    return big || row ? '<div class="cbox">' + big + row + '</div>' : '';
  }
  const REV = {};
  function reviewsBlock(sh) {
    if (!hasRev(sh)) return '';
    if (!REV[sh.id]) { REV[sh.id] = 'loading'; api('shopReviews', { shop: sh.id }).then((d) => { REV[sh.id] = d.reviews || []; if (route() === 'shop/' + sh.id) render(); }).catch(() => { REV[sh.id] = []; }); }
    const r = Array.isArray(REV[sh.id]) ? REV[sh.id] : [];
    return '<div class="h2" style="margin-top:18px"><span>' + Is('⭐') + t('reviewsT') + ' · ' + r1(sh) + '</span></div>' + (r.length ? r.map((x) => '<div class="rev"><b>' + Io('★').repeat(x.stars) + '<span class="muted">' + Io('★').repeat(5 - x.stars) + '</span></b> <span class="small muted">' + esc(x.name || '') + ' · ' + new Date(x.at).toLocaleDateString('ru-RU') + '</span>' + (x.text ? '<div>' + esc(x.text) + '</div>' : '') + '</div>').join('') : '<div class="muted small">' + (REV[sh.id] === 'loading' ? t('loading') : t('noReviews')) + '</div>');
  }
  V.shop = (id) => {
    const sh = shopById(id);
    if (!sh) return header({ back: true, title: '' }) + (!D.loaded || D.wait ? loading() : D.loadErr ? errBlock() : '<div class="empty">' + art('shop', '🏪') + t('nothing') + '</div>') + tabbar('catalog');
    const list = D.products.concat([...XP.values()].filter((p) => !IX.p.has(p.id))).filter((p) => p.shop === id && !p.dup).sort(mediaFirst((a, b) => b.created - a.created)), part = !D.loaded || noData(); // part — известны не все товары магазина
    return header({ back: true, title: snm(sh) }) +
      '<div class="shead"><div class="slogo" style="background:' + color(sh) + '">' + I(sh.emoji || '🏪') + '</div><div style="flex:1"><h1>' + esc(snm(sh)) + '</h1><div class="small muted">' + Is('📍') + esc(cityLbl(sh)) + rateTxt(sh) + '</div></div></div>' +
      '<div class="sec" style="padding-top:0">' + aboutHtml(sh) + shopGeo(sh) + '<div class="row shrow"><div class="muted small">' + (part ? '' : plural(list.length)) + '</div>' + shopContact(sh) + '<button class="chip" data-share="' + sh.id + '">' + Is('🔗') + t('share') + '</button></div>' + shopBar(sh) + extNote(sh) + (part && !list.length ? '' : pgrid(list)) + (!part ? '' : D.loaded ? errBlock() : loading()) + terms(sh) + reviewsBlock(sh) + '</div>' + tabbar('catalog');
  };
  const cName = (c) => (c.nm ? (S.lang === 'uz' ? c.nm[0] || c.nm[1] : c.nm[1] || c.nm[0]) : '') || '—';
  const offRow = (c) => {
    const p = !GONE.has(c.pid) && prodById(c.pid), sh = p ? shopById(p.shop) || {} : {};
    const ways = p ? icons(sh.contact, t('askHi') + '\n«' + L(p) + '»' + (c.v ? ' (' + c.v + ')' : '') + ' — ' + pr(p) + '\n' + prodLink(p.id), sh) : '';
    return '<div class="citem off"><div class="mini" aria-hidden="true">' + I('📦') + '</div><div class="cn"><div class="' + (p ? '' : 'nm') + '">' + esc(p ? L(p) : cName(c)) + (c.q > 1 ? ' × ' + c.q : '') + '</div>' + (c.v ? '<div class="small muted">' + esc(bi(c.v)) + '</div>' : '') + (p ? '<button class="link small offgo" data-go="#p/' + esc(c.pid) + '">' + t('cartOff') + ' ›</button>' + ways : '<div class="na">' + t('noStock') + '</div>') + '</div><button class="chip rm" data-rm="' + c.i + '">' + t('rmItem') + '</button></div>';
  };
  const offBlock = () => { const l = S.cart.map((c, i) => Object.assign({ i: i }, c)).filter((c) => !avail(c)); return l.length ? '<div class="cgroup">' + l.map(offRow).join('') + '</div>' : ''; };
  // корзину без каталога не показываем «пустой» и не помечаем всё недоступным
  const cartHold = () => (!D.loaded || noData()) && !S.cart.every(avail);
  const cartWait = (title) => (cartHold() ? header({ title: title }) + (D.loaded ? errBlock() : loading()) + tabbar('cart') : '');
  V.cart = () => {
    const w = cartWait(t('cart')); if (w) return w;
    let fix = false;
    const items = S.cart.filter(avail).map((c) => { const p = prodById(c.pid); if (!c.nm) { c.nm = [p.uz, p.ru]; fix = true; } return Object.assign({ p: p }, c); });
    if (fix) save();
    const off = offBlock();
    if (!items.length && off) return header({ title: t('cart') }) + '<div class="sec">' + off + '<button class="btn ghost" style="width:100%" data-go="#catalog">' + t('toCatalog') + '</button></div>' + tabbar('cart');
    if (!items.length) return header({ title: t('cart') }) + '<div class="empty">' + art('cart', '🛒') + t('emptyCart') + '<br><br><button class="btn" style="padding:12px 20px" data-go="#catalog">' + t('toCatalog') + '</button></div>' + tabbar('cart');
    const by = {}; items.forEach((c) => { (by[c.p.shop] = by[c.p.shop] || []).push(c); });
    const total = items.reduce((a, c) => a + c.p.price * c.q, 0);
    return header({ title: t('cart') }) + '<div class="sec">' + Object.keys(by).map((sid) => {
      const sh = shopById(sid) || {};
      return '<div class="cgroup"><div class="gh">' + Is(sh.emoji || '🏪') + esc(snm(sh)) + '<span class="muted small" style="margin-left:auto">' + esc(cityName(sh.city || '')) + '</span></div>' + by[sid].map((c) => {
        const i = S.cart.findIndex((x) => x.pid === c.pid && x.v === c.v);
        return '<div class="citem"><div class="mini"' + tint(shopById(c.p.shop)) + '>' + pic(c.p, 'im') + '</div><div class="cn"><div>' + esc(L(c.p)) + '</div>' + (c.v ? '<div class="small muted">' + esc(bi(c.v)) + '</div>' : '') + '<b>' + money(c.p.price * c.q) + '</b></div>' +
          '<div class="qty"><button data-q="' + i + ':-1">−</button><span>' + c.q + '</span><button data-q="' + i + ':1">+</button></div></div>' +
          (overStock(c.pid) && by[sid].find((x) => x.pid === c.pid).v === c.v ? '<div class="stockwarn" role="alert">' + esc(t(c.p.stock > 0 ? 'stockHave' : 'stockOut').replace('{p}', () => L(c.p)).replace('{n}', c.p.stock).replace('{m}', inCartQ(c.pid))) + '</div>' : '');
      }).join('') + '</div>';
    }).join('') + off +
      '<div class="sum"><span>' + t('goods') + ' (' + items.reduce((a, c) => a + c.q, 0) + ')</span><span>' + money(total) + '</span></div><div class="sum"><span>' + t('delivery') + '</span><span class="muted">' + t(Object.keys(by).some((id) => ((shopById(id) || {}).delivery || []).length) ? 'dAtCheckout' : 'byShop') + '</span></div>' +
      '<div class="sum total"><span>' + t('total') + '</span><span>' + money(total) + '</span></div><div style="height:70px"></div></div>' +
      '<div class="action"><div class="in">' + (overAny() ? '<button class="btn" disabled>' + t('fixQty') + '</button>' : '<button class="btn" data-go="#checkout">' + t('checkout') + ' · ' + money(total) + '</button>') + '</div></div>' + tabbar('cart');
  };
  let way = 'courier', busy = false;
  V.favs = () => {
    const h = header({ title: t('fav') });
    if (!D.loaded && !D.part) return h + loading() + tabbar('favs');
    const l = S.favs.map(prodById).filter(Boolean);
    if (!l.length) return h + (noData() ? errBlock() : '<div class="empty">' + art('fav', '❤️') + t('favEmpty') + '<br><br><button class="btn" style="padding:12px 20px" data-go="#catalog">' + t('toCatalog') + '</button></div>') + tabbar('favs');
    return h + '<div class="sec">' + grid(l) + '</div>' + tabbar('favs');
  };
  V.checkout = () => {
    if (!S.cart.length || cartHold() || !S.cart.some(avail) || overAny()) return V.cart();
    const by = {}; S.cart.filter(avail).forEach((c) => { const p = prodById(c.pid); by[p.shop] = (by[p.shop] || 0) + p.price * c.q; });
    const ds = Object.keys(by).map((id) => { const sh = shopById(id) || {}; return { sh: sh, v: dprice(sh, by[id]) }; });
    const goods = Object.values(by).reduce((a, b) => a + b, 0), total = goods + ds.reduce((a, x) => a + Math.max(0, x.v || 0), 0);
    const bad = ds.some((x) => x.v === -1), ask = way === 'courier' && ds.some((x) => x.v === null), cards = ds.some((x) => x.sh.pay_card);
    const needCity = way === 'courier' && !S.user.city && ds.some((x) => (x.sh.delivery || []).length);
    return header({ back: true, title: t('checkout') }) + '<div class="sec">' + offBlock() +
      '<div class="field"><label>' + t('name') + '</label><input id="f_name" autocomplete="name" value="' + esc(S.user.name) + '"></div>' +
      '<div class="field"><label>' + t('phone') + '</label><input id="f_phone" type="tel" autocomplete="tel" placeholder="+998 __ ___ __ __" value="' + esc(S.user.phone) + '"></div>' +
      (tg ? '<button class="btn ghost" style="width:100%;margin:-4px 0 6px" data-contact="1">' + Is('📱') + t('shareContact') + '</button>' : '') +
      '<div class="small muted" style="margin:0 0 12px">' + t(tg ? 'youPhone' : 'youPhoneG') + '</div>' +
      '<div class="field"><label>' + t('way') + '</label><div class="seg"><button data-way="courier" class="' + (way === 'courier' ? 'on' : '') + '">' + Is('🚚') + t('courier') + '</button><button data-way="pickup" class="' + (way === 'pickup' ? 'on' : '') + '">' + Is('🏪') + t('pickup') + '</button></div></div>' +
      (way === 'courier' ? '<div class="field"><label>' + t('cityBuy') + '</label><select id="f_city"><option value="">' + t('cityPick') + '</option>' + DC.map((c) => '<option value="' + esc(c) + '"' + (c === S.user.city ? ' selected' : '') + '>' + esc(cityName(c)) + '</option>').join('') + '</select></div><div class="field"><label>' + t('address') + '</label><input id="f_addr" autocomplete="street-address" value="' + esc(S.user.addr || '') + '" placeholder="' + (S.lang === 'ru' ? 'Чиланзар, 5, дом 12' : 'Chilonzor 5, 12-uy') + '"></div>' : '') +
      '<div class="field"><label>' + t('comment') + '</label><textarea id="f_com" rows="2"></textarea></div>' +
      '<div class="field"><label>' + t('pay') + '</label><div class="note">' + Is('💵') + t(cards ? 'payNoteCard' : 'payNote') + '</div></div>' +
      '<div class="sum"><span>' + t('goods') + '</span><span>' + money(goods) + '</span></div>' +
      (way === 'pickup' && !bad ? '' : ds.map((x) => '<div class="sum"><span>' + (way === 'pickup' ? Is('🏪') : Is('🚚')) + (ds.length > 1 || way === 'pickup' ? esc(snm(x.sh)) : t('delivery')) + '</span><span class="' + (x.v === -1 ? 'bad' : x.v === null ? 'muted' : '') + '">' + (needCity && (x.sh.delivery || []).length ? t('cityPick') : dtext(x.v)) + '</span></div>').join('')) +
      '<div class="sum total"><span>' + t('total') + '</span><span>' + money(total) + '</span></div>' + (ask && !needCity ? '<div class="small muted" style="text-align:right">' + t('plusDel') + '</div>' : '') + '<div style="height:70px"></div></div>' +
      '<div class="action"><div class="in"><button class="btn" data-place="1"' + (busy || bad ? ' disabled' : '') + '>' + t('place') + '</button></div></div>' + tabbar('cart');
  };
  // заказ целиком — в мессенджер, как раньше; не вошедшему продавцу ещё и кнопка внутреннего чата
  const msgBtns = (list) => (list || []).map((o) => { const s = shopById(o.shop), m = sellerMsg(o), inner = chatOn(s) && s.chat !== true ? chatBtn(s, 'btn cok', Is('💬') + t('msgSeller') + ' · №' + o.no, '', t('chatOrderNo').replace('{n}', o.no)) : ''; return (m ? '<a class="btn" style="display:block;margin:8px auto;max-width:320px;padding:12px" data-msg="' + o.no + '" href="' + esc(m.url) + '" target="_blank" rel="noopener">' + Is('✈') + t('msgTg') + ' · №' + o.no + '</a>' + altRow(o.contact, m.txt, shopById(o.shop) || o.bz_shops) : '') + inner; }).join('');
  V.ok = () => header({ title: t('orders') }) + '<div class="ok-screen"><div>' + I('🎉') + '</div><h2>' + t('okTitle') + '</h2><p class="muted">' + (tg ? t('okText') : t('okGuest')) + '</p>' + msgBtns(V._okOrders) + (V._okNos ? '<p><b>' + esc(V._okNos) + '</b></p>' : '') + '<br><button class="btn" style="padding:12px 22px" data-go="#orders">' + t('myOrders') + '</button></div>' + tabbar('profile');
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
    else if (o.status === 'done' && !o.rated) btns = '<div class="rate"><span class="small muted">' + t('rate') + ':</span>' + [1, 2, 3, 4, 5].map((n) => '<button data-rate="' + o.id + ':' + n + '" aria-label="' + n + '">' + Io('⭐') + '</button>').join('') + '</div>';
    const sh = o.bz_shops || {};
    let who;
    if (mode === 'buyer') who = Is(sh.emoji || '🏪') + esc(snm(sh)) + orderContact(o, sh);
    else if (mode === 'admin') who = Is('🏪') + esc(sh.name || '') + ' · ' + Is('👤') + esc(o.name) + (sh.managed ? (o.phone ? ' · <a href="tel:' + esc(o.phone.replace(/[^\d+]/g, '')) + '">' + esc(o.phone) + '</a>' : '') + '<br>' + (o.way === 'pickup' ? Is('🏪') + t('pickup') : Is('📍') + esc((o.city ? cityName(o.city) + ', ' : '') + o.addr)) + (o.comment ? '<br>' + Is('💬') + esc(o.comment) : '') + (sh.contact ? '<br>' + Is('🤝') + '<a' + extAttr(sh.contact, { plain: 1, tg: sh.tg }) + '>' + t('writeSeller') + ': ' + esc(sh.contact) + '</a>' : '') : '');
    else who = (o.source === 'web' ? '<span class="st new">' + Is('🌐') + t('webOrder') + '</span> ' : '') + Is('👤') + esc(o.name) + (o.phone ? ' · <a href="tel:' + esc(o.phone.replace(/[^\d+]/g, '')) + '">' + esc(o.phone) + '</a>' : '') + '<br>' + (o.way === 'pickup' ? Is('🏪') + t('pickup') : Is('📍') + esc((o.city ? cityName(o.city) + ', ' : '') + o.addr)) + (o.comment ? '<br>' + Is('💬') + esc(o.comment) : '') + icons(o.phone, t('buyerHi') + o.no, { tg: o.username || o.tg }, true);
    const date = new Date(o.created_at).toLocaleString(S.lang === 'uz' ? 'uz-UZ' : 'ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
    return '<div class="ocard"><div class="oh"><b>№' + o.no + ' <span class="small muted" style="font-weight:500">' + date + '</span></b><span class="st ' + o.status + '">' + t('st')[o.status] + '</span></div>' +
      '<div class="oi">' + who + (mode === 'buyer' ? '' : '<br>') + (o.items || []).map((i) => (i.emoji ? Is(i.emoji) : '') + esc(L({ uz: i.title_uz, ru: i.title_ru })) + (i.v ? ' (' + esc(bi(i.v)) + ')' : '') + ' × ' + i.q).join('<br>') + '<br>' + delRow(o) + '<b>' + t('total') + ': ' + money(o.total) + '</b></div>' + steps + (mode === 'buyer' ? payBlock(o, 'id:' + o.id) : mode === 'seller' ? paySeller(o) : '') +
      (btns ? '<div class="obtns">' + btns + '</div>' : '') + '</div>';
  }
  function guestCard(o) {
    const x = Object.assign({}, o, D.gst[o.key] || {}), step = FLOW.indexOf(x.status);
    return '<div class="ocard"><div class="oh"><b>№' + o.no + ' <span class="small muted" style="font-weight:500">' + new Date(o.at).toLocaleDateString('ru-RU') + '</span></b>' + (x.status ? '<span class="st ' + x.status + '">' + t('st')[x.status] + '</span>' : '') + '</div><div class="oi">' + Is('🏪') + esc(o.shop) + '<br>' + (o.items || []).map((i) => esc(S.lang === 'uz' ? i.tu || i.t : i.t) + (i.v ? ' (' + esc(i.v) + ')' : '') + ' × ' + i.q).join('<br>') + '<br>' + delRow(x) + '<b>' + t('total') + ': ' + money(x.total) + '</b></div>' +
      (step >= 0 ? '<div class="steps">' + FLOW.map((f, i) => '<i class="' + (i <= step ? 'on' : '') + '"></i>').join('') + '</div>' : '') + (x.status ? payBlock(x, 'key:' + o.key) : '') + msgBtns([o]) + '</div>';
  }
  V.orders = () => {
    if (!tg) {
      const g = S.gorders || [];
      return header({ back: true, title: t('myOrders') }) + '<div class="sec">' + (g.length ? '<div class="note">' + Is('ℹ') + t('guestNote') + '</div><div class="olist">' + g.map(guestCard).join('') + '</div>' : '<div class="empty">' + art('orders', '📦') + t('noOrders') + '</div>') + needTg() + '</div>' + tabbar('profile');
    }
    if (!D.myOrders) { api('myOrders').then((d) => { D.myOrders = d.orders || []; render(); }).catch(fail); return header({ back: true, title: t('myOrders') }) + loading() + tabbar('profile'); }
    return header({ back: true, title: t('myOrders') }) + '<div class="sec">' + (D.myOrders.length ? '<div class="olist">' + D.myOrders.map((o) => orderCard(o, 'buyer')).join('') + '</div>' : '<div class="empty">' + art('orders', '📦') + t('noOrders') + '</div>') + '</div>' + tabbar('profile');
  };
  V.profile = () => {
    const name = S.user.name || (tgUser && tgUser.first_name) || t('guest');
    const shop = D.me && D.me.shop;
    const favs = D.products.filter((p) => S.favs.includes(p.id)), fw = (!D.loaded || noData()) && S.favs.some((id) => !IX.p.has(id)); // fw — часть избранного ещё не загружена
    return header({ title: t('profile') }) + '<div class="sec"><div class="hello"><div class="ava">' + (tgUser && tgUser.photo_url ? '<img src="' + esc(tgUser.photo_url) + '" alt="">' : I('🙂')) + '</div><div><b>' + t('welcome') + ', ' + esc(name) + '!</b><div class="small muted">' + (tgUser && tgUser.username ? '@' + esc(tgUser.username) : '') + '</div></div></div>' +
      (!tg ? '<div class="note tgnote">' + Is('📱') + t('openTg') + ' — <a href="https://t.me/' + BOT + '?startapp=home">@' + BOT + '</a></div>' : '') +
      '<div class="menu"><button data-go="#orders"><i>' + I('📦') + '</i>' + t('myOrders') + '<span>›</span></button>' +
      (shop ? '<button data-go="#seller"><i>' + I('🏪') + '</i>' + t('myShop') + '<span>' + t('st')[shop.status] + ' ›</span></button>' : '<button data-go="#seller"><i>' + I('🏪') + '</i>' + t('becomeSeller') + '<span>›</span></button>') +
      (D.me && D.me.admin ? '<button data-go="#admin"><i>' + I('🛡') + '</i>' + t('admin') + '<span>' + (D.me.queue ? '<em class="cnt">' + D.me.queue + '</em> ' : '') + '›</span></button>' : '') +
      '<button data-go="#help"><i>' + I('📘') + '</i>' + t('help') + '<span>›</span></button>' +
      '<button data-go="#rules"><i>' + I('📜') + '</i>' + t('rulesMenu') + '<span>›</span></button></div>' +
      '<div class="small muted" style="margin-top:14px;line-height:1.5">' + Is('ℹ') + t('rules') + '</div>' +
      (favs.length || fw ? '<div class="h2" style="margin-top:18px"><span>' + Is('❤') + t('fav') + '</span></div>' + (favs.length ? grid(favs) : '') + (!fw ? '' : D.loaded ? errBlock() : loading()) : '') + '</div>' + tabbar('profile');
  };
  let shopEmoji = '', prodEmoji = '', photos = [], editId = null, colorPick = '';
  const upl = {}, RID = {}; // по ключу черновика: фото в пути; метка отправки нового объявления (повторное нажатие не создаёт второе)
  let video = '', vstat = '', vjob = 0; // ролик в форме, ход загрузки, номер загрузки (чтобы не попал в другой товар)
  const setVideo = (p) => { vjob++; vstat = ''; video = (p && p.video) || ''; };
  const SEMO = ['🏪', '👗', '👜', '💄', '💐', '🧁', '🍯', '🛠️', '💎', '🌿', '🎀', '🧸', '📱', '🛋️', '🪡', '👟'];
  const PEMO = ['📦', '👗', '👟', '👜', '🧴', '💍', '🎧', '📱', '🧸', '🍰', '🛋️', '🪴', '🧶', '🎁', '⌚', '🍯'];
  let dl = null; // строки «город — цена» в форме магазина
  // ---------- цена: в поле только цифры с тонкими пробелами, на сервер — только цифры ----------
  const THIN = '\u2009';
  const fmtNum = (d) => String(d).replace(/\B(?=(\d{3})+(?!\d))/g, THIN);
  const fmtPrice = (v) => (v === '' || v == null || !(+v > 0) ? '' : fmtNum(Math.round(+v)));
  // {v: цифры | ''} — понятно; {err: 'usd' | 'ask'} — не угадываем
  function parsePrice(raw) {
    let s = String(raw == null ? '' : raw).toLowerCase().trim();
    if (!s) return { v: '' };
    if (/\$|usd|dollar|долл|у\.\s?е|y\.\s?e/.test(s)) return { err: 'usd' };
    s = s.replace(/\s*(so[‘’ʻʼ'`]?m|сум(ов)?|sum|сўм)\.?$/, '').trim();
    let k = 1;
    const m = /\s*(mln|млн|million|миллион(а|ов)?|ming|тыс|минг)\.?$/.exec(s);
    if (m) { k = /^(ming|тыс|минг)/.test(m[1]) ? 1e3 : 1e6; s = s.slice(0, m.index).trim(); }
    let n = null;
    if (k > 1) { if (/^\d{1,4}([.,]\d{1,3})?$/.test(s)) n = Math.round(parseFloat(s.replace(',', '.')) * k); }
    else { const d = s.replace(/\s/g, ''); if (/^\d+$/.test(d)) n = +d; else if (/^\d{1,3}(\.\d{3})+$/.test(d) || /^\d{1,3}(,\d{3})+$/.test(d)) n = +d.replace(/[.,]/g, ''); }
    return n === null || !(n <= 1e12) ? { err: 'ask' } : { v: String(n) };
  }
  const isPrice = (el) => !!el && (el.id === 'n_price' || el.id === 'n_old') && el.type !== 'hidden';
  function priceType(el, pasted) {
    const s = el.value;
    if (!/^[\d\s]*$/.test(s)) { const r = pasted ? parsePrice(s) : null; if (r && r.v !== undefined) el.value = fmtPrice(r.v); return; } // «3.5» на полпути не трогаем
    const before = s.slice(0, el.selectionStart).replace(/\D/g, '').length, out = fmtNum(s.replace(/\D/g, '').slice(0, 13));
    if (out === s) return;
    el.value = out;
    let i = 0; for (let n = 0; i < out.length && n < before; i++) if (/\d/.test(out[i])) n++;
    try { el.setSelectionRange(i, i); } catch (x) {}
  }

  // ---------- ошибки формы: по одной, поле подсвечено ----------
  let ferr = null, moreOpen = null;
  function errPaint() {
    document.querySelectorAll('#app .ferr').forEach((x) => x.remove());
    document.querySelectorAll('#app .bad-f').forEach((x) => { x.classList.remove('bad-f'); x.querySelectorAll('[aria-invalid]').forEach((i) => { i.removeAttribute('aria-invalid'); i.removeAttribute('aria-describedby'); }); });
    const n = ferr && document.getElementById(ferr.id); if (!n) return;
    const box = n.closest('#morebox'); if (box && box.hidden) moreShow(true);
    const w = n.closest('.field, label.row') || n.parentNode;
    w.classList.add('bad-f'); n.setAttribute('aria-invalid', 'true'); n.setAttribute('aria-describedby', 'ferr');
    w.insertAdjacentHTML('afterend', '<div class="ferr" id="ferr" role="alert">' + Is('⚠') + esc(ferr.msg) + '</div>');
  }
  function moreShow(open) {
    moreOpen = open; const box = document.getElementById('morebox'), b = document.querySelector('#app [data-fmore]');
    if (box) box.hidden = !open; if (b) b.setAttribute('aria-expanded', String(open));
  }
  function fieldErr(id, msg) {
    ferr = { id: id, msg: msg }; errPaint(); toast(msg, '⚠️');
    setTimeout(() => { const n = document.getElementById(id); if (n) { n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'center' }); } }, 80);
  }

  // ---------- черновики форм (только свои поля: без карты, вставленного чужого объявления и галочки согласия) ----------
  const DRSKIP = ['s_card', 's_cname', 's_offer', 'n_paste'];
  const DR = { key: '', dirty: false, timer: 0, on: false, skip: '' };
  const drKey = (kind, id) => 'bozor_dr1_' + (V2 ? MK.id : 'tg') + '_' + ((tgUser && tgUser.id) || 0) + '_' + kind + '_' + (id || 'new');
  const formBox = () => document.querySelector('#app [data-dk]');
  const drLoad = (k) => { try { const d = JSON.parse(localStorage.getItem(k) || 'null'); return d && d.f ? d : null; } catch (e) { return null; } };
  const drStore = (k, d) => { try { localStorage.setItem(k, JSON.stringify(d)); } catch (e) {} };
  function drCollect(box) {
    const f = {};
    box.querySelectorAll('input,textarea,select').forEach((i) => { if (i.id && i.type !== 'file' && !i.id.startsWith('sd_') && !DRSKIP.includes(i.id)) f[i.id] = i.type === 'checkbox' ? i.checked : i.value; });
    if (box.dataset.dk.indexOf('_shop_') > 0) { readDl(); return { f: f, se: shopEmoji, cc: colorPick, dl: dl, geo: geoF }; }
    return { f: f, ph: photos.slice(), vd: video, pe: prodEmoji, mm: MM ? MM.state() : null };
  }
  function draftFlush() {
    clearTimeout(DR.timer); if (!DR.dirty) return;
    const box = formBox(); if (!box || box.dataset.dk !== DR.key) return;
    DR.dirty = false; drStore(DR.key, drCollect(box));
  }
  function draftTouch() { if (!formBox()) return; DR.dirty = true; clearTimeout(DR.timer); DR.timer = setTimeout(draftFlush, 400); }
  function draftDrop(k) { if (!k) return; if (DR.key === k) { clearTimeout(DR.timer); DR.dirty = false; DR.on = false; } try { localStorage.removeItem(k); } catch (e) {} }
  // первый показ формы: вернуть черновик (фото и категорию — до второй отрисовки, от категории зависят поля)
  function draftOpen() {
    const box = formBox();
    if (!box) { DR.key = ''; DR.on = false; return; }
    const k = box.dataset.dk; if (k === DR.key) return;
    DR.key = k; DR.dirty = false; DR.on = false; clearTimeout(DR.timer);
    if (DR.skip === k) { DR.skip = ''; return; }
    const d = drLoad(k); if (!d) return;
    if (k.indexOf('_shop_') > 0) { shopEmoji = d.se || ''; colorPick = d.cc || ''; dl = Array.isArray(d.dl) ? d.dl : null; geoF = d.geo || null; }
    else { photos = Array.isArray(d.ph) ? d.ph.slice(0, 6) : []; video = d.vd || ''; prodEmoji = d.pe || ''; if (MM) MM.state(d.mm || {}); }
    DR.on = true; formCache = d.f;
    if (['n_old', 'n_descr', 'n_vars', 'n_vlink'].some((id) => d.f[id])) moreOpen = true;
    restoreForm(); render(); formCache = d.f; restoreForm();
  }
  function draftClear() {
    delete RID[DR.key]; draftDrop(DR.key);
    const p = route() === 'seller/edit-p' ? D.myProducts.find((x) => x.id === editId) : null;
    photos = p ? p.photos.slice() : []; setVideo(p); prodEmoji = p ? p.e : ''; shopEmoji = ''; colorPick = ''; dl = null; geoF = null; moreOpen = null; ferr = null; if (MM) MM.state({});
    DR.skip = DR.key; DR.key = ''; $app.innerHTML = ''; render();
  }
  const drNote = (k) => (DR.on && DR.key === k ? '<div class="note drn" role="status"><span>' + Is('📝') + t('drNote') + '</span><button class="link" data-drclear="1">' + t('drClear') + '</button></div>' : '');
  window.addEventListener('pagehide', draftFlush);
  document.addEventListener('visibilitychange', () => { if (document.hidden) draftFlush(); });
  const onEdit = (e) => {
    const el = e.target; if (!el || !el.closest || !el.closest('[data-dk]')) return;
    if (isPrice(el) && e.type === 'input') priceType(el, /Paste|Drop/.test(e.inputType || ''));
    if (ferr && (el.id === ferr.id || (ferr.id === 'n_uz' && el.id === 'n_ru') || (ferr.id === 'n_ru' && el.id === 'n_uz'))) { ferr = null; errPaint(); }
    draftTouch();
  };
  document.addEventListener('input', onEdit);
  document.addEventListener('change', onEdit);
  document.addEventListener('focusout', (e) => { const el = e.target; if (!isPrice(el)) return; const r = parsePrice(el.value); if (r.v !== undefined) { if (el.value !== fmtPrice(r.v)) { el.value = fmtPrice(r.v); draftTouch(); } } });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-fmore],[data-drclear],[data-semo],[data-pemo],[data-color],[data-dadd],[data-ddel],[data-rmph],[data-rmvid],[data-mmk],[data-mmaddl],[data-parse]');
    if (!b) return;
    if (b.dataset.fmore) { moreShow(!moreOpen); return; }
    if (b.dataset.drclear) { draftClear(); return; }
    setTimeout(draftTouch, 0); // обработчики выше по цепочке уже переписали форму
  });

  // ---------- форма объявления: примеры и значки по базарам ----------
  const EX = { tg: ['iPhone 13 128GB', 'iPhone 13 128GB', '1 000 000'], mebel: ['Burchak divan', 'Угловой диван', '3 500 000'], texnika: ['Kir yuvish mashinasi', 'Стиральная машина', '1 000 000'], material: ['Sement M400', 'Цемент М400', '1 000 000'], dizayn: ['Logotip dizayni', 'Дизайн логотипа', '1 000 000'], it: ['Telegram bot yasash', 'Разработка Telegram-бота', '1 000 000'] };
  const MEMO = {
    mebel: [['📦', '🛋️', '🛏️', '🪑', '🚪', '🗄️', '🍽️', '🧸', '🪵', '🔩', '🛠️', '🪚'], ['🏪', '🛋️', '🛏️', '🪑', '🚪', '🪵', '🔩', '🛠️', '🪚', '🏭']],
    texnika: [['📦', '📱', '💻', '📺', '🧊', '🧺', '❄️', '🎧', '⌚', '🖨️', '📷', '🔌'], ['🏪', '📱', '💻', '📺', '🧊', '❄️', '🔌', '🛠️', '🎧', '🏭']],
    material: [['📦', '🧱', '🪵', '🪨', '🔩', '🪣', '🎨', '🚿', '🚪', '🪟', '🔌', '🛠️'], ['🏪', '🧱', '🪵', '🔩', '🎨', '🚿', '🛠️', '🚚', '🏗️', '🏭']],
    dizayn: [['📦', '🎨', '🖌️', '✏️', '📐', '🖼️', '🎬', '📷', '🖨️', '🏠', '💡', '🧩'], ['🏪', '🎨', '🖌️', '✏️', '📐', '🖼️', '🎬', '📷', '💡', '🧩']],
    it: [['📦', '💻', '📱', '🌐', '🤖', '🗄️', '🔐', '📊', '🧩', '⚙️', '🛠️', '💡'], ['🏪', '💻', '📱', '🌐', '🤖', '🔐', '📊', '⚙️', '🛠️', '💡']]
  };
  const exOf = () => EX[V2 ? MK.id : 'tg'] || EX.tg;
  const readDl = () => { if (dl) dl.forEach((d, i) => { const c = document.getElementById('sd_c' + i), p = document.getElementById('sd_p' + i); if (c) { d.c = c.value; d.p = p.value; } }); };
  function shopForm(sh) {
    sh = sh || {};
    if (!dl) dl = (sh.delivery || []).map((d) => ({ c: d.c, p: String(d.p) }));
    if (!shopEmoji) shopEmoji = sh.emoji || '🏪';
    if (!colorPick) colorPick = sh.color || COLORS[0];
    return '<div class="field"><label>' + t('shopName') + '</label><input id="s_name" maxlength="40" value="' + esc(sh.name || '') + '" placeholder="' + (V2 ? t('shopNamePh') : 'Nafis Butik') + '"></div>' +
      '<div class="field"><label>' + t('city') + '</label><select id="s_city">' + (sh.id ? '' : '<option value="">' + t('choose') + '</option>') + CITIES.map((c) => '<option value="' + esc(c) + '"' + (c === sh.city ? ' selected' : '') + '>' + esc(cityName(c)) + '</option>').join('') + '</select></div>' +
      '<div class="field"><label>' + t('shopCat') + '</label><select id="s_cat">' + (sh.id ? '' : '<option value="">' + t('choose') + '</option>') + CATS.map((c) => '<option value="' + c.id + '"' + (c.id === sh.cat ? ' selected' : '') + '>' + esc(L(c)) + '</option>').join('') + '</select></div>' +
      '<div class="field"><label>' + t('about') + '</label><textarea id="s_about" rows="2" maxlength="500">' + esc(sh.about || '') + '</textarea></div>' +
      '<div class="field"><label>' + t('contact') + (tgUser && tgUser.username ? '' : ' *') + '</label><input id="s_contact" maxlength="64" value="' + esc(sh.contact || (tgUser && tgUser.username ? '@' + tgUser.username : '')) + '"></div>' +
      '<div class="field"><label>' + t('logo') + '</label><div class="emojis">' + (V2 && MEMO[MK.id] ? MEMO[MK.id][1] : SEMO).map((e) => '<button data-semo="' + e + '" aria-label="' + e + '" class="' + (shopEmoji === e ? 'on' : '') + '">' + Io(e) + '</button>').join('') + '</div>' +
      '<div class="emojis" style="margin-top:8px">' + COLORS.map((c) => '<button data-color="' + c + '" class="' + (colorPick === c ? 'on' : '') + '" style="background:' + c + '"></button>').join('') + '</div></div>' +
      geoForm(sh) + '<div class="h2" style="margin-top:20px"><span>' + Is('🚚') + t('dSec') + '</span></div><div class="small muted fh">' + t('dHint') + '</div>' +
      dl.map((d, i) => '<div class="field drow"><select id="sd_c' + i + '">' + DC.concat('*').map((c) => '<option value="' + esc(c) + '"' + (c === d.c ? ' selected' : '') + '>' + esc(dcName(c)) + '</option>').join('') + '</select><input id="sd_p' + i + '" type="number" inputmode="numeric" min="0" placeholder="' + t('dPrice') + '" value="' + esc(d.p) + '"><button data-ddel="' + i + '" aria-label="✕">✕</button></div>').join('') +
      (dl.length <= DC.length ? '<button class="btn ghost" style="width:100%;margin-bottom:12px;padding:11px" data-dadd="1">' + t('dAdd') + '</button>' : '') +
      (dl.length ? '<div class="field"><label>' + t('dFree') + '</label><input id="s_free" type="number" inputmode="numeric" min="0" value="' + (+sh.free_from || '') + '"></div><label class="row small chk"><input type="checkbox" id="s_pickup"' + (sh.pickup === false ? '' : ' checked') + '> ' + t('dPick') + '</label>' : '') +
      '<div class="h2" style="margin-top:20px"><span>' + Is('💳') + t('cardSec') + '</span></div><div class="small muted fh">' + t('cardHint') + '</div>' +
      '<div class="field"><label>' + t('cardNum') + '</label><input id="s_card" inputmode="numeric" autocomplete="off" maxlength="23" placeholder="0000 0000 0000 0000" value="' + card4(esc(sh.card || '')) + '"></div>' +
      '<div class="field"><label>' + t('cardName') + '</label><input id="s_cname" autocomplete="off" maxlength="60" value="' + esc(sh.card_name || '') + '"></div>';
  }
  V.seller = (sub) => {
    if (!tg) return header({ back: true, title: t('myShop') }) + needTg(tgIntent() === 'seller' ? adminSc() : '') + tabbar('profile');
    if (!D.me) return header({ back: true, title: t('myShop') }) + loading() + tabbar('profile');
    const sh = D.me.shop;
    if (sub) justSaved = ''; // «Поделиться» сверху — только сразу после сохранения
    if (!sh || sub === 'edit') {
      const sk = drKey('shop', sh ? sh.id : '');
      return header({ back: true, title: sh ? t('shopEdit') : t('sellerForm') }) + '<div class="sec" data-dk="' + sk + '">' + drNote(sk) + (sh ? '' : '<div class="note">' + Is('🏪') + t('banner2s') + '<br>' + t('rules') + '<br><button class="link" style="margin-top:6px" data-go="#help">' + Is('📘') + t('help') + ' ›</button></div>' + adminSc()) + shopForm(sh) +
        (sh ? '' : '<label class="row small" style="margin:6px 0 14px;align-items:flex-start"><input type="checkbox" id="s_offer" style="width:auto;margin-top:2px"> ' + t('offer') + '</label>') + '<div style="height:60px"></div></div>' +
        '<div class="action"><div class="in"><button class="btn" data-saveshop="1"' + (busy ? ' disabled' : '') + '>' + (busy ? t('chatSending') : sh ? t('save') : t('send')) + '</button></div></div>' + tabbar('profile');
    }
    if (sub === 'add' || sub === 'edit-p') {
      const p = sub === 'edit-p' ? D.myProducts.find((x) => x.id === editId) : null;
      if (!prodEmoji) prodEmoji = (p && p.e) || '📦';
      const ask = !p && MM ? MM.ask() : null; // заявка из «ничего не найдено»: текст поиска и раздел уже подставлены
      const cur = document.getElementById('n_cat'), pc0 = cur ? cur.value : p ? p.cat : (ask && ask.cat) || sh.cat, pc = CATS.some((c) => c.id === pc0) ? pc0 : CATS[0].id; // чужая категория — та же, что покажет список
      const trusted = D.me.admin || D.myProducts.filter((x) => x.status === 'ok').length >= 10;
      const m = MM ? MM.fields(pc, p) : { req: '', opt: '', seg: '', product: true, filled: false };
      const rq = !!m.rq, sv = rq || NOC.includes(pc); // в заявке нет количества, старой цены и обязательной цены
      const uzl = S.lang === 'uz', main = uzl ? 'uz' : 'ru', oth = uzl ? 'ru' : 'uz', ex = exOf();
      const ov = p && p[oth] !== p[main] ? p[oth] : ''; // сервер копирует одно название в оба — копию не показываем
      if (moreOpen === null) moreOpen = !!(p && (ov || p.old || (!sv && +p.stock !== 1) || (p.vars || []).length || p.descr || p.video || p.vlink || m.filled));
      const k = drKey('p', p ? p.id : ask ? 'ask' : rq ? 'req' : ''); // черновик заявки не смешивается с черновиком объявления
      if (ask && DR.key !== k) DR.skip = k; // новый поиск — новая заявка, старый черновик не подставляем
      const emo = V2 && MEMO[MK.id] ? MEMO[MK.id][0] : PEMO;
      const inp = (id, v, ph) => '<input id="' + id + '" maxlength="120" value="' + esc(v) + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + '>';
      const price = (id, v, ph) => '<input id="' + id + '" type="text" inputmode="numeric" autocomplete="off" maxlength="24" value="' + fmtPrice(v) + '" placeholder="' + ph + '">';
      return header({ back: true, title: p ? t('editProduct') : rq ? t('reqAdd') : t('addProduct') }) + '<div class="sec"' + (sub === 'add' || p ? ' data-dk="' + k + '"' : '') + '>' + drNote(k) +
        (p && p.status === 'rejected' ? '<div class="note rej">' + Is('⚠') + '<b>' + t('st').rejected + (p.reason ? ':' : '') + '</b> ' + esc(p.reason || '') + '<br>' + t('rejFix') + '</div>' : '') +
        (p && p.status === 'ok' && !trusted ? '<div class="note">' + Is('🔁') + t(rq ? 'reqReHint' : 'reHint') + '</div>' : '') +
        (sv ? '<div class="note">' + Is(pc === JOB ? '💼' : rq ? '📝' : m.product ? 'ℹ' : '🛠') + K(pc, 'Hint') + '</div>' : '') + m.seg +
        '<div class="field"><label>' + t('photos') + '</label><div class="phs">' + photos.map((u, i) => '<div class="ph"><img src="' + esc(u) + '" alt=""><button data-rmph="' + i + '">✕</button></div>').join('') +
        (upl[k] ? '<div class="ph add upl" role="status"><span>' + t('upN').replace('{i}', upl[k].done + 1).replace('{n}', upl[k].n) + '</span></div>' : '') +
        (photos.length + (upl[k] ? upl[k].n - upl[k].done : 0) < 6 ? '<label class="ph add">' + t('addPhoto') + '<input id="n_file" type="file" accept="image/*" multiple hidden></label>' : '') + '</div></div>' +
        '<div class="field"><label for="n_' + main + '">' + (rq ? t('reqWhat') : t('titleL')) + ' *</label>' + inp('n_' + main, p ? p[main] : ask ? ask.title : '', rq ? m.ph : m.product ? ex[uzl ? 0 : 1] : '') + '</div>' +
        '<div class="field"><label for="n_price">' + (sv ? K(pc, 'Price') : t('price')) + (sv ? '' : ' *') + '</label>' + price('n_price', p ? p.price : '', ex[2]) + '<div class="small muted" id="n_cmp" style="margin-top:4px"></div></div>' +
        (m.req ? '<div id="mmfields">' + m.req + '</div>' : '') +
        '<div class="field"><label for="n_cat">' + t('shopCat') + '</label><select id="n_cat">' + CATS.map((c) => '<option value="' + c.id + '"' + (c.id === pc ? ' selected' : '') + '>' + esc(L(c)) + '</option>').join('') + '</select></div>' +
        (rq ? '<div class="field"><label for="n_descr">' + t('reqDetails') + '</label><textarea id="n_descr" rows="4" maxlength="2000">' + esc(p ? p.descr : '') + '</textarea></div><input id="n_old" type="hidden" value=""><input id="n_qty" type="hidden" value="1">' + (m.opt ? '<div id="mmopt">' + m.opt + '</div>' : '') :
        '<button type="button" class="btn ghost fmore" data-fmore="1" aria-expanded="' + moreOpen + '" aria-controls="morebox">' + t('fMore') + '</button>' +
        '<div id="morebox"' + (moreOpen ? '' : ' hidden') + '>' +
        (p ? '' : '<div class="field"><label>' + t('pasteLbl') + '</label><textarea id="n_paste" rows="3" placeholder="' + esc(ex[uzl ? 0 : 1]) + '&#10;💰 ' + ex[2] + ' so‘m"></textarea><button class="btn ghost" style="margin-top:6px" data-parse="1">' + th(t('pasteBtn')) + '</button></div>') +
        '<div class="field"><label for="n_' + oth + '">' + t(uzl ? 'pTitleRu' : 'pTitleUz') + '</label>' + inp('n_' + oth, ov, '') + '</div>' +
        (m.product ? '<div class="field"><label for="n_old">' + t('oldPrice') + '</label>' + price('n_old', p && p.old ? p.old : '', '') + '</div>' : '<input id="n_old" type="hidden" value="">') +
        (sv ? '<input id="n_qty" type="hidden" value="1">' : '<div class="field"><label for="n_qty">' + t('qty') + '</label><input id="n_qty" type="number" inputmode="numeric" value="' + (p ? p.stock : 1) + '"></div>') +
        (m.opt ? '<div id="mmopt">' + m.opt + '</div>' : '') +
        '<div class="field"><label for="n_vars">' + (sv ? K(pc, 'Vars') : t('variants')) + '</label><input id="n_vars" value="' + esc(p ? p.vars.join(', ') : '') + '" placeholder="' + (sv || V2 ? '' : 'S, M, L') + '"></div>' +
        '<div class="field"><label for="n_descr">' + t('descr') + '</label><textarea id="n_descr" rows="4" maxlength="2000">' + esc(p ? p.descr : '') + '</textarea></div>' +
        '<div class="field"><label>' + t('videoL') + '</label><div class="phs">' + (video ? '<div class="ph"><video src="' + esc(video) + '#t=0.1" preload="metadata" muted playsinline></video><button data-rmvid="1">✕</button></div>' : vstat ? '<div class="ph add"><span id="n_vst">' + esc(vstat) + '</span><button data-rmvid="1">✕</button></div>' : '<label class="ph add">' + t('addVideo') + '<input id="n_vid" type="file" accept="video/*" hidden></label>') + '</div></div>' +
        '<div class="field"><label for="n_vlink">' + t('vLinkL') + '</label><input id="n_vlink" type="url" inputmode="url" maxlength="300" value="' + esc(p ? p.vlink : '') + '" placeholder="https://"></div>' +
        (photos.length ? '' : '<div class="field"><label>' + t('icon') + '</label><div class="emojis">' + emo.map((e) => '<button data-pemo="' + e + '" aria-label="' + e + '" class="' + (prodEmoji === e ? 'on' : '') + '">' + Io(e) + '</button>').join('') + '</div></div>') +
        '</div>') +
        (p && !rq ? topBox(p) : '') +
        (p ? '<button class="btn ghost asb" data-go="#p/' + p.id + '">' + Is('👁') + t('asBuyer') + '</button>' : '') +
        (p ? '<div class="row" style="gap:8px;margin-bottom:8px">' + (p.status === 'ok' && sh.status === 'ok' ? '<button class="btn ghost" data-post="' + p.id + '">' + th(t('postBtn')) + '</button>' : '') + '<button class="btn ghost" data-dupp="' + p.id + '">' + th(t('dupBtn')) + '</button></div>' + (p.status !== 'pending' && sh.status === 'ok' ? '' : '<div class="small muted linklater">' + t('linkLater') + '</div>') : '') +
        (p && p.status === 'ok' && sh.status === 'ok' ? '<button class="btn ghost asb" data-sharep="' + p.id + '">' + Is('🔗') + t('shareAd') + '</button>' : '') +
        (p ? '<div class="row" style="gap:8px;margin-bottom:12px"><button class="btn ghost" data-hidep="' + p.id + '">' + hideLbl(p) + '</button><button class="btn danger" data-delp="' + p.id + '">' + Is('🗑') + t('del') + '</button></div>' : '') +
        '<div style="height:60px"></div></div><div class="action"><div class="in"><button class="btn" data-saveprod="' + (p ? p.id : '') + '"' + (busy ? ' disabled' : '') + '>' + (busy ? t('chatSending') : rq && !p ? t('reqSend') : t(p && p.status === 'hidden' ? 'saveBack' : 'save')) + '</button></div></div>' + tabbar('profile');
    }
    if (!D.shopOrders) { api('shopOrders').then((d) => { D.shopOrders = d.orders || []; render(); }).catch(fail); }
    const prods = D.myProducts, inc = D.shopOrders || [];
    const rev = inc.filter((o) => o.status === 'done').reduce((a, o) => a + +o.total - (+o.delivery || 0), 0);
    const views = prods.reduce((a, p) => a + (p.views || 0), 0);
    const link = shopLink(sh.id);
    const shOk = (p) => sh.status === 'ok' && p.status === 'ok';
    const fresh = prods.find((p) => p.id === justSaved && shOk(p));
    const prow = (p) => { const row = '<button class="prow" data-editp="' + p.id + '"><div class="mini" style="background:' + color(sh) + '">' + pic(p, 'im') + '</div><div class="cn"><b>' + esc(L(p)) + '</b><div class="small muted">' + pr(p) + (isS(p) ? '' : ' · ' + p.stock + ' ' + t('pcs')) + ' · ' + Is('👁') + (p.views || 0) + '</div>' + (p.status === 'rejected' && p.reason ? '<div class="small" style="color:var(--danger)">' + esc(p.reason) + '</div>' : '') + '</div><span class="st ' + p.status + '">' + stLbl(p) + '</span></button>';
      return shOk(p) ? '<div class="prowr">' + row + '<button class="pshare" data-sharep="' + p.id + '" aria-label="' + esc(t('shareAd') + ': ' + L(p)) + '" title="' + esc(t('shareAd')) + '">' + Io('🔗') + '</button></div>' : row; };
    const ro = !!(MM && MM.reqOnly(sh)); // buyer's profile: no shop numbers, link or incoming orders
    return header({ back: true, title: t(ro ? 'mmMyReq' : 'myShop') }) + '<div class="sec">' +
      '<div class="hello"><div class="slogo" style="background:' + color(sh) + ';width:52px;height:52px">' + I(sh.emoji || '🏪') + '</div><div style="flex:1"><b>' + esc(sh.name) + '</b><div class="small muted">' + esc(cityName(sh.city)) + ' · <span class="st ' + sh.status + '">' + t('st')[sh.status] + '</span></div></div><button class="chip gear" data-go="#seller/edit" aria-label="' + t('shopEdit') + '">' + Io('⚙') + '</button></div>' +
      (fresh ? '<div class="note shfresh">' + Is('✅') + '<b>' + esc(L(fresh)) + '</b><button class="btn" data-sharep="' + fresh.id + '">' + Is('🔗') + t('shareAd') + '</button></div>' : '') +
      (D.joined ? '<div class="note">' + Is('🎉') + '<b>' + t('joinedT') + '</b><br>' + th(t('joinedS')) + '<br><span class="small muted">' + t('rules') + '</span></div>' : '') +
      (sh.status === 'pending' ? '<div class="note">' + Is('⏳') + t('pendingShop') + ' ' + t('botWill') + '</div>' : '') + (sh.status === 'rejected' && sh.reject_reason ? '<div class="note">' + Is('⚠') + esc(sh.reject_reason) + '</div>' : '') +
      (ro ? '<div class="note">' + Is('ℹ') + t('mmClient') + '</div>' + adminSc() : '<div class="stats"><div class="stat"><b>' + views + '</b><span>' + t('views') + '</span></div><div class="stat"><b>' + inc.length + '</b><span>' + t('orders') + '</span></div><div class="stat"><b>' + (rev >= 1e6 ? (rev / 1e6).toFixed(1) + 'M' : rev ? Math.round(rev / 1000) + 'k' : '0') + '</b><span>' + t('revenue') + '</span></div></div>') +
      (sh.status === 'ok' && !ro ? '<div class="field"><label>' + t('shopLink') + '</label><div class="linkbox"><code>' + link + '</code><button class="chip on" data-copy="' + link + '">' + t('copy') + '</button></div></div><div class="row" style="gap:8px;margin-bottom:14px"><button class="btn ghost" data-share="' + sh.id + '">' + Is('🔗') + t('share') + '</button><button class="btn ghost" data-go="#shop/' + sh.id + '">' + Is('👀') + t('openShop') + '</button></div>' : '') +
      (chatSys() ? '<button class="row helpl" data-go="#chats/s">' + Is('💬') + t('chats') + '<span id="chus">' + cntHtml(CH.unread.s) + '</span></button>' : '') +
      (!ro && D.me.want_notify !== undefined ? wantRow(D.me.want_notify) : '') +
      '<button class="row helpl" data-go="#help">' + Is('📘') + t('help') + '<span>›</span></button>' +
      (ro ? '' : '<div class="h2">' + t('incoming') + '</div>' + (D.shopOrders ? (inc.length ? '<div class="olist">' + inc.map((o) => orderCard(o, 'seller')).join('') + '</div>' : '<div class="muted small">' + t('noOrders') + '</div>') : loading())) +
      '<div class="h2" style="margin-top:18px">' + t(ro ? 'mmMyReq' : 'myProducts') + ' (' + prods.length + ')</div>' +
      (prods.length ? prods.map(prow).join('') : '<div class="muted small">' + (ro ? MM.reqEmpty() : t('addFirst')) + '</div>') +
      '<div style="height:70px"></div></div><div class="action"><div class="in"><button class="btn" data-newp="1">＋ ' + t(ro ? 'reqBtn' : 'addProduct') + '</button></div></div>' + tabbar('profile');
  };
  // жалобы на переписку: AV — открытые переписки по id жалобы; повторно не запрашиваем, сервер пишет в журнал каждое открытие
  const AV = {};
  const admAt = (at) => dlabel(at).slice(0, 5) + ' ' + hhmm(at);
  const admMsg = (m, hit) => '<div class="amsg' + (m.role === 's' ? ' s' : '') + (hit && +hit === +m.id ? ' hit' : '') + '"><b>' + t(m.role === 's' ? 'chatRoleS' : 'chatRoleB') + '</b> <time class="small muted">' + admAt(m.at) + '</time>' + (m.kind === 'geo' ? geoBody(m) : '<div>' + esc(m.text).replace(/\n/g, '<br>') + '</div>') + '</div>';
  function reportCard(r) {
    const x = AV[r.id] || { ban: {} }, sh = shopById(r.shop), id = esc(r.id), dis = x.busy ? ' disabled' : '';
    const ban = (k) => '<button class="btn ' + (x.ban[k] ? 'ghost' : 'danger') + '" data-adm="ban:' + id + ':' + k.toLowerCase() + ':' + (x.ban[k] ? 0 : 1) + '"' + dis + '>' + t((x.ban[k] ? 'admUnb' : 'admBan') + k) + '</button>';
    return '<div class="ocard arep"><div class="oh"><b>' + Is('⚑') + esc(sh ? sh.name : t('chatRoleS')) + '</b><span class="small muted">' + admAt(r.created_at) + '</span></div><div class="oi">' + (r.reason ? esc(r.reason) : '<span class="muted">' + t('admNoWhy') + '</span>') + '</div>' +
      (x.open ? '<div class="amsgs" tabindex="0" role="log" aria-label="' + t('admRep') + '">' + (x.msgs.length ? x.msgs.map((m) => admMsg(m, x.hit)).join('') : '<div class="muted small">' + t('admEmpty') + '</div>') + '</div><div class="obtns">' + ban('B') + ban('S') + '</div>' : '') +
      '<div class="obtns"><button class="btn ghost" data-adm="view:' + id + '"' + dis + '>' + t(x.open ? 'admHide' : 'admView') + '</button><button class="btn" data-adm="done:' + id + '"' + dis + '>' + t('admDone') + '</button></div></div>';
  }
  async function adminAct(v) {
    const [k, id, role, on] = v.split(':'), x = AV[id] || (AV[id] = { ban: {} }), draw = () => { if (route() === 'admin') stay(render); };
    if (x.busy) return;
    if (k === 'view' && x.msgs) { x.open = !x.open; draw(); return; }
    if (k === 'ban' && on === '1' && !confirm(t('admBanQ'))) return;
    x.busy = true; draw();
    try {
      if (k === 'view') { const r = await api('chatAdminView', { report: id }, 20000); x.msgs = (Array.isArray(r.msgs) ? r.msgs : []).filter(Boolean); x.hit = r.msg; x.open = true; }
      else if (k === 'ban') { await api('adminChatBan', { report: id, role: role, on: on === '1' }, 20000); x.ban[role.toUpperCase()] = on === '1'; toast(t(on === '1' ? 'admBanOk' : 'admUnbOk')); }
      else { await api('adminReportDone', { report: id }, 20000); delete AV[id]; if (D.admin) D.admin.chat_reports = (D.admin.chat_reports || []).filter((r) => r.id !== id); if (D.me.queue) D.me.queue--; toast(t('admDoneOk')); }
    } catch (e) { fail(e); }
    x.busy = false; draw();
  }
  V.admin = () => {
    if (!tg || !(D.me && D.me.admin)) return header({ back: true, title: t('admin') }) + (D.me ? needTg() : loading()) + tabbar('profile');
    if (!D.admin) { api('adminData').then((d) => { D.admin = d; render(); }).catch(fail); return header({ back: true, title: t('admin') }) + loading() + tabbar('profile'); }
    const a = D.admin;
    if (D.stat === undefined) { D.stat = null; api('adminStats', { days: 14 }).then((d) => { D.stat = d; if (route() === 'admin') stay(render); }).catch(() => {}); } // старый сервер: блока нет
    const shopQ = (a.shops || []).map((s) => '<div class="ocard"><div class="oh"><b>' + Is(s.emoji) + esc(s.name) + '</b><span class="st pending">' + t('st').pending + '</span></div><div class="oi">' + Is('📍') + esc(cityName(s.city)) + ' · ' + esc(L(catById(s.cat))) + '<br>' + esc(s.about) + '<br>' + Is('💬') + esc(s.contact) + '</div><div class="obtns"><button class="btn" data-mod="shop:' + s.id + ':ok">' + t('approve') + '</button><button class="btn danger" data-mod="shop:' + s.id + ':rejected">' + t('reject') + '</button></div></div>').join('');
    const prodQ = (a.products || []).map((p0) => { const p = pmap(p0); return '<div class="ocard"><div class="row" style="align-items:flex-start"><div class="mini amini">' + pic(p, 'im') + '</div><div class="oi" style="flex:1"><b>' + esc(p.ru) + '</b> / ' + esc(p.uz) + '<br>' + money(p.price) + ' · ' + p.stock + ' ' + t('pcs') + '<br>' + Is('🏪') + esc((p0.bz_shops || {}).name || '') + (p.status === 'ok' ? '<br><span class="st accepted">' + t('reBadge') + '</span>' : '') + (p.descr ? '<br><span class="small muted">' + esc(p.descr.slice(0, 160)) + '</span>' : '') + '</div></div>' + (p.video ? '<div class="avid">' + vtag(p) + '</div>' : '') + (p.vlink ? '<div style="margin-top:8px">' + vbtn(p) + '</div>' : '') + (p.photos.length > 1 ? '<div class="phs" style="margin-top:8px">' + p.photos.slice(1).map((u) => '<div class="ph"><img src="' + esc(u) + '" alt=""></div>').join('') + '</div>' : '') + '<div class="obtns"><button class="btn" data-mod="product:' + p.id + ':ok">' + t('approve') + '</button><button class="btn danger" data-mod="product:' + p.id + ':rejected">' + t('reject') + '</button></div></div>'; }).join('');
    const reps = a.chat_reports || [], names = a.recheck_shops || []; // старый сервер их не присылает
    const nameQ = names.map((s) => '<div class="ocard arep"><div class="oh"><b>' + Is(s.emoji) + esc(s.name) + '</b><span class="st accepted">' + t('reBadge') + '</span></div><div class="oi">' + Is('📍') + esc(cityName(s.city)) + ' · ' + esc(L(catById(s.cat))) + '<br>' + Is('💬') + esc(s.contact) + '</div><div class="obtns"><button class="btn" data-mod="shop:' + esc(s.id) + ':ok">' + t('approve') + '</button><button class="btn danger" data-mod="shop:' + esc(s.id) + ':rejected:all">' + t('reject') + '</button></div></div>').join('');
    return header({ back: true, title: t('admin') }) + '<div class="sec">' +
      '<div class="stats"><div class="stat"><b>' + a.stats.shops + '</b><span>' + t('shops') + '</span></div><div class="stat"><b>' + a.stats.products + '</b><span>' + t('products') + '</span></div><div class="stat"><b>' + a.stats.orders + '</b><span>' + t('orders') + '</span></div></div>' +
      (reps.length ? '<div class="h2">' + t('admRep') + ' (' + reps.length + ')</div><div class="small muted fh">' + t('admLog') + '</div>' + reps.map(reportCard).join('') : '') +
      (names.length ? '<div class="h2" style="margin-top:16px">' + t('admNames') + ' (' + names.length + ')</div><div class="small muted fh">' + t('admNamesH') + '</div>' + nameQ : '') +
      '<div class="h2" style="margin-top:16px">' + t('queueShops') + ' (' + (a.shops || []).length + ')</div>' + (shopQ || '<div class="muted small">' + t('queueEmpty') + '</div>') +
      '<div class="h2" style="margin-top:16px">' + t('queueProducts') + ' (' + (a.products || []).length + ')</div>' + (prodQ || '<div class="muted small">' + t('queueEmpty') + '</div>') +
      ((a.managed || []).length ? '<div class="h2" style="margin-top:16px">' + t('managedT') + ' (' + a.managed.length + ')</div><div class="note">' + t('managedHint') + '</div>' + a.managed.map((s) => '<div class="ocard"><div class="oh"><b>' + Is(s.emoji) + esc(s.name) + '</b><span class="small muted">' + s.count + ' ' + t('pcs') + '</span></div><div class="oi">' + Is('📍') + esc(cityName(s.city)) + '<br>' + Is('💬') + '<a' + extAttr(s.contact, { plain: 1, tg: s.tg }) + '>' + esc(s.contact) + '</a></div><div class="obtns"><button class="btn" data-copy="' + esc(inviteText(s)) + '">' + Is('🔗') + t('invite') + '</button><button class="btn ghost" data-go="#shop/' + s.id + '">' + Is('👀') + t('openShop') + '</button></div></div>').join('') : '') +
      ST.box(D.stat, { uz: S.lang === 'uz', esc: esc, cat: (k) => L(catById(k)) || k }) +
      paysHtml() +
      '<div class="h2" style="margin-top:16px">' + t('allOrders') + '</div>' + ((a.orders || []).length ? '<div class="olist">' + a.orders.map((o) => orderCard(o, 'admin')).join('') + '</div>' : '<div class="muted small">' + t('noOrders') + '</div>') +
      '</div>' + tabbar('profile');
  };

  // ---------- notices about new buyer requests (one switch per user for all bazaars) ----------
  let wantVal = 1, wantState = '', wantBusy = false, wantsOffAsked = false; // wantState: '' waiting | 'done' | 'err'
  const wantRow = (on) => '<label class="wantsw"><input type="checkbox" data-want="1"' + (on ? ' checked' : '') + (wantBusy ? ' disabled' : '') + '><span><b>' + t('wantL') + '</b><small>' + t('wantH') + '</small></span></label>';
  async function setWants(on) {
    if (wantBusy) return false;
    wantBusy = true; let done = false;
    try {
      const r = await api('wantNotify', { on: on }, 20000);
      wantVal = r.on ? 1 : 0; done = true;
      if (D.me && D.me.want_notify !== undefined) D.me.want_notify = wantVal;
      toast(t(wantVal ? 'wantOn' : 'wantOff'));
    } catch (x) { toast(t('wantErr'), '⚠️'); }
    wantBusy = false; rerender(); return done;
  }
  // the «switch off» button under the bot notice: ?go=wants_off
  async function wantsOffNow() {
    wantState = ''; rerender();
    const done = await setWants(false);
    wantState = done ? 'done' : 'err';
    if (done) { // a reload of the app must not switch it off again after the seller turned it back on
      const q = new URLSearchParams(location.search); q.delete('go');
      try { history.replaceState(history.state, '', location.pathname + (String(q) ? '?' + q : '') + location.hash); } catch (x) {}
    }
    rerender();
  }
  V.wants = () => {
    const h = header({ back: true, title: t('wantT') });
    if (!tg) return h + needTg() + tabbar('profile');
    if (wantState === 'err' || (wantState !== 'done' && D.me && D.me.error)) return h + '<div class="empty" role="alert">' + art('offline', '📡') + t('wantErr') + '<br><br><button class="btn" style="padding:12px 22px" data-wantoff="1">' + t('retry') + '</button></div>' + tabbar('profile');
    if (wantState !== 'done' && (wantBusy || wantsOffAsked || !D.me)) return h + loading() + tabbar('profile');
    const on = D.me && D.me.want_notify !== undefined ? D.me.want_notify : wantVal;
    return h + '<div class="sec"><div class="note" role="status">' + Is('✅') + t(on ? 'wantOn' : 'wantOff') + '</div>' + wantRow(on) + '<button class="btn ghost" style="width:100%" data-go="#seller">' + t('myShop') + '</button></div>' + tabbar('profile');
  };
  document.addEventListener('change', (e) => { if (e.target.dataset && e.target.dataset.want) setWants(e.target.checked); });

  // ---------- инструкция для продавцов ----------
  const HH = { uz: [657, 712, 687, 421, 232, 686], ru: [638, 729, 704, 442, 232, 686] }; // высота картинок шагов при ширине 390
  V.help = () => header({ back: true, title: t('help') }) + '<div class="sec"><div class="muted" style="margin-bottom:14px">' + t('helpLead') + '</div>' +
    t('helpS').map((x, i) => '<div class="hstep"><div class="hn">' + (i + 1) + '</div><div><b>' + x[0] + '</b><p>' + th(x[1]) + '</p><img loading="lazy" width="390" height="' + HH[S.lang][i] + '" src="help/' + (i + 1) + '-' + S.lang + '.webp" alt="' + esc(x[0]) + '"></div></div>').join('') +
    '<div class="h2">' + t('helpRules') + '</div><ul class="hrules">' + t('helpR').map((x) => '<li>' + x + '</li>').join('') + '<li>' + t('rules') + '</li></ul>' +
    '<div class="row" style="gap:8px;margin-top:14px"><button class="btn" data-go="#seller">' + (D.me && D.me.shop ? t('myShop') : t('becomeSeller')) + '</button><button class="btn sec2" data-shareh="1" aria-label="' + t('helpShare') + '">' + Io('🔗') + '</button></div></div>' + tabbar('profile');

  // ---------- правила площадки ----------
  V.rules = () => { const l = t('rulesL'); return header({ back: true, title: t('rulesT') }) + '<div class="sec"><ol class="rules">' + l.slice(0, 8).map((x) => '<li>' + esc(x) + '</li>').join('') + '</ol><p class="rcont">' + esc(l[8]) + '</p></div>' + tabbar('profile'); };

  // ---------- движение ----------
  const RM = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  let bnTimer = 0, bnStop = false, animNext = false, okTimer = 0;
  const stopBn = () => { if (bnTimer) { clearInterval(bnTimer); bnTimer = 0; } };
  // автопрокрутка баннеров: один таймер, render() он не вызывает; пропадает вместе с главной
  // активная точка (или «3 / 12») следует за прокруткой ленты; общий код баннеров и галереи товара
  function wireDots(sc, el) {
    const step = () => sc.children.length > 1 ? sc.children[1].getBoundingClientRect().left - sc.children[0].getBoundingClientRect().left : 0;
    let cur = -1;
    const idx = () => { const s = step(); if (!s) return 0; const max = sc.scrollWidth - sc.clientWidth; return sc.scrollLeft >= max - 2 ? sc.children.length - 1 : Math.min(sc.children.length - 1, Math.round(sc.scrollLeft / s)); };
    const mark = () => { if (!el) return; const i = idx(); if (i === cur) return; cur = i; if (el.classList.contains('gcnt')) el.textContent = (i + 1) + ' / ' + sc.children.length; else for (let k = 0; k < el.children.length; k++) el.children[k].classList.toggle('on', k === i); };
    sc.addEventListener('scroll', mark, { passive: true }); mark();
    return { idx: idx, step: step };
  }
  const initGallery = () => { const g = document.querySelector('#app .gallery'), d = g && g.nextElementSibling; if (d && (d.classList.contains('gdots') || d.classList.contains('gcnt'))) wireDots(g, d); };
  function initBanners() {
    stopBn();
    const bn = document.querySelector('#app .banners'); if (!bn) return;
    const w = wireDots(bn, bn.nextElementSibling && bn.nextElementSibling.classList.contains('dots') ? bn.nextElementSibling : null), idx = w.idx, step = w.step;
    const halt = () => { bnStop = true; stopBn(); };
    bn.addEventListener('touchstart', halt, { passive: true }); bn.addEventListener('pointerdown', halt, { passive: true }); bn.addEventListener('wheel', halt, { passive: true });
    if (bnStop || RM.matches || bn.children.length < 2) return;
    bnTimer = setInterval(() => {
      if (!bn.isConnected) { stopBn(); return; }
      if (document.hidden) return;
      const n = bn.children.length, i = (idx() + 1) % n;
      bn.scrollTo({ left: i * step(), behavior: 'smooth' });
    }, 5000);
  }
  window.addEventListener('pagehide', stopBn);
  // фото на весь экран: те же картинки, что в галерее; увеличение двумя пальцами (на это время снимаем maximum-scale)
  let Z = null;
  const zoomOff = () => {
    if (!Z) return false;
    const z = Z; Z = null;
    const n = z.wd.idx(); z.el.remove(); $app.inert = false; document.documentElement.style.overflow = '';
    if (z.meta) z.meta.content = z.vp;
    const g = document.querySelector('#app .gallery'), im = g && g.querySelectorAll('img')[n];
    if (im) { g.scrollLeft += im.getBoundingClientRect().left - g.getBoundingClientRect().left; try { im.focus({ preventScroll: true }); } catch (x) {} }
    return true;
  };
  // «назад», крестик и Esc — одно и то же: убираем слой и свою запись истории
  const zoomClose = () => { if (!zoomOff()) return false; if (history.state && history.state.zoom) history.back(); return true; };
  function zoomOpen(im) {
    const all = [...im.parentNode.querySelectorAll('img')], el = document.createElement('div');
    if (Z) return;
    el.id = 'zoom'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', t('zoomT'));
    el.innerHTML = '<div class="zs">' + all.map((x) => '<div><img src="' + esc(x.currentSrc || x.src) + '" alt="' + t('zoomT') + '"></div>').join('') + '</div>' + (all.length > 1 ? '<div class="zn" aria-hidden="true"></div>' : '') + '<button class="zx" aria-label="' + t('zoomClose') + '">✕</button>';
    document.body.appendChild(el);
    const sc = el.firstChild, meta = document.querySelector('meta[name="viewport"]'), vp = meta ? meta.content : '';
    sc.scrollLeft = all.indexOf(im) * sc.clientWidth;
    const n = el.querySelector('.zn'); if (n) n.classList.add('gcnt');
    Z = { el: el, meta: meta, vp: vp, wd: wireDots(sc, n) };
    if (meta) meta.content = vp.replace(/,\s*maximum-scale=[\d.]+/, '');
    $app.inert = true; document.documentElement.style.overflow = 'hidden';
    history.pushState(Object.assign({}, history.state, { zoom: 1 }), '');
    const x = el.querySelector('.zx'); x.onclick = zoomClose; x.focus({ preventScroll: true });
  }
  document.addEventListener('click', (e) => { if (e.target.matches && e.target.matches('#app .gallery img')) zoomOpen(e.target); });
  document.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('#app .gallery img')) { e.preventDefault(); zoomOpen(e.target); } });
  window.addEventListener('popstate', zoomOff); // и после перезагрузки с открытым фото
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
  let focusQ = false, qTimer = 0, bootNav = 0; // bootNav — запись истории, с которой открыли приложение
  function goBack() { if (route() === 'orders' && navId === bootNav) { location.replace('#profile'); return; } history.length > 1 ? history.back() : (location.hash = '#home'); }
  const route = () => { const h = location.hash.replace(/^#/, ''); return !h || h.indexOf('tgWebApp') >= 0 ? 'home' : h; };
  function render() {
    let [r, a, b, b2] = route().split('/');
    if (r === 'catalog' && b) { // #catalog/раздел/запрос: ссылка со страницы поиска; дальше адрес обычный
      try { V._q = decodeURIComponent(b).slice(0, 60); } catch (x) {}
      history.replaceState(history.state, '', '#catalog/' + a); b = '';
    }
    if (r === 'chat' && !(a === 'new' ? UUID.test(b) && (!b2 || UUID.test(b2)) : UUID.test(a))) r = 'home'; // чужой формат id — на главную
    if (r === 'chat' && chatKeep(a, b)) return;
    const html = r === 'chat' ? V.chat(a, b, b2) : r === 'chats' ? V.chats() : r === 'catalog' ? V.catalog(a) : r === 'p' ? V.p(a) : r === 'same' ? V.same(a) : r === 'shop' ? V.shop(a) : r === 'shops' ? V.shops() : r === 'favs' ? V.favs() : r === 'cart' ? V.cart() : r === 'checkout' ? V.checkout() : r === 'ok' ? V.ok() :
      r === 'orders' ? V.orders() : r === 'profile' ? V.profile() : r === 'seller' ? V.seller(a) : r === 'admin' ? V.admin() : r === 'help' ? V.help() : r === 'wants' ? V.wants() : r === 'rules' ? V.rules() : V.home();
    const pv = document.querySelector('#app .pv'), playing = pv && !pv.paused;
    const cs = render.r === r ? [...document.querySelectorAll('#app .chips')].map((x) => x.scrollLeft) : []; render.r = r;
    const bo = document.querySelector('#app .banners,#app .gallery'), bl = bo && render.k === route() ? bo.scrollLeft : 0;
    // плавное появление: при смене экрана и при первом показе данных, но не при вводе в поиск/фильтры
    const enter = render.k !== route() || animNext; render.k = route(); animNext = false;
    $app.classList.toggle('enter', enter);
    $app.innerHTML = html;
    const nb = bl && document.querySelector('#app .banners,#app .gallery'); if (nb) nb.scrollLeft = bl;
    initBanners(); initGallery(); // после возврата прокрутки галереи — иначе активной станет первая точка
    if (cs.some(Boolean)) document.querySelectorAll('#app .chips').forEach((x, i) => { x.scrollLeft = cs[i] || 0; });
    // выбранный раздел в ряду категорий всегда на экране
    const on = r === 'catalog' && document.querySelector('#app .catchips .chip.on');
    if (on) { const row = on.parentNode, dx = on.getBoundingClientRect().left - row.getBoundingClientRect().left; if (dx < 16 || dx + on.offsetWidth > row.clientWidth - 16) row.scrollLeft += dx - 16; }
    // экран перерисован, пока ролик играл — возвращаем тот же плеер, чтобы просмотр не сбросился
    if (pv && (playing || pv.currentTime > 0)) { const nv = [...document.querySelectorAll('#app .pv')].find((x) => x.src === pv.src); if (nv) { nv.replaceWith(pv); if (playing) pv.play().catch(() => {}); } }
    document.documentElement.lang = S.lang;
    pgWire(); chatHook(r);
    if (tg) { if (r === 'home') tg.BackButton.hide(); else tg.BackButton.show(); }
    draftOpen(); errPaint(); cmpHint();
    if (focusQ) { focusQ = false; const q = document.getElementById('q'); if (q) { q.focus(); const n = q.value.length; try { q.setSelectionRange(n, n); } catch (x) {} } }
  }
  // при каждом входе в заказы/кабинет/модерацию — тихо подтягиваем свежие данные
  const FRESH = { orders: ['myOrders', (d) => { D.myOrders = d.orders || []; }], seller: ['shopOrders', (d) => { D.shopOrders = d.orders || []; }], admin: ['adminData', (d) => { D.admin = d; }] };
  function refresh() {
    const r = route(), f = FRESH[r];
    if (r === 'orders' && !tg) { loadGuest().then(() => { if (route() === r) render(); }).catch(() => {}); return; }
    if (!f || !tg) return;
    api(f[0]).then((d) => { f[1](d); if (route() === r) rerender(); }).catch(() => {});
    if (r === 'seller') api('me').then((d) => { meIn(d); D.myProducts = (d.products || []).map(pmap); if (route() === r) rerender(); }).catch(() => {});
  }
  // у каждой записи истории свой номер: при «назад» возвращаем прокрутку и число показанных карточек
  const NAV = {}; let navId = 0, navSeq = Date.now();
  function navEnter() {
    let st = history.state;
    if (!st || !st.nav) { st = Object.assign({}, st || {}, { nav: ++navSeq }); try { history.replaceState(st, ''); } catch (x) {} }
    navId = st.nav; return NAV[navId];
  }
  window.addEventListener('hashchange', () => {
    draftFlush(); // старая форма ещё на экране
    if (navId) NAV[navId] = { y: window.scrollY, k: PG.k, n: PG.n };
    const old = navEnter(); fsClear();
    if (old) { PG.k = old.k; PG.n = Math.min(old.n, PGMAX); } else { PG.k = ''; PG.n = 0; }
    window.scrollTo(0, 0); dl = null; geoF = null; ferr = null; moreOpen = null; zoomOff(); sheetClose(); render(); refresh();
    if (old && old.y && PG.k === old.k) pgFill(old.n, old.y);
  });
  function pgFill(target, y) {
    const k = PG.k;
    while (PG.k === k && document.documentElement.scrollHeight < y + innerHeight + 600 && PG.n < Math.min(target, PG.list.length) && document.getElementById('pgm')) { const n = PG.n; pgMore(); if (PG.n === n) break; }
    window.scrollTo({ top: y, behavior: 'instant' });
  }

  let formCache = {};
  function keepForm() { formCache = {}; readDl(); document.querySelectorAll('#app input,#app textarea,#app select').forEach((i) => { if (i.id && i.type !== 'file' && !i.id.startsWith('sd_')) formCache[i.id] = i.type === 'checkbox' ? i.checked : i.value; }); }
  function restoreForm() { Object.keys(formCache).forEach((id) => { const i = document.getElementById(id); if (i) { if (i.type === 'checkbox') i.checked = formCache[id]; else i.value = formCache[id]; } }); }
  // данные могли прийти, пока человек печатает: поле ввода остаётся в фокусе
  const rerender = () => {
    const f = document.activeElement, id = f && f.id && $app.contains(f) && f.matches('input,textarea,select') ? f.id : '', s = id ? f.selectionStart : null;
    keepForm(); render(); restoreForm();
    const n = id && document.getElementById(id); if (n && n !== document.activeElement) { n.focus({ preventScroll: true }); if (s != null) try { n.setSelectionRange(s, s); } catch (x) {} }
  };
  // перерисовка без прыжка: первый видимый блок остаётся на том же месте экрана
  function stay(fn) {
    if (window.scrollY < 1) { fn(); return; }
    const H = document.documentElement, all = () => [...document.querySelectorAll('#app .card[data-go],#app .srow,#app .pp>*,#app .sec>*')], key = (e) => e.dataset.go || e.className + '|' + e.textContent.slice(0, 40);
    const hd = document.querySelector('#app .top'), y0 = hd ? hd.getBoundingClientRect().bottom : 0, seen = {};
    const vis = all().map((e) => { const y = e.getBoundingClientRect().top, k = key(e); seen[k] = (seen[k] || 0) + 1; return { e: e, y: y, k: k, n: seen[k] }; }).filter((x) => x.y >= y0 && x.y < innerHeight);
    H.style.overflowAnchor = 'none'; fn(); // собственная привязка браузера сдвинула бы второй раз
    const now = all(); let dy = 0;
    for (const v of vis) { let n = 0; const b = v.e.isConnected ? v.e : now.find((e) => key(e) === v.k && ++n === v.n); if (b) { dy = b.getBoundingClientRect().top - v.y; break; } }
    if (Math.abs(dy) >= 1) window.scrollBy({ top: dy, behavior: 'instant' });
    requestAnimationFrame(() => requestAnimationFrame(() => { H.style.overflowAnchor = ''; }));
  }
  const val = (id) => { const e = document.getElementById(id); return e ? e.value.trim() : ''; };
  // ссылка «написать продавцу» с готовым текстом заказа: всегда переписка в Telegram (по имени или по номеру)
  function sellerMsg(o) {
    const c = String(o.contact || '').trim(); if (!c) return null;
    const lines = (o.items || []).map((i) => '• ' + (S.lang === 'uz' ? i.tu || i.t : i.t) + (i.v ? ' (' + i.v + ')' : '') + ' × ' + i.q + ' — ' + money(i.p * i.q));
    const txt = t('hello') + ' №' + o.no + '\n' + lines.join('\n') + (+o.delivery ? '\n🚚 ' + t('delivery') + ': ' + money(o.delivery) : '') + '\n' + t('total') + ': ' + money(o.total) + '\n' + t('fromSite') + ': ' + (S.user.name || '') + ', ' + (S.user.phone || '') + ((o.way || way) === 'courier' && S.user.addr ? '\n📍 ' + (S.user.city ? S.user.city + ', ' : '') + S.user.addr : '');
    return chatLink(c, txt, shopById(o.shop) || o.bz_shops);
  }
  const TGNAME = /^[a-z]\w{3,31}$/i;
  function chatLink(contact, txt, sh) {
    const p = parseContact(contact), own = String((sh && ((EXTRA[sh.id] || {}).tg || sh.tg)) || '').trim().replace(/^@/, ''), user = TGNAME.test(own) ? own : p.user;
    const to = user || (p.phone ? '+' + p.phone : ''); if (!to) return null;
    return { url: 'https://t.me/' + to + (txt ? '?text=' + encodeURIComponent(txt) : ''), txt: txt || '', phone: p.phone };
  }
  // в contact бывает «@имя», «номер», «номер / @имя», «номер / номер»; из почты (a@mail.uz) имя не берём
  function parseContact(contact) {
    // ссылки-приглашения (t.me/joinchat/…, t.me/+…) — не имя и не номер; t.me/+998… из одних цифр остаётся номером
    const c = String(contact || '').replace(/(?:https?:\/\/)?(?:t|telegram)\.me\/(?:joinchat(?![\w])\S*|\+(?!\d+(?![\w-]))\S*)/gi, ' ').trim();
    const re = /(^|[^\w.])(?:@|(?:https?:\/\/)?(?:t|telegram)\.me\/)([a-z]\w{3,31})(?!\w|\.\w)/gi, at = re.exec(c);
    const user = at ? at[2] : ''; // одно слово без @ и ссылки именем не считаем
    const m = c.replace(re, '$1 ').replace(/\S*@\S*/g, ' ').match(/\+?\d(?:[\s().-]*\d){8,}/);
    return { user: user, phone: m ? uzPhone(m[0]) : '' };
  }
  // 90-123-45-67, 8-90-123-45-67, 998… → 998XXXXXXXXX; чужая страна только с «+»; непонятное — пусто (кнопки нет)
  function uzPhone(raw) {
    const plus = raw[0] === '+';
    let d = raw.replace(/\D/g, '');
    if (!plus && d.length === 18) d = d.slice(0, 9); // два номера подряд
    else if (!plus && d.length === 20 && d[0] === '8' && d[10] === '8') d = d.slice(0, 10);
    if (d.length === 9 && !plus) return '998' + d;
    if (d.length === 10 && d[0] === '8' && !plus) return '998' + d.slice(1);
    const own = raw.match(/^\s*\+?998[\s().-]*\d{2}[\s().-]*\d{3}[\s.-]*\d{2}[\s.-]*\d{2}(?!\d)/); // «+998901234567 24/7»: хвост не часть номера
    if (own) return own[0].replace(/\D/g, '');
    if (d.startsWith('998')) return d.length === 12 || d.length === 24 ? d.slice(0, 12) : '';
    return plus && d.length >= 10 && d.length <= 15 ? d : '';
  }
  function openChat(m, done) {
    if (m.txt && navigator.clipboard) navigator.clipboard.writeText(m.txt).then(() => toast(t(done)), () => {});
    if (tg) tg.openTelegramLink(m.url); else window.open(m.url, '_blank', 'noopener');
  }
  // значки связи: только доступные способы; buyer — это ответ покупателю (extra не читаем)
  const ICO = {
    tg: '<path fill="currentColor" d="M3.2 11.3 19.6 4.9c.8-.3 1.5.2 1.2 1.400l-2.8 13.2c-.2.900-.8 1.1-1.5.700l-4.2-3.1-2 2c-.2.200-.4.400-.8.400l.3-4.3 7.800-7c.3-.3-.1-.5-.5-.2l-9.600 6.100-4.200-1.300c-.9-.3-.9-.9.200-1.500z"/>',
    wa: '<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3.5a8.500 8.500 0 0 0-7.3 12.800L3.5 20.500l4.300-1.100A8.500 8.500 0 1 0 12 3.500z"/></g><path fill="currentColor" d="M9 7.800c.3 0 .6 0 .8.5l.8 1.900c.1.3-.3.800-.6 1.100.8 1.500 1.900 2.500 3.4 3.200.3-.3.700-1 1-1s1.9.9 2 1.100c.1.200.1 1.200-.7 1.800-.7.600-1.700.7-2.7.400-3.3-1-5.700-4.300-5.900-5.500-.1-1.200.5-2.5 1.900-3.500z"/>',
    ig: '<g fill="none" stroke="currentColor" stroke-width="2"><rect x="3.5" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/></g><circle cx="17" cy="7" r="1.300" fill="currentColor"/>',
    tel: '<path fill="currentColor" d="M6.600 3.500 9.500 3l1.700 4.500-2 1.500c1 2.300 2.800 4.100 5.100 5.200l1.600-1.900 4.600 1.800-.4 3c-.2 1.3-1.300 2.200-2.600 2.200C10.200 19 4.500 12.800 4.500 6.300c0-1.3.8-2.5 2.1-2.8z"/>',
  };
  const ib = (k, url, label) => '<a class="ib ib-' + k + '" href="' + esc(url) + '" data-cl="1"' + (k === 'tel' ? '' : ' target="_blank" rel="noopener"') + ' aria-label="' + esc(label) + '" title="' + esc(label) + '"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">' + ICO[k] + '</svg></a>';
  function icons(contact, txt, sh, buyer, noTg) {
    const n = parseContact(contact).phone, x = (!buyer && sh && EXTRA[sh.id]) || {}, ig = String(x.ig || '').replace(/^@/, '');
    const m = !noTg && chatLink(contact, txt, sh), q = txt ? '?text=' + encodeURIComponent(txt) : '';
    const out = (m ? ib('tg', m.url, t('aTg')) : '') + (n ? ib('wa', 'https://wa.me/' + n + q, t('aWa')) : '') +
      (/^[\w.]{1,30}$/.test(ig) ? ib('ig', 'https://ig.me/m/' + ig, t('aIg')) : '') + (n ? ib('tel', 'tel:+' + n, t('aCall')) : '');
    return out ? '<div class="ibar" role="group" aria-label="' + t('aRow') + '">' + out + '</div>' : '';
  }
  const altRow = (contact, txt, sh) => icons(contact, txt, sh, false, true); // рядом уже есть кнопка Telegram
  const greet = (p) => (isS(p) ? K(p, 'Hi') : t('askHi')) + (sel[p.id] ? ' (' + sel[p.id] + ')' : ''); // черновик во внутреннем чате
  const prodText = (p) => (isS(p) ? K(p, 'Hi') : t('askHi')) + '\n«' + L(p) + '»' + (sel[p.id] ? ' (' + sel[p.id] + ')' : '') + ' — ' + pr(p) + '\n' + prodLink(p.id);
  // готовые вопросы продавцу: лишние не показываем (размер уже в вариантах, город известен)
  function askList(p) {
    const a = t('ask'), city = S.user.city;
    if (isS(p) && (!MM || MM.kind(p) !== 'product')) return Object.entries(t(isJ(p) ? 'askJ' : 'askS'));
    const l = [['stock', a.stock]];
    if (p.cat === 'ovqat' || p.cat === 'gozal') l.push(['fresh', a.fresh]);
    else if (p.cat === 'tech') l.push(['warr', a.warr], ['color', a.color]);
    else { if (!p.vars.length) l.push(['size', a.size]); l.push(['color', a.color]); }
    l.push(['deliv', city ? a.delivC.replace('{c}', city) : a.deliv], ['photo', a.photo], ['last', a.last]);
    return l;
  }
  function askBlock(p, sh) {
    const inn = chatOn(sh); if (isReq(p) || (D.me && D.me.shop && D.me.shop.id === p.shop) || (!inn && !chatLink(sh.contact, '', sh))) return '';
    const who = isJ(p) ? 'J' : isSvc(p) ? 'S' : '';
    return '<div class="h2">' + t('askT' + who) + '</div><div class="asks">' + askList(p).map((x) => '<button class="chip" data-ask="' + x[0] + '">' + esc(x[1]) + '</button>').join('') + '</div><div class="small muted" style="margin:8px 0 16px">' + t(inn ? 'askHIn' : 'askH' + who) + '</div>';
  }
  function askSeller(id, k) {
    const p = prodById(id), q = p && askList(p).find((x) => x[0] === k); if (!q) return;
    if (chatOn(shopById(p.shop))) { chatGo(p.shop, p.id, q[1] + (sel[id] ? ' (' + sel[id] + ')' : '')); return; }
    const sh = shopById(p.shop) || {}, m = chatLink(sh.contact, t(isJ(p) ? 'askHiJ' : isS(p) ? 'askHiS' : 'askHi') + '\n«' + L(p) + '»' + (sel[id] ? ' (' + sel[id] + ')' : '') + ' — ' + pr(p) + '\n' + prodLink(id) + '\n\n' + q[1], sh);
    if (m) { haptic(); openChat(m, 'askOk'); }
  }
  // услугу не кладут в корзину: клиент пишет мастеру с готовым текстом
  function orderService(id) {
    const p = prodById(id); if (!p) return;
    if (chatOn(shopById(p.shop))) { chatGo(p.shop, p.id, greet(p)); return; }
    const sh = shopById(p.shop) || {}, m = chatLink(sh.contact, prodText(p), sh);
    haptic('medium');
    if (m) openChat(m, 'copiedMsg'); else if (sh.contact) toast(sh.contact, '💬'); else toast(t('noContact'), '💬');
  }
  function openContact(c, d) { // d — data-атрибуты кнопки: s магазин, p товар, o номер заказа, plain — без готового текста (пишет админ)
    d = d || {}; c = String(c || '').trim();
    const sh = d.s ? shopById(d.s) : null, p = d.p ? prodById(d.p) : null;
    const txt = d.plain ? '' : p ? prodText(p) : d.o ? t('ordHi') + ' №' + d.o : t('shopHi') + (sh ? '\n' + shopLink(sh.id) : '');
    const m = chatLink(c, txt, sh || { tg: d.tg });
    if (m) { haptic(); openChat(m, 'copiedMsg'); } else toast(c || t('noContact'), '💬');
  }

  // ---------- чат покупатель ↔ продавец и геопозиция (CHAT-SPEC v3 §8, §14) ----------
  // Чат виден, только если сервер прислал me.chat = 1; на старом сервере остаётся прежний внешний контакт.
  const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, (c) => (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16)));
  const $id = (i) => document.getElementById(i);
  const chatSys = () => !!(tg && D.me && D.me.chat === 1);
  const ownShop = (id) => !!(D.me && D.me.shop && D.me.shop.id === id);
  // Внутренний чат: продавец вошёл (sh.chat) или у магазина есть контакт (тогда диалог ждёт продавца).
  // CH.no — магазины, где сервер ответил nochat (старый сервер): там остаётся внешний мессенджер.
  const chatOn = (sh) => chatSys() && !!sh && UUID.test(sh.id) && !ownShop(sh.id) && (sh.chat === true || (!CH.no.has(sh.id) && canPass(sh) && (!MM || MM.ready())));
  // есть кому передать сообщение и чем подтвердить магазин: узбекский номер, @имя, ссылка t.me или поле tg (reachable на сервере)
  // без lookbehind: старые iOS не разберут весь файл
  const IGPART = /(^|[^\w@.\/])(?:instagram|insta|инстаграм|инста|ig)(?:\s*[:\-–]\s*|\s+)@?[\w.]+|(?:https?:\/\/)?(?:www\.)?instagram\.com\/\S*/gi;
  function canPass(sh) {
    if (String(sh.tg || '').trim()) return true;
    const c = String(sh.contact || '').replace(IGPART, '$1 ').trim(), x = parseContact(c);
    return TGNAME.test(c) || !!x.user || /^998\d{9}$/.test(x.phone);
  }
  const CH = { no: new Set(), unread: { b: 0, s: 0 }, has: false, pingAt: 0, by: {}, order: {}, tone: {}, list: { b: null, s: null }, more: {}, lerr: false, lback: 0, lk: '', lt: 0, pre: null, maxH: 0, w: 0, atB: true };
  const CHS = new Map(); // открытые за сеанс диалоги — только в памяти: в localStorage переписку не пишем
  let C = null;
  const pollMult = () => Math.max(1, +(D.me && D.me.poll_mult) || 1);
  const n99 = (n) => (n > 99 ? '99+' : String(n));
  const cpLen = (s) => Array.from(s).length;

  // --- счётчики непрочитанного: правим на месте, без render() ---
  const unreadAll = () => CH.unread.b + CH.unread.s;
  const cntHtml = (n) => (n ? '<em class="cnt">' + n99(n) + '</em> ' : '') + '›';
  const chuSub = () => (unreadAll() ? t('chatsBuyN').replace('{n}', CH.unread.b).replace('{m}', CH.unread.s) : '');
  function setUnread(u, has) {
    if (u) { CH.unread = { b: Math.max(0, +u.b || 0), s: Math.max(0, +u.s || 0) }; CH.pingAt = Date.now(); }
    if (has !== undefined) CH.has = !!has;
    if (unreadAll()) CH.has = true;
    document.querySelectorAll('#app .tab[data-go="#chats"]').forEach((x) => { x.querySelectorAll('em,.vh').forEach((e) => e.remove()); x.insertAdjacentHTML('beforeend', chatTab()); });
    const a = $id('chu'), b = $id('chus'), s = $id('chusb');
    if (a) a.innerHTML = cntHtml(unreadAll()); if (b) b.innerHTML = cntHtml(CH.unread.s); if (s) s.textContent = chuSub();
  }
  function meIn(d) { D.me = d; if (d && d.chat === 1) setUnread(d.unread, d.has_chats); }
  const chatTab = () => (chatSys() && unreadAll() ? '<em aria-hidden="true">' + n99(unreadAll()) + '</em><span class="vh">, ' + t('chatNew') + ': ' + unreadAll() + '</span>' : '');

  // --- кнопки входа в чат и внешний контакт ---
  const noEmo = (s) => s.replace(/^💬\s*/, '');
  const unreadBy = (sid) => (CH.by[sid] && CH.by[sid].unread) || 0;
  const chatAria = (sid) => (unreadBy(sid) ? t('chatWriteN').replace('{n}', unreadBy(sid)) : noEmo(t('chatWrite')));
  const chatBtn = (sh, cls, txt, pid, pre) => '<button class="' + cls + '" data-ch="open" data-s="' + esc(sh.id) + '"' + (pid ? ' data-p="' + esc(pid) + '"' : '') + (pre ? ' data-t="' + esc(pre) + '"' : '') + ' aria-label="' + esc(chatAria(sh.id)) + '">' + txt + (unreadBy(sh.id) ? ' <em class="cnt">' + n99(unreadBy(sh.id)) + '</em>' : '') + '</button>';
  const extLabel = (contact, sh) => t(chatLink(contact, '', sh) ? 'chatExtTg' : 'writeSeller');
  const extBtn = (contact, cls, c) => '<button class="' + (cls || 'chip') + '" data-ch="ext" data-v="' + esc(contact) + '"' + (c ? ' data-s="' + esc(c.shopId) + '"' + (c.pid ? ' data-p="' + esc(c.pid) + '"' : '') : '') + '>' + esc(extLabel(contact, c && shopById(c.shopId))) + '</button>';
  // пояснение «почему внешний мессенджер» — только когда чат вообще включён, иначе оно было бы неправдой
  const extNote = (sh) => (chatSys() && sh && sh.id && sh.contact && !chatOn(sh) && !ownShop(sh.id) ? '<div class="small muted extn">' + Is('ℹ') + t('chatExtNote') + '</div>' : '');
  const extAttr = (contact, a) => ' data-contact-seller="' + esc(contact) + '"' + Object.keys(a || {}).map((k) => (a[k] ? ' data-' + k + '="' + esc(a[k]) + '"' : '')).join('');
  function prodIcon(sh, p) {
    if (chatOn(sh) && linked(sh)) return isS(p) ? '' : chatBtn(sh, 'btn sec2 chb', Io('💬'), p.id); // не вошедшему хватает главной кнопки «Написать»
    return '';
  }
  function shopContact(sh) {
    return chatOn(sh) && sh.chat === true ? chatBtn(sh, 'chip', th(t('chatWrite'))) : ''; // не вошедшему — большая кнопка shopBar
  }
  function orderContact(o, sh) { // чип под названием магазина, одинаковый для чата и внешнего мессенджера
    const s = shopById(o.shop), ext = chatSys() && !!s; let b = '';
    if (chatOn(s)) b = chatBtn(s, 'chip', th(t('chatWrite')), '', t('chatOrderNo').replace('{n}', o.no));
    else if (sh.contact && o.status !== 'cancel') b = '<button class="chip"' + extAttr(sh.contact, { s: o.shop, o: o.no, tg: sh.tg }) + '>' + Is('💬') + (ext ? extLabel(sh.contact, s || sh) : t('writeSeller')) + '</button>' + extNote(s) + altRow(sh.contact, t('ordHi') + ' №' + o.no);
    return b ? '<div class="ocon">' + b + '</div>' : '<br>';
  }
  // вопрос и «заказать услугу» открывают диалог с готовым текстом в поле; сам текст не отправляется
  function chatGo(sid, pid, txt) {
    const ex = CH.by[sid];
    CH.pre = { key: ex ? ex.id : 'new_' + sid, pid: pid || '', txt: txt || '' }; haptic();
    location.hash = ex ? '#chat/' + ex.id : '#chat/new/' + sid + (pid ? '/' + pid : '');
  }

  // --- карты: в адрес уходят только числа ---
  const GEO_BOX = { a1: 36.5, a2: 46.5, o1: 55, o2: 74 }; // та же рамка, что на сервере и в базе
  const inBox = (a, o) => a >= GEO_BOX.a1 && a <= GEO_BOX.a2 && o >= GEO_BOX.o1 && o <= GEO_BOX.o2;
  const geoOk = (g) => !!g && g.lat != null && g.lon != null && inBox(+g.lat, +g.lon);
  const r5 = (x) => Math.round(x * 1e5) / 1e5;
  const mapBtn = (g, cls, txt, go) => '<button class="' + cls + '" data-ch="map" data-v="' + (+g.lat).toFixed(5) + ',' + (+g.lon).toFixed(5) + (go ? ',g' : '') + '">' + txt + '</button>';
  function openMap(v) {
    const [a, o, g] = String(v).split(','), lat = Number(a), lon = Number(o);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;
    const url = g ? 'https://maps.google.com/?q=' + lat.toFixed(5) + ',' + lon.toFixed(5) : 'https://yandex.uz/maps/?pt=' + lon.toFixed(5) + ',' + lat.toFixed(5) + '&z=16&l=map';
    if (tg && tg.openLink) tg.openLink(url); else window.open(url, '_blank', 'noopener');
  }
  // точка магазина для покупателя: Яндекс, Google и адрес/ориентир
  const shopGeo = (sh) => (!geoOk(sh && sh.geo) ? '' : '<div class="georow">' + mapBtn(sh.geo, 'chip', th(t('geoShow'))) + mapBtn(sh.geo, 'link small', t('geoGoogle'), 1) + (sh.geo.addr ? '<div class="small muted gadr">' + esc(sh.geo.addr) + '</div>' : '') + '</div>');
  // градусы, минуты, секунды: 41°18'39.9"N 69°16'47.0"E, 41°18′39,9″ с. ш. …, 41.31° N, 69.28° E → [широта, долгота]
  function parseDms(s) {
    s = String(s || '').replace(/с\.?\s*ш\.?/gi, 'N').replace(/ю\.?\s*ш\.?/gi, 'S').replace(/в\.?\s*д\.?/gi, 'E').replace(/з\.?\s*д\.?/gi, 'W').trim();
    const n = '(\\d{1,3}(?:[.,]\\d+)?)\\s*', one = n + '[°º]\\s*(?:' + n + "['′’‘]\\s*(?:" + n + "(?:[\"″”“]|['′’‘]{2})\\s*)?)?([NSEW])?";
    const m = s.match(new RegExp('^' + one + '[\\s,;]*' + one + '$', 'i')); if (!m) return null;
    const f = (x) => +String(x || 0).replace(',', '.'), v = (i) => (f(m[i + 1]) < 60 && f(m[i + 2]) < 60 ? f(m[i]) + f(m[i + 1]) / 60 + f(m[i + 2]) / 3600 : NaN) * (/[SW]/i.test(m[i + 3] || '') ? -1 : 1);
    const a = (m[4] || 'N').toUpperCase(), b = (m[8] || (m[4] && /[EW]/i.test(m[4]) ? 'N' : 'E')).toUpperCase(), la = /[NS]/.test(a), x = v(1), y = v(5);
    return la === /[NS]/.test(b) || Number.isNaN(x) || Number.isNaN(y) ? null : la ? [x, y] : [y, x];
  }
  // ссылка на точку (Яндекс/Google) или «широта, долгота» → {lat, lon, swap} либо {err: bad|short|out}
  function parseMapInput(s) {
    s = String(s == null ? '' : s).trim(); if (!s || s.length > 2000) return { err: 'bad' };
    if (/(maps\.app\.goo\.gl|goo\.gl\/maps|yandex\.[a-z.]+\/maps\/-\/)/i.test(s)) return { err: 'short' };
    s = s.replace(/^[([]([^]*)[)\]]$/, '$1').trim();
    const N = '(-?\\d{1,3}(?:\\.\\d+)?)', sep = '\\s*,\\s*', end = '(?![\\d.])'; let lat, lon;
    const dms = (x) => { const p = parseDms(x); if (p) [lat, lon] = p; return !!p; };
    if (/:\/\/|^www\.|yandex\.|google\./i.test(s)) {
      let u = s.replace(/\+/g, ' '); try { u = decodeURIComponent(u); } catch (x) {}
      const two = (re, lonFirst) => { const k = u.match(new RegExp(re)); if (!k) return false; lat = +(lonFirst ? k[2] : k[1]); lon = +(lonFirst ? k[1] : k[2]); return true; };
      const pair = N + sep + N + end;
      const ok = /yandex\./i.test(u) // у Яндекса порядок «долгота, широта»; ll — лишь центр карты, поэтому последним
        ? two('whatshere\\[point\\]=' + pair, 1) || two('[?&]pt=' + pair, 1) || two('[?&]ll=' + pair, 1)
        : two('!3d' + N + '!4d' + N) || two('[?&](?:q|query|ll|destination)=(?:loc:)?\\s*' + pair) || two('/(?:place|search)/' + pair) || dms((u.match(/\/(?:place|search)\/([^/@?]+)/) || [])[1]) || two('@' + pair);
      if (!ok) return { err: 'bad' };
    } else if (!dms(s)) {
      const m = s.match(new RegExp('^' + N + '(?:\\s*[,;]\\s*|\\s+)' + N + '$')) || s.match(/^(-?\d{1,3}(?:,\d+)?)(?:\s*;\s*|\s+)(-?\d{1,3}(?:,\d+)?)$/);
      if (!m) return { err: 'bad' };
      lat = +m[1].replace(',', '.'); lon = +m[2].replace(',', '.');
    }
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || (!lat && !lon)) return { err: 'bad' };
    if (inBox(lat, lon)) return { lat: r5(lat), lon: r5(lon) };
    // меняем местами, только если первое число похоже на долготу Узбекистана (≥56), а не на широту Москвы 55,75
    return lat >= 56 && inBox(lon, lat) ? { lat: r5(lon), lon: r5(lat), swap: true } : { err: 'out' };
  }
  // координаты устройства — только после нажатия: LocationManager (Bot API 8.0) → navigator.geolocation → ручной ввод
  function getPoint() {
    return new Promise((done) => {
      let over = false; const res = (v) => { if (!over) { over = true; clearTimeout(tm); done(v); } };
      const tm = setTimeout(() => res({ err: 'nodev' }), 60000); // с запасом: человек читает окно разрешения
      const web = () => {
        if (!navigator.geolocation) { res({ err: 'nodev' }); return; }
        navigator.geolocation.getCurrentPosition((p) => res({ lat: r5(p.coords.latitude), lon: r5(p.coords.longitude), acc: p.coords.accuracy }), () => res({ err: 'nodev' }), { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
      };
      const LM = tg && tg.LocationManager; let v8 = false;
      try { v8 = !!LM && !!tg.isVersionAtLeast && tg.isVersionAtLeast('8.0'); } catch (x) {}
      if (!v8) { web(); return; }
      const ask = () => {
        if (!LM.isLocationAvailable) { web(); return; }
        try { LM.getLocation((d) => { if (d && d.latitude != null && Number.isFinite(+d.latitude) && Number.isFinite(+d.longitude)) res({ lat: r5(+d.latitude), lon: r5(+d.longitude), acc: d.horizontal_accuracy }); else res({ err: LM.isAccessRequested && !LM.isAccessGranted ? 'denied' : 'nodev' }); }); } catch (x) { web(); }
      };
      try { if (LM.isInited) ask(); else LM.init(ask); } catch (x) { web(); }
    });
  }

  // --- нижний лист геопозиции: для сообщения (mode chat) и для магазина (mode shop) ---
  let G = null, gSeq = 0;
  function sheetClose() {
    const s = $id('sheet'); gSeq++; if (!s) return false;
    const b = G && G.back; s.remove(); G = null; $app.inert = false;
    if (b && b.isConnected) try { b.focus({ preventScroll: true }); } catch (x) {}
    return true;
  }
  function sheetDraw() {
    let s = $id('sheet'); if (!s) { s = document.createElement('div'); s.id = 'sheet'; document.body.appendChild(s); }
    const g = G, cancel = '<button class="btn ghost" data-ch="gclose">' + t('chatCancel') + '</button>', LM = tg && tg.LocationManager; let h;
    $app.inert = true;
    if (g.step === 'menu') h = '<button class="shi" data-ch="gmine"><i>' + I('📍') + '</i>' + t('geoMine') + '</button><button class="shi" data-ch="gpaste"><i>' + I('🔗') + '</i>' + t('geoPaste') + '</button><div class="shb">' + cancel + '</div>';
    else if (g.step === 'wait') h = '<div class="empty shw" role="status"><div class="spin"></div>' + t('geoWait') + '</div><div class="shb">' + cancel + '</div>';
    else if (g.step === 'paste') h = (g.err ? '<div class="note" role="alert">' + t(g.err) + '</div>' : '') + (g.err === 'geoDenied' && LM && LM.openSettings ? '<button class="btn ghost shs" data-ch="gset">' + t('geoSettings') + '</button>' : '') +
      '<div class="field"><label for="g_in">' + t('geoPaste') + '</label><input id="g_in" autocomplete="off" maxlength="2000" value="' + esc(g.raw || '') + '"><div class="small muted shn">' + t('geoPasteHint') + '</div></div><div class="shb">' + cancel + '<button class="btn" data-ch="gnext">' + t('geoNext') + '</button></div>';
    else {
      const p = g.ap ? { lat: Math.round(g.pt.lat * 1e3) / 1e3, lon: Math.round(g.pt.lon * 1e3) / 1e3 } : g.pt, out = !inBox(p.lat, p.lon); g.use = p;
      h = '<b class="sht">' + t('geoConfirm') + '</b><div class="gpt">' + Is('📍') + p.lat.toFixed(5) + ', ' + p.lon.toFixed(5) + '</div>' + mapBtn(p, 'link small gck', t('geoCheck')) +
        (g.swap ? '<div class="note">' + t('geoSwap') + '</div>' : '') + (out ? '<div class="note" role="alert">' + Is('⚠') + t('geoOut') + '</div>' : '') + (g.acc > 500 ? '<div class="note">' + Is('⚠') + t('geoLowAcc').replace('{m}', Math.round(g.acc)) + '</div>' : '') +
        '<label class="shc"><input type="checkbox" id="g_ap"' + (g.ap ? ' checked' : '') + '> ' + t('geoApprox') + '</label><div class="field"><label for="g_lab">' + t('geoLabel') + '</label><input id="g_lab" maxlength="120" value="' + esc(g.lab || '') + '"></div>' +
        '<div class="shb">' + cancel + '<button class="btn" data-ch="gsend"' + (out ? ' disabled' : '') + '>' + t('chatSend') + '</button></div>';
    }
    s.innerHTML = '<div class="shbg" data-ch="gclose"></div><div class="shp" role="dialog" aria-modal="true" aria-label="' + t(g.mode === 'shop' ? 'geoShopT' : 'chatGeo') + '">' + h + '</div>';
    const f = s.querySelector(g.step === 'paste' ? '#g_in' : g.step === 'ok' ? '[data-ch=gsend]:not([disabled])' : 'button'); if (f) try { f.focus({ preventScroll: true }); } catch (x) {}
  }
  async function geoMine() {
    const g = G, my = ++gSeq; g.step = 'wait'; sheetDraw();
    const p = await getPoint();
    if (G !== g || my !== gSeq) return; // лист закрыли — точку выбрасываем
    if (p.err) { g.step = 'paste'; g.err = p.err === 'denied' ? 'geoDenied' : 'geoNoDev'; sheetDraw(); return; }
    geoGot(p);
  }
  function geoNext() {
    const f = $id('g_in'); if (!f || !G) return; G.raw = f.value; const p = parseMapInput(f.value);
    if (p.err) { G.err = { short: 'geoShort', out: 'geoOut' }[p.err] || 'geoBad'; sheetDraw(); return; }
    geoGot(p);
  }
  function geoGot(p) {
    if (G.mode === 'chat') { G.pt = { lat: p.lat, lon: p.lon }; G.acc = p.acc || 0; G.swap = !!p.swap; G.err = ''; G.step = 'ok'; sheetDraw(); return; }
    if (!inBox(p.lat, p.lon)) { G.step = 'paste'; G.err = 'geoOut'; sheetDraw(); return; }
    geoF = { lat: p.lat, lon: p.lon, addr0: (geoF && geoF.addr0) || '', dirty: true }; sheetClose(); rerender(); draftTouch();
    if (p.swap) toast(t('geoSwap'), '🔁'); else if (p.acc > 500) toast(t('geoLowAcc').replace('{m}', Math.round(p.acc)), '⚠️');
    const b = document.querySelector('#geosh [data-ch=map]'); if (b) b.focus({ preventScroll: true });
  }
  // --- «Местоположение магазина» в форме продавца; поле geo уходит, только если продавец что-то менял ---
  let geoF = null;
  function geoForm(sh) {
    if (!D.me || D.me.chat === undefined) return ''; // старый сервер точку не сохранит — не обещаем
    if (!geoF) geoF = geoOk(sh) ? { lat: +sh.lat, lon: +sh.lon, addr0: sh.addr || '' } : { lat: null, lon: null, addr0: '' };
    const has = geoF.lat != null;
    return '<div id="geosh"><div class="h2" style="margin-top:20px">' + th(t('geoShopT')) + '</div><div class="small muted fh">' + t('geoShopNote') + '</div>' +
      (has ? '<div class="gset"><b>' + geoF.lat.toFixed(5) + ', ' + geoF.lon.toFixed(5) + '</b>' + mapBtn(geoF, 'link small', t('geoCheck')) + '<button class="link small" data-ch="gclear">' + t('geoClear') + '</button></div><div class="field"><label for="s_addr">' + t('geoAddr') + '</label><input id="s_addr" maxlength="120" value="' + esc(geoF.addr0) + '"></div>' : '') +
      '<div class="gbtns"><button class="btn ghost" data-ch="shere">' + Is('📍') + t('geoHere') + '</button><button class="btn ghost" data-ch="spaste">' + Is('🔗') + t('geoPaste') + '</button></div><div class="small muted fh">' + t('geoHereHint') + '</div></div>';
  }
  function geoPatch() {
    if (!geoF) return {};
    if (geoF.lat == null) return geoF.dirty ? { geo: null } : {};
    const a = val('s_addr'); return geoF.dirty || a !== geoF.addr0 ? { geo: { lat: geoF.lat, lon: geoF.lon, addr: a } } : {};
  }

  // --- экран диалога ---
  const draftK = (c) => 'bzd_' + c.key;
  const draftGet = (c) => { if (c.draft === undefined) { try { c.draft = sessionStorage.getItem(draftK(c)) || ''; } catch (x) { c.draft = ''; } } return c.draft; };
  const draftSet = (c, v) => { c.draft = v; try { if (v) sessionStorage.setItem(draftK(c), v); else sessionStorage.removeItem(draftK(c)); } catch (x) {} };
  const enterSends = () => !!window.matchMedia && matchMedia('(pointer: fine)').matches; // на телефоне Enter — новая строка
  const atChat = () => route().startsWith('chat/');
  const onChat = (c) => !!C && C === (c || C) && atChat() && !!$id('cv');
  const dist = () => document.documentElement.scrollHeight - innerHeight - window.scrollY;
  const toBottom = () => { window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }); CH.atB = true; };
  const p2 = (x) => String(x).padStart(2, '0');
  const hhmm = (at) => { const d = new Date(at); return p2(d.getHours()) + ':' + p2(d.getMinutes()); };
  const dkey = (at) => new Date(at).toDateString();
  const dlabel = (at) => { const d = new Date(at); return p2(d.getDate()) + '.' + p2(d.getMonth() + 1) + '.' + d.getFullYear(); };
  const chatState = (key, o) => Object.assign({ key: key, id: '', shopId: '', pid: '', side: 'b', shop: null, buyer: null, product: null, notify: true, msgs: [], ids: new Set(), pend: [], last: 0, more: false, ro: 0, upto: 0, blocked: { me: false, other: false }, readonly: false, offl: false, silent: 0, st: 'load', bar: '', act: Date.now(), back: 0, products: {}, wid: {}, day: '', lp: '', limit: false, fresh: false, timer: 0, busy: false, hold: 0, loading: false }, o);
  V.chat = (a, b, c) => {
    const key = a === 'new' ? 'new_' + b : a, H = header({ back: true, title: t('chats') });
    if (!tg) return H + needTg(ordBtn()) + tabbar('chats');
    if (!D.me) return H + loading() + tabbar('chats');
    if (D.me.error) return H + '<div class="empty">' + art('offline', '📡') + t('chatLoadErr') + '<br><br><button class="btn cbtn" data-ch="reme">' + t('chatTry') + '</button></div>' + tabbar('chats');
    if (!chatSys()) return H + '<div class="empty">' + art('chats', '💬') + t('chatOff') + '<br><br>' + ordBtn() + '</div>' + tabbar('chats');
    if (!C || C.key !== key) { C = CHS.get(key) || chatState(key, a === 'new' ? { shopId: b, pid: c || '' } : { id: a }); CHS.set(key, C); C.enter = true; }
    if (CH.pre && CH.pre.key === key) {
      const x = CH.pre, d = draftGet(C); CH.pre = null; C.enter = true;
      if (x.pid) { C.pid = x.pid; C.pidSent = false; C.product = null; }
      if (x.txt && !d.includes(x.txt)) draftSet(C, d.trim() ? d + '\n' + x.txt : x.txt);
    }
    return C.st === 'claim' ? claimHtml(C) + tabbar('chats') : chatHtml(C);
  };
  const contactOf = (c) => { const s = shopById(c.shopId); return (s && !ownShop(c.shopId) && s.contact) || ''; };
  const fromRaw = (p) => (p ? { id: p.id, ttl: L({ uz: p.title_uz, ru: p.title_ru }) || p.title_uz || '', price: p.price, e: p.emoji || '📦', photo: p.photo, ok: !p.status || p.status === 'ok' } : null);
  const fromCat = (id) => { const p = prodById(id); return p ? { id: id, ttl: L(p), p: p, e: p.e, photo: p.photos[0], ok: p.status === 'ok' } : null; };
  const cProd = (id, c) => fromCat(id) || fromRaw(c.products[id]);
  function headProd(c) {
    if (c.pid) { const p = fromCat(c.pid) || fromRaw(c.product); if (p) return p; }
    for (let i = c.msgs.length - 1; i >= 0; i--) if (c.msgs[i].product) return cProd(c.msgs[i].product, c);
    return null;
  }
  const prCard = (p) => (!p ? '' : '<button class="cpc" data-go="#p/' + esc(p.id) + '"' + (p.ok ? '' : ' disabled') + '><span class="cpi">' + (p.photo ? '<img' + imgSrc(p.photo) + ' alt="" width="48" height="48">' : I(p.e)) + '</span><span class="cpt"><b>' + esc(p.ttl) + '</b><small>' + (!p.ok ? t('chatGone') : p.p ? pr(p.p) : +p.price > 0 ? money(p.price) : t('negot')) + '</small></span>' + (p.ok ? '<span class="cpg" aria-hidden="true">›</span>' : '') + '</button>');
  const geoBody = (m) => '<div class="gt">' + Is('📍') + esc(m.text || t('geoTitle')) + '</div>' + (m.lat == null || m.lon == null ? '' : '<div class="gx">' + (+m.lat).toFixed(5) + ', ' + (+m.lon).toFixed(5) + '</div><div class="gb">' + mapBtn(m, 'gbtn', t('geoOpen')) + mapBtn(m, 'link small', t('geoGoogle'), 1) + '</div>');
  const stSent = (c, m) => (m.read || m.id <= c.ro ? '<span class="bs rd" role="img" aria-label="' + t('chatRead') + '">✓✓</span>' : c.offl && c.side === 'b' ? '<span class="bs" role="img" aria-label="' + t('chatOffRow') + '">' + I('🕓') + '</span>' : '<span class="bs" aria-hidden="true">✓</span>');
  // один пузырь; весь текст пользователя — только через esc(). c.day/c.lp/c.wid — что уже показано выше
  function bub(c, m) {
    const pend = !m.id; let h = '', ico = '', full = '';
    if (dkey(m.at) !== c.day) { c.day = dkey(m.at); h += '<div class="bd"><span>' + dlabel(m.at) + '</span></div>'; }
    if (m.product && m.product !== c.lp) { // мини-карточка — только когда разговор перешёл на другой товар
      const p = c.lp || (headProd(c) || {}).id !== m.product ? cProd(m.product, c) : null; c.lp = m.product;
      if (p) h += '<div class="bp ' + (m.me ? 'me' : 'ot') + '">' + prCard(p) + '</div>';
    }
    if (!m.me && m.warn) [[6, 'chatWarnPay'], [1, 'chatWarnLink']].forEach((x) => { // полная плашка один раз на диалог, дальше значок
      if (!(m.warn & x[0])) return;
      if (c.wid[x[1]] === undefined || c.wid[x[1]] === m.id) { c.wid[x[1]] = m.id; full += '<div class="note bwarn">' + th(t(x[1])) + '</div>'; } else ico += '<span class="bwi" role="img" aria-label="' + esc(t(x[1])) + '">' + I('⚠') + '</span>';
    });
    const st = !m.me ? '' : !pend ? stSent(c, m) : m.st === 'wait' ? '<span class="bs" role="img" aria-label="' + t('chatSending') + '">' + I('⏳') + '</span>' : '';
    return h + '<div class="bw ' + (m.me ? 'me' : 'ot') + (pend ? ' pend' : '') + (m.st === 'fail' ? ' bad' : '') + '" ' + (pend ? 'data-cid="' + esc(m.cid) + '"' : 'data-mid="' + (+m.id) + '"') + '><div class="bb">' +
      (m.kind === 'geo' ? geoBody(m) : '<div class="bt">' + esc(m.text).replace(/\n/g, '<br>') + '</div>') + '<div class="bm">' + ico + '<time>' + hhmm(m.at) + '</time>' + st + '</div></div>' +
      (m.st === 'fail' ? '<div class="bf">' + Is('⚠') + t('chatFailed') + (m.final ? '' : ' · <button class="link" data-ch="retry" data-v="' + esc(m.cid) + '">' + t('chatRetry') + '</button>') + '</div>' : '') + full + '</div>';
  }
  function feedHtml(c) { c.day = ''; c.lp = ''; c.wid = {}; return c.msgs.map((m) => bub(c, m)).join('') + c.pend.map((m) => bub(c, m)).join(''); }
  function quick(c) {
    const p = c.pid && prodById(c.pid);
    c.qs = p ? askList(p).map((x) => x[1]) : [t('chatQ1'), t('chatQ2'), t('chatQ3')];
    return '<div class="asks cq">' + c.qs.map((x, i) => '<button class="chip" data-ch="q" data-v="' + i + '">' + esc(x) + '</button>').join('') + '</div>';
  }
  const emptyMsg = (key, k, btn) => '<div class="empty">' + art(key, { offline: '📡', chats: '💬' }[key]) + th(t(k)) + (btn ? '<br><br>' + btn : '') + '</div>';
  function feedBox(c) {
    if (c.st === 'load') return ['ot', 'me', 'ot'].map((x) => '<div class="bw sk ' + x + '" aria-hidden="true"><i></i></div>').join('') + '<span class="vh" role="status">' + t('loading') + '</span>';
    if (c.st === 'err') return emptyMsg('offline', 'chatLoadErr', '<button class="btn cbtn" data-ch="reload">' + t('chatTry') + '</button>');
    if (c.st === 'nf') return emptyMsg('chats', 'chatNotFound', '<button class="btn cbtn" data-go="#chats">' + t('chatToList') + '</button>');
    const f = feedHtml(c);
    if (f) return (c.more ? '<button class="chip cer" data-ch="earlier">' + t('chatEarlier') + '</button>' : '') + f;
    return c.side === 's' || barOf(c) ? '' : '<div class="cem"><i aria-hidden="true">' + I('💬') + '</i>' + t(c.offl ? 'chatOffSend' : c.notify ? 'chatEmpty' : 'chatEmptyNoBot') + '</div>' + quick(c);
  }
  // постоянное состояние — плашка на месте поля ввода, а не тост
  const barOf = (c) => (c.bar === 'auth' || c.bar === 'self' || c.bar === 'banned' ? c.bar : c.blocked.me ? 'me' : c.blocked.other || c.bar === 'blocked' ? 'other' : c.readonly || c.bar === 'shop' ? 'shop' : c.bar || (D.me && D.me.chat_full ? 'chatfull' : ''));
  function barHtml(c, k) {
    const ct = c.side === 'b' ? contactOf(c) : '';
    // nochat (старый сервер): черновик и товар уходят в мессенджер
    const ext = !ct ? '' : k === 'nochat' ? icons(ct, fallbackText(c), shopById(c.shopId), true) : extBtn(ct, 'chip on', c) + altRow(ct);
    const tx = { auth: 'chatReopen', self: 'chatSelf', banned: 'chatBanned', me: 'chatYouBlocked', other: 'chatBlocked', shop: 'chatShopClosed', nochat: 'chatExtNote', chatfull: 'chatFull' }[k] || 'chatBlocked';
    return '<div class="cbar" role="status"><span>' + t(tx) + '</span>' + (k === 'me' ? '<button class="chip on" data-ch="block">' + t('chatUnblock') + '</button>' : k === 'nochat' || k === 'chatfull' ? ext : '') + '</div>';
  }
  const fallbackText = (c) => { const p = c.pid && prodById(c.pid), d = draftGet(c).trim(); return d ? d + (p ? '\n' + prodLink(p.id) : '') : p ? prodText(p) : t('shopHi') + '\n' + shopLink(c.shopId); };
  // reply_bot — бот базара магазина: продавец читает диалог только там (зеркальная карточка в другом базаре)
  const replyLink = (c) => (c.rbot ? 'https://t.me/' + c.rbot + '?startapp=m_' + c.id : MM ? MM.link('m_' + c.id) : 'https://t.me/' + BOT + '?startapp=m_' + c.id);
  // то, что покупатель сам перешлёт продавцу: товар, цена, его слова и одна ссылка на ответ
  function offText(c) {
    const said = c.msgs.filter((m) => m.me && m.kind === 'text').slice(-3).map((m) => m.text).join('\n'), all = Array.from(said);
    const p = headProd(c), app = V2 ? MK.name[S.lang] || MK.name.ru : 'TG-Bozor', pp = p && prodById(p.id);
    const price = pp ? (pp.price > 0 ? pr(pp) : '') : p && +p.price > 0 ? money(+p.price) : '';
    const about = p ? t('offAbout').replace('{t}', () => p.ttl).replace('{p}', () => (price ? ', ' + price : '')) : '';
    const q = said ? ': «' + (all.length > 300 ? all.slice(0, 300).join('') + '…' : said) + '»' : '';
    return t('offMsg').replace('{about}', () => about).replace('{q}', () => q).replace('{app}', () => app).replace('{link}', () => replyLink(c));
  }
  // продавец ещё не вошёл: после первого своего сообщения — плашка «не получил» и кнопка передачи
  function offHtml(c) {
    if (!c.id || !c.msgs.some((m) => m.me)) return '';
    const ct = contactOf(c), txt = ct ? offText(c) : '', m = ct && chatLink(ct, txt, shopById(c.shopId)), n = ct ? parseContact(ct).phone : '';
    const big = m ? '<a class="btn cbig ib-tg" data-cl="1" href="' + esc(m.url) + '" target="_blank" rel="noopener">' + Is('✈') + t('offSend') + '</a>' : '';
    const alt = n ? '<div class="coffr"><a class="chip ib-wa" data-cl="1" href="' + esc('https://wa.me/' + n + '?text=' + encodeURIComponent(txt)) + '" target="_blank" rel="noopener">' + Is('💬') + t('offWa') + '</a><a class="chip ib-tel" data-cl="1" href="' + esc('tel:+' + n) + '">' + Is('📞') + t('offCall') + '</a></div>' : '';
    return '<div class="coffs" role="status"><b>' + t('chatOffSaved') + '</b><span>' + t('chatOffPass') + '</span>' + big + alt + '</div>';
  }
  // меняем только блок над полем ввода: поле и клавиатура не трогаются
  function footPaint(c) {
    const e = onChat(c) && $id('csb'); if (!e) return; const h = silentHtml(c);
    if (e.dataset.h !== h) { e.dataset.h = h; e.innerHTML = h; }
  }
  function silentHtml(c) {
    if (c.side !== 'b' || barOf(c)) return '';
    if (c.offl) return offHtml(c);
    const ct = contactOf(c), late = c.silent >= 2 || c.limit; // сразу после отправки продавца не упрекаем — только предлагаем быстрый путь
    if (!late && !(ct && !c.notify && c.fresh)) return '';
    return '<div class="csil"><span>' + t(!late ? 'chatSaved' : ct ? 'chatSilent' : 'chatSilentNo') + '</span>' + (ct ? extBtn(ct, '', c) + altRow(ct) : '') + '</div>';
  }
  const ordTxt = (o) => esc(t('chatOrder').replace('{n}', o.no).replace('{st}', t('st')[o.status] || ''));
  const avaS = (id, nm) => '<span class="cav" style="background:' + COLORS[(CH.tone[id] || 0) % COLORS.length] + '" aria-hidden="true">' + (nm ? esc(Array.from(nm)[0]) : I('🙂')) + '</span>';
  const avaB = (sh) => '<span class="cav" style="background:' + esc(color(sh)) + '" aria-hidden="true">' + I(sh.emoji || '🏪') + '</span>';
  const buyerIcons = (b) => (b && (b.phone || b.username || b.tg) ? icons(b.phone, '', { tg: b.username || b.tg }, true) : '');
  function chatHtml(c) {
    const sh = c.shop || shopById(c.shopId) || {}, sell = c.side === 's', nm = sell ? c.buyer && c.buyer.name : snm(sh), au = !sell && AUTOSH.test(sh.name || ''), wait = c.st === 'load', off = c.st !== 'ok', bk = off ? '' : barOf(c), ord = sell && CH.order[c.id], ta = draftGet(c);
    const title = '<b>' + (au ? esc(nm) : nm ? t(sell ? 'chatRoleB' : 'chatRoleS') + ': ' + esc(nm) : t(sell ? 'chatRoleB' : 'chats')) + '</b>';
    const menu = c.id && !off, ext = !sell && contactOf(c) && (!c.notify || c.limit);
    return '<div class="cv" id="cv" data-k="' + esc(c.key) + '" data-l="' + S.lang + '"><div class="top cvh"><div class="toprow"><button class="back cbk" data-act="back" aria-label="' + t('chatBack') + '">‹</button>' + (sell ? avaS(c.id, nm) : avaB(sh)) +
      '<div class="cht">' + (sell || !sh.id ? title : '<button data-go="#shop/' + esc(sh.id) + '">' + title + '</button>') + (ord ? '<button class="small muted cord" data-go="#seller">' + ordTxt(ord) + '</button>' : '') + '</div>' + (menu ? '<button class="cmb" data-ch="menu" aria-label="' + t('chatMenu') + '" aria-expanded="false" aria-controls="cmn">⋯</button>' : '') + '</div>' +
      (menu ? '<div class="cmn" id="cmn" hidden>' + (ext ? extBtn(contactOf(c), 'cmx', c) : '') + '<button data-ch="report">' + Is('⚑') + t('chatReport') + '</button><button data-ch="block">' + Is('🚫') + t(c.blocked.me ? 'chatUnblock' : 'chatBlock') + '</button><button data-ch="hide">' + Is('🗑') + t('chatHide') + '</button></div>' : '') + (off ? '' : prCard(headProd(c))) + '</div>' +
      '<div class="msgs" id="msgs" role="log" aria-live="polite" aria-relevant="additions" aria-busy="' + wait + '">' + feedBox(c) + '</div>' +
      '<div class="cft"><button class="chip on cnew" id="cnew" data-ch="down" hidden>↓ ' + t('chatNew') + '</button><div class="coff" id="coff" role="status"' + (navigator.onLine === false ? '' : ' hidden') + '>' + t('chatOffline') + '</div>' + (off ? '' : sell ? buyerIcons(c.buyer) : '<div id="csb">' + silentHtml(c) + '</div>') +
      (bk ? barHtml(c, bk) : off && !wait ? '' : '<div class="cin"><button class="cib" data-ch="geo" aria-label="' + t('chatGeo') + '"' + (wait ? ' disabled' : '') + '>' + Io('📍') + '</button><div class="cta"><textarea id="chat_in" rows="1" maxlength="1000" enterkeyhint="' + (enterSends() ? 'send' : 'enter') + '" placeholder="' + t('chatIn') + '" aria-label="' + t('chatIn') + '"' + (wait ? ' disabled' : '') + '>' + '\n' + esc(ta) + '</textarea><span class="ccn" id="ccn" hidden></span></div><button class="cib snd" data-ch="send" aria-label="' + t('chatSend') + '"' + (wait || !ta.trim() ? ' disabled' : '') + '>' + Io('➤') + '</button></div>' +
      (!c.notify && !off && !bk ? '<div class="small muted chn">' + t(sell ? 'chatNoBotHintS' : 'chatNoBotHint') + '</div>' : '')) + '</div></div>';
  }
  // экран диалога уже открыт — render() его не трогает (ввод и лента целы); меняем только через chatPaint
  const chatKeep = (a, b) => { const cv = $id('cv'); return !!cv && !!C && !C.force && chatSys() && cv.dataset.k === (a === 'new' ? 'new_' + b : a) && cv.dataset.k === C.key && cv.dataset.l === S.lang; };
  function chatPaint(c, bottom) {
    if (c !== C || !atChat()) return;
    const ta = $id('chat_in'), f = !!ta && document.activeElement === ta, s = f ? ta.selectionStart : 0, b = bottom || CH.atB;
    c.force = true; render(); c.force = false; grow();
    const n = $id('chat_in'); if (n && f) { n.focus({ preventScroll: true }); try { n.setSelectionRange(s, s); } catch (x) {} }
    if (b) toBottom();
  }
  function grow() {
    const ta = $id('chat_in'); if (!ta) return;
    ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 2 + 'px';
    const n = cpLen(ta.value), k = $id('ccn'); k.hidden = n < 900; k.textContent = n + '/1000';
    const b = document.querySelector('#cv .snd'); if (b) b.disabled = ta.disabled || !ta.value.trim();
  }
  const pendEl = (cid) => [...document.querySelectorAll('#msgs .pend')].find((x) => x.dataset.cid === cid);
  const dropEmpty = () => document.querySelectorAll('#msgs .cem,#msgs .cq').forEach((x) => x.remove());
  function tailAdd(h) { dropEmpty(); $id('msgs').insertAdjacentHTML('beforeend', h); }
  function feedFull(c) { const m = $id('msgs'); m.setAttribute('aria-busy', 'true'); m.innerHTML = feedBox(c); m.setAttribute('aria-busy', 'false'); }
  // общие поля ответов сервера; true — изменилась плашка или подсказка под лентой
  function learn(c, r) {
    const look = () => barOf(c) + silentHtml(c) + c.side, was = look();
    if (r.side) c.side = r.side === 's' ? 's' : 'b';
    if (typeof r.offline === 'boolean') c.offl = r.offline; // старый сервер поля не шлёт — остаётся false
    if (/^\w{3,64}$/.test(r.reply_bot || '')) c.rbot = r.reply_bot;
    if (r.blocked) { c.blocked = { me: !!r.blocked.me, other: !!r.blocked.other }; if (!c.blocked.other && c.bar === 'blocked') c.bar = ''; }
    if (r.readonly !== undefined) { c.readonly = !!r.readonly; if (!c.readonly && c.bar === 'shop') c.bar = ''; }
    if (r.silent_h !== undefined) c.silent = +r.silent_h || 0;
    if (r.products) Object.assign(c.products, r.products);
    if (r.read_other) c.ro = Math.max(c.ro, +r.read_other || 0);
    return was !== look();
  }
  function addMsgs(c, list) { // без дублей, порядок — по id сервера; возвращает новые
    const add = (Array.isArray(list) ? list : []).filter((m) => m && +m.id > 0 && !c.ids.has(+m.id)); add.low = false;
    add.forEach((m) => { m.id = +m.id; if (c.msgs.length && m.id < c.msgs[c.msgs.length - 1].id) add.low = true; c.ids.add(m.id); c.msgs.push(m); });
    if (add.low) c.msgs.sort((a, b) => a.id - b.id);
    return add;
  }
  const maxId = (l) => (Array.isArray(l) ? l.reduce((a, m) => Math.max(a, +m.id || 0), 0) : 0);
  const marks = (c) => document.querySelectorAll('#msgs .bw.me[data-mid] .bs:not(.rd)').forEach((x) => { const id = +x.closest('[data-mid]').dataset.mid; if (id <= c.ro) x.outerHTML = stSent(c, { id: id, read: true }); });
  const chatEvery = (c) => { const i = Date.now() - c.act; return (i < 60000 ? 4000 : i < 300000 ? 10000 : 30000) * pollMult(); };
  function chatNext(c, ms) { clearTimeout(c.timer); if (c !== C || document.hidden || !c.id || c.st !== 'ok' || c.bar === 'auth' || !atChat()) return; c.timer = setTimeout(() => chatPoll(c), ms === undefined ? chatEvery(c) : ms); }
  const isOff = (e) => e.message === 'chatoff' || (e.code === 404 && e.message === 'action');
  // чат выключили или сервер старый: прячем чат, возвращаем внешний контакт
  function chatGoOff(c) {
    D.me.chat = 0; CHS.forEach((x) => { clearTimeout(x.timer); clearTimeout(x.hold); }); CHS.clear(); C = null; clearTimeout(CH.lt); toast(t('chatOff'), '💬');
    if (route().startsWith('chat')) location.replace(c && c.shopId && c.side === 'b' ? '#shop/' + c.shopId : '#profile'); else rerender();
  }
  function chatErr(c, e) { // постоянная ошибка → состояние экрана; true — обработана
    const m = e.message, k = e.code;
    if (isOff(e)) { chatGoOff(c); return true; }
    if (k === 409 && m === 'nochat' && c.side === 'b' && c.shopId && (shopById(c.shopId) || {}).chat !== true) CH.no.add(c.shopId);
    if (k === 401) c.bar = 'auth'; else if (k === 403 && m === 'banned') c.bar = 'banned'; else if (k === 409 && ['nochat', 'self', 'shop', 'blocked', 'chatfull'].includes(m)) c.bar = m; else if (k === 404) c.st = 'nf'; else return false;
    return true;
  }
  async function chatLoad(c) {
    if (c.loading) return; c.loading = true; c.bar = '';
    if (c.st !== 'ok' && c.st !== 'load') { c.st = 'load'; chatPaint(c); }
    try {
      const o = await api('chatOpen', Object.assign(c.id ? { chat: c.id } : { shop: c.shopId }, c.pid ? { product: c.pid } : {}), 20000);
      learn(c, o); c.shop = o.shop || c.shop; if (o.shop && o.shop.id) c.shopId = o.shop.id; c.buyer = o.buyer || c.buyer; c.notify = o.notify !== false; if (o.product) c.product = o.product;
      if (o.chat) {
        if (!c.id) chatRekey(c, o.chat.id); learn(c, o.chat); c.upto = +o.chat.unread > 0 ? c.upto : Math.max(c.upto, +o.chat.last_msg || 0);
        const r = await api('chatMessages', { chat: c.id }, 20000), had = c.msgs.length; addMsgs(c, r.msgs); learn(c, r); setUnread(r.unread); if (!had) c.more = !!r.more; c.last = Math.max(c.last, maxId(r.msgs));
        c.act = Math.max(Date.now() - 50000, c.msgs.length ? Date.parse(c.msgs[c.msgs.length - 1].at) || 0 : 0);
      }
      c.st = 'ok';
    } catch (e) {
      if (e.code === 409 && e.message === 'claim' && c.id) { c.st = 'claim'; c.claim = (e.data && e.data.shop) || {}; }
      else if (!chatErr(c, e)) c.st = 'err'; else if (c.st === 'load') c.st = 'ok';
    }
    c.loading = false; if (!C) return; chatPaint(c, c.st !== 'claim'); if (c.st === 'claim' && c === C && atChat()) window.scrollTo(0, 0); markRead(); chatNext(c); pump(c);
  }

  // --- продавец открыл ссылку из сообщения покупателя: переписку не показываем, пока магазин не подтверждён ---
  function claimHtml(c) {
    const sh = c.claim || {}, ava = /^https:\/\//.test(sh.logo_url || '') ? '<img class="clmv" src="' + esc(sh.logo_url) + '" alt="" width="72" height="72">' : '<span class="clmv" style="background:' + esc(color(sh)) + '" aria-hidden="true">' + I(sh.emoji || '🏪') + '</span>';
    const known = shopById(c.shopId || sh.id), ours = known && known.about && !fromTg(known); // своё описание у магазина — про группу не утверждаем
    const app = V2 ? L(MK.name) : 'TG-Bozor', admTxt = (k) => t(k).replace('{app}', () => app).replace('{name}', () => sh.name || '').replace('{id}', () => c.id);
    const adm = c.cerr === 'claimNo' || c.cerr === 'claimHas' ? '<a class="btn ghost cladm" data-cl="1" target="_blank" rel="noopener" href="' + esc('https://t.me/savdex_admin?text=' + encodeURIComponent(admTxt(c.cerr === 'claimNo' ? 'claimTxtNo' : 'claimTxtHas'))) + '">' + Is('✈') + t('claimAdm') + '</a>' : '';
    return header({ back: true, title: t('chats') }) + '<div class="sec clbox">' + ava + '<h1>' + esc(t('claimQ').replace('{name}', () => snm(sh))) + '</h1><p>' + t('claimLead') + '</p>' +
      '<ul class="clfacts">' + ['claimFree', ours ? 'claimAddedUs' : 'claimAdded', 'claimWhy', 'claimNoSms'].map((k) => '<li>' + t(k) + '</li>').join('') + '</ul>' +
      (c.cerr ? '<div class="note" role="alert">' + t(c.cerr) + '</div>' : '') + adm +
      '<button class="btn clbtn" data-ch="claim"' + (c.cbusy ? ' disabled' : '') + '>' + t(c.cbusy ? 'claimWait' : 'claimBtn') + '</button></div>';
  }
  const askContact = () => new Promise((done) => {
    const tm = setTimeout(() => done(null), 90000), end = (v) => { clearTimeout(tm); done(v); };
    try { tg.requestContact((sent, res) => end(sent ? res || {} : null)); } catch (x) { end(null); }
  });
  async function claimGo() {
    const c = C; if (!c || c.st !== 'claim' || c.cbusy) return;
    const paint = () => { if (c === C && atChat()) rerender(); };
    const send = (contact) => api('chatClaim', Object.assign({ chat: c.id }, contact ? { contact: contact } : {}), 20000);
    c.cbusy = true; c.cerr = ''; paint(); haptic();
    try {
      let ok = null;
      if (tgUser && tgUser.username && !c.noUser) { // сначала по имени пользователя: номер тогда не нужен
        try { ok = await send(); } catch (e) { if (!(e.code === 403 && e.message === 'claimno')) throw e; c.noUser = true; }
      }
      if (!ok) {
        if (!(tg.requestContact && tg.isVersionAtLeast && tg.isVersionAtLeast('6.9'))) throw new Error('claimold');
        const res = await askContact();
        if (!res) throw new Error('claimcancel');
        if (typeof res.response !== 'string' || !res.response) throw new Error('claimold'); // responseUnsafe на сервер не уходит
        ok = await send(res.response);
      }
      if (!ok || !ok.ok) throw new Error('claimbad');
      await claimed(c); return;
    } catch (e) {
      const k = { claimno: 'claimNo', claimadmin: 'claimAdmin', hasshop: 'claimHas', contact: 'claimBad', claimbad: 'claimBad', claimold: 'claimOld', claimcancel: 'claimCancel' }[e.message];
      if (e.code === 404) c.st = 'nf'; else c.cerr = k || (e.code === 429 ? 'claimLimit' : e.code === 401 ? 'chatReopen' : 'chatLoadErr');
    }
    c.cbusy = false; paint();
  }
  async function claimed(c) {
    toast(t('claimDone')); D.shopOrders = null;
    try { const d = await api('me'); meIn(d); D.myProducts = (d.products || []).map(pmap); } catch (x) {}
    CHS.delete(c.key); CH.list.b = CH.list.s = null; if (C === c) C = null; // диалог открываем заново, уже как продавец
    render(); loadCatalog(1);
    askWrite(); // продавец мог не запускать бота: без разрешения уведомления не дойдут
  }
  // черновик стал диалогом: тот же экран, в адресе — настоящий id
  function chatRekey(c, id) {
    const was = c.key, d = draftGet(c), cv = $id('cv'); CHS.delete(was); draftSet(c, ''); c.id = id; c.key = id; CHS.set(id, c); draftSet(c, d);
    if (!CH.by[c.shopId]) CH.by[c.shopId] = { id: id, unread: 0 }; CH.has = true;
    if (C === c && route().startsWith('chat/new/')) { history.replaceState(history.state, '', '#chat/' + id); render.k = route(); if (cv && cv.dataset.k === was) cv.dataset.k = id; }
  }
  async function chatPoll(c) {
    if (c !== C || document.hidden || c.polling) return; c.polling = true; let again;
    try {
      const r = await api('chatMessages', c.last ? { chat: c.id, after: c.last } : { chat: c.id }, 20000);
      c.back = 0; if (r.more && c.last && maxId(r.msgs) > c.last) again = 0; chatTake(c, r);
    } catch (e) { if (chatErr(c, e)) chatPaint(c); else { c.back = Math.min(30, c.back ? c.back * 2 : 4); again = c.back * 1000 * (0.8 + Math.random() * 0.4); } }
    c.polling = false; chatNext(c, again);
  }
  function chatTake(c, r) {
    const near = CH.atB, a = addMsgs(c, r.msgs), inc = a.some((m) => !m.me); if (inc) { c.limit = false; c.fresh = false; }
    const paint = learn(c, r) || (inc && !!document.querySelector('#cv .csil')); setUnread(r.unread); c.last = Math.max(c.last, maxId(r.msgs)); if (a.length) c.act = Date.now();
    if (!onChat(c)) return;
    // есть неотправленные — лента целиком: они остаются внизу, а разделитель дня и карточка товара встают на место
    if (paint) chatPaint(c, near); else if (a.low || (a.length && c.pend.length)) feedFull(c); else if (a.length) tailAdd(a.map((m) => bub(c, m)).join(''));
    marks(c); if (a.length) footPaint(c);
    if (a.length) { if (near) toBottom(); else if (inc) $id('cnew').hidden = false; }
    markRead();
  }
  function markRead() {
    const c = C; if (!c || !c.id || document.hidden || !onChat(c) || !CH.atB) return;
    let id = 0; for (let i = c.msgs.length - 1; i >= 0 && !id; i--) if (!c.msgs[i].me) id = c.msgs[i].id;
    if (id <= c.upto) return;
    const prev = c.upto; c.upto = id; if (c.side === 'b' && CH.by[c.shopId]) CH.by[c.shopId].unread = 0;
    api('chatRead', { chat: c.id, upto: id }, 20000).then((r) => setUnread(r.unread), () => { if (c.upto === id) c.upto = prev; });
  }
  async function chatEarlier(btn) {
    const c = C, first = c && c.msgs[0]; if (!first) return; btn.disabled = true;
    try {
      const r = await api('chatMessages', { chat: c.id, before: first.id, limit: 30 }, 20000); addMsgs(c, r.msgs); learn(c, { products: r.products }); c.more = !!r.more; if (!onChat(c)) return;
      const h = document.documentElement.scrollHeight, y = window.scrollY; feedFull(c); window.scrollTo({ top: y + document.documentElement.scrollHeight - h, behavior: 'instant' });
    } catch (e) { btn.disabled = false; if (chatErr(c, e)) chatPaint(c); else toast(t('chatLoadErr'), '📡'); }
  }

  // --- отправка: пузырь сразу, строго по очереди, повтор с тем же client_id (сервер не задвоит) ---
  function enqueue(c, m) {
    c.pend = c.pend.filter((x) => { if (!x.ret) return true; const e = pendEl(x.cid); if (e) e.remove(); return false; });
    Object.assign(m, { cid: uuid(), me: true, st: 'wait', tries: 0, at: new Date().toISOString() }); c.pend.push(m); c.act = Date.now();
    if (onChat(c)) { dropEmpty(); $id('msgs').insertAdjacentHTML('beforeend', bub(c, m)); toBottom(); }
    pump(c);
  }
  function sendText() {
    const ta = $id('chat_in'), c = C; if (!ta || !c || c.st !== 'ok') return;
    const tx = ta.value.trim(); if (!tx) return; if (cpLen(tx) > 1000) { toast(t('chatTooLong'), '⚠️'); return; }
    ta.value = ''; draftSet(c, ''); grow(); haptic(); enqueue(c, { kind: 'text', text: tx }); ta.focus({ preventScroll: true });
  }
  async function pump(c) {
    if (c.busy || c.hold || c.st !== 'ok') return; const m = c.pend.find((x) => x.st === 'wait'); if (!m || navigator.onLine === false) return;
    c.busy = true; let r = null, er = null; const b = Object.assign({ client_id: m.cid, kind: m.kind, text: m.text }, c.id ? { chat: c.id } : { shop: c.shopId }, c.pid && !c.pidSent ? { product: c.pid } : {}, m.kind === 'geo' ? { lat: m.lat, lon: m.lon } : {});
    try { r = await api('chatSend', b, 20000); if (!r.msg || !(+r.msg.id > 0) || !r.chat) throw new Error('bad'); } catch (e) { er = e; }
    c.busy = false; if (er) sendErr(c, m, er); else sendOk(c, m, r, !!b.product); pump(c);
  }
  const redraw = (c, m, h) => { const e = onChat(c) && pendEl(m.cid); if (e) e.outerHTML = h; };
  function sendOk(c, m, r, withP) {
    const first = !c.id, b = CH.atB; if (withP) c.pidSent = true; c.act = Date.now(); if (first) { c.fresh = true; chatRekey(c, r.chat); }
    c.pend = c.pend.filter((x) => x !== m); const a = addMsgs(c, [r.msg]); learn(c, { offline: r.offline, reply_bot: r.reply_bot });
    if (onChat(c)) {
      let nx = pendEl(m.cid); while (nx && (nx = nx.nextElementSibling) && !nx.dataset.mid); // после «Повторить»: ниже уже есть сообщения, ушедшие раньше
      if (first) chatPaint(c, true); else if (nx || (a.length && a.low)) feedFull(c); else redraw(c, m, a.length ? bub(c, a[0]) : '');
      footPaint(c);
      if (b) toBottom();
    }
    chatNext(c); try { tg.HapticFeedback.notificationOccurred('success'); } catch (x) {}
    // бот сможет сообщить об ответе только с разрешения; спрашиваем один раз, после первой отправки
    if (first && c.notify && !S.wa) askWrite();
  }
  function askWrite() {
    try { if (tg.requestWriteAccess && tg.isVersionAtLeast('6.9')) { S.wa = 1; save(); tg.requestWriteAccess((ok) => { if (ok) api('chatNotify', { on: true }).catch(() => {}); }); } } catch (x) {}
  }
  function sendErr(c, m, e) {
    const k = e.code || 0;
    if (!k || k >= 500 || k === 408) { // временная: ждём связь или повторяем через 2, 5, 10 с
      if (navigator.onLine === false) return;
      if (m.tries < 3) { c.hold = setTimeout(() => { c.hold = 0; pump(c); }, [2000, 5000, 10000][m.tries++]); return; }
      m.st = 'fail'; redraw(c, m, bub(c, m)); if (CH.atB && onChat(c)) toBottom(); return;
    }
    m.st = 'fail';
    if (k === 429) { c.limit = true; c.pend.forEach((x) => { if (x.st === 'wait') x.st = 'fail'; }); toast(t('chatLimit'), '⏳'); chatPaint(c); return; }
    m.final = true; // окончательная: текст возвращаем в поле, состояние показываем плашкой
    if (m.kind === 'text') { if (!draftGet(c).trim()) { draftSet(c, m.text); m.ret = true; } else m.final = false; } else m.ret = true;
    if (chatErr(c, e)) { if (!C) return; c.pend.forEach((x) => { if (x.st === 'wait') x.st = 'fail'; }); chatPaint(c); return; }
    fail(e); chatPaint(c);
  }
  function retry(cid) { const c = C, m = c && c.pend.find((x) => x.cid === cid); if (!m) return; m.st = 'wait'; m.final = false; m.tries = 0; redraw(c, m, bub(c, m)); clearTimeout(c.hold); c.hold = 0; pump(c); }

  // --- список диалогов ---
  const listRole = () => { const [r, a] = route().split('/'); return r !== 'chats' ? '' : a === 's' && D.me && D.me.shop ? 's' : 'b'; };
  V.chats = () => {
    const r = listRole(), H = header({ back: true, title: t('chats') });
    if (!tg) return H + needTg(ordBtn()) + tabbar('chats');
    if (!D.me) return H + loading() + tabbar('chats');
    if (D.me.error) return H + emptyMsg('offline', 'chatLoadErr', '<button class="btn cbtn" data-ch="reme">' + t('chatTry') + '</button>') + tabbar('chats');
    if (!chatSys()) return H + emptyMsg('chats', 'chatOff', ordBtn()) + tabbar('chats');
    const l = CH.list[r], tab = (k, x) => '<button data-go="#chats' + (k === 's' ? '/s' : '') + '" class="' + (r === k ? 'on' : '') + '"' + (r === k ? ' aria-current="page"' : '') + '>' + t(x) + (CH.unread[k] ? ' <em class="cnt">' + n99(CH.unread[k]) + '</em>' : '') + '</button>';
    const body = l && l.length ? '<div class="cls">' + l.map((x) => chatRow(x, r)).join('') + '</div>' + (CH.more[r] ? '<button class="btn ghost clm" data-ch="lmore">' + t('more') + '</button>' : '') :
      l ? (r === 's' ? emptyMsg('chats', 'chatNoneS') : emptyMsg('chats', 'chatNoneB', '<button class="btn cbtn" data-go="#catalog">' + t('toCatalog') + '</button>')) :
      CH.lerr ? emptyMsg('offline', 'chatLoadErr', '<button class="btn cbtn" data-ch="lretry">' + t('chatTry') + '</button>') :
      '<div class="cls" aria-hidden="true">' + '<div class="crow sk"><span class="cav"></span><i></i></div>'.repeat(5) + '</div><span class="vh" role="status">' + t('loading') + '</span>';
    return H + '<div class="sec">' + (D.me.shop ? '<div class="seg cseg">' + tab('b', 'chatsBuy') + tab('s', 'chatsSell') + '</div>' : '') + body + '</div>' + tabbar('chats');
  };
  function chatRow(x, r) {
    const sh = x.shop || {}, s = r === 's', nm = s ? x.buyer && x.buyer.name : snm(sh), au = !s && AUTOSH.test(sh.name || ''), p = x.product, tm = !x.last_at ? '' : dkey(x.last_at) === dkey(Date.now()) ? hhmm(x.last_at) : dlabel(x.last_at).slice(0, 5);
    const lt = String(x.last_text || '').trim(), lastGeo = lt === '📍', last = lastGeo ? t('geoTitle') : lt;
    return '<div class="crow' + (x.blocked || x.readonly ? ' off' : '') + (x.unread ? ' new' : '') + '"><button class="crm" data-go="#chat/' + esc(x.id) + '">' + (s ? avaS(x.id, nm) : avaB(sh)) +
      '<span class="crt"><span class="cr1"><b>' + (au ? esc(nm) : t(s ? 'chatRoleB' : 'chatRoleS') + (nm ? ': ' + esc(nm) : '')) + '</b><time>' + tm + '</time></span>' + (p ? '<small class="crp">' + I(p.emoji || '📦') + ' ' + esc(L({ uz: p.title_uz, ru: p.title_ru })) + '</small>' : '') +
      '<span class="cr1"><small class="crl">' + (x.last_from === r && !(r === 'b' && x.offline) ? '✓ ' : '') + (lastGeo ? Is('📍') : '') + esc(last) + '</small>' + (x.unread ? '<em class="cnt">' + n99(+x.unread) + '</em>' : '') + '</span>' + (r === 'b' && x.offline ? '<small class="crw">' + Is('⏳') + t('chatOffRow') + '</small>' : '') + '</span></button>' + (s && x.order ? '<button class="link small cro" data-go="#seller">' + Is('📦') + ordTxt(x.order) + '</button>' : '') + '</div>';
  }
  function listTake(r, d, add) {
    const l = Array.isArray(d.chats) ? d.chats.filter((x) => x && UUID.test(x.id)) : [];
    if (r === 'b') { if (!add) CH.by = {}; l.forEach((x) => { if (x.shop && x.shop.id) CH.by[x.shop.id] = { id: x.id, unread: +x.unread || 0 }; }); } else l.forEach((x) => { CH.order[x.id] = x.order; CH.tone[x.id] = +x.tone || 0; });
    return l;
  }
  async function loadList() {
    const r = listRole(); clearTimeout(CH.lt); if (!r || !chatSys()) return;
    try {
      const d = await api('chatList', { role: r }, 20000), old = CH.list[r] || [], l = listTake(r, d), ids = new Set(l.map((x) => x.id)), end = l.length ? l[l.length - 1].last_at : '';
      const rest = d.more && old.length > l.length ? old.filter((x) => !ids.has(x.id) && x.last_at < end) : [], nx = l.concat(rest); // догруженные страницы не теряем
      const same = JSON.stringify(nx) === JSON.stringify(CH.list[r]) && !CH.lerr; CH.list[r] = nx; if (!rest.length) CH.more[r] = !!d.more; CH.lerr = false; CH.lback = 0; setUnread(d.unread, d.has_chats);
      if (listRole() === r && !same) render();
    } catch (e) {
      if (isOff(e)) { chatGoOff(null); return; }
      if (!CH.list[r] && !CH.lerr) { CH.lerr = true; if (listRole() === r) render(); }
      if (e.code === 401) { toast(t('chatReopen'), '🔒'); return; }
      CH.lback = Math.min(60, CH.lback ? CH.lback * 2 : 20);
    }
    clearTimeout(CH.lt); if (listRole() && !document.hidden) CH.lt = setTimeout(loadList, (CH.lback || 20) * 1000 * pollMult());
  }
  async function listMore(b) {
    const r = listRole(), old = CH.list[r] || []; if (!old.length) return; b.disabled = true;
    try { const d = await api('chatList', { role: r, before: old[old.length - 1].last_at }, 20000), ids = new Set(old.map((x) => x.id)); CH.list[r] = old.concat(listTake(r, d, true).filter((x) => !ids.has(x.id))); CH.more[r] = !!d.more; if (listRole() === r) render(); } catch (e) { b.disabled = false; if (isOff(e)) chatGoOff(null); else toast(t('chatLoadErr'), '📡'); }
  }

  // --- жизненный цикл: после render() запускаем загрузку, при уходе с экрана всё останавливаем ---
  function chatHook(r) {
    const inC = r === 'chat' && !!$id('cv'); $app.classList.toggle('nobar', inC);
    if (!inC && C) { clearTimeout(C.timer); C.enter = true; } // вернёмся в этот же диалог — опрос и прокрутка начнутся заново
    if (inC && C.enter) {
      const c = C; c.enter = false; if (c.bar === 'chatfull' || c.bar === 'banned') { c.bar = ''; chatPaint(c); } // отказ мог закончиться; если нет — сервер скажет при отправке
      if (D.me.chat_full) api('me').then((d) => { if (d.chat_full) return; D.me.chat_full = false; chatPaint(C); }).catch(() => {}); // место могло освободиться после запуска
      grow(); toBottom(); vvFix();
      if (c.st !== 'ok' || !c.shop || (c.pid && !c.product && !prodById(c.pid))) chatLoad(c); else { chatNext(c, 0); pump(c); }
    }
    const lk = r === 'chats' && chatSys() ? route() : ''; if (lk !== CH.lk) { CH.lk = lk; clearTimeout(CH.lt); if (lk) loadList(); }
  }
  function chatMe() { // после me: с какими магазинами диалог уже есть (кнопка откроет его же)
    if (!chatSys() || !CH.has || listRole() === 'b') return;
    api('chatList', { role: 'b' }, 20000).then((d) => {
      CH.list.b = listTake('b', d); CH.more.b = !!d.more; setUnread(d.unread, d.has_chats);
      const [r, a] = route().split('/'), sid = r === 'shop' ? a : r === 'p' ? (prodById(a) || {}).shop : ''; if (CH.by[sid]) rerender();
    }).catch(() => {});
  }
  function ping() {
    if (!chatSys() || !CH.has || document.hidden || /^chats?(\/|$)/.test(route())) return; CH.pingAt = Date.now();
    api('chatPing', null, 20000).then((r) => setUnread(r.unread, r.has_chats), (e) => { if (isOff(e)) D.me.chat = 0; });
  }
  setInterval(() => { if (Date.now() - CH.pingAt >= 120000 * pollMult()) ping(); }, 15000);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (C) clearTimeout(C.timer); clearTimeout(CH.lt); return; }
    if (onChat()) { chatNext(C, 0); markRead(); } else if (listRole()) loadList(); else ping();
  });
  function netFix() {
    const o = $id('coff'), off = navigator.onLine === false; if (o) o.hidden = !off; if (off) return;
    CHS.forEach((c) => { clearTimeout(c.hold); c.hold = 0; pump(c); }); if (onChat()) { if (C.st === 'err') chatLoad(C); else chatNext(C, 0); }
  }
  window.addEventListener('online', netFix); window.addEventListener('offline', netFix);
  // каталог не догрузился — пробуем сами, когда вернулась сеть или человек вернулся на экран
  const catAgainNet = () => { if (document.hidden || navigator.onLine === false || !D.loadErr) return; D.loadErr = false; if (!D.products.length) D.loaded = false; D.wait = true; loadCatalog(); };
  window.addEventListener('online', catAgainNet); document.addEventListener('visibilitychange', catAgainNet);
  window.addEventListener('scroll', () => { if (!onChat()) return; CH.atB = dist() < 120; if (CH.atB) { const n = $id('cnew'); if (n) n.hidden = true; markRead(); } }, { passive: true });
  // клавиатура: поле диалога и лист геопозиции поднимаем над ней, карточку товара сворачиваем в строку
  // --kb — сколько клавиатура накрыла снизу (iOS); --vh — высота окна в px (Android её уменьшает)
  function vvFix() {
    const vv = window.visualViewport; if (!vv) return; const cv = $id('cv'), b = CH.atB, h = vv.height * (vv.scale || 1), st = document.documentElement.style;
    if (CH.w !== innerWidth) { CH.w = innerWidth; CH.maxH = 0; } CH.maxH = Math.max(CH.maxH, h);
    st.setProperty('--kb', Math.max(0, Math.round(innerHeight - h - vv.offsetTop)) + 'px'); st.setProperty('--vh', innerHeight + 'px');
    const a = document.activeElement; if (a && a.matches('#sheet input')) a.scrollIntoView({ block: 'nearest' });
    if (cv) { cv.classList.toggle('kb', h < 0.75 * CH.maxH); if (b) toBottom(); }
    kbFix();
  }
  function kbFix() {
    const vv = window.visualViewport; if (!vv) return; const h = vv.height * (vv.scale || 1), a = document.activeElement, cl = document.documentElement.classList;
    const open = h < 0.75 * CH.maxH, typing = !!a && a.id === 'q';
    cl.toggle('kbd', open || (typing && h < 500)); cl.toggle('fq', typing && (open || h < 500));
  }
  document.addEventListener('focusin', kbFix); document.addEventListener('focusout', () => setTimeout(kbFix, 0));
  if (window.visualViewport) { window.visualViewport.addEventListener('resize', vvFix); vvFix(); }
  if (tg && tg.onEvent) try { tg.onEvent('viewportChanged', vvFix); } catch (x) {}
  document.addEventListener('input', (e) => { if (e.target.id !== 'chat_in' || !C) return; const b = CH.atB; draftSet(C, e.target.value); grow(); if (b) toBottom(); });
  document.addEventListener('change', (e) => { if (e.target.id !== 'g_ap' || !G) return; G.ap = e.target.checked; G.lab = val('g_lab'); sheetDraw(); const x = $id('g_ap'); if (x) x.focus(); });
  const menuHide = () => { const m = $id('cmn'), b = document.querySelector('#cv .cmb'); if (!m || m.hidden) return; m.hidden = true; b.setAttribute('aria-expanded', 'false'); };
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { if (!zoomClose() && !sheetClose()) menuHide(); return; }
    if (e.key !== 'Enter' || e.isComposing) return;
    if (e.target.id === 'g_in') { e.preventDefault(); geoNext(); } else if (e.target.id === 'chat_in' && !e.shiftKey && enterSends()) { e.preventDefault(); sendText(); }
  });
  const XA = { // действия кнопок data-ch
    open: (d) => chatGo(d.s, d.p, d.t), claim: claimGo,
    ext: (d) => openContact(d.v, d),
    map: (d) => openMap(d.v), send: sendText, retry: (d) => retry(d.v), reload: () => C && chatLoad(C), reme: () => { D.me = null; render(); loadMe(); },
    q: (d) => { const ta = $id('chat_in'), x = C && C.qs && C.qs[+d.v]; if (!ta || !x) return; if (!ta.value.includes(x)) ta.value = ta.value.trim() ? ta.value + '\n' + x : x; draftSet(C, ta.value); grow(); ta.focus(); },
    earlier: (d, el) => chatEarlier(el), down: () => { toBottom(); $id('cnew').hidden = true; markRead(); }, lretry: () => { CH.lerr = false; render(); loadList(); }, lmore: (d, el) => listMore(el),
    menu: (d, el) => { const m = $id('cmn'); m.hidden = !m.hidden; el.setAttribute('aria-expanded', String(!m.hidden)); if (!m.hidden) m.querySelector('button').focus({ preventScroll: true }); },
    report: () => { const c = C, r = prompt(t('reasonQ')); if (r === null || !c) return; if (!r.trim()) { toast(t('chatReportWhy'), '✍️'); return; } api('chatReport', { chat: c.id, reason: r.trim().slice(0, 300) }).then(() => toast(t('chatReported')), fail); },
    block: async (d, el) => { const c = C; if (!c || !c.id) return; el.disabled = true; try { learn(c, await api('chatBlock', { chat: c.id, on: !c.blocked.me })); chatPaint(c); chatNext(c, 0); } catch (x) { el.disabled = false; if (isOff(x)) chatGoOff(c); else fail(x); } },
    hide: async () => {
      const c = C; if (!c || !confirm(t('chatHide') + '?')) return;
      try { const r = await api('chatHide', { chat: c.id }); clearTimeout(c.timer); setUnread(r.unread, r.has_chats); CHS.delete(c.key); draftSet(c, ''); CH.list[c.side] = null; if (CH.by[c.shopId]) CH.by[c.shopId].unread = 0; if (C === c) { C = null; location.replace('#chats' + (c.side === 's' ? '/s' : '')); } } catch (x) { fail(x); }
    },
    geo: (d, el) => { G = { mode: 'chat', step: 'menu', back: el }; sheetDraw(); }, gclose: sheetClose, gmine: geoMine, gpaste: () => { G.step = 'paste'; G.err = ''; sheetDraw(); }, gnext: geoNext,
    gset: () => { try { tg.LocationManager.openSettings(); } catch (x) {} },
    gsend: () => { const c = C, p = G && G.use, x = val('g_lab'); if (!c || !p) return; if (/(https?:\/\/|www\.|t\.me\/)/i.test(x)) { toast(t('geoAddrBad'), '⚠️'); return; } sheetClose(); enqueue(c, { kind: 'geo', text: x, lat: p.lat, lon: p.lon }); },
    shere: (d, el) => { G = { mode: 'shop', step: 'wait', back: el }; geoMine(); }, spaste: (d, el) => { G = { mode: 'shop', step: 'paste', back: el }; sheetDraw(); },
    gclear: () => { geoF = { lat: null, lon: null, addr0: '', dirty: true }; rerender(); draftTouch(); }
  };
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-ch]'), k = el && el.dataset.ch;
    if (k !== 'menu') menuHide();
    if (el && !el.disabled && XA[k]) XA[k](el.dataset, el);
  });

  // ---------- действия ----------
  document.addEventListener('click', async (e) => {
    const el = e.target.closest('[data-more],[data-act],[data-go],[data-lang],[data-tr],[data-add],[data-fav],[data-var],[data-buy],[data-q],[data-way],[data-place],[data-contact],[data-sort],[data-semo],[data-pemo],[data-color],[data-saveshop],[data-saveprod],[data-newp],[data-editp],[data-hidep],[data-delp],[data-rmph],[data-copy],[data-share],[data-sharehome],[data-tgl],[data-os],[data-mod],[data-contact-seller],[data-cl],[data-report],[data-sharep],[data-post],[data-parse],[data-dupp],[data-city],[data-cityopen],[data-rate],[data-msg],[data-vlink],[data-rmvid],[data-dadd],[data-ddel],[data-paychk],[data-shareh],[data-ask],[data-flt],[data-fpanel],[data-fpr],[data-svc],[data-walink],[data-retry],[data-rm],[data-full],[data-adm],[data-wantoff]');
    if (!el) return;
    const inner = e.target.closest('[data-ch]'); if (inner && inner !== el && el.contains(inner)) return; // свою кнопку внутри карточки обрабатывает XA
    const d = el.dataset;
    if (d.fav) { e.stopPropagation(); const fi = byData('fav', d.fav).indexOf(el), kb = e.detail === 0; const i = S.favs.indexOf(d.fav); i >= 0 ? S.favs.splice(i, 1) : S.favs.push(d.fav); save(); haptic(); render(); if (i < 0) bump(byData('fav', d.fav), 'pop'); if (kb) { const f = byData('fav', d.fav)[fi]; if (f) f.focus({ preventScroll: true }); } return; }
    if (d.add) { e.stopPropagation(); addToCart(d.add, ''); return; }
    if (d.contactSeller) { e.stopPropagation(); openContact(d.contactSeller, d); return; }
    if (d.cl) { const u = el.getAttribute('href') || ''; if (!/^https:/.test(u)) return; const tx = /^https:\/\/t\.me\//.test(u) && new URL(u).searchParams.get('text'); if (tx && navigator.clipboard) navigator.clipboard.writeText(tx).catch(() => {}); e.preventDefault(); if (!tg) window.open(u, '_blank', 'noopener'); else if (u.startsWith('https://t.me/')) tg.openTelegramLink(u); else tg.openLink(u); return; }
    if (d.more) { pgMore(); return; }
    if (d.wantoff) { wantsOffNow(); return; }
    if (d.retry) { if (D.slow) { D.slow = false; catSeq++; catRun = null; } D.loadErr = false; D.stale = false; if (!D.products.length || D.part) D.loaded = false; fsClear(); D.wait = true; render(); loadCatalog(); return; }
    if (d.full) { if (FS[d.full] !== 'load') loadFull(d.full, true); fullDraw(d.full); return; }
    if (d.adm) { adminAct(d.adm); return; }
    if (d.rm !== undefined) { S.cart.splice(+d.rm, 1); save(); render(); return; }
    if (d.act === 'back') { goBack(); return; }
    if (d.lang) { if (d.lang !== S.lang) setLang(d.lang); return; }
    if (d.tr) { const p = prodById(d.tr); if (!p) return; if (!ORIG.delete(p.id)) ORIG.add(p.id); if (ORIG.has(p.id) && !p.orig && FS[p.id] !== 'load') loadFull(p.id, true); const ds = document.getElementById('pdesc'); ds.innerHTML = descHtml(p); ds.querySelector('.trline').focus({ preventScroll: true }); return; }
    if (d.var) { sel[route().split('/')[1]] = d.var; render(); return; }
    if (d.buy) { const p = prodById(d.buy); if (p.vars.length && !sel[p.id]) { toast(t('variant'), '👆'); return; } addToCart(p.id, sel[p.id] || ''); return; }
    if (d.q) { const [i, k] = d.q.split(':').map(Number); const c = S.cart[i]; if (!c) return; const p = prodById(c.pid); if (k > 0 && p && inCartQ(c.pid) >= p.stock) { toast(stockMsg(p), '⚠️'); return; } c.q += k; if (p && p.stock > 0 && c.q > p.stock) c.q = p.stock; if (c.q <= 0) S.cart.splice(i, 1); save(); render(); return; }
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
    if (d.delp) { if (!confirm(t('confirmDel'))) return; try { await api('deleteProduct', { id: d.delp }); D.myProducts = D.myProducts.filter((p) => p.id !== d.delp); D.products = D.products.filter((p) => p.id !== d.delp); draftDrop(drKey('p', d.delp)); reindex(); toast(t('saved')); location.hash = '#seller'; } catch (x) { fail(x); } return; }
    if (d.dadd) { readDl(); const used = dl.map((x) => x.c), home = val('s_city'); dl.push({ c: [home].concat('*', DC).find((c) => (c === '*' || DC.includes(c)) && !used.includes(c)), p: '' }); rerender(); const f = document.getElementById('sd_p' + (dl.length - 1)); if (f) f.focus(); return; }
    if (d.ddel) { readDl(); const keep = dl.filter((x, i) => i !== +d.ddel); dl = null; keepForm(); dl = keep; render(); restoreForm(); return; }
    if (d.tgl) { if (tg) tg.openTelegramLink(d.tgl); else window.open(d.tgl, '_blank'); return; }
    if (d.sharehome) { const hl = MM ? MM.link('home') : 'https://t.me/' + BOT + '?startapp=home', nm = V2 ? (S.lang === 'uz' ? MK.name.uz : MK.name.ru) : 'TG-Bozor', url = 'https://t.me/share/url?url=' + encodeURIComponent(hl) + '&text=' + encodeURIComponent('🛍️ ' + nm);
      if (tg) tg.openTelegramLink(url); else if (navigator.share) navigator.share({ title: nm, url: hl }).catch(() => {}); else if (navigator.clipboard) navigator.clipboard.writeText(hl).then(() => toast(t('copied')), () => window.open(url, '_blank')); else window.open(url, '_blank'); return; }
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
    if (d.share) { share('s', d.share, el); return; }
    if (d.msg) { const o = (V._okOrders || []).concat(S.gorders || []).find((x) => String(x.no) === d.msg); const m = o && sellerMsg(o); if (m) { e.preventDefault(); openChat(m, 'copiedMsg'); } return; }
    if (d.svc) { orderService(d.svc); return; }
    if (d.ask) { askSeller(route().split('/')[1], d.ask); return; }
    if (d.flt) { d.flt === 'reset' ? resetF() : d.flt === 'price' ? (F.open = !F.open) : (F[d.flt] = !F[d.flt]); haptic(); render(); return; }
    if (d.fpanel) { F.panel = !F.panel; haptic(); render(); const b = document.getElementById('fbtn'); if (b) b.focus({ preventScroll: true }); return; }
    if (d.fpr) { const x = PR[+d.fpr], same = F.lo === x[0] && F.hi === x[1]; F.lo = same ? 0 : x[0]; F.hi = same ? 0 : x[1]; haptic(); render(); return; }
    if (d.rate) {
      const [id, n] = d.rate.split(':'); const txt = prompt(t('reviewQ'), ''); if (txt === null) return;
      el.disabled = true;
      try { await api('review', { id: id, stars: +n, text: txt }); haptic('medium'); toast(t('thanks'), '⭐'); D.myOrders = null; render(); loadCatalog(1); } catch (x) { fail(x); el.disabled = false; }
      return;
    }
    if (d.city !== undefined) { setCity(d.city); render(); return; }
    if (d.cityopen) { cityOpen = !cityOpen; haptic(); render(); return; }
    if (d.sharep) { share('p', d.sharep, el); return; }
    if (d.post) { const p = D.myProducts.find((x) => x.id === d.post) || prodById(d.post); // мои товары полные, в каталоге описание может быть коротким
      if (!p) return; const txt = postText(p); (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast(t('postCopied'), '📋'), () => { prompt('', txt); }); return; }
    if (d.parse) {
      const a = parseAd(val('n_paste')); const setv = (id, v) => { const f = document.getElementById(id); if (f && v) f.value = v; };
      const cyr = /[а-яё]/i.test(a.title);
      setv(cyr ? 'n_ru' : 'n_uz', a.title); setv('n_price', fmtPrice(a.price)); setv('n_old', fmtPrice(a.old)); setv('n_vars', a.vars); setv('n_descr', a.descr);
      if (a.usd) { fieldErr('n_price', t('priceUsd')); return; }
      toast(t('pasted'), '✨'); return;
    }
    if (d.dupp) { const p = D.myProducts.find((x) => x.id === d.dupp); if (!p) return; keepForm(); editId = null; photos = p.photos.slice(); setVideo(p); prodEmoji = p.e; DR.skip = drKey('p', ''); location.hash = '#seller/add'; setTimeout(() => { restoreForm(); }, 60); return; }
    if (d.report) { const r = prompt(t('reasonQ')); if (r === null) return; if (!tg) { toast(t('openTg'), '📱'); return; } api('report', { pid: d.report, reason: r }).then(() => toast(t('reported')), fail); return; }
    if (d.os) {
      const [id, st] = d.os.split(':');
      if (st === 'cancel' && !confirm(t('cancelOrder') + '?')) return;
      el.disabled = true;
      try { await api('setOrderStatus', { id: id, status: st }); haptic('medium'); D.shopOrders = null; D.myOrders = null; D.admin = null; render(); } catch (x) { fail(x); el.disabled = false; }
      return;
    }
    if (d.mod) {
      const [type, id, st, all] = d.mod.split(':'); // all — отклоняем название работающего магазина: скроются и все его товары, причина обязательна
      let reason = '';
      if (st !== 'ok') { reason = prompt(t(all ? 'admRejQ' : 'reason')); if (reason === null) return; if (all && !reason.trim()) { toast(t('admRejNo'), '⚠️'); return; } }
      el.disabled = true;
      try { await api('moderate', { type: type, id: id, status: st, reason: reason }); D.admin = null; if (D.me.queue) D.me.queue--; render(); loadCatalog(1); } catch (x) { fail(x); el.disabled = false; }
      return;
    }
    if (d.go) { location.hash = d.go; return; }
  });
  document.addEventListener('input', (e) => {
    if (e.target.id === 'f_lo' || e.target.id === 'f_hi') {
      const n = +e.target.value.replace(/\D/g, '').slice(0, 10) || 0;
      F[e.target.id === 'f_lo' ? 'lo' : 'hi'] = n; e.target.value = n ? n3(n) : '';
      $app.classList.remove('enter'); document.getElementById('fbar').innerHTML = filterBar(); document.getElementById('fbtn').outerHTML = fBtn(); document.getElementById('res').innerHTML = catList(route().split('/')[1]); if (MM) MM.chips(route().split('/')[1]); pgWire();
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
          if (!res) return; // каталог ещё грузится: текст уже в V._q, перерисовка сбила бы ввод
          $app.classList.remove('enter'); res.innerHTML = catList(route().split('/')[1]); if (MM) MM.chips(route().split('/')[1]); pgWire();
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
    toast(t('uploading'), '⏳');
    const k = DR.key, u = upl[k] || (upl[k] = { n: 0, done: 0 });
    const list = files.slice(0, 6 - photos.length - (u.n - u.done));
    u.n += list.length; draftTouch(); draftFlush(); // черновик помнит уже прикреплённое, если из формы уйдут
    if (!u.n) delete upl[k]; else rerender();
    for (const f of list) {
      try {
        const data = await compress(f); const r = await api('upload', MM && MM.reqForm() ? { data: data, kind: 'request' } : { data: data }, 60000);
        if (DR.key === k && formBox()) { photos.push(r.url); draftTouch(); }
        else if (k) { const d = drLoad(k) || { f: {}, ph: [] }; d.ph = (d.ph || []).concat(r.url).slice(0, 6); drStore(k, d); }
      } catch (x) { netFail(x, 'netPhoto'); }
      if (++u.done >= u.n) delete upl[k];
      if (DR.key === k && formBox()) rerender();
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
      video = r.url; draftTouch(); toast(t(long ? 'vCut' : 'vOk'), '🎬');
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
      location.hash = '#ok'; loadCatalog(1);
    } catch (x) {
      if (x.message === 'nodeliv' || x.message === 'nopickup') { fail(x); loadCatalog(1); } else if (x.code === 409 && /^stock:/.test(x.message || '')) {
        // say which product and how many are left; the numbers come from a fresh catalog
        const pid = x.message.slice(6), line = sendL.find((c) => c.pid === pid);
        await loadCatalog(1); location.hash = '#cart';
        const p = prodById(pid);
        toast(!p ? (line && line.nm ? t('stockOut').replace('{p}', () => cName(line)) : t('gone')) : p.stock < inCartQ(pid) ? stockMsg(p) : t('stockShort').replace('{p}', () => L(p)), '⚠️');
      } else if (x.code === 409) { const g = /^gone:(.+)$/.exec(x.message || ''); if (g) GONE.add(g[1]); toast(t('gone'), '⚠️'); await loadCatalog(); location.hash = '#cart'; } else fail(x);
    } finally { busy = false; if (route() === 'checkout') rerender(); }
  }
  // нет связи или ответ не дождались: говорим про интернет, а не «Ошибка»
  const netFail = (x, key) => { if (x && !x.code && /^timeout$|failed to fetch|load failed|networkerror/i.test(x.message)) toast(t(key || 'netSave'), '⚠️'); else fail(x); };
  // «Показать», а обязательное поле пустое: открываем форму и подсвечиваем его
  function openFix(id, x) {
    const p = D.myProducts.find((y) => y.id === id); if (!p) { fail(x); return; }
    if (MM) MM.edit(id);
    editId = id; photos = p.photos.slice(); setVideo(p); prodEmoji = p.e;
    window.addEventListener('hashchange', () => setTimeout(() => { if (!(MM && MM.fail(x))) fieldErr('n_price', t('wPrice')); }, 0), { once: true });
    location.hash = '#seller/edit-p';
  }
  async function saveShop() {
    if (busy) return;
    const isNew = !(D.me && D.me.shop);
    if (val('s_name').length < 2) { fieldErr('s_name', t('wShop')); return; }
    if (isNew && !val('s_city')) { fieldErr('s_city', t('wCity')); return; }
    if (isNew && !val('s_cat')) { fieldErr('s_cat', t('wCat')); return; }
    if (!(tgUser && tgUser.username) && !val('s_contact')) { fieldErr('s_contact', t('wContact')); return; }
    // мягкая проверка только нового значения: телефон, @имя или Instagram; старые записи сохраняются как были
    const ct = val('s_contact');
    if (ct && ct !== ((D.me && D.me.shop && D.me.shop.contact) || '')) { const c = parseContact(ct); if (!c.user && !c.phone && !TGNAME.test(ct) && ct.search(IGPART) < 0) { fieldErr('s_contact', t('cBad')); return; } }
    if (isNew && !(document.getElementById('s_offer') || {}).checked) { fieldErr('s_offer', t('wOffer')); return; }
    readDl(); if (dl && dl.some((x) => String(x.p).trim() === '')) { toast(t('dNoPrice'), '🚚'); return; }
    const card = val('s_card').replace(/\D/g, ''), pk = document.getElementById('s_pickup');
    if (card && card.length !== 16) { fail({ message: 'card' }); return; }
    if (card && val('s_cname').length < 3) { fail({ message: 'cardname' }); return; }
    const extra = Object.assign(geoPatch(), { delivery: (dl || []).map((x) => ({ c: x.c, p: +x.p })), free_from: +val('s_free') || 0, pickup: pk ? pk.checked : true, card: card, card_name: val('s_cname') });
    const dk = DR.key;
    busy = true; rerender();
    try {
      const r = await api('saveShop', Object.assign(extra, { name: val('s_name'), city: val('s_city'), cat: val('s_cat'), about: val('s_about'), contact: val('s_contact'), emoji: shopEmoji, color: colorPick }), 60000);
      const sent = isNew && r.shop.status === 'pending';
      D.me.shop = r.shop; draftDrop(dk); toast(sent ? t('newShopSent') : t('saved')); location.hash = '#seller'; loadCatalog(1);
      if (sent) askWrite(); // об одобрении напишет бот
    } catch (x) { netFail(x); } finally { busy = false; if (route().startsWith('seller')) rerender(); }
  }
  async function saveProduct(id, hidden) {
    if (busy) return;
    const src = id && D.myProducts.find((x) => x.id === id); if (src && src.lite) { fail({}); return; } // обрезанное описание и одно фото не сохраняем никогда
    let body;
    // снять с продажи — только сам признак, без формы и проверок (иначе карточку без цены или состояния не снять)
    const off = !!(id && hidden && src && src.status !== 'hidden');
    const form = !off && (route() === 'seller/add' || route() === 'seller/edit-p');
    if (off) { draftFlush(); body = { id: id, hidden: true }; if (goods(src) && src.status === 'ok') body.sold = 1; } // несохранённые правки остаются в черновике
    else if (form) {
      if (formBox() && upl[DR.key]) { toast(t('upWait'), '⏳'); return; }
      body = { title_uz: val('n_uz'), title_ru: val('n_ru'), price: '', old_price: '', stock: val('n_qty'), cat: val('n_cat'), vars: val('n_vars').split(',').map((s) => s.trim()).filter(Boolean), descr: val('n_descr'), photos: photos, video: video, video_link: val('n_vlink'), emoji: prodEmoji || '📦' };
      if (vstat) { toast(t('vWait'), '⏳'); return; }
      if (!body.title_uz && !body.title_ru) { fieldErr(S.lang === 'uz' ? 'n_uz' : 'n_ru', t('wTitle')); return; }
      const pv = parsePrice(val('n_price')), ov = parsePrice(val('n_old'));
      if (pv.err) { fieldErr('n_price', t(pv.err === 'usd' ? 'priceUsd' : 'priceAsk')); return; }
      body.price = pv.v;
      if (!(+body.price > 0) && !NOC.includes(body.cat) && !(MM && MM.reqForm())) { fieldErr('n_price', t('wPrice')); return; }
      if (ov.err) { fieldErr('n_old', t(ov.err === 'usd' ? 'priceUsd' : 'priceAsk')); return; }
      body.old_price = ov.v;
    } else { const p = D.myProducts.find((x) => x.id === id); body = { title_uz: p.uz, title_ru: p.ru, price: p.price, old_price: p.old, stock: p.stock, cat: p.cat, vars: p.vars, descr: p.descr, photos: p.photos, video: p.video, video_link: p.vlink, emoji: p.e }; }
    if (id && !off) { body.id = id; body.hidden = !!hidden; }
    const dk = (formBox() && DR.key) || drKey('p', id || ''), isReq = !!MM && MM.reqForm();
    if (!id) body.rid = RID[dk] || (RID[dk] = Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
    busy = true; ferr = null; rerender();
    try {
      const r = await api('saveProduct', body, 60000);
      const was = id && D.myProducts.find((x) => x.id === id), np = pmap(r.product); const i = D.myProducts.findIndex((x) => x.id === np.id); if (i >= 0) D.myProducts[i] = np; else D.myProducts.unshift(np);
      FULL.delete(np.id); delete FS[np.id];
      if (!off) { draftDrop(dk); delete RID[dk]; }
      toast(hidden && np.status === 'hidden' ? t(np.so ? 'soldDone' : 'offSale') : np.status === 'pending' ? (was && was.status === 'ok' ? t('rePend') : isReq && !id ? t('reqSent') : t('pendSent')) : t(was && was.status === 'hidden' && np.status === 'ok' ? 'backOn' : 'saved'));
      if (np.status === 'pending' && !(was && was.status === 'ok')) askWrite(); // о проверке напишет бот
      photos = []; setVideo(null); location.hash = '#seller'; if (form && np.status === 'ok') justSaved = np.id; loadCatalog(1);
    } catch (x) {
      if (!form && !hidden && id && /^(price$|attr:)/.test(x.message)) openFix(id, x); else netFail(x);
    } finally { busy = false; if (route().startsWith('seller')) rerender(); }
  }

  // другой базар: тексты, виды объявлений, поля, «скоро» — в mm.js; для TG-Bozor MM = null и ни один хук не срабатывает
  const MM = V2 && window.BOZOR_MM ? window.BOZOR_MM({ fieldErr: fieldErr, pickList: pickList, isS: isS, bi: bi, snm: snm, MK: MK, T: T, S: S, D: D, F: F, V: V, IX: IX, topFirst: topFirst, CATS: CATS, NOC: NOC, tg: tg, W: W, BOT: BOT, esc: esc, t: t, L: L, money: money, catById: catById, shopById: shopById, prodById: prodById, th: th, api: api, toast: toast, render: render, rerender: rerender, save: save, header: header, tabbar: tabbar, catTop: catTop, homeBanners: homeBanners, homeHero: homeHero, grid: grid, pgrid: pgrid, skelGrid: skelGrid, errBlock: errBlock, noData: noData, partBar: partBar, rulesFoot: rulesFoot, loading: loading, route: route, haptic: haptic, color: color, cityOf: cityOf }) : null;
  // ---------- запуск ----------
  const cssv = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const hex = (v) => (/^#[0-9a-f]{6}$/i.test(v) ? v : '');
  // цвета шапки Telegram и theme-color берутся из CSS; тема рынка (--accent2 и др. на <html>) после применения зовёт applyChrome() ещё раз
  // каждый вызов отдельно: старый клиент бросает исключение на цвет шапки в #RRGGBB (до 6.9) — остальные вызовы не должны пропасть
  const applyChrome = () => {
    const hdc = hex(cssv('--brand-dark')), bgc = hex(cssv('--bg'));
    if (hdc) { const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', hdc); }
    if (!W) return;
    const ver = (n) => { try { return W.isVersionAtLeast(n); } catch (x) { return false; } };
    try { if (bgc) W.setBackgroundColor(bgc); } catch (x) {}
    try { if (bgc && W.setBottomBarColor && ver('7.10')) W.setBottomBarColor(bgc); } catch (x) {}
    try { if (hdc && ver('6.9')) W.setHeaderColor(hdc); } catch (x) {}
  };
  if (W) { try { W.ready(); W.expand(); } catch (x) {} }
  applyChrome();
  // тема рынка ставится стилем/классом на <html> позже запуска: цвет шапки Telegram и theme-color догоняют её сами
  try { new MutationObserver(() => applyChrome()).observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'class', 'data-market'] }); } catch (x) {}
  if (tg) { document.body.classList.add('tg'); tg.BackButton.onClick(() => (zoomClose() || sheetClose() ? 0 : goBack())); try { tg.disableVerticalSwipes(); } catch (x) {} }
  const startRaw = (tg && tg.initDataUnsafe.start_param) || new URLSearchParams(location.search).get('startapp') || '';
  // «--kanal» says where the link was posted: cut off before the target is read, counted as the source
  const cut = startRaw.indexOf('--'), sp = cut < 0 ? startRaw : startRaw.slice(0, cut), mark = cut < 0 ? '' : startRaw.slice(cut + 2).toLowerCase();
  const go = new URLSearchParams(location.search).get('go') || '';
  if (sp.startsWith('s_')) location.hash = '#shop/' + sp.slice(2);
  else if (sp.startsWith('p_')) location.hash = '#p/' + sp.slice(2);
  else if (sp.startsWith('c_')) { claimCode = sp.slice(2); location.hash = '#seller'; }
  else if (sp.startsWith('m_')) location.hash = UUID.test(sp.slice(2)) ? '#chat/' + sp.slice(2) : '#home';
  else if (sp === 'help') location.hash = '#help';
  else if (sp === 'post') { if (!(MM && MM.post())) location.hash = '#home'; }
  else if (sp === 'seller') location.hash = '#seller';
  else if (go === 'wants_off') { wantsOffAsked = true; location.hash = '#wants'; }
  else if (/^(seller|orders|admin|catalog|cart|help|chats|chats\/s)$/.test(go) || (go.startsWith('chat/') && UUID.test(go.slice(5)))) location.hash = '#' + go;
  else if (location.hash.indexOf('tgWebApp') >= 0) history.replaceState(null, '', location.pathname + location.search + '#home');
  ST.init({ market: V2 ? MK.id : 'tg', tg: !!tg, start: sp, search: /^[a-z]{2,10}$/.test(mark) ? '?from=' + mark : location.search, ref: document.referrer, origin: location.origin, cat: stCat,
    send: (list) => fetch(API, { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' }, body: JSON.stringify(Object.assign({ action: 'stat', ev: list }, V2 ? { market: MK.id } : null)) }) });
  navEnter(); bootNav = navId; loadCached(); D.wait = true; render(); loadCatalog(); loadMe(); if (!tg) refresh();
})();
