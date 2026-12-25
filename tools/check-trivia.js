// Checks every question file and prints counts. Usage: node tools/check-trivia.js [file ...]
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', 'data', 'trivia'), EDITIONS = ['gujarat', 'bengaluru'];
const MIN_ANSWERS = 6, MAX_Q = 110, DATE = /^\d{4}-\d\d-\d\d$/;
const norm = s => String(s).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, 'and').replace(/[^\p{L}\p{M}\p{N}]/gu, '');
const files = process.argv.length > 2 ? process.argv.slice(2)
  : EDITIONS.flatMap(e => fs.existsSync(path.join(ROOT, e)) ? fs.readdirSync(path.join(ROOT, e)).filter(f => f.endsWith('.json')).map(f => path.join(ROOT, e, f)) : []);
const ids = new Map(), texts = new Map(), total = {}; let bad = 0;
for (const f of files) {
  const err = m => { bad++; console.log(path.basename(path.dirname(f)) + '/' + path.basename(f) + ': ' + m); };
  let d; try { d = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { err('not valid JSON: ' + e.message); continue; }
  if (!EDITIONS.includes(d.edition)) err('bad edition');
  if (!DATE.test(d.checked || '')) err('bad checked date');
  const src = d.sources || {}, used = new Set();
  for (const k in src) if (!/^https?:\/\//.test(src[k].url || '')) err('source ' + k + ' has no url');
  for (const q of d.questions || []) {
    const e = m => err(q.id + ': ' + m);
    if (!q.id || ids.has(q.id)) e('missing or repeated id'); ids.set(q.id, f);
    if (!q.q || q.q.length > MAX_Q) e('question missing or over ' + MAX_Q + ' characters');
    const k = d.edition + norm(q.q); if (texts.has(k)) e('same question as ' + texts.get(k)); texts.set(k, q.id);
    if (!q.tag || !q.scope || typeof q.complete !== 'boolean') e('needs tag, scope and complete');
    if (q.recheck !== null && !DATE.test(q.recheck || '')) e('recheck must be null or a date');
    if ((q.answers || []).length < MIN_ANSWERS) e('fewer than ' + MIN_ANSWERS + ' answers');
    const seen = new Map(), tiers = new Set();
    for (const a of q.answers || []) {
      if (![1, 2, 3, 4].includes(a.t)) e('bad t on ' + a.a); tiers.add(a.t);
      if (!(a.src || []).length) e('no source for ' + a.a);
      for (const s of a.src || []) { used.add(s); if (!src[s]) e('unknown source ' + s + ' on ' + a.a); }
      for (const n of new Set([a.a, a.gu, a.kn].concat(a.alt || []).filter(Boolean).map(norm))) {
        if (!n) e('empty spelling on ' + a.a);
        if (seen.has(n)) e('"' + n + '" fits both ' + seen.get(n) + ' and ' + a.a); seen.set(n, a.a);
      }
    }
    for (const r of q.reject || []) if (seen.has(norm(r.a))) e('rejects an accepted answer: ' + r.a);
    if (tiers.size < 3) e('uses fewer than 3 rarity tiers');
    const t = total[d.edition] = total[d.edition] || { questions: 0, answers: 0 }; t.questions++; t.answers += (q.answers || []).length;
  }
  for (const s in src) if (!used.has(s)) err('unused source ' + s);
}
console.log(total, bad ? bad + ' problems' : 'all good'); process.exit(bad ? 1 : 0);
