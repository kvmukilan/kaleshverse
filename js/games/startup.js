(function () {
  const KV = window.KV;
  // Startup Kalesh: a side-scrolling jump runner. The road behind the founder crumbles at the burn rate, so the gap between
  // you and the edge is, literally, your runway. Numbers live in KV_CONFIG.startup; jokes live here as signboards and floats.
  const TITLES = ['Unicorn (Pending Audit)', 'Funded and Insufferable', 'Bootstrapped and Bitter', 'Back to the Service Company'];
  const BLURBS = [
    'Your bio says "building". The relatives who said "get a job" now say "we always knew".',
    'Three podcasts booked. You have started saying "ecosystem".',
    'Alive, unfunded, and proud of it. The office chai is still on your personal PaisaPe.',
    'Notice period is 90 days. The laptop bag is free, at least.'
  ];
  // Ten months, one new thing on the road each. sky = top and bottom of the sky, far / near = skyline colours, soil = under the road.
  const MONTHS = [
    { n: 'Papa\u2019s garage, Jayanagar', twist: 'Jump the gaps, slide under the banners, grab the coins. The road crumbles behind you.', sky: ['#ffd98a', '#ffb36b'], far: '#e0965a', near: '#b9683a', soil: '#7a4a26' },
    { n: 'HSR co-working desk', twist: 'Rolling desks over the gaps. Hop across; they do not wait for you.', sky: ['#7fd6e0', '#d6f3e4'], far: '#58aab6', near: '#2f7d8a', soil: '#5a4a3a' },
    { n: 'Koramangala 2BHK', twist: 'Bugs. Land on a pink one to squash it. Run into it and it bites.', sky: ['#f9c784', '#f79d65'], far: '#d67b4d', near: '#a8522f', soil: '#6b3f22' },
    { n: 'Stuck at Silk Board', twist: 'No road, only traffic. Hop across the car roofs.', sky: ['#14283c', '#4a2f55'], far: '#0e1c2c', near: '#1c2f44', soil: '#2a2f36', night: true },
    { n: 'Funding winter, Indiranagar', twist: 'Ice. You run faster on it and slip when you land. Payments are few.', sky: ['#7c93c4', '#f0d9dc'], far: '#8593b8', near: '#5a6a92', soil: '#5b6b78' },
    { n: 'Appraisal season, Bellandur', twist: 'Hike balloons bob up and down. Touch one and your burn goes up for good.', sky: ['#a9dcc0', '#ecf6d2'], far: '#6fb596', near: '#3f8a6c', soil: '#5f4a2c' },
    { n: 'Monsoon on the ORR', twist: 'Puddles slow you to a crawl. Jump them.', sky: ['#4f6672', '#93a8b1'], far: '#3d525d', near: '#2b3d47', soil: '#4a3a2c' },
    { n: 'Rival with an extra z, Whitefield', twist: 'A rival runs ahead stealing your users. Land on him to take them back.', sky: ['#86bff2', '#d9eeff'], far: '#5f95c8', near: '#3a6c9c', soil: '#5a4630' },
    { n: 'Audit month, MG Road', twist: 'Files fall from the sky. Jump the box files, slide under the loose papers.', sky: ['#5b417f', '#c56f86'], far: '#3d2c5c', near: '#2a1f42', soil: '#3f2f3f', night: true },
    { n: 'Demo day, Palace Grounds', twist: 'Everything at once, and the stage door is far. Sab ek saath.', sky: ['#170f3a', '#4d1f6c'], far: '#100a28', near: '#24124a', soil: '#2c2238', night: true }
  ];
  // What the gaps are called, and what falling into one sounds like.
  const TROUBLES = [
    ['SERVER DOWN', 'Down for six hours. Users went back to phone calls.'], ['CO-FOUNDER EXIT', 'He now runs a trekking reels account. Full time.'],
    ['GST NOTICE', 'Penalty, plus a second notice about the first.'], ['CA NOT PICKING UP', 'Late fee. With interest. And one more late fee.'],
    ['RENT HIKE', 'The landlord heard "tech company" and did some maths.'], ['CLOUD BILL', 'The invoice has line items nobody can explain.'],
    ['PAISAPE HOLD', 'You know the hold music by heart now.'], ['90-DAY NOTICE', 'You are waiting. So is the roadmap.'],
    ['WIFI DOWN', 'The standup happened under a tarpaulin.'], ['REVIEW BOMBING', 'All 14 reviews say "worst".'], ['TAX NOTICE', 'Wrong form. Penalty.'], ['AC OFF AT 7 PM', 'Two fans, eight people, one fight.']
  ];
  const PIVOTS = ['PIVOT TO AI', 'PIVOT TO B2B', 'PIVOT TO SAAS', 'PIVOT TO D2C', 'PIVOT TO WEB3', 'PIVOT TO 10 MIN'];
  const HIKES = ['+40%', 'HIKE', 'ESOPs?', '+30%', 'CAB'];
  const SIGNS = ['Chief Vibes Officer wanted', 'Now AI-powered. Same app.', 'Real startups have beanbags', 'Server so gaya, kal aana', 'Top 30 Founders of Your Pin Code', 'Why We Deserve Coorg', 'Refer and earn good karma', 'Magarmach Mandi auditions', 'Humbled and thrilled to announce', 'Free pizza for downloads', 'Badal Seva: bill in dollars', 'PaisaPe values you', 'The next big thing, bro', 'Samosas on the terrace', 'Meetings about meetings', 'Sharma ji ka beta got a job', 'Rotate the chart 90 degrees', 'Nice product seller. 5 stars', 'What is your package, beta?', 'Exposure is not a stipend'];
  const LINES = {
    fund: ['He has added you to four family groups.', 'Term sheet signed. Nobody tilt the laptop.', 'Deal done over cutting chai.', 'His son is Head of Strategy now.', 'All five judges fought over you.', 'She liked the hustle. The driver liked the pitch more.'],
    skip: ['"Let\u2019s stay in touch." She will not.', 'He left. You paid \u20b924 for both chais.', 'Bootstrapped. And a little bitter.'],
    bug: ['The intern deleted the database. He is very sorry.', 'Users discovered the uninstall button.', 'Review number 15 is audio.', 'Login now works "eventually".'],
    stomp: ['Two bugs fixed.', 'It worked. Nobody touch anything.', 'Fixed in a day what was broken for a month.'],
    banner: ['A user asked what the AI does. Silence.', 'The "AI" is two interns and a spreadsheet.', 'Pivoted. Nobody knows to what.'],
    chai: ['One all-nighter, eleven chais.', 'Cheap, hot, effective.'],
    hike: ['He stayed. He updated his Humble Network profile anyway.', 'She scheduled eleven meetings about meetings.', 'He asked what ESOPs buy at the kirana shop.'],
    file: ['Document 9 had a blue stamp, not black.', 'Fourteen pages. You understood "within 7 days".'],
    steal: ['Same colours, same buttons, extra "z".', 'They left and took their sister companies.'],
    rstomp: ['By the time they copied it, you had moved on.'],
    papa: ['Papa sent money on PaisaPe. Daily status call also received.'],
    shield: ['Mummy\u2019s tiffin took the hit.'],
    traffic: ['The signal has not changed since you were born.'],
    win: ['The judges clapped. One of them was awake.']
  };
  const UPG = [
    { id: 'spring', n: 'Jugaad spring shoes', d: 'Jump once more in mid-air.' },
    { id: 'magnet', n: 'UPI magnet', d: 'Coins fly to you from further away.' },
    { id: 'tiffin', n: 'Mummy\u2019s shield tiffin', d: 'Absorbs one hit per level, per tiffin.' },
    { id: 'fd', n: 'Papa\u2019s broken FD', d: 'Start with one more month of runway.' },
    { id: 'pg', n: 'Shared PG room', d: 'The road crumbles 6% slower.' },
    { id: 'chai', n: 'Extra-strong chai', d: 'Chai dash lasts longer.' },
    { id: 'lawyer', n: 'MBA cousin', d: 'Investors take 20% less. Lighter backpack.' },
    { id: 'papa', n: 'Papa, one more time', d: 'One extra rescue when the runway ends.' }
  ];
  const ACH = [
    { id: 'first', n: 'Chai Pe Charcha', d: 'Reach the door for the first time.', test: r => r.stars > 0 },
    { id: 'whole', n: 'Bootstrapped Baba', d: 'Clear a month owning 100% of your company.', test: r => r.stars > 0 && r.equity >= 99.5 },
    { id: 'raise', n: 'Dhanda Pani', d: 'Grab two funding ropes in one month.', test: r => r.rounds >= 2 },
    { id: 'focus', n: 'Phone on Silent', d: 'Clear a month without a single hit or fall.', test: r => r.stars > 0 && !r.hits && !r.falls && !r.hikes },
    { id: 'streak', n: 'Hustle Culture Survivor', d: 'Squash 10 bugs in one run.', test: r => r.stomped >= 10 },
    { id: 'papa', n: 'Papa Ko Mat Batana', d: 'Clear a month after Papa rescued you.', test: r => r.stars > 0 && r.bailouts > 0 },
    { id: 'daily', n: 'Daily Standup', d: 'Finish a daily challenge.', test: (r, job) => job.mode === 'daily' },
    { id: 'long', n: 'Ramen Profitable', d: 'Survive 90 seconds in endless.', test: (r, job) => job.mode === 'endless' && r.time >= cfg().endless.badge },
    { id: 'sharma', n: 'Sharma Ji Ka Beta', d: 'Collect 20 stars.', test: (r, job, s, total) => total >= 20 },
    { id: 'unicorn', n: 'Unicorn (Audit Complete)', d: 'Three stars on demo day.', test: (r, job) => job.mode === 'level' && job.level === MONTHS.length - 1 && r.stars === 3 }
  ];

  const money = n => {
    const a = Math.abs(n), sign = n < 0 ? '-' : '';
    if (a >= 1e12) return sign + '\u20b9' + (a / 1e12).toFixed(2) + ' lakh crore';
    if (a >= 1e7) return sign + '\u20b9' + (a / 1e7).toFixed(a >= 1e9 ? 0 : 2) + ' crore';
    if (a >= 1e5) return sign + '\u20b9' + (a / 1e5).toFixed(1) + ' lakh';
    return sign + KV.inr(a);
  };
  const count = n => Math.round(n).toLocaleString('en-IN');
  const KEY = 'g:startup:save', VERSION = 2;
  const cfg = () => window.KV_CONFIG.startup;
  const sum = a => a.reduce((t, v) => t + v, 0);
  const today = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
  const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  let pending = null;   // what the shell's "next" button should start; lives only for this page visit

  // Saved progress. Anything missing, old or garbage falls back to a fresh value. Saves from the old card game keep their months,
  // stars and Jugaad; their bests and upgrades belonged to a different game and start again.
  function load() {
    const v = KV.store.get(KEY, null), o = v && typeof v === 'object' && !Array.isArray(v) ? v : {}, same = o.v === VERSION;
    const num = (x, max) => (typeof x === 'number' && isFinite(x) && x >= 0 ? Math.min(max, Math.floor(x)) : 0);
    const arr = (a, max) => MONTHS.map((_, i) => num(Array.isArray(a) ? a[i] : 0, max));
    const s = { v: VERSION, plays: num(o.plays, 1e9), runs: same ? num(o.runs, 1e9) : 0, lvl: num(o.lvl, MONTHS.length), stars: arr(o.stars, 3), best: arr(same ? o.best : 0, 1e15), jp: num(o.jp, 1e6), up: {}, ach: {}, endless: same ? num(o.endless, 1e18) : 0, daily: { date: 0, best: 0 }, vs: { won: [], lost: [], seen: 0 } };
    const up = same && o.up && typeof o.up === 'object' ? o.up : {}, ach = o.ach && typeof o.ach === 'object' ? o.ach : {};
    UPG.forEach(u => { s.up[u.id] = num(up[u.id], cfg().upgrades[u.id].cost.length); });
    ACH.forEach(a => { if (ach[a.id]) s.ach[a.id] = 1; });
    if (same && o.daily && typeof o.daily === 'object') s.daily = { date: num(o.daily.date, 99999999), best: num(o.daily.best, 1e15) };
    const vs = o.vs && typeof o.vs === 'object' ? o.vs : {};
    for (const k of ['won', 'lost']) s.vs[k] = [0, 1, 2].map(i => num(Array.isArray(vs[k]) ? vs[k][i] : 0, 1e6));
    s.vs.seen = num(vs.seen, 1e6);
    return s;
  }
  const nextCost = (s, u) => cfg().upgrades[u.id].cost[s.up[u.id]];
  const monthName = i => 'Month ' + (i + 1) + ', ' + MONTHS[i].n;

  // Fill in what a round needs to know about its job: track, thresholds, label, seed.
  function prepare(job) {
    const C = cfg(), M = C.months;
    if (job.mode === 'daily') { job.seed = today(); job.level = 2 + job.seed % (MONTHS.length - 2); }
    else if (job.mode === 'level') job.seed = 4201 + job.level * 97;   // a month is the same road every time, so it can be learnt
    job.T = job.mode === 'endless' ? C.endless.track : M[job.level];
    job.theme = job.mode === 'endless' ? MONTHS[3] : MONTHS[job.level];
    if (job.mode !== 'endless') job.stars = M[job.level].stars.map(t => (job.mode === 'daily' ? Math.round(t * C.daily.stars / 1e6) * 1e6 : t));
    job.tut = job.mode === 'level' && job.level === 0;
    job.label = job.mode === 'endless' ? 'Endless' : job.mode === 'daily' ? 'Daily' : 'Month ' + (job.level + 1);
    return job;
  }

  // ---- track builder: turns a month's recipe into platforms, coins and trouble. Pure data, seeded.
  function makeTrack(C, T, R, o) {
    const v = T.speed, S = t => t * v, len = S(T.seconds), F = C.fund, E = C.endless;
    const tr = { plats: [], items: [], things: [], zones: [], labels: [], x: 0, end: Infinity, len };
    const rnd = (a, b) => a + R() * (b - a), pick = a => a[Math.floor(R() * a.length)];
    const feats = Object.keys(T.feats), total = feats.reduce((t, k) => t + T.feats[k], 0);
    let cur = null, paid = 0, last = '', helis = 0, chais = 0, ropes = 0;
    const d = () => Math.min(1, tr.x / len);   // trouble gets denser along the track
    const ground = w => { if (cur && Math.abs(cur.x + cur.w - tr.x) < 0.5) cur.w += w; else { cur = { x: tr.x, w, y: 0, k: 'ground' }; tr.plats.push(cur); } tr.x += w; };
    // payments keep pace with the road: a group of n coins turns gold whenever fewer than T.pay per second have been laid so far
    const kind = n => { if (paid < T.pay * tr.x / v) { paid += n; return 'pay'; } return 'user'; };
    const line = (x0, n, y, k) => { k = k || kind(n); for (let i = 0; i < n; i++) tr.items.push({ t: k, x: x0 + i * 24, y }); };
    const arc = (x0, w, peak, k) => { const n = Math.max(3, Math.round(w / 26)); k = k || kind(n); for (let i = 0; i < n; i++) { const f = i / (n - 1); tr.items.push({ t: k, x: x0 + f * w, y: 18 + peak * 4 * f * (1 - f) }); } };
    const due = (list, n, every) => (o.endless ? tr.x >= S(every) * (n + 1) : list && n < list.length && tr.x >= list[n] * len);
    const B = {
      rest() {
        const w = S((rnd(0.55, 0.8) + (1 - d()) * 0.35) * (T.rest || 1));
        if (due(T.chai, chais, E.chaiEvery)) { chais++; tr.items.push({ t: 'chai', x: tr.x + w / 2, y: 58 }); }
        else if (R() < 0.8) line(tr.x + 14, Math.max(2, Math.floor((w - 30) / 24)), 14);
        ground(w);
      },
      gap(sec) {
        const w = S(sec || rnd(0.26, 0.32) + d() * rnd(0, 0.16)), t = pick(TROUBLES);
        tr.labels.push({ x: tr.x, w, s: t[0], fall: t[1] });
        arc(tr.x - S(0.1), w + S(0.2), w > S(0.4) ? 96 : 60);
        tr.x += w; cur = null; ground(S(0.25));
      },
      banner() {
        ground(S(0.2));
        const w = 40 + d() * 22;
        tr.things.push({ t: 'banner', x: tr.x, w, y: C.banner.y, h: C.banner.h, s: pick(PIVOTS) });
        line(tr.x - 4, 3, 9);
        ground(w + S(0.28));
      },
      bug() {
        ground(S(0.22));
        const n = 1 + (R() < d() * 0.7 ? 1 : 0) + (R() < d() * 0.35 ? 1 : 0), gapS = S(0.78), k = kind(n);
        for (let i = 0; i < n; i++) {
          tr.things.push({ t: 'bug', x: tr.x + i * gapS, y: 0, w: 22, h: 18, vx: R() < 0.5 ? -C.bug.speed : 0, hop: !!T.hop && R() < 0.5, ph: R() * 6.28, home: tr.x + i * gapS });
          tr.items.push({ t: k, x: tr.x + i * gapS + 6, y: 68 });
        }
        ground((n - 1) * gapS + S(0.32));
      },
      steps() {
        const x0 = tr.x, a = x0 + S(0.3), b = a + S(0.44) + S(0.2);
        tr.plats.push({ x: a, w: S(0.44), y: 56, k: 'high' }, { x: b, w: S(0.85), y: 108, k: 'high' });
        line(b + 14, Math.floor((S(0.85) - 20) / 24), 108 + 14, 'pay');
        line(a + S(0.5), 5, 14, 'user');
        ground(b + S(0.85) + S(0.15) - x0);
      },
      heli() {
        ground(S(0.9));
        const hx = tr.x + S(0.12), L = S(F.highSeconds), stop = hx + L;
        tr.things.push({ t: 'heli', x: hx, y0: F.ropeY[0], y1: F.ropeY[1], n: helis++, style: helis % 2 ? 'heli' : 'auto' });
        tr.plats.push({ x: hx - 26, w: L, y: F.highY, k: 'high', funded: true });
        line(hx + 40, Math.floor((L - 90) / 24), F.highY + 14, 'user');
        ground(S(0.6));
        const low = ['gap', 'banner'].concat(T.feats.bug ? ['bug'] : []);
        while (tr.x < stop - S(0.9)) { B[pick(low)](); B.rest(); }
        if (tr.x < stop + S(0.3)) ground(stop + S(0.3) - tr.x);
      },
      rope() {   // versus only: one money bag, room for everyone to jump for it
        ground(S(0.85));
        tr.things.push({ t: 'rope', x: tr.x, n: ropes++ });
        ground(S(0.75));
      },
      desk() {
        const x0 = tr.x, g1 = S(0.3), dw = S(0.4), n = 2 + (R() < d() * 0.6 ? 1 : 0), t = pick(TROUBLES), k = kind(n * 2);
        cur = null;
        for (let i = 0; i < n; i++) {
          tr.x += g1;
          const by = Math.round(rnd(2, 12));
          tr.plats.push({ x: tr.x, bx: tr.x, w: dw, y: by, by, k: 'desk', mv: R() < 0.5 ? { ax: 'y', amp: 12 + d() * 14, per: rnd(1.6, 2.4), ph: R() * 6.28 } : { ax: 'x', amp: S(0.05 + d() * 0.03), per: rnd(1.8, 2.6), ph: R() * 6.28 } });
          line(tr.x + dw / 2 - 12, 2, 60, k);
          tr.x += dw;
        }
        tr.x += g1;
        tr.labels.push({ x: x0, w: tr.x - x0, s: t[0], fall: t[1] });
        ground(S(0.3));
      },
      car() {
        const x0 = tr.x, n = 3 + Math.floor(d() * 2.4 + R() * 1.5), k = kind(n);
        cur = null; tr.x += S(0.26);
        for (let i = 0; i < n; i++) {
          const bus = R() < 0.2, w = S(bus ? 0.8 : rnd(0.42, 0.56)), y = bus ? 28 : Math.round(rnd(4, 16));
          tr.plats.push({ x: tr.x, bx: tr.x, w, y, by: y, k: 'car', style: bus ? 'bus' : pick(['car', 'auto', 'car']), col: pick(['#e8327c', '#35b37a', '#fff1cf', '#7fc8e8', '#ff8f7a']), mv: !bus && R() < d() * 0.5 ? { ax: 'x', amp: S(0.04), per: rnd(2, 3), ph: R() * 6.28 } : null });
          line(tr.x + w / 2 - (bus ? 36 : 12), bus ? 4 : 2, y + 14 + (i % 2 ? 40 : 0), i % 2 ? k : 'user');
          tr.x += w + S(rnd(0.26, 0.32) + d() * 0.06);
        }
        tr.zones.push({ t: 'traffic', x: x0, w: tr.x - x0 });
        tr.labels.push({ x: x0, w: tr.x - x0, s: 'SILK BOARD', fall: LINES.traffic[0], hide: true });
        ground(S(0.3));
      },
      ice() {
        ground(S(0.15));
        const w = S(rnd(0.9, 1.5));
        tr.zones.push({ t: 'ice', x: tr.x, w });
        line(tr.x + 20, Math.floor((w - 40) / 24), 14);
        if (d() > 0.25 && R() < 0.6) {
          if (T.feats.bug && R() < 0.5) tr.things.push({ t: 'bug', x: tr.x + w * 0.6, y: 0, w: 22, h: 18, vx: -C.bug.speed * 2.5, ph: 0, home: tr.x + w * 0.6 });
          else tr.things.push({ t: 'banner', x: tr.x + w * 0.55, w: 40, y: C.banner.y, h: C.banner.h, s: 'FUNDING PAUSED', icy: true });
        }
        ground(w + S(0.2));
        if (R() < 0.55) B.gap();
      },
      puddle() {
        ground(S(0.2));
        const w = S(rnd(0.3, 0.42));
        tr.zones.push({ t: 'puddle', x: tr.x, w });
        arc(tr.x - S(0.1), w + S(0.2), 60);
        ground(w + S(0.3));
      },
      balloon() {
        ground(S(0.25));
        const n = 1 + (R() < d() * 0.5 ? 1 : 0), gapS = S(0.9);
        for (let i = 0; i < n; i++) tr.things.push({ t: 'balloon', x: tr.x + i * gapS, per: rnd(1.5, 2.3), ph: R() * 6.28, s: pick(HIKES) });
        ground((n - 1) * gapS + S(0.35));
      },
      file() {
        ground(S(0.3));
        const n = 1 + (R() < d() * 0.6 ? 1 : 0) + (R() < d() * 0.3 ? 1 : 0), gapS = S(0.8);
        for (let i = 0; i < n; i++) tr.things.push({ t: 'file', x: tr.x + i * gapS, kind: R() < 0.5 ? 'box' : 'paper', y: C.file.from, st: 0, rot: R() * 6 });
        ground((n - 1) * gapS + S(0.35));
      }
    };
    const choose = () => { let r = R() * total; for (const k of feats) if ((r -= T.feats[k]) < 0) return k; return feats[0]; };
    tr.extend = limit => {
      while (tr.x < limit && tr.end === Infinity) {
        if (!o.endless && tr.x >= len - S(1.0)) { ground(S(2.6)); tr.end = tr.x - S(1.2); tr.things.push({ t: 'door', x: tr.end }); break; }
        if (due(T.helis, helis, E.heliEvery)) B.heli();
        else if (T.ropes && due(T.ropes, ropes)) B.rope();
        else { let f = choose(); if (f === last && feats.length > 1) f = choose(); last = f; B[f](); }
        B.rest();
      }
    };
    ground(S(1.7)); line(S(0.9), 5, 14, 'user');
    if (o.tut) { B.gap(0.27); B.rest(); B.gap(0.29); B.rest(); B.banner(); B.rest(); B.gap(0.3); B.rest(); B.banner(); B.rest(); B.gap(0.43); B.rest(); }
    tr.extend(o.endless ? S(12) : Infinity);
    return tr;
  }

  // ---- the world: one run, simulated with no DOM so it can be tested headless. y is height above the road (up is +).
  // Input arrives through pressJump / releaseJump / pressSlide / releaseSlide; what happened leaves through w.ev for the renderer.
  function makeWorld(C, job, R, up) {
    const T = job.T, P = C.phys, H = C.hype, F = C.fund, U = C.upgrades, E = C.endless, endless = job.mode === 'endless', hw = P.halfW;
    const tr = makeTrack(C, T, R, { tut: job.tut, endless });
    const S = t => t * T.speed, pick = a => a[Math.floor(Math.random() * a.length)];
    const oops = T.oops || 1, monthsLost = r => '-' + (r / C.runway.secPerMonth).toFixed(1) + ' months';   // oops: how much runway a mistake costs this month
    // users one blue coin is worth: the month's market shared over the coins on this road, so any daily road can earn its stars
    const coin = T.market ? T.market / Math.max(20, tr.items.filter(i => i.t === 'user' && i.y < F.highY).length) : T.coin || C.user.users;
    const w = {
      tr, time: 0, px: S(0.3), py: 0, vy: 0, ground: null, lastGround: null, coy: 0, buf: 0, holdT: 9, jumpHeld: false, pressT: 0, sinceJump: 9,
      slide: false, slideAge: 0, slideHeld: false, slideQ: false, fast: false, air: 0, zone: null,
      stumbleT: 0, invulnT: 0, dashT: 0, slipT: 0, liftT: 0, liftFrom: 0, liftPlat: null, stop: 0,
      runway: C.start.runway + U.fd.runway * up.fd, users: C.start.users, hype: C.start.hype, equity: C.start.equity, packs: 0, rounds: 0,
      burnMul: 1 - U.pg.burnCut * up.pg, burn: T.burn, speed: T.speed, shield: up.tiffin, bail: (endless ? 0 : C.bailout.times) + up.papa,
      freeze: null, tut: job.hints ? {} : null, ev: [], over: null, dying: false, dieT: 0, wonT: -1,
      st: { users: 0, userSeen: 0, pays: 0, paySeen: 0, stomped: 0, hits: 0, falls: 0, hikes: 0, stolen: 0, bailouts: 0, skipped: 0 },
      rv: T.rival ? { off: 320, loot: 0, wait: 0, t: 0, mode: 'ahead', y: 0 } : null
    };
    w.ground = tr.plats[0];
    const ev = (t, x, y, s) => { w.ev.push({ t, x: x == null ? w.px : x, y: y == null ? w.py + 30 : y, s }); };
    const addHype = n => { w.hype = KV.clamp(w.hype + n, 0, H.max); };
    const zoneAt = (x, t) => tr.zones.some(z => z.t === t && x >= z.x && x <= z.x + z.w);
    const height = () => (w.slide ? P.slideH : P.standH);
    const jumpV = () => P.jump * (1 - w.packs * F.backpack * (1 - U.lawyer.cut * up.lawyer));
    const underBanner = () => tr.things.some(b => b.t === 'banner' && !b.torn && w.px + hw > b.x && w.px - hw < b.x + b.w);
    const nextPlat = from => { let best = null; for (const p of tr.plats) if (p.k !== 'high' && p.x >= from - 1 && (!best || p.x < best.x)) best = p; return best; };
    w.worth = () => Math.round(w.users * C.valuation.perUser * (1 + w.hype / C.valuation.hypeDiv) * w.equity / 100);
    w.months = () => Math.max(0, w.runway) / C.runway.secPerMonth;

    function tryJump() {
      if (w.slipT > 0 || w.liftT > 0 || w.dying || w.over) return false;
      const grounded = !!w.ground || w.coy > 0;
      if (!grounded && w.air <= 0) return false;
      if (w.slide && underBanner()) return false;
      if (!grounded) w.air--;
      w.vy = jumpV() * (grounded && w.zone === 'puddle' && w.dashT <= 0 ? P.puddleJump : 1);
      if (w.ground) w.lastGround = w.ground;
      w.ground = null; w.coy = 0; w.buf = 0; w.holdT = 0; w.pressT = 0; w.sinceJump = 0; w.slide = false; w.fast = false; w.slideQ = false;
      if (w.tut) w.tut.jump = true;
      ev('jump', w.px, w.py);
      return true;
    }
    function startSlide() {
      if (w.dying || w.over || w.liftT > 0) return;
      if (w.tut) w.tut.slide = true;
      if (w.ground) { if (!w.slide) { w.slide = true; w.slideAge = 0; ev('slide', w.px, w.py); } }
      else { w.fast = true; w.slideQ = true; }
    }
    w.pressJump = () => {
      w.jumpHeld = true;
      if (w.freeze) { if (w.freeze === 'slide') return; w.freeze = null; }
      if (!tryJump()) w.buf = P.buffer;
    };
    w.releaseJump = () => { w.jumpHeld = false; };
    // A swipe begins as a tap, so the tap's hop is taken back if it has barely left the ground.
    w.pressSlide = swipe => {
      w.slideHeld = true;
      if (w.freeze) { if (w.freeze !== 'slide') return; w.freeze = null; }
      if (swipe && !w.ground && w.sinceJump < 0.2 && w.lastGround && w.py - w.lastGround.y < 40 && w.px <= w.lastGround.x + w.lastGround.w) { w.ground = w.lastGround; w.py = w.ground.y; w.vy = 0; }
      w.buf = 0; startSlide();
    };
    w.releaseSlide = () => { w.slideHeld = false; };

    function land(p) {
      w.py = p.y; w.vy = 0; w.ground = p; w.air = up.spring; w.fast = false;
      ev('land', w.px, w.py);
      if (p.k === 'ground' && zoneAt(w.px, 'ice') && w.dashT <= 0) { w.slipT = P.iceSlip; ev('slip'); }
      if (w.slideQ && w.slideHeld) { w.slide = true; w.slideAge = 0; }
      w.slideQ = false;
      if (w.buf > 0 && w.slipT <= 0) tryJump();
    }
    function hurt(kind, line) {
      if (w.invulnT > 0) return;
      if (w.shield > 0) { w.shield--; w.invulnT = C.hit.invuln; ev('shield', null, null, pick(LINES.shield)); return; }
      const cost = (C.hit.runway + (kind === 'file' ? C.file.runway : 0)) * oops;
      w.stumbleT = C.hit.stumble; w.invulnT = C.hit.invuln; w.st.hits++; w.runway -= cost;
      const lose = w.users * C.hit.usersLose; w.users -= lose; addHype(H.hit);
      ev('hit', null, null, line); ev('lose', null, null, monthsLost(cost));
    }
    function fell() {
      const lab = tr.labels.find(l => w.px >= l.x - 20 && w.px <= l.x + l.w + 20);
      w.st.falls++; w.runway -= C.fall.runway * oops; addHype(H.fall);
      const lose = w.users * C.fall.usersLose; w.users -= lose;
      ev('fall', w.px, 0, lab ? lab.fall : ''); ev('lose', w.px, 30, monthsLost(C.fall.runway * oops));
      const p = nextPlat(w.px - hw - 2) || tr.plats[tr.plats.length - 1];
      w.px = p.x + Math.min(22, p.w / 2); w.py = p.y + 70; w.vy = 0; w.ground = null; w.coy = 0; w.slide = false; w.fast = false; w.slideQ = false; w.air = 0;
      w.invulnT = C.fall.invuln; w.stumbleT = 0; w.stop = C.fall.stop;
    }
    function fund(h) {
      const pct = F.equity[Math.min(w.rounds, F.equity.length - 1)] * (1 - U.lawyer.cut * up.lawyer);
      h.used = true; w.equity *= 1 - pct / 100; w.runway = Math.min(C.runway.max, w.runway + F.runway);
      w.packs = Math.min(F.maxPacks, w.packs + 1); addHype(H.fund);
      w.liftT = F.lift; w.liftFrom = w.py; w.liftPlat = tr.plats.find(p => p.funded && h.x >= p.x && h.x <= p.x + p.w);
      w.ground = null; w.vy = 0; w.slide = false; w.invulnT = Math.max(w.invulnT, 1);
      ev('fund', h.x, w.py + 40, F.names[Math.min(w.rounds, F.names.length - 1)] + ': -' + Math.round(pct) + '% equity');
      ev('toast', 0, 0, pick(LINES.fund));
      w.rounds++;
    }

    function collect(dt) {
      const cy = w.py + height() / 2, mag = w.dashT > 0 ? C.chai.magnet : up.magnet ? U.magnet.radius[up.magnet - 1] : 0, rv = w.rv;
      for (const it of tr.items) {
        if (it.got) continue;
        const dx = it.x - w.px;
        if (dx > 260) continue;
        if (dx < -50) { it.got = 2; continue; }
        if (!it.seen && dx < 0) { it.seen = true; if (it.t === 'user') w.st.userSeen++; else if (it.t === 'pay') w.st.paySeen++; }
        const dy = it.y - cy, dist = Math.hypot(dx, dy);
        if (mag && dist < mag && dist > 1) { const m = Math.min(dist, 560 * dt); it.x -= dx / dist * m; it.y -= dy / dist * m; }
        if (Math.abs(dx) < P.pickup && Math.abs(dy) < P.pickup + (w.slide ? 0 : 6)) {
          it.got = 1;
          if (!it.seen) { it.seen = true; if (it.t === 'user') w.st.userSeen++; else if (it.t === 'pay') w.st.paySeen++; }
          if (it.t === 'user') { const n = coin * (1 + w.hype / H.max * H.userBoost); w.users += n; w.st.users++; addHype(H.coin); ev('user', it.x, it.y, '+' + Math.round(n)); }
          else if (it.t === 'pay') { w.runway = Math.min(C.runway.max, w.runway + C.pay.runway); w.st.pays++; ev('pay', it.x, it.y); }
          else { w.dashT = C.chai.seconds + U.chai.seconds * up.chai; w.stumbleT = 0; w.slipT = 0; addHype(H.chai); ev('chai', it.x, it.y, pick(LINES.chai)); }
        } else if (rv && rv.wait <= 0 && rv.off > 30 && it.t === 'user' && it.y < 30 && Math.abs(it.x - (w.px + rv.off)) < 12) {
          it.got = 3; rv.loot += coin; w.st.stolen++; ev('steal', it.x, it.y);
        }
      }
    }

    function things(dt, prevY) {
      const top = w.py + height(), dash = w.dashT > 0, hit = (x0, x1, y0, y1) => w.px + hw > x0 && w.px - hw < x1 && top > y0 && w.py < y1;
      for (const b of tr.things) {
        if (b.dead) continue;
        const dx = b.x - w.px;
        if (dx > 420 || dx < -200) continue;
        if (b.t === 'bug') {
          if (b.vx && Math.abs(b.x + b.vx * dt - b.home) < 40) b.x += b.vx * dt;
          b.y = b.hop ? Math.max(0, Math.sin(w.time * 5 + b.ph)) * C.bug.hop : 0;
          if (!hit(b.x - 11, b.x + 11, b.y, b.y + b.h)) continue;
          if (dash || (w.vy < 0 && prevY >= b.y + b.h * 0.45)) {
            b.dead = true; w.st.stomped++; w.users += coin * C.bug.coins; addHype(H.stomp);
            if (!dash) { w.vy = P.bounce; w.holdT = 0; w.air = up.spring; w.fast = false; w.slideQ = false; }
            ev('stomp', b.x, b.y + 10, '+' + Math.round(coin * C.bug.coins)); if (w.st.stomped % 4 === 1) ev('toast', 0, 0, pick(LINES.stomp));
          } else if (w.invulnT <= 0) { b.dead = true; hurt('bug', pick(LINES.bug)); }
        } else if (b.t === 'banner') {
          if (b.torn || !hit(b.x, b.x + b.w, b.y, b.y + b.h)) continue;
          if (dash) { b.torn = true; ev('smash', b.x, 50); } else if (w.invulnT <= 0) { b.torn = true; hurt('banner', pick(LINES.banner)); }
        } else if (b.t === 'balloon') {
          const L = C.balloon, cy = L.lo + (L.hi - L.lo) * (0.5 + 0.5 * Math.sin(w.time * 6.283 / b.per + b.ph));
          b.y = cy;
          const nx = KV.clamp(b.x, w.px - hw, w.px + hw), ny = KV.clamp(cy, w.py, top);
          if (Math.hypot(b.x - nx, cy - ny) > L.r) continue;
          b.dead = true;
          if (dash || w.invulnT > 0) ev('smash', b.x, cy);
          else if (w.shield > 0) { w.shield--; ev('shield', b.x, cy, pick(LINES.shield)); }
          else { w.burnMul += L.burn; w.st.hikes++; ev('hike', b.x, cy, 'Burn +' + Math.round(L.burn * 100) + '%'); ev('toast', 0, 0, pick(LINES.hike)); }
        } else if (b.t === 'file') {
          const L = C.file;
          if (!b.st && dx < w.speed * L.lead) {
            const ta = Math.max(0.3, dx / w.speed);
            b.st = 1; b.vy = b.kind === 'box' ? L.from / (ta * L.boxBy) : (L.from - L.paperY - 8) / Math.max(0.2, ta - 0.3);
          }
          if (b.st === 1) {
            b.y -= b.vy * dt;
            if (b.kind === 'box' && b.y <= 0) { b.y = 0; b.st = 2; ev('thud', b.x, 0); }
            if (b.kind === 'paper' && b.y <= L.paperY + 8) { b.st = 2; }
          } else if (b.st === 2 && b.kind === 'paper') { b.y -= L.paperDrift * dt; if (b.y <= 0) { b.dead = true; continue; } }
          const bw = b.kind === 'box' ? 12 : 13, bh = b.kind === 'box' ? 20 : 12;
          if (!b.st || !hit(b.x - bw, b.x + bw, b.y, b.y + bh)) continue;
          if (dash) { b.dead = true; ev('smash', b.x, b.y); }
          else if (w.invulnT <= 0) { b.dead = true; hurt('file', pick(LINES.file)); }
        } else if (b.t === 'heli') {
          // a held long jump is the handshake: a quick tap brushes past the rope, running under it says no
          if (!b.used && !b.gone && w.liftT <= 0 && !w.ground && hit(b.x - F.reach, b.x + F.reach, b.y0, b.y1)) { if (w.pressT >= F.holdFor) fund(b); else if (!w.jumpHeld && !b.brushed) { b.brushed = true; ev('brush', b.x, b.y0); } }
          else if (!b.used && !b.gone && dx < -40) { b.gone = true; w.st.skipped++; ev('skip', b.x, 120, 'Bootstrapped'); if (w.st.skipped === 1) ev('toast', 0, 0, pick(LINES.skip)); }
        } else if (b.t === 'door' && w.px >= b.x && w.wonT < 0) { w.wonT = 0; ev('win', b.x, 60); }
      }
    }

    function rival(dt, prevY) {
      const rv = w.rv, V = C.rival;
      if (rv.wait > 0) { if ((rv.wait -= dt) <= 0) { rv.off = 330; rv.mode = 'ahead'; rv.t = 0; } return; }
      rv.t += dt;
      if (rv.mode === 'ahead') { rv.off += (V.ahead + Math.sin(w.time * 1.3) * 30 - rv.off) * Math.min(1, dt * 2.5); if (rv.t > V.aheadSeconds) rv.mode = 'drift'; }
      else if (rv.mode === 'drift') { rv.off -= V.drift * dt; if (rv.off < -60) { rv.mode = 'ahead'; rv.t = 0; } }
      const x = w.px + rv.off;
      let g = null; for (const p of tr.plats) if (p.k !== 'high' && x >= p.x - 4 && x <= p.x + p.w + 4) g = p;
      rv.y = g ? g.y : 26;
      if (Math.abs(rv.off) < 15 && w.py < rv.y + 40 && w.py + height() > rv.y) {
        if (w.dashT > 0 || (w.vy < 0 && prevY >= rv.y + 20)) {
          const back = rv.loot + coin * V.bonusCoins; w.users += back; rv.loot = 0; rv.wait = V.away; addHype(H.stomp);
          if (w.dashT <= 0) { w.vy = P.bounce; w.holdT = 0; w.air = up.spring; }
          ev('rstomp', x, rv.y + 30, '+' + count(back) + ' users back'); ev('toast', 0, 0, pick(LINES.rstomp));
        } else if (w.invulnT <= 0) {
          const lose = w.users * V.steal; w.users -= lose; rv.loot += lose; rv.mode = 'ahead'; rv.t = 0; rv.off = 40; w.invulnT = 0.8;
          ev('rsteal', x, rv.y + 40, '-' + count(lose) + ' users'); ev('toast', 0, 0, pick(LINES.steal));
        }
      }
    }

    // First-run teaching: the world waits at the first gap and the first banner until the player does the thing.
    function teach() {
      const t = w.tut, g = w.ground;
      if (g && !w.slide && !(t.jump && t.hold)) {
        const de = g.x + g.w - w.px;
        if (de < 24 && de > 0) {
          const n = nextPlat(g.x + g.w), gw = n ? n.x - (g.x + g.w) : 0;
          if (gw > 12 && !t.jump) { t.jump = true; w.freeze = 'jump'; }
          else if (gw >= S(0.4) && !t.hold) { t.hold = true; w.freeze = 'hold'; }
        }
      }
      if (!t.slide && !w.slide && tr.things.some(b => b.t === 'banner' && !b.torn && b.x - w.px > 0 && b.x - w.px < 36 && w.py < b.y)) { t.slide = true; w.freeze = 'slide'; }
    }

    w.step = dt => {
      if (w.over || w.freeze) return;
      if (w.stop > 0) { w.stop -= dt; return; }
      if (w.dying) { w.dieT += dt; w.vy -= P.gravity * dt; w.py += w.vy * dt; if (w.dieT > 1.1) w.over = { shutdown: true }; return; }
      if (w.wonT >= 0) { w.wonT += dt; w.px += w.speed * dt; if (w.ground) w.py = w.ground.y; if (w.wonT > 0.7) w.over = { shutdown: false }; return; }
      w.time += dt; w.sinceJump += dt;
      for (const p of tr.plats) if (p.mv) { const s = Math.sin(w.time * 6.283 / p.mv.per + p.mv.ph) * p.mv.amp; if (p.mv.ax === 'x') p.x = p.bx + s; else p.y = p.by + s; }

      w.burn = T.burn * w.burnMul * (1 + (T.creep || 0) * w.time) * (endless ? 1 + E.growth * w.time : 1);
      w.runway -= w.burn * dt;
      addHype(-H.decay * dt);
      for (const k of ['stumbleT', 'invulnT', 'dashT', 'slipT', 'coy', 'buf']) if (w[k] > 0) w[k] -= dt;

      const g0 = w.ground, onRoad = g0 && g0.k === 'ground';
      w.zone = onRoad ? (zoneAt(w.px, 'puddle') ? 'puddle' : zoneAt(w.px, 'ice') ? 'ice' : null) : null;
      let sp = T.speed * (1 + w.hype / H.max * H.tailwind);
      if (endless) sp *= Math.min(E.speedMax, 1 + E.speedUp * w.time);
      if (w.dashT > 0) sp *= C.chai.speed; else if (w.zone === 'puddle') sp *= P.puddleSlow;
      if (w.zone === 'ice') sp *= P.iceFast;
      if (w.stumbleT > 0) sp *= C.hit.slow;
      w.speed = sp;
      if (w.zone === 'puddle' && !w.wet) ev('splash', w.px, 0);
      w.wet = w.zone === 'puddle';

      const prevX = w.px, prevY = w.py;
      w.px += sp * dt;
      if (w.liftT > 0) {
        w.liftT -= dt;
        const f = 1 - Math.max(0, w.liftT) / F.lift, top = (w.liftPlat ? w.liftPlat.y : F.highY);
        w.py = w.liftFrom + (top + 6 - w.liftFrom) * f * (2 - f);
        if (w.liftT <= 0) { w.vy = 0; if (w.liftPlat) land(w.liftPlat); }
      } else if (w.ground) {
        const g = w.ground;
        w.py = g.y;
        if (w.px - 5 > g.x + g.w || w.px + 5 < g.x) { w.lastGround = g; w.ground = null; w.coy = P.coyote; w.vy = 0; w.air = up.spring; }
        if (w.slide) { w.slideAge += dt; if (!w.ground || ((w.slideAge >= P.slideMax || (w.slideAge >= P.slideMin && !w.slideHeld)) && !underBanner())) w.slide = false; }
      } else {
        const rising = w.vy > 0;
        if (w.jumpHeld) w.pressT += dt;
        if (rising && w.jumpHeld && w.holdT < P.holdMax) { w.holdT += dt; if (w.tut && w.holdT > 0.2) w.tut.hold = true; }
        const grav = P.gravity * (rising && w.jumpHeld && w.holdT < P.holdMax ? P.holdGravity : 1) * (w.fast ? P.fastFall : 1);
        if (w.fast && w.vy > 0) w.vy = 0;
        w.vy -= grav * dt;
        let ny = w.py + w.vy * dt;
        for (const p of tr.plats) {
          if (w.px + 5 < p.x || w.px - 5 > p.x + p.w) {
            // the wall of the next piece of road: a near miss is pulled up, anything lower is blocked and falls
            if (p.k !== 'high' && prevX + hw <= p.x && w.px + hw > p.x && ny < p.y) { if (p.y - ny <= (w.dashT > 0 ? C.chai.ledge : P.ledge)) { land(p); ny = p.y; break; } else w.px = p.x - hw; }
            continue;
          }
          if (w.vy <= 0 && w.py >= p.y - 6 && ny <= p.y) { land(p); ny = p.y; break; }
        }
        if (!w.ground && w.dashT > 0 && w.vy <= 0 && ny <= 0) { ny = 0; w.vy = 0; w.hover = true; w.coy = P.coyote; w.fast = false; } else if (w.vy > 0) w.hover = false;
        w.py = ny;
        if (w.py < P.fellAt) fell();
      }

      // the chai dash carries you across gaps, and never runs out in the middle of one
      if (w.hover) { if (w.ground || w.liftT > 0) w.hover = false; else if (w.dashT < 0.05) w.dashT = 0.05; }

      collect(dt);
      things(dt, prevY);
      if (w.rv) rival(dt, prevY);
      if (w.tut && w.wonT < 0) teach();

      if (w.runway <= 0 && w.wonT < 0) {
        if (w.bail > 0) { w.bail--; w.st.bailouts++; w.runway = C.bailout.runway; addHype(C.bailout.hype); ev('papa', null, null, 'Papa to the rescue'); ev('toast', 0, 0, LINES.papa[0]); }
        else { w.dying = true; w.vy = 260; w.ground = null; ev('dead'); }
      }
      if (endless && tr.x < w.px + 900) tr.extend(w.px + 1800);
      if ((w.prune = (w.prune || 0) + dt) > 3) {
        w.prune = 0; const cut = w.px - 420;
        tr.plats = tr.plats.filter(p => p.x + p.w > cut || p === w.ground); tr.items = tr.items.filter(i => i.x > cut && !i.got);
        tr.things = tr.things.filter(b => b.x > cut && !b.dead); tr.zones = tr.zones.filter(z => z.x + z.w > cut); tr.labels = tr.labels.filter(l => l.x + l.w > cut);
      }
    };
    return w;
  }

  // Bank a finished round: stars, Jugaad, achievements, and what the shell's main button does next.
  function settle(job, r) {
    const s = load(), J = cfg().jugaad, th = job.stars, last = MONTHS.length - 1;
    const out = { stats: [], stars: r.stars == null ? undefined : r.stars };
    let earn = J.play;
    s.plays++; s.runs++;
    if (job.mode === 'level') {
      const gained = Math.max(0, r.stars - s.stars[job.level]);
      s.stars[job.level] += gained; s.best[job.level] = Math.max(s.best[job.level], r.score);
      if (r.stars > 0) s.lvl = Math.max(s.lvl, job.level + 1);
      earn += r.stars * J.star + gained * J.newStar;
      out.sub = monthName(job.level);
    } else if (job.mode === 'daily') {
      if (s.daily.date !== job.seed) s.daily = { date: job.seed, best: 0 };
      if (!s.daily.best) earn += J.daily;
      s.daily.best = Math.max(s.daily.best, r.score);
      earn += r.stars * J.star;
      out.sub = 'Daily challenge ' + String(job.seed).replace(/(\d{4})(\d\d)(\d\d)/, '$3/$2') + ' \u00b7 ' + MONTHS[job.level].n;
    } else {
      s.endless = Math.max(s.endless, r.score);
      earn += Math.floor(r.time / J.endlessEvery);
      out.sub = 'Endless \u00b7 survived ' + Math.floor(r.time) + 's';
    }
    s.jp += earn;
    const total = sum(s.stars), fresh = ACH.filter(a => !s.ach[a.id] && a.test(r, job, s, total));
    fresh.forEach(a => { s.ach[a.id] = 1; });
    KV.store.set(KEY, s);

    if (job.mode === 'endless') out.note = 'The edge caught you after ' + Math.floor(r.time) + ' seconds. It always does. Your best: ' + money(s.endless) + '.';
    else if (r.shutdown) out.note = 'The runway ended ' + r.pct + '% of the way to the door. A bigger company bought the beanbags.';
    else if (r.stars < 3) out.note = money(th[r.stars] - r.score) + ' short of ' + (r.stars + 1) + ' stars. Grab more users, keep the hype up, give away less.';
    else out.note = 'Three stars. ' + LINES.win[0];
    if (th) out.stats.push(['Stars at', th.map(t => (t ? money(t) : 'the door')).join(' / ')]);
    out.stats.push(['Jugaad earned', '+' + earn + ' (you have ' + s.jp + ')']);
    const open = UPG.filter(u => nextCost(s, u) != null).sort((a, b) => nextCost(s, a) - nextCost(s, b))[0];
    const canBuy = open && nextCost(s, open) <= s.jp;
    if (open) out.stats.push(['Next upgrade', canBuy ? open.n + ': you can afford it' : (nextCost(s, open) - s.jp) + ' more Jugaad for ' + open.n]);
    fresh.forEach(a => out.stats.push(['Achievement', a.n]));

    if (job.mode === 'level' && r.stars > 0 && job.level < last) { pending = { mode: 'level', level: job.level + 1, brief: true }; out.nextLabel = 'Next: ' + monthName(job.level + 1); }
    else if (job.mode === 'level' && r.stars > 0) { pending = { menu: true }; out.nextLabel = 'Campaign done: endless, daily and shop'; }
    else if (job.mode === 'level') { pending = { mode: 'level', level: job.level, brief: canBuy }; out.nextLabel = canBuy ? 'Upgrade, then retry Month ' + (job.level + 1) : 'Retry Month ' + (job.level + 1); }
    else { pending = { mode: job.mode }; out.nextLabel = job.mode === 'daily' ? 'Retry today\u2019s challenge' : 'Go again'; }
    return out;
  }

  const starRow = n => '<span class="startup-stars">' + [0, 1, 2].map(i => '<i' + (i < n ? ' class="startup-on"' : '') + '>\u2605</i>').join('') + '</span>';
  function button(cls, html, fn, off) {
    const b = KV.el('button', cls, html);
    b.type = 'button'; b.disabled = !!off; b.addEventListener('click', fn);
    return b;
  }

  // ---- between-level briefing: the goal and the month's new trouble, one tap to start
  function brief(stage, api, job, go) {
    const s = load(), th = cfg().months[job.level].stars, m = MONTHS[job.level];
    const root = KV.el('div', 'startup-root startup-brief');
    const afford = UPG.filter(u => nextCost(s, u) != null && nextCost(s, u) <= s.jp).length;
    root.append(
      KV.el('p', 'startup-kicker', 'Month ' + (job.level + 1) + ' of ' + MONTHS.length), KV.el('h4', '', m.n),
      KV.el('p', 'startup-twist', m.twist),
      KV.el('p', 'startup-goals', th.map((t, i) => starRow(i + 1) + '<b>' + (t ? money(t) : 'Reach the door') + '</b>').join('') + '<small>More stars for what your shares are worth at the door.' + (s.best[job.level] ? ' Your best: ' + money(s.best[job.level]) + '.' : '') + '</small>'),
      button('btn startup-wide', 'Run', () => go(Object.assign({}, job, { brief: false }))),
      button('btn alt startup-wide', 'Menu and shop<small>' + s.jp + ' Jugaad' + (afford ? ' \u00b7 you can afford an upgrade' : '') + '</small>', () => go({ menu: true }))
    );
    stage.appendChild(root);
    api.hud([['Jugaad', s.jp], ['Stars', sum(s.stars) + ' / ' + MONTHS.length * 3], ['Month', (job.level + 1) + ' / ' + MONTHS.length]]);
    const keys = KV.keys(k => { if (k === 'enter' || k === ' ' || k === '1') go(Object.assign({}, job, { brief: false })); else if (k === '2' || k === 'm') go({ menu: true }); });
    return { destroy() { keys.dispose(); root.remove(); } };
  }

  // ---- menu: continue, month select, daily, endless, shop, achievements
  function menu(stage, api, go) {
    const s = load(), n = MONTHS.length, cur = Math.min(s.lvl, n - 1), E = cfg().endless;
    const root = KV.el('div', 'startup-root startup-menu');
    api.hud([['Jugaad', s.jp], ['Stars', sum(s.stars) + ' / ' + n * 3], ['Months', s.lvl + ' / ' + n]]);
    root.append(button('btn startup-wide', (s.lvl >= n ? 'Replay: ' : 'Continue: ') + monthName(cur), () => go({ mode: 'level', level: cur, brief: true })));
    const grid = KV.el('div', 'startup-months');
    MONTHS.forEach((m, i) => {
      const b = button('startup-lv', '<b>' + (i + 1) + '</b>' + starRow(s.stars[i]), () => go({ mode: 'level', level: i, brief: true }), i > s.lvl);
      b.setAttribute('aria-label', monthName(i) + ', ' + s.stars[i] + ' of 3 stars' + (i > s.lvl ? ', locked' : '')); grid.appendChild(b);
    });
    const locked = s.lvl < E.unlockAt, dailyBest = s.daily.date === today() && s.daily.best;
    const modes = KV.el('div', 'startup-modes');
    modes.append(
      button('btn alt', 'Daily challenge<small>' + (dailyBest ? 'Today\u2019s best ' + money(dailyBest) : 'Same road for everyone today') + '</small>', () => go({ mode: 'daily' }), s.lvl < 2),
      button('btn alt', 'Endless<small>' + (locked ? 'Clear Month ' + E.unlockAt + ' to unlock' : s.endless ? 'Best ' + money(s.endless) : 'No door. Run till the edge wins') + '</small>', () => go({ mode: 'endless' }), locked)
    );
    const vsBtn = button('btn alt startup-wide', 'Versus<small>Rival founders on the same road, or a friend on this phone</small>', () => go({ view: 'versus' }));
    const shop = KV.el('div', 'startup-shop');
    UPG.forEach(u => {
      const c = nextCost(s, u), max = cfg().upgrades[u.id].cost.length;
      shop.appendChild(button('startup-up', '<b>' + u.n + '</b><small>' + u.d + '</small><em>' + (c == null ? 'Maxed' : (max > 1 ? 'Lv ' + s.up[u.id] + '/' + max + ' \u00b7 ' : '') + c + ' Jugaad') + '</em>', () => {
        const t = load(); if (nextCost(t, u) == null || nextCost(t, u) > t.jp) return;
        t.jp -= nextCost(t, u); t.up[u.id]++; KV.store.set(KEY, t); KV.sfx('coin'); go({ menu: true });
      }, c == null || c > s.jp));
    });
    const got = ACH.filter(a => s.ach[a.id]).length;
    const ach = KV.el('details', 'startup-ach', '<summary>Achievements ' + got + ' / ' + ACH.length + '</summary><ul>' + ACH.map(a => '<li' + (s.ach[a.id] ? ' class="startup-on"' : '') + '><b>' + a.n + '</b> ' + a.d + '</li>').join('') + '</ul>');
    root.append(grid, modes, vsBtn, KV.el('h5', '', 'Spend Jugaad <span>' + s.jp + ' in hand, earned every run</span>'), shop, ach);
    stage.appendChild(root);
    return { destroy() { root.remove(); } };
  }

  // ---- shared drawing: the skyline, the road and everything on it. Used by the campaign run and by versus. at(cam) sets the camera first.
  function painter(g, C, o) {
    const { W, theme, calm } = o, D = KV.draw, GY = C.view.groundY, DY = C.view.dashY;
    let cam = 0;
    const sx = x => x - cam, sy = y => GY - y;
    const hash = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

    function runner(x, y, o) {
      // o: phase (run cycle), pose, shirt, packs, tag, blink
      g.save(); g.translate(x, y);
      if (o.squash) g.scale(1 + o.squash * 0.25, 1 - o.squash * 0.25);
      if (o.tilt) g.rotate(o.tilt);
      g.lineCap = 'round';
      const ink = '#06222a';
      if (o.pose === 'slide') {
        g.strokeStyle = ink; g.lineWidth = 5; g.beginPath(); g.moveTo(-6, -7); g.lineTo(-22, -4); g.moveTo(-6, -9); g.lineTo(-20, -12); g.stroke();
        D.rr(g, -12, -16, 26, 13, 6, o.shirt);
        if (o.packs) D.rr(g, -12, -22 - o.packs * 2, 12 + o.packs * 2, 7 + o.packs * 2, 3, '#e8327c');
        g.fillStyle = '#c98a5a'; g.beginPath(); g.arc(17, -12, 6.5, 0, 7); g.fill();
        g.fillStyle = ink; g.beginPath(); g.arc(17, -13.5, 6.5, Math.PI * 0.95, Math.PI * 1.9); g.fill();
      } else {
        const a = o.pose === 'run' ? Math.sin(o.phase) : o.pose === 'jump' ? 0.9 : o.pose === 'fall' ? -0.5 : 0.3, b = o.pose === 'run' ? -a : o.pose === 'jump' ? -0.2 : 0.8;
        g.strokeStyle = ink; g.lineWidth = 5;
        g.beginPath(); g.moveTo(0, -16); g.lineTo(a * 10, -8 + Math.abs(a) * -1); g.lineTo(a * 12 - 3, 0 - Math.max(0, -a) * 7); g.stroke();
        g.beginPath(); g.moveTo(0, -16); g.lineTo(b * 10, -8); g.lineTo(b * 12 - 3, 0 - Math.max(0, -b) * 7); g.stroke();
        if (o.packs) { const s = 9 + o.packs * 4; D.rr(g, -8 - s * 0.7, -36, s * 0.8, s + 4, 3, '#e8327c', ink); }
        D.rr(g, -7, -36, 14, 21, 5, o.shirt);
        g.strokeStyle = o.shirt; g.lineWidth = 4; g.beginPath(); g.moveTo(1, -31); g.lineTo(1 - b * 9, -23); g.stroke();
        g.fillStyle = '#c98a5a'; g.beginPath(); g.arc(2, -42, 6.5, 0, 7); g.fill();
        g.fillStyle = ink; g.beginPath(); g.arc(2, -43.5, 6.5, Math.PI * 0.95, Math.PI * 1.95); g.fill();
        if (o.tag) D.text(g, o.tag, 0, -25, 9, ink, 'center', 800);
      }
      g.restore();
    }

    function skyline() {
      const gr = g.createLinearGradient(0, 0, 0, GY); gr.addColorStop(0, theme.sky[0]); gr.addColorStop(1, theme.sky[1]);
      g.fillStyle = gr; g.fillRect(0, 0, W, GY + 4);
      if (theme.night) { g.fillStyle = 'rgba(255,241,207,.7)'; for (let i = 0; i < 26; i++) g.fillRect(hash(i) * W, 44 + hash(i + 50) * 170, 1.5, 1.5); }
      else { g.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 3; i++) { const cx = ((i * 170 - cam * 0.05) % (W + 120) + W + 120) % (W + 120) - 60; D.rr(g, cx, 70 + i * 34, 56, 14, 7, 'rgba(255,255,255,.55)'); D.rr(g, cx + 12, 62 + i * 34, 30, 14, 7, 'rgba(255,255,255,.55)'); } }
      g.fillStyle = theme.night ? 'rgba(255,241,207,.85)' : 'rgba(255,255,255,.6)'; g.beginPath(); g.arc(292, 96, theme.night ? 18 : 26, 0, 7); g.fill();
      // far skyline
      const f0 = Math.floor(cam * 0.15 / 46) - 1;
      for (let i = f0; i < f0 + Math.ceil(W / 46) + 2; i++) {
        const x = i * 46 - cam * 0.15, h = 90 + hash(i) * 190;
        g.fillStyle = theme.far; g.fillRect(x, GY - h, 40, h);
        g.fillStyle = theme.night ? 'rgba(245,183,0,.5)' : 'rgba(255,255,255,.22)';
        for (let r = 0; r < h / 16 - 1; r++) for (let c = 0; c < 3; c++) if (hash(i * 31 + r * 7 + c) > 0.45) g.fillRect(x + 6 + c * 11, GY - h + 8 + r * 16, 6, 8);
      }
      // near layer: metro pillars and billboards carrying the old pitch-deck jokes
      const n0 = Math.floor(cam * 0.45 / 260) - 1;
      for (let i = n0; i < n0 + Math.ceil(W / 260) + 2; i++) {
        const x = i * 260 - cam * 0.45;
        g.fillStyle = theme.near; g.fillRect(x + 150, GY - 128, 16, 128); g.fillRect(x + 20, GY - 140, 276, 12);
        const s = SIGNS[((i % SIGNS.length) + SIGNS.length) % SIGNS.length], words = s.split(' '), half = Math.ceil(words.length / 2);
        g.fillStyle = theme.near; g.fillRect(x + 44, GY - 90, 5, 90); g.fillRect(x + 104, GY - 90, 5, 90);
        D.rr(g, x + 14, GY - 118, 124, 44, 4, '#fff1cf', '#06222a');
        D.text(g, words.slice(0, half).join(' '), x + 76, GY - 103, 10.5, '#06222a', 'center', 800);
        D.text(g, words.slice(half).join(' '), x + 76, GY - 89, 10.5, '#06222a', 'center', 800);
      }
    }

    function platform(p, ex) {
      const x0 = sx(p.x), y = sy(p.y), ink = '#06222a';
      if (p.k === 'ground') {
        const a = Math.max(p.x, ex), x = sx(a), ww = p.x + p.w - a;
        if (ww <= 0 || x > W || x + ww < 0) return;
        g.fillStyle = theme.soil; g.fillRect(x, y + 10, ww, DY - y - 10);
        g.fillStyle = 'rgba(0,0,0,.16)'; for (let r = 0; r < 4; r++) g.fillRect(x, y + 28 + r * 18, ww, 3);
        g.fillStyle = '#26363d'; g.fillRect(x, y, ww, 12);
        g.fillStyle = '#fff1cf'; g.fillRect(x, y, ww, 2.5);
        g.fillStyle = 'rgba(255,241,207,.75)';   // runway centre-line dashes
        for (let d = Math.ceil(a / 44) * 44; d < p.x + p.w - 16; d += 44) g.fillRect(sx(d), y + 5.5, 18, 2.5);
        if (a === p.x) { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x, y + 12, 4, DY - y - 12); }
        return;
      }
      if (p.x + p.w < ex || x0 > W || x0 + p.w < 0) return;
      if (p.k === 'high') {
        g.fillStyle = p.funded ? '#f5b700' : '#c9a36b'; g.fillRect(x0, y, p.w, 7); g.fillStyle = ink; g.fillRect(x0, y + 7, p.w, 2.5);
        g.strokeStyle = 'rgba(6,34,42,.5)'; g.lineWidth = 2;   // bamboo scaffolding under the plank
        for (let d = 14; d < p.w; d += 56) { g.beginPath(); g.moveTo(x0 + d, y + 9); g.lineTo(x0 + d, y + 26); g.stroke(); }
        if (p.funded) for (let d = 30; d < p.w - 20; d += 96) D.text(g, 'FUNDED', x0 + d, y + 16, 8, 'rgba(6,34,42,.7)', 'left', 800);
      } else if (p.k === 'desk') {
        g.strokeStyle = 'rgba(6,34,42,.6)'; g.lineWidth = 3;
        if (p.mv.ax === 'y') { g.beginPath(); g.moveTo(x0 + p.w / 2, y + 8); g.lineTo(x0 + p.w / 2, DY); g.stroke(); }
        else { g.beginPath(); g.moveTo(sx(p.bx - p.mv.amp), y + 16); g.lineTo(sx(p.bx + p.mv.amp) + p.w, y + 16); g.stroke(); g.fillStyle = ink; g.beginPath(); g.arc(x0 + 10, y + 13, 4, 0, 7); g.arc(x0 + p.w - 10, y + 13, 4, 0, 7); g.fill(); }
        D.rr(g, x0, y, p.w, 9, 3, '#c9853f', ink);
        D.rr(g, x0 + p.w - 24, y - 12, 16, 11, 2, ink); g.fillStyle = '#7fe3b0'; g.fillRect(x0 + p.w - 22, y - 10, 12, 6);
      } else {
        const road = GY + 38, bus = p.style === 'bus', auto = p.style === 'auto', col = bus ? '#e8327c' : auto ? '#f5b700' : p.col;
        g.fillStyle = ink; g.beginPath(); g.arc(x0 + 14, road - 5, 6, 0, 7); g.arc(x0 + p.w - 14, road - 5, 6, 0, 7); g.fill();
        if (auto) { D.rr(g, x0, y, p.w, road - 8 - y, 9, '#2c7a4b', ink); D.rr(g, x0, y, p.w, 11, 6, col, ink); g.fillStyle = '#06222a'; g.fillRect(x0 + p.w - 22, y + 14, 16, 12); }
        else {
          D.rr(g, x0, y + (bus ? 0 : 12), p.w, road - 8 - y - (bus ? 0 : 12), 6, col, ink);
          if (!bus) D.rr(g, x0 + 10, y, p.w - 20, 16, 7, col, ink);
          g.fillStyle = 'rgba(6,34,42,.75)'; for (let d = 14; d < p.w - 14; d += bus ? 20 : 22) g.fillRect(x0 + d, y + 4, bus ? 14 : 16, bus ? 12 : 9);
        }
        g.fillStyle = '#e8327c'; g.fillRect(x0 + 1, road - 20, 3, 5);
      }
    }

    // ice: a thick bright slab with icicles, a moving glint, and a skid sign where it starts
    function ice(z, a, x, ww, t) {
      const ink = '#06222a', x1 = Math.min(W + 40, x + ww), x0 = Math.max(-40, x);
      g.fillStyle = '#eafaff'; g.fillRect(x0, GY - 4, x1 - x0, 6);
      g.fillStyle = '#4cc9f5'; g.fillRect(x0, GY + 2, x1 - x0, 16);
      g.fillStyle = '#1f8fc9'; g.fillRect(x0, GY + 18, x1 - x0, 4);
      g.fillStyle = '#4cc9f5'; g.beginPath();
      for (let d = Math.ceil(a / 17) * 17; d < z.x + z.w - 10; d += 17) { const X = sx(d); if (X < -20 || X > W + 20) continue; g.moveTo(X, GY + 20); g.lineTo(X + 10, GY + 20); g.lineTo(X + 5, GY + 30 + hash(Math.round(d)) * 16); }
      g.fill();
      g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 2.5; g.lineCap = 'round'; g.beginPath();
      for (let d = Math.ceil(a / 44) * 44; d < z.x + z.w - 16; d += 44) { const X = sx(d) + (calm ? 0 : Math.sin(t * 3 + d) * 3); g.moveTo(X + 12, GY + 5); g.lineTo(X + 4, GY + 14); g.moveTo(X + 20, GY + 5); g.lineTo(X + 14, GY + 12); }
      g.stroke();
      g.fillStyle = ink; g.fillRect(x1 - 2, GY - 4, 2.5, 26); if (a === z.x) g.fillRect(x, GY - 4, 2.5, 26);
      const px = sx(z.x) - 10;
      if (a === z.x && px > -30 && px < W + 30) {
        g.fillStyle = ink; g.fillRect(px - 1.5, GY - 46, 3, 46);
        g.save(); g.translate(px, GY - 56); g.save(); g.rotate(Math.PI / 4); D.rr(g, -13, -13, 26, 26, 4, '#f5b700', ink); g.restore();
        g.strokeStyle = ink; g.lineWidth = 2.5; g.beginPath(); g.moveTo(-7, 8); g.quadraticCurveTo(-3, 4, -6, 1); g.moveTo(1, 8); g.quadraticCurveTo(5, 4, 2, 1); g.stroke(); D.rr(g, -7, -8, 13, 7, 2, ink); g.restore();
      }
    }

    function thing(b, t) {
      const x = sx(b.x), ink = '#06222a';
      if (x < -160 || x > W + 160) return;
      if (b.t === 'bug') {
        const y = sy(b.y), wig = Math.sin(t * 14 + b.x) * 2.5;
        g.strokeStyle = ink; g.lineWidth = 2; g.beginPath();
        for (const d of [-7, 0, 7]) { g.moveTo(x + d, y - 6); g.lineTo(x + d - 3 + wig, y); }
        g.moveTo(x - 6, y - 15); g.lineTo(x - 10, y - 22); g.moveTo(x + 2, y - 16); g.lineTo(x, y - 23); g.stroke();
        g.fillStyle = '#e8327c'; g.beginPath(); g.ellipse(x, y - 10, 12, 8.5, 0, 0, 7); g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke();
        g.fillStyle = '#fff1cf'; g.beginPath(); g.arc(x - 6, y - 12, 3, 0, 7); g.fill(); g.fillStyle = ink; g.beginPath(); g.arc(x - 7, y - 12, 1.4, 0, 7); g.fill();
      } else if (b.t === 'banner') {
        const y0 = sy(b.y + 40), y1 = sy(b.y), col = b.icy ? '#cfe9f7' : '#e8327c';
        g.strokeStyle = 'rgba(6,34,42,.65)'; g.lineWidth = 2.5; g.beginPath();   // bamboo scaffold: the reason you cannot jump it
        const st = sy(b.y + b.h);
        for (const d of [3, b.w - 3]) { g.moveTo(x + d, st); g.lineTo(x + d, y0); }
        g.moveTo(x - 6, st); g.lineTo(x + b.w + 6, st);
        for (let yy = st + 8; yy < y0 - 10; yy += 34) { g.moveTo(x + 3, yy); g.lineTo(x + b.w - 3, yy + 30); g.moveTo(x + b.w - 3, yy); g.lineTo(x + 3, yy + 30); }
        g.stroke();
        if (b.torn) { g.fillStyle = col; g.fillRect(x - 12, y0, 10, 14); g.fillRect(x + b.w + 2, y0, 10, 20); return; }
        D.rr(g, x - 16, y0, b.w + 32, y1 - y0, 4, col, ink);
        g.fillStyle = '#f5b700'; g.fillRect(x - 16, y1 - 5, b.w + 32, 5);
        const ws = b.s.split(' ');
        D.text(g, ws.slice(0, 2).join(' '), x + b.w / 2, y0 + 12, 10, b.icy ? ink : '#fff1cf', 'center', 800);
        D.text(g, ws.slice(2).join(' '), x + b.w / 2, y0 + 25, 12, b.icy ? ink : '#f5b700', 'center', 800);
      } else if (b.t === 'balloon') {
        const y = sy(b.y == null ? 60 : b.y), r = C.balloon.r;
        g.strokeStyle = 'rgba(6,34,42,.6)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y + r); g.quadraticCurveTo(x + 5, y + r + 14, x - 2, y + r + 26); g.stroke();
        g.fillStyle = '#ff8f7a'; g.beginPath(); g.ellipse(x, y, r, r + 2, 0, 0, 7); g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke();
        g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(x - 4, y - 5, 3, 5, 0.5, 0, 7); g.fill();
        D.text(g, b.s, x, y + 1, 8, ink, 'center', 800);
      } else if (b.t === 'file') {
        const y = sy(b.y), gy = sy(0), near = 1 - KV.clamp(b.y / C.file.from, 0, 1);
        if (b.st) { g.fillStyle = 'rgba(6,34,42,' + (0.15 + near * 0.3) + ')'; g.beginPath(); g.ellipse(x, gy + 2, 6 + near * 9, 2 + near * 2, 0, 0, 7); g.fill(); }
        if (!b.st) return;
        if (b.kind === 'box') { D.rr(g, x - 12, y - 20, 24, 20, 2, '#c9853f', ink); D.rr(g, x - 7, y - 15, 14, 7, 1, '#fff1cf'); g.fillStyle = ink; g.fillRect(x - 5, y - 12, 10, 1.5); }
        else { g.save(); g.translate(x, y - 6); g.rotate(Math.sin(t * 6 + b.rot) * 0.35); D.rr(g, -13, -6, 26, 12, 1, '#fff1cf', ink); g.fillStyle = 'rgba(6,34,42,.5)'; g.fillRect(-9, -3, 18, 1.5); g.fillRect(-9, 1, 12, 1.5); g.restore(); }
      } else if (b.t === 'heli') {
        const away = b.used || b.gone ? Math.min(1, (b.awayT = (b.awayT || 0) + 0.02)) : 0, hx = x + away * 60, hy = sy(b.y1) - 34 - away * 130 + Math.sin(t * 3) * 3;
        if (!away) {   // the rope and the money bag
          g.strokeStyle = '#fff1cf'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, hy + 12); g.lineTo(x, sy(b.y0) - 14); g.stroke();
          g.strokeStyle = ink; g.lineWidth = 1; g.beginPath(); for (let yy = hy + 18; yy < sy(b.y0) - 16; yy += 9) { g.moveTo(x - 2, yy); g.lineTo(x + 2, yy + 3); } g.stroke();
          const by = sy(b.y0) - 6;
          g.fillStyle = '#35b37a'; g.beginPath(); g.ellipse(x, by, 11, 10, 0, 0, 7); g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke(); D.rr(g, x - 4, by - 14, 8, 6, 2, '#35b37a', ink);
          D.text(g, '\u20b9', x, by + 1, 12, ink, 'center', 800);
          const bob = calm ? 0 : Math.sin(t * 6) * 4;   // long arrow from the road: this one needs the long jump
          g.strokeStyle = '#f5b700'; g.lineWidth = 4; g.lineCap = 'round'; g.setLineDash([1, 9]); g.beginPath(); g.moveTo(x, sy(6)); g.lineTo(x, by + 30 - bob); g.stroke(); g.setLineDash([]);
          g.beginPath(); g.moveTo(x - 8, by + 29 - bob); g.lineTo(x, by + 20 - bob); g.lineTo(x + 8, by + 29 - bob); g.stroke();
          D.rr(g, x - 20, sy(24), 40, 15, 5, ink, '#f5b700'); D.text(g, 'HOLD', x, sy(16), 10, '#f5b700', 'center', 800);
        }
        if (b.style === 'auto') { D.rr(g, hx - 22, hy - 14, 44, 24, 8, '#2c7a4b', ink); D.rr(g, hx - 22, hy - 16, 44, 10, 5, '#f5b700', ink); g.fillStyle = ink; g.beginPath(); g.arc(hx - 12, hy + 12, 5, 0, 7); g.arc(hx + 12, hy + 12, 5, 0, 7); g.fill(); }
        else { g.fillStyle = '#fff1cf'; g.beginPath(); g.ellipse(hx, hy, 24, 13, 0, 0, 7); g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke(); g.fillStyle = '#7fc8e8'; g.beginPath(); g.ellipse(hx + 10, hy - 2, 9, 7, 0, 0, 7); g.fill(); D.rr(g, hx - 46, hy - 4, 26, 5, 2, '#fff1cf', ink); g.fillStyle = '#e8327c'; g.fillRect(hx - 48, hy - 12, 4, 12); }
        g.fillStyle = ink; g.fillRect(hx - 1.5, hy - 22, 3, 9);
        const rot = Math.cos(t * 30) * 34; g.fillStyle = 'rgba(6,34,42,.8)'; g.fillRect(hx - Math.abs(rot), hy - 24, Math.abs(rot) * 2, 3);
        if (!away) { D.rr(g, hx - 40, hy - 48, 80, 19, 6, '#f5b700', ink); D.text(g, o.rope(), hx, hy - 38, 9.5, ink, 'center', 800); }
      } else if (b.t === 'door') {
        const gy = sy(0);
        D.rr(g, x - 6, gy - 150, 120, 150, 4, '#3a1f4d', ink);
        g.fillStyle = '#e8327c'; g.fillRect(x + 6, gy - 104, 96, 104);
        g.fillStyle = '#b81f5e'; for (let d = 0; d < 96; d += 16) g.fillRect(x + 6 + d, gy - 104, 8, 104);
        D.rr(g, x + 34, gy - 78, 40, 78, 3, '#06222a'); g.fillStyle = '#f5b700'; g.beginPath(); g.arc(x + 66, gy - 38, 3, 0, 7); g.fill();
        D.rr(g, x, gy - 144, 108, 32, 5, '#f5b700', ink); D.text(g, o.door, x + 54, gy - 127, 15, ink, 'center', 800);
        for (let d = 0; d < 7; d++) { g.fillStyle = Math.floor(t * 4 + d) % 2 ? '#fff1cf' : '#f5b700'; g.beginPath(); g.arc(x + 6 + d * 16, gy - 108, 3, 0, 7); g.fill(); }
      }
    }

    function item(it, t) {
      const x = sx(it.x), y = sy(it.y) + Math.sin(t * 5 + it.x * 0.05) * 2, ink = '#06222a';
      if (x < -20 || x > W + 20) return;
      if (it.t === 'user') {
        g.fillStyle = '#7fe3d0'; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); g.strokeStyle = ink; g.lineWidth = 1.5; g.stroke();
        g.fillStyle = ink; g.beginPath(); g.arc(x, y - 2.5, 2.6, 0, 7); g.fill(); g.beginPath(); g.arc(x, y + 6, 5, Math.PI, 0); g.fill();
      } else if (it.t === 'pay') {
        const sq = Math.abs(Math.cos(t * 4 + it.x * 0.03)) * 0.5 + 0.5;
        g.fillStyle = '#f5b700'; g.beginPath(); g.ellipse(x, y, 8 * sq, 8, 0, 0, 7); g.fill(); g.strokeStyle = ink; g.lineWidth = 1.5; g.stroke();
        if (sq > 0.7) D.text(g, '\u20b9', x, y + 1, 10, ink, 'center', 800);
      } else {
        g.strokeStyle = 'rgba(255,241,207,.8)'; g.lineWidth = 2; g.beginPath(); for (const d of [-4, 3]) { g.moveTo(x + d, y - 14); g.quadraticCurveTo(x + d + 4, y - 19, x + d, y - 24 - Math.sin(t * 6 + d) * 2); } g.stroke();
        g.fillStyle = 'rgba(245,183,0,.35)'; g.beginPath(); g.arc(x, y, 16 + Math.sin(t * 6) * 2, 0, 7); g.fill();
        g.beginPath(); g.moveTo(x - 8, y - 10); g.lineTo(x + 8, y - 10); g.lineTo(x + 6, y + 10); g.lineTo(x - 6, y + 10); g.closePath(); g.fillStyle = '#fff1cf'; g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke();
        g.fillStyle = '#b9683a'; g.fillRect(x - 6, y - 4, 12, 13);
      }
    }
    return { at(c) { cam = c; }, sx, sy, hash, runner, skyline, platform, ice, thing, item };
  }

  // ---- one run: canvas, input, feedback. All the rules are in makeWorld.
  function round(stage, api, job, go) {
    const C = cfg(), V = C.view, W = V.w, HH = V.h, GY = V.groundY, PX = V.playerX, DY = V.dashY, P = C.phys, th = job.stars || null, endless = job.mode === 'endless', theme = job.theme;
    const save = load(), D = KV.draw;
    const calm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    job.hints = save.runs === 0;
    const w = makeWorld(C, job, job.seed != null ? mulberry(job.seed) : Math.random, save.up);
    const root = KV.el('div', 'startup-root startup-play');
    const { canvas, ctx: g, toLocal } = KV.makeCanvas(root, W, HH);
    canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', 'Startup Kalesh: run, jump and slide to the door before the road crumbles');
    const pauseBtn = button('startup-pause', '<i></i><i></i>', () => setPaused(!paused)); pauseBtn.tabIndex = -1; pauseBtn.setAttribute('aria-label', 'Pause');
    const panel = KV.el('div', 'startup-panel'); panel.hidden = true;
    panel.append(KV.el('h4', '', 'Paused'),
      button('btn startup-wide', 'Resume', () => setPaused(false)),
      button('btn alt startup-wide', 'Restart', () => go(Object.assign({}, job, { brief: false }))),
      button('btn alt startup-wide', 'Menu and shop', () => go({ menu: true })));
    root.append(pauseBtn, panel); stage.appendChild(root);

    let paused = false, ended = false, acc = 0, anim = 0, shake = 0, toast = '', toastT = 0, toastWait = 0, edgeVis = w.runway, landT = 9, usedKeys = false, tickT = 0, hintT = C.ui.hintSeconds;
    const parts = [], floats = [], debris = [];
    function setPaused(p) { if (ended) return; paused = p; panel.hidden = !p; pauseBtn.blur(); if (p) panel.querySelector('button').focus(); }
    const puff = (x, y, n, col, sp, grav) => { if (calm) n = Math.min(n, 2); for (let i = 0; i < n; i++) parts.push({ x, y, vx: KV.rand(-sp, sp), vy: KV.rand(sp * 0.2, sp), t: 0, life: KV.rand(0.3, 0.6), col, r: KV.rand(1.5, 3.5), grav: grav == null ? 500 : grav }); };
    const float = (s, x, y, col) => { if (s) floats.push({ s, x, y, t: 0, col: col || '#fff1cf' }); };
    const say = s => { if (s && toastWait <= 0) { toast = s; toastT = C.ui.toastSeconds; toastWait = C.ui.toastGap; } };

    // ---- input: tap / Space jumps (hold for height), swipe down / Down slides
    const touches = new Map();
    const onDown = e => {
      if (paused || ended) return;
      e.preventDefault(); try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* not capturable */ }
      touches.set(e.pointerId, { y: e.clientY, slide: false }); w.pressJump();
    };
    const onMove = e => {
      const t = touches.get(e.pointerId);
      if (t && !t.slide && e.clientY - t.y > 20) { t.slide = true; w.releaseJump(); w.pressSlide(true); }
    };
    const onUp = e => {
      const t = touches.get(e.pointerId); if (!t) return;
      touches.delete(e.pointerId);
      if (t.slide) w.releaseSlide(); else if (![...touches.values()].some(o => !o.slide)) w.releaseJump();
    };
    canvas.addEventListener('pointerdown', onDown); canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp); canvas.addEventListener('pointercancel', onUp);
    const JUMP = [' ', 'arrowup', 'w'], SLIDE = ['arrowdown', 's'];
    let keyJump = false, keySlide = false;
    const keys = KV.keys(k => {
      if (k === 'escape' || k === 'p') return setPaused(!paused);
      if (paused && k === ' ') { const b = document.activeElement; if (b && panel.contains(b)) b.click(); return; }
      if (paused || ended) return;
      usedKeys = true;
      if (JUMP.includes(k)) { keyJump = true; w.pressJump(); } else if (SLIDE.includes(k)) { keySlide = true; w.pressSlide(false); }
    });
    const onHide = () => { if (document.hidden) setPaused(true); };
    document.addEventListener('visibilitychange', onHide);

    // ---- world events become sound, particles and floating words
    let coinT = 0;
    function react(e) {
      switch (e.t) {
        case 'jump': KV.sfx('tap'); puff(e.x, e.y, 3, 'rgba(255,241,207,.7)', 60); break;
        case 'land': landT = 0; puff(e.x, e.y, 3, 'rgba(255,241,207,.6)', 50); break;
        case 'user': if (coinT <= 0) { KV.sfx('tick'); coinT = 0.05; } puff(e.x, e.y, 3, '#7fe3d0', 90); float(e.s, e.x, e.y + 10, '#b9ffd9'); break;
        case 'pay': KV.sfx('coin'); puff(e.x, e.y, 4, '#f5b700', 90); float('+' + KV.inr(C.pay.rupees), e.x, e.y + 10, '#ffe08a'); break;
        case 'chai': KV.sfx('good'); puff(e.x, e.y, 10, '#fff1cf', 140); float('CHAI!', e.x, e.y + 16, '#f5b700'); say(e.s); break;
        case 'stomp': KV.sfx('good'); puff(e.x, e.y, 9, '#e8327c', 150); float(e.s, e.x, e.y + 16, '#b9ffd9'); break;
        case 'smash': KV.sfx('good'); puff(e.x, e.y, 8, '#fff1cf', 160); break;
        case 'hit': KV.sfx('bad'); shake = C.ui.shake; puff(e.x, e.y, 8, '#ff8f7a', 150); say(e.s); break;
        case 'lose': float(e.s, e.x, e.y + 34, '#ff8f7a'); break;
        case 'fall': KV.sfx('bad'); shake = C.ui.shake * 1.4; say(e.s); break;
        case 'fund': KV.sfx('win'); puff(e.x, e.y, 14, '#f5b700', 170); float(e.s, e.x + 40, e.y + 30, '#f5b700'); float('+' + (C.fund.runway / C.runway.secPerMonth).toFixed(1) + ' months', e.x + 40, e.y + 8, '#b9ffd9'); break;
        case 'brush': KV.sfx('tick'); float('Hold to grab', e.x, e.y + 20, '#fff1cf'); break;
        case 'skip': float(e.s, e.x, e.y, '#fff1cf'); break;
        case 'hike': KV.sfx('bad'); puff(e.x, e.y, 10, '#ff8f7a', 150); float(e.s, e.x, e.y + 14, '#ff8f7a'); break;
        case 'shield': KV.sfx('good'); puff(e.x, e.y, 10, '#7fc8e8', 150); float('Tiffin!', e.x, e.y + 20, '#7fc8e8'); say(e.s); break;
        case 'steal': puff(e.x, e.y, 2, '#e8327c', 60); break;
        case 'rsteal': KV.sfx('bad'); shake = C.ui.shake; float(e.s, e.x, e.y, '#ff8f7a'); break;
        case 'rstomp': KV.sfx('win'); puff(e.x, e.y, 14, '#e8327c', 170); float(e.s, e.x, e.y + 10, '#b9ffd9'); break;
        case 'papa': KV.sfx('good'); float(e.s, e.x, e.y + 30, '#f5b700'); puff(e.x, e.y, 12, '#35b37a', 150); break;
        case 'splash': puff(e.x, 2, 10, '#9fd8f5', 130); break;
        case 'slip': puff(e.x, 2, 5, '#e8f6ff', 90); break;
        case 'thud': puff(e.x, 2, 5, '#c9a36b', 90); break;
        case 'slide': puff(e.x - 8, 2, 4, 'rgba(255,241,207,.6)', 60); break;
        case 'toast': say(e.s); break;
        case 'dead': KV.sfx('lose'); shake = C.ui.shake * 2; break;
        case 'win': KV.sfx('win'); puff(e.x, 60, 20, '#f5b700', 200); break;
      }
    }

    function finish(shutdown) {
      if (ended) return; ended = true;
      const val = w.users * (shutdown && !endless ? C.valuation.shutdownPerUser : C.valuation.perUser * (1 + w.hype / C.valuation.hypeDiv));
      const score = Math.round(val * w.equity / 100);
      const stars = th ? (shutdown ? 0 : th.filter(t => score >= t).length) : null;
      const tier = th ? 3 - stars : [...C.tiers, -Infinity].findIndex(t => score >= t);
      const st = w.st, pct = endless ? 0 : Math.round(KV.clamp(w.px / w.tr.end, 0, 1) * 100);
      const out = settle(job, { score, stars, shutdown, time: w.time, equity: w.equity, rounds: w.rounds, hits: st.hits, falls: st.falls, hikes: st.hikes, stomped: st.stomped, bailouts: st.bailouts, pct });
      api.end(Object.assign(out, {
        score, display: money(score), title: TITLES[tier], blurb: BLURBS[tier],
        stats: out.stats.concat([['Company valuation', money(val)], ['Your share', Math.round(w.equity) + '%'], ['Users', count(w.users)], ['Runway left', w.months().toFixed(1) + ' months'],
          ['User coins', st.users + ' of ' + st.userSeen], ['Payments', st.pays + ' of ' + st.paySeen], ['Funding ropes grabbed', w.rounds], ['Bugs squashed', st.stomped], ['Hits and falls', st.hits + st.falls + st.hikes]]
          .concat(w.rv ? [['Coins the rival took', st.stolen]] : []))
      }));
    }

    // ---- drawing. sx / sy turn world coordinates into screen ones.
    let cam = 0;
    const { at, sx, sy, hash, runner, skyline, platform, ice, thing, item } = painter(g, C, {
      W, theme, calm, door: endless ? '' : job.mode === 'level' && job.level === MONTHS.length - 1 ? 'DEMO DAY' : 'MONTH END',
      rope: () => C.fund.names[Math.min(w.rounds, C.fund.names.length - 1)].toUpperCase() + ' ' + Math.round(C.fund.equity[Math.min(w.rounds, C.fund.equity.length - 1)] * (1 - C.upgrades.lawyer.cut * save.up.lawyer)) + '%'
    });
    const edgeOff = r => C.runway.px * (1 - Math.exp(-Math.max(0, r) / C.runway.curve));
    function dashboard(t) {
      const ink = '#06222a', R = C.runway, mo = w.months(), low = w.runway < R.warn, warnOn = low && Math.floor(t * 5) % 2 === 0;
      g.fillStyle = ink; g.fillRect(0, DY, W, HH - DY);
      g.fillStyle = '#f5b700'; g.fillRect(0, DY, W, 3);
      // runway: the big one
      D.text(g, 'RUNWAY', 12, DY + 18, 10.5, '#f5b700', 'left', 800);
      D.text(g, mo.toFixed(1), 12, DY + 46, 34, warnOn ? '#ff8f7a' : '#fff1cf', 'left', 800);
      g.font = '800 34px "Baloo 2", system-ui, sans-serif'; const nw = g.measureText(mo.toFixed(1)).width;
      D.text(g, 'months', 16 + nw, DY + 52, 12, 'rgba(255,241,207,.8)', 'left', 700);
      const bw = 150, full = R.max / R.secPerMonth, f = KV.clamp(mo / full, 0, 1);
      D.rr(g, 12, DY + 70, bw, 12, 6, 'rgba(255,241,207,.16)');
      D.rr(g, 12, DY + 70, Math.max(8, bw * f), 12, 6, low ? '#e8327c' : mo < 4 ? '#f5b700' : '#35b37a');
      g.fillStyle = 'rgba(6,34,42,.6)'; for (let m = 2; m < full; m += 2) g.fillRect(12 + bw * m / full, DY + 70, 1.5, 12);
      D.text(g, 'burn x' + w.burn.toFixed(2), 12, DY + 93, 9.5, w.burn > T0 * 1.12 ? '#ff8f7a' : 'rgba(255,241,207,.7)', 'left', 700);
      // hype: a windsock that fills with tailwind
      const hx = 182, h = w.hype / C.hype.max;
      D.text(g, 'HYPE', hx, DY + 18, 10.5, '#f5b700', 'left', 800);
      g.fillStyle = '#fff1cf'; g.fillRect(hx + 2, DY + 30, 3, 44);
      g.beginPath(); g.moveTo(hx + 5, DY + 32); g.lineTo(hx + 12 + h * 50, DY + 36 + (1 - h) * 22 + Math.sin(t * 8) * 2 * h); g.lineTo(hx + 12 + h * 50, DY + 46 + (1 - h) * 22 + Math.sin(t * 8 + 1) * 2 * h); g.lineTo(hx + 5, DY + 52); g.closePath();
      g.fillStyle = h > 0.6 ? '#e8327c' : '#ff8f7a'; g.fill();
      D.text(g, '+' + Math.round(h * C.hype.tailwind * 100) + '% speed', hx, DY + 86, 10, 'rgba(255,241,207,.85)', 'left', 700);
      // equity: the backpack
      const ex = 272;
      D.text(g, 'YOU OWN', ex, DY + 18, 10.5, '#f5b700', 'left', 800);
      D.text(g, Math.round(w.equity) + '%', ex, DY + 46, 28, '#fff1cf', 'left', 800);
      for (let i = 0; i < C.fund.maxPacks; i++) D.rr(g, ex + i * 22, DY + 66, 17, 20, 4, i < w.packs ? '#e8327c' : 'rgba(255,241,207,.14)', i < w.packs ? '#fff1cf' : null);
    }
    const T0 = job.T.burn;

    function topbar() {
      const ink = '#06222a';
      g.fillStyle = 'rgba(6,34,42,.82)'; g.fillRect(0, 0, W, 40);
      D.text(g, job.label, 10, 13, 12, '#f5b700', 'left', 800);
      if (!endless) {
        const x0 = 76, bw = W - x0 - 66, f = KV.clamp(w.px / w.tr.end, 0, 1);
        D.rr(g, x0, 9, bw, 8, 4, 'rgba(255,241,207,.2)'); D.rr(g, x0, 9, Math.max(6, bw * f), 8, 4, '#35b37a');
        D.rr(g, x0 + bw + 3, 5, 10, 16, 2, '#e8327c', '#fff1cf');
        g.fillStyle = '#f5b700'; g.beginPath(); g.arc(x0 + bw * f, 13, 5.5, 0, 7); g.fill(); g.strokeStyle = ink; g.lineWidth = 1.5; g.stroke();
      } else D.text(g, Math.floor(w.time) + 's', 76, 13, 12, '#fff1cf', 'left', 800);
      const worth = w.worth();
      if (th) {
        const got = th.filter(v => worth >= v).length;   // a star whose target is 0 is the door itself, so it lights up last
        for (let i = 0; i < 3; i++) D.text(g, '\u2605', 12 + i * 15, 30, 14, th[i] && i < got ? '#f5b700' : 'rgba(255,241,207,.28)', 'center', 800);
        D.text(g, got < 3 ? (got + 1) + ' stars at ' + money(th[got]) : 'three stars: reach the door', 58, 30, 10.5, 'rgba(255,241,207,.85)', 'left', 700);
      } else D.text(g, 'shares ' + money(worth), 10, 30, 10.5, 'rgba(255,241,207,.85)', 'left', 700);
    }

    // the three taught-by-doing prompts: a finger and an arrow, with one word
    function prompt(kind, t) {
      const key = usedKeys || !coarse, up = kind !== 'slide', cx = W / 2, cy = 170, bob = calm ? 0 : Math.sin(t * 7) * 6;
      g.fillStyle = 'rgba(6,34,42,.3)'; g.fillRect(0, 40, W, DY - 40);
      D.rr(g, cx - 120, cy - 62, 240, 124, 16, '#fff1cf', '#06222a');
      g.strokeStyle = '#e8327c'; g.lineWidth = 7; g.lineCap = 'round'; g.lineJoin = 'round';
      const ax = cx - 72, ay = cy + (up ? -bob : bob);
      g.beginPath(); g.moveTo(ax, ay + (up ? 26 : -26)); g.lineTo(ax, ay + (up ? -24 : 24)); g.moveTo(ax - 14, ay + (up ? -10 : 10)); g.lineTo(ax, ay + (up ? -24 : 24)); g.lineTo(ax + 14, ay + (up ? -10 : 10)); g.stroke();
      const word = kind === 'jump' ? 'JUMP' : kind === 'hold' ? 'BIG GAP' : 'SLIDE';
      const how = kind === 'jump' ? (key ? 'Press Space' : 'Tap anywhere') : kind === 'hold' ? (key ? 'Hold Space' : 'Tap and hold') : (key ? 'Press Down' : 'Swipe down');
      D.text(g, word, cx + 26, cy - 16, 30, '#06222a', 'center', 800);
      D.text(g, how, cx + 26, cy + 20, 17, '#e8327c', 'center', 800);
    }

    function paint(dt) {
      anim += dt;
      const t = anim, ink = '#06222a', R = C.runway;
      edgeVis += (w.runway - edgeVis) * Math.min(1, dt * 6);
      cam = w.px - PX; at(cam);
      const ex = w.px - edgeOff(edgeVis), exs = sx(ex);
      g.save();
      if (shake > 0 && !calm) g.translate(KV.rand(-1, 1) * shake * 22, KV.rand(-1, 1) * shake * 14);
      skyline();
      g.fillStyle = '#041a20'; g.fillRect(0, GY + 2, W, DY - GY);   // the pit under everything
      for (const z of w.tr.zones) if (z.t === 'traffic') { const x = sx(z.x); if (x < W && x + z.w > 0) { g.fillStyle = '#2f3a40'; g.fillRect(x, GY + 38, z.w, DY - GY - 38); g.fillStyle = 'rgba(245,183,0,.7)'; for (let d = 10; d < z.w; d += 40) g.fillRect(x + d, GY + 62, 20, 3); } }
      for (const p of w.tr.plats) platform(p, ex);
      for (const z of w.tr.zones) {
        const a = Math.max(z.x, ex), x = sx(a), ww = z.x + z.w - a;
        if (ww <= 0 || x > W || x + ww < 0) continue;
        if (z.t === 'ice') ice(z, a, x, ww, t);
        else if (z.t === 'puddle') { g.fillStyle = '#3f8fc4'; g.fillRect(x, GY, ww, 10); g.fillStyle = '#9fd8f5'; for (let d = 6; d < ww - 10; d += 18) g.fillRect(x + d + Math.sin(t * 4 + d) * 3, GY + 2 + (d % 36 ? 0 : 4), 10, 1.5); }
      }
      for (const l of w.tr.labels) {
        if (l.hide) continue;
        const x = sx(l.x + l.w / 2); if (x < -80 || x > W + 80 || l.x + l.w / 2 < ex) continue;
        g.font = '800 10px "Baloo 2", system-ui, sans-serif'; const tw = g.measureText(l.s).width + 12;
        D.rr(g, x - tw / 2, GY + 30, tw, 17, 4, '#e8327c', '#fff1cf'); D.text(g, l.s, x, GY + 39, 10, '#fff1cf', 'center', 800);
        g.strokeStyle = '#e8327c'; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 8, GY + 16); g.lineTo(x, GY + 26); g.lineTo(x + 8, GY + 16); g.stroke();
      }
      // month markers painted on the runway behind you
      for (let m = 1; m <= Math.min(4, Math.floor(edgeVis / R.secPerMonth)); m++) { const mx = sx(w.px - edgeOff(m * R.secPerMonth)); if (mx > exs + 12 && mx < PX - 14) { g.fillStyle = 'rgba(255,241,207,.55)'; g.fillRect(mx, GY + 13, 1.5, m === 1 ? 12 : 7); if (m === 1) D.text(g, '1 month', mx + 4, GY + 30, 8.5, 'rgba(255,241,207,.7)', 'left', 800); } }
      for (const b of w.tr.things) if (!b.dead) thing(b, t);
      for (const it of w.tr.items) if (!it.got) item(it, t);
      if (w.rv && w.rv.wait <= 0) { const rx = sx(w.px + w.rv.off); if (rx > -30 && rx < W + 30) { runner(rx, sy(w.rv.y), { pose: 'run', phase: w.px / 11 + 2, shirt: '#e8327c', tag: 'Z' }); if (w.rv.loot >= 1) D.text(g, count(w.rv.loot), rx, sy(w.rv.y) - 58, 10, '#fff1cf', 'center', 800); } }

      // the founder
      const blink = w.invulnT > 0 && !calm && Math.floor(t * 16) % 2 === 0, px = sx(w.px), py = sy(w.py);
      if (w.dashT > 0 && !calm) { g.strokeStyle = 'rgba(255,241,207,.6)'; g.lineWidth = 3; for (let i = 0; i < 4; i++) { const yy = py - 8 - i * 10; g.beginPath(); g.moveTo(px - 18 - hash(i + Math.floor(t * 20)) * 30, yy); g.lineTo(px - 46 - hash(i + 9 + Math.floor(t * 20)) * 30, yy); g.stroke(); } }
      if (w.liftT > 0) { g.strokeStyle = '#fff1cf'; g.lineWidth = 3; g.beginPath(); g.moveTo(px, py - 46); g.lineTo(px, 40); g.stroke(); }
      if (!blink) {
        landT += dt;
        const pose = w.slide ? 'slide' : w.ground || w.hover ? 'run' : w.vy > 0 ? 'jump' : 'fall';
        runner(px, py, { pose, phase: w.px / 11, shirt: w.dashT > 0 ? '#fff1cf' : '#f5b700', packs: w.packs, squash: calm ? 0 : Math.max(0, 1 - landT / 0.14) * 0.8, tilt: w.stumbleT > 0 || w.slipT > 0 ? -0.5 : w.dying ? w.dieT * 4 : 0 });
      }
      if (w.shield > 0) { g.strokeStyle = 'rgba(127,200,232,.9)'; g.lineWidth = 2.5; g.setLineDash([6, 5]); g.beginPath(); g.ellipse(px, py - 22, 20, 28, 0, 0, 7); g.stroke(); g.setLineDash([]); }
      for (const p of parts) { g.globalAlpha = Math.max(0, 1 - p.t / p.life); g.fillStyle = p.col; g.beginPath(); g.arc(sx(p.x), sy(p.y), p.r, 0, 7); g.fill(); }
      g.globalAlpha = 1;

      // the crumbling edge: burn eats the road from behind
      if (exs > -40) {
        g.fillStyle = '#041a20'; g.fillRect(-30, GY - 2, exs + 30, DY - GY + 2);
        for (const d of debris) { g.save(); g.translate(sx(d.x), sy(d.y)); g.rotate(d.r); g.fillStyle = d.c; g.fillRect(-d.s / 2, -d.s / 2, d.s, d.s * 0.7); g.restore(); }
        const fl = calm ? 0 : Math.sin(t * 22) * 2;
        g.fillStyle = '#e8327c'; g.beginPath(); g.moveTo(exs - 4, DY); g.lineTo(exs - 6 + fl, GY + 40); g.lineTo(exs + 2, GY + 22); g.lineTo(exs - 5 - fl, GY + 8); g.lineTo(exs + 3, GY - 3); g.lineTo(exs + 7, GY + 10); g.lineTo(exs + 3 + fl, GY + 30); g.lineTo(exs + 8, GY + 52); g.lineTo(exs + 4, DY); g.closePath(); g.fill();
        g.fillStyle = '#f5b700'; g.beginPath(); g.moveTo(exs - 2, GY + 4); g.lineTo(exs + 3 + fl, GY - 16 - Math.abs(fl) * 2); g.lineTo(exs + 8, GY + 4); g.closePath(); g.fill();
      }
      if (job.T.rain && !calm) { g.strokeStyle = 'rgba(207,233,247,.45)'; g.lineWidth = 1.5; g.beginPath(); for (let i = 0; i < 34; i++) { const rx = (hash(i) * 420 - cam * 0.6 % 420 + 420) % 420 - 30, ry = (hash(i + 99) * 460 + t * 620) % 460 + 40; g.moveTo(rx, ry); g.lineTo(rx - 5, ry + 13); } g.stroke(); }
      for (const f of floats) { g.globalAlpha = Math.max(0, 1 - f.t / C.ui.floatSeconds); const fx = KV.clamp(sx(f.x), 44, W - 44), fy = sy(f.y) - f.t * 46; g.font = '800 13px "Baloo 2", system-ui, sans-serif'; g.lineWidth = 3.5; g.strokeStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeText(f.s, fx, fy); g.fillStyle = f.col; g.fillText(f.s, fx, fy); }
      g.globalAlpha = 1;
      g.restore();

      if (w.runway < R.warn && !calm) { g.fillStyle = 'rgba(232,50,124,' + (0.12 + 0.1 * Math.sin(t * 10)) + ')'; g.fillRect(0, 40, 14, DY - 40); }
      topbar(); dashboard(t);
      if (toastT > 0) { g.globalAlpha = Math.min(1, toastT * 4, (C.ui.toastSeconds - toastT) * 6); g.font = '800 12px "Baloo 2", system-ui, sans-serif'; const tw = Math.min(W - 16, g.measureText(toast).width + 22); D.rr(g, (W - tw) / 2, 46, tw, 24, 8, '#f5b700', ink); g.save(); g.beginPath(); g.rect((W - tw) / 2 + 6, 46, tw - 12, 24); g.clip(); D.text(g, toast, W / 2, 59, 12, ink, 'center', 800); g.restore(); g.globalAlpha = 1; }
      if (w.freeze) prompt(w.freeze, t);
      else if (job.hints && hintT > 0 && job.tut) D.banner(g, usedKeys || !coarse ? 'Space: jump, hold for higher. Down: slide.' : 'Tap: jump. Hold: higher. Swipe down: slide.', W, DY - 22, 'rgba(6,34,42,.85)');
      else if (job.tut && w.tr.things.some(b => b.t === 'heli' && !b.used && !b.gone && b.x - w.px > 0 && b.x - w.px < 300)) D.banner(g, 'Hold jump: grab the rope. Or run under.', W, DY - 22, 'rgba(6,34,42,.85)');
      else if (w.tut && w.tut.hold && !w.ground && w.jumpHeld && w.holdT < P.holdMax && w.holdT > 0.02) D.banner(g, 'Keep holding', W, DY - 22, '#e8327c');
      if (paused) { g.fillStyle = 'rgba(6,34,42,.6)'; g.fillRect(0, 0, W, HH); }
    }

    const STEP = 1 / 120;
    const loop = KV.loop(dt => {
      if (!paused && !ended) {
        if (keyJump && !JUMP.some(k => keys.down.has(k))) { keyJump = false; w.releaseJump(); }
        if (keySlide && !SLIDE.some(k => keys.down.has(k))) { keySlide = false; w.releaseSlide(); }
        acc = Math.min(acc + dt, 0.1);
        while (acc >= STEP) { w.step(STEP); acc -= STEP; }
        for (const e of w.ev) react(e); w.ev.length = 0;
        if (!w.freeze) { hintT -= dt; if (toastT > 0) toastT -= dt; if (toastWait > 0) toastWait -= dt; }
        if (w.hover && Math.random() < dt * 40) puff(w.px - 6, w.py + 2, 1, '#fff1cf', 50, -60);
        if (coinT > 0) coinT -= dt; if (shake > 0) shake -= dt;
        for (const p of parts) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy -= p.grav * dt; }
        for (let i = parts.length - 1; i >= 0; i--) if (parts[i].t > parts[i].life) parts.splice(i, 1);
        for (const f of floats) f.t += dt;
        while (floats.length && floats[0].t > C.ui.floatSeconds) floats.shift();
        if (!w.freeze && !calm && Math.random() < dt * 14) debris.push({ x: w.px - edgeOff(edgeVis) - KV.rand(0, 8), y: KV.rand(-30, 6), vy: 0, r: 0, vr: KV.rand(-6, 6), s: KV.rand(5, 11), c: Math.random() < 0.5 ? '#26363d' : theme.soil });
        for (const d of debris) { d.vy -= 700 * dt; d.y += d.vy * dt; d.r += d.vr * dt; d.x -= 30 * dt; }
        while (debris.length && debris[0].y < -110) debris.shift();
        if (w.runway < C.runway.warn && !w.freeze && (tickT -= dt) <= 0) { KV.sfx('tick'); tickT = 0.45; }
      }
      paint(paused || w.freeze ? (paused ? 0 : dt) : dt);
      const mo = w.months();
      api.hud([['Runway', mo.toFixed(1) + ' mo', w.runway < C.runway.warn], ['Users', count(w.users)], ['Shares', money(w.worth())]]);
      if (w.over && !ended) finish(w.over.shutdown);
    });
    return {
      world: w,
      destroy() {
        loop.stop(); keys.dispose(); document.removeEventListener('visibilitychange', onHide);
        canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointermove', onMove);
        canvas.removeEventListener('pointerup', onUp); canvas.removeEventListener('pointercancel', onUp);
        root.remove();
      }
    };
  }

  // ---------- versus: rival founders, one road ----------
  // Leading gets you to the coins first. Running behind makes you glow, and a glowing jump lands on the head in front. That is the whole fight.
  const RIVALS = [
    { name: 'Intern Bittu', tag: 'BITTU', grade: 'Easy', shirt: '#35b37a', habit: 'Slows down for a selfie every few seconds. Forgets banners exist.' },
    { name: 'Copy-Paste Zubin', tag: 'ZUBIN', grade: 'Medium', shirt: '#a98bf0', habit: 'Jumps when you jump, one beat late. Yes, even under a banner.' },
    { name: 'Magarmach Madam', tag: 'MADAM', grade: 'Hard', shirt: '#ff8f7a', habit: 'Runs right behind whoever is richest. Ducks a second before she bites.' }
  ];
  const VS_EXTRAS = [{ name: 'Webinar Wasim', tag: 'WASIM', shirt: '#7fc8e8' }, { name: 'Podcast Pinky', tag: 'PINKY', shirt: '#d9c08a' }];
  // The rival, the number of rivals and the road all live inside the seed, so a challenge link brings back the same match.
  const vsSetup = seed => ({ mode: 'versus', seed, lvl: Math.floor(seed % 9 / 3), n: seed % 3 + 1 });
  const vsSeed = (lvl, n) => Math.floor(Math.random() * 4e8) * 9 + lvl * 3 + n - 1;
  const vsVenue = seed => { const v = cfg().versus.venues; return v[Math.floor(seed / 9) % v.length]; };
  function vsCrew(lvl, n) {
    const bots = cfg().versus.bots; let spare = 0;
    return [{ name: 'You', tag: 'YOU', shirt: '#f5b700', brain: null }].concat([lvl, lvl - 1, lvl - 2].slice(0, n).map((l, i) => Object.assign({ brain: bots[Math.max(0, l)] }, RIVALS[Math.max(0, l)], i && l < 0 ? VS_EXTRAS[spare++] : null)));
  }

  // The match with no DOM and no clock of its own. crew: [{ brain }], brain null for a person. Everything random comes from the seed.
  function vsSim(C, o) {
    const V = C.versus, P = C.phys, T = Object.assign({}, V.track, vsVenue(o.seed)), R = mulberry(o.seed), hw = P.halfW, v0 = T.speed;
    const tr = makeTrack(C, T, mulberry(o.seed ^ 0x5bd1e995), {}), rnd = (a, b) => a + R() * (b - a), round100 = v => Math.round(v / 100) * 100;
    const coin = round100(V.market / tr.items.reduce((t, i) => t + (i.t === 'user' ? 1 : i.t === 'pay' ? V.gold : 0), 0));
    const S = { tr, time: 0, ev: [], over: false, edge: 0, lead: 0, coin, drops: [], bag: { owner: null, t: 0, tick: 0 }, base: v0, crossed: 0, lastT: 0 };
    const order = o.crew.map((_, i) => i); if (R() < 0.5) order.reverse();   // who starts in front is a coin toss
    S.crew = o.crew.map((c, i) => Object.assign({ i, x: v0 * 0.3 + order[i] * V.startGap, y: 0, vy: 0, ground: tr.plats[0], lastGround: null, coy: 0, buf: 0, holdT: 9, jumpHeld: false, sinceJump: 9, slide: false, slideAge: 0, slideHeld: false, slideQ: false, fast: false,
      stumbleT: 0, slow: 1, invulnT: 0, dashT: 0, slipT: 0, hang: null, safeT: 0, lungeT: 0, lungeWait: 0, charge: 0, used: 0, leap: 0, draft: null, worth: V.start, done: 0, speed: v0, zone: null, wet: false, hover: false,
      st: { coins: 0, stomps: 0, hitBy: 0, tackles: 0, lost: 0, bags: 0, dodges: 0 } }, c));
    S.crew.forEach(a => { if (a.brain) a.mind = mind(a); });
    const ev = (k, a, x) => S.ev.push(Object.assign({ k, a }, x));
    const live = a => !a.hang && !a.done, height = a => (a.slide ? P.slideH : P.standH);
    const zoneAt = (x, t) => tr.zones.some(z => z.t === t && x >= z.x && x <= z.x + z.w);
    const under = a => tr.things.some(b => b.t === 'banner' && !b.torn && a.x + hw > b.x && a.x - hw < b.x + b.w);
    const roadAt = (x, m) => tr.plats.some(p => p.k !== 'high' && x >= p.x + (m || 0) && x <= p.x + p.w - (m || 0));
    const jumpV = a => P.jump * (S.bag.owner === a ? V.bag.jump : 1);
    S.live = live; S.roadAt = roadAt; S.jumpV = jumpV;
    S.progress = () => KV.clamp(S.lead / tr.end, 0, 1);

    // ---- the same two controls for everyone, people and rivals
    function tryJump(a) {
      if (a.slipT > 0 || a.done || a.hang || (!a.ground && a.coy <= 0) || (a.slide && under(a))) return false;
      a.vy = jumpV(a) * (a.zone === 'puddle' && a.dashT <= 0 ? P.puddleJump : 1);
      if (a.ground) a.lastGround = a.ground;
      a.used = a.charge; a.leap = S.target(a) ? 1 : 0; if (a.leap) a.charge = 0;
      a.ground = null; a.coy = 0; a.buf = 0; a.holdT = 0; a.sinceJump = 0; a.slide = false; a.fast = false; a.slideQ = false; a.lungeT = 0;
      ev(a.leap ? 'leap' : 'jump', a);
      return true;
    }
    function startSlide(a) {
      if (a.done || a.hang) return;
      if (!a.ground) { a.fast = true; a.slideQ = true; return; }
      if (a.slide) return;
      a.slide = true; a.slideAge = 0; if (a.lungeWait <= 0) { a.lungeT = V.tackle.seconds; a.lungeWait = V.tackle.wait; }
      ev('slide', a);
    }
    function dropIn(a) {
      if (a.hang.t < V.hang.wait) return;
      a.hang = null; a.vy = -V.hang.drop; a.safeT = V.hang.safe; a.leap = 0; a.invulnT = 0.4; a.jumpHeld = false; ev('drop', a);
    }
    S.pressJump = a => { a.jumpHeld = true; if (a.hang) return dropIn(a); if (!tryJump(a)) a.buf = P.buffer; };
    S.releaseJump = a => { a.jumpHeld = false; };
    S.pressSlide = (a, swipe) => {   // a swipe begins as a tap, so its hop is taken back if it has barely left the ground
      a.slideHeld = true;
      if (a.hang) return dropIn(a);
      const g = a.lastGround;
      if (swipe && !a.ground && a.sinceJump < 0.2 && g && a.y - g.y < 40 && a.x <= g.x + g.w) { a.ground = g; a.y = g.y; a.vy = 0; a.charge = a.used; a.leap = 0; }
      a.buf = 0; startSlide(a);
    };
    S.releaseSlide = a => { a.slideHeld = false; };

    // ---- money changing hands
    function spill(x, y, sum) {
      const n = Math.min(V.spill.coins, Math.max(1, Math.round(sum / 5000))), v = round100(sum / n);
      for (let i = 0; i < n; i++) S.drops.push({ x, y: y + 24, vx: v0 + rnd(...V.spill.vx), vy: rnd(...V.spill.vy), v, t: 0 });
    }
    const take = (a, r) => { const t = round100(Math.min(a.worth, Math.max(r.min, a.worth * r.share))); a.worth -= t; return t; };
    function loseBag(a, to) {
      const b = S.bag; if (b.owner !== a) return;
      if (to) { b.owner = to; to.st.bags++; ev('snatch', to, { b: a }); return; }
      b.owner = null; const x = Math.max(S.lead, a.x) + 120; let p = tr.plats.find(q => q.k === 'ground' && q.x + q.w > x + 30) || tr.plats[0];
      b.loose = { x: Math.max(x, p.x + 30), y: p.y + 20 };
    }
    function strike(a, v, kind) {   // a hits v: stomp or tackle
      const r = V[kind], t = take(v, r), keep = round100(t * r.pocket);
      a.worth += keep; spill(v.x, v.y, t - keep);
      v.stumbleT = V.stomp.stumble * (kind === 'stomp' ? 1 : 0.8); v.slow = V.stomp.slow; v.invulnT = V.stomp.invuln; v.slide = false; v.dashT = 0; v.leap = 0; v.charge = 0; v.st.hitBy++;
      if (v.vy > 0) v.vy = 0;
      a.st[kind === 'stomp' ? 'stomps' : 'tackles']++;
      ev(kind, a, { b: v, v: t, keep }); loseBag(v, a);
    }
    function hurt(a, kind) {
      if (a.invulnT > 0) return;
      const t = take(a, V.hurt); spill(a.x, a.y, t); a.stumbleT = C.hit.stumble; a.slow = C.hit.slow; a.invulnT = C.hit.invuln; a.leap = 0;
      ev('hurt', a, { v: t, kind });
    }
    function lose(a, kind) {   // gone from the road: pay for it, then dangle from Papa's cable above the pack
      const t = a.safeT > 0 ? 0 : take(a, V.lost); if (t) a.st.lost++;
      loseBag(a); ev(kind, a, { v: t });
      Object.assign(a, { hang: { t: 0, ph: 0 }, vy: 0, ground: null, slide: false, slideQ: false, fast: false, stumbleT: 0, slipT: 0, dashT: 0, leap: 0, charge: 0, coy: 0, buf: 0, hover: false, draft: null, y: V.hang.y });
    }
    function land(a, p) {
      const wasLeap = a.leap; a.y = p.y; a.vy = 0; a.ground = p; a.leap = 0; a.fast = false; a.hover = false;
      ev('land', a, { leap: wasLeap });
      if (a.slideQ && a.slideHeld) { a.slide = true; a.slideAge = 0; }
      a.slideQ = false;
      if (a.buf > 0) tryJump(a);
    }

    function move(a, dt) {
      for (const k of ['stumbleT', 'invulnT', 'dashT', 'slipT', 'coy', 'buf', 'safeT', 'lungeT', 'lungeWait']) if (a[k] > 0) a[k] -= dt;
      a.sinceJump += dt;
      if (a.hang) {
        const lo = S.edge + 46, hi = Math.max(lo + 60, S.lead + 50); a.hang.t += dt;
        a.x = lo + (hi - lo) * (0.5 - 0.5 * Math.cos(a.hang.t * V.hang.swing)); a.y = V.hang.y;
        if (a.hang.t > V.hang.max && roadAt(a.x + 40, 10)) dropIn(a);
        return;
      }
      const onRoad = a.ground && a.ground.k === 'ground';
      a.zone = onRoad && zoneAt(a.x, 'puddle') ? 'puddle' : null;
      if (a.zone && !a.wet) ev('splash', a); a.wet = !!a.zone;
      // running behind someone: slipstream and glow
      let near = null; for (const b of S.crew) if (b !== a && live(b)) { const d = b.x - a.x; if (d > V.draft.near && d < V.draft.far && (!near || d < near.x - a.x)) near = b; }
      a.draft = a.done || a.stumbleT > 0 ? null : near;
      if (a.draft && !a.leap && a.charge < 1 && (a.charge += dt / V.draft.charge) >= 1) { a.charge = 1; ev('glow', a); }
      let sp = S.base * (a.draft && !a.leap && a.draft.x - a.x > V.draft.settle ? 1 + V.draft.speed : 1);
      if (a.dashT > 0) sp *= V.chai.speed; else if (a.zone) sp *= P.puddleSlow;
      if (a.leap && !a.ground) sp *= a.leap === 2 ? V.stomp.carry : V.leap.speed;
      if (a.slide && a.lungeT > 0) sp *= V.tackle.lunge;
      if (a.stumbleT > 0) sp *= a.slow;
      if (S.bag.owner === a) sp *= V.bag.speed;
      if (a.pose > 0) sp *= a.brain.selfie[2];
      if (a.done && a.x > tr.end + 96 - a.done * 24) sp = 0;   // through the door: stand and wave
      for (const b of S.crew) if (b !== a && live(b) && Math.abs(b.x - a.x) < V.apart && Math.abs(b.y - a.y) < 30) sp += (a.x > b.x || (a.x === b.x && a.i > b.i) ? 1 : -1) * V.push;
      a.speed = sp;
      const px = a.x, py = a.y; a.prevY = py; a.x += sp * dt;
      if (a.ground) {
        const g = a.ground; a.y = g.y;
        if (a.x - 5 > g.x + g.w || a.x + 5 < g.x) { a.lastGround = g; a.ground = null; a.coy = P.coyote; a.vy = 0; }
        if (a.slide) { a.slideAge += dt; if (!a.ground || ((a.slideAge >= P.slideMax || (a.slideAge >= P.slideMin && !a.slideHeld)) && !under(a))) a.slide = false; }
        return;
      }
      const rising = a.vy > 0;
      if (rising && a.jumpHeld && a.holdT < P.holdMax) a.holdT += dt;
      if (a.fast && a.vy > 0) a.vy = 0;
      a.vy -= P.gravity * (rising && a.jumpHeld && a.holdT < P.holdMax ? P.holdGravity : 1) * (a.fast ? P.fastFall : 1) * dt;
      let ny = a.y + a.vy * dt;
      for (const p of tr.plats) {
        if (p.x > a.x + 40 || p.x + p.w < a.x - 40) continue;
        if (a.x + 5 < p.x || a.x - 5 > p.x + p.w) {
          if (p.k !== 'high' && px + hw <= p.x && a.x + hw > p.x && ny < p.y) { if (p.y - ny <= (a.dashT > 0 ? C.chai.ledge : P.ledge)) { land(a, p); ny = p.y; break; } a.x = p.x - hw; }
          continue;
        }
        if (a.vy <= 0 && a.y >= p.y - 6 && ny <= p.y) { land(a, p); ny = p.y; if (a.vy > 0) ny = a.y; break; }
      }
      if (!a.ground && a.dashT > 0 && a.vy <= 0 && ny <= 0) { ny = 0; a.vy = 0; a.hover = true; a.coy = P.coyote; a.fast = false; } else if (a.vy > 0) a.hover = false;
      if (a.hover) { if (a.ground) a.hover = false; else if (a.dashT < 0.05) a.dashT = 0.05; }
      a.y = ny;
      if (a.y < P.fellAt) lose(a, 'fall');
    }

    function fight() {
      for (const a of S.crew) {
        if (!live(a)) continue;
        for (const b of S.crew) {
          if (b === a || !live(b) || !live(a)) continue;
          const dx = b.x - a.x;
          if (!a.ground && a.vy < 0 && Math.abs(dx) < V.stomp.half && a.prevY >= b.y + V.stomp.headLo && a.y <= b.y + P.standH && a.y > b.y - 4) {
            if (!a.leap && a.safeT <= 0) { if (!b.slide) { a.vy = V.stomp.bounce * 0.75; a.holdT = 9; a.fast = false; ev('bonk', b, { b: a }); } continue; }   // no glow, no money: just a bounce
            if (b.slide || b.invulnT > 0) { if (b.slide && a.leap === 1 && a.missed !== b) { a.missed = b; b.st.dodges++; ev('dodge', b, { b: a }); } continue; }
            strike(a, b, 'stomp'); a.vy = V.stomp.bounce; a.holdT = 9; a.leap = 2; a.fast = false; a.slideQ = false; a.invulnT = Math.max(a.invulnT, 0.35);
          } else if (b.invulnT <= 0 && !b.slide && dx > -4 && dx < V.tackle.reach && Math.abs(b.y - a.y) < 22 && ((a.slide && a.lungeT > 0) || a.dashT > 0)) strike(a, b, 'tackle');
        }
        if (a.ground) a.missed = null;
      }
    }

    function collect(a, dt) {
      const cy = a.y + height(a) / 2, reach = P.pickup, mag = a.dashT > 0 ? V.chai.magnet : 0;
      for (const it of tr.items) {
        const dx = it.x - a.x; if (dx > 700) break;   // laid down in order, give or take one piece of road
        if (it.got || Math.abs(dx) > 90) continue;
        const dy = it.y - cy, d = Math.hypot(dx, dy);
        if (mag && d < mag && d > 1) { const m = Math.min(d, 560 * dt); it.x -= dx / d * m; it.y -= dy / d * m; }
        if (Math.abs(dx) >= reach || Math.abs(dy) >= reach + (a.slide ? 0 : 6)) continue;
        it.got = 1;
        if (it.t === 'chai') { a.dashT = V.chai.seconds; a.stumbleT = 0; ev('chai', a); }
        else { const v = it.t === 'pay' ? round100(coin * V.gold) : coin; a.worth += v; a.st.coins++; ev(it.t, a, { x: it.x, y: it.y, v }); }
      }
      for (const d of S.drops) if (!d.got && d.t > V.spill.wait && Math.abs(d.x - a.x) < reach && Math.abs(d.y - cy) < reach + 6) { d.got = true; a.worth += d.v; ev('pick', a, { x: d.x, y: d.y, v: d.v }); }
      const l = S.bag.loose; if (l && Math.abs(l.x - a.x) < reach && Math.abs(l.y - cy) < reach + 10) { S.bag.loose = null; S.bag.owner = a; a.st.bags++; ev('bag', a); }
    }

    function things(a) {
      const top = a.y + height(a), dash = a.dashT > 0, hit = (x0, x1, y0, y1) => a.x + hw > x0 && a.x - hw < x1 && top > y0 && a.y < y1;
      for (const b of tr.things) {
        if (b.dead || Math.abs(b.x - a.x) > 130) continue;
        if (b.t === 'bug') {
          if (!hit(b.x - 11, b.x + 11, b.y, b.y + b.h)) continue;
          if (dash || (a.vy < 0 && a.prevY >= b.y + b.h * 0.45)) {
            b.dead = true; a.worth += coin * 2; ev('squash', a, { x: b.x, v: coin * 2 });
            if (!dash) { a.vy = P.bounce; a.holdT = 0; a.fast = false; a.slideQ = false; }
          } else if (a.invulnT <= 0) { b.dead = true; hurt(a, 'bug'); }
        } else if (b.t === 'banner') {
          if (b.torn || !hit(b.x, b.x + b.w, b.y, b.y + b.h)) continue;
          if (dash) { b.torn = true; ev('smash', a, { x: b.x }); } else if (a.invulnT <= 0) { b.torn = true; hurt(a, 'banner'); }
        } else if (b.t === 'rope') {
          // whoever holds a jump into the bag first has it; everyone else has to take it off them
          if (!b.used && !a.ground && hit(b.x - V.bag.reach, b.x + V.bag.reach, V.bag.y[0], V.bag.y[1])) { b.used = true; S.bag = { owner: a, t: V.bag.seconds, tick: 0, loose: null }; a.st.bags++; ev('bag', a); }
        } else if (b.t === 'door' && a.x >= b.x && !a.done) {
          a.done = ++S.crossed; const v = V.door[a.done - 1] || 0; a.worth += v; if (S.crossed === 1) S.lastT = V.lastCall; ev('door', a, { v, place: a.done });
        }
      }
    }

    // ---- rivals: they see the same road, press the same two buttons, and answer other people's moves only after `react` seconds
    function flight(v, hold, dy) {
      let y = 0, vy = v, t = 0, h = 0; const dt = 1 / 120;
      while (t < 3) { const up = vy > 0, on = up && h < hold && h < P.holdMax; if (up && h < hold) h += dt; vy -= P.gravity * (on ? P.holdGravity : 1) * dt; y += vy * dt; t += dt; if (vy < 0 && y <= dy) return t; }
      return t;
    }
    // how far ahead a glowing jump comes down on b's head: [quick tap, long hold]
    S.reach = (a, b) => [0.03, 0.3].map(h => flight(jumpV(a), h, P.standH - 8) * (S.base * V.leap.speed - b.speed));
    // the head a glowing runner can reach right now. No head in reach: the glow is kept and a jump is just a jump
    S.target = a => {
      let best = null; if (a.charge < 1 || a.done) return best;
      for (const b of S.crew) if (b !== a && live(b) && b.x > a.x && b.invulnT <= 0.4) { const r = S.reach(a, b), d = b.x - a.x; if (d > r[0] - 14 && d < r[1] + 14 && (!best || d < best.d)) best = { b, d, long: d > (r[0] + r[1]) / 2 }; }
      return best;
    };
    function mind(a) {
      const B = a.brain, Q = mulberry((o.seed ^ (a.i * 7919 + 13)) >>> 0), notes = new Map(), H = [0.03, 0.1, 0.18, 0.3];
      let jumpEnd = -1, slideX = null, slideEnd = -1, rest = 0, plan = null, dropAt = null, selfieAt = B.selfie ? B.selfie[0] * (0.6 + Q()) : Infinity, seen = {}, tried = 0;
      const note = (k, f) => { if (!notes.has(k)) notes.set(k, f()); return notes.get(k); };
      const off = k => note('j' + k, () => 1 + (Q() * 2 - 1) * B.jit), skip = k => note('m' + k, () => Q() < B.miss), slow = () => B.react[0] + Q() * (B.react[1] - B.react[0]);
      const jump = (h, glow) => { S.pressJump(a); jumpEnd = S.time + h; rest = jumpEnd + 0.05; plan = null; };
      const slideFor = t => { S.pressSlide(a, false); slideEnd = S.time + t; };
      const jumpFor = (need, dy) => { let h = 0.03; for (const c of H) { h = c; if (flight(jumpV(a), c, dy || 0) >= need) break; } jump(h); };
      return () => {
        const t = S.time, x = a.x;
        if (a.jumpHeld && t >= jumpEnd) S.releaseJump(a);
        if (a.slideHeld && (slideX != null ? x > slideX : t >= slideEnd)) { S.releaseSlide(a); slideX = null; }
        if (a.pose > 0) a.pose -= 1 / 120;
        if (a.done) return;
        const foes = S.crew.filter(b => b !== a && live(b));
        if (a.hang) {   // over somebody's head? let go
          if (dropAt == null) dropAt = V.hang.wait + slow() + Q() * 0.5;
          if (a.hang.t > dropAt && roadAt(x + 40, 12) && (a.hang.t > V.hang.max - 0.3 || foes.some(b => Math.abs(b.x - x + (Q() - 0.5) * B.aim) < 14 && Q() < 0.5))) S.pressJump(a);
          return;
        }
        dropAt = null;
        // answer to rivals' moves: noticed now, acted on after a human delay
        for (const b of foes) {
          if (b.ground) { seen[b.i] = 0; continue; }
          if (seen[b.i]) continue; seen[b.i] = 1;
          const d = x - b.x;
          if ((b.leap || b.vy < -300) && d > -10 && d < 110 && Q() < B.dodge) plan = { t: t + slow(), k: 'duck' };
          else if (B.copy && !plan && Math.abs(d) < 190 && b.vy > 0 && Q() < B.copy) plan = { t: t + slow(), k: 'copy' };
        }
        if (!a.ground || a.slide || t < rest) return;
        if (plan && plan.k === 'duck' && t >= plan.t) { plan = null; slideFor(0.42); return; }
        const sp = a.speed * (S.target(a) ? V.leap.speed : 1), g = a.ground, end = g.x + g.w, de = end - x;
        // the road first: holes, puddles, banners, bugs
        let next = null; for (const p of tr.plats) if (p.k !== 'high' && p !== g && p.x >= end - 1 && p.x < end + 400 && (!next || p.x < next.x)) next = p;
        const gap = next ? next.x - end : 0, ge = 'e' + Math.round(g.bx || g.x);
        if (g.k !== 'high' && gap > 8 && de < (a.speed * 0.07 + 8) * off(ge) && !skip(ge)) { const mv = next.mv; jumpFor((de + gap + 16 + (mv && mv.ax === 'x' ? mv.amp : 0)) / sp + 0.03, next.y - g.y + (mv && mv.ax === 'y' ? mv.amp : 0)); return; }
        for (const z of tr.zones) if (z.t === 'puddle' && z.x > x && z.x - x < (a.speed * 0.06 + 8) * off('z' + z.x) && !skip('z' + z.x)) { jumpFor((z.x - x + z.w + 12) / sp + 0.03, 0); return; }
        let best = null, busy = de < 90 && gap > 8;
        for (const b of tr.things) {
          if (b.dead || b.torn || b.used || b.t === 'door') continue; const dx = b.x - x; if (dx < -30 || dx > 230) continue;
          if (b.t !== 'rope' && dx < 110) busy = true;
          if (b.t === 'bug' && dx < 0) continue;
          if (b.t === 'rope' && (dx < 0 || note('r' + b.x, () => Q() > B.rope))) continue;
          if (!best || dx < best.x - x) best = b;
        }
        if (best && !skip('t' + best.x)) {
          const dx = best.x - x, k = off('t' + best.x);
          if (best.t === 'bug' && dx < sp * 0.47 * (0.8 + 0.2 * k)) { jump(0.2); return; }
          if (best.t === 'banner' && dx < (a.speed * 0.1 + 16) * k) { slideX = best.x + best.w + hw + 6; S.pressSlide(a, false); return; }
          if (best.t === 'rope' && dx < sp * 0.3 * k) { jump(0.32); return; }
        }
        if (plan && plan.k === 'copy') { if (t >= plan.t) { plan = null; jump(0.12); } return; }
        // then the rivals: crouch (the tell), then leap for the head in front
        const fwd = foes.filter(b => b.x > x).sort((p, q) => (B.shark ? (S.bag.owner === q) - (S.bag.owner === p) || q.worth - p.worth : 0) || p.x - q.x);
        const reach = (b, h) => flight(jumpV(a), h, P.standH - 8) * (S.base * (1 + V.draft.speed) * V.leap.speed - b.speed);
        if (plan && plan.k === 'leap') {
          a.tell = 1; const b = plan.b;
          if (!live(b) || busy && Q() < 0.02) { plan = null; a.tell = 0; return; }
          if (t >= plan.t) { const want = b.x - x + plan.err; let h = H[0]; for (const c of H) if (Math.abs(reach(b, c) - want) < Math.abs(reach(b, h) - want)) h = c; a.tell = 0; jump(h); }
          return;
        }
        a.tell = 0;
        if (t > tried) {
          tried = t + 0.25;
          if (a.charge >= 1 && !busy) for (const b of fwd) { const d = b.x - x; if (b.invulnT > 0.5 || d < reach(b, 0.03) - 14 || d > reach(b, 0.3) + 8) continue; if (Q() < B.leap * 0.6) { plan = { t: t + B.tell, k: 'leap', b, err: (Q() * 2 - 1) * B.aim }; break; } }
          if (!plan && a.lungeWait <= 0 && !busy && fwd.some(b => b.x - x < 30 && b.ground && b.invulnT <= 0) && Q() < B.tackle * 0.5) { slideFor(0.42); return; }
        }
        if (t > selfieAt && !busy) { selfieAt = t + B.selfie[0] * (0.7 + Q() * 0.6); a.pose = B.selfie[1]; ev('selfie', a); }
      };
    }

    S.step = dt => {
      if (S.over) return;
      S.time += dt;
      for (const p of tr.plats) if (p.mv) { const s = Math.sin(S.time * 6.283 / p.mv.per + p.mv.ph) * p.mv.amp; if (p.mv.ax === 'x') p.x = p.bx + s; else p.y = p.by + s; }
      for (const b of tr.things) if (b.t === 'bug' && !b.dead) { if (b.vx && Math.abs(b.x + b.vx * dt - b.home) < 40) b.x += b.vx * dt; }
      S.base = v0 * (1 + V.rampUp * S.progress());
      if ((S.prune = (S.prune || 0) + dt) > 2) {
        S.prune = 0; const cut = S.edge - 260, held = S.crew.map(a => a.ground);
        tr.plats = tr.plats.filter(p => p.x + p.w > cut || held.includes(p)); tr.items = tr.items.filter(i => i.x > cut && !i.got);
        tr.things = tr.things.filter(q => q.x > cut && !q.dead); tr.zones = tr.zones.filter(z => z.x + z.w > cut); tr.labels = tr.labels.filter(l => l.x + l.w > cut);
      }
      for (const a of S.crew) if (a.mind) a.mind();
      for (const a of S.crew) move(a, dt);
      fight();
      for (const a of S.crew) if (live(a)) { things(a); if (live(a)) collect(a, dt); }
      for (const d of S.drops) {
        d.t += dt; if (d.still) continue; d.x += d.vx * dt; d.vy -= 900 * dt; const ny = d.y + d.vy * dt;
        const p = d.vy < 0 && tr.plats.find(q => d.x >= q.x && d.x <= q.x + q.w && d.y >= q.y + 8 && ny <= q.y + 10);
        if (p) { d.y = p.y + 10; if (d.bounced) d.still = true; else { d.bounced = true; d.vy = 150; d.vx *= 0.35; } } else d.y = ny;
      }
      if (S.drops.length) S.drops = S.drops.filter(d => !d.got && d.t < V.spill.life && d.y > -90);
      const b = S.bag;
      if (b.owner || b.loose) { b.t -= dt; if (b.owner && (b.tick += dt) >= V.bag.tick) { b.tick -= V.bag.tick; const v = round100(V.bag.perSecond * V.bag.tick); b.owner.worth += v; ev('drip', b.owner, { v }); } if (b.t <= 0 || b.owner && b.owner.done) { if (b.owner) ev('bagend', b.owner); b.owner = b.loose = null; } }
      // the edge: everybody's runway. It keeps its distance from the leader, so whoever drops off the back goes down with the road
      const f = S.progress(), E = V.edge, span = E.span[0] + (E.span[1] - E.span[0]) * f, on = S.crew.filter(live);
      S.lead = on.length ? Math.max(...on.map(a => a.x)) : S.lead + S.base * dt;
      S.edge = S.crossed ? S.edge + S.base * 0.5 * dt : Math.max(S.edge + S.base * E.min * dt, Math.min(S.lead - span, S.edge + S.base * E.max * dt));
      for (const a of on) if (a.x < S.edge) lose(a, 'edge');
      if (S.crossed && ((S.lastT -= dt) <= 0 || S.crew.every(a => a.done))) S.over = true;
    };
    S.edge = -V.edge.span[0] * 0.6; S.lead = Math.max(...S.crew.map(a => a.x));
    return S;
  }

  const lakh = v => '\u20b9' + (v / 1e5).toFixed(1) + ' L', short = v => '\u20b9' + (v >= 1e5 ? (v / 1e5).toFixed(1) + ' L' : Math.round(v / 1000) + 'k');
  const VS_SAY = {
    stomp: ['Synergy!', 'Acqui-hired!', 'Hostile takeover!', 'Market share!', 'Disrupted!'], ouch: ['Arre!', 'Mera burn rate!', 'Lawyer bulao!', 'Cheating hai!'],
    tackle: ['Side please!', 'Pivot!', 'Excuse me, founder!'], dodge: ['Missed!', 'Due diligence!'], selfie: ['Humbled to announce...', 'Ek selfie...', 'Reel bana raha hoon'], snatch: ['Term sheet mera!', 'Funding secured!']
  };
  // ---- versus: who to run against
  function versusMenu(stage, api, go) {
    const s = load(), V = cfg().versus, root = KV.el('div', 'startup-root startup-vs'); let n = 1;
    api.hud([['Versus', 'won ' + sum(s.vs.won)], ['Lost', sum(s.vs.lost)]]);
    const cnt = KV.el('div', 'startup-count', '<span>Rivals</span>');
    [1, 2, 3].forEach(k => { const b = button('', k, () => { n = k; [...cnt.querySelectorAll('button')].forEach((x, i) => x.setAttribute('aria-pressed', String(i + 1 === n))); KV.sfx('tap'); }); b.setAttribute('aria-pressed', String(k === n)); b.setAttribute('aria-label', k + (k > 1 ? ' rivals' : ' rival')); cnt.append(b); });
    root.append(KV.el('h4', 'startup-twist', 'Same road, same money, no manners'), cnt);
    V.bots.forEach((_, i) => {
      const r = RIVALS[i], b = button('startup-rival', '<b>' + r.name + '</b><em>' + r.grade + '</em><small>' + r.habit + (s.vs.won[i] + s.vs.lost[i] ? ' <b style="font-size:inherit">Won ' + s.vs.won[i] + ', lost ' + s.vs.lost[i] + '.</b>' : '') + '</small>', () => go({ mode: 'versus', lvl: i, n }));
      b.style.borderLeftColor = r.shirt; root.append(b);
    });
    const duel = button('startup-rival', '<b>Two players, this phone</b><em>Dost</em><small>Left half against right half. Keyboard: W and S against the arrows.</small>', () => go({ mode: 'versus', duel: true }));
    duel.style.borderLeftColor = '#e8327c';
    root.append(duel, button('btn alt startup-wide', 'Back to menu', () => go({ menu: true })));
    stage.appendChild(root);
    return { destroy() { root.remove(); } };
  }

  // ---- one versus match: canvas, input, feedback. The rules are in vsSim.
  function versus(stage, api, q, go) {
    const C = cfg(), V = C.versus, Z = V.zoom, SW = C.view.w, SH = C.view.h, W = SW / Z, GY = C.view.groundY, DY = C.view.dashY, TOP = V.groundAt - GY * Z, PANEL = TOP + DY * Z, D = KV.draw, ink = '#06222a', duel = !!q.duel;
    const seed = q.seed != null ? q.seed : vsSeed(q.lvl || 0, q.n || 1), friend = !duel && api.challenge && api.challenge.seed === seed ? api.challenge : null;
    const calm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches), coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    const crew = duel ? [{ name: 'Player 1', tag: 'P1', shirt: '#e8327c', brain: null }, { name: 'Player 2', tag: 'P2', shirt: '#7fc8e8', brain: null }] : vsCrew(q.lvl, q.n);
    const S = vsSim(C, { seed, crew }), me = S.crew[0], human = a => !a.brain, venue = vsVenue(seed), theme = MONTHS[venue.month], seen = load().vs.seen;
    const root = KV.el('div', 'startup-root startup-play'), { canvas, ctx: g, toLocal } = KV.makeCanvas(root, SW, SH);
    canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', 'Startup Kalesh versus: run, leap on rivals, slide under their leaps, reach the door with the most money');
    const pauseBtn = button('startup-pause', '<i></i><i></i>', () => setPaused(!paused)); pauseBtn.tabIndex = -1; pauseBtn.setAttribute('aria-label', 'Pause');
    const panel = KV.el('div', 'startup-panel'); panel.hidden = true;
    panel.append(KV.el('h4', '', 'Paused'), button('btn startup-wide', 'Resume', () => setPaused(false)),
      button('btn alt startup-wide', 'Restart this match', () => go(Object.assign({}, q, { seed }))), button('btn alt startup-wide', 'Leave match', () => go({ view: 'versus' })));
    root.append(pauseBtn, panel); stage.appendChild(root);
    const { at, sx, sy, hash, runner, skyline, platform, thing, item } = painter(g, C, { W, theme, calm, door: 'DEMO DAY', rope: () => 'FUNDING BAG' });

    let card = true, paused = false, ended = false, acc = 0, anim = 0, cam = -60, shake = 0, stopT = 0, overT = 0, coinT = 0, toast = null, usedKeys = false, taught = seen > 2;
    const parts = [], floats = [], debris = [], says = [], land = S.crew.map(() => 9), flash = S.crew.map(() => 0), rowY = S.crew.map((_, i) => i), shown = S.crew.map(a => a.worth);
    function setPaused(p) { if (ended || card) return; paused = p; panel.hidden = !p; pauseBtn.blur(); if (p) panel.querySelector('button').focus(); }
    const puff = (x, y, n, col, sp) => { if (calm) n = Math.min(n, 2); for (let i = 0; i < n; i++) parts.push({ x, y, vx: KV.rand(-sp, sp) + 60, vy: KV.rand(sp * 0.2, sp), t: 0, life: KV.rand(0.3, 0.6), col, r: KV.rand(2, 4.5) }); };
    const float = (s, x, y, col, size) => { floats.push({ s, x, y, t: 0, col: col || '#fff1cf', size: size || 16 }); if (floats.length > 14) floats.shift(); };
    const say = (a, list) => { const o = says.find(s => s.a === a); if (o) says.splice(says.indexOf(o), 1); says.push({ a, s: KV.pick(list), t: 1.1 }); if (says.length > 2) says.shift(); };

    // ---- input: the campaign's two moves. Two players own half the screen each.
    const touches = new Map(), whose = e => (duel ? S.crew[toLocal(e).x < SW / 2 ? 0 : 1] : me);
    const onDown = e => {
      if (paused || ended) return; e.preventDefault();
      if (card) { card = false; KV.sfx('tap'); return; }
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* not capturable */ }
      const a = whose(e); touches.set(e.pointerId, { a, y: e.clientY, slide: false }); S.pressJump(a);
    };
    const onMove = e => { const t = touches.get(e.pointerId); if (t && !t.slide && e.clientY - t.y > 20) { t.slide = true; S.releaseJump(t.a); S.pressSlide(t.a, true); } };
    const onUp = e => { const t = touches.get(e.pointerId); if (!t) return; touches.delete(e.pointerId); const same = [...touches.values()].filter(o => o.a === t.a); if (t.slide) { if (!same.some(o => o.slide)) S.releaseSlide(t.a); } else if (!same.some(o => !o.slide)) S.releaseJump(t.a); };
    const wires = [['pointerdown', onDown], ['pointermove', onMove], ['pointerup', onUp], ['pointercancel', onUp]];
    wires.forEach(([n, f]) => canvas.addEventListener(n, f));
    const PAD = duel ? [{ j: ['w'], s: ['s'] }, { j: ['arrowup'], s: ['arrowdown'] }] : [{ j: [' ', 'arrowup', 'w'], s: ['arrowdown', 's'] }];
    const held = PAD.map(() => ({ j: false, s: false }));
    const keys = KV.keys(k => {
      if (card) { if ([' ', 'enter', 'w', 's', 'arrowup', 'arrowdown'].includes(k)) { card = false; usedKeys = true; KV.sfx('tap'); } return; }
      if (k === 'escape' || k === 'p') return setPaused(!paused);
      if (paused && k === ' ') { const b = document.activeElement; if (b && panel.contains(b)) b.click(); return; }
      if (paused || ended) return;
      PAD.forEach((p, i) => { if (p.j.includes(k)) { usedKeys = true; held[i].j = true; S.pressJump(S.crew[i]); } else if (p.s.includes(k)) { usedKeys = true; held[i].s = true; S.pressSlide(S.crew[i], false); } });
    });
    const poll = () => PAD.forEach((p, i) => { if (held[i].j && !p.j.some(k => keys.down.has(k))) { held[i].j = false; S.releaseJump(S.crew[i]); } if (held[i].s && !p.s.some(k => keys.down.has(k))) { held[i].s = false; S.releaseSlide(S.crew[i]); } });
    const onHide = () => { if (document.hidden) setPaused(true); };
    document.addEventListener('visibilitychange', onHide);

    const jolt = n => { shake = Math.max(shake, C.ui.shake * n); }, tell = (s, t, col) => { toast = { s, t: t || 1.6, col: col || '#f5b700' }; };
    function react(e) {
      const a = e.a, mine = human(a), b = e.b, hurtMe = b && human(b) && !duel, x = a.x, y = a.y;
      switch (e.k) {
        case 'jump': if (mine) KV.sfx('tap'); puff(x, y, 2, 'rgba(255,241,207,.7)', 60); break;
        case 'leap': if (mine) KV.sfx('good'); puff(x, y, 7, '#f5b700', 130); break;
        case 'land': land[a.i] = 0; puff(x, y, e.leap ? 5 : 2, 'rgba(255,241,207,.6)', 60); break;
        case 'slide': puff(x - 8, y + 2, 4, 'rgba(255,241,207,.6)', 70); break;
        case 'glow': if (mine) KV.sfx('tick'); break;
        case 'user': case 'pay': case 'pick': if (mine) { if (coinT <= 0) { KV.sfx(e.k === 'user' ? 'tick' : 'coin'); coinT = 0.05; } if (e.k !== 'user') { const f = floats.find(o => o.sum && o.a === a && o.t < 0.5); if (f) { f.sum += e.v; f.s = '+' + short(f.sum); f.t = 0; f.x = e.x; } else { float('+' + short(e.v), e.x, e.y + 14, '#ffe08a', 14); Object.assign(floats[floats.length - 1], { sum: e.v, a }); } } } puff(e.x, e.y, 2, e.k === 'user' ? '#7fe3d0' : '#f5b700', 80); break;
        case 'squash': if (mine) KV.sfx('good'); puff(e.x, 10, 8, '#e8327c', 140); if (mine) float('+' + short(e.v), e.x, 30, '#b9ffd9'); break;
        case 'chai': if (mine) { KV.sfx('good'); } float('CHAI!', x, y + 70, '#f5b700', 18); puff(x, y + 20, 9, '#fff1cf', 140); break;
        case 'stomp': case 'tackle': {
          const big = e.k === 'stomp'; puff(b.x, b.y + 30, big ? 14 : 8, b.shirt, 190); flash[b.i] = 0.25;
          if (mine || human(b)) { KV.sfx(hurtMe ? 'bad' : big ? 'win' : 'good'); if (!calm) stopT = big ? 0.07 : 0.03; jolt(big ? 1.2 : 0.7); }
          float('-' + short(e.v), b.x, b.y + 74, human(b) ? '#ff8f7a' : '#fff1cf', human(b) || mine ? 20 : 14); if (mine) float('+' + short(e.keep), a.x, a.y + 100, '#b9ffd9', 18);
          say(big && Math.random() < 0.5 ? b : a, big ? (says.length && says[0].a === a ? VS_SAY.ouch : VS_SAY.stomp) : VS_SAY.tackle); break;
        }
        case 'bonk': if (human(b) || mine) KV.sfx('tap'); puff(a.x, a.y + 44, 3, '#fff1cf', 90); break;
        case 'dodge': float('DODGED', a.x, a.y + 50, '#b9ffd9', mine ? 19 : 13); if (mine) KV.sfx('good'); break;
        case 'snatch': float('BAG SNATCHED', a.x, a.y + 122, '#f5b700', 17); if (mine || hurtMe) KV.sfx(mine ? 'coin' : 'bad'); say(a, VS_SAY.snatch); break;
        case 'bag': tell(mine && !duel ? 'You have the funding bag. Everyone wants it.' : a.tag + ' has the funding bag. Leap on it!', 2, a.shirt); KV.sfx(mine ? 'win' : 'tick'); break;
        case 'drip': if (mine) KV.sfx('tick'); puff(a.x - 6, a.y + 44, 2, '#f5b700', 90); break;
        case 'bagend': float('Bag empty', a.x, a.y + 80, '#fff1cf', 14); break;
        case 'hurt': if (mine) { KV.sfx('bad'); jolt(0.8); } float('-' + short(e.v), x, y + 66, '#ff8f7a', mine ? 18 : 13); puff(x, y + 20, 7, '#ff8f7a', 140); break;
        case 'fall': case 'edge': if (e.v) float('-' + short(e.v), Math.max(x, cam + 40), 40, '#ff8f7a', mine ? 20 : 14); if (mine) { KV.sfx('bad'); jolt(1.2); } if (e.k === 'edge') { tell(mine && !duel ? 'Out of runway! Papa\u2019s cable has you.' : a.tag + ' ran out of runway', 1.4, a.shirt); puff(S.edge, 10, 10, '#e8327c', 160); } break;
        case 'drop': puff(x, y, 5, '#fff1cf', 90); if (mine) KV.sfx('tap'); break;
        case 'splash': puff(x, 2, 6, '#9fd8f5', 110); break;
        case 'smash': puff(e.x, 50, 8, '#fff1cf', 160); break;
        case 'selfie': say(a, VS_SAY.selfie); break;
        case 'door': KV.sfx(mine ? 'win' : 'tick'); float((e.v ? '+' + short(e.v) : 'Door!'), a.x, 120, '#f5b700', 20); if (e.place === 1) tell(a.tag + (a.tag === 'YOU' ? ' are' : ' is') + ' first through the door: +' + short(e.v), 2.5, a.shirt); break;
      }
    }

    function finish() {
      if (ended) return; ended = true;
      const rank = S.crew.slice().sort((a, b) => b.worth - a.worth || a.i - b.i), win = rank[0], tie = rank[1].worth === win.worth, score = Math.round(me.worth);
      const stats = rank.map((a, i) => [(i + 1) + '. ' + a.name, lakh(a.worth) + ' \u00b7 ' + a.st.stomps + (a.st.stomps === 1 ? ' leap' : ' leaps') + ' landed']);
      const s = load(); s.vs.seen++;
      pending = Object.assign({}, q, { seed: undefined });
      if (duel) {
        KV.store.set(KEY, s);
        return api.end({ versus: true, won: true, score: Math.round(win.worth), display: '\u20b9' + (S.crew[0].worth / 1e5).toFixed(1) + ' - ' + (S.crew[1].worth / 1e5).toFixed(1) + ' L', title: tie ? 'Barabari ka kalesh' : win.name + ' wins', sub: 'Versus \u00b7 two players',
          blurb: tie ? 'Same money. Merge the companies, fight over the name.' : 'The loser is now "Head of Growth" at the winner\u2019s company.', stats, nextLabel: 'Rematch' });
      }
      const won = win === me && !tie, chief = S.crew[1]; s.vs[won ? 'won' : 'lost'][q.lvl]++; KV.store.set(KEY, s);
      const res = { versus: true, won: friend ? score > friend.score : won, score, display: money(score), sub: 'Versus \u00b7 ' + chief.name + (q.n > 1 ? ' +' + (q.n - 1) : ''), nextLabel: 'Rematch', challenge: { seed, score },
        stats: stats.concat([['Hits you took', me.st.hitBy], ['Leaps you slid under', me.st.dodges], ['Times Papa caught you', me.st.lost], ['Funding bags held', me.st.bags]]) };
      if (friend) {
        const d = score - friend.score; pending = { mode: 'versus', seed, lvl: q.lvl, n: q.n, ch: friend.seed + '.' + friend.score };
        Object.assign(res, { title: d > 0 ? 'You beat your friend' : d ? 'Your friend wins' : 'Dead level with your friend', nextLabel: 'Play this match again', blurb: 'You ' + money(score) + ', friend ' + money(friend.score) + '. ' + (d > 0 ? 'Send it back and wait for the excuses.' : d ? money(-d) + ' short. Same road, same rivals, no excuses.' : 'Nobody gets the bean bag.'), note: won ? 'You also out-ran every rival.' : win.name + ' won the road itself with ' + money(win.worth) + '.' });
      } else {
        const place = rank.indexOf(me);
        Object.assign(res, { title: won ? 'Market Leader' : place === 0 ? 'Barabari ka kalesh' : place === 1 && q.n > 1 ? 'Second Mover Advantage' : 'Acquired For Parts',
          blurb: won ? chief.name + ' is telling everyone it was a strategic exit.' : win.name + ' bought your beanbags, cash.',
          note: me.st.hitBy > me.st.stomps ? 'They landed on you more than you landed on them. Slide when someone leaps.' : won ? 'Fear is a business model.' : 'Behind is good: run in their wind until you glow, then leap.' });
      }
      api.end(res);
    }

    // ---- drawing
    function tagPill(a, x, y) {
      g.font = '800 13px "Baloo 2", system-ui, sans-serif'; const w = g.measureText(a.tag).width + 10;
      D.rr(g, x - w / 2, y - 9, w, 17, 5, human(a) ? '#fff1cf' : ink, a.shirt); D.text(g, a.tag, x, y + 0.5, 13, human(a) ? ink : a.shirt, 'center', 800);
    }
    function moneyBag(x, y, r, f) {
      g.fillStyle = '#35b37a'; g.beginPath(); g.ellipse(x, y, r, r * 0.92, 0, 0, 7); g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke(); D.rr(g, x - r * 0.35, y - r * 1.3, r * 0.7, r * 0.5, 2, '#35b37a', ink);
      D.text(g, '\u20b9', x, y + 1, r * 1.15, ink, 'center', 800);
      if (f != null) { g.strokeStyle = '#f5b700'; g.lineWidth = 3.5; g.beginPath(); g.arc(x, y - 1, r + 5, -1.57, -1.57 + 6.283 * KV.clamp(f, 0, 1)); g.stroke(); }
    }
    function founder(a, t) {
      const x = sx(a.x), y = sy(a.y) + (a.i - (S.crew.length - 1) / 2) * 3.5, has = S.bag.owner === a;
      if (a.hang) {   // Papa's cable, and where a drop would land
        g.strokeStyle = '#fff1cf'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y - 44); g.lineTo(x, -TOP / Z); g.stroke();
        const ok = S.roadAt(a.x + 40, 0); g.strokeStyle = ok ? a.shirt : '#ff8f7a'; g.lineWidth = 3; g.setLineDash([4, 7]); g.beginPath(); g.moveTo(x + 4, y + 6); g.lineTo(x + 36, GY - 4); g.stroke(); g.setLineDash([]);
        g.beginPath(); g.ellipse(x + 40, GY - 1, 16, 5, 0, 0, 7); g.stroke();
        runner(x, y, { pose: 'fall', phase: 0, shirt: a.shirt, tilt: Math.sin(t * 4) * 0.2 }); tagPill(a, x + 34, y - 30); return;
      }
      if (a.charge >= 1 && !a.done) {   // the glow: this one can leap
        const r = 27 + (calm ? 0 : Math.sin(t * 12) * 3); g.fillStyle = 'rgba(245,183,0,.34)'; g.beginPath(); g.ellipse(x, y - 24, r, r + 9, 0, 0, 7); g.fill(); g.strokeStyle = '#f5b700'; g.lineWidth = 3; g.stroke();
      } else if (a.charge > 0.05 && a.draft) { g.strokeStyle = 'rgba(245,183,0,.9)'; g.lineWidth = 4; g.beginPath(); g.arc(x, y - 24, 29, -1.57, -1.57 + 6.283 * a.charge); g.stroke(); }
      if (a.draft && !calm && a.ground) { g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2; g.beginPath(); for (let i = 0; i < 3; i++) { const k = (t * 3 + i * 0.37 + a.i * 0.2) % 1, X = x + 34 - k * 62; g.moveTo(X, y - 10 - i * 13); g.lineTo(X - 14, y - 10 - i * 13); } g.stroke(); }
      if (a.leap && !a.ground && !calm) { g.strokeStyle = a.shirt; g.lineWidth = 4; g.globalAlpha = 0.6; g.beginPath(); for (let i = 0; i < 3; i++) { g.moveTo(x - 14, y - 10 - i * 12); g.lineTo(x - 38, y - 6 - i * 12); } g.stroke(); g.globalAlpha = 1; }
      if (a.invulnT > 0 && !calm && Math.floor(t * 16) % 2 === 0) g.globalAlpha = 0.45;
      const crouch = a.tell ? 1.1 : 0, pose = a.slide ? 'slide' : a.done && a.x > S.tr.end + 20 ? 'fall' : a.ground || a.hover ? 'run' : a.vy > 0 ? 'jump' : 'fall';
      if (has) moneyBag(x - 15, y - (a.slide ? 22 : 34), 11, S.bag.t / V.bag.seconds);
      runner(x, y, { pose, phase: a.x / 11, shirt: flash[a.i] > 0 ? '#ffffff' : a.dashT > 0 ? '#fff1cf' : a.shirt, squash: calm ? crouch : Math.max(crouch, Math.max(0, 1 - land[a.i] / 0.14) * 0.8, flash[a.i] * 5), tilt: a.stumbleT > 0 ? -0.55 : a.leap === 1 ? 0.25 : 0 });
      g.globalAlpha = 1;
      if (a.pose > 0) { g.strokeStyle = ink; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 6, y - 30); g.lineTo(x + 26, y - 50); g.stroke(); D.rr(g, x + 21, y - 66, 12, 19, 3, ink, '#fff1cf'); }
      tagPill(a, x, y - (a.slide ? 36 : 62));
      if (a.tell) { g.fillStyle = '#e8327c'; g.beginPath(); g.arc(x, y - 84, 12, 0, 7); g.fill(); g.strokeStyle = '#fff1cf'; g.lineWidth = 2; g.stroke(); D.text(g, '!', x, y - 83, 18, '#fff1cf', 'center', 800); }
    }
    // the head you can reach right now, and how long to hold for it: short arrow is a tap, long arrow is a hold
    function reachMark(a, t) {
      const best = a.ground && S.target(a); if (!best) return;
      const x = sx(best.b.x), y = sy(best.b.y) - 78 + (calm ? 0 : Math.sin(t * 12) * 3), h = best.long ? 40 : 20;
      g.strokeStyle = ink; g.lineWidth = 9; g.lineCap = g.lineJoin = 'round';
      for (let i = 0; i < 2; i++) { g.beginPath(); g.moveTo(x, y - h); g.lineTo(x, y); g.moveTo(x - 9, y - 9); g.lineTo(x, y); g.lineTo(x + 9, y - 9); g.stroke(); g.strokeStyle = a.shirt; g.lineWidth = 5; }
    }

    function edge(t) {
      const x = sx(S.edge); if (x < -40) return;
      g.fillStyle = '#041a20'; g.fillRect(-30, GY - 2, x + 30, DY - GY + 2);
      for (const d of debris) { g.save(); g.translate(sx(d.x), sy(d.y)); g.rotate(d.r); g.fillStyle = d.c; g.fillRect(-d.s / 2, -d.s / 2, d.s, d.s * 0.7); g.restore(); }
      const f = calm ? 0 : Math.sin(t * 22) * 2;
      g.fillStyle = '#e8327c'; g.beginPath(); g.moveTo(x - 4, DY); g.lineTo(x - 6 + f, GY + 40); g.lineTo(x + 2, GY + 22); g.lineTo(x - 5 - f, GY + 8); g.lineTo(x + 3, GY - 3); g.lineTo(x + 7, GY + 10); g.lineTo(x + 3 + f, GY + 30); g.lineTo(x + 8, GY + 52); g.lineTo(x + 4, DY); g.closePath(); g.fill();
      g.fillStyle = '#f5b700'; for (const o of [-6, 4]) { g.beginPath(); g.moveTo(x + o - 5, GY + 4); g.lineTo(x + o + f, GY - 22 - Math.abs(f) * 3); g.lineTo(x + o + 6, GY + 4); g.closePath(); g.fill(); }
    }

    function board() {
      g.fillStyle = ink; g.fillRect(0, PANEL, SW, SH - PANEL); g.fillStyle = '#f5b700'; g.fillRect(0, PANEL, SW, 3);
      if (duel) {
        S.crew.forEach((a, i) => {
          const x = i * SW / 2, w = SW / 2; D.rr(g, x + 6, PANEL + 10, w - 12, SH - PANEL - 18, 12, a.shirt); g.fillStyle = 'rgba(255,241,207,.9)'; D.rr(g, x + 12, PANEL + 16, w - 24, 46, 8, '#fff1cf');
          D.text(g, a.tag, x + 20, PANEL + 40, 18, ink, 'left', 800); D.text(g, lakh(shown[i]), x + w - 20, PANEL + 40, 22, ink, 'right', 800);
          D.rr(g, x + 14, PANEL + 70, w - 28, 12, 6, 'rgba(6,34,42,.35)'); D.rr(g, x + 14, PANEL + 70, Math.max(10, (w - 28) * a.charge), 12, 6, a.charge >= 1 ? '#f5b700' : '#fff1cf');
          D.text(g, a.charge >= 1 ? 'GLOWING: LEAP!' : usedKeys || !coarse ? (i ? 'Up jump, Down slide' : 'W jump, S slide') : 'Tap jump, swipe down slide', x + w / 2, PANEL + 102, a.charge >= 1 ? 15 : 11.5, ink, 'center', 800);
        });
        g.fillStyle = '#fff1cf'; g.fillRect(SW / 2 - 1, PANEL + 8, 2, SH - PANEL); return;
      }
      const n = S.crew.length, h = Math.min(32, (SH - PANEL - 14) / n), y0 = PANEL + 8 + (SH - PANEL - 8 - h * n) / 2, top = Math.max(friend ? friend.score * 1.05 : 0, 800000, ...S.crew.map(a => a.worth)), bx = 82, bw = SW - bx - 78;
      const rank = S.crew.slice().sort((a, b) => b.worth - a.worth || a.i - b.i);
      S.crew.forEach((a, i) => {
        rowY[i] += (rank.indexOf(a) - rowY[i]) * 0.16; const y = y0 + rowY[i] * h + h / 2;
        if (!i) D.rr(g, 6, y - h / 2 + 1, SW - 12, h - 2, 6, 'rgba(255,241,207,.14)');
        D.text(g, a.tag, 14, y, 14, a.shirt, 'left', 800); D.rr(g, bx, y - 6, bw, 12, 6, 'rgba(255,241,207,.14)'); D.rr(g, bx, y - 6, Math.max(12, bw * KV.clamp(shown[i] / top, 0, 1)), 12, 6, a.shirt);
        if (S.bag.owner === a) moneyBag(bx + 10, y, 7);
        D.text(g, lakh(shown[i]), SW - 12, y, 15, '#fff1cf', 'right', 800);
      });
      if (friend) { const x = bx + bw * friend.score / top; g.strokeStyle = '#e8327c'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y0 + n * h); g.stroke(); D.rr(g, KV.clamp(x - 66, 4, SW - 140), PANEL - 20, 132, 18, 5, '#e8327c', '#fff1cf'); D.text(g, 'FRIEND ' + lakh(friend.score), KV.clamp(x - 66, 4, SW - 140) + 66, PANEL - 10, 12, '#fff1cf', 'center', 800); }
    }
    function topbar() {
      g.fillStyle = 'rgba(6,34,42,.85)'; g.fillRect(0, 0, SW, 40);
      const x0 = 14, w = SW - 90, f = S.progress(); D.rr(g, x0, 16, w, 9, 4, 'rgba(255,241,207,.2)');
      for (const p of V.track.ropes) moneyBag(x0 + w * p, 20, 5.5); D.rr(g, x0 + w, 9, 13, 23, 2, '#e8327c', '#fff1cf');
      for (const a of S.crew.slice().reverse()) { const X = x0 + w * KV.clamp(a.x / S.tr.end, 0, 1); g.fillStyle = a.shirt; g.beginPath(); g.arc(X, 20, human(a) ? 7 : 5.5, 0, 7); g.fill(); g.strokeStyle = human(a) ? '#fff1cf' : ink; g.lineWidth = 2; g.stroke(); }
    }

    // the whole game in three pictures
    function startCard(t) {
      g.fillStyle = 'rgba(6,34,42,.88)'; g.fillRect(0, 0, SW, SH);
      D.text(g, friend ? 'Friend made ' + lakh(friend.score) : duel ? 'P1 vs P2' : S.crew.slice(1).map(a => a.name).join(', ').length > 30 ? S.crew[1].name + ' +' + (q.n - 1) : S.crew.slice(1).map(a => a.name).join(', '), SW / 2, 60, 22, '#f5b700', 'center', 800);
      D.text(g, theme.n + '. Most money at the door wins.', SW / 2, 86, 12.5, '#fff1cf', 'center', 700);
      const you = me.shirt, him = S.crew[1].shirt, k = calm ? 0.55 : (t * 0.6) % 1, row = (i, s1, s2) => { const y = 106 + i * 116; D.rr(g, 16, y, SW - 32, 108, 12, theme.sky[1], ink); g.fillStyle = '#26363d'; g.fillRect(17, y + 78, SW - 34, 6); D.text(g, s1, SW / 2, y + 96, 13, ink, 'center', 800); return y + 78; };
      const mini = (x, y, o) => { g.save(); g.translate(x, y); g.scale(0.9, 0.9); runner(0, 0, Object.assign({ pose: 'run', phase: t * 12 }, o)); g.restore(); };
      const glow = (x, y) => { g.fillStyle = 'rgba(245,183,0,.45)'; g.beginPath(); g.ellipse(x, y - 22, 25, 33, 0, 0, 7); g.fill(); g.strokeStyle = '#e8327c'; g.lineWidth = 2.5; g.stroke(); };
      let y = row(0, 'Run behind them: you start to GLOW'); if (k > 0.45) glow(120, y); else { g.strokeStyle = '#e8327c'; g.lineWidth = 4; g.beginPath(); g.arc(120, y - 22, 28, -1.57, -1.57 + 13.9 * k); g.stroke(); } mini(120, y, { shirt: you }); mini(205, y, { shirt: him });
      y = row(1, (usedKeys || !coarse ? 'JUMP' : 'TAP') + ' while glowing: land on their head'); { const f = Math.min(1, k * 1.5), X = 90 + f * 130, Y = y - 34 * Math.sin(Math.PI * Math.min(1, f * 0.78)) * 1; if (f < 0.1) glow(X, Y); mini(220, y, { shirt: him, squash: f >= 1 ? 2 : 0 }); mini(X, f >= 1 ? y - 32 - (k - 0.67) * 14 : Y, { shirt: you, pose: f >= 1 ? 'jump' : 'fall' }); if (f >= 1) for (let i = 0; i < 5; i++) { g.fillStyle = '#f5b700'; g.beginPath(); g.arc(236 + i * 13, y - 14 - Math.sin((k - 0.67) * 8 + i) * 22, 6, 0, 7); g.fill(); g.strokeStyle = ink; g.lineWidth = 1.5; g.stroke(); } }
      y = row(2, (usedKeys || !coarse ? 'DOWN' : 'SWIPE DOWN') + ' to slide: their leap misses'); { const X = 80 + k * 200; mini(180, y, { shirt: you, pose: k > 0.2 && k < 0.8 ? 'slide' : 'run' }); mini(X, y - 34 * Math.sin(Math.PI * k), { shirt: him, pose: k < 0.5 ? 'jump' : 'fall' }); }
      D.text(g, duel ? (usedKeys || !coarse ? 'P1: W and S. P2: Up and Down.' : 'Left half: P1. Right half: P2.') : 'Fall behind and the road drops you.', SW / 2, 474, 14, '#fff1cf', 'center', 800);
      if (calm || Math.floor(t * 2.5) % 3) D.text(g, usedKeys || !coarse ? 'Press Space to run' : 'Tap to run', SW / 2, 512, 22, '#f5b700', 'center', 800);
    }

    function paint(dt) {
      anim += dt; const t = anim; at(cam);
      g.fillStyle = theme.sky[0]; g.fillRect(0, 0, SW, SH);
      g.save(); g.translate(0, TOP); g.scale(Z, Z);
      if (shake > 0 && !calm) g.translate(KV.rand(-1, 1) * shake * 24, KV.rand(-1, 1) * shake * 16);
      skyline(); g.fillStyle = '#041a20'; g.fillRect(-20, GY + 2, W + 40, DY - GY);
      for (const p of S.tr.plats) platform(p, S.edge);
      for (const z of S.tr.zones) { const a = Math.max(z.x, S.edge), x = sx(a), ww = z.x + z.w - a; if (ww <= 0 || x > W || x + ww < 0 || z.t !== 'puddle') continue; g.fillStyle = '#3f8fc4'; g.fillRect(x, GY, ww, 10); g.fillStyle = '#9fd8f5'; for (let d = 6; d < ww - 10; d += 18) g.fillRect(x + d + Math.sin(t * 4 + d) * 3, GY + 2 + (d % 36 ? 0 : 4), 10, 1.5); }
      for (const l of S.tr.labels) { const x = sx(l.x + l.w / 2); if (l.hide || x < -80 || x > W + 80 || l.x + l.w / 2 < S.edge) continue; g.strokeStyle = '#e8327c'; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 10, GY + 16); g.lineTo(x, GY + 28); g.lineTo(x + 10, GY + 16); g.stroke(); }
      for (const b of S.tr.things) if (!b.dead) { if (b.t === 'rope') { b.view = b.view || { t: 'heli', x: b.x, y0: V.bag.y[0], y1: V.bag.y[1], style: 'heli' }; b.view.used = b.used; thing(b.view, t); } else thing(b, t); }
      for (const it of S.tr.items) if (!it.got && it.x > S.edge) item(it, t);
      for (const d of S.drops) if (d.t < V.spill.life - 1 || Math.floor(t * 12) % 2) item({ t: 'pay', x: d.x, y: d.y }, t);
      if (S.bag.loose) moneyBag(sx(S.bag.loose.x), sy(S.bag.loose.y) + (calm ? 0 : Math.sin(t * 8) * 4), 13, S.bag.t / V.bag.seconds);
      edge(t);
      for (const a of S.crew.slice().reverse()) founder(a, t);
      S.crew.filter(human).forEach(a => reachMark(a, t));
      for (const p of parts) { g.globalAlpha = Math.max(0, 1 - p.t / p.life); g.fillStyle = p.col; g.beginPath(); g.arc(sx(p.x), sy(p.y), p.r, 0, 7); g.fill(); } g.globalAlpha = 1;
      if (venue.rain && !calm) { g.strokeStyle = 'rgba(207,233,247,.45)'; g.lineWidth = 1.5; g.beginPath(); for (let i = 0; i < 40; i++) { const rx = ((hash(i) * 540 - cam * 0.6) % 540 + 540) % 540 - 30, ry = (hash(i + 99) * 520 + t * 620) % 520 - 60; g.moveTo(rx, ry); g.lineTo(rx - 5, ry + 13); } g.stroke(); }
      for (const f of floats) { g.globalAlpha = Math.max(0, Math.min(1, 2 - f.t / C.ui.floatSeconds * 2)); const fx = KV.clamp(sx(f.x), 50, W - 50), fy = sy(f.y) - f.t * 50; g.font = '800 ' + f.size + 'px "Baloo 2", system-ui, sans-serif'; g.lineWidth = 4.5; g.lineJoin = 'round'; g.strokeStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeText(f.s, fx, fy); g.fillStyle = f.col; g.fillText(f.s, fx, fy); } g.globalAlpha = 1;
      says.forEach((s, i) => { if (s.a.hang) return; g.font = '800 14px "Baloo 2", system-ui, sans-serif'; const w = g.measureText(s.s).width + 16, x = KV.clamp(sx(s.a.x), w / 2 + 6, W - w / 2 - 6), y = 150 + i * 28; D.rr(g, x - w / 2, y - 12, w, 24, 8, '#fff1cf', s.a.shirt); g.strokeStyle = 'rgba(255,241,207,.7)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y + 12); g.lineTo(sx(s.a.x), sy(s.a.y) - 76); g.stroke(); D.text(g, s.s, x, y + 1, 14, ink, 'center', 800); });
      g.restore();
      topbar(); board();
      if (toast) { g.font = '800 14px "Baloo 2", system-ui, sans-serif'; D.banner(g, toast.s, SW, 60, toast.col, ink); }
      if (!duel && !card && !S.over && !me.done) {
        const danger = S.crew.some(b => b !== me && ((b.tell && b.x < me.x && me.x - b.x < 90) || (b.leap === 1 && !b.ground && b.x < me.x + 8 && me.x - b.x < 80)));
        if (me.hang) D.banner(g, 'Papa\u2019s cable: ' + (usedKeys || !coarse ? 'Space' : 'tap') + ' to drop', SW, PANEL - 40, '#fff1cf', ink);
        else if (danger && me.ground && !me.slide && me.invulnT <= 0) D.banner(g, 'SLIDE!', SW, PANEL - 40, '#e8327c', '#fff1cf');
        else if (!taught && me.ground && S.target(me)) D.banner(g, 'JUMP! Land on that head', SW, PANEL - 40, '#f5b700', ink);
      }
      if (card) startCard(t);
      if (paused) { g.fillStyle = 'rgba(6,34,42,.6)'; g.fillRect(0, 0, SW, SH); }
    }

    const loop = KV.loop(dt => {
      if (!paused && !ended && !card) {
        poll();
        if (stopT > 0) stopT -= dt; else { acc = Math.min(acc + dt, 0.1); while (acc >= V.step && !S.over) { S.step(V.step); acc -= V.step; } }
        for (const e of S.ev.splice(0)) react(e);
        if (me.st.stomps > 1) taught = true;
        const want = Math.min(S.lead - V.lead, S.tr.end + 150 - W); cam += (want > cam && !S.crossed ? S.base * dt : 0) + (want - cam) * Math.min(1, dt * 3.5); if (cam > want && !S.crossed) cam = Math.max(want, cam - S.base * dt);
        if (coinT > 0) coinT -= dt; if (shake > 0) shake -= dt; if (toast && (toast.t -= dt) <= 0) toast = null;
        S.crew.forEach((a, i) => { land[i] += dt; if (flash[i] > 0) flash[i] -= dt; shown[i] += (a.worth - shown[i]) * Math.min(1, dt * 9); });
        for (const p of parts) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy -= 500 * dt; }
        for (let i = parts.length - 1; i >= 0; i--) if (parts[i].t > parts[i].life) parts.splice(i, 1);
        for (const f of floats) f.t += dt; while (floats.length && floats[0].t > C.ui.floatSeconds) floats.shift();
        for (const s of says) s.t -= dt; while (says.length && says[0].t <= 0) says.shift();
        if (!calm && Math.random() < dt * 14) debris.push({ x: S.edge - KV.rand(0, 8), y: KV.rand(-30, 6), vy: 0, r: 0, vr: KV.rand(-6, 6), s: KV.rand(5, 11), c: Math.random() < 0.5 ? '#26363d' : theme.soil });
        for (const d of debris) { d.vy -= 700 * dt; d.y += d.vy * dt; d.r += d.vr * dt; } while (debris.length && debris[0].y < -110) debris.shift();
        if (S.over) overT += dt;
      }
      paint(paused ? 0 : dt);
      const top = S.crew.slice(1).sort((a, b) => b.worth - a.worth)[0], pct = Math.round(S.progress() * 100) + '%';
      if (duel) api.hud([['P1', lakh(me.worth)], ['Door', pct], ['P2', lakh(S.crew[1].worth)]]);
      else api.hud([['You', lakh(me.worth)], ['Door', pct], friend ? ['Friend', lakh(friend.score), me.worth < friend.score] : [top.tag, lakh(top.worth), top.worth > me.worth]]);
      if (S.over && overT > 0.9) finish();
    });
    return { match: S, get card() { return card; }, destroy() { loop.stop(); keys.dispose(); document.removeEventListener('visibilitychange', onHide); wires.forEach(([n, f]) => canvas.removeEventListener(n, f)); root.remove(); } };
  }

  KV.games.startup = {
    name: 'Startup Kalesh', deva: '\u0927\u0902\u0927\u093e', money: true, skipIntro: true,
    tagline: 'Run to demo day while the runway crumbles behind you. Ten months, one bad idea.',
    how: ['Your founder runs on his own. Jump the gaps, slide under the pivot banners, land on bugs to squash them.', 'The road crumbles from behind at your burn rate. Gold payment coins push the edge back; blue user coins grow the company.', 'A helicopter rope is funding. Hold a long jump to grab it, or run under. More runway now, less of the company and a heavy backpack that lowers every jump.', 'Reach the door. Score is what your share is worth. Ten months, three stars each, Jugaad for upgrades, then endless and a daily run.'],
    controls: 'Touch: tap to jump, hold for a higher jump, swipe down to slide. Keys: Space or Up jumps (hold for higher), Down slides, P pauses.',
    scoreLabel: 'worth of shares',
    progress() { const s = load(); return s.plays ? (s.lvl >= MONTHS.length ? 'Campaign done' : 'Month ' + (s.lvl + 1) + ' of ' + MONTHS.length) + ' \u00b7 ' + sum(s.stars) + ' stars' : ''; },
    stars() { return sum(load().stars); },
    queue(job) { pending = job; },   // start this job on the next create(); used by tests
    versus: true,
    versusHow: ['Same road, same rivals as your friend. Most money at the door wins.', 'Run behind a rival until you glow, then JUMP: you leap onto their head and take their money.', 'SLIDE when someone leaps at you. Fall behind and the road drops you.'],
    sim: { makeWorld, prepare, mulberry, vsSim, vsSetup, vsCrew },   // headless world, for tuning and tests
    create(stage, api) {
      const first = !load().plays;
      let inner = null;
      const go = job => {
        if (inner) inner.destroy();
        if (!job || job.menu) inner = menu(stage, api, go);
        else if (job.view === 'versus') inner = versusMenu(stage, api, go);
        else if (job.mode === 'versus') inner = versus(stage, api, job, go);
        else if (job.brief) inner = brief(stage, api, job, go);
        else { prepare(job); inner = round(stage, api, job, go); }
        KV.games.startup.live = inner;
      };
      let job = pending;
      pending = null;
      // A challenge link opens its own match, unless this is a rematch chosen on that same challenge's result.
      const ch = api.challenge, chKey = ch ? ch.seed + '.' + ch.score : undefined;
      if (job && job.ch !== chKey && (ch || job.ch)) job = null;
      if (ch && !job) job = vsSetup(ch.seed);
      if (!job && first) job = { mode: 'level', level: 0 };
      go(job);
      return { destroy() { if (inner) inner.destroy(); inner = null; KV.games.startup.live = null; } };
    }
  };
})();
