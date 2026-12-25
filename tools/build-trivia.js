// Turns the question bank into one small file per day under data/trivia/play/. Usage: node tools/build-trivia.js [--keep N]
// Days already in the schedule never change; new questions are added as new days at the end.
// --keep N holds only days 1 to N and reshuffles the rest. Use it only when nobody has been able to play day N+1 yet.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', 'data', 'trivia'), OUT = path.join(ROOT, 'play'), PER_DAY = 5;
const read = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const k = process.argv.indexOf('--keep'), KEEP = k > 0 ? Number(process.argv[k + 1]) : Infinity;
if (!(KEEP >= 0)) { console.error('--keep needs a number'); process.exit(1); }
const index = {};
for (const ed of ['gujarat', 'bengaluru']) {
  const dir = path.join(ROOT, ed), sf = path.join(ROOT, 'schedule-' + ed + '.json');
  if (!fs.existsSync(dir)) continue;
  const topics = {}, byId = {};
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort()) {
    const d = read(path.join(dir, f));
    for (const q of d.questions) { byId[q.id] = q; (topics[d.topic] = topics[d.topic] || []).push(q.id); }
  }
  const days = fs.existsSync(sf) ? read(sf).slice(0, KEEP) : [], used = new Set(days.flat());
  const gone = [...used].filter(id => !byId[id]); if (gone.length) { console.error(ed + ': scheduled questions are missing: ' + gone.join(', ')); process.exit(1); }
  // Stable shuffle, then always draw from the topics with most left, so a day mixes five different topics.
  const h = s => { let x = 2166136261; for (const c of s) x = Math.imul(x ^ c.charCodeAt(0), 16777619); x ^= x >>> 13; x = Math.imul(x, 1540483477); return (x ^ x >>> 15) >>> 0; };
  const left = Object.values(topics).map(ids => ids.filter(id => !used.has(id)).sort((a, b) => h(a) - h(b)));
  for (;;) {
    const from = left.filter(l => l.length).sort((a, b) => b.length - a.length).slice(0, PER_DAY); if (!from.length) break;
    const day = []; while (day.length < PER_DAY && from.some(l => l.length)) for (const l of from) if (l.length && day.length < PER_DAY) day.push(l.shift());
    if (day.length < PER_DAY) break;
    days.push(day.sort((a, b) => h(a + days.length) - h(b + days.length)));
  }
  fs.writeFileSync(sf, '[\n' + days.map(d => '  ' + JSON.stringify(d)).join(',\n') + '\n]\n');
  const out = path.join(OUT, ed); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
  days.forEach((d, i) => fs.writeFileSync(path.join(out, i + 1 + '.json'), JSON.stringify(d.map(id => {
    const q = byId[id];
    return { id, q: q.q, tag: q.tag, complete: q.complete, answers: q.answers.map(({ a, alt, gu, kn, t, fact }) => ({ a, alt, gu, kn, t, fact })), reject: q.reject };
  }))));
  index[ed] = days.length;
  console.log(ed + ': ' + Object.keys(byId).length + ' questions, ' + days.length + ' days');
}
fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify(index));
