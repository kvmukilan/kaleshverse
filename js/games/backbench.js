(function () {
  const KV = window.KV, D = KV.draw;
  // Order matches config.activities (low risk to high risk).
  const ACTS = [
    { name: 'Sona', verb: 'Sleeping', hide: 'hide instant', stat: 'Sleeping with eyes open', zabt: 'Neend zabt.', caught: ['Uth ja beta, subah ho gayi.', 'Raat ko chowkidaari karte ho kya?', 'Kharaate thoda dheere, class disturb hoti hai.', 'Good morning. Chai mangwaun?'] },
    { name: 'Chit', verb: 'Passing chits', hide: 'hide quick', stat: 'Chit courier service', zabt: 'Chit zabt. Sir padh rahe hain.', caught: ['Yeh chit idhar do. Zor se padhunga.', 'Post office khol rakha hai?', '"Canteen chalein?" Haan, chalo. HOD ke office.', '"Notes GupShup pe daal de." Main bhi add hoon?'] },
    { name: 'Tiffin', verb: 'Eating tiffin', hide: 'hide slow', stat: 'Aloo paratha under the desk', zabt: 'Tiffin zabt. Achaar samet.', caught: ['Akele akele? Poori class ko khilao.', 'Yeh class hai ya canteen?', 'Achaar ki khushboo staff room tak aa rahi hai.', 'Lunch break 1 baje hai. Abhi 11:40 hue hain.'] },
    { name: 'Copy', verb: 'Copying assignment', hide: 'hide slowest', stat: 'Copying the assignment', zabt: 'Dono ki copy zabt.', caught: ['Apni akal lagao, uski nahi.', 'Spelling mistake bhi copy karoge?', 'Naam toh apna likh lete kam se kam.', 'Dono ko zero. Aadha aadha baant lo.'] }
  ];
  const LOOKS = ['Koi doubt?', 'Samajh aa raha hai na?', 'Peeche se awaaz kyun aa rahi hai?', 'Last bench, sab theek?', 'Yeh exam mein aayega.', 'Dhyaan idhar, board pe.', 'Internal marks mere haath mein hain.', 'Notes le lo, PPT share nahi hoga.', 'Attendance 75 percent compulsory hai.', 'Yeh pichle saal bhi aaya tha.', 'Sab likh rahe ho na?'];
  const FAKES = ['Hmm... kahan tha main?', 'Chalk khatam ho rahi hai.', 'Haan, toh...', 'Duster kahan gaya?', 'Fan thoda tez karo koi.', 'Ek minute, formula yaad aa raha hai.'];
  const REPLIES = ['Present sir!', 'Yes sir!', 'Present ma... sir!', 'Haan sir!', 'Yes ma\u2019am... sorry sir!', 'Present!'];
  const GIGGLES = ['hehe', 'hahaha', 'gaya yeh', 'oho', 'RIP bhai', 'hihi'];
  const COMMON = ['Imp. for exam (10 marks)', 'Assignment due kal. Haan, kal.', 'Refer: notes of the topper', 'Write this down. All of it.', 'Internal test: Monday, 9 am'];
  // First option is the right one; options are shuffled when asked.
  const VIVA = [
    ['Newton\u2019s third law?', 'Every action has an equal and opposite reaction', 'Jo hota hai achhe ke liye hota hai, sir', 'Pehle do yaad nahi, teesra kaise bataun'],
    ['What is H2O?', 'Water, sir', 'Canteen ki chai ka base, sir', 'Yeh syllabus mein tha?'],
    ['Sin 90 degrees?', 'One, sir', 'Bahut garmi, sir', 'Calculator ghar pe hai, sir'],
    ['Powerhouse of the cell?', 'Mitochondria', 'Inverter, sir', 'Hostel ka generator'],
    ['Full form of CPU?', 'Central Processing Unit', 'Chai Peene Uthna', 'Class Proxy Union'],
    ['What am I teaching right now?', '@SUBJECT, sir', 'Bahut achha padha rahe ho, sir', 'Aap hi bata do sir, aap better batate ho'],
    ['Value of pi?', '3.14, sir', 'Veg ya non-veg, sir?', '22 by... sir, pen nahi hai'],
    ['Opposite of "present"?', 'Absent', 'Proxy', 'Future, sir'],
    ['Square root of 144?', 'Twelve, sir', 'Ped ka root, sir?', 'Tuition wale bhaiya se poochna padega'],
    ['Unit of force?', 'Newton', 'Thappad, sir', 'Horsepower. Meri bike pe likha hai'],
    ['Minimum attendance required?', '75 percent, sir', 'Jitni proxy lag jaye, sir', 'Medical certificate chalega, sir?'],
    ['Boiling point of water?', '100 degrees Celsius', 'Mummy ko pata hai, sir', 'Chai banne tak, sir'],
    ['Binary of 2?', 'One zero, sir', 'Do, sir', 'Yeh CS walon se poochiye, sir']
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
    ['Mon 9:00', 'Thermodynamics', 'Sharma sir', 'Hold to do kaand. Let go before he turns.', ['Unit 4: Thermodynamics', 'dQ = dU + dW', 'Entropy always increases', '(like your backlogs)', 'Carnot cycle: neat diagram', 'Efficiency = 1 - T2/T1']],
    ['Tue 10:00', 'Data Structures', 'Iyer sir', 'Rajdhani Iyer: he turns fast.', ['Unit 3: Linked List', 'node -> next -> NULL', 'Stack: LIFO (canteen plates)', 'Queue: FIFO (fee counter)', 'Binary tree: use pencil', 'Complexity: O(n log n)']],
    ['Wed 11:30', 'Economics', 'Verma sir', 'King of fake-outs. Read the bubble.', ['Unit 2: Demand and Supply', 'Price up, demand down', '(except hostel chai)', 'Opportunity cost of this class', '= one full nap', 'Inflation: samosa 10 to 15']],
    ['Thu 9:00', 'Maths III', 'Mishra sir', 'Never turns. Watches in a scooter mirror.', ['Unit 5: Laplace Transform', 'L{1} = 1/s', 'L{t} = 1/s^2', 'Do not ask where it is used', 'Partial fractions: revise', 'Tutorial sheet 7: all of it']],
    ['Fri 2:00', 'Physics Lab', 'Pandey ji', 'Lab day: he walks down the aisle.', ['Expt 6: Vernier Calipers', 'Least count = 0.01 cm', 'Take 5 readings. Honest ones.', 'Zero error: note it', 'Graph on graph paper only', 'Journal check: next week']],
    ['Mon 12:00', 'Mechanics', 'Kulkarni sir', 'HOD on rounds. He counts double.', ['Unit 1: Friction', 'F = mu N', 'Free body diagram: must', 'Lami\u2019s theorem', 'Draw with scale and pencil', 'Numericals 1 to 14: homework']],
    ['Sat 8:00', 'Engg. Drawing', 'Joshi sir', 'Bunty bunked. Say Present for him too.', ['Sheet 4: Projections', 'First angle only', 'H pencil for thin lines', 'Lettering: 7 mm, single stroke', 'Title block: bottom right', 'Sheet due Monday. Yes, Monday.']],
    ['Tue 3:00', 'Chemistry', 'Dubey sir', 'Viva week: four vivas, five seconds each.', ['Unit 3: Electrochemistry', 'Anode: oxidation', 'Cathode: reduction', 'Nernst equation', 'Viva carries 10 marks', 'Lab coat compulsory']],
    ['Thu 10:00', 'Signals', 'Rao sir', 'Khadoos Rao: two strikes and you are out.', ['Internal Test Week', 'Fourier series', 'Even signal: cosine terms', 'Sampling theorem', 'Syllabus: everything', 'No retest. Do not ask.']],
    ['Fri 10:00', 'End-Sem Exam', 'The invigilator', 'Exam hall: patrols, flying squad, fake-outs.', ['END SEM EXAM', 'Time: 3 hours', 'Max marks: 100', 'Attempt any five', 'Mobile phones outside', 'Supplement sirf maangne pe']]
  ];
  const UPS = [
    ['tall', 'Lamba Frontbencher', 'Sit behind the tall one. Every kaand hides in under half the time.'],
    ['decoy', 'Decoy Notebook', 'An open notebook on the desk. The first catch of every lecture is forgiven.'],
    ['proxy', 'Proxy Dost', 'Miss your roll number and a friend says Present. Once per lecture.'],
    ['topper', 'Topper ke Notes', 'One wrong viva option is crossed out, and a right answer pays 50% more.'],
    ['chai', 'Cutting Chai', 'Combo builds faster and tops out at x3.6 instead of x3.'],
    ['khabri', 'Khabri Dost', 'A lookout. Sir\u2019s tell lasts longer and you can read a fake-out sooner.']
  ];
  const BADGES = [
    ['saaf', 'Saaf Suthra Record', 'Two stars or more without being caught once.'],
    ['jigra', 'Jigra Hai Toh Mumkin Hai', 'Hold through 4 fake-outs in one lecture.'],
    ['baal', 'Baal Baal Bache', '4 close calls in one lecture.'],
    ['sanskari', 'Sanskari Baccha', '6 perfect nods in one lecture.'],
    ['maafi', 'Sorry Sir Specialist', 'Say sorry fast enough, 10 times.'],
    ['tukka', 'Viva ka Tukka', '10 viva answers right.'],
    ['club75', '75 Percent Club', 'Reach the exam with attendance at 75% or more.'],
    ['degree', 'Degree Mil Gayi', 'Clear the end-sem exam.'],
    ['legend', 'Topper Nahi, Legend', 'Three stars in every lecture.'],
    ['extra', 'Extra Class Hero', 'Score 9,000 in an extra class.']
  ];
  const COATS = ['#7a3b2e', '#2d4f8b', '#4d6b3c', '#5b3f7a', '#8a6a2b', '#3a3d42', '#7a3b2e', '#2f6f6a', '#5a2330', '#1d2a3a'];
  const SHIRTS = ['#4a7bd0', '#35b37a', '#f5b700', '#d9d2c3', '#7a5bb5', '#e07a3f', '#3c8f9c'];
  const W = 360, H = 600, STRIP = { x: 8, y: 471, w: 344, h: 58 }, BTN = { x: 7, y: 533, w: 82, h: 62, step: 88 }, ROOM = 466;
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
      v: 1, played: r.played === true, unlocked: int(r.unlocked, 1, N),
      stars: arr(r.stars, v => int(v, 0, 3)), best: arr(r.best, v => int(v, 0, 1e7)),
      att: arr(r.att, v => { if (!Array.isArray(v)) return null; const n = int(v[1], 0, 9); return n ? [int(v[0], 0, n), n] : null; }),
      credits: int(r.credits, 0, 1e7), ups: flags(r.ups, UPS), badges: flags(r.badges, BADGES),
      endless: int(r.endless, 0, 1e8), daily: r.daily && typeof r.daily === 'object' && typeof r.daily.day === 'string' ? { day: r.daily.day.slice(0, 10), best: int(r.daily.best, 0, 1e8) } : { day: '', best: 0 },
      sorry: int(r.sorry, 0, 1e6), vivaOk: int(r.vivaOk, 0, 1e6)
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

  // ---------- one lecture (or extra class, or daily) ----------
  function playRound(root, api, save, mode, lv, seed) {
    const C = api.config, P = C.prof, g = KV.makeCanvas(root, W, H), ctx = g.ctx;
    g.canvas.setAttribute('aria-label', 'Classroom seen from the last bench');
    const R = seed ? seeded(seed) : Math.random, rnd = (a, b) => a + R() * (b - a), pick = a => a[Math.floor(R() * a.length)], shuffle = a => a.map(v => [R(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
    const twist = mode === 'daily' ? C.daily.twists[Math.floor(R() * C.daily.twists.length)] : lv;
    const LC = mode === 'level' ? C.levels[lv] : mode === 'daily' ? Object.assign({}, C.levels[twist], { seconds: C.daily.seconds, intro: false, stars: null }) : C.endless;
    const info = mode === 'endless' ? ['Sat 4:00', 'Extra Class', 'Whoever is free', 'Everything, getting worse. Miss a roll call and it is a strike.', LECTURES[Math.floor(R() * 8)][4]] : LECTURES[twist];
    const up = id => save.ups[id] === true;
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
    const seats = rows.flatMap(r => r.kids.map(k => ({ x: k.x, y: r.y - 26 })));
    const unlockAt = LC.intro && !save.played ? C.unlockAt : [0, 0, 0, 0];
    const stars3 = LC.stars, runTitles = mode === 'level' ? null : mode === 'daily' ? C.daily.titles : C.endless.titles;

    let clock = 0, anim = 0, score = 0, strikes = 0, ended = false, flash = 0;
    let sel = 0, lastAct = 0, ptr = null, keyHold = null, needRelease = false, active = false, hideT = 0, streak = 0, stash = 0, nodKeep = false;
    let say = null, floats = [], roll = null, viva = null, nod = null, nodWait = 0, sorry = 0;
    let introFree = !!LC.intro, decoy = up('decoy'), proxyLeft = up('proxy') ? 1 : 0;
    let warned = false, tells = 0, everHeld = false, hiddenAt = -9, closeDue = false, heldTell = false, unlocked = 0, unlockPop = 0, shake = 0, bonk = null, popT = 0, popAcc = 0, wasMax = false, lastSec = -1, caughtBy = '';
    const actTime = [0, 0, 0, 0], tally = { rolls: 0, present: 0, vivas: 0, vivaOk: 0, fakes: 0, jigra: 0, close: 0, nods: 0, sorry: 0, caught: 0, friends: 0 };
    const prof = { state: 'board', t: 0, dur: 1, age: 0, next: 'face', x: 110, viva: false, hod: false, patrol: false };
    const chalk = { lines: [], li: 0, n: 0 };
    const safeTells = LC.intro ? C.intro.safeTells : 0;

    const k = () => mode === 'endless' ? Math.min(clock / LC.rampSeconds, LC.kMax) : KV.clamp(clock / period, 0, 1);
    const blend = o => o.start + (o.end - o.start) * k();
    const fakeChance = () => LC.fake ? LC.fake[0] + (LC.fake[1] - LC.fake[0]) * Math.min(1, k()) : Math.min(0.6, blend(P.fakeChance));
    const mult = () => 1 + Math.min(streak / ramp, 1) * (comboMax - 1);
    const speak = (s, t) => { say = { s, t: t || 1.5 }; };
    const float = (s, x, y, c, z) => floats.push({ s, x, y, c: c || '#f5b700', t: 1.3, z: z || 17 });
    const gain = (n, s) => { n = Math.max(n, -Math.round(score)); score = Math.max(0, score + n); float([s, n ? (n > 0 ? '+' : '') + n : ''].filter(Boolean).join(' '), 180, 372, n > 0 ? '#f5b700' : '#ff8f7a'); };
    const setState = (s, t) => { prof.state = s; prof.t = prof.dur = t; prof.age = 0; };
    const open = i => clock >= unlockAt[i];
    const sure = () => prof.next === 'hod' || prof.next === 'patrol';
    // Until this point of the tell a real turn and a fake-out look the same.
    const revealed = () => prof.state === 'tell' && (sure() || prof.age >= prof.dur * readAt);
    const training = () => tells <= safeTells;
    const strike = n => { strikes = Math.min(maxStrikes, strikes + n); };

    function toBoard(quick) {
      prof.hod = prof.patrol = false; nod = null;
      if (!tells && !quick) { const f = LC.intro ? C.intro.firstBoard : C.intro.laterFirstBoard; return setState('board', rnd(f[0], f[1])); }
      const m = LC.board || 1, kb = Math.min(k(), LC.boardKMax || 1), b = quick ? P.doubleTake.board : [0, 1].map(i => Math.max(1, (P.board.start[i] + (P.board.end[i] - P.board.start[i]) * kb) * m));
      setState('board', rnd(b[0], b[1]));
    }
    function toTell() {
      const left = period - clock;
      while (rollAt.length && left < C.attendance.calls * C.attendance.callSeconds + 3) rollAt.pop();
      while (vivaAt.length && left < 4) vivaAt.pop();
      if (rollAt.length && clock >= rollAt[0]) prof.next = 'roll';
      else if (vivaAt.length && clock >= vivaAt[0]) prof.next = 'viva';
      else if (clock >= hodNext && left > 5) prof.next = 'hod';
      else if (clock >= patrolNext && left > 8) prof.next = 'patrol';
      else prof.next = tells >= safeTells && R() < fakeChance() ? 'fake' : 'face';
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
      if (prof.next === 'hod') { prof.hod = true; hodNext = clock + rnd(LC.hod.every[0], LC.hod.every[1]); speak(LC.exam ? 'Flying squad! Sab apni sheet pe dekho.' : 'HOD sir round pe hain. Good morning sir!', LC.hod.face); return setState('face', LC.hod.face); }
      if (prof.next === 'patrol') { prof.patrol = true; patrolNext = clock + rnd(LC.patrol.every[0], LC.patrol.every[1]); speak(pick(LC.exam ? ['Koi supplement?', 'Apni sheet mein dekho.', 'Sirf 40 minute bache hain.'] : ['Readings dikhao sabki.', 'Journal complete hai?', 'Peeche kya chal raha hai, dekhta hoon.']), 1.8); return setState('face', rnd(LC.patrol.seconds[0], LC.patrol.seconds[1])); }
      if (!prof.viva) speak(pick(LOOKS), 1.4);
      const f = LC.face || P.face;
      setState('face', prof.viva ? C.viva.faceSeconds : rnd(f[0], f[1]));
    }

    function caught() {
      const byHod = prof.hod;
      warned = introFree && clock < C.intro.warningBefore; if (warned) introFree = false;
      if (!warned && decoy) { decoy = false; warned = true; }
      if (!warned) strike(byHod ? LC.hod.strikes : 1);
      caughtBy = byHod ? visitor : who; tally.caught++;
      streak = stash = 0; nodKeep = false; hideT = 0; active = false; needRelease = true; flash = calm ? 0 : 1; prof.viva = false; closeDue = false; nod = null; sorry = 0;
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
      const N_ = C.nod, a = rnd(N_.from[0], N_.from[1]);
      nod = { e: 0, a, b: a + N_.zone, done: false, ok: false };
    }
    function nodding() {
      if (!nod || nod.done) return;
      const f = nod.e / C.nod.seconds; nod.done = true; nod.ok = f >= nod.a && f <= nod.b; nodWait = C.nod.gap;
      if (nod.ok) { tally.nods++; nodKeep = true; gain(C.nod.bonus, pick(['Haan sir.', 'Ji sir.', 'Bilkul sir.', 'Samajh gaya sir.'])); KV.sfx('good'); }
      else { float(f < nod.a ? 'Jaldi hila diya' : 'Late nod', 180, 440, '#ff8f7a', 14); KV.sfx('tick'); }
    }

    function startRoll() {
      const A = C.attendance, mine = 1 + Math.floor(R() * (A.calls - 2));
      rollAt.shift(); tally.rolls++;
      let friend = -1; if (LC.proxy) { do friend = Math.floor(R() * A.calls); while (friend === mine); }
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

    function startViva() {
      const q = deck.pop() || VIVA[0];
      let opts = q.slice(1).map((s, i) => ({ s: s.replace('@SUBJECT', info[1]), ok: i === 0 }));
      if (up('topper')) opts.pop();
      opts = shuffle(opts);
      KV.sfx('tick');
      vivaAt.shift(); tally.vivas++; prof.viva = false; needRelease = true;
      const el = KV.el('div', 'backbench-viva');
      el.append(KV.el('p', 'backbench-tag', 'Surprise viva \u00b7 Roll no. ' + C.rollNo + ', khade ho jao'), KV.el('p', 'backbench-q', q[0]));
      const box = KV.el('div', 'backbench-opts');
      opts.forEach((o, i) => { const b = KV.el('button', 'btn alt', '<b>' + (i + 1) + '</b> ' + o.s); b.type = 'button'; b.addEventListener('click', () => answer(i)); box.appendChild(b); });
      const bar = KV.el('div', 'timer', '<i></i>');
      el.append(box, bar); root.appendChild(el);
      const secs = LC.vivaSeconds || C.viva.seconds;
      viva = { el, opts, fill: bar.firstChild, t: secs, secs };
      say = null; setState('viva', secs);
    }
    function answer(i) {
      if (!viva) return;
      const o = viva.opts[i], V = C.viva;
      viva.el.remove(); viva = null; needRelease = true;
      if (o && o.ok) { tally.vivaOk++; gain(Math.round(V.bonus * (up('topper') ? C.perks.topperBonus : 1)), 'Sahi jawab!'); KV.sfx('good'); speak(pick(['Hmm. Baith jao.', 'Tukka tha, par theek hai. Baith jao.', 'Aaj suraj kahan se nikla? Baith jao.']), V.resultSeconds); }
      else { KV.sfx('bad'); gain(-V.wrongPenalty, o ? 'Galat.' : 'Chup?'); speak(o ? 'Very funny. Baith jao.' : 'Maun vrat hai kya? Baith jao.', V.resultSeconds); }
      setState('face', V.resultSeconds);
    }

    function finish(sentOut) {
      if (ended) return; ended = true;
      if (viva) { viva.el.remove(); viva = null; }
      const left = Math.ceil(period - clock);
      if (!sentOut) score += C.score.bell + (maxStrikes - strikes) * C.score.perUnusedStrike;
      const final = Math.round(score), fav = actTime.indexOf(Math.max(...actTime));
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

    // Input. Enter or a tap on the strip is the "act innocent" button: Present, nod, or sorry, whichever the moment needs.
    function act() {
      if (prof.state === 'roll') present();
      else if (prof.state === 'caught') sayingSorry();
      else if (prof.state === 'face') nodding();
    }
    const keys = KV.keys(key => {
      if (ended) return;
      if (viva) { const i = '123'.indexOf(key); if (key.length === 1 && i >= 0) answer(i); return; }
      if (key === 'enter' || key === 'p') return act();
      const i = '1234'.indexOf(key);
      if (key.length === 1 && i >= 0 && open(i)) { sel = i; keyHold = key; }
    });
    const onDown = e => {
      const p = g.toLocal(e);
      e.preventDefault();
      const s = prof.state;
      if ((s === 'roll' || s === 'caught' || s === 'face') && p.y >= STRIP.y - 6 && p.y < BTN.y - 3) return act();
      const i = Math.floor((p.x - BTN.x) / BTN.step);
      if (p.y >= BTN.y - 3 && i >= 0 && i < ACTS.length) { if (!open(i)) return; sel = i; }
      ptr = e.pointerId;
      try { g.canvas.setPointerCapture(e.pointerId); } catch (err) { /* synthetic pointer */ }
    };
    const onUp = e => { if (e.pointerId === ptr) ptr = null; };
    const onBlur = () => { ptr = null; keyHold = null; keys.down.clear(); };
    const onMenu = e => e.preventDefault();
    g.canvas.addEventListener('pointerdown', onDown);
    g.canvas.addEventListener('pointerup', onUp);
    g.canvas.addEventListener('pointercancel', onUp);
    g.canvas.addEventListener('contextmenu', onMenu);
    addEventListener('blur', onBlur);
    document.addEventListener('visibilitychange', onBlur);

    function hud(left) {
      const goal = stars3 ? stars3.find(t => t > score) : null;
      api.hud([[goal ? 'Score / ' + fmt(goal) : 'Score', fmt(score)], ['Caught', strikes + ' / ' + maxStrikes, strikes === maxStrikes - 1], ['Bell in', Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'), left <= 10]]);
    }

    function update(dt) {
      anim += dt; flash = Math.max(0, flash - dt * 2); shake = Math.max(0, shake - dt * 2.5); unlockPop = Math.max(0, unlockPop - dt);
      if (bonk) bonk.t += dt;
      if (say && (say.t -= dt) <= 0) say = null;
      floats.forEach(f => { f.t -= dt; f.y -= 26 * dt; }); floats = floats.filter(f => f.t > 0);
      if (prof.state === 'viva') {
        viva.t -= dt; viva.fill.style.transform = 'scaleX(' + Math.max(0, viva.t / viva.secs) + ')';
        if (viva.t <= 0) answer(-1);
        return;
      }
      clock += dt; prof.age += dt; prof.t -= dt;
      const dark = prof.state === 'dark';

      const want = ptr != null || keys.down.has(' ') || (keyHold != null && keys.down.has(keyHold));
      if (!want) needRelease = false;
      const was = active;
      active = want && !needRelease && prof.state !== 'caught';
      if (active) { lastAct = sel; hideT = 0; if (!was) { everHeld = true; KV.sfx('tap'); if (nodKeep) { streak = Math.max(streak, stash); nodKeep = false; } } }
      else if (was) { hideT = hideOf(lastAct); hiddenAt = clock + hideT; heldTell = false; stash = streak; if (popAcc >= 5) float('+' + Math.round(popAcc), 232, 396, '#fff1cf', 14); popAcc = popT = 0; }
      else hideT = Math.max(0, hideT - dt);
      while (unlocked < ACTS.length && open(unlocked)) { if (unlockAt[unlocked] > 0) { unlockPop = 2.5; KV.sfx('coin'); float('Naya kaand: ' + ACTS[unlocked].name + '!', BTN.x + unlocked * BTN.step + BTN.w / 2, 462, '#f5b700'); } unlocked++; }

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
        const rate = C.activities[lastAct].rate * mult() * (dark ? C.rare.mult : 1);
        streak += dt; actTime[lastAct] += dt; score += rate * dt;
        popAcc += rate * dt; popT += dt;
        if (popT >= 1) { float('+' + Math.round(popAcc), 232, 396, '#fff1cf', 14); popT = popAcc = 0; }
        const max = mult() >= comboMax;
        if (max && !wasMax) { float('Full combo x' + comboMax + '!', 180, 350); KV.sfx('coin'); }
        wasMax = max;
      } else { wasMax = false; if (hideT <= 0) streak = 0; }

      if (prof.state === 'board') {
        chalk.n += P.writeCharsPerSecond * dt;
        const line = LECTURE[chalk.li % LECTURE.length];
        if (chalk.n >= line.length + 4) { chalk.lines.push(line); chalk.li++; chalk.n = 0; if (chalk.lines.length >= 3) chalk.lines = []; }
        prof.x += KV.clamp(70 + Math.min(chalk.n, line.length) * 7.2 - prof.x, -90 * dt, 90 * dt);
        if (clock >= darkAt && prof.t > 0.4) { darkAt = Infinity; KV.sfx('lose'); float('LIGHT GAYI!', 180, 250, '#fff', 22); setState('dark', C.rare.seconds); }
        else if (prof.t <= 0) toTell();
      } else if (prof.state === 'dark') { if (prof.t <= 0) { speak('Light aa gayi. Kahan the hum?', 1.3); toBoard(true); } }
      else if (prof.state === 'tell') { if (prof.t <= 0) afterTell(); }
      else if (prof.state === 'face') { if (prof.t <= 0) { if (prof.viva) startViva(); else toBoard(R() < (LC.doubleTake == null ? P.doubleTake.chance : LC.doubleTake)); } }
      else if (prof.state === 'roll') { updateRoll(dt); if (prof.t <= 0) { roll = null; if (strikes >= maxStrikes) return finish(true); speak('Chalo, aage badhte hain.', 1); toBoard(); } }
      else if (prof.state === 'caught' && prof.t <= 0) { if (strikes >= maxStrikes) return finish(true); toBoard(); }

      if (clock >= period) return finish(strikes >= maxStrikes);
      const left = Math.max(0, Math.ceil(period - clock));
      if (left !== lastSec) { lastSec = left; if (left <= 5) KV.sfx('tick'); if (left === 10) speak(LC.exam ? 'Last 10 minutes. Dhaaga baandh lo.' : 'Bell is for me, not for you.', 1.6); }
      hud(left);
      g.canvas.dataset.prof = prof.state; g.canvas.dataset.next = prof.state === 'tell' ? prof.next : '';
      g.canvas.dataset.cue = revealed() ? 'shown' : roll && roll.hot ? roll.hot : '';
    }
    // For test bots only: what a player can see on screen, plus the viva key.
    g.canvas._bb = () => ({ state: prof.state, next: prof.next, shown: revealed(), age: prof.age, nod: nod && !nod.done ? { f: nod.e / C.nod.seconds, a: nod.a, b: nod.b } : null, hot: roll ? roll.hot : '', viva: viva ? viva.opts.map(o => o.ok) : null, open: [0, 1, 2, 3].map(open), score, clock, strikes, active, ended, sorry, patrol: prof.patrol, hod: prof.hod });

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
          const looking = prof.state === 'caught' && prof.age > 0.25 + (kd.ph % 1) * 0.3;
          back(kd.x, r.y + (looking ? Math.abs(Math.sin(anim * 11 + kd.ph)) * -2.5 : calm ? 0 : Math.sin(anim * 1.3 + kd.ph) * 1.2), r.s, kd.shirt, kd.long, looking);
        });
      });
    }

    function drawPlayer() {
      const a = active ? lastAct : -1, hiding = !active && hideT > 0, by = 404, busted = prof.state === 'caught';
      const out = busted && strikes >= maxStrikes ? Math.max(0, prof.age - 0.8) * 300 : 0, lean = busted ? Math.min(1, prof.age * 5) * 14 : 0;
      const bx = 180 + out + (a === 3 ? -15 : 0) + (hiding && !calm ? Math.sin(anim * 70) * 2.5 : 0);
      const squash = bonk && bonk.hit ? Math.max(0, 1 - (bonk.t - C.caught.chalkSeconds) * 4) * 6 : 0;
      const hy = by - 17 + squash + (a === 0 ? 11 : 0) + (a === 2 ? Math.sin(anim * 15) * 1.6 : 0);
      D.rr(ctx, 8, by - 26, W - 16, 15, 4, '#8a5a2b');
      D.rr(ctx, 84, by - 29, 34, 12, 2, '#fff1cf'); line(89, by - 25, 112, by - 25, 1, '#8aa'); line(89, by - 21, 108, by - 21, 1, '#8aa');
      if (a === 2) { D.rr(ctx, bx - 62, by - 32, 30, 8, 3, '#aab4ba'); D.rr(ctx, bx - 62, by - 24, 30, 8, 3, '#c9d1d6'); dot(bx - 47, by - 34, 3, '#aab4ba'); }
      if (up('tall')) back(104 - lean, by - 4, 2.2, '#7a5bb5', false); else back(66 - lean, by + 2, 1.7, '#4a7bd0', false);
      back(294 + lean, by + 2, 1.7, '#35b37a', true);
      if (a === 1) { const r = 28 + Math.sin(anim * 9) * 12; line(bx + 20, by + 12, bx + 20 + r, by + 4, 8, '#c98a5a'); D.rr(ctx, bx + 16 + r, by - 6, 11, 9, 1, '#fff'); }
      D.rr(ctx, bx - 26, by, 52, 50, 15, '#e8327c');
      D.text(ctx, String(C.rollNo), bx, by + 26, 17, '#fff1cf', 'center', 800);
      if (a === 2) line(bx - 22, by + 10, bx - 14, hy + 6, 8, '#c98a5a');
      if (a === 3) { line(bx - 22, by + 10, bx - 44, by - 16, 8, '#c98a5a'); line(bx - 46, by - 16, bx - 50 + Math.sin(anim * 30) * 3, by - 24, 2.5, '#f5b700'); }
      dot(bx - 17, hy + 1, 4.5, '#c98a5a'); dot(bx + 17, hy + 1, 4.5, '#c98a5a');
      const nodY = nod && nod.done && nod.ok ? Math.max(0, Math.sin((C.nod.gap - nodWait) * 18)) * 5 : 0;
      dot(bx, hy + nodY, 17, '#1d1410');
      if (a === 0) for (let i = 0; i < 3; i++) { const p = (anim * 0.9 + i / 3) % 1; ctx.globalAlpha = 1 - p; D.text(ctx, 'z', bx + 20 + p * 22, hy - 16 - p * 30, 12 + i * 4, '#fff1cf', 'center', 800); ctx.globalAlpha = 1; }
      if (hiding || busted) { dot(bx - 26, hy - 12, 3, '#9fd8ef'); dot(bx + 27, hy - 6, 3, '#9fd8ef'); }
      if (prof.state === 'face' && a < 0 && !hiding) { ctx.strokeStyle = '#f5b700'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(bx, hy - 24 + (calm ? 0 : Math.sin(anim * 4) * 1.5), 13, 4, 0, 0, 7); ctx.stroke(); }
      if (bonk) {
        // sir's chalk, thrown with thirty years of practice
        const f = Math.min(1, bonk.t / C.caught.chalkSeconds);
        if (f < 1) { ctx.save(); ctx.translate(prof.x + 30 + (bx - prof.x - 30) * f, 128 + (hy - 14 - 128) * f - Math.sin(f * Math.PI) * 46); ctx.rotate(bonk.t * 26); D.rr(ctx, -5, -2, 10, 4, 1, '#fff'); ctx.restore(); }
        else if (!bonk.hit) { bonk.hit = true; KV.sfx('tap'); float('TAK!', bx + 66, hy - 30, '#fff', 20); [0, 1, 2].forEach(() => { const st = KV.pick(seats.slice(5)); float(KV.pick(GIGGLES), st.x, st.y, '#fff1cf', 14); }); }
      }
      D.rr(ctx, 4, ROOM - 25, W - 8, 25, 5, '#6b4423');
      // the goal, scratched into the desk
      let goal;
      if (stars3) { const i = stars3.findIndex(t => t > score); goal = i < 0 ? 'Three stars. Bas ab pakde mat jaana.' : (i ? (i + 1) + ' stars at ' : 'Pass mark: ') + fmt(stars3[i]) + (i ? '' : '  \u00b7  3 stars: ' + fmt(stars3[2])); }
      else goal = mode === 'endless' ? 'Extra class best: ' + fmt(Math.max(save.endless, score)) : 'Daily lecture  \u00b7  best today: ' + fmt(Math.max(save.daily.day === dayKey() ? save.daily.best : 0, score));
      D.text(ctx, goal, W / 2, ROOM - 12, 14, 'rgba(255,241,207,.95)', 'center', 800);
    }

    function clipStrip(fn) { const { x, y, w, h } = STRIP; ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.clip(); fn(x, y, w, h); ctx.restore(); }
    function drawPanel() {
      const s = prof.state, { x, y, w, h } = STRIP, mid = y + h / 2 + 1, l1 = y + 19, l2 = y + 41;
      ctx.fillStyle = '#0a3440'; ctx.fillRect(0, ROOM, W, H - ROOM);
      const pulse = pulseOf(12);
      if (s === 'roll') {
        const done = roll.answered || roll.missed, hot = roll.hot;
        D.rr(ctx, x, y, w, h, 10, hot === 'friend' ? (pulse > 0.5 ? '#35b37a' : '#6fd3a2') : hot === 'mine' ? (pulse > 0.5 ? '#f5b700' : '#ffd95e') : roll.missed ? '#e8327c' : roll.answered ? '#35b37a' : '#0f4857');
        if (hot === 'friend') { D.text(ctx, 'BUNTY KI PROXY!  TAP NOW', W / 2, l1, 20, '#06222a', 'center', 800); D.text(ctx, 'Awaaz badal ke: "Present sir"', W / 2, l2, 14, '#06222a', 'center', 700); }
        else if (hot === 'mine') { D.text(ctx, 'PRESENT SIR!  TAP NOW', W / 2, l1, 21, '#06222a', 'center', 800); D.text(ctx, 'Tap here or press Enter', W / 2, l2, 14, '#06222a', 'center', 700); }
        else if (done) D.text(ctx, roll.answered ? 'Present lag gayi.' : LC.absentStrike ? 'Absent. That is a strike.' : 'Absent mark ho gaya.', W / 2, mid, 19, roll.missed ? '#fff1cf' : '#06222a', 'center', 800);
        else { D.text(ctx, 'Attendance. Wait for ' + C.rollNo + ', then tap here.', W / 2, l1, 15, '#fff1cf', 'center', 800); D.text(ctx, roll.friend >= 0 ? 'Bunty is ' + (roll.first + roll.friend) + '. Tap for him too.' : 'Sir is on the register. Kaand is safe.', W / 2, l2, 14, '#9fd8ef', 'center', 700); }
      } else if (s === 'caught') {
        D.rr(ctx, x, y, w, h, 10, '#c2185b');
        const out = strikes >= maxStrikes, need = C.caught.sorryTaps;
        D.text(ctx, warned ? 'PAKDE GAYE!  Sirf warning' : 'PAKDE GAYE!  Strike ' + strikes + ' of ' + maxStrikes, W / 2, l1, 19, '#fff', 'center', 800);
        if (out) D.text(ctx, LC.exam ? 'Paper cancel. Bahar chalo.' : 'Bag uthao. Corridor mein milte hain.', W / 2, l2, 14, '#fff', 'center', 700);
        else if (sorry >= need) D.text(ctx, 'Maaf kiya. ' + ACTS[lastAct].zabt, W / 2, l2, 14, '#fff', 'center', 700);
        else { D.text(ctx, 'TAP HERE: "Sorry sir!"', W / 2 - 40, l2, 15, '#fff', 'center', 800); for (let i = 0; i < need; i++) D.rr(ctx, 262 + i * 20, l2 - 7, 14, 14, 4, i < sorry ? '#f5b700' : 'rgba(6,34,42,.55)'); }
      } else if (s === 'face' && nod && !prof.viva) {
        D.rr(ctx, x, y, w, h, 10, '#06222a');
        const f = Math.min(1, nod.e / C.nod.seconds), tx = x + 12, tw = w - 24;
        D.text(ctx, nod.done ? (nod.ok ? 'Sharif baccha. Combo bach gaya.' : who + ' dekh rahe hain...') : 'NOD: tap here when the dot is on yellow', W / 2, y + 16, 15, nod.done && nod.ok ? '#f5b700' : '#fff1cf', 'center', 800);
        D.rr(ctx, tx, y + 32, tw, 18, 9, '#0f4857'); D.rr(ctx, tx + tw * nod.a, y + 32, tw * (nod.b - nod.a), 18, 9, nod.done && !nod.ok ? '#6b5a1a' : '#f5b700');
        if (!nod.done) { dot(tx + tw * f, y + 41, 10, '#06222a'); dot(tx + tw * f, y + 41, 7, '#fff'); }
      } else if (s === 'face' || s === 'viva') {
        D.rr(ctx, x, y, w, h, 10, '#06222a'); D.text(ctx, (prof.hod ? visitor : who) + ' dekh rahe hain. Sharif bano.', W / 2, mid, 17, '#ff9d8a', 'center', 800);
      } else if (s === 'dark') {
        D.rr(ctx, x, y, w, h, 10, '#f5b700'); D.text(ctx, 'LIGHT GAYI!  Sab safe.', W / 2, l1, 20, '#06222a', 'center', 800); D.text(ctx, 'Kaand pays double till the light is back', W / 2, l2, 14, '#06222a', 'center', 700);
        clipStrip((x, y, w, h) => { ctx.fillStyle = '#06222a'; ctx.fillRect(x, y + h - 6, w * Math.max(0, prof.t / prof.dur), 6); });
      } else if (s === 'tell') {
        // the same tell sir shows at the board, repeated down here where the thumb is
        const warm = active || hideT > 0, shown = revealed(), real = prof.next !== 'fake', hot = shown && real;
        D.rr(ctx, x, y, w, h, 10, hot ? '#c2185b' : warm ? (pulse > 0.5 ? '#f5b700' : '#ffd95e') : '#3a2f0a');
        clipStrip((x, y, w, h) => { ctx.fillStyle = hot ? '#fff1cf' : '#e8327c'; ctx.fillRect(x, y + h - 7, w * Math.max(0, prof.t / prof.dur), 7); });
        const ink = hot ? '#fff' : warm ? '#06222a' : '#f5b700';
        const msg = prof.next === 'hod' && shown ? 'THAK THAK!  ' + visitor.toUpperCase() + '!' : prof.next === 'patrol' ? 'Kadmon ki awaaz!  Chhodo!' : hot ? (warm ? 'MUD RAHE HAIN!  CHHODO!' : 'Mud rahe hain. Shh.') : shown ? (warm ? 'Sirf khujli. Pakde raho.' : 'Fake-out tha.') : warm ? (training() ? 'CHALK RUKI!  LET GO!' : 'Chalk ruki!  Chhodo?') : 'Chalk ruki... shh.';
        D.text(ctx, msg, x + 14, mid - 3, warm || hot ? 19 : 17, ink, 'left', 800);
        const bx = x + w - 40; D.rr(ctx, bx - 30, y + 10, 60, 32, 14, hot ? '#fff1cf' : '#06222a');
        D.text(ctx, hot ? '!!' : shown ? 'hmm?' : '. . .', bx, y + 27, hot ? 24 : 16, hot ? '#c2185b' : '#fff1cf', 'center', 800);
      } else {
        D.rr(ctx, x, y, w, h, 10, '#06222a');
        const m = mult(), f = (m - 1) / (comboMax - 1);
        if (f > 0) clipStrip((x, y, w, h) => { ctx.fillStyle = '#f5b700'; ctx.fillRect(x, y + h - 7, w * f, 7); });
        const msg = active ? ACTS[lastAct].verb + '   combo x' + m.toFixed(1) : hideT > 0 ? 'Chhupa rahe ho...' : everHeld ? who + ' is writing. Hold a kaand.' : who + ' is writing. HOLD a button below.';
        D.text(ctx, msg, W / 2, mid - (f > 0 ? 3 : 0), 17, active || (!everHeld && pulse > 0.5) ? '#f5b700' : '#fff1cf', 'center', 800);
      }
      ACTS.forEach((a, i) => {
        const bx = BTN.x + i * BTN.step, on = active && lastAct === i, picked = sel === i;
        if (!open(i)) {
          D.rr(ctx, bx, BTN.y, BTN.w, BTN.h, 10, '#0b3945'); ctx.lineWidth = 3; D.rr(ctx, bx + 1.5, BTN.y + 1.5, BTN.w - 3, BTN.h - 3, 9, null, '#06222a');
          D.text(ctx, a.name, bx + BTN.w / 2, BTN.y + 19, 18, 'rgba(255,241,207,.55)', 'center', 800);
          D.text(ctx, 'opens in ' + Math.ceil(unlockAt[i] - clock) + 's', bx + BTN.w / 2, BTN.y + 43, 14, 'rgba(255,241,207,.85)', 'center', 700);
          return;
        }
        const fresh = unlockPop > 0 && i === unlocked - 1 && pulse > 0.5, nudge = !everHeld && i === 0 && prof.state === 'board' && pulse > 0.5;
        if (fresh || nudge) D.rr(ctx, bx - 3, BTN.y - 3, BTN.w + 6, BTN.h + 6, 12, '#f5b700');
        D.rr(ctx, bx, BTN.y, BTN.w, BTN.h, 10, on ? '#f5b700' : picked ? '#fff1cf' : '#0f4857');
        ctx.lineWidth = 3; D.rr(ctx, bx + 1.5, BTN.y + 1.5, BTN.w - 3, BTN.h - 3, 9, null, '#06222a');
        const ink = on || picked ? '#06222a' : '#fff1cf';
        D.text(ctx, a.name, bx + BTN.w / 2 + 4, BTN.y + 17, 19, ink, 'center', 800);
        D.text(ctx, '+' + C.activities[i].rate + ' / sec', bx + BTN.w / 2, BTN.y + 36, 14, ink, 'center', 700);
        D.text(ctx, a.hide, bx + BTN.w / 2, BTN.y + 51, 13, ink, 'center', 700);
        D.text(ctx, String(i + 1), bx + 10, BTN.y + 14, 13, ink, 'center', 800);
      });
    }

    function drawCard() {
      const t = C.intro.cardSeconds - clock; if (t <= 0 || (LC.intro && !save.played)) return;
      ctx.globalAlpha = Math.min(1, t * 2.5);
      D.rr(ctx, 16, 214, W - 32, 122, 12, '#fff1cf'); ctx.lineWidth = 4; D.rr(ctx, 16, 214, W - 32, 122, 12, null, '#06222a');
      D.text(ctx, mode === 'level' ? 'LECTURE ' + (lv + 1) + ' OF ' + N + '  \u00b7  ' + info[0].toUpperCase() : mode === 'daily' ? 'DAILY LECTURE  \u00b7  ' + dayLabel().toUpperCase() : 'EXTRA CLASS  \u00b7  ENDLESS', W / 2, 234, 14, '#c2185b', 'center', 800);
      D.text(ctx, info[1] + '  \u00b7  ' + info[2], W / 2, 258, 21, '#06222a', 'center', 800);
      const words = info[3].split(' '), lines = ['']; ctx.font = '700 15px "Baloo 2", system-ui, sans-serif';
      words.forEach(wd => { const l = lines[lines.length - 1], n = l ? l + ' ' + wd : wd; if (ctx.measureText(n).width > W - 64 && l) lines.push(wd); else lines[lines.length - 1] = n; });
      lines.slice(0, 2).forEach((l, i) => D.text(ctx, l, W / 2, 282 + i * 17 - (lines.length > 1 ? 4 : 0), 15, '#06222a', 'center', 700));
      D.text(ctx, stars3 ? 'Pass ' + fmt(stars3[0]) + '  \u00b7  2 stars ' + fmt(stars3[1]) + '  \u00b7  3 stars ' + fmt(stars3[2]) : mode === 'endless' ? 'Three strikes and it is over. Best: ' + fmt(save.endless) : 'Same lecture for everyone today. One score to beat.', W / 2, 320, 14, '#0a3440', 'center', 800);
      ctx.globalAlpha = 1;
    }

    function draw() {
      ctx.save();
      if (shake > 0) ctx.translate(KV.rand(-5, 5) * shake, KV.rand(-4, 4) * shake);
      const p = walk();
      drawRoom(); if (!p) drawProf(); drawClass(); if (p) drawProfAt(); drawPlayer();
      if (prof.state === 'dark') { ctx.fillStyle = 'rgba(4,12,20,.72)'; ctx.fillRect(0, 0, W, ROOM); D.text(ctx, 'Generator chalu karo koi!', W / 2, 150, 15, '#fff1cf', 'center', 800); }
      if (say) { D.banner(ctx, say.s, W, 196, say.hot ? '#f5b700' : '#fff1cf', '#06222a'); ctx.fillStyle = say.hot ? '#f5b700' : '#fff1cf'; ctx.beginPath(); ctx.moveTo(prof.x - 6, 182); ctx.lineTo(prof.x + 6, 182); ctx.lineTo(prof.x, 174); ctx.fill(); }
      drawCard();
      ctx.restore();
      const s = prof.state;
      if (s === 'face' || s === 'caught' || s === 'viva') { ctx.strokeStyle = 'rgba(232,50,124,' + (calm ? 0.7 : 0.55 + Math.sin(anim * 10) * 0.2) + ')'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, W - 8, ROOM - 8); }
      else if (s === 'tell') { ctx.strokeStyle = 'rgba(245,183,0,' + (calm ? 0.7 : 0.45 + Math.sin(anim * 18) * 0.25) + ')'; ctx.lineWidth = 4 + 6 * (1 - prof.t / prof.dur); ctx.strokeRect(4, 4, W - 8, ROOM - 8); }
      if (flash > 0) { ctx.fillStyle = 'rgba(232,50,124,' + flash * 0.45 + ')'; ctx.fillRect(0, 0, W, ROOM); }
      floats.forEach(f => {
        ctx.globalAlpha = Math.min(1, f.t * 2); ctx.font = '800 ' + f.z + 'px "Baloo 2", system-ui, sans-serif';
        const w = ctx.measureText(f.s).width + 14, x = KV.clamp(f.x, w / 2 + 6, W - w / 2 - 6);
        D.rr(ctx, x - w / 2, f.y - f.z * 0.75, w, f.z * 1.5, f.z * 0.6, 'rgba(6,34,42,.82)'); D.text(ctx, f.s, x, f.y, f.z, f.c, 'center', 800);
        ctx.globalAlpha = 1;
      });
      drawPanel();
    }

    toBoard(); hud(period);
    const loop = KV.loop(dt => { if (document.hidden) return; if (!ended) update(dt); if (!ended) draw(); });
    return {
      destroy() {
        ended = true; loop.stop(); keys.dispose(); removeEventListener('blur', onBlur); document.removeEventListener('visibilitychange', onBlur);
        g.canvas.removeEventListener('pointerdown', onDown); g.canvas.removeEventListener('pointerup', onUp); g.canvas.removeEventListener('pointercancel', onUp); g.canvas.removeEventListener('contextmenu', onMenu);
        if (viva) { viva.el.remove(); viva = null; }
        g.canvas.remove();
      }
    };
  }

  KV.games.backbench = {
    name: 'Backbench Kalesh', deva: '\u092a\u094d\u0930\u0949\u0915\u094d\u0938\u0940',
    tagline: 'Last bench, first in kaand. Survive a whole semester without getting caught.',
    how: ['Hold a button to do kaand while sir writes. Longer holds build a combo.', 'Chalk stops? Let go before he turns. If he only scratches his head, it was a fake-out.', 'While he stares, tap the strip to nod. If caught, tap it to say sorry. On roll number 47, tap it for Present.', 'Ten lectures, each sir with his own habit. Pass marks, stars, 75% attendance for the exam, and canteen credits for perks.'],
    controls: 'Hold a kaand button, or keys 1 to 4 (Space repeats the last one). Enter to nod, say sorry or say Present. 1 to 3 answer the viva.',
    scoreLabel: 'points', skipIntro: true,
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
      function go(mode, level) {
        if (round) round.destroy();
        menu.hidden = true; menu.innerHTML = '';
        round = playRound(root, api, save, mode, level, mode === 'daily' ? 'bb' + dayKey() : null);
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
        const row = KV.el('div', 'backbench-row');
        row.append(
          btn('btn alt', 'Daily lecture<small>' + (ex ? (today ? 'Best today ' + fmt(today) : dayLabel() + ' \u00b7 not played') : 'After ' + C.endless.unlockAfter + ' lectures') + '</small>', () => go('daily'), !ex),
          btn('btn alt', 'Extra class<small>' + (ex ? 'Endless \u00b7 best ' + fmt(save.endless) : 'After ' + C.endless.unlockAfter + ' lectures') + '</small>', () => go('endless'), !ex),
          btn('btn alt' + (canAfford(save) ? ' backbench-buy' : ''), 'Canteen<small>' + fmt(save.credits) + ' credits</small>', () => shop(null)),
          btn('btn alt', 'Badges<small>' + Object.keys(save.badges).length + ' of ' + BADGES.length + '</small>', badges));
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
      if (!save.played) go('level', 0);
      else if (p && (p.direct || !canAfford(save))) go(p.mode, p.level);
      else if (p) shop(p);
      else home();
      return { destroy() { if (round) round.destroy(); round = null; root.remove(); } };
    }
  };
})();
