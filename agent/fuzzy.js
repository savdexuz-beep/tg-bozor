// SavdEx Yordamchi: устойчивость к опечаткам (без платного ИИ). Чистые функции, работает в браузере и в node.
// Входные слова уже нормализованы norm() из agent.js (латиница, без апострофов; кириллица -> латиница).
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(); else root.SDXFuzzy = factory();
})(this, function () {
  'use strict';

  // «Скелет» слова: сворачивает орфографические варианты, которые узбеки и русские пишут по-разному.
  // x/h, q/k, w/v, y/i, ph/f, ts/c/s, kh/x, повторы букв (divvan = divan). Применяется к обеим сторонам сравнения.
  function skel(w) {
    return String(w).replace(/ph/g, 'f').replace(/ch/g, 'C').replace(/sh/g, 'S').replace(/ts/g, 's').replace(/zh/g, 'j').replace(/kh/g, 'x').replace(/gh/g, 'g')
      .replace(/q/g, 'k').replace(/w/g, 'v').replace(/h/g, 'x').replace(/c(?=[eiy])/g, 's').replace(/c/g, 'k').replace(/y/g, 'i').replace(/(.)\1+/g, '$1');
  }

  // Расстояние Дамерау–Левенштейна (OSA: перестановка соседних букв = 1). Замена гласной на «родственную» (a/o, o/u, e/i:
  // так же слышатся в акающем и икающем произношении, telefon/tilifon) стоит 0,5. Возвращает max+1, если больше max.
  const VW = { ao: .5, oa: .5, ou: .5, uo: .5, ei: .5, ie: .5 };
  const sub = (x, y) => (x === y ? 0 : VW[x + y] || 1);
  function osa(a, b, max) {
    const n = a.length, m = b.length;
    if (Math.abs(n - m) > max) return max + 1;
    let p2 = null, p1 = new Array(m + 1), cur = new Array(m + 1);
    for (let j = 0; j <= m; j++) p1[j] = j;
    for (let i = 1; i <= n; i++) {
      cur[0] = i; let rowMin = i;
      for (let j = 1; j <= m; j++) {
        let v = Math.min(p1[j] + 1, cur[j - 1] + 1, p1[j - 1] + sub(a[i - 1], b[j - 1]));
        if (i > 1 && j > 1 && p2 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1);
        cur[j] = v; if (v < rowMin) rowMin = v;
      }
      if (rowMin > max) return max + 1;
      p2 = p1; p1 = cur; cur = new Array(m + 1);
    }
    return p1[m] > max ? max + 1 : p1[m];
  }

  const tri = (s) => { const t = '  ' + s + ' ', o = new Map(); for (let i = 0; i + 3 <= t.length; i++) { const g = t.slice(i, i + 3); o.set(g, (o.get(g) || 0) + 1); } return o; };
  function dice(a, b) { // коэффициент Дайса по триграммам
    const A = tri(a), B = tri(b); let inter = 0, na = 0, nb = 0;
    A.forEach((v, k) => { na += v; if (B.has(k)) inter += Math.min(v, B.get(k)); }); B.forEach((v) => { nb += v; });
    return na + nb ? 2 * inter / (na + nb) : 0;
  }

  // Раскладка клавиатуры: QWERTY <-> ЙЦУКЕН (знаки препинания на клавишах русских букв тоже)
  const EN = 'qwertyuiop[]asdfghjkl;\'zxcvbnm,.`', RU = 'йцукенгшщзхъфывапролджэячсмитьбюё';
  const E2R = {}, R2E = {};
  for (let i = 0; i < EN.length; i++) { E2R[EN[i]] = RU[i]; R2E[RU[i]] = EN[i]; }
  const swapEN = (s) => { let o = ''; for (const c of String(s).toLowerCase()) { if (!E2R[c]) return ''; o += E2R[c]; } return o; }; // набрано латиницей, а хотели русские буквы
  const swapRU = (s) => { let o = ''; for (const c of String(s).toLowerCase()) { if (!R2E[c]) return ''; o += R2E[c]; } return o; }; // набрано кириллицей, а хотели латиницу

  // Индекс слов. item = { w, out, kind: dict|city|lex|ctx|cat, gid, n }
  const PRI = { dict: 0, city: 0, lex: 1, cat: 2 };
  function Index() { this.bySk = new Map(); this.byLen = new Map(); this.exact = new Set(); }
  Index.prototype.add = function (it) {
    it.sk = skel(it.w); it.n = it.n || 1;
    let a = this.bySk.get(it.sk); if (!a) this.bySk.set(it.sk, a = []); a.push(it);
    let b = this.byLen.get(it.sk.length); if (!b) this.byLen.set(it.sk.length, b = []); b.push(it);
    this.exact.add(it.w);
  };
  Index.prototype.has = function (w) { return this.exact.has(w); };

  // допустимое число правок: слова до 8 букв — одна, длиннее — две
  const maxEdits = (L) => (L <= 8 ? 1 : 2);
  // Короткие (<=4 буквы): только пропущенная буква или перестановка, первая буква совпадает. Замену не принимаем:
  // «stop» не должно превращаться в «stol». Служебные слова (lex) короче 6 — только перестановка. Lraw — длина набранного слова.
  function okShape(kind, a, b, d, Lraw) {
    const L = a.length, C = b.length;
    const swap = L === C && d === 1 && (() => { let i = 0; while (a[i] === b[i]) i++; return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2); })();
    if (kind === 'ctx') return a[0] === b[0] && d <= 1 && Lraw >= 3;
    if (kind === 'lex' && Math.min(L, C) < 6) return swap && a[0] === b[0];
    if (Lraw <= 4) return a[0] === b[0] && (swap || (C === L + 1 && d === 1));
    return true;
  }
  const ident = (it) => (it.gid !== undefined ? 'g' + it.gid : it.kind === 'city' ? 'c' + it.city : it.kind + ':' + it.out); // одна и та же группа/город — не неоднозначность

  // Поиск лучшего кандидата для слова tok. opt: { ctx: bool }. Возвращает { it, d, how } или null.
  Index.prototype.find = function (tok, opt) {
    opt = opt || {};
    const s = skel(tok), L = s.length, Lraw = tok.length, allow = (it) => (it.kind === 'ctx' ? !!opt.ctx : true);
    const rk = (it) => (it.kind === 'ctx' ? 0 : PRI[it.kind]);
    // 1) совпадение по скелету (x/h, q/k, ph/f, повторы букв)
    const eq = (this.bySk.get(s) || []).filter(allow);
    if (eq.length) { eq.sort((a, b) => rk(a) - rk(b) || b.n - a.n); return { it: eq[0], d: 0, how: 'sk' }; }
    if (Lraw < 4 && !opt.ctx) return null;
    // 2) расстояние: по скелету и по самому слову, берём лучшее
    const maxD = maxEdits(Lraw), best = [];
    const one = (a, b, it) => { const d = osa(a, b, maxD); return d > maxD || d === 0 || !okShape(it.kind, a, b, d, Lraw) ? 9 : d; };
    let bd = 9;
    for (let l = Math.max(3, L - maxD - 1); l <= L + maxD + 1; l++) {
      const arr = this.byLen.get(l); if (!arr) continue;
      for (const it of arr) {
        if (!allow(it) || (it.kind !== 'ctx' && it.w.length < 4)) continue;
        const d = Math.min(one(s, it.sk, it), one(tok, it.w, it)); if (d > maxD) continue;
        if (d < bd) { bd = d; best.length = 0; } if (d === bd) best.push(it);
      }
    }
    if (best.length) {
      // приоритет: словарь/город > служебные слова > каталог (ближайшее расстояние важнее вида)
      const tier = (r) => best.filter((x) => rk(x) === r);
      const pool = tier(0).length ? tier(0) : tier(1).length ? tier(1) : best;
      const ids = new Set(pool.map(ident));
      if (ids.size === 1) return { it: pool[0], d: bd, how: 'dl' };
      // несколько разных кандидатов на одном расстоянии: общая первая буква, одинаковая длина, общий префикс; в каталоге — частота
      const cpl = (x) => { let i = 0; while (i < s.length && i < x.sk.length && s[i] === x.sk[i]) i++; return i; };
      const key = (x) => [x.sk[0] === s[0] ? 1 : 0, x.sk.length === L ? 1 : 0, cpl(x), x.kind === 'cat' ? 0 : 1];
      const cmp = (x, y) => { const a = key(x), b = key(y); for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return b[i] - a[i]; return 0; };
      pool.sort((x, y) => cmp(x, y) || y.n - x.n);
      const a = pool[0], b = pool.find((x) => ident(x) !== ident(a));
      if (a.kind === 'cat' && b.kind === 'cat' && a.n > b.n) return { it: a, d: bd, how: 'dl' };
      if (cmp(a, b) !== 0) return { it: a, d: bd, how: 'dl' };
      return null; // неоднозначно: лучше не исправлять
    }
    // 3) запас: триграммы для длинных слов
    if (Lraw >= 7) {
      let top = null, second = 0;
      for (let l = L - 3; l <= L + 3; l++) {
        const arr = this.byLen.get(l); if (!arr) continue;
        for (const it of arr) {
          if (!allow(it) || it.kind === 'lex' || it.kind === 'ctx' || it.sk[0] !== s[0]) continue;
          const v = dice(s, it.sk);
          if (!top || v > top.v) { if (top && ident(top.it) !== ident(it)) second = Math.max(second, top.v); top = { it, v }; } else if (ident(it) !== ident(top.it) && v > second) second = v;
        }
      }
      if (top && top.v >= 0.62 && top.v - second >= 0.08) return { it: top.it, d: 1, how: 'tri' };
    }
    return null;
  };

  return { skel, osa, dice, swapEN, swapRU, Index };
});
