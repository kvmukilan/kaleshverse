(function () {
  const KV = window.KV, D = KV.draw;
  const STORE = 'Sab Milega Bazaar';

  // The floor, in canvas units. Walls at WL/WR/WT/WB; a chute mouth is a gap in a wall between a and b.
  const W = 360, H = 600, WL = 30, WR = 330, WT = 50, WB = 552, PR = 19, HW = 29, HH = 24, BH = 36;
  const COL = { approve: '#35b37a', reject: '#e8327c', escalate: '#f5b700' }, INK = '#06222a', CREAM = '#fff1cf', XRAY = '#9ff3ff', XBG = '#052a36';
  const MOUTH = {
    reject: { side: 'L', a: 96, b: 192, x: WL, y: 144 },
    escalate: { side: 'T', a: 132, b: 228, x: 180, y: WT },
    approve: { side: 'R', a: 96, b: 192, x: WR, y: 144 }
  };
  const VERDICTS = ['reject', 'escalate', 'approve'];
  const POSTS = [];
  VERDICTS.forEach(v => { const m = MOUTH[v]; [m.a, m.b].forEach(e => POSTS.push(m.side === 'T' ? [e, WT] : [m.x, e])); });
  const KEYS = { a: 'reject', 1: 'reject', s: 'escalate', w: 'escalate', 2: 'escalate', d: 'approve', 3: 'approve' };
  const REDUCED = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  // ---------- silhouettes, drawn in a -1..1 box. f = body colour, h = colour of holes and detail ----------
  const box = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
  const dot = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
  const poly = (c, pts) => { c.beginPath(); for (let i = 0; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); };
  const SHAPES = {
    phone(c, f, h) { c.fillStyle = f; box(c, -0.5, -0.92, 1, 1.84, 0.18); c.fillStyle = h; box(c, -0.38, -0.72, 0.76, 1.26, 0.05); dot(c, 0, 0.73, 0.08); },
    shoe(c, f, h) {
      c.fillStyle = f; c.beginPath(); c.moveTo(-0.95, 0.5); c.lineTo(0.95, 0.5); c.quadraticCurveTo(1, 0.12, 0.5, 0.02); c.lineTo(0.05, -0.3); c.lineTo(-0.1, -0.62); c.lineTo(-0.8, -0.62); c.quadraticCurveTo(-1, -0.1, -0.95, 0.5); c.fill();
      c.fillStyle = h; box(c, -0.95, 0.24, 1.9, 0.08, 0); dot(c, 0.1, -0.04, 0.06); dot(c, 0.3, 0.08, 0.06);
    },
    laptop(c, f, h) { c.fillStyle = f; box(c, -0.72, -0.78, 1.44, 1, 0.08); poly(c, [-0.98, 0.66, 0.98, 0.66, 0.76, 0.3, -0.76, 0.3]); c.fillStyle = h; box(c, -0.6, -0.66, 1.2, 0.74, 0.03); box(c, -0.2, 0.44, 0.4, 0.1, 0.03); },
    cooker(c, f, h) { c.fillStyle = f; box(c, -0.6, -0.2, 1.2, 0.95, 0.16); box(c, -0.7, -0.46, 1.4, 0.24, 0.08); box(c, -0.1, -0.78, 0.2, 0.34, 0.05); box(c, 0.58, -0.44, 0.42, 0.16, 0.06); c.fillStyle = h; box(c, -0.6, -0.2, 1.2, 0.06, 0); },
    kurta(c, f, h) { c.fillStyle = f; poly(c, [-0.3, -0.86, 0.3, -0.86, 0.96, -0.46, 0.72, -0.1, 0.46, -0.28, 0.52, 0.92, -0.52, 0.92, -0.46, -0.28, -0.72, -0.1, -0.96, -0.46]); c.fillStyle = h; poly(c, [-0.16, -0.86, 0.16, -0.86, 0, -0.5]); box(c, -0.03, -0.5, 0.06, 0.5, 0); },
    headphones(c, f) { c.strokeStyle = f; c.lineWidth = 0.17; c.beginPath(); c.arc(0, 0.05, 0.68, Math.PI, 0); c.stroke(); c.fillStyle = f; box(c, -0.95, -0.05, 0.4, 0.78, 0.14); box(c, 0.55, -0.05, 0.4, 0.78, 0.14); },
    watch(c, f, h) { c.fillStyle = f; box(c, -0.25, -0.95, 0.5, 1.9, 0.1); dot(c, 0, 0, 0.54); c.fillStyle = h; dot(c, 0, 0, 0.38); c.fillStyle = f; box(c, -0.04, -0.28, 0.08, 0.3, 0); box(c, -0.02, -0.04, 0.24, 0.08, 0); },
    tawa(c, f, h) { c.fillStyle = f; dot(c, -0.22, 0, 0.64); box(c, 0.36, -0.09, 0.62, 0.18, 0.06); c.fillStyle = h; dot(c, -0.22, 0, 0.47); c.fillStyle = f; dot(c, -0.22, 0, 0.4); },
    bottle(c, f, h) { c.fillStyle = f; box(c, -0.34, -0.42, 0.68, 1.34, 0.16); box(c, -0.15, -0.76, 0.3, 0.42, 0.05); box(c, -0.21, -0.96, 0.42, 0.22, 0.05); c.fillStyle = h; box(c, -0.34, 0, 0.68, 0.07, 0); },
    brick(c, f, h) { c.fillStyle = f; box(c, -0.95, -0.5, 1.9, 1, 0.05); c.fillStyle = h; dot(c, -0.56, 0, 0.17); dot(c, 0, 0, 0.17); dot(c, 0.56, 0, 0.17); },
    soap(c, f, h) { c.fillStyle = f; box(c, -0.9, -0.66, 1.2, 0.58, 0.22); box(c, -0.3, 0.08, 1.2, 0.58, 0.22); c.fillStyle = h; box(c, -0.62, -0.46, 0.64, 0.18, 0.09); box(c, -0.02, 0.28, 0.64, 0.18, 0.09); },
    potato(c, f, h) { c.fillStyle = f; c.beginPath(); c.moveTo(-0.85, 0.05); c.bezierCurveTo(-0.95, -0.62, -0.2, -0.76, 0.2, -0.5); c.bezierCurveTo(0.76, -0.62, 1.05, 0, 0.8, 0.4); c.bezierCurveTo(0.5, 0.82, -0.6, 0.72, -0.85, 0.05); c.fill(); c.fillStyle = h; dot(c, -0.35, -0.15, 0.07); dot(c, 0.25, 0.22, 0.07); dot(c, 0.45, -0.2, 0.06); },
    chappal(c, f, h) { c.fillStyle = f; c.beginPath(); c.ellipse(0, -0.32, 0.44, 0.6, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(0, 0.46, 0.35, 0.48, 0, 0, 7); c.fill(); c.strokeStyle = h; c.lineWidth = 0.13; c.lineCap = 'round'; c.beginPath(); c.moveTo(-0.36, 0.08); c.lineTo(0, -0.56); c.lineTo(0.36, 0.08); c.stroke(); },
    tiffin(c, f, h) { c.fillStyle = f; for (let i = 0; i < 3; i++) box(c, -0.5, -0.5 + i * 0.48, 1, 0.42, 0.1); box(c, -0.66, -0.56, 0.1, 1.5, 0.04); box(c, 0.56, -0.56, 0.1, 1.5, 0.04); c.strokeStyle = f; c.lineWidth = 0.1; c.beginPath(); c.arc(0, -0.56, 0.3, Math.PI, 0); c.stroke(); },
    remote(c, f, h) { c.fillStyle = f; box(c, -0.3, -0.94, 0.6, 1.88, 0.14); c.fillStyle = h; dot(c, 0, -0.62, 0.15); for (let i = 0; i < 4; i++) { dot(c, -0.12, -0.2 + i * 0.26, 0.07); dot(c, 0.12, -0.2 + i * 0.26, 0.07); } }
  };
  function scuffs(c, col, few) {
    c.strokeStyle = col; c.lineWidth = 0.12; c.lineCap = 'round';
    [[-0.5, -0.3], [0.3, 0.3], [-0.15, 0.5], [0.42, -0.42]].slice(few ? 2 : 0).forEach(([x, y]) => { for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x - 0.18 + i * 0.15, y + 0.16); c.lineTo(x + 0.02 + i * 0.15, y - 0.16); c.stroke(); } });
  }
  // how = 'ok' | 'worn' (scuff marks over it) | 'pieces' (three shards pulled apart)
  function drawThing(c, name, x, y, s, f, h, how) {
    c.save(); c.translate(x, y); c.scale(s, s);
    if (how === 'pieces') {
      for (let k = 0; k < 3; k++) {
        const a0 = k * 2.094 + 0.4, a1 = a0 + 2.094, m = a0 + 1.047;
        c.save(); c.translate(Math.cos(m) * 0.32, Math.sin(m) * 0.32); c.rotate((k - 1) * 0.3);
        c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a0) * 3, Math.sin(a0) * 3); c.lineTo(Math.cos(a1) * 3, Math.sin(a1) * 3); c.closePath(); c.clip();
        SHAPES[name](c, f, h); c.restore();
      }
      c.fillStyle = f; poly(c, [-0.1, 0.05, 0.06, -0.1, 0.1, 0.1]); poly(c, [0.75, 0.7, 0.92, 0.62, 0.86, 0.84]); poly(c, [-0.9, -0.7, -0.74, -0.8, -0.78, -0.6]);
    } else { SHAPES[name](c, f, h); if (how === 'worn' || how === 'faint') scuffs(c, '#ff8a3c', how === 'faint'); }
    c.restore();
  }

  // [id, name, things that turn up in the box instead]
  const ITEMS = [
    ['phone', 'Smartphone', ['brick', 'brick', 'soap']], ['shoe', 'Running shoes', ['chappal']], ['laptop', 'Laptop', ['soap', 'brick', 'tiffin']],
    ['cooker', 'Pressure cooker', ['tiffin', 'potato']], ['kurta', 'Kurta set', ['potato', 'chappal']], ['headphones', 'Wireless headphones', ['remote', 'brick']],
    ['watch', 'Smartwatch', ['potato', 'remote']], ['tawa', 'Non-stick tawa', ['chappal', 'brick']], ['bottle', 'Water bottle', ['remote', 'potato']]
  ].map(([id, name, wrong]) => ({ id, name, wrong }));
  // the hard-to-spot swaps: nearly the same outline as what the label says
  const ALIKE = { phone: 'remote', shoe: 'chappal', cooker: 'tiffin', bottle: 'remote', laptop: 'tiffin' };
  const NAME = {}; ITEMS.forEach(i => { NAME[i.id] = i.name; });
  // one-liners for the strip under the floor: jokes, never needed to play
  const SAYS = {
    thing: { brick: 'Box contains a brick. A good quality brick.', soap: 'Two bars of washing soap. Phone is \u201cnot switching on\u201d.', potato: 'Box contains one potato. Sprouting.', chappal: 'One worn chappal. Left foot only.', tiffin: 'A steel tiffin, three compartments, washed.', remote: 'An old TV remote. Batteries removed.' },
    worn: { tawa: 'Used. Half a dosa is still attached.', shoe: 'Worn. Soles show one walk to the chaat stall.', kurta: 'Worn once. Gulab jamun stain on the sleeve.', bottle: 'Used. Still has nimbu paani in it.', laptop: 'Used. 214 browser tabs still open.', any: 'Used. Returned while still wet.' },
    late: ['\u201cWinter is over, so I do not need it.\u201d', '\u201cFestival khatam, so returning.\u201d', '\u201cExam is over. I passed without opening it.\u201d', 'Parcel was lying with the neighbour. It was a good stool.'],
    serial: ['\u201cOrdering is my hobby. Returning is my cardio.\u201d', 'Pickup bhaiya knows her dog by name.', '\u201cOrdered 9 sizes, returning 8.\u201d', 'Fifth \u201cno change for COD\u201d this month.'],
    pieces: ['It arrived whole. It is leaving as a kit.', '\u201cDoes not hit sixes as advertised.\u201d', 'Some assembly now required.'],
    broke: ['Fragile matlab fragile. That was a full toss.', 'The parcel is now many smaller parcels.', 'Handle with care. That was not care.'],
    fell: ['The belt moved on. The customer did not.', '\u201cCounter pe koi hai? Hello?\u201d', '\u201cWaited so long that I am reviewing the waiting. One star.\u201d', '\u201cYour call is important to us.\u201d Apparently not.'],
    bank: ['Bank shot. Carrom club wants you back.', 'Off the wall and in. Queen cover.'], rim: ['Rim se takraya.', 'Itna paas, itna door.'],
    jam: 'Belt jam ho gaya. Hilao!', sale: 'SALE! Avalanche aa raha hai.'
  };
  const PRAISE = ['Sahi pakde.', 'Ekdum theek.', 'Policy ki jai.', 'Head office is quietly impressed.', 'Clean call.', 'Bilkul sahi.', 'Thappa perfect.', 'Manager nodded. From a distance.', 'Audit-proof.'];
  // keyed by the right chute, then by the chute it went down
  const REVIEWS = {
    approve: {
      reject: ['\u201cGenuine return reject kar diya. The whole society group has been informed.\u201d', '\u201cOne star. My chacha knows a lawyer.\u201d', '\u201cNever shopping here again. See you at the next sale.\u201d', '\u201cConsumer court jaunga. After lunch.\u201d'],
      escalate: ['Manager: \u201cIske liye mujhe bulaya? Khud karo.\u201d', 'Manager was having lunch. Was.', 'Manager: \u201cSealed hai, time pe hai. Problem kya hai?\u201d']
    },
    reject: {
      approve: ['Head office: \u201cRefund de diya? Salary se katega.\u201d', 'Accounts has sent a very sad email.', 'The refund went through. So did your appraisal.'],
      escalate: ['Manager: \u201cYeh toh seedha reject hai. Dekho toh.\u201d', 'Manager came down two floors for this. He took the stairs back angrily.']
    },
    escalate: {
      approve: ['Head office: \u201cYou refunded THAT? Come upstairs.\u201d', 'Fraud team found out from the news.', 'The customer is thrilled. Nobody else is.'],
      reject: ['Customer went straight to the manager. Manager asks why you did not.', '\u201cOne star. Staff refused to call a senior.\u201d', 'Customer has posted a 14-part thread. You are in part 3.']
    }
  };
  // result titles by stars (campaign) or score tier (daily, endless)
  const TITLES = [
    ['Brick Refunder', 'The brick got store credit. It is shopping the sale right now.'],
    ['Chalta Hai Clerk', 'Some parcels found the right chute. The law of averages thanks you.'],
    ['Scanner Topper', 'You looked inside every box. Voluntarily. With the belt running.'],
    ['Returns Desk ka Sher', 'Not one brick got past you. Head office wants your photo on the wall, next to the fire exit plan.']
  ];
  const SHUT = ['Counter Band', 'The manager pulled the shutter down himself. He has not done physical work since 2019.'];
  // one campaign day per returns counter; numbers live in config.levels
  const DAYS = [
    { place: 'Koramangala, Bengaluru', twist: 'Slide the scanner over a parcel, then flick it. Clean goes green, scuffed goes red.' },
    { place: 'Dadar, Mumbai', twist: 'People are posting bricks back. Label and X-ray do not match? Flick it up to the manager.' },
    { place: 'Lajpat Nagar, Delhi', twist: 'Faster belt, and late returns. A yellowed old calendar sticker goes red.' },
    { place: 'T. Nagar, Chennai', twist: 'Fragile parcels. Flick the wine-glass ones gently or they shatter.' },
    { place: 'Salt Lake, Kolkata', twist: 'Serial returners. Their battered, re-taped boxes go straight up to the manager.' },
    { place: 'Hitech City, Hyderabad', twist: 'Big sale day. The belt runs fast and parcels arrive in avalanches.' },
    { place: 'Chandni Chowk, Delhi', twist: 'Festive week. Parcels come stacked: flick the top one first.' },
    { place: 'BKC, Mumbai', twist: 'Audit day. Two belts, opposite ways. Gold parcels pay double and hurt double.' },
    { place: 'Andheri, Mumbai', twist: 'Monsoon. The belt jams. Shake it loose before the backlog hits.' },
    { place: 'Silk Board, Bengaluru', twist: 'Year-end night shift, power cut. Only the scanner shows anything.' }
  ];
  const UPS = {
    lens: ['Bada scanner', () => 'A wider X-ray window'],
    dial: ['Senior on speed dial', () => 'First mistake of a shift is forgiven'],
    brake: ['Belt brake', u => 'Pedal slows the belt for ' + u.seconds + ' s (Space)'],
    magnet: ['Magnetic chutes', () => 'Chutes pull in a near miss'],
    thumb: ['Rubber thumb', () => 'Fragile parcels survive harder flicks'],
    flask: ['Chai flask', u => 'A streak heals ' + u.heal + ' full star']
  };
  const BADGES = [
    ['brick', 'Eent ka Jawab', B => 'Send ' + B.bricks + ' boxes with something else inside to the manager'],
    ['tawa', 'Dosa Detective', () => 'Send a scuffed tawa down the red chute'],
    ['streak', 'Policy ki Jai', B => B.streak + ' right chutes in a row'],
    ['clean', 'Paanch Sitara Counter', () => 'A full shift without one mistake'],
    ['bank', 'Carrom Champion', B => B.banks + ' bank shots off a wall into the right chute'],
    ['shut', 'Salary Se Katega', () => 'Get your counter shut by the manager'],
    ['audit', 'Audit-proof', B => B.audits + ' gold audit parcels right'],
    ['daily', 'Roz ka Customer', B => 'Play the daily run on ' + B.dailies + ' different days'],
    ['all', 'Tees Maar Clerk', () => 'Three stars on every day. Tees of them.']
  ];

  const num = n => Math.round(n).toLocaleString('en-IN');
  const town = i => DAYS[i].place.split(',')[0];
  const lerp = (a, b, t) => a + (b - a) * t;
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const nice = day => Number(day.slice(8)) + ' ' + MONTHS[Number(day.slice(5, 7)) - 1];
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  function seeded(str) {
    let a = 2166136261; for (let i = 0; i < str.length; i++) a = Math.imul(a ^ str.charCodeAt(i), 16777619);
    return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }

  // Saved progress. Anything missing or garbage falls back to a fresh desk. Saves from the old rule-card game (no v: 2)
  // keep their incentive but start the days again, because scores and upgrades mean different things now.
  const KEY = 'g:returns:save';
  const int = (v, hi) => { v = Math.floor(Number(v)); return isFinite(v) ? KV.clamp(v, 0, hi) : 0; };
  function load() {
    let r = KV.store.get(KEY, null); if (!r || typeof r !== 'object' || Array.isArray(r)) r = {};
    if (r.v !== 2) r = { cash: r.cash };
    const N = DAYS.length, list = (a, hi) => DAYS.map((_, i) => int(Array.isArray(a) ? a[i] : 0, hi));
    const flags = (o, ids) => { const out = {}; ids.forEach(k => { if (o && typeof o === 'object' && o[k] === true) out[k] = true; }); return out; };
    const st = r.stats && typeof r.stats === 'object' ? r.stats : {}, d = r.daily && typeof r.daily === 'object' ? r.daily : {};
    const vs = r.vs && typeof r.vs === 'object' ? r.vs : {}, three = a => [0, 1, 2].map(i => int(Array.isArray(a) ? a[i] : 0, 1e6));
    return {
      v: 2, played: r.played === true, lvl: int(r.lvl, N - 1), stars: list(r.stars, 3), best: list(r.best, 1e7), cash: int(r.cash, 1e7),
      vs: { won: three(vs.won), lost: three(vs.lost) },
      ups: flags(r.ups, Object.keys(UPS)), ach: flags(r.ach, BADGES.map(b => b[0])),
      stats: { bricks: int(st.bricks, 1e6), audits: int(st.audits, 1e6), banks: int(st.banks, 1e6), days: Array.isArray(st.days) ? st.days.filter(x => typeof x === 'string').slice(-5) : [] },
      endless: int(r.endless, 1e8), daily: { day: typeof d.day === 'string' ? d.day : '', best: int(d.best, 1e8) }
    };
  }
  const starTotal = s => s.stars.reduce((a, b) => a + b, 0);
  let retry = null; // set by a failed day or a finished endless / daily run so the shell's button restarts it straight away
  const PCOL = ['#ff5fa2', '#4aa3ff'];
  let vsTaught = false; // the versus card waits for a tap the first time, then runs on its own
  addEventListener('hashchange', () => { retry = null; }); // leaving for another page drops the queued rematch
  let peek = null;  // read-only snapshot of the floor, for test bots

  // ---------- parcels ----------
  const BATTER = [-29, -22, -9, -25, 11, -22, 29, -24, 26, -2, 30, 22, 7, 24, -11, 21, -28, 25, -31, 4];
  function star(c, x, y, r) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fill(); }
  function calendar(c, x, y, s, old) {
    c.save(); c.translate(x, y); if (old) c.rotate(0.22);
    c.fillStyle = old ? '#e0cb84' : '#ffffff'; box(c, -s, -s, 2 * s, 2 * s, s * 0.2);
    c.fillStyle = old ? '#9a4a3a' : '#1f9d62'; box(c, -s, -s, 2 * s, s * 0.7, s * 0.2);
    c.fillStyle = old ? '#9a8650' : '#27424a';
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) box(c, -s * 0.7 + i * s * 0.55, -s * 0.05 + j * s * 0.5, s * 0.3, s * 0.3, 0);
    if (old) { c.fillStyle = '#7a5a34'; poly(c, [s, s, s * 0.1, s, s, s * 0.1]); c.strokeStyle = 'rgba(96,62,28,.8)'; c.lineWidth = s * 0.16; c.beginPath(); c.moveTo(-s * 0.9, s * 0.8); c.lineTo(s * 0.4, -s * 0.3); c.stroke(); }
    c.restore();
  }
  function glass(c, x, y, s) {
    c.fillStyle = '#fff'; dot(c, x, y, s); c.fillStyle = '#d92b3a';
    poly(c, [x - s * 0.5, y - s * 0.62, x + s * 0.5, y - s * 0.62, x + s * 0.12, y + s * 0.02, x - s * 0.12, y + s * 0.02]);
    box(c, x - s * 0.07, y, s * 0.14, s * 0.5, 0); box(c, x - s * 0.36, y + s * 0.46, s * 0.72, s * 0.14, 0);
  }
  // the outside of a parcel, as the clerk sees it without the scanner
  function drawBox(c, p, time) {
    c.save(); c.translate(p.x, p.y); c.rotate(p.rot || 0); const k = p.sc == null ? 1 : p.sc; c.scale(k, k);
    if (p.serial) {
      c.fillStyle = '#8a5f34'; poly(c, BATTER); c.strokeStyle = '#573918'; c.lineWidth = 1.5; c.stroke();
      c.strokeStyle = 'rgba(60,36,12,.55)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(4, -20); c.lineTo(-2, -4); c.lineTo(8, 8); c.lineTo(2, 21); c.moveTo(14, -6); c.lineTo(24, 2); c.stroke();
      c.strokeStyle = '#dccb96'; c.lineWidth = 6; c.beginPath(); c.moveTo(-2, -20); c.lineTo(25, 16); c.moveTo(0, 20); c.lineTo(24, -18); c.stroke();
      c.strokeStyle = '#a8894e'; c.lineWidth = 1; c.beginPath(); c.moveTo(-2, -20); c.lineTo(25, 16); c.moveTo(0, 20); c.lineTo(24, -18); c.stroke();
      c.fillStyle = '#b9b3a2'; c.save(); c.translate(16, 14); c.rotate(-0.3); box(c, -7, -4, 14, 8, 1); c.restore();
    } else {
      c.fillStyle = p.gold ? '#f2c230' : p.fragile ? '#ecdcbc' : p.foil ? '#b9c6cf' : '#c79757'; box(c, -HW, -HH, HW * 2, HH * 2, 4);
      if (p.foil) { c.fillStyle = '#e6eef2'; poly(c, [-6, -HH, 6, -HH, -4, HH, -14, HH]); poly(c, [14, -HH, 24, -HH, 18, 2, 8, HH, 2, HH]); c.fillStyle = '#8797a3'; poly(c, [24, -HH, HW, -HH, HW, 6, 19, 3]); }
      c.strokeStyle = p.gold ? '#a87200' : 'rgba(70,40,10,.45)'; c.lineWidth = 1.5; c.stroke();
      c.fillStyle = p.gold ? '#fff2ae' : p.fragile ? '#d92b3a' : p.foil ? 'rgba(90,108,120,.55)' : '#e6d2a0'; box(c, -HW, -5, HW * 2, 10, 0);
      if (p.fragile) { c.fillStyle = '#fff'; for (let i = 0; i < 5; i++) poly(c, [-HW + 4 + i * 11, -5, -HW + 9 + i * 11, -5, -HW + 5 + i * 11, 5, -HW + i * 11, 5]); }
      if (p.gold) {
        c.save(); c.beginPath(); c.rect(-HW, -HH, HW * 2, HH * 2); c.clip();
        const g = ((time * 0.9 + p.id * 0.37) % 1.5) * 90 - 60; c.fillStyle = 'rgba(255,255,255,.65)'; poly(c, [g, -HH, g + 12, -HH, g - 8, HH, g - 20, HH]); c.restore();
      }
    }
    c.fillStyle = '#fff'; box(c, -HW + 3, -19, 26, 38, 2); c.strokeStyle = 'rgba(6,34,42,.35)'; c.lineWidth = 1; c.stroke();
    drawThing(c, p.item, -HW + 16, 0, 11, INK, '#fff');
    const mark = p.gold || p.fragile;
    if (p.cal && !p.serial) calendar(c, 15, mark ? -11 : 0, mark ? 8 : 9.5, p.late);
    if (p.fragile) glass(c, 15, p.cal ? 12 : 0, p.cal ? 8 : 10);
    else if (p.gold) { c.fillStyle = '#fff'; star(c, 15, p.cal ? 12 : 0, 9 + Math.sin(time * 7 + p.id) * 1.5); c.fillStyle = '#a87200'; star(c, 15, p.cal ? 12 : 0, 5); }
    c.restore();
  }
  // foil keeps the X-ray snowy until the scanner has stayed on it long enough; k = how far along it is
  function snow(c, x, y, k, time) {
    c.fillStyle = 'rgba(200,235,245,.55)'; for (let i = 0; i < 46; i++) { const a = Math.sin(i * 91.7 + Math.floor(time * 14) * 13.3) * 43758.5, b = Math.sin(i * 37.1 + Math.floor(time * 14) * 7.7) * 24634.6; c.fillRect(x - HW + (a - Math.floor(a)) * HW * 2 - 2, y - HH + (b - Math.floor(b)) * HH * 2 - 2, 5, 3); }
    c.lineWidth = 5; c.lineCap = 'round'; c.strokeStyle = 'rgba(6,34,42,.8)'; c.beginPath(); c.arc(x, y, 15, 0, 7); c.stroke(); c.strokeStyle = COL.escalate; c.beginPath(); c.arc(x, y, 15, -Math.PI / 2, -Math.PI / 2 + 6.283 * k); c.stroke();
  }
  // what the scanner shows: the box as a dashed outline and whatever is really inside
  function drawInside(c, p, s) {
    c.save(); c.translate(p.x, p.y); c.rotate(p.rot || 0);
    c.strokeStyle = 'rgba(159,243,255,.55)'; c.lineWidth = 1.2; c.setLineDash([4, 3]); c.strokeRect(-HW, -HH, HW * 2, HH * 2); c.setLineDash([]);
    if (!p.cover) { c.shadowColor = XRAY; c.shadowBlur = 7; drawThing(c, p.inside === 'wrong' ? p.thing : p.item, 0, 0, s || 18, XRAY, XBG, p.inside === 'wrong' ? 'ok' : p.inside); }
    c.restore();
  }
  function hand(c, x, y, a) {
    c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(-0.35);
    c.fillStyle = CREAM; c.strokeStyle = INK; c.lineWidth = 2;
    c.beginPath(); c.roundRect(-8, -10, 16, 40, 8); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-13, 16, 30, 26, 9); c.fill(); c.stroke();
    c.restore();
  }
  function arrow(c, x0, y0, x1, y1, col, w) {
    const a = Math.atan2(y1 - y0, x1 - x0), h = (w || 3) * 3;
    c.strokeStyle = col; c.fillStyle = col; c.lineWidth = w || 3; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6); c.stroke();
    poly(c, [x1, y1, x1 - Math.cos(a - 0.5) * h, y1 - Math.sin(a - 0.5) * h, x1 - Math.cos(a + 0.5) * h, y1 - Math.sin(a + 0.5) * h]);
  }
  // keyboard aim: a pale target line and the swinging arrow
  function drawAim(c, p, a, col) {
    const x = p.x + Math.cos(a) * 112, y = p.y + Math.sin(a) * 112;
    arrow(c, p.x + Math.cos(a) * 34, p.y + Math.sin(a) * 34, x, y, INK, 9); arrow(c, p.x + Math.cos(a) * 34, p.y + Math.sin(a) * 34, x, y, col, 5);
  }
  function wrap(c, s, maxW) {
    const words = String(s).split(' '), lines = ['']; 
    words.forEach(w => { const t = lines[lines.length - 1] ? lines[lines.length - 1] + ' ' + w : w; if (c.measureText(t).width > maxW && lines[lines.length - 1]) lines.push(w); else lines[lines.length - 1] = t; });
    return lines;
  }

  // ---------- versus: two counters facing each other over one belt ----------
  // Side 0 is the bottom counter, side 1 is the top one: the same counter turned round, so nobody has the better half.
  // The belt has two lanes: yours runs right, the rival's runs the other way. Anyone may take from either.
  const VT = 34, VB = 566, MID = 300, LANE = 34, VBH = 70;
  const VL = [{ y: MID + LANE, dir: 1, in: WL - HW + 4, end: 306 }, { y: MID - LANE, dir: -1, in: WR + HW - 4, end: W - 306 }];
  const BOTS = [
    { name: 'Trainee Tinku', tag: 'TINKU', grade: 'Easy', shirt: '#2f9bd6', habit: 'Stops for chai. Never throws anything at you on purpose.' },
    { name: 'Overtime Omi', tag: 'OMI', grade: 'Medium', shirt: '#a884ff', habit: 'Reaches for gold first. Some shifts on fire, some half asleep.' },
    { name: 'Thopne Wali Dolly', tag: 'DOLLY', grade: 'Hard', shirt: '#ff8a3c', habit: 'Your counter is her dustbin. Holds a ringing box till the last second.' }
  ];
  const VSAY = { gold: ['Gold mera!', 'Audit wala idhar!'], dump: ['Aap dekh lo.', 'Yeh aapka department.', 'Transfer kar diya!'], boom: ['Arre baap re!', 'Customer line pe hai!'], hit: ['Sorry not sorry.', 'Aapka call hai!'], chai: ['Chai break...', 'Ek sip bas.'], snatch: ['Oye! Mera tha!', 'Haath hatao!'] };
  const VM = [];
  [0, 1].forEach(own => VERDICTS.forEach(v => {
    const m = v === 'escalate' ? { side: 'B', a: 132, b: 228, x: 180, y: VB } : { side: v === 'reject' ? 'L' : 'R', a: 406, b: 502, x: v === 'reject' ? WL : WR, y: 454 };
    VM.push(own ? { own, v, side: { B: 'T', L: 'R', R: 'L' }[m.side], a: (m.side === 'B' ? W : H) - m.b, b: (m.side === 'B' ? W : H) - m.a, x: W - m.x, y: H - m.y } : Object.assign({ own, v }, m));
  }));
  const VPOSTS = []; VM.forEach(m => [m.a, m.b].forEach(e => VPOSTS.push([m.side === 'T' || m.side === 'B' ? [e, m.y] : [m.x, e], m])));
  const into = (m, d) => m.side === 'L' ? [m.x + d, m.y] : m.side === 'R' ? [m.x - d, m.y] : m.side === 'T' ? [m.x, m.y + d] : [m.x, m.y - d];
  const turn = a => Math.atan2(Math.sin(a), Math.cos(a));
  // how far off the aim needle is while a flick key is held: it starts to one side and swings through the target
  const needle = (K, a) => -Math.cos(a.t / K.period * 6.283) * K.swing * a.sign * Math.PI / 180;
  // The rival is part of the seed, so a challenge link brings back the same one.
  const vsSeed = lvl => Math.floor(Math.random() * 1.4e9) * 3 + lvl, vsLvl = seed => seed % 3;

  // The match itself: no drawing, no clock of its own. o = { seed, brains: [null for a person, or a bot's numbers] }
  function vsSim(C, o) {
    const V = C.versus, F = C.flick, P = V.points, R = V.rating, rnd = seeded('returns versus ' + o.seed), luck = seeded('returns rival ' + o.seed);
    const pick = a => a[Math.floor(rnd() * a.length)];
    const S = { time: 0, left: V.seconds, sale: false, over: false, parcels: [], ev: [], off: 0, speed: V.speed[0], sides: [] };
    const emit = (k, d) => S.ev.push(Object.assign({ k }, d));
    for (let i = 0; i < 2; i++) S.sides.push({
      i, brain: o.brains[i], dir: i ? -1 : 1, score: 0, stars: R.start, streak: 0, best: 0, right: 0, wrong: 0, lost: 0, booms: 0, sabotage: 0, shut: 0, focus: 0, aim: null,
      sc: { x: 180, tx: 180, y: VL[i].y, w: C.scanner.w, h: LANE * 2 - 4 }, hand: { x: 180, y: i ? 160 : 440 }, job: null, wait: 0.4, form: o.brains[i] && o.brains[i].form ? Math.max(V.bestForm, 1 + (luck() * 2 - 1) * o.brains[i].form) : 1, nextPause: 5 + luck() * 5
    });
    // form: some bots have good and bad days. It comes from the seed, is shown on the match card and never changes mid-match.
    S.sides.forEach(s => { if (s.brain) { const b = s.brain, f = s.form; s.pace = Object.assign({}, b, { react: b.react * f, read: b.read * f, recover: b.recover * f, hand: b.hand / f }); } });
    let uid = 0, spawnT = 0.4, turnOf = rnd() < 0.5 ? 0 : 1, bombs = V.bombs.at.map(t => t + rnd() * V.bombs.jitter), lastItem = null;
    const half = p => p.y > MID + VBH ? 0 : p.y < MID - VBH ? 1 : -1;     // whose floor it is over; -1 is the shared belt
    const mayGrab = (s, p) => !s.shut && !S.over && (p.state === 'belt' || (p.state === 'floor' && half(p) === s.i));
    const covers = (s, p, pad) => p.lane === s.i && Math.abs(p.x - s.sc.x) < s.sc.w / 2 + pad;

    function spawn(lane) {
      const bomb = bombs.length && S.time >= bombs[0]; if (bomb) bombs.shift();
      let it = pick(ITEMS); if (it.id === lastItem) it = ITEMS[(ITEMS.indexOf(it) + 1) % ITEMS.length]; lastItem = it.id;
      let roll = rnd(), kind = 'ok'; for (const k in V.mix) { if ((roll -= V.mix[k]) <= 0) { kind = k; break; } }
      const gold = rnd() < (S.sale ? V.sale.gold : V.gold), thing = pick(it.wrong);
      S.parcels.push({
        id: ++uid, lane, bomb, fuse: bomb ? V.bombs.fuse : 0, item: it.id, kind: bomb ? 'bomb' : kind, inside: kind === 'worn' || kind === 'wrong' ? kind : 'ok', thing, serial: !bomb && kind === 'serial', gold: !bomb && kind !== 'serial' && gold,
        verdict: bomb ? null : kind === 'ok' ? 'approve' : kind === 'worn' ? 'reject' : 'escalate', x: VL[lane].in, y: VL[lane].y, vx: 0, vy: 0, vr: 0, rot: 0, sc: 1, state: 'belt', t: 0, look: [0, 0], by: null, bounces: 0, rim: false, slowed: false
      });
    }
    // ----- what goes on the scoreboard: whoever owns the chute or the floor owns the result -----
    function fault(s, p, pts, stars, x, y, why) {
      s.streak = 0; s.score = Math.max(0, s.score - pts); s.stars = Math.max(R.min, s.stars - stars);
      emit(why, { s, p, pts: -pts, x, y });
      if (s.stars <= R.min && !s.shut) {
        s.shut = R.shutSeconds; s.stars = R.reopen; s.aim = null; s.job = null;
        S.parcels.forEach(q => { if ((q.state === 'floor' && half(q) === s.i) || (q.state === 'held' && q.holder === s)) q.state = 'gone'; });
        emit('shut', { s });
      }
    }
    function file(p, m) {
      p.state = 'gone'; const s = S.sides[m.own], at = into(m, 34);
      if (p.bomb) return boom(p, s, at);
      if (p.verdict === m.v) {
        s.streak++; s.best = Math.max(s.best, s.streak); s.right++;
        let pts = P.right + Math.min(s.streak - 1, P.streakCap) * P.streakStep, tag = '';
        if (p.by === s) { if (p.bounces) { pts += P.bank; tag = 'Bank shot'; } else if (!p.rim) pts += P.swish; }
        if (p.gold) { pts *= P.gold; tag = 'Gold'; } if (S.sale) pts *= V.sale.mult;
        s.score += pts; if (s.streak % R.healEvery === 0) s.stars = Math.min(R.start, s.stars + R.heal);
        emit('right', { s, p, pts, tag, m, x: at[0], y: at[1] });
      } else {
        s.wrong++; const by = p.by && p.by !== s ? p.by : null;
        if (by) { by.sabotage++; by.score += P.sabotage; }
        fault(s, p, P.wrong, p.gold ? R.goldDrop : R.drop, at[0], at[1], by ? 'sabotage' : 'wrong');
      }
    }
    function boom(p, s, at) {
      p.state = 'gone';
      if (!s) return emit('fizz', { p, x: p.x, y: p.y });
      s.booms++; fault(s, p, P.boom, R.drop, at ? at[0] : p.x, at ? at[1] : p.y, 'boom');
    }
    // ----- hands -----
    S.mayGrab = mayGrab;
    S.grab = (s, p) => { if (!mayGrab(s, p)) return false; p.state0 = p.state; p.state = 'held'; p.holder = s; p.ox = p.x; p.oy = p.y; p.ft = p.state0 === 'floor' ? p.t : 0; p.t = 0; emit('grab', { s, p }); return true; };
    S.drop = p => { if (p.state !== 'held') return; p.holder = null; land(p); if (p.state === 'floor') p.t = p.ft; };
    function land(p) { p.vx = p.vy = 0; const f = half(p); if (f < 0) { if (p.state !== 'belt') p.t = 0; p.state = 'belt'; p.lane = p.y > MID ? 0 : 1; } else { p.state = 'floor'; p.t = 0; } }
    // Two people on one phone: a press in one half was made by the other hand if it is thrown at that other counter's own
    // red or green chute and is right for it. Nobody files a parcel correctly for their rival on purpose.
    S.thrower = (s, p, vx, vy) => {
      const o2 = S.sides[1 - s.i], a = Math.atan2(vy, vx); if (o2.shut || p.state0 !== 'belt' || p.lane !== s.i) return s;
      const hit = VM.some(m => { if (m.own !== o2.i || m.v !== p.verdict || m.side === 'T' || m.side === 'B') return false; const t = into(m, 4); return Math.abs(turn(Math.atan2(t[1] - p.y, t[0] - p.x) - a)) < V.reachDeg * Math.PI / 180; });
      if (hit) p.holder = o2; return hit ? o2 : s;
    };
    // vx, vy is the finger's speed; aimed = launch speed is already set (keys)
    S.flick = (s, p, vx, vy, aimed) => {
      if (p.state !== 'held' || p.holder !== s) return;
      let sp = Math.hypot(vx, vy) || 1; const want = aimed ? sp : KV.clamp(sp * F.gain, F.min, F.max); let a = Math.atan2(vy, vx), best = 0, bd = F.assistDeg * Math.PI / 180;
      VM.forEach(m => { if (m.own !== s.i) return; const t = into(m, 4), d = turn(Math.atan2(t[1] - p.y, t[0] - p.x) - a); if (Math.abs(d) < bd) { bd = Math.abs(d); best = d; } });
      a += best * (aimed ? F.key.pull : F.assistPull);
      Object.assign(p, { state: 'fly', t: 0, holder: null, by: s, vx: Math.cos(a) * want, vy: Math.sin(a) * want, vr: (luck() - 0.5) * 7, bounces: 0, rim: false, slowed: false });
      emit('flick', { s, p, across: p.vy * s.dir < 0 });
    };
    // ----- keyboard: hold a direction, the needle swings, let go to throw. to = 'left' | 'right' | 'back' | 'front' -----
    S.choice = s => {
      const floor = S.parcels.filter(p => p.state === 'floor' && mayGrab(s, p)).sort((a, b) => (b.bomb - a.bomb) || b.t - a.t);
      const near = lane => S.parcels.filter(p => p.state === 'belt' && p.lane === lane && Math.abs(p.x - s.sc.x) < s.sc.w / 2 + 18).sort((a, b) => Math.abs(a.x - s.sc.x) - Math.abs(b.x - s.sc.x))[0];
      if (s.focus < 0 && !floor.length) s.focus = 0;
      return s.focus < 0 ? floor[0] : s.focus > 0 ? near(1 - s.i) || null : near(s.i) || floor[0] || null;
    };
    const aimAt = (s, p, to) => {
      if (to === 'front') return -s.dir * Math.PI / 2;
      const m = VM.find(q => q.own === s.i && (to === 'back' ? q.v === 'escalate' : q.side === (to === 'left' ? 'L' : 'R'))), t = into(m, 4);
      return Math.atan2(t[1] - p.oy, t[0] - p.ox);
    };
    S.aim = (s, to) => {
      if (s.shut) return false;
      if (s.aim) { if (to && to !== s.aim.to) Object.assign(s.aim, { to, base: aimAt(s, s.aim.p, to), t: 0 }); return true; }
      const p = S.choice(s); if (!p || !S.grab(s, p)) return false;
      s.aim = { p, to, base: to ? aimAt(s, p, to) : 0, t: 0, sign: luck() < 0.5 ? -1 : 1 }; return true;
    };
    S.release = s => {
      const a = s.aim; s.aim = null; if (!a || a.p.state !== 'held') return;
      if (!a.to || a.t < F.key.tap) return S.drop(a.p);
      const g = a.base + needle(F.key, a); S.flick(s, a.p, Math.cos(g) * F.keySpeed, Math.sin(g) * F.keySpeed, true);
    };

    // ----- flight: same walls, posts and drag as the campaign -----
    function bounce(p, nx, ny) {
      const d = p.vx * nx + p.vy * ny; if (d >= 0) return false;
      p.vx -= (1 + F.bounce) * d * nx; p.vy -= (1 + F.bounce) * d * ny; p.vr *= -0.7; p.bounces++; emit('bounce', { x: p.x - nx * PR, y: p.y - ny * PR }); return true;
    }
    function fly(p, dt) {
      const sp = Math.hypot(p.vx, p.vy), ns = Math.max(0, sp * Math.exp(-F.drag * dt) - F.slide * dt);
      if (sp > 0) { p.vx *= ns / sp; p.vy *= ns / sp; }
      p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt; p.vr *= Math.exp(-1.5 * dt);
      // the lip on the far side of the belt takes the pace off a parcel thrown across, so a lazy flick lands on the rival's floor
      if (!p.slowed && half(p) === 1 - p.by.i) { p.slowed = true; p.vx *= V.lip; p.vy *= V.lip; }
      for (const [[px, py], m] of VPOSTS) {
        const dx = p.x - px, dy = p.y - py, d = Math.hypot(dx, dy), min = PR + C.chute.rim;
        if (d < min && d > 0) { p.x = px + dx / d * min; p.y = py + dy / d * min; if (bounce(p, dx / d, dy / d) && !p.rim) { p.rim = true; if (m.own === p.by.i) emit('rim', { x: px, y: py }); } }
      }
      const gap = side => VM.find(m => m.side === side && !S.sides[m.own].shut && (side === 'T' || side === 'B' ? p.x : p.y) > m.a + 2 && (side === 'T' || side === 'B' ? p.x : p.y) < m.b - 2);
      for (const [side, deep, nx, ny] of [['L', p.x - WL, 1, 0], ['R', WR - p.x, -1, 0], ['T', p.y - VT, 0, 1], ['B', VB - p.y, 0, -1]]) {
        if (deep >= PR) continue;
        const m = gap(side);
        if (m) { if (deep < 8) { p.state = 'in'; p.t = 0; p.m = m; return; } continue; }
        p.x += nx * (PR - deep); p.y += ny * (PR - deep); bounce(p, nx, ny);
      }
      if (Math.hypot(p.vx, p.vy) < F.rest) land(p);
    }

    // ----- a bot has one hand, sees only what is on screen, and does everything through the calls above -----
    function bot(s, dt) {
      const b = s.pace, h = s.hand, rival = S.sides[1 - s.i], to = (x, y) => { const dx = x - h.x, dy = y - h.y, d = Math.hypot(dx, dy), k = Math.min(1, b.hand * dt / (d || 1)); h.x += dx * k; h.y += dy * k; return d * (1 - k); };
      const quit = t => { s.job = null; s.wait = t; };
      if (s.job && s.job.kind === 'hold') { const p = s.job.p; h.x = p.x; h.y = p.y; if (p.state !== 'held' || p.holder !== s) return quit(b.react); }
      if ((s.wait -= dt) > 0) return;
      const j = s.job;
      if (!j) {
        if (b.pause && S.time > s.nextPause) { s.nextPause = S.time + b.pause[0] + luck() * (b.pause[1] - b.pause[0]); s.wait = b.pauseSeconds; return emit('chai', { s }); }
        let best = null, bv = 0.05;
        for (const p of S.parcels) {
          if (!mayGrab(s, p)) continue;
          const floor = p.state === 'floor', known = p.look[s.i] >= b.read, reach = Math.hypot(p.x - h.x, p.y - h.y) / b.hand + 0.15;
          const L = VL[p.lane], far = !floor && p.lane !== s.i;
          if (far && !known) continue;                      // its own scanner cannot see your lane; yours can show it, though
          if (!floor && (p.x < WL + 20 || p.x > WR - 20 || (L.end - p.x) * L.dir / S.speed < reach + (known ? 0.1 : b.read + 0.5))) continue;
          let v = (known ? 1 : 0.6) - reach * 0.5 + (p.gold ? b.gold : 0) + (floor ? 0.5 + p.t * 0.25 : 0) - (far ? b.shy : 0) + (luck() - 0.5) * b.noise;
          if (p.bomb) { if (p.fuse < reach + 0.35) continue; v = floor ? (p.fuse > b.holdBomb + reach + 0.4 ? -1 : 4) : b.bomb; }
          if (v > bv) { bv = v; best = p; }
        }
        if (!best) { s.sc.tx = s.i ? W - 110 : 110; return void (s.wait = b.react * 0.6); }
        const known = best.look[s.i] >= b.read;
        s.job = { kind: known ? 'take' : 'scan', p: best, t: 0 }; s.wait = b.react * (0.7 + luck() * 0.6);
        if (known && best.gold) emit('gold', { s });
        return;
      }
      j.t += dt; const p = j.p;
      if (j.kind === 'hold') {
        let a, sp = 600 + luck() * 80;
        if (p.bomb) { a = -s.dir * (Math.PI / 2 + (luck() - 0.5) * 0.7); }
        else {
          const across = p.verdict !== 'approve' && !p.gold && luck() < b.dump, sab = across && luck() < b.sabotage;
          let v = p.verdict; if (luck() < b.slip) v = VERDICTS[(VERDICTS.indexOf(v) + 1 + Math.floor(luck() * 2)) % 3];
          const m = VM.find(q => sab ? q.own !== s.i && q.v === 'approve' : q.own === s.i && q.v === v), t = into(m, 4);
          a = across && !sab ? -s.dir * (Math.PI / 2 + (luck() - 0.5) * 0.8) : Math.atan2(t[1] - p.y, t[0] - p.x); if (sab) sp = 1000;
        }
        a += (luck() + luck() + luck() - 1.5) * 1.3 * b.aim * Math.PI / 180;
        S.flick(s, p, Math.cos(a) * sp / F.gain, Math.sin(a) * sp / F.gain); return quit(b.recover);
      }
      if (!mayGrab(s, p)) { if (p.state === 'held' && j.kind === 'take') emit('snatch', { s, p }); return quit(b.react); }
      if (j.kind === 'scan') {
        s.sc.tx = KV.clamp(p.x + 6 * VL[s.i].dir, WL + s.sc.w / 2 + 2, WR - s.sc.w / 2 - 2); to(s.sc.x, MID + s.dir * 92);
        if (p.look[s.i] >= b.read) { s.job = { kind: 'take', p, t: 0 }; s.wait = b.react * 0.35; } else if (j.t > 2.5) quit(b.react);
      } else if (to(p.x, p.y) < 10) { if (S.grab(s, p)) { s.job = { kind: 'hold', p, t: 0 }; s.wait = b.swipe; } else quit(b.react); }
      else if (j.t > 2) quit(b.react);
    }

    S.step = dt => {
      if (S.over) return;
      S.time += dt; S.left = V.seconds - S.time; const k = Math.min(1, S.time / V.seconds);
      if (!S.sale && S.left <= V.sale.seconds) { S.sale = true; emit('sale'); }
      S.speed = lerp(V.speed[0], V.speed[1], k); S.off = (S.off + S.speed * dt) % 18;
      if ((spawnT -= dt) <= 0) { spawnT += lerp(V.gap[0], V.gap[1], k) / 2; spawn(turnOf); turnOf = 1 - turnOf; }
      for (const s of S.sides) {
        if (s.shut) { if ((s.shut -= dt) <= 0) { s.shut = 0; emit('open', { s }); } }
        else if (s.brain) bot(s, dt);
        if (s.aim) { s.aim.t += dt; if (s.aim.t > F.key.maxHold || s.aim.p.state !== 'held') { S.drop(s.aim.p); s.aim = null; } }
        const d = s.sc.tx - s.sc.x, st = (s.keyed ? C.scanner.keySpeed : C.scanner.speed) * dt; s.sc.x += Math.abs(d) <= st ? d : Math.sign(d) * st;
      }
      for (const p of S.parcels) {
        p.t += dt;
        if (p.bomb && p.state !== 'gone' && p.state !== 'in' && (p.fuse -= dt) <= 0) { const f = p.state === 'held' ? p.holder.i : half(p); boom(p, f < 0 ? null : S.sides[f]); continue; }
        const open = p.serial || p.bomb || p.state === 'floor';
        for (const s of S.sides) if (open || (p.state === 'belt' && S.sides.some(q => !q.shut && covers(q, p, -10)))) p.look[s.i] += dt;
        if (p.state === 'belt') {
          const L = VL[p.lane]; p.x += S.speed * L.dir * dt; p.y += (L.y - p.y) * Math.min(1, dt * 10); p.rot *= Math.max(0, 1 - dt * 8);
          if ((p.x - L.end) * L.dir > 0) { p.state = 'fall'; p.t = 0; }
        } else if (p.state === 'held') { if (p.t > V.holdSeconds) S.drop(p); }
        else if (p.state === 'fly') fly(p, dt);
        else if (p.state === 'floor') { if (!p.bomb && p.t > V.floorSeconds) { const s = S.sides[half(p)]; p.state = 'gone'; if (s) { s.lost++; fault(s, p, P.left, R.drop, p.x, p.y, 'left'); } } }
        else if (p.state === 'in') { const t = into(p.m, -18); p.x += (t[0] - p.x) * Math.min(1, dt * 14); p.y += (t[1] - p.y) * Math.min(1, dt * 14); p.sc = Math.max(0.3, 1 - p.t * 3); p.rot += dt * 6; if (p.t > 0.2) file(p, p.m); }
        else if (p.state === 'fall') { p.x += 46 * VL[p.lane].dir * dt; p.rot += 7 * dt; p.sc = Math.max(0.1, 1 - p.t * 2); if (p.t > 0.45) p.state = 'gone'; }
      }
      S.parcels = S.parcels.filter(p => p.state !== 'gone');
      if (S.left <= 0) { S.left = 0; S.over = true; emit('over'); }
    };
    return S;
  }

  KV.games.returns = {
    name: 'Return Kalesh', deva: '\u0935\u093e\u092a\u0938\u0940',
    tagline: 'X-ray the parcels on the returns belt at ' + STORE + ' and flick each one into the right chute before it rides off the end.',
    how: ['Slide the scanner over a moving parcel to see what is really inside the box.', 'Flick the parcel with a swipe. Green chute refunds, red chute rejects, the amber chute on top calls the manager.', 'Wrong chute, a broken parcel or one that falls off the belt costs half a star of rating. At 1 star the manager shuts your counter.', 'Clear a day to open the next city. Spend your incentive on a bigger scanner, a belt brake and magnetic chutes.', 'Versus: a rival, or a friend, across the same belt. Throw your junk onto their counter.'],
    controls: 'Drag below the belt to slide the scanner, swipe a parcel to flick it. Keys: left and right move the scanner, hold A / S / D (red / amber / green) and let go when the arrow meets the chute, Space brakes.',
    versus: true, versusSim: vsSim,
    versusControls: 'Touch: drag on your side to slide the scanner, swipe a parcel to flick it. Keys: left and right arrows slide the scanner, hold A / S / D for your red / amber / green chute or W to throw across and let go when the arrow lines up, up and down arrows pick the far lane or your floor.',
    versusHow: ['Two counters, one belt. Flick parcels into your own green, red and amber chutes.', 'Flick the junk across. Whatever lands on a counter is that clerk\u2019s problem.', 'A ringing box is about to go off. Make sure it is on the other side.'],
    scoreLabel: 'points', skipIntro: true, shareTail: 'Apna parcel scan karke dikhao.',
    progress() { const s = load(); return s.played ? 'Day ' + (s.lvl + 1) + ' of ' + DAYS.length + ' \u00b7 ' + starTotal(s) + ' stars' : ''; },
    stars() { return starTotal(load()); },
    peek() { return peek ? peek() : null; },
    create(stage, api) {
      const C = api.config, save = load(), N = DAYS.length;
      const root = KV.el('div', 'returns-root'); stage.appendChild(root);
      const persist = () => KV.store.set(KEY, save);
      const owns = id => !!save.ups[id];
      const endlessOpen = () => save.lvl >= C.endless.unlockLevel || save.stars[C.endless.unlockLevel - 1] > 0;
      const targetsFor = i => (C.levels[i].share || C.starShare).map(s => Math.round(s * C.levels[i].parcels * C.par / 50) * 50);
      let run = null, done = false;
      const queued = retry; retry = null;

      // ---------- the desk: day picker, daily, endless, upgrades, badges ----------
      function showMenu(sel, tab) {
        run = null; peek = null; root.innerHTML = ''; root.className = 'returns-root returns-menu';
        if (sel == null) sel = save.lvl;
        const day = today();
        const grid = KV.el('div', 'returns-days');
        DAYS.forEach((d, i) => {
          const open = i <= save.lvl;
          const b = KV.el('button', 'returns-day' + (i === sel ? ' returns-on' : ''), '<b>' + (i + 1) + '</b><span>' + [0, 1, 2].map(k => '<i' + (k < save.stars[i] ? ' class="returns-lit"' : '') + '></i>').join('') + '</span>');
          b.type = 'button'; b.disabled = !open; b.setAttribute('aria-label', 'Day ' + (i + 1) + ', ' + d.place + (open ? ', ' + save.stars[i] + ' of 3 stars' : ', locked'));
          b.addEventListener('click', () => { KV.sfx('tap'); showMenu(i, tab); }); grid.appendChild(b);
        });
        const brief = KV.el('div', 'returns-brief', '<b>Day ' + (sel + 1) + ' \u00b7 ' + DAYS[sel].place + '</b><span>' + DAYS[sel].twist + '</span><small>' + C.levels[sel].parcels + ' parcels \u00b7 stars at ' + targetsFor(sel).map(num).join(' / ') + (save.best[sel] ? ' \u00b7 your best ' + num(save.best[sel]) : '') + '</small>');
        const go = KV.el('button', 'btn returns-go', (save.stars[sel] ? 'Replay' : 'Start') + ' Day ' + (sel + 1));
        go.type = 'button'; go.addEventListener('click', () => startRun('day', sel));
        const modes = KV.el('div', 'returns-modes');
        const dailyBest = save.daily.day === day ? save.daily.best : 0;
        const mk = (label, sub, fn, off) => { const b = KV.el('button', 'btn alt', label + '<small>' + sub + '</small>'); b.type = 'button'; b.disabled = !!off; b.addEventListener('click', fn); modes.appendChild(b); };
        mk('Daily run', dailyBest ? 'today\u2019s best ' + num(dailyBest) : 'same parcels for everyone today', () => startRun('daily'));
        mk('Endless shift', endlessOpen() ? (save.endless ? 'best ' + num(save.endless) : 'the belt keeps speeding up') : 'opens after Day ' + C.endless.unlockLevel, () => startRun('endless'), !endlessOpen());
        mk('Versus', 'a rival across the belt, or a friend on this phone', showVersus); modes.lastChild.classList.add('returns-vs');
        const got = BADGES.filter(b => save.ach[b[0]]).length;
        const tabs = KV.el('div', 'returns-tabs');
        [['shop', 'Desk upgrades'], ['badges', 'Badges ' + got + '/' + BADGES.length]].forEach(([id, label]) => {
          const b = KV.el('button', id === (tab || 'shop') ? 'returns-on' : '', label); b.type = 'button';
          b.addEventListener('click', () => { KV.sfx('tap'); showMenu(sel, id); }); tabs.appendChild(b);
        });
        const list = KV.el('ul', 'returns-list');
        if (tab === 'badges') BADGES.forEach(([id, name, desc]) => list.appendChild(KV.el('li', save.ach[id] ? 'returns-got' : '', '<span><b>' + name + '</b><small>' + desc(C.badges) + '</small></span><em>' + (save.ach[id] ? 'Earned' : 'Not yet') + '</em>')));
        else Object.keys(UPS).forEach(id => {
          const u = C.upgrades[id], li = KV.el('li', owns(id) ? 'returns-got' : '', '<span><b>' + UPS[id][0] + '</b><small>' + UPS[id][1](u) + '</small></span>');
          if (owns(id)) li.appendChild(KV.el('em', '', 'On desk'));
          else {
            const short = u.cost - save.cash, b = KV.el('button', 'btn', short > 0 ? KV.inr(short) + ' more' : 'Buy ' + KV.inr(u.cost));
            b.type = 'button'; b.disabled = short > 0;
            b.addEventListener('click', () => { if (save.cash < u.cost || owns(id)) return; save.cash -= u.cost; save.ups[id] = true; persist(); KV.sfx('coin'); showMenu(sel, 'shop'); });
            li.appendChild(b);
          }
          list.appendChild(li);
        });
        root.append(grid, brief, go, modes, tabs, list);
      }

      // ---------- versus on screen ----------
      function showVersus() {
        run = null; peek = null; root.innerHTML = ''; root.className = 'returns-root returns-menu';
        root.append(KV.el('div', 'returns-brief', '<b>Versus</b><span>Two counters, one belt. Fill your own chutes, throw the junk across.</span><small>Most points in ' + C.versus.seconds + ' seconds. Upgrades stay on the desk.</small>'));
        const list = KV.el('div', 'returns-rivals');
        const add = (cls, html, fn) => { const b = KV.el('button', cls, html); b.type = 'button'; b.addEventListener('click', () => { KV.sfx('tap'); fn(); }); list.appendChild(b); };
        BOTS.forEach((b, i) => add('returns-rival', '<i style="background:' + b.shirt + '"></i><b>' + b.name + '</b><em>' + b.grade + '</em><small>' + b.habit + (save.vs.won[i] + save.vs.lost[i] ? ' <u>Won ' + save.vs.won[i] + ', lost ' + save.vs.lost[i] + '</u>' : '') + '</small>', () => startVersus({ lvl: i })));
        add('returns-rival', '<i style="background:' + PCOL[0] + '"></i><b>Two players, this phone</b><em>Dost</em><small>Phone flat between you, one at each end. Keyboard: WASD + F against arrows + Enter.</small>', () => startVersus({ duel: true }));
        const back = KV.el('button', 'btn alt', 'Back to the desk'); back.type = 'button'; back.addEventListener('click', () => { KV.sfx('tap'); showMenu(); });
        root.append(list, back);
      }

      // q = { lvl } or { duel: true }; seed and ch are set when it is a friend's challenge
      function startVersus(q) {
        const V = C.versus, F = C.flick, duel = !!q.duel, seed = q.seed != null ? q.seed : vsSeed(q.lvl || 0), lvl = vsLvl(seed), foe = BOTS[lvl], friend = q.ch || null;
        const S = vsSim(C, { seed, brains: [null, duel ? null : V.bots[lvl]] }), me = S.sides[0], you = S.sides[1];
        const col = [PCOL[0], duel ? PCOL[1] : foe.shirt], names = duel ? ['Player 1', 'Player 2'] : ['You', foe.name], tags = duel ? ['P1', 'P2'] : ['YOU', foe.tag];
        root.innerHTML = ''; root.className = 'returns-root returns-play';
        const cv = KV.makeCanvas(root, W, H), ctx = cv.ctx, el = cv.canvas;
        el.setAttribute('role', 'img'); el.setAttribute('aria-label', 'Two returns counters facing each other over one belt. Flick parcels into your own chutes or across to the rival.');
        let time = 0, acc = 0, card = duel || !vsTaught ? Infinity : V.introSeconds, cardAge = 0, endT = 0, shake = 0, floats = [], parts = [], bubble = null, toast = null, usedKeys = false, best = null;
        const keyboard = !!(window.matchMedia && matchMedia('(pointer: fine)').matches), turned = duel && !keyboard;   // two people at one keyboard sit on the same side
        const flash = new Map(), drags = new Map(), human = s => !s.brain;
        const float = (x, y, text, c, big, s) => floats.push({ x: KV.clamp(x, 56, W - 56), y: KV.clamp(y, VT + 24, VB - 24), text, c, big, t: 0, up: turned && s && s.i ? 1 : 0 });
        const burst = (x, y, c, n, v0) => { if (REDUCED) n = Math.ceil(n / 3); for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = (v0 || 140) * (0.3 + Math.random()); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: 0.35 + Math.random() * 0.4, col: c, s: 2 + Math.random() * 3 }); } };
        const say = k => { if (!duel && !(bubble && bubble.t > 0.7)) bubble = { s: KV.pick(VSAY[k]), t: 1.5 }; };
        const jolt = n => { if (!REDUCED) shake = Math.max(shake, n); };

        // ----- fingers: press a parcel and swipe, press anywhere else on your side to slide your scanner -----
        const slide = (s, x) => { s.keyed = false; s.sc.tx = KV.clamp(x, WL + s.sc.w / 2 + 2, WR - s.sc.w / 2 - 2); if (human(s)) { s.hand.x = s.sc.tx; s.hand.y = MID + s.dir * 100; } };
        const start = () => { card = 0; vsTaught = true; KV.sfx('tap'); };
        function down(e) {
          if (done) return; e.preventDefault(); usedKeys = false;
          if (card > 0) { if (cardAge > 0.5) start(); return; }
          const pt = cv.toLocal(e), edge = duel && Math.abs(pt.y - MID) <= V.centre; let s = duel && pt.y < MID ? you : me;
          // a finger on the centre line itself: the lane of the parcel it is touching says whose hand it is
          if (edge) { let near = null, nd = 1e9; S.parcels.forEach(p => { const dx = Math.abs(pt.x - p.x), dy = Math.abs(pt.y - p.y); if (p.state === 'belt' && dx < HW + 10 && dy < LANE + V.centre && dx + dy < nd) { nd = dx + dy; near = p; } }); if (near) s = S.sides[near.lane]; }
          if (s.shut || S.over || (!duel && drags.size)) return;
          try { el.setPointerCapture(e.pointerId); } catch (err) { /* pointer already gone */ }
          let hit = null, bd = 1e9;
          S.parcels.forEach(p => { if (!S.mayGrab(s, p)) return; const dx = Math.abs(pt.x - p.x), dy = Math.abs(pt.y - p.y); if (dx < HW + 10 && dy < (edge ? LANE + V.centre : HH + 11) && dx + dy < bd) { bd = dx + dy; hit = p; } });
          if (hit && S.grab(s, hit)) { drags.set(e.pointerId, { s, p: hit, sx: pt.x, sy: pt.y, k: [{ t: e.timeStamp, x: pt.x, y: pt.y }] }); s.hand.x = pt.x; s.hand.y = pt.y; }
          else { drags.set(e.pointerId, { s }); slide(s, pt.x); }
        }
        function move(e) {
          const d = drags.get(e.pointerId); if (!d) return;
          const pt = cv.toLocal(e), p = d.p; if (!p) return slide(d.s, pt.x);
          if (p.state !== 'held' || p.holder !== d.s) { d.dead = true; return; }
          const dx = pt.x - d.sx, dy = pt.y - d.sy, len = Math.hypot(dx, dy) || 1, r = len <= F.reach ? len : Math.min(F.reach * 1.8, F.reach + (len - F.reach) * 0.25);
          p.x = p.ox + dx / len * r; p.y = p.oy + dy / len * r;
          d.k.push({ t: e.timeStamp, x: pt.x, y: pt.y }); while (d.k.length > 2 && e.timeStamp - d.k[0].t > 110) d.k.shift();
        }
        function up(e) {
          const d = drags.get(e.pointerId); if (!d) return; drags.delete(e.pointerId);
          if (!d.p || d.dead || d.p.state !== 'held' || d.p.holder !== d.s) return;
          const a = d.k[0], b = d.k[d.k.length - 1], span = (b.t - a.t) / 1000, stale = e.timeStamp - b.t > 90 || span < 0.012 || e.type !== 'pointerup';
          const vx = stale ? 0 : (b.x - a.x) / span, vy = stale ? 0 : (b.y - a.y) / span;
          if (Math.hypot(vx, vy) < F.drop) S.drop(d.p); else S.flick(duel ? S.thrower(d.s, d.p, vx, vy) : d.s, d.p, vx, vy);
        }
        el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);

        // ----- keys. Solo: hold A / D / S / W. Two players: hold a grab key, add a direction, let go -----
        const SOLO = { a: 'left', 1: 'left', d: 'right', 3: 'right', s: 'back', 2: 'back', w: 'front', 4: 'front' };
        const PADS = [{ grab: ['f'], left: 'a', right: 'd', up: 'w', down: 's' }, { grab: ['enter'], left: 'arrowleft', right: 'arrowright', up: 'arrowup', down: 'arrowdown' }];
        const away = (s, k, pad) => (k === pad.up) === !s.i;      // that key points away from this player
        const reach = (s, d) => { s.focus = KV.clamp(s.focus + d, -1, 1); KV.sfx('tick'); };
        function key(k) {
          if (done || S.over) return; usedKeys = true;
          if (card > 0) { if (cardAge > 0.5) start(); return; }
          if (!duel) {
            if (SOLO[k]) { if (S.aim(me, SOLO[k])) me.aim.k = k; else KV.sfx('tick'); }
            else if (k === 'arrowup' || k === 'arrowdown') reach(me, k === 'arrowup' ? 1 : -1);
            return;
          }
          S.sides.forEach(s => {
            const pad = PADS[s.i], side = k === pad.left ? 'left' : k === pad.right ? 'right' : null, vert = k === pad.up || k === pad.down;
            if (pad.grab.includes(k)) { if (!S.aim(s, null)) KV.sfx('tick'); }
            else if (s.aim && side) S.aim(s, side); else if (s.aim && vert) S.aim(s, away(s, k, pad) ? 'front' : 'back');
            else if (vert) reach(s, away(s, k, pad) ? 1 : -1);
          });
        }
        function holdKeys() {
          const on = keys.down;
          S.sides.forEach(s => {
            if (s.brain || (!duel && s !== me)) return;
            const pad = duel ? PADS[s.i] : PADS[1];
            if (s.aim && !(duel ? pad.grab.some(k => on.has(k)) : on.has(s.aim.k))) S.release(s);
            const kx = duel && s.aim ? 0 : (on.has(pad.right) ? 1 : 0) - (on.has(pad.left) ? 1 : 0);
            if (kx) { slide(s, s.sc.x + kx * 30); s.keyed = true; }
          });
        }

        function react(e) {
          const s = e.s, mine = s && human(s);
          if (e.k === 'right') {
            float(e.x, e.y, '+' + e.pts, COL[e.m.v], true, s); if (e.tag) float(e.x, e.y + 20 * s.dir, e.tag, CREAM, false, s);
            burst(e.x, e.y, COL[e.m.v], e.p.gold ? 24 : 12, 170); flash.set(e.m, 0.35); if (mine) KV.sfx(e.p.gold || s.streak % V.rating.healEvery === 0 ? 'coin' : 'good');
          } else if (e.k === 'wrong' || e.k === 'sabotage' || e.k === 'left') {
            float(e.x, e.y, String(e.pts), COL.reject, true, s); burst(e.x, e.y, '#3a2a1a', 10); if (e.k === 'sabotage') { float(W / 2, MID, 'Sabotage!', col[1 - s.i], true, S.sides[1 - s.i]); if (!mine) say('snatch'); else say('hit'); }
            if (mine) { KV.sfx('bad'); jolt(0.25); }
          } else if (e.k === 'boom' || e.k === 'fizz') {
            burst(e.x, e.y, COL.reject, 34, 260); burst(e.x, e.y, COL.escalate, 18, 200); KV.sfx('bad'); jolt(0.45);
            if (s) { float(e.x, e.y, String(e.pts), COL.reject, true, s); say(mine ? 'hit' : 'boom'); }
          } else if (e.k === 'shut') { if (mine) KV.sfx('lose'); toast = { s: duel ? tags[s.i] + ': counter band!' : mine ? 'Your counter is shut!' : foe.tag + ': counter band!', t: 1.6 }; }
          else if (e.k === 'open') KV.sfx('tick');
          else if (e.k === 'flick') { if (mine) KV.sfx('tap'); else if (e.across) say(e.p.bomb ? 'hit' : 'dump'); }
          else if (e.k === 'grab') { if (mine) KV.sfx('tick'); }
          else if (e.k === 'bounce') { burst(e.x, e.y, CREAM, 4, 70); KV.sfx('tick'); }
          else if (e.k === 'rim') float(e.x, e.y, 'Rim!', CREAM);
          else if (e.k === 'gold' || e.k === 'chai' || e.k === 'snatch') say(e.k);
          else if (e.k === 'sale') { toast = { s: 'SALE! Points \u00d7' + V.sale.mult, t: 2.2 }; KV.sfx('coin'); }
        }

        // ----- drawing -----
        function counter(s) {
          // one half of the floor, drawn as the bottom counter; the top one is the same picture turned round
          ctx.save(); if (s.i) { ctx.translate(W, H); ctx.rotate(Math.PI); }
          ctx.fillStyle = col[s.i]; ctx.globalAlpha = 0.1; ctx.fillRect(WL, MID, WR - WL, VB - MID); ctx.globalAlpha = 1;
          VM.filter(m => !m.own).forEach(m => {
            const real = VM.find(q => q.own === s.i && q.v === m.v), f = flash.get(real) || 0, slid = (time * 26) % 14, len = m.b - m.a;
            ctx.fillStyle = COL[m.v]; ctx.globalAlpha = 0.14; if (m.side === 'B') poly(ctx, [m.a, VB, m.b, VB, m.b + 24, VB - 40, m.a - 24, VB - 40]); else { const x1 = m.x + (m.side === 'L' ? 42 : -42); poly(ctx, [m.x, m.a, m.x, m.b, x1, m.b + 22, x1, m.a - 22]); } ctx.globalAlpha = 1;
            ctx.save(); if (m.side === 'B') { ctx.translate(m.x, H); ctx.rotate(Math.PI); } else { ctx.translate(m.side === 'L' ? 0 : W, m.y); ctx.rotate(m.side === 'L' ? -Math.PI / 2 : Math.PI / 2); }
            const deep = m.side === 'B' ? H - VB : WL; ctx.fillStyle = COL[m.v]; ctx.fillRect(-len / 2, 0, len, deep); ctx.fillStyle = 'rgba(6,34,42,.5)'; ctx.fillRect(-len / 2, 0, len, deep * 0.3);
            ctx.strokeStyle = 'rgba(6,34,42,.55)'; ctx.lineWidth = 3; ctx.lineCap = 'round'; for (let k = -1; k < 3; k++) { const yy = deep - 4 - k * 14 - slid; if (yy < 4 || yy > deep - 2) continue; ctx.beginPath(); ctx.moveTo(-14, yy + 5); ctx.lineTo(0, yy - 3); ctx.lineTo(14, yy + 5); ctx.stroke(); }
            if (f > 0) { ctx.fillStyle = 'rgba(255,255,255,' + f * 1.6 + ')'; ctx.fillRect(-len / 2, 0, len, deep); }
            ctx.restore();
            ctx.fillStyle = CREAM; (m.side === 'B' ? [[m.a, VB], [m.b, VB]] : [[m.x, m.a], [m.x, m.b]]).forEach(([x, y]) => dot(ctx, x, y, C.chute.rim));
          });
          icon('worn', 15, 390); icon('ok', WR + 15, 390); icon('wrong', 246, VB + 17); icon('serial', 276, VB + 17);
          ctx.restore();
        }
        function icon(kind, x, y) {
          if (kind === 'ok') { ctx.strokeStyle = COL.approve; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 7, y); ctx.lineTo(x - 2, y + 6); ctx.lineTo(x + 8, y - 6); ctx.stroke(); }
          else if (kind === 'worn') drawThing(ctx, 'shoe', x, y, 11, CREAM, INK, 'worn');
          else if (kind === 'wrong') drawThing(ctx, 'brick', x, y, 10, '#e07a5f', INK);
          else { ctx.save(); ctx.translate(x, y); ctx.scale(0.36, 0.36); ctx.fillStyle = '#a97a48'; poly(ctx, BATTER); ctx.strokeStyle = '#dccb96'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-22, -18); ctx.lineTo(24, 18); ctx.moveTo(-22, 18); ctx.lineTo(24, -18); ctx.stroke(); ctx.restore(); }
        }
        function strip(s) {
          // name, points and rating, on the back wall next to the amber chute
          ctx.save(); if (s.i && turned) { ctx.translate(W, H); ctx.rotate(Math.PI); }
          const y = s.i && !turned ? 17 : VB + 17, lead = s.score > S.sides[1 - s.i].score, flip = s.i && !turned;
          D.text(ctx, tags[s.i], 8, y - 7, 11, col[s.i], 'left', 800); D.text(ctx, num(s.score), 8, y + 7, 17, lead ? COL.escalate : CREAM, 'left', 800);
          for (let k = 0; k < V.rating.start; k++) { const x = (flip ? 246 : 304) + k * 11, f = KV.clamp(s.stars - k, 0, 1); ctx.fillStyle = 'rgba(255,241,207,.22)'; star(ctx, x, y - 1, 5.5); if (f > 0) { ctx.save(); ctx.beginPath(); ctx.rect(x - 6, y - 8, 12 * f, 14); ctx.clip(); ctx.fillStyle = s.stars <= 2 ? COL.reject : COL.escalate; star(ctx, x, y - 1, 5.5); ctx.restore(); } }
          ctx.restore();
        }
        function belt() {
          VL.forEach((L, i) => {
            const y0 = L.y - LANE, h = LANE * 2, off = S.off * L.dir; ctx.fillStyle = '#20252f'; ctx.fillRect(WL, y0, WR - WL, h);
            ctx.strokeStyle = '#353c4a'; ctx.lineWidth = 2; ctx.beginPath(); for (let x = WL + ((off % 18) + 18) % 18; x < WR; x += 18) { ctx.moveTo(x, y0 + 4); ctx.lineTo(x, y0 + h - 4); } ctx.stroke();
            const px = i ? WL : WR - 24; ctx.fillStyle = '#04141a'; ctx.fillRect(px, y0 + 2, 24, h - 4); arrow(ctx, px + 12, L.y - 8, px + 12, L.y + 10, 'rgba(232,50,124,.8)', 3);
            const fx = i ? WR - 12 : WL; ctx.fillStyle = '#0c1a20'; ctx.fillRect(fx, y0, 12, h); ctx.fillStyle = '#3b4656'; for (let k = 0; k < 4; k++) ctx.fillRect(fx + 3, y0 + 5 + k * 16, 6, 11);
          });
          ctx.fillStyle = '#586274'; ctx.fillRect(WL, MID - VBH + 1, WR - WL, 4); ctx.fillRect(WL, MID + VBH - 5, WR - WL, 4); ctx.fillStyle = 'rgba(245,183,0,.55)'; for (let x = WL + 14; x < WR - 10; x += 20) ctx.fillRect(x, MID - 1, 10, 2);
        }
        function ringing(p) {
          ctx.save(); ctx.translate(p.x + (REDUCED ? 0 : Math.sin(time * 55) * (p.fuse < 3 ? 2.6 : 1.3)), p.y); ctx.rotate(p.rot || 0); ctx.scale(p.sc, p.sc);
          ctx.fillStyle = Math.sin(time * (p.fuse < 3 ? 24 : 10)) > 0 ? '#ff4b3a' : '#a81f2c'; box(ctx, -HW, -HH, HW * 2, HH * 2, 5); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
          drawThing(ctx, 'phone', 0, 0, 13, '#fff', '#a81f2c');
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.lineCap = 'round'; [0, 1].forEach(k => [-1, 1].forEach(d => { ctx.beginPath(); ctx.arc(d * 7, 0, 7 + k * 5, d > 0 ? -0.6 : 2.54, d > 0 ? 0.6 : 3.74); ctx.stroke(); }));
          ctx.restore();
          ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(6,34,42,.8)'; ctx.beginPath(); ctx.arc(p.x, p.y, 39, 0, 7); ctx.stroke(); ctx.strokeStyle = p.fuse < 3 ? '#ff4b3a' : COL.escalate; ctx.beginPath(); ctx.arc(p.x, p.y, 39, -Math.PI / 2, -Math.PI / 2 + 6.283 * p.fuse / V.bombs.fuse); ctx.stroke();
        }
        function parcel(p) {
          const air = p.state === 'fly' || p.state === 'held' || p.state === 'in', floor = p.state === 'floor' && !p.bomb;
          if (floor && p.t > V.floorSeconds - 1.5 && Math.sin(time * 22) > 0.3) return;
          ctx.save(); ctx.translate(p.x + (air ? 6 : 2), p.y + (air ? 11 : 4)); ctx.rotate(p.rot || 0); ctx.scale(p.sc, p.sc); ctx.fillStyle = 'rgba(0,0,0,.3)'; box(ctx, -HW, -HH, HW * 2, HH * 2, 5); ctx.restore();
          if (p.bomb) return ringing(p);
          const sc = p.sc; if (air) p.sc *= 1.1; drawBox(ctx, p, time); p.sc = sc;
          if (floor) {
            // the landing split the tape: anyone can see in, and the clock on it is running
            if (!p.serial) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot || 0); ctx.fillStyle = XBG; box(ctx, -HW + 2, -HH + 2, HW * 2 - 4, HH * 2 - 4, 3); ctx.restore(); drawInside(ctx, p); }
            ctx.lineWidth = 3; ctx.strokeStyle = p.t > V.floorSeconds * 0.6 ? COL.reject : CREAM; ctx.beginPath(); ctx.arc(p.x, p.y, 37, -Math.PI / 2, -Math.PI / 2 + 6.283 * (1 - p.t / V.floorSeconds)); ctx.stroke();
            if (p.gold) { ctx.fillStyle = COL.escalate; star(ctx, p.x + 20, p.y - 16, 8); }
          }
        }
        function scanner(s) {
          const c = s.sc, x0 = c.x - c.w / 2, y0 = c.y - c.h / 2, hy = c.y + s.dir * (c.h / 2 + 15); if (s.shut) return;
          ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, c.w, c.h); ctx.clip(); ctx.fillStyle = 'rgba(5,42,54,.94)'; ctx.fillRect(x0, y0, c.w, c.h);
          S.parcels.forEach(p => { if (p.state !== 'belt' && p.state !== 'held') return; if (p.bomb) ringing(p); else if (Math.abs(p.x - c.x) < c.w / 2 + HW + 4) { drawInside(ctx, p); if (p.gold) { ctx.fillStyle = COL.escalate; star(ctx, p.x + 20, p.y - 16, 7); } } });
          ctx.fillStyle = 'rgba(159,243,255,.22)'; ctx.fillRect(x0, y0 + (time * 60) % c.h, c.w, 3); ctx.restore();
          ctx.strokeStyle = col[s.i]; ctx.lineWidth = 6; ctx.strokeRect(x0, y0, c.w, c.h); ctx.strokeStyle = XRAY; ctx.lineWidth = 2; ctx.strokeRect(x0, y0, c.w, c.h);
          ctx.fillStyle = col[s.i]; ctx.fillRect(c.x - 2, Math.min(hy, c.y + s.dir * c.h / 2), 4, 15); D.rr(ctx, c.x - 22, hy - 8, 44, 16, 8, col[s.i], XRAY);
        }
        function clerk() {
          // the rival leans about behind the counter; the hand is where the next parcel goes missing
          const h = you.hand, x = lerp(180, h.x, 0.35), y = 98; if (you.shut) return;
          ctx.strokeStyle = foe.shirt; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + (h.x - x) * 0.2 + 16, (y + h.y) / 2, h.x, h.y); ctx.stroke();
          ctx.save(); ctx.translate(x, y); ctx.scale(1.7, 1.7); D.person(ctx, 0, 0, foe.shirt, null); if (lvl === 2) { ctx.fillStyle = '#1d1410'; dot(ctx, 0, -17, 3.5); } if (lvl === 1) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(-2.5, -8, 2, 0, 7); ctx.moveTo(4.5, -8); ctx.arc(2.5, -8, 2, 0, 7); ctx.stroke(); } if (bubble && VSAY.chai.includes(bubble.s)) { ctx.fillStyle = '#fff'; ctx.fillRect(8, -4, 5, 6); } ctx.restore();
          ctx.fillStyle = '#c98a5a'; ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(h.x, h.y, you.job && you.job.kind === 'hold' ? 8 : 10, 0, 7); ctx.fill(); ctx.stroke();
        }
        function intro() {
          ctx.fillStyle = 'rgba(2,14,20,.8)'; ctx.fillRect(0, 0, W, H);
          const half = () => {
            D.rr(ctx, 22, 318, 316, duel ? 264 : 262, 14, INK, COL.escalate);
            [['ok', 'approve'], ['worn', 'reject'], ['wrong', 'escalate'], ['serial', 'escalate']].forEach(([k, v], i) => {
              const x = 66 + i * 76, p = { id: 1, item: ['phone', 'shoe', 'laptop', 'watch'][i], inside: k === 'worn' || k === 'wrong' ? k : 'ok', thing: 'brick', serial: k === 'serial', x, y: 356, rot: 0, sc: 1 };
              if (k === 'serial') drawBox(ctx, p, time); else { D.rr(ctx, x - 29, 332, 58, 48, 4, XBG, XRAY); drawInside(ctx, p); }
              D.rr(ctx, x - 22, 396, 44, 34, 8, COL[v]); const a = v === 'approve' ? 0 : v === 'reject' ? Math.PI : Math.PI / 2; arrow(ctx, x - Math.cos(a) * 11, 413 - Math.sin(a) * 11, x + Math.cos(a) * 12, 413 + Math.sin(a) * 12, INK, 4);
            });
            const b = { x: 70, y: 474, rot: 0, sc: 0.8, fuse: 5 + Math.sin(time) * 3, bomb: true }; ringing(b); arrow(ctx, 116, 496, 116, 450, COL.reject, 5);
            D.text(ctx, 'Ringing box? Flick it across', 134, 464, 13, CREAM, 'left', 700); D.text(ctx, 'before it goes off on your side.', 134, 481, 13, CREAM, 'left', 700);
            D.text(ctx, duel ? (turned ? 'Your chutes, your points. Two thumbs allowed.' : 'Let go when the arrow meets the chute') : keyboard ? 'Hold A D S W, let go when the arrow meets the chute' : 'Your chutes, your points. Drag below the belt to scan.', W / 2, 526, 12.5, CREAM, 'center', 700);
            D.text(ctx, keyboard ? (friend ? 'Friend\u2019s score: ' + num(friend.score) + '. Any key' : 'Press any key') : duel ? 'Tap to start' : friend ? 'Friend\u2019s score: ' + num(friend.score) + '. Tap to start' : 'Tap to start', W / 2, 554, 18, COL.escalate, 'center', 800);
          };
          half(); if (duel && !turned) {
            [[0, 'WASD', 'F'], [1, 'Arrow keys', 'Enter']].forEach(([i, move, grab]) => {
              const y = 100 + (1 - i) * 96; D.rr(ctx, 40, y - 38, 280, 80, 12, INK, col[i]); D.text(ctx, names[i] + (i ? ' \u00b7 top counter' : ' \u00b7 bottom counter'), W / 2, y - 20, 16, col[i], 'center', 800);
              D.text(ctx, move + ' slide the scanner', W / 2, y + 3, 13, CREAM, 'center', 700); D.text(ctx, 'Hold ' + grab + ' + a direction, let go to throw', W / 2, y + 22, 13, CREAM, 'center', 700);
            });
          } else if (duel) { ctx.save(); ctx.translate(W, H); ctx.rotate(Math.PI); half(); ctx.restore(); }
          else { ctx.save(); ctx.translate(W / 2, 170); ctx.scale(4, 4); D.person(ctx, 0, 0, foe.shirt, null); ctx.restore(); D.text(ctx, foe.name, W / 2, 238, 26, COL.escalate, 'center', 800); ctx.font = '700 13px "Baloo 2", system-ui, sans-serif'; wrap(ctx, foe.habit, 280).forEach((r, i) => D.text(ctx, r, W / 2, 264 + i * 17, 13, CREAM, 'center', 700)); if (V.bots[lvl].form) D.text(ctx, 'Today: ' + (you.form < 0.93 ? 'three coffees down' : you.form > 1.07 ? 'half asleep' : 'the usual'), W / 2, 302, 13, COL.escalate, 'center', 800); }
        }
        function draw() {
          ctx.save(); if (shake > 0) ctx.translate((Math.random() - 0.5) * 26 * shake, (Math.random() - 0.5) * 26 * shake);
          ctx.fillStyle = INK; ctx.fillRect(-10, -10, W + 20, H + 20); ctx.fillStyle = '#12505f'; ctx.fillRect(WL, VT, WR - WL, VB - VT);
          S.sides.forEach(counter); belt(); if (!duel) S.parcels.forEach(p => { if (p.state === 'floor' && p.y < MID) parcel(p); });
          ctx.save(); ctx.beginPath(); ctx.rect(WL, 0, WR - WL, H); ctx.clip();
          S.parcels.forEach(p => { if (p.state === 'belt' || p.state === 'fall' || (p.state === 'floor' && (duel || p.y >= MID))) parcel(p); }); S.sides.forEach(scanner); ctx.restore();
          if (!duel) clerk();
          S.parcels.forEach(p => { if (p.state === 'held' || p.state === 'fly' || p.state === 'in') parcel(p); });
          S.sides.forEach(s => {
            if (s.shut) {
              const y0 = s.i ? VT : MID + VBH, h = VB - MID - VBH, g = h * KV.clamp(Math.min((V.rating.shutSeconds - s.shut) / 0.35, s.shut / 0.35), 0, 1), y = s.i ? y0 : y0 + h - g; ctx.fillStyle = '#7d8794'; ctx.fillRect(WL, y, WR - WL, g); ctx.strokeStyle = '#59626e'; ctx.lineWidth = 2; ctx.beginPath(); for (let k = 8; k < g; k += 14) { ctx.moveTo(WL, y + k); ctx.lineTo(WR, y + k); } ctx.stroke();
              if (g > h * 0.9) { ctx.save(); ctx.translate(W / 2, y + g / 2); if (s.i && turned) ctx.rotate(Math.PI); D.rr(ctx, -84, -20, 168, 40, 10, INK); D.text(ctx, 'Counter band ' + Math.ceil(s.shut), 0, 1, 18, COL.reject, 'center', 800); ctx.restore(); }
            }
            if (s.aim) { if (s.aim.to) drawAim(ctx, s.aim.p, s.aim.base + needle(F.key, s.aim), s.aim.to === 'front' ? col[1 - s.i] : COL[s.aim.to === 'back' ? 'escalate' : (s.aim.to === 'left') === !s.i ? 'reject' : 'approve']); }
            else if (usedKeys && human(s)) { const p = S.choice(s); if (p) { ctx.strokeStyle = CREAM; ctx.lineWidth = 3; ctx.setLineDash([7, 5]); ctx.strokeRect(p.x - HW - 5, p.y - HH - 5, HW * 2 + 10, HH * 2 + 10); ctx.setLineDash([]); } }
            strip(s);
          });
          for (const q of parts) { ctx.globalAlpha = 1 - q.t / q.life; ctx.fillStyle = q.col; ctx.fillRect(q.x - q.s / 2, q.y - q.s / 2, q.s, q.s); } ctx.globalAlpha = 1;
          for (const f of floats) { ctx.save(); ctx.translate(f.x, f.y); if (f.up) ctx.rotate(Math.PI); ctx.globalAlpha = f.t > 0.8 ? Math.max(0, (1.1 - f.t) / 0.3) : 1; ctx.font = '800 ' + (f.big ? 22 : 14) + 'px "Baloo 2", system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.strokeText(f.text, 0, 0); ctx.fillStyle = f.c; ctx.fillText(f.text, 0, 0); ctx.restore(); }
          if (bubble && !you.shut) { ctx.font = '800 13px "Baloo 2", system-ui, sans-serif'; const w = ctx.measureText(bubble.s).width + 18, x = KV.clamp(lerp(180, you.hand.x, 0.35) + 24, WL + 4, WR - w - 4); D.rr(ctx, x, 46, w, 24, 8, CREAM); D.text(ctx, bubble.s, x + 9, 59, 13, INK, 'left', 800); }
          if (toast) { D.banner(ctx, toast.s, W, MID, INK, COL.escalate); }
          if (S.over) D.banner(ctx, 'Shift over!', W, MID, INK, COL.escalate);
          if (card > 0) intro();
          ctx.restore();
        }
        function hud() {
          const left = Math.ceil(S.left), clock = ['Time', left + ' s', left <= V.sale.seconds];
          if (duel) return api.hud([['P1 bottom', num(me.score)], clock, ['P2 top', num(you.score)]]);
          api.hud([['You', num(me.score)], clock, friend ? ['Friend', num(friend.score), me.score < friend.score] : [foe.tag, num(you.score), you.score > me.score]]);
        }
        function tick(dt) {
          if (done) return; time += dt;
          if (card > 0) { card -= dt; cardAge += dt; if (card <= 0) start(); }
          else {
            for (const q of parts) { q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vx *= 0.94; q.vy *= 0.94; } parts = parts.filter(q => q.t < q.life);
            for (const f of floats) { f.t += dt; f.y += (f.up ? 34 : -34) * dt; } floats = floats.filter(f => f.t < 1.1);
            flash.forEach((v, m) => flash.set(m, Math.max(0, v - dt))); if (shake > 0) shake -= dt; if (bubble && (bubble.t -= dt) <= 0) bubble = null; if (toast && (toast.t -= dt) <= 0) toast = null;
            holdKeys(); for (acc += dt; acc >= V.step && !S.over; acc -= V.step) S.step(V.step);
            S.ev.splice(0).forEach(react); if (S.over && (endT += dt) > 1.1) { hud(); return finish(); }
          }
          draw(); hud();
        }
        function finish() {
          done = true; peek = null; const a = me.score, b = you.score, tie = a === b, won = a > b;
          const stats = [[names[0], num(a) + ' points'], [names[1], num(b) + ' points'], ['Right chute', me.right + ' - ' + you.right], ['Sabotage', me.sabotage + ' - ' + you.sabotage], ['Boxes that went off', me.booms + ' - ' + you.booms]];
          retry = { mode: 'versus', q: duel ? { duel: true } : { lvl } };
          if (duel) return api.end({ versus: true, won: true, score: Math.max(a, b), display: num(a) + ' - ' + num(b), title: tie ? 'Barabari ka Kalesh' : names[won ? 0 : 1] + ' wins', sub: 'Versus \u00b7 two players', blurb: tie ? 'Same points. The parcels won.' : 'The loser takes all the ringing calls tomorrow.', stats, nextLabel: 'Rematch' });
          save.vs[won ? 'won' : 'lost'][lvl]++; persist();
          const res = { versus: true, won: friend ? a > friend.score : won, score: a, display: num(a), sub: 'Versus \u00b7 ' + foe.name, stats, nextLabel: 'Rematch', challenge: { seed, score: a } };
          if (friend) {
            const d = a - friend.score; retry = { mode: 'versus', q: { seed, ch: friend } };
            Object.assign(res, { title: d > 0 ? 'You beat your friend' : d ? 'Your friend wins' : 'Dead level with your friend', nextLabel: 'Play this match again', blurb: 'You ' + num(a) + ', friend ' + num(friend.score) + '. ' + (d > 0 ? 'Send it back and wait for the excuses.' : d ? num(-d) + ' short. Same parcels, same rival, no excuses.' : 'Share the samosa.'), note: won ? 'You also beat ' + foe.name + '.' : foe.name + ' scored ' + num(b) + '.' });
          } else Object.assign(res, tie ? { title: 'Barabari ka Kalesh', blurb: 'Same points. The parcels won.' } : won ? { title: 'Counter Ka Don', blurb: foe.name + ' is filling a complaint form about you. In triplicate.' } : { title: 'Parcel Aapke, Points Unke', blurb: foe.name + ' has already told the whole floor.' });
          if (!friend) res.note = me.booms > you.booms ? 'A ringing box is safest on the other counter. Flick it straight across.' : me.sabotage ? 'Junk you put down the rival\u2019s chutes: ' + me.sabotage + '.' : 'A hard flick reaches the rival\u2019s chutes. A brick down their green one costs them, not you.';
          api.end(res);
        }
        peek = () => ({ mode: 'versus', duel, card: card > 0, seed, lvl, left: S.left, over: S.over, speed: S.speed, gain: F.gain, vm: VM, lanes: VL, sides: S.sides.map(s => ({ score: s.score, stars: s.stars, shut: s.shut, x: s.sc.x, focus: s.focus, right: s.right, wrong: s.wrong, booms: s.booms, sabotage: s.sabotage, aim: s.aim && { off: needle(F.key, s.aim), to: s.aim.to } })), parcels: S.parcels.map(p => ({ id: p.id, x: p.x, y: p.y, state: p.state, lane: p.lane, verdict: p.verdict, bomb: !!p.bomb, fuse: p.fuse, gold: p.gold, serial: p.serial, look: p.look.slice(), t: p.t })) });
        run = { tick, key };
      }

      // ---------- one shift on the belt ----------
      function startRun(mode, level) {
        const L = mode === 'day' ? C.levels[level] : C[mode], F = C.flick;
        const rnd = mode === 'daily' ? seeded('returns belt ' + today()) : Math.random;
        const pick = a => a[Math.floor(rnd() * a.length)];
        const firstEver = mode === 'day' && level === 0 && !save.played;
        const total = mode === 'endless' ? Infinity : L.parcels;
        const targets = mode === 'day' ? targetsFor(level) : L.tiers;
        const heal = owns('flask') ? C.upgrades.flask.heal : C.rating.streakHeal;
        const fragMax = C.fragile.maxSpeed * (owns('thumb') ? C.upgrades.thumb.tough : 1);
        const BR = owns('brake') ? C.upgrades.brake : null, MG = owns('magnet') ? C.upgrades.magnet : null;
        const PEDAL = { x: WR - 34, y: WB - 34, r: 24 };

        root.innerHTML = ''; root.className = 'returns-root returns-play';
        const cv = KV.makeCanvas(root, W, H), ctx = cv.ctx, el = cv.canvas;
        el.setAttribute('role', 'img'); el.setAttribute('aria-label', 'Returns belt. Slide the scanner over parcels and flick them into the red, amber or green chute.');

        const belts = (L.belts === 2 ? [{ y: 296, dir: 1 }, { y: 432, dir: -1 }] : [{ y: 372, dir: 1 }])
          .map(b => Object.assign(b, { off: 0, last: null, in: b.dir > 0 ? WL - HW + 4 : WR + HW - 4, end: b.dir > 0 ? WR - 24 : WL + 24 }));
        // one scanner window; with two belts it is tall enough to cover both
        const sc = { x: firstEver ? 264 : 180, tx: firstEver ? 264 : 180, y: (belts[0].y + belts[belts.length - 1].y) / 2, w: owns('lens') ? C.upgrades.lens.w : C.scanner.w, h: C.scanner.h + belts[belts.length - 1].y - belts[0].y };
        const pulse = { reject: 0, escalate: 0, approve: 0 }, flash = { reject: 0, escalate: 0, approve: 0 };
        let parcels = [], parts = [], floats = [], uid = 0, time = 0;
        let score = 0, streak = 0, bestStreak = 0, stars = C.rating.start, strikes = 99, closing = false, closeT = 0, endT = 0;
        let dealt = 0, processed = 0, correct = 0, wrong = 0, lost = 0, bricks = 0, audits = 0, banks = 0, tawa = false, bestCatch = null;
        let forgive = owns('dial') ? C.upgrades.dial.forgive : 0, lastItem = null;
        let spawnT = 0.5, burst = 0, warn = 0, avAt = L.avalanche ? L.avalanche.every : Infinity, jam = null, surge = 0, jolt = 0;
        let nextJam = L.jam ? L.jam.every[0] - 2 : Infinity;
        let brakeT = 0, brakeCd = 0, shake = 0, drag = null, lastKeyDir = '', usedKeys = false, aim = null;
        const cardKind = mode === 'day' ? L.fresh : null;
        let cardT = cardKind ? 3.6 : 1.5, cardAge = 0, reveal = null, line = null, dark = null;

        function feats() {
          if (mode !== 'endless') return L;
          const st = Math.min(4, Math.floor(dealt / L.stageEvery));
          return { kinds: C.levels[st].kinds, fragile: st >= 3 ? L.fragile : 0, foil: dealt >= L.foilFrom ? L.foil : 0, tricky: dealt >= L.foilFrom ? L.tricky : 0, gold: L.gold, stack: dealt >= L.stackFrom ? L.stack : 0 };
        }
        const prog = () => mode === 'endless' ? Math.min(1, dealt / L.rampParcels) : Math.min(1, dealt / total);
        const baseSpeed = () => lerp(L.speed[0], L.speed[1], prog());
        const coachHold = () => parcels.some(p => p.coach && p.state === 'belt' && p.x >= 172);
        const beltSpeed = () => jam || coachHold() ? 0 : baseSpeed() * (brakeT > 0 ? BR.slow : 1) * (surge > 0 ? C.jam.surge : 1);

        function gen() {
          const f = feats(), i = dealt, red = f.kinds.filter(k => k === 'worn' || k === 'late' || k === 'pieces'), amb = f.kinds.filter(k => k === 'wrong' || k === 'serial');
          let kind = null, mustFragile = false, mustGold = false;
          // the day's new thing arrives first, right after its picture card
          if (firstEver) kind = i === 0 ? 'ok' : i === 1 ? 'worn' : null;
          else if (mode === 'day' && level > 0 && i === 0 && f.kinds.includes(L.fresh)) kind = L.fresh;
          else if (mode === 'day' && i === 0 && L.fresh === 'fragile') { kind = 'ok'; mustFragile = true; }
          else if (mode === 'day' && i === 1 && L.fresh === 'belts') mustGold = true;
          if (!kind) {
            const opts = ['approve'].concat(red.length ? ['reject'] : [], amb.length ? ['escalate'] : []);
            let roll = rnd() * opts.reduce((s, v) => s + C.mix[v], 0), v = opts[0];
            for (const o of opts) { if ((roll -= C.mix[o]) <= 0) { v = o; break; } }
            kind = v === 'approve' ? 'ok' : pick(v === 'reject' ? red : amb);
          }
          let it = pick(ITEMS); if (it.id === lastItem) it = ITEMS[(ITEMS.indexOf(it) + 1) % ITEMS.length];
          if (firstEver && i < 2) it = ITEMS[i];
          lastItem = it.id;
          const hard = !!f.tricky && rnd() < f.tricky, foil = kind !== 'serial' && kind !== 'late' && i > 0 && !!f.foil && rnd() < f.foil;
          const serial = kind === 'serial', fragile = !serial && (mustFragile || rnd() < (f.fragile || 0)), gold = !serial && !fragile && (mustGold || rnd() < (f.gold || 0));
          return {
            item: it.id, kind, foil, tricky: hard && (kind === 'worn' || (kind === 'wrong' && !!ALIKE[it.id])),
            inside: kind === 'worn' && hard ? 'faint' : kind === 'worn' || kind === 'pieces' || kind === 'wrong' ? kind : 'ok', thing: kind === 'wrong' ? (hard && ALIKE[it.id]) || pick(it.wrong) : null,
            late: kind === 'late', serial, cal: f.kinds.includes('late'), fragile, gold, verdict: kind === 'ok' ? 'approve' : kind === 'wrong' || serial ? 'escalate' : 'reject'
          };
        }
        function makeParcel(bi) {
          const coach = firstEver && dealt < 2 ? 'scan' : null, p = gen(); dealt++;
          return Object.assign(p, { id: ++uid, belt: bi, x: belts[bi].in, y: belts[bi].y, vx: 0, vy: 0, vr: 0, rot: 0, sc: 1, state: 'belt', t: 0, on: null, cover: null, scanT: 0, scanned: false, bounces: 0, rim: false, early: 1, coach });
        }
        function spawn(stacked) {
          const free = belts.map((b, i) => i).filter(i => { const q = belts[i].last; return !q || q.state !== 'belt' || Math.abs(q.x - belts[i].in) >= C.minSpacing; });
          if (!free.length) return false;
          const bi = free.length > 1 ? free[Math.floor(rnd() * free.length)] : free[0], p = makeParcel(bi);
          parcels.push(p); belts[bi].last = p;
          if (stacked && dealt < total && !firstEver) { const q = makeParcel(bi); q.on = p; p.cover = q; q.rot = 0.12; parcels.push(q); }
          return true;
        }

        // ---------- feedback ----------
        function say(text, good) { line = { text, good, t: 3.2 }; }
        function float(x, y, text, col, big) { floats.push({ x: KV.clamp(x, 50, W - 50), y: KV.clamp(y, 70, WB - 20), text, col, big, t: 0 }); }
        function burstAt(x, y, col, n, sp) {
          if (REDUCED) n = Math.ceil(n / 3);
          for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = (sp || 120) * (0.3 + Math.random()); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: 0.35 + Math.random() * 0.4, col, s: 2 + Math.random() * 3 }); }
        }
        const inward = (v, d) => { const m = MOUTH[v]; return m.side === 'L' ? [m.x + d, m.y] : m.side === 'R' ? [m.x - d, m.y] : [m.x, m.y + d]; };

        // chute is where it went, or null when it fell off the belt, shattered or was left on the floor
        function resolve(p, chute, how) {
          if (p.state === 'gone') return;
          p.state = 'gone'; processed++;
          if (p.cover) { p.cover.on = null; p.cover = null; }
          const ok = chute === p.verdict, at = chute ? inward(chute, 34) : [KV.clamp(p.x, WL + 30, WR - 30), KV.clamp(p.y, WT + 30, WB - 30)];
          if (ok) {
            streak++; bestStreak = Math.max(bestStreak, streak); correct++;
            let pts = C.score.correct + Math.round(C.score.speedBonus * p.early) + Math.min(streak - 1, C.score.streakCap) * C.score.streakStep, tag = '';
            if (p.bounces) { pts += C.score.bank; banks++; tag = 'Bank shot'; }
            else if (!p.rim) { pts += C.score.swish; tag = streak > 2 ? 'Swish' : ''; }
            if (p.gold) { pts *= C.audit.mult; audits++; tag = 'Audit \u00d7' + C.audit.mult; }
            score += pts;
            if (p.kind !== 'ok') bestCatch = p;
            if (p.kind === 'wrong') bricks++;
            if (p.kind === 'worn' && p.item === 'tawa') tawa = true;
            const chime = streak % C.streakChime === 0;
            if (chime) { stars = Math.min(C.rating.start, stars + heal); strikes = Math.ceil((stars - C.rating.min) / C.rating.drop); }
            float(at[0], at[1], '+' + pts, COL[chute], true); if (tag) float(at[0], at[1] + 20, tag, CREAM);
            if (streak > 1 && chime) float(W / 2, 250, 'Streak ' + streak, COL.escalate, true);
            burstAt(at[0], at[1], COL[chute], p.gold ? 26 : 14, 170); flash[chute] = 0.35;
            say(tag === 'Bank shot' ? KV.pick(SAYS.bank) : p.kind === 'wrong' ? SAYS.thing[p.thing] : p.kind === 'worn' ? (SAYS.worn[p.item] || SAYS.worn.any) : SAYS[p.kind] ? KV.pick(SAYS[p.kind]) : KV.pick(PRAISE), true);
            KV.sfx(p.gold || chime ? 'coin' : 'good');
          } else {
            streak = 0; if (chute) wrong++; else lost++;
            const review = chute === 'approve' && p.kind === 'wrong' ? 'The ' + p.thing + ' got store credit. It is shopping the sale right now.' : chute ? KV.pick(REVIEWS[p.verdict][chute]) : KV.pick(how === 'broke' ? SAYS.broke : SAYS.fell);
            let delta = 0;
            if (forgive > 0) { forgive--; say(review + ' Senior covered for you.', false); float(at[0], at[1], 'Senior covered', CREAM); }
            else {
              delta = chute ? C.score.wrong : C.score.lost;
              stars = Math.max(C.rating.min, stars - (p.gold ? C.audit.drop : C.rating.drop));
              strikes = Math.ceil((stars - C.rating.min) / C.rating.drop);
              if (strikes <= 0) { closing = true; closeT = 0; drag = null; }
              say(review, false); float(at[0], at[1], String(delta), COL.reject, true);
            }
            score = Math.max(0, score + delta);
            pulse[p.verdict] = 1.6; reveal = { p: Object.assign({}, p, { x: 0, y: 0, rot: 0, sc: 1, cover: null }), t: 1.8 };
            burstAt(at[0], at[1], how === 'broke' ? '#cfeaf5' : '#3a2a1a', how === 'broke' ? 22 : 10, 150);
            if (chute) flash[chute] = -0.4;
            shake = REDUCED ? 0 : 0.3; KV.sfx('bad');
          }
        }

        // ---------- flicking ----------
        function land(p) {
          const bi = belts.findIndex(b => Math.abs(p.y - b.y) < BH && p.x > WL && p.x < WR);
          p.vx = p.vy = 0; p.t = 0;
          if (bi >= 0) { p.state = 'belt'; p.belt = bi; } else p.state = 'floor';
        }
        function grab(p) {
          if (p.on) { p.on.cover = null; p.on = null; }
          const b = belts[p.belt];
          p.early = p.state === 'belt' ? KV.clamp(1 - Math.abs(p.x - b.in) / Math.abs(b.end - b.in), 0, 1) : p.early * 0.5;
          p.coach = null; p.state = 'held'; p.ox = p.x; p.oy = p.y; p.t = 0;
        }
        // aimed = a keyboard throw: its speed is already set and the needle gave the angle
        function launch(p, vx, vy, aimed) {
          let sp = Math.hypot(vx, vy) || 1; const want = aimed ? sp : KV.clamp(sp * F.gain, F.min, F.max);
          sp = want;
          // a throw that is nearly at a chute gets bent toward it
          let best = 0, bd = F.assistDeg * Math.PI / 180; const a = Math.atan2(vy, vx);
          VERDICTS.forEach(v => { const t = inward(v, 4), d = turn(Math.atan2(t[1] - p.y, t[0] - p.x) - a); if (Math.abs(d) < bd) { bd = Math.abs(d); best = d; } });
          const na = a + best * (aimed ? F.key.pull : F.assistPull); vx = Math.cos(na) * sp; vy = Math.sin(na) * sp;
          p.state = 'fly'; p.t = 0; p.vx = vx; p.vy = vy; p.vr = (Math.random() - 0.5) * 7; p.bounces = 0; p.rim = false;
          p.crack = p.fragile && sp > fragMax ? 0.14 : null;
          KV.sfx('tap');
        }
        function shatter(p) { burstAt(p.x, p.y, '#ffffff', 16, 200); resolve(p, null, 'broke'); }
        function bounce(p, nx, ny) {
          const sp = Math.hypot(p.vx, p.vy), d = p.vx * nx + p.vy * ny;
          if (d >= 0) return;
          p.vx -= (1 + F.bounce) * d * nx; p.vy -= (1 + F.bounce) * d * ny; p.vr = -p.vr * 0.7; p.bounces++;
          burstAt(p.x - nx * PR, p.y - ny * PR, CREAM, 4, 70); KV.sfx('tick');
          if (p.fragile && sp > fragMax * 0.8) shatter(p);
        }
        function fly(p, dt) {
          if (p.crack != null && (p.crack -= dt) <= 0) return shatter(p);
          if (MG) {
            let bm = null, bd = MG.radius;
            VERDICTS.forEach(v => { const t = inward(v, 0), d = Math.hypot(t[0] - p.x, t[1] - p.y); if (d < bd) { bd = d; bm = t; } });
            if (bm && bd > 1) { p.vx += (bm[0] - p.x) / bd * MG.pull * dt; p.vy += (bm[1] - p.y) / bd * MG.pull * dt; }
          }
          const sp = Math.hypot(p.vx, p.vy);
          const ns = Math.max(0, sp * Math.exp(-F.drag * dt) - F.slide * dt);
          if (sp > 0) { p.vx *= ns / sp; p.vy *= ns / sp; }
          p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt; p.vr *= Math.exp(-1.5 * dt);
          for (const [px, py] of POSTS) {
            const dx = p.x - px, dy = p.y - py, d = Math.hypot(dx, dy), min = PR + C.chute.rim;
            if (d < min && d > 0) {
              p.x = px + dx / d * min; p.y = py + dy / d * min;
              if (p.vx * dx + p.vy * dy < 0) { bounce(p, dx / d, dy / d); if (p.state !== 'fly') return; if (!p.rim) { p.rim = true; float(px, py, 'Rim!', CREAM); } }
            }
          }
          for (const v of VERDICTS) {
            const m = MOUTH[v], along = m.side === 'T' ? p.x : p.y, depth = m.side === 'L' ? p.x - WL : m.side === 'R' ? WR - p.x : p.y - WT;
            if (along > m.a + 2 && along < m.b - 2 && depth < 8) { p.state = 'in'; p.t = 0; p.chute = v; return; }
          }
          const inGap = (v, q) => q > MOUTH[v].a && q < MOUTH[v].b;
          if (p.x < WL + PR && !inGap('reject', p.y)) { p.x = WL + PR; bounce(p, 1, 0); }
          else if (p.x > WR - PR && !inGap('approve', p.y)) { p.x = WR - PR; bounce(p, -1, 0); }
          if (p.state !== 'fly') return;
          if (p.y < WT + PR && !inGap('escalate', p.x)) { p.y = WT + PR; bounce(p, 0, 1); }
          else if (p.y > WB - PR) { p.y = WB - PR; bounce(p, 0, -1); }
          if (p.state === 'fly' && Math.hypot(p.vx, p.vy) < F.rest) land(p);
        }
        // hold a flick key: the parcel is picked up and a needle swings across the chute; let go to throw where it points
        function keyAim(k) {
          if (aim) return;
          // the parcel under the window; with two belts, the one nearer its drop
          let best = null, bd = 1e9;
          parcels.forEach(p => {
            if ((p.state !== 'belt' && p.state !== 'floor') || p.cover || Math.abs(p.y - sc.y) > sc.h / 2 + 10 || Math.abs(p.x - sc.x) > sc.w / 2 + 18) return;
            const d = belts.length > 1 && p.state === 'belt' ? (belts[p.belt].end - p.x) * belts[p.belt].dir : Math.abs(p.x - sc.x); if (d < bd) { bd = d; best = p; }
          });
          if (!best) parcels.forEach(p => { if (p.state === 'floor') best = p; });   // nothing under the window: pick up one lying on the floor
          if (!best) return KV.sfx('tick');
          grab(best); KV.sfx('tick');
          const t = inward(KEYS[k], 4);
          aim = { k, p: best, v: KEYS[k], base: Math.atan2(t[1] - best.y, t[0] - best.x), t: 0, sign: Math.random() < 0.5 ? -1 : 1 };
        }
        function keyAiming(dt) {
          const p = aim.p; if (p.state !== 'held') { aim = null; return; }
          aim.t += dt; const held = keys.down.has(aim.k);
          if (held && aim.t < F.key.maxHold) return;
          const g = aim.base + needle(F.key, aim), sp = p.fragile ? Math.min(F.keySpeed, fragMax * 0.97) : F.keySpeed, tap = held || aim.t < F.key.tap; aim = null;
          if (tap) land(p); else launch(p, Math.cos(g) * sp, Math.sin(g) * sp, true);
        }
        function shakeOnce() {
          if (!jam) return;
          jam.need--; jolt = 0.16; KV.sfx('tick'); burstAt(W / 2 + (Math.random() - 0.5) * 120, belts[0].y + BH, COL.escalate, 5, 110);
          if (jam.need <= 0) { surge = Math.min(C.jam.surgeMax, jam.t * C.jam.surgeShare); jam = null; KV.sfx('good'); say('Chal pada. Ab backlog sambhalo.', true); }
        }
        function hitBrake() {
          if (!BR || brakeCd > 0 || closing) return;
          brakeT = BR.seconds; brakeCd = BR.cooldown; KV.sfx('coin'); float(PEDAL.x - 30, PEDAL.y - 34, 'Brake', CREAM);
        }

        // ---------- pointer: press a parcel to hold it and swipe to flick; press anywhere else to slide the scanner ----------
        function aimScanner(pt) {
          sc.tx = KV.clamp(pt.x, WL + sc.w / 2 + 2, WR - sc.w / 2 - 2);
        }
        function down(e) {
          if (done || drag) return;
          e.preventDefault(); usedKeys = false;
          if (cardT > 0) { if (cardAge > 0.5) cardT = 0; return; }
          if (closing) return;
          const pt = cv.toLocal(e);
          try { el.setPointerCapture(e.pointerId); } catch (err) { /* pointer already gone */ }
          if (BR && Math.hypot(pt.x - PEDAL.x, pt.y - PEDAL.y) < PEDAL.r + 6) return hitBrake();
          let best = null, bd = 1e9;
          parcels.forEach(p => {
            if ((p.state !== 'belt' && p.state !== 'floor') || p.cover) return;
            const dx = Math.abs(pt.x - p.x), dy = Math.abs(pt.y - p.y);
            if (dx < HW + 10 && dy < HH + 12 && dx + dy < bd) { bd = dx + dy; best = p; }
          });
          if (best) { grab(best); drag = { id: e.pointerId, p: best, sx: pt.x, sy: pt.y, s: [{ t: e.timeStamp, x: pt.x, y: pt.y }] }; KV.sfx('tick'); }
          else { drag = { id: e.pointerId, px: pt.x, dir: 0, run: 0 }; aimScanner(pt); }
        }
        function move(e) {
          if (!drag || e.pointerId !== drag.id) return;
          const pt = cv.toLocal(e);
          if (drag.p) {
            const p = drag.p; if (p.state !== 'held') { drag = null; return; }
            const dx = pt.x - drag.sx, dy = pt.y - drag.sy, len = Math.hypot(dx, dy) || 1, r = len <= F.reach ? len : Math.min(F.reach * 1.8, F.reach + (len - F.reach) * 0.25);
            p.x = p.ox + dx / len * r; p.y = p.oy + dy / len * r;
            drag.s.push({ t: e.timeStamp, x: pt.x, y: pt.y });
            while (drag.s.length > 2 && e.timeStamp - drag.s[0].t > 110) drag.s.shift();
          } else {
            const dx = pt.x - drag.px, dir = Math.sign(dx);
            if (dir && dir !== drag.dir) { if (drag.run >= 12) shakeOnce(); drag.dir = dir; drag.run = 0; }
            drag.run += Math.abs(dx); drag.px = pt.x; aimScanner(pt);
          }
        }
        function up(e) {
          if (!drag || e.pointerId !== drag.id) return;
          const d = drag; drag = null;
          if (!d.p || d.p.state !== 'held') return;
          const s = d.s, a = s[0], b = s[s.length - 1], span = (b.t - a.t) / 1000;
          const stale = e.timeStamp - b.t > 90 || span < 0.012 || e.type !== 'pointerup';
          const vx = stale ? 0 : (b.x - a.x) / span, vy = stale ? 0 : (b.y - a.y) / span;
          if (Math.hypot(vx, vy) < F.drop) land(d.p); else launch(d.p, vx, vy, false);
        }
        el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);

        function key(k) {
          if (done) return;
          usedKeys = true;
          if (cardT > 0) { if (cardAge > 0.5 && (k === 'enter' || k === ' ' || KEYS[k])) cardT = 0; return; }
          if (closing) return;
          if (k === 'arrowleft' || k === 'arrowright') { if (jam && k !== lastKeyDir) shakeOnce(); lastKeyDir = k; }
          else if (k === ' ' || k === 'b') hitBrake();
          else if (KEYS[k]) keyAim(k);
        }

        // ---------- simulation ----------
        function update(dt) {
          time += dt;
          if (cardT > 0) { cardT -= dt; cardAge += dt; return; }
          fx(dt);
          if (closing) { if ((closeT += dt) > 1.4) finish(); return; }
          if (brakeT > 0) brakeT -= dt; if (brakeCd > 0) brakeCd -= dt;
          if (surge > 0) surge -= dt; if (jolt > 0) jolt -= dt; if (warn > 0) warn -= dt;
          if (jam) jam.t += dt; if (aim) keyAiming(dt);
          const base = baseSpeed(), v = beltSpeed();
          belts.forEach(b => { b.off = (b.off + v * b.dir * dt) % 18; });

          if (v > 0 && dealt < total && (spawnT -= dt * v / base) <= 0) {
            if (burst > 0) { if (spawn(rnd() < C.stackChanceInBurst)) { burst--; spawnT = C.minSpacing / base + 0.05; } else spawnT = 0.1; }
            else if (dealt >= avAt) { avAt = dealt + L.avalanche.every; burst = L.avalanche.size; warn = spawnT = C.avalancheWarn; say(SAYS.sale, true); KV.sfx('coin'); }
            else if (spawn((cardKind === 'stack' && dealt === 0) || rnd() < (feats().stack || 0))) spawnT = lerp(L.gap[0], L.gap[1], prog());
            else spawnT = 0.1;
          }
          if (!jam && dealt >= nextJam && dealt < total && parcels.some(p => p.state === 'belt')) {
            jam = { need: L.jam.shakes, t: 0 }; nextJam = dealt + L.jam.every[0] + Math.floor(Math.random() * (L.jam.every[1] - L.jam.every[0] + 1));
            say(SAYS.jam, false); KV.sfx('bad'); shake = REDUCED ? 0 : 0.2;
          }

          for (const p of parcels) {
            p.t += dt;
            if (p.state === 'belt') {
              const b = belts[p.belt];
              if (p.on) { if (p.on.state === 'belt') { p.x = p.on.x - 5; p.y = p.on.y - 9; p.belt = p.on.belt; } else p.on = null; continue; }
              p.x += v * b.dir * dt; p.y += (b.y - p.y) * Math.min(1, dt * 10); p.rot *= Math.max(0, 1 - dt * 8);
              if ((p.x - b.end) * b.dir > 0) { p.state = 'fall'; p.t = 0; p.dir = b.dir; if (p.cover) { const q = p.cover; q.on = null; p.cover = null; q.state = 'fall'; q.t = -0.12; q.dir = b.dir; } }
            } else if (p.state === 'fly') fly(p, dt);
            else if (p.state === 'floor') { if (p.t > C.floorSeconds) resolve(p, null, 'left'); }
            else if (p.state === 'in') {
              const t = inward(p.chute, -18); p.x += (t[0] - p.x) * Math.min(1, dt * 14); p.y += (t[1] - p.y) * Math.min(1, dt * 14); p.sc = Math.max(0.3, 1 - p.t * 3); p.rot += dt * 6;
              if (p.t > 0.2) resolve(p, p.chute);
            } else if (p.state === 'fall') {
              if (p.t > 0) { p.x += p.dir * 46 * dt; p.rot += p.dir * 7 * dt; p.sc = Math.max(0.1, 1 - p.t * 2); }
              if (p.t > 0.45) resolve(p, null, 'fell');
            }
          }
          parcels = parcels.filter(p => p.state !== 'gone');

          // scanner: eases to where the thumb is, or runs on the arrow keys
          const kd = keys.down, kx = (kd.has('arrowright') ? 1 : 0) - (kd.has('arrowleft') ? 1 : 0);
          if (kx) sc.tx = KV.clamp(sc.x + kx * 30, WL + sc.w / 2 + 2, WR - sc.w / 2 - 2);
          const step = (kx ? C.scanner.keySpeed : C.scanner.speed) * dt, dx = sc.tx - sc.x;
          sc.x += Math.abs(dx) <= step ? dx : Math.sign(dx) * step;
          for (const p of parcels) {
            if (p.cover || p.scanned || (p.state !== 'belt' && p.state !== 'held' && p.state !== 'floor')) continue;
            if (Math.abs(p.x - sc.x) < sc.w / 2 - 10 && Math.abs(p.y - sc.y) < sc.h / 2 - 6) { if ((p.scanT += dt) >= (p.foil ? C.foilSeconds : C.scanner.dwell)) { p.scanned = true; if (p.coach) p.coach = 'flick'; KV.sfx('tick'); } }
          }

          if (!closing && dealt >= total && !parcels.length && (endT += dt) > 0.9) finish();
        }
        function fx(dt) {
          for (const q of parts) { q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vx *= 0.94; q.vy = q.vy * 0.94 + 260 * dt; }
          parts = parts.filter(q => q.t < q.life);
          for (const f of floats) { f.t += dt; f.y -= 34 * dt; }
          floats = floats.filter(f => f.t < 1.1);
          VERDICTS.forEach(v => { if (pulse[v] > 0) pulse[v] -= dt; if (flash[v] > 0) flash[v] = Math.max(0, flash[v] - dt); else if (flash[v] < 0) flash[v] = Math.min(0, flash[v] + dt); });
          if (shake > 0) shake -= dt;
          if (reveal && (reveal.t -= dt) <= 0) reveal = null;
          if (line && (line.t -= dt) <= 0) line = null;
        }

        // ---------- drawing ----------
        function chuteIcon(kind, x, y) {
          if (kind === 'ok') { ctx.strokeStyle = COL.approve; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 7, y); ctx.lineTo(x - 2, y + 6); ctx.lineTo(x + 8, y - 6); ctx.stroke(); }
          else if (kind === 'worn') drawThing(ctx, 'shoe', x, y, 11, CREAM, INK, 'worn');
          else if (kind === 'pieces') drawThing(ctx, 'phone', x, y, 7.5, CREAM, INK, 'pieces');
          else if (kind === 'wrong') drawThing(ctx, 'brick', x, y, 10, '#e07a5f', INK);
          else if (kind === 'late') calendar(ctx, x, y, 7.5, true);
          else if (kind === 'serial') { ctx.save(); ctx.translate(x, y); ctx.scale(0.36, 0.36); ctx.fillStyle = '#a97a48'; poly(ctx, BATTER); ctx.strokeStyle = '#dccb96'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-22, -18); ctx.lineTo(24, 18); ctx.moveTo(-22, 18); ctx.lineTo(24, -18); ctx.stroke(); ctx.restore(); }
        }
        function drawRoom() {
          ctx.fillStyle = INK; ctx.fillRect(0, 0, W, H);
          ctx.fillStyle = '#12505f'; ctx.fillRect(WL, WT, WR - WL, WB - WT);
          ctx.strokeStyle = 'rgba(255,241,207,.045)'; ctx.lineWidth = 1; ctx.beginPath();
          for (let x = WL + 50; x < WR; x += 50) { ctx.moveTo(x, WT); ctx.lineTo(x, WB); } for (let y = WT + 50; y < WB; y += 50) { ctx.moveTo(WL, y); ctx.lineTo(WR, y); } ctx.stroke();
          const kinds = feats().kinds;
          // painted landing zone in front of each chute
          VERDICTS.forEach(v => {
            const m = MOUTH[v]; ctx.fillStyle = COL[v]; ctx.globalAlpha = 0.13;
            if (m.side === 'T') poly(ctx, [m.a, WT, m.b, WT, m.b + 26, WT + 44, m.a - 26, WT + 44]);
            else { const x0 = m.x, x1 = m.x + (m.side === 'L' ? 44 : -44); poly(ctx, [x0, m.a, x0, m.b, x1, m.b + 26, x1, m.a - 26]); }
            ctx.globalAlpha = 1;
          });
          VERDICTS.forEach(v => {
            const m = MOUTH[v], f = flash[v], len = m.b - m.a, slide = (time * 26) % 14;
            ctx.save();
            if (m.side === 'T') { ctx.translate(m.x, 0); } else { ctx.translate(m.side === 'L' ? 0 : W, m.y); ctx.rotate(m.side === 'L' ? -Math.PI / 2 : Math.PI / 2); }
            // local frame: mouth runs along x, the chute swallows toward -y... drawn as a pocket WT (or WL) deep
            const deep = m.side === 'T' ? WT : WL;
            ctx.fillStyle = COL[v]; ctx.fillRect(-len / 2, 0, len, deep);
            ctx.fillStyle = 'rgba(6,34,42,.5)'; ctx.fillRect(-len / 2, 0, len, deep * 0.3);
            ctx.strokeStyle = 'rgba(6,34,42,.55)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
            for (let k = -1; k < 3; k++) { const yy = deep - 4 - k * 14 - slide; if (yy < 4 || yy > deep - 2) continue; ctx.beginPath(); ctx.moveTo(-14, yy + 5); ctx.lineTo(0, yy - 3); ctx.lineTo(14, yy + 5); ctx.stroke(); }
            if (f) { ctx.fillStyle = f > 0 ? 'rgba(255,255,255,' + f * 1.6 + ')' : 'rgba(6,34,42,' + -f * 1.6 + ')'; ctx.fillRect(-len / 2, 0, len, deep); }
            ctx.restore();
            if (pulse[v] > 0 && Math.sin(time * 16) > -0.2) {
              ctx.strokeStyle = CREAM; ctx.lineWidth = 4; ctx.setLineDash([8, 5]); ctx.lineDashOffset = -time * 40;
              if (m.side === 'T') ctx.strokeRect(m.a + 2, 2, len - 4, WT + 10); else ctx.strokeRect(m.side === 'L' ? 2 : WR - 10, m.a + 2, WL + 8, len - 4);
              ctx.setLineDash([]);
            }
          });
          // manager waits behind the amber chute
          D.person(ctx, 180, 20, '#f6f1e4', '', '#c98a5a');
          ctx.fillStyle = CREAM; for (const [px, py] of POSTS) dot(ctx, px, py, C.chute.rim);
          // what goes where, as pictures
          [['worn', 'late', 'pieces'].filter(k => kinds.includes(k)), ['ok']].forEach((list, side) => list.forEach((k, i) => chuteIcon(k, side ? WR + 15 : 15, 214 + i * 28)));
          ['wrong', 'serial'].filter(k => kinds.includes(k)).forEach((k, i) => chuteIcon(k, 252 + i * 28, 26));
          ctx.fillStyle = COL.reject; ctx.fillRect(3, 196, 24, 3); ctx.fillStyle = COL.approve; ctx.fillRect(WR + 3, 196, 24, 3);
        }
        function drawBelt(b) {
          const y0 = b.y - BH, jx = jolt > 0 ? Math.sin(time * 90) * 3 : 0;
          ctx.fillStyle = '#20252f'; ctx.fillRect(WL, y0, WR - WL, BH * 2);
          ctx.strokeStyle = '#353c4a'; ctx.lineWidth = 2; ctx.beginPath();
          for (let x = WL + ((b.off % 18) + 18) % 18 + jx; x < WR; x += 18) { ctx.moveTo(x, y0 + 4); ctx.lineTo(x, y0 + BH * 2 - 4); } ctx.stroke();
          ctx.fillStyle = '#586274'; ctx.fillRect(WL, y0 - 3, WR - WL, 5); ctx.fillRect(WL, y0 + BH * 2 - 2, WR - WL, 5);
          // the drop at the far end, and the flap the parcels come in under
          const px = b.dir > 0 ? WR - 26 : WL, fx0 = b.dir > 0 ? WL : WR - 12;
          ctx.fillStyle = '#04141a'; ctx.fillRect(px, y0 + 2, 26, BH * 2 - 4);
          ctx.save(); ctx.beginPath(); ctx.rect(px + (b.dir > 0 ? 0 : 21), y0 + 2, 5, BH * 2 - 4); ctx.clip();
          for (let k = -2; k < 12; k++) { ctx.fillStyle = k % 2 ? COL.escalate : INK; poly(ctx, [px - 4, y0 + k * 8, px + 34, y0 + k * 8 - 10, px + 34, y0 + k * 8 - 2, px - 4, y0 + k * 8 + 8]); }
          ctx.restore();
          arrow(ctx, px + 13, b.y - 8, px + 13, b.y + 10, 'rgba(232,50,124,.8)', 3);
          const rumble = warn > 0 ? Math.sin(time * 70) * 2 : 0;
          ctx.fillStyle = '#0c1a20'; ctx.fillRect(fx0 + rumble, y0 - 3, 12, BH * 2 + 6);
          ctx.fillStyle = warn > 0 && Math.sin(time * 20) > 0 ? COL.escalate : '#3b4656'; for (let k = 0; k < 5; k++) ctx.fillRect(fx0 + 3 + rumble, y0 + 4 + k * 14, 6, 10);
          if (jam) {
            ctx.fillStyle = 'rgba(232,50,124,' + (0.14 + 0.1 * Math.sin(time * 10)) + ')'; ctx.fillRect(WL, y0, WR - WL, BH * 2);
          }
        }
        function drawScanner() {
          const x0 = sc.x - sc.w / 2, y0 = sc.y - sc.h / 2;
          ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, sc.w, sc.h); ctx.clip();
          ctx.fillStyle = 'rgba(5,42,54,.94)'; ctx.fillRect(x0, y0, sc.w, sc.h);
          ctx.strokeStyle = 'rgba(159,243,255,.1)'; ctx.lineWidth = 1; ctx.beginPath(); for (let y = y0 + 6; y < y0 + sc.h; y += 8) { ctx.moveTo(x0, y); ctx.lineTo(x0 + sc.w, y); } ctx.stroke();
          parcels.forEach(p => { if ((p.state === 'belt' || p.state === 'held' || p.state === 'floor') && Math.abs(p.x - sc.x) < sc.w / 2 + HW + 4) { if (p.foil && !p.scanned && !p.cover) snow(ctx, p.x, p.y, Math.min(1, p.scanT / C.foilSeconds), time); else drawInside(ctx, p); } });
          const sy = y0 + ((time * 60) % sc.h); ctx.fillStyle = 'rgba(159,243,255,.22)'; ctx.fillRect(x0, sy, sc.w, 3);
          ctx.restore();
          ctx.strokeStyle = XRAY; ctx.lineWidth = 3; ctx.strokeRect(x0, y0, sc.w, sc.h);
          ctx.fillStyle = XRAY; [[x0, y0], [x0 + sc.w, y0], [x0, y0 + sc.h], [x0 + sc.w, y0 + sc.h]].forEach(([x, y]) => ctx.fillRect(x - 4, y - 4, 8, 8));
          // handle: where the thumb goes
          ctx.fillRect(sc.x - 2, y0 + sc.h, 4, 14); D.rr(ctx, sc.x - 22, y0 + sc.h + 12, 44, 16, 8, XRAY);
          ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); for (let k = -1; k <= 1; k++) { ctx.moveTo(sc.x + k * 9, y0 + sc.h + 16); ctx.lineTo(sc.x + k * 9, y0 + sc.h + 24); } ctx.stroke();
        }
        function drawDark() {
          if (!dark) { dark = document.createElement('canvas'); dark.width = W; dark.height = H; }
          const d = dark.getContext('2d'), hole = (x, y, r, a) => { const g = d.createRadialGradient(x, y, r * 0.35, x, y, r); g.addColorStop(0, 'rgba(0,0,0,' + a + ')'); g.addColorStop(1, 'rgba(0,0,0,0)'); d.fillStyle = g; d.beginPath(); d.arc(x, y, r, 0, 7); d.fill(); };
          d.globalCompositeOperation = 'source-over'; d.clearRect(0, 0, W, H);
          d.fillStyle = 'rgba(2,10,16,' + (C.dim.dark - (Math.sin(time * 0.9) > 0.985 ? 0.25 : 0)) + ')'; d.fillRect(WL, WT, WR - WL, WB - WT);
          d.globalCompositeOperation = 'destination-out';
          hole(sc.x, sc.y, C.dim.light, 1);
          VERDICTS.forEach(v => { const t = inward(v, 6); hole(t[0], t[1], 54, 0.75); });
          parcels.forEach(p => { if (p.state === 'belt' || p.state === 'floor') hole(p.x, p.y, 30, 0.16); else hole(p.x, p.y, 44, 0.9); });
          if (BR) hole(PEDAL.x, PEDAL.y, 40, 0.8);
          ctx.drawImage(dark, 0, 0, W, H);
        }
        function shadow(p, lift) {
          ctx.save(); ctx.translate(p.x + lift * 0.5, p.y + lift); ctx.rotate(p.rot || 0); const k = p.sc == null ? 1 : p.sc; ctx.scale(k, k);
          ctx.fillStyle = 'rgba(0,0,0,.3)'; box(ctx, -HW, -HH, HW * 2, HH * 2, 5); ctx.restore();
        }
        function drawParcel(p) {
          const air = p.state === 'fly' || p.state === 'held' || p.state === 'in';
          if (p.state === 'floor' && p.t > C.floorSeconds - 2 && Math.sin(time * 22) > 0) return;
          shadow(p, air ? 11 : p.on ? 7 : 4);
          if (air) { const s = p.sc; p.sc = (s == null ? 1 : s) * 1.12; drawBox(ctx, p, time); p.sc = s; } else drawBox(ctx, p, time);
          if (p.crack != null) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(p.x - 12, p.y - 14); ctx.lineTo(p.x - 2, p.y - 2); ctx.lineTo(p.x - 9, p.y + 4); ctx.lineTo(p.x + 8, p.y + 15); ctx.stroke(); }
        }
        function drawCard() {
          const a = KV.clamp(Math.min(cardAge / 0.25, cardT / 0.25), 0, 1), y0 = cardKind ? 168 : 236, h = cardKind ? 214 : 76;
          ctx.save(); ctx.globalAlpha = a;
          ctx.fillStyle = 'rgba(2,14,20,.55)'; ctx.fillRect(WL, WT, WR - WL, WB - WT);
          D.rr(ctx, 42, y0, 276, h, 14, INK); ctx.strokeStyle = COL.escalate; ctx.lineWidth = 3; ctx.stroke();
          D.text(ctx, mode === 'day' ? 'Day ' + (level + 1) + ' \u00b7 ' + town(level) : mode === 'daily' ? 'Daily run \u00b7 ' + nice(today()) : 'Endless shift', W / 2, y0 + 24, 19, COL.escalate, 'center', 800);
          if (!cardKind) { D.text(ctx, mode === 'daily' ? 'Same parcels for everyone today' : 'The belt keeps speeding up', W / 2, y0 + 52, 13, CREAM, 'center', 700); ctx.restore(); return; }
          const demo = (o, x, y) => Object.assign({ id: 1, item: 'phone', inside: 'ok', x, y, rot: 0, sc: 1 }, o);
          const chip = (v, x, y) => {
            D.rr(ctx, x - 24, y - 19, 48, 38, 8, COL[v]); const m = MOUTH[v];
            if (m.side === 'T') arrow(ctx, x, y + 10, x, y - 11, INK, 4); else arrow(ctx, x + (m.side === 'L' ? 10 : -10), y, x + (m.side === 'L' ? -11 : 11), y, INK, 4);
          };
          const xray = (p, x, y) => { D.rr(ctx, x - 26, y - 24, 52, 48, 4, XBG); ctx.strokeStyle = XRAY; ctx.lineWidth = 2; ctx.stroke(); drawInside(ctx, Object.assign({}, p, { x, y })); };
          const row = (o, v, y, scan) => {
            const p = demo(o, 92, y); drawBox(ctx, p, time);
            if (scan) { xray(p, 162, y); arrow(ctx, 196, y, 222, y, CREAM, 3); } else arrow(ctx, 130, y, 222, y, CREAM, 3);
            chip(v, 258, y);
          };
          const ya = y0 + 80, yb = y0 + 150, ym = y0 + 118, K = cardKind;
          if (K === 'worn') { row({ item: 'shoe' }, 'approve', ya, true); row({ item: 'shoe', inside: 'worn' }, 'reject', yb, true); }
          else if (K === 'wrong') { row({ item: 'phone', inside: 'wrong', thing: 'brick' }, 'escalate', ya, true); row({ item: 'shoe', inside: 'wrong', thing: 'chappal' }, 'escalate', yb, true); }
          else if (K === 'late') { row({ item: 'kurta', cal: true, late: true }, 'reject', ya); row({ item: 'kurta', cal: true }, 'approve', yb, true); calendar(ctx, 162, ya - 22, 12, true); }
          else if (K === 'serial') { row({ item: 'watch', serial: true }, 'escalate', ya); row({ item: 'laptop', inside: 'pieces' }, 'reject', yb, true); }
          else if (K === 'fragile') {
            drawBox(ctx, demo({ fragile: true }, 92, ya), time); arrow(ctx, 130, ya, 176, ya, COL.approve, 4); chuteIcon('ok', 258, ya);
            drawBox(ctx, demo({ fragile: true }, 92, yb), time); arrow(ctx, 130, yb, 226, yb, COL.reject, 7);
            ctx.fillStyle = '#fff'; for (let k = 0; k < 7; k++) poly(ctx, [258 + Math.cos(k * 0.9) * (8 + k * 2), yb + Math.sin(k * 0.9) * (8 + k * 2), 264 + Math.cos(k * 0.9) * (8 + k * 2), yb + 3 + Math.sin(k * 0.9) * (8 + k * 2), 257 + Math.cos(k * 0.9) * (8 + k * 2), yb + 7 + Math.sin(k * 0.9) * (8 + k * 2)]);
          } else if (K === 'avalanche') {
            [[80, -20, -0.3, 'shoe'], [120, 14, 0.2, 'phone'], [164, -10, 0.5, 'kurta'], [206, 18, -0.2, 'watch'], [250, -14, 0.35, 'laptop']].forEach(([x, dy, r, item]) => drawBox(ctx, demo({ item, rot: r }, x, ym + dy), time));
            for (let k = 0; k < 3; k++) arrow(ctx, 110 + k * 50, y0 + 190, 150 + k * 50, y0 + 190, COL.escalate, 4);
          } else if (K === 'stack') {
            const b = demo({ item: 'cooker' }, 150, ym + 10), t = demo({ item: 'shoe', rot: 0.12 }, 145, ym + 1); drawBox(ctx, b, time); shadow(t, 6); drawBox(ctx, t, time);
            arrow(ctx, 176, ym - 6, 236, ym - 46, COL.escalate, 5); D.text(ctx, '1', 250, ym - 52, 26, COL.escalate, 'center', 800); D.text(ctx, '2', 150, ym + 54, 22, CREAM, 'center', 800);
          } else if (K === 'belts') {
            [ya - 6, yb - 30].forEach((y, i) => { D.rr(ctx, 66, y - 13, 150, 26, 4, '#20252f'); arrow(ctx, i ? 200 : 82, y, i ? 82 : 200, y, CREAM, 4); });
            drawBox(ctx, demo({ gold: true, item: 'watch' }, 262, ym - 14), time); D.text(ctx, '\u00d72', 262, ym + 30, 24, COL.escalate, 'center', 800);
          } else if (K === 'jam') {
            D.rr(ctx, 66, ym - 30, 228, 40, 4, '#20252f'); D.rr(ctx, 66, ym - 30, 228, 40, 4, 'rgba(232,50,124,.3)');
            drawBox(ctx, demo({ item: 'tawa' }, 130, ym - 10), time); drawBox(ctx, demo({ item: 'bottle', rot: 0.2 }, 196, ym - 10), time);
            const hx = 180 + Math.sin(time * 9) * 34; arrow(ctx, 180, ym + 44, 120, ym + 44, COL.escalate, 4); arrow(ctx, 180, ym + 44, 240, ym + 44, COL.escalate, 4); hand(ctx, hx, ym + 50, 1);
          } else if (K === 'dim') {
            D.rr(ctx, 66, ym - 44, 228, 96, 6, '#02090d'); const p = demo({ item: 'phone', inside: 'wrong', thing: 'brick' }, 180, ym + 4);
            ctx.fillStyle = 'rgba(159,243,255,.12)'; dot(ctx, 180, ym + 4, 46); xray(p, 180, ym + 4);
            ctx.globalAlpha = a * 0.25; drawBox(ctx, demo({ item: 'shoe' }, 104, ym + 4), time); drawBox(ctx, demo({ item: 'kurta' }, 256, ym + 4), time);
          }
          ctx.restore();
        }
        function draw() {
          ctx.save();
          if (shake > 0) ctx.translate((Math.random() - 0.5) * 9 * shake / 0.3, (Math.random() - 0.5) * 9 * shake / 0.3);
          drawRoom(); belts.forEach(drawBelt);
          // parcels on the belt come in under the flap, so they are clipped to the floor
          ctx.save(); ctx.beginPath(); ctx.rect(WL, 0, WR - WL, H); ctx.clip();
          parcels.forEach(p => { if (p.state === 'belt' || p.state === 'floor' || p.state === 'held' || p.state === 'fall') drawParcel(p); });
          drawScanner();
          ctx.restore();
          if (L.dim) drawDark();
          parcels.forEach(p => { if (p.state === 'fly' || p.state === 'in') drawParcel(p); });
          if (jam) {
            const b = belts[0], w = Math.sin(time * 12) * 6;
            arrow(ctx, W / 2 + w, b.y - BH - 18, W / 2 - 44 + w, b.y - BH - 18, COL.escalate, 5); arrow(ctx, W / 2 + w, b.y - BH - 18, W / 2 + 44 + w, b.y - BH - 18, COL.escalate, 5);
            for (let k = 0; k < L.jam.shakes; k++) { ctx.fillStyle = k < jam.need ? COL.reject : COL.approve; dot(ctx, W / 2 - (L.jam.shakes - 1) * 7 + k * 14, b.y - BH - 38, 4.5); }
            hand(ctx, W / 2 + Math.sin(time * 10) * 40, b.y + BH + 30, 0.9);
          }
          if (BR) {
            const ready = brakeCd <= 0;
            ctx.fillStyle = brakeT > 0 ? COL.approve : ready ? COL.escalate : '#4b5a63'; dot(ctx, PEDAL.x, PEDAL.y, PEDAL.r); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
            ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(PEDAL.x, PEDAL.y, 11, 0, 7); ctx.stroke();
            ctx.beginPath(); ctx.arc(PEDAL.x, PEDAL.y, 17, 2.3, 3.98); ctx.stroke(); ctx.beginPath(); ctx.arc(PEDAL.x, PEDAL.y, 17, -0.84, 0.84); ctx.stroke();
            ctx.fillStyle = INK; ctx.fillRect(PEDAL.x - 1.5, PEDAL.y - 7, 3, 8); ctx.fillRect(PEDAL.x - 1.5, PEDAL.y + 3, 3, 3);
            if (!ready) { ctx.strokeStyle = CREAM; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(PEDAL.x, PEDAL.y, PEDAL.r - 4, -Math.PI / 2, -Math.PI / 2 + 6.283 * (1 - brakeCd / BR.cooldown)); ctx.stroke(); }
          }
          for (const q of parts) { ctx.globalAlpha = 1 - q.t / q.life; ctx.fillStyle = q.col; ctx.fillRect(q.x - q.s / 2, q.y - q.s / 2, q.s, q.s); }
          ctx.globalAlpha = 1;
          for (const f of floats) {
            const k = f.t < 0.12 ? 0.6 + f.t / 0.12 * 0.5 : 1; ctx.globalAlpha = f.t > 0.8 ? (1.1 - f.t) / 0.3 : 1;
            ctx.font = '800 ' + Math.round((f.big ? 22 : 14) * k) + 'px "Baloo 2", system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.strokeText(f.text, f.x, f.y); ctx.fillStyle = f.col; ctx.fillText(f.text, f.x, f.y);
          }
          ctx.globalAlpha = 1;
          if (aim) drawAim(ctx, aim.p, aim.base + needle(F.key, aim), COL[aim.v]);
          if (reveal) {
            // what was in the one that went wrong, and where it should have gone
            const x = W / 2, y = belts.length > 1 ? 180 : 236, a = Math.min(1, reveal.t / 0.3); ctx.globalAlpha = a;
            D.rr(ctx, x - 62, y - 32, 124, 64, 10, INK); ctx.strokeStyle = COL[reveal.p.verdict]; ctx.lineWidth = 4; ctx.stroke();
            ctx.save(); ctx.translate(x - 30, y); drawBox(ctx, reveal.p, time); ctx.restore();
            D.rr(ctx, x + 4, y - 24, 52, 48, 4, XBG); ctx.save(); ctx.translate(x + 30, y); drawInside(ctx, reveal.p); ctx.restore();
            const t = inward(reveal.p.verdict, 40), ang = Math.atan2(t[1] - y, t[0] - x); arrow(ctx, x + Math.cos(ang) * 70, y + Math.sin(ang) * 44, x + Math.cos(ang) * 96, y + Math.sin(ang) * 62, COL[reveal.p.verdict], 5);
            ctx.globalAlpha = 1;
          }
          // top strip: stars earned so far, and the streak
          const tier = targets.filter(t => score >= t).length, nextT = targets[Math.min(tier, targets.length - 1)], prevT = tier ? targets[tier - 1] : 0;
          for (let k = 0; k < 3; k++) { ctx.fillStyle = k < tier ? COL.escalate : 'rgba(255,241,207,.22)'; star(ctx, 46 + k * 22, 18, 9); }
          D.rr(ctx, 36, 34, 66, 6, 3, 'rgba(255,241,207,.18)'); D.rr(ctx, 36, 34, 66 * (tier >= 3 ? 1 : KV.clamp((score - prevT) / (nextT - prevT), 0, 1)), 6, 3, COL.approve);
          if (streak > 1) D.text(ctx, '\u00d7' + streak, 322, 40, 13, COL.escalate, 'right', 800);
          // coach: taught by doing, on the first two parcels ever
          const cp = firstEver ? parcels.find(p => p.coach) : null;
          if (cp && cardT <= 0 && coachHold()) {
            const u = (time % 1.5) / 1.5, e = u < 0.7 ? u / 0.7 : 1;
            if (cp.coach === 'scan') { const hy = sc.y + sc.h / 2 + 44; hand(ctx, lerp(sc.x, cp.x, e), hy, u < 0.85 ? 0.95 : 0.4); D.banner(ctx, usedKeys ? 'Arrow keys slide the scanner' : 'Slide here. The scanner follows.', W, 528); }
            else {
              const t = inward(cp.verdict, 20), q = Math.min(1, e * 1.6); pulse[cp.verdict] = 0.3;
              ctx.strokeStyle = COL[cp.verdict]; ctx.lineWidth = 3; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(cp.x, cp.y); ctx.lineTo(t[0], t[1]); ctx.stroke(); ctx.setLineDash([]);
              hand(ctx, lerp(cp.x, lerp(cp.x, t[0], 0.45), q), lerp(cp.y + 14, lerp(cp.y, t[1], 0.45) + 14, q), u < 0.75 ? 0.95 : 0.3);
              D.banner(ctx, usedKeys ? 'Hold ' + (cp.verdict === 'approve' ? 'D' : 'A') + ', let go when the arrow meets the chute' : 'Swipe the parcel into the ' + (cp.verdict === 'approve' ? 'green' : 'red') + ' chute', W, 528, INK, COL[cp.verdict]);
            }
          }
          // joke strip under the floor
          ctx.font = '700 12px "Baloo 2", system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          if (line) {
            const rows = wrap(ctx, line.text, W - 24).slice(0, 2); ctx.globalAlpha = Math.min(1, line.t / 0.4); ctx.fillStyle = line.good ? '#bfeedd' : '#ffc2d8';
            rows.forEach((r, i) => ctx.fillText(r, W / 2, 577 + (i - (rows.length - 1) / 2) * 15)); ctx.globalAlpha = 1;
          } else { ctx.fillStyle = 'rgba(255,241,207,.5)'; ctx.fillText(mode === 'day' ? STORE + ' \u00b7 ' + DAYS[level].place : mode === 'daily' ? STORE + ' \u00b7 daily run' : STORE + ' \u00b7 endless shift', W / 2, 577); }
          if (cardT > 0) drawCard();
          if (closing) {
            // the manager pulls the shutter down
            const hgt = (WB - WT) * KV.clamp(closeT / 0.8, 0, 1); ctx.fillStyle = '#7d8794'; ctx.fillRect(WL, WT, WR - WL, hgt);
            ctx.strokeStyle = '#59626e'; ctx.lineWidth = 2; ctx.beginPath(); for (let y = WT + hgt - 6; y > WT; y -= 14) { ctx.moveTo(WL, y); ctx.lineTo(WR, y); } ctx.stroke();
            if (closeT > 0.8) D.banner(ctx, 'Counter band', W, WT + hgt / 2, INK, COL.reject);
          }
          ctx.restore();
        }

        function finish() {
          if (done) return; done = true;
          const final = Math.round(score), day = today(), shut = closing && mode !== 'endless';
          const tier = targets.filter(t => final >= t).length, st = mode === 'day' ? (shut ? 0 : tier) : null;
          const pay = Math.round(final * C.pay.rate) + (st || 0) * C.pay.perStar;
          const notes = [], firstClear = mode === 'day' && st > 0 && !save.stars[level];
          save.played = true; save.cash += pay;
          save.stats.bricks += bricks; save.stats.audits += audits; save.stats.banks += banks;
          if (mode === 'day') {
            notes.push(shut ? 'Manager shut your counter with ' + (total - processed) + ' parcels still to come.' : st ? 'Shift cleared at ' + town(level) + '.' : 'Shift over, target missed.');
            if (!shut && st < 3) notes.push(num(targets[st] - final) + ' short of ' + (st + 1) + (st ? ' stars.' : ' star.'));
            save.stars[level] = Math.max(save.stars[level], st); save.best[level] = Math.max(save.best[level], final);
            if (st > 0 && level === save.lvl && level < N - 1) save.lvl++;
            if (firstClear && level + 1 === C.endless.unlockLevel) notes.push('Endless shift unlocked.');
          } else if (mode === 'daily') {
            if (save.daily.day !== day) save.daily = { day, best: 0 };
            notes.push(final > save.daily.best && save.daily.best ? 'New daily best, was ' + num(save.daily.best) + '.' : save.daily.best > final ? num(save.daily.best - final) + ' short of today\u2019s best.' : 'Daily run done. New parcels tomorrow.');
            save.daily.best = Math.max(save.daily.best, final);
            if (!save.stats.days.includes(day)) save.stats.days.push(day);
          } else {
            notes.push(final > save.endless && save.endless ? 'New endless best, was ' + num(save.endless) + '.' : save.endless > final ? num(save.endless - final) + ' short of your best.' : 'Counter shut after ' + processed + ' parcels.');
            save.endless = Math.max(save.endless, final);
          }
          const earned = {
            brick: save.stats.bricks >= C.badges.bricks, tawa, streak: bestStreak >= C.badges.streak, clean: mode !== 'endless' && !shut && wrong + lost === 0 && processed >= 8,
            bank: save.stats.banks >= C.badges.banks, shut: closing, audit: save.stats.audits >= C.badges.audits, daily: save.stats.days.length >= C.badges.dailies, all: save.stars.every(s => s === 3)
          };
          const fresh = BADGES.filter(b => earned[b[0]] && !save.ach[b[0]]);
          fresh.forEach(b => { save.ach[b[0]] = true; });
          notes.push('Incentive +' + KV.inr(pay) + '.');
          const nextUp = Object.keys(UPS).filter(id => !owns(id)).sort((a, b) => C.upgrades[a].cost - C.upgrades[b].cost)[0];
          if (nextUp) notes.push(save.cash >= C.upgrades[nextUp].cost ? 'You can afford the ' + UPS[nextUp][0].toLowerCase() + '.' : KV.inr(C.upgrades[nextUp].cost - save.cash) + ' more for the ' + UPS[nextUp][0].toLowerCase() + '.');
          if (fresh.length) notes.push('Badge earned: ' + fresh.map(b => b[1]).join(', ') + '.');
          if (bestCatch && notes.length < 4) notes.push('Catch of the shift: the ' + (bestCatch.kind === 'wrong' ? bestCatch.thing + ' in the ' + NAME[bestCatch.item].toLowerCase() + ' box' : NAME[bestCatch.item].toLowerCase()) + '.');
          persist();
          const [title, blurb] = shut ? SHUT : TITLES[mode === 'day' ? st : tier];
          const failed = mode === 'day' && !st;
          if (mode !== 'day' || failed) retry = { mode, level };
          const res = {
            score: final, display: num(final), title, blurb, note: notes.join(' '),
            sub: mode === 'day' ? 'Day ' + (level + 1) + ' of ' + N + ' \u00b7 ' + town(level) : mode === 'daily' ? 'Daily run \u00b7 ' + nice(day) : 'Endless shift',
            nextLabel: failed ? 'Retry Day ' + (level + 1) : mode === 'endless' ? 'Another endless shift' : mode === 'daily' ? 'Run the daily again' : level < N - 1 ? 'Next: Day ' + (level + 2) + ', ' + town(level + 1) : 'Back to the desk',
            stats: [['Right chute', correct], ['Wrong chute', wrong], ['Fell off or broke', lost], ['Best streak', bestStreak]]
          };
          if (st != null) res.stars = st;
          peek = null;
          api.end(res);
        }

        function tick(dt) {
          if (done) return;
          update(dt);
          if (done) return;
          draw();
          api.hud([mode === 'endless' ? ['Parcels', processed] : ['Parcels left', total - processed, total - processed <= 3], ['Score', num(score)], [strikes <= C.rating.warnStrikes ? (strikes <= 1 ? 'Last strike' : strikes + ' strikes left') : 'Rating', stars.toFixed(1) + ' / 5', stars <= C.rating.warnAt]]);
        }
        peek = () => ({
          mode, level, card: cardT > 0, closing, jam: jam ? jam.need : 0, hold: coachHold(), aim: aim && { off: needle(F.key, aim), t: aim.t }, score, stars, dealt, total, processed, speed: beltSpeed(),
          scanner: { x: sc.x, y: sc.y, w: sc.w, h: sc.h }, belts: belts.map(b => ({ y: b.y, dir: b.dir, end: b.end })), mouths: MOUTH, fragMax, gain: F.gain,
          brake: BR ? { x: PEDAL.x, y: PEDAL.y, ready: brakeCd <= 0 } : null,
          parcels: parcels.map(p => ({ id: p.id, x: p.x, y: p.y, state: p.state, belt: p.belt, verdict: p.verdict, kind: p.kind, covered: !!p.cover, fragile: p.fragile, gold: p.gold, foil: p.foil, tricky: p.tricky, scanned: p.scanned, coach: p.coach }))
        });
        run = { tick, key };
      }

      const keys = KV.keys(k => { if (run) run.key(k); });
      const loop = KV.loop(dt => {
        if (run) run.tick(dt);
        else api.hud([['Day', (save.lvl + 1) + ' of ' + N], ['Stars', starTotal(save) + ' / ' + N * 3], ['Incentive', KV.inr(save.cash)]]);
      });
      const ch = api.challenge;
      if (queued && queued.mode === 'versus') startVersus(queued.q);
      else if (ch) startVersus({ seed: ch.seed, ch });
      else if (!save.played) startRun('day', 0);
      else if (queued) startRun(queued.mode, queued.level);
      else showMenu();
      return { destroy() { loop.stop(); keys.dispose(); run = null; peek = null; done = true; } };
    }
  };
})();
