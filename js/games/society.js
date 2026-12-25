(function () {
  const KV = window.KV;
  const TAU = Math.PI * 2;
  // helper kinds: colour, label. The matching door lights up in the same colour with the same icon.
  const KIND = {
    plumber: { color: '#4aa8ff', dark: '#1c5fa8', name: 'Plumber' },
    electric: { color: '#f5b700', dark: '#a87400', name: 'Electrician' },
    rider: { color: '#ff5a3c', dark: '#a82a14', name: 'Bhookh Express' },
    tanker: { color: '#22d3d3', dark: '#0e7c80', name: 'Tanker' },
    guard: { color: '#b68cff', dark: '#6a45b8', name: 'Guard' },
    garbage: { color: '#58d96c', dark: '#24863a', name: 'Garbage van' }
  };
  // short lines that float over a flat when its job opens, closes or is ignored: jokes only, never needed to play
  const ASK = {
    plumber: ['Soap in my eyes!', 'Drip in my kitchen', 'Raining on my balcony', 'They say it is \u201cnatural\u201d'],
    electric: ['Lift is stuck!', 'Typing in darkness', 'Intercom is dead', 'Lift has no fan'],
    rider: ['Biryani for C-501', 'Shows DELIVERED??', 'My chai is pending', 'Wrong bell. Again.'],
    tanker: ['Promised at 7. It is 10.', 'Fill all buckets!!', 'Bas paanch minute?'],
    guard: ['\u201cBack in 5 min\u201d car', 'One chappal on terrace', 'Cricket in the parking!', 'Asleep at 0300 hours'],
    garbage: ['Smell reached 3rd floor', 'Wet or dry??', 'Two days. TWO.']
  };
  const DONE = {
    plumber: ['Leak fixed', 'Rinsed and grateful', 'It was never leaking'],
    electric: ['Lift fixed. Salute.', 'Light aa gayi', 'Fan works. Progress.'],
    rider: ['Delivered. Really.', 'Right bell this time', 'Still hot'],
    tanker: ['Tanker aa gaya', 'Tank full. Briefly.'],
    guard: ['Noted in register', 'Clamped. Paid in coins.', 'Chappal unclaimed'],
    garbage: ['Bins empty. Briefly.', 'Air is breathable']
  };
  const PILE_ON = ['+1. Same problem.', 'I will raise this at the AGM', 'Blue ticks are showing', 'Noted in my diary', 'Hello?? Anybody??', 'Is Secretary sahab reading?', 'Screenshot taken. With time.', 'Old committee was better'];
  const CRASH = {
    helper: ['Dekh ke, bhai!', 'Side please!', 'Line mein aao'], kids: ['Tinku is crying', 'Uncle, brake nahi hai!', 'Tinku\u2019s mummy is typing'],
    colonel: ['Court martial!', 'In my time...', 'Unacceptable.'], car: ['MY slot. Again.', 'Back in 5 min', 'Horn diya tha!'],
    dog: ['Bhow.', 'Sheru was here first'], crowd: ['Vote for Chopra ji!', 'Rally hai, hato']
  };
  const FLATS = { A: ['A-101', 'A-204', 'A-302'], B: ['B-104', 'B-203', 'B-401'], C: ['C-303', 'C-501', 'C-204'], D: ['D-102', 'D-203', 'D-401'] };
  // by stars: 0 (voted out) to 3
  const TITLES = [
    ['Left the Group', 'The society has pinned your last message. It was \u201cok\u201d.'],
    ['Adjust Kar Liya', 'Month closed. Samosas were cold. So was the applause.'],
    ['Committee ka Chanakya', 'Everyone reached. Only mild eye twitching when the gate bell rings.'],
    ['Secretary for Life', 'Re-elected unopposed. You did not even stand. You were not even in the room.']
  ];
  const ENDLESS_TITLES = [
    [4500, 'Last Seen: Never', 'They have stopped holding elections. It is just you and the gate now. Forever.'],
    [2800, 'Permanent Secretary', 'Three committees have come and gone. The plumber now salutes you.'],
    [1400, 'Acting Secretary', 'A respectable term. The handover file is one sticky note.'],
    [-Infinity, 'Left the Group', 'The society has pinned your last message. It was \u201cok\u201d.']
  ];
  const END_NOTES = {
    agm: 'Month closed. Minutes will be circulated never.',
    out: 'Shanti hit zero. An emergency meeting voted you out in the parking lot.'
  };
  // one line per month, in the order of config.levels: name, the new thing in the compound
  const LEVELS = [
    ['New Secretary', 'Drag each helper to the door that glows in its colour'],
    ['Tanker Summer', 'The water tanker is long and slow'],
    ['School Reopens', 'Kids are cycling laps'],
    ['Monsoon Leaks', 'Puddles slow everyone down'],
    ['Function Month', 'A shamiana blocks the centre'],
    ['Colonel\u2019s Inspection', 'The Colonel walks. He does not stop.'],
    ['Painting Season', 'Scaffolding narrows the lanes'],
    ['Load Shedding', 'Power cut. Torches only.'],
    ['Election Fever', 'Rally crowds wander about'],
    ['AGM Day', 'Everything at once']
  ];
  // id, name, what it changes
  const UPGRADES = [
    ['chai', 'Cutting chai for helpers', 'Every helper moves faster'],
    ['biscuit', 'Biscuit for Sheru', 'The stray dog naps much longer'],
    ['bump', 'Speed-breaker', 'Kids on cycles slow right down'],
    ['joshi', 'Joshi ji, co-secretary', 'Residents wait longer before complaining'],
    ['gate2', 'Back gate', 'Helpers also come in from the top, nearer to A and B wing'],
    ['skin', 'Moti chamdi', 'A takkar costs less Shanti']
  ];
  // id, name, how
  const BADGES = [
    ['blue', 'Blue Tick Wala', 'Close a month with nobody kept waiting'],
    ['zero', 'Zero Takkar', 'Close a month without a single collision'],
    ['chain', 'Line Mein Aao', '12 clean jobs in a row'],
    ['bache', 'Bal Bal Bache', 'Close a month with Shanti at 15 or less'],
    ['tanker', 'Tanker Aa Gaya', 'Get 10 tankers to the tank'],
    ['dark', 'Andhere Mein Teer', '3 stars on Load Shedding'],
    ['never', 'Last Seen: Never', 'Last 3 minutes in Endless'],
    ['roz', 'Roz ka Kaam', 'Play the Daily Kalesh on 3 different days'],
    ['life', 'Secretary for Life', 'Close all 10 months'],
    ['full', 'Full Marks, No Tuition', '3 stars on every month']
  ];
  const SAVE = 'g:society:save', VERSION = 2;
  const num = (v, lo, hi, d) => (typeof v === 'number' && isFinite(v) ? KV.clamp(Math.floor(v), lo, hi) : d);
  const flags = (v, list) => { const o = {}; list.forEach(([id]) => { if (v && typeof v === 'object' && v[id] === true) o[id] = true; }); return o; };
  // Anything saved is treated as untrusted: missing, old or garbage values fall back to a fresh game.
  // Saves from the old group-chat version (no v) keep their Izzat but start the months again: it is a different game now.
  function load() {
    let r = null; try { r = KV.store.get(SAVE, null); } catch (e) { r = null; }
    if (!r || typeof r !== 'object') r = {};
    const cur = r.v === VERSION, lv = cur ? r : {};
    const arr = (v, hi) => LEVELS.map((_, i) => num(Array.isArray(v) ? v[i] : null, 0, hi, 0));
    return {
      v: VERSION, unlocked: num(lv.unlocked, 0, LEVELS.length, 0), stars: arr(lv.stars, 3), best: arr(lv.best, 99999),
      izzat: num(r.izzat, 0, 999999, 0), ups: flags(lv.ups, UPGRADES), ach: flags(lv.ach, BADGES),
      tank: num(lv.tank, 0, 999999, 0), endless: num(lv.endless, 0, 9999999, 0), played: r.played === true,
      days: Array.isArray(r.days) ? r.days.filter(d => typeof d === 'string').slice(-3) : [],
      daily: cur && r.daily && typeof r.daily === 'object' && typeof r.daily.date === 'string' ? { date: r.daily.date, best: num(r.daily.best, 0, 99999, 0) } : null
    };
  }
  const store = s => { try { KV.store.set(SAVE, s); } catch (e) { /* play on without saving */ } };
  const totalStars = s => s.stars.reduce((a, b) => a + b, 0);
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  function seeded(str) {
    let h = 2166136261; for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
    return () => { h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const lerp = (a, b, t) => a + (b - a) * t;
  // what the shell's primary button should restart straight into (a retry), kept only for this page visit
  let resume = null;
  // "Play this round again" is only for the result card: leaving it by any link forgets the round.
  function replaySoon(p) { resume = p; addEventListener('hashchange', () => { if (resume === p) resume = null; }, { once: true }); }
  const newSeed = () => Math.floor(Math.random() * 4294967296);

  // ---------- small canvas drawings ----------
  const rr = (ctx, x, y, w, h, r, fill, stroke) => KV.draw.rr(ctx, x, y, w, h, r, fill, stroke);
  function icon(ctx, type, x, y, s, col) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath();
    if (type === 'plumber') { ctx.moveTo(0, -6); ctx.bezierCurveTo(5, 0, 5, 5, 0, 5.5); ctx.bezierCurveTo(-5, 5, -5, 0, 0, -6); ctx.fill(); }
    else if (type === 'electric') { ctx.moveTo(2, -6); ctx.lineTo(-4, 1); ctx.lineTo(-0.5, 1); ctx.lineTo(-2, 6); ctx.lineTo(4, -1.5); ctx.lineTo(0.5, -1.5); ctx.closePath(); ctx.fill(); }
    else if (type === 'rider') { ctx.rect(-4.5, -2.5, 9, 7.5); ctx.fill(); ctx.beginPath(); ctx.arc(0, -2.5, 2.6, Math.PI, 0); ctx.stroke(); }
    else if (type === 'tanker') { for (let i = -1; i <= 1; i++) { ctx.moveTo(-5.5, i * 3.6); ctx.quadraticCurveTo(-2.7, i * 3.6 - 2.6, 0, i * 3.6); ctx.quadraticCurveTo(2.7, i * 3.6 + 2.6, 5.5, i * 3.6); } ctx.stroke(); }
    else if (type === 'guard') { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 2.6 : 6; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fill(); }
    else { ctx.moveTo(-4, -3); ctx.lineTo(4, -3); ctx.lineTo(3, 6); ctx.lineTo(-3, 6); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(-5.5, -4.5); ctx.lineTo(5.5, -4.5); ctx.moveTo(-1.5, -6.2); ctx.lineTo(1.5, -6.2); ctx.stroke(); }
    ctx.restore();
  }
  function shadow(ctx, w, h) { ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(1, 3, w, h, 0, 0, TAU); ctx.fill(); }
  function person(ctx, shirt, hat, bob, skin) {
    shadow(ctx, 8, 4.5);
    ctx.fillStyle = '#10222a'; ctx.beginPath(); ctx.arc(0, 1 + bob, 8.6, 0, TAU); ctx.fill();
    ctx.fillStyle = shirt; ctx.beginPath(); ctx.arc(0, 1 + bob, 7.2, 0, TAU); ctx.fill();
    ctx.fillStyle = skin || '#c98a5a'; ctx.beginPath(); ctx.arc(0, -5 + bob, 4.6, 0, TAU); ctx.fill();
    if (hat) { ctx.fillStyle = hat; ctx.beginPath(); ctx.arc(0, -6 + bob, 4.8, Math.PI, 0); ctx.fill(); ctx.fillRect(-5.6, -6.6 + bob, 11.2, 1.6); }
  }
  // vehicles are drawn pointing along +x and rotated to their heading
  function truck(ctx, len, wid, body, cab, bands) {
    shadow(ctx, len / 2, wid / 2);
    ctx.fillStyle = '#10222a';
    [-len * 0.28, len * 0.26].forEach(wx => { ctx.fillRect(wx - 3, -wid / 2 - 1.5, 6, 3); ctx.fillRect(wx - 3, wid / 2 - 1.5, 6, 3); });
    rr(ctx, -len / 2, -wid / 2, len, wid, 4, '#10222a');
    rr(ctx, -len / 2 + 1.5, -wid / 2 + 1.5, len * 0.7, wid - 3, 3.5, body);
    rr(ctx, len / 2 - len * 0.27, -wid / 2 + 1.5, len * 0.27 - 1.5, wid - 3, 2.5, cab);
    ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fillRect(len / 2 - 5, -wid / 2 + 3, 2.4, wid - 6);
    if (bands) { ctx.fillStyle = 'rgba(0,0,0,.2)'; for (let i = 0; i < bands; i++) ctx.fillRect(-len / 2 + 5 + i * (len * 0.6 / bands), -wid / 2 + 1.5, 2, wid - 3); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-len / 2 + 3, -wid / 2 + 3, len * 0.62, 2.2); }
  }

  KV.games.society = {
    name: 'Society Kalesh', deva: '\u0938\u091a\u093f\u0935',
    tagline: 'You are the society secretary. Draw a path for every plumber, tanker and delivery boy before the residents lose it.',
    how: ['Helpers arrive at the gate. Drag a line from a helper to the door glowing in its colour, and it walks your line.', 'Nobody may bump: not into each other, the cycling kids, the Colonel, the reversing car or the dog. Every takkar costs Shanti. Tap a helper to make it wait: the dog, the rallies and the car avoid anyone standing still.', 'The ring around a door is the resident\u2019s patience. Finish the month with Shanti left to earn stars and Izzat for upgrades.'],
    controls: 'Drag from a helper to its door. Keyboard: Tab picks a helper, arrow keys walk it, Enter sends it straight there.',
    scoreLabel: 'points', shareTail: 'Come manage my gate.', skipIntro: true,
    versus: true, versusUnit: 'points',
    versusHow: ['Helpers arrive at the gate. Drag a line from a helper to the door glowing in its colour, and it walks your line.', 'Quick jobs and clean streaks pay more. Every takkar and every door left waiting costs Shanti, and Shanti is points.', 'Tap a helper to make it wait. The dog and the car avoid anyone standing still.'],
    progress() {
      const s = load(); if (!s.played) return '';
      return (s.unlocked >= LEVELS.length ? 'All 10 months closed' : 'Month ' + (s.unlocked + 1) + ' of ' + LEVELS.length) + ' \u00b7 ' + totalStars(s) + ' stars';
    },
    stars() { return totalStars(load()); },
    _peek: null,
    create(stage, api) {
      const G = api.config, W = G.W, H = G.H;
      const root = KV.el('div', 'society-root'); stage.appendChild(root);
      const calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
      let save = load(), running = null;
      const stopRound = () => { if (running) { running.loop.stop(); running.dispose(); running = null; } KV.games.society._peek = null; };
      const nextUp = () => UPGRADES.filter(u => !save.ups[u[0]]).sort((a, b) => G.upgrades[a[0]].cost - G.upgrades[b[0]].cost)[0];
      const nextUpText = () => {
        const u = nextUp(); if (!u) return 'All bought';
        const need = G.upgrades[u[0]].cost - save.izzat;
        return need > 0 ? need + ' more Izzat for ' + u[1] : u[1] + ' is affordable now';
      };

      // ---------- between-month screen ----------
      function menu(tab) {
        stopRound(); root.className = 'society-root'; root.innerHTML = '';
        save = load();
        const m = KV.el('div', 'society-menu');
        const hd = KV.el('div', 'society-mhead', '<b>Shanti Niketan CHS, Kothrud</b><span></span>');
        hd.lastChild.textContent = 'Izzat ' + save.izzat + ' \u00b7 ' + totalStars(save) + ' of ' + LEVELS.length * 3 + ' stars';
        const done = save.unlocked >= LEVELS.length, n = Math.min(save.unlocked, LEVELS.length - 1);
        const go = KV.el('button', 'btn society-cta'); go.type = 'button';
        go.textContent = done ? 'Endless term. Best ' + save.endless.toLocaleString('en-IN') : 'Play Month ' + (n + 1) + ': ' + LEVELS[n][0];
        go.addEventListener('click', () => done ? play('endless') : play('level', n));
        const hint = KV.el('p', 'society-next'); hint.textContent = 'Next upgrade: ' + nextUpText();
        const tabs = KV.el('div', 'society-tabs'), pane = KV.el('div', 'society-pane');
        [['months', 'Months'], ['help', 'Upgrades'], ['badges', 'Badges']].forEach(([id, label]) => {
          const b = KV.el('button', 'society-tab' + (id === tab ? ' society-on' : ''), label); b.type = 'button'; b.dataset.tab = id;
          b.setAttribute('aria-pressed', id === tab ? 'true' : 'false');
          b.addEventListener('click', () => { KV.sfx('tap'); menu(id); });
          tabs.appendChild(b);
        });
        if (tab === 'months') {
          pane.classList.add('society-grid');
          LEVELS.forEach((L, i) => {
            const b = KV.el('button', 'society-lv', '<b>' + (i + 1) + '</b><span></span><i>' + [0, 1, 2].map(k => '<u class="' + (k < save.stars[i] ? 'society-star' : '') + '"></u>').join('') + '</i>');
            b.type = 'button'; b.dataset.level = i; b.children[1].textContent = L[0]; b.disabled = i > save.unlocked;
            b.setAttribute('aria-label', 'Month ' + (i + 1) + ', ' + L[0] + ', ' + save.stars[i] + ' of 3 stars' + (b.disabled ? ', locked' : ''));
            b.addEventListener('click', () => play('level', i));
            pane.appendChild(b);
          });
        } else if (tab === 'help') {
          UPGRADES.forEach(([id, name, what]) => {
            const cost = G.upgrades[id].cost, own = save.ups[id];
            const row = KV.el('div', 'society-row' + (own ? ' society-own' : ''), '<p><b></b><span></span></p>');
            row.querySelector('b').textContent = name; row.querySelector('span').textContent = what;
            const b = KV.el('button', 'society-buy', own ? 'Done' : String(cost)); b.type = 'button'; b.dataset.up = id;
            b.disabled = own || save.izzat < cost; b.setAttribute('aria-label', own ? name + ', bought' : 'Buy ' + name + ' for ' + cost + ' Izzat');
            b.addEventListener('click', () => {
              if (save.ups[id] || save.izzat < cost) return;
              save.izzat -= cost; save.ups[id] = true; store(save); KV.sfx('coin'); menu('help');
            });
            row.appendChild(b); pane.appendChild(row);
          });
        } else {
          BADGES.forEach(([id, name, how]) => {
            const row = KV.el('div', 'society-row' + (save.ach[id] ? ' society-own' : ''), '<p><b></b><span></span></p><em></em>');
            row.querySelector('b').textContent = name; row.querySelector('span').textContent = how; row.lastChild.textContent = save.ach[id] ? 'Got it' : '';
            pane.appendChild(row);
          });
        }
        const modes = KV.el('div', 'society-modes');
        const dOpen = save.unlocked >= G.dailyAfter, eOpen = save.unlocked >= G.endlessAfter, dBest = save.daily && save.daily.date === today() ? save.daily.best : 0;
        const d = KV.el('button', 'btn alt society-mode', '<b>Daily Kalesh</b><span></span>'); d.type = 'button'; d.dataset.mode = 'daily'; d.disabled = !dOpen;
        d.lastChild.textContent = !dOpen ? 'After Month ' + G.dailyAfter : dBest ? 'Today\u2019s best ' + dBest : 'Same for everyone today';
        d.addEventListener('click', () => play('daily'));
        const e = KV.el('button', 'btn alt society-mode', '<b>Endless term</b><span></span>'); e.type = 'button'; e.dataset.mode = 'endless'; e.disabled = !eOpen;
        e.lastChild.textContent = !eOpen ? 'After Month ' + G.endlessAfter : save.endless ? 'Best ' + save.endless.toLocaleString('en-IN') : 'No AGM. No exit.';
        e.addEventListener('click', () => play('endless'));
        const c = KV.el('button', 'btn alt society-mode society-wide', '<b>Challenge a friend</b><span>One short month. They get the same one.</span>'); c.type = 'button'; c.dataset.mode = 'challenge';
        c.addEventListener('click', () => play('challenge', newSeed()));
        modes.append(d, e, c);
        m.append(hd, go, hint, tabs, pane, modes); root.appendChild(m);
        api.hud([['Izzat', save.izzat], ['Stars', totalStars(save) + ' / ' + LEVELS.length * 3], ['Badges', Object.keys(save.ach).length + ' / ' + BADGES.length]]);
      }

      // ---------- one round ----------
      function play(mode, n) {   // n: the month, or the seed of a round for a friend
        stopRound(); root.className = 'society-root society-play'; root.innerHTML = '';
        save = load();
        const P = Object.assign({}, mode === 'level' ? G.levels[n] : G[mode]), endless = mode === 'endless';
        // A friend must get the same month whatever either of you does in it, so there each kind of draw has its own seeded run.
        const ch = mode === 'challenge', friend = ch && api.challenge && api.challenge.seed === n ? api.challenge.score : null;
        const run = name => ch ? seeded('societyc' + n + ':' + name) : Math.random, between = (r, a, b) => a + r() * (b - a);
        if (ch) { const r = run('extra'); Object.assign(P, P.extras[Math.floor(r() * P.extras.length)]); }
        const U = G.upgrades, own = id => !ch && save.ups[id] === true;
        const speedMult = own('chai') ? U.chai.mult : 1, kidMult = own('bump') ? U.bump.mult : 1, lifeMult = own('joshi') ? U.joshi.mult : 1;
        const crashMult = own('skin') ? U.skin.mult : 1, dogRest = own('biscuit') ? U.biscuit.mult : 1, gate2 = own('gate2');
        const rng = mode === 'daily' ? seeded('society-' + today()) : Math.random, plan = ch ? planJobs() : null;
        const pick = a => a[Math.floor(rng() * a.length)], vpick = a => a[Math.floor(Math.random() * a.length)];

        // The whole guest list of a friend's round, written before it starts: who comes, and to which door. No kind repeats within three.
        function planJobs() {
          const r = run('jobs'), out = [];
          while (out.length < P.jobs) {
            const near = out.slice(-P.apart), one = a => a[Math.floor(r() * a.length)], type = one(P.types.filter(t => !near.some(j => j.type === t)));
            const free = G.helpers[type].spots.filter(s => !near.some(j => j.spot === s)); out.push({ type, spot: one(free.length ? free : G.helpers[type].spots) });
          }
          return out;
        }

        const cv = KV.makeCanvas(root, W, H), ctx = cv.ctx, canvas = cv.canvas;
        canvas.setAttribute('role', 'img');
        canvas.setAttribute('aria-label', 'Society compound seen from above. Drag from a helper to the door glowing in its colour.');
        const menuBtn = KV.el('button', 'society-menubtn', 'Menu'); menuBtn.type = 'button'; menuBtn.setAttribute('aria-label', 'Leave this month and open the society menu');
        menuBtn.addEventListener('click', () => { KV.sfx('tap'); resume = null; menu('months'); });
        root.appendChild(menuBtn);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const layer = () => { const c = document.createElement('canvas'); c.width = W * dpr; c.height = H * dpr; const x = c.getContext('2d'); x.scale(dpr, dpr); return { c, x }; };
        const bg = layer(), dark = layer();

        // obstacles for this month
        const solids = [G.blocks.tank, G.blocks.cabin];
        if (P.shamiana) solids.push(G.shamiana);
        if (P.scaffolds) G.scaffolds.forEach(s => solids.push(s));
        const Y = G.yard;
        function pushOut(p, pad) {
          p.x = KV.clamp(p.x, Y.x1 + 3, Y.x2 - 3); p.y = KV.clamp(p.y, Y.y1 + 3, Y.y2 - 3);
          for (let k = 0; k < 2; k++) for (const [x, y, w, h] of solids) {
            const l = x - pad, r = x + w + pad, t = y - pad, b = y + h + pad;
            if (p.x <= l || p.x >= r || p.y <= t || p.y >= b) continue;
            const dl = p.x - l, dr = r - p.x, dt = p.y - t, db = b - p.y, m = Math.min(dl, dr, dt, db);
            if (m === dl) p.x = l; else if (m === dr) p.x = r; else if (m === dt) p.y = t; else p.y = b;
          }
          return p;
        }
        // Lines drawn across a solid thing are bent around its corners, so a helper never gets wedged against a wall.
        const rectCache = {};
        const rectsFor = pad => rectCache[pad] || (rectCache[pad] = solids.map(([x, y, w, h]) => [x - pad, y - pad, x + w + pad, y + h + pad]));
        const inside = (p, R) => R.some(([l, t, r, b]) => p.x > l && p.x < r && p.y > t && p.y < b);
        function hits(a, b, R) {
          const dx = b.x - a.x, dy = b.y - a.y;
          for (const [l, t, r, bm] of R) {
            let t0 = 0, t1 = 1, ok = true;
            for (const [p, q] of [[-dx, a.x - l], [dx, r - a.x], [-dy, a.y - t], [dy, bm - a.y]]) {
              if (Math.abs(p) < 1e-9) { if (q <= 0) { ok = false; break; } }
              else { const u = q / p; if (p < 0) { if (u > t1) { ok = false; break; } if (u > t0) t0 = u; } else { if (u < t0) { ok = false; break; } if (u < t1) t1 = u; } }
            }
            if (ok && t1 - t0 > 1e-6) return true;
          }
          return false;
        }
        // waypoints from a to b (b included), or null when there is no way
        function route(a, b, pad) {
          const R = rectsFor(pad);
          if (!hits(a, b, R)) return [b];
          const nodes = [a, b];
          for (const [l, t, r, bm] of R) for (const c of [[l - 0.5, t - 0.5], [r + 0.5, t - 0.5], [l - 0.5, bm + 0.5], [r + 0.5, bm + 0.5]]) {
            const q = { x: c[0], y: c[1] };
            if (q.x > Y.x1 + 2 && q.x < Y.x2 - 2 && q.y > Y.y1 + 2 && q.y < Y.y2 - 2 && !inside(q, R)) nodes.push(q);
          }
          const N = nodes.length, best = nodes.map(() => Infinity), prev = nodes.map(() => -1), seen = nodes.map(() => false);
          best[0] = 0;
          for (;;) {
            let u = -1; for (let i = 0; i < N; i++) if (!seen[i] && (u < 0 || best[i] < best[u])) u = i;
            if (u < 0 || best[u] === Infinity) return null;
            if (u === 1) break;
            seen[u] = true;
            for (let v = 0; v < N; v++) { if (seen[v]) continue; const d = best[u] + dist(nodes[u], nodes[v]); if (d < best[v] && !hits(nodes[u], nodes[v], R)) { best[v] = d; prev[v] = u; } }
          }
          const out = []; for (let i = 1; i > 0; i = prev[i]) out.unshift(nodes[i]);
          return out;
        }
        const inPuddle = p => P.puddles && G.puddles.some(([x, y, a, b]) => { const dx = (p.x - x) / a, dy = (p.y - y) / b; return dx * dx + dy * dy < 1; });

        let helpers = [], jobs = [], hazards = [], parts = [], floats = [], idSeq = 0;
        let shanti = G.shantiMax, shownShanti = shanti, fund = 0, streak = 0, bestStreak = 0, crashes = 0, missed = 0, doneN = 0, spawned = 0, tankers = 0;
        let elapsed = 0, spawnT = G.firstSpawn, ended = false, endT = -1, shake = 0, flash = 0, introT = 3.2, lastTypes = [];
        let tut = mode === 'level' && n === 0 && save.stars[0] === 0, tutT = 0;
        let drag = null, kb = false, sel = null, streakPop = 0;
        const crashBy = {}, log = [];   // one entry per job in order: 0 open, 1 done, 2 missed
        const prog = () => endless ? Math.min(1, elapsed / P.ramp) : spawned / P.jobs;
        const isDark = () => !!P.dark || (P.darkAt != null && !endless && (doneN + missed) / P.jobs >= P.darkAt);

        function say(text, x, y, col, big) { floats.push({ text, x: KV.clamp(x, 60, W - 60), y, col: col || '#fff1cf', t: 0, life: big ? 1.1 : 2.1, big }); if (floats.length > 9) floats.shift(); }
        function burst(x, y, col, k) { for (let i = 0; i < k; i++) { const a = Math.random() * TAU, s = 30 + Math.random() * 80; parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 20, t: 0, life: 0.45 + Math.random() * 0.4, col, r: 1.5 + Math.random() * 2 }); } }
        function hurt(by) { shanti = Math.max(0, shanti - by); if (!calm) shake = 0.28; flash = 0.3; }

        // ---------- hazards ----------
        const HZ = G.hazards;
        // where the dog or a rally heads next: anywhere but a door someone is waiting at, so nobody naps on the finish line
        function yardPoint(r) {
          let p;
          for (let i = 0; i < 8; i++) { p = pushOut({ x: between(r, Y.x1 + 14, Y.x2 - 14), y: between(r, 150, 520) }, 14); if (!jobs.some(j => dist(G.spots[j.spot], p) < HZ.doorGap)) break; }
          return p;
        }
        function addHazard(kind, i) {
          const c = HZ[kind], z = { kind, r: c.r, ang: 0, on: true, t: 0, id: kind + i, legs: 0, rnd: run(kind + i) };
          if (kind === 'car') Object.assign(z, { x: c.slot[0], y: c.slot[1], state: 'wait', tm: 0, due: between(z.rnd, 2, 4), ang: Math.PI, on: false });
          else if (kind === 'kids') { const s = (i * 2) % c.loop.length; Object.assign(z, { x: c.loop[s][0], y: c.loop[s][1], wp: (s + 1) % c.loop.length, pts: c.loop, hue: i }); }
          else if (kind === 'colonel') Object.assign(z, { x: c.route[0][0], y: c.route[0][1], wp: 1, pts: c.route });
          else { const p = yardPoint(z.rnd); Object.assign(z, { x: p.x, y: p.y, way: [], rest: 0, hue: i }); }
          if (kind === 'dog' || kind === 'colonel' || kind === 'crowd') { z.trail = []; z.foot = 1; }
          hazards.push(z);
        }
        function syncHazards() {
          const want = { car: P.car ? 1 : 0, dog: P.dog ? 1 : 0, kids: P.kids || 0, colonel: P.colonel ? 1 : 0, crowd: P.crowd || 0 };
          if (endless) { want.kids = P.kidsAt.filter(t => elapsed >= t).length; want.colonel = elapsed >= P.colonelAt ? 1 : 0; want.crowd = elapsed >= P.crowdAt ? 1 : 0; }
          for (const k in want) { let have = hazards.filter(z => z.kind === k).length; while (have < want[k]) addHazard(k, have++); }
        }
        function stepTo(z, tx, ty, sp, dt) {
          const dx = tx - z.x, dy = ty - z.y, d = Math.hypot(dx, dy), s = sp * dt;
          if (d > 0.01) { const want = Math.atan2(dy, dx); let da = want - z.ang; while (da > Math.PI) da -= TAU; while (da < -Math.PI) da += TAU; z.ang += da * Math.min(1, dt * 10); }
          if (d <= s) { z.x = tx; z.y = ty; return true; }
          z.x += dx / d * s; z.y += dy / d * s; return false;
        }
        // Sheru and the rallies walk around anyone who is standing still, and the car brakes for them: a parked helper is never the player's mistake.
        const parked = () => helpers.filter(h => !h.staged && !h.enter && !h.moving);
        const givesWay = z => z.kind === 'dog' || z.kind === 'crowd' || z.kind === 'car';
        const crowding = (z, x, y, near) => near.some(h => { const d = Math.hypot(h.x - x, h.y - y); return d < h.T.r + z.r + HZ.giveWay && d < dist(h, z); });
        function wander(z) {
          pushOut(z, z.r + 2); z.rnd = run(z.id + ':' + z.legs++);
          const near = parked();
          for (let i = 0; i < 6; i++) {
            const way = route(z, pushOut(yardPoint(z.rnd), z.r + 2), z.r + 2); if (!way) continue;
            const d = dist(z, way[0]) || 1;
            if (!crowding(z, z.x + (way[0].x - z.x) / d * 8, z.y + (way[0].y - z.y) / d * 8, near)) return way;
          }
          return [];
        }
        // footprints: how the dog, the Colonel and a rally show themselves in the dark
        function tread(z, dt) {
          const T = G.torch;
          if (z.trail.length && z.trail[0].t > T.stepLife) z.trail.shift();
          for (const f of z.trail) f.t += dt;
          const l = z.trail[z.trail.length - 1];
          if (!l || dist(l, z) >= T.stepGap) { z.foot = -z.foot; z.trail.push({ x: z.x, y: z.y, a: z.ang, s: z.foot, t: 0 }); }
        }
        function updateHazard(z, dt) {
          const c = HZ[z.kind]; z.t += dt;
          if (z.trail) tread(z, dt);
          if (z.kind === 'car') {
            if (z.state === 'wait') { if ((z.tm += dt) >= z.due) { z.state = 'warn'; z.tm = 0; } }
            else if (z.state === 'warn') { if ((z.tm += dt) >= c.warn) { z.state = 'out'; KV.sfx('tick'); } }
            else if (z.state === 'out' && crowding(z, z.x + c.speed * dt, z.y, parked())) { z.state = 'pause'; z.tm = 0; }
            else if (z.state === 'out') { z.on = true; z.x = Math.min(c.out, z.x + c.speed * dt); if (z.x >= c.out) { z.state = 'pause'; z.tm = 0; } }
            else if (z.state === 'pause') { if ((z.tm += dt) >= c.pause) z.state = 'in'; }
            else if (!crowding(z, z.x - c.speed * 1.3 * dt, z.y, parked())) { z.x = Math.max(c.slot[0], z.x - c.speed * 1.3 * dt); if (z.x <= c.slot[0]) { z.state = 'wait'; z.tm = 0; z.due = between(z.rnd, c.wait[0], c.wait[1]); } }
            z.on = z.x > c.slot[0] + 22;
          } else if (z.kind === 'kids' || z.kind === 'colonel') {
            const p = z.pts[z.wp];
            if (stepTo(z, p[0], p[1], c.speed * (z.kind === 'kids' ? kidMult : 1), dt)) z.wp = (z.wp + 1) % z.pts.length;
          } else {
            if (z.rest > 0) { z.rest -= dt; return; }
            if (!z.way.length) { z.way = wander(z); if (!z.way.length) z.rest = 0.3; return; }
            const d = dist(z, z.way[0]) || 1, s = Math.min(d, c.speed * dt);
            if (crowding(z, z.x + (z.way[0].x - z.x) / d * s, z.y + (z.way[0].y - z.y) / d * s, parked())) { z.way = []; z.rest = 0.3; return; }
            if (stepTo(z, z.way[0].x, z.way[0].y, c.speed, dt)) { z.way.shift(); if (!z.way.length) z.rest = between(z.rnd, c.rest[0], c.rest[1]) * (z.kind === 'dog' ? dogRest : 1); }
          }
        }

        // ---------- jobs and helpers ----------
        function spawn() {
          const busyTypes = jobs.map(j => j.type), busySpots = jobs.map(j => j.spot);
          let types = P.types.filter(t => !busyTypes.includes(t) && G.helpers[t].spots.some(s => !busySpots.includes(s)));
          if (!types.length) return false;
          if (plan && (busyTypes.includes(plan[spawned].type) || busySpots.includes(plan[spawned].spot))) return false;   // the next one on the list waits outside
          // the month's new arrival shows up early and often; otherwise avoid the same kind twice running
          let type = P.feature && types.includes(P.feature) && (spawned === 1 || spawned % 4 === 1) ? P.feature : null;
          if (plan) type = plan[spawned].type;
          if (!type) { const fresh = types.filter(t => !lastTypes.includes(t)); type = pick(fresh.length ? fresh : types); }
          const T = G.helpers[type], spot = plan ? plan[spawned].spot : pick(T.spots.filter(s => !busySpots.includes(s))), S = G.spots[spot];
          const gate = gate2 && dist(G.gates.back, S) < dist(G.gates.main, S) ? 'back' : 'main';
          const taken = helpers.filter(h => h.staged && h.gate === gate).map(h => h.slot);
          const slot = G.slots[gate].findIndex((_, i) => !taken.includes(i));
          if (slot < 0) return false;
          const life = (endless ? lerp(P.life, P.lifeMin, prog()) : P.life) * T.life * lifeMult;
          const job = { type, spot, t: life, total: life, hot: false, idx: log.length, pop: 0 };
          const g = G.gates[gate], from = gate === 'main' ? { x: g.x, y: H + 16 } : { x: g.x, y: G.top - 4 };
          const h = { id: ++idSeq, type, T, job, gate, slot, x: from.x, y: from.y, ang: gate === 'main' ? -Math.PI / 2 : Math.PI / 2, path: [], staged: true, enter: true, locked: false, stun: 0, safe: 0, walk: Math.random() * 9, moving: false, stuck: 0, pop: 0, pad: Math.max(G.pad, T.r - 2) };
          job.helper = h; jobs.push(job); helpers.push(h); log.push(0); spawned++;
          lastTypes = [type].concat(lastTypes).slice(0, Math.min(2, P.types.length - 1));
          const B = G.blocks[S.at], flat = FLATS[S.at] ? vpick(FLATS[S.at]) + ': ' : '';
          say(flat + vpick(ASK[type]), B[0] + B[2] / 2, S.y > B[1] + B[3] / 2 ? B[1] + 16 : B[1] + B[3] - 14, KIND[type].color);
          KV.sfx('tap');
          return true;
        }
        function removeHelper(h) { helpers = helpers.filter(x => x !== h); if (sel === h) sel = helpers[0] || null; if (drag && drag.h === h) drag = null; }
        function complete(h) {
          const j = h.job, S = G.spots[j.spot], K = KIND[h.type], Sc = G.score;
          jobs = jobs.filter(x => x !== j); log[j.idx] = 1; doneN++; streak++; bestStreak = Math.max(bestStreak, streak); streakPop = 0.4;
          const pts = Math.round((h.T.pay + Sc.timeBonus * Math.max(0, j.t / j.total)) * (1 + Sc.streakStep * Math.min(streak - 1, Sc.streakCap)));
          fund += pts; if (h.type === 'tanker') tankers++;
          burst(S.x, S.y, K.color, 14); burst(S.x, S.y, '#fff1cf', 6);
          say('+\u20b9' + pts, S.x, S.y - 16, '#ffe07a', true);
          if (Math.random() < 0.6) { const B = G.blocks[S.at]; say(vpick(DONE[h.type]), B[0] + B[2] / 2, B[1] + B[3] / 2 + 12, '#b6f5cf'); }
          KV.sfx(streak >= 3 ? 'coin' : 'good');
          removeHelper(h);
        }
        function timeout(j) {
          const S = G.spots[j.spot], B = G.blocks[S.at], h = j.helper;
          jobs = jobs.filter(x => x !== j); log[j.idx] = 2; missed++; streak = 0;
          hurt(G.loss.timeout); KV.sfx('bad');
          say(vpick(PILE_ON), B[0] + B[2] / 2, B[1] + B[3] / 2, '#ff9dbd');
          say('\u2212' + G.loss.timeout + ' Shanti', S.x, S.y - 16, '#ff8f7a', true);
          burst(h.x, h.y, '#9fb2ba', 10); removeHelper(h);
        }
        function crash(h, kind, other) {
          const by = Math.round(G.loss.crash * crashMult);
          crashes++; crashBy[kind] = (crashBy[kind] || 0) + 1; streak = 0; hurt(by); KV.sfx('bad');
          [h, other].forEach(x => { if (x) { x.stun = G.stun; x.safe = G.safe; burst(x.x, x.y, '#ffe07a', 8); } });
          say(vpick(CRASH[kind]), h.x, h.y - 24, '#ff9dbd');
          say('\u2212' + by + ' Shanti', h.x, h.y - 40, '#ff8f7a', true);
        }
        function setPathStart(h) { h.path = []; h.locked = false; h.enter = false; h.staged = false; h.last = pushOut({ x: h.x, y: h.y }, h.pad); }
        function extend(h, p) {
          const S = G.spots[h.job.spot], pad = h.pad;
          p = { x: KV.clamp(p.x, Y.x1 + 3, Y.x2 - 3), y: KV.clamp(p.y, Y.y1 + 3, Y.y2 - 3) };
          if (dist(h.last, p) < G.step || inside(p, rectsFor(pad))) return false;
          const legs = route(h.last, p, pad); if (!legs) return false;
          for (const w of legs) {
            const L = h.last, k = Math.max(1, Math.round(dist(L, w) / G.step));
            for (let i = 1; i <= k; i++) {
              if (h.path.length >= G.maxPath) return false;
              const q = { x: L.x + (w.x - L.x) * i / k, y: L.y + (w.y - L.y) * i / k };
              if (dist(q, S) < G.snap) { h.path.push({ x: S.x, y: S.y }); h.locked = true; h.pop = 0.35; h.job.pop = 0.35; KV.sfx('tick'); tut = false; return true; }
              h.path.push(q);
            }
            h.last = w;
          }
          return false;
        }

        // ---------- input ----------
        const onDown = e => {
          if (ended) return;
          const p = cv.toLocal(e); let best = null, bd = 1e9;
          for (const h of helpers) { const d = dist(h, p) - h.T.r; if (d < G.grab && d < bd) { bd = d; best = h; } }
          if (!best) return;
          e.preventDefault(); kb = false; sel = best;
          drag = { h: best, id: e.pointerId }; setPathStart(best); best.pop = 0.2; KV.sfx('tap');
          try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* capture is optional */ }
        };
        const onMove = e => { if (drag && e.pointerId === drag.id && !ended) { e.preventDefault(); if (extend(drag.h, cv.toLocal(e))) drag = null; } };
        const onUp = e => { if (drag && e.pointerId === drag.id) drag = null; };
        canvas.addEventListener('pointerdown', onDown); canvas.addEventListener('pointermove', onMove);
        canvas.addEventListener('pointerup', onUp); canvas.addEventListener('pointercancel', onUp);
        const cycle = dir => {
          if (!helpers.length) return;
          const order = helpers.slice().sort((a, b) => a.job.t - b.job.t), i = order.indexOf(sel);
          sel = order[(i + dir + order.length) % order.length]; sel.pop = 0.2; KV.sfx('tap');
        };
        const keys = KV.keys(k => {
          if (ended) return;
          if (k === 'q' || k === 'e') { kb = true; cycle(k === 'q' ? -1 : 1); }
          // Enter: a straight line to the door. Arrow keys take over again at any time.
          else if (k === 'enter' && helpers.length) { kb = true; if (!sel) sel = helpers[0]; setPathStart(sel); extend(sel, G.spots[sel.job.spot]); sel.pop = 0.2; }
        });
        const onKey = e => {
          if (ended || e.key !== 'Tab' || e.shiftKey || e.altKey || e.ctrlKey || e.metaKey) return;
          e.preventDefault(); kb = true; cycle(1);
        };
        addEventListener('keydown', onKey);
        const steer = () => {
          const d = keys.down, x = (d.has('arrowright') || d.has('d') ? 1 : 0) - (d.has('arrowleft') || d.has('a') ? 1 : 0), y = (d.has('arrowdown') || d.has('s') ? 1 : 0) - (d.has('arrowup') || d.has('w') ? 1 : 0);
          return x || y ? { x: x / Math.hypot(x, y), y: y / Math.hypot(x, y) } : null;
        };

        // ---------- static background ----------
        function paintBg() {
          const c = bg.x, B = G.blocks;
          c.fillStyle = '#7a3f2e'; c.fillRect(0, 0, W, H);                         // compound wall
          for (let x = 0; x < W; x += 12) { c.fillStyle = x / 12 % 2 ? '#8a4b38' : '#6e3828'; c.fillRect(x, G.top, 12, 4); c.fillRect(x, H - 4, 12, 4); }
          rr(c, 5, G.top + 4, W - 10, H - G.top - 8, 6, '#cdb48a');                // footpath
          rr(c, Y.x1 - 4, Y.y1 - 3, Y.x2 - Y.x1 + 8, Y.y2 - Y.y1 + 8, 10, '#3e4d59'); // asphalt yard
          c.fillStyle = 'rgba(255,255,255,.035)'; for (let y = Y.y1; y < Y.y2; y += 28) c.fillRect(Y.x1 - 2, y, Y.x2 - Y.x1 + 4, 14);
          c.strokeStyle = 'rgba(255,241,207,.22)'; c.lineWidth = 2; c.setLineDash([10, 12]);
          c.beginPath(); c.moveTo(180, 130); c.lineTo(180, 540); c.stroke(); c.setLineDash([]);
          // main gate, back gate
          c.fillStyle = '#3e4d59'; c.fillRect(150, H - 12, 60, 12);
          c.fillStyle = '#f5b700'; c.fillRect(146, H - 14, 6, 14); c.fillRect(208, H - 14, 6, 14);
          for (let i = 0; i < 5; i++) { c.fillStyle = i % 2 ? '#06222a' : '#f5b700'; c.fillRect(152 + i * 11.2, H - 5, 11.2, 3); }
          if (gate2) { c.fillStyle = '#3e4d59'; c.fillRect(114, G.top, 32, 12); c.fillStyle = '#f5b700'; c.fillRect(110, G.top, 5, 12); c.fillRect(145, G.top, 5, 12); }
          // towers
          const tower = (k, col, roof) => {
            const [x, y, w, h] = B[k];
            c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(x + 4, y + 5, w, h);
            rr(c, x, y, w, h, 5, '#10222a'); rr(c, x + 2, y + 2, w - 4, h - 4, 4, col); rr(c, x + 8, y + 8, w - 16, h - 16, 3, roof);
            c.fillStyle = 'rgba(6,34,42,.35)'; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) c.fillRect(x + 14 + i * 17, y + 14 + j * 18, 11, 10);
            KV.draw.text(c, k, x + w / 2, y + h / 2 + 2, 40, 'rgba(6,34,42,.55)', 'center', 800);
            KV.draw.text(c, k, x + w / 2 - 1, y + h / 2, 40, 'rgba(255,241,207,.9)', 'center', 800);
          };
          tower('A', '#f0a070', '#f7bd94'); tower('B', '#e9d9a8', '#f4e8c4'); tower('C', '#8fc3d9', '#b3dbe9'); tower('D', '#e79ab6', '#f2bdd0');
          // water tank
          { const [x, y, w, h] = B.tank; c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(x + w / 2 + 4, y + h / 2 + 5, w / 2, h / 2, 0, 0, TAU); c.fill();
            c.fillStyle = '#10222a'; c.beginPath(); c.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, TAU); c.fill();
            c.fillStyle = '#2a7fb8'; c.beginPath(); c.ellipse(x + w / 2, y + h / 2, w / 2 - 3, h / 2 - 3, 0, 0, TAU); c.fill();
            c.fillStyle = '#5fb7e6'; c.beginPath(); c.ellipse(x + w / 2, y + h / 2, w / 2 - 9, h / 2 - 9, 0, 0, TAU); c.fill();
            c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2; c.beginPath(); c.arc(x + w / 2, y + h / 2, 12, 3.6, 5); c.stroke(); }
          // bins
          { const [x, y, w, h] = B.bins; rr(c, x, y, w, h, 5, '#10222a'); rr(c, x + 2, y + 2, w - 4, h - 4, 4, '#8d7a5e');
            [['#35b37a', 12], ['#3a8de0', 40]].forEach(([col, dx]) => { rr(c, x + dx, y + 16, 22, 30, 4, '#10222a'); rr(c, x + dx + 2, y + 18, 18, 26, 3, col); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x + dx + 2, y + 18, 18, 5); }); }
          // parking
          { const [x, y, w, h] = B.parking; rr(c, x, y, w + 8, h, 5, '#4d5c68'); c.strokeStyle = 'rgba(255,241,207,.6)'; c.lineWidth = 2;
            for (let i = 0; i <= 3; i++) { c.beginPath(); c.moveTo(x + 4, y + 2 + i * (h - 4) / 3); c.lineTo(x + w - 6, y + 2 + i * (h - 4) / 3); c.stroke(); }
            [[y + 26, '#c94f4f'], [y + 126, '#4f79c9']].forEach(([cy, col]) => { c.save(); c.translate(x + 40, cy); c.rotate(Math.PI); truck(c, 32, 17, col, col, 0); c.restore(); }); }
          // park
          { const [x, y, w, h] = B.park; rr(c, x, y, w, h, 8, '#10222a'); rr(c, x + 2, y + 2, w - 4, h - 4, 7, '#3f9d5c');
            c.fillStyle = '#c9a66b'; c.fillRect(x + 2, y + h / 2 - 5, w - 4, 10);
            [[20, 22, 13], [54, 30, 11], [24, 82, 12], [56, 80, 14]].forEach(([dx, dy, r]) => { c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.arc(x + dx + 3, y + dy + 4, r, 0, TAU); c.fill(); c.fillStyle = '#226b3b'; c.beginPath(); c.arc(x + dx, y + dy, r, 0, TAU); c.fill(); c.fillStyle = '#2f8a4d'; c.beginPath(); c.arc(x + dx - 3, y + dy - 3, r * 0.55, 0, TAU); c.fill(); }); }
          // clubhouse
          { const [x, y, w, h] = B.club; c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(x + 4, y + 5, w, h); rr(c, x, y, w, h, 5, '#10222a'); rr(c, x + 2, y + 2, w - 4, h - 4, 4, '#b5533c');
            c.strokeStyle = 'rgba(0,0,0,.22)'; c.lineWidth = 1; for (let i = 1; i < 7; i++) { c.beginPath(); c.moveTo(x + 2, y + i * h / 7); c.lineTo(x + w - 2, y + i * h / 7); c.stroke(); }
            c.fillStyle = '#8f3d2b'; c.fillRect(x + w / 2 - 2, y + 2, 4, h - 4); KV.draw.text(c, 'CLUB', x + w / 2, y + h / 2, 15, 'rgba(255,241,207,.9)', 'center', 800); }
          // guard cabin
          { const [x, y, w, h] = B.cabin; rr(c, x, y, w, h - 4, 4, '#10222a'); rr(c, x + 2, y + 2, w - 4, h - 8, 3, '#f5b700'); c.fillStyle = '#06222a'; c.fillRect(x + 6, y + 6, w - 12, 6); }
          if (P.kids || endless) { c.strokeStyle = 'rgba(255,241,207,.13)'; c.lineWidth = 12; c.lineJoin = 'round'; c.beginPath(); HZ.kids.loop.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.stroke(); }
          if (P.colonel || endless) { c.strokeStyle = 'rgba(217,193,122,.32)'; c.lineWidth = 2; c.setLineDash([2, 7]); c.lineCap = 'round'; c.beginPath(); HZ.colonel.route.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.stroke(); c.setLineDash([]); c.lineCap = 'butt'; }
          if (own('bump')) G.bumps.forEach(([x, y]) => { rr(c, x - 14, y - 5, 28, 10, 3, '#06222a'); for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? '#06222a' : '#f5b700'; c.fillRect(x - 12 + i * 6, y - 3, 6, 6); } });
          if (P.puddles) G.puddles.forEach(([x, y, a, b]) => { c.fillStyle = '#2b6a8c'; c.beginPath(); c.ellipse(x, y, a, b, 0, 0, TAU); c.fill(); c.fillStyle = '#5aa6cc'; c.beginPath(); c.ellipse(x - 2, y - 1, a - 5, b - 4, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.5; c.beginPath(); c.ellipse(x - a * 0.3, y - b * 0.2, a * 0.3, b * 0.25, 0, 3.4, 5.2); c.stroke(); });
          if (P.scaffolds) G.scaffolds.forEach(([x, y, w, h]) => { rr(c, x, y, w, h, 2, 'rgba(6,34,42,.55)'); c.strokeStyle = '#d9a441'; c.lineWidth = 2.5; c.strokeRect(x + 2, y + 2, w - 4, h - 4);
            c.beginPath(); for (let yy = y + 2; yy < y + h - 4; yy += 14) { c.moveTo(x + 2, yy); c.lineTo(x + w - 2, Math.min(y + h - 2, yy + 14)); c.moveTo(x + w - 2, yy); c.lineTo(x + 2, Math.min(y + h - 2, yy + 14)); } c.stroke();
            c.fillStyle = '#f0a070'; c.beginPath(); c.arc(x + w / 2, y + h / 2, 5, 0, TAU); c.fill(); });
          if (P.shamiana) { const [x, y, w, h] = G.shamiana; c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(x + 5, y + 6, w, h); rr(c, x, y, w, h, 4, '#10222a');
            c.save(); c.beginPath(); c.rect(x + 2, y + 2, w - 4, h - 4); c.clip(); for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? '#e8327c' : '#fff1cf'; c.fillRect(x + 2 + i * 10, y, 10, h); } c.restore();
            c.strokeStyle = 'rgba(6,34,42,.5)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x + 2, y + 2); c.lineTo(x + w - 2, y + h - 2); c.moveTo(x + w - 2, y + 2); c.lineTo(x + 2, y + h - 2); c.stroke();
            c.fillStyle = '#f5b700'; c.beginPath(); c.arc(x + w / 2, y + h / 2, 7, 0, TAU); c.fill(); [[0, 0], [w, 0], [0, h], [w, h]].forEach(([dx, dy]) => { c.fillStyle = '#f5b700'; c.beginPath(); c.arc(x + dx, y + dy, 3.5, 0, TAU); c.fill(); }); }
        }
        paintBg();

        // ---------- drawing ----------
        function drawHelper(h, t) {
          const K = KIND[h.type], blink = h.safe > 0 && Math.floor(t * 12) % 2 === 0;
          const pop = 1 + (h.pop > 0 ? Math.sin(h.pop / 0.35 * Math.PI) * 0.25 : 0);
          const idle = !h.enter && !h.path.length && !(kb && sel === h && steerDir);
          if (idle || h.job.hot) { ctx.strokeStyle = h.job.hot ? '#ff6a4d' : K.color; ctx.globalAlpha = 0.35 + 0.35 * Math.sin(t * 6); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(h.x, h.y, h.T.r + 7 + 2 * Math.sin(t * 6), 0, TAU); ctx.stroke(); ctx.globalAlpha = 1; }
          if (kb && sel === h) { ctx.strokeStyle = '#fff1cf'; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.lineDashOffset = -t * 20; ctx.beginPath(); ctx.arc(h.x, h.y, h.T.r + 12, 0, TAU); ctx.stroke(); ctx.setLineDash([]); }
          ctx.save(); ctx.translate(h.x, h.y); ctx.scale(pop, pop); if (blink) ctx.globalAlpha = 0.45;
          const bob = h.moving ? Math.sin(h.walk * 12) * 1.2 : 0;
          if (h.stun > 0) ctx.rotate(Math.sin(t * 30) * 0.25);
          if (h.type === 'tanker') { ctx.rotate(h.ang); truck(ctx, 38, 17, '#bfeff0', K.color, 4); }
          else if (h.type === 'garbage') { ctx.rotate(h.ang); truck(ctx, 28, 16, K.dark, K.color, 2); }
          else if (h.type === 'rider') { ctx.rotate(h.ang); shadow(ctx, 11, 5); rr(ctx, -12, -4.5, 24, 9, 4, '#10222a'); rr(ctx, -11, -3.5, 13, 7, 3, K.color); rr(ctx, -13, -6, 9, 12, 2, '#10222a'); rr(ctx, -12, -5, 7, 10, 1.5, '#ffd9a8'); ctx.fillStyle = '#10222a'; ctx.fillRect(9, -1.5, 5, 3); ctx.fillStyle = K.dark; ctx.beginPath(); ctx.arc(2, 0, 4.6, 0, TAU); ctx.fill(); }
          else { ctx.scale(1.18, 1.18); person(ctx, K.color, h.type === 'guard' ? '#2b2350' : h.type === 'electric' ? '#fff1cf' : K.dark, bob); }
          ctx.restore();
          if (h.stun > 0) for (let i = 0; i < 3; i++) { const a = t * 7 + i * 2.1; ctx.fillStyle = '#ffe07a'; ctx.beginPath(); ctx.arc(h.x + Math.cos(a) * 11, h.y - h.T.r - 8 + Math.sin(a) * 3, 2, 0, TAU); ctx.fill(); }
          // badge: the same icon as on its door
          const by = h.y - h.T.r - 12 + bob;
          ctx.fillStyle = '#06222a'; ctx.beginPath(); ctx.arc(h.x, by, 8, 0, TAU); ctx.fill(); ctx.strokeStyle = K.color; ctx.lineWidth = 1.5; ctx.stroke();
          icon(ctx, h.type, h.x, by, 0.78, K.color);
        }
        function drawHazard(z, t) {
          ctx.save(); ctx.translate(z.x, z.y);
          if (z.kind === 'car') { ctx.rotate(z.ang); truck(ctx, 32, 17, '#f3f3ee', '#f3f3ee', 0); const on = z.state !== 'wait' && Math.floor(t * 6) % 2; ctx.fillStyle = on ? '#ff3b2f' : '#8a2a22'; ctx.fillRect(-16, -7.5, 3, 4); ctx.fillRect(-16, 3.5, 3, 4); }
          else if (z.kind === 'kids') { ctx.rotate(z.ang); shadow(ctx, 10, 4); ctx.strokeStyle = '#10222a'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(10, 0); ctx.moveTo(6, -5); ctx.lineTo(6, 5); ctx.stroke(); ctx.fillStyle = z.hue % 2 ? '#7fe0b0' : '#ff8fb8'; ctx.beginPath(); ctx.arc(-1, 0, 5.5, 0, TAU); ctx.fill(); ctx.fillStyle = '#c98a5a'; ctx.beginPath(); ctx.arc(1.5, 0, 3.4, 0, TAU); ctx.fill(); ctx.fillStyle = '#1d1410'; ctx.beginPath(); ctx.arc(0.8, 0, 3.4, Math.PI / 2, Math.PI * 1.5); ctx.fill(); }
          else if (z.kind === 'colonel') { const bob = Math.sin(t * 6) * 0.8; person(ctx, '#e9e4d8', '#5d6b3a', bob, '#d9a27a'); ctx.fillStyle = '#f3f3ee'; ctx.fillRect(-3.4, -3.4 + bob, 6.8, 1.8); ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(8, -2 + bob); ctx.lineTo(11, 9); ctx.stroke(); }
          else if (z.kind === 'dog') { ctx.rotate(z.ang); shadow(ctx, 8, 4); ctx.fillStyle = '#10222a'; ctx.beginPath(); ctx.ellipse(0, 0, 8.5, 5, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#b97a45'; ctx.beginPath(); ctx.ellipse(0, 0, 7.2, 3.8, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(7, 0, 3.6, 0, TAU); ctx.fill(); ctx.fillStyle = '#6e4424'; ctx.fillRect(5, -4.4, 2.4, 2.4); ctx.fillRect(5, 2, 2.4, 2.4); ctx.strokeStyle = '#b97a45'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-7, 0); ctx.lineTo(-11, Math.sin(t * 14) * (z.rest > 0 ? 1 : 3)); ctx.stroke(); }
          else { [[-9, 4, '#ff8fb8'], [8, 5, '#9fd4ff'], [0, -7, '#ffb38a'], [-7, -5, '#7fe0b0'], [7, -6, '#d6b8ff'], [0, 5, '#f5b700']].forEach(([dx, dy, col], i) => { ctx.save(); ctx.translate(dx, dy + Math.sin(t * 5 + i) * 1); ctx.scale(0.8, 0.8); person(ctx, col, null, 0); ctx.restore(); });
            ctx.strokeStyle = '#10222a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(0, -26); ctx.stroke(); ctx.fillStyle = z.hue % 2 ? '#35b37a' : '#e8327c'; ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(13 + Math.sin(t * 8) * 2, -22); ctx.lineTo(0, -18); ctx.fill(); }
          ctx.restore();
        }
        function drawPaths(t) {
          for (const h of helpers) {
            if (!h.path.length) continue;
            const K = KIND[h.type];
            ctx.lineCap = 'round'; ctx.lineJoin = 'round';
            ctx.beginPath(); ctx.moveTo(h.x, h.y); for (const p of h.path) ctx.lineTo(p.x, p.y);
            ctx.strokeStyle = 'rgba(6,34,42,.55)'; ctx.lineWidth = 6; ctx.stroke();
            ctx.strokeStyle = K.color; ctx.lineWidth = 3; if (!h.locked) { ctx.setLineDash([7, 7]); ctx.lineDashOffset = -t * 30; }
            ctx.stroke(); ctx.setLineDash([]);
            if (!h.locked) { const e = h.path[h.path.length - 1]; ctx.fillStyle = K.color; ctx.beginPath(); ctx.arc(e.x, e.y, 4, 0, TAU); ctx.fill(); }
          }
        }
        function drawSpots(t) {
          for (const j of jobs) {
            const S = G.spots[j.spot], K = KIND[j.type], f = Math.max(0, j.t / j.total), B = G.blocks[S.at];
            const pulse = 1 + (j.pop > 0 ? Math.sin(j.pop / 0.35 * Math.PI) * 0.3 : 0) + (j.hot ? Math.sin(t * 14) * 0.06 : 0);
            // the flat itself glows
            ctx.strokeStyle = K.color; ctx.globalAlpha = 0.55 + 0.3 * Math.sin(t * 4); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(B[0] + 1, B[1] + 1, B[2] - 2, B[3] - 2, 5); ctx.stroke(); ctx.globalAlpha = 1;
            ctx.save(); ctx.translate(S.x, S.y); ctx.scale(pulse, pulse);
            ctx.fillStyle = '#06222a'; ctx.beginPath(); ctx.arc(0, 0, 17, 0, TAU); ctx.fill();
            ctx.strokeStyle = 'rgba(255,241,207,.18)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 14.5, 0, TAU); ctx.stroke();
            ctx.strokeStyle = j.hot ? '#ff6a4d' : K.color; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.arc(0, 0, 14.5, -Math.PI / 2, -Math.PI / 2 + TAU * f); ctx.stroke();
            ctx.fillStyle = K.color; ctx.beginPath(); ctx.arc(0, 0, 10.5, 0, TAU); ctx.fill();
            icon(ctx, j.type, 0, 0, 1.05, '#06222a');
            ctx.restore();
          }
        }
        function drawHud(t) {
          ctx.fillStyle = '#06222a'; ctx.fillRect(0, 0, W, G.top);
          const x0 = 44, bw = 196, f = KV.clamp(shownShanti / G.shantiMax, 0, 1), low = shanti <= 30;
          // face: mouth follows Shanti
          ctx.fillStyle = low ? '#ff6a4d' : f > 0.6 ? '#35b37a' : '#f5b700'; ctx.beginPath(); ctx.arc(24, 19, 12 + (flash > 0 ? 2 : 0), 0, TAU); ctx.fill();
          ctx.fillStyle = '#06222a'; ctx.beginPath(); ctx.arc(19.5, 16, 1.8, 0, TAU); ctx.arc(28.5, 16, 1.8, 0, TAU); ctx.fill();
          ctx.strokeStyle = '#06222a'; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath(); const m = (f - 0.45) * 9; ctx.moveTo(18.5, 23.5); ctx.quadraticCurveTo(24, 23.5 + m, 29.5, 23.5); ctx.stroke();
          rr(ctx, x0, 11, bw, 16, 8, 'rgba(255,241,207,.16)');
          if (f > 0) rr(ctx, x0, 11, Math.max(16, bw * f), 16, 8, low ? '#ff6a4d' : f > 0.6 ? '#35b37a' : '#f5b700');
          if (flash > 0) { ctx.globalAlpha = flash / 0.3; rr(ctx, x0, 11, bw, 16, 8, '#fff'); ctx.globalAlpha = 1; }
          KV.draw.text(ctx, 'SHANTI', x0 + 8, 20, 10, 'rgba(6,34,42,.8)', 'left', 800);
          if (!endless && !ch) G.stars.forEach((s, i) => { const sx = x0 + bw * s / G.shantiMax; ctx.fillStyle = '#06222a'; ctx.fillRect(sx - 1, 9, 2, 20); for (let q = 0; q < i + 2; q++) icon(ctx, 'guard', sx + (q - (i + 1) / 2) * 9, 5, 0.72, shanti >= s ? '#f5b700' : 'rgba(255,241,207,.4)'); });
          // one pip per job this month
          if (!endless) { const gap = Math.min(10, bw / P.jobs); for (let i = 0; i < P.jobs; i++) { const v = log[i]; ctx.fillStyle = v === 1 ? '#35b37a' : v === 2 ? '#ff6a4d' : v === 0 ? '#fff1cf' : 'rgba(255,241,207,.22)'; ctx.beginPath(); ctx.arc(x0 + 4 + i * gap, 38, v === 0 ? 3.4 : 2.8, 0, TAU); ctx.fill(); } }
          else { const s = Math.floor(elapsed); KV.draw.text(ctx, Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + s % 60, x0 + 2, 39, 13, '#fff1cf', 'left', 800); }
          const sc = 1 + (streakPop > 0 ? streakPop : 0);
          ctx.save(); ctx.translate(272, 24); ctx.scale(sc, sc); KV.draw.text(ctx, '\u00d7' + streak, 0, -4, 20, streak >= 3 ? '#f5b700' : 'rgba(255,241,207,.7)', 'center', 800); KV.draw.text(ctx, 'CLEAN', 0, 13, 8.5, 'rgba(255,241,207,.6)', 'center', 800); ctx.restore();
        }
        function drawFloats() {
          for (const f of floats) {
            const k = f.t / f.life, a = k < 0.12 ? k / 0.12 : k > 0.75 ? (1 - k) / 0.25 : 1, y = f.y - (f.big ? 26 : 10) * k;
            ctx.globalAlpha = Math.max(0, a);
            if (f.big) { ctx.font = '800 17px "Baloo 2", system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 4; ctx.strokeStyle = '#06222a'; ctx.strokeText(f.text, f.x, y); ctx.fillStyle = f.col; ctx.fillText(f.text, f.x, y); }
            else { ctx.font = '800 11px "Baloo 2", system-ui, sans-serif'; const w = Math.min(W - 8, ctx.measureText(f.text).width + 14), x = KV.clamp(f.x, w / 2 + 4, W - w / 2 - 4); rr(ctx, x - w / 2, y - 9, w, 18, 9, 'rgba(6,34,42,.92)'); ctx.strokeStyle = f.col; ctx.lineWidth = 1.2; ctx.stroke(); KV.draw.text(ctx, f.text, x, y + 0.5, 11, f.col, 'center', 800); }
            ctx.globalAlpha = 1;
          }
        }
        function drawDark(t) {
          const d = dark.x, T = G.torch;
          d.globalCompositeOperation = 'source-over'; d.clearRect(0, 0, W, H); d.fillStyle = 'rgba(2,8,14,' + T.night + ')'; d.fillRect(0, G.top, W, H - G.top);
          d.globalCompositeOperation = 'destination-out';
          const hole = (x, y, r) => { const g = d.createRadialGradient(x, y, r * 0.35, x, y, r); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); d.fillStyle = g; d.beginPath(); d.arc(x, y, r, 0, TAU); d.fill(); };
          for (const h of helpers) hole(h.x, h.y, T.helper + Math.sin(t * 9 + h.id) * 1.5);
          for (const j of jobs) { const S = G.spots[j.spot]; hole(S.x, S.y, T.spot); }
          hole(G.gates.main.x, G.gates.main.y - 20, T.gate); if (gate2) hole(G.gates.back.x, G.gates.back.y + 20, T.gate);
          for (const z of hazards) {
            const cx = Math.cos(z.ang), sy = Math.sin(z.ang);
            if (z.kind === 'colonel') hole(z.x, z.y, T.colonel);
            else if (z.kind === 'kids') hole(z.x + cx * T.beam * 0.35, z.y + sy * T.beam * 0.35, T.kids);
            else if (z.kind === 'dog') hole(z.x, z.y, T.dog);
            else if (z.kind === 'crowd') hole(z.x, z.y, T.crowd);
            else if (z.on || z.state === 'warn') hole(z.x, z.y, T.car);
          }
          ctx.drawImage(dark.c, 0, 0, W, H);
          // Everything that moves carries its own light, so nobody is hit by something they could not see.
          for (const z of hazards) if (z.trail) for (const f of z.trail) {
            const k = 1 - f.t / T.stepLife; if (k <= 0) continue;
            const off = z.kind === 'crowd' ? 8 : 3.5, x = f.x - Math.sin(f.a) * f.s * off, y = f.y + Math.cos(f.a) * f.s * off;
            ctx.globalAlpha = k * 0.75; ctx.fillStyle = z.kind === 'dog' ? '#b6f5cf' : z.kind === 'crowd' ? '#ffb3d0' : '#fff1cf';
            ctx.beginPath(); ctx.ellipse(x, y, z.kind === 'dog' ? 2 : 3.4, z.kind === 'dog' ? 1.6 : 1.7, f.a, 0, TAU); ctx.fill();
          }
          ctx.globalAlpha = 1;
          drawLane(t);
          for (const z of hazards) {
            ctx.save(); ctx.translate(z.x, z.y);
            const cone = (from, len, half, col) => { const g = ctx.createLinearGradient(from, 0, from + len, 0); g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,224,122,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(from, -2); ctx.lineTo(from + len, -half); ctx.lineTo(from + len, half); ctx.lineTo(from, 2); ctx.closePath(); ctx.fill(); };
            const dot = (x, y, r, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); };
            if (z.kind === 'kids') { ctx.rotate(z.ang); cone(9, T.beam, 15, 'rgba(255,224,122,.6)'); dot(9, 0, 3.4, '#fff6d0'); dot(-10, 0, 2.4, '#ff3b2f'); }
            else if (z.kind === 'colonel') { ctx.rotate(z.ang); cone(8, T.beam * 0.7, 12, 'rgba(255,224,122,.4)'); dot(8, 0, 2.6, '#fff6d0'); }
            else if (z.kind === 'dog') {
              // a pair of green eyes that blinks now and then; half shut while it naps
              const lid = z.rest > 0 ? 0.35 : (t * 0.7) % 1 > 0.95 ? 0.15 : 1; ctx.rotate(z.ang);
              [-3, 3].forEach(y => { ctx.fillStyle = 'rgba(120,255,170,.3)'; ctx.beginPath(); ctx.arc(8, y, 4.6, 0, TAU); ctx.fill(); ctx.fillStyle = '#c9ffdd'; ctx.beginPath(); ctx.ellipse(8, y, 2.3 * lid + 0.2, 2.3, 0, 0, TAU); ctx.fill(); });
            }
            else if (z.kind === 'crowd') [[-10, 0], [9, 2], [-1, -11], [-5, 9], [6, -8]].forEach(([x, y], i) => { const f = Math.sin(t * 11 + i * 2) * 0.5; dot(x, y, 5 + f, 'rgba(255,170,70,.28)'); dot(x, y, 2.2 + f * 0.5, '#ffd27a'); });
            else if (z.kind === 'car' && z.state !== 'wait') { dot(17, -6, 3, '#fff6d0'); dot(17, 6, 3, '#fff6d0'); if (Math.floor(t * 6) % 2) { dot(17, -6, 4.4, '#ff3b2f'); dot(17, 6, 4.4, '#ff3b2f'); } }
            ctx.restore();
          }
        }
        // where the reversing car is about to go
        function drawLane(t) {
          for (const z of hazards) if (z.kind === 'car' && (z.state === 'warn' || z.state === 'out' || z.state === 'pause')) rr(ctx, z.x, z.y - 11, HZ.car.out + 16 - z.x, 22, 6, 'rgba(255,59,47,' + (0.2 + 0.12 * Math.sin(t * 12)) + ')');
        }
        let steerDir = null, clock = 0;
        function draw() {
          const t = clock;
          ctx.save();
          if (shake > 0) ctx.translate((Math.random() - 0.5) * 9 * (shake / 0.28), (Math.random() - 0.5) * 9 * (shake / 0.28));
          ctx.drawImage(bg.c, 0, 0, W, H);
          const night = isDark();
          if (!night) { drawLane(t); drawPaths(t); drawSpots(t); }
          for (const z of hazards) drawHazard(z, t);
          helpers.slice().sort((a, b) => a.y - b.y).forEach(h => drawHelper(h, t));
          if (night) { drawDark(t); drawPaths(t); drawSpots(t); }
          for (const p of parts) { ctx.globalAlpha = 1 - p.t / p.life; ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
          drawFloats();
          if (tut) {
            const h = helpers[0];
            if (h && !h.enter) { const S = G.spots[h.job.spot], k = (tutT % 2.2) / 2.2, e = k < 0.15 ? 0 : k > 0.85 ? 1 : (k - 0.15) / 0.7, s = e * e * (3 - 2 * e), fx = lerp(h.x, S.x, s), fy = lerp(h.y, S.y, s);
              ctx.strokeStyle = 'rgba(255,241,207,.85)'; ctx.lineWidth = 3; ctx.setLineDash([6, 7]); ctx.beginPath(); ctx.moveTo(h.x, h.y); ctx.lineTo(fx, fy); ctx.stroke(); ctx.setLineDash([]);
              ctx.fillStyle = 'rgba(255,241,207,.95)'; ctx.strokeStyle = '#06222a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(fx, fy + 4, k < 0.15 || k > 0.85 ? 12 : 9, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(fx - 5, fy + 8, 10, 18, 5); ctx.fill(); ctx.stroke();
              KV.draw.banner(ctx, 'Drag the helper to the glowing door', W, 190); }
          } else if (introT > 0) {
            ctx.globalAlpha = Math.min(1, introT / 0.5);
            KV.draw.banner(ctx, mode === 'level' ? 'Month ' + (n + 1) + ': ' + LEVELS[n][0] : endless ? 'Endless term' : ch ? (friend == null ? 'Friend challenge' : 'Friend made ' + friend.toLocaleString('en-IN')) : 'Daily Kalesh', W, 300, '#f5b700', '#06222a');
            KV.draw.banner(ctx, mode === 'level' ? LEVELS[n][1] : endless ? 'No AGM is coming. Keep the gate moving.' : ch ? (friend == null ? 'They will get these same helpers' : 'Same helpers, same doors. Beat it.') : 'Same helpers for everyone today', W, 334);
            ctx.globalAlpha = 1;
          }
          ctx.restore();
          drawHud(t);
        }

        // ---------- finish ----------
        // Points of a friend's round, live and final: the fund plus what is left of Shanti.
        const points = () => Math.round(fund) + Math.round(shanti) * G.score.shanti;
        // Nothing is saved here: no Izzat, stars or badges. Only the score goes into the link.
        function finishChallenge(cause) {
          const score = points(), d = friend == null ? 1 : score - friend, f = v => v.toLocaleString('en-IN');
          replaySoon({ mode, n });
          api.end({
            versus: true, won: d > 0, score, display: f(score), challenge: { seed: n, score }, sub: 'Friend challenge', nextLabel: 'Play this round again',
            title: friend == null ? 'Ab Dost Ki Baari' : d > 0 ? 'You beat your friend' : d ? 'Your friend wins' : 'Dead level with your friend',
            blurb: friend == null ? 'Send the link. Your friend gets this exact month, with ' + f(score) + ' to beat.' : 'You ' + f(score) + ', friend ' + f(friend) + '. ' + (d > 0 ? 'Post it in the society group.' : d ? f(-d) + ' short. Same month, one more time?' : 'Call an emergency meeting.'),
            note: cause === 'out' ? END_NOTES.out : '',
            stats: [['Jobs done', doneN + ' / ' + P.jobs], ['Kept waiting', missed], ['Takkar', crashes], ['Best clean streak', bestStreak], ['Fund + Shanti', KV.inr(fund) + ' + ' + Math.round(shanti) * G.score.shanti]]
          });
        }
        function finish(cause) {
          if (ended) return; ended = true;
          if (ch) return finishChallenge(cause);
          const Sc = G.score, cleared = cause === 'agm', sh = Math.round(shanti);
          const score = Math.round(fund + (cleared ? Sc.clear + sh * Sc.shanti : 0));
          const stats = [['Jobs done', doneN + (endless ? '' : ' / ' + P.jobs)], ['Kept waiting', missed], ['Takkar', crashes], ['Best clean streak', bestStreak], ['Shanti left', sh + ' / ' + G.shantiMax], ['Fund earned', KV.inr(fund)]];
          let stars = null, note = END_NOTES[cause], title, blurb, sub, nextLabel, izzat;
          const gain = st => Math.round(Sc.izzatBase + score / Sc.izzatPer + st * Sc.izzatStar);
          const rate = () => cleared ? 1 + (sh >= G.stars[0]) + (sh >= G.stars[1]) : 0;
          save = load(); save.played = true; save.tank += tankers;
          if (mode === 'level') {
            stars = rate(); [title, blurb] = TITLES[stars]; sub = 'Month ' + (n + 1) + ' of ' + LEVELS.length + ': ' + LEVELS[n][0];
            izzat = gain(stars);
            if (cleared) {
              save.unlocked = Math.max(save.unlocked, n + 1);
              save.stars[n] = Math.max(save.stars[n], stars); save.best[n] = Math.max(save.best[n], score);
              if (stars < 3) note += ' Keep Shanti at ' + G.stars[stars - 1] + ' or more for ' + (stars + 1) + ' stars.';
              else note += ' Three stars. Nobody will thank you, but the register will.';
              if (n === 7 && stars === 3) save.ach.dark = true;
              resume = null;
              nextLabel = n + 1 < LEVELS.length ? 'Next: Month ' + (n + 2) + ', ' + LEVELS[n + 1][0] : 'Back to the society';
              if (n + 1 < LEVELS.length) resume = { mode, n: n + 1, at: Date.now() };
            } else {
              note += ' ' + (P.jobs - doneN - missed) + ' helpers were still to come.';
              resume = { mode, n, at: Date.now() }; nextLabel = 'Retry Month ' + (n + 1);
            }
          } else if (endless) {
            [, title, blurb] = KV.titleFor(ENDLESS_TITLES, score); sub = 'Endless term';
            const s = Math.floor(elapsed); note += ' You lasted ' + Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + s % 60 + '.';
            if (save.endless && score < save.endless) note += ' ' + (save.endless - score) + ' short of your best.';
            save.endless = Math.max(save.endless, score); izzat = gain(0);
            if (elapsed >= Sc.neverSecs) save.ach.never = true;
            resume = { mode, at: Date.now() }; nextLabel = 'One more term';
          } else {
            const day = today();
            stars = rate(); [title, blurb] = TITLES[stars]; sub = 'Daily Kalesh';
            const prev = save.daily && save.daily.date === day ? save.daily.best : 0;
            if (prev && score < prev) note += ' ' + (prev - score) + ' short of today\u2019s best.';
            save.daily = { date: day, best: Math.max(prev, score) };
            if (!save.days.includes(day)) save.days = save.days.concat(day).slice(-3);
            if (save.days.length >= 3) save.ach.roz = true;
            izzat = gain(stars);
            resume = { mode, at: Date.now() }; nextLabel = 'Daily again';
          }
          save.izzat += izzat;
          if (cleared) {
            if (!missed) save.ach.blue = true;
            if (!crashes) save.ach.zero = true;
            if (sh <= 15) save.ach.bache = true;
          }
          if (bestStreak >= Sc.chain) save.ach.chain = true;
          if (save.tank >= Sc.tankers) save.ach.tanker = true;
          if (save.unlocked >= LEVELS.length) save.ach.life = true;
          if (save.stars.every(x => x === 3)) save.ach.full = true;
          store(save);
          const u = nextUp(), need = u ? G.upgrades[u[0]].cost - save.izzat : 0;
          stats.push(['Izzat earned', '+' + izzat], ['Next upgrade', !u ? 'All bought' : need > 0 ? need + ' Izzat away' : 'Ready to buy']);
          api.end({ score, display: score.toLocaleString('en-IN'), title, blurb, note, stats, stars: stars == null ? undefined : stars, sub, nextLabel });
        }

        // ---------- the loop ----------
        syncHazards();
        function update(dt) {
          clock += dt; shake = Math.max(0, shake - dt); flash = Math.max(0, flash - dt); streakPop = Math.max(0, streakPop - dt);
          shownShanti += (shanti - shownShanti) * Math.min(1, dt * 8);
          const hold = tut && helpers.length > 0;   // the first month waits until the first line is drawn
          if (tut) tutT += dt; else introT -= dt;
          if (!hold) elapsed += dt;
          if (endless && Math.floor(elapsed) !== Math.floor(elapsed - dt)) syncHazards();

          if (endT < 0 && !hold && (endless || spawned < P.jobs) && jobs.length < P.max && (spawnT -= dt) <= 0)
            spawnT = spawn() ? lerp(P.every[0], P.every[1], prog()) : 0.5;
          if (!hold) for (const j of jobs.slice()) {
            j.t -= dt; j.pop = Math.max(0, j.pop - dt);
            if (!j.hot && j.t < j.total * G.hotBelow) { j.hot = true; KV.sfx('tick'); }
            if (j.t <= 0) timeout(j);
          }
          for (const z of hazards) updateHazard(z, dt);

          steerDir = kb && sel ? steer() : null;
          if (kb && !sel && helpers.length) sel = helpers[0];
          for (const h of helpers.slice()) {
            h.pop = Math.max(0, h.pop - dt); h.safe -= dt; h.moving = false;
            if (h.stun > 0) { h.stun -= dt; continue; }
            const sp = h.T.speed * speedMult * (inPuddle(h) ? G.puddleSlow : 1) * dt, ox = h.x, oy = h.y;
            let tx = null, ty = null;
            if (h === sel && steerDir) { if (h.enter || h.staged || h.path.length) setPathStart(h); tx = h.x + steerDir.x * 40; ty = h.y + steerDir.y * 40; }
            else if (h.enter) { const s = G.slots[h.gate][h.slot]; tx = s[0]; ty = s[1]; }
            else if (h.path.length) { tx = h.path[0].x; ty = h.path[0].y; }
            if (tx != null) {
              const dx = tx - h.x, dy = ty - h.y, d = Math.hypot(dx, dy);
              if (d <= sp) { h.x = tx; h.y = ty; if (h.enter) h.enter = false; else if (h.path.length) h.path.shift(); }
              else { h.x += dx / d * sp; h.y += dy / d * sp; }
              if (!h.enter || h.y < Y.y2) pushOut(h, h.pad);
              const moved = Math.hypot(h.x - ox, h.y - oy);
              if (moved > 0.01) { h.moving = true; h.walk += dt; const want = Math.atan2(h.y - oy, h.x - ox); let da = want - h.ang; while (da > Math.PI) da -= TAU; while (da < -Math.PI) da += TAU; h.ang += da * Math.min(1, dt * 12); }
              // wedged against a wall: give up on this point of the line
              if (moved < sp * 0.25 && h.path.length) { if ((h.stuck += dt) > 0.4) { h.path.shift(); h.stuck = 0; } } else h.stuck = 0;
            }
            if (!h.enter && dist(h, G.spots[h.job.spot]) < G.arrive) { if (tut) tut = false; complete(h); }
          }
          // takkar: helpers that have left the gate, against trouble and each other
          const live = helpers.filter(h => !h.staged && !h.enter && h.safe <= 0);
          for (const h of live) {
            if (h.safe > 0) continue;
            const z = hazards.find(z => z.on && !(givesWay(z) && !h.moving) && dist(h, z) < h.T.r + z.r - 2);
            if (z) { crash(h, z.kind); continue; }
            const o = live.find(o => o !== h && o.safe <= 0 && dist(h, o) < h.T.r + o.T.r - 2);
            if (o) crash(h, 'helper', o);
          }
          for (const p of parts) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 160 * dt; }
          parts = parts.filter(p => p.t < p.life);
          for (const f of floats) f.t += dt;
          floats = floats.filter(f => f.t < f.life);
        }
        function show() {
          draw();
          api.hud([endless ? ['Jobs', doneN] : ['Jobs', doneN + ' / ' + P.jobs], ['Shanti', Math.round(shanti), shanti <= 30], ch ? [friend == null ? 'Points' : 'Friend: ' + friend.toLocaleString('en-IN'), points().toLocaleString('en-IN')] : ['Fund', KV.inr(fund)]]);
        }
        function checkEnd(dt) {
          if (shanti <= 0) finish('out');
          else if (!endless && spawned >= P.jobs && !jobs.length) { if (endT < 0) endT = 0.9; else if ((endT -= dt) <= 0) finish('agm'); }
        }
        // A friend's round runs on a fixed step, so the same seed plays the same on every phone.
        let acc = 0;
        const loop = KV.loop(dt => {
          if (ended) return;
          if (ch) { for (acc += dt; acc >= P.step && !ended; acc -= P.step) { update(P.step); checkEnd(P.step); } if (!ended) show(); }
          else { update(dt); show(); checkEnd(dt); }
        });
        running = { loop, dispose() { keys.dispose(); removeEventListener('keydown', onKey); } };
        // read-only view of the round, for automated play-testing
        KV.games.society._peek = () => ({
          mode, n, ended, shanti, fund, spawned, done: doneN, missed, crashes, crashBy, dark: isDark(),
          helpers: helpers.map(h => ({ id: h.id, type: h.type, x: h.x, y: h.y, r: h.T.r, path: h.path.length, locked: h.locked, enter: h.enter, staged: h.staged, stun: h.stun > 0, t: h.job.t, tx: G.spots[h.job.spot].x, ty: G.spots[h.job.spot].y, sel: sel === h })),
          hazards: hazards.map(z => ({ kind: z.kind, x: z.x, y: z.y, r: z.r, on: z.on, ang: z.ang }))
        });
      }

      const r = resume; resume = null;
      if (api.challenge) play('challenge', api.challenge.seed);   // a friend's link: straight into their round
      else if (r && r.mode === 'challenge') play(r.mode, r.n);
      else if (r && Date.now() - r.at < G.resumeMs && (r.mode !== 'level' || r.n <= save.unlocked)) play(r.mode, r.n);
      else if (save.played) menu('months');
      else play('level', 0);

      return { destroy() { stopRound(); root.remove(); } };
    }
  };
})();
