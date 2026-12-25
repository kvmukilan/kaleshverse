(function () {
  const KV = window.KV, D = KV.draw;
  // Order matches config.activities (low risk to high risk).
  const ACTS = [
    { name: 'Jahaaz', stat: 'Paper plane air force', zabt: 'Jahaaz zabt. Runway band.', caught: ['Pilot banna hai? Engineering kyun li?', 'Attendance sheet ka jahaaz banaya hai?', 'Yeh landing mere register pe hogi.', 'Boarding pass dikhao. Bahar ka.'] },
    { name: 'Chit', stat: 'Chit courier service', zabt: 'Chit zabt. Sir padh rahe hain.', caught: ['Yeh chit idhar do. Zor se padhunga.', 'Post office khol rakha hai?', '"Canteen chalein?" Haan, chalo. HOD ke office.', '"Notes GupShup pe daal de." Main bhi add hoon?'] },
    { name: 'Tiffin', stat: 'Aloo paratha under the desk', zabt: 'Tiffin zabt. Achaar samet.', caught: ['Akele akele? Poori class ko khilao.', 'Yeh class hai ya canteen?', 'Achaar ki khushboo staff room tak aa rahi hai.', 'Lunch break 1 baje hai. Abhi 11:40 hue hain.'] },
    { name: 'Copy', stat: 'Copying the assignment', zabt: 'Dono ki copy zabt.', caught: ['Apni akal lagao, uski nahi.', 'Spelling mistake bhi copy karoge?', 'Naam toh apna likh lete kam se kam.', 'Dono ko zero. Aadha aadha baant lo.'] }
  ];
  const LOOKS = ['Koi doubt?', 'Samajh aa raha hai na?', 'Peeche se awaaz kyun aa rahi hai?', 'Last bench, sab theek?', 'Yeh exam mein aayega.', 'Dhyaan idhar, board pe.', 'Internal marks mere haath mein hain.', 'Notes le lo, PPT share nahi hoga.', 'Attendance 75 percent compulsory hai.', 'Yeh pichle saal bhi aaya tha.', 'Sab likh rahe ho na?'];
  const FAKES = ['Hmm... kahan tha main?', 'Chalk khatam ho rahi hai.', 'Haan, toh...', 'Duster kahan gaya?', 'Fan thoda tez karo koi.', 'Ek minute, formula yaad aa raha hai.'];
  const REPLIES = ['Present sir!', 'Yes sir!', 'Present ma... sir!', 'Haan sir!', 'Yes ma\u2019am... sorry sir!', 'Present!'];
  const GIGGLES = ['hehe', 'hahaha', 'gaya yeh', 'oho', 'RIP bhai', 'hihi'];
  const COMMON = ['Imp. for exam (10 marks)', 'Assignment due kal. Haan, kal.', 'Refer: notes of the topper', 'Write this down. All of it.', 'Internal test: Monday, 9 am'];
  // [sir's question, the word the topper whispers, two wrong whispers from the back rows]
  const VIVA = [
    ['Every action has an ___ reaction?', 'EQUAL', 'Jo hota hai achhe ke liye', 'Pehle do yaad nahi'],
    ['What is H2O?', 'WATER', 'Chai ka base, sir', 'Yeh syllabus mein tha?'],
    ['Sin 90 degrees?', 'ONE', 'Bahut garmi, sir', 'Calculator ghar pe hai'],
    ['Energy currency of the cell?', 'ATP', 'Inverter, sir', 'Hostel ka generator'],
    ['C in CPU stands for?', 'CENTRAL', 'Chai Peene Uthna', 'Class Proxy Union'],
    ['Value of pi?', '3.14', 'Veg ya non-veg?', '22 by... pen nahi hai'],
    ['Opposite of "present"?', 'ABSENT', 'Proxy', 'Future, sir'],
    ['Square root of 144?', 'TWELVE', 'Ped ka root?', 'Tuition wale bhaiya'],
    ['Unit of force?', 'NEWTON', 'Thappad, sir', 'Horsepower'],
    ['Minimum attendance required?', '75%', 'Jitni proxy lag jaye', 'Medical chalega?'],
    ['Boiling point of water, in Celsius?', '100', 'Mummy ko pata hai', 'Chai banne tak'],
    ['Binary of ten?', '1010', 'Do, sir', 'CS walon se poochiye']
  ];
  // Lecture results by stars (0 = bell rang but below the pass mark).
  const RES = [
    ['Galti Se Padhaku', 'Last bench pe baith ke bhi notes bana liye. First bench wale tumhe apna samajhte hain.'],
    ['Assignment Copy Karne Wala', 'You got through. The same spelling mistake is in both copies, but nobody has checked them yet.'],
    ['Proxy Professional', 'Attendance exactly 75 percent. Every semester. It is a science.'],
    ['Backbench ka Baadshah', 'Full kaand, full marks in acting. Sir still thinks you are the quiet, sincere one.']
  ];
  // Extra class and daily lecture: by score.
  const RUN_TITLES = [
    ['Extra Class ka Baadshah', 'Sir left. The peon left. You are still doing kaand out of habit.'],
    ['Proxy Professional', 'Attendance exactly 75 percent. Every semester. It is a science.'],
    ['Assignment Copy Karne Wala', 'Decent kaand. The same spelling mistake is in both copies, but nobody has checked them yet.'],
    ['Galti Se Padhaku', 'You came to an extra class and paid attention. Seek help.']
  ];
  // Sent out before the bell: the score stays, the title does not.
  const SENT_OUT = ['Class Ke Bahar Wala', 'Parents ko bulaya hai. Dono ko. Kal, 10 baje, HOD ke office mein.'];
  // One per config.levels entry: [day and time, subject, who, the one new thing, board lines].
  const LECTURES = [
    ['Mon 9:00', 'Thermodynamics', 'Sharma sir', 'Grab something off your desk. Drop it before he turns.', ['Unit 4: Thermodynamics', 'dQ = dU + dW', 'Entropy always increases', '(like your backlogs)', 'Carnot cycle: neat diagram', 'Efficiency = 1 - T2/T1']],
    ['Tue 10:00', 'Data Structures', 'Iyer sir', 'Rajdhani Iyer: he turns fast.', ['Unit 3: Linked List', 'node -> next -> NULL', 'Stack: LIFO (canteen plates)', 'Queue: FIFO (fee counter)', 'Binary tree: use pencil', 'Complexity: O(n log n)']],
    ['Wed 11:30', 'Economics', 'Verma sir', 'King of fake-outs. Read the bubble.', ['Unit 2: Demand and Supply', 'Price up, demand down', '(except hostel chai)', 'Opportunity cost of this class', '= one full nap', 'Inflation: samosa 10 to 15']],
    ['Thu 9:00', 'Maths III', 'Mishra sir', 'Never turns. Watches in a scooter mirror.', ['Unit 5: Laplace Transform', 'L{1} = 1/s', 'L{t} = 1/s^2', 'Do not ask where it is used', 'Partial fractions: revise', 'Tutorial sheet 7: all of it']],
    ['Fri 2:00', 'Physics Lab', 'Pandey ji', 'Lab day: he walks down the aisle.', ['Expt 6: Vernier Calipers', 'Least count = 0.01 cm', 'Take 5 readings. Honest ones.', 'Zero error: note it', 'Graph on graph paper only', 'Journal check: next week']],
    ['Mon 12:00', 'Mechanics', 'Kulkarni sir', 'HOD on rounds. He counts double.', ['Unit 1: Friction', 'F = mu N', 'Free body diagram: must', 'Lami\u2019s theorem', 'Draw with scale and pencil', 'Numericals 1 to 14: homework']],
    ['Sat 8:00', 'Engg. Drawing', 'Joshi sir', 'Bunty bunked. Say Present for him too.', ['Sheet 4: Projections', 'First angle only', 'H pencil for thin lines', 'Lettering: 7 mm, single stroke', 'Title block: bottom right', 'Sheet due Monday. Yes, Monday.']],
    ['Tue 3:00', 'Chemistry', 'Dubey sir', 'Viva week: four vivas, less time to catch each answer.', ['Unit 3: Electrochemistry', 'Anode: oxidation', 'Cathode: reduction', 'Nernst equation', 'Viva carries 10 marks', 'Lab coat compulsory']],
    ['Thu 10:00', 'Signals', 'Rao sir', 'Khadoos Rao: two strikes and you are out.', ['Internal Test Week', 'Fourier series', 'Even signal: cosine terms', 'Sampling theorem', 'Syllabus: everything', 'No retest. Do not ask.']],
    ['Fri 10:00', 'End-Sem Exam', 'The invigilator', 'Exam hall: patrols, flying squad, fake-outs.', ['END SEM EXAM', 'Time: 3 hours', 'Max marks: 100', 'Attempt any five', 'Mobile phones outside', 'Supplement sirf maangne pe']]
  ];
  const UPS = [
    ['tall', 'Lamba Frontbencher', 'Sit behind the tall one. Dropped kaand hides in under half the time.'],
    ['decoy', 'Decoy Notebook', 'An open notebook on the desk. The first catch of every lecture is forgiven.'],
    ['proxy', 'Proxy Dost', 'Miss your roll number and a friend says Present. Once per lecture.'],
    ['topper', 'Topper ke Notes', 'In a viva his letters drift to your hand, fewer wrong whispers, and the answer pays 50% more.'],
    ['chai', 'Cutting Chai', 'Combo builds faster and tops out at x3.6 instead of x3.'],
    ['khabri', 'Khabri Dost', 'A lookout. Sir\u2019s tell lasts longer and you can read a fake-out sooner.']
  ];
  const BADGES = [
    ['saaf', 'Saaf Suthra Record', 'Two stars or more without being caught once.'],
    ['jigra', 'Jigra Hai Toh Mumkin Hai', 'Keep hold of your kaand through 4 fake-outs in one lecture.'],
    ['baal', 'Baal Baal Bache', '4 close calls in one lecture.'],
    ['sanskari', 'Sanskari Baccha', '6 perfect nods in one lecture.'],
    ['maafi', 'Sorry Sir Specialist', 'Say sorry fast enough, 10 times.'],
    ['tukka', 'Viva ka Tukka', 'Catch the topper\u2019s full answer in 10 vivas.'],
    ['club75', '75 Percent Club', 'Reach the exam with attendance at 75% or more.'],
    ['degree', 'Degree Mil Gayi', 'Clear the end-sem exam.'],
    ['legend', 'Topper Nahi, Legend', 'Three stars in every lecture.'],
    ['extra', 'Extra Class Hero', 'Score 9,000 in an extra class.']
  ];
  const COATS = ['#7a3b2e', '#2d4f8b', '#4d6b3c', '#5b3f7a', '#8a6a2b', '#3a3d42', '#7a3b2e', '#2f6f6a', '#5a2330', '#1d2a3a'];
  const SHIRTS = ['#4a7bd0', '#35b37a', '#f5b700', '#d9d2c3', '#7a5bb5', '#e07a3f', '#3c8f9c'];
  const W = 360, H = 600, ROOM = 466, BAR = { x: 4, y: 436, w: 352, h: 30 }, PANEL = { x: 8, y: 474, w: 344, h: 116 }, DRAWER = 577;
  // where each kaand sits on your desk (same order as ACTS), where your mouth is, and the last bench seats the chit travels along (2 is you)
  const HOME = [{ x: 200, y: 505 }, { x: 128, y: 530 }, { x: 298, y: 524 }, { x: 52, y: 524 }], MOUTH = { x: 180, y: 392 }, BENCH = [36, 108, 180, 252, 324], LANE = 424;
  const N = LECTURES.length, KEY = 'g:backbench:save';
  const fmt = n => Math.round(n).toLocaleString('en-IN');
  const CFG = () => KV.config.backbench;

  // ---------- saved progress: one object, sanitised on load ----------
  const int = (v, lo, hi) => { v = Math.floor(Number(v)); return isFinite(v) ? KV.clamp(v, lo, hi) : lo; };
  const flags = (v, list) => { const o = {}; if (v && typeof v === 'object') list.forEach(([id]) => { if (v[id] === true) o[id] = true; }); return o; };
  function load() {
    let r = KV.store.get(KEY, null); if (!r || typeof r !== 'object' || Array.isArray(r)) r = {};
    const arr = (a, f) => Array.from({ length: N }, (_, i) => f(Array.isArray(a) ? a[i] : null));
    const s = {
      v: 2, played: r.played === true, unlocked: int(r.unlocked, 1, N),
      stars: arr(r.stars, v => int(v, 0, 3)), best: arr(r.best, v => int(v, 0, 1e7)),
      att: arr(r.att, v => { if (!Array.isArray(v)) return null; const n = int(v[1], 0, 9); return n ? [int(v[0], 0, n), n] : null; }),
      credits: int(r.credits, 0, 1e7), ups: flags(r.ups, UPS), badges: flags(r.badges, BADGES),
      endless: int(r.endless, 0, 1e8), daily: r.daily && typeof r.daily === 'object' && typeof r.daily.day === 'string' ? { day: r.daily.day.slice(0, 10), best: int(r.daily.best, 0, 1e8) } : { day: '', best: 0 },
      tried: Array.from({ length: ACTS.length }, (_, i) => Array.isArray(r.tried) && r.tried[i] === true), sorry: int(r.sorry, 0, 1e6), vivaOk: int(r.vivaOk, 0, 1e6)
    };
    // the campaign is only as far as the stars say
    let reach = 1; while (reach < N && s.stars[reach - 1] > 0) reach++;
    s.unlocked = Math.min(s.unlocked, reach); if (s.unlocked < reach) s.unlocked = reach;
    return s;
  }
  const persist = s => KV.store.set(KEY, s);
  const starTotal = s => s.stars.reduce((a, b) => a + b, 0);
  const clearedN = s => s.stars.filter(Boolean).length;
  // Attendance across the semester's lectures (the exam itself does not count).
  function attendance(s) {
    let p = 0, n = 0; s.att.slice(0, N - 1).forEach(a => { if (a) { p += a[0]; n += a[1]; } });
    return n ? p / n : 1;
  }
  const pct = f => Math.floor(f * 100 + 1e-6) + '%';
  const examOpen = s => attendance(s) >= CFG().attendance.need;
  const nextPerk = s => UPS.filter(u => !s.ups[u[0]]).sort((a, b) => CFG().perks.prices[a[0]] - CFG().perks.prices[b[0]])[0];
  const canAfford = s => { const u = nextPerk(s); return !!u && s.credits >= CFG().perks.prices[u[0]]; };
  function perkLine(s) {
    const u = nextPerk(s); if (!u) return 'Canteen is sold out. You own everything.';
    const need = CFG().perks.prices[u[0]] - s.credits;
    return need > 0 ? need + ' more canteen credits for ' + u[1] + '.' : 'You can afford ' + u[1] + ' at the canteen.';
  }
  const dayKey = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const dayLabel = () => new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  function seeded(str) {
    let a = 2166136261; for (let i = 0; i < str.length; i++) a = Math.imul(a ^ str.charCodeAt(i), 16777619);
    return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  // What the shell's "Next" button should start. Lives only for this page view.
  let pending = null;
  // "Play this round again" is only for the result card: leaving it by any link forgets the round.
  function replaySoon(p) { pending = p; addEventListener('hashchange', () => { if (pending === p) pending = null; }, { once: true }); }
  const newSeed = () => Math.floor(Math.random() * 4294967296);

  // ---------- one lecture (or extra class, daily, or a round for a friend: ch = { seed, friend: their score or null }) ----------
  function playRound(root, api, save, mode, lv, seed, ch) {
    const C = api.config, P = C.prof, g = KV.makeCanvas(root, W, H), ctx = g.ctx;
    g.canvas.setAttribute('aria-label', 'Classroom seen from the last bench');
    const R = seed ? seeded(seed) : Math.random, rnd = (a, b, r) => a + (r || R)() * (b - a), pick = (a, r) => a[Math.floor((r || R)() * a.length)], shuffle = a => a.map(v => [R(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
    // A friend must get the same round whatever either of you does in it, so there each kind of draw has its own seeded run. Everywhere else it is all R.
    const run = name => ch ? seeded(seed + ':' + name) : R;
    const targetR = run('target'), chitR = run('chit'), pageR = run('page');
    let sirR = R, turns = 0;
    const twist = ch ? pick(C.challenge.twists) : mode === 'daily' ? C.daily.twists[Math.floor(R() * C.daily.twists.length)] : lv;
    const LC = mode === 'level' ? C.levels[lv] : mode === 'daily' ? Object.assign({}, C.levels[twist], { seconds: C.daily.seconds, intro: false, stars: null }) : ch ? Object.assign({}, C.levels[twist], C.challenge.round, { intro: false, stars: null }) : C.endless;
    const info = mode === 'endless' ? ['Sat 4:00', 'Extra Class', 'Whoever is free', 'Everything, getting worse. Miss a roll call and it is a strike.', LECTURES[Math.floor(R() * 8)][4]] : LECTURES[twist];
    const up = id => !ch && save.ups[id] === true;
    const period = LC.seconds, maxStrikes = LC.maxStrikes || C.maxStrikes, penalty = LC.penalty || C.caught.penalty;
    const comboMax = up('chai') ? C.perks.chaiMax : C.combo.max, ramp = up('chai') ? C.perks.chaiRamp : C.combo.rampSeconds;
    const hideOf = i => C.activities[i].hide * (up('tall') ? C.perks.tallHide : 1), readAt = up('khabri') ? C.perks.khabriReadAt : P.tell.readAt;
    const who = LC.exam ? 'Invigilator' : 'Sir', visitor = LC.exam ? 'Flying squad' : 'HOD';
    const every = (o, from) => { const a = []; for (let t = from; t < period - 12; t += rnd(o[0], o[1])) a.push(t); return a; };
    const spread = (n, f, o) => Array.from({ length: n }, (_, i) => (f(i, n) + rnd(-o.jitter, o.jitter)) * period);
    const rollAt = LC.rollEvery ? every(LC.rollEvery, 18) : spread(LC.rolls == null ? 2 : LC.rolls, (i, n) => (i + 0.5) / n * 0.88, C.attendance);
    const vivaAt = LC.vivaEvery ? every(LC.vivaEvery, 32) : spread(LC.vivas == null ? 2 : LC.vivas, (i, n) => 0.1 + (i + 0.75) / n * 0.85, C.viva);
    const rollsPlanned = rollAt.length;
    let hodNext = LC.hod ? LC.hod.first + rnd(-2, 2) : Infinity, patrolNext = LC.patrol ? LC.patrol.first + rnd(-2, 2) : Infinity;
    let darkAt = !LC.intro && R() < C.rare.chance ? rnd(0.3, 0.8) * Math.min(period, 150) : Infinity;
    const extra = shuffle(COMMON), LECTURE = LC.exam ? info[4] : info[4].flatMap((l, i) => i % 2 ? [l, extra[(i - 1) / 2]] : [l]);
    const deck = shuffle(VIVA);
    const calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    const rows = [[236, 0.9, 5], [290, 1.05, 4], [346, 1.2, 4]].map(([y, s, n], r) => ({
      y, s, kids: Array.from({ length: n }, (_, i) => ({ x: (r % 2 ? 62 : 44) + i * ((W - (r % 2 ? 124 : 88)) / (n - 1)), shirt: KV.pick(SHIRTS), long: Math.random() < 0.45, ph: KV.rand(0, 6) }))
    }));
    const seats = rows.flatMap(r => r.kids.map(k => (k.seat = { x: k.x, y: r.y - 26 }))), topper = seats[1];
    const unlockAt = LC.intro && !save.played ? C.unlockAt : [0, 0, 0, 0];
    const fine = !!(window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches);
    const stars3 = LC.stars, runTitles = mode === 'level' ? null : mode === 'daily' ? C.daily.titles : C.endless.titles;

    let clock = 0, anim = 0, score = 0, strikes = 0, ended = false, flash = 0;
    // hold = the thing in your hand: { i, src: 'ptr' | 'key', x, y, stowed, ... }
    let hold = null, ptr = null, lastAct = 0, active = false, hideT = 0, streak = 0, stash = 0, nodKeep = false, idle = 0, sinceGain = 9;
    let planes = [], bits = [], target = -1, targetT = 0, bitesLeft = C.tiffin.box, chew = 0, rest = [0, 0, 0, 0], runs = 0;
    let say = null, floats = [], roll = null, viva = null, nod = null, nodWait = 0, sorry = 0;
    let introFree = !!LC.intro, decoy = up('decoy'), proxyLeft = up('proxy') ? 1 : 0;
    let warned = false, tells = 0, hiddenAt = -9, closeDue = false, heldTell = false, unlocked = 0, unlockPop = 0, shake = 0, bonk = null, popAcc = 0, wasMax = false, lastSec = -1, caughtBy = '';
    const actTime = [0, 0, 0, 0], tally = { rolls: 0, present: 0, vivas: 0, vivaOk: 0, fakes: 0, jigra: 0, close: 0, nods: 0, sorry: 0, caught: 0, friends: 0 };
    const prof = { state: 'board', t: 0, dur: 1, age: 0, next: 'face', x: 110, viva: false, hod: false, patrol: false };
    const chalk = { lines: [], li: 0, n: 0 };
    const safeTells = LC.intro ? C.intro.safeTells : 0;

    const k = () => mode === 'endless' ? Math.min(clock / LC.rampSeconds, LC.kMax) : KV.clamp(clock / period, 0, 1);
    const blend = o => o.start + (o.end - o.start) * k();
    const fakeChance = () => LC.fake ? LC.fake[0] + (LC.fake[1] - LC.fake[0]) * Math.min(1, k()) : Math.min(0.6, blend(P.fakeChance));
    const mult = () => 1 + Math.min(streak / ramp, 1) * (comboMax - 1);
    const crumbs = (x, y, c, n) => { if (!calm) for (let i = 0; i < (n || 6); i++) bits.push({ x, y, vx: KV.rand(-80, 80), vy: KV.rand(-130, -20), t: KV.rand(0.3, 0.6), c }); };
    const speak = (s, t) => { say = { s, t: t || 1.5 }; };
    const float = (s, x, y, c, z) => floats.push({ s, x, y, c: c || '#f5b700', t: 1.3, z: z || 17 });
    const gain = (n, s) => { n = Math.max(n, -Math.round(score)); score = Math.max(0, score + n); float([s, n ? (n > 0 ? '+' : '') + n : ''].filter(Boolean).join(' '), 180, 372, n > 0 ? '#f5b700' : '#ff8f7a'); };
    // Every kaand pays through here: combo, power cut, and the little number that pops up where it happened.
    function earn(pts, x, y, word) {
      const v = pts * mult() * (prof.state === 'dark' ? C.rare.mult : 1);
      score += v; sinceGain = 0;
      if (x != null) float((word ? word + ' ' : '') + '+' + Math.round(v), x, y, word ? '#f5b700' : '#fff1cf', word ? 16 : 14);
      return v;
    }
    const setState = (s, t) => { prof.state = s; prof.t = prof.dur = t; prof.age = 0; };
    const open = i => clock >= unlockAt[i];
    const sure = () => prof.next === 'hod' || prof.next === 'patrol';
    // Until this point of the tell a real turn and a fake-out look the same.
    const revealed = () => prof.state === 'tell' && (sure() || prof.age >= prof.dur * readAt);
    const training = () => tells <= safeTells;
    const strike = n => { strikes = Math.min(maxStrikes, strikes + n); };

    function toBoard(quick) {
      prof.hod = prof.patrol = false; nod = null;
      sirR = run('turn' + turns++); // his n-th turn is the same for both players, even if one of them got caught before it
      if (!tells && !quick) { const f = LC.intro ? C.intro.firstBoard : C.intro.laterFirstBoard; return setState('board', rnd(f[0], f[1], sirR)); }
      const m = LC.board || 1, kb = Math.min(k(), LC.boardKMax || 1), b = quick ? P.doubleTake.board : [0, 1].map(i => Math.max(1, (P.board.start[i] + (P.board.end[i] - P.board.start[i]) * kb) * m));
      setState('board', rnd(b[0], b[1], sirR));
    }
    function toTell() {
      const left = period - clock;
      while (rollAt.length && left < C.attendance.calls * C.attendance.callSeconds + 3) rollAt.pop();
      while (vivaAt.length && left < 4) vivaAt.pop();
      if (rollAt.length && clock >= rollAt[0]) prof.next = 'roll';
      else if (vivaAt.length && clock >= vivaAt[0]) prof.next = 'viva';
      else if (clock >= hodNext && left > 5) prof.next = 'hod';
      else if (clock >= patrolNext && left > 8) prof.next = 'patrol';
      else prof.next = tells >= safeTells && sirR() < fakeChance() ? 'fake' : 'face';
      tells++; heldTell = active; KV.sfx('tick');
      const t = prof.next === 'hod' ? LC.hod.tell : (blend(P.tell)) * (LC.tell || 1);
      setState('tell', training() ? C.intro.tellSeconds : Math.max(C.minTell, t) + (up('khabri') ? C.perks.khabriTell : 0));
      if (prof.next === 'hod') { float('THAK THAK!', 300, 150, '#fff', 18); KV.sfx('bad'); }
    }
    function afterTell() {
      if (prof.next === 'fake') {
        tally.fakes++; speak(pick(FAKES), 1.2);
        if (heldTell && active) { tally.jigra++; gain(P.fakeBonus, 'Jigra!'); KV.sfx('coin'); }
        return toBoard();
      }
      if (prof.next === 'roll') return startRoll();
      prof.viva = prof.next === 'viva'; closeDue = true;
      if (prof.next === 'hod') { prof.hod = true; hodNext = clock + rnd(LC.hod.every[0], LC.hod.every[1], sirR); speak(LC.exam ? 'Flying squad! Sab apni sheet pe dekho.' : 'HOD sir round pe hain. Good morning sir!', LC.hod.face); return setState('face', LC.hod.face); }
      if (prof.next === 'patrol') { prof.patrol = true; patrolNext = clock + rnd(LC.patrol.every[0], LC.patrol.every[1], sirR); speak(pick(LC.exam ? ['Koi supplement?', 'Apni sheet mein dekho.', 'Sirf 40 minute bache hain.'] : ['Readings dikhao sabki.', 'Journal complete hai?', 'Peeche kya chal raha hai, dekhta hoon.']), 1.8); return setState('face', rnd(LC.patrol.seconds[0], LC.patrol.seconds[1], sirR)); }
      if (!prof.viva) speak(pick(LOOKS), 1.4);
      const f = LC.face || P.face;
      setState('face', prof.viva ? C.viva.faceSeconds : rnd(f[0], f[1], sirR));
    }

    function caught() {
      const byHod = prof.hod;
      warned = introFree && clock < C.intro.warningBefore; if (warned) introFree = false;
      if (!warned && decoy) { decoy = false; warned = true; }
      if (!warned) strike(byHod ? LC.hod.strikes : 1);
      caughtBy = byHod ? visitor : who; tally.caught++;
      streak = stash = 0; nodKeep = false; hideT = 0; active = false; hold = null; ptr = null; flash = calm ? 0 : 1; prof.viva = false; closeDue = false; nod = null; sorry = 0;
      shake = calm ? 0 : 1; bonk = { t: 0, hit: false }; KV.sfx('bad');
      gain(-penalty, 'Pakde gaye!');
      const out = strikes >= maxStrikes;
      speak(out ? (LC.exam ? 'Paper cancel. Bahar. Hall ticket idhar do.' : 'Get out of my class. Abhi. Bag bhi le jao.') : byHod && !LC.exam ? 'Mere office mein milo. Lecture ke baad.' : pick(ACTS[lastAct].caught), C.caught.stunSeconds);
      setState('caught', C.caught.stunSeconds);
    }
    // The stun is not dead time: say sorry fast enough and some of the penalty comes back.
    function sayingSorry() {
      if (strikes >= maxStrikes || sorry >= C.caught.sorryTaps) return;
      sorry++; KV.sfx('tap');
      if (sorry < C.caught.sorryTaps) return float(pick(['Sorry sir', 'Sorry sir!', 'Galti ho gayi', 'Last time sir']), 180 + KV.rand(-50, 50), 400, '#fff1cf', 14);
      tally.sorry++; gain(C.caught.sorryRefund, 'Maaf kiya.'); KV.sfx('good'); prof.t = Math.min(prof.t, C.caught.sorryLeft);
    }

    function spawnNod() {
      const N_ = C.nod, a = rnd(N_.from[0], N_.from[1], sirR);
      nod = { e: 0, a, b: a + N_.zone, done: false, ok: false };
    }
    function nodding() {
      if (!nod || nod.done) return;
      const f = nod.e / C.nod.seconds; nod.done = true; nod.ok = f >= nod.a && f <= nod.b; nodWait = C.nod.gap;
      if (nod.ok) { tally.nods++; nodKeep = true; gain(C.nod.bonus, pick(['Haan sir.', 'Ji sir.', 'Bilkul sir.', 'Samajh gaya sir.'])); KV.sfx('good'); }
      else { float(f < nod.a ? 'Jaldi hila diya' : 'Late nod', 180, 440, '#ff8f7a', 14); KV.sfx('tick'); }
    }

    function startRoll() {
      const A = C.attendance, r = run('roll' + tally.rolls), mine = 1 + Math.floor(r() * (A.calls - 2));
      rollAt.shift(); tally.rolls++;
      let friend = -1; if (LC.proxy) { do friend = Math.floor(r() * A.calls); while (friend === mine); }
      roll = { mine, friend, e: 0, called: -1, replied: -1, answered: false, missed: false, proxied: false, friendDone: false, first: C.rollNo - mine };
      setState('roll', A.calls * A.callSeconds);
    }
    function present() {
      if (prof.state !== 'roll') return;
      const A = C.attendance, inWin = i => roll.e >= i * A.callSeconds && roll.e <= (i + 1) * A.callSeconds + A.graceSeconds;
      if (!roll.answered && !roll.missed && inWin(roll.mine)) { roll.answered = true; tally.present++; gain(A.bonus, 'Present sir!'); KV.sfx('good'); }
      else if (roll.friend >= 0 && !roll.friendDone && inWin(roll.friend)) { roll.friendDone = true; tally.friends++; gain(A.friendBonus, 'Proxy lag gayi!'); KV.sfx('coin'); }
      else if (!roll.proxied && !roll.missed && !(roll.answered && roll.friend < 0)) { roll.proxied = true; gain(-A.proxyPenalty, roll.e < roll.mine * A.callSeconds ? 'Galat number!' : 'Late!'); KV.sfx('bad'); }
    }
    function updateRoll(dt) {
      const A = C.attendance, i = Math.min(A.calls - 1, Math.floor(roll.e / A.callSeconds));
      roll.e += dt;
      const mine = i === roll.mine && !roll.answered && !roll.missed, fr = i === roll.friend && !roll.friendDone;
      say = { s: 'Roll number ' + (roll.first + i) + '?', t: 0.2, hot: mine || fr };
      roll.hot = mine ? 'mine' : fr ? 'friend' : '';
      if (roll.called < i) { roll.called = i; KV.sfx(mine || fr ? 'coin' : 'tick'); }
      if (i !== roll.mine && i !== roll.friend && roll.replied < i && roll.e - i * A.callSeconds > 0.45) { roll.replied = i; const s = KV.pick(seats.slice(5)); float(KV.pick(REPLIES), s.x, s.y, '#fff1cf', 14); }
      if (!roll.answered && !roll.missed && roll.e > (roll.mine + 1) * A.callSeconds + A.graceSeconds) {
        if (proxyLeft > 0) { proxyLeft--; roll.answered = true; tally.present++; float('Proxy Dost: "Present sir!"', 250, 330, '#35b37a', 15); KV.sfx('good'); return; }
        roll.missed = true; gain(-A.absentPenalty, 'Absent.'); KV.sfx('bad');
        if (LC.absentStrike) { strike(1); flash = calm ? 0 : 0.6; }
        speak(C.rollNo + '? Absent. Proxy bhi nahi lagi.', 1.2);
      }
    }

    // Viva: the topper whispers the answer letter by letter. Catch the letters; the back rows whisper nonsense.
    function startViva() {
      const V = C.viva, q = deck.pop() || VIVA[1], word = q[1].split('');
      KV.sfx('tick');
      vivaAt.shift(); tally.vivas++; prof.viva = false; hold = null; ptr = null;
      const secs = (V.seconds + V.perLetterSeconds * word.length) * (LC.vivaTime || 1);
      viva = { word, got: word.map(() => false), jokes: q.slice(2), hx: 180, hy: 500, tx: 180, ty: 500, drag: null, air: [], next: 0.25, joke: V.jokeEvery * 0.7, dazed: 0, t: secs, secs, wordR: run('word' + tally.vivas), jokeR: run('joke' + tally.vivas) };
      say = { s: q[0], t: secs }; setState('viva', secs);
    }
    function updateViva(dt) {
      const V = C.viva, v = viva, mag = up('topper');
      v.t -= dt; v.dazed = Math.max(0, v.dazed - dt);
      const d = keys.down, kx = (d.has('arrowright') ? 1 : 0) - (d.has('arrowleft') ? 1 : 0), ky = (d.has('arrowdown') ? 1 : 0) - (d.has('arrowup') ? 1 : 0);
      if (kx || ky) { v.tx = v.hx + kx * V.keySpeed * dt; v.ty = v.hy + ky * V.keySpeed * dt; }
      v.tx = KV.clamp(v.tx, 16, W - 16); v.ty = KV.clamp(v.ty, V.top, H - 24);
      const dx = v.tx - v.hx, dy = v.ty - v.hy, far = Math.hypot(dx, dy), go = Math.min(far, V.handSpeed * (v.dazed ? 0.25 : 1) * dt);
      if (far > 0.01) { v.hx += dx / far * go; v.hy += dy / far * go; }
      const spawn = (s, slot) => { const r = slot < 0 ? v.jokeR : v.wordR, w = slot < 0 ? 30 + s.length * 6.4 : 32; v.air.push({ s, slot, w, x: topper.x + (slot < 0 ? (ch ? rnd(-60, 200, r) : KV.rand(-60, 200)) : 0), y: 232, to: rnd(40, W - 40, r), sway: rnd(0, 6, r), e: 0, vy: rnd(V.fall[0], V.fall[1], r) * (LC.vivaTime ? 1.15 : 1) }); };
      if ((v.next -= dt) <= 0) {
        const miss = v.word.map((c, i) => i).filter(i => !v.got[i] && !v.air.some(a => a.slot === i));
        if (miss.length) { const i = miss[0]; spawn(v.word[i], i); KV.sfx('tick'); }
        v.next = V.every;
      }
      if ((v.joke -= dt) <= 0) { spawn(pick(v.jokes, v.jokeR), -1); v.joke = V.jokeEvery * (mag ? 2 : 1); }
      v.air = v.air.filter(a => {
        a.e += dt; a.y += a.vy * dt; a.x += (a.to - a.x) * Math.min(1, dt * 1.1) + Math.cos(a.e * 2.6 + a.sway) * 34 * dt;
        const ax = v.hx - a.x, ay = v.hy - a.y, r = Math.hypot(ax, ay);
        if (mag && a.slot >= 0 && r < V.magnet) { a.x += ax / r * 190 * dt; a.y += ay / r * 190 * dt; }
        a.x = KV.clamp(a.x, a.w / 2 + 4, W - a.w / 2 - 4);
        const hit = a.slot >= 0 ? r < V.reach : Math.abs(v.hx - a.x) < a.w / 2 + 6 && Math.abs(ay) < 22;
        if (hit && a.slot >= 0) { v.got[a.slot] = true; crumbs(a.x, a.y, '#f5b700'); KV.sfx('coin'); return false; }
        if (hit && !v.dazed) { v.dazed = V.dazed; gain(-V.jokePenalty, 'Zor se bol diya!'); say = { s: '"' + a.s + '"? Very funny.', t: 1.4 }; KV.sfx('bad'); shake = calm ? 0 : 0.5; return false; }
        return a.y < H + 20;
      });
      if (v.got.every(Boolean)) return endViva(true);
      if (v.t <= 0) endViva(false);
    }
    function endViva(ok) {
      const V = C.viva, n = viva.got.filter(Boolean).length, word = viva.word.join(''), len = viva.word.length, k_ = up('topper') ? C.perks.topperBonus : 1;
      viva = null;
      if (ok) { tally.vivaOk++; gain(Math.round((V.bonus + V.perLetter * len) * k_), word + '! Sahi jawab!'); KV.sfx('good'); speak(pick(['Hmm. Baith jao.', 'Tukka tha, par theek hai. Baith jao.', 'Aaj suraj kahan se nikla? Baith jao.']), V.resultSeconds); }
      else { KV.sfx('bad'); gain(n ? Math.round(V.perLetter * n / 2) : -V.wrongPenalty, n ? 'Aadha jawab.' : 'Chup?'); speak(n ? 'Aadha answer, aadhe marks. Baith jao.' : 'Maun vrat hai kya? Baith jao.', V.resultSeconds); }
      setState('face', V.resultSeconds); nodWait = 0; nod = { e: 0, a: 0, b: 0, done: true, ok: false }; nodWait = 9;
    }

    function finish(sentOut) {
      if (ended) return; ended = true;
      viva = null;
      const left = Math.ceil(period - clock);
      if (!sentOut) score += C.score.bell + (maxStrikes - strikes) * C.score.perUnusedStrike;
      const final = Math.round(score), fav = actTime.indexOf(Math.max(...actTime));
      if (ch) return endChallenge(final, sentOut);
      const stars = mode === 'level' ? (sentOut ? 0 : stars3.filter(t => final >= t).length) : null, passed = stars > 0;
      const got = [], badge = id => { if (!save.badges[id]) { save.badges[id] = true; got.push(BADGES.find(b => b[0] === id)[1]); } };
      save.played = true;
      const earned = Math.round(mode === 'level' && !passed ? final / C.credits.failDiv : final / C.credits.perPoints + (stars || 0) * C.credits.perStar);
      save.credits += earned; save.sorry += tally.sorry; save.vivaOk += tally.vivaOk;
      let title, blurb, sub, note, nextLabel;
      const B = C.badges;
      if (tally.jigra >= B.fakes) badge('jigra');
      if (tally.close >= B.close) badge('baal');
      if (tally.nods >= B.nods) badge('sanskari');
      if (save.sorry >= B.sorry) badge('maafi');
      if (save.vivaOk >= B.vivas) badge('tukka');
      if (mode === 'level') {
        const rollsAll = Math.max(rollsPlanned, tally.rolls), old = save.att[lv];
        if (rollsAll && (!old || tally.present / rollsAll > old[0] / old[1])) save.att[lv] = [tally.present, rollsAll];
        const firstClear = passed && !save.stars[lv];
        if (stars > save.stars[lv]) save.stars[lv] = stars;
        if (final > save.best[lv] && !sentOut) save.best[lv] = final;
        if (passed && lv + 1 < N) save.unlocked = Math.max(save.unlocked, lv + 2);
        if (passed && stars >= 2 && !tally.caught) badge('saaf');
        if (passed && lv === N - 1) badge('degree');
        if (save.stars[N - 2] && examOpen(save)) badge('club75');
        if (save.stars.every(s => s === 3)) badge('legend');
        [title, blurb] = sentOut ? SENT_OUT : RES[stars];
        if (passed && lv === N - 1) { title = stars === 3 ? 'Gold Medalist Backbencher' : 'Degree Mil Gayi'; blurb = 'Semester over. Nobody knows how you passed, least of all you.'; }
        sub = 'Lecture ' + (lv + 1) + ' of ' + N + ' \u00b7 ' + info[1];
        const nextT = stars3[stars], short = stars < 3 && !sentOut ? fmt(nextT - final) + ' short of ' + (stars ? (stars + 1) + ' stars' : 'the pass mark') + ' (' + fmt(nextT) + ').' : '';
        note = sentOut ? 'Sent out with ' + left + ' seconds left. The corridor has better network anyway.' : !passed ? 'The bell rang, but ' + short + ' Sir marked you as "physically present".' : stars === 3 ? 'Three stars. ' + (strikes ? 'Sir said the bell is for him, not for you.' : 'And never caught once. Suspiciously clean record.') : short;
        if (!passed) { nextLabel = 'Retry Lecture ' + (lv + 1); pending = { mode, level: lv, direct: true }; }
        else if (lv + 1 === N - 1 && !examOpen(save)) { nextLabel = 'Semester notice board'; pending = null; note += ' Attendance is ' + pct(attendance(save)) + ': you are on the detained list until it is 75%.'; }
        else if (lv + 1 < N) { nextLabel = 'Next: Lecture ' + (lv + 2) + ', ' + LECTURES[lv + 1][2]; pending = { mode, level: lv + 1 }; }
        else { nextLabel = firstClear ? 'Extra class (endless)' : 'Semester notice board'; pending = firstClear ? { mode: 'endless' } : null; }
      } else {
        const T = runTitles, tier = T.findIndex(t => final >= t);
        [title, blurb] = sentOut && mode === 'daily' ? SENT_OUT : RUN_TITLES[tier < 0 ? 3 : tier];
        const up_ = T.slice().reverse().find(t => t > final);
        if (mode === 'endless') {
          const pb = final > save.endless; if (pb) save.endless = final;
          if (final >= B.endless) badge('extra');
          sub = 'Extra class \u00b7 lasted ' + Math.floor(clock / 60) + ':' + String(Math.floor(clock % 60)).padStart(2, '0');
          note = (sentOut ? 'Sent out after ' + Math.round(clock) + ' seconds. ' : 'Even the extra class ended. ') + (pb ? 'New extra class best.' : 'Extra class best: ' + fmt(save.endless) + '.') + (up_ ? ' ' + fmt(up_ - final) + ' short of the next title.' : '');
          nextLabel = 'Extra class again'; pending = { mode: 'endless', direct: true };
        } else {
          const t = dayKey(); if (save.daily.day !== t) save.daily = { day: t, best: 0 };
          const pb = final > save.daily.best; if (pb) save.daily.best = final;
          sub = 'Daily lecture \u00b7 ' + dayLabel();
          note = 'Today everyone gets ' + info[2] + ': ' + info[3] + ' ' + (pb ? 'Your best today.' : 'Your best today: ' + fmt(save.daily.best) + '.');
          nextLabel = 'Try today\u2019s again'; pending = { mode: 'daily', direct: true };
        }
      }
      persist(save);
      if (got.length) note += ' Badge: ' + got.join(', ') + '.';
      note += ' +' + earned + ' canteen credits. ' + perkLine(save);
      api.end({
        score: final, display: fmt(final), title, blurb, stars, sub, nextLabel, note,
        stats: [['Caught', tally.caught + (tally.caught === 1 ? ' time' : ' times') + (tally.sorry ? ', ' + tally.sorry + ' maaf' : '')], ['Main kaand', actTime[fav] > 0 ? ACTS[fav].stat : 'Actually studying'],
          ['Attendance, viva', tally.present + ' of ' + tally.rolls + ', ' + tally.vivaOk + ' of ' + tally.vivas], ['Close calls, nods', tally.close + ', ' + tally.nods]]
      });
    }

    const tallyRows = () => [['Caught', tally.caught + (tally.caught === 1 ? ' time' : ' times')], ['Attendance, viva', tally.present + ' of ' + tally.rolls + ', ' + tally.vivaOk + ' of ' + tally.vivas], ['Close calls, nods', tally.close + ', ' + tally.nods]];
    // A round for a friend: nothing is saved, no credits, no badges. Only the score goes into the link.
    function endChallenge(final, sentOut) {
      const f = ch.friend, d = f == null ? 1 : final - f;
      replaySoon({ mode, seed: ch.seed });
      api.end({
        versus: true, won: d > 0, score: final, display: fmt(final), challenge: { seed: ch.seed, score: final }, sub: 'Friend challenge \u00b7 ' + info[1], nextLabel: 'Play this round again',
        title: f == null ? 'Ab Dost Ki Baari' : d > 0 ? 'You beat your friend' : d ? 'Your friend wins' : 'Dead level with your friend',
        blurb: f == null ? 'Send the link. Your friend gets this exact lecture, with ' + fmt(final) + ' to beat.' : 'You ' + fmt(final) + ', friend ' + fmt(f) + '. ' + (d > 0 ? 'Send it back and wait for the excuses.' : d ? fmt(-d) + ' short. Same lecture, one more time?' : 'Someone has to break this tie.'),
        note: sentOut ? 'Sent out before the bell, so no bell bonus.' : '', stats: tallyRows()
      });
    }

    // Input. Everything on the desk is grabbed and dragged. A tap is only for acting innocent: Present, nod or sorry, whichever the moment needs.
    function act() {
      if (prof.state === 'roll') present();
      else if (prof.state === 'caught') sayingSorry();
      else if (prof.state === 'face') nodding();
    }
    const canGrab = () => ['board', 'tell', 'dark', 'roll'].includes(prof.state);
    function grab(i, src, x, y) {
      hold = { i, src, x, y, gx: x, gy: y, stowed: false };
      if (i === 0 && src === 'key') hold.y += C.plane.keyPull;
      if (i === 1) Object.assign(hold, { at: 2, dir: chitR() < 0.5 ? 1 : -1, in: false, loose: false });
      if (i === 2) hold.full = true;
      if (i === 3) newPage();
      KV.sfx('tap');
      if (!save.tried[i]) { save.tried[i] = true; }
    }
    function newPage() {
      // two joined-up lines: left to right, then back right to left, so one stroke fills the page
      const K = C.copy, pts = [], f = rnd(2.6, 3.4, pageR), ph = rnd(0, 6, pageR), at = (x, y0) => ({ x, y: y0 + Math.sin(x / (K.x1 - K.x0) * f * Math.PI * 2 + ph) * K.amp });
      for (let x = K.x0; x <= K.x1; x += K.step) pts.push(at(x, K.y0));
      const a = at(K.x1, K.y0), b = at(K.x1, K.y1); for (let i = 1; i < 6; i++) pts.push({ x: K.x1 + Math.sin(i / 6 * Math.PI) * 9, y: a.y + (b.y - a.y) * i / 6 });
      for (let x = K.x1; x >= K.x0; x -= K.step) pts.push(at(x, K.y1));
      hold.path = pts; hold.n = 0; hold.fresh = true;
    }
    function newTarget() {
      let t; do t = Math.floor(targetR() * seats.length); while (t === target);
      target = t; targetT = C.plane.targetSeconds;
    }
    const pullOf = h => { const dx = h.x - h.gx, dy = h.y - h.gy, len = Math.hypot(dx, dy); return { len, k: len ? Math.min(1, C.plane.maxPull / len) : 0, dx, dy }; };
    function landing(h) {
      const p = pullOf(h), m = p.k * C.plane.reach;
      return { x: HOME[0].x - p.dx * m, y: HOME[0].y - p.dy * m, ok: p.len >= C.plane.minPull && p.dy > 0 };
    }
    function letGo() {
      const h = hold; hold = null; ptr = null;
      if (!h || h.i !== 0 || h.stowed) return;
      const to = landing(h); if (!to.ok) return;
      planes.push({ x0: HOME[0].x, y0: HOME[0].y, x1: to.x, y1: to.y, e: 0, d: C.plane.flight * Math.hypot(to.x - HOME[0].x, to.y - HOME[0].y) / 250 }); KV.sfx('tick');
    }
    function updatePlanes(dt) {
      planes = planes.filter(p => {
        p.e += dt; if (p.e < p.d) return true;
        const t = seats[target], near = Math.hypot(p.x1 - t.x, p.y1 - t.y - 20);
        if (near < C.plane.hitRadius) {
          const bull = near < C.plane.bullRadius;
          crumbs(t.x, t.y + 12, '#fff', 8); KV.sfx('good'); newTarget();
          earn(bull ? C.plane.bull : C.plane.hit, t.x, t.y - 8, bull ? 'Seedha haath mein!' : '');
        } else if (p.y1 < 176 && Math.abs(p.x1 - prof.x) < 34 && prof.state === 'board') {
          // you just hit sir with a paper plane
          KV.sfx('bad'); float('Sir ko laga!', prof.x, 78, '#ff8f7a', 18); shake = calm ? 0 : 0.6;
          prof.next = 'face'; tells++; heldTell = false; setState('tell', C.plane.hitSirTell);
        } else { float(KV.pick(GIGGLES), p.x1, p.y1, '#fff1cf', 13); crumbs(p.x1, p.y1, '#fff', 3); }
        return false;
      });
    }
    // Box empty, page full, chit read: it needs a few seconds before you can grab it again, so your hands move on.
    function finished(i) { hold = null; ptr = null; const more = ACTS.some((_, j) => j !== i && open(j) && rest[j] <= 0); rest[i] = C.activities[i].rest * (more ? 1 : C.restAlone); }
    // What the thing in your hand does this frame.
    function updateHold(dt) {
      const h = hold; if (!h) return;
      if (h.src === 'key') {
        if (!keys.down.has(h.key)) return letGo();
        const d = keys.down, sp = (h.i === 0 ? C.keys.aim : h.i === 3 ? C.keys.pen : C.keys.hand) * dt, sx = h.i === 0 ? -1 : 1;
        if (!d.has(' ')) {
          h.x = KV.clamp(h.x + ((d.has('arrowright') ? 1 : 0) - (d.has('arrowleft') ? 1 : 0)) * sp * sx, h.i ? 10 : -80, h.i ? W - 10 : W + 80);
          h.y = KV.clamp(h.y + ((d.has('arrowdown') ? 1 : 0) - (d.has('arrowup') ? 1 : 0)) * sp * sx, 340, h.i ? DRAWER - 6 : H + 40);
        }
      }
      h.stowed = h.src === 'key' && keys.down.has(' ') || h.i !== 0 && h.y >= DRAWER;
      if (h.stowed) return;
      if (h.i === 1) {
        const K = C.chit;
        if (!h.in) { if (Math.hypot(h.x - BENCH[2], h.y - LANE) < K.catch) { h.in = true; KV.sfx('tick'); } return; }
        if (h.loose) { if (Math.hypot(h.x - BENCH[h.at], h.y - LANE) < K.catch) { h.loose = false; KV.sfx('tap'); } return; }
        if (Math.abs(h.y - LANE) > K.lane) { h.loose = true; float('Gir gayi!', BENCH[h.at], LANE - 34, '#ff8f7a', 14); KV.sfx('bad'); return; }
        const n = h.at + h.dir;
        if ((h.x - BENCH[n]) * h.dir > -K.touch) {
          h.at = n; const end = n === 0 || n === BENCH.length - 1; if (end) h.dir *= -1;
          earn(end ? K.deliver : K.hop, BENCH[n], LANE - 44, end ? 'Mil gayi!' : ''); KV.sfx(end ? 'good' : 'tick'); if (end) { crumbs(BENCH[n], LANE - 10, '#fff1cf'); if (++runs % K.runs === 0) finished(1); }
        }
      } else if (h.i === 2) {
        const T = C.tiffin;
        if (h.full && Math.hypot(h.x - MOUTH.x, h.y - MOUTH.y) < T.mouth) {
          h.full = false; chew = 0.45; bitesLeft--; crumbs(MOUTH.x, MOUTH.y, '#f5b700'); KV.sfx('tap');
          earn(T.bite, MOUTH.x + 40, MOUTH.y - 24);
          if (bitesLeft <= 0) { bitesLeft = T.box; earn(T.boxBonus, MOUTH.x, MOUTH.y - 52, 'Dabba khatam!'); KV.sfx('good'); finished(2); }
        } else if (!h.full && Math.hypot(h.x - HOME[2].x, h.y - HOME[2].y) < T.pick) { h.full = true; KV.sfx('tick'); }
      } else if (h.i === 3) {
        const K = C.copy, tol = h.src === 'key' ? K.keyTolerance : K.tolerance, from = h.n;
        if (h.src === 'key' && h.fresh) { h.x = h.path[0].x; h.y = K.y0; }
        h.fresh = false;
        if (h.src === 'key' && h.n > h.path.length / 2 - 2) h.y += (K.y1 - h.y) * Math.min(1, dt * 10);
        for (let i = Math.min(h.path.length - 1, h.n + K.ahead); i >= h.n; i--) if (Math.hypot(h.path[i].x - h.x, h.path[i].y - h.y) < tol) { h.n = i + 1; i = Math.min(h.path.length, h.n + K.ahead); }
        if (h.n > from) { popAcc += earn(K.perPoint * (h.n - from)); if (Math.floor(h.n / 9) > Math.floor(from / 9)) KV.sfx('tick'); }
        if (h.n >= h.path.length) { float('+' + Math.round(popAcc), 180, 456, '#fff1cf', 14); popAcc = 0; earn(K.pageBonus, 180, 480, 'Page done!'); KV.sfx('good'); finished(3); }
      }
    }
    const keys = KV.keys(key => {
      if (ended) return;
      if (key === 'enter' || key === 'p') return act();
      const i = '1234'.indexOf(key);
      if (key.length === 1 && i >= 0 && open(i) && rest[i] <= 0 && !hold && canGrab()) { grab(i, 'key', HOME[i].x, HOME[i].y); hold.key = key; }
    });
    const reachPt = p => { viva.tx = p.x; viva.ty = p.y - C.viva.lift; };
    const onDown = e => {
      if (ended) return;
      const p = g.toLocal(e), s = prof.state;
      e.preventDefault();
      const capture = () => { ptr = e.pointerId; try { g.canvas.setPointerCapture(e.pointerId); } catch (err) { /* synthetic pointer */ } };
      if (s === 'viva') { capture(); return reachPt(p); }
      if (s === 'caught' || s === 'face') return p.y >= BAR.y - 6 ? act() : undefined;
      if (s === 'roll' && p.y >= BAR.y - 24 && p.y < ROOM + 4) return act();
      if (hold || p.y < ROOM - 4) return;
      let best = -1, bd = C.grabRadius;
      HOME.forEach((h, i) => { const d = Math.hypot(p.x - h.x, (p.y - h.y) * 0.8); if (open(i) && rest[i] <= 0 && d < bd) { bd = d; best = i; } });
      if (best < 0) return;
      capture(); grab(best, 'ptr', p.x, p.y);
    };
    const onMove = e => {
      const p = g.toLocal(e);
      if (viva) return reachPt(p); // the viva hand follows any finger or mouse, even one that was already down
      if (e.pointerId !== ptr) return;
      if (hold && hold.src === 'ptr') { hold.x = p.x; hold.y = p.y; }
    };
    const onUp = e => { if (e.pointerId !== ptr) return; ptr = null; if (hold && hold.src === 'ptr') { if (e.type === 'pointercancel') hold = null; else letGo(); } };
    const onBlur = () => { ptr = null; hold = null; keys.down.clear(); };
    const onMenu = e => e.preventDefault();
    g.canvas.addEventListener('pointerdown', onDown);
    g.canvas.addEventListener('pointerup', onUp);
    g.canvas.addEventListener('pointercancel', onUp);
    g.canvas.addEventListener('contextmenu', onMenu); g.canvas.addEventListener('pointermove', onMove);
    addEventListener('blur', onBlur);
    document.addEventListener('visibilitychange', onBlur);

    function hud(left) {
      const goal = stars3 ? stars3.find(t => t > score) : null;
      api.hud([[ch && ch.friend != null ? 'Friend: ' + fmt(ch.friend) : goal ? 'Score / ' + fmt(goal) : 'Score', fmt(score)], ['Caught', strikes + ' / ' + maxStrikes, strikes === maxStrikes - 1], ['Bell in', Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'), left <= 10]]);
    }

    function update(dt) {
      anim += dt; flash = Math.max(0, flash - dt * 2); shake = Math.max(0, shake - dt * 2.5); unlockPop = Math.max(0, unlockPop - dt);
      if (bonk) bonk.t += dt;
      if (say && (say.t -= dt) <= 0) say = null;
      floats.forEach(f => { f.t -= dt; f.y -= 26 * dt; }); floats = floats.filter(f => f.t > 0);
      bits.forEach(b => { b.t -= dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 420 * dt; }); bits = bits.filter(b => b.t > 0);
      updatePlanes(dt);
      if (prof.state === 'viva') { updateViva(dt); g.canvas.dataset.prof = prof.state; return; }
      clock += dt; prof.age += dt; prof.t -= dt;
      const dark = prof.state === 'dark';

      const was = active, held = hold ? hold.i : lastAct;
      rest.forEach((t, i) => { if (t > 0 && (rest[i] = t - dt) <= 0) KV.sfx('tap'); });
      updateHold(dt);
      active = !!hold && !hold.stowed;
      idle = active ? 0 : idle + dt; sinceGain += dt; chew = Math.max(0, chew - dt);
      if (active) { lastAct = hold.i; hideT = 0; if (!was && nodKeep) { streak = Math.max(streak, stash); nodKeep = false; } }
      else if (was) {
        const tucked = !!hold && hold.stowed;
        hideT = tucked ? 0 : hideOf(held); hiddenAt = clock + hideT; heldTell = false; stash = streak;
        if (tucked) { nodKeep = true; KV.sfx('tap'); }
        if (popAcc >= 3) float('+' + Math.round(popAcc), 180, 456, '#fff1cf', 14);
        popAcc = 0;
      } else hideT = Math.max(0, hideT - dt);
      if ((targetT -= dt) <= 0) newTarget();
      while (unlocked < ACTS.length && open(unlocked)) { if (unlockAt[unlocked] > 0) { unlockPop = 2.5; KV.sfx('coin'); float(ACTS[unlocked].name + '!', HOME[unlocked].x, HOME[unlocked].y - 34, '#f5b700'); } unlocked++; }

      if (prof.state === 'face' && prof.age >= C.caught.grace) {
        if (active || hideT > 0) caught();
        else if (closeDue) { closeDue = false; if (clock - hiddenAt <= C.closeCall.window) { tally.close++; gain(C.closeCall.bonus, 'Baal baal bache!'); KV.sfx('good'); } }
      }
      if (prof.state === 'face' && !prof.viva) {
        if (nod && !nod.done) { nod.e += dt; if (nod.e > C.nod.seconds) { nod.done = true; nodWait = C.nod.gap; } }
        else if (nod) { nodWait -= dt; if (nodWait <= 0 && prof.t > C.nod.seconds + 0.25 && prof.patrol) spawnNod(); }
        else if (prof.age >= C.nod.after && prof.t > C.nod.seconds * 0.8) spawnNod();
      }
      if (active) {
        actTime[lastAct] += dt; if (sinceGain < C.combo.window) streak += dt;
        const max = mult() >= comboMax;
        if (max && !wasMax) { float('Full combo x' + comboMax + '!', 180, 350); KV.sfx('coin'); }
        wasMax = max;
      } else if (idle > C.combo.grace && streak) { wasMax = false; streak = 0; }

      if (prof.state === 'board') {
        chalk.n += P.writeCharsPerSecond * dt;
        const line = LECTURE[chalk.li % LECTURE.length];
        if (chalk.n >= line.length + 4) { chalk.lines.push(line); chalk.li++; chalk.n = 0; if (chalk.lines.length >= 3) chalk.lines = []; }
        prof.x += KV.clamp(70 + Math.min(chalk.n, line.length) * 7.2 - prof.x, -90 * dt, 90 * dt);
        if (clock >= darkAt && prof.t > 0.4) { darkAt = Infinity; KV.sfx('lose'); float('LIGHT GAYI!', 180, 250, '#fff', 22); setState('dark', C.rare.seconds); }
        else if (prof.t <= 0) toTell();
      } else if (prof.state === 'dark') { if (prof.t <= 0) { speak('Light aa gayi. Kahan the hum?', 1.3); toBoard(true); } }
      else if (prof.state === 'tell') { if (prof.t <= 0) afterTell(); }
      else if (prof.state === 'face') { if (prof.t <= 0) { if (prof.viva) startViva(); else toBoard(sirR() < (LC.doubleTake == null ? P.doubleTake.chance : LC.doubleTake)); } }
      else if (prof.state === 'roll') { updateRoll(dt); if (prof.t <= 0) { roll = null; if (strikes >= maxStrikes) return finish(true); speak('Chalo, aage badhte hain.', 1); toBoard(); } }
      else if (prof.state === 'caught' && prof.t <= 0) { if (strikes >= maxStrikes) return finish(true); toBoard(); }

      if (clock >= period) return finish(strikes >= maxStrikes);
      const left = Math.max(0, Math.ceil(period - clock));
      if (left !== lastSec) { lastSec = left; if (left <= 5) KV.sfx('tick'); if (left === 10) speak(LC.exam ? 'Last 10 minutes. Dhaaga baandh lo.' : 'Bell is for me, not for you.', 1.6); }
      hud(left);
      g.canvas.dataset.prof = prof.state; g.canvas.dataset.next = prof.state === 'tell' ? prof.next : '';
      g.canvas.dataset.cue = revealed() ? 'shown' : roll && roll.hot ? roll.hot : '';
    }
    // For test bots only: what a player can see on screen.
    g.canvas._bb = () => ({ state: prof.state, next: prof.next, shown: revealed(), age: prof.age, nod: nod && !nod.done ? { f: nod.e / C.nod.seconds, a: nod.a, b: nod.b } : null, hot: roll ? roll.hot : '', open: [0, 1, 2, 3].map(i => open(i) && rest[i] <= 0), home: HOME, mouth: MOUTH, bench: BENCH, lane: LANE,
      target: target < 0 ? null : seats[target], prof: { x: prof.x }, planes: planes.length, hold: hold && { i: hold.i, stowed: hold.stowed, full: hold.full, at: hold.at, dir: hold.dir, loose: hold.loose, in: hold.in, x: hold.x, y: hold.y, pt: hold.path ? hold.path[Math.min(hold.path.length - 1, hold.n + 1)] : null, pull: hold.i ? null : [hold.x - hold.gx, hold.y - hold.gy] },
      viva: viva && { hx: viva.hx, hy: viva.hy, air: viva.air.map(a => ({ x: a.x, y: a.y, vy: a.vy, good: a.slot >= 0, w: a.w })) }, score, clock, strikes, active, ended, sorry, tally, actTime, mult: mult(), patrol: prof.patrol, hod: prof.hod });

    // Drawing
    const dot = (x, y, r, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); };
    const line = (x1, y1, x2, y2, w, c) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); };
    const pulseOf = f => calm ? 1 : 0.5 + Math.sin(anim * f) * 0.5;
    const coat = COATS[mode === 'endless' ? 5 : twist];

    function drawRoom() {
      ctx.fillStyle = '#e7d3a1'; ctx.fillRect(0, 0, W, 172);
      ctx.fillStyle = '#d2b97f'; ctx.fillRect(0, 160, W, 12);
      ctx.fillStyle = '#b8946a'; ctx.fillRect(0, 172, W, H - 172);
      D.rr(ctx, 18, 14, 284, 104, 5, '#6b4423'); D.rr(ctx, 24, 20, 272, 92, 3, '#1f4d3a');
      chalk.lines.forEach((s, i) => D.text(ctx, s, 34, 36 + i * 21, 14, 'rgba(255,255,255,.82)', 'left', 500));
      const cur = LECTURE[chalk.li % LECTURE.length].slice(0, Math.floor(chalk.n));
      D.text(ctx, cur, 34, 36 + chalk.lines.length * 21, 14, 'rgba(255,255,255,.95)', 'left', 500);
      D.text(ctx, info[0] + '  \u00b7  Sem III Sec B', 290, 102, 12, 'rgba(255,255,255,.55)', 'right', 500);
      D.rr(ctx, 120, 112, 44, 7, 2, '#8a5a2b'); D.rr(ctx, 126, 107, 14, 6, 2, '#d9d2c3');
      D.rr(ctx, 306, 94, 50, 20, 2, '#fff1cf'); D.text(ctx, 'SILENCE', 331, 105, 11, '#c2185b', 'center', 800);
      // wall clock fills up as the period runs out
      dot(331, 44, 21, '#06222a'); dot(331, 44, 18, '#fff1cf');
      ctx.fillStyle = '#e8327c'; ctx.beginPath(); ctx.moveTo(331, 44); ctx.arc(331, 44, 18, -Math.PI / 2, -Math.PI / 2 + KV.clamp(clock / period, 0, 1) * Math.PI * 2); ctx.fill();
      dot(331, 44, 2.5, '#06222a');
      D.text(ctx, 'BELL', 331, 76, 12, '#6b4423', 'center', 800);
      if (LC.mirror) {
        // a scooter mirror taped above the board: his eyes show up in it when he is watching
        const s = prof.state, watching = s === 'face' || s === 'viva', f = s === 'tell' && revealed() ? Math.min(1, (prof.age - prof.dur * readAt) / (prof.dur * (1 - readAt))) : watching ? 1 : 0;
        line(238, 14, 238, 6, 3, '#55524d'); D.rr(ctx, 210, 22, 76, 30, 12, '#55524d'); D.rr(ctx, 214, 25, 68, 24, 10, f ? '#dff3fa' : '#9cc6d6');
        if (f) { ctx.save(); ctx.beginPath(); ctx.roundRect(214, 25, 68, 24, 10); ctx.clip(); const ey = 60 - f * 23; dot(236, ey, 6, '#fff'); dot(260, ey, 6, '#fff'); dot(236, ey + 1, 2.8, '#06222a'); dot(260, ey + 1, 2.8, '#06222a'); line(228, ey - 8, 244, ey - 6, 2.4, '#06222a'); line(268, ey - 8, 252, ey - 6, 2.4, '#06222a'); ctx.restore(); }
        else if (s === 'tell') D.text(ctx, '. . .', 248, 36, 16, '#06222a', 'center', 800);
      }
      if (LC.hod) {
        D.rr(ctx, 338, 118, 22, 54, 2, '#6b4423'); dot(343, 148, 2, '#f5b700');
        const peek = prof.hod ? Math.min(1, prof.age * 6) : prof.state === 'tell' && prof.next === 'hod' ? 0.35 : 0;
        if (peek) { const hx = 362 - peek * 26; D.rr(ctx, hx - 11, 146, 22, 26, 6, '#1d2a3a'); D.rr(ctx, hx - 2, 148, 4, 14, 1, '#e8327c'); dot(hx, 136, 11, '#c98a5a'); dot(hx - 4, 135, 3.6, '#fff'); dot(hx + 4, 135, 3.6, '#fff'); dot(hx - 4.5, 135.5, 1.7, '#06222a'); dot(hx + 3.5, 135.5, 1.7, '#06222a'); line(hx - 8, 128, hx + 8, 128, 4, '#d9d2c3'); }
      }
    }

    function drawProf() {
      const s = prof.state, x = prof.x, front = s === 'caught' && !prof.hod || s === 'roll' || ((s === 'face' || s === 'viva') && !LC.mirror && !prof.hod);
      ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(x, 174, 20, 5, 0, 0, 7); ctx.fill();
      D.rr(ctx, x - 11, 142, 10, 32, 3, '#3a3d42'); D.rr(ctx, x + 1, 142, 10, 32, 3, '#3a3d42');
      D.rr(ctx, x - 15, 106, 30, 42, 8, '#dfe7ea'); D.rr(ctx, x - 12, 108, 24, 38, 6, coat);
      if (!front) {
        const tell = s === 'tell', shown = revealed(), real = prof.next !== 'fake', own = prof.next !== 'hod' && !LC.mirror;
        const turn = tell && shown && real && own ? Math.min(1, (prof.age - prof.dur * readAt) / (prof.dur * (1 - readAt))) : 0;
        if (!tell || !own) { const w = s === 'dark' ? 0 : Math.sin(anim * 22) * 4; line(x + 12, 114, x + 24, 92 + w, 6, '#dfe7ea'); dot(x + 25, 89 + w, 2.5, '#fff'); }
        else if (shown && !real) { const w = Math.sin(anim * 26) * 2.5; line(x + 12, 114, x + 22, 100, 6, '#dfe7ea'); line(x + 22, 100, x + 9 + w, 82, 6, '#dfe7ea'); dot(x + 8 + w, 80, 3.5, '#c98a5a'); }
        else if (turn) line(x + 12, 114, x + 20 - turn * 4, 100 + turn * 32, 6, '#dfe7ea');
        else { line(x + 12, 114, x + 24, 92, 6, '#dfe7ea'); dot(x + 25, 89, 2.5, '#fff'); }
        dot(x, 94, 13, '#55524d'); ctx.fillStyle = '#c98a5a'; ctx.beginPath(); ctx.ellipse(x, 87, 7, 5, 0, 0, 7); ctx.fill();
        if (turn) {
          // the face slides into view from his left shoulder: skin, then one lens of the glasses
          ctx.save(); ctx.beginPath(); ctx.arc(x, 94, 13, 0, 7); ctx.clip();
          dot(x - 26 + turn * 20, 95, 14, '#c98a5a');
          dot(x - 17 + turn * 11, 93, 4.5, '#fff'); dot(x - 18 + turn * 11, 93.5, 2, '#06222a');
          ctx.restore();
          ctx.strokeStyle = '#06222a'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x - 17 + turn * 11, 93, 5, 0, 7); ctx.stroke();
        }
        if (tell && own) {
          const hot = turn > 0, pop = hot ? 1 + turn * 0.35 + (calm ? 0 : Math.sin(anim * 30) * 0.05) : 1, bw = 46 * pop, bh = 26 * pop, byy = 60 - bh / 2;
          D.rr(ctx, x - bw / 2, byy - bh / 2, bw, bh, 12, hot ? '#e8327c' : '#fff1cf');
          ctx.fillStyle = hot ? '#e8327c' : '#fff1cf'; ctx.beginPath(); ctx.moveTo(x - 5, byy + bh / 2 - 1); ctx.lineTo(x + 5, byy + bh / 2 - 1); ctx.lineTo(x, byy + bh / 2 + 6); ctx.fill();
          D.text(ctx, hot ? '!!' : shown ? 'hmm?' : '. . .', x, byy + 1, hot ? 20 * pop : shown ? 14 : 18, hot ? '#fff1cf' : '#06222a', 'center', 800);
        }
        return;
      }
      const down = s === 'roll', angry = s === 'caught';
      if (down) { line(x - 13, 114, x - 6, 130, 6, '#dfe7ea'); line(x + 13, 114, x + 6, 130, 6, '#dfe7ea'); D.rr(ctx, x - 14, 120, 28, 20, 2, '#2d4f8b'); D.rr(ctx, x - 10, 124, 20, 5, 1, '#fff1cf'); }
      else if (angry || s === 'viva' || prof.viva) { line(x - 13, 114, x - 20, 134, 6, '#dfe7ea'); line(x + 12, 114, x + 30, 128, 6, '#dfe7ea'); dot(x + 32, 130, 3.5, '#c98a5a'); }
      else { line(x - 13, 114, x - 17, 136, 6, '#dfe7ea'); line(x + 13, 114, x + 17, 136, 6, '#dfe7ea'); }
      dot(x, 94, 13, '#c98a5a');
      ctx.fillStyle = '#55524d'; ctx.beginPath(); ctx.arc(x, 92, 13, Math.PI * 1.05, Math.PI * 1.35); ctx.arc(x, 92, 13, Math.PI * 1.65, Math.PI * 1.95); ctx.fill();
      const look = down ? 0 : Math.sin(prof.age * 5) * 2.2;
      dot(x - 5, 93, 4.5, '#fff'); dot(x + 5, 93, 4.5, '#fff');
      if (down) { line(x - 8, 95, x - 2, 95, 2, '#06222a'); line(x + 2, 95, x + 8, 95, 2, '#06222a'); }
      else { dot(x - 5 + look, 93.5, 2, '#06222a'); dot(x + 5 + look, 93.5, 2, '#06222a'); }
      ctx.strokeStyle = '#06222a'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x - 5, 93, 5, 0, 7); ctx.moveTo(x + 10, 93); ctx.arc(x + 5, 93, 5, 0, 7); ctx.stroke();
      if (angry) { line(x - 10, 85, x - 2, 88, 2.4, '#06222a'); line(x + 10, 85, x + 2, 88, 2.4, '#06222a'); }
      D.rr(ctx, x - 6, 100, 12, 3.5, 2, '#3a2a20');
      if (angry) D.text(ctx, '!', x, 68, 24, '#e8327c', 'center', 800);
    }
    // On patrol he walks down the aisle to the last bench and back.
    const walk = () => prof.patrol && prof.state === 'face' ? Math.sin(Math.PI * KV.clamp(prof.age / prof.dur, 0, 1)) : 0;
    function drawProfAt() {
      const p = walk(); if (!p) return drawProf();
      ctx.save(); ctx.translate(prof.x + (180 - prof.x) * p, 174 + p * 196); ctx.scale(1 + p * 0.9, 1 + p * 0.9); ctx.translate(-prof.x, -174); drawProf(); ctx.restore();
    }

    function back(x, y, s, shirt, long, facing) {
      D.rr(ctx, x - 13 * s, y, 26 * s, 24 * s, 8 * s, shirt);
      dot(x - 9 * s, y - 7 * s, 2.4 * s, '#c98a5a'); dot(x + 9 * s, y - 7 * s, 2.4 * s, '#c98a5a');
      dot(x, y - 8 * s, 9 * s, '#1d1410');
      if (long) D.rr(ctx, x - 4 * s, y - 6 * s, 8 * s, 20 * s, 4 * s, '#1d1410');
      if (!facing) return;
      dot(x, y - 6.5 * s, 7.6 * s, '#c98a5a');
      dot(x - 3 * s, y - 8 * s, 1.3 * s, '#06222a'); dot(x + 3 * s, y - 8 * s, 1.3 * s, '#06222a');
      ctx.fillStyle = '#06222a'; ctx.beginPath(); ctx.arc(x, y - 5 * s, 3.4 * s, 0, Math.PI); ctx.fill();
    }
    function drawClass() {
      rows.forEach(r => {
        D.rr(ctx, 14, r.y - 9 * r.s, W - 28, 10 * r.s, 3, '#8a5a2b');
        r.kids.forEach(kd => {
          const isT = open(0) && seats[target] === kd.seat && prof.state !== 'viva', whisper = prof.state === 'viva' && kd.seat === topper;
          const looking = isT || whisper || prof.state === 'caught' && prof.age > 0.25 + (kd.ph % 1) * 0.3;
          if (isT) {
            const wv = calm ? 0 : Math.sin(anim * 9) * 5, busy = hold && hold.i === 0;
            line(kd.x + 11 * r.s, r.y + 4, kd.x + 17 * r.s + wv, r.y - 26 * r.s, 5, '#c98a5a');
            ctx.strokeStyle = '#f5b700'; ctx.lineWidth = busy ? 4 : 2.5; ctx.setLineDash([7, 5]); ctx.lineDashOffset = -anim * 18; ctx.beginPath(); ctx.arc(kd.x, r.y - 6, 23 * r.s, 0, 7); ctx.stroke(); ctx.setLineDash([]);
          }
          if (whisper) { line(kd.x - 12 * r.s, r.y + 6, kd.x - 7 * r.s, r.y - 5 * r.s, 5, '#c98a5a'); ctx.strokeStyle = '#f5b700'; ctx.lineWidth = 2; [0, 1].forEach(i => { ctx.beginPath(); ctx.arc(kd.x, r.y - 2, 18 + i * 8 + (calm ? 0 : (anim * 14) % 8), 0.3, 2.8); ctx.stroke(); }); }
          back(kd.x, r.y + (looking ? Math.abs(Math.sin(anim * 11 + kd.ph)) * -2.5 : calm ? 0 : Math.sin(anim * 1.3 + kd.ph) * 1.2), r.s, kd.shirt, kd.long, looking);
        });
      });
    }

    function drawPlayer() {
      const a = active ? lastAct : -1, hiding = !active && hideT > 0, by = 404, busted = prof.state === 'caught', eating = a === 2 || chew > 0;
      const out = busted && strikes >= maxStrikes ? Math.max(0, prof.age - 0.8) * 300 : 0, lean = busted ? Math.min(1, prof.age * 5) * 10 : 0;
      const bx = 180 + out + (hiding && !calm ? Math.sin(anim * 70) * 2.5 : 0);
      const squash = bonk && bonk.hit ? Math.max(0, 1 - (bonk.t - C.caught.chalkSeconds) * 4) * 6 : 0;
      const hy = by - 17 + squash + (chew > 0 && !calm ? Math.sin(anim * 26) * 1.6 : 0);
      D.rr(ctx, 8, by - 26, W - 16, 15, 4, '#8a5a2b');
      const pass = hold && hold.i === 1 ? hold : null, goal = pass && pass.in ? pass.at + pass.dir : -1;
      BENCH.forEach((x, i) => {
        if (i === 2) return;
        const tall = i === 1 && up('tall'), s = tall ? 1.8 : 1.35;
        back(x + (x < 180 ? -lean : lean) * 0.6, by + (tall ? -4 : 2) + (goal === i && !calm ? Math.sin(anim * 12) * 2 : 0), s, ['#4a7bd0', '#7a5bb5', '', '#35b37a', '#e07a3f'][i], i === 3, !!pass || busted);
      });
      if (prof.state === 'viva') { line(bx - 20, by + 14, bx - 26, by - 14, 8, '#c98a5a'); }
      D.rr(ctx, bx - 26, by, 52, 50, 15, '#e8327c');
      D.text(ctx, String(C.rollNo), bx, by + 19, 17, '#fff1cf', 'center', 800);
      if (hold && !hold.stowed) line(bx + (hold.x < 180 ? -22 : 22), by + 10, bx + (hold.x < 180 ? -32 : 32), by + 32, 9, '#c98a5a');
      dot(bx - 17, hy + 1, 4.5, '#c98a5a'); dot(bx + 17, hy + 1, 4.5, '#c98a5a');
      const nodY = nod && nod.done && nod.ok ? Math.max(0, Math.sin((C.nod.gap - nodWait) * 18)) * 5 : 0;
      dot(bx, hy + nodY, 17, '#1d1410');
      if (eating) {
        // turns round to eat: the closer the food, the wider the mouth
        const near = hold && hold.i === 2 && hold.full ? KV.clamp(1 - (Math.hypot(hold.x - MOUTH.x, hold.y - MOUTH.y) - 30) / 90, 0, 1) : 0;
        dot(bx, hy + 3, 14, '#c98a5a'); dot(bx - 5, hy - 2, 2, '#06222a'); dot(bx + 5, hy - 2, 2, '#06222a');
        ctx.fillStyle = '#5a2330'; ctx.beginPath(); ctx.ellipse(bx, hy + 9, 4 + near * 4, 1.5 + near * 6, 0, 0, 7); ctx.fill();
        if (hold && hold.i === 2 && hold.full) { ctx.strokeStyle = '#f5b700'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(bx, hy + 5, 25 + pulseOf(8) * 4, 0, 7); ctx.stroke(); }
      }
      if (hiding || busted) { dot(bx - 26, hy - 12, 3, '#9fd8ef'); dot(bx + 27, hy - 6, 3, '#9fd8ef'); }
      if (prof.state === 'face' && a < 0 && !hiding) { ctx.strokeStyle = '#f5b700'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(bx, hy - 24 + (calm ? 0 : Math.sin(anim * 4) * 1.5), 13, 4, 0, 0, 7); ctx.stroke(); }
      if (pass) {
        // the lane under the bench, and the next pair of hands
        ctx.setLineDash([3, 7]); line(BENCH[0], LANE, BENCH[4], LANE, 3, 'rgba(255,241,207,.75)'); ctx.setLineDash([]);
        const to = !pass.in ? 2 : pass.loose ? pass.at : goal, r = 15 + pulseOf(8) * 4;
        ctx.strokeStyle = '#f5b700'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(BENCH[to], LANE, r, 0, 7); ctx.stroke();
        if (pass.in && !pass.loose) { const ax = BENCH[pass.at] + pass.dir * 38; line(ax - pass.dir * 7, LANE - 7, ax, LANE, 3.5, '#f5b700'); line(ax - pass.dir * 7, LANE + 7, ax, LANE, 3.5, '#f5b700'); }
        if (pass.loose) chitAt(BENCH[pass.at], LANE);
      }
      if (bonk) {
        // sir's chalk, thrown with thirty years of practice
        const f = Math.min(1, bonk.t / C.caught.chalkSeconds);
        if (f < 1) { ctx.save(); ctx.translate(prof.x + 30 + (bx - prof.x - 30) * f, 128 + (hy - 14 - 128) * f - Math.sin(f * Math.PI) * 46); ctx.rotate(bonk.t * 26); D.rr(ctx, -5, -2, 10, 4, 1, '#fff'); ctx.restore(); }
        else if (!bonk.hit) { bonk.hit = true; KV.sfx('tap'); float('TAK!', bx + 66, hy - 30, '#fff', 20); [0, 1, 2].forEach(() => { const st = KV.pick(seats.slice(5)); float(KV.pick(GIGGLES), st.x, st.y, '#fff1cf', 14); }); }
      }
    }

    // ---- things on the desk
    function chitAt(x, y) { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.15); D.rr(ctx, -13, -10, 26, 20, 2, '#fff1cf'); line(-13, -9, 0, 1, 1.5, '#b9a67c'); line(13, -9, 0, 1, 1.5, '#b9a67c'); dot(0, 3, 3.4, '#e8327c'); ctx.restore(); }
    function planeShape(x, y, a, s) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
      const tri = (p, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[2], p[3]); ctx.lineTo(p[4], p[5]); ctx.fill(); };
      tri([22, 0, -16, -15, -9, -2], '#fff'); tri([22, 0, -16, 15, -9, 2], '#d5e3ea'); tri([22, 0, -9, -3, -15, 3], '#9fb6c2'); ctx.restore();
    }
    function drawPlane(p) {
      const f = Math.min(1, p.e / p.d), x = p.x0 + (p.x1 - p.x0) * f, y = p.y0 + (p.y1 - p.y0) * f, lift = Math.sin(f * Math.PI) * 26, a = Math.atan2(p.y1 - p.y0, p.x1 - p.x0);
      ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(x, y + 8, 12, 4, 0, 0, 7); ctx.fill();
      for (let i = 1; i < 4; i++) dot(x - Math.cos(a) * i * 15, y - lift - Math.sin(a) * i * 15, 3 - i * 0.6, 'rgba(255,255,255,.6)');
      planeShape(x, y - lift, a, 1.15 - f * 0.35);
    }
    const tri = (x, y, c, s) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x - 9 * s, y + 7 * s); ctx.lineTo(x + 9 * s, y + 7 * s); ctx.lineTo(x, y - 9 * s); ctx.fill(); };
    function bite(x, y) { tri(x, y, '#c98a2f', 1.25); tri(x, y + 1, '#f0bd55', 0.95); dot(x - 2, y + 3, 1.6, '#8a5a1b'); dot(x + 3, y + 1, 1.4, '#8a5a1b'); }
    function tiffin(x, y, n) {
      ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.beginPath(); ctx.ellipse(x, y + 25, 40, 8, 0, 0, 7); ctx.fill();
      D.rr(ctx, x - 40, y - 20, 80, 46, 15, '#8f9ba2'); D.rr(ctx, x - 36, y - 23, 72, 42, 14, '#dfe7ea'); D.rr(ctx, x - 31, y - 18, 62, 32, 10, '#aab4ba');
      for (let i = 0; i < n; i++) bite(x - 20 + (i % 3) * 20, y - 6 + Math.floor(i / 3) * 13);
    }
    function notebook(x, y) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(-0.07);
      D.rr(ctx, -37, -29, 74, 60, 4, '#2d4f8b'); D.rr(ctx, -33, -27, 68, 54, 3, '#fff8e6');
      for (let i = 0; i < 4; i++) line(-26, -16 + i * 11, 28, -16 + i * 11, 1, '#9cc6d6');
      ctx.strokeStyle = '#2d4f8b'; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i <= 40; i++) ctx.lineTo(-24 + i * 1.15, -18 + Math.sin(i * 0.9) * 4); ctx.stroke();
      line(20, 20, 33, -4, 5, '#f5b700'); line(18, 24, 20, 20, 3, '#06222a'); ctx.restore();
    }
    function hand(x, y, s) {
      line(x + 13 * s, y + 24 * s, x + 24 * s, y + 52 * s, 20 * s, '#e8327c'); line(x + 5 * s, y + 10 * s, x + 14 * s, y + 27 * s, 17 * s, '#c98a5a');
      dot(x + 4 * s, y + 8 * s, 11 * s, '#c98a5a'); line(x - 7 * s, y + 1 * s, x - 2 * s, y + 7 * s, 6 * s, '#d99a6a'); line(x + 1 * s, y - 4 * s, x + 2 * s, y + 5 * s, 6 * s, '#d99a6a'); line(x + 9 * s, y - 3 * s, x + 7 * s, y + 5 * s, 6 * s, '#d99a6a');
    }
    // A see-through hand shows the move for anything you have never tried.
    function drawGhost() {
      if (hold || !['board', 'dark'].includes(prof.state) || idle < 0.9) return;
      const todo = [2, 0, 1, 3].filter(i => open(i) && rest[i] <= 0 && !save.tried[i]); if (!todo.length) return;
      const i = todo[Math.floor(anim / 2) % todo.length], f = (anim / 2) % 1, e = Math.min(1, f * 1.35), h = HOME[i]; let x, y;
      ctx.globalAlpha = 0.85 * Math.min(1, (1 - f) * 5);
      if (i === 2) { x = h.x + (MOUTH.x - h.x) * e; y = h.y + (MOUTH.y - h.y) * e; bite(x, y - 6); }
      else if (i === 0) { const t = seats[target], ang = Math.atan2(h.y - t.y - 20, h.x - t.x), p = Math.min(1, f * 2) * 52; x = h.x + Math.cos(ang) * p; y = h.y + Math.sin(ang) * p; if (f > 0.55) { const q = (f - 0.55) / 0.45; planeShape(h.x + (t.x - h.x) * q, h.y + (t.y + 20 - h.y) * q, ang + Math.PI, 0.9); } }
      else if (i === 1) { const a = Math.min(1, e * 2.5), b = Math.max(0, (e - 0.4) / 0.6); x = h.x + (180 - h.x) * a + 144 * b; y = h.y + (LANE - h.y) * a; chitAt(x, y - 4); }
      else { x = 30 + e * 90; y = h.y + Math.sin(e * 12) * 12; }
      hand(x, y, 0.95); ctx.globalAlpha = 1;
    }

    function drawDesk() {
      const s = prof.state, tuck = hold && hold.i !== 0, hot = s === 'tell' && active;
      ctx.fillStyle = '#a9713c'; ctx.fillRect(0, ROOM, W, H - ROOM);
      ctx.fillStyle = '#b97f47'; ctx.fillRect(0, ROOM + 4, W, 34); ctx.fillStyle = 'rgba(80,45,15,.22)'; [[0, 494, 250], [90, 521, 270], [0, 551, 180], [230, 562, 130]].forEach(([x, y, w]) => ctx.fillRect(x, y, w, 2));
      D.text(ctx, '47 was here', 208, 566, 12, 'rgba(70,38,10,.55)', 'left', 700);
      ctx.fillStyle = '#4a2c12'; ctx.fillRect(0, DRAWER, W, H - DRAWER); ctx.fillStyle = '#6b4423'; ctx.fillRect(0, DRAWER - 3, W, 4);
      if (s === 'viva') return drawViva();
      const book = hold && hold.i === 3 && !hold.stowed;
      ACTS.forEach((a, i) => {
        if (!open(i) || (hold && hold.i === i && i !== 2)) return;
        const h = HOME[i], pop = unlockPop > 0 && i === unlocked - 1 ? 1 + Math.max(0, unlockPop - 2.1) * 1.2 : 1, dim = s === 'face' || s === 'caught';
        if (dim) return;
        ctx.save(); ctx.translate(h.x, h.y); ctx.scale(pop, pop); ctx.translate(-h.x, -h.y);
        if (!hold && !save.tried[i] && !calm) { ctx.fillStyle = 'rgba(255,241,207,' + 0.32 * pulseOf(6) + ')'; ctx.beginPath(); ctx.ellipse(h.x, h.y, 46, 36, 0, 0, 7); ctx.fill(); }
        if (rest[i] > 0 && i !== 2) ctx.globalAlpha = 0.3;
        if (i === 0) planeShape(h.x, h.y, -Math.PI / 2, 1.3); else if (i === 1) { chitAt(h.x + 5, h.y + 5); chitAt(h.x, h.y); } else if (i === 2) tiffin(h.x, h.y, rest[2] > 0 ? Math.floor(bitesLeft * (1 - rest[2] / C.activities[2].rest)) : bitesLeft - (hold && hold.i === 2 && hold.full ? 1 : 0)); else notebook(h.x, h.y);
        ctx.globalAlpha = 1;
        if (rest[i] > 0) { const f = 1 - rest[i] / C.activities[i].rest; ctx.strokeStyle = 'rgba(6,34,42,.5)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(h.x, h.y, 17, 0, 7); ctx.stroke(); ctx.strokeStyle = '#f5b700'; ctx.beginPath(); ctx.arc(h.x, h.y, 17, -Math.PI / 2, -Math.PI / 2 + f * Math.PI * 2); ctx.stroke(); }
        if (fine && !hold && rest[i] <= 0) { dot(h.x + (i > 1 ? 34 : 24), h.y - 24, 9, '#06222a'); D.text(ctx, String(i + 1), h.x + (i > 1 ? 34 : 24), h.y - 23, 13, '#f5b700', 'center', 800); }
        ctx.restore();
      });
      if (book) {
        const h = hold, K = C.copy, stroke = (from, to, w, c) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); for (let i = from; i < to; i++) ctx.lineTo(h.path[i].x, h.path[i].y); ctx.stroke(); };
        D.rr(ctx, 4, ROOM + 3, W - 8, DRAWER - ROOM - 8, 6, '#2d4f8b'); D.rr(ctx, 9, ROOM + 6, W - 18, DRAWER - ROOM - 14, 4, '#fff8e6');
        for (let y = 486; y < 570; y += 14) line(12, y, W - 12, y, 1, 'rgba(120,175,200,.55)');
        stroke(0, h.path.length, 13, 'rgba(245,183,0,.32)'); stroke(0, h.path.length, 2.5, 'rgba(90,90,110,.5)'); if (h.n) stroke(0, h.n, 5, '#1f3f86');
        const nx = h.path[Math.min(h.n, h.path.length - 1)], off = h.n > 0 && Math.hypot(nx.x - h.x, nx.y - h.y) > K.tolerance + 10;
        ctx.strokeStyle = off ? '#e8327c' : '#f5b700'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(nx.x, nx.y, 10 + pulseOf(9) * 4, 0, 7); ctx.stroke();
        line(h.x, h.y, h.x + 16, h.y - 30, 6, '#f5b700'); line(h.x, h.y, h.x + 3, h.y - 6, 4, '#06222a'); hand(h.x + 10, h.y - 18, 0.8);
      }
      // under the desk
      const glow = tuck && (hot || hold.stowed);
      if (glow) { ctx.fillStyle = hold.stowed ? '#35b37a' : pulseOf(14) > 0.5 ? '#f5b700' : '#8a5a1b'; ctx.fillRect(0, DRAWER, W, H - DRAWER); }
      if (tuck) [60, 180, 300].forEach(x => { const y = 586 + (calm ? 0 : Math.sin(anim * 10) * 2), c = glow ? '#06222a' : '#d2b97f'; line(x - 8, y, x, y + 6, 3, c); line(x + 8, y, x, y + 6, 3, c); });
      if (s === 'face' || s === 'caught') return drawInnocent();
      D.text(ctx, hold && hold.stowed ? 'chhupa hua' : 'desk ke neeche', tuck ? 120 : 180, 590, 12, glow ? '#06222a' : 'rgba(255,241,207,.6)', 'center', 800);
      if (hold && !hold.stowed && !book) {
        const h = hold;
        if (h.i === 0) {
          const p = pullOf(h), to = landing(h), px = HOME[0].x + p.dx * p.k, py = HOME[0].y + p.dy * p.k, a = p.len > 4 ? Math.atan2(-p.dy, -p.dx) : -Math.PI / 2;
          line(HOME[0].x - 26, HOME[0].y, px, py, 2, 'rgba(255,241,207,.6)'); line(HOME[0].x + 26, HOME[0].y, px, py, 2, 'rgba(255,241,207,.6)');
          if (to.ok) {
            const T = seats[target], good = Math.hypot(to.x - T.x, to.y - T.y - 20) < C.plane.hitRadius, sir = to.y < 176, c = sir ? '#e8327c' : good ? '#35d07f' : '#fff1cf';
            for (let i = 1; i < 11; i++) { const f = i / 11; dot(HOME[0].x + (to.x - HOME[0].x) * f, HOME[0].y + (to.y - HOME[0].y) * f - Math.sin(f * Math.PI) * 26, 3, c); }
            ctx.strokeStyle = c; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.ellipse(to.x, to.y, 15, 10, 0, 0, 7); ctx.moveTo(to.x - 5, to.y); ctx.lineTo(to.x + 5, to.y); ctx.stroke();
          }
          planeShape(px, py, a, 1.35); hand(px + 6, py + 12, 0.85);
        } else if (h.i === 1) { if (!h.loose) chitAt(h.x, h.y - 6); hand(h.x, h.y + 2, 0.85); }
        else { if (h.full) bite(h.x, h.y - 8); hand(h.x, h.y, 0.85); }
      }
      drawGhost();
    }

    // The desk while sir is looking: hands folded, one big thing to tap.
    function drawInnocent() {
      const { x, y, w, h } = PANEL, s = prof.state, cx = W / 2;
      if (s === 'caught') {
        const out = strikes >= maxStrikes, need = C.caught.sorryTaps;
        D.rr(ctx, x, y, w, h, 12, '#c2185b');
        D.text(ctx, warned ? 'Sirf warning' : 'Strike ' + strikes + ' of ' + maxStrikes, cx, y + 20, 18, '#fff', 'center', 800);
        if (out) D.text(ctx, LC.exam ? 'Paper cancel. Bahar chalo.' : 'Bag uthao. Corridor mein milte hain.', cx, y + 64, 17, '#fff', 'center', 700);
        else if (sorry >= need) { D.text(ctx, 'Maaf kiya.', cx, y + 56, 24, '#f5b700', 'center', 800); D.text(ctx, ACTS[lastAct].zabt, cx, y + 86, 15, '#fff', 'center', 700); }
        else {
          const b = calm ? 0 : Math.abs(Math.sin(anim * 9)) * 4; D.rr(ctx, 78, y + 36 + b, 204, 40, 12, '#fff1cf'); D.text(ctx, 'SORRY SIR! TAP TAP', cx, y + 57 + b, 19, '#c2185b', 'center', 800);
          for (let i = 0; i < need; i++) D.rr(ctx, cx - need * 15 + i * 30 + 4, y + 90, 22, 14, 5, i < sorry ? '#f5b700' : 'rgba(6,34,42,.55)');
        }
        return;
      }
      D.rr(ctx, x, y, w, h, 12, '#06222a');
      if (!nod || prof.viva || nodWait > 5) { D.rr(ctx, cx - 42, y + 34, 84, 50, 4, '#fff8e6'); line(cx, y + 34, cx, y + 84, 2, '#b9a67c'); dot(cx - 52, y + 72, 12, '#c98a5a'); dot(cx + 52, y + 72, 12, '#c98a5a'); return; }
      const f = Math.min(1, nod.e / C.nod.seconds), tx = x + 16, tw = w - 32, ty = y + 62;
      D.text(ctx, nod.done ? (nod.ok ? 'Sharif baccha. Combo bach gaya.' : '...') : 'TAP on yellow to nod', cx, y + 28, 18, nod.done && nod.ok ? '#f5b700' : '#fff1cf', 'center', 800);
      D.rr(ctx, tx, ty - 14, tw, 30, 15, '#0f4857'); D.rr(ctx, tx + tw * nod.a, ty - 14, tw * (nod.b - nod.a), 30, 15, nod.done && !nod.ok ? '#6b5a1a' : '#f5b700');
      if (!nod.done) { dot(tx + tw * f, ty + 1, 17, '#06222a'); dot(tx + tw * f, ty + 1, 13, '#fff'); }
    }

    function drawViva() {
      const v = viva; if (!v) return;
      v.air.forEach(a => {
        if (a.slot < 0) { D.rr(ctx, a.x - a.w / 2, a.y - 14, a.w, 28, 14, '#e8327c'); D.text(ctx, a.s, a.x, a.y + 1, 13, '#fff', 'center', 800); }
        else { dot(a.x, a.y, 18, '#06222a'); dot(a.x, a.y, 16, '#f5b700'); D.text(ctx, a.s, a.x, a.y + 1, 21, '#06222a', 'center', 800); }
      });
      const w = v.dazed && !calm ? Math.sin(anim * 50) * 4 : 0, r = C.viva.reach;
      ctx.strokeStyle = v.dazed ? '#e8327c' : 'rgba(255,241,207,.9)'; ctx.lineWidth = 3; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.arc(v.hx + w, v.hy, r - 6, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      hand(v.hx + w - 2, v.hy, 1.15);
    }

    // One slim line above the desk: combo, the tell, roll call, viva slots.
    function drawBar() {
      const s = prof.state, { x, y, w, h } = BAR, mid = y + h / 2 + 1, cx = W / 2;
      const box = (c, y0, h0) => D.rr(ctx, x, y0 || y, w, h0 || h, 7, c), fill = (f, c) => { ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 7); ctx.clip(); ctx.fillStyle = c; ctx.fillRect(x, y + h - 6, w * KV.clamp(f, 0, 1), 6); ctx.restore(); };
      if (s === 'viva' && viva) {
        const n = viva.word.length, st = 34; box('#06222a');
        viva.word.forEach((c, i) => { const bx = cx - n * st / 2 + i * st + 2, got = viva.got[i]; D.rr(ctx, bx, y + 2, 30, 21, 5, got ? '#f5b700' : '#0f4857'); if (got) D.text(ctx, c, bx + 15, y + 13, 18, '#06222a', 'center', 800); });
        return fill(viva.t / viva.secs, viva.t < 2 ? '#e8327c' : '#35b37a');
      }
      if (s === 'roll') {
        if (roll.hot) {
          const me = roll.hot === 'mine', p = pulseOf(12) > 0.5; box(me ? (p ? '#f5b700' : '#ffd95e') : p ? '#35b37a' : '#6fd3a2', 414, 52);
          D.text(ctx, me ? 'TAP!  PRESENT SIR!' : 'TAP!  BUNTY KI PROXY!', cx, 441, 24, '#06222a', 'center', 800); return;
        }
        box(roll.missed ? '#e8327c' : roll.answered ? '#35b37a' : '#06222a');
        return D.text(ctx, roll.missed ? 'Absent.' : roll.answered ? 'Present lag gayi. Kaand safe hai.' : 'Tap here when he calls ' + C.rollNo + (roll.friend >= 0 && !roll.friendDone ? ' or ' + (roll.first + roll.friend) : ''), cx, mid, 15, roll.answered && !roll.missed ? '#06222a' : '#fff1cf', 'center', 800);
      }
      if (s === 'caught') { box('#c2185b'); return D.text(ctx, 'PAKDE GAYE!', cx, mid, 19, '#fff', 'center', 800); }
      if (s === 'face') { box('#06222a'); return D.text(ctx, (prof.hod ? visitor : who) + ' dekh rahe hain. Sharif bano.', cx, mid, 15, '#ff9d8a', 'center', 800); }
      if (s === 'dark') { box('#f5b700'); D.text(ctx, 'LIGHT GAYI!  Sab safe. x2', cx, mid - 2, 17, '#06222a', 'center', 800); return fill(prof.t / prof.dur, '#06222a'); }
      if (s === 'tell') {
        const warm = active || hideT > 0, shown = revealed(), real = prof.next !== 'fake', hot = shown && real;
        box(hot ? '#c2185b' : warm ? (pulseOf(12) > 0.5 ? '#f5b700' : '#ffd95e') : '#3a2f0a');
        const msg = prof.next === 'hod' && shown ? 'THAK THAK!  ' + visitor.toUpperCase() + '!' : prof.next === 'patrol' ? 'Kadmon ki awaaz!  Chhodo!' : hot ? (warm ? 'MUD RAHE HAIN!  CHHODO!' : 'Mud rahe hain. Shh.') : shown ? (warm ? 'Sirf khujli. Lage raho.' : 'Fake-out tha.') : warm ? (training() ? 'CHALK RUKI!  LET GO!' : 'Chalk ruki!  Chhodo?') : 'Chalk ruki... shh.';
        D.text(ctx, msg, cx, mid - 2, 17, hot ? '#fff' : warm ? '#06222a' : '#f5b700', 'center', 800); return fill(prof.t / prof.dur, hot ? '#fff1cf' : '#e8327c');
      }
      box('#06222a');
      const m = mult(), f = (m - 1) / (comboMax - 1); if (f > 0) fill(f, '#f5b700');
      D.text(ctx, f > 0 ? 'combo x' + m.toFixed(1) : hideT > 0 ? 'Chhupa rahe ho...' : who + ' likh rahe hain. Shuru!', cx, mid - (f > 0 ? 3 : 0), 16, active ? '#f5b700' : '#fff1cf', 'center', 800);
    }

    function drawCard() {
      const t = C.intro.cardSeconds - clock; if (t <= 0 || (LC.intro && !save.played)) return;
      ctx.globalAlpha = Math.min(1, t * 2.5);
      D.rr(ctx, 16, 6, W - 32, 122, 12, '#fff1cf'); ctx.lineWidth = 4; D.rr(ctx, 16, 6, W - 32, 122, 12, null, '#06222a');
      D.text(ctx, mode === 'level' ? 'LECTURE ' + (lv + 1) + ' OF ' + N + '  \u00b7  ' + info[0].toUpperCase() : mode === 'daily' ? 'DAILY LECTURE  \u00b7  ' + dayLabel().toUpperCase() : ch ? 'FRIEND CHALLENGE' : 'EXTRA CLASS  \u00b7  ENDLESS', W / 2, 26, 14, '#c2185b', 'center', 800);
      D.text(ctx, info[1] + '  \u00b7  ' + info[2], W / 2, 50, 21, '#06222a', 'center', 800);
      const words = info[3].split(' '), lines = ['']; ctx.font = '700 15px "Baloo 2", system-ui, sans-serif';
      words.forEach(wd => { const l = lines[lines.length - 1], n = l ? l + ' ' + wd : wd; if (ctx.measureText(n).width > W - 64 && l) lines.push(wd); else lines[lines.length - 1] = n; });
      lines.slice(0, 2).forEach((l, i) => D.text(ctx, l, W / 2, 74 + i * 17 - (lines.length > 1 ? 4 : 0), 15, '#06222a', 'center', 700));
      D.text(ctx, stars3 ? 'Pass ' + fmt(stars3[0]) + '  \u00b7  2 stars ' + fmt(stars3[1]) + '  \u00b7  3 stars ' + fmt(stars3[2]) : ch ? (ch.friend == null ? 'Your friend gets this exact lecture.' : 'Your friend made ' + fmt(ch.friend) + '. Beat it.') : mode === 'endless' ? 'Three strikes and it is over. Best: ' + fmt(save.endless) : 'Same lecture for everyone today. One score to beat.', W / 2, 112, 14, '#0a3440', 'center', 800);
      ctx.globalAlpha = 1;
    }

    function draw() {
      ctx.save();
      if (shake > 0) ctx.translate(KV.rand(-5, 5) * shake, KV.rand(-4, 4) * shake);
      const p = walk();
      drawRoom(); if (!p) drawProf(); drawClass(); if (p) drawProfAt(); drawPlayer();
      planes.forEach(drawPlane);
      if (prof.state === 'dark') { ctx.fillStyle = 'rgba(4,12,20,.72)'; ctx.fillRect(0, 0, W, ROOM); D.text(ctx, 'Generator chalu karo koi!', W / 2, 150, 15, '#fff1cf', 'center', 800); }
      if (say) { D.banner(ctx, say.s, W, 196, say.hot ? '#f5b700' : '#fff1cf', '#06222a'); ctx.fillStyle = say.hot ? '#f5b700' : '#fff1cf'; ctx.beginPath(); ctx.moveTo(prof.x - 6, 182); ctx.lineTo(prof.x + 6, 182); ctx.lineTo(prof.x, 174); ctx.fill(); }
      drawCard();
      ctx.restore();
      const s = prof.state;
      if (s === 'face' || s === 'caught' || s === 'viva') { ctx.strokeStyle = 'rgba(232,50,124,' + (calm ? 0.7 : 0.55 + Math.sin(anim * 10) * 0.2) + ')'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, W - 8, ROOM - 8); }
      else if (s === 'tell') { ctx.strokeStyle = 'rgba(245,183,0,' + (calm ? 0.7 : 0.45 + Math.sin(anim * 18) * 0.25) + ')'; ctx.lineWidth = 4 + 6 * (1 - prof.t / prof.dur); ctx.strokeRect(4, 4, W - 8, ROOM - 8); }
      drawBar(); drawDesk();
      bits.forEach(b => { ctx.globalAlpha = Math.min(1, b.t * 4); dot(b.x, b.y, 2.6, b.c); }); ctx.globalAlpha = 1;
      if (flash > 0) { ctx.fillStyle = 'rgba(232,50,124,' + flash * 0.45 + ')'; ctx.fillRect(0, 0, W, ROOM); }
      floats.forEach(f => {
        ctx.globalAlpha = Math.min(1, f.t * 2); ctx.font = '800 ' + f.z + 'px "Baloo 2", system-ui, sans-serif';
        const w = ctx.measureText(f.s).width + 14, x = KV.clamp(f.x, w / 2 + 6, W - w / 2 - 6);
        D.rr(ctx, x - w / 2, f.y - f.z * 0.75, w, f.z * 1.5, f.z * 0.6, 'rgba(6,34,42,.82)'); D.text(ctx, f.s, x, f.y, f.z, f.c, 'center', 800);
        ctx.globalAlpha = 1;
      });
    }

    newTarget(); toBoard(); hud(period);
    // A friend's round runs on a fixed step, so the same seed plays the same on every phone.
    let acc = 0;
    const loop = KV.loop(dt => { if (document.hidden) return; if (ch) for (acc += dt; acc >= C.challenge.step && !ended; acc -= C.challenge.step) update(C.challenge.step); else if (!ended) update(dt); if (!ended) draw(); });
    return {
      destroy() {
        ended = true; loop.stop(); keys.dispose(); removeEventListener('blur', onBlur); document.removeEventListener('visibilitychange', onBlur);
        g.canvas.removeEventListener('pointerdown', onDown); g.canvas.removeEventListener('pointerup', onUp); g.canvas.removeEventListener('pointercancel', onUp); g.canvas.removeEventListener('contextmenu', onMenu); g.canvas.removeEventListener('pointermove', onMove);
        g.canvas.remove();
      }
    };
  }

  KV.games.backbench = {
    name: 'Backbench Kalesh', deva: '\u092a\u094d\u0930\u0949\u0915\u094d\u0938\u0940',
    tagline: 'Last bench, first in kaand. Throw, pass, eat and copy behind sir\u2019s back for a whole semester.',
    how: ['Grab things off your desk while sir writes. Pull back and release the plane at the friend waving, drag the chit from friend to friend, drag food to your mouth, trace the lines in the notebook.', 'Chalk stops? Let go, or slide it under the desk to keep your combo. If he only scratches his head, it was a fake-out.', 'While he stares, tap when the dot is on yellow to nod. In a viva, drag your hand to catch the topper\u2019s letters and dodge the pink whispers.', 'Ten lectures, each sir with his own habit. Say Present on 47: you need 75% attendance for the exam.'],
    controls: 'Drag things with a thumb or mouse. Keys: hold 1 to 4 to grab, arrows to move or aim, Space to slide it under the desk, let go to drop or throw. Enter to nod, say sorry or say Present.',
    scoreLabel: 'points', skipIntro: true,
    versus: true, versusUnit: 'points',
    versusHow: ['Grab things off your desk while sir writes. Throw the plane, pass the chit, eat, copy: everything pays.', 'Chalk stops? Let go. If he only scratches his head, it was a fake-out.', 'Tap on yellow to nod, tap on 47 to say Present, and drag your hand to catch the letters in the viva.'],
    progress() { const s = load(); return !s.played ? '' : (s.stars[N - 1] ? 'Semester cleared' : 'Lecture ' + s.unlocked + ' of ' + N) + ' \u00b7 ' + starTotal(s) + (starTotal(s) === 1 ? ' star' : ' stars'); },
    stars() { return starTotal(load()); },
    _next(p) { pending = p; },
    create(stage, api) {
      const C = api.config, save = load(), root = KV.el('div', 'backbench-root');
      let round = null;
      stage.appendChild(root);
      const menu = KV.el('div', 'backbench-menu'); menu.hidden = true; root.appendChild(menu);
      const btn = (cls, html, fn, off) => { const b = KV.el('button', cls, html); b.type = 'button'; if (off) b.disabled = true; else b.addEventListener('click', () => { KV.sfx('tap'); fn(); }); return b; };
      const starsHtml = n => '<span class="backbench-stars" aria-label="' + n + ' of 3 stars">' + [0, 1, 2].map(i => '<i' + (i < n ? ' class="on"' : '') + '></i>').join('') + '</span>';
      const show = (...nodes) => { menu.hidden = false; menu.innerHTML = ''; menu.append(...nodes); menu.scrollTop = 0; const f = menu.querySelector('.backbench-go'); if (f && f.focus) f.focus({ preventScroll: true }); };
      const menuHud = () => api.hud([['Canteen credits', fmt(save.credits)], ['Attendance', pct(attendance(save)), !examOpen(save)], ['Stars', starTotal(save) + ' / ' + N * 3]]);
      function go(mode, level, seed) {
        if (round) round.destroy();
        menu.hidden = true; menu.innerHTML = '';
        round = playRound(root, api, save, mode, level, mode === 'daily' ? 'bb' + dayKey() : mode === 'challenge' ? 'bbc' + seed : null,
          mode === 'challenge' ? { seed, friend: api.challenge && api.challenge.seed === seed ? api.challenge.score : null } : null);
      }
      const extras = () => clearedN(save) >= C.endless.unlockAfter;
      const head = (t, sub) => KV.el('div', 'backbench-head', '<h4>' + t + '</h4>' + (sub ? '<p>' + sub + '</p>' : ''));

      function home() {
        menuHud();
        const att = attendance(save), cur = Math.min(save.unlocked, N) - 1, done = !!save.stars[N - 1], gate = cur === N - 1 && !examOpen(save);
        const bar = KV.el('div', 'backbench-att' + (examOpen(save) ? '' : ' backbench-low'), '<span>Attendance ' + pct(att) + '</span><div><i style="width:' + Math.round(att * 100) + '%"></i><b></b></div><span>75% for the exam</span>');
        const main = gate ? btn('btn backbench-go', 'Detained list: replay a lecture and say Present', () => {}, true)
          : done ? btn('btn backbench-go', 'Extra class (endless)<small>Best ' + fmt(save.endless) + '</small>', () => go('endless'))
          : btn('btn backbench-go', (save.best[cur] || save.stars[cur] ? 'Lecture ' : 'Continue: Lecture ') + (cur + 1) + '<small>' + LECTURES[cur][1] + ' \u00b7 ' + LECTURES[cur][2] + '</small>', () => go('level', cur));
        const grid = KV.el('div', 'backbench-grid');
        LECTURES.forEach((l, i) => {
          const locked = i >= save.unlocked || (i === N - 1 && !examOpen(save));
          const b = btn('backbench-lv' + (i === cur && !done ? ' backbench-cur' : ''), '<b>' + (i + 1) + '</b>' + (locked ? '<small>' + (i === N - 1 && i < save.unlocked ? '75%' : 'locked') + '</small>' : starsHtml(save.stars[i])), () => go('level', i), locked);
          b.setAttribute('aria-label', 'Lecture ' + (i + 1) + ', ' + l[1] + (locked ? ', locked' : ', ' + save.stars[i] + ' stars')); grid.appendChild(b);
        });
        const today = save.daily.day === dayKey() ? save.daily.best : 0, ex = extras();
        const row = KV.el('div', 'backbench-row backbench-home');
        row.append(
          btn('btn alt', 'Daily lecture<small>' + (ex ? (today ? 'Best today ' + fmt(today) : dayLabel() + ' \u00b7 not played') : 'After ' + C.endless.unlockAfter + ' lectures') + '</small>', () => go('daily'), !ex),
          btn('btn alt', 'Extra class<small>' + (ex ? 'Endless \u00b7 best ' + fmt(save.endless) : 'After ' + C.endless.unlockAfter + ' lectures') + '</small>', () => go('endless'), !ex),
          btn('btn alt' + (canAfford(save) ? ' backbench-buy' : ''), 'Canteen<small>' + fmt(save.credits) + ' credits</small>', () => shop(null)),
          btn('btn alt', 'Badges<small>' + Object.keys(save.badges).length + ' of ' + BADGES.length + '</small>', badges),
          btn('btn alt backbench-wide', 'Challenge a friend<small>One short lecture. They get the same one.</small>', () => go('challenge', 0, newSeed())));
        show(head('Semester III, Section B', done ? 'Degree mil gayi. Now chase stars.' : gate ? 'Attendance below 75%. The exam is locked.' : 'Next: ' + LECTURES[cur][3]), bar, main, grid, row, KV.el('p', 'backbench-tip', perkLine(save)));
      }
      function shop(next) {
        menuHud();
        const list = KV.el('div', 'backbench-list');
        UPS.forEach(([id, name, what]) => {
          const price = C.perks.prices[id], own = save.ups[id] === true, ok = save.credits >= price;
          const b = btn('backbench-item' + (own ? ' backbench-own' : ok ? ' backbench-can' : ''), '<b>' + name + '</b><em>' + (own ? 'Owned' : price + ' cr') + '</em><span>' + what + '</span>', () => { save.credits -= price; save.ups[id] = true; persist(save); KV.sfx('coin'); shop(next); }, own || !ok);
          list.appendChild(b);
        });
        const foot = KV.el('div', 'backbench-row');
        if (next) foot.append(btn('btn backbench-go', next.mode === 'level' ? 'Start Lecture ' + (next.level + 1) : 'Start', () => go(next.mode, next.level)));
        foot.append(btn('btn alt', next ? 'Semester' : 'Back', home));
        show(head('Canteen', 'You have ' + fmt(save.credits) + ' credits. Perks last all semester.'), list, foot);
      }
      function badges() {
        menuHud();
        const list = KV.el('ul', 'backbench-list backbench-badges');
        BADGES.forEach(([id, name, what]) => list.appendChild(KV.el('li', save.badges[id] ? 'backbench-own' : '', '<b>' + name + '</b><span>' + what + '</span>')));
        show(head('Badges', Object.keys(save.badges).length + ' of ' + BADGES.length + ' earned'), btn('btn alt backbench-go', 'Back to semester', home), list);
      }

      const p = pending; pending = null;
      if (api.challenge) go('challenge', 0, api.challenge.seed); // a friend's link: straight into their round
      else if (p && p.mode === 'challenge') go(p.mode, 0, p.seed);
      else if (!save.played) go('level', 0);
      else if (p && (p.direct || !canAfford(save))) go(p.mode, p.level);
      else if (p) shop(p);
      else home();
      return { destroy() { if (round) round.destroy(); round = null; root.remove(); } };
    }
  };
})();
