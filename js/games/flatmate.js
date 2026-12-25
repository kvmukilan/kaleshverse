(function () {
  const KV = window.KV, D = KV.draw;
  const W = 360, H = 600, TAU = Math.PI * 2;
  // Four flatmates, each with a colour. 4 is the guest, 5 is old stuff nobody owns up to.
  const MATES = [
    { name: 'Bunty', col: '#e8327c', dark: '#8a1646', habit: 'Biryani, beer, midnight orders' },
    { name: 'Meenal', col: '#35b37a', dark: '#17603f', habit: 'Pure veg, gym at 6 am' },
    { name: 'Kabir', col: '#4aa3ff', dark: '#1c558f', habit: 'Never buys milk, only finishes it' },
    { name: 'Tara', col: '#f5b700', dark: '#8c6700', habit: 'Six chais and mummy\u2019s achaar' },
    { name: 'Guest', col: '#efe4d2', dark: '#8a7f6c' },
    { name: 'Old', col: '#7f9197', dark: '#42565d' }
  ];
  const box = (w, h) => { const o = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) o.push([x, y]); return o; };
  // c: cells, tag: D dairy, V veg mark, N non-veg mark, S smelly. a: icon centre in cells, s: icon size in cells.
  const KINDS = {
    milk: { n: 'milk', c: box(1, 2), tag: 'D', a: [0.5, 1], s: 1.2 },
    curd: { n: 'dahi', c: box(2, 2), tag: 'DV', a: [1, 1.05], s: 1.5 },
    melon: { n: 'watermelon', c: box(3, 2), tag: 'V', a: [1.5, 1], s: 1.9 },
    patila: { n: 'biryani', c: [[1, 0], [0, 1], [1, 1], [2, 1]], tag: 'N', a: [1.5, 1.2], s: 1.5 },
    beer: { n: 'beer crate', c: [[0, 0], [0, 1], [1, 1], [2, 1]], tag: '', a: [1.5, 1.5], s: 1.15 },
    achaar: { n: 'achaar', c: box(1, 1), tag: 'S', a: [0.5, 0.56], s: 0.84 },
    shaker: { n: 'protein shaker', c: box(1, 3), tag: '', a: [0.5, 1.5], s: 1.3 },
    eggs: { n: 'eggs', c: box(2, 1), tag: 'N', a: [1.1, 0.55], s: 0.95 },
    onion: { n: 'onions', c: [[0, 0], [1, 0], [1, 1]], tag: 'S', a: [1.5, 0.6], s: 0.9 },
    cooker: { n: 'rajma cooker', c: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1]], tag: '', a: [1, 1], s: 1.6 },
    kela: { n: 'bananas', c: [[0, 0], [1, 0], [1, 1], [2, 1]], tag: 'V', a: [1.5, 1], s: 1.35 },
    dabba: { n: 'leftover dal', c: box(1, 1), tag: '', a: [0.5, 0.52], s: 0.9 },
    tifS: { n: 'tiffin', c: [[1, 0], [2, 0], [0, 1], [1, 1]], tag: '', a: [1.5, 0.5], s: 0.95, tif: 1 },
    tifP: { n: 'tiffin', c: [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]], tag: '', a: [1.5, 1.5], s: 1.2, tif: 1 },
    tifU: { n: 'tiffin', c: [[0, 0], [2, 0], [0, 1], [1, 1], [2, 1]], tag: '', a: [1.5, 1.5], s: 0.95, tif: 1 },
    tifI: { n: 'tiffin', c: box(1, 4), tag: '', a: [0.5, 2], s: 1.2, tif: 1 },
    sweetA: { n: 'kaju katli', c: box(4, 2), tag: 'V', a: [2, 1], s: 1.8, sweet: 1 },
    sweetB: { n: 'mithai', c: box(3, 3), tag: 'V', a: [1.5, 1.5], s: 2.3, sweet: 1 },
    old: { n: 'old dabba', c: box(1, 1), tag: '' }
  };
  const OWN = [['patila', 'beer', 'eggs', 'milk', 'cooker'], ['curd', 'melon', 'shaker', 'milk', 'kela'], ['milk', 'beer', 'eggs', 'shaker', 'onion', 'cooker'], ['achaar', 'milk', 'melon', 'onion', 'curd', 'kela']];
  const TIFFINS = ['tifS', 'tifP', 'tifU', 'tifI'], JUNK = ['dabba', 'eggs', 'milk', 'onion'];
  const clashes = (a, b) => { for (const [x, y] of ['NV', 'SD']) if ((a.includes(x) && b.includes(y)) || (a.includes(y) && b.includes(x))) return x; return ''; };

  // The old bill slips, now stuck on the groceries as labels.
  const LABELS = {
    milk: ['Milk. All of it will end up in one man\u2019s cold coffee. \u201cBorrowed.\u201d', 'Milk for six chais a day. Do not \u201ctaste\u201d.'],
    curd: ['Dahi is NOT common property.', 'Label your dabbas. Final warning.'],
    melon: ['A whole watermelon. Nobody asked where it would go.', 'Meenal\u2019s cheat-day fruit. Kabir will \u201cjust taste\u201d half.'],
    patila: ['Bhookh Express biryani. One person. Like every night.', 'Leftover biryani, day three. Still \u201cfine\u201d.'],
    beer: ['Match-night crate. Meenal was at the gym, Tara in Pune.', 'Bought \u201cfor guests\u201d. No guests came.'],
    achaar: ['Mummy\u2019s achaar. Whoever finished the last jar: we know.'],
    shaker: ['Protein shaker. Not washed since Tuesday.', 'Someone crushed ice for this at 5:45 am.'],
    eggs: ['Somebody has started labelling the eggs.'],
    onion: ['Onions from Chota Basket. Keep away from the milk. \u2013 M'],
    cooker: ['Rajma for one, cooked for nine. The handle was never going to fit.', 'Five whistles at midnight. Nobody slept.'],
    kela: ['A dozen bananas. Eleven will go black by Sunday.', 'Pre-workout bananas. Counted daily. \u2013 M'],
    dabba: ['Leftover dal. Owner unknown. Age unknown.'],
    tif: ['Guest\u2019s tiffin. \u201cBeta, bas do din ke liye.\u201d', 'Aunty\u2019s tiffin. No shelf was built for this.'],
    sweet: ['Kaju katli, 1 kg. The empty box will be found in the AC room.', 'Mithai for the neighbours who complained about the party.']
  };
  const NOTES = {
    left: ['{n}: \u201cMera {x} bahar kyun hai?\u201d', '{n} is typing\u2026 still typing\u2026', '{n} sent a 3-minute voice note about the {x}.', '{n}: \u201cNo no, it\u2019s fine.\u201d It is not fine.', '{n} has started labelling the eggs.', '{n} wants a word about that {x}.'],
    guest: ['The guest\u2019s tiffin is on the floor. Izzat ka sawaal.', 'Aunty saw her tiffin outside the fridge. She said nothing. Loudly.'],
    clear: ['{n} actually cooked. One shelf empty.', 'Sunday cooking. A whole shelf is gone.', 'Shelf finished. Nobody slammed a door.', 'Someone cooked. The fridge is quiet.', 'Clean shelf. Group chat reacted with a thumbs up.'],
    combo: ['Two shelves in one go. House party leftovers, gone.', 'Double tadka. Even the guard got a plate.'],
    N: ['{n}: \u201c{x} touching my {y}? Really?\u201d', 'Veg shelf violated. {n} wants a word.', '{n} has moved the {y} to her room.'],
    S: ['{n}: \u201cMy {y} smells of {x} now.\u201d', 'The {y} now tastes of {x}. {n} noticed.'],
    melt: ['Power cut. The freezer gave up.', 'The inverter ran the gaming PC, not the fridge.'],
    mould: ['Monsoon. Something green is growing on the shelf.', 'The wall has a damp patch shaped like Karnataka.'],
    sneak: ['2 am. Someone stuffed something in.', 'Kabir: \u201cWoh toh pehle se rakha tha.\u201d', 'Midnight dessert order. Box left on your shelf.'],
    low: ['Flat meeting, Sunday 11 am. Attendance compulsory.', 'Someone has been seen on a flat-hunting group.'],
    chai: ['Sunday chai. Everyone snacked, one shelf is lighter.', 'Six chais, one shelf of snacks. Gone.'],
    noodles: ['Two-minute noodles at 1 am. Everyone forgave everyone.'],
    start: ['House rule: jiska saamaan, uski jagah.', 'Geyser OFF after bath. Please. \u2013 M', 'Guard bhaiya has a parcel. Whose?']
  };
  const TITLES = [
    ['Fridge Ka Devta', 'Everything in, nobody sulking. The flat wants you to pack their suitcases too.'],
    ['Fair-Share Manager', 'A few grumbles, zero door slams. You may keep the group admin rights.'],
    ['Adjust Kar Lo Bhai', 'Your favourite sentence is \u201cthoda adjust kar lo\u201d. The fridge disagrees.'],
    ['Reason the Group Went Silent', 'Three people are typing in a new group that does not have you in it.']
  ];
  const MONTHS = [
    ['June', 'Move-in', 'Drag the groceries into the fridge. Fill a whole shelf and someone cooks it.'],
    ['July', 'Mummy ka parcel', 'New: veg and non-veg marks. Biryani must not touch dahi, achaar must not touch milk.'],
    ['August', 'Monsoon', 'New: mould grows on empty shelves and spreads. Tap it to scrub.'],
    ['September', 'Guest season', 'New: a guest\u2019s tiffins, in shapes no fridge was built for.'],
    ['October', 'Festive season', 'New: huge mithai boxes from every relative.'],
    ['November', 'Power cuts', 'New: when the light goes, the freezer row melts on a timer.'],
    ['December', 'New fridge', 'New: the old fridge died under the leftovers. The new one is smaller.'],
    ['January', 'Night raids', 'New: someone stuffs things in at 2 am. You wake up to the mess.'],
    ['February', 'Month end', 'New: the gas is over, nobody cooks. The shelves stay full, so every item must find its gap.'],
    ['March', 'Lease renewal', 'Everything at once. The deposit is watching.']
  ];
  const UPS = [
    ['shelf', 'Extra shelf', 'One more row in the fridge'],
    ['hold', 'Side table', 'Park one item for later'],
    ['undo', 'Hisaab Barabar Pro', 'Take back your last two drops each month'],
    ['chai', 'Sunday chai session', 'Slower deliveries, and a shelf gets snacked empty now and then'],
    ['labels', 'Dabba label maker', 'Wrong neighbours cause half the kalesh'],
    ['noodles', '1 am Noodles', 'Once a month, low peace bounces back']
  ];
  const ACH = [
    ['perfect', 'Sab Andar', 'A month with nothing left out'],
    ['combo', 'Double Tadka', 'Finish two shelves with one item'],
    ['neat', 'Apna Apna Corner', 'Keep one month\u2019s food neatly grouped by owner'],
    ['close', 'Chalta Hai Champion', 'Clear a month with peace nearly gone'],
    ['ex', 'Ex-Flatmates', 'Let peace hit zero'],
    ['scrub', 'Phaphoond Free', 'Scrub ten patches of mould in one month'],
    ['daily', 'Roz Ka Saamaan', 'Play the daily delivery on three days'],
    ['endless', 'Permanent Tenant', 'Pack forty items in one endless run'],
    ['lease', '11-Month Agreement', 'Finish all ten months'],
    ['deposit', 'Deposit Wapas', 'Three stars on every month']
  ];
  const LV = MONTHS.length, KEY = 'g:flatmate:save', VER = 2;

  const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const num = n => Math.round(n).toLocaleString('en-IN');
  const today = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
  const fill = (s, o) => s.replace(/\{(\w)\}/g, (m, k) => o[k] != null ? o[k] : '');

  // Saved progress. Anything missing, old or garbage falls back to a fresh flat. Saves from the bill-slip version keep only the flat fund.
  function load() {
    let r = null; try { r = KV.store.get(KEY, null); } catch (e) { /* fresh */ }
    if (!r || typeof r !== 'object' || Array.isArray(r)) r = {};
    const int = (v, lo, hi, d) => { v = Math.floor(Number(v)); return isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d; };
    if (r.v !== VER) r = { fund: r.fund };
    const list = (a, hi) => MONTHS.map((_, i) => int(Array.isArray(a) ? a[i] : 0, 0, hi, 0));
    const flags = (o, defs) => { const out = {}; defs.forEach(([id]) => { if (o && typeof o === 'object' && o[id]) out[id] = 1; }); return out; };
    const dl = r.daily && typeof r.daily === 'object' ? r.daily : {};
    return {
      v: VER, played: !!r.played, lvl: int(r.lvl, 1, LV, 1), stars: list(r.stars, 3), best: list(r.best, 1e7), fund: int(r.fund, 0, 1e6, 0),
      ups: flags(r.ups, UPS), ach: flags(r.ach, ACH), endless: int(r.endless, 0, 1e9, 0),
      daily: { d: int(dl.d, 0, 99999999, 0), best: int(dl.best, 0, 1e9, 0), days: int(dl.days, 0, 1e6, 0) }
    };
  }
  const store = s => { try { KV.store.set(KEY, s); } catch (e) { /* play on without saving */ } };
  const starSum = s => s.stars.reduce((a, b) => a + b, 0);
  const starText = n => '\u2605'.repeat(n) + '\u2606'.repeat(3 - n);
  let retry = null;   // set when a result offers an instant retry, read by the next create()
  // "Play this round again" is only for the result card: leaving it by any link forgets the round.
  function replaySoon(p) { retry = p; addEventListener('hashchange', () => { if (retry === p) retry = null; }, { once: true }); }
  const newSeed = () => Math.floor(Math.random() * 4294967296);
  let peek = null;    // read-only snapshot of the running month, for tests

  // ---------- drawing ----------
  const rr = (c, x, y, w, h, r, f, s) => D.rr(c, x, y, w, h, r, f, s);
  const ICON = {
    milk(c, u) { rr(c, -0.27 * u, -0.4 * u, 0.54 * u, 0.8 * u, 0.1 * u, '#fdfdf3'); c.fillStyle = '#2f7fd6'; c.fillRect(-0.27 * u, 0.2 * u, 0.54 * u, 0.09 * u); c.beginPath(); c.moveTo(0, -0.2 * u); c.quadraticCurveTo(0.19 * u, 0.04 * u, 0, 0.1 * u); c.quadraticCurveTo(-0.19 * u, 0.04 * u, 0, -0.2 * u); c.fill(); },
    curd(c, u) { c.fillStyle = '#fdfdf3'; c.beginPath(); c.moveTo(-0.36 * u, -0.2 * u); c.lineTo(0.36 * u, -0.2 * u); c.lineTo(0.27 * u, 0.36 * u); c.lineTo(-0.27 * u, 0.36 * u); c.closePath(); c.fill(); rr(c, -0.4 * u, -0.32 * u, 0.8 * u, 0.14 * u, 0.05 * u, '#2f7fd6'); c.fillStyle = '#cfe3f5'; c.beginPath(); c.ellipse(0, 0.08 * u, 0.15 * u, 0.1 * u, 0, 0, TAU); c.fill(); },
    melon(c, u) { c.fillStyle = '#1e7a3c'; c.beginPath(); c.ellipse(0, 0, 0.62 * u, 0.42 * u, 0, 0, TAU); c.fill(); c.strokeStyle = '#0f4a22'; c.lineWidth = 0.05 * u; for (let i = -2; i <= 2; i++) { c.beginPath(); c.ellipse(0, 0, Math.abs(i) * 0.15 * u + 0.02 * u, 0.4 * u, 0, i < 0 ? Math.PI / 2 : -Math.PI / 2, i < 0 ? Math.PI * 1.5 : Math.PI / 2); c.stroke(); } c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(-0.25 * u, -0.2 * u, 0.16 * u, 0.06 * u, -0.5, 0, TAU); c.fill(); },
    patila(c, u) { rr(c, -0.56 * u, -0.1 * u, 1.12 * u, 0.12 * u, 0.05 * u, '#7b8a90'); rr(c, -0.42 * u, -0.12 * u, 0.84 * u, 0.48 * u, 0.08 * u, '#c9d3d6'); rr(c, -0.46 * u, -0.22 * u, 0.92 * u, 0.13 * u, 0.06 * u, '#e9eff0'); rr(c, -0.08 * u, -0.32 * u, 0.16 * u, 0.11 * u, 0.04 * u, '#3a4a50'); c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(-0.3 * u, 0 * u, 0.07 * u, 0.26 * u); },
    beer(c, u) { for (const dx of [-0.28, 0.02]) { rr(c, (dx - 0.02) * u, -0.42 * u, 0.12 * u, 0.24 * u, 0.03 * u, '#5a3410'); rr(c, (dx - 0.09) * u, -0.24 * u, 0.26 * u, 0.6 * u, 0.07 * u, '#7a4a18'); rr(c, (dx - 0.09) * u, -0.06 * u, 0.26 * u, 0.2 * u, 0, '#fff1cf'); } },
    achaar(c, u) { rr(c, -0.3 * u, -0.22 * u, 0.6 * u, 0.6 * u, 0.12 * u, '#b3261e'); rr(c, -0.24 * u, -0.38 * u, 0.48 * u, 0.2 * u, 0.05 * u, '#fff1cf'); c.fillStyle = '#f3c63a'; c.beginPath(); c.arc(-0.1 * u, 0.1 * u, 0.08 * u, 0, TAU); c.arc(0.12 * u, 0.02 * u, 0.07 * u, 0, TAU); c.fill(); },
    shaker(c, u) { rr(c, -0.2 * u, -0.26 * u, 0.4 * u, 0.7 * u, 0.07 * u, '#22323a'); rr(c, -0.23 * u, -0.42 * u, 0.46 * u, 0.2 * u, 0.05 * u, '#fff1cf'); c.fillStyle = '#fff1cf'; for (let i = 0; i < 3; i++) c.fillRect(-0.2 * u, (-0.06 + i * 0.14) * u, 0.14 * u, 0.03 * u); },
    eggs(c, u) { c.fillStyle = '#fff7e6'; for (const dx of [-0.3, 0.08]) { c.beginPath(); c.ellipse(dx * u, 0, 0.17 * u, 0.23 * u, 0, 0, TAU); c.fill(); } },
    onion(c, u) { c.fillStyle = '#8e3f8f'; c.beginPath(); c.moveTo(0, -0.4 * u); c.bezierCurveTo(0.5 * u, -0.1 * u, 0.4 * u, 0.4 * u, 0, 0.36 * u); c.bezierCurveTo(-0.4 * u, 0.4 * u, -0.5 * u, -0.1 * u, 0, -0.4 * u); c.fill(); c.strokeStyle = '#d7a3d8'; c.lineWidth = 0.05 * u; c.beginPath(); c.moveTo(0, -0.3 * u); c.quadraticCurveTo(0.2 * u, 0, 0, 0.3 * u); c.stroke(); },
    cooker(c, u) { rr(c, 0.3 * u, -0.42 * u, 0.66 * u, 0.15 * u, 0.07 * u, '#22323a'); rr(c, -0.44 * u, -0.26 * u, 0.88 * u, 0.62 * u, 0.12 * u, '#c9d3d6'); rr(c, -0.48 * u, -0.38 * u, 0.96 * u, 0.17 * u, 0.07 * u, '#e9eff0'); rr(c, -0.07 * u, -0.52 * u, 0.14 * u, 0.16 * u, 0.04 * u, '#b3261e'); c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(-0.32 * u, -0.12 * u, 0.08 * u, 0.34 * u); },
    kela(c, u) { c.lineCap = 'round'; for (const [col, lw] of [['#7a5a00', 0.25], ['#ffe14d', 0.18]]) { c.strokeStyle = col; c.lineWidth = lw * u; for (const d of [-0.13, 0.13]) { c.beginPath(); c.moveTo((-0.5 + d) * u, -0.24 * u); c.quadraticCurveTo((-0.2 + d) * u, (0.3 + d * 0.4) * u, (0.42 + d * 0.5) * u, (0.22 + d) * u); c.stroke(); } } c.fillStyle = '#4a3a10'; c.fillRect(-0.68 * u, -0.38 * u, 0.36 * u, 0.12 * u); },
    dabba(c, u) { rr(c, -0.32 * u, -0.16 * u, 0.64 * u, 0.48 * u, 0.08 * u, 'rgba(255,255,255,.62)'); rr(c, -0.36 * u, -0.28 * u, 0.72 * u, 0.16 * u, 0.05 * u, '#22323a'); },
    tif(c, u) { for (let i = 0; i < 3; i++) rr(c, -0.26 * u, (-0.3 + i * 0.22) * u, 0.52 * u, 0.2 * u, 0.05 * u, i % 2 ? '#aab7bb' : '#d9e2e4'); c.strokeStyle = '#3a4a50'; c.lineWidth = 0.06 * u; c.beginPath(); c.moveTo(-0.3 * u, 0.3 * u); c.lineTo(-0.3 * u, -0.36 * u); c.quadraticCurveTo(0, -0.52 * u, 0.3 * u, -0.36 * u); c.lineTo(0.3 * u, 0.3 * u); c.stroke(); },
    sweet(c, u) { rr(c, -0.46 * u, -0.3 * u, 0.92 * u, 0.6 * u, 0.06 * u, '#fff1cf'); c.fillStyle = '#b3261e'; c.fillRect(-0.06 * u, -0.3 * u, 0.12 * u, 0.6 * u); c.fillRect(-0.46 * u, -0.06 * u, 0.92 * u, 0.12 * u); c.fillStyle = '#f5b700'; c.beginPath(); c.arc(0, 0, 0.12 * u, 0, TAU); c.fill(); }
  };
  const iconOf = k => KINDS[k].tif ? 'tif' : KINDS[k].sweet ? 'sweet' : k;
  // One grocery item: owner-coloured cells with a dark outline around the whole shape.
  function drawCells(c, cells, ox, oy, cs, m) {
    const has = new Set(cells.map(q => q[0] + ',' + q[1]));
    c.fillStyle = m.col; for (const [x, y] of cells) c.fillRect(ox + x * cs, oy + y * cs, cs + 0.4, cs + 0.4);
    c.fillStyle = 'rgba(255,255,255,.24)'; for (const [x, y] of cells) if (!has.has(x + ',' + (y - 1))) c.fillRect(ox + x * cs + 3, oy + y * cs + 3, cs - 6, Math.max(2, cs * 0.09));
    c.strokeStyle = m.dark; c.lineWidth = Math.max(1.5, cs * 0.07); c.lineCap = 'square'; c.beginPath();
    const i = c.lineWidth / 2;
    for (const [x, y] of cells) {
      const X = ox + x * cs, Y = oy + y * cs;
      if (!has.has(x + ',' + (y - 1))) { c.moveTo(X + i, Y + i); c.lineTo(X + cs - i, Y + i); }
      if (!has.has(x + ',' + (y + 1))) { c.moveTo(X + i, Y + cs - i); c.lineTo(X + cs - i, Y + cs - i); }
      if (!has.has((x - 1) + ',' + y)) { c.moveTo(X + i, Y + i); c.lineTo(X + i, Y + cs - i); }
      if (!has.has((x + 1) + ',' + y)) { c.moveTo(X + cs - i, Y + i); c.lineTo(X + cs - i, Y + cs - i); }
    }
    c.stroke();
  }
  // The printed marks: green dot veg, red dot non-veg, blue drop dairy, wavy lines smelly.
  function drawMarks(c, tag, x, y, cs) {
    const u = cs / 34; let dx = 0;
    if (tag.includes('V') || tag.includes('N')) {
      const col = tag.includes('V') ? '#128a3a' : '#b3261e';
      rr(c, x + 3 * u, y + 3 * u, 11 * u, 11 * u, 2 * u, '#fff'); c.strokeStyle = col; c.lineWidth = 1.4 * u; c.strokeRect(x + 3.7 * u, y + 3.7 * u, 9.6 * u, 9.6 * u);
      c.fillStyle = col; c.beginPath(); c.arc(x + 8.5 * u, y + 8.5 * u, 3 * u, 0, TAU); c.fill(); dx = 12 * u;
    }
    if (tag.includes('D')) {
      const px = x + 8.5 * u + dx, py = y + 9 * u;
      c.fillStyle = '#fff'; c.beginPath(); c.arc(px, py, 6 * u, 0, TAU); c.fill();
      c.fillStyle = '#2f7fd6'; c.beginPath(); c.moveTo(px, py - 4.5 * u); c.quadraticCurveTo(px + 5 * u, py + 2 * u, px, py + 4 * u); c.quadraticCurveTo(px - 5 * u, py + 2 * u, px, py - 4.5 * u); c.fill();
    }
    if (tag.includes('S')) {
      c.strokeStyle = '#3d5a12'; c.lineWidth = 1.6 * u; c.lineCap = 'round';
      for (let i = 0; i < 3; i++) { const sx = x + (5 + i * 5) * u; c.beginPath(); c.moveTo(sx, y + 12 * u); c.quadraticCurveTo(sx + 3 * u, y + 9 * u, sx, y + 6.5 * u); c.quadraticCurveTo(sx - 3 * u, y + 4 * u, sx, y + 2 * u); c.stroke(); }
    }
  }
  function drawItem(c, p, ox, oy, cs, whole) {
    const K = KINDS[p.kind];
    drawCells(c, p.cells, ox, oy, cs, MATES[p.owner]);
    if (p.kind === 'old') { c.fillStyle = 'rgba(0,0,0,.28)'; for (const [x, y] of p.cells) c.fillRect(ox + x * cs + cs * 0.2, oy + y * cs + cs * 0.3, cs * 0.6, cs * 0.12); return; }
    c.save();
    if (whole) { c.translate(ox + p.ax * cs, oy + p.ay * cs); ICON[iconOf(p.kind)](c, cs * Math.min(K.s, p.w === 2 ? 1.4 : 9, p.h === 1 ? 1.05 : 9)); }
    else {   // part of it got cooked: what is left still shows what it was
      let f = p.cells[0], bd = 1e9; for (const q of p.cells) { const d = Math.hypot(q[0] + 0.5 - p.ax, q[1] + 0.5 - p.ay); if (d < bd) { bd = d; f = q; } }
      c.translate(ox + (f[0] + 0.5) * cs, oy + (f[1] + 0.56) * cs); ICON[iconOf(p.kind)](c, cs * Math.min(K.s, p.kind === 'cooker' || p.kind === 'kela' ? 0.56 : 0.78));
    }
    c.restore();
    if (K.tag) { let f = p.cells[0]; for (const q of p.cells) if (q[1] < f[1] || (q[1] === f[1] && q[0] < f[0])) f = q; drawMarks(c, K.tag, ox + f[0] * cs, oy + f[1] * cs, cs); }
  }
  function face(c, x, y, r, m, mood, t) {
    if (mood === 2) x += Math.sin(t * 40) * 1.5;
    c.fillStyle = m.dark; c.beginPath(); c.arc(x, y + 1.5, r + 1.5, 0, TAU); c.fill();
    c.fillStyle = m.col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    c.fillStyle = '#06222a'; c.beginPath(); c.arc(x - r * 0.36, y - r * 0.12, r * 0.13, 0, TAU); c.arc(x + r * 0.36, y - r * 0.12, r * 0.13, 0, TAU); c.fill();
    c.strokeStyle = '#06222a'; c.lineWidth = Math.max(1.5, r * 0.14); c.lineCap = 'round'; c.beginPath();
    if (mood === 2) { c.arc(x, y + r * 0.62, r * 0.36, Math.PI * 1.15, Math.PI * 1.85); c.moveTo(x - r * 0.58, y - r * 0.48); c.lineTo(x - r * 0.2, y - r * 0.3); c.moveTo(x + r * 0.58, y - r * 0.48); c.lineTo(x + r * 0.2, y - r * 0.3); }
    else if (mood === 1) { c.moveTo(x - r * 0.3, y + r * 0.42); c.lineTo(x + r * 0.3, y + r * 0.42); }
    else c.arc(x, y + r * 0.18, r * 0.42, Math.PI * 0.15, Math.PI * 0.85);
    c.stroke();
  }
  function star(c, x, y, r, on) {
    c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath();
    c.fillStyle = on ? '#f5b700' : 'rgba(255,241,207,.22)'; c.fill();
  }

  KV.games.flatmate = {
    name: 'Flatmate Kalesh', deva: '\u092b\u094d\u0930\u093f\u091c',
    tagline: 'One fridge, four flatmates, ten months. Drag every dabba in before the delivery piles up.',
    how: ['Groceries arrive on the belt in their owner\u2019s colour. Drag each one into the shared fridge. Tap a piece to turn it.', 'Fill a shelf from end to end and someone cooks it: the shelf empties and peace goes up.', 'Leave someone\u2019s food out and they sulk, and you lose stars. Give all four a fair share. Keep red-dot food off green-dot food, and smelly jars off milk.', 'Each month adds a twist: mould, guests, power cuts, a smaller fridge. Earn stars and flat fund, buy shelves and a side table, then try the daily delivery and endless lease.'],
    controls: 'Drag to pack, tap a piece to turn it. Keys: 1-3 pick, arrows move, R turns, Space drops, H side table, Z undo, S scrubs mould, P pause.',
    versus: true, versusUnit: 'points',
    versusHow: ['Groceries arrive on the belt. Drag each one into the shared fridge, and tap a piece to turn it.', 'Fill a shelf from end to end and it gets cooked, which pays the most. Two in a row pay more.', 'Anything left out costs points and peace. Peace and equal shares are paid at the end.'],
    scoreLabel: 'points', skipIntro: true, shareTail: 'Dahi is NOT common property.',
    progress() { const s = load(); return s.played ? 'Month ' + s.lvl + ' of ' + LV + ' \u00b7 ' + starSum(s) + ' stars' : ''; },
    stars() { return starSum(load()); },
    peek() { return peek ? peek() : null; },
    create(stage, api) {
      const C = api.config, S = C.score, P = C.peace, F = C.feel, LY = C.layout;
      const sv = load();
      const root = KV.el('div', 'flatmate-root');
      stage.appendChild(root);
      const calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
      let stopGame = null;
      const clear = () => { if (stopGame) stopGame(); stopGame = null; peek = null; root.innerHTML = ''; root.className = 'flatmate-root'; };
      const cheapest = () => UPS.filter(([id]) => !sv.ups[id]).map(([id, name]) => [C.ups[id].cost, name]).sort((a, b) => a[0] - b[0])[0];
      const grant = id => { if (sv.ach[id]) return false; sv.ach[id] = 1; return true; };

      // ---------- between-month screen ----------
      function menu() {
        clear(); root.classList.add('flatmate-menu');
        const next = Math.min(sv.lvl, LV), done = sv.stars[LV - 1] > 0, endlessOpen = sv.lvl > C.endless.unlockAfter || done;
        api.hud([['Flat fund', KV.inr(sv.fund)], ['Stars', starSum(sv) + ' / ' + LV * 3], ['Month', next + ' / ' + LV]]);
        const btn = (cls, html, fn) => { const b = KV.el('button', cls, html); b.type = 'button'; b.addEventListener('click', fn); return b; };
        const head = KV.el('div', 'flatmate-m-head', '<b>Flat 302, HSR Layout</b><span>Flat fund ' + KV.inr(sv.fund) + '</span>');
        const m = MONTHS[next - 1];
        const go = btn('btn flatmate-m-go', '<b>' + (done ? 'Replay' : sv.stars[next - 1] ? 'Improve' : 'Start') + ' Month ' + next + ': ' + m[0] + '</b><small>' + m[1] + '. ' + m[2] + '</small>', () => play({ mode: 'level', n: next }));
        const grid = KV.el('div', 'flatmate-m-levels');
        MONTHS.forEach((mm, i) => {
          const b = btn('flatmate-m-lv' + (i + 1 === next ? ' flatmate-cur' : ''), '<b>' + (i + 1) + '</b><span>' + (i < sv.lvl ? starText(sv.stars[i]) : 'locked') + '</span>', () => play({ mode: 'level', n: i + 1 }));
          b.disabled = i >= sv.lvl; b.setAttribute('aria-label', 'Month ' + (i + 1) + ', ' + mm[0] + (i < sv.lvl ? ', ' + sv.stars[i] + ' of 3 stars' : ', locked'));
          grid.appendChild(b);
        });
        const modes = KV.el('div', 'flatmate-m-modes');
        const dBest = sv.daily.d === today() && sv.daily.best ? 'Today\u2019s best ' + num(sv.daily.best) : 'Same groceries for everyone today';
        const daily = btn('btn alt', '<b>Daily delivery</b><small>' + dBest + '</small>', () => play({ mode: 'daily' }));
        const endless = btn('btn alt', '<b>Endless lease</b><small>' + (endlessOpen ? (sv.endless ? 'Best ' + num(sv.endless) : 'How long can peace last?') : 'Opens after Month ' + C.endless.unlockAfter) + '</small>', () => play({ mode: 'endless' }));
        endless.disabled = !endlessOpen;
        const friend = btn('btn alt flatmate-wide', '<b>Challenge a friend</b><small>One short delivery. They get the same one.</small>', () => play({ mode: 'challenge', n: newSeed() }));
        modes.append(daily, endless, friend);
        const shop = KV.el('div', 'flatmate-m-shop');
        UPS.forEach(([id, name, what]) => {
          const cost = C.ups[id].cost, own = sv.ups[id], short = cost - sv.fund;
          const b = btn('flatmate-m-up' + (own ? ' flatmate-own' : short > 0 ? ' flatmate-poor' : ''), '<b>' + name + '</b><span>' + what + '</span><em>' + (own ? 'Bought' : short > 0 ? KV.inr(short) + ' more' : 'Buy ' + KV.inr(cost)) + '</em>', () => {
            if (sv.ups[id] || sv.fund < cost) { KV.sfx('bad'); return; }
            sv.fund -= cost; sv.ups[id] = 1; store(sv); KV.sfx('coin'); menu();
          });
          b.setAttribute('aria-disabled', own || short > 0 ? 'true' : 'false');
          shop.appendChild(b);
        });
        const got = ACH.filter(([id]) => sv.ach[id]), todo = ACH.find(([id]) => !sv.ach[id]);
        const ach = KV.el('div', 'flatmate-m-ach', '<span>Badges ' + got.length + ' / ' + ACH.length + '</span>' + got.map(([, name, how]) => '<i class="flatmate-got" title="' + how + '">' + name + '</i>').join('') + (todo ? '<i>Next: ' + todo[2] + '</i>' : ''));
        root.append(head, go, grid, modes, KV.el('p', 'flatmate-m-h', 'Spend the flat fund'), shop, ach);
        go.focus({ preventScroll: true });
      }

      // ---------- one month, daily or endless run ----------
      function play(spec) {
        clear(); root.classList.add('flatmate-play');
        const mode = spec.mode, lvN = mode === 'level' ? KV.clamp(spec.n | 0, 1, LV) : 0, endlessRun = mode === 'endless';
        // A round for a friend: the seed fixes the groceries, the mess already inside and the twist. No upgrades, nothing saved.
        const ch = mode === 'challenge', friend = ch && api.challenge && api.challenge.seed === spec.n ? api.challenge.score : null;
        const E = C.endless, seed = ch ? spec.n : today(), rnd = mode === 'daily' || ch ? mulberry(seed) : Math.random, T = ch ? C.challenge : C.daily;
        const L = mode === 'level' ? C.levels[lvN - 1] : mode === 'daily' || ch ? Object.assign({}, T, T.twists[seed % T.twists.length]) : E;
        const U = ch ? {} : sv.ups, tutorial = mode === 'level' && lvN === 1 && !sv.played;
        const pick = a => a[Math.floor(rnd() * a.length)];
        const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
        const { canvas, ctx, toLocal } = KV.makeCanvas(root, W, H);
        canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', 'The shared fridge. Drag groceries from the belt into it.');

        // geometry
        const mc = L.cols || C.grid.cols, R = (L.rows || C.grid.rows) + (U.shelf ? 1 : 0), DC = C.grid.door, TC = mc + DC, GAP = LY.doorGap;
        const CS = Math.min(C.cell.max, Math.floor((W - GAP - 20) / TC), Math.floor(LY.fridgeH / R));   // a smaller fridge is drawn with larger cells
        const gw = TC * CS + GAP, gx = Math.round((W - gw) / 2), gy = LY.gridY + Math.round((LY.fridgeH - R * CS) / 2), doorX = gx + mc * CS + GAP;
        const lift = Math.round(CS * C.drag.lift);
        const cx = c => c < mc ? gx + c * CS : doorX + (c - mc) * CS, cy = r => gy + r * CS;
        const zone = (c, r) => c < 0 || r < 0 || c >= TC || r >= R ? null : c >= mc ? 'd' + (r >> 1) : r === 0 ? 'f' : 'm';
        const grid = []; for (let r = 0; r < R; r++) grid.push(new Array(TC).fill(null));
        const placed = new Map();
        const cap = C.belt.cap, BC = C.belt.cell, holdOn = !!U.hold, bx0 = holdOn ? 74 : 8, slotW = (W - 8 - bx0) / cap, beltMid = LY.beltY + LY.beltH / 2 + 4;
        const beltCell = p => Math.min(BC, (slotW - 12) / p.w, (LY.beltH - 22) / p.h);   // small items are drawn larger so they stay readable
        const slotX = i => bx0 + i * slotW + slotW / 2, holdX = 39;
        const BTN = { pause: [24, LY.barY, 15], undo: [70, LY.barY, 21], rot: [322, LY.barY - 2, 30] };
        const gapMul = U.chai ? C.ups.chai.slow : 1;

        // pieces
        let pid = 1;
        const size = k => KINDS[k].c.length;
        const dims = p => { p.w = 0; p.h = 0; for (const [x, y] of p.cells) { p.w = Math.max(p.w, x + 1); p.h = Math.max(p.h, y + 1); } return p; };
        const mk = (kind, owner) => { const K = KINDS[kind]; return dims({ id: pid++, kind, owner, cells: K.c.map(q => q.slice()), n: K.c.length, ax: K.a ? K.a[0] : 0.5, ay: K.a ? K.a[1] : 0.5, x: W + 60, sq: 0 }); };
        const turn = p => { const h = p.h, ax = p.ax; p.cells = p.cells.map(([x, y]) => [h - 1 - y, x]); p.ax = h - p.ay; p.ay = ax; return dims(p); };
        const turned = (p, n) => { const q = dims({ id: p.id, kind: p.kind, owner: p.owner, cells: p.cells.map(c => c.slice()), ax: p.ax, ay: p.ay }); for (let i = 0; i < n; i++) turn(q); return q; };

        // Legal spot? Returns null, or how many same-owner neighbours it touches and which neighbours it offends.
        function fit(p, c0, r0) {
          let z = null;
          for (const [x, y] of p.cells) { const c = c0 + x, r = r0 + y, zz = zone(c, r); if (!zz || grid[r][c] || (z && zz !== z)) return null; z = zz; }
          const tg = KINDS[p.kind].tag; let adj = 0; const clash = new Map();
          for (const [x, y] of p.cells) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const c = c0 + x + dx, r = r0 + y + dy; if (zone(c, r) !== z) continue;
            const g = grid[r][c]; if (!g || g.m) continue;
            if (g.o === p.owner && g.k !== 'old') adj++;
            const why = clashes(tg, g.t); if (why && !clash.has(g.pid)) clash.set(g.pid, { c: c0 + x, r: r0 + y, nc: c, nr: r, why, g });
          }
          return { adj: Math.min(adj, S.adjMax), clash: [...clash.values()] };
        }
        const anyFit = p => { for (let k = 0; k < 4; k++) { const q = turned(p, k); for (let r = 0; r <= R - q.h; r++) for (let c = 0; c <= TC - q.w; c++) if (fit(q, c, r)) return true; } return false; };
        const put = (p, c0, r0) => {
          const tg = KINDS[p.kind].tag, cells = p.cells.map(([x, y]) => [c0 + x, r0 + y]);
          for (const [c, r] of cells) grid[r][c] = { pid: p.id, o: p.owner, k: p.kind, t: tg };
          placed.set(p.id, { id: p.id, kind: p.kind, owner: p.owner, cells, n: p.n, ax: c0 + p.ax, ay: r0 + p.ay, pop: 0 });
        };
        const fullRows = () => { const out = []; for (let r = 1; r < R; r++) { let ok = true; for (let c = 0; c < mc; c++) { const g = grid[r][c]; if (!g || g.m) { ok = false; break; } } if (ok) out.push(r); } return out; };
        // junk dropped anywhere it fits in the main shelves
        function junk(kind, owner, tries) {
          for (let t = 0; t < tries; t++) {
            const q = mk(kind, owner); for (let k = Math.floor(rnd() * 4); k > 0; k--) turn(q);
            const c = Math.floor(rnd() * (mc - q.w + 1)), r = 1 + Math.floor(rnd() * (R - q.h));
            if (!fit(q, c, r)) continue;
            q.kind = 'old'; put(q, c, r);
            if (fullRows().length) { for (const [x, y] of q.cells) grid[r + y][c + x] = null; placed.delete(q.id); continue; }
            return { c, r, q };
          }
          return null;
        }

        // ---------- the delivery ----------
        const kindsOk = (L.kinds || C.kinds).split(' ');
        let deck = [];
        const offered = [0, 0, 0, 0, 0];
        if (!endlessRun) {
          const lists = [0, 1, 2, 3].map(o => {
            const mine = OWN[o].filter(k => kindsOk.includes(k)), out = []; let sum = 0;
            if (L.sweets) { const k = rnd() < 0.5 ? 'sweetA' : 'sweetB'; out.push(k); sum += size(k); }
            while (sum < L.cells) { const opts = mine.filter(k => size(k) <= L.cells - sum), k = opts.length ? pick(opts) : 'dabba'; out.push(k); sum += size(k); }
            return shuffle(out).map(k => [k, o]);
          });
          const left = lists.map(l => l.length); let n = left.reduce((a, b) => a + b, 0), last = -1;
          while (n > 0) {
            let o, guard = 0; do { let t = rnd() * n; o = 0; while (t >= left[o]) { t -= left[o]; o++; } } while (o === last && left[o] < n && guard++ < 3);
            deck.push(lists[o][lists[o].length - left[o]]); left[o]--; n--; last = o;
          }
          for (let i = 0; i < (L.guest || 0); i++) deck.splice(Math.min(deck.length, 2 + Math.round((i + rnd() * 0.6) * deck.length / L.guest)), 0, [pick(TIFFINS), 4]);
          if (tutorial) { const i = deck.findIndex(d => d[0] === 'curd'); if (i > 0) deck.unshift(deck.splice(i, 1)[0]); }
          deck = deck.map(([k, o]) => mk(k, o));
          deck.forEach(p => { offered[p.owner] += p.n; });
        }
        // Month end: the fridge starts full of old stuff with gaps cut to fit exactly what is coming.
        if (L.puzzle) {
          const keep = []; for (let r = 0; r < R; r++) keep.push(new Array(TC).fill(false));
          const ok = [];
          deck.forEach(p => {
            for (let t = 0; t < 600; t++) {
              const q = turned(p, Math.floor(rnd() * 4)), c = Math.floor(rnd() * (TC - q.w + 1)), r = Math.floor(rnd() * (R - q.h + 1));
              let z = null, good = true;
              for (const [x, y] of q.cells) { const zz = zone(c + x, r + y); if (!zz || keep[r + y][c + x] || (z && zz !== z) || (zz !== 'm' && rnd() < 0.7)) { good = false; break; } z = zz; }
              if (!good) continue;
              for (const [x, y] of q.cells) keep[r + y][c + x] = true; ok.push(p); return;
            }
          });
          deck = ok; offered.fill(0); deck.forEach(p => { offered[p.owner] += p.n; });
          const free = []; for (let r = 0; r < R; r++) for (let c = 0; c < TC; c++) if (!keep[r][c]) free.push([c, r]);
          const holes = new Set(shuffle(free).slice(0, L.puzzle.slack + (U.shelf ? L.puzzle.shelfSlack : 0)).map(q => q[0] + ',' + q[1]));
          for (let r = 1; r < R; r++) { let gap = false; for (let c = 0; c < mc; c++) if (keep[r][c] || holes.has(c + ',' + r)) gap = true; if (!gap) holes.add(Math.floor(rnd() * mc) + ',' + r); }
          for (const [c, r] of free) if (!holes.has(c + ',' + r)) { const q = mk('old', 5); put(q, c, r); }
        }
        for (let i = 0; i < (L.prefill || 0); i++) junk(pick(JUNK), L.sneak ? 2 : 5, 30);
        const total = deck.length, totalCells = deck.reduce((s, p) => s + p.n, 0);
        const gap0 = L.gap * gapMul, clockMax = ch ? L.secs : total * gap0 + C.timeSlack;
        let made = 0, bagO = [];
        const nextPiece = () => {
          if (!endlessRun) return deck[made++];
          made++;
          if (made % E.guestEvery === 0) return mk(pick(TIFFINS), 4);
          if (!bagO.length) bagO = shuffle([0, 1, 2, 3]);
          const o = bagO.pop(), p = mk(pick(OWN[o]), o); offered[o] += p.n; return p;
        };
        const gapNow = () => endlessRun ? Math.max(E.gapMin, E.gap - made * E.shrink) * gapMul : gap0;
        // Par is what a tidy, brisk month scores; star thresholds are shares of it.
        const parClears = L.parClears != null ? L.parClears : Math.floor(totalCells * S.parFill / mc);
        const par = totalCells * S.cell + total * S.adjPar + parClears * S.clear * S.parCombo + S.fair + S.allIn + P.max * S.peacePoint + total * gap0 * S.parEarly * S.time;
        // However good the score, food outside the fridge takes stars away: maxLeft[k] items is the most that still allows k + 1 stars.
        const maxLeft = (L.starLeft || C.starLeft).map(f => Math.floor(total * f));
        const marks = endlessRun || ch ? null : (L.stars || C.stars).map(f => Math.round(par * f / 10) * 10);

        // ---------- state ----------
        const belt = []; let hold = null, hand = null, sel = 0, kbUsed = false, kc = Math.max(0, (mc >> 1) - 1), kr = Math.min(R - 2, 3);
        let time = clockMax, spawnT = 0.5, clock = 0, paused = false, ended = false, result = null, closeT = 0, endWhy = '';
        let peace = P.start, score = 0, combo = 0, shelves = 0, snugs = 0, nPlaced = 0, adjN = 0, scrubs = 0, melted = 0, bigCombo = false, noodles = !!U.noodles, warned = false, shownStars = 0, stuckT = 0, tickAt = F.tick;
        const stored = [0, 0, 0, 0, 0], left = [0, 0, 0, 0, 0], anger = [0, 0, 0, 0, 0];
        let undos = U.undo ? C.ups.undo.count : 0, lastMove = null;
        let mouldT = L.mould ? L.mould.first : 0, spreadT = L.mould ? L.mould.spread : 0, mouldOn = !!L.mould;
        const cut = L.cut ? { on: false, t: L.cut.first, melt: 0 } : null;
        let sneakT = L.sneak ? L.sneak.first : 0, night = 0, nightDone = false;
        let snackT = U.chai && !L.noCook ? C.ups.chai.snack : 0;
        // Mould for a friend's round: every growth ranks the whole fridge by the seed and takes the best cell that is open, so it depends on the packing as little as it can.
        let growths = 0;
        const grow = () => { growths++; }, sprout = a => {
          if (!ch) return KV.pick(a);
          const q = mulberry(seed ^ Math.imul(growths, 0x9E3779B1)), rank = grid.map(row => row.map(() => q()));
          return a.reduce((m, z) => rank[z[1]][z[0]] < rank[m[1]][m[0]] ? z : m);
        };
        let shake = 0, note = '', noteKind = '', noteT = 0, banner = 2.4, taught = tutorial ? 0 : 9;
        const floats = [], parts = [], fallers = [], flashes = [];
        const say = (text, kind) => { note = text; noteKind = kind || ''; noteT = 0; };
        const float = (x, y, text, col, size) => { floats.push({ x: KV.clamp(x, 30, W - 30), y, text, col: col || '#fff1cf', size: size || 15, t: 0 }); if (floats.length > 12) floats.shift(); };
        const burst = (x, y, col, n) => { if (calm) n = Math.ceil(n / 3); for (let i = 0; i < n; i++) parts.push({ x, y, vx: KV.rand(-90, 90), vy: KV.rand(-150, -20), col, t: 0, life: KV.rand(0.35, 0.7), s: KV.rand(2.5, 5) }); if (parts.length > 160) parts.splice(0, parts.length - 160); };
        const jolt = a => { if (!calm) shake = Math.max(shake, a); };
        const line = k => KV.pick(NOTES[k]);
        const outside = () => left.reduce((a, b) => a + b, 0) + melted, starCap = () => maxLeft.filter(m => outside() <= m).length;
        say(tutorial ? 'Drag the food into the fridge. Tap a piece to turn it.' : mode === 'level' ? MONTHS[lvN - 1][2] : mode === 'daily' ? 'Daily delivery. Same groceries for everyone today.' : ch ? (L.mould ? 'Mould grows on empty shelves. Tap it to scrub.' : L.cut ? 'Power cuts melt whatever is in the freezer row.' : L.guest ? 'A guest is here, with tiffins no shelf was built for.' : 'Festive season. Huge mithai boxes are coming.') : 'Endless lease. The deliveries only get faster.', 'hint');

        function hurt(n, o) {
          peace = Math.max(0, Math.round(peace - n));
          if (o != null) anger[o] = F.anger;
          if (noodles && peace > 0 && peace < C.ups.noodles.below) { noodles = false; peace += C.ups.noodles.gain; say(line('noodles'), 'good'); float(W / 2, 80, 'Peace +' + C.ups.noodles.gain, '#35b37a', 17); KV.sfx('coin'); }
          else if (!warned && peace > 0 && peace <= P.low) { warned = true; say(line('low'), 'bad'); }
        }
        // An item that never made it into the fridge. The same flatmate ignored twice minds it more.
        function leave(p, quiet) {
          const i = belt.indexOf(p); if (i >= 0) belt.splice(i, 1); if (hold === p) hold = null; if (hand && hand.p === p) hand = null;
          const o = p.owner, loss = o < 4 ? (P.left + P.leftRepeat * left[o]) * (L.leftMult || 1) : P.guestLeft;
          left[o]++; hurt(loss, o); score = Math.max(0, score - S.left); combo = 0; if (lastMove) lastMove.combo = 0;
          fallers.push({ p, x: p.x || slotX(0), y: beltMid, vx: KV.rand(-140, -60), vy: -220, a: 0, t: 0 });
          float(o < 4 ? 48 + o * 87.5 : W / 2, 52, 'Peace \u2212' + Math.round(loss), '#ff8fb8', 15);
          if (!quiet) { say(o < 4 ? fill(line('left'), { n: MATES[o].name, x: KINDS[p.kind].n }) : line('guest'), 'bad'); KV.sfx('bad'); jolt(F.shake); }
        }
        function emptyRow(r) {
          flashes.push({ r, t: 0 });
          for (let c = 0; c < mc; c++) {
            const g = grid[r][c]; if (!g || g.m) continue;
            const e = placed.get(g.pid); burst(cx(c) + CS / 2, cy(r) + CS / 2, MATES[g.o].col, 5);
            if (e) { e.cells = e.cells.filter(q => !(q[0] === c && q[1] === r)); if (!e.cells.length) placed.delete(g.pid); } grid[r][c] = null;
          }
        }
        // The chai upgrade: every so often everyone sits down together and the fullest shelf gets eaten.
        function snack() {
          let best = 0, n = Math.ceil(mc * C.ups.chai.atLeast) - 1;
          for (let r = 1; r < R; r++) { const k = grid[r].slice(0, mc).filter(g => g && !g.m).length; if (k > n) { n = k; best = r; } }
          if (!best) { snackT = 1; return; }
          snackT = C.ups.chai.snack; emptyRow(best); lastMove = null; score += S.snack; say(line('chai'), 'good'); float(gx + mc * CS / 2, cy(best) + 6, 'Chai break +' + S.snack, '#f5b700', 17); KV.sfx('good');
        }
        function place(p, c0, r0, f) {
          const i = belt.indexOf(p), from = hold === p ? 'hold' : 'belt';
          if (U.undo) lastMove = { p, from, i, cells: p.cells.map(q => q.slice()), ax: p.ax, ay: p.ay, grid: grid.map(row => row.slice()), placed: new Map([...placed].map(([k, v]) => [k, Object.assign({}, v)])), stored: stored.slice(), score, peace, combo, shelves, snugs, nPlaced, adjN, noodles, bigCombo };
          if (i >= 0) belt.splice(i, 1); if (hold === p) hold = null;
          put(p, c0, r0); placed.get(p.id).pop = F.pop;
          if (p.owner < 5) stored[p.owner] += p.n;
          nPlaced++; adjN += f.adj;
          let gain = p.n * S.cell + f.adj * S.adj;
          const px = cx(c0) + p.w * CS / 2, py = cy(r0) + p.h * CS / 2;
          burst(px, py, MATES[p.owner].col, 6 + p.n);
          if (f.clash.length) {
            const n = Math.min(f.clash.length, P.clashMax), k = f.clash[0], vegSide = k.why === 'N' ? (KINDS[p.kind].tag.includes('V') ? p : k.g) : (KINDS[p.kind].tag.includes('D') ? p : k.g);
            const other = vegSide === p ? k.g : p, who = (vegSide.owner != null ? vegSide.owner : vegSide.o);
            hurt(P.clash * n * (U.labels ? C.ups.labels.factor : 1), who < 4 ? who : null); gain -= S.clash * n;
            say(fill(line(k.why), { n: MATES[who < 4 ? who : 1].name, x: KINDS[other.kind || other.k].n, y: KINDS[vegSide.kind || vegSide.k].n }), 'bad');
            for (const q of f.clash) burst((cx(q.c) + cx(q.nc)) / 2 + CS / 2, (cy(q.r) + cy(q.nr)) / 2 + CS / 2, '#ff5a5a', 8);
            KV.sfx('bad'); jolt(F.shake * 0.7);
          }
          const cook = !L.noCook, full = fullRows(), rows = cook ? full : [];
          if (!cook) for (const q of full) if (q >= r0 && q < r0 + p.h && c0 < mc && p.cells.some(z => z[1] + r0 === q)) { gain += S.snug; snugs++; flashes.push({ r: q, t: 0 }); float(gx + mc * CS / 2, cy(q) + 6, 'Packed +' + S.snug, '#f5b700', 17); KV.sfx('coin'); }
          if (rows.length) {
            combo++; shelves += rows.length; if (rows.length > 1) bigCombo = true;
            const bonus = Math.round(S.clear * rows.length * (rows.length > 1 ? S.multi : 1) * (1 + Math.min(combo - 1, S.comboMax) * S.comboStep));
            gain += bonus; peace = Math.min(P.max, peace + P.clear * rows.length);
            for (const r of rows) {
              emptyRow(r);
            }
            say(rows.length > 1 ? line('combo') : fill(line('clear'), { n: KV.pick(MATES.slice(0, 4)).name }), 'good');
            float(gx + mc * CS / 2, cy(rows[0]) + 6, (combo > 1 ? 'Combo x' + combo + '  ' : '') + '+' + bonus, '#f5b700', 20);
            KV.sfx('coin'); if (taught < 2) taught = 2;
          } else {
            combo = 0;
            if (!f.clash.length) { KV.sfx(f.adj ? 'good' : 'tap'); if (f.adj >= 2) float(px, py - 14, 'Apna corner +' + f.adj * S.adj, MATES[p.owner].col, 13); }
          }
          score = Math.max(0, score + gain);
          if (!rows.length) float(px, py - 2, (gain >= 0 ? '+' : '\u2212') + Math.abs(gain), gain >= 0 ? '#fff1cf' : '#ff8fb8', 14);
          if (taught < 1) { taught = 1; say('Fill a shelf from end to end. Someone cooks it and it empties.', 'hint'); }
          const lit = marks ? Math.min(starCap(), marks.filter(m => score >= m).length) : 0; if (lit > shownStars) { shownStars = lit; KV.sfx('coin'); }
          if (!ch && scrubs >= C.ach.scrub) grant('scrub');
          if (U.undo) { lastMove.dScore = score - lastMove.score; lastMove.dPeace = peace - lastMove.peace; lastMove.ate = lastMove.noodles && !noodles; }   // a take-back returns only what this drop changed
        }
        function undo() {
          const m = lastMove;
          if (!m || undos <= 0 || ended) { KV.sfx('bad'); return; }
          if (m.from === 'hold' ? hold : belt.length >= cap && !(holdOn && !hold)) { KV.sfx('bad'); say('No room on the belt to take that back.', 'hint'); return; }
          for (let r = 0; r < R; r++) for (let c = 0; c < TC; c++) { const g = grid[r][c], was = m.grid[r][c], food = was && !was.m ? was : null; grid[r][c] = food || (g && g.m ? g : null); }   // food goes back, today's mould stays
          placed.clear(); m.placed.forEach((v, k) => placed.set(k, v));
          m.stored.forEach((v, i) => { stored[i] = v; });
          score = Math.max(0, score - m.dScore); peace = KV.clamp(peace - m.dPeace, 1, P.max); combo = m.combo; shelves = m.shelves; snugs = m.snugs; nPlaced = m.nPlaced; adjN = m.adjN; if (m.ate) noodles = true; bigCombo = m.bigCombo;
          const p = m.p; p.cells = m.cells; p.ax = m.ax; p.ay = m.ay; dims(p);
          if (m.from === 'hold' || belt.length >= cap) { hold = p; } else { belt.splice(Math.min(m.i < 0 ? 0 : m.i, belt.length), 0, p); p.x = slotX(0) - 40; }
          undos--; lastMove = null; hand = null; KV.sfx('tap'); say('Taken back. ' + undos + ' left this month.', 'hint');
        }
        function scrub(c, r) {
          const g = grid[r] && grid[r][c]; if (!g || !g.m) return false;
          grid[r][c] = null; scrubs++; score += S.scrub; burst(cx(c) + CS / 2, cy(r) + CS / 2, '#9bd13b', 9); float(cx(c) + CS / 2, cy(r), '+' + S.scrub, '#9bd13b', 13); KV.sfx('tap');
          if (!ch && scrubs >= C.ach.scrub) grant('scrub');
          return true;
        }
        const spin = p => { if (!p) return; turn(p); p.sq = 0.16; KV.sfx('tick'); if (hand && hand.p === p && hand.mode === 'kb') { kc = KV.clamp(kc, 0, TC - p.w); kr = KV.clamp(kr, 0, R - p.h); } };

        // Where a dragged piece would land: the nearest legal spot to where it is hovering.
        function ghostAt(p, px, py) {
          if (px < gx - CS || px > gx + gw + CS || py < gy - CS || py > gy + R * CS + CS * 0.7) return null;
          const tlx = px - p.w * CS / 2, tly = py - p.h * CS / 2, door = px > gx + mc * CS + GAP / 2 && p.w <= DC;
          const c0 = door ? KV.clamp(mc + Math.round((tlx - doorX) / CS), mc, TC - p.w) : KV.clamp(Math.round((tlx - gx) / CS), 0, Math.max(0, mc - p.w)), r0 = KV.clamp(Math.round((tly - gy) / CS), 0, R - p.h);
          let best = null, bd = 1e9; const mg = C.drag.magnet;
          for (let dr = -mg; dr <= mg; dr++) for (let dc = -mg; dc <= mg; dc++) {
            const c = c0 + dc, r = r0 + dr, f = fit(p, c, r); if (!f) continue;
            const d = Math.hypot(cx(c) - tlx, cy(r) - tly) + (dc || dr ? 6 : 0); if (d < bd) { bd = d; best = { c, r, f }; }
          }
          return best || { c: c0, r: r0, f: null };
        }
        const rowsDone = (p, c0, r0) => { const out = []; for (let r = Math.max(1, r0); r < r0 + p.h; r++) { let ok = true; for (let c = 0; c < mc; c++) { const g = grid[r][c]; if (g && g.m) { ok = false; break; } if (!g && !p.cells.some(q => q[0] + c0 === c && q[1] + r0 === r)) { ok = false; break; } } if (ok && c0 < mc) out.push(r); } return out; };
        const ghost = () => !hand ? null : hand.mode === 'kb' ? { c: kc, r: kr, f: fit(hand.p, kc, kr) } : hand.moved ? ghostAt(hand.p, hand.x, hand.y - hand.lift) : null;
        const overHold = h => holdOn && h.mode === 'ptr' && h.x < bx0 - 2 && h.y - h.lift * 0.5 > LY.beltY - 20 && h.y - h.lift * 0.5 < LY.beltY + LY.beltH + 26;
        function toHold(p) {
          if (!holdOn) return false;
          if (hold === p) return true;
          const i = belt.indexOf(p), old = hold;
          if (i < 0) return false;
          if (old) { belt[i] = old; old.x = slotX(i); } else belt.splice(i, 1);
          hold = p; KV.sfx('tap'); return true;
        }
        function drop() {
          const h = hand; if (!h) return;
          if (overHold(h)) { toHold(h.p); hand = null; return; }
          const g = ghost();
          if (g && g.f) { hand = null; place(h.p, g.c, g.r, g.f); return; }
          if (h.mode === 'kb') { KV.sfx('bad'); jolt(3); return; }
          if (g) KV.sfx('bad');
          hand = null;
        }
        function grab() {
          const p = belt[sel] || belt[0] || hold; if (!p) return false;
          hand = { p, mode: 'kb' }; kc = KV.clamp(kc, 0, TC - p.w); kr = KV.clamp(kr, 0, R - p.h);
          if (noteKind === 'hint' || !note) say(KV.pick(LABELS[iconOf(p.kind)] || LABELS.dabba), 'label');
          return true;
        }

        // ---------- input ----------
        const inBtn = (b, q) => Math.hypot(q.x - b[0], q.y - b[1]) <= b[2] + 6;
        const beltAt = q => { if (q.y < LY.beltY - 6 || q.y > LY.beltY + LY.beltH + 14) return null; if (holdOn && q.x < bx0 - 2) return hold; const i = Math.floor((q.x - bx0) / slotW); return belt[i] && Math.abs(belt[i].x - slotX(i)) < slotW ? belt[i] : null; };
        const PAUSE_BTNS = { go: [W / 2 - 110, 300, 220, 54], quit: [W / 2 - 80, 372, 160, 40] };
        const inRect = (b, q) => q.x >= b[0] && q.x <= b[0] + b[2] && q.y >= b[1] && q.y <= b[1] + b[3];
        const down = e => {
          e.preventDefault();
          const q = toLocal(e);
          if (ended) return;
          if (paused) { if (inRect(PAUSE_BTNS.quit, q)) { KV.sfx('tap'); menu(); } else { paused = false; KV.sfx('tap'); } return; }
          if (hand && hand.mode === 'ptr') { if (e.pointerId !== hand.id) spin(hand.p); return; }
          if (inBtn(BTN.pause, q)) { paused = true; hand = null; KV.sfx('tap'); return; }
          if (inBtn(BTN.rot, q)) { spin(hand ? hand.p : belt[sel] || belt[0] || hold); return; }
          if (U.undo && inBtn(BTN.undo, q)) { undo(); return; }
          const p = beltAt(q);
          if (p) {
            hand = { p, mode: 'ptr', id: e.pointerId, x: q.x, y: q.y, sx: q.x, sy: q.y, moved: false, t0: performance.now(), lift: e.pointerType === 'mouse' ? 0 : lift };
            const i = belt.indexOf(p); if (i >= 0) sel = i;
            try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* older browsers */ }
            return;
          }
          if (hand && hand.mode === 'kb') return;
          const c = q.x >= doorX ? mc + Math.floor((q.x - doorX) / CS) : Math.floor((q.x - gx) / CS), r = Math.floor((q.y - gy) / CS);
          if (zone(c, r) && q.x >= gx) scrub(c, r);
        };
        const move = e => {
          const h = hand; if (!h || h.mode !== 'ptr' || e.pointerId !== h.id) return;
          const q = toLocal(e); h.x = q.x; h.y = q.y;
          if (!h.moved && Math.hypot(q.x - h.sx, q.y - h.sy) > C.drag.tapMove) { h.moved = true; say(KV.pick(LABELS[iconOf(h.p.kind)] || LABELS.dabba), 'label'); }
        };
        const up = e => {
          const h = hand; if (!h || h.mode !== 'ptr' || e.pointerId !== h.id) return;
          if (e.type === 'pointercancel') { hand = null; return; }
          const q = toLocal(e); h.x = q.x; h.y = q.y;
          if (!h.moved && performance.now() - h.t0 < C.drag.tapMs) { hand = null; spin(h.p); return; }
          if (!h.moved) { hand = null; return; }
          drop();
        };
        canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
        const noMenu = e => e.preventDefault(); canvas.addEventListener('contextmenu', noMenu);
        const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
        const onKey = e => {
          if (e.ctrlKey || e.metaKey || e.altKey || !e.key || ended) return;
          const k = e.key.length === 1 ? e.key.toLowerCase() : e.key, act = k === ' ' || k === 'Enter';
          const onBtn = document.activeElement && /^(BUTTON|A|INPUT|TEXTAREA)$/.test(document.activeElement.tagName);
          if (act && onBtn) return;   // the shell's own buttons keep Enter and Space
          if (paused) { if (k === 'm') menu(); else if (act || k === 'p' || k === 'Escape') { e.preventDefault(); paused = false; } return; }
          if (ARROWS[k]) {
            e.preventDefault(); kbUsed = true;
            if (hand && hand.mode === 'ptr') return;
            if (!hand) { grab(); return; }
            kc = KV.clamp(kc + ARROWS[k][0], 0, TC - hand.p.w); kr = KV.clamp(kr + ARROWS[k][1], 0, R - hand.p.h);
          } else if (act) {
            e.preventDefault(); if (e.repeat) return; kbUsed = true;
            if (hand && hand.mode === 'kb') drop(); else if (!hand) grab();
          } else if (k === 'r') { kbUsed = true; spin(hand ? hand.p : belt[sel] || belt[0] || hold); }
          else if (k >= '1' && k <= '3') { kbUsed = true; if (hand && hand.mode === 'ptr') return; if (belt[+k - 1]) { sel = +k - 1; hand = null; grab(); } }
          else if (k === 'h') { if (!holdOn) return; kbUsed = true; if (hand && hand.mode === 'kb') { if (hand.p === hold) hand = null; else { toHold(hand.p); hand = null; } } else if (!hand && hold) { hand = { p: hold, mode: 'kb' }; kc = KV.clamp(kc, 0, TC - hold.w); kr = KV.clamp(kr, 0, R - hold.h); } else if (!hand && belt[sel]) toHold(belt[sel]); }
          else if (k === 'z' || k === 'u') undo();
          else if (k === 's') { let best = null, bd = 1e9; for (let r = 0; r < R; r++) for (let c = 0; c < TC; c++) if (grid[r][c] && grid[r][c].m) { const d = Math.abs(c - kc) + Math.abs(r - kr); if (d < bd) { bd = d; best = [c, r]; } } if (best) scrub(best[0], best[1]); }
          else if (k === 'p' || k === 'Escape') { if (hand) hand = null; else paused = true; }
        };
        addEventListener('keydown', onKey);
        const onHide = () => { if (document.hidden && !ended) { paused = true; hand = null; } };
        document.addEventListener('visibilitychange', onHide);

        // ---------- month end ----------
        // Nothing is saved here: no fund, stars or badges. Only the score goes into the link.
        function finishChallenge(survived, leftN, bonus) {
          const d = friend == null ? 1 : score - friend;
          replaySoon(spec); closeT = C.closeSeconds;
          result = {
            versus: true, won: d > 0, score, display: num(score), challenge: { seed, score }, sub: 'Friend challenge', nextLabel: 'Play this round again',
            title: friend == null ? 'Ab Dost Ki Baari' : d > 0 ? 'You beat your friend' : d ? 'Your friend wins' : 'Dead level with your friend',
            blurb: friend == null ? 'Send the link. Your friend gets this exact delivery, with ' + num(score) + ' to beat.' : 'You ' + num(score) + ', friend ' + num(friend) + '. ' + (d > 0 ? 'Your fridge is a museum. Theirs is evidence.' : d ? num(-d) + ' short. Same groceries, one more time?' : 'Split the fridge.'),
            note: survived ? '' : 'Peace hit zero. The flat group has been renamed \u201cEx-Flatmates\u201d.',
            stats: [['Items packed', nPlaced], ['Shelves cooked', shelves], ['Left out', leftN + (melted ? ' (+' + melted + ' melted)' : '')]].concat(bonus.filter(b => b[1]).map(b => [b[0], '+' + b[1]]))
          };
          KV.sfx(survived ? 'good' : 'bad');
        }
        function finish(why) {
          if (ended) return; ended = true; hand = null; endWhy = why;
          const survived = peace > 0, leftN = left.reduce((a, b) => a + b, 0);
          const four = stored.slice(0, 4), mx = Math.max(...four), mn = Math.min(...four), fair = mx > 0 ? mn / mx : 0;
          let bFair = 0, bPeace = 0, bTime = 0, bAll = 0;
          if (survived && !endlessRun) { bFair = Math.round(S.fair * fair); bPeace = Math.round(peace * S.peacePoint); bTime = why === 'done' ? Math.round(Math.max(0, time) * S.time) : 0; bAll = leftN === 0 && !melted ? S.allIn : 0; }
          score += bFair + bPeace + bTime + bAll;
          if (ch) return finishChallenge(survived, leftN, [['Peace', bPeace], ['Fair shares', bFair], ['All in', bAll], ['Time left', bTime]]);
          const stars = marks ? (survived ? Math.min(starCap(), marks.filter(m => score >= m).length) : 0) : null;
          const earn = Math.round(score / (endlessRun ? C.fund.endless : C.fund.perPoints)) + (stars || 0) * C.fund.perStar, fresh = [];
          const badge = id => { if (grant(id)) fresh.push(ACH.find(a => a[0] === id)[1]); };
          sv.played = true; sv.fund += earn;
          let nextLabel, sub, record = false;
          if (mode === 'level') {
            record = score > sv.best[lvN - 1] && sv.best[lvN - 1] > 0;
            sv.best[lvN - 1] = Math.max(sv.best[lvN - 1], score); sv.stars[lvN - 1] = Math.max(sv.stars[lvN - 1], stars);
            if (stars > 0 && lvN === sv.lvl && lvN < LV) sv.lvl = lvN + 1;
            sub = 'Month ' + lvN + ' of ' + LV + ' \u00b7 ' + MONTHS[lvN - 1][0];
            if (stars > 0 && lvN < LV) nextLabel = 'Next: Month ' + (lvN + 1) + ', ' + MONTHS[lvN][0];
            else if (stars > 0) nextLabel = 'Back to the flat';
            else { nextLabel = 'Retry Month ' + lvN; retry = spec; }
            if (stars > 0 && leftN === 0 && !melted) badge('perfect');
            if (stars > 0 && peace <= C.ach.close) badge('close');
            if (stars > 0 && adjN >= C.ach.neat) badge('neat');
            if (sv.stars[LV - 1] > 0) badge('lease');
            if (sv.stars.every(s => s === 3)) badge('deposit');
          } else if (mode === 'daily') {
            if (sv.daily.d !== seed) { sv.daily = { d: seed, best: 0, days: sv.daily.days + 1 }; }
            record = score > sv.daily.best && sv.daily.best > 0; sv.daily.best = Math.max(sv.daily.best, score);
            sub = 'Daily delivery'; nextLabel = 'Pack today\u2019s delivery again'; retry = spec;
            if (sv.daily.days >= C.ach.days) badge('daily');
          } else {
            record = score > sv.endless && sv.endless > 0; sv.endless = Math.max(sv.endless, score);
            sub = 'Endless lease \u00b7 ' + nPlaced + ' items'; nextLabel = 'Sign another lease'; retry = spec;
            if (nPlaced >= C.ach.endless) badge('endless');
          }
          if (!survived) badge('ex');
          if (bigCombo) badge('combo');
          if (scrubs >= C.ach.scrub) badge('scrub');
          store(sv);

          const tier = stars != null ? 3 - stars : (t => t < 0 ? TITLES.length - 1 : t)((endlessRun ? E.titles : C.titles).findIndex(t => score >= t));
          const [title, blurb] = TITLES[tier];
          const capped = marks && survived && stars < 3 && stars === starCap(), nextMark = marks && survived && !capped && stars < 3 ? marks[stars] - score : 0, upg = cheapest();
          const lines = [], lo = four.indexOf(mn), hi = four.indexOf(mx);
          if (!survived) lines.push(endlessRun ? 'Peace ran out after ' + nPlaced + ' items.' : 'Peace hit zero. The flat group has been renamed \u201cEx-Flatmates\u201d.');
          else if (leftN) lines.push(leftN + ' item' + (leftN > 1 ? 's' : '') + ' never made it into the fridge. ' + (mx - mn > 2 ? MATES[lo].name + ' got ' + mn + ' cells, ' + MATES[hi].name + ' got ' + mx + '. ' + MATES[lo].name + ' has started labelling the eggs.' : 'At least everyone lost out equally.'));
          else lines.push((mode === 'daily' ? 'Today\u2019s delivery' : 'Everything') + ' is in, and nobody owes anybody shelf space. Frame this.');
          if (capped) lines.push(maxLeft[stars] ? 'For ' + (stars + 1) + ' star' + (stars ? 's' : '') + ', leave out no more than ' + maxLeft[stars] + '.' : 'For ' + (stars + 1) + ' stars, everything has to fit.');
          if (nextMark > 0) lines.push(num(nextMark) + ' short of ' + (stars + 1) + ' star' + (stars ? 's' : '') + '.');
          if (record) lines.push('New best for this one.');
          if (fresh.length) lines.push('Badge earned: ' + fresh.join(', ') + '.');
          lines.push('Flat fund +' + KV.inr(earn) + '.' + (upg ? (sv.fund >= upg[0] ? ' You can afford ' + upg[1] + '.' : ' ' + KV.inr(upg[0] - sv.fund) + ' more for ' + upg[1] + '.') : ''));
          const stats = [['Items packed', nPlaced + (endlessRun ? '' : ' of ' + total)], L.noCook ? ['Shelves packed', snugs] : ['Shelves cooked', shelves], ['Left out', leftN + (melted ? ' (+' + melted + ' melted)' : '')], ['Fridge share', four.map((v, i) => MATES[i].name[0] + ' ' + v).join(' \u00b7 ')], ['Peace left', peace + ' / ' + P.max + (bPeace ? ' (+' + bPeace + ' pts)' : '')]];
          if (bFair || bTime || bAll) stats.push(['Bonus', 'Fair ' + bFair + (bAll ? ' \u00b7 all in ' + bAll : '') + (bTime ? ' \u00b7 early ' + bTime : '')]);
          if (marks) stats.push(['Stars at', marks.map(num).join(' / ')]);
          closeT = C.closeSeconds;
          result = { score, display: num(score), title, blurb, note: lines.join(' '), stats, sub, nextLabel, shareNote: note && noteKind !== 'hint' ? note : '' };
          if (stars != null) result.stars = stars;
          KV.sfx(survived ? 'good' : 'bad');
        }

        // ---------- update ----------
        function update(dt) {
          clock += dt; noteT += dt; if (banner > 0) banner -= dt; if (shake > 0) shake = Math.max(0, shake - dt * 30);
          for (let i = 0; i < 5; i++) if (anger[i] > 0) anger[i] -= dt;
          for (const f of floats) f.t += dt; while (floats.length && floats[0].t > F.floatLife) floats.shift();
          for (let i = parts.length - 1; i >= 0; i--) { const q = parts[i]; q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 420 * dt; if (q.t > q.life) parts.splice(i, 1); }
          for (let i = fallers.length - 1; i >= 0; i--) { const q = fallers[i]; q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 900 * dt; q.a += dt * 5; if (q.y > H + 60) fallers.splice(i, 1); }
          for (let i = flashes.length - 1; i >= 0; i--) if ((flashes[i].t += dt) > 0.4) flashes.splice(i, 1);
          placed.forEach(e => { if (e.pop > 0) e.pop = Math.max(0, e.pop - dt); });
          belt.forEach((p, i) => { p.x += (slotX(i) - p.x) * Math.min(1, dt * C.belt.ease); if (p.sq > 0) p.sq = Math.max(0, p.sq - dt); });
          if (hold && hold.sq > 0) hold.sq = Math.max(0, hold.sq - dt);
          if (ended) { if (result && (closeT -= dt) <= 0) { const r = result; result = null; api.end(r); } return; }

          // the belt
          const more = endlessRun || made < total;
          if (more) {
            spawnT -= dt;
            if (belt.length < C.belt.keep && spawnT > C.belt.quick) spawnT = C.belt.quick;
            if (spawnT <= 0) {
              if (belt.length >= cap) leave(belt[0]);
              if (peace > 0) { const p = nextPiece(); p.x = W + 50; belt.push(p); spawnT = gapNow(); }
            } else if (belt.length >= cap && spawnT < C.belt.warn && Math.floor(spawnT * 2) !== Math.floor((spawnT + dt) * 2)) KV.sfx('tick');
          }
          sel = KV.clamp(sel, 0, Math.max(0, belt.length - 1));

          if (snackT > 0 && (snackT -= dt) <= 0) snack();

          // twists
          if (endlessRun && !mouldOn && made >= E.mouldAfter) { mouldOn = true; mouldT = E.mould.first; spreadT = E.mould.spread; say(line('mould'), 'bad'); }
          if (mouldOn) {
            const M = L.mould || E.mould, cells = [], empty = [];
            for (let r = 1; r < R; r++) for (let c = 0; c < mc; c++) { const g = grid[r][c]; if (!g) empty.push([c, r]); else if (g.m) { cells.push([c, r]); g.a = Math.min(1, g.a + dt * 3); } }
            if ((mouldT -= dt) <= 0) { grow(); mouldT = M.every; if (cells.length < M.max && empty.length > 4) { const [c, r] = sprout(empty); grid[r][c] = { m: 1, a: 0 }; if (cells.length === 0) say(line('mould'), 'bad'); } }
            if ((spreadT -= dt) <= 0) {
              grow(); spreadT = M.spread;
              if (cells.length && cells.length < M.max) { const [c, r] = sprout(cells), opts = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [c + a, r + b]).filter(([a, b]) => zone(a, b) === 'm' && !grid[b][a]); if (opts.length) { const [a, b] = sprout(opts); grid[b][a] = { m: 1, a: 0 }; } }
            }
          }
          if (cut) {
            if (!cut.on) { if ((cut.t -= dt) <= 0) { cut.on = true; cut.melt = L.cut.len; say(line('melt'), 'bad'); KV.sfx('lose'); } }
            else if ((cut.melt -= dt) <= 0) {
              cut.on = false; cut.t = L.cut.every;
              const gone = new Set();
              for (let c = 0; c < mc; c++) { const g = grid[0][c]; if (!g || g.m) continue; gone.add(g.pid); burst(cx(c) + CS / 2, cy(0) + CS / 2, '#9fd8ff', 8); if (g.o < 5) stored[g.o]--; grid[0][c] = null; }
              gone.forEach(id => { const e = placed.get(id); placed.delete(id); if (e) { melted++; hurt(P.melt, e.owner < 4 ? e.owner : null); } });
              if (gone.size) { float(gx + mc * CS / 2, cy(0) + 10, 'Melted. Peace \u2212' + P.melt * gone.size, '#9fd8ff', 16); KV.sfx('bad'); jolt(F.shake); } else KV.sfx('good');
              lastMove = null;
            }
          }
          if (L.sneak) {
            if (night > 0) { night -= dt; if (!nightDone && night < 0.75) { nightDone = true; for (let n = L.sneak.pack ? 1 + Math.floor(made / L.sneak.pack) : 1; n > 0; n--) { const j = junk(pick(JUNK), 2, 40); if (!j) break; burst(cx(j.c) + CS / 2, cy(j.r) + CS / 2, MATES[2].col, 10); say(line('sneak'), 'bad'); KV.sfx('tick'); lastMove = null; } } }
            else if ((sneakT -= dt) <= 0) { sneakT = Math.max(L.sneak.min || 0, L.sneak.every - (L.sneak.shrink || 0) * made); night = 1.5; nightDone = false; }
          }

          // the clock, and the ways a month ends
          if (!endlessRun) {
            time -= dt;
            if (time < tickAt && time > 0) { tickAt = Math.ceil(time) - 1; KV.sfx('tick'); }
            if (time <= 0 && ch) { time = 0; finish('time'); return; }   // a friend's round is a race: what is still on the belt does not count against anyone
            if (time <= 0) { time = 0; const rest = belt.slice().concat(hold ? [hold] : []); while (made < total) rest.push(nextPiece()); rest.forEach((p, i) => { if (peace > 0) leave(p, i > 0); }); finish('time'); return; }
          }
          if (peace <= 0) { finish('peace'); return; }
          if (!more) {
            if (!belt.length && !hold) { finish('done'); return; }
            if (!hand && (stuckT += dt) > 0.6) { stuckT = 0; const rest = belt.slice().concat(hold ? [hold] : []); if (!rest.some(anyFit)) { rest.forEach((p, i) => { if (peace > 0) leave(p, i > 0); }); finish(peace > 0 ? 'stuck' : 'peace'); } }
          }
        }

        // ---------- draw ----------
        function drawBelt(p, x, y, cs, alpha) {
          const k = p.sq > 0 ? 1 + Math.sin(p.sq / 0.16 * Math.PI) * 0.16 : 1;
          ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(k, k);
          drawItem(ctx, p, -p.w * cs / 2, -p.h * cs / 2, cs, true); ctx.restore();
        }
        function draw() {
          const g = ghost(), t = clock;
          ctx.save();
          if (shake > 0) ctx.translate(KV.rand(-shake, shake), KV.rand(-shake, shake));
          // kitchen wall
          ctx.fillStyle = '#0a3440'; ctx.fillRect(-10, -10, W + 20, H + 20);
          ctx.fillStyle = 'rgba(255,241,207,.035)'; for (let y = 66; y < LY.beltY; y += 30) for (let x = (y / 30 % 2) * 15 - 15; x < W; x += 30) ctx.fillRect(x + 1, y + 1, 28, 28);

          // flatmates: face, how much of their food is in, how many times they were left out
          for (let o = 0; o < 4; o++) {
            const x = 6 + o * 87.5, m = MATES[o], hot = anger[o] > 0 || (g && g.f && g.f.clash.some(q => q.g.o === o));
            rr(ctx, x, 4, 83, 40, 9, hot ? '#5b1230' : '#06222a');
            face(ctx, x + 18, 23, 12.5, m, hot ? 2 : left[o] ? 1 : 0, t);
            rr(ctx, x + 37, 11, 41, 11, 5, 'rgba(255,241,207,.14)');
            const fr = offered[o] ? KV.clamp(stored[o] / offered[o], 0, 1) : 0; if (fr > 0) rr(ctx, x + 37, 11, Math.max(8, 41 * fr), 11, 5, m.col);
            D.text(ctx, stored[o] + (offered[o] && !endlessRun && !ch ? '/' + offered[o] : ''), x + 37, 32, 10.5, '#fff1cf', 'left', 700);
            for (let i = 0; i < Math.min(left[o], 3); i++) { const lx = x + 66 + i * 6 - Math.min(left[o], 3) * 3 + 6; ctx.strokeStyle = '#ff5a8f'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(lx - 2.5, 29.5); ctx.lineTo(lx + 2.5, 34.5); ctx.moveTo(lx + 2.5, 29.5); ctx.lineTo(lx - 2.5, 34.5); ctx.stroke(); }
          }
          // peace and delivery clock
          const pf = peace / P.max, low = peace <= P.low;
          rr(ctx, 6, 48, W - 12, 9, 4.5, '#06222a'); if (pf > 0) rr(ctx, 6, 48, Math.max(9, (W - 12) * pf), 9, 4.5, low ? (Math.sin(t * 10) > 0 ? '#e8327c' : '#ff7aa8') : '#35b37a');
          if (!endlessRun) { const tf = KV.clamp(time / clockMax, 0, 1); rr(ctx, 6, 60, W - 12, 4, 2, '#06222a'); if (tf > 0) rr(ctx, 6, 60, (W - 12) * tf, 4, 2, time < F.tick ? '#e8327c' : '#f5b700'); }

          // the fridge
          const fy = gy - 7, fh = R * CS + 14, dark = cut && cut.on;
          rr(ctx, gx - 8, fy, mc * CS + 16, fh, 12, '#dfe7e8'); rr(ctx, gx - 8, fy + fh - 9, mc * CS + 16, 9, 4, '#b9c5c7');
          rr(ctx, doorX - 4, fy, DC * CS + 12, fh, 12, '#cfd9db'); rr(ctx, doorX + DC * CS + 1, fy + fh * 0.3, 4, fh * 0.4, 2, '#8d9da1');
          rr(ctx, gx, gy, mc * CS, R * CS, 5, dark ? '#071c22' : '#103f4b');
          rr(ctx, gx, gy, mc * CS, CS, 5, dark ? '#143540' : '#bfe6f5');
          ctx.fillStyle = dark ? 'rgba(255,255,255,.2)' : 'rgba(255,255,255,.75)'; for (let i = 0; i < mc * 2; i++) { const sx = gx + 9 + i * CS / 2, sy = gy + 8 + (i * 7 % 3) * 9; ctx.fillRect(sx - 3, sy - 0.75, 6, 1.5); ctx.fillRect(sx - 0.75, sy - 3, 1.5, 6); }
          rr(ctx, doorX, gy, DC * CS, R * CS, 5, dark ? '#0a252d' : '#16515f');
          if (!dark) { const lg = ctx.createLinearGradient(0, gy + CS, 0, gy + CS * 3); lg.addColorStop(0, 'rgba(255,241,207,.16)'); lg.addColorStop(1, 'rgba(255,241,207,0)'); ctx.fillStyle = lg; ctx.fillRect(gx, gy + CS, mc * CS, CS * 2); }
          ctx.fillStyle = 'rgba(255,255,255,.07)'; for (let r = 0; r < R; r++) for (let c = 0; c < TC; c++) ctx.fillRect(cx(c) + CS / 2 - 1.5, cy(r) + CS / 2 - 1.5, 3, 3);
          ctx.fillStyle = 'rgba(190,230,240,.5)'; for (let r = 2; r < R; r++) ctx.fillRect(gx, cy(r) - 1, mc * CS, 2);
          ctx.fillStyle = '#dfe7e8'; ctx.fillRect(gx, cy(1) - 2, mc * CS, 4);
          for (let r = 2; r < R; r += 2) ctx.fillRect(doorX, cy(r) - 2, DC * CS, 4);
          // the row a drop would finish
          if (g && g.f) { const rows = rowsDone(hand.p, g.c, g.r); ctx.fillStyle = 'rgba(245,183,0,' + (0.25 + 0.15 * Math.sin(t * 12)) + ')'; for (const r of rows) ctx.fillRect(gx, cy(r), mc * CS, CS); }
          // food
          placed.forEach(e => {
            const ox = e.cells[0][0] < mc ? gx : doorX - mc * CS, whole = e.cells.length === e.n;
            if (e.pop > 0) { const k = 1 + Math.sin(e.pop / F.pop * Math.PI) * 0.12, mx = ox + e.ax * CS, my = gy + e.ay * CS; ctx.save(); ctx.translate(mx, my); ctx.scale(k, 2 - k); ctx.translate(-mx, -my); drawItem(ctx, e, ox, gy, CS, whole); ctx.restore(); }
            else drawItem(ctx, e, ox, gy, CS, whole);
          });
          for (let r = 0; r < R; r++) for (let c = 0; c < TC; c++) {
            const q = grid[r][c]; if (!q || !q.m) continue;
            const x = cx(c) + CS / 2, y = cy(r) + CS / 2, k = 0.4 + 0.6 * q.a + Math.sin(t * 3 + c * 2 + r) * 0.04;
            ctx.fillStyle = '#5f8f1e'; ctx.beginPath(); for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + c + r; ctx.moveTo(x, y); ctx.arc(x + Math.cos(a) * CS * 0.2 * k, y + Math.sin(a) * CS * 0.2 * k, CS * 0.21 * k, 0, TAU); } ctx.fill();
            ctx.fillStyle = '#b6e04a'; ctx.beginPath(); ctx.arc(x - 4 * k, y - 3 * k, 3 * k, 0, TAU); ctx.arc(x + 5 * k, y + 4 * k, 2.4 * k, 0, TAU); ctx.arc(x + 2 * k, y - 7 * k, 1.8 * k, 0, TAU); ctx.fill();
          }
          for (const f of flashes) { ctx.fillStyle = 'rgba(255,241,207,' + (1 - f.t / 0.4) * 0.85 + ')'; ctx.fillRect(gx, cy(f.r), mc * CS, CS); }
          if (dark) {
            ctx.fillStyle = 'rgba(2,10,14,.38)'; ctx.fillRect(gx, gy + CS, mc * CS, (R - 1) * CS); ctx.fillRect(doorX, gy, DC * CS, R * CS);
            const mf = KV.clamp(cut.melt / L.cut.len, 0, 1); rr(ctx, gx + 3, gy + CS - 8, mc * CS - 6, 6, 3, '#06222a'); rr(ctx, gx + 3, gy + CS - 8, Math.max(6, (mc * CS - 6) * mf), 6, 3, mf < 0.35 && Math.sin(t * 14) > 0 ? '#fff1cf' : '#e8327c');
            ctx.fillStyle = '#9fd8ff'; for (let i = 0; i < mc; i++) { const dy = (t * 26 + i * 13) % 22; ctx.beginPath(); ctx.arc(gx + i * CS + CS / 2, gy + CS + dy, 2.2, 0, TAU); ctx.fill(); }
          }
          // where the held piece will land
          if (g) {
            const p = hand.p, ox = g.c < mc ? gx : doorX - mc * CS;
            if (g.f) {
              ctx.globalAlpha = hand.mode === 'kb' ? 0.92 : 0.6; drawItem(ctx, { kind: p.kind, owner: p.owner, cells: p.cells, ax: p.ax, ay: p.ay }, ox + g.c * CS, gy + g.r * CS, CS, true); ctx.globalAlpha = 1;
              ctx.strokeStyle = g.f.clash.length ? '#ff3b3b' : '#fff'; ctx.lineWidth = 2.5; ctx.setLineDash([5, 4]); ctx.lineDashOffset = -t * 20;
              for (const [x, y] of p.cells) ctx.strokeRect(ox + (g.c + x) * CS + 2, gy + (g.r + y) * CS + 2, CS - 4, CS - 4);
              ctx.setLineDash([]);
              for (const q of g.f.clash) { const mx = (cx(q.c) + cx(q.nc)) / 2 + CS / 2, my = (cy(q.r) + cy(q.nr)) / 2 + CS / 2, s = 8 + Math.sin(t * 16) * 2; ctx.fillStyle = '#ff3b3b'; ctx.beginPath(); ctx.arc(mx, my, s + 3, 0, TAU); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(mx - s * 0.5, my - s * 0.5); ctx.lineTo(mx + s * 0.5, my + s * 0.5); ctx.moveTo(mx + s * 0.5, my - s * 0.5); ctx.lineTo(mx - s * 0.5, my + s * 0.5); ctx.stroke(); }
            } else if (hand.mode === 'kb') {
              ctx.globalAlpha = 0.5; drawItem(ctx, { kind: p.kind, owner: p.owner, cells: p.cells, ax: p.ax, ay: p.ay }, cx(0) + g.c * CS + (g.c >= mc ? GAP : 0), gy + g.r * CS, CS, true); ctx.globalAlpha = 1;
              ctx.strokeStyle = '#ff3b3b'; ctx.lineWidth = 2.5; for (const [x, y] of p.cells) { const X = cx(0) + (g.c + x) * CS + (g.c >= mc ? GAP : 0), Y = gy + (g.r + y) * CS; ctx.strokeRect(X + 2, Y + 2, CS - 4, CS - 4); }
            }
          }

          // the belt
          rr(ctx, bx0 - 4, LY.beltY + 6, W - bx0, LY.beltH, 10, '#06222a');
          ctx.save(); ctx.beginPath(); ctx.roundRect(bx0 - 4, LY.beltY + 6, W - bx0, LY.beltH, 10); ctx.clip();
          ctx.fillStyle = 'rgba(255,241,207,.06)'; const off = (t * 22) % 24; for (let x = W + 24 - off; x > bx0 - 30; x -= 24) { ctx.beginPath(); ctx.moveTo(x, LY.beltY + 6); ctx.lineTo(x + 8, LY.beltY + 6); ctx.lineTo(x - 4, LY.beltY + 6 + LY.beltH); ctx.lineTo(x - 12, LY.beltY + 6 + LY.beltH); ctx.fill(); }
          ctx.restore();
          const more = endlessRun || made < total, full = belt.length >= cap, danger = more && full && spawnT < C.belt.warn;
          if (more) { const gp = gapNow(), fr = KV.clamp(1 - spawnT / gp, 0, 1); rr(ctx, bx0, LY.beltY, W - 8 - bx0, 4, 2, 'rgba(255,241,207,.14)'); const bw = (W - 8 - bx0) * fr; if (bw > 2) rr(ctx, W - 8 - bw, LY.beltY, bw, 4, 2, full ? '#e8327c' : '#f5b700'); }
          if (holdOn) { ctx.setLineDash([5, 4]); ctx.lineWidth = 2; rr(ctx, 8, LY.beltY + 8, 60, LY.beltH - 4, 9, 'rgba(255,241,207,.07)', hand && overHold(hand) ? '#f5b700' : 'rgba(255,241,207,.45)'); ctx.setLineDash([]); rr(ctx, 14, LY.beltY + LY.beltH - 4, 48, 5, 2, '#8a5a2b'); if (hold && !(hand && hand.p === hold && (hand.moved || hand.mode === 'kb'))) drawBelt(hold, holdX, beltMid - 3, Math.min(BC, 50 / hold.w, 56 / hold.h), 1); }
          belt.forEach((p, i) => {
            if (hand && hand.p === p && (hand.moved || hand.mode === 'kb')) { ctx.setLineDash([4, 4]); ctx.lineWidth = 1.5; rr(ctx, slotX(i) - 30, beltMid - 26, 60, 52, 8, null, 'rgba(255,241,207,.3)'); ctx.setLineDash([]); return; }
            const wob = danger && i === 0 ? Math.sin(t * 30) * 2.5 : 0;
            if (kbUsed && i === sel && !hand) { ctx.lineWidth = 2; rr(ctx, slotX(i) - slotW / 2 + 4, LY.beltY + 12, slotW - 8, LY.beltH - 12, 8, null, '#fff1cf'); }
            drawBelt(p, p.x + wob, beltMid, beltCell(p), 1);
            if (kbUsed) D.text(ctx, String(i + 1), slotX(i) - slotW / 2 + 12, LY.beltY + 20, 11, 'rgba(255,241,207,.7)', 'center', 800);
          });
          if (danger && belt[0]) { ctx.strokeStyle = '#e8327c'; ctx.lineWidth = 3; ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 14); ctx.beginPath(); ctx.moveTo(bx0 + 16, beltMid); ctx.lineTo(bx0 + 4, beltMid); ctx.lineTo(bx0 + 9, beltMid - 5); ctx.moveTo(bx0 + 4, beltMid); ctx.lineTo(bx0 + 9, beltMid + 5); ctx.stroke(); ctx.globalAlpha = 1; }

          // fridge note
          const nc = noteKind === 'bad' ? '#e8327c' : noteKind === 'good' ? '#35b37a' : noteKind === 'hint' ? '#f5b700' : '#fff1cf', pop = Math.min(1, noteT * 7);
          ctx.save(); ctx.translate(W / 2, LY.noteY + 16); ctx.scale(1, 0.6 + 0.4 * pop); rr(ctx, -W / 2 + 8, -15, W - 16, 30, 6, nc);
          let fs = 12.5; ctx.font = '700 ' + fs + 'px "Baloo 2", system-ui, sans-serif'; const tw = ctx.measureText(note).width; if (tw > W - 30) fs = Math.max(9, fs * (W - 30) / tw);
          D.text(ctx, note, 0, 1, fs, noteKind === 'bad' ? '#fff1cf' : '#06222a', 'center', 700); ctx.restore();

          // buttons and star track
          const b = BTN;
          ctx.fillStyle = '#06222a'; ctx.beginPath(); ctx.arc(b.pause[0], b.pause[1], b.pause[2], 0, TAU); ctx.fill(); ctx.fillStyle = '#fff1cf'; ctx.fillRect(b.pause[0] - 5, b.pause[1] - 6, 3.5, 12); ctx.fillRect(b.pause[0] + 1.5, b.pause[1] - 6, 3.5, 12);
          if (U.undo) { const on = undos > 0 && lastMove; ctx.globalAlpha = on ? 1 : 0.4; ctx.fillStyle = '#fff1cf'; ctx.beginPath(); ctx.arc(b.undo[0], b.undo[1], b.undo[2], 0, TAU); ctx.fill(); ctx.strokeStyle = '#06222a'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(b.undo[0], b.undo[1] + 1, 9, Math.PI * 1.1, Math.PI * 0.45); ctx.stroke(); ctx.fillStyle = '#06222a'; ctx.beginPath(); ctx.moveTo(b.undo[0] - 14, b.undo[1] - 8); ctx.lineTo(b.undo[0] - 5, b.undo[1] - 9); ctx.lineTo(b.undo[0] - 10, b.undo[1] + 1); ctx.fill(); ctx.globalAlpha = 1; D.text(ctx, String(undos), b.undo[0] + 17, b.undo[1] - 16, 11, '#fff1cf', 'center', 800); }
          ctx.fillStyle = '#06222a'; ctx.beginPath(); ctx.arc(b.rot[0], b.rot[1] + 3, b.rot[2], 0, TAU); ctx.fill(); ctx.fillStyle = '#f5b700'; ctx.beginPath(); ctx.arc(b.rot[0], b.rot[1], b.rot[2], 0, TAU); ctx.fill();
          ctx.strokeStyle = '#06222a'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(b.rot[0], b.rot[1], 13, -Math.PI * 0.35, Math.PI * 1.25); ctx.stroke(); ctx.fillStyle = '#06222a'; ctx.beginPath(); ctx.moveTo(b.rot[0] + 2, b.rot[1] - 19); ctx.lineTo(b.rot[0] + 15, b.rot[1] - 13); ctx.lineTo(b.rot[0] + 4, b.rot[1] - 4); ctx.fill();
          const tx0 = U.undo ? 108 : 60, tx1 = 276, ty = LY.barY - 6;
          if (marks) {
            const top = marks[2] * 1.08; rr(ctx, tx0, ty, tx1 - tx0, 8, 4, '#06222a'); const sf = KV.clamp(score / top, 0, 1); if (sf > 0.01) rr(ctx, tx0, ty, Math.max(8, (tx1 - tx0) * sf), 8, 4, '#f5b700');
            const sc = starCap();
            marks.forEach((m, i) => { const x = tx0 + (tx1 - tx0) * m / top; star(ctx, x, ty + 4, 9, score >= m && i < sc); if (i >= sc) { ctx.strokeStyle = '#ff5a8f'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 6, ty - 2); ctx.lineTo(x + 6, ty + 10); ctx.moveTo(x + 6, ty - 2); ctx.lineTo(x - 6, ty + 10); ctx.stroke(); } });
            D.text(ctx, (total - made + belt.length + (hold ? 1 : 0)) + ' to go', (tx0 + tx1) / 2, ty + 24, 12, 'rgba(255,241,207,.8)', 'center', 700);
          } else if (ch) {
            const sf = KV.clamp(score / Math.max(1, friend || L.aim), 0, 1); rr(ctx, tx0, ty, tx1 - tx0, 8, 4, '#06222a'); if (sf > 0.01) rr(ctx, tx0, ty, Math.max(8, (tx1 - tx0) * sf), 8, 4, friend != null && score > friend ? '#35b37a' : '#f5b700');
            D.text(ctx, nPlaced + ' packed. Bonuses at the end.', (tx0 + tx1) / 2, ty + 24, 12, 'rgba(255,241,207,.8)', 'center', 700);
          } else D.text(ctx, nPlaced + ' packed' + (sv.endless ? '  \u00b7  best ' + num(sv.endless) : ''), (tx0 + tx1) / 2, ty + 8, 13, 'rgba(255,241,207,.85)', 'center', 700);

          // things in the air
          for (const q of fallers) { ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(-q.a); ctx.globalAlpha = Math.max(0, 1 - q.t); const fc = beltCell(q.p); drawItem(ctx, q.p, -q.p.w * fc / 2, -q.p.h * fc / 2, fc, true); ctx.restore(); }
          for (const q of parts) { ctx.globalAlpha = 1 - q.t / q.life; ctx.fillStyle = q.col; ctx.fillRect(q.x - q.s / 2, q.y - q.s / 2, q.s, q.s); } ctx.globalAlpha = 1;
          if (hand && hand.mode === 'ptr' && hand.moved) {
            const p = hand.p, x = hand.x, y = hand.y - hand.lift, ok = g && g.f;
            ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(x + 4, y + p.h * CS / 2 + 6, p.w * CS / 2, 6, 0, 0, TAU); ctx.fill();
            ctx.save(); ctx.globalAlpha = ok ? 0.45 : 0.95; ctx.translate(x, y); ctx.scale(1.04, 1.04); drawItem(ctx, p, -p.w * CS / 2, -p.h * CS / 2, CS, true); ctx.restore();
          }
          for (const f of floats) { const k = f.t / F.floatLife; ctx.globalAlpha = k < 0.7 ? 1 : (1 - k) / 0.3; ctx.font = '800 ' + f.size + 'px "Baloo 2", system-ui, sans-serif'; ctx.lineWidth = 3; ctx.strokeStyle = '#06222a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.strokeText(f.text, f.x, f.y - k * 26); D.text(ctx, f.text, f.x, f.y - k * 26, f.size, f.col, 'center', 800); } ctx.globalAlpha = 1;

          // first month: a hand shows the drag
          if (taught === 0 && belt[0] && !hand && !ended && clock > 0.8) {
            const p = belt[0]; let spot = null;
            for (let r = R - p.h; r >= 1 && !spot; r--) for (let c = 0; c <= mc - p.w; c++) if (fit(p, c, r)) { spot = [c, r]; break; }
            if (spot) {
              const k = (t % 2.2) / 2.2, e = k < 0.15 ? 0 : k > 0.8 ? 1 : (1 - Math.cos((k - 0.15) / 0.65 * Math.PI)) / 2;
              const tx = cx(spot[0]) + p.w * CS / 2, ty2 = cy(spot[1]) + p.h * CS / 2, hx = p.x + (tx - p.x) * e, hy = beltMid + (ty2 - beltMid) * e;
              ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; ctx.setLineDash([5, 4]); for (const [x, y] of p.cells) ctx.strokeRect(cx(spot[0] + x) + 2, cy(spot[1] + y) + 2, CS - 4, CS - 4); ctx.setLineDash([]);
              ctx.globalAlpha = 0.55; const hc = beltCell(p); drawItem(ctx, p, hx - p.w * hc / 2, hy - p.h * hc / 2, hc, true); ctx.globalAlpha = 1;
              ctx.fillStyle = '#fff1cf'; ctx.strokeStyle = '#06222a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(hx - 5, hy + 2, 12, 24, 6); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(hx - 10, hy + 16, 24, 20, 8); ctx.fill(); ctx.stroke();
            }
          }
          if (night > 0) { const k = Math.sin(KV.clamp(night / 1.5, 0, 1) * Math.PI); ctx.fillStyle = 'rgba(2,8,20,' + 0.72 * k + ')'; ctx.fillRect(-10, -10, W + 20, H + 20); ctx.globalAlpha = k; ctx.fillStyle = '#fff1cf'; ctx.beginPath(); ctx.arc(300, 110, 22, 0, TAU); ctx.fill(); ctx.fillStyle = '#081420'; ctx.beginPath(); ctx.arc(309, 103, 19, 0, TAU); ctx.fill(); D.text(ctx, '2 am', 300, 148, 15, '#fff1cf', 'center', 800); ctx.globalAlpha = 1; }
          if (banner > 0 && !ended) { const k = Math.min(1, banner * 3, (2.4 - banner) * 6); ctx.globalAlpha = k; rr(ctx, 30, 196, W - 60, 62, 12, '#06222a'); ctx.lineWidth = 2; rr(ctx, 30, 196, W - 60, 62, 12, null, '#f5b700'); D.text(ctx, mode === 'level' ? 'Month ' + lvN + ' \u00b7 ' + MONTHS[lvN - 1][0] : mode === 'daily' ? 'Daily delivery' : ch ? 'Friend challenge' : 'Endless lease', W / 2, 218, 19, '#f5b700', 'center', 800); D.text(ctx, mode === 'level' ? MONTHS[lvN - 1][1] : mode === 'daily' ? 'Same groceries for everyone' : ch ? (friend == null ? 'Then they get the same fridge' : num(friend) + ' to beat') : 'How long can peace last?', W / 2, 241, 13.5, '#fff1cf', 'center', 700); ctx.globalAlpha = 1; }
          if (ended) { const k = Math.min(1, (C.closeSeconds - closeT) * 4); ctx.fillStyle = 'rgba(6,34,42,' + 0.55 * k + ')'; ctx.fillRect(-10, -10, W + 20, H + 20); ctx.globalAlpha = k; D.banner(ctx, endWhy === 'peace' ? 'Flat meeting called' : endWhy === 'time' ? 'Delivery over' : endlessRun ? 'Lease over' : 'Fridge closed', W, 230, peace > 0 ? '#35b37a' : '#e8327c', peace > 0 ? '#06222a' : '#fff1cf'); ctx.globalAlpha = 1; }
          if (paused) {
            ctx.fillStyle = 'rgba(6,34,42,.86)'; ctx.fillRect(-10, -10, W + 20, H + 20);
            D.text(ctx, 'Paused', W / 2, 236, 30, '#f5b700', 'center', 800); D.text(ctx, 'The belt is waiting.', W / 2, 266, 14, '#fff1cf', 'center', 700);
            const pg = PAUSE_BTNS.go, pq = PAUSE_BTNS.quit; rr(ctx, pg[0], pg[1], pg[2], pg[3], 12, '#f5b700'); D.text(ctx, 'Tap to resume', W / 2, pg[1] + pg[3] / 2 + 1, 19, '#06222a', 'center', 800);
            rr(ctx, pq[0], pq[1], pq[2], pq[3], 10, '#fff1cf'); D.text(ctx, 'Back to the flat', W / 2, pq[1] + pq[3] / 2 + 1, 14, '#06222a', 'center', 800);
          }
          ctx.restore();
          const mm = Math.max(0, Math.ceil(time));
          api.hud([['Peace', peace, low], mode === 'level' ? ['Month ' + lvN, Math.floor(mm / 60) + ':' + String(mm % 60).padStart(2, '0'), time < F.tick] : mode === 'daily' ? ['Daily', Math.floor(mm / 60) + ':' + String(mm % 60).padStart(2, '0'), time < F.tick] : ch ? ['Time', Math.floor(mm / 60) + ':' + String(mm % 60).padStart(2, '0'), time < F.tick] : ['Endless', nPlaced + ' items'], [friend == null ? 'Score' : 'Friend: ' + num(friend), num(score)]]);
        }

        peek = () => ({
          mode, lvN, ended, paused, peace, score, time, made, total, mc, R, TC, cell: CS, undos, holdOn, taught,
          stored: stored.slice(), left: left.slice(), marks, hand: !!hand, kb: [kc, kr], lift, shelves, cook: !L.noCook, note, melted, combo, starCap: marks ? starCap() : null,
          grid: grid.map(row => row.map(g => !g ? 0 : g.m ? 'm' : { o: g.o, t: g.t, pid: g.pid, k: g.k })),
          belt: belt.map((p, i) => ({ id: p.id, kind: p.kind, owner: p.owner, tag: KINDS[p.kind].tag, cells: p.cells.map(q => q.slice()), w: p.w, h: p.h, x: p.x, y: beltMid, settled: Math.abs(p.x - slotX(i)) < 3 })),
          hold: hold ? { id: hold.id, kind: hold.kind, owner: hold.owner, tag: KINDS[hold.kind].tag, cells: hold.cells.map(q => q.slice()), w: hold.w, h: hold.h, x: holdX, y: beltMid } : null,
          cellXY: [...Array(TC).keys()].map(c => cx(c)), cellY0: gy, rot: BTN.rot.slice(0, 2), canvas: (r => ({ x: r.left, y: r.top, w: r.width, h: r.height }))(canvas.getBoundingClientRect())
        });

        // A friend's round runs on a fixed step, so the same seed plays the same on every phone.
        let acc = 0;
        const loop = KV.loop(dt => { if (!paused) { if (ch) for (acc += dt; acc >= L.step; acc -= L.step) update(L.step); else update(dt); } draw(); });
        stopGame = () => {
          ended = true; result = null; loop.stop();
          removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', onHide);
          canvas.removeEventListener('pointerdown', down); canvas.removeEventListener('pointermove', move); canvas.removeEventListener('pointerup', up); canvas.removeEventListener('pointercancel', up); canvas.removeEventListener('contextmenu', noMenu);
        };
      }

      const r = retry; retry = null;
      if (api.challenge) play({ mode: 'challenge', n: api.challenge.seed });   // a friend's link: straight into their round
      else if (r) play(r); else if (!sv.played) play({ mode: 'level', n: 1 }); else menu();
      return { destroy() { clear(); } };
    }
  };
})();
