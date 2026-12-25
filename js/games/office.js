(function () {
  const KV = window.KV, D = KV.draw, KEY = 'g:office:save';
  const MEETINGS = ['Quick sync (47 min)', 'Alignment on the alignment call', 'This could have been an email', 'Townhall: Q3 learnings', 'Brainstorm. Let us ideate.', 'Knowledge transfer, part 6', 'Stand-up (everyone sits)', 'Baithak call: "Am I audible?"', 'Review of the review deck', 'Just a 5 min catch-up (2:30 to 4)'];
  const HR_EVENTS = ['Mandatory fun activity', 'Rangoli competition judging', 'Fill the engagement survey. Now.', 'Team lunch photo (retake 9)', 'Secret Santa, \u20b9300 budget'];
  const VP_EVENTS = ['Skip-level: "So, what do you do here?"', 'Vision 2030 walkthrough', 'Fireside chat (no fire, 90 min)', '"Walk me through your day"'];
  const BOSS_LINES = ['Got a minute?', 'Quick call?', 'Ek second idhar aana', 'Aapse ek kaam tha', 'Small thing only'];
  const IDLE_LINES = ['You look free', 'Khaali baithe ho?', 'Bandwidth hai na?', 'Free ho? Ek kaam tha'];
  const HR_LINES = ['Survey bhara?', 'Fun Friday form?', 'Two minutes only', 'Photo for the wall?'];
  const SMALL_TALK = ['Aur batao, weekend ka kya plan?', 'Appraisal form bhar diya?', 'Lunch mein kya laaye ho?', 'Silk Board pe aaj 50 minute lage', 'Mera formula ek baar dekh lo na', 'Suna? Fourth floor wale ne resign kiya', 'Chai peene chalein? Bas do minute', 'AC bahut tez hai na aaj?', 'Tumhara cab bhi cancel hua kya?'];
  const COLLEAGUES = ['Pinky', 'Bunty', 'Sharma ji', 'Intern'];
  const TASKS = [
    { tag: 'XLS', color: '#1e8e5a', done: ['VLOOKUP fixed', 'Pivot table done', 'Sheet final_v7_FINAL sent', 'Sheetal Sheets stopped hanging', 'Column G finally adds up'] },
    { tag: 'XLS', color: '#1e8e5a', done: ['Timesheet filled (8 hrs, always)', 'Macro ran on the first try', 'Tracker of trackers updated'] },
    { tag: 'PPT', color: '#d0562b', done: ['Deck sent: 40 slides, 2 points', 'Font changed as per feedback', 'Added one more arrow diagram'] },
    { tag: 'PDF', color: '#b3261e', done: ['Cab bill of \u20b91,840 claimed', 'Form 16 downloaded at last', 'Signed, scanned, sent, forgotten'] }
  ];
  const GOLD = { tag: 'HIKE', color: '#b07a00', done: ['Bonus letter found. It says "subject to approval".'] };
  const ESCAPED = ['Out on the dot. Silk Board signal will now take 47 minutes.', 'The lift was full. You took the stairs like a free person.', 'Cab is 4 minutes away. It has been 4 minutes away for 11 minutes.', 'Outer Ring Road is red on the map. Still better than a late call.'];
  const OFFICE = {
    bosses: ['Boss', 'Manager'], board: 'SYNERGY \u2192 ALIGNMENT \u2192 ???', pantry: 'PANTRY', printer: 'PRINTER', printNow: 'PRINT NOW', exit: 'EXIT', cake: 'CAKE',
    meet: (by, n) => by + ' pulled you into meeting no. ' + n, mashMeet: 'TAP fast to nod and wrap up',
    cakeSay: 'Cake cutting in the pantry. Boss wants the corner piece.', cakeGot: 'Got a slice. Sang half the song.', cakeOver: 'Cake is over. Only the cardboard is left.',
    printSay: 'Boss wants a hard copy. Go to the printer.', printTap: 'TAP to thump it', printGot: 'Printed. Nobody will read it.', printOver: 'Printer went back to sleep.',
    open: h => h + '. The exit is open. RUN.', gate: 'Gate shuts in ', warn: 'Almost time. Start drifting towards the exit.',
    late: b => b + ': \u201cOne quick thing before you leave.\u201d', shut: 'A late Baithak invite just landed: \u201cQuick sync, won\u2019t take long.\u201d',
    floor: '#d9d2c0', wall: '#0f4857', block: ['#a8793f', '#c79a5b'], names: null
  };
  const HOME = Object.assign({}, OFFICE, {
    bosses: ['Mummy', 'Papa'], board: 'WORK FROM HOME = GHAR KA KAAM', pantry: 'KITCHEN', printer: 'ROUTER', printNow: 'RESTART', exit: 'YOUR ROOM', cake: 'PAKODE',
    meet: (by, n) => by + ' gave you chore no. ' + n, mashMeet: 'TAP fast: "haan, bas do minute"',
    chores: ['Neeche se dhaniya le aao', 'Papa ka PDF GupShup pe bhejna hai', 'Cylinder wala aaya hai, gate kholo', 'Chota Basket wale ko OTP batao', 'Mausi ko video call pe namaste bolo', 'Geyser band kiya tha?', 'Yeh dabba kholo, tight hai'],
    lines: ['Beta, ek minute', 'Free ho na?', 'Zara idhar aana', 'Sunn, ek kaam hai'], idle: ['Kaam nahi hai kya?', 'Baithe baithe thak gaye?', 'Khaali ho toh sabzi kaat do'],
    talk: ['WiFi ka password kya hai?', 'Ek game khelein? Bas ek', 'Yeh homework samjha do na', 'Aapka laptop mujhe bhi chahiye'], buddy: ['Chintu'],
    cakeSay: 'Mummy made pakode. Everyone is in the kitchen.', cakeGot: 'Garam pakode. Worth the oil.', cakeOver: 'Pakode khatam. Only the chutney is left.',
    printSay: 'WiFi gaya. Go restart the router.', printTap: 'TAP to restart it', printGot: 'Router is back. You are on mute anyway.', printOver: 'WiFi came back on its own. Suspicious.',
    open: h => h + '. Laptop shut. Run to your room.', gate: 'Dinner is called in ', warn: 'Almost done. Drift towards your room.',
    late: b => b + ': \u201cBeta, bas ek chhota sa kaam.\u201d', shut: 'Papa: \u201cAaja, sab saath mein TV dekhte hain.\u201d Three hours of news debate.',
    floor: '#e6d6bd', wall: '#6b3f2a', block: ['#8a5a44', '#b98b6e'], names: { V: 'BED', W: 'SOFA', D: 'TABLE' }
  });
  // name: level title. place: a real business district. twist: the one new thing.
  const DAYS = [
    { day: 'Monday', name: 'Stand-up Monday', place: 'Koramangala, Bengaluru', twist: 'Only the Boss is on the floor. Grab files, stay out of his red circle.' },
    { day: 'Tuesday', name: 'The Chatty Floor', place: 'Manyata Tech Park, Bengaluru', twist: 'New: a colleague wants small talk. Pantry cake distracts the Boss.' },
    { day: 'Wednesday', name: 'HR Is Back From Lunch', place: 'Whitefield, Bengaluru', twist: 'New: HR joins after lunch, and the Boss wants printouts.' },
    { day: 'Thursday', name: 'Client Visit', place: 'BKC, Mumbai', twist: 'New: the Boss is in a suit. He sees further and cake does not distract him.' },
    { day: 'Friday', name: 'New Open-Plan Floor', place: 'Cyber City, Gurugram', twist: 'New: almost no desks. There is nowhere to hide.' },
    { day: 'Monday', name: 'Work From Home', place: 'Kothrud, Pune', twist: 'New: the floor is your flat. Mummy and Papa are the bosses, chores are the meetings.' },
    { day: 'Tuesday', name: 'Fire Drill', place: 'Hinjewadi Phase 2, Pune', twist: 'New: when the alarm rings, touch the EXIT for attendance. Everyone else heads there too.' },
    { day: 'Wednesday', name: 'Appraisal Week', place: 'HITEC City, Hyderabad', twist: 'New: the VP is doing skip-levels. Two bosses from 9 AM, and the VP walks fast.' },
    { day: 'Thursday', name: 'Power Cut', place: 'Sector V, Salt Lake, Kolkata', twist: 'New: the genset runs half the lights. You only see what is near you.' },
    { day: 'Friday', name: 'Release Night', place: 'Outer Ring Road, Bengaluru', twist: 'New: bugs keep landing. Squash them or they cost you. The gate opens at 11 PM.' }
  ];
  const PERKS = [
    ['shoes', 'Friday sneakers', 'Walk 8% faster, all week.'],
    ['chai', 'Kadak chai', 'Chai comes more often and lasts longer.'],
    ['phones', 'Noise-cancelling headphones', 'Colleagues notice you from half as far and talk half as long.'],
    ['block', 'Focus-time calendar block', 'Meetings are a third shorter.'],
    ['macro', 'Autofill macro', 'Streaks last longer and go up to x7.'],
    ['busy', 'Looking-busy face', 'Stand still almost twice as long. Bosses spot you from a bit closer.'],
    ['cab', 'Pre-booked cab', 'The gate stays open 3 seconds longer.'],
    ['call', '"On a call" status', 'The first catch of every day is waved off.']
  ];
  const BADGES = [
    ['email', 'This Could Have Been an Email', 'Clear a day with zero meetings.'],
    ['inbox', 'Inbox Zero (for 4 Minutes)', 'Clear a whole reply-all storm.'],
    ['corner', 'Corner Piece', 'Eat pantry cake 3 times.'],
    ['hard', 'Hard Copy Hero', 'Finish 5 printouts.'],
    ['chai', 'Chai Pe Charcha', 'Drink 10 cups of chai.'],
    ['flow', 'Flow State', 'Reach a x5 streak.'],
    ['sharp', 'Out at 6:00:00', 'Leave with 6 seconds still on the gate.'],
    ['rated', 'Outstanding Rating', 'Get 3 stars on 5 different days.'],
    ['fnf', 'Full and Final Settlement', 'Clear all 10 days.'],
    ['notice', 'Serving Notice', 'Score 3,000 in Notice Period.']
  ];
  const RANK_SHORT = ['Intern', 'Trainee', 'Associate', 'Sr Assoc.', 'Team Lead', 'Manager', 'Sr Manager', 'AVP', 'VP'];
  const RANKS = ['Intern', 'Trainee', 'Associate', 'Senior Associate', 'Team Lead', 'Manager', 'Senior Manager', 'AVP', 'VP'];
  const DAY_TITLES = [
    ['Permanent Bench Resource', 'Your calendar is blocked till Diwali. Next Diwali.'],
    ['Meets Expectations', 'Appraisal: 3% hike, one pizza party and a "keep it up".'],
    ['Six O\u2019Clock Legend', 'Laptop shut on the dot. The whole floor heard the click.'],
    ['Employee of the Month', 'Did the work, dodged the meetings, left on time. HR is suspicious and slightly impressed.']
  ];
  const ENDLESS_TITLES = [
    ['Left for Better Opportunities', 'Farewell mail sent to all. Seven people replied "who is this?"'],
    ['Buyout Offered', 'They asked you to stay. You said you would "think about it".'],
    ['Serving Notice Peacefully', 'Ninety days, zero handover documents.'],
    ['PIP Candidate', 'Three meetings in one shift. HR has "a small concern".']
  ];
  const fmt = n => Number(n).toLocaleString('en-IN');
  const num = (v, d, lo, hi) => { v = Math.floor(Number(v)); return isFinite(v) ? KV.clamp(v, lo, hi) : d; };
  const flags = (o, known) => { const r = {}; if (o && typeof o === 'object') for (const k of known) if (o[k] === true) r[k] = true; return r; };

  // Saved progress. Anything missing or broken falls back to a fresh start.
  function load() {
    let s = null;
    try { s = KV.store.get(KEY, null); } catch (e) { /* storage unavailable */ }
    if (!s || typeof s !== 'object' || Array.isArray(s)) s = {};
    const arr = (a, hi) => DAYS.map((_, i) => num(Array.isArray(a) ? a[i] : 0, 0, 0, hi));
    return {
      played: num(s.played, 0, 0, 1e9), unlocked: num(s.unlocked, 1, 1, DAYS.length), stars: arr(s.stars, 3), best: arr(s.best, 1e7), xp: num(s.xp, 0, 0, 1e8),
      perks: flags(s.perks, PERKS.map(p => p[0])), ach: flags(s.ach, BADGES.map(b => b[0])), done: s.done === true,
      endless: num(s.endless, 0, 0, 1e9), dailyDay: typeof s.dailyDay === 'string' ? s.dailyDay.slice(0, 10) : '', dailyBest: num(s.dailyBest, 0, 0, 1e9), dailyTop: num(s.dailyTop, 0, 0, 1e9),
      cake: num(s.cake, 0, 0, 1e9), prints: num(s.prints, 0, 0, 1e9), chai: num(s.chai, 0, 0, 1e9)
    };
  }
  const store = s => { try { KV.store.set(KEY, s); } catch (e) { /* storage unavailable */ } };
  const starSum = s => s.stars.reduce((a, b) => a + b, 0);
  const rankOf = s => { const R = KV.config.office.ranks, n = starSum(s); let i = 0; while (i < R.length - 1 && n >= R[i + 1]) i++; return i; };
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const seeded = seed => () => { seed = seed + 0x6D2B79F5 | 0; let x = Math.imul(seed ^ seed >>> 15, 1 | seed); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h | 0; };
  const nextPerk = s => { const P = KV.config.office.perks, left = PERKS.filter(p => !s.perks[p[0]]).sort((a, b) => P[a[0]].cost - P[b[0]].cost)[0]; return left ? { name: left[1], need: P[left[0]].cost - s.xp } : null; };
  let pending = null;   // what the result screen's main button promised: { mode, n, quick, at }
  // "Play this round again" is only for the result card: leaving it by any link forgets the round.
  function replaySoon(p) { pending = p; addEventListener('hashchange', () => { if (pending === p) pending = null; }, { once: true }); }
  const newSeed = () => Math.floor(Math.random() * 4294967296);

  // ---------- one shift on the canvas ----------
  function engine(g, api, L, sv, first, onEnd) {
    const C = api.config, ctx = g.ctx, W = 360, H = 600, R = C.player.radius, S = C.score, PK = C.perks, endless = L.mode === 'endless';
    const has = k => !!sv.perks[k], skin = L.home ? HOME : OFFICE;
    const rnd = L.seed != null ? seeded(L.seed) : Math.random, rand = (a, b, r) => a + (r || rnd)() * (b - a), pick = (a, r) => a[Math.floor((r || rnd)() * a.length)];
    // A friend must get the same round whatever either of you does in it, so there each kind of draw has its own seeded run. Everywhere else it is all rnd.
    const ch = L.mode === 'challenge', run = name => ch ? seeded(hash(L.seed + ':' + name)) : rnd, eventR = run('event');
    const mq = q => !!window.matchMedia && matchMedia(q).matches;
    const calm = mq('(prefers-reduced-motion: reduce)'), finger = mq('(pointer: coarse)');
    const M = Object.assign({}, C.manager);
    if (L.suit) M.sight = C.suit.sight; if (L.dark) M.sight = C.dark.sight; if (has('busy')) M.sight *= PK.busy.sight;
    const F = Object.assign({}, C.colleague); if (has('phones')) { F.notice *= PK.phones.mul; F.talkSeconds *= PK.phones.mul; }
    const idleSecs = has('busy') ? PK.busy.idle : C.idle.seconds, meetMul = has('block') ? PK.block.mul : 1;
    const comboWin = C.combo.window + (has('macro') ? PK.macro.window : 0), comboMax = has('macro') ? PK.macro.max : C.combo.max;
    const chaiEvery = C.chai.every * (has('chai') ? PK.chai.every : 1), chaiBoost = C.chai.boost + (has('chai') ? PK.chai.boost : 0);
    const speedMul = has('shoes') ? PK.shoes.speed : 1, hard = L.hard || 1, secs = endless ? Infinity : L.secs;
    const hrT = endless ? C.endless.hrAt : L.hrAt != null ? L.hrAt * L.secs : Infinity, vpT = endless ? C.endless.vpAt : L.vp ? 0 : Infinity, buddyT = L.buddy != null ? L.buddy : Infinity;

    const X = [30, 130, 230, 330], Y = [60, 170, 280, 390, 500];
    const B = { l: 14, r: 346, t: 46, b: 566 }, EXIT = { x: 180, y: 566, w: 30 }, EXIT_NODE = 17;
    const PANTRY = { x: 44, y: 545, node: 16 }, PRINTER = { x: 316, y: 545 };
    const desks = [], nodes = [], dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
    let spots = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
      const k = L.layout[r][c], x = X[c] + 20, y = Y[r] + 20;
      if (k === 'D') desks.push({ x, y, w: 60, h: 70, k }); else if (k === 'W') desks.push({ x, y, w: 160, h: 70, k }); else if (k === 'V') desks.push({ x, y, w: 60, h: 180, k });
      else if (k === '.') spots.push({ x: x + 30, y: y + 35 });
    }
    for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) nodes.push({ x: X[c], y: Y[r], c, r });
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) spots.push({ x: X[c], y: Y[r] + 55 });
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) spots.push({ x: X[c] + 50, y: Y[r] });
    const inDesk = (x, y, pad) => desks.some(d => x > d.x - pad && x < d.x + d.w + pad && y > d.y - pad && y < d.y + d.h + pad);
    const lineFree = (a, b, pad) => { const n = Math.ceil(dist(a, b) / 6); for (let i = 1; i <= n; i++) if (inDesk(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n, pad)) return false; return true; };
    spots = spots.filter(s => !inDesk(s.x, s.y, R + 3));
    const nb = nodes.map((n, i) => { const o = []; if (n.c > 0) o.push(i - 1); if (n.c < 3) o.push(i + 1); if (n.r > 0) o.push(i - 4); if (n.r < 4) o.push(i + 4); return o.filter(j => lineFree(n, nodes[j], 4)); });
    const moveToward = (o, t, step) => { const d = dist(o, t); if (d <= step) { o.x = t.x; o.y = t.y; return true; } o.x += (t.x - o.x) / d * step; o.y += (t.y - o.y) / d * step; return false; };
    const nearestNode = o => nodes.reduce((best, n, i) => dist(n, o) + (lineFree(o, n, 4) ? 0 : 400) < dist(nodes[best], o) + (lineFree(o, nodes[best], 4) ? 0 : 400) ? i : best, 0);
    const mkWalker = (node, kind, shirt) => ({ x: nodes[node].x, y: nodes[node].y, target: node, prev: node, cool: 0, off: false, kind, shirt, state: 'patrol', alert: 0, say: null, pace: 1, rnd: run('walk' + kind) });

    // walkable cells for tap-to-move
    const CS = 10, CW = W / CS, CH = H / CS, cellOk = new Uint8Array(CW * CH);
    for (let cy = 0; cy < CH; cy++) for (let cx = 0; cx < CW; cx++) {
      const x = cx * CS + 5, y = cy * CS + 5;
      cellOk[cy * CW + cx] = x >= B.l && x <= B.r && y >= B.t && y <= B.b && !inDesk(x, y, R + 1) ? 1 : 0;
    }
    const cellOf = o => KV.clamp(Math.floor(o.y / CS), 0, CH - 1) * CW + KV.clamp(Math.floor(o.x / CS), 0, CW - 1);
    const cellPos = k => ({ x: (k % CW) * CS + 5, y: Math.floor(k / CW) * CS + 5 });
    function nearestFree(o) {
      let best = -1, bd = 1e9;
      for (let k = 0; k < cellOk.length; k++) if (cellOk[k]) { const d = dist(cellPos(k), o); if (d < bd) { bd = d; best = k; } }
      return best;
    }
    const prev = new Int32Array(cellOk.length);
    function findPath(from, to) {
      const s = cellOk[cellOf(from)] ? cellOf(from) : nearestFree(from);
      const e = cellOk[cellOf(to)] ? cellOf(to) : nearestFree(to);
      prev.fill(-2); const q = [e]; prev[e] = -1;
      for (let h = 0; h < q.length && prev[s] === -2; h++) {
        const k = q[h], cx = k % CW;
        for (const n of [k - CW, k + CW, cx > 0 ? k - 1 : -1, cx < CW - 1 ? k + 1 : -1]) if (n >= 0 && n < cellOk.length && cellOk[n] && prev[n] === -2) { prev[n] = k; q.push(n); }
      }
      const out = [];
      for (let k = prev[s]; k >= 0; k = prev[k]) out.push(cellPos(k));
      const end = { x: KV.clamp(to.x, B.l, B.r), y: KV.clamp(to.y, B.t, B.b) };
      if (cellOk[cellOf(to)] && !inDesk(end.x, end.y, R)) out.push(end);
      return out;
    }

    const p = { x: 180, y: 540, kind: 'You', boost: 0, safe: 0, path: null };
    const bosses = [mkWalker(1, skin.bosses[0], '#c9302c')];
    if (L.two) bosses.push(mkWalker(3, skin.bosses[1], '#3d6b4f'));
    const stats = { tasks: 0, meetings: 0, talks: 0, mails: 0, cake: 0, prints: 0, chai: 0, drills: 0, bugs: 0, gold: 0, bonus: 0, penalty: 0, bestStreak: 0, inbox: 0, gateLeft: 0 };
    let t = 0, hold = null, phase = 'work', escapeT = C.escapeSeconds + (has('cab') ? PK.cab.seconds : 0), ended = false, moved = false;
    let task = null, chai = null, chaiT = chaiEvery * 0.4, toast = null, streak = 0, streakT = 0, callLeft = has('call') ? 1 : 0;
    let buddy = null, mails = [], mailT = 0, mailBad = false, cake = null, distract = 0, distractNode = PANTRY.node, printJob = null, drill = null;
    let evT = C.events.firstAt, bag = [], files = 0, eventNo = 0, lastTick = 0, shake = 0, warned = false, hrIn = false, vpIn = false;
    let touch = null, joy = null, dest = null, idleT = 0, spotted = false, flash = 0;
    const floats = [], sparks = [];

    const say = (s, sec) => { toast = { s, t: sec || 1.6 }; };
    const float = (x, y, s, color) => { const half = s.length * 4.4 + 6; floats.push({ x: KV.clamp(x, half, W - half), y, s, color: color || '#fff1cf', t: 0 }); };
    const pop = (x, y, color, n) => { for (let i = 0; i < (n || 8); i++) { const a = Math.random() * 7, v = KV.rand(40, 120); sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, color, t: 0 }); } };
    const liveScore = escaped => Math.max(0, stats.tasks * S.task + stats.penalty + stats.bonus + (escaped ? S.escape : 0) + (stats.tasks >= L.quota ? S.quotaBonus : 0));
    // In a friend's round the seed ranks all spots and the first free one is taken, so where you stand hardly changes where things land.
    const freeSpot = (min, r) => {
      const ok = s => dist(s, p) > min && (!task || dist(s, task) > 20) && !mails.some(m => dist(m, s) < 20);
      if (ch) return spots.map(s => [r(), s]).sort((a, b) => a[0] - b[0]).map(x => x[1]).find(ok) || null;
      const o = spots.filter(ok); return o.length ? pick(o) : null;
    };
    const spawnTask = start => {
      // The first file sits mid-floor, away from the boss, so the opening move is safe.
      const r = run('file' + files++), s = (start && pick(spots.filter(q => q.y > 200 && q.y < 420), r)) || freeSpot(110, r) || pick(spots, r);
      const gold = !start && r() < C.gold.chance;
      task = { kind: gold ? GOLD : pick(TASKS, r), gold, born: t, x: s.x, y: s.y };
    };
    spawnTask(true);
    const fmtHour = h => ((Math.floor(h) + 11) % 12 + 1) + ':00 ' + (h % 24 < 12 ? 'AM' : 'PM');
    say(endless ? 'Notice Period: 3 meetings and you are out.' : L.mode === 'daily' ? 'Daily shift: same floor for everyone today.' : ch ? (L.friend != null ? 'Beat your friend\u2019s ' + fmt(L.friend) + '. Same floor, same files.' : 'Your friend will get this exact shift.') : 'Day ' + (L.n + 1) + ': ' + DAYS[L.n].name, 2.2);

    function mash() {
      if (hold) {
        const cut = hold.kind === 'talk' ? C.mash.talk : C.mash.meeting;
        hold.t = Math.max(hold.t - cut, Math.min(hold.t, hold.min - hold.el));
        hold.pulse = 1; KV.sfx('tick'); return true;
      }
      if (printJob && dist(p, PRINTER) < C.print.reach) { printJob.prog += C.mash.print; printJob.pulse = 1; KV.sfx('tick'); return true; }
      return false;
    }
    const keys = KV.keys(k => { if (hold || k === ' ' || k === 'enter') mash(); });

    const onDown = e => {
      const pt = g.toLocal(e);
      if (g.canvas.setPointerCapture) try { g.canvas.setPointerCapture(e.pointerId); } catch (err) { /* synthetic pointer */ }
      if (ended) return;
      if (hold) { mash(); return; }
      if (printJob && dist(p, PRINTER) < C.print.reach && dist(pt, PRINTER) < 70) { mash(); return; }
      touch = { x: pt.x, y: pt.y, id: e.pointerId }; joy = null;
      goTo(pt);
    };
    const onMove = e => {
      if (!touch || hold) return;
      const pt = g.toLocal(e), dx = pt.x - touch.x, dy = pt.y - touch.y;
      if (joy || Math.hypot(dx, dy) > C.touch.dragStart) { joy = { x: dx, y: dy }; p.path = null; dest = null; }
    };
    const onUp = () => { touch = null; joy = null; };
    const onBlur = () => { keys.down.clear(); touch = null; joy = null; };
    g.canvas.addEventListener('pointerdown', onDown); g.canvas.addEventListener('pointermove', onMove);
    g.canvas.addEventListener('pointerup', onUp); g.canvas.addEventListener('pointercancel', onUp);
    addEventListener('blur', onBlur);

    function goTo(pt) {
      const snaps = [task, chai, cake, printJob && PRINTER, (phase === 'escape' || drill) && EXIT].concat(mails).filter(Boolean);
      let to = { x: pt.x, y: pt.y };
      for (const s of snaps) if (dist(s, pt) < C.touch.snap) { to = { x: s.x, y: s.y }; break; }
      if (!cellOk[cellOf(to)]) to = cellPos(nearestFree(to));
      p.path = findPath(p, to); dest = { x: to.x, y: to.y, t: 0 }; moved = true; KV.sfx('tap');
    }

    const startHour = C.startHour, endHour = L.endHour || C.endHour;
    const clock = () => {
      if (endless) return Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
      const h = startHour + (endHour - startHour) * Math.min(t / secs, 1), hh = Math.floor(h), mm = Math.floor((h - hh) * 12) * 5;
      return ((hh + 11) % 12 + 1) + ':' + String(mm).padStart(2, '0') + (hh < 12 ? ' AM' : ' PM');
    };

    function finish(escaped, note) {
      if (ended) return; ended = true;
      stats.gateLeft = escaped ? escapeT : 0;
      onEnd({ score: liveScore(escaped), escaped, note, stats });
    }

    function grab(points, x, y, label, color, sound) {
      stats.bonus += points; float(x, y - 18, '+' + points + (label ? ' ' + label : ''), color); pop(x, y, color); KV.sfx(sound || 'coin');
    }

    // When a desk corner blocks a straight push, which way to slip round it (-1, 0 or 1).
    const slide = (free, reach) => free(-reach) ? -1 : free(reach) ? 1 : 0;

    function movePlayer(dt) {
      let vx = 0, vy = 0; const k = keys.down;
      if (k.has('arrowleft') || k.has('a')) vx -= 1;
      if (k.has('arrowright') || k.has('d')) vx += 1;
      if (k.has('arrowup') || k.has('w')) vy -= 1;
      if (k.has('arrowdown') || k.has('s')) vy += 1;
      let sp = (p.boost > 0 ? C.player.chaiSpeed : C.player.speed) * speedMul * dt;
      if (vx || vy) { p.path = null; dest = null; moved = true; sp *= C.player.keySpeed; }
      else if (joy) { vx = joy.x; vy = joy.y; }
      else if (p.path && p.path.length) {
        while (p.path.length > 1 && lineFree(p, p.path[1], R + 1)) p.path.shift();
        if (moveToward(p, p.path[0], sp)) p.path.shift();
        if (!p.path.length) { p.path = null; dest = null; }
        return;
      }
      const m = Math.hypot(vx, vy); if (!m) return;
      const nx = KV.clamp(p.x + vx / m * sp, B.l, B.r), ny = KV.clamp(p.y + vy / m * sp, B.t, B.b);
      const okX = !inDesk(nx, p.y, R), okY = !inDesk(p.x, ny, R), A = C.player.cornerAssist;
      if (okX) p.x = nx; else if (!vy) p.y += slide(o => !inDesk(nx, p.y + o, R), A) * sp;
      if (okY) p.y = ny; else if (!vx) p.x += slide(o => !inDesk(p.x + o, ny, R), A) * sp;
    }

    // Walk the corridor graph: towards `aim` if given, otherwise wander.
    function stroll(b, sp, aim) {
      if (b.off) { b.off = false; b.target = nearestNode(b); }
      if (moveToward(b, nodes[b.target], sp)) {
        const opts = nb[b.target];
        const next = aim
          ? opts.reduce((best, i) => dist(nodes[i], aim) < dist(nodes[best], aim) ? i : best)
          : pick(opts.length > 1 ? opts.filter(i => i !== b.prev) : opts, b.rnd);
        b.prev = b.target; b.target = dist(nodes[b.target], aim || { x: -999, y: 0 }) < 8 ? b.target : next;
      }
    }
    // Cake and fire drills pull the bosses away. A boss in a suit ignores cake.
    const lured = () => distract > 0 && !(L.suit && !drill);

    function moveBoss(b, dt) {
      b.cool -= dt;
      if (lured()) { b.state = 'patrol'; b.say = drill ? 'Drill!' : skin === HOME ? 'Pakode!' : 'Cake!'; stroll(b, M.patrol * 1.15 * dt, nodes[distractNode]); return; }
      const d = dist(b, p), esc = phase === 'escape', lazy = idleT > idleSecs;
      if (b.cool > 0) { b.state = 'patrol'; b.say = null; }
      else if (esc) b.state = 'chase';
      else if (b.state === 'patrol' && (d < M.sight || lazy)) {
        b.state = 'alert'; b.alert = M.alert; const idle = lazy && d >= M.sight;
        b.say = idle ? pick(skin.idle || IDLE_LINES) : pick(skin.lines || (b.kind === 'HR' ? HR_LINES : BOSS_LINES)); KV.sfx('tick');
        if (idle) say('Khaali dikhe toh kaam milega. Keep moving.', 2.2); else if (!spotted && first) { spotted = true; say(b.kind + ' has seen you. Get out of the red circle.', 2.4); }
      }
      else if (b.state === 'chase' && d > M.loseSight && !lazy) { b.state = 'patrol'; b.say = null; }
      if (b.state === 'alert') { if ((b.alert -= dt) <= 0) b.state = 'chase'; return; }
      const chasing = b.state === 'chase', prog = endless ? Math.min(t / C.endless.ramp, 1) * C.endless.top : Math.min(t / secs, 1);
      const chase = (M.chaseStart + (M.chaseEnd - M.chaseStart) * prog) * hard;
      const sp = (esc ? M.escape * hard : chasing ? chase : M.patrol * b.pace) * dt;
      if (chasing && lineFree(b, p, 4)) { moveToward(b, p, sp); b.off = true; return; }
      stroll(b, sp, chasing ? p : null);
    }

    function moveBuddy(dt) {
      buddy.cool -= dt;
      const keen = buddy.cool <= 0 && dist(buddy, p) < F.notice && !hold;
      buddy.say = keen ? (skin === HOME ? 'Suno na!' : 'Arre, suno!') : null;
      if (keen && lineFree(buddy, p, 4)) { moveToward(buddy, p, F.chase * dt); buddy.off = true; }
      else stroll(buddy, F.speed * dt, keen ? p : null);
      if (keen && p.safe <= 0 && dist(buddy, p) < F.catchDist) {
        stats.talks++; buddy.cool = F.rest; buddy.say = null;
        hold = { kind: 'talk', t: F.talkSeconds, total: F.talkSeconds, min: Math.min(C.mash.minHold, F.talkSeconds * 0.6), el: 0, s: pick(skin.talk || SMALL_TALK), by: buddy.kind, pulse: 0 };
        p.path = null; dest = null; joy = null; touch = null; streak = 0; KV.sfx('bad');
      }
    }

    function startEvent() {
      if (!bag.length) bag = L.events.slice().reverse();
      const kind = bag.pop(), r = run('spots' + eventNo++);
      if (kind === 'mail' || kind === 'bug') {
        const n = kind === 'bug' ? C.bug.count : C.mail.count; mailBad = kind === 'bug';
        mails = []; for (let i = 0; i < n; i++) { const s = freeSpot(40, r); if (s) mails.push({ x: s.x, y: s.y }); }
        mailT = mailBad ? C.bug.seconds : C.mail.seconds;
        say(mailBad ? 'Prod is down. Squash the bugs before they ship!' : 'REPLY ALL storm on Chitthi Mail. Clear them!', 2.4);
      } else if (kind === 'cake') {
        cake = { x: PANTRY.x, y: PANTRY.y, t: C.cake.seconds }; distract = C.cake.distract; distractNode = PANTRY.node; chai = null;
        say(L.suit ? 'Cake in the pantry. The Boss cannot leave the client.' : skin.cakeSay, 2.6);
      } else if (kind === 'drill') {
        drill = { t: C.drill.seconds }; distract = C.drill.seconds; distractNode = EXIT_NODE;
        say('FIRE DRILL. Touch the EXIT for attendance.', 2.6);
      } else {
        printJob = { t: C.print.seconds, prog: 0, pulse: 0 }; say(skin.printSay, 2.4);
      }
      KV.sfx('good');
    }

    function caught(b) {
      if (phase === 'escape') return finish(false, skin.late(b.kind));
      if (callLeft > 0) {
        callLeft--; bosses.forEach(o => { o.cool = PK.call.cool; o.state = 'patrol'; o.say = null; });
        float(p.x, p.y - 24, 'On a call', '#9ad0ff'); say('Status: On a call. ' + b.kind + ' backed off. Once a day.', 2.4); KV.sfx('good'); return;
      }
      // Every meeting of the day runs longer and costs more than the last.
      const E = C.escalate, n = Math.min(stats.meetings, E.cap), secsM = (C.meetingSeconds + n * E.seconds) * meetMul, cost = S.meeting + n * E.penalty;
      stats.meetings++; stats.penalty += cost; streak = 0; flash = 0.25;
      float(p.x, p.y - 24, String(cost), '#ff8a8a'); pop(p.x, p.y, '#c9302c', 12); shake = 0.35; KV.sfx('bad');
      if (endless && stats.meetings >= C.endless.strikes) return finish(false, 'Meeting no. 3 was with HR. Subject: \u201cQuick chat about your future.\u201d');
      const wasTalk = hold && hold.kind === 'talk', list = skin.chores || (b.kind === 'HR' ? HR_EVENTS : b.kind === 'VP' ? VP_EVENTS : MEETINGS);
      hold = { kind: 'meeting', t: secsM, total: secsM, min: (C.mash.minHold + n * E.minHold) * meetMul, el: 0, no: stats.meetings, s: pick(list), by: wasTalk ? b.kind + ' joined the chat and' : b.kind, pulse: 0 };
      p.path = null; dest = null; joy = null; touch = null;
    }
    const joinFar = (kind, shirt, line) => {
      const far = [0, 1, 2, 3].reduce((a, i) => dist(nodes[i], p) > dist(nodes[a], p) ? i : a, 0);
      const w = mkWalker(far, kind, shirt); w.cool = 2; bosses.push(w); if (line) say(line, 2.2); return w;
    };

    function update(dt) {
      t += dt; p.boost -= dt; p.safe -= dt; distract -= dt; streakT -= dt; shake -= dt; flash -= dt;
      if (streakT <= 0) streak = 0;
      if (toast && (toast.t -= dt) <= 0) toast = null;
      if (dest) dest.t += dt;
      for (let i = floats.length - 1; i >= 0; i--) { const f = floats[i]; f.t += dt; f.y -= 26 * dt; if (f.t > 1.1) floats.splice(i, 1); }
      for (let i = sparks.length - 1; i >= 0; i--) { const s = sparks[i]; s.t += dt; s.x += s.vx * dt; s.y += s.vy * dt; if (s.t > 0.45) sparks.splice(i, 1); }

      if (phase === 'work' && !warned && t >= secs - C.warnSeconds) { warned = true; say(skin.warn, 2.4); }
      if (phase === 'work' && t >= secs && !hold) {
        phase = 'escape'; buddy = null; mails = []; cake = null; printJob = null; drill = null; distract = 0;
        bosses.forEach(b => { b.cool = C.escapeHeadStart + (has('cab') ? PK.cab.head : 0); b.state = 'patrol'; b.say = null; });
        say(skin.open(fmtHour(endHour)), 2.5); KV.sfx('good');
      }
      if (phase === 'escape') {
        escapeT -= dt;
        if (Math.ceil(escapeT) !== lastTick) { lastTick = Math.ceil(escapeT); if (lastTick <= 5) KV.sfx('tick'); }
        if (escapeT <= 0) return finish(false, skin.shut);
      }
      if (!vpIn && t >= vpT) { vpIn = true; joinFar('VP', '#5a3d8a', t > 1 && 'The VP is on the floor for skip-levels.').pace = C.vp.patrol; }
      if (!hrIn && t >= hrT && phase === 'work') { hrIn = true; joinFar('HR', '#e8327c', 'Lunch over. HR is on the floor.'); }
      if (!buddy && phase === 'work' && t >= buddyT) {
        const far = nodes.reduce((a, n, i) => dist(n, p) > dist(nodes[a], p) ? i : a, 0);
        buddy = mkWalker(far, pick(skin.buddy || COLLEAGUES), '#7a5cc4'); buddy.cool = 2;
      }
      const atExit = p.y >= B.b - 2 && Math.abs(p.x - EXIT.x) < EXIT.w;

      if (hold) {
        hold.t -= dt; hold.el += dt; hold.pulse -= dt * 5;
        if (hold.t <= 0) {
          if (hold.kind === 'meeting') bosses.forEach(b => { b.cool = M.cooldown; b.state = 'patrol'; b.say = null; });
          hold = null; p.safe = 1.5; idleT = 0; KV.sfx('good');
        }
      } else {
        const ox = p.x, oy = p.y;
        movePlayer(dt);
        const waiting = p.x === ox && p.y === oy && (moved || t > C.idle.grace) && !(printJob && dist(p, PRINTER) < C.print.reach);
        idleT = waiting ? idleT + dt : 0;
        if (task && dist(task, p) < 16) {
          stats.tasks++; streak = streakT > 0 ? Math.min(streak + 1, comboMax) : 1; streakT = comboWin;
          stats.bestStreak = Math.max(stats.bestStreak, streak);
          const extra = (streak - 1) * C.combo.bonus + (task.gold ? C.gold.points : 0); stats.bonus += extra; if (task.gold) stats.gold++;
          float(task.x, task.y - 18, '+' + (S.task + extra) + (task.gold ? '  bonus letter!' : streak > 1 ? '  streak x' + streak : ''), task.gold ? '#ffd76a' : '#8df0b8'); pop(task.x, task.y, task.kind.color, task.gold ? 18 : 10);
          say(stats.tasks === L.quota ? 'Target done: +' + S.quotaBonus + '. Keep going for stars.' : pick(task.kind.done), 1.5);
          KV.sfx(stats.tasks === L.quota || task.gold ? 'win' : 'good'); spawnTask();
        }
        if (chai && dist(chai, p) < 18) { chai = null; stats.chai++; p.boost = chaiBoost; float(p.x, p.y - 24, 'Chai power!', '#f5b700'); pop(p.x, p.y, '#f5b700'); KV.sfx('coin'); }
        for (let i = mails.length - 1; i >= 0; i--) if (dist(mails[i], p) < 16) {
          const m = mails.splice(i, 1)[0];
          if (mailBad) { stats.bugs++; grab(C.bug.points, m.x, m.y, '', '#ffb0a8'); if (!mails.length) say('All bugs squashed. It works on your machine.', 1.6); }
          else { stats.mails++; grab(C.mail.points, m.x, m.y, '', '#9ad0ff'); if (!mails.length) { stats.inbox++; say('Inbox zero. For 4 minutes.', 1.6); } }
        }
        if (cake && dist(cake, p) < 20) { stats.cake++; grab(C.cake.points, cake.x, cake.y, skin.cake.toLowerCase(), '#ffb3d1'); cake = null; say(skin.cakeGot, 1.6); }
        if (printJob && dist(p, PRINTER) < C.print.reach) {
          printJob.prog += dt / C.print.auto;
          if (printJob.prog >= 1) { stats.prints++; grab(C.print.points, PRINTER.x, PRINTER.y, '', '#fff1cf', 'good'); printJob = null; say(skin.printGot, 1.6); }
        }
        if (drill && atExit) {
          stats.drills++; grab(C.drill.points, EXIT.x, B.b - 10, 'attendance', '#8df0b8', 'good'); drill = null; distract = 0; p.safe = 1;
          bosses.forEach(b => { b.cool = C.drill.cool; }); say('Attendance marked. Now get away from the crowd.', 2);
        }
        if (phase === 'escape' && atExit) return finish(true, pick(ESCAPED));
      }

      if (phase === 'work') {
        if (mails.length && (mailT -= dt) <= 0) {
          if (mailBad) { stats.penalty += C.bug.penalty * mails.length; float(180, 300, String(C.bug.penalty * mails.length), '#ff8a8a'); say(mails.length + (mails.length > 1 ? ' bugs' : ' bug') + ' went to production.', 1.8); KV.sfx('bad'); }
          else say(mails.length + ' mails left unread. As usual.', 1.6);
          mails = [];
        }
        if (cake && (cake.t -= dt) <= 0) { cake = null; say(skin.cakeOver, 1.6); }
        if (printJob) { printJob.pulse -= dt * 5; if ((printJob.t -= dt) <= 0) { printJob = null; say(skin.printOver, 1.4); } }
        if (drill && (drill.t -= dt) <= 0) { drill = null; say('Drill over. HR noted who was missing.', 1.8); }
        if (!mails.length && !cake && !printJob && !drill && L.events.length && (evT -= dt) <= 0 && t < secs - C.events.quietEnd) { startEvent(); evT = rand(C.events.every[0], C.events.every[1], eventR); }
        if (!chai && !cake && (chaiT -= dt) <= 0) { chai = { x: PANTRY.x, y: PANTRY.y }; chaiT = chaiEvery; }
      }

      if (!hold || hold.kind === 'talk') {
        for (const b of bosses) {
          moveBoss(b, dt);
          if (!lured() && p.safe <= 0 && b.cool <= 0 && dist(b, p) < M.catchDist) { caught(b); if (ended) return; break; }
        }
        if (buddy && !hold) moveBuddy(dt);
      }
      const sc = liveScore(false), nextStar = L.stars && L.stars.find(s => sc < s);
      api.hud([[endless ? 'Shift' : 'Time', clock(), phase === 'escape'], [ch && L.friend != null ? 'Friend: ' + fmt(L.friend) : 'Score', fmt(sc)],
        endless ? ['Meetings', stats.meetings + ' / ' + C.endless.strikes, stats.meetings >= C.endless.strikes - 1] : L.stars ? (nextStar ? ['Next star', fmt(nextStar)] : ['Stars', '3 of 3']) : ['Files', stats.tasks + ' / ' + L.quota]]);
    }

    // Draw text shrunk to fit `max` px wide.
    function fit(s, x, y, max, size, color, weight) {
      ctx.font = '800 ' + size + 'px "Baloo 2", system-ui, sans-serif';
      const w = ctx.measureText(s).width;
      D.text(ctx, s, x, y, w > max ? Math.max(11, Math.floor(size * max / w)) : size, color, 'center', weight || 800);
    }
    // Notices sit on the header strip so they never cover the top corridor.
    function notice(s, bg, fg) {
      D.rr(ctx, 6, 3, W - 12, 30, 9, bg || '#06222a'); fit(s, W / 2, 19, W - 28, 15, fg || '#fff1cf');
    }
    function bubble(x, y, s, bg, fg) {
      ctx.font = '800 12px "Baloo 2", system-ui, sans-serif';
      const w = ctx.measureText(s).width + 12, bx = KV.clamp(x - w / 2, 4, W - w - 4);
      D.rr(ctx, bx, y - 10, w, 20, 7, bg || '#fff1cf');
      D.text(ctx, s, bx + w / 2, y + 1, 12, fg || '#1b1a17', 'center', 800);
    }

    function drawFloor() {
      ctx.fillStyle = skin.floor; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(0,0,0,.06)'; ctx.lineWidth = 1;
      for (let y = 40; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      for (let x = 40; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 36); ctx.lineTo(x, H); ctx.stroke(); }
      ctx.fillStyle = skin.wall; ctx.fillRect(0, 0, W, 36);
      D.rr(ctx, 60, 5, 240, 26, 3, '#f7f7f2'); fit(skin.board, 180, 19, 228, 12, '#c9302c');
      ctx.fillStyle = skin.wall; ctx.fillRect(0, 578, W, 22);
      if (streak > 1) {
        D.text(ctx, 'STREAK x' + streak, 8, 586, 12, '#f5b700', 'left', 800);
        D.rr(ctx, 8, 594, 76, 4, 2, 'rgba(255,255,255,.18)'); D.rr(ctx, 8, 594, 76 * Math.max(0, streakT / comboWin), 4, 2, '#f5b700');
      }
      D.text(ctx, 'FILES ' + stats.tasks + (isFinite(L.quota) && stats.tasks < L.quota ? ' / ' + L.quota : ''), 352, 590, 12, isFinite(L.quota) && stats.tasks >= L.quota ? '#8df0b8' : '#fff1cf', 'right', 800);
      D.rr(ctx, 14, 520, 62, 50, 6, '#b98b5e'); D.text(ctx, skin.pantry, 45, 529, 11, '#3a2412', 'center', 800);
      const hot = printJob && Math.floor(t * 4) % 2;
      D.rr(ctx, 284, 520, 62, 50, 6, hot ? '#f5b700' : '#8d98a3'); D.rr(ctx, 298, 536, 38, 18, 3, '#3b4650'); D.rr(ctx, 304, 530, 26, 8, 1, '#fff');
      D.text(ctx, printJob ? skin.printNow : skin.printer, 315, 562, 11, '#1b1a17', 'center', 800);
      const open = phase === 'escape' || !!drill;
      if (open) { ctx.fillStyle = 'rgba(53,179,122,' + (calm ? 0.35 : 0.25 + 0.2 * Math.sin(t * 8)) + ')'; ctx.beginPath(); ctx.arc(EXIT.x, 580, 46, Math.PI, 0); ctx.fill(); }
      D.rr(ctx, EXIT.x - 44, 574, 88, 26, 4, open ? '#1e8e5a' : '#8a2f2a');
      fit(open || skin === HOME ? skin.exit : endless ? 'NO EXIT' : 'EXIT ' + fmtHour(endHour).replace(':00', ''), EXIT.x, 588, 82, 13, '#fff1cf');
      for (const d of desks) {
        D.rr(ctx, d.x, d.y, d.w, d.h, 6, skin.block[0]); D.rr(ctx, d.x + 4, d.y + 4, d.w - 8, d.h - 8, 4, skin.block[1]);
        if (skin.names) D.text(ctx, skin.names[d.k], d.x + d.w / 2, d.y + d.h / 2, 12, 'rgba(58,36,18,.75)', 'center', 800);
        else for (let sy = 14; sy < d.h - 20; sy += 30) for (let sx = 10; sx < d.w - 20; sx += 24) D.rr(ctx, d.x + sx, d.y + sy, 16, 11, 2, '#22313a');
      }
    }

    function drawItems() {
      if (task) {
        const bob = calm ? 0 : Math.sin(t * 6) * 2, grow = Math.min(1, (t - task.born) * 5);
        ctx.fillStyle = task.gold ? 'rgba(245,183,0,.4)' : 'rgba(53,179,122,.3)'; ctx.beginPath(); ctx.arc(task.x, task.y, (18 + bob) * grow, 0, 7); ctx.fill();
        D.rr(ctx, task.x - 13, task.y - 13, 26, 26, 3, task.gold ? '#fff3c4' : '#fff'); D.rr(ctx, task.x - 13, task.y - 13, 26, 7, 3, task.kind.color);
        D.text(ctx, task.kind.tag, task.x, task.y + 5, 10, task.kind.color, 'center', 800);
      }
      for (const m of mails) {
        ctx.globalAlpha = mailT < 2.5 && Math.floor(t * 8) % 2 ? 0.4 : 1;
        if (mailBad) { D.rr(ctx, m.x - 13, m.y - 9, 26, 18, 9, '#ffe1dc', '#b3261e'); D.text(ctx, 'BUG', m.x, m.y + 1, 11, '#b3261e', 'center', 800); }
        else { D.rr(ctx, m.x - 11, m.y - 8, 22, 16, 2, '#eaf4ff', '#2f6fde'); D.text(ctx, '@', m.x, m.y, 12, '#2f6fde', 'center', 800); }
        ctx.globalAlpha = 1;
      }
      if (chai) {
        D.rr(ctx, chai.x - 6, chai.y - 6, 12, 16, 3, 'rgba(255,255,255,.75)'); D.rr(ctx, chai.x - 5, chai.y - 1, 10, 10, 2, '#a5622a');
        D.text(ctx, 'CHAI', chai.x, chai.y + 18, 11, '#3a2412', 'center', 800);
      }
      if (cake) {
        ctx.fillStyle = 'rgba(232,50,124,.25)'; ctx.beginPath(); ctx.arc(cake.x, cake.y, 18 + (calm ? 0 : Math.sin(t * 6) * 2), 0, 7); ctx.fill();
        D.rr(ctx, cake.x - 11, cake.y - 2, 22, 12, 3, '#7a4a2a'); D.rr(ctx, cake.x - 11, cake.y - 5, 22, 6, 3, '#ffd6e6');
        D.text(ctx, skin.cake, cake.x, cake.y + 18, 11, '#3a2412', 'center', 800);
      }
      if (printJob) {
        const near = dist(p, PRINTER) < C.print.reach;
        D.rr(ctx, 284, 508, 62, 7, 3, 'rgba(0,0,0,.35)'); D.rr(ctx, 284, 508, 62 * Math.min(1, printJob.prog), 7, 3, '#35b37a');
        if (near) bubble(PRINTER.x - 14, 492 - Math.max(0, printJob.pulse) * 3, skin.printTap, '#06222a', '#f5b700');
      }
    }

    // Dark plate behind the name so it reads on the pale floor.
    function who(o, shirt, skinTone) {
      ctx.font = '800 12px "Baloo 2", system-ui, sans-serif';
      const w = ctx.measureText(o.kind).width + 8, x = KV.clamp(o.x, w / 2 + 2, W - w / 2 - 2);
      D.person(ctx, o.x, o.y, shirt, '', skinTone);
      D.rr(ctx, x - w / 2, o.y - 30, w, 15, 5, 'rgba(6,34,42,.82)'); D.text(ctx, o.kind, x, o.y - 22, 12, '#fff1cf', 'center', 800);
    }

    function drawPeople() {
      const lure = lured();
      for (const b of bosses) {
        const hot = b.state !== 'patrol';
        if (b.cool <= 0 && phase === 'work' && !lure) {
          ctx.strokeStyle = hot ? 'rgba(201,48,44,.6)' : 'rgba(201,48,44,.22)'; ctx.lineWidth = hot ? 2 : 1; ctx.setLineDash([4, 5]);
          ctx.beginPath(); ctx.arc(b.x, b.y, M.sight, 0, 7); ctx.stroke(); ctx.setLineDash([]); ctx.lineWidth = 1;
        }
        ctx.globalAlpha = b.cool > 0 ? 0.55 : 1; who(b, L.suit && b === bosses[0] ? '#1f2b3a' : b.shirt, '#b97a4c'); ctx.globalAlpha = 1;
        if (b === bosses[0] && skin !== HOME) { ctx.fillStyle = L.suit ? '#c9302c' : '#1b1a17'; ctx.fillRect(b.x - 1.5, b.y - 2, 3, 9); }
        if (b.state === 'alert') D.text(ctx, '!', b.x + 12, b.y - 12, 18, '#c9302c', 'center', 800);
        if (b.say && b.state !== 'alert') bubble(b.x, b.y - 42, b.say);
      }
      if (buddy) {
        ctx.globalAlpha = buddy.cool > 0 ? 0.55 : 1; who(buddy, buddy.shirt, '#d19a6a'); ctx.globalAlpha = 1;
        if (buddy.say) bubble(buddy.x, buddy.y - 42, buddy.say, '#e9defc');
      }
      if (p.safe > 0 && !calm && Math.floor(t * 12) % 2) ctx.globalAlpha = 0.4;
      if (p.boost > 0) { ctx.strokeStyle = '#f5b700'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p.x, p.y, 15, 0, 7); ctx.stroke(); ctx.lineWidth = 1; }
      who(p, '#2f6fde'); ctx.globalAlpha = 1;
    }

    // Power cut: only a pool of light round the player. Things to collect still show as faint markers.
    function drawDark() {
      ctx.save(); ctx.beginPath(); ctx.rect(0, 36, W, 542); ctx.clip();
      ctx.beginPath(); ctx.rect(0, 36, W, 542); ctx.moveTo(p.x + C.dark.radius, p.y); ctx.arc(p.x, p.y, C.dark.radius, 0, 7, true);
      ctx.fillStyle = 'rgba(5,14,20,.86)'; ctx.fill('evenodd'); ctx.restore();
      ctx.lineWidth = 2;
      for (const o of [task, chai, cake, printJob && PRINTER].concat(mails)) if (o && dist(o, p) > C.dark.radius - 8) {
        ctx.strokeStyle = o === task ? 'rgba(141,240,184,.9)' : 'rgba(255,241,207,.55)'; ctx.beginPath(); ctx.arc(o.x, o.y, o === task ? 9 : 6, 0, 7); ctx.stroke();
      }
      ctx.lineWidth = 1;
    }

    function drawGuides() {
      if (dest) {
        const r = 7 + Math.max(0, 1 - dest.t * 4) * 8;
        ctx.strokeStyle = 'rgba(47,111,222,.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(dest.x, dest.y, r, 0, 7); ctx.stroke(); ctx.lineWidth = 1;
      }
      if (joy && touch) {
        const m = Math.hypot(joy.x, joy.y) || 1, k = Math.min(m, 30) / m;
        ctx.fillStyle = 'rgba(6,34,42,.18)'; ctx.beginPath(); ctx.arc(touch.x, touch.y, 34, 0, 7); ctx.fill();
        ctx.fillStyle = 'rgba(6,34,42,.5)'; ctx.beginPath(); ctx.arc(touch.x + joy.x * k, touch.y + joy.y * k, 14, 0, 7); ctx.fill();
      }
      if (first && stats.tasks === 0 && task && t < C.hintSeconds) {
        ctx.strokeStyle = 'rgba(30,142,90,.7)'; ctx.lineWidth = 2; ctx.setLineDash([3, 6]); ctx.lineDashOffset = calm ? 0 : -t * 30;
        ctx.beginPath(); ctx.arc(task.x, task.y, 26, 0, 7); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; ctx.lineWidth = 1;
        bubble(task.x, task.y + (task.y < 110 ? 40 : -40), moved || !finger ? 'Grab this file' : 'Tap this file', '#1e8e5a', '#fff');
      }
      for (const s of sparks) { ctx.globalAlpha = 1 - s.t / 0.45; ctx.fillStyle = s.color; ctx.fillRect(s.x - 2, s.y - 2, 4, 4); }
      ctx.globalAlpha = 1;
      for (const f of floats) {
        ctx.globalAlpha = Math.min(1, (1.1 - f.t) * 3);
        for (const [ox, oy] of [[-1, 0], [1, 0], [0, -1], [0, 2]]) D.text(ctx, f.s, f.x + ox, f.y + oy, 15, '#06222a', 'center', 800);
        D.text(ctx, f.s, f.x, f.y, 15, f.color, 'center', 800);
      }
      ctx.globalAlpha = 1;
    }

    // The panel sits on whichever half of the floor the player is not in, so you can still see who caught you.
    function drawHold() {
      const talk = hold.kind === 'talk', top = p.y > 300 ? 44 : 420;
      ctx.fillStyle = talk ? 'rgba(52,32,96,.93)' : 'rgba(6,34,42,.93)'; ctx.fillRect(0, top, W, 150);
      fit(talk ? hold.by + ' caught you for small talk' : skin.meet(hold.by, hold.no), W / 2, top + 24, W - 24, 15, '#f5b700', 700);
      fit(talk ? '\u201c' + hold.s + '\u201d' : hold.s, W / 2, top + 54, W - 24, 20, '#fff1cf');
      D.rr(ctx, 80, top + 78, 200, 8, 4, 'rgba(255,255,255,.2)'); D.rr(ctx, 80, top + 78, 200 * KV.clamp(1 - hold.t / hold.total, 0, 1), 8, 4, '#e8327c');
      const grow = calm ? 0 : Math.max(0, hold.pulse) * 3 + Math.sin(t * 10) * 1;
      D.rr(ctx, 50 - grow, top + 96 - grow / 2, 260 + grow * 2, 42 + grow, 12, '#f5b700');
      fit(talk ? 'TAP fast: "haan, haan, bilkul"' : skin.mashMeet, W / 2, top + 118, 244, 15, '#1b1a17');
      ctx.strokeStyle = '#f5b700'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p.x, p.y, 20, 0, 7); ctx.stroke(); ctx.lineWidth = 1;
    }

    function draw() {
      ctx.save();
      if (shake > 0 && !calm) ctx.translate(KV.rand(-4, 4) * shake * 3, KV.rand(-4, 4) * shake * 3);
      drawFloor(); drawItems(); drawPeople();
      if (L.dark) drawDark();
      drawGuides();
      ctx.restore();
      if (flash > 0 && !calm) { ctx.fillStyle = 'rgba(201,48,44,' + flash + ')'; ctx.fillRect(0, 0, W, H); }
      if (phase === 'escape') notice(skin.gate + Math.max(0, escapeT).toFixed(1) + 's. Run to ' + skin.exit, '#b3215c', '#fff');
      else if (drill) notice('FIRE DRILL: touch the EXIT, ' + Math.ceil(drill.t) + 's', '#b3215c', '#fff');
      else if (toast) notice(toast.s);
      else if (!moved && t > 1.2) notice(finger ? 'Tap where you want to go' : 'Click where to go, or use arrow keys', '#1e8e5a', '#fff');
      if (hold) drawHold();
    }

    if (api.probe) api.probe(() => ({ t, p, bosses, buddy, task, mails, mailBad, chai, cake, printJob, drill, hold, phase, M, spots, lured: lured(), goTo, mash, PRINTER, EXIT, stats, score: liveScore(false) }));
    // A friend's round runs on a fixed step, so the same seed plays the same on every phone.
    let acc = 0;
    const loop = KV.loop(dt => { if (ch) for (acc += dt; acc >= C.challenge.step && !ended; acc -= C.challenge.step) update(C.challenge.step); else if (!ended) update(dt); draw(); });
    return {
      stop() {
        loop.stop(); keys.dispose(); removeEventListener('blur', onBlur);
        g.canvas.removeEventListener('pointerdown', onDown); g.canvas.removeEventListener('pointermove', onMove);
        g.canvas.removeEventListener('pointerup', onUp); g.canvas.removeEventListener('pointercancel', onUp);
      }
    };
  }

  KV.games.office = {
    name: 'Office Kalesh', deva: '\u0926\u092b\u093c\u094d\u0924\u0930',
    tagline: 'Ten office days, one promotion ladder. Finish the files, dodge the boss, leave on time.',
    how: ['Grab the glowing files. Each day has a score for 1, 2 and 3 stars; quick grabs build a streak.', 'Boss or HR catches you: meeting, and each one is longer and costlier. Colleagues do small talk. Tap fast to get out.', 'Do not stand still. You will look free.', 'Mails, pantry cake and the printer are bonus points. Chai makes you fast. When the exit opens: run.'],
    controls: 'Tap where you want to go, or drag like a joystick. Keyboard: arrows or WASD, Space to tap.',
    scoreLabel: 'points', skipIntro: true,
    versus: true, versusUnit: 'points',
    versusHow: ['Grab the glowing files. Quick grabs in a row build a streak.', 'Stay out of the red circles and keep moving. If someone catches you, tap fast to get out.', 'Mails, cake and printouts are bonus points. When the exit opens, run: getting out is worth 500.'],
    progress() {
      const s = load(); if (!s.played) return '';
      const st = starSum(s);
      return (s.done ? 'All 10 days done' : 'Day ' + s.unlocked + ' of ' + DAYS.length) + ' \u00b7 ' + st + (st === 1 ? ' star' : ' stars');
    },
    stars() { return starSum(load()); },

    create(stage, api) {
      const C = api.config, N = DAYS.length, g = KV.makeCanvas(stage, 360, 600);
      const ui = KV.el('div', 'office-ui'); stage.appendChild(ui);
      // Works even if the page forgot the stylesheet tag.
      if (!getComputedStyle(ui).getPropertyValue('--office-css')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'css/games/office.css'; stage.appendChild(l); }
      let run = null, sv = load();
      const btn = (cls, html, fn, off) => { const b = KV.el('button', cls, html); b.type = 'button'; if (off) b.disabled = true; else b.addEventListener('click', () => { KV.sfx('tap'); fn(); }); return b; };
      const starRow = n => '<span class="office-stars" role="img" aria-label="' + n + ' of 3 stars">' + [0, 1, 2].map(i => '<i' + (i < n ? ' class="on"' : '') + '></i>').join('') + '</span>';
      const dayLabel = i => 'Day ' + (i + 1) + ', ' + DAYS[i].place.split(',')[0];
      const affordable = () => PERKS.filter(p => !sv.perks[p[0]] && C.perks[p[0]].cost <= sv.xp).length;
      const perkLine = () => { const n = nextPerk(sv); return !n ? 'Every perk owned.' : n.need > 0 ? fmt(n.need) + ' more for ' + n.name + '.' : 'You can afford ' + n.name + '.'; };

      function show(nodes, focus) {
        if (run) { run.stop(); run = null; }
        sv = load(); g.canvas.style.display = 'none'; ui.style.display = ''; ui.innerHTML = ''; ui.append(...nodes); ui.scrollTop = 0;
        api.hud([['Rank', RANK_SHORT[rankOf(sv)]], ['Stars', starSum(sv) + '/' + N * 3], ['Points', fmt(sv.xp)]]);
        if (focus) try { focus.focus({ preventScroll: true }); } catch (e) { /* not focusable */ }
      }
      function play(L) {
        ui.style.display = 'none'; ui.innerHTML = ''; g.canvas.style.display = '';
        sv = load(); run = engine(g, api, L, L.mode === 'challenge' ? Object.assign({}, sv, { perks: {} }) : sv, !sv.played, r => L.mode === 'challenge' ? doneChallenge(L, r) : done(L, r));
      }
      const dayLevel = i => Object.assign({ mode: 'day', n: i }, C.days[i]);
      const endlessLevel = () => Object.assign({ mode: 'endless', quota: Infinity, hard: 1 }, C.endless);
      function dailyLevel() {
        const day = today(), r = seeded(hash('office' + day)), Dc = C.daily, mods = ['suit', 'dark', 'vp', 'two'].sort(() => r() - 0.5).slice(0, 1 + Math.floor(r() * 2));
        const L = { mode: 'daily', day, seed: hash(day + 'run'), secs: Dc.secs, quota: Dc.quota, hard: Dc.hard, hrAt: Dc.hrAt, buddy: Dc.buddy, endHour: 18, layout: Dc.layouts[Math.floor(r() * Dc.layouts.length)], events: ['mail', 'cake', 'print', 'bug', 'drill'].sort(() => r() - 0.5).slice(0, 3), mods };
        mods.forEach(m => { L[m] = true; });
        return L;
      }
      // A round for a friend: the seed picks the floor, the events and at most one twist. Same difficulty every time, no perks.
      function challengeLevel(seed) {
        const r = seeded(hash('officec' + seed)), Q = C.challenge, one = a => a[Math.floor(r() * a.length)], mod = one(Q.mods);
        const L = { mode: 'challenge', seed, friend: api.challenge && api.challenge.seed === seed ? api.challenge.score : null, secs: Q.secs, quota: Q.quota, hard: Q.hard, hrAt: Q.hrAt, buddy: Q.buddy, endHour: 18, layout: one(Q.layouts), events: Q.events.map(e => [r(), e]).sort((a, b) => a[0] - b[0]).map(x => x[1]).slice(0, 3) };
        if (mod) L[mod] = true;
        return L;
      }
      const MOD_NAMES = { suit: 'Boss in a suit', dark: 'power cut', vp: 'VP on the floor', two: 'two bosses' };

      function home() {
        const cur = Math.min(sv.unlocked, N) - 1, allDone = sv.done;
        const go = btn('btn office-go', allDone ? 'Notice Period <small>endless shift</small>' : 'Continue <small>' + dayLabel(cur) + '</small>', () => allDone ? play(endlessLevel()) : brief(cur));
        const grid = KV.el('div', 'office-days');
        DAYS.forEach((d, i) => {
          const locked = i >= sv.unlocked, b = btn('office-day' + (i === cur && !allDone ? ' office-cur' : ''), '<b>' + (i + 1) + '</b>' + (locked ? '<small>locked</small>' : starRow(sv.stars[i])), () => brief(i), locked);
          b.setAttribute('aria-label', 'Day ' + (i + 1) + ', ' + d.name + (locked ? ', locked' : ', ' + sv.stars[i] + ' of 3 stars')); grid.append(b);
        });
        const dOk = sv.unlocked > C.daily.unlockDay || sv.done, eOk = sv.unlocked > C.endless.unlockDay || sv.done, dBest = sv.dailyDay === today() ? sv.dailyBest : 0;
        const row1 = KV.el('div', 'office-row'), row2 = KV.el('div', 'office-row office-last');
        row1.append(
          btn('btn alt', 'Daily shift<small>' + (dOk ? (dBest ? 'Today\u2019s best ' + fmt(dBest) : 'Same floor for everyone today') : 'Clear Day ' + C.daily.unlockDay + ' to open') + '</small>', () => brief('daily'), !dOk),
          btn('btn alt', 'Notice Period<small>' + (eOk ? (sv.endless ? 'Endless \u00b7 best ' + fmt(sv.endless) : 'Endless shift, 3 strikes') : 'Clear Day ' + C.endless.unlockDay + ' to open') + '</small>', () => play(endlessLevel()), !eOk));
        const can = affordable(), got = BADGES.filter(b => sv.ach[b[0]]).length;
        row2.append(btn('btn alt', 'Perks<small>' + (can ? 'You can afford one' : perkLine()) + '</small>', () => perks(home)), btn('btn alt', 'Badges<small>' + got + ' of ' + BADGES.length + '</small>', badges),
          btn('btn alt office-wide', 'Challenge a friend<small>One short shift. They get the same one.</small>', () => play(challengeLevel(newSeed()))));
        show([KV.el('p', 'office-kick', '<b>' + RANKS[rankOf(sv)] + '</b> \u00b7 ' + (rankOf(sv) < RANKS.length - 1 ? (C.ranks[rankOf(sv) + 1] - starSum(sv)) + ' more stars to ' + RANKS[rankOf(sv) + 1] : 'top of the ladder')), go, grid, row1, row2], go);
      }

      function brief(i) {
        const daily = i === 'daily', L = daily ? dailyLevel() : dayLevel(i), d = daily ? null : DAYS[i];
        const start = btn('btn office-go', daily ? 'Start the shift' : 'Start the day', () => play(L));
        const row = KV.el('div', 'office-row'), can = affordable();
        row.append(btn('btn alt', 'Perks<small>' + (can ? 'You can afford one' : fmt(sv.xp) + ' pts') + '</small>', () => perks(() => brief(i))), btn('btn alt', 'All days', home));
        const best = daily ? (sv.dailyDay === L.day ? sv.dailyBest : 0) : sv.best[i];
        show([
          KV.el('p', 'office-kick', daily ? '<b>Daily shift</b> \u00b7 ' + new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '<b>Day ' + (i + 1) + ' of ' + N + '</b> \u00b7 ' + d.day + ' \u00b7 ' + d.place),
          KV.el('h4', 'office-h', daily ? 'Today\u2019s Roster' : d.name),
          KV.el('p', 'office-twist', daily ? 'Same floor for everyone today, as many tries as you like: ' + L.mods.map(m => MOD_NAMES[m]).join(' and ') + '. ' + L.secs + ' seconds.' : d.twist),
          daily ? KV.el('p', 'office-goal', 'No stars here. Just your best score of the day.' + (sv.dailyTop ? ' All-time daily best: <b>' + fmt(sv.dailyTop) + '</b>.' : ''))
            : KV.el('div', 'office-goal', L.stars.map((s, k) => '<span>' + starRow(k + 1) + '<b>' + fmt(s) + '</b></span>').join('')),
          KV.el('p', 'office-small', (best ? 'Your best: <b>' + fmt(best) + '</b>. ' : '') + perkLine()),
          start, row], start);
      }

      function perks(back) {
        const list = KV.el('div', 'office-list');
        PERKS.forEach(([id, name, what]) => {
          const cost = C.perks[id].cost, own = !!sv.perks[id], ok = sv.xp >= cost;
          const b = btn('office-item' + (own ? ' office-own' : ''), '<b>' + name + '</b><span>' + what + '</span><em>' + (own ? 'Owned' : ok ? 'Buy \u00b7 ' + fmt(cost) : fmt(cost) + ' pts') + '</em>', () => {
            const s = load(); if (s.perks[id] || s.xp < cost) return;
            s.xp -= cost; s.perks[id] = true; store(s); sv = s; KV.sfx('coin'); perks(back);
          }, own || !ok);
          list.append(b);
        });
        const b = btn('btn alt office-back', 'Back', back);
        show([KV.el('p', 'office-kick', '<b>Perks</b> \u00b7 ' + fmt(sv.xp) + ' brownie points to spend'), list, b], b);
      }

      function badges() {
        const list = KV.el('div', 'office-list');
        BADGES.forEach(([id, name, what]) => list.append(KV.el('div', 'office-item' + (sv.ach[id] ? ' office-own' : ''), '<b>' + name + '</b><span>' + what + '</span><em>' + (sv.ach[id] ? 'Done' : 'Not yet') + '</em>')));
        const b = btn('btn alt office-back', 'Back', home);
        show([KV.el('p', 'office-kick', '<b>Badges</b> \u00b7 ' + BADGES.filter(x => sv.ach[x[0]]).length + ' of ' + BADGES.length), list, b], b);
      }

      function done(L, r) {
        const s = load(), st = r.stats, B = C.badges, fresh = [];
        const award = (id, ok) => { if (ok && !s.ach[id]) { s.ach[id] = true; fresh.push(BADGES.find(b => b[0] === id)[1]); } };
        s.played++; s.cake += st.cake; s.prints += st.prints; s.chai += st.chai;
        let gain = Math.round(r.score * C.xp.perScore), stars = null, sub, title, blurb, nextLabel, near = '';
        if (L.mode === 'day') {
          const i = L.n; stars = L.stars.filter(x => r.score >= x).length;
          gain += Math.max(0, stars - s.stars[i]) * C.xp.perStar;
          s.stars[i] = Math.max(s.stars[i], stars); s.best[i] = Math.max(s.best[i], r.score);
          if (stars && i + 2 > s.unlocked) s.unlocked = Math.min(N, i + 2);
          if (stars && i === N - 1) s.done = true;
          sub = 'Day ' + (i + 1) + ' of ' + N + ': ' + DAYS[i].name; [title, blurb] = DAY_TITLES[stars];
          if (stars < 3) near = fmt(L.stars[stars] - r.score) + ' short of ' + (stars + 1) + (stars ? ' stars' : ' star') + ' (' + fmt(L.stars[stars]) + '). ';
          const last = i === N - 1;
          pending = stars ? (last ? { mode: 'endless' } : { mode: 'day', n: i + 1 }) : { mode: 'day', n: i, quick: true };
          nextLabel = !stars ? 'Retry Day ' + (i + 1) : last ? 'Next: Notice Period (endless)' : 'Next: ' + dayLabel(i + 1);
          award('email', stars > 0 && st.meetings === 0); award('fnf', s.done);
          award('rated', s.stars.filter(x => x === 3).length >= B.threeStarDays);
        } else {
          const T = (L.mode === 'endless' ? C.endless : C.daily).tiers, tier = T.findIndex(x => r.score >= x), k = tier < 0 ? 3 : tier;
          if (L.mode === 'endless') {
            [title, blurb] = ENDLESS_TITLES[k]; sub = 'Notice Period';
            if (r.score <= s.endless && s.endless) near = fmt(s.endless - r.score + 1) + ' short of your best shift. ';
            s.endless = Math.max(s.endless, r.score); award('notice', r.score >= B.endless);
            pending = { mode: 'endless', quick: true }; nextLabel = 'One more shift';
          } else {
            [title, blurb] = DAY_TITLES[3 - k]; sub = 'Daily shift, ' + new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
            const before = s.dailyDay === L.day ? s.dailyBest : 0;
            if (before && r.score <= before) near = fmt(before - r.score + 1) + ' short of today\u2019s best. ';
            s.dailyDay = L.day; s.dailyBest = Math.max(before, r.score); s.dailyTop = Math.max(s.dailyTop, r.score);
            pending = { mode: 'daily', quick: true }; nextLabel = 'Try today\u2019s shift again';
          }
        }
        award('inbox', st.inbox > 0); award('corner', s.cake >= B.cake); award('hard', s.prints >= B.prints); award('chai', s.chai >= B.chai);
        award('flow', st.bestStreak >= B.streak); award('sharp', r.escaped && st.gateLeft >= B.gateLeft);
        s.xp += gain; store(s); pending.at = Date.now();
        const np = nextPerk(s), rows = [['Files', st.tasks + (isFinite(L.quota) ? ' / ' + L.quota : '')], ['Meetings', st.meetings + (st.talks ? ' (+' + st.talks + (st.talks > 1 ? ' chats)' : ' chat)') : '')], ['Best streak', 'x' + st.bestStreak],
          ['Brownie pts', '+' + fmt(gain) + ' = ' + fmt(s.xp)]];
        if (np) rows.push(['Next perk', np.need > 0 ? fmt(np.need) + ' more' : 'Affordable now']);
        const out = { score: r.score, display: fmt(r.score), title, blurb, note: near + (r.note || '') + (fresh.length ? ' New badge: ' + fresh.join(', ') + '.' : ''), stats: rows, sub, nextLabel };
        if (stars != null) out.stars = stars;
        api.end(out);
      }

      // Nothing is saved here: no points, stars or badges. Only the score goes into the link.
      function doneChallenge(L, r) {
        const st = r.stats, f = L.friend, d = f == null ? 1 : r.score - f;
        replaySoon({ mode: 'challenge', seed: L.seed });
        api.end({
          versus: true, won: d > 0, score: r.score, display: fmt(r.score), challenge: { seed: L.seed, score: r.score }, sub: 'Friend challenge', nextLabel: 'Play this round again',
          title: f == null ? 'Ab Dost Ki Baari' : d > 0 ? 'You beat your friend' : d ? 'Your friend wins' : 'Dead level with your friend',
          blurb: f == null ? 'Send the link. Your friend gets this exact shift, with ' + fmt(r.score) + ' to beat.' : 'You ' + fmt(r.score) + ', friend ' + fmt(f) + '. ' + (d > 0 ? 'Mark them in CC.' : d ? fmt(-d) + ' short. Same shift, one more time?' : 'This needs a tie-breaker call.'),
          note: r.note || '', stats: [['Files', st.tasks + ' / ' + L.quota], ['Meetings', st.meetings + (st.talks ? ' (+' + st.talks + (st.talks > 1 ? ' chats)' : ' chat)') : '')], ['Best streak', 'x' + st.bestStreak], ['Left on time', r.escaped ? 'Yes' : 'No']]
        });
      }

      const pend = pending; pending = null;
      const level = q => q.mode === 'endless' ? endlessLevel() : q.mode === 'daily' ? dailyLevel() : dayLevel(KV.clamp(q.n, 0, N - 1));
      if (api.start) play(level(api.start));   // test harness hook
      else if (api.challenge) play(challengeLevel(api.challenge.seed));   // a friend's link: straight into their round
      else if (pend && pend.mode === 'challenge') play(challengeLevel(pend.seed));
      else if (!sv.played) play(dayLevel(0));
      else if (pend && pend.quick && Date.now() - pend.at < C.quickRetrySeconds * 1000) play(level(pend));
      else if (pend && pend.mode === 'day') brief(KV.clamp(pend.n, 0, sv.unlocked - 1));
      else home();
      return { destroy() { if (run) run.stop(); run = null; } };
    }
  };
})();
