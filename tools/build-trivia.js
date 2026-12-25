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
  const recent = days.slice(-2).flat().map(id => byId[id].tag);
  while (left.reduce((n, l) => n + l.length, 0) >= PER_DAY) {
    const day = [], from = new Map();
    while (day.length < PER_DAY) {
      // Fewest picks today first, then the topic with most left; skip a tag seen today or in the last two days while there is a choice.
      const order = left.filter(l => l.length).sort((a, b) => (from.get(a) || 0) - (from.get(b) || 0) || b.length - a.length);
      const today = day.map(id => byId[id].tag); let got = null;
      // A tag with many questions left goes first, or the last days would be nothing else.
      const pool = left.flat(), daysLeft = pool.length / PER_DAY, many = {}; for (const id of pool) many[byId[id].tag] = (many[byId[id].tag] || 0) + 1;
      const due = Object.keys(many).filter(t => !today.includes(t) && many[t] >= daysLeft * (recent.slice(-PER_DAY).includes(t) ? 0.9 : 0.45)).sort((a, b) => many[b] - many[a])[0];
      if (due) { const l = left.find(l => l.some(id => byId[id].tag === due)); got = l.splice(l.findIndex(id => byId[id].tag === due), 1)[0]; from.set(l, (from.get(l) || 0) + 1); day.push(got); continue; }
      for (const avoid of [today.concat(recent.slice(-2 * PER_DAY)), today, []]) { for (const l of order) { const k = l.findIndex(id => !avoid.includes(byId[id].tag)); if (k >= 0) { got = l.splice(k, 1)[0]; from.set(l, (from.get(l) || 0) + 1); break; } } if (got) break; }
      day.push(got);
    }
    days.push(day.sort((a, b) => h(a + days.length) - h(b + days.length))); recent.push(...day.map(id => byId[id].tag));
  }
  fs.writeFileSync(sf, '[\n' + days.map(d => '  ' + JSON.stringify(d)).join(',\n') + '\n]\n');
  const out = path.join(OUT, ed); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
  days.forEach((d, i) => fs.writeFileSync(path.join(out, i + 1 + '.json'), JSON.stringify(d.map(id => {
    const q = byId[id];
    return { id, q: q.q, tag: q.tag, complete: q.complete, answers: q.answers.map(({ a, alt, gu, kn, t, fact, quiet }) => ({ a, alt, gu, kn, t, fact, quiet })), reject: q.reject };
  }))));
  index[ed] = days.length;
  console.log(ed + ': ' + Object.keys(byId).length + ' questions, ' + days.length + ' days');
}
fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify(index));
