// Adds named places from an OpenStreetMap (Overpass JSON) export to one question, each with its map link as the source.
// Usage: node tools/import-map.js <edition/topic> <question id> <export.json> <must match> <must not match> [--write]
// Added answers get "quiet": accepted and scored, but never shown as an example, since nobody has read them one by one.
const fs = require('fs'), path = require('path'), M = require('../js/kal/hatke-match.js');
const [topic, id, src, yes, no] = process.argv.slice(2), f = path.join(__dirname, '..', 'data', 'trivia', topic + '.json');
const d = JSON.parse(fs.readFileSync(f)), q = d.questions.find(q => q.id === id), want = new RegExp(yes, 'i'), avoid = new RegExp(no, 'i');
const COMMON = /\b(bbmp|bda|park|parks|udyana|udyanavana|garden|lake|kere|children'?s?|childrens|kids|play|area|ground|public|sri|shri|sree|dr|layout|block|phase|stage|main|cross|road|ward|no|old|new|the|small|big|mini|mall|museum|gallery|beach|falls|waterfall|fort|hill|peak|island|bet)\b|[^a-z]/gi;
const added = [];
for (const e of JSON.parse(fs.readFileSync(src)).elements) {
  const n = (e.tags['name:en'] || e.tags.name).replace(/\s+/g, ' ').trim();
  if (!/^[\x20-\x7e\u2019]+$/.test(n) || n.length > 45 || !want.test(n) || avoid.test(n) || n.replace(COMMON, '').length < 4) continue;
  const r = M.match(M.compile(q), n); if (r.ok || r.no) continue;
  const key = 'osm-' + e.type[0] + e.id, kn = e.tags['name:kn'], gu = e.tags['name:gu'];
  const taken = new Set(q.answers.flatMap(a => [a.a, a.kn, a.gu].concat(a.alt || [])).filter(Boolean).map(s => M.words(s).join('')));
  if (taken.has(M.words(n).join(''))) continue;
  const o = { a: n, t: 4, src: [key], quiet: true }; if (kn && !taken.has(M.words(kn).join(''))) o.kn = kn; if (gu && !taken.has(M.words(gu).join(''))) o.gu = gu;
  d.sources[key] = { url: 'https://www.openstreetmap.org/' + e.type + '/' + e.id, note: 'named on the map' }; q.answers.push(o); added.push(n);
}
console.log(id + ': ' + added.length + ' added\n  ' + added.join('; '));
if (process.argv.includes('--write')) fs.writeFileSync(f, JSON.stringify(d, null, 1) + '\n');
