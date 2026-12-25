(function () {
  const KV = window.KV, D = KV.draw;
  // Real running order, north/east end first.
  const WESTERN = ['Virar', 'Nallasopara', 'Vasai Road', 'Naigaon', 'Bhayandar', 'Mira Road', 'Dahisar', 'Borivali', 'Kandivali', 'Malad', 'Goregaon', 'Ram Mandir', 'Jogeshwari', 'Andheri', 'Vile Parle', 'Santacruz', 'Khar Road', 'Bandra', 'Mahim', 'Matunga Road', 'Dadar', 'Prabhadevi', 'Lower Parel', 'Mahalaxmi', 'Mumbai Central', 'Grant Road', 'Charni Road', 'Marine Lines', 'Churchgate'];
  const CENTRAL = ['Kalyan', 'Thakurli', 'Dombivli', 'Kopar', 'Diva', 'Mumbra', 'Kalwa', 'Thane', 'Mulund', 'Nahur', 'Bhandup', 'Kanjurmarg', 'Vikhroli', 'Ghatkopar', 'Vidyavihar', 'Kurla', 'Sion', 'Matunga', 'Dadar', 'Parel', 'Currey Road', 'Chinchpokli', 'Byculla', 'Sandhurst Road', 'Masjid', 'CSMT'];
  const HARBOUR = ['Panvel', 'Khandeshwar', 'Mansarovar', 'Kharghar', 'Belapur', 'Seawoods', 'Nerul', 'Juinagar', 'Sanpada', 'Vashi', 'Mankhurd', 'Govandi', 'Chembur', 'Tilak Nagar', 'Kurla', 'Chunabhatti', 'GTB Nagar', 'Vadala Road', 'Sewri', 'Cotton Green', 'Reay Road', 'Dockyard Road', 'Sandhurst Road', 'Masjid', 'CSMT'];
  const seg = (line, from, to) => line.slice(line.indexOf(from), line.indexOf(to) + 1);
  // Campaign levels: [name, line label, stations, new thing, what it means (two short lines)]. Numbers live in config.levels.
  const LEVELS = [
    ['Pehla Din', 'Western slow', seg(WESTERN, 'Borivali', 'Bandra'), 'The basics', ['Tap a door. Let people get off.', 'Then tap fast to squeeze in.']],
    ['Bag Wale Uncle', 'Western slow', seg(WESTERN, 'Bandra', 'Churchgate'), 'Bag uncles', ['They carry the whole house', 'and do not move. Go around.']],
    ['Chai Garam', 'Central slow', seg(CENTRAL, 'Thane', 'Kurla'), 'Chai and vada pav carts', ['Carts block a whole lane.', 'DHAKKA does not move a cart.']],
    ['Hato Hato', 'Central slow', seg(CENTRAL, 'Kurla', 'CSMT'), 'Bridge runners', ['When SIDE! SIDE! flashes, someone', 'is sprinting through that lane.']],
    ['Car Shed', 'Harbour line', seg(HARBOUR, 'Panvel', 'Vashi'), 'Car shed trains', ['Some trains do not halt. Read', 'the indicator before you run.']],
    ['Pehli Baarish', 'Harbour line', seg(HARBOUR, 'Vashi', 'Vadala Road'), 'Monsoon', ['Wet platform. You slide,', 'so start turning early.']],
    ['TC Aa Gaya', 'Central slow', seg(CENTRAL, 'Kalyan', 'Thane'), 'First class door', ['The FIRST door is emptier. No pass?', 'The TC fines you 150 points.']],
    ['Virar Fast', 'Western line', seg(WESTERN, 'Virar', 'Borivali'), 'The Virar crowd', ['Only two doors open, and nobody', 'inside wants you in.']],
    ['Shaam Ki Fast', 'Western fast', ['Churchgate', 'Mumbai Central', 'Dadar', 'Bandra', 'Andheri', 'Borivali', 'Bhayandar', 'Vasai Road', 'Virar'], 'Evening peak', ['Eight halts, each one a stampede.', 'Everything at once.']],
    ['Kalyan Se CSMT', 'Central fast', ['Kalyan', 'Dombivli', 'Thane', 'Mulund', 'Ghatkopar', 'Kurla', 'Dadar', 'Byculla', 'CSMT'], 'Monsoon peak hour', ['Rain, runners, carts, car sheds', 'and the TC. Full Mumbai.']]
  ];
  const UPGRADES = [
    ['shoes', 'Sports Shoes', 'Walk faster. Formal shoes stay in the bag.'],
    ['bag', 'Bag Aage', 'Bumps slow you less. Bag uncles knock you half as far.'],
    ['app', 'Train Timepass App', 'See how packed each door is before the train stops.'],
    ['gym', 'Gym Membership', 'DHAKKA recharges faster and reaches further.'],
    ['elbow', 'Regular Ki Kohni', 'Squeeze in with a third fewer taps.'],
    ['season', 'Season Pass', 'Earn 30% more rupees on every trip.'],
    ['pass', 'First Class Pass', 'Use the FIRST door legally. No TC fine.']
  ];
  const BADGES = [
    ['star3', 'Fourth Seat Mil Gayi', '3 stars on any level'],
    ['sunday', 'Aaj Sunday Hai Kya', 'Walk into a FREE door'],
    ['aakhri', 'Aakhri Second', 'Board with under half a second left'],
    ['das', 'Roz Ka Aadmi', '15 first trains in a row'],
    ['shareef', 'Shareef Aadmi', 'Clear a level without a single DHAKKA'],
    ['samrat', 'Dhakka Samrat', 'Give 100 dhakkas in all'],
    ['tc', 'TC Ka Favourite', 'Get fined 3 times in first class'],
    ['virar', 'Virar Fast Survivor', 'Clear level 8'],
    ['season', 'Season Pass Holder', 'Clear all 10 levels']
  ];
  const BOARDED = ['Chadh gaye! Fourth seat pe adjust.', 'Andar aa gaye. Ek pair hawa mein.', 'Door pe latak ke bhi chalega.', 'Ghus gaye. Bag aage le lo.', 'Udan Cab ka Rs 640 surge bach gaya.', 'Andar. Kisi ka tiffin kandhe pe hai.', 'Chadh gaye. Saans baad mein lenge.', 'Pankhe ke neeche jagah mil gayi!'];
  const EMPTY_DOOR = ['Khaali door?! Aaj Sunday hai kya?', 'Seedha andar. Kuch toh gadbad hai.'];
  const MISSED = ['Train gayi. Aankhon ke saamne.', 'Miss ho gayi. Agli mein pakka.', 'Doors band. Boss ko message daalo.', 'Gayi. Indicator dekhte reh gaye.', 'Gayi. "Bas 5 min mein" type karo.'];
  const SQUEEZED_OUT = ['Door pe hi reh gaye. Agli pakdo.', 'Aadha andar, poora bahar. Gayi.'];
  const BUMPS = ['Dhakka mat do!', 'Arre bhai, dekh ke!', 'Line mein aao.', 'Aage chalo na.', 'Boss, side please.', 'Chashma gir jayega!', 'Itni jaldi kya hai?', 'Pair pe pair mat do.', 'Dikhta nahi kya?'];
  const BAG_BUMPS = ['Bag wale bhaisahab!', 'Isme kya hai, fridge?', 'Poora ghar leke nikle ho?', 'Bag aage lo na uncle!'];
  const OUT_BUMPS = ['Utarne do pehle!', 'Arre utarne toh do!', 'Pehle utro, phir chadho!'];
  const SHOVES = ['Side! Side!', 'Excuse me boss!', 'Jaane do, jaane do!', 'Late ho raha hai!', 'Thoda side please!'];
  const INSIDE = ['Andar chalo! Andar chalo!', 'Jagah nahi hai bhai!', 'Agli pakdo na!', 'Thoda adjust karo.', 'Bag aage lo, bag!', 'Arre pair pe khade ho!', 'Andar poora khaali hai!', 'Dadar utarna hai kya?', 'Saans andar kheencho!', 'Aur ek aa gaya...'];
  const RUNNER = ['Sorry boss, 8:14 pakadni hai!', 'Hato hato hato!', 'Bridge se bhaag ke aaya hoon!'];
  const ANNOUNCE = [
    'Yatri kripya dhyan dein: platform kramank do par aane wali dheemi local barah dabbon ki hai.',
    'Agli local chaar minute deri se chal rahi hai. Asuvidha ke liye humein khed hai.',
    'Kripya chalti gaadi mein na chadhein, na utrein. (Koi nahi sunta.)',
    'Kripya platform aur footboard ke beech ke antar ka dhyan rakhein.',
    'Yatri pehle utarne walon ko utarne dein. Dhanyavaad.',
    'Kisi bhi lawaris vastu ko haath na lagayein. Uncle ka bag lawaris nahi hai.',
    'Yeh dheemi local hai. Yeh gaadi sabhi station par rukegi.',
    'Bina ticket yatra karna dandniya apradh hai. Pass renew kar lijiye.'
  ];
  const SHED_ANNOUNCE = 'Yeh gaadi car shed jayegi. Kripya is gaadi mein na chadhein.';
  const VENDOR_CRIES = ['CHAI', 'VADA PAV', 'CHANA', 'SAMOSA'];
  const SHIRTS = ['#4a7bd0', '#35b37a', '#d9d2c0', '#8a5ad0', '#d0784a', '#5aa9c9', '#c9302c', '#6b7a8a'];
  const SKINS = ['#c98a5a', '#b5764a', '#dca679', '#a86a42'];
  // Result titles, worst to best: by stars in the campaign, by score in endless and daily.
  const TITLES = [
    ['Platform Ticket Holder', 'You saw many trains today. All from outside.'],
    ['Footboard Trainee', 'Reached, hanging off the door. It counts.'],
    ['Fourth Seat Negotiator', 'Reached on time. Shirt ironed by pure crowd pressure.'],
    ['Virar Fast Veteran', 'Packed door, first train, and you still found the fan-wala spot.']
  ];
  const FC_FINE = ['TC ne pakda! Fine bharo.', 'First class mein? Pass dikhao.'], FC_OK = ['First class. AC nahi hai, par jagah hai.', 'Pass dikhaya. TC ne salaam kiya.'];

  // ---------- saved progress (survives missing storage and garbage values) ----------
  const KEY = 'g:train:save', NL = LEVELS.length;
  const int = (v, hi) => { v = Math.floor(Number(v)); return isFinite(v) ? KV.clamp(v, 0, hi) : 0; };
  const flags = (m, list) => { const out = {}; if (m && typeof m === 'object') list.forEach(([id]) => { if (m[id] === true) out[id] = true; }); return out; };
  const loadVs = v => {
    const o = v && typeof v === 'object' ? v : {}, three = a => [0, 1, 2].map(i => int(Array.isArray(a) ? a[i] : 0, 1e6));
    return { rivals: int(o.rivals, 3) || 2, won: three(o.won), lost: three(o.lost) };
  };
  function load() {
    const r = KV.store.get(KEY, null), o = r && typeof r === 'object' && !Array.isArray(r) ? r : {};
    const arr = (a, hi) => LEVELS.map((_, i) => int(Array.isArray(a) ? a[i] : 0, hi));
    const d = o.daily && typeof o.daily === 'object' && typeof o.daily.day === 'string' ? { day: o.daily.day.slice(0, 10), best: int(o.daily.best, 1e9) } : null;
    return { seen: o.seen === true, lvl: int(o.lvl, NL), stars: arr(o.stars, 3), best: arr(o.best, 1e9), cash: int(o.cash, 1e9), own: flags(o.own, UPGRADES), ach: flags(o.ach, BADGES), dhakka: int(o.dhakka, 1e9), fines: int(o.fines, 1e9), endless: int(o.endless, 1e9), daily: d, vs: loadVs(o.vs) };
  }
  const totalStars = s => s.stars.reduce((a, b) => a + b, 0);
  const starWord = n => n + (n === 1 ? ' star' : ' stars');
  const dayKey = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); };
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
  const mulberry = a => () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const pingPong = (line, i) => { const n = line.length, k = ((i % (2 * n - 2)) + 2 * n - 2) % (2 * n - 2); return line[k < n ? k : 2 * n - 2 - k]; };
  const routeName = l => LEVELS[l][2][0] + ' to ' + LEVELS[l][2][LEVELS[l][2].length - 1];
  const nextBuy = (s, C) => UPGRADES.filter(u => !s.own[u[0]]).sort((a, b) => C.upgrades[a[0]].cost - C.upgrades[b[0]].cost)[0];
  let queued = null;   // what the next create() should open: set when a result offers Next / Retry.

  // ---------- between-level screen: continue, levels, daily, endless, shop, badges ----------
  function menu(stage, api, save, view, go) {
    const C = api.config, root = KV.el('div', 'train-root');
    stage.appendChild(root);
    const btn = (cls, html, fn, off) => { const b = KV.el('button', 'train-btn ' + cls, html); b.type = 'button'; if (off) b.disabled = true; else b.addEventListener('click', fn); return b; };
    const pips = n => '<span class="train-pips">' + [0, 1, 2].map(i => '<i' + (i < n ? ' class="on"' : '') + '></i>').join('') + '</span>';
    const head = t => KV.el('div', 'train-head', '<b>' + t + '</b><span>' + KV.inr(save.cash) + ' \u00b7 ' + starWord(totalStars(save)) + '</span>');
    const show = v => { view = v; render(); };
    const back = () => btn('alt', 'Back', () => show('home'));

    function home() {
      const done = save.lvl >= NL, cur = Math.min(save.lvl, NL - 1), E = C.endless, today = dayKey();
      const main = done ? btn('main', 'Endless local<small>Best ' + save.endless.toLocaleString('en-IN') + '</small>', () => go({ mode: 'endless' }))
        : btn('main', 'Continue: Level ' + (cur + 1) + '<small>' + routeName(cur) + '</small>', () => go({ mode: 'level', level: cur }));
      const grid = KV.el('div', 'train-grid');
      LEVELS.forEach((l, i) => {
        const b = btn('lvl' + (i === cur && !done ? ' cur' : ''), '<b>' + (i + 1) + '</b>' + pips(save.stars[i]), () => go({ mode: 'level', level: i }), i > save.lvl);
        b.setAttribute('aria-label', 'Level ' + (i + 1) + ', ' + routeName(i) + (i > save.lvl ? ', locked' : ', ' + save.stars[i] + ' of 3 stars'));
        grid.append(b);
      });
      const dBest = save.daily && save.daily.day === today ? save.daily.best : 0, open = save.lvl >= E.unlockLevel;
      const modes = KV.el('div', 'train-row');
      modes.append(btn('', 'Daily local<small>' + (dBest ? 'Today ' + dBest.toLocaleString('en-IN') : 'New train today') + '</small>', () => go({ mode: 'daily' })),
        btn('', 'Endless<small>' + (open ? 'Best ' + save.endless.toLocaleString('en-IN') : 'Clear level ' + E.unlockLevel) + '</small>', () => go({ mode: 'endless' }), !open));
      const nb = nextBuy(save, C), cost = nb && C.upgrades[nb[0]].cost, extra = KV.el('div', 'train-row');
      extra.append(btn(nb && save.cash >= cost ? 'hot' : '', 'Dukaan<small>' + (!nb ? 'Sab le liya' : save.cash >= cost ? nb[1] + ': le lo!' : KV.inr(cost - save.cash) + ' more: ' + nb[1]) + '</small>', () => show('shop')),
        btn('', 'Badges<small>' + Object.keys(save.ach).length + ' of ' + BADGES.length + '</small>', () => show('badges')));
      const vs = btn('vs', 'Versus<small>Race rivals for the door, or a friend on this phone</small>', () => show('versus'));
      root.append(head('Mumbai Local'), main, grid, vs, modes, extra);
      return main;
    }

    function versusView() {
      const V = C.versus, list = KV.el('div', 'train-list'), count = KV.el('div', 'train-count', '<span>Rivals</span>');
      [1, 2, 3].forEach(n => {
        const b = btn(save.vs.rivals === n ? 'cur' : '', String(n), () => { save.vs.rivals = n; KV.store.set(KEY, save); render(); });
        b.setAttribute('aria-pressed', String(save.vs.rivals === n)); b.setAttribute('aria-label', n + (n === 1 ? ' rival' : ' rivals')); count.append(b);
      });
      V.bots.forEach((b, i) => list.append(btn('item', '<b>' + RIVALS[i].name + '</b><em>' + RIVALS[i].grade + '</em><small>' + RIVALS[i].habit + (save.vs.won[i] + save.vs.lost[i] ? ' <b>Won ' + save.vs.won[i] + ', lost ' + save.vs.lost[i] + '.</b>' : '') + '</small>', () => go({ mode: 'versus', lvl: i, n: save.vs.rivals }))));
      list.append(btn('item two', '<b>Two players, this phone</b><em>Dost</em><small>Left half against right half. Keyboard: WASD against arrows.</small>', () => go({ mode: 'versus', duel: true })));
      const b = back(); root.append(head('Versus'), count, list, b);
      return list.firstChild;
    }

    function shop() {
      const list = KV.el('div', 'train-list');
      UPGRADES.forEach(([id, name, what]) => {
        const cost = C.upgrades[id].cost, has = save.own[id], short = cost - save.cash;
        list.append(btn('item' + (has ? ' own' : ''), '<b>' + name + '</b><em>' + (has ? 'Owned' : short > 0 ? KV.inr(short) + ' more' : KV.inr(cost)) + '</em><small>' + what + '</small>', () => {
          save.cash -= cost; save.own[id] = true; KV.store.set(KEY, save); KV.sfx('coin'); render();
        }, has || short > 0));
      });
      const b = back(); root.append(head('Dukaan'), list, b);
      return b;
    }

    function badges() {
      const list = KV.el('div', 'train-list');
      BADGES.forEach(([id, name, how]) => list.append(KV.el('div', 'train-badge' + (save.ach[id] ? ' on' : ''), '<b>' + name + '</b><small>' + how + '</small>')));
      const b = back(); root.append(head('Badges'), list, b);
      return b;
    }

    function render() {
      root.innerHTML = '';
      const focus = (view === 'shop' ? shop : view === 'versus' ? versusView : view === 'badges' ? badges : home)();
      api.hud([['Rupees', KV.inr(save.cash)], ['Stars', totalStars(save) + ' / ' + NL * 3], ['Level', Math.min(save.lvl + 1, NL) + ' / ' + NL]]);
      try { focus.focus({ preventScroll: true }); } catch (e) { /* not focusable yet */ }
    }
    render();
    return { destroy() { root.remove(); } };
  }

  KV.games.train = {
    name: 'Local Train Kalesh', deva: '\u0932\u094b\u0915\u0932',
    tagline: 'Doors open for a few seconds. The whole city is in your way.',
    how: ['Tap a door to walk to it through the platform crowd. You can push people; the bag uncle pushes back.', 'Let people get off first. Then TAP fast to squeeze in: the number on the door is how many taps it takes.', 'Hit DHAKKA to burst through a jam. Board early for a bonus, and catch the first train every time to build a streak.', 'Ten commutes across the Western, Central and Harbour lines. Reach the last station before 9:30. Rupees buy shoes, a pass and sharper elbows.', 'Versus: race rivals or a friend for the same doors. First aboard scores most.'],
    controls: 'Tap a door to walk to it, or drag to steer (arrow keys / WASD). DHAKKA button or Space to shove. In the doorway, tap anywhere or mash Space.',
    scoreLabel: 'points',
    progress() { const s = load(); return s.seen ? (s.lvl >= NL ? 'All ' + NL + ' commutes done' : 'Level ' + (s.lvl + 1) + ' of ' + NL) + ' \u00b7 ' + starWord(totalStars(s)) : ''; },
    stars() { return totalStars(load()); },
    versus: true, versusSim: vsSim,
    versusHow: ['Same trains, same crowd, same rivals as your friend. First aboard scores most at each station.', 'Tap a door to walk there. Once people get off, TAP fast to squeeze in.', 'Rival in your door? Tap, or hit DHAKKA, to throw them out. The pushing they did stays done.'],
    queue(q) { queued = q; },
    create(stage, api) {
      const save = load();
      let q = queued; queued = null;
      // A challenge link opens its own match, unless this is a rematch chosen on that same challenge's result.
      const ch = api.challenge, chKey = ch ? ch.seed + '.' + ch.score : undefined;
      if (q && q.ch !== chKey && (ch || q.ch)) q = null;
      if (ch && !q) q = vsSetup(ch.seed);
      if (!q && !save.seen) q = { mode: 'level', level: 0 };   // first visit: straight into level 1
      if (q && q.mode === 'level') q.level = KV.clamp(Math.floor(Number(q.level)) || 0, 0, Math.min(save.lvl, NL - 1));
      if (q && q.mode === 'endless' && save.lvl < api.config.endless.unlockLevel) q = null;
      const open = pick => (pick.mode === 'versus' ? versus : play)(stage, api, save, pick);
      let cur = q && q.mode ? open(q) : menu(stage, api, save, q && q.view, pick => { cur.destroy(); cur = open(pick); });
      return { destroy() { cur.destroy(); } };
    }
  };

  // ---------- one trip: a campaign level, the daily local or an endless run ----------
  function play(stage, api, save, q) {
    const C = api.config, W = 360, H = 600, TRAIN_H = 74, PLAT = 78;
    const P = C.player, DK = C.dhakka, CR = C.crowd, U = C.upgrades, own = save.own, MINY = PLAT + 10, START = { x: 180, y: P.startY };
    const mode = q.mode, li = mode === 'level' ? q.level : -1, L = mode === 'level' ? C.levels[li] : null, day = dayKey();
    const g = KV.makeCanvas(stage, W, H), ctx = g.ctx;
    const calm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    // The daily local draws everything from the date, so the whole city gets the same train.
    let rnd = mode === 'daily' ? mulberry(hash(day)) : Math.random;
    const rand = (a, b) => a + rnd() * (b - a), pick = arr => arr[Math.floor(rnd() * arr.length)];
    const dLine = pick([WESTERN, CENTRAL, HARBOUR]), dStart = Math.floor(rnd() * 40), dMods = { rain: rnd() < 0.4, fc: rnd() < 0.5 };
    const route = L ? LEVELS[li][2] : null, goal = L ? L.hops : Infinity;
    const limit = L ? L.seconds : mode === 'daily' ? C.daily.seconds : Infinity;
    const DEST = L ? route[route.length - 1].toUpperCase() + (/fast/.test(LEVELS[li][1]) ? '  FAST' : '  SLOW') : 'ALL STATIONS';
    const speed = P.speed * (own.shoes ? U.shoes.speed : 1), pushFactor = own.bag ? U.bag.pushFactor : P.pushFactor, knock = P.knock * (own.bag ? U.bag.knock : 1);
    const dkCool = own.gym ? U.gym.cooldown : DK.cooldown, dkRadius = own.gym ? U.gym.radius : DK.radius;
    let clockT = 0, animT = 0, station = 0, score = 0, misses = 0, bumps = 0, shoves = 0, bestLeft = 0, bestStreak = 0, fines = 0, coins = 0, ended = false;
    let gotFree = false, lastSecond = false;
    let phase = 'arrive', phaseT = 0, halt = 0, doors = [], boarded = false, firstTrain = true, shedTrain = false, shedUsed = false, F = {};
    let people = [], vendors = [], alightQ = [], runQ = null, coin = null;
    let px = START.x, py = START.y, target = null, moveId = null, contactT = 0, ivx = 0, ivy = 0, svx = 0, svy = 0, bumpCd = 0, face = 0;
    let dirX = 0, dirY = -1, dash = 0, dashCd = 0, sq = null, moved = false, usedDhakka = false, streak = 0, pend = null;
    let toast = null, ann = null, floats = [], says = [], rings = [], shake = 0;
    let card = api.probe ? null : { t: q.retry ? C.retryIntroSeconds : C.introSeconds };

    const stationName = i => L ? route[Math.min(i, route.length - 1)] : mode === 'daily' ? pingPong(dLine, dStart + i) : pingPong(WESTERN, i);
    const diff = () => L ? L.diff + station * L.ramp : mode === 'daily' ? C.daily.diff + station * C.daily.ramp : Math.min(C.endless.diffMax, station * C.endless.diffPerStation);
    // Which troubles are on at this station. Endless phases them in; the daily fixes rain and first class for the day.
    const troubles = () => {
      if (L) return L;
      const s = diff();
      const o = { bags: Math.min(4, Math.floor(s / 1.5)), vendors: s >= 3 ? (s >= 7 ? 2 : 1) : 0, runner: s >= 2 ? 0.5 : 0, shed: s >= 4 ? 0.14 : 0 };
      if (mode === 'daily') return Object.assign(o, dMods);
      return Object.assign(o, { fc: s >= 5, rain: station % 16 >= 10 });
    };
    const haltFor = s => Math.max(C.halt.min, C.halt.start - s * C.halt.step);
    const needFor = d => d.pack <= 0 ? 0 : own.elbow ? Math.max(1, Math.ceil(d.pack * U.elbow.taps)) : d.pack;
    const person = extra => Object.assign({ kind: 'lane', shirt: pick(SHIRTS), skin: pick(SKINS), r: CR.radius, share: CR.share, vx: 0, vy: 0, ox: 0, oy: 0, ovx: 0, ovy: 0, bag: false }, extra);
    const say = (s, x, y, t) => { says.push({ s, x: KV.clamp(x, 62, W - 62), y, t: t || 0.9 }); if (says.length > 3) says.shift(); };
    const jolt = n => { if (!calm) shake = Math.max(shake, n); };

    function setupStation() {
      if (mode === 'daily') rnd = mulberry(hash(day + ':' + station));
      F = troubles();
      const s = diff(), span = W + 60;
      people = []; vendors = []; alightQ = []; says = []; shedUsed = false;
      const laneIdx = [...Array(CR.lanes).keys()], vendorLanes = [];
      for (let i = 0, n = F.vendors || 0; i < n; i++) {
        const pool = laneIdx.filter(l => l > 0 && l < CR.lanes - 1 && !vendorLanes.includes(l));
        vendorLanes.push(pick(pool));
      }
      laneIdx.forEach(l => {
        const y = CR.laneTop + l * CR.laneGap, dir = rnd() < 0.5 ? -1 : 1;
        if (vendorLanes.includes(l)) {
          vendors.push({ x: rand(40, W - 40), y, w: C.vendor.w, h: C.vendor.h, vx: dir * rand(C.vendor.speed[0], C.vendor.speed[1]), cry: pick(VENDOR_CRIES) });
          return;
        }
        const n = Math.min(CR.perLaneMax, Math.floor(CR.perLaneStart + s * CR.perLaneStep + rnd()));
        const v = dir * rand(CR.speed[0], CR.speed[1]) * (1 + s * CR.speedUpPerStation);
        const gap = span / n, off = rnd() * gap;
        for (let i = 0; i < n; i++) people.push(person({ x: -30 + (off + i * gap + rand(-0.18, 0.18) * gap) % span, y: y + rand(-CR.jitterY, CR.jitterY), vx: v }));
      });
      const walkers = people.slice();
      for (let i = 0, n = Math.min(F.bags || 0, walkers.length); i < n; i++) {
        const p = walkers.splice(Math.floor(rnd() * walkers.length), 1)[0];
        p.bag = true; p.r = C.bag.radius; p.shirt = '#d9d2c0';
      }
      const t = C.train, R = C.runner;
      doors = (F.doors === 2 ? C.twoDoors : t.doors).map(x => ({ x: KV.clamp(x + rand(-t.doorJitter, t.doorJitter), 30, W - 30), pack: 0, outT: 0, told: false, fc: false }));
      runQ = rnd() < (F.runner || 0) ? { t: rand(R.delay[0], R.delay[1]) + R.warnSeconds, y: CR.laneTop + (1 + Math.floor(rnd() * (CR.lanes - 2))) * CR.laneGap + CR.laneGap / 2, dir: rnd() < 0.5 ? -1 : 1 } : null;
      coin = rnd() < C.coin.chance ? { x: rand(30, W - 30), y: CR.laneTop + (1 + Math.floor(rnd() * (CR.lanes - 3))) * CR.laneGap + CR.laneGap / 2, v: pick(C.coin.values) } : null;
      px = START.x; py = START.y; target = null; moveId = null; pend = null; ivx = ivy = svx = svy = 0; contactT = 0; dash = 0; sq = null; firstTrain = true;
      announce(pick(/FAST/.test(DEST) ? ANNOUNCE.filter(a => !/dheemi/.test(a)) : ANNOUNCE));
      callTrain();
    }

    function announce(s) { ann = { s, t: 0, w: 0 }; }

    function callTrain() {
      const K = C.pack, Wt = C.waiters, s = diff(), light = Math.floor(rnd() * doors.length), first = F.fc ? Math.floor(rnd() * doors.length) : -1;
      doors.forEach((d, i) => {
        d.fc = i === first;
        d.pack = KV.clamp(Math.round(rand(K.start[0], K.start[1]) + s * K.perStation) + (F.packPlus || 0) - (i === light ? K.lightDoorBonus : 0) - (d.fc ? C.fc.packLess : 0), 0, K.max);
        d.outT = 0; d.told = false;
        const want = Math.min(Wt.max, Math.round(rand(Wt.perDoor[0], Wt.perDoor[1]) + s * Wt.perStation));
        for (let n = people.filter(p => p.kind === 'wait' && p.door === d).length; n < want; n++)
          people.push(person({ kind: 'wait', door: d, share: Wt.share, x: KV.clamp(d.x + rand(-22, 22), 12, W - 12), y: PLAT + rand(24, 60), enterT: 0 }));
      });
      shedTrain = firstTrain && !shedUsed && rnd() < (F.shed || 0);
      if (shedTrain) { shedUsed = true; announce(SHED_ANNOUNCE); }
      halt = haltFor(s); phase = 'arrive'; phaseT = C.train.arriveSeconds; boarded = false;
    }

    function openDoors() {
      phase = 'open'; phaseT = halt; KV.sfx('tick');
      const a = C.alight;
      doors.forEach(d => {
        const n = Math.round(rand(a.perDoor[0], a.perDoor[1]));
        for (let i = 0; i < n; i++) alightQ.push({ t: (i + rnd() * 0.6) * a.overSeconds / n, x: d.x });
        d.outT = a.overSeconds + 0.15;
        people.filter(p => p.kind === 'wait' && p.door === d).sort((p, q2) => p.y - q2.y).forEach((p, i) => { p.enterT = d.outT + (i + rnd() * 0.5) * C.waiters.enterGap; });
      });
    }

    function board(d) {
      const left = Math.max(0, phaseT), fined = d.fc && !own.pass;
      streak = firstTrain ? streak + 1 : 0; bestStreak = Math.max(bestStreak, streak);
      const combo = Math.min(C.score.streakMax, Math.max(0, streak - 1)) * C.score.streakStep;
      const pts = C.score.station + (firstTrain ? Math.round(left * C.score.perSecondLeft) : 0) + combo - (fined ? C.fc.fine : 0);
      boarded = true; score = Math.max(0, score + pts); if (firstTrain) bestLeft = Math.max(bestLeft, left);
      if (!sq) gotFree = true;
      if (left < 0.5) lastSecond = true;
      if (fined) fines++;
      const fx = KV.clamp(d.x, 60, W - 60);
      floats.push({ s: (pts < 0 ? '' : '+') + pts, x: fx, y: PLAT + 34, t: 1.1 });
      if (fined) floats.push({ s: 'TC fine -' + C.fc.fine, x: fx, y: PLAT + 54, t: 1.3, size: 12 });
      else if (combo) floats.push({ s: streak + ' trains in a row', x: fx, y: PLAT + 54, t: 1.1, size: 12 });
      toast = { s: pick(d.fc ? (fined ? FC_FINE : FC_OK) : sq ? BOARDED : EMPTY_DOOR), t: 1.5 };
      sq = null; says = []; phase = 'depart'; phaseT = C.train.departSeconds; target = null; moveId = null; pend = null;
      KV.sfx(fined ? 'bad' : firstTrain && left > halt * 0.4 ? 'coin' : 'good');
      if (fined) jolt(5);
    }

    function missTrain() {
      phase = 'depart'; phaseT = C.train.departSeconds; misses++; firstTrain = false; streak = 0;
      toast = { s: mode === 'endless' ? 'Late mark ' + misses + ' of ' + C.endless.lives + '.' : pick(sq ? SQUEEZED_OUT : MISSED), t: 1.8 };
      if (sq) { sq = null; ivy = P.knock; jolt(5); }
      KV.sfx('bad');
    }

    function push() {
      if (!sq) return;
      sq.done++; KV.sfx('tap'); jolt(3);
      if (sq.done >= sq.need) return board(sq.door);
      if (sq.done % 2 === 1) say(pick(INSIDE), sq.door.x, 18, 0.8);
    }

    function dhakka() {
      if (sq) return push();
      if (boarded || dashCd > 0) return;
      dash = DK.seconds; dashCd = dkCool; usedDhakka = true; shoves++; moved = true;
      rings.push({ x: px, y: py, t: 0.3 }); KV.sfx('tap'); jolt(2);
      say(pick(SHOVES), px, py - 30);
      for (const p of people) {
        if (p.bag || p.kind === 'run') continue;
        const dx = p.x + p.ox - px, dy = p.y + p.oy - py, d = Math.hypot(dx, dy);
        if (d < dkRadius && d > 0) { p.ovx += dx / d * DK.impulse; p.ovy += dy / d * DK.impulse; }
      }
    }

    function finish() {
      if (ended) return; ended = true;
      const done = station + (boarded ? 1 : 0), reached = done >= goal, left = Math.max(0, limit - clockT);
      if (L && reached) score += Math.round(left * C.score.finishPerSecond);
      const T = L ? L.stars : null;
      const stars = L ? (reached ? 1 + (score >= T[0]) + (score >= T[1]) : 0) : 0;
      const tier = L ? stars : score >= C[mode].titles[0] ? 3 : score >= C[mode].titles[1] ? 2 : score >= C[mode].titles[2] ? 1 : 0;
      const earned = Math.round((score * C.cash.perScore + stars * C.cash.perStar) * (L && !reached ? C.cash.failFactor : 1) * (own.season ? U.season.cash : 1)) + coins;
      const before = nextBuy(save, C), couldBuy = before && save.cash >= U[before[0]].cost;
      save.seen = true; save.cash += earned; save.dhakka += shoves; save.fines += fines;
      if (L && reached) { save.lvl = Math.max(save.lvl, li + 1); save.stars[li] = Math.max(save.stars[li], stars); }
      if (L) save.best[li] = Math.max(save.best[li], score);
      if (mode === 'endless') save.endless = Math.max(save.endless, score);
      if (mode === 'daily') save.daily = { day, best: Math.max(save.daily && save.daily.day === day ? save.daily.best : 0, score) };
      const earn = { star3: stars === 3, sunday: gotFree, aakhri: lastSecond, das: bestStreak >= 15, shareef: L && reached && !shoves, samrat: save.dhakka >= 100, tc: save.fines >= 3, virar: save.lvl >= 8, season: save.lvl >= NL };
      const fresh = BADGES.filter(([id]) => earn[id] && !save.ach[id]);
      fresh.forEach(([id]) => { save.ach[id] = true; });
      KV.store.set(KEY, save);

      // Where the result's main button goes: straight back onto a platform, or via the shop when something just became affordable.
      const nb = nextBuy(save, C), canBuy = nb && save.cash >= U[nb[0]].cost;
      const next = !L ? { mode } : !reached ? { mode, level: li, retry: true } : li + 1 < NL ? { mode, level: li + 1 } : { mode: 'endless' };
      queued = canBuy && !couldBuy ? { view: 'shop' } : next;
      const nextLabel = !L ? 'One more local' : !reached ? 'Retry level ' + (li + 1) : li + 1 < NL ? 'Next: ' + routeName(li + 1) : 'Endless local';
      const note = [];
      if (L && !reached) note.push('Stuck at ' + stationName(done) + ', ' + (goal - done) + (goal - done === 1 ? ' station' : ' stations') + ' short of ' + route[route.length - 1] + '.');
      else if (L && stars < 3) note.push((T[stars - 1] - score).toLocaleString('en-IN') + ' short of ' + (stars + 1) + ' stars (needs ' + T[stars - 1].toLocaleString('en-IN') + ').');
      else if (L) note.push('Punched in at ' + route[route.length - 1] + ' with ' + Math.floor(left) + ' minutes to spare.');
      else note.push(mode === 'daily' ? 'Same train for everyone today. Best today: ' + save.daily.best.toLocaleString('en-IN') + '.' : 'HR called at ' + stationName(done) + '. Best run: ' + save.endless.toLocaleString('en-IN') + '.');
      if (fresh.length) note.push('New badge: ' + fresh.map(b => b[1]).join(', ') + '.');
      if (canBuy) note.push(nb[1] + ' is affordable. Dukaan khuli hai.'); else if (nb) note.push(KV.inr(U[nb[0]].cost - save.cash) + ' more for ' + nb[1] + '.');
      api.end({
        score, display: score.toLocaleString('en-IN'), title: TITLES[tier][0], blurb: TITLES[tier][1], note: note.join(' '), nextLabel,
        stars: L ? stars : undefined,
        sub: L ? 'Level ' + (li + 1) + ' of ' + NL + ' \u00b7 ' + routeName(li) : mode === 'daily' ? 'Daily local \u00b7 ' + day : 'Endless local',
        stats: [['Stations', isFinite(goal) ? done + ' / ' + goal : done], ['Trains missed', misses], ['Best streak', bestStreak > 1 ? bestStreak + ' in a row' : 'None'], ['Rupees earned', KV.inr(earned)]]
      });
    }

    const keys = KV.keys(k => {
      if (card) { card = null; return; }
      if (k === ' ' || k === 'shift' || k === 'x') dhakka();
      else if (sq && (k === 'arrowup' || k === 'w' || k === 'enter')) push();
    });
    const onButton = p => Math.hypot(p.x - DK.button.x, p.y - DK.button.y) <= DK.button.r + 6;
    // Pointing at the train or a door mark means "board here": snap to that door and keep pressing towards it.
    const doorUnder = p => p.y <= PLAT + C.train.snapDepth ? doors.find(o => Math.abs(o.x - p.x) <= C.train.doorHalfWidth + C.train.snapPad) : null;
    const point = e => {
      const p = g.toLocal(e), d = doorUnder(p);
      target = d ? { x: d.x, y: MINY, door: true } : { x: KV.clamp(p.x, 10, W - 10), y: KV.clamp(p.y, MINY, H - 14) };
      moved = true;
    };
    const doorAt = () => py <= MINY + 3 ? doors.find(o => Math.abs(o.x - px) <= C.train.doorHalfWidth) : null;
    const onDown = e => {
      e.preventDefault();
      if (card) { card = null; return; }
      if (sq) return push();
      const p = g.toLocal(e);
      if (onButton(p)) return dhakka();
      try { g.canvas.setPointerCapture(e.pointerId); } catch (err) { /* synthetic pointer */ }
      // At, or heading into, an open door: an early squeeze-tap must not walk you away. Only a drag or another door does.
      if (phase === 'open' && (doorAt() || (target && target.door)) && !doorUnder(p)) {
        pend = { id: e.pointerId, x: p.x, y: p.y };
        const d = doorAt();
        if (d && d.outT > 0) say('Ruko, utarne do!', d.x, PLAT + 30, 0.7);
        return;
      }
      moveId = e.pointerId; point(e);
    };
    const onMove = e => {
      if (sq || card) return;
      if (pend && e.pointerId === pend.id) {
        const p = g.toLocal(e);
        if (Math.hypot(p.x - pend.x, p.y - pend.y) < C.train.dragSlop) return;
        moveId = pend.id; pend = null;
      }
      if (e.pointerId === moveId) point(e);
    };
    const onUp = e => { if (e.pointerId === moveId) moveId = null; if (pend && e.pointerId === pend.id) pend = null; };
    g.canvas.style.touchAction = 'none';
    g.canvas.addEventListener('pointerdown', onDown);
    g.canvas.addEventListener('pointermove', onMove);
    g.canvas.addEventListener('pointerup', onUp);
    g.canvas.addEventListener('pointercancel', onUp);

    function bump(p, heavy) {
      if (bumpCd > 0) return;
      bumpCd = P.bumpCooldown;
      if (dash <= 0) bumps++;
      say(pick(p.bag ? BAG_BUMPS : p.kind === 'out' ? OUT_BUMPS : BUMPS), px, py - 30);
      KV.sfx(heavy ? 'bad' : 'tick'); if (heavy) jolt(5);
    }

    function movePlayer(dt) {
      const k = keys.down;
      let mx = (k.has('arrowright') || k.has('d') ? 1 : 0) - (k.has('arrowleft') || k.has('a') ? 1 : 0);
      let my = (k.has('arrowdown') || k.has('s') ? 1 : 0) - (k.has('arrowup') || k.has('w') ? 1 : 0);
      if (mx || my) { target = null; moved = true; }
      else if (target) {
        const dx = target.x - px, dy = target.y - py, d = Math.hypot(dx, dy);
        if (d < 3) { if (moveId == null && !target.door) target = null; } else { mx = dx / d; my = dy / d; }
      }
      const m = Math.hypot(mx, my);
      let wx = 0, wy = 0;
      if (m) { dirX = mx / m; dirY = my / m; if (mx) face = Math.sign(mx); }
      if (dash > 0) { dash -= dt; px += dirX * DK.speed * dt; py += dirY * DK.speed * dt; svx = svy = 0; }
      else if (m) {
        const sp = speed * (contactT > 0 ? pushFactor : 1) * (F.rain ? C.rain.speed : 1);
        wx = dirX * sp; wy = dirY * sp;
      }
      if (F.rain && dash <= 0) {
        // Wet platform: you keep sliding the way you were going.
        const grip = Math.min(1, C.rain.grip * dt); svx += (wx - svx) * grip; svy += (wy - svy) * grip;
        px += svx * dt; py += svy * dt;
      } else { px += wx * dt; py += wy * dt; }
      if (my < 0 && py <= MINY + 6) {
        // Leaning on the train right beside a door: slide into the doorway.
        const t = C.train, d = doors.find(o => Math.abs(o.x - px) <= t.doorHalfWidth + t.snapPad);
        if (d) px += KV.clamp(d.x - px, -t.slideSpeed * dt, t.slideSpeed * dt);
      }
      px += ivx * dt; py += ivy * dt;
      const decay = Math.exp(-P.impulseDecay * dt); ivx *= decay; ivy *= decay;
    }

    function collide() {
      for (const p of people) {
        const dx = px - p.x - p.ox, dy = py - p.y - p.oy, rr = P.radius + p.r, d = Math.hypot(dx, dy);
        if (d >= rr) continue;
        const nx = d ? dx / d : 0, ny = d ? dy / d : 1, ov = rr - d, heavy = p.bag || p.kind === 'run';
        const s = heavy ? 0 : dash > 0 ? 1 : p.share;
        p.ox -= nx * ov * s; p.oy -= ny * ov * s; p.ovx -= nx * ov * s * CR.shoveKick; p.ovy -= ny * ov * s * CR.shoveKick;
        px += nx * ov * (1 - s); py += ny * ov * (1 - s);
        if (heavy) { ivx = nx * knock + (p.kind === 'run' ? Math.sign(p.vx) * knock * 0.6 : 0); ivy = ny * knock; dash = 0; svx = svy = 0; }
        else if (dash <= 0) contactT = P.contactSeconds;
        bump(p, heavy);
      }
      for (const v of vendors) {
        const cx = KV.clamp(px, v.x - v.w / 2, v.x + v.w / 2), cy = KV.clamp(py, v.y - v.h / 2, v.y + v.h / 2);
        const dx = px - cx, dy = py - cy, d = Math.hypot(dx, dy);
        if (d >= P.radius) continue;
        if (d) { px += dx / d * (P.radius - d); py += dy / d * (P.radius - d); }
        else py += (py >= v.y ? 1 : -1) * (v.h / 2 + P.radius - Math.abs(py - v.y));
        contactT = P.contactSeconds; dash = 0; svx = svy = 0;
      }
      px = KV.clamp(px, 10, W - 10); py = KV.clamp(py, MINY, H - 14);
      if (coin && Math.hypot(coin.x - px, coin.y - py) < C.coin.radius) {
        coins += coin.v; floats.push({ s: '+' + KV.inr(coin.v), x: KV.clamp(coin.x, 30, W - 30), y: coin.y - 14, t: 1, size: 14 }); KV.sfx('coin'); coin = null;
      }
    }

    function updatePeople(dt) {
      const Wt = C.waiters;
      for (const p of people) {
        p.ovx += (-CR.spring * p.ox - CR.damping * p.ovx) * dt; p.ovy += (-CR.spring * p.oy - CR.damping * p.ovy) * dt;
        p.ox += p.ovx * dt; p.oy += p.ovy * dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.kind === 'lane') { if (p.x > W + 30) p.x -= W + 60; else if (p.x < -30) p.x += W + 60; }
        else if (p.kind === 'out') { p.left -= Math.abs(p.vy) * dt; if (p.left <= 0) p.dead = true; }
        else if (p.kind === 'run') { if (p.x < -40 || p.x > W + 40) p.dead = true; }
        else if (p.kind === 'wait' && phase === 'open' && (p.enterT -= dt) <= 0) {
          const dx = p.door.x - p.x, dy = PLAT + 4 - p.y, d = Math.hypot(dx, dy) || 1;
          p.x += dx / d * Wt.enterSpeed * dt; p.y += dy / d * Wt.enterSpeed * dt;
          if (p.y <= PLAT + 9) { p.dead = true; if (!sq || sq.door !== p.door) p.door.pack = Math.min(C.pack.max, p.door.pack + 1); }
        }
      }
      people = people.filter(p => !p.dead);
      for (const v of vendors) { v.x += v.vx * dt; if (v.x < 34 || v.x > W - 34) { v.vx *= -1; v.x = KV.clamp(v.x, 34, W - 34); } }
      for (const q2 of alightQ) {
        if ((q2.t -= dt) > 0) continue;
        people.push(person({ kind: 'out', share: C.alight.share, x: q2.x + rand(-8, 8), y: PLAT + 4, vx: rand(-16, 16), vy: C.alight.speed * rand(0.85, 1.15), r: C.alight.radius, left: C.alight.travel }));
      }
      alightQ = alightQ.filter(q2 => q2.t > 0);
      if (runQ && (runQ.t -= dt) <= 0) {
        const R = C.runner;
        people.push(person({ kind: 'run', x: runQ.dir > 0 ? -20 : W + 20, y: runQ.y, vx: runQ.dir * R.speed, r: R.radius, shirt: '#f5b700' }));
        say(pick(RUNNER), runQ.dir > 0 ? 80 : W - 80, runQ.y - 22, 1.2);
        runQ = null;
      }
    }

    function updatePhase(dt) {
      const before = phaseT; phaseT -= dt;
      if (phase === 'arrive' && phaseT <= 0) {
        if (shedTrain) { phase = 'hold'; phaseT = C.shed.holdSeconds; toast = { s: 'Car shed! Yeh nahi rukegi.', t: 1.6 }; KV.sfx('bad'); }
        else openDoors();
      } else if (phase === 'hold' && phaseT <= 0) { phase = 'depart'; phaseT = C.train.departSeconds; }
      else if (phase === 'open') {
        for (const d of doors) d.outT -= dt;
        if (phaseT <= 0) missTrain();
        else if (Math.ceil(before) !== Math.ceil(phaseT) && phaseT < 3) KV.sfx('tick');
      } else if (phase === 'depart' && phaseT <= 0) {
        if (boarded) { station++; boarded = false; if (station >= goal) finish(); else setupStation(); }
        else if (mode === 'endless' && misses >= C.endless.lives) finish();
        else if (shedTrain) { shedTrain = false; callTrain(); }
        else { phase = 'gap'; phaseT = C.train.missWaitSeconds; }
      } else if (phase === 'gap' && phaseT <= 0) callTrain();
    }

    function tryDoor() {
      const d = phase === 'open' && doorAt();
      if (!d) return;
      if (d.outT > 0) { if (!d.told) { d.told = true; say(pick(OUT_BUMPS), d.x, PLAT + 30, 1.1); } return; }
      if (needFor(d) <= 0) return board(d);
      sq = { door: d, need: needFor(d), done: 0 }; px = d.x; py = MINY; target = null; moveId = null; pend = null; dash = 0; ivx = ivy = svx = svy = 0;
      says = []; say(INSIDE[0], d.x, 18, 0.8);
    }

    function update(dt) {
      animT += dt;
      if (card) { if ((card.t -= dt) <= 0) card = null; return; }
      clockT += dt;
      if (clockT >= limit) return finish();
      contactT -= dt; bumpCd -= dt; dashCd -= dt; shake = Math.max(0, shake - 30 * dt);
      if (toast && (toast.t -= dt) <= 0) toast = null;
      if (ann && (ann.t += dt) > C.announceSeconds + 4) ann = null;
      for (const f of floats) { f.t -= dt; f.y -= 30 * dt; }
      for (const f of says) f.t -= dt;
      for (const r of rings) r.t -= dt;
      floats = floats.filter(f => f.t > 0); says = says.filter(f => f.t > 0); rings = rings.filter(r => r.t > 0);

      updatePeople(dt);
      updatePhase(dt);
      if (ended) return;
      if (!boarded && !sq) { movePlayer(dt); collide(); tryDoor(); }

      const sc = score.toLocaleString('en-IN');
      if (mode === 'endless') return api.hud([['Late marks', misses + ' / ' + C.endless.lives, misses >= C.endless.lives - 1], ['Stations', station], ['Score', sc]]);
      const hm = m => Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0'), end = C.clock.startMinute + 90;
      api.hud([['Clock', hm(Math.floor(end - limit + clockT)) + ' / ' + hm(end), limit - clockT <= C.clock.warnSeconds], ['Stations', isFinite(goal) ? station + ' / ' + goal : station], ['Score', sc]]);
    }

    function trainOffset() {
      const t = C.train;
      if (phase === 'arrive') { const k = KV.clamp(phaseT / t.arriveSeconds, 0, 1); return (W + 60) * k * k * k; }
      if (phase === 'depart') { const k = 1 - KV.clamp(phaseT / t.departSeconds, 0, 1); return -(W + 60) * k * k; }
      return phase === 'gap' ? null : 0;
    }

    function drawTracks() {
      ctx.fillStyle = '#2b2622'; ctx.fillRect(0, 0, W, PLAT);
      ctx.fillStyle = '#4a3d30'; for (let x = 6; x < W; x += 24) ctx.fillRect(x, 14, 8, 52);
      ctx.fillStyle = '#9aa3a8'; ctx.fillRect(-8, 22, W + 16, 3); ctx.fillRect(-8, 56, W + 16, 3);
      if (phase === 'gap' || phase === 'arrive') {
        const s = phase === 'gap' ? 'AGLI LOCAL  ' + Math.max(1, Math.ceil(phaseT)) + ' MIN' : shedTrain ? 'CAR SHED  NOT HALTING' : DEST + '  0 MIN';
        D.rr(ctx, 76, 28, 208, 24, 5, '#0b0b0b'); D.text(ctx, s, 180, 41, 12, '#ffb020', 'center', 800);
      }
    }

    function drawDoorCrowd(d, n) {
      const shown = Math.min(3, n);
      for (let i = 0; i < shown; i++) {
        const x = d.x + (i - (shown - 1) / 2) * 11, y = 64 + (i % 2) * 2;
        ctx.fillStyle = SKINS[(i + Math.round(d.x)) % SKINS.length]; ctx.beginPath(); ctx.arc(x, y, 5.5, 0, 7); ctx.fill();
        ctx.fillStyle = '#1d1410'; ctx.beginPath(); ctx.arc(x, y - 1.5, 5.5, Math.PI, 0); ctx.fill();
      }
    }

    function drawTrain(off) {
      const open = phase === 'open', hw = C.train.doorHalfWidth;
      ctx.save(); ctx.translate(off, 0);
      D.rr(ctx, -30, 2, W + 60, TRAIN_H - 2, 8, '#efe3c2');
      ctx.fillStyle = '#e8327c'; ctx.fillRect(-30, 26, W + 60, 6);
      ctx.fillStyle = '#7a2a52'; ctx.fillRect(-30, 2, W + 60, 8);
      const edges = [-30, ...doors.map(d => d.x), W + 30];
      for (let i = 0; i < edges.length - 1; i++) {
        const a = edges[i] + (i ? hw + 7 : 8), b = edges[i + 1] - (i < edges.length - 2 ? hw + 7 : 8);
        for (let x = a; x + 20 <= b; x += 26) { D.rr(ctx, x, 38, 20, 18, 3, '#274a5c'); ctx.fillStyle = '#efe3c2'; ctx.fillRect(x, 46, 20, 2); }
      }
      doors.forEach(d => {
        const dx = d.x;
        if (d.fc) { D.rr(ctx, dx - hw, 11, hw * 2, 14, 3, '#c9302c'); D.text(ctx, 'FIRST', dx, 19, 9, '#fff1cf', 'center', 800); }
        if (!open) {
          D.rr(ctx, dx - hw, 34, hw * 2, TRAIN_H - 34, 3, '#9aa3a8');
          ctx.fillStyle = '#5d676d'; ctx.fillRect(dx - 1, 34, 2, TRAIN_H - 34);
          return;
        }
        const n = sq && sq.door === d ? sq.need - sq.done : needFor(d), wait = d.outT > 0;
        D.rr(ctx, dx - hw, 34, hw * 2, TRAIN_H - 34, 3, '#10202a');
        drawDoorCrowd(d, n);
        ctx.fillStyle = wait ? '#ff7a8a' : '#7dffb0'; ctx.fillRect(dx - hw, TRAIN_H - 4, hw * 2, 8);
        D.rr(ctx, dx - 15, 36, 30, 16, 4, wait ? '#ff7a8a' : n <= 2 ? '#7dffb0' : n <= 5 ? '#f5b700' : '#ff9a4a');
        D.text(ctx, wait ? 'RUKO' : n ? 'TAP ' + n : 'FREE', dx, 45, 10, '#06222a', 'center', 800);
      });
      if (shedTrain) { D.rr(ctx, 120, 10, 120, 16, 4, '#06222a'); D.text(ctx, 'CAR SHED', 180, 19, 11, '#ffb020', 'center', 800); }
      ctx.restore();
    }

    function drawPlatform() {
      ctx.fillStyle = '#b3a892'; ctx.fillRect(0, PLAT, W, H - PLAT);
      ctx.strokeStyle = 'rgba(6,34,42,.12)'; ctx.lineWidth = 1; ctx.beginPath();
      for (let x = 40; x < W; x += 40) { ctx.moveTo(x, PLAT); ctx.lineTo(x, H); }
      for (let y = PLAT + 42; y < H; y += 40) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
      ctx.stroke();
      ctx.fillStyle = '#6f6641'; ctx.fillRect(-8, PLAT + 2, W + 16, 7);
      if (phase === 'open') { ctx.fillStyle = phaseT < 1.5 ? '#ff5d73' : '#f5b700'; ctx.fillRect(-8, PLAT + 2, 8 + W * KV.clamp(phaseT / halt, 0, 1), 7); }
      // Door markers: regulars know exactly where the door stops.
      const hw = C.train.doorHalfWidth, pulse = phase === 'arrive' && !shedTrain ? 0.35 + 0.25 * Math.sin(clockT * 9) : 0.22;
      for (const d of doors) {
        ctx.fillStyle = 'rgba(245,183,0,' + pulse + ')'; ctx.fillRect(d.x - hw, PLAT + 10, hw * 2, 14);
        ctx.fillStyle = 'rgba(6,34,42,.35)'; for (let x = d.x - hw + 4; x < d.x + hw - 3; x += 9) ctx.fillRect(x, PLAT + 10, 3, 14);
      }
      D.rr(ctx, 146, 572, 68, 32, 4, '#7d7566');
      ctx.fillStyle = '#5f594d'; for (let y = 578; y < H; y += 7) ctx.fillRect(148, y, 64, 2);
      D.rr(ctx, 8, 572, 126, 22, 4, '#f5b700'); D.rr(ctx, 11, 575, 120, 16, 2, '#06222a');
      D.text(ctx, stationName(station).toUpperCase(), 71, 584, 11, '#f5b700', 'center', 800);
      if (isFinite(limit)) D.text(ctx, 'OFFICE: ' + Math.max(0, Math.ceil(limit - clockT)) + ' MIN', W - 10, 584, 11, 'rgba(6,34,42,.6)', 'right', 800);
      if (own.app && phase === 'arrive' && !shedTrain) for (const d of doors) {
        const n = needFor(d);
        D.rr(ctx, d.x - 17, PLAT + 28, 34, 15, 4, n <= 2 ? '#7dffb0' : n <= 5 ? '#f5b700' : '#ff9a4a'); D.text(ctx, n ? 'TAP ' + n : 'FREE', d.x, PLAT + 36, 9, '#06222a', 'center', 800);
      }
      if (F.rain) { ctx.fillStyle = 'rgba(30,70,100,.16)'; ctx.fillRect(-8, PLAT + 9, W + 16, H); }
      if (coin) {
        ctx.fillStyle = '#8a6a00'; ctx.beginPath(); ctx.arc(coin.x, coin.y + 1.5, 8, 0, 7); ctx.fill();
        ctx.fillStyle = '#f5b700'; ctx.beginPath(); ctx.arc(coin.x, coin.y, 8, 0, 7); ctx.fill();
        D.text(ctx, String(coin.v), coin.x, coin.y + 1, 9, '#06222a', 'center', 800);
      }
    }

    function drawPerson(p) {
      const x = p.x + p.ox, y = p.y + p.oy;
      if (p.kind === 'out') ctx.globalAlpha = KV.clamp(p.left / 50, 0, 1);
      if (p.bag) {
        const s = p.vx < 0 ? 1 : -1;
        D.rr(ctx, x + s * 3 - 9, y - 9, 18, 22, 4, '#2d4f8f'); D.rr(ctx, x + s * 3 - 9, y - 2, 18, 4, 0, '#f5b700');
        D.person(ctx, x - s * 5, y, p.shirt, null, p.skin);
      } else D.person(ctx, x, y, p.shirt, null, p.skin);
      if (p.kind === 'run') { ctx.fillStyle = 'rgba(255,241,207,.7)'; for (let i = 1; i <= 3; i++) ctx.fillRect(x - Math.sign(p.vx) * (10 + i * 8), y - 6 + i * 4, 6, 2); }
      ctx.globalAlpha = 1;
    }

    function drawVendor(v) {
      D.rr(ctx, v.x - v.w / 2, v.y - v.h / 2, v.w, v.h, 4, '#7a4a22'); D.rr(ctx, v.x - v.w / 2 + 3, v.y - v.h / 2 + 3, v.w - 6, v.h - 6, 3, '#e9c46a');
      ctx.fillStyle = '#1b1a17'; ctx.beginPath(); ctx.arc(v.x - v.w / 2 + 6, v.y + v.h / 2, 4, 0, 7); ctx.arc(v.x + v.w / 2 - 6, v.y + v.h / 2, 4, 0, 7); ctx.fill();
      D.text(ctx, v.cry, v.x, v.y + 1, 9, '#06222a', 'center', 800);
    }

    function drawPlayer() {
      const y = sq ? py - 9 * sq.done / sq.need + (sq.done % 2) : py;
      if (target && !boarded) {
        ctx.strokeStyle = 'rgba(232,50,124,.7)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(target.x, target.y, 7, 0, 7); ctx.stroke();
      }
      ctx.strokeStyle = '#fff1cf'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(px, y + 9, 13, 6, 0, 0, 7); ctx.stroke();
      D.rr(ctx, px - face * 10 - 4, y - 2, 8, 11, 2, '#06222a');
      D.person(ctx, px, y, contactT > 0 ? '#ff8fb8' : '#e8327c', clockT < 4 || phase === 'gap' ? 'YOU' : null);
    }

    function drawButton() {
      const b = DK.button, ready = dashCd <= 0, k = KV.clamp(dashCd / dkCool, 0, 1);
      const nudge = ready && !usedDhakka && contactT > 0 ? 3 * Math.abs(Math.sin(clockT * 8)) : 0;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r + nudge, 0, 7); ctx.fillStyle = ready ? '#e8327c' : 'rgba(6,34,42,.55)'; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = ready ? '#fff1cf' : 'rgba(255,241,207,.35)'; ctx.stroke();
      if (!ready) { ctx.beginPath(); ctx.arc(b.x, b.y, b.r, -Math.PI / 2, -Math.PI / 2 + (1 - k) * Math.PI * 2); ctx.strokeStyle = '#f5b700'; ctx.stroke(); }
      D.text(ctx, sq ? 'TAP!' : 'DHAKKA', b.x, b.y + 1, sq ? 14 : 11, '#fff1cf', 'center', 800);
    }

    function drawAnnouncement() {
      if (!ann) return;
      const x0 = 8, w = 276, y0 = 546;
      D.rr(ctx, x0, y0, w, 20, 4, '#0b0b0b');
      ctx.save(); ctx.beginPath(); ctx.rect(x0 + 4, y0, w - 8, 20); ctx.clip();
      ctx.font = '800 11px "Baloo 2", system-ui, sans-serif';
      if (!ann.w) ann.w = ctx.measureText(ann.s).width;
      const speed = (ann.w + w) / (C.announceSeconds + 3.6);
      D.text(ctx, ann.s, calm ? x0 + 8 : x0 + w - ann.t * speed, y0 + 11, 11, '#ffb020', 'left', 800);
      ctx.restore();
    }

    function drawOverlays() {
      if (runQ && runQ.t <= C.runner.warnSeconds) {
        const x = runQ.dir > 0 ? 4 : W - 74;
        D.rr(ctx, x, runQ.y - 11, 70, 22, 5, !calm && Math.floor(clockT * 10) % 2 ? '#ff5d73' : '#f5b700');
        D.text(ctx, 'SIDE! SIDE!', x + 35, runQ.y + 1, 11, '#06222a', 'center', 800);
      }
      if (F.rain) {
        ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = 1; ctx.beginPath();
        for (let i = 0; i < 46; i++) { const x = (i * 97 + animT * 90) % (W + 40) - 20, y = (i * 53 + animT * 560) % H; ctx.moveTo(x, y); ctx.lineTo(x + 3, y + 11); }
        ctx.stroke();
      }
      for (const r of rings) { ctx.globalAlpha = r.t / 0.3; ctx.strokeStyle = '#fff1cf'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(r.x, r.y, dkRadius * (1 - r.t / 0.3 * 0.7), 0, 7); ctx.stroke(); ctx.globalAlpha = 1; }
      for (const f of says) {
        ctx.globalAlpha = KV.clamp(f.t / 0.3, 0, 1);
        ctx.font = '800 11px "Baloo 2", system-ui, sans-serif';
        const w = ctx.measureText(f.s).width + 12;
        D.rr(ctx, f.x - w / 2, f.y - 9, w, 18, 6, 'rgba(255,241,207,.92)'); D.text(ctx, f.s, f.x, f.y + 1, 11, '#06222a', 'center', 800);
        ctx.globalAlpha = 1;
      }
      for (const f of floats) D.text(ctx, f.s, f.x, f.y, f.size || 20, '#06222a', 'center', 800);
      if (sq) D.banner(ctx, 'TAP! TAP!  ' + (sq.need - sq.done) + ' more to squeeze in', W, 124, calm || Math.floor(clockT * 6) % 2 ? '#e8327c' : '#06222a');
      else if (mode === 'level' && li === 0 && station < C.hintStations && !boarded) {
        const at = phase === 'open' && doorAt();
        if (!moved) D.banner(ctx, 'Tap a door to walk to it. Drag to steer.', W, 470);
        else if (at && at.outT > 0) D.banner(ctx, 'Ruko! Let them get off first', W, 124);
        else if (phase === 'open' && py < 220) D.banner(ctx, 'Stand IN the doorway, then tap to squeeze', W, 124);
        else if (phase === 'open' && contactT > 0 && !usedDhakka) D.banner(ctx, 'Stuck? Hit DHAKKA', W, 470);
      }
      drawAnnouncement();
      drawButton();
      if (toast) D.banner(ctx, toast.s, W, 18);
    }

    function draw() {
      ctx.save();
      if (shake > 0) {
        // Overscan so the shaken frame never leaves a stale strip at the canvas edge.
        ctx.translate(Math.round(KV.rand(-shake, shake)), Math.round(KV.rand(-shake, shake)));   // cosmetic: not from the seeded generator
        ctx.fillStyle = '#2b2622'; ctx.fillRect(-8, -8, W + 16, PLAT + 8);
        ctx.fillStyle = '#b3a892'; ctx.fillRect(-8, PLAT, W + 16, H - PLAT + 8);
      }
      drawTracks();
      drawPlatform();
      const off = trainOffset();
      const sprites = people.map(p => ({ y: p.y + p.oy, f: () => drawPerson(p) })).concat(vendors.map(v => ({ y: v.y, f: () => drawVendor(v) })));
      if (!boarded) sprites.push({ y: py, f: drawPlayer });
      sprites.sort((a, b) => a.y - b.y).forEach(s => s.f());
      if (off != null) drawTrain(off);
      drawOverlays();
      ctx.restore();
      if (card) drawCard();
    }

    // The goal, shown before the first train: where to, how long, what is new, what the stars need.
    function drawCard() {
      const n = v => v.toLocaleString('en-IN'), cx = W / 2;
      ctx.fillStyle = 'rgba(6,34,42,.72)'; ctx.fillRect(0, 0, W, H);
      D.rr(ctx, 22, 150, W - 44, 268, 12, '#f5b700'); D.rr(ctx, 26, 154, W - 52, 260, 9, '#06222a');
      const t = (s, y, size, col) => D.text(ctx, s, cx, y, size, col || '#fff1cf', 'center', 800);
      if (L) {
        const info = LEVELS[li];
        t('LEVEL ' + (li + 1) + ' OF ' + NL + '  \u00b7  ' + info[1].toUpperCase(), 176, 11, '#f5b700');
        t(info[0], 204, 24);
        t(route[0] + ' to ' + route[route.length - 1], 232, 15, '#f5b700');
        t(goal + ' stations before 9:30. You have ' + limit + ' minutes.', 258, 12);
        D.rr(ctx, 40, 276, W - 80, 66, 8, '#0b4a55');
        t('NEW: ' + info[3].toUpperCase(), 291, 11, '#7dffb0'); t(info[4][0], 310, 12); t(info[4][1], 327, 12);
        t('2 stars ' + n(L.stars[0]) + '   \u00b7   3 stars ' + n(L.stars[1]), 362, 12, '#f5b700');
      } else if (mode === 'daily') {
        t('DAILY LOCAL  \u00b7  ' + day, 176, 11, '#f5b700'); t('Aaj Ki Local', 204, 24);
        t('From ' + stationName(0), 232, 15, '#f5b700'); t('Same train for everyone today.', 262, 12);
        t(limit + ' minutes. As many stations as you can.', 282, 12);
        t(dMods.rain ? 'Forecast: baarish.' : 'Forecast: dhoop, paseena.', 312, 12, '#7dffb0');
        t('Best today: ' + n(save.daily && save.daily.day === day ? save.daily.best : 0), 362, 12, '#f5b700');
      } else {
        t('ENDLESS LOCAL', 176, 11, '#f5b700'); t('Virar Se Churchgate', 204, 24);
        t('...aur wapas. Roz.', 232, 15, '#f5b700'); t('No clock. Miss ' + C.endless.lives + ' trains and HR calls.', 262, 12);
        t('Every station is worse than the last.', 282, 12);
        t('Best run: ' + n(save.endless), 362, 12, '#f5b700');
      }
      if (Math.floor(animT * 2.5) % 2 === 0 || calm) t('Tap to start', 394, 13, '#7dffb0');
    }

    if (api.probe) api.probe(() => ({ px, py, phase, phaseT, doors, people, vendors, sq, dashCd, station, score, boarded, runQ, coin, target }));
    setupStation();
    const loop = KV.loop(dt => { if (!ended) update(dt); if (!ended) draw(); });
    return {
      destroy() {
        loop.stop(); keys.dispose();
        g.canvas.removeEventListener('pointerdown', onDown); g.canvas.removeEventListener('pointermove', onMove);
        g.canvas.removeEventListener('pointerup', onUp); g.canvas.removeEventListener('pointercancel', onUp);
        g.canvas.remove();
      }
    };
  }

  // ---------- versus: rivals or a friend on the same platform, racing for the same doors ----------
  const RIVALS = [
    { name: 'Earphone Chintu', tag: 'CHINTU', grade: 'Easy', shirt: '#35b37a', habit: 'Stops to watch reels in the middle of the platform.' },
    { name: 'Tiffin Tai', tag: 'TAI', grade: 'Medium', shirt: '#8a5ad0', habit: 'Picks one door. If you are in it, she moves you.' },
    { name: '8:14 Wale Kaka', tag: 'KAKA', grade: 'Hard', shirt: '#fff1cf', habit: 'Lets you do the pushing, then takes your door.' }
  ];
  const EXTRAS = [{ name: 'Reel Wala Monty', tag: 'MONTY', shirt: '#2fa3a0' }, { name: 'Backpack Bunty', tag: 'BUNTY', shirt: '#7fae3a' }];
  const VS_STEAL = ['Meri jagah!', 'Side ho jao!', 'Yeh door mera hai!', 'Thank you, aage badho!'], VS_OUCH = ['Arre!', 'Oye!', 'Dhakka kisne diya?!'];
  const PLACE = ['1ST', '2ND', '3RD', '4TH'];
  // The rival and the number of rivals live inside the seed, so a challenge link brings back the same opponents.
  const vsSetup = seed => ({ mode: 'versus', seed, lvl: Math.floor(seed % 9 / 3), n: seed % 3 + 1 });
  const vsSeed = (lvl, n) => Math.floor(Math.random() * 4e8) * 9 + lvl * 3 + n - 1;
  function vsRivals(lvl, n) {
    let spare = 0;
    return [lvl, lvl - 1, lvl - 2].slice(0, n).map((l, i) => {
      const k = Math.max(0, l);
      return Object.assign({ brainIndex: k }, RIVALS[k], i && l < 0 ? EXTRAS[spare++] : null);
    });
  }

  // The match itself, with no drawing and no clock of its own. crew: [{ brain }] where brain is null for a person.
  function vsSim(C, o) {
    const V = C.versus, P = C.player, DK = C.dhakka, CR = C.crowd, T = C.train, G = o.duel ? V.duel : V.solo, W = 360, PLAT = 78, MINY = PLAT + 10;
    let rnd = null;
    const rand = (a, b) => a + rnd() * (b - a);
    const S = { station: 0, phase: 'arrive', phaseT: 0, openT: 0, doors: [], people: [], vendors: [], runQ: null, order: [], ev: [], over: false, time: 0, MINY };
    const emit = (k, d) => S.ev.push(Object.assign({ k }, d));
    const crew = S.crew = o.crew.map((c, i) => Object.assign({ i, x: 0, y: 0, score: 0, firsts: 0, steals: 0 }, c));
    const last = () => S.station === V.stations - 1, spots = crew.length > 3 ? T.doors : C.twoDoors;   // fewer doors than people, always
    let alightQ = [], ticks = 0;
    const person = e => Object.assign({ kind: 'lane', shirt: SHIRTS[Math.floor(rnd() * SHIRTS.length)], skin: SKINS[Math.floor(rnd() * SKINS.length)], r: CR.radius, share: CR.share, vx: 0, vy: 0, ox: 0, oy: 0, ovx: 0, ovy: 0, bag: false }, e);

    function setup() {
      rnd = mulberry(hash(o.seed + ':' + S.station));
      const s = V.diff + S.station * V.ramp, span = W + 60;
      S.people = []; S.vendors = []; S.order = []; alightQ = [];
      const cart = S.station >= V.vendorFrom ? 1 + Math.floor(rnd() * (G.lanes - 2)) : -1;
      for (let l = 0; l < G.lanes; l++) {
        const y = CR.laneTop + l * CR.laneGap, dir = rnd() < 0.5 ? -1 : 1;
        if (l === cart) { S.vendors.push({ x: rand(60, W - 60), y, w: C.vendor.w, h: C.vendor.h, vx: dir * rand(C.vendor.speed[0], C.vendor.speed[1]), cry: VENDOR_CRIES[Math.floor(rnd() * VENDOR_CRIES.length)] }); continue; }
        const n = Math.min(CR.perLaneMax, Math.floor(CR.perLaneStart + s * CR.perLaneStep + rnd())), v = dir * rand(CR.speed[0], CR.speed[1]), gap = span / n, off = rnd() * gap;
        for (let i = 0; i < n; i++) S.people.push(person({ x: -30 + (off + i * gap + rand(-0.18, 0.18) * gap) % span, y: y + rand(-CR.jitterY, CR.jitterY), vx: v }));
      }
      const walkers = S.people.slice();
      for (let i = 0; i < Math.min(V.bags, walkers.length); i++) Object.assign(walkers.splice(Math.floor(rnd() * walkers.length), 1)[0], { bag: true, r: C.bag.radius, shirt: '#d9d2c0' });
      const light = Math.floor(rnd() * spots.length);
      S.doors = spots.map((x, i) => ({
        i, x: x + rand(-T.doorJitter, T.doorJitter), outT: 0, holder: null, aboard: [],
        pack: KV.clamp(Math.round(rand(V.pack[0], V.pack[1]) + S.station * V.packPerStation) - (i === light ? V.lightDoor : 0), 1, V.packMax)
      }));
      S.doors.forEach(d => { for (let i = Math.round(rand(V.waiters[0], V.waiters[1])); i > 0; i--) S.people.push(person({ kind: 'wait', door: d, share: C.waiters.share, x: d.x + rand(-22, 22), y: PLAT + rand(26, 58), enterT: 0 })); });
      const R = C.runner;
      S.runQ = rnd() < V.runner ? { t: rand(R.delay[0], R.delay[1]) + R.warnSeconds, y: CR.laneTop + (1 + Math.floor(rnd() * (G.lanes - 2))) * CR.laneGap + CR.laneGap / 2, dir: rnd() < 0.5 ? -1 : 1 } : null;
      // Starting spots rotate, so nobody owns the good one.
      crew.forEach((a, i) => {
        const slot = (i + S.station + o.seed % crew.length) % crew.length;
        Object.assign(a, {
          x: crew.length > 1 ? G.spread[0] + slot * (G.spread[1] - G.spread[0]) / (crew.length - 1) : W / 2, y: G.startY, mx: 0, my: 0, target: null, dirX: 0, dirY: -1, face: 1,
          ivx: 0, ivy: 0, contactT: 0, dash: 0, dashCd: 0, stun: 0, immune: 0, hold: null, taps: 0, tapT: 0, boarded: false, stole: null, blocked: false, phone: 0
        });
      });
      S.phase = 'arrive'; S.phaseT = V.arriveSeconds; S.openT = 0;
      crew.forEach(a => { if (a.brain) wake(a); });   // only once everybody is standing in place
      emit('station', { last: last() });
    }

    // ----- what anybody on the platform can do -----
    function board(a) {
      const d = a.hold, place = S.order.length, early = Math.max(0, V.haltSeconds - S.openT);
      const pts = Math.round((V.points[place] + early * V.perSecondEarly + (a.stole === d ? V.stealBonus : 0)) * (last() ? V.lastMultiplier : 1));
      a.boarded = true; a.hold = null; a.target = null; a.score += pts; if (!place) a.firsts++;
      d.holder = null; d.aboard.push(a); d.pack = Math.min(V.packMax, d.pack + V.packAfter); S.order.push(a);
      S.phaseT = Math.min(S.phaseT, V.whistleSeconds);
      emit('board', { a, d, place, pts });
    }
    S.tap = a => {
      if (!a.hold || a.tapT > 0 || a.stun > 0) return;
      a.tapT = V.tapGap; a.taps++; a.hold.pack--;
      emit('tap', { a });
      if (a.hold.pack <= 0) board(a);
    };
    S.dhakka = a => {
      if (a.hold) return S.tap(a);
      if (a.boarded || a.dashCd > 0 || a.stun > 0) return;
      // A shove aimed roughly at a rival goes at that rival.
      let near = null, nd = V.stealReach;
      for (const b of crew) { if (b === a || b.boarded) continue; const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy); if (d < nd && (a.dirX * dx + a.dirY * dy) > 0.3 * d) { near = b; nd = d; } }
      if (near) { const d = nd || 1; a.dirX = (near.x - a.x) / d; a.dirY = (near.y - a.y) / d; }
      a.dash = DK.seconds; a.dashCd = V.coolSeconds;
      emit('dash', { a });
      for (const p of S.people) {
        if (p.bag || p.kind === 'run') continue;
        const dx = p.x + p.ox - a.x, dy = p.y + p.oy - a.y, d = Math.hypot(dx, dy);
        if (d < DK.radius && d > 0) { p.ovx += dx / d * DK.impulse; p.ovy += dy / d * DK.impulse; }
      }
    };
    function hit(a, b) {
      a.dash = 0;
      if (b.immune > 0) return;
      const d = b.hold, side = Math.sign(b.x - a.x) || Math.sign(a.dirX) || (a.i % 2 ? 1 : -1);
      b.stun = V.stun; b.immune = V.stun + V.immune; b.dash = 0;
      if (d) {   // thrown out of the doorway: whatever they already pushed in stays pushed in
        b.hold = null; d.holder = null; b.ivx = side * V.knock; b.ivy = V.knockDown;
        a.stole = d; a.steals++; a.target = { x: d.x, y: MINY, door: d };
      } else { b.ivx = a.dirX * V.knock; b.ivy = a.dirY * V.knock; }
      emit('hit', { a, b, d });
    }

    function move(a, dt) {
      a.stun -= dt; a.immune -= dt; a.contactT -= dt; a.dashCd -= dt; a.tapT -= dt; a.blocked = false;
      if (a.hold) return;
      let mx = 0, my = 0;
      if (a.stun <= 0) {
        if (a.mx || a.my) { mx = a.mx; my = a.my; }
        else if (a.target) {
          const dx = a.target.x - a.x, dy = a.target.y - a.y, d = Math.hypot(dx, dy);
          if (d >= 3) { mx = dx / d; my = dy / d; } else if (a.target.door) my = -1; else if (!a.target.keep) a.target = null;
        }
      }
      const m = Math.hypot(mx, my);
      if (m) { a.dirX = mx / m; a.dirY = my / m; if (mx) a.face = Math.sign(mx); }
      if (a.dash > 0) { a.dash -= dt; a.x += a.dirX * DK.speed * dt; a.y += a.dirY * DK.speed * dt; }
      else if (m) { const sp = P.speed * (a.contactT > 0 ? P.pushFactor : 1); a.x += a.dirX * sp * dt; a.y += a.dirY * sp * dt; }
      if (my < 0 && a.y <= MINY + 6) { const d = S.doors.find(q => Math.abs(q.x - a.x) <= T.doorHalfWidth + T.snapPad); if (d) a.x += KV.clamp(d.x - a.x, -T.slideSpeed * dt, T.slideSpeed * dt); }
      a.x += a.ivx * dt; a.y += a.ivy * dt;
      const k = Math.exp(-P.impulseDecay * dt); a.ivx *= k; a.ivy *= k;
    }

    function collide(a) {
      if (a.hold) return;
      for (const p of S.people) {
        const dx = a.x - p.x - p.ox, dy = a.y - p.y - p.oy, rr = P.radius + p.r, d = Math.hypot(dx, dy);
        if (d >= rr) continue;
        const nx = d ? dx / d : 0, ny = d ? dy / d : 1, ov = rr - d, heavy = p.bag || p.kind === 'run', s = heavy ? 0 : a.dash > 0 ? 1 : p.share;
        p.ox -= nx * ov * s; p.oy -= ny * ov * s; p.ovx -= nx * ov * s * CR.shoveKick; p.ovy -= ny * ov * s * CR.shoveKick;
        a.x += nx * ov * (1 - s); a.y += ny * ov * (1 - s);
        if (heavy) { a.ivx = nx * P.knock + (p.kind === 'run' ? Math.sign(p.vx) * P.knock * 0.6 : 0); a.ivy = ny * P.knock; a.dash = 0; emit('bump', { a, bag: p.bag }); }
        else if (a.dash <= 0) a.contactT = P.contactSeconds;
      }
      for (const v of S.vendors) {
        const cx = KV.clamp(a.x, v.x - v.w / 2, v.x + v.w / 2), cy = KV.clamp(a.y, v.y - v.h / 2, v.y + v.h / 2), dx = a.x - cx, dy = a.y - cy, d = Math.hypot(dx, dy);
        if (d >= P.radius) continue;
        if (d) { a.x += dx / d * (P.radius - d); a.y += dy / d * (P.radius - d); } else a.y += (a.y >= v.y ? 1 : -1) * (v.h / 2 + P.radius - Math.abs(a.y - v.y));
        a.contactT = P.contactSeconds; a.dash = 0;
      }
      for (const b of crew) {
        if (b === a || b.boarded) continue;
        const dx = a.x - b.x, dy = a.y - b.y, rr = P.radius * 2 + 2, d = Math.hypot(dx, dy);
        if (d >= rr) continue;
        if (a.dash > 0) { hit(a, b); if (a.dash <= 0) continue; }
        const nx = d ? dx / d : a.i < b.i ? -1 : 1, ny = d ? dy / d : 0, s = b.hold ? 1 : 0.5;
        a.x += nx * (rr - d) * s; a.y += ny * (rr - d) * s;
        if (!b.hold) { b.x -= nx * (rr - d) * 0.5; b.y -= ny * (rr - d) * 0.5; } else a.blocked = true;
        a.contactT = P.contactSeconds;
      }
      a.x = KV.clamp(a.x, 10, W - 10); a.y = KV.clamp(a.y, MINY, G.floor);
    }

    function enter(a) {
      if (S.phase !== 'open' || a.hold || a.stun > 0 || a.y > MINY + 3) return;
      const d = S.doors.find(q => Math.abs(q.x - a.x) <= T.doorHalfWidth);
      if (!d || d.outT > 0 || d.holder) return;
      d.holder = a; a.hold = d; a.x = d.x; a.y = MINY; a.dash = 0; a.ivx = a.ivy = 0; a.tapT = 0; a.target = null;
      emit('hold', { a, d });
      if (d.pack <= 0) board(a);
    }

    // ----- rivals: they look, wait a human beat, then press the same buttons -----
    function look() {
      return {
        open: S.phase === 'open', doors: S.doors.map(d => ({ pack: d.pack, holder: d.holder, out: S.phase !== 'open' || d.outT > 0 })),
        crew: crew.filter(b => !b.boarded).map(b => ({ b, x: b.x, y: b.y })),
        heavy: S.people.filter(p => p.bag).map(p => ({ x: p.x, y: p.y, r: p.r })).concat(S.vendors.map(v => ({ x: v.x, y: v.y, r: v.w / 2 })))
      };
    }
    function wake(a) {
      const b = a.brain;
      a.rnd = mulberry(hash(o.seed + ':' + S.station + ':' + a.i));
      a.bias = S.doors.map(() => a.rnd() * b.noise); a.aim = (a.rnd() * 2 - 1) * b.aim; a.goal = -1; a.seen = look();
      a.thinkT = b.react * (1 + a.rnd() * 0.4); a.pushT = 0; a.pauseT = b.pause ? b.pause[0] * a.rnd() + 0.4 : Infinity;
    }
    function think(a, dt) {
      const b = a.brain, r = a.rnd;
      if (b.pause) {
        if (a.phone > 0) a.phone -= dt;
        else if ((a.pauseT -= dt) <= 0) { a.phone = b.pauseSeconds; a.pauseT = b.pause[0] + r() * (b.pause[1] - b.pause[0]); emit('phone', { a }); }
        if (a.phone > 0) { a.target = null; a.thinkT = Math.max(a.thinkT, 0.05); return; }
      }
      if (a.hold) {
        if (a.held !== a.hold) { a.held = a.hold; a.pushT = b.react * (0.7 + r() * 0.5); }
        if ((a.pushT -= dt) <= 0) { a.pushT = (0.75 + r() * 0.5) / b.tap; S.tap(a); }
        return;
      }
      a.held = null;
      if ((a.thinkT -= dt) > 0) return;
      a.thinkT = b.react * (0.8 + r() * 0.4);
      const v = a.seen; a.seen = look();
      let best = -1, bc = Infinity;
      S.doors.forEach((d, i) => {
        const q = v.doors[i], mine = Math.hypot(d.x - a.x, MINY - a.y);
        let c = mine / P.speed + q.pack / b.tap + a.bias[i] - (i === a.goal ? b.stick * 0.4 : 0);
        for (const z of v.crew) if (z.b !== a && (q.holder === z.b || Math.hypot(d.x - z.x, MINY - z.y) < mine)) c += b.aware * (q.holder === z.b && a.dashCd <= 0 ? 0.4 : 1);
        if (c < bc) { bc = c; best = i; }
      });
      a.goal = best;
      const d = S.doors[best], q = v.doors[best], close = a.y < MINY + 60;
      let tx = d.x + (close ? 0 : a.aim), ty = MINY, door = d;
      if (b.sideStand && q.out) { const s = a.x < d.x ? -1 : 1; tx = d.x + s * (T.doorHalfWidth + T.snapPad + 4); door = null; }   // the regular lets them get off first
      if (r() < b.avoid) for (const h of v.heavy) if (h.y < a.y && a.y - h.y < 75 && Math.abs(h.x - a.x) < h.r + 16) { tx = KV.clamp(h.x + (a.x < h.x ? -1 : 1) * (h.r + 24), 14, W - 14); ty = h.y; door = null; break; }
      a.target = { x: tx, y: ty, door, keep: true };
      if (a.dashCd > 0) return;
      const foe = q.holder && q.holder !== a && v.crew.find(z => z.b === q.holder);
      if (foe && Math.hypot(foe.x - a.x, foe.y - a.y) < V.stealReach && q.pack <= b.stealAt) { if (r() < b.barge) { const n = Math.hypot(foe.x - a.x, foe.y - a.y) || 1; a.dirX = (foe.x - a.x) / n; a.dirY = (foe.y - a.y) / n; S.dhakka(a); } }
      else if (a.contactT > 0 && !close && a.y < G.startY - 40 && r() < b.jam) S.dhakka(a);
    }

    function crowd(dt) {
      for (const p of S.people) {
        p.ovx += (-CR.spring * p.ox - CR.damping * p.ovx) * dt; p.ovy += (-CR.spring * p.oy - CR.damping * p.ovy) * dt;
        p.ox += p.ovx * dt; p.oy += p.ovy * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.kind === 'lane') { if (p.x > W + 30) p.x -= W + 60; else if (p.x < -30) p.x += W + 60; }
        else if (p.kind === 'out') { if ((p.left -= Math.abs(p.vy) * dt) <= 0) p.dead = true; }
        else if (p.kind === 'run') { if (p.x < -40 || p.x > W + 40) p.dead = true; }
        else if (S.phase === 'open' && (p.enterT -= dt) <= 0 && !p.door.holder) {
          const dx = p.door.x - p.x, dy = PLAT + 4 - p.y, d = Math.hypot(dx, dy) || 1;
          p.x += dx / d * C.waiters.enterSpeed * dt; p.y += dy / d * C.waiters.enterSpeed * dt;
          if (p.y <= PLAT + 9) { p.dead = true; p.door.pack = Math.min(V.packMax, p.door.pack + 1); }
        }
      }
      S.people = S.people.filter(p => !p.dead);
      for (const v of S.vendors) { v.x += v.vx * dt; if (v.x < 34 || v.x > W - 34) { v.vx *= -1; v.x = KV.clamp(v.x, 34, W - 34); } }
      for (const q of alightQ) if ((q.t -= dt) <= 0) S.people.push(person({ kind: 'out', share: C.alight.share, x: q.x + rand(-8, 8), y: PLAT + 4, vx: rand(-16, 16), vy: C.alight.speed * rand(0.85, 1.15), left: C.alight.travel }));
      alightQ = alightQ.filter(q => q.t > 0);
      if (S.runQ && (S.runQ.t -= dt) <= 0) { const q = S.runQ; S.people.push(person({ kind: 'run', x: q.dir > 0 ? -20 : W + 20, y: q.y, vx: q.dir * C.runner.speed, r: C.runner.radius, shirt: '#f5b700' })); S.runQ = null; }
    }

    S.step = dt => {
      if (S.over) return;
      S.time += dt;
      crowd(dt);
      S.phaseT -= dt;
      if (S.phase === 'arrive' && S.phaseT <= 0) {
        S.phase = 'open'; S.phaseT = V.haltSeconds; emit('open');
        S.doors.forEach(d => {
          const n = Math.round(rand(C.alight.perDoor[0], C.alight.perDoor[1]));
          for (let i = 0; i < n; i++) alightQ.push({ t: (i + rnd() * 0.6) * V.alightSeconds / n, x: d.x });
          d.outT = V.alightSeconds + 0.15;
          S.people.filter(p => p.kind === 'wait' && p.door === d).forEach((p, i) => { p.enterT = d.outT + (i + 1) * C.waiters.enterGap; });
        });
      } else if (S.phase === 'open') {
        S.openT += dt; for (const d of S.doors) d.outT -= dt;
      } else if (S.phase === 'depart' && S.phaseT <= 0) {
        S.station++;
        if (S.station >= V.stations) { S.station = V.stations - 1; S.over = true; return; }
        return setup();
      }
      // Everyone takes turns at being settled first, so a tie at the door does not always go to the same person.
      const turn = ticks++ % crew.length, live = crew.slice(turn).concat(crew.slice(0, turn)).filter(a => !a.boarded);
      if (S.phase !== 'depart') {
        for (const a of live) { if (a.brain) think(a, dt); }
        for (const a of live) if (!a.boarded) move(a, dt);
        for (const a of live) if (!a.boarded) collide(a);
        for (const a of live) if (!a.boarded) enter(a);
      }
      if (S.phase === 'open' && (S.phaseT <= 0 || crew.every(a => a.boarded))) {
        S.phase = 'depart'; S.phaseT = V.departSeconds;
        crew.forEach(a => { a.hold = null; }); S.doors.forEach(d => { d.holder = null; });
        emit('depart', { left: crew.filter(a => !a.boarded) });
      }
    };
    setup();
    return S;
  }

  // The match on screen: input, drawing, sounds and the result.
  function versus(stage, api, save, q) {
    const C = api.config, V = C.versus, DK = C.dhakka, T = C.train, W = 360, H = 600, PLAT = 78, TRAIN_H = 74, duel = !!q.duel, G = duel ? V.duel : V.solo;
    const g = KV.makeCanvas(stage, W, H), ctx = g.ctx, B = { x: DK.button.x, y: G.startY, r: DK.button.r };
    const calm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const seed = q.seed != null ? q.seed : vsSeed(q.lvl || 0, q.n || 1), friend = !duel && api.challenge && api.challenge.seed === seed ? api.challenge : null;
    const crew = duel
      ? [{ name: 'Player 1', tag: 'P1', shirt: '#e8327c', brain: null }, { name: 'Player 2', tag: 'P2', shirt: '#2f7de0', brain: null }]
      : [{ name: 'You', tag: 'YOU', shirt: '#e8327c', brain: null }].concat(vsRivals(q.lvl, q.n).map(r => Object.assign({ brain: V.bots[r.brainIndex] }, r)));
    const S = vsSim(C, { seed, duel, crew }), me = S.crew[0];
    const line = [WESTERN, CENTRAL, HARBOUR][seed % 3], from = seed % (line.length - V.stations), name = i => line[from + i];
    let card = V.introSeconds, acc = 0, animT = 0, shake = 0, toast = null, floats = [], says = [], rings = [], ended = false, usedDhakka = false, bumpSay = 0;
    const jolt = n => { if (!calm) shake = Math.max(shake, n); };
    const say = (s, x, y, t) => { says.push({ s, x: KV.clamp(x, 62, W - 62), y, t: t || 0.9 }); if (says.length > 3) says.shift(); };
    const human = a => !a.brain;

    // ----- input: solo is the campaign's control; two players each own half the screen -----
    const sticks = new Map();
    let moveId = null, pend = null;
    const doorUnder = p => p.y <= PLAT + T.snapDepth ? S.doors.find(o => Math.abs(o.x - p.x) <= T.doorHalfWidth + T.snapPad) : null;
    const point = p => { const d = doorUnder(p); me.target = d ? { x: d.x, y: S.MINY, door: d } : { x: KV.clamp(p.x, 10, W - 10), y: KV.clamp(p.y, S.MINY, G.floor) }; };
    const shove = a => { if (a === me) usedDhakka = true; S.dhakka(a); };
    const onDown = e => {
      e.preventDefault();
      if (card) { card = 0; return; }
      const p = g.toLocal(e);
      try { g.canvas.setPointerCapture(e.pointerId); } catch (err) { /* synthetic pointer */ }
      if (duel) {
        const a = S.crew[p.x < W / 2 ? 0 : 1];
        if (a.hold) { S.tap(a); sticks.set(e.pointerId, { a, x: p.x, y: p.y, t: animT, spent: true }); return; }
        sticks.set(e.pointerId, { a, x: p.x, y: p.y, t: animT, kx: 0, ky: 0 });
        return;
      }
      if (me.hold) return S.tap(me);
      if (me.boarded) return;
      if (Math.hypot(p.x - B.x, p.y - B.y) <= B.r + 6) return shove(me);
      const over = doorUnder(p), at = me.target && me.target.door;
      // Someone is in the door you want: the same mashing thumb gives them a dhakka.
      if (at && at.holder && at.holder !== me && (!over || over === at) && Math.hypot(at.x - me.x, S.MINY - me.y) < V.stealReach) return shove(me);
      if (S.phase === 'open' && at && !over) { pend = { id: e.pointerId, x: p.x, y: p.y }; return; }
      moveId = e.pointerId; point(p);
    };
    const onMove = e => {
      const p = g.toLocal(e), s = sticks.get(e.pointerId);
      if (s) {
        const dx = p.x - s.x, dy = p.y - s.y, d = Math.hypot(dx, dy);
        if (s.spent && d < T.dragSlop) return;
        if (d > G.stickSlop) { s.spent = false; s.drag = true; s.kx = dx / d; s.ky = dy / d; if (d > 40) { s.x += dx * (1 - 40 / d); s.y += dy * (1 - 40 / d); } }
        return;
      }
      if (card || me.hold || me.boarded) return;
      if (pend && e.pointerId === pend.id) { if (Math.hypot(p.x - pend.x, p.y - pend.y) < T.dragSlop) return; moveId = pend.id; pend = null; }
      if (e.pointerId === moveId) point(p);
    };
    const onUp = e => {
      const s = sticks.get(e.pointerId);
      if (s) { sticks.delete(e.pointerId); if (!s.drag && !s.spent && e.type === 'pointerup' && animT - s.t <= G.tapSeconds) shove(s.a); }
      if (e.pointerId === moveId) moveId = null;
      if (pend && e.pointerId === pend.id) pend = null;
    };
    g.canvas.style.touchAction = 'none';
    const wires = [['pointerdown', onDown], ['pointermove', onMove], ['pointerup', onUp], ['pointercancel', onUp]];
    wires.forEach(([n, f]) => g.canvas.addEventListener(n, f));
    const keys = KV.keys(k => {
      if (card) { card = 0; return; }
      if (duel) {
        if (k === ' ' || k === 'f') shove(S.crew[0]); else if (k === 'enter' || k === '/' || k === 'shift') shove(S.crew[1]);
        else if (k === 'w' && S.crew[0].hold) S.tap(S.crew[0]); else if (k === 'arrowup' && S.crew[1].hold) S.tap(S.crew[1]);
      } else if (k === ' ' || k === 'shift' || k === 'x') shove(me);
      else if (me.hold && (k === 'arrowup' || k === 'w' || k === 'enter')) S.tap(me);
    });
    function steer() {
      const k = keys.down, on = (...n) => n.some(x => k.has(x)) ? 1 : 0;
      const sets = duel ? [[['d'], ['a'], ['s'], ['w']], [['arrowright'], ['arrowleft'], ['arrowdown'], ['arrowup']]] : [[['arrowright', 'd'], ['arrowleft', 'a'], ['arrowdown', 's'], ['arrowup', 'w']]];
      sets.forEach((z, i) => {
        const a = S.crew[i]; a.mx = on(...z[0]) - on(...z[1]); a.my = on(...z[2]) - on(...z[3]);
        if (a.mx || a.my) a.target = null;
        for (const s of sticks.values()) if (s.a === a && s.drag) { a.mx = s.kx; a.my = s.ky; }
      });
    }

    function react(e) {
      const a = e.a, x = a && KV.clamp(a.x, 40, W - 40);
      if (e.k === 'station') { moveId = pend = null; for (const s of sticks.values()) s.drag = false; says = []; if (e.last) { toast = { s: 'Last station: double points!', t: 2.2 }; KV.sfx('coin'); } }
      else if (e.k === 'open') KV.sfx('tick');
      else if (e.k === 'tap') { if (human(a)) { KV.sfx('tap'); jolt(2); } }
      else if (e.k === 'dash') { rings.push({ x: a.x, y: a.y, t: 0.3 }); if (human(a)) { KV.sfx('tap'); jolt(2); } }
      else if (e.k === 'phone') say('Ek reel aur...', a.x, a.y - 34);
      else if (e.k === 'hit') {
        if (human(a) || human(e.b)) { KV.sfx(human(e.b) && !duel ? 'bad' : 'good'); jolt(6); }
        say(KV.pick(e.d ? VS_STEAL : VS_OUCH), e.d ? a.x : e.b.x, (e.d ? a.y : e.b.y) + (e.d ? 34 : -34), 1);
      } else if (e.k === 'bump') { if (human(a) && bumpSay <= 0) { bumpSay = 0.8; say(KV.pick(e.bag ? BAG_BUMPS : BUMPS), a.x, a.y - 34); KV.sfx('bad'); jolt(4); } }
      else if (e.k === 'board') {
        floats.push({ s: PLACE[e.place] + ' +' + e.pts, x, y: PLAT + 34 + e.place * 4, t: 1.4, c: a.shirt });
        if (human(a)) { KV.sfx(e.place ? 'good' : 'coin'); if (!e.place && !toast) toast = { s: duel ? a.tag + ' sabse pehle!' : KV.pick(BOARDED), t: 1.4 }; }
        else if (!e.place) KV.sfx('tick');
      } else if (e.k === 'depart') {
        const out = e.left.filter(human);
        if (out.length) { toast = { s: duel ? out.map(b => b.tag).join(', ') + ' reh gaya!' : KV.pick(MISSED), t: 1.3 }; KV.sfx('bad'); jolt(4); }
      }
    }

    function update(dt) {
      animT += dt;
      if (card) { if (!duel) card = Math.max(0, card - dt); hud(); return; }
      shake = Math.max(0, shake - 30 * dt); bumpSay -= dt;
      if (toast && (toast.t -= dt) <= 0) toast = null;
      for (const f of floats) { f.t -= dt; f.y += 14 * dt; }
      for (const f of says) f.t -= dt;
      for (const r of rings) r.t -= dt;
      floats = floats.filter(f => f.t > 0); says = says.filter(f => f.t > 0); rings = rings.filter(r => r.t > 0);
      steer();
      for (acc += dt; acc >= V.step && !S.over; acc -= V.step) S.step(V.step);
      S.ev.splice(0).forEach(react);
      hud();
      if (S.over) finish();
    }
    function hud() {
      const st = ['Station', (S.station + 1) + ' / ' + V.stations, S.station === V.stations - 1];
      if (duel) return api.hud([['P1 pink', S.crew[0].score], st, ['P2 blue', S.crew[1].score]]);
      const top = S.crew.slice(1).sort((a, b) => b.score - a.score)[0];
      api.hud([st, ['You', me.score], friend ? ['Friend', friend.score, me.score < friend.score] : [top.tag, top.score, top.score > me.score]]);
    }

    function finish() {
      if (ended) return; ended = true;
      const rank = S.crew.slice().sort((a, b) => b.score - a.score || b.firsts - a.firsts || a.i - b.i), win = rank[0], tie = rank[1].score === win.score;
      const stats = rank.map((a, i) => [(i + 1) + '. ' + a.name, a.score + ' \u00b7 ' + a.firsts + ' first aboard']);
      queued = Object.assign({}, q, { seed: undefined });
      if (duel) {
        return api.end({ versus: true, won: true, score: win.score, display: S.crew[0].score + ' - ' + S.crew[1].score, title: tie ? 'Barabari ka kalesh' : win.name + ' wins', sub: 'Versus \u00b7 two players',
          blurb: tie ? 'Same points. Settle it on the next local.' : 'The loser carries both bags till the office.', stats, nextLabel: 'Rematch' });
      }
      const won = win === me && !tie, chief = S.crew[1];
      save.vs[won ? 'won' : 'lost'][q.lvl]++; KV.store.set(KEY, save);
      const place = rank.indexOf(me), res = { versus: true, won: friend ? me.score > friend.score : won, score: me.score, sub: 'Versus \u00b7 ' + chief.name + (q.n > 1 ? ' +' + (q.n - 1) : ''), stats, nextLabel: 'Rematch', challenge: { seed, score: me.score } };
      if (friend) {
        const d = me.score - friend.score;
        queued = { mode: 'versus', seed, lvl: q.lvl, n: q.n, ch: friend.seed + '.' + friend.score };
        Object.assign(res, { title: d > 0 ? 'You beat your friend' : d ? 'Your friend wins' : 'Dead level with your friend', nextLabel: 'Play this match again',
          blurb: 'You ' + me.score + ', friend ' + friend.score + '. ' + (d > 0 ? 'Send it back and wait for the excuses.' : d ? Math.abs(d) + ' short. Same trains, same crowd, no excuses.' : 'Nobody gets the window seat.'),
          note: won ? 'You also beat everyone on the platform.' : 'On the platform you came ' + PLACE[place].toLowerCase() + '.' });
      } else {
        Object.assign(res, { title: won ? 'Door Ka Malik' : tie && win.score === me.score ? 'Barabari ka kalesh' : place === 1 && q.n > 1 ? 'Second Aboard' : 'Platform Pe Reh Gaye',
          blurb: won ? chief.name + (q.n > 1 ? ' and company are' : ' is') + ' still explaining it to the TC.' : win.name === 'You' ? 'Same points. Settle it on the next local.' : win.name + ' got the fan-wala spot. You got the elbow.',
          note: me.steals ? 'Doors you snatched: ' + me.steals + '.' : 'A rival in your door? DHAKKA throws them out and their pushing stays done.' });
      }
      api.end(res);
    }

    // ----- drawing -----
    function drawActor(a) {
      const y = a.hold ? a.y - (a.taps % 2) * 2 : a.y, x = a.x + (a.stun > 0 && !calm ? Math.sin(animT * 50) * 2 : 0), big = 1.25;
      ctx.fillStyle = a.shirt; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.ellipse(x, y + 10, 17, 8, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = human(a) ? '#fff' : '#06222a'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(x, y + 10, 17, 8, 0, 0, 7); ctx.stroke();
      if (a.dashCd <= 0) { ctx.strokeStyle = '#f5b700'; ctx.beginPath(); ctx.ellipse(x, y + 10, 20, 10, 0, 0, 7); ctx.stroke(); }
      ctx.save(); ctx.translate(x, y); ctx.scale(big, big);
      if (a.tag === 'TAI') { D.rr(ctx, a.face * 11 - 4, -1, 8, 12, 2, '#dfe6ea'); ctx.fillStyle = '#5d676d'; ctx.fillRect(a.face * 11 - 4, 3, 8, 1.5); }
      if (a.tag === 'KAKA') { ctx.strokeStyle = '#06222a'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(a.face * 11, -7); ctx.lineTo(a.face * 11, 12); ctx.stroke(); }
      D.person(ctx, 0, 0, a.stun > 0 ? '#ff7a8a' : a.shirt, null);
      if (a.tag === 'TAI') { ctx.fillStyle = '#1d1410'; ctx.beginPath(); ctx.arc(-a.face * 6, -11, 3.5, 0, 7); ctx.fill(); }
      if (a.tag === 'KAKA') { D.rr(ctx, -7, -17, 14, 6, 2, '#fff'); ctx.fillStyle = '#6b7a8a'; ctx.fillRect(-4, -5, 8, 2); }
      if (a.brain && a.brain.pause) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-6, -8, 2.2, 0, 7); ctx.arc(6, -8, 2.2, 0, 7); ctx.fill(); if (a.phone > 0) { ctx.fillStyle = 'rgba(125,220,255,.4)'; ctx.beginPath(); ctx.arc(a.face * 9, -2, 10, 0, 7); ctx.fill(); D.rr(ctx, a.face * 9 - 3, -7, 6, 10, 1.5, '#7ddcff'); } }
      ctx.restore();
      ctx.font = '800 10px "Baloo 2", system-ui, sans-serif';
      const w = ctx.measureText(a.tag).width + 10, ty = y - 30 < PLAT ? y + 29 : y - 30;
      D.rr(ctx, x - w / 2, ty - 7, w, 14, 4, a.shirt); D.text(ctx, a.tag, x, ty + 1, 10, a.tag === 'KAKA' ? '#06222a' : '#fff', 'center', 800);
    }
    function drawPerson(p) {
      const x = p.x + p.ox, y = p.y + p.oy;
      ctx.globalAlpha = p.kind === 'out' ? KV.clamp(p.left / 50, 0, 0.85) : p.kind === 'run' || p.bag ? 1 : 0.72;   // the crowd sits back so the racers stand out
      if (p.bag) { const s = p.vx < 0 ? 1 : -1; D.rr(ctx, x + s * 3 - 9, y - 9, 18, 22, 4, '#2d4f8f'); D.rr(ctx, x + s * 3 - 9, y - 2, 18, 4, 0, '#f5b700'); D.person(ctx, x - s * 5, y, p.shirt, null, p.skin); }
      else D.person(ctx, x, y, p.shirt, null, p.skin);
      if (p.kind === 'run') { ctx.fillStyle = 'rgba(255,241,207,.7)'; for (let i = 1; i <= 3; i++) ctx.fillRect(x - Math.sign(p.vx) * (10 + i * 8), y - 6 + i * 4, 6, 2); }
      ctx.globalAlpha = 1;
    }
    function drawVendor(v) {
      D.rr(ctx, v.x - v.w / 2, v.y - v.h / 2, v.w, v.h, 4, '#7a4a22'); D.rr(ctx, v.x - v.w / 2 + 3, v.y - v.h / 2 + 3, v.w - 6, v.h - 6, 3, '#e9c46a');
      D.text(ctx, v.cry, v.x, v.y + 1, 9, '#06222a', 'center', 800);
    }
    const packCol = n => n <= 2 ? '#7dffb0' : n <= 5 ? '#f5b700' : '#ff9a4a';
    function drawGround() {
      ctx.fillStyle = '#2b2622'; ctx.fillRect(-8, -8, W + 16, PLAT + 8);
      ctx.fillStyle = '#4a3d30'; for (let x = 6; x < W; x += 24) ctx.fillRect(x, 14, 8, 52);
      ctx.fillStyle = '#9aa3a8'; ctx.fillRect(-8, 22, W + 16, 3); ctx.fillRect(-8, 56, W + 16, 3);
      ctx.fillStyle = '#b3a892'; ctx.fillRect(-8, PLAT, W + 16, H - PLAT + 8);
      ctx.strokeStyle = 'rgba(6,34,42,.12)'; ctx.lineWidth = 1; ctx.beginPath();
      for (let x = 40; x < W; x += 40) { ctx.moveTo(x, PLAT); ctx.lineTo(x, H); }
      for (let y = PLAT + 42; y < H; y += 40) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
      ctx.stroke();
      ctx.fillStyle = '#6f6641'; ctx.fillRect(-8, PLAT + 2, W + 16, 7);
      if (S.phase === 'open') { ctx.fillStyle = S.order.length ? '#ff5d73' : '#f5b700'; ctx.fillRect(-8, PLAT + 2, 8 + W * KV.clamp(S.phaseT / V.haltSeconds, 0, 1), 7); }
      for (const d of S.doors) {
        ctx.fillStyle = 'rgba(245,183,0,.4)'; ctx.fillRect(d.x - T.doorHalfWidth, PLAT + 10, T.doorHalfWidth * 2, 14);
      }
    }
    function drawTrain() {
      const k = KV.clamp(S.phase === 'arrive' ? S.phaseT / V.arriveSeconds : S.phase === 'depart' ? 1 - S.phaseT / V.departSeconds : 0, 0, 1), hold = S.phase === 'depart' ? Math.max(0, (k - 0.35) / 0.65) : 0;
      const off = S.phase === 'arrive' ? (W + 60) * k * k * k : -(W + 60) * hold * hold, hw = T.doorHalfWidth;
      ctx.save(); ctx.translate(off, 0);
      D.rr(ctx, -30, 2, W + 60, TRAIN_H - 2, 8, '#efe3c2'); ctx.fillStyle = '#e8327c'; ctx.fillRect(-30, 26, W + 60, 6); ctx.fillStyle = '#7a2a52'; ctx.fillRect(-30, 2, W + 60, 8);
      const edges = [-30, ...S.doors.map(d => d.x), W + 30];
      for (let i = 0; i < edges.length - 1; i++) for (let x = edges[i] + (i ? hw + 7 : 8), b = edges[i + 1] - (i < edges.length - 2 ? hw + 7 : 8); x + 20 <= b; x += 26) D.rr(ctx, x, 38, 20, 18, 3, '#274a5c');
      for (const d of S.doors) {
        if (S.phase !== 'open') { D.rr(ctx, d.x - hw, 34, hw * 2, TRAIN_H - 34, 3, '#9aa3a8'); ctx.fillStyle = '#5d676d'; ctx.fillRect(d.x - 1, 34, 2, TRAIN_H - 34); }
        else {
          const wait = d.outT > 0, n = Math.min(3, d.pack), pop = d.holder ? 1.25 : 1;
          D.rr(ctx, d.x - hw, 34, hw * 2, TRAIN_H - 34, 3, '#10202a');
          for (let i = 0; i < n; i++) { const x = d.x + (i - (n - 1) / 2) * 11, y = 65 + (i % 2) * 2; ctx.fillStyle = SKINS[(i + d.i) % 4]; ctx.beginPath(); ctx.arc(x, y, 5.5, 0, 7); ctx.fill(); ctx.fillStyle = '#1d1410'; ctx.beginPath(); ctx.arc(x, y - 1.5, 5.5, Math.PI, 0); ctx.fill(); }
          ctx.fillStyle = wait ? '#ff7a8a' : d.holder ? d.holder.shirt : '#7dffb0'; ctx.fillRect(d.x - hw, TRAIN_H - 4, hw * 2, 8);
          D.rr(ctx, d.x - 16 * pop, 44 - 9 * pop, 32 * pop, 18 * pop, 4, wait ? '#ff7a8a' : packCol(d.pack)); D.text(ctx, wait ? 'RUKO' : 'TAP ' + d.pack, d.x, 45, 10 * pop, '#06222a', 'center', 800);
        }
        // Who is already inside, and in what order.
        d.aboard.forEach((a, i) => { const x = d.x + (i - (d.aboard.length - 1) / 2) * 26; D.rr(ctx, x - 12, 9, 24, 15, 4, a.shirt); D.text(ctx, PLACE[S.order.indexOf(a)], x, 17, 9, a.tag === 'KAKA' ? '#06222a' : '#fff', 'center', 800); });
      }
      ctx.restore();
    }
    function drawPads() {
      ctx.fillStyle = '#06222a'; ctx.fillRect(-8, 440, W + 16, 168);
      S.crew.forEach((a, i) => {
        const x = i * 180 + 5, held = [...sticks.values()].find(s => s.a === a && s.drag);
        D.rr(ctx, x, 446, 170, 148, 12, a.shirt); D.rr(ctx, x + 4, 450, 162, 140, 9, '#0b3a46');
        const cx = x + 85, cy = 512, r = a.hold ? 38 + (a.taps % 2) * 5 : 34;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fillStyle = a.hold ? a.shirt : 'rgba(255,241,207,.12)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,241,207,.5)'; ctx.stroke();
        const k = KV.clamp(a.dashCd / V.coolSeconds, 0, 1);
        ctx.strokeStyle = '#f5b700'; ctx.beginPath(); ctx.arc(cx, cy, r + 5, -Math.PI / 2, -Math.PI / 2 + (1 - k) * Math.PI * 2); ctx.stroke();
        if (a.hold) D.text(ctx, 'TAP!', cx, cy + 1, 22, '#fff', 'center', 800);
        else if (held) { ctx.fillStyle = a.shirt; ctx.beginPath(); ctx.arc(cx + held.kx * 20, cy + held.ky * 20, 15, 0, 7); ctx.fill(); }
        else D.text(ctx, a.tag, cx, cy + 1, 20, '#fff1cf', 'center', 800);
        D.text(ctx, 'DRAG walk  \u00b7  TAP dhakka', cx, 575, 11, '#fff1cf', 'center', 800);
        D.text(ctx, String(a.score), x + 12, 463, 16, '#f5b700', 'left', 800);
      });
    }
    function drawBoard() {
      const rank = S.crew.slice().sort((a, b) => b.score - a.score || a.i - b.i), w = (W - 12) / rank.length;
      ctx.fillStyle = '#06222a'; ctx.fillRect(-8, 568, W + 16, 40);
      rank.forEach((a, i) => { D.rr(ctx, 6 + i * w + 2, 573, w - 4, 22, 5, a.shirt); const c = a.tag === 'KAKA' ? '#06222a' : '#fff'; D.text(ctx, a.tag, 6 + i * w + 9, 585, 11, c, 'left', 800); D.text(ctx, String(a.score), 6 + i * w + w - 9, 585, 13, c, 'right', 800); });
      if (me.boarded) return;
      const ready = me.dashCd <= 0, blocked = me.blocked && ready, r = B.r + (blocked && !calm ? 4 * Math.abs(Math.sin(animT * 9)) : 0);
      ctx.beginPath(); ctx.arc(B.x, B.y, r, 0, 7); ctx.fillStyle = ready ? '#e8327c' : 'rgba(6,34,42,.55)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = ready ? '#fff1cf' : 'rgba(255,241,207,.35)'; ctx.stroke();
      if (!ready) { ctx.beginPath(); ctx.arc(B.x, B.y, B.r, -Math.PI / 2, -Math.PI / 2 + (1 - KV.clamp(me.dashCd / V.coolSeconds, 0, 1)) * Math.PI * 2); ctx.strokeStyle = '#f5b700'; ctx.stroke(); }
      D.text(ctx, me.hold ? 'TAP!' : 'DHAKKA', B.x, B.y + 1, me.hold ? 14 : 11, '#fff1cf', 'center', 800);
    }
    function drawOverlays() {
      const q2 = S.runQ;
      if (S.phase === 'arrive') for (const d of S.doors) { D.rr(ctx, d.x - 23, PLAT + 8, 46, 18, 5, packCol(d.pack)); D.text(ctx, 'TAP ' + d.pack, d.x, PLAT + 18, 12, '#06222a', 'center', 800); }
      if (q2 && q2.t <= C.runner.warnSeconds) { const x = q2.dir > 0 ? 4 : W - 74; D.rr(ctx, x, q2.y - 11, 70, 22, 5, '#f5b700'); D.text(ctx, 'SIDE! SIDE!', x + 35, q2.y + 1, 11, '#06222a', 'center', 800); }
      for (const r of rings) { ctx.globalAlpha = r.t / 0.3; ctx.strokeStyle = '#fff1cf'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(r.x, r.y, DK.radius * (1 - r.t / 0.3 * 0.7), 0, 7); ctx.stroke(); ctx.globalAlpha = 1; }
      for (const f of says) { ctx.globalAlpha = KV.clamp(f.t / 0.3, 0, 1); ctx.font = '800 11px "Baloo 2", system-ui, sans-serif'; const w = ctx.measureText(f.s).width + 12; D.rr(ctx, f.x - w / 2, f.y - 9, w, 18, 6, 'rgba(255,241,207,.92)'); D.text(ctx, f.s, f.x, f.y + 1, 11, '#06222a', 'center', 800); ctx.globalAlpha = 1; }
      for (const f of floats) { ctx.font = '800 15px "Baloo 2", system-ui, sans-serif'; const w = ctx.measureText(f.s).width + 14; D.rr(ctx, KV.clamp(f.x, w / 2 + 4, W - w / 2 - 4) - w / 2, f.y - 11, w, 22, 6, '#06222a', null); D.text(ctx, f.s, KV.clamp(f.x, w / 2 + 4, W - w / 2 - 4), f.y + 1, 15, f.c === '#e8327c' ? '#ff8fb8' : f.c === '#2f7de0' ? '#8fc0ff' : '#fff1cf', 'center', 800); }
      if (!duel && !me.boarded && S.phase === 'open') {
        if (me.hold) D.banner(ctx, 'TAP! TAP!  ' + me.hold.pack + ' more', W, 440, calm || Math.floor(animT * 6) % 2 ? '#e8327c' : '#06222a');
        else if (me.blocked && !usedDhakka) D.banner(ctx, 'Door taken? Tap to give a DHAKKA', W, 440, '#e8327c');
      }
      if (S.phase === 'arrive' && !toast) D.banner(ctx, name(S.station) + (S.station ? '' : ': run!'), W, 18, '#0b0b0b', '#ffb020');
      if (toast) D.banner(ctx, toast.s, W, 18);
    }
    function drawCard() {
      const t = (s, y, size, col) => D.text(ctx, s, W / 2, y, size, col || '#fff1cf', 'center', 800);
      ctx.fillStyle = 'rgba(6,34,42,.72)'; ctx.fillRect(0, 0, W, H);
      D.rr(ctx, 22, 130, W - 44, 292, 12, '#f5b700'); D.rr(ctx, 26, 134, W - 52, 284, 9, '#06222a');
      t(friend ? 'CHALLENGE' : 'VERSUS', 156, 12, '#f5b700');
      t(friend ? 'Friend scored ' + friend.score : duel ? 'P1 vs P2' : crew[1].name, 186, 24);
      t(name(0) + ' to ' + name(V.stations - 1) + '  \u00b7  ' + V.stations + ' stations', 214, 13, '#f5b700');
      S.crew.forEach((a, i) => { const x = W / 2 + (i - (S.crew.length - 1) / 2) * 66; D.rr(ctx, x - 26, 232, 52, 66, 8, '#b3a892'); drawActor(Object.assign({}, a, { x, y: 278, dashCd: 1, stun: 0, hold: null, phone: a.brain && a.brain.pause ? 1 : 0 })); });
      t('First aboard scores most, every station.', 322, 13, '#7dffb0');
      t(duel ? 'Left half: P1. Right half: P2.' : 'Rival in your door? DHAKKA throws them out.', 344, 12);
      t(duel ? 'Drag to walk. Tap to shove and squeeze.' : 'The taps they already did stay done.', 362, 12);
      if (calm || Math.floor(animT * 2.5) % 2 === 0) t('Tap to start', 396, 14, '#7dffb0');
    }
    function draw() {
      ctx.save();
      if (shake > 0) ctx.translate(Math.round(KV.rand(-shake, shake)), Math.round(KV.rand(-shake, shake)));   // cosmetic
      drawGround();
      S.people.map(p => ({ y: p.y + p.oy, f: () => drawPerson(p) })).concat(S.vendors.map(v => ({ y: v.y, f: () => drawVendor(v) }))).sort((a, b) => a.y - b.y).forEach(s => s.f());
      if (me.target && !me.boarded && !duel) { ctx.strokeStyle = 'rgba(232,50,124,.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(me.target.x, me.target.y, 8, 0, 7); ctx.stroke(); }
      drawTrain();
      S.crew.filter(a => !a.boarded).sort((a, b) => (human(a) - human(b)) || a.y - b.y).forEach(drawActor);
      if (duel) drawPads(); else drawBoard();
      drawOverlays();
      ctx.restore();
      if (card) drawCard();
    }
    if (api.probe) api.probe(() => ({ S, me, card, seed }));
    const loop = KV.loop(dt => { if (!ended) update(dt); if (!ended) draw(); });
    return { destroy() { loop.stop(); keys.dispose(); wires.forEach(([n, f]) => g.canvas.removeEventListener(n, f)); g.canvas.remove(); } };
  }
})();
