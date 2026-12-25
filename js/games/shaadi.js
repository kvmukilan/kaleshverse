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
  let S = null, pending = null;
  function load() {
    if (S) return S;
    const raw = KV.store.get(KEY, null), o = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
    const num = (v, max) => { v = Math.floor(Number(v)); return isFinite(v) && v > 0 ? Math.min(v, max) : 0; };
    const list = (v, ok) => (Array.isArray(v) ? v : []).filter((x, i, a) => typeof x === 'string' && Object.prototype.hasOwnProperty.call(ok, x) && a.indexOf(x) === i);
    const per = (v, max) => Array.from({ length: N }, (_, i) => num(Array.isArray(v) ? v[i] : 0, max));
    const d = o.daily && typeof o.daily === 'object' ? o.daily : {}, cur = o.v === 3, sling = cur || o.v === 2;
    // v2 saves are from the first slingshot version, which scored differently: only best scores reset. v1 saves are from the card game: stars and fees carry over, scores do not compare, and upgrades that no longer exist are refunded.
    const refund = sling ? 0 : (Array.isArray(o.ups) ? o.ups : []).filter((x, i, a) => OLD_UPGRADES.includes(x) && a.indexOf(x) === i).length * ((KV.config.shaadi.meta || {}).legacyRefund || 0);
    S = {
      v: 3, played: o.played === true, unlocked: Math.max(1, num(o.unlocked, N)), stars: per(o.stars, 3), best: cur ? per(o.best, 1e6) : per(null, 0),
      fees: Math.min(1e8, num(o.fees, 1e8) + refund), ups: list(o.ups, UPGRADES), ach: list(o.ach, BADGES), endless: sling ? num(o.endless, 1e7) : 0,
      daily: { day: cur && typeof d.day === 'string' ? d.day.slice(0, 10) : '', best: cur ? num(d.best, 1e6) : 0 }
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

  KV.games.shaadi = {
    name: 'Shaadi Kalesh', deva: '\u0936\u093e\u0926\u0940',
    tagline: 'Sling the fix across the wedding lawn before the kalesh explodes. Do not hit Dadi.',
    how: ['Drag back and let go to fling a fix across the lawn. Land it on a crisis before its ring runs out.',
      'Match the colour. Grab the right fix off the belt, carry it up and pull back, all in one move. A gold fix counts double.',
      'Hold the pull still for a high lob over dancers, waiters and bills. Low throws catch lifafas for shagun. Never hit Dadi.',
      'Izzat and shagun become stars. Stars open the next wedding; your fees buy a better arm.'],
    controls: 'Touch or mouse: grab a fix off the belt, slide up, pull back, release. Hold the pull still for a high lob. Keys: 1 2 3 pick a fix, left and right aim, hold Space for power, up for a high lob.',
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
        endless.disabled = !endOpen; modes.append(daily, endless);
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
            else { charging = false; if (kPow > 0.02) fling({ ang: kAng, power: kPow }); }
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
      const p = pending; pending = null;
      const canBuy = () => { const w = nextUp(); return !!w && S.fees >= U[w].cost; };
      if (!S.played) start({ mode: 'level', level: 0 });
      else if (p && !(p.shop && canBuy()) && (p.mode !== 'level' || p.level < S.unlocked)) start(p);
      else menu();
      return { destroy() { if (dead) return; dead = true; quiet(); } };
    }
  };
})();
