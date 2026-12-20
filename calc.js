/* Расчёт отсутствий: чистые функции без обращения к странице и сети (их же гоняют тесты). */
(function (root) {
  "use strict";
  var DAY = 86400000;
  var DEFAULTS = { start: "", consecLimit: 180, totalLimit: 300 };

  /* даты: индекс дня = число суток от 1970-01-01 (UTC) */
  function idx(s) { var p = s.split("-").map(Number); return Math.round(Date.UTC(p[0], p[1] - 1, p[2]) / DAY); }
  function iso(i) { return new Date(i * DAY).toISOString().slice(0, 10); }
  function valid(s) { return typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && iso(idx(s)) === s && +s.slice(0, 4) >= 1990; }
  function fmt(s) { var p = s.split("-"); return p[2] + "." + p[1] + "." + p[0]; }
  function fmtI(i) { return fmt(iso(i)); }
  function fmtShort(i) { var p = iso(i).split("-"); return p[2] + "." + p[1] + "." + p[0].slice(2); }
  function todayIdx() { var n = new Date(); return Math.round(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) / DAY); }
  function addYears(s, n) {
    var p = s.split("-").map(Number);
    var d = new Date(Date.UTC(p[0] + n, p[1] - 1, p[2]));
    if (d.getUTCMonth() !== p[1] - 1) d = new Date(Date.UTC(p[0] + n, p[1], 0));
    return Math.round(d.getTime() / DAY);
  }
  function dn(n) { var a = Math.abs(n) % 100, b = a % 10; if (a > 10 && a < 20) return "дней"; if (b === 1) return "день"; if (b >= 2 && b <= 4) return "дня"; return "дней"; }
  function nd(n) { return n + " " + dn(n); }

  /* Главная функция.
     trips: [{out, in, ongoing}], periods: [{from, to, ongoing, weight}], s: {start, consecLimit, totalLimit},
     extra: гипотетическая поездка для проверки планов, today: подмена «сегодня» для тестов. */
  function calc(trips, periods, s, extra, today) {
    if (!s || !valid(s.start)) return null;
    var t = today != null ? today : todayIdx();
    var S = idx(s.start), R = addYears(s.start, 5) - S;

    /* Засчёт: каждый день проживания даёт 1, 0,5 или 0 в зависимости от особых периодов (при пересечении берётся меньший коэффициент).
       Пять лет заканчиваются в день, когда набранное достигает R, поэтому периоды с коэффициентом меньше 1 сдвигают конец. */
    var cap = R + 8 * 366, wt = new Float32Array(cap).fill(1);
    (periods || []).forEach(function (pr) {
      if (!valid(pr.from)) return;
      var w = +pr.weight; if (!(w === 0 || w === 0.5 || w === 1)) w = 1;
      var fa = idx(pr.from), fb = (pr.ongoing || !valid(pr.to)) ? Math.max(t, fa) : idx(pr.to);
      for (var d = Math.max(fa, S); d <= fb && d - S < cap; d++) { var k = d - S; if (w < wt[k]) wt[k] = w; }
    });
    var cum = 0, E = S + cap - 1, credToday = 0, ci;
    for (ci = 0; ci < cap; ci++) {
      cum += wt[ci];
      if (S + ci === t) credToday = cum;
      if (cum >= R - 1e-9) { E = S + ci; break; }
    }
    if (t >= E) credToday = R;
    var N = E - S + 1;

    var act = new Uint8Array(N), all = new Uint8Array(N), per = [];
    var list = extra ? trips.concat([extra]) : trips;
    list.forEach(function (tr) {
      if (!valid(tr.out)) return;
      var a = idx(tr.out);
      var open = tr.ongoing || !valid(tr.in);
      var b = open ? Math.max(t, a) : idx(tr.in);
      var ca = Math.max(a, S), cb = Math.min(b, E), d;
      if (ca <= cb) { for (d = ca; d <= cb; d++) { all[d - S] = 1; if (d <= t) act[d - S] = 1; } }
      var allLen = ca <= cb ? cb - ca + 1 : 0;
      var actLen = ca <= Math.min(cb, t) ? Math.min(cb, t) - ca + 1 : 0;
      per.push({ tr: tr, a: a, b: b, len: b - a + 1, allLen: allLen, actLen: actLen, ca: ca, cb: cb, planned: a > t, open: open, isExtra: tr === extra, blockLen: 0 });
    });
    var sum = function (arr) { var c = 0; for (var i = 0; i < arr.length; i++) c += arr[i]; return c; };
    var r = { t: t, S: S, E: E, N: N, per: per, totalAct: sum(act), totalAll: sum(all), maxAct: 0, maxAll: 0 };

    /* Каждый день входит в общий счёт один раз (маски выше), сколько бы поездок его ни покрывало.
       Для лимита «подряд» поездки с общей датой или идущие встык (возвращение 23.03, выезд 24.03) считаются одним отсутствием. */
    function blocks(ranges) {
      ranges.sort(function (x, y) { return x[0] - y[0]; });
      var res = [], cur = null;
      ranges.forEach(function (g) {
        if (cur && g[0] <= cur.end + 1) { if (g[1] > cur.end) cur.end = g[1]; cur.members.push(g[2]); }
        else { cur = { start: g[0], end: g[1], members: [g[2]] }; res.push(cur); }
      });
      return res;
    }
    var rAll = [], rAct = [], sumAllLen = 0, sumActLen = 0;
    per.forEach(function (p) {
      sumAllLen += p.allLen; sumActLen += p.actLen;
      if (p.allLen) rAll.push([p.ca, p.cb, p]);
      if (p.actLen) rAct.push([p.ca, Math.min(p.cb, t), p]);
    });
    blocks(rAll).forEach(function (b) { var L = b.end - b.start + 1; if (L > r.maxAll) r.maxAll = L; b.members.forEach(function (p) { p.blockLen = L; }); });
    blocks(rAct).forEach(function (b) { var L = b.end - b.start + 1; if (L > r.maxAct) r.maxAct = L; });
    r.overlapAct = sumActLen - r.totalAct;
    r.overlapAll = sumAllLen - r.totalAll;

    r.elapsed = Math.max(0, Math.min(N, t - S + 1));
    r.R = R; r.credToday = Math.min(R, Math.max(0, credToday));
    r.plainEnd = addYears(s.start, 5) - 1;
    r.shift = E - r.plainEnd;
    r.target = E + 1;
    r.left = Math.max(0, r.target - t);
    r.done = t > E;
    r.notStarted = t < S;
    var freeTotal = s.totalLimit - r.totalAll;
    var daysLeft = Math.max(0, E - t);
    r.canNow = Math.max(0, Math.min(s.consecLimit, freeTotal, r.done ? 0 : daysLeft));
    r.freeTotal = freeTotal;
    var yr = new Date(t * DAY).getUTCFullYear();
    r.yearEnd = idx(yr + "-12-31");
    r.daysToYearEnd = Math.max(0, Math.min(r.yearEnd, E) - t);
    r.canYear = r.done ? 0 : Math.max(0, Math.min(freeTotal, r.daysToYearEnd));
    r.yearsLeft = Math.max(0, (E + 1 - t) / 365.25);
    r.perYear = (r.yearsLeft > 0 && !r.done) ? Math.max(0, freeTotal) / r.yearsLeft : 0;
    return r;
  }

  function tripKind(p, s) {
    var L = p.blockLen || 0;
    if (L > s.consecLimit) return "bad";
    if (L > s.consecLimit * 0.8) return "warn";
    return "ok";
  }

  var api = { DAY: DAY, DEFAULTS: DEFAULTS, idx: idx, iso: iso, valid: valid, fmt: fmt, fmtI: fmtI, fmtShort: fmtShort, todayIdx: todayIdx, addYears: addYears, dn: dn, nd: nd, calc: calc, tripKind: tripKind };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.ACCalc = api;
})(typeof window !== "undefined" ? window : this);
