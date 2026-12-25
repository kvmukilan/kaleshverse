// Types every accepted answer, with and without mistakes, into the matcher. Usage: node tools/test-match.js [-v] [topic ...]
const fs = require('fs'), path = require('path'), M = require('../js/kal/hatke-match.js');
const ROOT = path.join(__dirname, '..', 'data', 'trivia'), loud = process.argv.includes('-v'), only = process.argv.slice(2).filter(a => a !== '-v');
let seed = 7; const rnd = n => { seed = (seed * 1103515245 + 12345) >>> 0; return (seed >>> 8) % n; };
const typo = s => { const i = 1 + rnd(s.length - 1), c = 'abcdefghijklmnopqrstuvwxyz'[rnd(26)]; return [s.slice(0, i) + s.slice(i + 1), s.slice(0, i) + s[i] + s.slice(i), s.slice(0, i) + c + s.slice(i + 1), s.slice(0, i - 1) + s[i] + s[i - 1] + s.slice(i + 1)][rnd(4)]; };
const tally = {}, fails = []; let foreign = 0, foreignHit = 0; const hits = [];
const all = [];
for (const ed of ['gujarat', 'bengaluru']) if (fs.existsSync(path.join(ROOT, ed))) for (const f of fs.readdirSync(path.join(ROOT, ed)).filter(f => f.endsWith('.json')))
  for (const q of JSON.parse(fs.readFileSync(path.join(ROOT, ed, f))).questions) all.push({ q, rows: M.compile(q), f });
for (const { q, rows, f } of all) {
  if (only.length && !only.includes(f.replace('.json', ''))) continue;
  const want = (kind, text, o) => {
    const r = M.match(rows, text), t = tally[kind] = tally[kind] || { n: 0, right: 0, other: 0, rejected: 0 }; t.n++;
    if (r.ok === o) t.right++; else { r.ok ? t.other++ : t.rejected++; if (kind !== 'typo' || loud) fails.push(kind + ' ' + q.id + ': "' + text + '" wanted ' + o.a + ', got ' + (r.ok ? r.ok.a : JSON.stringify(r).slice(0, 60))); }
  };
  for (const o of q.answers) for (const s of [o.a, o.gu, o.kn].concat(o.alt || []).filter(Boolean)) {
    want('exact', s, o); want('shouted, no spaces', s.toUpperCase().replace(/\s+/g, ''), o); want('extra words', 'umm ' + s + ' i think', o);
    if (/^[\x20-\x7e]{5,}$/.test(s)) for (let i = 0; i < 4; i++) want('typo', typo(s.toLowerCase()), o);
  }
  for (const r of q.reject || []) { const m = M.match(rows, r.a), t = tally['listed wrong answer'] = tally['listed wrong answer'] || { n: 0, right: 0, other: 0, rejected: 0 }; t.n++; if (m.ok) { t.other++; fails.push('accepts wrong answer ' + q.id + ': ' + r.a + ' as ' + m.ok.a); } else t.right++; }
  // Answers to unrelated questions should mostly be refused; the ones that pass are printed with -v for reading.
  for (let i = 0; i < 40; i++) { const p = all[rnd(all.length)]; if (p.f === f) continue; const s = p.q.answers[rnd(p.q.answers.length)].a, r = M.match(rows, s); foreign++; if (r.ok) { foreignHit++; hits.push(q.id + ': "' + s + '" taken as ' + r.ok.a); } }
}
console.table(tally); console.log('answers from other topics accepted: ' + foreignHit + ' of ' + foreign);
if (loud) console.log(hits.join('\n')); console.log(fails.slice(0, loud ? 9999 : 40).join('\n')); process.exit(fails.some(f => !f.startsWith('typo')) ? 1 : 0);
