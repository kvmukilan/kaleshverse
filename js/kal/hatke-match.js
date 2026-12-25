// Decides whether a typed answer is one of the accepted ones. Forgiving about spelling, word order and extra words; careful when two answers are equally likely.
(function () {
  // Words that add nothing on their own. They are ignored only when something else is left to compare.
  const GENERIC = new Set(('the a an of in at ka ki ke no na ni nu and or i think maybe is it lake kere tank bridge pul metro station stop railway junction airport bus stand district jilla taluka city town village ' +
    'temple mandir derasar church museum palace mahal fort killa garden park bagh beach dam river nadi national sanctuary wildlife road rd street circle cross char rasta chowk gate darwaja darwaza market bazaar bazar mall ' +
    'layout nagar area falls waterfall hill hills betta hotel restaurant cafe university college institute stadium ground film movie show serial ' +
    'gujarat gujarati ahmedabad amdavad bengaluru bangalore karnataka kannada india indian').split(' '));
  const words = s => String(s).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['\u2019`]/g, '').replace(/&/g, ' and ').split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean);
  // One sound, one letter: "Khaandvi", "khandavi" and "khandvee" should all land close together.
  const sound = s => s.replace(/chh?/g, 'C').replace(/ck/g, 'k').replace(/ph/g, 'f').replace(/([bdgjkst])h/g, '$1').replace(/c(?=[eiy])/g, 's').replace(/c/g, 'k')
    .replace(/w/g, 'v').replace(/z/g, 'j').replace(/q/g, 'k').replace(/x/g, 'ks').replace(/ee|ea/g, 'i').replace(/oo|ou/g, 'u').replace(/a[iey]/g, 'e').replace(/y/g, 'i').replace(/(.)\1+/g, '$1').replace(/^(.{4,})[ah]$/, '$1');

  function distance(a, b, max) {   // edits plus swapped neighbours; gives up past max
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let p2 = null, p = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const c = [i]; let low = i;
      for (let j = 1; j <= b.length; j++) {
        c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], p2[j - 2] + 1);
        low = Math.min(low, c[j]);
      }
      if (low > max) return max + 1;
      p2 = p; p = c;
    }
    return p[b.length];
  }
  const slack = n => n < 4 ? 0 : n < 8 ? 1 : n < 12 ? 2 : 3;
  const core = w => { const c = w.filter(x => !GENERIC.has(x)); return c.length ? c : w; };
  const shape = s => { const w = words(s), c = core(w); return { w, c, n: w.join(''), k: sound(w.join('')), cn: c.join(''), ck: sound(c.join('')), sorted: c.map(sound).sort().join(' ') }; };

  function compile(q) {
    const rows = [];
    const add = (o, no) => [o.a, o.gu, o.kn].concat(o.alt || []).filter(Boolean).forEach(s => { const x = shape(s); if (x.n) rows.push(Object.assign(x, { o, no })); });
    q.answers.forEach(o => add(o, false)); (q.reject || []).forEach(o => add(o, true));
    return rows;
  }
  // { ok: answer } | { no: rejected entry } | { vague: true } | { many: true } | { miss: true }
  function match(rows, text) {
    const x = shape(text); if (!x.n) return { miss: true };
    const verdict = list => {
      const good = list.filter(r => !r.no);
      if (good.length) return { ok: good.reduce((b, r) => r.o.t < b.o.t ? r : b).o };
      return list.length ? { no: list[0].o } : null;
    };
    const same = [r => r.n === x.n, r => r.k === x.k, r => r.cn === x.cn, r => r.ck === x.ck, r => r.sorted === x.sorted];
    for (const f of same) { const v = verdict(rows.filter(f)); if (v) return v; }

    // The answer sits inside a longer phrase: "umm ellis bridge wala".
    const has = x.w.map(sound), inside = rows.filter(r => r.ck.length > 3 && r.w.length < x.w.length + 1 && r.c.every(w => has.includes(sound(w))));
    if (inside.length) {
      const top = Math.max(...inside.map(r => r.c.length)), names = new Set(inside.filter(r => !r.no).map(r => r.o));
      const best = inside.filter(r => r.c.length === top), covered = new Set(best.flatMap(r => r.c.map(sound)));
      if (names.size > 1 && inside.some(r => !r.no && !r.c.every(w => covered.has(sound(w))))) return { many: true };
      if (new Set(best.map(r => r.o)).size > 1 && top === 1) return { many: true };
      return verdict(best);
    }
    // Part of one answer's name, such as a surname. Two or more answers fit: ask for more.
    const mine = x.c.map(sound);
    if (x.ck.length > 3 && !x.c.every(w => GENERIC.has(w))) {
      const part = rows.filter(r => mine.every(w => r.c.some(y => sound(y) === w))), who = new Set(part.map(r => r.o));
      if (who.size === 1) return verdict(part);
      if (who.size > 1) return { vague: true };
    }
    let low = 99, near = [];
    for (const r of rows) for (const [a, b] of [[x.n, r.n], [x.k, r.k], [x.cn, r.cn], [x.ck, r.ck]]) {
      const max = slack(Math.min(a.length, b.length)); if (!max) continue;
      const d = distance(a, b, max); if (d > max || d > low) continue;
      if (d < low) { low = d; near = []; } near.push(r);
    }
    return verdict(near) || { miss: true };
  }
  const api = { compile, match, words, sound };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else window.KV.hatke = api;
})();
