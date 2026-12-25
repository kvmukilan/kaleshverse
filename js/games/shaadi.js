(function () {
  const KV = window.KV, D = KV.draw, W = 360, H = 600, TAU = Math.PI * 2;
  // The planner's slingshot and the belt of fixes at the bottom of the lawn.
  const SLING = { x: 180, y: 462 }, PLANNER = { x: 180, y: 490 }, BELT_Y = 548;
  const INK = '#06222a', CREAM = '#fff1cf', HALDI = '#f5b700', RANI = '#e8327c', LEAF = '#35b37a';

  // What gets flung. The colour is also the colour of the ring on every crisis this fixes.
  const ITEMS = {
    tray: { name: 'Paneer tray', col: '#35b37a' }, mithai: { name: 'Mithai dabba', col: '#e8327c' }, battery: { name: 'Battery', col: '#f5b700' },
    fuel: { name: 'Diesel can', col: '#e0452f' }, gajar: { name: 'Gajar', col: '#ff8f3a' }, tarp: { name: 'Tarpaulin', col: '#4b9be6' }
  };
  // Fixed places on the lawn (canvas units) and how close a landing has to be.
  const SPOTS = {
    stage: { x: 180, y: 62, r: 26 }, dj: { x: 310, y: 78, r: 23 }, gen: { x: 48, y: 80, r: 23 }, sofa: { x: 84, y: 172, r: 23 },
    mandap: { x: 180, y: 184, r: 28 }, buffet: { x: 318, y: 208, r: 26 }, t1: { x: 62, y: 394, r: 23 }, t2: { x: 298, y: 380, r: 23 }
  };
  const GATE = { x: 26, y: 268 }, FOUNTAIN = { x: 222, y: 404 };
  const DADI_SEAT = { x: 114, y: 416 }, NANI_WALK = { y: 230, x0: 112, x1: 252 };
  // at: a fixed spot. move: the crisis walks about. ok / bad: the line when it is fixed / ignored.
  const KINDS = {
    paneer: { at: 'buffet', item: 'tray', t: 'Paneer khatam', ok: 'Forty kilos of paneer on four scooters. Buffet saved.', bad: 'Chacha is asking where the paneer went.' },
    guests: { at: 't2', item: 'tray', t: 'Surprise guests', ok: 'Eleven extra plates. Seated, fed and unseen.', bad: 'The uninvited eleven complained. On the mic.' },
    fufaji: { at: 't1', item: 'mithai', t: 'Fufaji is upset', ok: 'Fufaji melted. He is blessing strangers now.', bad: 'Fufaji left. He took Bua with him.' },
    bua: { at: 'sofa', item: 'mithai', t: 'Bua vs Mausi', ok: 'They bonded over criticising the decor.', bad: 'Bua and Mausi: not on speaking terms. Again.' },
    mic: { at: 'stage', item: 'battery', t: 'Mic dead', ok: 'Mic is back. Tauji has noticed.', bad: 'The speech was delivered by shouting.' },
    dj: { at: 'dj', item: 'battery', t: 'DJ speaker dead', ok: 'Crackly, but loud. Nobody can tell.', bad: 'Only the left speaker works. Bhangra in mono.' },
    gen: { at: 'gen', item: 'fuel', t: 'Generator failed', ok: 'It coughs, it smokes, it runs.', bad: 'Blackout. Someone is blaming the bride\u2019s side.' },
    rain: { at: 'mandap', item: 'tarp', t: 'Rain on the mandap', ok: 'Ugly, dry, effective. \u201cBaarish shubh hoti hai.\u201d', bad: 'The mandap is a swimming pool.' },
    name: { at: 'stage', item: 'tarp', t: 'Wrong name on the stage', ok: 'Covered. Rahul and Priyanka, whoever you are, all the best.', bad: 'The album now says Rahul weds Priyanka.' },
    ghodi: { move: 'horse', item: 'gajar', r: 21, t: 'Ghodi wandering off', ok: 'One gajar later, she trots.', bad: 'The baraat walked in without the groom.' },
    chintu: { move: 'kid', item: 'mithai', r: 19, t: 'Chintu at the chocolate fountain', ok: 'Chintu intercepted. He is counting chairs now.', bad: 'Chintu reached the fountain. The lehenga did not survive.' },
    tauji: { move: 'tauji', item: 'mithai', r: 20, t: 'Tauji wants the mic', ok: 'Tauji diverted to the dessert counter. Poem postponed.', bad: 'Tauji has the mic. Stanza two has begun.' }
  };
  const GIVERS = ['Sharma ji', 'Mama ji', 'Padosi', 'Office wale', 'Door ke chacha', 'Papa\u2019s friend', 'Verma aunty', 'Bua'];
  const OYE = ['Oye!', 'Arre!', 'Dekh ke!', 'Bhaiya!'];
  const MISS = ['Ghaas pe gira', 'Thoda aur', 'Nishana!', 'Bas zara sa'];

  // ---------- the season: name, place, the one new thing. Numbers for each wedding are in config (levels). ----------
  const LEVELS = [
    ['Roka at home', 'Rajouri Garden, Delhi', 'Pull back, let go. Land the fix on each crisis before its ring runs out.'],
    ['Mehendi', 'Chandni Chowk, Delhi', 'Lifafas fly across the lawn. Hit them for shagun.'],
    ['Sangeet', 'GT Karnal Road, Delhi', 'Dadi has taken a chair on the lawn. Do not hit Dadi.'],
    ['Baraat', 'Silk Board, Bengaluru', 'The baraat dances across and blocks low throws. Pull, hold still, and the fix flies high over their heads.'],
    ['Monsoon wedding', 'Marine Drive, Mumbai', 'Sea wind bends every throw. Watch the flag.'],
    ['Destination wedding', 'Lake Pichola, Udaipur', 'Waiters cross with full trays. They catch every low throw.'],
    ['Reception', 'Park Street, Kolkata', 'Vendors slip grey BILLS among the lifafas. Do not hit a bill.'],
    ['Pheras at midnight', 'Hazratganj, Lucknow', 'Bijli keeps going. Aim by the glow.'],
    ['Double booking', 'Sector 17, Chandigarh', 'Two weddings, one lawn. Four crises at once, and they run.'],
    ['The big fat finale', 'Amer Road, Jaipur', 'Wind, baraat, bills and Nani out on a walk. Everything you have learnt.']
  ];
  const UPGRADES = {
    nazar: ['Lambi nazar', 'The aim dots show the whole throw and where it lands'],
    haath: ['Tez haath', 'The belt reloads 40% faster'],
    dabba: ['Bada dabba', 'Bigger fixes: near misses count'],
    walkie: ['Walkie-talkie', 'Crisis rings run 25% slower'],
    diary: ['Lifafa diary', 'Lifafas are bigger, slower and pay 25% more'],
    skin: ['Moti chamdi', 'Start with +10 izzat, ignored crises hurt less']
  };
  const OLD_UPGRADES = ['rate', 'cousins', 'mausi'];   // sold before the slingshot; refunded on load
  const BADGES = {
    pehli: ['Pehli Shaadi', 'Finish your first wedding'],
    nishana: ['Pakka Nishana', 'Land 8 fixes in a row'],
    ghodi: ['Ghodi Whisperer', 'Land a gajar on the ghodi'],
    lifafa: ['Lifafa Inspector', 'Hit 10 lifafas in one wedding'],
    changa: ['Sab Changa Si', 'Finish a wedding on 100 izzat'],
    fufaji: ['Fufaji Approved', 'Calm Fufaji with a mithai dabba'],
    zero: ['Zero Kalesh', 'A wedding with nothing ignored and Dadi untouched'],
    season: ['Season Sorted', 'Earn a star at all ten weddings'],
    raat: ['Raat Bhar Jagrata', 'Handle ' + ((KV.config.shaadi.endless || {}).badge || 30) + ' crises in one endless night']
  };
  const DAILY_LINES = ['Dadi and Nani are both on the lawn.', 'A baraat is dancing through.', 'Windy, with rain.', 'Waiters everywhere.', 'Bills are hiding among the lifafas.', 'Bijli keeps going.'];
  // best to worst: three, two, one, zero stars
  const TITLES = [
    ['Wedding Planner of the Year', 'Three aunties have asked for your card. One has a daughter.'],
    ['Jugaad Champion', 'Held together with tape, charm and one sleepy cousin.'],
    ['Shaadi Ho Gayi, Bas', 'They are married. The album will be cropped.'],
    ['Family GupShup Villain', 'This wedding will be discussed for three generations.']
  ];
  const STAR = n => '<span class="shaadi-stars" aria-hidden="true">' + [0, 1, 2].map(i => '<i' + (i < n ? ' class="shaadi-on"' : '') + '></i>').join('') + '</span>';
  const weighted = list => { let r = Math.random() * list.reduce((s, a) => s + a[1], 0); for (const a of list) { if ((r -= a[1]) <= 0) return a[0]; } return list[0][0]; };

  // ---------- saved progress: one object, sanitised on load, kept in memory when storage is unavailable ----------
  const KEY = 'g:shaadi:save', N = LEVELS.length;
  let S = null, pending = null, vsTaught = false;   // the versus card waits for a tap the first time, then runs on its own
  function load() {
    if (S) return S;
    const raw = KV.store.get(KEY, null), o = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
    const num = (v, max) => { v = Math.floor(Number(v)); return isFinite(v) && v > 0 ? Math.min(v, max) : 0; };
    const list = (v, ok) => (Array.isArray(v) ? v : []).filter((x, i, a) => typeof x === 'string' && Object.prototype.hasOwnProperty.call(ok, x) && a.indexOf(x) === i);
    const per = (v, max) => Array.from({ length: N }, (_, i) => num(Array.isArray(v) ? v[i] : 0, max));
    const vs = o.vs && typeof o.vs === 'object' ? o.vs : {}, three = v => [0, 1, 2].map(i => num(Array.isArray(v) ? v[i] : 0, 1e6));
    const d = o.daily && typeof o.daily === 'object' ? o.daily : {}, cur = o.v === 3, sling = cur || o.v === 2;
    // v2 saves are from the first slingshot version, which scored differently: only best scores reset. v1 saves are from the card game: stars and fees carry over, scores do not compare, and upgrades that no longer exist are refunded.
    const refund = sling ? 0 : (Array.isArray(o.ups) ? o.ups : []).filter((x, i, a) => OLD_UPGRADES.includes(x) && a.indexOf(x) === i).length * ((KV.config.shaadi.meta || {}).legacyRefund || 0);
    S = {
      v: 3, played: o.played === true, unlocked: Math.max(1, num(o.unlocked, N)), stars: per(o.stars, 3), best: cur ? per(o.best, 1e6) : per(null, 0),
      fees: Math.min(1e8, num(o.fees, 1e8) + refund), ups: list(o.ups, UPGRADES), ach: list(o.ach, BADGES), endless: sling ? num(o.endless, 1e7) : 0,
      daily: { day: cur && typeof d.day === 'string' ? d.day.slice(0, 10) : '', best: cur ? num(d.best, 1e6) : 0 },
      vs: { won: three(vs.won), lost: three(vs.lost) }
    };
    for (let i = 1; i < S.unlocked; i++) if (!S.stars[i - 1]) { S.unlocked = i; break; }
    if (S.stars.some(Boolean) || S.unlocked > 1) S.played = true;
    return S;
  }
  const save = () => KV.store.set(KEY, S);
  const starTotal = () => load().stars.reduce((a, b) => a + b, 0);
  const dayKey = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  // Small seeded generator so the daily wedding is the same for everyone.
  function seeded(str) {
    let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return () => { h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }

  // ---------- drawing: everything is shapes ----------
  const dot = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
  const oval = (g, x, y, rx, ry, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); };
  const line = (g, pts, c, w) => { g.strokeStyle = c; g.lineWidth = w || 2; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.stroke(); };
  const poly = (g, pts, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.closePath(); g.fill(); };

  function drawItem(g, id, x, y, s) {
    g.save(); g.translate(x, y); g.scale(s, s); g.lineWidth = 1.5;
    if (id === 'tray') {
      oval(g, 0, 1, 11, 8, INK); oval(g, 0, 0, 10, 7, '#cfd8dc'); oval(g, 0, 0, 7.5, 5, '#35b37a');
      D.rr(g, -5, -3, 4, 4, 1, CREAM); D.rr(g, 1, -2, 4, 4, 1, CREAM); D.rr(g, -2, 1, 4, 3.5, 1, CREAM);
    } else if (id === 'mithai') {
      D.rr(g, -9, -8, 18, 16, 3, INK); D.rr(g, -8, -7, 16, 14, 2, '#e8327c'); g.fillStyle = HALDI; g.fillRect(-1.5, -7, 3, 14); g.fillRect(-8, -1.5, 16, 3); dot(g, 0, 0, 3, CREAM);
    } else if (id === 'battery') {
      D.rr(g, -6, -10, 12, 20, 3, INK); D.rr(g, -5, -7, 10, 16, 2, HALDI); D.rr(g, -2.5, -10.5, 5, 3.5, 1, '#cfd8dc'); g.fillStyle = INK; g.fillRect(-3, -1, 6, 2); g.fillRect(-1, -3, 2, 6);
    } else if (id === 'fuel') {
      D.rr(g, -8, -7, 16, 17, 3, INK); D.rr(g, -7, -6, 14, 15, 2, '#e0452f'); D.rr(g, -7, -10, 8, 5, 1.5, INK); D.rr(g, -5, -9, 4, 3, 1, '#e0452f'); D.rr(g, 3, -10, 5, 4, 1, HALDI);
      poly(g, [0, -4, 3.6, 2.5, -3.6, 2.5], CREAM); dot(g, 0, 3, 3.6, CREAM);
    } else if (id === 'gajar') {
      poly(g, [-5, -5, 6, -5, 0.5, 11], INK); poly(g, [-3.5, -4, 4.5, -4, 0.5, 8.5], '#ff8f3a'); line(g, [0, -5, -4, -11], LEAF, 2.4); line(g, [0.5, -5, 0.5, -12], LEAF, 2.4); line(g, [1, -5, 5, -11], LEAF, 2.4);
    } else {
      D.rr(g, -10, -7, 20, 14, 4, INK); D.rr(g, -9, -6, 18, 12, 3, '#4b9be6'); g.fillStyle = '#a9d3ff'; g.fillRect(-9, -2.5, 18, 1.6); g.fillRect(-9, 1.5, 18, 1.6); dot(g, -9, 0, 3, '#2c6fb5'); line(g, [3, -6, 3, 6], HALDI, 1.6);
    }
    g.restore();
  }
  function drawDadi(g, x, y, t, hurt) {
    oval(g, x, y + 11, 11, 4, 'rgba(0,0,0,.25)');
    line(g, [x + 11, y - 2, x + 13, y + 11], '#7a4a2a', 2.2);
    D.rr(g, x - 9, y - 4, 18, 16, 6, hurt ? '#ff8f7a' : '#f3ead9'); D.rr(g, x - 9, y + 4, 18, 4, 0, RANI);
    dot(g, x, y - 9, 6.5, '#c98a5a'); g.fillStyle = '#e9edf0'; g.beginPath(); g.arc(x, y - 11, 6.5, Math.PI, 0); g.fill(); dot(g, x, y - 17, 3, '#e9edf0');
    g.strokeStyle = INK; g.lineWidth = 1; g.strokeRect(x - 5, y - 10, 4, 3); g.strokeRect(x + 1, y - 10, 4, 3);
    if (hurt) { D.text(g, '!!', x, y - 28, 13, '#ff8f7a', 'center', 800); }
    else { // the "no" sign: this is not a target
      g.globalAlpha = 0.55 + 0.25 * Math.sin(t * 4); g.strokeStyle = '#ff5a48'; g.lineWidth = 2.2; g.beginPath(); g.arc(x, y, 17, 0, TAU); g.moveTo(x - 12, y - 12); g.lineTo(x + 12, y + 12); g.stroke(); g.globalAlpha = 1;
    }
  }
  function drawHorse(g, x, y, dir, t, moving) {
    const k = moving ? Math.sin(t * 12) * 3 : 0;
    g.save(); g.translate(x, y); g.scale(dir, 1);
    oval(g, 0, 15, 17, 4, 'rgba(0,0,0,.25)');
    line(g, [-9, 4, -9 - k, 14], '#3a2415', 3); line(g, [-4, 4, -4 + k, 14], '#3a2415', 3); line(g, [6, 4, 6 + k, 14], '#3a2415', 3); line(g, [10, 4, 10 - k, 14], '#3a2415', 3);
    oval(g, 0, 0, 15, 8, '#f3ead9'); D.rr(g, -8, -8, 14, 9, 2, RANI); g.fillStyle = HALDI; g.fillRect(-8, -1, 14, 2);
    poly(g, [9, -3, 15, -17, 21, -13, 14, 2], '#f3ead9'); oval(g, 19, -14, 6, 4, '#f3ead9'); dot(g, 20, -15, 1.2, INK); poly(g, [14, -19, 16, -24, 18, -18], '#f3ead9');
    line(g, [-14, -2, -20, 6 + k], '#b9a98a', 2.5); line(g, [12, -15, 9, -6], '#b9a98a', 3);
    g.restore();
  }

  // ---------- versus: two planners at opposite ends of one lawn ----------
  // Side 0 (ladkiwale) is the bottom end, side 1 (ladkewale) the top: the same end turned round, so nobody has the better half.
  const VS = { sx: 180, sy: 490, py: 520, belt: 554, mid: 300 };
  const vflip = (i, x, y) => i ? [W - x, H - y] : [x, y];   // from a planner's own view to the lawn, and back
  const VSPOTS = [[70, 384], [178, 402], [286, 390]], VMID = [[46, 300], [180, 300], [314, 300]];
  const V_LANES = [262, 300, 338];   // lifafas cross here
  const VKINDS = { side: ['paneer', 'guests', 'fufaji', 'bua', 'mic', 'dj', 'gen', 'rain', 'name'], mid: ['ghodi', 'ghodi', 'chintu', 'rain', 'gen', 'dj', 'paneer'] };
  const RIVALS = [
    { name: 'Cousin Golu', tag: 'GOLU', grade: 'Easy', shirt: '#e67e22', habit: 'Stays on the ladkewale side. Stops for selfies.' },
    { name: 'Shagun Wali Pinky', tag: 'PINKY', grade: 'Medium', shirt: '#9b59b6', habit: 'Drops everything for a flying lifafa.' },
    { name: 'Contractor Chaddha ji', tag: 'CHADDHA', grade: 'Hard', shirt: '#c0392b', habit: 'Reads your pull, dumps wrong fixes on your side, flings at you when you aim at a VIP.' }
  ];
  const VSAY = { selfie: ['Ek selfie!', 'Story daal raha hoon.'], lifafa: ['Lifafa mera!', 'Shagun idhar!'], dump: ['Aap sambhalo.', 'Gift from ladkewale.'], smack: ['VIP mera hai!', 'Haath hatao!'], steal: ['Thank you ji.', 'Aapse na hoga.'], ouch: ['Oye!', 'Yeh kya tareeka hai!'] };
  // The rival is part of the seed, so a challenge link brings back the same one.
  const vsSeed = lvl => Math.floor(Math.random() * 1.4e9) * 3 + lvl, vsLvl = seed => seed % 3;

  // The match itself: no drawing, no clock of its own. o = { seed, brains: [null for a person, or a bot's numbers] }
  function vsSim(C, o) {
    const V = C.versus, F = V.fling, P = V.points, rnd = seeded('shaadi versus ' + o.seed), luck = seeded('shaadi rival ' + o.seed);
    const lerp = (a, b, k) => a + (b - a) * k, pick = a => a[Math.floor(rnd() * a.length)], maxAng = F.maxAngle * Math.PI / 180;
    const S = { time: 0, left: V.seconds, rush: false, over: false, crises: [], projs: [], lifafas: [], messes: [], ev: [], baraat: null, dadi: { x: 0, y: 0, hurt: 0 }, sides: [], F };
    const emit = (k, d) => S.ev.push(Object.assign({ k }, d));
    const ITEM_IDS = Object.keys(ITEMS);
    for (let i = 0; i < 2; i++) {
      const [x, y] = vflip(i, VS.sx, VS.sy);
      S.sides.push({ i, x, y, brain: o.brains[i] || null, score: 0, streak: 0, best: 0, right: 0, wrong: 0, late: 0, throws: 0, steals: 0, knocks: 0, smacks: 0, ignored: 0, lifafas: 0, dadi: 0, golds: 0,
        sel: 0, cool: 0, stun: 0, safe: 0, aim: null, job: null, wait: 0.5, nextPause: 6 + luck() * 5, belt: [0, 1, 2].map(k => ({ item: ITEM_IDS[(k * 2 + i) % 6], t: 0, total: F.reload, pop: 0 })) });
    }

    // form: some rivals have good and bad days. It comes from the seed, is shown on the match card and never changes mid-match.
    S.sides.forEach(s => { const b = s.brain; if (!b) return; const f = s.form = b.form ? 1 + (luck() * 2 - 1) * b.form : 1; s.pace = Object.assign({}, b, { react: b.react * f, grab: b.grab * f, pull: b.pull * f, recover: b.recover * f, aim: b.aim * f }); });

    // ----- what turns up, where and in which order is dealt before the match starts -----
    const queue = []; let lastItems = [], lastSpot = [-1, -1, -1];
    const kindFor = pool => { const free = pool.filter(k => !lastItems.includes(KINDS[k].item)), k = pick(free.length ? free : pool); lastItems = lastItems.concat(KINDS[k].item).slice(-3); return k; };
    for (let n = 0; n < 40; n++) {
      const a = rnd() < 0.5 ? 0 : 1, round = [a, 1 - a]; if (rnd() < V.midShare) round.splice(1 + Math.floor(rnd() * 2), 0, 2);
      for (const zone of round) {
        const k = kindFor(zone === 2 ? VKINDS.mid : VKINDS.side); let s = Math.floor(rnd() * 3); if (s === lastSpot[zone]) s = (s + 1 + Math.floor(rnd() * 2)) % 3; lastSpot[zone] = s;
        const [x, y] = zone === 2 ? VMID[KINDS[k].move === 'kid' ? 1 : s] : vflip(zone, VSPOTS[s][0], VSPOTS[s][1]);
        queue.push({ k, zone, x, y, gold: queue.length > 2 && rnd() < V.gold, ph: rnd() * TAU, dir: rnd() < 0.5 ? 1 : -1 });
      }
    }
    const lifPlan = []; for (let t = 4; t < V.seconds - 3; t += lerp(V.lifafa.every[0], V.lifafa.every[1], rnd())) lifPlan.push({ at: t, dir: rnd() < 0.5 ? 1 : -1, y: V_LANES[Math.floor(rnd() * V_LANES.length)], v: lerp(V.lifafa.speed[0], V.lifafa.speed[1], rnd()), ph: rnd() * TAU });
    const baraatDir = rnd() < 0.5 ? 1 : -1; let spawnT = 0.5, uid = 0;

    // ----- flight, the same sums for a person, a bot and the aim dots -----
    S.path = (s, a) => {
      const range = F.minRange + a.power * (F.maxRange - F.minRange), d = s.i ? -1 : 1;
      return { s, sx: s.x, sy: s.y, lx: s.x + d * Math.sin(a.ang) * range, ly: s.y - d * Math.cos(a.ang) * range, T: (F.timeBase + range / F.speed) * (a.high ? F.high.time : 1), range, high: !!a.high };
    };
    S.at = (p, u) => ({ x: p.sx + (p.lx - p.sx) * u, y: p.sy + (p.ly - p.sy) * u, z: 4 * (p.high ? F.high.lift : F.lift) * p.range * u * (1 - u) });
    S.clampAim = a => ({ ang: KV.clamp(a.ang, -maxAng, maxAng), power: KV.clamp(a.power, 0, 1), high: !!a.high });
    S.dancers = () => { const b = S.baraat; return b ? Array.from({ length: V.baraat.people }, (_, i) => ({ x: b.x + (i - (V.baraat.people - 1) / 2) * V.baraat.gap, y: VS.mid, r: V.baraat.radius })) : []; };
    const half = y => y >= VS.mid ? 0 : 1;

    // ----- the belt: three fixes, always carrying what is needed, own side first -----
    const urgent = s => S.crises.slice().sort((a, b) => (a.t + (a.zone === 1 - s.i ? 4 : 0)) - (b.t + (b.zone === 1 - s.i ? 4 : 0)));
    const wanted = (s, skip) => { for (const c of urgent(s)) if (!s.belt.some(b => b !== skip && b.item === c.item)) return c.item; return null; };
    function refill(s, slot) { const w = wanted(s, slot); if (w) return w; const pool = ITEM_IDS.filter(it => !s.belt.some(b => b !== slot && b.item === it)); return pool[Math.floor(luck() * pool.length)]; }
    function restock(s) {
      const it = wanted(s, null); if (!it) return; const need = S.crises.map(c => c.item);
      let b = s.belt.find(x => x.t > 0 && !need.includes(x.item)); if (b) { b.item = it; return; }
      b = s.belt.find((x, i) => !need.includes(x.item) && !((s.aim || s.job) && i === s.sel)); if (b) { b.item = it; b.t = b.total = F.reload * F.swap; }
    }
    S.select = (s, i) => { if (S.over || i < 0 || i > 2) return; if (i !== s.sel) { s.sel = i; } s.belt[i].pop = 0.18; };
    S.fling = (s, a) => {
      const b = s.belt[s.sel]; s.aim = null; if (S.over || s.stun > 0) return false;
      if (b.t > 0 || s.cool > 0) { b.pop = 0.18; emit('empty', { s }); return false; }
      const p = S.path(s, S.clampAim(a)); Object.assign(p, { id: ++uid, item: b.item, t: 0, spin: (luck() - 0.5) * 12, got: 0, born: S.time });
      S.projs.push(p); s.throws++; s.cool = F.cooldown; b.t = b.total = F.reload; b.item = refill(s, b); emit('fling', { s, p }); return true;
    };

    // ----- crises -----
    const spotFree = q => !S.crises.some(c => (q.zone === 2 && c.zone === 2 && (c.def.move || KINDS[q.k].move)) || Math.hypot(c.x - q.x, c.y - q.y) < 50);
    function deal() {
      const i = queue.findIndex((q, n) => n < 5 && spotFree(q)); if (i < 0) return false;
      const q = queue.splice(i, 1)[0], def = KINDS[q.k], total = lerp(V.timer[0], V.timer[1], S.time / V.seconds);
      const c = Object.assign(q, { id: ++uid, def, item: def.item, r: V.radius, t: total, total, born: S.time }); if (def.move === 'horse') c.x = c.dir > 0 ? 50 : 310; walk(c, 0);
      S.crises.push(c); emit('new', { c }); return true;
    }
    function walk(c, dt) {
      if (c.def.move === 'horse') { c.x += c.dir * V.horse * dt; if (c.x > 312) c.dir = -1; if (c.x < 48) c.dir = 1; c.y = VS.mid + Math.sin(S.time * 2 + c.ph) * 5; }
      else if (c.def.move === 'kid') { c.ph += V.kid * dt; c.x = 180 + Math.cos(c.ph) * V.kidRadius; c.y = VS.mid + Math.sin(c.ph) * V.kidRadius * 0.62; }
    }
    const lose = (s, pts) => { const d = Math.min(s.score, pts); s.score -= d; return pts; };
    const gone = c => { S.crises = S.crises.filter(x => x !== c); };
    function fix(c, p, dist) {
      const s = p.s, rival = S.sides[1 - s.i]; s.streak++; s.best = Math.max(s.best, s.streak); s.right++;
      let pts = P.right + Math.min(s.streak - 1, P.streakCap) * P.streakStep; const bull = dist <= F.bull, steal = c.zone === rival.i;
      if (bull) pts += P.bull; if (steal) { pts += P.steal; s.steals++; } if (c.gold) { pts *= P.gold; s.golds++; } if (S.rush) pts *= V.rush.mult;
      s.score += pts; gone(c); c.goneAt = S.time; S.last = c; emit('fix', { s, c, p, pts, bull, steal, x: c.x, y: c.y });
    }
    function land(p) {
      const q = S.at(p, 1), s = p.s, rival = S.sides[1 - s.i], end = { s, p, x: q.x, y: q.y };
      if (Math.hypot(S.dadi.x - q.x, S.dadi.y - q.y) <= V.dadi.radius) { s.streak = 0; s.dadi++; S.dadi.hurt = 1.2; return emit('dadi', Object.assign(end, { pts: -lose(s, P.dadi) })); }
      if (Math.hypot(rival.x - q.x, rival.y - q.y) <= V.smack.radius) {
        if (rival.safe > 0) return emit('miss', end);
        rival.stun = V.smack.stun; rival.safe = V.smack.stun + V.smack.safe; rival.aim = null; rival.job = null; rival.wait = V.smack.stun; const b = rival.belt[rival.sel]; b.t = b.total = F.reload; s.smacks++;
        return emit('smack', Object.assign(end, { v: rival }));
      }
      let c = null, cd = 1e9; for (const x of S.crises) { const d = Math.hypot(x.x - q.x, x.y - q.y), v = x.item === p.item ? d - 1000 : d; if (d <= x.r + F.splash && v < cd) { cd = v; c = x; } }
      if (c && c.item === p.item) return fix(c, p, cd + 1000);
      if (c) { // galat saaman: whoever owns this half of the lawn has to clean it up
        const v = S.sides[half(q.y)]; s.streak = 0; s.wrong++; S.messes.push({ i: v.i, x: q.x, y: q.y, t: V.mess.seconds, item: p.item });
        return emit('mess', Object.assign(end, { v, pts: -lose(v, P.wrong) }));
      }
      if (p.got) return emit('miss', end);
      const l = S.last; if (l && l.item === p.item && S.time - l.goneAt < 1.2 && Math.hypot(l.x - q.x, l.y - q.y) <= l.r + F.splash) { s.late++; return emit('late', end); }
      s.streak = 0; emit('miss', Object.assign(end, { grass: true }));
    }

    // ----- a bot has one hand, sees only what is on the lawn, and does everything through the calls above -----
    const gauss = () => Math.sqrt(-2 * Math.log(1 - luck())) * Math.cos(TAU * luck());
    const flight = (s, x, y, high) => (F.timeBase + Math.hypot(x - s.x, y - s.y) / F.speed) * (high ? F.high.time : 1);
    function aimAt(s, x, y, high) {
      const d = s.i ? -1 : 1, dx = (x - s.x) * d, dy = (s.y - y) * d, range = Math.hypot(dx, dy);
      return S.clampAim({ ang: Math.atan2(dx, dy), power: (range - F.minRange) / (F.maxRange - F.minRange), high });
    }
    // where it will be after `t` seconds, as well as anyone can guess
    const ahead = (c, t) => c.def && c.def.move === 'horse' ? [KV.clamp(c.x + c.dir * V.horse * t, 48, 312), VS.mid] : c.def && c.def.move === 'kid' ? [180 + Math.cos(c.ph + V.kid * t) * V.kidRadius, VS.mid + Math.sin(c.ph + V.kid * t) * V.kidRadius * 0.62] : c.v ? [c.x + c.dir * c.v * t, c.y] : [c.x, c.y];
    function bot(s, dt) {
      const b = s.pace, rival = S.sides[1 - s.i], j = s.job; if (s.stun > 0) return;
      if (j) {
        j.t += dt;
        // the crisis it was aiming at is gone, or the other planner is clearly about to take it
        if (j.c.def && !S.crises.includes(j.c)) { if ((j.lost = (j.lost || 0) + dt) > b.react * 0.7) { s.job = null; s.aim = null; s.wait = b.react * 0.5; return; } }
        else if (j.c.def && j.watch && !j.checked && rival.aim && rival.aim.power > 0.1 && rival.belt[rival.sel].item === j.c.item && rival.belt[rival.sel].t <= 0) {
          const q = S.at(S.path(rival, rival.aim), 1);
          if (Math.hypot(q.x - j.c.x, q.y - j.c.y) < 45 && (j.seen = (j.seen || 0) + dt) > b.react) { j.checked = true; if (flight(rival, q.x, q.y) < flight(s, j.c.x, j.c.y) + Math.max(0, j.total - j.t)) { s.avoid = { c: j.c, until: S.time + 1.6 }; s.job = null; s.aim = null; s.wait = 0.15; emit('dodge', { s }); return; } }
        }
        if (j.t < j.grab) return; if (s.sel !== j.slot) S.select(s, j.slot);
        const k = Math.min(1, (j.t - j.grab) / b.pull), e = 1 - (1 - k) * (1 - k); s.aim = { ang: j.a.ang * (0.6 + 0.4 * e), power: j.a.power * e, high: j.a.high && j.t > j.total - 0.12 };
        if (j.t >= j.total) { s.job = null; S.fling(s, j.a); s.wait = b.recover * (0.8 + luck() * 0.4); }
        return;
      }
      if ((s.wait -= dt) > 0) return;
      if (b.pause && S.time > s.nextPause && !S.rush) { s.nextPause = S.time + b.pause[0] + luck() * (b.pause[1] - b.pause[0]); s.wait = b.pauseSeconds; s.posing = b.pauseSeconds; return emit('selfie', { s }); }
      const slotFor = it => s.belt.findIndex(x => x.item === it && x.t <= 0.15), ready = s.belt.findIndex(x => x.t <= 0);
      const go = (c, slot, kind) => {
        const grab = slot === s.sel ? 0.08 : b.grab, sig = b.aim; let high = false;
        const aimed = h => { const prep = grab + b.pull + 0.12 + (h ? F.high.hold : 0); let p = [c.x, c.y]; for (let i = 0; i < 2; i++) p = ahead(c, prep + flight(s, p[0], p[1], h)); return [p, prep]; };
        let [p, prep] = aimed(false);
        if (S.baraat && (c.y - VS.mid) * (s.i ? 1 : -1) > -10 && kind !== 'lifafa' && luck() < b.lob) { const u = (VS.mid - s.y) / ((p[1] - s.y) || 1), x = s.x + (p[0] - s.x) * Math.min(1, u); if (S.dancers().some(d => Math.abs(d.x - x) < 45)) { high = true; [p, prep] = aimed(true); } }
        s.job = { c, slot, kind, t: 0, grab, total: prep, a: aimAt(s, p[0] + gauss() * sig, p[1] + gauss() * sig, high), watch: luck() < b.watch };
        s.wait = b.react * (0.7 + luck() * 0.6); s.job.grab += s.wait; s.job.total += s.wait; s.wait = 0;
      };
      if (b.smack && ready >= 0 && rival.safe <= 0 && rival.aim && rival.aim.power > 0.15) {
        const q = S.at(S.path(rival, rival.aim), 1), vip = S.crises.find(c => c.gold && c.item === rival.belt[rival.sel].item && Math.hypot(c.x - q.x, c.y - q.y) < 60);
        if (vip && vip !== s.eyed) { s.eyed = vip; if (luck() < b.smack) { emit('threat', { s }); return go({ x: rival.x, y: rival.y }, ready, 'smack'); } }
      }
      if (b.lifafa && ready >= 0 && luck() < b.lifafa) { const l = S.lifafas.find(l => l !== s.chased && l.x > 40 && l.x < 320 && (l.dir > 0 ? l.x < 210 : l.x > 150)); if (l) { s.chased = l; emit('chase', { s }); return go(l, ready, 'lifafa'); } }
      if (b.dump && luck() < b.dump) {
        const t = S.crises.find(c => c.zone === rival.i), i = t ? s.belt.findIndex(x => x.t <= 0 && x.item !== t.item && !S.crises.some(c => c.item === x.item)) : -1;
        if (i >= 0) { emit('dump', { s }); return go(t, i, 'dump'); }
      }
      let best = null, bv = -2, slot = -1;
      for (const c of S.crises) {
        if (S.time - c.born < b.react * 0.6 || (s.avoid && s.avoid.c === c && S.time < s.avoid.until)) continue;
        const i = slotFor(c.item); if (i < 0) continue; const mine = flight(s, c.x, c.y);
        if (S.projs.some(p => p.item === c.item && (p.s === s || p.T - p.t < mine + b.pull) && Math.hypot(p.lx - c.x, p.ly - c.y) < c.r + 8)) continue;   // already on its way
        const v = 1 - mine * 0.6 - c.t / c.total * 0.6 + (c.zone === s.i ? 0.6 : c.zone === 2 ? 0.2 : -b.shy) + (c.gold ? b.gold : 0) + (luck() - 0.5) * b.noise;
        if (v > bv) { bv = v; best = c; slot = i; }
      }
      if (!best) { s.wait = b.react * 0.4; return; }
      if (luck() < b.slip) { const i = s.belt.findIndex((x, n) => n !== slot && x.t <= 0); if (i >= 0) slot = i; }
      go(best, slot, 'fix');
    }

    S.step = dt => {
      if (S.over) return;
      S.time += dt; S.left = V.seconds - S.time;
      if (!S.rush && S.left <= V.rush.seconds) { S.rush = true; emit('rush'); }
      const w = S.time * TAU / V.dadi.period; S.dadi.x = 180 + Math.cos(w) * V.dadi.rx; S.dadi.y = VS.mid + Math.sin(w) * V.dadi.ry; S.dadi.hurt -= dt;
      const bt = S.time - V.baraat.at; if (bt >= 0 && bt < V.baraat.seconds) { if (!S.baraat) { S.baraat = {}; emit('baraat'); } const span = (V.baraat.people - 1) / 2 * V.baraat.gap + 20; S.baraat.x = lerp(-span, W + span, baraatDir > 0 ? bt / V.baraat.seconds : 1 - bt / V.baraat.seconds); } else S.baraat = null;
      if (S.crises.length < V.few) spawnT = Math.min(spawnT, V.fewWait);
      if ((spawnT -= dt) <= 0 && S.crises.length < V.active && S.left > 3) spawnT = deal() ? lerp(V.gap[0], V.gap[1], S.time / V.seconds) : 0.3;
      if (lifPlan.length && S.time >= lifPlan[0].at) { const l = lifPlan.shift(); l.x = l.dir > 0 ? -18 : W + 18; S.lifafas.push(l); }
      for (const l of S.lifafas) l.x += l.dir * l.v * dt; S.lifafas = S.lifafas.filter(l => l.x > -30 && l.x < W + 30);
      for (const m of S.messes) m.t -= dt; S.messes = S.messes.filter(m => m.t > 0);
      for (const c of S.crises.slice()) {
        c.t -= dt; walk(c, dt); if (c.t > 0) continue; gone(c);
        const owners = c.zone === 2 ? S.sides : [S.sides[c.zone]]; for (const s of owners) { s.ignored++; if (c.zone < 2) s.streak = 0; emit('ignored', { s, c, x: c.x, y: c.y, pts: -lose(s, c.zone === 2 ? P.midIgnored : P.ignored) }); }
      }
      for (const s of S.sides) {
        s.cool -= dt; s.stun = Math.max(0, s.stun - dt); s.safe -= dt; if (s.posing > 0) s.posing -= dt;
        const rate = S.messes.some(m => m.i === s.i) ? V.mess.reload : 1; s.mopping = rate < 1;
        for (const b of s.belt) { b.pop = Math.max(0, b.pop - dt); if (b.t > 0 && (b.t -= dt * rate) <= 0) b.pop = 0.18; }
        restock(s); if (s.brain) bot(s, dt);
      }
      const dancers = S.dancers();
      for (const p of S.projs) {
        p.t += dt; p.u = Math.min(1, p.t / p.T); p.q = S.at(p, p.u); if (p.high) continue;
        for (const l of S.lifafas.slice()) if (Math.hypot(l.x - p.q.x, l.y - p.q.y) <= V.lifafa.radius + 5) { S.lifafas = S.lifafas.filter(x => x !== l); p.got = 1; p.s.lifafas++; const pts = P.lifafa * (S.rush ? V.rush.mult : 1); p.s.score += pts; emit('lifafa', { s: p.s, pts, x: l.x, y: l.y }); }
        if (p.u > 0.06 && p.u < 1 && dancers.some(d => Math.hypot(d.x - p.q.x, d.y - p.q.y) <= d.r + 3)) { p.dead = true; p.s.streak = 0; emit('block', { s: p.s, p, x: p.q.x, y: p.q.y }); }
      }
      // two low throws meet: the later one wins and flies on
      for (const p of S.projs) for (const r of S.projs) if (p.s.i === 0 && r.s.i === 1 && !p.dead && !r.dead && !p.high && !r.high && p.u < 1 && r.u < 1 && Math.hypot(p.q.x - r.q.x, p.q.y - r.q.y) <= V.knock) {
        const both = Math.abs(p.born - r.born) < 0.02, hit = both ? [p, r] : [p.born > r.born ? r : p];
        for (const h of hit) { h.dead = true; const s = S.sides[1 - h.s.i]; s.knocks++; if (!both) s.score += P.knock; emit('knock', { s, v: h.s, p: h, x: h.q.x, y: h.q.y, pts: both ? 0 : P.knock }); }
      }
      const down = S.projs.filter(p => !p.dead && p.u >= 1).sort((a, b) => (a.t - a.T) < (b.t - b.T) ? 1 : -1); S.projs = S.projs.filter(p => !p.dead && p.u < 1);
      for (const p of down) land(p);
      if (S.left <= 0) { S.left = 0; S.over = true; emit('over'); }
    };
    return S;
  }

  KV.games.shaadi = {
    name: 'Shaadi Kalesh', deva: '\u0936\u093e\u0926\u0940',
    tagline: 'Sling the fix across the wedding lawn before the kalesh explodes. Do not hit Dadi.',
    how: ['Drag back and let go to fling a fix across the lawn. Land it on a crisis before its ring runs out.',
      'Match the colour. Grab the right fix off the belt, carry it up and pull back, all in one move. A gold fix counts double.',
      'Hold the pull still for a high lob over dancers, waiters and bills. Low throws catch lifafas for shagun. Never hit Dadi.',
      'Izzat and shagun become stars. Stars open the next wedding; your fees buy a better arm.',
      'Versus: a rival planner, or a friend, at the other end of the same lawn.'],
    controls: 'Touch or mouse: grab a fix off the belt, slide up, pull back, release. Hold the pull still for a high lob. Keys: 1 2 3 pick a fix, left and right aim, hold Space for power, up for a high lob.',
    versus: true, versusSim: vsSim,
    versusHow: ['Two planners, one lawn, the same crises. The first right fix takes the izzat.', 'Match the colour. A wrong fix is a mess for whoever\u2019s side it lands on, and mopping slows that belt.', 'Watch the rival\u2019s pull. Fixes that meet in the air: the later one knocks the other down.'],
    versusControls: 'Touch or mouse: grab a fix off your belt, slide in, pull back, release. Hold the pull still to lob over the baraat. Keys: 1 2 3 pick a fix, left and right aim, hold Space for power, up for a high lob.',
    scoreLabel: 'points', shareTail: 'Shaadi sambhal ke dikhao.', skipIntro: true,
    progress() { const s = load(); return !s.played ? '' : (s.stars[N - 1] ? 'Season done' : 'Wedding ' + s.unlocked + ' of ' + N) + ' \u00b7 ' + starTotal() + (starTotal() === 1 ? ' star' : ' stars'); },
    stars() { return starTotal(); },
    create(stage, api) {
      const C = api.config, F = C.fling, U = C.meta.upgrades;
      load();
      const root = KV.el('div', 'shaadi-root'); stage.appendChild(root);
      let loop = null, keys = null, dead = false;
      const quiet = () => { if (loop) { loop.stop(); loop = null; } if (keys) { keys.dispose(); keys = null; } };
      const has = id => S.ups.includes(id);
      const btn = (cls, html, fn) => { const b = KV.el('button', cls, html); b.type = 'button'; b.addEventListener('click', fn); return b; };
      const nextUp = () => Object.keys(UPGRADES).filter(id => !has(id)).sort((a, b) => U[a].cost - U[b].cost)[0];
      const levelName = i => 'Wedding ' + (i + 1) + ': ' + LEVELS[i][0];
      const calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
      const coarse = !!(window.matchMedia && matchMedia('(hover: none) and (pointer: coarse)').matches);

      // ---------- between-wedding screen: continue, pick a wedding, daily, endless, upgrades, badges ----------
      function menu() {
        quiet(); root.className = 'shaadi-root shaadi-menu'; root.innerHTML = ''; api.hud([['Stars', starTotal() + ' / ' + N * 3], ['Fees', KV.inr(S.fees)], ['Badges', S.ach.length + ' / ' + Object.keys(BADGES).length]]);
        const cur = Math.min(S.unlocked, N) - 1, done = S.stars[N - 1] > 0;
        const go = btn('btn shaadi-go', '<small>' + (done ? 'Season done. Play any wedding again' : S.stars[cur] ? 'Replay' : 'Continue') + '</small>' + levelName(cur) + '<span>' + LEVELS[cur][1] + '</span>', () => start({ mode: 'level', level: cur }));
        const grid = KV.el('div', 'shaadi-grid');
        LEVELS.forEach((L, i) => {
          const open = i < S.unlocked, b = btn('shaadi-lv' + (i === cur ? ' shaadi-cur' : ''), '<b>' + (i + 1) + '</b>' + (open ? STAR(S.stars[i]) : '<span>Locked</span>'), () => start({ mode: 'level', level: i }));
          b.disabled = !open; b.setAttribute('aria-label', levelName(i) + ', ' + L[1] + (open ? ', ' + S.stars[i] + ' of 3 stars' : ', locked')); grid.appendChild(b);
        });
        const today = S.daily.day === dayKey() ? S.daily.best : 0, endOpen = S.unlocked > C.endless.unlockAfter;
        const modes = KV.el('div', 'shaadi-modes');
        const daily = btn('btn alt shaadi-mode', 'Aaj ki shaadi<small>' + (today ? 'Today\u2019s best ' + today.toLocaleString('en-IN') : 'Same wedding for everyone today') + '</small>', () => start({ mode: 'daily' }));
        const endless = btn('btn alt shaadi-mode', 'Endless season<small>' + (!endOpen ? 'Opens after wedding ' + C.endless.unlockAfter : S.endless ? 'Best ' + S.endless.toLocaleString('en-IN') : 'How long can you last?') + '</small>', () => start({ mode: 'endless' }));
        endless.disabled = !endOpen; modes.append(daily, endless, btn('btn alt shaadi-mode shaadi-vs', 'Versus<small>A rival planner, or a friend on this phone</small>', showVersus));
        const shop = KV.el('div', 'shaadi-shop'), want = nextUp();
        shop.appendChild(KV.el('p', 'shaadi-h', 'Upgrades <span>' + (want ? (S.fees >= U[want].cost ? 'You can afford ' + UPGRADES[want][0] : KV.inr(U[want].cost - S.fees) + ' more for ' + UPGRADES[want][0]) : 'All bought') + '</span>'));
        Object.keys(UPGRADES).forEach(id => {
          const own = has(id), b = btn('shaadi-up' + (own ? ' shaadi-own' : ''), '<b>' + UPGRADES[id][0] + '</b><span>' + UPGRADES[id][1] + '</span><em>' + (own ? 'Bought' : KV.inr(U[id].cost)) + '</em>', () => {
            if (has(id) || S.fees < U[id].cost) return;
            S.fees -= U[id].cost; S.ups.push(id); save(); KV.sfx('coin'); menu();
          });
          b.disabled = !own && S.fees < U[id].cost; if (own) b.setAttribute('aria-disabled', 'true'); shop.appendChild(b);
        });
        const badges = KV.el('p', 'shaadi-badges', Object.keys(BADGES).map(id => '<span class="' + (S.ach.includes(id) ? 'shaadi-on' : '') + '" title="' + BADGES[id][1] + '">' + BADGES[id][0] + '</span>').join(''));
        root.append(go, grid, modes, shop, badges);
        go.focus({ preventScroll: true });
      }

      // ---------- versus: pick a rival, then the match on screen ----------
      function showVersus() {
        quiet(); root.className = 'shaadi-root shaadi-menu'; root.innerHTML = '';
        api.hud([['Match', C.versus.seconds + ' s'], ['Won', S.vs.won.reduce((a, b) => a + b, 0)], ['Lost', S.vs.lost.reduce((a, b) => a + b, 0)]]);
        root.append(KV.el('div', 'shaadi-vsintro', '<b>Versus</b><span>Two planners, one lawn, the same crises. First right fix takes the izzat.</span><small>' + C.versus.seconds + ' seconds. Upgrades do not count here.</small>'));
        const add = (col, name, grade, line, q) => root.append(btn('shaadi-rival', '<i style="background:' + col + '"></i><b>' + name + '</b><em>' + grade + '</em><span>' + line + '</span>', () => { KV.sfx('tap'); startVersus(q); }));
        RIVALS.forEach((r, i) => add(r.shirt, r.name, r.grade, r.habit + (S.vs.won[i] + S.vs.lost[i] ? ' <u>Won ' + S.vs.won[i] + ', lost ' + S.vs.lost[i] + '.</u>' : ''), { lvl: i }));
        add('#2e86c1', 'Two players, this phone', 'Dost', coarse ? 'Phone flat between you, one at each end.' : 'Bottom: arrows and Enter. Top: WASD and Space. On a phone: one at each end.', { duel: true });
        root.append(btn('btn alt shaadi-vsback', 'Back to the weddings', () => { KV.sfx('tap'); menu(); }));
        root.querySelector('.shaadi-rival').focus({ preventScroll: true });
      }

      // q = { lvl } or { duel: true }; seed and ch are set when it is a friend's challenge
      function startVersus(q) {
        quiet(); root.className = 'shaadi-root shaadi-play'; root.innerHTML = '';
        const V = C.versus, F = V.fling, duel = !!q.duel, seed = q.seed != null ? q.seed : vsSeed(q.lvl || 0), lvl = vsLvl(seed), foe = RIVALS[lvl], friend = q.ch || null;
        const M = vsSim(C, { seed, brains: [null, duel ? null : V.bots[lvl]] }), me = M.sides[0], you = M.sides[1];
        const col = ['#2e86c1', duel ? '#e67e22' : foe.shirt], tags = duel ? ['P1', 'P2'] : ['YOU', foe.tag], names = duel ? ['Player 1', 'Player 2'] : ['You', foe.name];
        const turned = duel && coarse;   // a phone lies flat between two people; at one keyboard both look from the same side
        const cv = KV.makeCanvas(root, W, H), g = cv.ctx, canvas = cv.canvas, num = n => n.toLocaleString('en-IN');
        canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', 'Wedding lawn with a planner at each end. Drag back and release to fling a fix at a crisis before the rival does.');
        let time = 0, acc = 0, card = duel || !vsTaught ? Infinity : V.introSeconds, cardAge = 0, endT = 0, shakeT = 0, floats = [], parts = [], bubble = null, toast = null, closed = false;
        const drags = [null, null], kb = [0, 1].map(() => ({ on: false, ang: 0, pow: 0, dir: 1, high: false, charging: false }));
        const people = duel ? [me, you] : [me];
        const slotX = k => W / 2 + (k - 1) * 78;
        const float = (s, text, x, y, c, big) => floats.push({ text, x, y, c, big, t: 0, up: turned && s.i ? 1 : 0 });
        const burst = (x, y, cols, n, sp) => { if (calm) n = Math.ceil(n / 3); for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = KV.rand(0.3, 1) * sp; parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: KV.rand(0.35, 0.8), c: KV.pick(cols), r: KV.rand(1.5, 3.4) }); } };
        const say = (k, always) => { if (!duel && (always || !bubble)) bubble = { s: KV.pick(VSAY[k]), t: 1.6 }; };
        const jolt = k => { if (!calm) shakeT = Math.max(shakeT, k); };
        const begin = () => { card = 0; vsTaught = true; KV.sfx('tap'); };

        // ----- what the match reports, turned into noise and paper -----
        function react(e) {
          const s = e.s, mine = duel || s === me;
          if (e.k === 'fix') {
            burst(e.x, e.y, [ITEMS[e.c.item].col, HALDI, CREAM, col[s.i]], e.bull || e.c.gold ? 28 : 16, 130); KV.sfx(mine ? (e.c.gold ? 'coin' : 'good') : 'tick');
            float(s, '+' + e.pts + (e.c.gold ? ' VIP' : ''), e.x, e.y - 8, mine ? '#7fe3b0' : '#ffb3a6', e.c.gold || mine);
            if (e.steal) float(s, mine ? 'Chheen liya!' : 'Chori!', e.x, e.y + 14, mine ? HALDI : '#ff8f7a'); else if (e.bull && mine) float(s, 'Bullseye!', e.x, e.y + 14, HALDI);
            if (e.steal && !mine) say('steal');
          } else if (e.k === 'late') { if (mine) { float(s, 'Der ho gayi!', e.x, e.y - 10, '#ffcf8a'); KV.sfx('tick'); } }
          else if (e.k === 'miss') { burst(e.x, e.y, ['#2c7a57', ITEMS[e.p.item].col], 6, 60); if (mine && e.grass) { float(s, KV.pick(MISS), e.x, e.y - 12, 'rgba(255,241,207,.8)'); KV.sfx('tick'); } }
          else if (e.k === 'mess') { burst(e.x, e.y, [ITEMS[e.p.item].col, '#7a5a2a'], 18, 100); jolt(0.2); KV.sfx('bad'); float(e.v, (duel || e.v === me ? 'Galat saaman! ' : '') + '\u2212' + -e.pts, e.x, e.y - 12, '#ff8f7a', e.v === me || duel); }
          else if (e.k === 'dadi') { burst(e.x, e.y, ['#ff5a48', CREAM], 14, 90); KV.sfx('bad'); if (mine) jolt(0.4); float(s, 'Dadi ko laga! \u2212' + -e.pts, e.x, e.y - 22, '#ff8f7a', mine); }
          else if (e.k === 'smack') { burst(e.x, e.y, [CREAM, HALDI, col[e.v.i]], 20, 130); KV.sfx('bad'); jolt(0.35); drags[e.v.i] = null; kb[e.v.i].charging = false; float(e.v, 'Seedha sar pe!', e.x, e.v.i ? e.y + 40 : e.y - 40, '#ffcf8a', true); if (e.v === you) say('ouch', true); }
          else if (e.k === 'knock') { burst(e.x, e.y, [CREAM, ITEMS[e.p.item].col], 14, 120); KV.sfx('good'); if (e.pts) float(s, 'Takkar! +' + e.pts, e.x, e.y, mine ? '#7fe3b0' : '#ffb3a6', mine); else float(s, 'Takkar!', e.x, e.y, CREAM); }
          else if (e.k === 'block') { burst(e.x, e.y, [ITEMS[e.p.item].col, CREAM], 9, 80); if (mine) { float(s, KV.pick(OYE) + ' Lob it over', e.x, e.y + (s.i ? 26 : -26), '#ffcf8a'); KV.sfx('tick'); } }
          else if (e.k === 'lifafa') { burst(e.x, e.y, [HALDI, RANI, CREAM], 14, 120); KV.sfx(mine ? 'coin' : 'tick'); float(s, '+' + e.pts + ' shagun', e.x, e.y - 14, mine ? HALDI : '#ffb3a6'); }
          else if (e.k === 'ignored') { if (mine) { float(s, '\u2212' + -e.pts, e.x + (s.i ? 14 : -14), e.y - 8 + (s.i ? -12 : 12), '#ff8f7a', true); KV.sfx('bad'); } burst(e.x, e.y, ['#ff5a48', '#5c7480'], 9, 80); }
          else if (e.k === 'new') { burst(e.c.x, e.c.y, [ITEMS[e.c.item].col, CREAM], 6, 60); KV.sfx('tick'); }
          else if (e.k === 'fling') { if (mine) KV.sfx('tap'); }
          else if (e.k === 'empty') { if (!s.brain) KV.sfx('tick'); }
          else if (e.k === 'selfie') say('selfie', true); else if (e.k === 'chase') say('lifafa'); else if (e.k === 'dump') say('dump', true); else if (e.k === 'threat') say('smack', true);
          else if (e.k === 'rush') { toast = { s: 'Muhurat! Everything counts double', t: 2.2 }; KV.sfx('win'); }
          else if (e.k === 'baraat') { toast = { s: 'Baraat! Hold the pull to lob over', t: 2.2 }; KV.sfx('win'); }
          else if (e.k === 'over') KV.sfx('win');
        }

        // ----- fingers: exactly the campaign's pull, seen from your own end -----
        function down(e) {
          if (closed || (e.button != null && e.button > 0)) return; e.preventDefault();
          const p = cv.toLocal(e); if (card > 0) { if (cardAge > 0.5) begin(); return; }
          const i = duel && p.y < VS.mid ? 1 : 0, s = M.sides[i], [x, y] = vflip(i, p.x, p.y);
          if (drags[i] || M.over || s.stun > 0) return;
          let carry = false; if (y >= VS.belt) { const k = [0, 1, 2].find(n => Math.abs(x - slotX(n)) <= 38); if (k == null) return; M.select(s, k); KV.sfx('tap'); carry = true; }
          drags[i] = { id: e.pointerId, sx: x, sy: y, x, y, carry, hold: 0, hx: x, hy: y, high: false }; kb[i].on = kb[i].charging = false;
          try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* pointer already gone */ }
        }
        function track(d, x, y) {
          d.x = x; d.y = y;
          if (d.carry) { if (y <= d.sy || d.sy > VS.belt - 12) { d.sx = x; d.sy = y; } else if (Math.hypot(x - d.sx, y - d.sy) >= F.minPull) d.carry = false; }
          if (Math.hypot(x - d.hx, y - d.hy) > (d.high ? F.high.keep : F.high.still)) { d.hx = x; d.hy = y; d.hold = 0; d.high = false; }
        }
        const dragOf = e => drags.findIndex(d => d && d.id === e.pointerId);
        function pullOf(d) {
          const vx = d.sx - d.x, vy = d.sy - d.y, len = Math.hypot(vx, vy); if (len < F.minPull) return null;
          return M.clampAim({ ang: Math.atan2(vx, -vy), power: (len - F.minPull) / (F.maxPull - F.minPull), high: d.high });
        }
        function move(e) { const i = dragOf(e); if (i < 0) return; const p = cv.toLocal(e), [x, y] = vflip(i, p.x, p.y); track(drags[i], x, y); }
        function up(e) { const i = dragOf(e); if (i < 0) return; move(e); const a = pullOf(drags[i]); drags[i] = null; M.sides[i].aim = null; if (a && card <= 0) M.fling(M.sides[i], a); }
        canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerup', up);
        canvas.addEventListener('pointercancel', e => { const i = dragOf(e); if (i >= 0) { drags[i] = null; M.sides[i].aim = null; } });
        canvas.addEventListener('contextmenu', e => e.preventDefault());

        // ----- keys: the campaign's when alone; arrows + Enter against WASD + Space when two share a keyboard -----
        const PADS = duel ? [{ left: ['arrowleft'], right: ['arrowright'], high: ['arrowup'], next: ['arrowdown'], go: ['enter'] }, { left: ['a'], right: ['d'], high: ['w'], next: ['s'], go: [' ', 'f'] }]
          : [{ left: ['arrowleft', 'a'], right: ['arrowright', 'd'], high: ['arrowup', 'w'], next: ['arrowdown', 's'], go: [' '] }];
        keys = KV.keys(k => {
          if (closed || M.over) return;
          if (card > 0) { if (cardAge > 0.5 && (k === ' ' || k === 'enter')) begin(); return; }
          PADS.forEach((pad, i) => {
            const s = M.sides[i], b = kb[i]; if (drags[i]) return;
            if (!duel && (k === '1' || k === '2' || k === '3')) { M.select(s, +k - 1); b.on = true; KV.sfx('tap'); }
            else if (pad.next.includes(k)) { M.select(s, (s.sel + 1) % 3); b.on = true; KV.sfx('tap'); }
            else if (pad.high.includes(k)) { b.high = !b.high; b.on = true; KV.sfx('tap'); }
            else if (pad.go.includes(k) && !b.charging && s.stun <= 0) { b.on = b.charging = true; b.pow = 0; b.dir = 1; }
          });
        });
        function input(dt) {
          PADS.forEach((pad, i) => {
            const s = M.sides[i], b = kb[i], d = drags[i], held = l => l.some(k => keys.down.has(k)), turn = (held(pad.right) ? 1 : 0) - (held(pad.left) ? 1 : 0);
            if (d) { const a = pullOf(d); if (a && !d.high && (d.hold += dt) >= F.high.hold) { d.high = a.high = true; KV.sfx('tick'); } s.aim = a; return; }
            if (turn) { b.on = true; b.ang = KV.clamp(b.ang + turn * (i ? -1 : 1) * F.keyTurn * Math.PI / 180 * dt, -F.maxAngle * Math.PI / 180, F.maxAngle * Math.PI / 180); }
            s.aim = null; if (!b.charging) return;
            if (held(pad.go)) { b.pow += b.dir * dt / F.keyCharge; if (b.pow >= 1) { b.pow = 1; b.dir = -1; } if (b.pow <= 0) { b.pow = 0; b.dir = 1; } s.aim = { ang: b.ang, power: b.pow, high: b.high }; }
            else { b.charging = false; if (b.pow > 0.02) M.fling(s, { ang: b.ang, power: b.pow, high: b.high }); }
          });
        }

        // ----- drawing. put(): a thing at one planner's end, turned round for the person sitting at the top -----
        const put = (s, x, y, fn) => { const [X, Y] = vflip(s.i, x, y); g.save(); g.translate(X, Y); if (turned && s.i) g.rotate(Math.PI); fn(); g.restore(); };
        const both = fn => { if (!turned) return fn(); fn(); g.save(); g.translate(W, H); g.rotate(Math.PI); fn(); g.restore(); };
        const glow = (x, y, r) => { g.save(); g.globalAlpha *= 0.45 + (calm ? 0 : 0.2 * Math.sin(time * 7)); dot(g, x, y, r, HALDI); g.globalAlpha = 1; for (let i = 0; i < 6; i++) { const a = time * 1.5 + i * TAU / 6; dot(g, x + Math.cos(a) * r, y + Math.sin(a) * r, 1.8, CREAM); } g.restore(); };
        function lawn() {
          g.fillStyle = '#14553f'; g.fillRect(0, 0, W, H); g.fillStyle = '#175c45'; for (let y = 20; y < H; y += 56) g.fillRect(0, y, W, 28);
          g.fillStyle = 'rgba(46,134,193,.13)'; g.fillRect(0, VS.mid, W, H - VS.mid); g.save(); g.globalAlpha = 0.13; g.fillStyle = col[1]; g.fillRect(0, 0, W, VS.mid); g.restore();
          line(g, [0, VS.mid, W, VS.mid], '#8e2440', 13); g.setLineDash([9, 9]); line(g, [0, VS.mid, W, VS.mid], 'rgba(245,183,0,.55)', 1.6); g.setLineDash([]);
          g.fillStyle = '#0f4333'; g.fillRect(0, 0, 5, H); g.fillRect(W - 5, 0, 5, H);
          for (let i = 0; i < 22; i++) { const y = 62 + (i >> 1) * 47; g.globalAlpha = calm ? 0.8 : 0.55 + 0.4 * Math.sin(time * 3 + i * 1.7); dot(g, i % 2 ? W - 4 : 4, y, 2.6, [HALDI, RANI, CREAM, LEAF][(i + (i >> 1)) % 4]); } g.globalAlpha = 1;
          M.sides.forEach(s => put(s, 180, 452, () => { g.globalAlpha = 0.3; D.text(g, s.i ? 'LADKEWALE' : 'LADKIWALE', 0, 0, 13, CREAM, 'center', 800); g.globalAlpha = 1; }));
        }
        function mess(m) {
          const k = Math.min(1, (V.mess.seconds - m.t) / 0.2, m.t / 0.4), c = ITEMS[m.item].col; g.save(); g.translate(m.x, m.y); g.scale(k, k); g.globalAlpha = 0.85;
          for (let i = 0; i < 6; i++) dot(g, Math.cos(i * 1.05) * 15, Math.sin(i * 1.05) * 10, 7 + i % 3 * 2, i % 2 ? '#6b4a22' : c); oval(g, 0, 0, 17, 11, '#7a5a2a'); oval(g, -3, -2, 8, 5, c); g.restore();
          const sw = calm ? 0 : Math.sin(time * 9) * 7; D.person(g, m.x + 20, m.y - 2, '#f7f7f7'); line(g, [m.x + 18, m.y - 6, m.x + 4 + sw, m.y + 9], '#c98f1a', 2.5); line(g, [m.x - 2 + sw, m.y + 10, m.x + 10 + sw, m.y + 10], CREAM, 4);
        }
        // one small scene per crisis, readable without its bubble
        function scene(c) {
          const x = c.x + (calm ? 0 : Math.sin(time * 34) * 0.9), y = c.y, k = c.k;
          if (k === 'ghodi') return drawHorse(g, c.x, y, c.dir, time, true);
          g.save(); g.translate(x, y); if (k !== 'chintu') g.scale(1.2, 1.2);
          if (k === 'paneer') { D.rr(g, -20, -8, 40, 20, 4, INK); D.rr(g, -18, -6, 36, 16, 3, CREAM); for (const a of [-10, 10]) { oval(g, a, 2, 7, 5, '#b9c4c8'); oval(g, a, 2, 5, 3.4, '#5c6a70'); } D.person(g, 0, -10, '#fff'); }
          else if (k === 'guests') { dot(g, 0, 2, 12, INK); dot(g, 0, 2, 10.5, CREAM); [[-16, -4, '#e67e22'], [16, -4, RANI], [-8, 14, '#5aa9e6'], [9, 14, HALDI]].forEach(p => D.person(g, p[0], p[1], p[2])); }
          else if (k === 'fufaji') { D.rr(g, -13, -4, 26, 20, 5, '#7a4a2a'); D.person(g, 0, 2, '#a01f1f', null, '#e2674a'); for (const a of [-1, 1]) { const u = (time * 1.4 + (a + 1) / 4) % 1; g.globalAlpha = 1 - u; line(g, [a * 9, -10 - u * 6, a * 15, -14 - u * 8], CREAM, 2.4); g.globalAlpha = 1; } }
          else if (k === 'bua') { D.rr(g, -22, -4, 44, 19, 6, '#8e2440'); D.person(g, -12, 2, '#9b59b6'); D.person(g, 12, 2, '#16a085'); line(g, [-2, -16, 3, -9, -2, -5, 3, 3], HALDI, 2.6); }
          else if (k === 'mic') { D.rr(g, -18, 4, 36, 11, 3, '#7a4a2a'); line(g, [0, 8, 0, -6], '#cfd8dc', 3); dot(g, 0, -9, 6, '#5c7480'); line(g, [-9, -17, 9, 0], '#ff5a48', 3); line(g, [9, -17, -9, 0], '#ff5a48', 3); }
          else if (k === 'dj') { for (const a of [-15, 15]) { D.rr(g, a - 7, -14, 14, 28, 2, '#1b2a30'); dot(g, a, -5, 5, '#4c5c66'); dot(g, a, 7, 3.6, '#4c5c66'); } D.person(g, 0, 2, '#5aa9e6'); }
          else if (k === 'gen') { D.rr(g, -18, -9, 36, 23, 4, INK); D.rr(g, -16, -7, 32, 19, 3, '#4c5a3a'); D.rr(g, -12, -3, 13, 9, 2, '#1b2a30'); for (let i = 0; i < 4; i++) { const u = (time * 0.6 + i / 4) % 1; g.globalAlpha = (1 - u) * 0.8; dot(g, 11 + Math.sin(u * 6 + i) * 4, -11 - u * 18, 3 + u * 6, '#20282c'); } g.globalAlpha = 1; }
          else if (k === 'rain') { D.rr(g, -17, -6, 34, 22, 3, '#c98f1a'); D.rr(g, -14, -3, 28, 16, 2, '#5d7fa3'); D.person(g, 0, 6, '#c0392b'); for (let i = 0; i < 6; i++) { const u = (time * 1.6 + i * 0.37) % 1; line(g, [-14 + i * 6, -14 + u * 26, -16 + i * 6, -9 + u * 26], '#a9d3ff', 1.6); } oval(g, -7, -16, 12, 6, '#44586a'); oval(g, 7, -17, 11, 7, '#55697b'); }
          else if (k === 'name') { line(g, [-14, 0, -14, 16], '#7a4a2a', 3); line(g, [14, 0, 14, 16], '#7a4a2a', 3); D.rr(g, -22, -13, 44, 19, 3, INK); D.rr(g, -20, -11, 40, 15, 2, RANI); D.text(g, 'RAHUL?', 0, -3, 9.5, CREAM, 'center', 800); line(g, [-16, -3, 16, -3], HALDI, 2); }
          else { g.translate(180 - x, VS.mid - y); dot(g, 0, 3, 11, INK); dot(g, 0, 3, 9.5, CREAM); dot(g, 0, 3, 8, '#5a3418'); dot(g, 0, -1, 5, '#9a6238'); g.translate(x - 180, y - VS.mid); D.person(g, 0, 0, '#5aa9e6'); }
          g.restore();
        }
        function ring(c) {
          const it = ITEMS[c.item], left = KV.clamp(c.t / c.total, 0, 1), hot = c.t <= V.hotSeconds, mine = people.some(s => s.belt[s.sel].item === c.item), born = Math.min(1, (M.time - c.born) / 0.25);
          g.save(); g.globalAlpha = mine ? 0.95 : 0.55; g.strokeStyle = it.col; g.lineWidth = mine ? 3 : 2; g.setLineDash([7, 6]); g.lineDashOffset = -time * 14; g.beginPath(); g.arc(c.x, c.y, c.r + F.splash, 0, TAU); g.stroke(); g.restore();
          if (c.gold) { g.save(); g.globalAlpha = 0.45; glow(c.x, c.y, c.r + 6); g.restore(); }
          const by = c.y - c.r - 17 + (calm ? 0 : Math.sin(time * 5 + c.ph) * 1.5), s = (0.4 + 0.6 * born) * (hot && !calm ? 1 + Math.sin(time * 16) * 0.07 : 1);
          g.save(); g.translate(c.x, by); g.scale(s, s); if (turned) g.rotate(c.zone === 1 ? Math.PI : 0);
          dot(g, 0, 0, 17, INK); dot(g, 0, 0, 14.5, c.gold ? '#ffe9a0' : hot ? '#ffd9d2' : CREAM); g.strokeStyle = hot ? '#ff3b30' : it.col; g.lineWidth = 4; g.lineCap = 'butt'; g.beginPath(); g.arc(0, 0, 14.5, -Math.PI / 2, -Math.PI / 2 + TAU * left); g.stroke(); drawItem(g, c.item, 0, 0, 0.9);
          if (c.gold) { D.rr(g, 9, -21, 26, 14, 4, INK); D.text(g, 'VIP', 22, -13.5, 10.5, HALDI, 'center', 800); } g.restore();
        }
        function aimDots(s, a, idle) {
          const p = M.path(s, a), n = 13, human = !s.brain, frac = human ? F.preview : F.rivalPreview, bl = M.dancers(), ready = s.belt[s.sel].t <= 0;
          g.save(); g.globalAlpha = idle ? 0.45 : ready ? 1 : 0.4;
          for (let i = 1; i <= n; i++) { const u = i / n; if (u > frac + 0.001) break; const q = M.at(p, u), blk = !p.high && bl.some(b => Math.hypot(b.x - q.x, b.y - q.y) <= b.r + 3); dot(g, q.x, q.y - q.z, 4.4 - u * 1.6, INK); dot(g, q.x, q.y - q.z, 3.2 - u * 1.4, blk ? '#ff5a48' : p.high ? HALDI : human && !duel ? CREAM : human ? ['#bfe3ff', '#ffd0a3'][s.i] : '#ff9c8c'); }
          g.restore();
        }
        function planner(s) {
          const b = s.belt[s.sel], a = s.aim, k = kb[s.i], idle = !a && k.on && !s.brain ? { ang: k.ang, power: F.keyIdle, high: k.high } : null, sh = a || idle, pull = a ? 8 + a.power * 28 : 0, ang = sh ? sh.ang : 0, d = drags[s.i];
          if (sh && !M.over) aimDots(s, sh, !a);
          const lx = VS.sx - Math.sin(ang) * pull, ly = VS.sy + Math.cos(ang) * pull, P2 = (x, y) => vflip(s.i, x, y), L = (pts, c, w) => { const o = []; for (let i = 0; i < pts.length; i += 2) o.push(...P2(pts[i], pts[i + 1])); line(g, o, c, w); }, [px, py] = P2(lx, ly);
          put(s, VS.sx, VS.py, () => {
            oval(g, 0, 14, 15, 5, 'rgba(0,0,0,.3)'); D.rr(g, -12, -6, 24, 21, 8, INK); D.rr(g, -11, -5, 22, 19, 7, col[s.i]); dot(g, 0, -13, 8.5, '#c98a5a'); g.fillStyle = '#1d1410'; g.beginPath(); g.arc(0, -15, 8.5, Math.PI, 0); g.fill();
            if (s.i) D.rr(g, -10, -22, 20, 6, 3, duel ? HALDI : RANI); g.strokeStyle = HALDI; g.lineWidth = 2; g.beginPath(); g.arc(0, -14, 10, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); dot(g, -9.5, -12, 2.8, HALDI);
            if (s.stun > 0) for (let i = 0; i < 4; i++) { const w = time * 5 + i * TAU / 4; dot(g, Math.cos(w) * 15, -25 + Math.sin(w) * 5, 3, HALDI); }
            if (s.posing > 0) { D.rr(g, 14, -22, 9, 15, 2, INK); if (Math.sin(time * 9) > 0.8) dot(g, 18, -15, 10, 'rgba(255,255,255,.8)'); }
          });
          L([180, VS.sy + 18, 180, VS.sy + 6, 168, VS.sy - 6], '#7a4a2a', 5); L([180, VS.sy + 6, 192, VS.sy - 6], '#7a4a2a', 5); if (s.stun > 0) return;
          L([168, VS.sy - 6, lx, ly], '#2a1c12', 2.4); L([192, VS.sy - 6, lx, ly], '#2a1c12', 2.4);
          if (d && !d.high && d.hold > 0.12) { g.strokeStyle = HALDI; g.lineWidth = 3; g.beginPath(); g.arc(px, py, 18, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, d.hold / F.high.hold)); g.stroke(); }
          if (sh && sh.high) { g.strokeStyle = HALDI; g.lineWidth = 3; g.beginPath(); g.arc(px, py, 18, 0, TAU); g.stroke(); }
          put(s, lx, ly, () => { g.globalAlpha = b.t > 0 ? 0.35 : 1; drawItem(g, b.item, 0, 0, a ? 1.15 : 1); g.globalAlpha = 1; });
          if (k.charging) put(s, VS.sx + 34, VS.py - 4, () => { D.rr(g, -4, -20, 8, 40, 3, INK); const h = 36 * k.pow; D.rr(g, -2, 18 - h, 4, h, 2, k.pow > 0.85 ? '#ff5a48' : HALDI); });
        }
        function beltOf(s) {
          const y0 = s.i ? 0 : VS.belt; D.rr(g, 0, y0, W, H - VS.belt, 0, '#0a2e38'); g.fillStyle = col[s.i]; g.fillRect(0, s.i ? H - VS.belt - 3 : VS.belt, W, 3);
          for (let i = 0; i < 3; i++) put(s, slotX(i), 578, () => {
            const b = s.belt[i], on = i === s.sel, need = M.crises.some(c => c.item === b.item), k = 1 + Math.sin(Math.min(1, b.pop / 0.18) * Math.PI) * 0.12; g.scale(k, k);
            D.rr(g, -34, -20, 68, 39, 9, on ? HALDI : INK); D.rr(g, -31, -17, 62, 33, 7, on ? CREAM : '#12414e'); if (need) D.rr(g, -31, 11, 62, 5, 2, ITEMS[b.item].col);
            g.globalAlpha = b.t > 0 ? 0.3 : 1; drawItem(g, b.item, 0, -3, 1.15); g.globalAlpha = 1;
            if (b.t > 0) { g.strokeStyle = on ? INK : CREAM; g.lineWidth = 3.5; g.beginPath(); g.arc(0, -3, 12, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - b.t / b.total)); g.stroke(); }
            if (!coarse && !duel && !s.i) D.text(g, String(i + 1), -25, -10, 10, on ? INK : 'rgba(255,241,207,.55)', 'center', 800);
          });
          put(s, 33, 578, () => { D.text(g, tags[s.i], 0, -10, 10.5, '#ffe3a0', 'center', 800); D.text(g, num(s.score), 0, 6, 16, CREAM, 'center', 800); });
          put(s, 327, 578, () => { if (s.mopping) { D.text(g, 'Safai', 0, -9, 12, '#ff8f7a', 'center', 800); D.text(g, 'slow belt', 0, 6, 10.5, '#ffcf8a', 'center', 800); } else if (s.streak >= 2) { D.text(g, '\u00d7' + s.streak, 0, -5, 17, HALDI, 'center', 800); D.text(g, 'in a row', 0, 9, 10, CREAM, 'center', 700); } });
        }
        const para = (str, x, y, w, size, c, step) => { g.font = '700 ' + size + 'px "Baloo 2", system-ui, sans-serif'; const lines = ['']; for (const t of str.split(' ')) { const l = lines[lines.length - 1], n = l ? l + ' ' + t : t; if (l && g.measureText(n).width > w) lines.push(t); else lines[lines.length - 1] = n; } lines.forEach((l, i) => D.text(g, l, x, y + i * step, size, c, 'center', 700)); return y + lines.length * step; };
        const RULES = ['Same crises. First right fix takes the izzat.', 'A wrong fix is a mess for the side it lands on.', 'Fixes that meet in the air: the later one wins.'];
        function intro() {
          g.fillStyle = 'rgba(6,34,42,.74)'; g.fillRect(0, 0, W, H);
          if (duel) return M.sides.forEach(s => put(s, 180, 440, () => {
            D.rr(g, -158, -112, 316, 224, 14, INK); D.rr(g, -154, -108, 308, 216, 11, CREAM); D.rr(g, -154, -108, 308, 30, [11, 11, 0, 0], col[s.i]); D.text(g, names[s.i] + ' \u00b7 ' + (s.i ? 'ladkewale' : 'ladkiwale'), 0, -92, 15, '#fff', 'center', 800);
            let y = -60; for (const r of [coarse ? 'Grab a fix off your belt, pull back, let go.' : s.i ? 'A D aim, S next fix, W lob. Hold Space' : 'Arrows: aim, down next fix, up lob. Hold Enter', ...RULES]) y = para(r, 0, y, 280, 14, INK, 17) + 7;
            D.text(g, coarse ? 'Tap to begin' : 'Tap or press Space to begin', 0, 92, 14, '#a3195a', 'center', 800);
          }));
          const h = 252 + (V.bots[lvl].form >= 0.2 ? 18 : 0) + (lvl === 2 ? 16 : 0) + (friend ? 26 : 0); D.rr(g, 20, 132, W - 40, h + 8, 14, INK); D.rr(g, 24, 136, W - 48, h, 11, CREAM); D.text(g, 'LADKIWALE VS LADKEWALE', 180, 158, 12, '#a3195a', 'center', 800);
          for (const [x, c, i] of [[120, col[0], 0], [240, col[1], 1]]) { g.save(); g.translate(x, 206); g.scale(1.7, 1.7); D.person(g, 0, 0, c); if (i) D.rr(g, -7, -17, 14, 4, 2, RANI); g.restore(); } D.text(g, 'vs', 180, 206, 17, INK, 'center', 800);
          D.text(g, 'You', 120, 240, 14, INK, 'center', 800); D.text(g, foe.name, 240, 240, 14, INK, 'center', 800);
          let y = para(foe.habit, 180, 264, 284, 13, '#5c4a1e', 16) + 2; const f = you.form;
          if (V.bots[lvl].form >= 0.2) { D.text(g, 'Aaj ka mood: ' + (f < 0.87 ? 'full josh' : f < 1.13 ? 'theek-thaak' : 'neend mein'), 180, y, 13.5, '#a3195a', 'center', 800); y += 18; }
          line(g, [60, y - 2, 300, y - 2], 'rgba(6,34,42,.25)', 1.5); y += 13; for (const r of RULES) y = para(r, 180, y, 290, 13.5, INK, 16) + 4;
          if (friend) D.text(g, 'Friend\u2019s score to beat: ' + num(friend.score), 180, y + 6, 14.5, '#a3195a', 'center', 800);
          D.text(g, coarse ? 'Tap to begin' : 'Tap or press Space to begin', 180, h + 164, 14, CREAM, 'center', 800);
        }
        function frame() {
          g.save(); if (shakeT > 0) g.translate(KV.rand(-1, 1) * 14 * shakeT, KV.rand(-1, 1) * 12 * shakeT);
          lawn(); M.messes.forEach(mess); M.crises.forEach(scene);
          put({ i: 0 }, M.dadi.x, M.dadi.y, () => drawDadi(g, 0, 0, time, M.dadi.hurt > 0));
          M.dancers().forEach((b, i) => { const y = b.y + (calm ? 0 : Math.abs(Math.sin(time * 9 + i * 1.1)) * -5); line(g, [b.x - 6, y - 2, b.x - 11, y - 14], '#c98a5a', 2.4); line(g, [b.x + 6, y - 2, b.x + 11, y - 14], '#c98a5a', 2.4); D.person(g, b.x, y, [RANI, HALDI, '#5aa9e6', '#e67e22', '#9b59b6'][i % 5]); if (i === 2) { dot(g, b.x, y + 4, 7, '#7a4a2a'); dot(g, b.x, y + 4, 5, CREAM); } });
          M.crises.forEach(ring);
          for (const l of M.lifafas) { g.save(); g.translate(l.x, l.y); g.rotate(Math.sin(time * 4 + l.ph) * 0.18); D.rr(g, -14, -10, 28, 20, 3, INK); D.rr(g, -13, -9, 26, 18, 2, RANI); line(g, [-13, -9, 0, 2, 13, -9], HALDI, 1.8); dot(g, 0, 3, 3.2, HALDI); g.restore(); }
          M.sides.forEach(beltOf); M.sides.forEach(planner);
          for (const p of M.projs) { const q = p.q || M.at(p, 0), k = 1 + Math.min(0.7, q.z / 90); oval(g, q.x, q.y + 3, 8, 3.5, 'rgba(0,0,0,.3)'); g.save(); g.translate(q.x, q.y - q.z); g.strokeStyle = col[p.s.i]; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 14 * k, 0, TAU); g.stroke(); g.rotate(p.spin * p.t); drawItem(g, p.item, 0, 0, k); g.restore(); }
          for (const s of people) { const d = drags[s.i]; if (d && d.carry && d.y < VS.belt) put(s, d.x, d.y - 34, () => drawItem(g, s.belt[s.sel].item, 0, 0, 1.4)); }
          for (const q of parts) { g.globalAlpha = Math.max(0, 1 - q.t / q.life); dot(g, q.x, q.y, q.r, q.c); } g.globalAlpha = 1;
          for (const f of floats) { const size = f.big ? 17 : 13; g.save(); g.globalAlpha = Math.min(1, (1 - f.t / 1.1) * 3); g.font = '800 ' + size + 'px "Baloo 2", system-ui, sans-serif'; const w = g.measureText(f.text).width / 2 + 6; g.translate(KV.clamp(f.x, w + 6, W - w - 6), KV.clamp(f.y + (f.up ? 26 : -26) * f.t, 62, H - 62)); if (f.up) g.rotate(Math.PI); D.rr(g, -w, -size * 0.75, w * 2, size * 1.5, 6, 'rgba(6,34,42,.85)'); D.text(g, f.text, 0, 1, size, f.c, 'center', 800); g.restore(); }
          if (bubble) { g.font = '800 13px "Baloo 2", system-ui, sans-serif'; const w = g.measureText(bubble.s).width + 18; poly(g, [196, 74, 210, 66, 210, 82], CREAM); D.rr(g, 206, 61, w, 25, 8, CREAM); D.text(g, bubble.s, 215, 74.5, 13, INK, 'left', 800); }
          if (toast) both(() => D.banner(g, toast.s, W, turned ? 340 : VS.mid, RANI, CREAM));
          if (M.over) both(() => D.banner(g, 'Vidaai! Time up', W, turned ? 340 : VS.mid, INK, HALDI));
          if (card > 0) intro(); g.restore();
        }
        function hud() {
          const left = Math.ceil(M.left), clock = ['Time', left + ' s', left <= V.rush.seconds];
          if (duel) return api.hud([['P1 bottom', num(me.score)], clock, ['P2 top', num(you.score)]]);
          api.hud([['You', num(me.score), you.score > me.score], clock, friend ? ['Friend', num(friend.score)] : [foe.tag, num(you.score)]]);
        }
        function finish() {
          closed = true; quiet(); const a = me.score, b = you.score, tie = a === b, won = a > b;
          const stats = [[names[0], num(a) + ' points'], [names[1], num(b) + ' points'], ['Fixed', me.right + ' - ' + you.right], ['Snatched', me.steals + ' - ' + you.steals], ['Knocked down', me.knocks + ' - ' + you.knocks], ['Shagun', me.lifafas + ' - ' + you.lifafas]];
          pending = { mode: 'versus', q: duel ? { duel: true } : { lvl } };
          if (duel) return api.end({ versus: true, won: true, score: Math.max(a, b), display: num(a) + ' - ' + num(b), title: tie ? 'Barabari ka Kalesh' : names[won ? 0 : 1] + ' wins', sub: 'Versus \u00b7 two players', blurb: tie ? 'Same izzat. The caterer won.' : 'The losing side carries the chairs back.', stats, nextLabel: 'Rematch' });
          S.vs[won ? 'won' : 'lost'][lvl]++; save();
          const res = { versus: true, won: friend ? a > friend.score : won, score: a, display: num(a), sub: 'Versus \u00b7 ' + foe.name, stats, nextLabel: 'Rematch', challenge: { seed, score: a } };
          if (friend) {
            const d = a - friend.score; pending = { mode: 'versus', q: { seed, ch: friend } };
            Object.assign(res, { title: d > 0 ? 'You beat your friend' : d ? 'Your friend wins' : 'Dead level with your friend', nextLabel: 'Play this match again', blurb: 'You ' + num(a) + ', friend ' + num(friend.score) + '. ' + (d > 0 ? 'Tell the family group.' : d ? num(-d) + ' short. Same lawn, same crises, no excuses.' : 'Split the shagun.'), note: won ? 'You also beat ' + foe.name + '.' : foe.name + ' scored ' + num(b) + '.' });
          } else {
            Object.assign(res, tie ? { title: 'Barabari ka Kalesh', blurb: 'Same izzat. The caterer won.' } : won ? { title: 'Ladkiwale Zindabad', blurb: foe.name + ' is telling everyone the lawn was tilted.' } : { title: 'Ladkewale Le Gaye', blurb: foe.name + ' is already posing with your mandap.' });
            res.note = me.dadi ? 'Dadi was hit. She walks around the centre line, so wait for her to pass.' : me.late > 3 ? me.late + ' of your fixes landed just after ' + foe.name + '\u2019s. Watch the rival\u2019s pull and pick another crisis.' : me.ignored > 6 ? 'Crises you let run out on your side cost izzat. Clear your own end first.' : 'Watch the rival\u2019s band. A fix landed on the rival planner stops that throw.';
          }
          api.end(res);
        }
        function step(dt) {
          if (closed) return; time += dt;
          if (card > 0) { card -= dt; cardAge += dt; if (card <= 0) begin(); }
          else {
            input(dt); for (acc += dt; acc >= V.step && !M.over; acc -= V.step) M.step(V.step); M.ev.splice(0).forEach(react);
            for (const f of floats) f.t += dt; floats = floats.filter(f => f.t < 1.1); for (const q of parts) { q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; } parts = parts.filter(q => q.t < q.life);
            shakeT = Math.max(0, shakeT - dt); if (bubble && (bubble.t -= dt) <= 0) bubble = null; if (toast && (toast.t -= dt) <= 0) toast = null;
            if (M.over && (endT += dt) > 1.2) { hud(); return finish(); }
          }
          frame(); hud();
        }
        if (/[?&]kvdebug\b/.test(location.search)) window.__kvShaadi = () => ({ versus: true, duel, seed, lvl, card: card > 0, left: M.left, over: M.over, fling: F, kb: kb.map(k => Object.assign({}, k)), crises: M.crises.map(c => ({ k: c.k, x: c.x, y: c.y, r: c.r, t: c.t, item: c.item, dir: c.dir, zone: c.zone, gold: c.gold, move: c.def.move })), dancers: M.dancers(), dadi: { x: M.dadi.x, y: M.dadi.y }, projs: M.projs.map(p => ({ i: p.s.i, item: p.item, lx: p.lx, ly: p.ly, left: p.T - p.t })),
          sides: M.sides.map(s => ({ x: s.x, y: s.y, score: s.score, sel: s.sel, stun: s.stun, aim: s.aim, form: s.form, right: s.right, throws: s.throws, wrong: s.wrong, late: s.late, knocks: s.knocks, smacks: s.smacks, steals: s.steals, ignored: s.ignored, lifafas: s.lifafas, dadi: s.dadi, belt: s.belt.map(b => ({ item: b.item, t: b.t })) })) });
        hud(); loop = KV.loop(step);
      }

      // Everything one wedding needs, from the level table, the mode and the upgrades the player owns.
      function params(ctx) {
        const base = { n: C.crises, izzatStart: C.izzatStart, maxActive: C.maxActive, pace: 1, harsh: 1, lifafa: 1, bills: 0, dadi: 0, baraat: 0, wind: 0, rain: 0, waiters: 0, dark: 0, kinds: Object.keys(KINDS), stars: C.tiers.slice().reverse(), rng: Math.random };
        let P;
        if (ctx.mode === 'level') P = Object.assign(base, C.levels[ctx.level], { name: levelName(ctx.level), place: LEVELS[ctx.level][1], brief: LEVELS[ctx.level][2] });
        else if (ctx.mode === 'daily') {
          const rng = seeded('shaadi' + dayKey()), i = Math.floor(rng() * C.daily.twists.length);
          P = Object.assign(base, C.daily.base, C.daily.twists[i], { name: 'Aaj ki shaadi', place: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }), brief: (DAILY_LINES[i] || '') + ' Same wedding for everyone today.', rng });
        } else P = Object.assign(base, C.endless.level, { n: Infinity, name: 'Endless season', place: 'Every banquet hall on the highway', brief: 'The weddings never stop. Last as long as you can.', stars: null });
        P.kinds = P.kinds.filter(k => KINDS[k]);
        P.items = P.kinds.map(k => KINDS[k].item).filter((x, i, a) => a.indexOf(x) === i);
        if (has('skin')) P.izzatStart += U.skin.izzat;
        return P;
      }

      function start(ctx) {
        quiet(); root.className = 'shaadi-root shaadi-play'; root.innerHTML = '';
        const P = params(ctx), endless = ctx.mode === 'endless', firstEver = !S.played && ctx.mode === 'level' && ctx.level === 0;
        const cv = KV.makeCanvas(root, W, H), g = cv.ctx, canvas = cv.canvas;
        canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', 'Wedding lawn. Drag back and release to fling a fix at a crisis.');
        const reload = F.reload * (has('haath') ? U.haath.reload : 1), splash = F.splash + (has('dabba') ? U.dabba.splash : 0);
        const previewFrac = has('nazar') ? U.nazar.preview : F.preview, maxAng = F.maxAngle * Math.PI / 180;
        const lifR = C.shagun.radius * (has('diary') ? U.diary.radius : 1);

        let time = 0, izzat = Math.min(C.izzat, P.izzatStart), shagun = 0, dealt = 0, resolved = 0, ended = false, endT = 0, shakeT = 0, flashT = 0;
        let briefT = firstEver ? 0 : C.briefSeconds, spawnT = firstEver ? C.firstSpawn : 0.6, lastKind = null, streak = 0, taught = !firstEver, picked = !firstEver, kbd = false, kHigh = false, rushT = 0, rushed = false;
        let crises = [], projs = [], lifafas = [], parts = [], floats = [], pops = {}, msg = null;
        let lifT = KV.rand(1.5, 3), coolT = 0, drag = null, kAng = 0, kPow = 0, kDir = 1, charging = false, sel = 0;
        let darkOn = false, darkT = P.dark ? C.dark.firstAt : Infinity, darkK = 0;
        const st = { ok: 0, ignored: 0, throws: 0, bull: 0, lifafas: 0, shagun: 0, dadi: 0, blocked: 0, wrong: 0, grass: 0, picks: 0, high: 0, gold: 0, forShagun: 0, bestStreak: 0, fufaji: false, ghodi: false };
        const belt = [0, 1, 2].map(i => ({ item: P.items[i % P.items.length], t: 0, total: reload, pop: 0, gold: false }));
        const dadis = [];
        if (P.dadi >= 1) dadis.push({ x: DADI_SEAT.x, y: DADI_SEAT.y, hurt: 0, name: 'Dadi' });
        if (P.dadi >= 2) dadis.push({ x: NANI_WALK.x0, y: NANI_WALK.y, hurt: 0, dir: 1, name: 'Nani' });
        const waiters = Array.from({ length: P.waiters }, (_, i) => ({ y: C.waiter.lanes[i % C.waiter.lanes.length], x: (i * 137 + 40) % W, dir: i % 2 ? -1 : 1, hit: 0 }));
        const baraat = P.baraat ? { x: 90, dir: 1, hit: 0 } : null;
        const horseHome = P.kinds.includes('ghodi');

        // 0..1 through the wedding; in endless it is how far up the ramp the night has climbed
        const progress = () => endless ? Math.min(1, resolved / C.endless.ramp) : resolved / P.n;
        const over = () => endless ? Math.max(0, resolved - C.endless.ramp) : 0;
        const lerp = (a, b, k) => a + (b - a) * k;
        const pace = () => P.pace * (rushed ? C.rush.faster : 1) * (1 + over() * C.endless.faster);
        const windNow = () => P.wind ? P.wind * C.wind.accel * (Math.sin(time * TAU / C.wind.period) + C.wind.gust * Math.sin(time * TAU / (C.wind.period * 0.37) + 1)) : 0;
        const say = (s, good) => { msg = { s, good, t: 0 }; };
        const float = (s, x, y, c) => floats.push({ s, x, y, t: 0, c: c || CREAM });
        function burst(x, y, cols, n, sp) {
          if (calm) n = Math.ceil(n / 3);
          for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = KV.rand(0.3, 1) * (sp || 90); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 30, t: 0, life: KV.rand(0.35, 0.8), c: KV.pick(cols), r: KV.rand(1.5, 3.4) }); }
        }
        const shake = k => { if (!calm) shakeT = Math.max(shakeT, k || 0.3); flashT = 0.25; };

        // ---------- belt: three fixes, always carrying what the most urgent crises need. The player picks which one to throw. ----------
        const urgent = () => crises.slice().sort((a, b) => a.t - b.t);
        const aiming = () => !!drag || charging;
        function wanted(skip) { for (const c of urgent()) if (!belt.some(s => s !== skip && s.item === c.item)) return c.item; return null; }
        function pickItem(slot) {
          const w = wanted(slot); if (w) return w;
          const pool = P.items.filter(it => !belt.some(s => s !== slot && s.item === it));
          return KV.pick(pool.length ? pool : P.items);
        }
        function restock() {
          const it = wanted(null); if (!it) return;
          const need = crises.map(c => c.item);
          let s = belt.find(b => b.t > 0 && !need.includes(b.item)); if (s) { s.item = it; return; }
          s = belt.find((b, i) => !need.includes(b.item) && !(aiming() && i === sel));
          if (s) { s.item = it; s.t = s.total = reload * F.swap; }
        }
        function select(i) { if (i < 0 || i > 2 || ended) return; if (i !== sel) st.picks++; sel = i; belt[i].pop = 0.18; KV.sfx('tap'); }

        // ---------- aiming and flight ----------
        function aim() {
          if (drag) {
            const vx = drag.sx - drag.x, vy = drag.sy - drag.y, len = Math.hypot(vx, vy);
            if (len < F.minPull) return null;
            return { high: drag.high, ang: KV.clamp(Math.atan2(vx, -vy), -maxAng, maxAng), power: KV.clamp((len - F.minPull) / (F.maxPull - F.minPull), 0, 1) };
          }
          if (charging) return { ang: kAng, power: kPow, high: kHigh };
          if (kbd) return { ang: kAng, power: F.keyIdle, idle: true, high: kHigh };
          return null;
        }
        function path(a) {
          const range = F.minRange + a.power * (F.maxRange - F.minRange);
          return { sx: SLING.x, sy: SLING.y, lx: SLING.x + Math.sin(a.ang) * range, ly: SLING.y - Math.cos(a.ang) * range, T: (F.timeBase + range / F.speed) * (a.high ? F.high.time : 1), ax: windNow(), range, high: !!a.high };
        }
        function posAt(p, u) { const tt = u * p.T; return { x: p.sx + (p.lx - p.sx) * u + 0.5 * p.ax * tt * tt, y: p.sy + (p.ly - p.sy) * u, z: 4 * (p.high ? F.high.lift : F.lift) * p.range * u * (1 - u) }; }
        const blockers = () => {
          const out = [];
          if (baraat) for (let i = 0; i < C.baraat.people; i++) out.push({ x: baraat.x + (i - (C.baraat.people - 1) / 2) * C.baraat.gap, y: C.baraat.y, r: C.baraat.radius, o: baraat });
          for (const w of waiters) out.push({ x: w.x, y: w.y, r: C.waiter.radius, o: w });
          return out;
        };
        const crisisNear = (x, y, pad) => { let best = null, bd = 1e9; for (const c of crises) { const d = Math.hypot(c.x - x, c.y - y) - c.r; if (d < pad && d < bd) { bd = d; best = c; } } return best; };
        function fling(a) {
          const s = belt[sel];
          if (ended || briefT > 0) return;
          if (s.t > 0 || coolT > 0) { KV.sfx('tick'); belt[sel].pop = 0.18; if (s.t > 0) float('Grab one that is ready', slotX(sel), BELT_Y - 40, '#ffcf8a'); return; }
          const p = path(a); p.item = s.item; p.t = 0; p.spin = KV.rand(-6, 6); p.got = []; p.gold = s.gold;
          projs.push(p); st.throws++; if (p.high) st.high++; coolT = F.cooldown;
          s.t = s.total = reload; s.item = pickItem(s); s.gold = !firstEver && !belt.some(b => b.gold) && Math.random() < C.gold.chance;
          KV.sfx('tap');
        }

        // ---------- crises ----------
        function deal() {
          let free = P.kinds.filter(k => !crises.some(c => c.k === k || (KINDS[k].at && c.def.at === KINDS[k].at)));
          if (free.length > 1) free = free.filter(k => k !== lastKind);
          if (!free.length) return false;
          const k = firstEver && dealt < 2 ? ['paneer', 'fufaji'][dealt] : free[Math.floor(P.rng() * free.length)], def = KINDS[k], sp = def.at ? SPOTS[def.at] : null;
          const kk = endless ? progress() : dealt / Math.max(1, P.n - 1);
          const total = (firstEver && dealt < 2 ? C.timer.first : lerp(C.timer.start, C.timer.min, kk) / pace()) * (has('walkie') ? U.walkie.timer : 1);
          const c = { k, def, item: def.item, x: sp ? sp.x : 0, y: sp ? sp.y : 0, r: sp ? sp.r : def.r, t: total, total, born: time, tick: 0, dir: 1, ph: P.rng() * TAU };
          if (def.move === 'horse') { c.x = GATE.x + 26; c.y = GATE.y; }
          if (def.move === 'tauji') { c.x0 = P.rng() < 0.5 ? 40 : 320; c.y0 = 446; c.x = c.x0; c.y = c.y0; }
          moveCrisis(c, 0);
          crises.push(c); dealt++; lastKind = k; KV.sfx('tick'); burst(c.x, c.y - 10, [ITEMS[c.item].col, CREAM], 6, 60);
          return true;
        }
        function moveCrisis(c, dt) {
          const m = c.def.move; if (!m) return;
          if (m === 'horse') { c.x += c.dir * C.movers.horse * Math.min(1.5, pace()) * dt; if (c.x > 312) c.dir = -1; if (c.x < 48) c.dir = 1; c.y = GATE.y + Math.sin(time * 2 + c.ph) * 5; }
          else if (m === 'kid') { c.ph += C.movers.kid * dt; c.x = FOUNTAIN.x + Math.cos(c.ph) * C.movers.kidRadius; c.y = FOUNTAIN.y + Math.sin(c.ph) * C.movers.kidRadius * 0.62; }
          else { const u = 1 - c.t / c.total; c.x = lerp(c.x0, SPOTS.stage.x, u); c.y = lerp(c.y0, SPOTS.stage.y + 30, u); }
        }
        function gone(c) { crises = crises.filter(x => x !== c); resolved++; }
        function fix(c, dist, gold) {
          const left = KV.clamp(c.t / c.total, 0, 1); let gain = Math.round(lerp(C.gain.min, C.gain.max, left));
          const bull = dist <= F.bull; if (bull) st.bull++;
          streak++; st.bestStreak = Math.max(st.bestStreak, streak); st.ok++;
          if (streak >= C.streak.from) gain += C.streak.izzat;
          if (gold) { gain *= C.gold.times; st.gold++; float('Shubh! Double izzat', c.x, c.y - (bull ? 66 : 48), HALDI); }
          izzat = KV.clamp(izzat + gain, 0, C.izzat);
          if (c.k === 'fufaji') st.fufaji = true; if (c.k === 'ghodi') st.ghodi = true;
          KV.sfx('good'); say(c.def.ok, true); if (taught) picked = true; taught = true;
          burst(c.x, c.y, [ITEMS[c.item].col, HALDI, CREAM, LEAF], bull ? 26 : 16, bull ? 150 : 110);
          float('+' + gain + ' izzat' + (streak >= C.streak.from ? '  \u00d7' + streak : ''), c.x, c.y - 30, '#7fe3b0');
          if (bull) float('Bullseye!', c.x, c.y - 48, HALDI);
          pops[c.def.at || c.k] = 0.35; gone(c);
        }
        function expire(c) {
          const loss = Math.round(lerp(C.expire.start, C.expire.end, progress()) * P.harsh * (1 + over() * C.endless.harsher) * (has('skin') ? U.skin.expire : 1));
          st.ignored++; streak = 0; if (taught) picked = true; taught = true; izzat = KV.clamp(izzat - loss, 0, C.izzat);
          KV.sfx('bad'); say(c.def.bad, false); shake(0.35);
          float('\u2212' + loss + ' izzat', c.x, c.y - 30, '#ff8f7a'); burst(c.x, c.y, ['#ff5a48', '#5c7480'], 12, 80); gone(c);
        }
        // A fix that helps nobody: the streak ends and the relatives notice.
        function waste() {
          streak = 0; if (!taught) return;
          izzat = KV.clamp(izzat - C.waste, 0, C.izzat);
        }
        function land(p) {
          const q = posAt(p, 1), col = ITEMS[p.item].col;
          const d = dadis.find(o => Math.hypot(o.x - q.x, o.y - q.y) <= C.dadi.radius);
          if (d) {
            const loss = Math.round(C.dadi.izzat * (has('skin') ? U.skin.expire : 1));
            d.hurt = 1.2; st.dadi++; streak = 0; izzat = KV.clamp(izzat - loss, 0, C.izzat);
            KV.sfx('bad'); shake(0.45); say(d.name + ' ko laga! She will bring this up at every wedding.', false);
            float('\u2212' + loss + ' izzat', d.x, d.y - 34, '#ff8f7a'); burst(q.x, q.y, [col, '#ff5a48'], 12, 90); return;
          }
          let c = null, cd = 1e9;
          const reach = splash + (p.gold ? C.gold.splash : 0);
          for (const x of crises) { const dist = Math.hypot(x.x - q.x, x.y - q.y); if (dist <= x.r + reach && (x.item === p.item ? dist - 1000 : dist) < cd) { cd = x.item === p.item ? dist - 1000 : dist; c = x; } }
          if (c && c.item === p.item) { fix(c, Math.hypot(c.x - q.x, c.y - q.y), p.gold); return; }
          KV.sfx('tick'); burst(q.x, q.y, [col, '#2c7a57'], 7, 60);
          if (c) { st.wrong++; waste(); float('Galat saaman!', c.x, c.y - 30, '#ff8f7a'); return; }
          if (p.got.length) { st.forShagun++; return; }   // it was thrown at a lifafa and hit one
          st.grass++; waste();
          if (q.x > 4 && q.x < W - 4 && q.y > 4) float(KV.pick(MISS) + (taught ? '  \u2212' + C.waste : ''), q.x, q.y - 14, 'rgba(255,241,207,.8)');
        }
        function hitLifafa(l, p) {
          lifafas = lifafas.filter(x => x !== l); p.got.push(l);
          if (l.kind === 'bill') {
            shagun = Math.max(0, shagun - C.shagun.bill); izzat = KV.clamp(izzat - C.shagun.billIzzat, 0, C.izzat);
            KV.sfx('bad'); shake(0.25); float('\u2212' + KV.inr(C.shagun.bill) + ' tent-wala\u2019s bill', l.x, l.y - 16, '#ff8f7a'); burst(l.x, l.y, ['#e9edf0', '#5c7480'], 10, 90);
          } else if (l.kind === 'bless') {
            izzat = KV.clamp(izzat + C.shagun.blessIzzat, 0, C.izzat); KV.sfx('good'); float('+' + C.shagun.blessIzzat + ' izzat \u00b7 aashirwad', l.x, l.y - 16, HALDI); burst(l.x, l.y, [HALDI, CREAM], 14, 110);
          } else {
            shagun += l.amt; st.shagun += l.amt; st.lifafas++; KV.sfx('coin');
            float('+' + KV.inr(l.amt) + ' ' + KV.pick(GIVERS), l.x, l.y - 16, HALDI); burst(l.x, l.y, [HALDI, RANI, CREAM], 14, 120);
          }
        }
        function spawnLifafa() {
          const roll = Math.random(), kind = roll < P.bills ? 'bill' : roll < P.bills + C.shagun.blessChance ? 'bless' : 'cash', dir = Math.random() < 0.5 ? 1 : -1;
          lifafas.push({ kind, dir, x: dir > 0 ? -20 : W + 20, y: KV.rand(214, 440), ph: Math.random() * TAU, r: kind === 'bill' ? C.shagun.radius : lifR,
            v: KV.rand(C.shagun.speed[0], C.shagun.speed[1]) * (has('diary') ? U.diary.slow : 1),
            amt: kind === 'cash' ? Math.round(weighted(C.shagun.amounts) * (has('diary') ? U.diary.amount : 1)) : 0 });
        }

        function finish() {
          if (ended) return; ended = true; quiet();
          const done = izzat > 0, level = ctx.mode === 'level' ? ctx.level : -1, fresh = [];
          const badge = id => { if (!S.ach.includes(id)) { S.ach.push(id); fresh.push(BADGES[id][0]); } };
          const score = endless ? st.ok * C.endless.perFix + Math.round(st.shagun / 1000) * C.endless.per1000
            : done ? Math.round(izzat * C.score.izzat + C.score.aim * st.ok / Math.max(1, st.ok + st.grass + st.wrong + st.blocked + st.dadi) + Math.min(C.score.shagunCap, shagun / C.score.rupeesPerPoint) + st.bull * C.score.bull) : Math.round(resolved * C.score.perCrisisOnWalkout);
          const stars = P.stars && done ? P.stars.filter(t => score >= t).length : 0;
          let fee = Math.round(score * C.meta.feePerPoint / 100) * 100, newStars = 0, sub, note, nextLabel, title, blurb;
          S.played = true;
          if (level >= 0) {
            newStars = Math.max(0, stars - S.stars[level]); fee += newStars * C.meta.starBonus;
            S.stars[level] = Math.max(S.stars[level], stars); S.best[level] = Math.max(S.best[level], score);
            if (stars) S.unlocked = Math.max(S.unlocked, Math.min(N, level + 2));
            sub = 'Wedding ' + (level + 1) + ' of ' + N + ', ' + P.place; [title, blurb] = TITLES[3 - stars];
            note = !done ? 'Izzat hit zero. The rishtedaar have walked out.'
              : stars === 3 ? 'Three stars. Nothing left to prove at ' + P.place.split(',')[0] + '.'
              : (P.stars[stars] - score) + ' short of ' + (stars + 1) + (stars ? ' stars' : ' star') + '. ' + (stars ? '' : 'One star needs ' + P.stars[0].toLocaleString('en-IN') + '. ') + (stars < 2 ? 'Two need ' + P.stars[1].toLocaleString('en-IN') + ', three need ' : 'Three need ') + P.stars[2].toLocaleString('en-IN') + '.';
            if (stars) { badge('pehli'); if (!st.ignored && !st.dadi) badge('zero'); if (S.stars.every(Boolean)) badge('season'); }
            if (!stars) { nextLabel = 'Retry wedding ' + (level + 1); pending = ctx; }
            else if (level + 1 < N) { nextLabel = 'Next: ' + LEVELS[level + 1][0] + ', ' + LEVELS[level + 1][1].split(',')[0]; pending = { mode: 'level', level: level + 1, shop: true }; }
            else { nextLabel = 'Endless season'; pending = { mode: 'endless', shop: true }; }
          } else if (endless) {
            S.endless = Math.max(S.endless, score); sub = 'Endless season'; pending = ctx; nextLabel = 'One more night';
            [title, blurb] = TITLES[st.ok >= C.endless.tiers[0] ? 0 : st.ok >= C.endless.tiers[1] ? 1 : st.ok >= C.endless.tiers[2] ? 2 : 3];
            note = 'Handled ' + st.ok + ' crises before the rishtedaar walked out.' + (S.endless > score ? ' Your best night is ' + S.endless.toLocaleString('en-IN') + '.' : '');
            if (st.ok >= C.endless.badge) badge('raat');
          } else {
            const day = dayKey(), prev = S.daily.day === day ? S.daily.best : 0;
            S.daily = { day, best: Math.max(prev, score) }; sub = 'Aaj ki shaadi, ' + P.place; pending = ctx; nextLabel = 'Try today\u2019s again';
            [title, blurb] = TITLES[3 - stars];
            note = !done ? 'Izzat hit zero. The rishtedaar have walked out.' : prev && score <= prev ? 'Today\u2019s best is still ' + prev.toLocaleString('en-IN') + '.' : 'Today\u2019s best. Everyone gets this same wedding today.';
          }
          if (st.bestStreak >= 8) badge('nishana'); if (st.ghodi) badge('ghodi'); if (st.lifafas >= 10) badge('lifafa'); if (done && izzat >= C.izzat) badge('changa'); if (st.fufaji) badge('fufaji');
          S.fees += fee; save();
          const want = nextUp();
          const stats = [[endless ? 'Handled' : 'Izzat', endless ? st.ok : izzat + ' / ' + C.izzat], ['Shagun', KV.inr(shagun) + ' (' + st.lifafas + ')'],
            ['Throws', st.ok + ' of ' + st.throws + ' landed'], ['Bullseyes', st.bull], ['Ignored', st.ignored], ['Streak', st.bestStreak + ' in a row'],
            ['Fees', '+' + KV.inr(fee) + ' earned'], ['Upgrade', want ? (S.fees >= U[want].cost ? UPGRADES[want][0] + ' ready' : KV.inr(U[want].cost - S.fees) + ' to ' + UPGRADES[want][0]) : 'All bought']];
          if (st.dadi) stats.splice(5, 0, ['Dadi hit', st.dadi + (st.dadi === 1 ? ' time' : ' times')]);
          if (fresh.length) stats.push(['Badge', fresh.join(', ')]);
          api.end({ score, display: score.toLocaleString('en-IN'), title, blurb, note, stats, sub, nextLabel, stars: P.stars ? stars : undefined });
        }

        // ---------- input: drag back and release; or arrows to aim and hold Space ----------
        const slotX = i => W / 2 + (i - 1) * 78;
        function down(e) {
          if (ended || (e.button != null && e.button > 0)) return;
          e.preventDefault();
          const p = cv.toLocal(e);
          if (briefT > 0) { briefT = 0; KV.sfx('tap'); return; }
          let carry = false;   // grabbed off the belt: the pull starts from the highest point the finger reaches
          if (p.y >= BELT_Y) { const i = [0, 1, 2].find(k => Math.abs(p.x - slotX(k)) <= 38); if (i == null) return; select(i); carry = true; }
          drag = { id: e.pointerId, sx: p.x, sy: p.y, x: p.x, y: p.y, carry, hold: 0, hx: p.x, hy: p.y, high: false }; kbd = false; charging = false;
          try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* older browsers */ }
        }
        function track(p) {
          drag.x = p.x; drag.y = p.y;
          if (drag.carry) {
            if (p.y <= drag.sy || drag.sy > BELT_Y - 12) { drag.sx = p.x; drag.sy = p.y; }
            else if (Math.hypot(p.x - drag.sx, p.y - drag.sy) >= F.minPull) drag.carry = false;
          }
          // moving the pull on starts the high-lob hold again; small corrections do not
          if (Math.hypot(p.x - drag.hx, p.y - drag.hy) > (drag.high ? F.high.keep : F.high.still)) { drag.hx = p.x; drag.hy = p.y; drag.hold = 0; drag.high = false; }
        }
        function move(e) { if (drag && e.pointerId === drag.id) track(cv.toLocal(e)); }
        function up(e) {
          if (!drag || e.pointerId !== drag.id) return;
          track(cv.toLocal(e));
          const a = aim(); drag = null; if (a) fling(a);
        }
        canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move);
        canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', () => { drag = null; });
        canvas.addEventListener('contextmenu', e => e.preventDefault());
        keys = KV.keys(k => {
          if (ended) return;
          if (briefT > 0) { if (k === ' ' || k === 'enter') { briefT = 0; KV.sfx('tap'); } return; }
          if (k === '1' || k === '2' || k === '3') select(+k - 1);
          else if (k === 'arrowup' || k === 'w') { kbd = true; kHigh = !kHigh; KV.sfx('tap'); }
          else if (k === 'arrowdown' || k === 's') select((sel + 1) % 3);
          else if (k === ' ' && !drag) { kbd = true; charging = true; kPow = 0; kDir = 1; }
        });

        // ---------- drawing the lawn ----------
        const hot = at => crises.find(c => c.def.at === at);
        const pop = key => { const t = pops[key] || 0; return 1 + Math.sin(Math.min(1, t / 0.35) * Math.PI) * 0.14; };
        function at(sp, key, fn) { const c = hot(key), k = pop(key), j = c && !calm ? Math.sin(time * 38) * 1.4 : 0; g.save(); g.translate(sp.x + j, sp.y); g.scale(k, k); fn(c); g.restore(); }
        function drawWorld() {
          g.fillStyle = '#14553f'; g.fillRect(0, 0, W, H);
          g.fillStyle = '#175c45'; for (let y = 0; y < BELT_Y; y += 56) g.fillRect(0, y, W, 28);
          // carpet from the gate to the stage, hedge, string lights
          g.lineCap = 'round'; for (const [c, w] of [['#6e1c36', 20], ['#8e2440', 15]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(GATE.x - 8, GATE.y); g.quadraticCurveTo(150, 286, 180, 232); g.stroke(); }
          g.fillStyle = '#0f4333'; g.fillRect(0, 0, W, 10); g.fillRect(0, 0, 6, BELT_Y); g.fillRect(W - 6, 0, 6, BELT_Y);
          const cols = [HALDI, RANI, CREAM, LEAF];
          for (let i = 0; i < 13; i++) { const x = 12 + i * 28; g.globalAlpha = darkOn ? 0.12 : 0.55 + 0.45 * Math.sin(time * 3 + i * 1.7); dot(g, x, 13 + 5 * Math.abs(Math.sin(i * 1.3)), 2.6, cols[i % 4]); }
          g.globalAlpha = 1;
          // gate
          D.rr(g, 4, GATE.y - 36, 9, 14, 2, HALDI); D.rr(g, 4, GATE.y + 22, 9, 14, 2, HALDI); line(g, [8, GATE.y - 24, 20, GATE.y, 8, GATE.y + 24], RANI, 5);
          if (horseHome && !crises.some(c => c.k === 'ghodi')) drawHorse(g, GATE.x + 26, GATE.y, 1, time, false);
          // stage
          at(SPOTS.stage, 'stage', c => {
            D.rr(g, -62, -34, 124, 58, 6, '#7a4a2a'); D.rr(g, -56, -32, 112, 26, 4, RANI);
            if (c && c.k === 'name') { D.text(g, 'RAHUL weds PRIYANKA', 0, -19, 9, CREAM, 'center', 800); line(g, [-50, -19, 50, -19], '#ff5a48', 1.5); }
            else { D.text(g, 'SHUBH VIVAH', 0, -19, 10, CREAM, 'center', 800); }
            D.rr(g, -60, -4, 12, 22, 2, '#1b2a30'); D.rr(g, 48, -4, 12, 22, 2, '#1b2a30'); dot(g, -54, 4, 3.5, '#5c7480'); dot(g, 54, 4, 3.5, '#5c7480');
            line(g, [0, 16, 0, 2], '#cfd8dc', 2); dot(g, 0, 0, 4, c && c.k === 'mic' ? '#5c7480' : '#cfd8dc');
            if (c && c.k === 'mic') { line(g, [-7, -7, 7, 7], '#ff5a48', 2.4); line(g, [7, -7, -7, 7], '#ff5a48', 2.4); }
            D.person(g, -24, 8, HALDI); D.person(g, 24, 8, '#c0392b');
          });
          // DJ
          at(SPOTS.dj, 'dj', c => {
            const b = c ? 0 : Math.sin(time * 9) * 1.5;
            D.rr(g, -22, -22, 13, 26, 2, '#1b2a30'); D.rr(g, 9, -22, 13, 26, 2, '#1b2a30');
            dot(g, -15.5, -14, 4 + b * 0.4, c ? '#3a4a52' : '#7d95a1'); dot(g, 15.5, -14, 4 + b * 0.4, c ? '#3a4a52' : '#7d95a1'); dot(g, -15.5, -3, 3, c ? '#3a4a52' : '#7d95a1'); dot(g, 15.5, -3, 3, c ? '#3a4a52' : '#7d95a1');
            D.person(g, 0, -6, '#5aa9e6'); D.rr(g, -18, 6, 36, 12, 3, '#2a1c3a'); dot(g, -8, 12, 4, '#111'); dot(g, 8, 12, 4, '#111'); dot(g, -8, 12, 1.2, RANI); dot(g, 8, 12, 1.2, RANI);
            if (!c && !darkOn) { g.globalAlpha = 0.5; line(g, [-28, -16 - b, -32, -20 - b], HALDI, 2); line(g, [28, -16 + b, 32, -20 + b], HALDI, 2); g.globalAlpha = 1; }
          });
          // generator
          at(SPOTS.gen, 'gen', c => {
            const v = c || calm ? 0 : Math.sin(time * 30) * 0.7;
            D.rr(g, -20 + v, -13, 40, 28, 4, INK); D.rr(g, -18 + v, -11, 36, 24, 3, c ? '#4c5a3a' : '#6f8f3c'); D.rr(g, -14 + v, -6, 16, 10, 2, '#1b2a30');
            for (let i = 0; i < 3; i++) g.fillRect(6 + v, -6 + i * 4, 9, 2);
            D.rr(g, 10 + v, -20, 5, 9, 1, '#5c7480'); dot(g, -12 + v, 16, 3, '#111'); dot(g, 12 + v, 16, 3, '#111');
            const n = c ? 4 : 2; for (let i = 0; i < n; i++) { const k = (time * (c ? 0.5 : 0.9) + i / n) % 1; g.globalAlpha = (1 - k) * (c ? 0.75 : 0.35); dot(g, 13 + Math.sin(k * 6 + i) * 4, -22 - k * 22, 3 + k * (c ? 7 : 4), c ? '#20282c' : '#cfd8dc'); }
            g.globalAlpha = 1;
          });
          // sofa: Bua and Mausi
          at(SPOTS.sofa, 'sofa', c => {
            D.rr(g, -24, -12, 48, 26, 7, '#8e2440'); D.rr(g, -20, -4, 40, 16, 4, '#c0392b');
            D.person(g, c ? -13 : -9, 2, '#9b59b6'); D.person(g, c ? 13 : 9, 2, '#16a085');
            if (c) { line(g, [-3, -22, 2, -14, -2, -10, 3, -2], HALDI, 2.4); }
          });
          // mandap
          at(SPOTS.mandap, 'mandap', c => {
            D.rr(g, -27, -27, 54, 54, 5, '#c98f1a'); D.rr(g, -23, -23, 46, 46, 3, c ? '#5d7fa3' : '#f7d774');
            g.strokeStyle = RANI; g.lineWidth = 2.5; g.strokeRect(-17, -17, 34, 34);
            for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) dot(g, a * 23, b * 23, 5, CREAM);
            D.rr(g, -7, -4, 14, 9, 2, '#7a4a2a');
            if (!c) { const f = 1 + Math.sin(time * 13) * 0.18; poly(g, [-5, -3, 0, -3 - 12 * f, 5, -3], '#ff8f3a'); poly(g, [-2.5, -3, 0, -3 - 7 * f, 2.5, -3], HALDI); }
            D.person(g, -12, 12, CREAM); D.person(g, 12, 12, '#c0392b');
            if (c) {
              for (let i = 0; i < 9; i++) { const k = (time * 1.6 + i * 0.37) % 1, x = -24 + (i * 31 % 48); line(g, [x, -34 + k * 50, x - 2, -28 + k * 50], '#a9d3ff', 1.6); }
              oval(g, -8, -40, 16, 8, '#44586a'); oval(g, 8, -42, 14, 9, '#55697b'); oval(g, 0, -36, 18, 7, '#3a4c5c');
            }
          });
          // buffet
          at(SPOTS.buffet, 'buffet', c => {
            D.rr(g, -15, -38, 30, 76, 5, INK); D.rr(g, -13, -36, 26, 72, 4, CREAM);
            for (let i = 0; i < 3; i++) { const y = -22 + i * 22, empty = c && i === 1; oval(g, 0, y, 10, 8, '#b9c4c8'); oval(g, 0, y, 7.5, 5.5, empty ? '#5c6a70' : [LEAF, '#e67e22', HALDI][i]); if (empty) D.text(g, '0', 0, y + 0.5, 9, CREAM, 'center', 800); }
            D.person(g, 24, -14, '#fff'); D.person(g, -28, 6, '#5aa9e6'); if (c) { D.person(g, -30, 26, RANI); D.person(g, -44, 14, HALDI); }
          });
          // tables
          at(SPOTS.t1, 't1', c => {
            dot(g, 0, 0, 19, INK); dot(g, 0, 0, 17, CREAM); dot(g, 0, 0, 5, RANI);
            D.person(g, -20, -12, '#16a085'); D.person(g, 0, 24, '#5aa9e6');
            D.person(g, 20, -12, c ? '#a01f1f' : HALDI, null, c ? '#e2674a' : undefined);
            if (c) for (let i = 0; i < 2; i++) { const k = (time * 1.2 + i * 0.5) % 1; g.globalAlpha = 1 - k; line(g, [17 + i * 6, -30 - k * 10, 19 + i * 6, -35 - k * 10], CREAM, 2); g.globalAlpha = 1; }
          });
          at(SPOTS.t2, 't2', c => {
            dot(g, 0, 0, 19, INK); dot(g, 0, 0, 17, CREAM); dot(g, 0, 0, 5, LEAF);
            D.person(g, -20, -10, RANI); D.person(g, 20, -10, '#9b59b6');
            if (c) { D.person(g, -24, 16, '#e67e22'); D.person(g, 0, 26, '#5aa9e6'); D.person(g, 24, 16, HALDI); D.person(g, 0, -26, '#16a085'); }
          });
          if (P.kinds.includes('chintu')) {
            const k = pop('chintu'); g.save(); g.translate(FOUNTAIN.x, FOUNTAIN.y); g.scale(k, k);
            dot(g, 0, 4, 15, INK); dot(g, 0, 4, 13, CREAM); dot(g, 0, 4, 11, '#5a3418'); dot(g, 0, 0, 8, '#7a4a2a'); dot(g, 0, -4, 4.5, '#9a6238'); dot(g, -1.5, -5.5, 1.5, CREAM); g.restore();
          }
          for (const d of dadis) { drawDadi(g, d.x, d.y, time, d.hurt > 0); if (!darkOn) D.text(g, d.name, d.x, d.y + 22, 9.5, 'rgba(255,241,207,.85)', 'center', 800); }
          // people on the move
          for (const c of crises) {
            if (c.def.move === 'horse') drawHorse(g, c.x, c.y, c.dir, time, true);
            else if (c.def.move === 'kid') D.person(g, c.x, c.y + Math.abs(Math.sin(time * 14)) * -3, '#5aa9e6');
            else if (c.def.move === 'tauji') { D.person(g, c.x, c.y, '#f3ead9'); D.rr(g, c.x + 8, c.y - 4, 8, 10, 1, CREAM, INK); }
          }
          if (baraat) for (let i = 0; i < C.baraat.people; i++) {
            const x = baraat.x + (i - (C.baraat.people - 1) / 2) * C.baraat.gap, y = C.baraat.y + (calm ? 0 : Math.abs(Math.sin(time * 9 + i * 1.1)) * -5);
            line(g, [x - 6, y - 2, x - 11, y - 14], '#c98a5a', 2.4); line(g, [x + 6, y - 2, x + 11, y - 14], '#c98a5a', 2.4);
            D.person(g, x, y, [RANI, HALDI, '#5aa9e6', '#e67e22', '#9b59b6'][i % 5]);
            if (i === 2) { dot(g, x, y + 4, 7, '#7a4a2a'); dot(g, x, y + 4, 5, CREAM); }
          }
          for (const w of waiters) {
            D.person(g, w.x, w.y, '#f7f7f7'); D.rr(g, w.x - 5, w.y - 2, 10, 4, 1, '#111');
            oval(g, w.x + w.dir * 11, w.y - 10, 9, 5, w.hit > 0 ? HALDI : '#cfd8dc'); oval(g, w.x + w.dir * 11, w.y - 10, 6, 3, '#e67e22');
          }
        }
        function drawBubbles() {
          const selItem = belt[sel].item;
          for (const c of crises) {
            const it = ITEMS[c.item], left = KV.clamp(c.t / c.total, 0, 1), hotNow = c.t <= C.hotSeconds, mine = c.item === selItem;
            const bob = calm ? 0 : Math.sin(time * 5 + c.ph) * 2, by = Math.max(26, c.y - c.r - 20) + bob, born = Math.min(1, (time - c.born) / 0.25);
            // where to land: a ring on the grass in the colour of the fix
            g.save(); g.globalAlpha = mine ? 0.95 : 0.5; g.strokeStyle = it.col; g.lineWidth = mine ? 3 : 2; g.setLineDash([7, 6]); g.lineDashOffset = -time * 14;
            g.beginPath(); g.arc(c.x, c.y, c.r + splash, 0, TAU); g.stroke(); g.restore();
            g.save(); g.translate(c.x, by); const s = (0.4 + 0.6 * born) * (hotNow && !calm ? 1 + Math.sin(time * 16) * 0.07 : 1); g.scale(s, s);
            poly(g, [-5, 13, 5, 13, 0, 21], INK); dot(g, 0, 0, 18, INK); dot(g, 0, 0, 15.5, hotNow ? '#ffd9d2' : CREAM);
            g.strokeStyle = hotNow ? '#ff3b30' : it.col; g.lineWidth = 4; g.lineCap = 'butt'; g.beginPath(); g.arc(0, 0, 15.5, -Math.PI / 2, -Math.PI / 2 + TAU * left); g.stroke();
            drawItem(g, c.item, 0, 0, 0.95); g.restore();
          }
        }
        function drawLifafa(l) {
          const y = l.y + Math.sin(time * 3 + l.ph) * 6, k = l.r / 14;
          g.save(); g.translate(l.x, y); g.rotate(Math.sin(time * 4 + l.ph) * 0.18); g.scale(k, k);
          if (l.kind === 'bill') {
            D.rr(g, -10, -13, 20, 26, 2, INK); D.rr(g, -9, -12, 18, 24, 1, '#e9edf0'); g.fillStyle = '#5c7480'; for (let i = 0; i < 4; i++) g.fillRect(-6, -8 + i * 5, 12, 1.6);
            line(g, [-6, -6, 6, 6], '#ff3b30', 2); line(g, [6, -6, -6, 6], '#ff3b30', 2);
          } else if (l.kind === 'bless') { dot(g, 0, 0, 12, INK); dot(g, 0, 0, 10.5, HALDI); dot(g, 0, 0, 5, CREAM); }
          else {
            D.rr(g, -14, -10, 28, 20, 3, INK); D.rr(g, -13, -9, 26, 18, 2, RANI); line(g, [-13, -9, 0, 2, 13, -9], HALDI, 1.8); dot(g, 0, 3, 3.2, HALDI);
            line(g, [-18 * l.dir, -4, -24 * l.dir, -4], 'rgba(255,241,207,.5)', 1.5); line(g, [-18 * l.dir, 3, -27 * l.dir, 3], 'rgba(255,241,207,.5)', 1.5);
          }
          g.restore();
        }
        function drawAim(a) {
          const p = path(a), n = F.previewDots, bl = blockers(), s = belt[sel], ready = s.t <= 0, col = ITEMS[s.item].col;
          g.save(); g.globalAlpha = a.idle ? 0.45 : ready ? 1 : 0.4;
          for (let i = 1; i <= n; i++) {
            const u = i / n; if (u > previewFrac + 0.001) break;
            const q = posAt(p, u), blocked = !p.high && bl.some(b => Math.hypot(b.x - q.x, b.y - q.y) <= b.r + 3);
            dot(g, q.x, q.y - q.z, 4.4 - u * 1.6, INK); dot(g, q.x, q.y - q.z, 3.2 - u * 1.4, blocked ? '#ff5a48' : p.high ? HALDI : CREAM);
          }
          if (previewFrac >= 1) { const q = posAt(p, 1); g.strokeStyle = col; g.lineWidth = 2.5; g.beginPath(); g.arc(q.x, q.y, 9 + Math.sin(time * 8) * 1.5, 0, TAU); g.stroke(); line(g, [q.x - 4, q.y, q.x + 4, q.y], col, 2); line(g, [q.x, q.y - 4, q.x, q.y + 4], col, 2); }
          g.restore();
          return a;
        }
        function glow(x, y, r) { g.save(); g.globalAlpha *= 0.5 + (calm ? 0 : 0.2 * Math.sin(time * 7)); dot(g, x, y, r, HALDI); g.globalAlpha = 1; for (let i = 0; i < 6; i++) { const a = time * 1.5 + i * TAU / 6; dot(g, x + Math.cos(a) * r, y + Math.sin(a) * r, 1.8, CREAM); } g.restore(); }
        function drawPlanner(a) {
          const s = belt[sel], ready = s.t <= 0 && coolT <= 0, pull = a && !a.idle ? 8 + a.power * 26 : 0, ang = a ? a.ang : 0;
          const px = SLING.x - Math.sin(ang) * pull, py = SLING.y + Math.cos(ang) * pull;
          // slingshot fork
          line(g, [SLING.x, SLING.y + 20, SLING.x, SLING.y + 6, SLING.x - 12, SLING.y - 6], '#7a4a2a', 5); line(g, [SLING.x, SLING.y + 6, SLING.x + 12, SLING.y - 6], '#7a4a2a', 5);
          line(g, [SLING.x - 12, SLING.y - 6, px, py], '#2a1c12', 2.4); line(g, [SLING.x + 12, SLING.y - 6, px, py], '#2a1c12', 2.4);
          if (drag && !drag.high && drag.hold > 0.12) { g.strokeStyle = HALDI; g.lineWidth = 3; g.beginPath(); g.arc(px, py, 19, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, drag.hold / F.high.hold)); g.stroke(); }
          if (a && a.high) { g.strokeStyle = HALDI; g.lineWidth = 3; g.beginPath(); g.arc(px, py, 19 + (calm ? 0 : Math.sin(time * 14) * 1.5), 0, TAU); g.stroke(); poly(g, [px - 6, py - 23, px + 6, py - 23, px, py - 32], HALDI); }
          if (s.gold && s.t <= 0) glow(px, py, 17);
          if (ready) drawItem(g, s.item, px, py, 1.05);
          else { g.globalAlpha = 0.35; drawItem(g, s.item, px, py, 0.9); g.globalAlpha = 1; }
          // planner: headset, clipboard
          const x = PLANNER.x, y = PLANNER.y + 6;
          oval(g, x, y + 16, 15, 5, 'rgba(0,0,0,.3)'); D.rr(g, x - 12, y - 4, 24, 22, 8, '#06222a'); D.rr(g, x - 11, y - 3, 22, 20, 7, '#2e86c1');
          dot(g, x, y - 12, 9, '#c98a5a'); g.fillStyle = '#1d1410'; g.beginPath(); g.arc(x, y - 14, 9, Math.PI, 0); g.fill();
          g.strokeStyle = HALDI; g.lineWidth = 2; g.beginPath(); g.arc(x, y - 13, 10.5, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); dot(g, x - 10, y - 11, 3, HALDI);
          line(g, [x - 10, y + 2, SLING.x - 3, SLING.y + 16], '#c98a5a', 4); line(g, [x + 10, y + 2, px + 2, py + 6], '#c98a5a', 4);
          if (charging) { D.rr(g, x + 22, y - 22, 8, 40, 3, INK); const h = 36 * kPow; D.rr(g, x + 24, y + 16 - h, 4, h, 2, kPow > 0.85 ? '#ff5a48' : HALDI); }
        }
        function drawBelt() {
          D.rr(g, 0, BELT_Y, W, H - BELT_Y, 0, '#0a2e38'); g.fillStyle = '#103f4c'; for (let x = -20 + (time * 20 % 20); x < W; x += 20) g.fillRect(x, BELT_Y, 10, 3);
          for (let i = 0; i < 3; i++) {
            const s = belt[i], x = slotX(i), on = i === sel, need = crises.some(c => c.item === s.item), k = 1 + Math.sin(Math.min(1, s.pop / 0.18) * Math.PI) * 0.12;
            g.save(); g.translate(x, BELT_Y + 27 - (on ? 3 : 0)); g.scale(k, k);
            D.rr(g, -34, -21, 68, 42, 9, on ? HALDI : INK); D.rr(g, -31, -18, 62, 36, 7, on ? CREAM : '#12414e');
            if (need) { D.rr(g, -31, 13, 62, 5, 2, ITEMS[s.item].col); }
            if (s.gold && s.t <= 0) glow(0, -2, 15);
            g.globalAlpha = s.t > 0 ? 0.3 : 1; drawItem(g, s.item, 0, -2, 1.25); g.globalAlpha = 1;
            if (s.t > 0) { g.strokeStyle = on ? INK : CREAM; g.lineWidth = 3.5; g.beginPath(); g.arc(0, -2, 13, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - s.t / s.total)); g.stroke(); }
            if (!coarse) D.text(g, String(i + 1), -25, -11, 10, on ? INK : 'rgba(255,241,207,.55)', 'center', 800);
            g.restore();
          }
          if (P.wind) { // flag: which way and how hard the wind pushes right now
            const w = windNow() / (C.wind.accel * Math.max(1, P.wind)), x = 30, y = BELT_Y + 28;
            line(g, [x, y - 16, x, y + 16], CREAM, 2.5); const len = 22 * w, fl = Math.sin(time * 10) * 3;
            poly(g, [x, y - 16, x + len, y - 10 + fl, x, y - 3], Math.abs(w) > 0.6 ? '#ff5a48' : HALDI);
          }
          if (streak >= C.streak.from) D.text(g, '\u00d7' + streak, W - 26, BELT_Y + 28, 17, HALDI, 'center', 800);
        }
        function drawMsg() {
          if (!msg || msg.t > 4.5) return;
          g.save(); g.globalAlpha = Math.min(1, msg.t / 0.15, (4.5 - msg.t) / 0.5);
          D.rr(g, 6, 520, W - 12, 22, 7, INK); D.rr(g, 6, 520, 6, 22, 3, msg.good ? LEAF : RANI);
          let size = 12.5; g.font = '700 ' + size + 'px "Baloo 2", system-ui, sans-serif';
          const w = g.measureText(msg.s).width; if (w > W - 34) size = Math.max(9, size * (W - 34) / w);
          g.beginPath(); g.rect(16, 520, W - 26, 22); g.clip(); D.text(g, msg.s, 19, 531.5, size, CREAM, 'left', 700); g.restore();
        }
        function drawBrief() {
          const k = Math.min(1, (C.briefSeconds - briefT) / 0.2, briefT / 0.2);
          g.save(); g.globalAlpha = Math.max(0, k); g.fillStyle = 'rgba(6,34,42,.72)'; g.fillRect(0, 0, W, H);
          D.rr(g, 22, 176, W - 44, 196, 14, INK); D.rr(g, 26, 180, W - 52, 188, 11, CREAM);
          D.text(g, P.place.toUpperCase(), W / 2, 202, 11, '#a3195a', 'center', 800);
          g.font = '400 25px "Rozha One", Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = INK; g.fillText(P.name.replace(/^Wedding \d+: /, ''), W / 2, 230, W - 70);
          // wrap the brief over up to three lines
          g.font = '700 14px "Baloo 2", system-ui, sans-serif'; const words = P.brief.split(' '), lines = ['']; for (const w of words) { const t = lines[lines.length - 1] + (lines[lines.length - 1] ? ' ' : '') + w; if (g.measureText(t).width > W - 84 && lines[lines.length - 1]) lines.push(w); else lines[lines.length - 1] = t; }
          lines.slice(0, 3).forEach((s, i) => D.text(g, s, W / 2, 262 + i * 18, 14, INK, 'center', 700));
          P.items.forEach((it, i) => drawItem(g, it, W / 2 + (i - (P.items.length - 1) / 2) * 34, 324, 1.15));
          if (P.stars) D.text(g, P.stars.map((t, i) => (i + 1) + '\u2605 ' + t).join('    '), W / 2, 352, 12, '#5c4a1e', 'center', 800);
          D.text(g, coarse ? 'Tap to begin' : 'Tap or press Space to begin', W / 2, 392, 13, CREAM, 'center', 800);
          g.restore();
        }
        function drawTeach() {
          const c = crises[0]; if (!c || drag || charging) return;
          const slot = belt.findIndex(b => b.item === c.item && b.t <= 0);
          if (slot >= 0 && slot !== sel) {   // wrong fix in the sling: show the finger taking the right one off the belt
            const k = (time % 1.8) / 1.8, u = KV.clamp((k - 0.2) / 0.5, 0, 1), x = lerp(slotX(slot), SLING.x, u), y = lerp(BELT_Y + 30, SLING.y - 40, u);
            line(g, [slotX(slot), BELT_Y + 20, SLING.x, SLING.y - 40], 'rgba(255,241,207,.5)', 2.5); drawItem(g, c.item, x, y - 22, 1.3);
            dot(g, x, y, 13, 'rgba(255,241,207,.35)'); dot(g, x, y, 8, CREAM); g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 8, 0, TAU); g.stroke();
            D.banner(g, coarse ? 'Match the colour: grab it off the belt' : 'Match the colour: grab it, or press ' + (slot + 1), W, 150, INK, HALDI); return;
          }
          const k = (time % 1.8) / 1.8, pull = Math.min(1, k / 0.6), rel = k > 0.75;
          const ang = Math.atan2(c.x - SLING.x, SLING.y - c.y), hx = SLING.x - Math.sin(ang) * 20 - Math.sin(ang) * 62 * (rel ? 0 : pull), hy = SLING.y + 28 + Math.cos(ang) * 62 * (rel ? 0 : pull);
          g.save(); g.globalAlpha = 0.8; g.setLineDash([3, 7]); line(g, [SLING.x, SLING.y, c.x, c.y], CREAM, 2.5); g.setLineDash([]);
          g.globalAlpha = rel ? 0.35 : 0.95; dot(g, hx, hy, 13, 'rgba(255,241,207,.35)'); dot(g, hx, hy, 8, CREAM); g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.arc(hx, hy, 8, 0, TAU); g.stroke();
          g.restore();
          D.banner(g, coarse ? 'Drag back, then let go' : 'Drag back and let go. Or arrows + hold Space', W, 150, INK, HALDI);
        }

        function frame() {
          g.save();
          if (shakeT > 0) g.translate(KV.rand(-1, 1) * 5 * shakeT / 0.3, KV.rand(-1, 1) * 4 * shakeT / 0.3);
          drawWorld();
          if (P.rain && !calm) { g.strokeStyle = 'rgba(169,211,255,.28)'; g.lineWidth = 1.2; g.beginPath(); const sl = windNow() / 12; for (let i = 0; i < 46; i++) { const x = (i * 83 + time * (40 + sl * 8)) % (W + 40) - 20, y = (i * 47 + time * 520) % BELT_Y; g.moveTo(x, y); g.lineTo(x + sl, y + 11); } g.stroke(); }
          if (darkK > 0.01) { // bijli gayi: only the planner's torch and whatever glows
            const gr = g.createRadialGradient(PLANNER.x, PLANNER.y - 20, 30, PLANNER.x, PLANNER.y - 20, C.dark.glow);
            gr.addColorStop(0, 'rgba(3,10,16,0)'); gr.addColorStop(1, 'rgba(3,10,16,' + 0.84 * darkK + ')'); g.fillStyle = gr; g.fillRect(-10, -10, W + 20, BELT_Y + 10);
          }
          drawBubbles();
          for (const l of lifafas) drawLifafa(l);
          for (const p of projs) {
            const q = posAt(p, Math.min(1, p.t / p.T)), s = 1 + Math.min(0.7, q.z / 90);
            oval(g, q.x, q.y + 3, 8, 3.5, 'rgba(0,0,0,.3)');
            g.save(); g.translate(q.x, q.y - q.z); g.rotate(p.spin * p.t); if (p.gold) glow(0, 0, 15 * s); drawItem(g, p.item, 0, 0, s); g.restore();
          }
          for (const q of parts) { g.globalAlpha = Math.max(0, 1 - q.t / q.life); dot(g, q.x, q.y, q.r, q.c); } g.globalAlpha = 1;
          const a = aim(); if (a && briefT <= 0) drawAim(a);
          drawPlanner(briefT > 0 ? null : a);
          if (drag && drag.carry && drag.y < BELT_Y) { g.globalAlpha = 0.9; line(g, [drag.x, drag.y - 34, SLING.x, SLING.y], 'rgba(255,241,207,.35)', 2); drawItem(g, belt[sel].item, drag.x, drag.y - 34, 1.4); g.globalAlpha = 1; }
          for (const f of floats) {
            const k = f.t / 1.15; g.globalAlpha = Math.min(1, (1 - k) * 3); g.font = '800 13.5px "Baloo 2", system-ui, sans-serif';
            const w = g.measureText(f.s).width / 2 + 6, x = KV.clamp(f.x, w + 2, W - w - 2), y = Math.max(16, f.y - k * 26);
            D.rr(g, x - w, y - 10, w * 2, 20, 6, 'rgba(6,34,42,.88)'); D.text(g, f.s, x, y + 0.5, 13.5, f.c, 'center', 800);
          }
          g.globalAlpha = 1;
          if (flashT > 0) { g.fillStyle = 'rgba(232,50,60,' + 0.22 * flashT / 0.25 + ')'; g.fillRect(0, 0, W, BELT_Y); }
          drawMsg(); drawBelt();
          if ((!taught || (!picked && dealt < 3)) && briefT <= 0) drawTeach();
          if (rushT > 0) D.banner(g, 'Muhurat nikal raha hai! Jaldi!', W, 292, RANI, CREAM);
          if (briefT > 0) drawBrief();
          g.restore();
        }

        function step(dt) {
          time += dt;
          for (const f of floats) f.t += dt; floats = floats.filter(f => f.t < 1.15);
          for (const q of parts) { q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 160 * dt; } parts = parts.filter(q => q.t < q.life);
          for (const k in pops) if ((pops[k] -= dt) <= 0) delete pops[k];
          if (msg) msg.t += dt; shakeT = Math.max(0, shakeT - dt); flashT = Math.max(0, flashT - dt);
          for (const s of belt) s.pop = Math.max(0, s.pop - dt);
          darkK += ((darkOn ? 1 : 0) - darkK) * Math.min(1, dt * 6);
          if (endT) { if ((endT -= dt) <= 0) finish(); return; }
          if (briefT > 0) { briefT -= dt; return; }
          coolT -= dt;
          // keyboard aim
          const L = keys.down.has('arrowleft') || keys.down.has('a'), R = keys.down.has('arrowright') || keys.down.has('d');
          if (L || R) { kbd = true; kAng = KV.clamp(kAng + (R ? 1 : -1) * F.keyTurn * Math.PI / 180 * dt, -maxAng, maxAng); }
          if (charging) {
            if (keys.down.has(' ')) { kPow += kDir * dt / F.keyCharge; if (kPow >= 1) { kPow = 1; kDir = -1; } if (kPow <= 0) { kPow = 0; kDir = 1; } }
            else { charging = false; if (kPow > 0.02) fling({ ang: kAng, power: kPow, high: kHigh }); }
          }
          // belt
          for (const s of belt) if (s.t > 0 && (s.t -= dt) <= 0) { s.pop = 0.18; }
          restock();
          if (drag && !drag.high && aim() && (drag.hold += dt) >= F.high.hold) { drag.high = true; KV.sfx('tick'); }
          // crises
          for (const c of crises.slice()) {
            c.t -= dt; moveCrisis(c, dt);
            if (c.t <= C.hotSeconds && Math.ceil(c.t) !== c.tick) { c.tick = Math.ceil(c.t); if (c.t > 0) KV.sfx('tick'); }
            if (c.t <= 0) expire(c);
          }
          if (dealt < P.n && (spawnT -= dt) <= 0 && crises.length < P.maxActive + (rushed ? C.rush.extra : 0) && (taught || !dealt) && (picked || dealt < 2)) {
            if (deal()) spawnT = lerp(C.spawnEvery.start, C.spawnEvery.end, endless ? progress() : dealt / P.n) / pace(); else spawnT = 0.5;
          }
          // last stretch of a wedding: the muhurat is running out and everything happens at once
          rushT -= dt; if (!endless && !rushed && dealt >= P.n * C.rush.from) { rushed = true; rushT = C.rush.banner; KV.sfx('win'); }
          // the lawn's own traffic
          if (baraat) { baraat.x += baraat.dir * C.baraat.speed * dt; if (baraat.x > 286) baraat.dir = -1; if (baraat.x < 74) baraat.dir = 1; }
          for (const w of waiters) { w.x += w.dir * C.waiter.speed * dt; w.hit -= dt; if (w.x > W + 30) w.dir = -1; if (w.x < -30) w.dir = 1; }
          for (const d of dadis) { d.hurt -= dt; if (d.dir) { d.x += d.dir * C.dadi.walkSpeed * dt; if (d.x > NANI_WALK.x1) d.dir = -1; if (d.x < NANI_WALK.x0) d.dir = 1; } }
          if (dealt && (darkT -= dt) <= 0) { darkOn = !darkOn; darkT = darkOn ? C.dark.on : C.dark.off; KV.sfx('tick'); say(darkOn ? 'Bijli gayi. Aim by the glow.' : 'Bijli aa gayi. Everyone cheered.', !darkOn); }
          if (P.lifafa > 0 && dealt && (lifT -= dt * P.lifafa) <= 0) { spawnLifafa(); lifT = KV.rand(C.shagun.every[0], C.shagun.every[1]); }
          for (const l of lifafas) l.x += l.dir * l.v * dt; lifafas = lifafas.filter(l => l.x > -30 && l.x < W + 30);
          // throws in the air
          const bl = projs.length ? blockers() : null;
          for (const p of projs.slice()) {
            p.t += dt; const u = Math.min(1, p.t / p.T), q = posAt(p, u);
            if (!p.high) for (const l of lifafas.slice()) if (Math.hypot(l.x - q.x, l.y + Math.sin(time * 3 + l.ph) * 6 - q.y) <= l.r + 4) hitLifafa(l, p);
            const b = !p.high && u > 0.06 && bl.find(o => Math.hypot(o.x - q.x, o.y - q.y) <= o.r + 3);
            if (b) {
              projs = projs.filter(x => x !== p); b.o.hit = 0.5; st.blocked++; waste(); KV.sfx('tick'); if (!st.high) say('Pull, then hold still: the fix flies high over them.', true);
              float(KV.pick(OYE), b.x, b.y - 26, '#ffcf8a'); burst(q.x, q.y, [ITEMS[p.item].col, CREAM], 9, 80);
            } else if (u >= 1) { projs = projs.filter(x => x !== p); land(p); }
          }
          api.hud([['Izzat', izzat + ' / ' + C.izzat, izzat <= C.warn.izzat], ['Shagun', KV.inr(shagun)], endless ? ['Handled', st.ok] : ['Crises', resolved + ' / ' + P.n]]);
          if (izzat <= 0 || (resolved >= P.n && !projs.length)) { lifafas = []; endT = C.endPause; if (izzat > 0) { KV.sfx('good'); say('Vidaai time. Everyone is crying on schedule.', true); } }
        }

        if (/[?&]kvdebug\b/.test(location.search)) window.__kvShaadi = () => ({
          time, izzat, shagun, resolved, n: P.n, kAng, kPow, charging, st, brief: briefT > 0, ended: ended || endT > 0, sel, wind: windNow(), sling: SLING, fling: F, splash, dark: darkOn, streak, rushed, aim: aim(), held: !!drag,
          belt: belt.map(s => ({ item: s.item, t: s.t, gold: s.gold })), crises: crises.map(c => ({ k: c.k, x: c.x, y: c.y, r: c.r, t: c.t, item: c.item, dir: c.dir, move: c.def.move })),
          blockers: blockers().map(b => ({ x: b.x, y: b.y, r: b.r })), dadis: dadis.map(d => ({ x: d.x, y: d.y })), lifafas: lifafas.map(l => ({ x: l.x, y: l.y, kind: l.kind, v: l.v * l.dir, r: l.r }))
        });
        if (!firstEver) say(P.name.replace(/^Wedding \d+: /, '') + ', ' + P.place + '.', true);
        api.hud([['Izzat', izzat + ' / ' + C.izzat], ['Shagun', KV.inr(0)], endless ? ['Handled', 0] : ['Crises', '0 / ' + P.n]]);
        loop = KV.loop(dt => { step(dt); if (!ended) frame(); });
      }

      // First visit drops straight into the first wedding. After a result, the shell's main button restarts us here:
      // a retry goes straight back in; a new wedding stops at the menu only when an upgrade is affordable.
      const p = pending, ch = api.challenge; pending = null;
      const canBuy = () => { const w = nextUp(); return !!w && S.fees >= U[w].cost; };
      const rematch = p && p.mode === 'versus', theirs = rematch && p.q.ch;
      if (rematch && (ch ? theirs && theirs.seed === ch.seed && theirs.score === ch.score : !theirs)) startVersus(p.q);
      else if (ch) startVersus({ seed: ch.seed, ch });
      else if (!S.played) start({ mode: 'level', level: 0 });
      else if (rematch) menu();
      else if (p && !(p.shop && canBuy()) && (p.mode !== 'level' || p.level < S.unlocked)) start(p);
      else menu();
      return { destroy() { if (dead) return; dead = true; quiet(); } };
    }
  };
})();
