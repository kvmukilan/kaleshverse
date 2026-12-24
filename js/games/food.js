(function () {
  const KV = window.KV;
  // id: [label, colour]
  const ING = {
    batter: ['Batter', '#f3e3b3'], masala: ['Masala', '#f0a92a'], chutney: ['Chutney', '#8ed39a'], butter: ['Butter', '#ffe36e'],
    onion: ['Pyaaz', '#e39ac4'], sambar: ['Sambar', '#ee7d4a'], cheese: ['Cheese', '#ffc24a'], podi: ['Podi', '#d98a6a']
  };
  const PAD = ['batter', 'masala', 'chutney', 'butter', 'onion', 'sambar', 'cheese', 'podi'], LOCKED = ['cheese', 'podi'];
  const DISHES = [
    { n: 'Plain Dosa', s: ['batter', 'chutney'] },
    { n: 'Butter Dosa', s: ['batter', 'butter', 'chutney'] },
    { n: 'Masala Dosa', s: ['batter', 'masala', 'chutney'] },
    { n: 'Onion Uttapam', s: ['batter', 'onion', 'sambar'] },
    { n: 'Butter Masala', s: ['batter', 'masala', 'butter', 'chutney'] },
    { n: 'Onion Masala', s: ['batter', 'onion', 'masala', 'sambar'] },
    { n: 'Double Butter', s: ['batter', 'butter', 'butter', 'chutney'] },
    { n: 'Sab Kuch Daal Do', s: ['batter', 'onion', 'masala', 'butter', 'sambar'] },
    { n: 'Cheese Dosa', s: ['batter', 'cheese', 'chutney'], premium: true },
    { n: 'Podi Dosa', s: ['batter', 'podi', 'butter'], premium: true },
    { n: 'Podi Onion', s: ['batter', 'onion', 'podi', 'sambar'], premium: true },
    { n: 'Cheese Masala', s: ['batter', 'masala', 'cheese', 'butter', 'chutney'], premium: true }
  ];
  // Bought with bachat between days; they stay for good.
  const UPGRADES = {
    chai: ['Free Cutting Chai', 'Waiting customers sip chai. Patience lasts longer.'],
    tawa: ['Doosra Tawa', 'Batter is already poured and part crisp. Every order starts one step done.'],
    board: ['Chamakta Board', 'A glowing signboard. Speed tips are doubled.'],
    mota: ['Mota Tawa', 'Thick cast iron. The golden window lasts much longer.'],
    bhopu: ['Bhopu', 'A loudspeaker. Pappu needs longer to steal, and shouting back pays.'],
    chhotu: ['Chhotu ko rakh lo', 'Your helper adds the last topping. You still watch the tawa.']
  };
  // [place, what is new today]
  const DAYS = [
    ['Gandhi Bazaar', 'Learn the tawa. Tap the order, wait for golden, then tap the tawa to serve. Today nothing burns.'],
    ['Malleshwaram 8th Cross', 'The tawa runs hot now. Leave a dosa on too long and it burns, then turns to koyla.'],
    ['Jayanagar 4th Block', 'Office crowd. Customers marked jaldi mein have little patience, and orders get longer.'],
    ['Majestic Bus Stand', 'Pappu Dosa Point opens next door. When he calls your queue, shout back.'],
    ['Koramangala 5th Block', 'Food critics drop in. Golden pays triple. Kaccha or jala earns a nasty review.'],
    ['Silk Board Junction', 'The signal lets everyone go at once. The queue arrives in bursts.'],
    ['Indiranagar 100 Feet Road', 'Bada Menu. Cheese and Podi unlock, and fancy dosas pay one and a half times.'],
    ['Chickpet Market', 'An old cylinder. The gas flares without warning and the tawa cooks twice as fast.'],
    ['KR Market, 5 am', 'Kadak orders. These customers want it extra crisp: serve late in the golden window.'],
    ['Lalbagh, Sunday', 'Flower show crowd. Everything at once, and a whole panel of critics.']
  ];
  const DAILY_PLACES = ['VV Puram Food Street', 'Chandni Chowk, Delhi', 'Juhu Chowpatty, Mumbai', 'Mylapore, Chennai', 'Charminar, Hyderabad', 'FC Road, Pune', 'Park Street, Kolkata', 'Hazratganj, Lucknow', 'MG Road, Kochi', 'Law Garden, Ahmedabad'];
  const TWISTS = { flare: 'flaring gas', kadak: 'kadak orders', burst: 'crowds in bursts', menu: 'the Bada Menu', jaldi: 'everyone in a hurry', critics: 'a busload of critics' };
  // id: [name, how to earn it]
  const BADGES = {
    bohni: ['Pehli Bohni', 'Serve your first golden dosa.'],
    haath: ['Sunehra Haath', 'Ten golden dosas in a row.'],
    koyla: ['Koyla Udyog', 'Turn three dosas to charcoal in one shift.'],
    chup: ['Pappu Chup', 'Shout Pappu down four times in a shift and lose nobody to him.'],
    critic: ['Critic Ka Dost', 'Serve a food critic a golden dosa.'],
    sabko: ['Sabko Khilaya', 'Finish a day with nobody walking away.'],
    samrat: ['Dus Din Ka Dhandha', 'Clear all ten days.'],
    hotel: ['Teen Sitara Hotel', 'Three stars on every day.'],
    raat: ['Raat Ki Rani', 'Serve forty dosas in one endless night.'],
    roz: ['Roz Ka Customer', 'Play the daily challenge on three different days.']
  };
  // [name, shirt, hair, what they say while ordering, when served, when they give up]
  const PEOPLE = [
    ['Sharma ji', '#7fb2d9', '#b9bcc0', 'Kam tel mein banana, doctor ne bola hai.', 'Bas ek aur. Doctor ko mat batana.', 'Itni der mein toh ghar pe ban jaata.'],
    ['Gym bhaiya', '#e8327c', '#1d1410', 'Bhaiya, isme protein kitna hai?', 'Cheat day hai, chalega.', 'Rehne do, kele kha lunga.'],
    ['Tiffin aunty', '#b784d6', '#3a2a22', 'Parcel karna. Chutney alag thaili mein.', 'Theek hai. Mere jaisa nahi, par theek hai.', 'Ghar jaake khud bana lungi.'],
    ['College gang', '#35b37a', '#1d1410', 'Ek dosa, chaar plate. Split karenge.', 'UPI chalega na? \u20b915-\u20b915 bhej rahe hain.', 'Chalo canteen, wahan udhaar chalta hai.'],
    ['Office intern', '#9aa7b0', '#2b1c14', 'Jaldi bhaiya, 9:30 ka standup hai.', 'Bill milega? Reimbursement ke liye.', 'Standup shuru ho gaya. Aaj bhi biscuit.'],
    ['Night-shift nurse', '#f2f2f2', '#1d1410', 'Shift khatam. Aaj ka pehla khaana hai.', 'Jeete raho. Ab seedha sona hai.', 'Bus aa gayi. Kal dekhti hoon.'],
    ['Bhookh Express rider', '#ee7d4a', '#1d1410', 'Do minute hain, agla order aa gaya.', 'Paanch star, bhaiya.', 'Order late ho raha hai, nikalta hoon.'],
    ['Tuition kids', '#f5b700', '#1d1410', 'Uncle, \u20b940 hi hain. Chhota wala bana do.', 'Mummy ko mat batana, tiffin bhi khaya tha.', 'Sir aa gaye! Bhaago!'],
    ['Morning-walk uncle', '#6cc3c0', '#d9d9d9', 'Paanch chakkar lagaye hain, ek toh banta hai.', 'Ghar pe bolna sirf nariyal paani piya.', 'Itne mein chhatha chakkar ho jaata.'],
    ['Hostel junta', '#c9a36b', '#1d1410', 'Mess mein aaj phir tinda hai. Bacha lo.', 'Khaate mein likh lo, pehli ko pakka.', 'Chal, do-minute noodles bana lete hain.'],
    ['Auto bhaiya', '#6f8a3c', '#1d1410', 'Meter chaalu hai, jaldi karo.', 'Savaari wait kar rahi hai. Dosa pehle.', 'Savaari chilla rahi hai. Baad mein.'],
    ['WFH bhaiya', '#3f6fb5', '#2b1c14', 'Call pe hoon, mute pe. Jaldi.', 'Ab bolunga network issue tha.', 'Meeting mein naam pukaar liya. Gaya.']
  ];
  const CATERER = ['Shaadi caterer', '#f5b700', '#b9bcc0', 'Kal 500 plate chahiye. Pehle sample khilao.', 'Pakka. Kal subah 6 baje, mandap ke peeche.', 'Sample hi nahi mila. Pappu se baat karta hoon.'];
  const SERVED = ['Wah, ekdum crispy!', 'Paisa vasool.', 'Chutney thodi aur milegi?', 'First class, bhaiya.', 'Ghar pe aisa kyun nahi banta?', 'Kal bhi yahi time.'];
  const PALE = ['Thoda kaccha hai, bhaiya.', 'Yeh dosa hai ya roomali roti?', 'Crispy bola tha, yeh toh naram hai.', 'Jaldi ka kaam, kaccha dosa.'];
  const SOFT = ['Kadak bola tha, bhaiya. Yeh toh naram hai.', 'Aur do second rakhte toh baat banti.'];
  const BURNT = ['Yeh toh jal gaya, ustaad!', 'Koyla free mein diya kya?', 'Itna kadak? Daant tootega.', 'Smoky flavour bolke mat bechna.'];
  const CHARRED = ['Koyla ban gaya! Naya batter daalo.', 'Tawa pe hawan ho gaya. Phir se shuru.', 'Yeh ab papad bhi nahi raha. Naya banao.'];
  const WRONG = ['Arre bhaiya, yeh kya daal diya?', 'Maine yeh kab bola?', 'Dhyaan kidhar hai, ustaad?', 'Yeh kisne maanga tha?', 'Bhaiya, order dobara sun lo.'];
  const RIVAL = 'Pappu Dosa Point';
  const RIVAL_CALLS = ['Free extra chutney, idhar aao!', 'Idhar line nahi hai, seedha plate!', '\u20b910 kam, same dosa!', 'Unlimited sambar, sirf aaj!', 'Hamare yahan pankha bhi hai!'];
  const SHOUTS = ['Garam garam dosa!', 'Asli makhan, asli swaad!', 'Pehle khao, phir bolo!', 'Line chhoti hai, dosa bada hai!'];
  const REVIEWS = ['hidden gem, worth the queue', 'crisp outside, soft inside, loud all around', 'four stars, fifth one for the chutney'];
  const q = s => '\u201c' + s + '\u201d';
  // [title, blurb] from best to worst: three, two, one, zero stars
  const TITLES = [
    ['Tawa Samrat', 'The queue reaches the next gully. Pappu is updating his CV.'],
    ['Extra Chutney Legend', 'Regulars now say \u201cwahi wala\u201d and you know what they mean.'],
    ['Chhotu in Training', 'Dosas were round-ish, galla was light-ish. Kal phir try karna.'],
    ['Pappu Ka Best Customer', 'Half your queue ate next door. So did you.']
  ];
  // How each topping lands on the dosa: [count, spread as % of dosa size]
  const TOP = { masala: [1, 0], chutney: [1, 0], sambar: [1, 0], butter: [1, 14], onion: [7, 30], cheese: [9, 28], podi: [14, 32] };
  const RAW = [246, 235, 198], GOLD = [226, 160, 70], DEEP = [196, 122, 44], CHAR = [58, 34, 22];
  const PHASE = { none: 'Batter daalo', pale: 'Kaccha', gold: 'Golden', burnt: 'Jal raha hai' };
  const mix = (a, b, f) => 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * KV.clamp(f, 0, 1))).join(',') + ')';
  const STAR = n => [0, 1, 2].map(i => '<i class="food-star' + (i < n ? ' food-on' : '') + '"></i>').join('');

  // ---------- saved progress: one object, sanitised on load, kept in memory when storage is unavailable ----------
  const KEY = 'g:food:save';
  let S = null, pending = null;
  function load() {
    if (S) return S;
    const N = KV.config.food.levels.length, raw = KV.store.get(KEY, null), o = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
    const num = (v, max) => { v = Math.floor(Number(v)); return isFinite(v) && v > 0 ? Math.min(v, max) : 0; };
    const list = (v, ok) => (Array.isArray(v) ? v : []).filter((x, i, a) => typeof x === 'string' && ok[x] && a.indexOf(x) === i);
    const per = (v, max) => Array.from({ length: N }, (_, i) => num(Array.isArray(v) ? v[i] : 0, max));
    const d = o.daily && typeof o.daily === 'object' ? o.daily : {};
    S = {
      v: 1, played: o.played === true, unlocked: Math.max(1, num(o.unlocked, N)), stars: per(o.stars, 3), best: per(o.best, 1e7),
      bachat: num(o.bachat, 1e7), ups: list(o.ups, UPGRADES), ach: list(o.ach, BADGES), endless: num(o.endless, 1e8),
      daily: { day: typeof d.day === 'string' ? d.day.slice(0, 10) : '', best: num(d.best, 1e8), days: num(d.days, 1e5) }
    };
    // A day is only open if the one before it has a star.
    for (let i = 1; i < S.unlocked; i++) if (!S.stars[i - 1]) { S.unlocked = i; break; }
    if (S.stars.some(Boolean) || S.unlocked > 1) S.played = true;
    return S;
  }
  const save = () => KV.store.set(KEY, S);
  const starTotal = () => load().stars.reduce((a, b) => a + b, 0);
  const cleared = () => { const s = load(); return s.stars[s.stars.length - 1] > 0; };
  const dayKey = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  // Small seeded generator so the daily challenge deals the same shift to everyone.
  function seeded(str) {
    let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return () => { h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }

  KV.games.food = {
    name: 'Dosa Stall Kalesh', deva: '\u0921\u094b\u0938\u093e',
    tagline: 'One tawa, ten days across Bengaluru, zero patience. Feed the queue before it walks next door.',
    how: ['Tap ingredients in the order on the ticket. The dosa crisps on your tawa while you work.', 'Tap the tawa to serve. Golden pays full plus tip, kaccha pays less, burnt pays peanuts.', 'A wrong tap costs patience and your streak. Tap another customer to cook theirs first.', 'Earn stars to open the next day. Spend your bachat on upgrades between days.'],
    controls: 'Tap, or keys 1 to 8. Tawa or Enter serves. Arrow keys switch customer. Space shouts.',
    scoreLabel: 'earned', money: true, skipIntro: true,
    progress() { const s = load(), n = s.stars.length; return s.played ? (cleared() ? 'All ' + n + ' days' : 'Day ' + Math.min(s.unlocked, n) + ' of ' + n) + ' \u00b7 ' + starTotal() + ' stars' : ''; },
    stars() { return starTotal(); },
    create(stage, api) {
      const C = api.config, N = C.levels.length;
      load();
      const root = KV.el('div', 'food-root');
      stage.appendChild(root);
      let run = null;
      const owned = id => S.ups.includes(id);
      const nextUp = () => C.upgrades.order.find(id => !owned(id));
      const canAfford = () => { const u = nextUp(); return !!u && S.bachat >= C.upgrades.price[u]; };
      const btn = (cls, html, fn) => { const b = KV.el('button', cls, html); b.type = 'button'; if (fn) b.addEventListener('click', fn); return b; };
      const dayName = i => 'Day ' + (i + 1) + ', ' + DAYS[i][0];

      // ---------- menu screens (home, day card, upgrades, badges) ----------
      const menu = KV.el('div', 'food-menu'); root.appendChild(menu);
      function screen(nodes, focus) {
        menu.hidden = false; menu.innerHTML = ''; menu.append(...nodes); menu.scrollTop = 0;
        api.hud([['Bachat', KV.inr(S.bachat)], ['Stars', starTotal() + ' / ' + N * 3], ['Days open', Math.min(S.unlocked, N) + ' of ' + N]]);
        if (focus) focus.focus({ preventScroll: true });
      }
      function unlockLine() {
        const u = nextUp(); if (!u) return 'Every upgrade bought. The stall is fully loaded.';
        const need = C.upgrades.price[u] - S.bachat;
        return need > 0 ? KV.inr(need) + ' more bachat for ' + UPGRADES[u][0] + '.' : UPGRADES[u][0] + ' is affordable now.';
      }

      function showHome() {
        const cur = Math.min(S.unlocked, N) - 1, all = cleared(), today = S.daily.day === dayKey();
        const endlessOpen = S.unlocked > C.meta.endlessAfter || all;
        const go = all ? btn('btn food-go', 'Endless night shift<small>Best ' + KV.inr(S.endless) + '</small>', () => showCard('endless'))
          : btn('btn food-go', 'Continue: Day ' + (cur + 1) + '<small>' + DAYS[cur][0] + '</small>', () => showCard('day', cur));
        const grid = KV.el('div', 'food-days');
        for (let i = 0; i < N; i++) {
          const open = i < S.unlocked, b = btn('food-day' + (i === cur && !all ? ' food-cur' : ''), '<b>' + (i + 1) + '</b><span>' + (open ? STAR(S.stars[i]) : 'Locked') + '</span>', () => showCard('day', i));
          b.disabled = !open; b.setAttribute('aria-label', 'Day ' + (i + 1) + ', ' + DAYS[i][0] + (open ? ', ' + S.stars[i] + ' of 3 stars' : ', locked')); grid.appendChild(b);
        }
        const daily = btn('btn alt food-tile', 'Daily challenge<small>' + (today && S.daily.best ? 'Today\u2019s best ' + KV.inr(S.daily.best) : 'New shift today') + '</small>', () => showCard('daily'));
        const endless = btn('btn alt food-tile', 'Endless night<small>' + (endlessOpen ? S.endless ? 'Best ' + KV.inr(S.endless) : 'How long can you last?' : 'Opens after Day ' + C.meta.endlessAfter) + '</small>', () => showCard('endless'));
        endless.disabled = !endlessOpen;
        const ups = btn('btn alt food-tile' + (canAfford() ? ' food-ping' : ''), 'Upgrades<small>' + (canAfford() ? 'You can afford one!' : S.ups.length + ' of ' + C.upgrades.order.length + ' bought') + '</small>', showUps.bind(null, showHome));
        const badges = btn('btn alt food-tile', 'Badges<small>' + S.ach.length + ' of ' + Object.keys(BADGES).length + ' earned</small>', showBadges);
        const tiles = KV.el('div', 'food-tiles'); tiles.append(daily, endless, ups, badges);
        screen([KV.el('h4', '', 'Aaj kahan lagana hai?'), go, grid, tiles, KV.el('p', 'food-hint', unlockLine())], go);
      }

      function showCard(mode, lv) {
        const nodes = [];
        let start;
        if (mode === 'day') {
          const L = C.levels[lv];
          nodes.push(KV.el('p', 'food-kick', 'Day ' + (lv + 1) + ' of ' + N), KV.el('h4', '', DAYS[lv][0]), KV.el('p', 'food-new', '<b>New today</b> ' + DAYS[lv][1]),
            KV.el('p', 'food-goal', L.stars.map((t, i) => '<span><em>' + STAR(i + 1) + '</em><b>' + KV.inr(t) + '</b></span>').join('')),
            KV.el('p', 'food-hint', (S.best[lv] ? 'Your best here: ' + KV.inr(S.best[lv]) + '. ' : '') + 'One star opens the next day. Shift lasts ' + L.secs + ' seconds.'));
          start = btn('btn food-go', S.best[lv] ? 'Start again' : 'Open the stall', () => startRun('day', lv));
        } else if (mode === 'endless') {
          nodes.push(KV.el('p', 'food-kick', 'Score attack'), KV.el('h4', '', 'Endless night shift'), KV.el('p', 'food-new', '<b>The rule</b> The crowd gets faster and fussier every ' + C.endless.stepSecs + ' seconds. Lose ' + C.endless.lives + ' customers and the shutter comes down.'),
            KV.el('p', 'food-hint', S.endless ? 'Your best night: ' + KV.inr(S.endless) + '.' : 'No best yet. Set one.'));
          start = btn('btn food-go', 'Start the night', () => startRun('endless'));
        } else {
          const D = dailyPlan(), today = S.daily.day === dayKey();
          nodes.push(KV.el('p', 'food-kick', 'Daily challenge \u00b7 same shift for everyone'), KV.el('h4', '', D.place), KV.el('p', 'food-new', '<b>Today</b> ' + D.secs + ' seconds with ' + D.names.join(' and ') + '.'),
            KV.el('p', 'food-hint', today && S.daily.best ? 'Your best today: ' + KV.inr(S.daily.best) + '.' : 'Not played today. A new shift arrives every midnight.'));
          start = btn('btn food-go', 'Start today\u2019s shift', () => startRun('daily'));
        }
        const row = KV.el('div', 'food-tiles');
        row.append(btn('btn alt food-tile' + (canAfford() ? ' food-ping' : ''), 'Upgrades<small>Bachat ' + KV.inr(S.bachat) + '</small>', showUps.bind(null, () => showCard(mode, lv))), btn('btn alt food-tile', 'All days<small>Daily, endless, badges</small>', showHome));
        nodes.push(start, row, KV.el('p', 'food-hint', unlockLine()));
        screen(nodes, start);
      }

      function showUps(back) {
        const list = KV.el('div', 'food-list');
        C.upgrades.order.forEach(id => {
          const price = C.upgrades.price[id], has = owned(id);
          const b = btn('food-up' + (has ? ' food-owned' : ''), '<span><b>' + UPGRADES[id][0] + '</b><small>' + UPGRADES[id][1] + '</small></span><em>' + (has ? 'Bought' : KV.inr(price)) + '</em>', () => {
            if (owned(id) || S.bachat < price) return;
            S.bachat -= price; S.ups.push(id); save(); KV.sfx('coin'); showUps(back);
          });
          b.disabled = has || S.bachat < price; list.appendChild(b);
        });
        const done = btn('btn food-go', 'Done', back);
        screen([KV.el('h4', '', 'Upgrades'), KV.el('p', 'food-hint', 'Bachat ' + KV.inr(S.bachat) + '. ' + unlockLine()), list, done], done);
      }

      function showBadges() {
        const list = KV.el('ul', 'food-badges');
        for (const id in BADGES) list.appendChild(KV.el('li', S.ach.includes(id) ? 'food-on' : '', '<b>' + BADGES[id][0] + '</b><small>' + BADGES[id][1] + '</small>'));
        const done = btn('btn food-go', 'Done', showHome);
        screen([KV.el('h4', '', 'Badges'), list, done], done);
      }

      function dailyPlan() {
        const day = dayKey(), r = seeded('dosa' + day), keys = Object.keys(C.daily.twists);
        const a = keys.splice(Math.floor(r() * keys.length), 1)[0], b = keys[Math.floor(r() * keys.length)];
        const P = Object.assign({}, C.daily.base, C.daily.twists[a], C.daily.twists[b]);
        P.place = DAILY_PLACES[Math.floor(r() * DAILY_PLACES.length)]; P.names = [TWISTS[a], TWISTS[b]]; P.day = day; P.rnd = r;
        return P;
      }
      function endlessPlan(st) {
        const E = C.endless, v = k => { const [a, d, lim] = E[k], x = a + d * st; return d < 0 ? Math.max(lim, x) : Math.min(lim, x); };
        return {
          secs: Infinity, steps: Math.floor(v('steps')), every: v('every'), short: v('short'), pat: v('pat'), jaldi: v('jaldi'), burn: true, critics: [], rare: true,
          rival: st >= E.rivalFrom ? E.rival : null, premium: st >= E.premiumFrom ? E.premium : 0, flare: st >= E.flareFrom ? E.flare : null, kadak: st >= E.kadakFrom ? E.kadak : 0, burst: st >= E.burstFrom ? E.burst : 0
        };
      }

      // ---------- one shift ----------
      function startRun(mode, lv) {
        menu.hidden = true; menu.innerHTML = '';
        let P = mode === 'day' ? C.levels[lv] : mode === 'daily' ? dailyPlan() : endlessPlan(0);
        const rnd = P.rnd || Math.random, rand = (a, b) => a + rnd() * (b - a), pick = arr => arr[Math.floor(rnd() * arr.length)];
        const place = mode === 'day' ? DAYS[lv][0] : mode === 'daily' ? P.place : 'Night shift';
        const top = KV.el('div', 'food-top', '<b></b><div class="timer"><i></i></div>');
        const rushLabel = top.firstChild, rushFill = top.querySelector('i');
        const log = KV.el('p', 'food-log'); log.setAttribute('aria-live', 'polite');
        const queueEl = KV.el('div', 'food-queue');
        const stall = KV.el('div', 'food-stall');
        const counter = KV.el('button', 'food-counter', '<span class="food-tawa"><span class="food-dosa"></span><i></i><i></i><i></i></span><span class="food-crisp"><i></i></span><span class="food-ticket"></span>');
        counter.type = 'button'; counter.setAttribute('aria-label', 'Tawa. Serve the dosa.');
        const tawa = counter.firstChild, dosa = tawa.firstChild, meter = counter.children[1], mark = meter.firstChild, ticket = counter.lastChild;
        const rivalBtn = KV.el('button', 'food-rival'); rivalBtn.type = 'button';
        stall.append(counter, rivalBtn);
        const pad = KV.el('div', 'food-pad');
        const fx = KV.el('div', 'food-fx');
        const inner = KV.el('div', 'food-in');
        inner.append(top, log, queueEl, stall, pad); root.append(inner, fx);

        const slots = [];
        for (let i = 0; i < C.slots; i++) { const s = KV.el('div', 'food-slot'); queueEl.appendChild(s); slots.push({ el: s, c: null }); }
        const padBtns = {};
        PAD.forEach((id, i) => {
          const b = KV.el('button', 'food-ing', '<kbd>' + (i + 1) + '</kbd><span>' + ING[id][0] + '</span>');
          b.type = 'button'; b.dataset.ing = id; b.style.setProperty('--c', ING[id][1]);
          b.addEventListener('pointerdown', e => { e.preventDefault(); tap(id); });
          pad.appendChild(b); padBtns[id] = b;
        });

        const K = C.crisp, teach = mode === 'day' && lv === 0;
        const g1 = K.goldAt + (K.burnAt - K.goldAt) * (owned('mota') ? C.upgrades.motaWindow : 1), charAt = g1 + K.charAt - K.burnAt;
        let state = 'play', T = 0, spawnT = C.spawn.first, burstT = P.burst || Infinity, closeT = 0, endT = 0, ended = false, stageNo = 0, lives = C.endless.lives;
        let money = 0, tips = 0, streak = 0, bestStreak = 0, served = 0, walked = 0, stolen = 0, shouts = 0, criticsServed = 0, criticsLost = 0;
        let golden = 0, pale = 0, burnt = 0, charred = 0, tawaColor = '', tawaLabel = '', tawaPhase = '', tawaZone = '';
        let sel = null, serial = 0, criticDue = 0, criticAt = mode === 'endless' ? C.endless.criticEvery : 0, rival = null, rivalT = Infinity, lastPerson = null;
        let flareT = Infinity, flareOn = 0, hintLeft = teach ? C.hint.orders : 0, serveHint = teach ? C.hint.serves : 0, switchHints = teach || !S.played ? C.hint.switches : 0;
        let sayAt = -9, lastSec = 0, tawaFor = null, tawaDone = 0, actx = null;
        const critics = (P.critics || []).slice(), fresh = [];

        const say = (s, tone) => { log.textContent = s; log.className = 'food-log' + (tone ? ' food-' + tone : ''); sayAt = T; };
        const waiting = () => slots.filter(s => s.c).map(s => s.c).sort((a, b) => a.id - b.id);
        const kick = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
        const at = el => { const r = el.getBoundingClientRect(), o = root.getBoundingClientRect(); return { x: r.left - o.left + r.width / 2, y: r.top - o.top + r.height / 2, w: r.width }; };
        // Deterministic scatter so a dosa looks the same when you switch back to it
        const jitter = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
        const cooking = () => state === 'play' || state === 'closing';
        const allDone = c => c.done >= c.steps.length;
        const phaseOf = c => !c || !c.done ? 'none' : c.crisp < c.g0 ? 'pale' : c.crisp < g1 ? 'gold' : 'burnt';
        // With Doosra Tawa the batter is already down, but it only starts crisping once you touch the order.
        const freshStart = c => { c.done = owned('tawa') ? 1 : 0; c.crisp = owned('tawa') ? K.tawaHead : 0; c.lit = false; };

        function pop(text, el, cls, dx) {
          const p = at(el), s = KV.el('span', 'food-pop ' + cls, text);
          s.style.left = KV.clamp(p.x + (dx || 0), 56, Math.max(56, root.clientWidth - 56)) + 'px'; s.style.top = p.y + 'px';
          fx.appendChild(s); setTimeout(() => s.remove(), C.fx.popMs);
        }
        function badge(id) {
          if (S.ach.includes(id)) return;
          S.ach.push(id); fresh.push(id); save();
          pop('Badge: ' + BADGES[id][0], log, 'food-pop-badge'); KV.sfx('good');
        }

        // A short burst of filtered noise; KV.sfx has tones only.
        function sizzle() {
          if (KV.muted) return;
          try {
            actx = actx || new (window.AudioContext || window.webkitAudioContext)();
            if (actx.state === 'suspended') actx.resume();
            const len = C.fx.sizzleSeconds, n = Math.floor(actx.sampleRate * len), buf = actx.createBuffer(1, n, actx.sampleRate), d = buf.getChannelData(0);
            for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (Math.random() < 0.02 ? 1 : 0.45);
            const src = actx.createBufferSource(), hp = actx.createBiquadFilter(), g = actx.createGain(), t = actx.currentTime;
            src.buffer = buf; hp.type = 'highpass'; hp.frequency.value = 3800;
            g.gain.setValueAtTime(C.fx.sizzleVol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
            src.connect(hp).connect(g).connect(actx.destination); src.start(t);
          } catch (e) { /* audio unavailable */ }
        }

        // Switch on whatever today's plan includes. Called again whenever an endless night steps up.
        function applyPlan(first) {
          LOCKED.forEach(id => { padBtns[id].disabled = !P.premium; });
          if (P.rival && rivalT === Infinity && !rival) rivalT = rand(P.rival[0], P.rival[1]);
          if (P.flare && flareT === Infinity) flareT = rand(P.flare[0], P.flare[1]);
          if (P.burst && burstT === Infinity) burstT = P.burst;
          if (first) { root.classList.toggle('food-glowboard', owned('board')); renderRival(); }
        }

        function renderRival() {
          rivalBtn.className = 'food-rival' + (rival ? ' food-on' : '');
          rivalBtn.disabled = !rival;
          rivalBtn.innerHTML = rival
            ? '<span>Pappu: ' + q(rival.line) + '</span><b>Awaaz lagao!</b><kbd>Space</kbd><div class="timer"><i></i></div>'
            : '<small>Next door</small><span>' + RIVAL + '</span><small>' + (P.rival ? 'Quiet. For now.' : 'Shutter down.') + '</small>';
          if (rival) rival.fill = rivalBtn.querySelector('i');
        }

        function pickDish() {
          const fits = DISHES.filter(d => d.s.length <= P.steps);
          const premium = fits.filter(d => d.premium), plain = fits.filter(d => !d.premium);
          return P.premium && premium.length && rnd() < P.premium ? pick(premium) : pick(plain);
        }

        function spawn(slot) {
          const critic = criticDue > 0;
          if (critic) criticDue--;
          const rare = !critic && P.rare && serial > 3 && rnd() < C.rare.chance && !waiting().some(w => w.rare);
          const impatient = !critic && !rare && rnd() < P.jaldi;
          const kadak = !critic && rnd() < P.kadak;
          let person; do { person = pick(PEOPLE); } while (person === lastPerson || waiting().some(w => w.person === person)); lastPerson = person;
          if (rare) person = CATERER;
          const gentle = hintLeft > 0 && serial < C.hint.orders, dish = gentle ? DISHES[0] : pickDish();
          const total = (C.patience.base + C.patience.perStep * dish.s.length) * P.pat * (impatient ? C.patience.impatientMult : 1) * (owned('chai') ? C.upgrades.chaiPatience : 1) * (gentle ? C.hint.patience : 1);
          const mult = critic ? C.critic.mult : rare ? C.rare.mult : 1;
          const base = Math.round(dish.s.length * C.pay.perStep * (dish.premium ? C.pay.premiumMult : 1));
          const c = { id: ++serial, slot, dish, steps: dish.s, done: 0, crisp: 0, g0: kadak ? g1 - K.kadakWindow : K.goldAt, total, t: total, base, mult, critic, rare, kadak, impatient, person, name: critic ? 'Food critic' : person[0], low: false };
          freshStart(c);
          const el = KV.el('button', 'food-cust' + (critic || rare ? ' food-critic' : '') + (impatient ? ' food-jaldi' : '')); el.type = 'button';
          const tag = (critic || rare ? '<em>pays x' + mult + '</em>' : impatient ? '<em>jaldi mein</em>' : '') + (kadak ? '<em class="food-kadak">kadak</em>' : '');
          el.innerHTML = '<i class="food-face" style="--shirt:' + (critic ? '#06222a' : person[1]) + ';--hair:' + (critic ? '#5a3a1c' : person[2]) + '"></i>'
            + '<span class="food-body"><span class="food-who"><b>' + c.name + '</b>' + tag + '<span>' + KV.inr(base * mult) + '</span></span>'
            + '<span class="food-dish">' + dish.n + '</span><span class="food-steps"></span><span class="timer"><i></i></span></span>';
          el.addEventListener('pointerdown', () => { if (slot.c === c && sel !== c) { select(c); switchHints = 0; KV.sfx('tick'); } });
          c.el = el; c.stepsEl = el.querySelector('.food-steps'); c.fill = el.querySelector('.timer i');
          slot.c = c; slot.el.appendChild(el);
          renderSteps(c);
          if (critic) { say('A food critic has joined the queue. Golden pays triple. No pressure.', 'good'); KV.sfx('good'); }
          else if (rare) { say('Shaadi caterer: ' + q(CATERER[3]) + ' Pays four times!', 'good'); KV.sfx('good'); }
          else if (kadak && T - sayAt > C.fx.quietSeconds) say(c.name + ' wants it kadak. Serve late in the golden zone.');
          else if (T - sayAt > C.fx.quietSeconds) say(c.name + ': ' + q(person[3]));
          if (!sel) select(c);
        }

        function renderSteps(c) {
          c.stepsEl.innerHTML = c.steps.map((id, i) =>
            '<span class="' + (i < c.done ? 'food-done' : i === c.done ? 'food-next' : '') + '" data-ing="' + id + '" style="--c:' + ING[id][1] + '">' + ING[id][0] + '</span>').join('');
        }

        function addTopping(c, i, isNew) {
          const id = c.steps[i];
          if (id === 'batter') { if (isNew) { kick(tawa, 'food-sizzle'); sizzle(); } return; }
          const [count, spread] = TOP[id], nth = c.steps.slice(0, i).filter(s => s === id).length;
          for (let k = 0; k < count; k++) {
            const t = KV.el('i', 'food-t food-t-' + id + (isNew ? ' food-drop' : '')), seed = c.id * 7 + i * 13 + k;
            const a = jitter(seed, 1) * 6.283, r = spread * Math.sqrt(jitter(seed, 2)) + (count === 1 ? nth * 16 : 0);
            t.style.setProperty('--x', (Math.cos(a) * r).toFixed(1) + '%'); t.style.setProperty('--y', (Math.sin(a) * r).toFixed(1) + '%');
            t.style.setProperty('--r', Math.round(jitter(seed, 3) * 180) + 'deg'); t.style.animationDelay = (k * 12) + 'ms';
            dosa.appendChild(t);
          }
        }

        // The tawa always shows the selected customer's dosa, and only the dosa on the tawa crisps.
        function renderTawa() {
          const c = sel, same = c === tawaFor;
          if (!same) { dosa.innerHTML = ''; tawaDone = 0; tawaFor = c; }
          if (c) {
            for (let i = tawaDone; i < c.done; i++) addTopping(c, i, same);
            tawaDone = c.done;
          }
          const on = !!c && c.done > 0;
          dosa.classList.toggle('food-poured', on); tawa.classList.toggle('food-hot', on);
          for (const id of PAD) padBtns[id].classList.toggle('food-glow', !!c && cooking() && hintLeft > 0 && c.steps[c.done] === id);
          paintCrisp();
        }

        // Per-frame paint; every write is skipped unless the value changed.
        function paintCrisp() {
          const c = sel, ph = phaseOf(c), x = c && c.done ? Math.min(c.crisp / charAt, 1) : 0, g0 = c ? c.g0 : K.goldAt;
          const col = ph === 'none' || ph === 'pale' ? mix(RAW, GOLD, c && c.done ? c.crisp / g0 : 0)
            : ph === 'gold' ? mix(GOLD, DEEP, (c.crisp - g0) / (g1 - g0)) : mix(DEEP, CHAR, (c.crisp - g1) / (charAt - g1) * 1.6);
          if (col !== tawaColor) { tawaColor = col; dosa.style.backgroundColor = col; }
          mark.style.transform = 'translateX(' + (x * 100).toFixed(1) + '%)';
          const zone = (g0 / charAt * 100).toFixed(1) + '%';
          if (zone !== tawaZone) { tawaZone = zone; meter.style.setProperty('--g', zone); meter.style.setProperty('--b', (g1 / charAt * 100).toFixed(1) + '%'); }
          const ready = !!c && allDone(c) && cooking();
          const label = !c ? 'Queue khaali' : PHASE[ph] + (ready ? ph === 'pale' ? ': ruko...' : ': SERVE!' : ph === 'none' ? '' : ph === 'burnt' ? '!' : '...');
          if (label !== tawaLabel) { tawaLabel = label; ticket.textContent = label; }
          const cls = 'food-counter food-ph-' + ph + (ready ? ' food-ready' : '') + (ready && serveHint > 0 && ph !== 'pale' ? ' food-glow' : '') + (flareOn > 0 ? ' food-flare' : '');
          if (cls !== tawaPhase) { tawaPhase = cls; counter.className = cls; }
        }

        function updateCrisp(dt) {
          if (flareOn > 0) { flareOn -= dt; }
          else if (P.flare && (flareT -= dt) <= 0) {
            flareOn = P.flare[2]; flareT = rand(P.flare[0], P.flare[1]) + P.flare[2];
            say('Gas tez ho gayi! The tawa is cooking twice as fast.', 'bad'); KV.sfx('tick'); kick(tawa, 'food-sizzle');
          }
          const c = sel;
          if (c && c.done > 0 && c.lit) {
            const before = phaseOf(c);
            c.crisp += dt * (flareOn > 0 ? P.flare[3] : 1);
            // Where nothing burns (Day 1), the dosa waits at golden while you learn the serve tap.
            if (!P.burn) c.crisp = Math.min(c.crisp, (c.g0 + g1) / 2);
            if (c.crisp >= charAt) { char(c); return; }
            const now = phaseOf(c);
            if (now !== before) {
              if (now === 'gold') { KV.sfx('tick'); kick(tawa, 'food-sizzle'); if (serveHint > 0 && allDone(c)) say('Golden! Tap the tawa to serve.', 'good'); }
              else { KV.sfx('bad'); say('Dosa jal raha hai! Serve now or it turns to koyla.', 'bad'); }
            }
          }
          paintCrisp();
        }

        // Left on the tawa too long: the dosa is binned and the order starts again.
        function char(c) {
          charred++; streak = 0; c.t -= K.charPatience; freshStart(c);
          tawaFor = null; renderSteps(c); renderTawa();
          kick(tawa, 'food-shake'); kick(c.el, 'food-shake'); pop('Koyla!', tawa, 'food-pop-bad'); KV.sfx('bad');
          say(pick(CHARRED), 'bad');
          if (charred >= C.achievements.koyla) badge('koyla');
        }

        function select(c) {
          if (sel && sel.el) sel.el.classList.remove('food-sel');
          sel = c; if (c) c.el.classList.add('food-sel');
          renderTawa();
        }
        function cycle(d) {
          const list = slots.filter(s => s.c).map(s => s.c); if (list.length < 2) return;
          select(list[(list.indexOf(sel) + d + list.length) % list.length]); KV.sfx('tick');
        }
        function remove(c, how) {
          c.slot.c = null; c.el.classList.remove('food-sel'); c.el.classList.add('food-out', 'food-out-' + how); c.el.disabled = true;
          setTimeout(() => c.el.remove(), C.fx.exitMs);
          if (sel === c) { const next = waiting(); select(next.length ? next[0] : null); }
        }
        function lose() { if (mode === 'endless' && --lives <= 0 && !ended && !endT) { state = 'over'; endT = C.closing.endPause; say('Paanch customer gaye. Shutter down!', 'bad'); } }

        function tap(id) {
          if (!cooking() || ended || !sel || padBtns[id].disabled) return;
          const c = sel, want = c.steps[c.done];
          if (allDone(c)) { kick(counter, 'food-nudge'); say('Toppings ho gaye. Tap the tawa to serve!'); KV.sfx('tick'); return; }
          if (want !== id) {
            streak = 0; c.t -= C.patience.wrongTap;
            kick(c.el, 'food-shake'); kick(padBtns[id], 'food-miss'); kick(padBtns[want], 'food-tell'); kick(tawa, 'food-shake');
            pop('Galat!', padBtns[id], 'food-pop-bad'); KV.sfx('bad');
            say(pick(WRONG) + ' Next was ' + ING[want][0] + '.', 'bad'); return;
          }
          kick(padBtns[id], 'food-hit'); KV.sfx('tap');
          c.done++; c.lit = true;
          if (owned('chhotu') && c.steps.length - c.done === 1) c.done++;
          renderSteps(c); renderTawa();
          if (allDone(c) && serveHint > 0) say(phaseOf(c) === 'pale' ? 'Toppings done. Wait for golden, then tap the tawa!' : 'Golden! Tap the tawa to serve.', 'good');
        }

        function serveTap() {
          if (!cooking() || ended || !sel) return;
          const c = sel;
          if (!allDone(c)) {
            kick(counter, 'food-nudge'); KV.sfx('tick');
            say(c.done ? ING[c.steps[c.done]][0] + ' baaki hai. Toppings first, then serve.' : 'Khaali tawa serve nahi hota. Pehle batter daalo.');
            return;
          }
          serve(c);
        }
        counter.addEventListener('pointerdown', e => { e.preventDefault(); serveTap(); });

        // A folded dosa flies from the tawa to the customer's plate.
        function fly(c) {
          const a = at(tawa), b = at(c.el), d = KV.el('i', 'food-fly');
          d.style.left = a.x + 'px'; d.style.top = a.y + 'px'; d.style.background = tawaColor; fx.appendChild(d);
          const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
          if (reduce || !d.animate) { setTimeout(() => d.remove(), 200); return; }
          d.animate([{ transform: 'translate(-50%,-50%) scale(1.25) rotate(0deg)' }, { transform: 'translate(-50%,-50%) translate(' + ((b.x - a.x) * 0.5 - b.w * 0.15) + 'px,' + ((b.y - a.y) * 0.5 - 26) + 'px) scale(1) rotate(-200deg)', offset: 0.5 }, { transform: 'translate(-50%,-50%) translate(' + (b.x - a.x - b.w * 0.3) + 'px,' + (b.y - a.y) + 'px) scale(.6) rotate(-360deg)', opacity: 0.9 }], { duration: C.fx.flyMs, easing: 'ease-in' }).onfinish = () => d.remove();
        }

        function serve(c) {
          const grade = phaseOf(c), gold = grade === 'gold', mult = c.mult;
          const frac = KV.clamp(c.t / c.total, 0, 1);
          const tip = gold ? Math.round(c.base * C.pay.tipMax * frac * (owned('board') ? C.upgrades.boardTip : 1)) : 0;
          let total;
          if (gold) {
            golden++; streak++; bestStreak = Math.max(bestStreak, streak);
            total = (c.base + tip) * mult + C.pay.goldBonus + C.pay.streakBonus * Math.min(streak, C.pay.streakCap);
          } else {
            if (grade === 'burnt') { burnt++; streak = 0; } else pale++;
            total = Math.round(c.base * (grade === 'burnt' ? C.pay.burnt : C.pay.pale)) * mult;
          }
          money += total; tips += tip * mult; served++; if (hintLeft > 0) hintLeft--; if (serveHint > 0) serveHint--;
          if (c.critic) {
            if (gold) { criticsServed++; say('The critic wrote ' + q(pick(REVIEWS)) + '. +' + KV.inr(total), 'good'); badge('critic'); }
            else { criticsLost++; say('The critic wrote ' + q(grade === 'burnt' ? 'charcoal, but make it breakfast' : 'pale, like my enthusiasm') + '. Only ' + KV.inr(total) + '.', 'bad'); }
          } else if (gold) say(c.name + ': ' + q(c.rare || rnd() < C.fx.ownLineChance ? c.person[4] : pick(SERVED)) + ' +' + KV.inr(total) + (tip ? ' (tip ' + KV.inr(tip) + ')' : ''), 'good');
          else say(c.name + ': ' + q(pick(grade === 'burnt' ? BURNT : c.kadak ? SOFT : PALE)) + ' Only ' + KV.inr(total) + '.', 'bad');
          fly(c);
          pop((gold ? 'Golden +' : grade === 'burnt' ? 'Jala +' : 'Kaccha +') + KV.inr(total), c.el, gold ? 'food-pop-good' + (mult > 1 ? ' food-pop-big' : '') : 'food-pop-meh', 50);
          if (gold && streak >= 3 && streak % C.fx.streakEvery === 0) pop('Streak x' + streak + '!', tawa, 'food-pop-streak');
          KV.sfx(!gold ? (grade === 'burnt' ? 'bad' : 'tap') : mult > 1 ? 'good' : 'coin');
          if (gold) { badge('bohni'); if (streak >= C.achievements.haath) badge('haath'); }
          if (mode === 'endless' && served >= C.achievements.raat) badge('raat');
          remove(c, gold ? 'ok' : 'meh');
          if (state === 'closing' && !waiting().length) endT = C.closing.endPause;
        }

        function walkOff(c) {
          walked++; streak = 0;
          if (c.critic) { criticsLost++; say('The critic left. Review: \u201cOne star. Only queue, no dosa.\u201d', 'bad'); }
          else say(c.name + ' left: ' + q(c.person[5]), 'bad');
          KV.sfx('bad'); remove(c, 'no'); lose();
        }

        function shout() {
          if (state !== 'play' || !rival) return;
          rival = null; rivalT = rand(P.rival[2], P.rival[3]); renderRival(); shouts++;
          const line = pick(SHOUTS), pay = owned('bhopu') ? C.upgrades.bhopuPay : 0;
          money += pay;
          say('You shouted ' + q(line) + ' louder. The queue stays.' + (pay ? ' +' + KV.inr(pay) : ''), 'good');
          pop(line, rivalBtn, 'food-pop-streak', -30); kick(rivalBtn, 'food-hit'); KV.sfx('good');
          if (shouts >= C.achievements.chup && !stolen) badge('chup');
        }
        rivalBtn.addEventListener('pointerdown', e => { e.preventDefault(); shout(); });

        function updateRival(dt) {
          if (rival) {
            rival.t -= dt; rival.fill.style.transform = 'scaleX(' + Math.max(0, rival.t / rival.total) + ')';
            if (rival.t > 0) return;
            const others = waiting().filter(c => c !== sel && !c.critic), victim = others[others.length - 1] || waiting().pop();
            rival = null; rivalT = rand(P.rival[2], P.rival[3]); renderRival();
            if (victim) { stolen++; streak = 0; say(victim.name + ' walked over to ' + RIVAL + '. Dhokha!', 'bad'); KV.sfx('bad'); remove(victim, 'no'); lose(); }
          } else if (P.rival && (rivalT -= dt) <= 0) {
            if (waiting().length >= C.rival.minQueue) {
              const total = P.rival[4] * (owned('bhopu') ? C.upgrades.bhopuWindow : 1);
              rival = { t: total, total, line: pick(RIVAL_CALLS) }; renderRival(); KV.sfx('tick');
              say(RIVAL + ' is calling your queue. Tap the stall next door to shout back!', 'bad');
            } else rivalT = C.rival.retry;
          }
        }

        function finish() {
          if (ended) return; ended = true;
          const gain0 = Math.round(money * C.meta.save);
          let stars = null, title, blurb, sub, note, nextLabel, gain = gain0;
          S.played = true;
          if (mode === 'day') {
            stars = P.stars.filter(t => money >= t).length;
            const fresh3 = Math.max(0, stars - S.stars[lv]); gain += fresh3 * C.meta.starBonus;
            S.stars[lv] = Math.max(S.stars[lv], stars); S.best[lv] = Math.max(S.best[lv], money);
            if (stars > 0) S.unlocked = Math.max(S.unlocked, Math.min(N, lv + 2));
            if (stars > 0 && !walked && !stolen) badge('sabko');
            if (cleared()) badge('samrat');
            if (S.stars.every(s => s === 3)) badge('hotel');
            [title, blurb] = TITLES[3 - stars]; sub = 'Day ' + (lv + 1) + ' of ' + N + ', ' + place;
            note = stars < 3 ? KV.inr(P.stars[stars] - money) + ' short of ' + (stars + 1) + (stars ? ' stars' : ' star') + '. ' + (stars < 2 ? 'Two stars needs ' + KV.inr(P.stars[1]) + ', three needs ' : 'Three stars needs ') + KV.inr(P.stars[2]) + '.' : 'Three stars. Nothing left to prove at ' + place + '.';
          } else {
            const tiers = mode === 'endless' ? C.endless.titles : C.daily.titles, tier = tiers.findIndex(t => money >= t);
            [title, blurb] = TITLES[tier < 0 ? 3 : tier];
            if (mode === 'endless') {
              sub = 'Endless night, reached level ' + (stageNo + 1);
              note = money > S.endless ? 'New best night. Old best was ' + KV.inr(S.endless) + '.' : KV.inr(S.endless - money) + ' short of your best night.';
              S.endless = Math.max(S.endless, money);
            } else {
              const today = S.daily.day === P.day, old = today ? S.daily.best : 0;
              sub = 'Daily challenge, ' + place;
              note = old && money <= old ? KV.inr(old - money) + ' short of your best today.' : 'Today\u2019s best. Everyone got this same shift.';
              if (!today) S.daily.days++;
              S.daily = { day: P.day, best: Math.max(old, money), days: S.daily.days };
              if (S.daily.days >= C.achievements.roz) badge('roz');
            }
          }
          S.bachat += gain; save();
          const failed = mode === 'day' && stars === 0;
          if (mode === 'day' && !failed && lv + 1 < N) { nextLabel = 'Next: Day ' + (lv + 2); pending = { mode, level: lv + 1 }; }
          else if (mode === 'day' && !failed) { nextLabel = 'Endless night shift'; pending = { mode: 'endless' }; }
          else { nextLabel = failed ? 'Retry Day ' + (lv + 1) : undefined; pending = { mode, level: lv, direct: !canAfford() }; }
          const stats = [['Dosas served', served], ['Golden', golden], ['Kaccha / jale', pale + ' / ' + (burnt + charred)], ['Walked away', walked + stolen], ['Best streak', bestStreak], ['Bachat', '+' + KV.inr(gain) + ' (now ' + KV.inr(S.bachat) + ')']];
          for (const id of fresh) stats.push(['New badge', BADGES[id][0]]);
          api.end({ score: money, display: KV.inr(money), title, blurb, stars, sub, nextLabel, note: note + ' ' + unlockLine(), stats });
        }

        const keys = KV.keys(k => {
          if (ended) return;
          const n = k.length === 1 ? '12345678'.indexOf(k) : -1;
          if (n >= 0) tap(PAD[n]);
          else if (k === 'enter') serveTap();
          else if (k === ' ') shout();
          else if (k === 'arrowdown' || k === 'arrowright') cycle(1);
          else if (k === 'arrowup' || k === 'arrowleft') cycle(-1);
        });

        function hud() {
          const galla = ['Galla', KV.inr(money)];
          if (state === 'closing') api.hud([galla, ['Last orders', Math.max(0, Math.ceil(closeT)) + 's', true], ['Streak', streak ? 'x' + streak : '-']]);
          else if (mode === 'endless') api.hud([galla, ['Lives', Math.max(0, lives) + ' of ' + C.endless.lives, lives <= 2], ['Streak', streak ? 'x' + streak : '-']]);
          else {
            const left = Math.max(0, Math.ceil(P.secs - T)), time = ['Time', left + 's', left <= C.fx.lastSeconds];
            if (mode === 'daily') api.hud([galla, ['Best today', S.daily.day === P.day && S.daily.best ? KV.inr(S.daily.best) : '-'], time]);
            else { const st = P.stars.filter(t => money >= t).length; api.hud([galla, st < 3 ? [(st + 1) + (st ? ' stars at' : ' star at'), KV.inr(P.stars[st])] : ['Stars', '3 of 3'], time]); }
          }
        }

        function tickQueue(dt, hints) {
          for (const c of waiting()) {
            c.t -= dt; c.fill.style.transform = 'scaleX(' + Math.max(0, c.t / c.total) + ')';
            const low = c.t / c.total < C.patience.lowAt;
            if (low !== c.low) {
              c.low = low; c.el.classList.toggle('food-low', low);
              if (hints && low && c !== sel && switchHints > 0) { switchHints--; say(c.name + ' is about to leave. Tap their ticket to cook it first!', 'bad'); }
            }
            if (c.t <= 0 || (state === 'closing' && closeT <= 0)) walkOff(c);
          }
        }

        // The shutter comes down but nobody already in the queue is dropped: cook for them or watch them leave.
        function lastOrders() {
          state = 'closing'; closeT = C.closing.maxSeconds; endT = 0; rival = null; renderRival();
          rushLabel.textContent = 'Last orders'; rushFill.style.transform = 'scaleX(0)';
          say('Shutter aadha neeche. No new customers: finish the queue!', 'good'); KV.sfx('good'); renderTawa();
        }

        const loop = KV.loop(dt => {
          if (ended) return;
          if (endT > 0) { if ((endT -= dt) <= 0) finish(); return; }
          T += dt;
          if (state === 'closing') {
            closeT -= dt; tickQueue(dt, false); updateCrisp(dt);
            if (!waiting().length && !endT) endT = C.closing.endPause;
            hud(); return;
          }
          if (mode === 'endless') {
            const st = Math.floor(T / C.endless.stepSecs);
            if (st !== stageNo) { stageNo = st; P = endlessPlan(st); applyPlan(false); say('Raat gehri ho rahi hai. Level ' + (st + 1) + ': faster, fussier crowd.', 'good'); KV.sfx('good'); rushLabel.textContent = 'Night level ' + (st + 1); }
            rushFill.style.transform = 'scaleX(' + (1 - T / C.endless.stepSecs % 1) + ')';
            if (T >= criticAt) { criticAt += C.endless.criticEvery; criticDue++; }
          } else {
            const left = P.secs - T, sec = Math.ceil(left);
            if (sec !== lastSec) { lastSec = sec; if (sec > 0 && sec <= C.fx.lastSeconds) KV.sfx('tick'); }
            rushFill.style.transform = 'scaleX(' + Math.max(0, left / P.secs) + ')';
            while (critics.length && T >= critics[0]) { critics.shift(); criticDue++; }
          }
          tickQueue(dt, true);
          if (endT > 0) return;
          updateCrisp(dt);
          updateRival(dt);
          if (endT > 0) return;
          if (P.burst && (burstT -= dt) <= 0) {
            burstT = P.burst; const free = slots.filter(s => !s.c);
            if (free.length > 1) { free.forEach(spawn); spawnT = P.every; say('Signal chhoota! Poori bheed ek saath aa gayi.', 'bad'); KV.sfx('tick'); }
          }
          const free = slots.find(s => !s.c);
          if (free) {
            // Fast hands pull a bigger crowd: a short queue refills quicker.
            const n = waiting().length;
            spawnT = Math.min(spawnT, n ? n === 1 ? P.short : Infinity : C.spawn.whenEmpty);
            if ((spawnT -= dt) <= 0) { spawn(free); spawnT = P.every; }
          }
          hud();
          if (T >= P.secs) { if (waiting().length) lastOrders(); else finish(); }
        });
        rushLabel.textContent = mode === 'day' ? 'Day ' + (lv + 1) + ' \u00b7 ' + place : mode === 'daily' ? 'Daily \u00b7 ' + place : 'Night level 1';
        say(teach ? 'Tawa garam hai. Tap the glowing ingredient!' : mode === 'endless' ? 'Raat ki shift shuru. Lose ' + C.endless.lives + ' customers and it is over.' : place + '. Tawa garam hai, queue aa rahi hai.');
        applyPlan(true); renderTawa(); hud();
        // On short screens the pad can sit below the fold; bring the whole stall into view.
        if (root.getBoundingClientRect().bottom > innerHeight) root.scrollIntoView({ block: 'end' });

        run = { stop() { loop.stop(); keys.dispose(); if (actx) actx.close().catch(() => {}); } };
      }

      const go = pending; pending = null;
      if (go && go.direct) startRun(go.mode, go.level);
      else if (go) showCard(go.mode, go.level);
      else if (!S.played) startRun('day', 0);
      else showHome();

      return { destroy() { if (run) run.stop(); root.remove(); } };
    }
  };
})();
