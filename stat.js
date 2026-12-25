/* Anonymous counters: how many opens, views, contact taps and empty searches a bazaar has. Nothing about a person is sent:
   no name, no id, no phone. "First time today" is decided here, on the phone, and only the word "day" leaves it. */
(function () {
  'use strict';
  var send = null, catOf = null, box = [], timer = 0, sTimer = 0, lastQ = '', on = false, seen = {};
  function get(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function day() { return new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 10); }
  function flush() {
    clearTimeout(timer); timer = 0;
    if (!on || !box.length) return;
    var list = box.splice(0, 30);
    try { var r = send(list); if (r && r.catch) r.catch(function () {}); } catch (e) {}
    if (box.length) later();
  }
  function later() { if (!timer) timer = setTimeout(flush, 8000); }
  function ev(name, k) {
    if (!on) return;
    for (var i = 0; i < box.length; i++) if (box[i][0] === name && box[i][1] === (k || '')) { box[i][2] = Math.min(20, box[i][2] + 1); return later(); }
    if (box.length < 60) box.push([name, k || '', 1]);
    later();
  }
  // where the visitor came from: our own link marks, then the page that led here
  function source(o) {
    var s = String(o.start || ''), m = /[?&]from=([a-z]{2,10})/.exec(o.search || ''), r = String(o.ref || '');
    if (m) return m[1];
    if (/^(p_|s_)/.test(s)) return 'share';
    if (o.tg) return 'bot';
    if (/^https?:\/\/([^/]*\.)?google\./.test(r)) return 'google';
    if (/^https?:\/\/([^/]*\.)?(yandex|ya)\./.test(r)) return 'yandex';
    if (r && r.indexOf(o.origin || '\0') === 0) return 'hub';
    return r ? 'other' : 'direct';
  }
  // a search is counted when the person stops typing; the words leave the phone only if nothing was found
  function search(q, n) {
    q = String(q || '').trim().toLowerCase();
    clearTimeout(sTimer);
    if (!on || q.length < 3 || q === lastQ) return;
    sTimer = setTimeout(function () { lastQ = q; ev('search'); if (!n) ev('zero', /\d[\d\s()+\-]{4,}\d|@|\/|\.[a-z]{2}/i.test(q) ? '' : q.slice(0, 40)); }, 1500);
  }
  function init(o) {
    if (on || !o || typeof o.send !== 'function') return;
    if ((!/\.github\.io$/.test(o.host || location.hostname) || navigator.webdriver) && !window.BZ_STAT) return; // tests and local copies are not visitors
    on = true; send = o.send; catOf = o.cat || null;
    var key = 'bz_st_' + (o.market || 'tg'), d = day(), was = get(key);
    ev('open', source(o));
    if (was !== d) { ev('day'); if (!was) ev('new'); put(key, d); }
    addEventListener('error', function (e) { if (!seen.err && e && e.message) { seen.err = 1; ev('err'); } });
    addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flush(); });
    document.addEventListener('click', function (e) {
      var el = e.target && e.target.closest ? e.target : null, c = catOf ? catOf() : '';
      if (!el) return;
      if (el.closest('a[href^="tel:"],a[href^="https://wa.me/"]')) ev('call', c);
      else if (el.closest('.ib-tg,.ib-ig')) ev('tg', c);
    }, true);
    setTimeout(flush, 2500);
  }
  // the numbers for the bazaar's admin; r is the answer of adminStats, o = {uz, esc, cat: id -> name}
  function panel(r, o) {
    if (!r || !r.days) return '';
    var T = o.uz ? { h: 'Tashriflar', no: 'Hozircha ma’lumot yo‘q', day: 'kirgan', view: 'e’lon ko‘rilgan', ask: 'sotuvchiga murojaat', today: 'Bugun', week: '7 kun', src: 'Qayerdan', cat: 'Ko‘p ko‘rilgan bo‘limlar', zero: 'Izlab topmagani', how: 'Faqat umumiy sonlar: kim ekani yozilmaydi.' }
      : { h: 'Посещения', no: 'Пока нет данных', day: 'зашли', view: 'открыли объявлений', ask: 'обратились к продавцу', today: 'Сегодня', week: '7 дней', src: 'Откуда', cat: 'Что смотрят', zero: 'Искали и не нашли', how: 'Только общие числа: кто именно заходил, не записывается.' };
    var S = o.uz ? { direct: 'to‘g‘ridan', bot: 'bot', channel: 'kanal', share: 'havola', hub: 'boshqa bozor', seo: 'qidiruv sahifalari', other: 'boshqa' } : { direct: 'напрямую', bot: 'бот', channel: 'канал', share: 'ссылка', hub: 'другой базар', seo: 'страницы поиска', other: 'другое' };
    function sum(from) { var x = { day: 0, view: 0, ask: 0 }; r.days.forEach(function (d) { if (d.d >= from) { x.day += +d.day || 0; x.view += +d.view || 0; x.ask += (+d.call || 0) + (+d.tg || 0) + (+d.chat || 0) + (+d.order || 0); } }); return x; }
    var w = new Date(Date.parse(r.to) - 6 * 864e5).toISOString().slice(0, 10);
    function line(n, x) { return '<div class="oi"><b>' + n + ':</b> ' + x.day + ' ' + T.day + ' · ' + x.view + ' ' + T.view + ' · ' + x.ask + ' ' + T.ask + '</div>'; }
    function top(n, a, f) { return a && a.length ? '<div class="oi"><b>' + n + ':</b> ' + a.slice(0, 8).map(function (y) { return o.esc(f(y[0])) + ' ' + (+y[1] || 0); }).join(' · ') + '</div>' : ''; }
    return '<div class="h2" style="margin-top:16px">📈 ' + T.h + '</div><div class="ocard" id="stbox">' + (r.days.length ? line(T.today, sum(r.to)) + line(T.week, sum(w)) + top(T.src, r.top.open, function (k) { return S[k] || k; }) + top(T.cat, r.top.view, o.cat) + top(T.zero, r.top.zero, function (k) { return '«' + k + '»'; }) : '<div class="oi">' + T.no + '</div>') + '<div class="small muted">' + T.how + '</div></div>';
  }
  window.BZS = { box: panel, init: init, ev: ev, search: search, flush: flush, _source: source };
})();
