(function () {
  const KV = window.KV, D = KV.draw;
  const SAY = {
    six: ['Scooter ke upar se! Chhakka!', 'Seedha agli gali mein. Six!', 'Ball chhat pe. Six, aur ball tum laoge.', 'Teesri manzil ki balcony. Six, aur ab ghanti bajani padegi.', 'Bijli ke taar ko chhoo ke gayi. Phir bhi six.'],
    four: ['Deewar pe direct. Chauka!', 'Thak! Deewar ka plaster gaya. Four.', 'Direct deewar. Chaar run pakke.', 'Chalk ke dabbe ke beech mein. Four.', 'Deewar pe laga, fielder hila bhi nahi. Chauka.'],
    three: ['Deewar door hai. Bhaag ke teen.', 'Lambi gali, lamba bhaagna. Teen run.', 'Ball rukti hi nahi. Teen le liye, saans gayi.'],
    top: ['Uthaya, par poora nahi aaya. Fielder ke aage giri, do run.', 'Top edge. Ball hawa mein ghoomi, sab chillaye \u201cchhod de!\u201d Do run.', 'Uthake maara, bijli ke taar se lag ke gir gayi. Do run.'],
    two: ['Gap mein. Bhaag ke do.', 'Fielder chappal dhoondh raha tha. Do run.', 'Fielder phone dekh raha tha. Do run.'],
    one: ['Halka sa laga. Ek run.', 'Single le liya, saans phool gayi.', 'Tuk-tuk. Ek run, sab bore ho gaye.'],
    edge: ['Kinara laga, bach gaye. Ek run.', 'Galat shot, sahi kismat. Ek run.', 'Bat ka handle laga. Ek run, haath jhanjhana gaya.'],
    caught: ['One tip, one hand. Pakad liya!', 'Ek tappa, ek haath. Out hai boss.', 'Deewar se lag ke seedha haath mein. Ek haath, out.'],
    window: ['Kaanch toota! Out, aur aunty hisaab likh rahi hain.', 'Khidki gayi. Out plus jurmana.', 'Chhann! Aunty: \u201cPapa ko bhejo shaam ko.\u201d Out.'],
    uncle: ['Ball uncle ke ghar. Out. Ball bhi gayi.', 'Uncle ke aangan mein. Ab ball nahi milegi. Out.', 'Uncle ke gamle mein. Jo maarega wahi laayega. Out.'],
    lost: ['Ball chhat pe gayi. Pol ka rule: upar gayi toh out.', 'Shot badhiya tha. Par ball chhat pe, aur seedhi kisi ke paas nahi. Out.', 'Upar se gayi. Yahan six nahi, seedha out.'],
    bowled: ['Eent udd gayi. Bowled!', 'Teeno eent gir gayi. Bowled.', 'Seedhi ball thi. Eent bikhar gayi, bowled.'],
    left: ['Balla ghumaya hi nahi. Dot ball.', 'Chhod di? Gully mein wide nahi hota. Dot.', 'Dekhte reh gaye. Dot ball.'],
    dot: ['Hawa mein balla. Dot ball.', 'Balla ghooma, ball nahi mili. Dot.', 'Miss. Wicketkeeper toh hai hi nahi, khud ball lao.']
  };
  const CLAIMS = {
    caught: ['\u201cOne tip ke baad do haath se pakda. Sabne dekha.\u201d', '\u201cBall pehle naali ko lagi thi. Naali ke baad catch nahi hota.\u201d', '\u201cBall scooter se lag ke aayi. Scooter se lagi toh dead ball.\u201d', '\u201cUsne catch chhaati se lagaya. Chhaati se lagana allowed nahi.\u201d'],
    bowled: ['\u201cYeh no-ball tha. Chappal line ke aage thi.\u201d', '\u201cMain ready nahi tha. Yeh trial ball thi.\u201d', '\u201cBowler ne haath ghumaya hi nahi. Yeh throw tha, thurra.\u201d', '\u201cEent pehle se hil rahi thi. Hawa se giri.\u201d'],
    window: ['\u201cKhidki pehle se chatki hui thi. Us pe tape laga tha.\u201d', '\u201cKaanch tootne pe sirf jurmana hota hai, out nahi. Pichhle hafte yahi rule tha.\u201d', '\u201cBall ne nahi toda. Aunty ne khidki zor se band ki thi.\u201d'],
    uncle: ['\u201cBall gate se takra ke bahar aayi. Andar gayi hi nahi.\u201d', '\u201cUncle ka ghar boundary mein count nahi hota. Naya rule.\u201d', '\u201cUncle abhi ghar pe nahi hain. Jab uncle nahi, tab out nahi.\u201d'],
    lost: ['\u201cChhat pe nahi gayi, taar pe atki hai. Abhi neeche aayegi.\u201d', '\u201cYeh rule sirf nayi ball pe lagta hai. Yeh toh purani hai.\u201d']
  };
  const YELLS = ['NOT OUT!', 'Cheating!', 'Maa kasam not out!', 'Sabne dekha!', 'Tu chup reh!', 'Pichhli baar bhi yahi kiya tha!', 'Umpire kaun hai? Koi nahi!', 'Main nahi khelta phir!', 'Apni mummy ki kasam kha!', 'Bhai tu toh unki team ka hai!', 'Replay dikhao!', 'NOT. OUT.'];
  const BOWLERS = [
    ['Chhotu', '#35b37a', 'Dheemi lollipop ball. Aaram se dekh ke maaro.'],
    ['Pintu', '#8e6bd6', 'Spin. Tappa ke baad ball rukti hai, der se ghumao.'],
    ['Bunty', '#e2742f', 'Tez daalta hai, ball skid karti hai. Jaldi ghumao.'],
    ['Bade Bhaiya', '#2f8fd0', 'College se aaye hain. Kuch bhi daal sakte hain.']
  ];
  const BREAKS = [
    'Chota Basket wala delivery bhaiya gali se nikla. Sab side ho gaye.',
    'Balcony se awaaz aayi: \u201cPaanch minute mein upar aa jao!\u201d',
    'Safed car aa gayi. Eent uthao, car nikalne do, eent wapas lagao.',
    'Sabziwala thela leke nikla. Usne bhi ek ball khelne ki zid ki.',
    'Naali mein gayi ball dho ke wapas aa gayi. Thodi bhaari ho gayi hai.',
    'Jaldi Mart ka rider galat gali mein ghus aaya. Fielder ne raasta bataya.',
    'Street light jal gayi. Matlab bas thodi der aur.',
    'Kisi ki mummy ne balcony se doodh ka packet mangwaya. Fielder gaya.',
    'Press wale bhaiya kapdon ka gatthar leke nikle. Do minute khel band.'
  ];
  // Tournament stops. Numbers live in config.levels (same order); this is the copy and the look.
  const LEVELS = [
    { p: 'Malviya Nagar', city: 'Delhi', sign: ['GALI NO. 7', 'MALVIYA NAGAR', 'NAI DILLI 110017'], wall: '#a84c34', tag: 'Ghar ki gali', twist: 'Seedha-saadha match. Chhotu ki dheemi ball, aaram se seekho.' },
    { p: 'Karol Bagh', city: 'Delhi', sign: ['GALI NO. 12', 'KAROL BAGH', 'NAI DILLI 110005'], wall: '#9a5a3c', tag: 'Naya: spin', twist: 'Pintu ki spin. Tappa ke baad ball rukti hai, der se ghumao.' },
    { p: 'Dadar', city: 'Mumbai', sign: ['CHAWL NO. 3', 'DADAR (W)', 'MUMBAI 400028'], wall: '#6f7f86', tag: 'Naya: baarish', twist: 'Monsoon. Geeli ball tappa ke baad skid karti hai, jaldi ghumao.' },
    { p: 'Khadia', city: 'Ahmedabad', sign: ['DESAI NI POL', 'KHADIA', 'AMDAVAD 380001'], wall: '#b08a4e', tag: 'Naya: six mana hai', twist: 'Pol itni patli hai ki upar gayi ball wapas nahi aati. Six maara toh OUT.' },
    { p: 'Triplicane', city: 'Chennai', sign: ['BIG STREET', 'TRIPLICANE', 'CHENNAI 600005'], wall: '#b5623c', tag: 'Naya: deewar door', twist: 'Chaudi sadak. Deewar door hai, zameen pe sirf 3 milenge. Uthana padega.' },
    { p: 'Koramangala', city: 'Bengaluru', sign: ['4TH BLOCK', 'KORAMANGALA', 'BENGALURU 560034'], wall: '#8a6a5a', tag: 'Naya: uncle umpire', twist: 'Society ke secretary uncle umpire hain. Jo bola wahi final, jhagda mana hai.' },
    { p: 'Salt Lake', city: 'Kolkata', sign: ['BLOCK CK', 'SALT LAKE', 'KOLKATA 700091'], wall: '#a3503f', tag: 'Naya: chaar fielder', twist: 'Para tournament. Chaar fielder, aur one tip one hand ke ustaad. Catch dugne.' },
    { p: 'Aminabad', city: 'Lucknow', sign: ['GALI PARCHE WALI', 'AMINABAD', 'LUCKNOW 226018'], wall: '#7d4a3a', tag: 'Naya: andhera', twist: 'Shaam ho gayi, street light ek hi hai. Ball tappa ke baad hi dikhegi.' },
    { p: 'Boring Road', city: 'Patna', sign: ['BORING ROAD', 'A. N. COLLEGE GALI', 'PATNA 800001'], wall: '#96583a', tag: 'Naya: do hi wicket', twist: 'Last man batting nahi chalega. Sirf do wicket, aur bowling tez.' },
    { p: 'Chandni Chowk', city: 'Delhi', sign: ['KINARI BAZAAR', 'CHANDNI CHOWK', 'DILLI 110006'], wall: '#8f3d2c', tag: 'Final', twist: 'Final. Paanchon over Bade Bhaiya daalenge. Kuch bhi aa sakta hai.' }
  ];
  const MODTXT = { wet: 'Geeli ball skid karegi', catchMult: 'Chaar fielder, catch dugne', dark: 'Andhera, ball der se dikhegi', noDispute: 'Uncle umpire, jhagda mana', groundRuns: 'Deewar door, zameen pe sirf 3' };
  const MODPOOL = [{ wet: true }, { catchMult: 2, fielders: 4 }, { dark: true }, { noDispute: true }, { groundRuns: 3 }];
  const UPS = [
    ['bat', 'Kashmir willow bat', 'Zameen wale shot ki timing thodi maaf.'],
    ['goli', 'Gale ki goli', 'Jhagde mein 3 tap kam lagenge.'],
    ['dua', 'Mummy ki dua', 'Fielder zyada catch chhodenge.'],
    ['grip', 'Naya grip', 'Six ki timing thodi maaf.'],
    ['chappal', 'Nayi chappal', 'Tez bhaagoge: door wala single ab do run.'],
    ['aunty', 'Aunty ko mithai', 'Har match ka pehla kaanch maaf. Not out, no fine.'],
    ['card', 'Doosra bat', 'Ek aur \u201cbat mera hai\u201d card har match.'],
    ['eent', 'Chauthi eent', 'Har match mein ek wicket zyada.']
  ];
  const ACH = [
    ['kaanch', 'Aunty ka Dushman No. 1', n => n.windows + ' kaanch tode. Aunty ne register khol liya hai.', 'Kul 5 kaanch todo'],
    ['alarm', 'Scooter Alarm Specialist', () => 'Chaar six lagataar. Scooter ab bhi baj raha hai.', 'Lagataar 4 six'],
    ['gala', 'Gala Phaad Vakeel', () => 'Ek hi match mein teen jhagde jeete.', 'Ek match mein 3 jhagde jeeto'],
    ['izzat', 'Izzatdaar Aadmi', () => 'Paanch baar chup-chaap chale gaye.', 'Kul 5 baar chup-chaap out maano'],
    ['last', 'Last Ball Hero', () => 'Aakhri ball pe six.', 'Aakhri ball pe six maaro'],
    ['tuk', 'Tuk Tuk Master', () => 'Bina ek bhi six ke match jeeta.', 'Bina six ke chase karo'],
    ['perfect', 'Timing ka Baap', () => 'Ek match mein dus PERFECT.', 'Ek match mein 10 PERFECT timing'],
    ['champ', 'Mohalla Champion', () => 'Dus mohalle, dus jeet.', 'Poora tournament jeeto'],
    ['shaam', 'Shaam Tak Batting', () => 'Endless mein 100 paar.', 'Endless mein 100 run'],
    ['god', 'Asli Gully ka God', () => 'Har match mein teen star.', 'Saare 30 star']
  ];
  const TITLES = [
    [['ka Gully God', 'Scooter ke upar se, deewar ke paar. Aunty bhi parde ke peeche se taali baja rahi hain.'], ['ka Sixer King', 'Poori gali balcony mein aa gayi thi. Kisi ne chai bhi bhijwa di.']],
    [['ka Colony Captain', 'Team bante waqt sabse pehle tumhara naam aata hai. Bat bhi tumhara ho toh aur achha.'], ['ka Opener', 'Achhe khele. Do-chaar shot aur lagte toh log video banate.']],
    [['mein Kal Batting Pakki', 'Jeet gaye, bas itna hi. Kal pehle batting milegi, naali wali fielding se bach gaye.'], ['ka Kaam Chalau Batsman', 'Target paar, izzat bachi. Style ke number agli baar.']],
    [['ka Naali Wala Fielder', 'Kal tumhe naali ke paas khada karenge. Ball nikalni bhi tumhe hai.'], ['ka Baarahvan Khiladi', 'Agle match mein tum paani pilaoge. Aur ball dhoondhoge.']]
  ];
  const ENDLESS_TITLES = [['Shaam Tak Batting Wala', 'Street light jal gayi, mummy teen baar bula chuki, aur tum ab bhi crease pe.'], ['Ek Aur Over Please', 'Achhi pari. Bowler thak gaye, tum nahi.'], ['Thodi Der Ka Mehmaan', 'Aaye, do-chaar shot maare, chale gaye.'], ['Pehle Over Ka Shikaar', 'Itni jaldi? Chalo, fielding karo.']];

  const KEY = 'g:gully:save', N = LEVELS.length;
  const num = (v, max) => (typeof v === 'number' && isFinite(v) && v > 0 ? Math.min(Math.floor(v), max) : 0);
  const list = v => (Array.isArray(v) ? v : []);
  const bag = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  // Saved progress, rebuilt field by field so missing, old or garbage values fall back to a fresh start.
  function load() {
    const o = bag(KV.store.get(KEY, null)), life = bag(o.life), daily = bag(o.daily);
    const s = { lvl: KV.clamp(num(o.lvl, N) || 1, 1, N), stars: [], best: [], coins: num(o.coins, 99999), ups: {}, ach: {}, tut: o.tut === true, done: o.done === true,
      life: { windows: num(life.windows, 9999), walks: num(life.walks, 9999) }, endless: num(o.endless, 99999),
      daily: { date: typeof daily.date === 'string' ? daily.date.slice(0, 10) : '', best: num(daily.best, 99999) } };
    for (let i = 0; i < N; i++) { s.stars[i] = i < s.lvl ? num(list(o.stars)[i], 3) : 0; s.best[i] = i < s.lvl ? num(list(o.best)[i], 9999) : 0; }
    UPS.forEach(u => { s.ups[u[0]] = bag(o.ups)[u[0]] === true; });
    ACH.forEach(a => { s.ach[a[0]] = bag(o.ach)[a[0]] === true; });
    return s;
  }
  let S = null, pending = null;
  const save = () => KV.store.set(KEY, S);
  const state = () => S || (S = load());
  const totalStars = () => state().stars.reduce((a, b) => a + b, 0);
  const started = () => { const s = state(); return s.tut || s.lvl > 1 || s.stars[0] > 0 || s.coins > 0; };
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  function seeded(str) {
    let a = 2166136261; for (let i = 0; i < str.length; i++) { a ^= str.charCodeAt(i); a = Math.imul(a, 16777619); }
    return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const starRow = n => [0, 1, 2].map(i => '<i class="star' + (i < n ? ' on' : '') + '"></i>').join('');

  KV.games.gully = {
    name: 'Gully Cricket Kalesh', deva: '\u091b\u0915\u094d\u0915\u093e',
    tagline: 'A ten-mohalla gully tournament, from Malviya Nagar to Chandni Chowk. Time your swing and survive the neighbours.',
    how: ['Chase the target. Tap when the ball reaches the chalk ring, and where you tap picks the shot.',
      'LEFT of the dotted line is the safe shot. Along the ground, good timing hits the wall for 4. A tap in the middle counts as left.',
      'RIGHT of the dotted line is the risky shot. Lofted, and only sweet timing clears the scooter for 6. Mistime it and it is aunty\u2019s window, uncle\u2019s house or a one tip, one hand catch.',
      'Disputed decision? Out-shout the fielders, walk, or play the \u201cbat mera hai\u201d card.',
      'Win matches for stars and chillar. Spend chillar in the dukaan, unlock Endless and the daily match.'],
    controls: 'Tap left or Space: ground shot. Tap right or Up arrow: lofted shot. In a dispute, keys 1 to 3 pick an option and Space shouts.',
    scoreLabel: 'runs', skipIntro: true,
    progress() { const s = state(); return started() ? (s.done ? 'Tournament jeeta' : 'Match ' + s.lvl + ' of ' + N) + ' \u00b7 ' + totalStars() + ' stars' : ''; },
    stars: () => totalStars(),

    create(stage, api) {
      const C = api.config, J = C.juice, W = 360, H = 600;
      state();
      let node = null, game = null, dead = false;
      const clear = () => { if (game) { game.stop(); game = null; } if (node) { node.remove(); node = null; } };
      const btn = (html, cls, act, fn) => { const b = KV.el('button', 'btn ' + (cls || ''), html); b.type = 'button'; b.dataset.act = act; b.addEventListener('click', () => { KV.sfx('tap'); fn(); }); return b; };
      const mount = root => { clear(); node = root; stage.appendChild(root); api.hud([['Chillar', S.coins], ['Stars', totalStars() + ' / ' + N * 3], ['Trophies', ACH.filter(a => S.ach[a[0]]).length + ' / ' + ACH.length]]); };
      const endlessOpen = () => S.lvl > C.endless.unlockAfter || S.done;
      const nextUp = () => UPS.map(u => ({ id: u[0], name: u[1], cost: C.upgrades[u[0]].cost })).filter(u => !S.ups[u.id]).sort((a, b) => a.cost - b.cost)[0];

      function dailySpec() {
        const date = today(), r = seeded('gully-' + date), look = Math.floor(r() * N), pool = MODPOOL.slice(), mods = {}, names = [];
        for (let i = 0; i < C.daily.mods && pool.length; i++) { const m = pool.splice(Math.floor(r() * pool.length), 1)[0]; Object.assign(mods, m); names.push(MODTXT[Object.keys(m)[0]]); }
        const overs = [0, 0, 0, 0].map(() => Math.floor(r() * C.bowlers.length));
        return { date, look, mods, names, overs, rng: r };
      }
      // Everything one match needs: the level's numbers, its twist, and whatever has been bought.
      function rules(mode, li) {
        const U = C.upgrades, T = Object.assign({}, C.timing), ds = mode === 'd' ? dailySpec() : null;
        const L = mode === 'c' ? C.levels[li] : mode === 'e' ? C.endless : Object.assign({}, C.daily, { overs: ds.overs, mods: ds.mods });
        const up = id => mode !== 'd' && S.ups[id], mods = mode === 'c' || mode === 'd' ? L.mods : {};
        if (up('bat')) { T.good *= U.bat.mult; T.ok *= U.bat.mult; }
        if (up('grip')) T.six *= U.grip.mult;
        return { mode, li, look: LEVELS[ds ? ds.look : mode === 'e' ? 0 : li], balls: mode === 'e' ? Infinity : L.balls, wickets: L.wickets + (up('eent') ? U.eent.wickets : 0),
          stars: mode === 'e' ? null : L.stars, target: mode === 'e' ? 0 : L.stars[0], overs: L.overs, mods, T, date: ds && ds.date, names: ds && ds.names,
          catchK: (mods.catchMult || 1) * (up('dua') ? U.dua.mult : 1), cards: C.dispute.batCards + (up('card') ? U.card.cards : 0), shoutLess: up('goli') ? U.goli.taps : 0,
          okFar: C.runs.okFar + (up('chappal') ? U.chappal.okFar : 0), pardons: up('aunty') ? U.aunty.pardons : 0, rnd: ds ? ds.rng : Math.random,
          trials: mode === 'c' && li === 0 && !S.tut ? C.trialBalls : 0 };
      }

      // ---------- menu, shop, trophies, pre-match card ----------
      function showMenu(tab) {
        const root = KV.el('div', 'gully-menu');
        if (tab === 'shop') {
          root.append(KV.el('h3', '', 'Dukaan'), KV.el('p', 'gully-sub', 'Chillar: <b>' + S.coins + '</b>. Ek baar liya, har match mein chalega.'));
          UPS.forEach(([id, name, what]) => {
            const cost = C.upgrades[id].cost, have = S.ups[id], short = cost - S.coins;
            const b = btn('<span><b>' + name + '</b><small>' + what + '</small></span><em>' + (have ? 'Liya hua' : short > 0 ? short + ' aur' : cost) + '</em>', 'gully-row' + (have ? ' alt' : ''), 'buy:' + id, () => {
              S.coins -= cost; S.ups[id] = true; save(); KV.sfx('coin'); showMenu('shop');
            });
            b.disabled = have || short > 0; root.append(b);
          });
        } else if (tab === 'ach') {
          root.append(KV.el('h3', '', 'Trophies'), KV.el('p', 'gully-sub', ACH.filter(a => S.ach[a[0]]).length + ' of ' + ACH.length + ' mil gayi.'));
          ACH.forEach(([id, name, , how]) => root.append(KV.el('p', 'gully-ach' + (S.ach[id] ? ' on' : ''), '<b>' + name + '</b><small>' + how + '</small>')));
        } else {
          const li = Math.min(S.lvl, N) - 1, L = LEVELS[li], nu = nextUp(), ds = dailySpec();
          root.append(KV.el('h3', '', 'Mohalla Tournament'));
          const go = btn('<small>' + (S.done ? 'Phir se khelo' : S.stars[li] ? 'Dobara' : 'Agla match') + '</small>Match ' + (li + 1) + ': ' + L.p + ', ' + L.city, 'gully-go', 'continue', () => showCard('c', li));
          root.append(go);
          const grid = KV.el('div', 'gully-grid');
          LEVELS.forEach((lv, i) => {
            const b = btn('<b>' + (i + 1) + '</b><span class="gully-stars">' + starRow(S.stars[i]) + '</span>', 'alt', 'lvl:' + i, () => showCard('c', i));
            b.disabled = i >= S.lvl; b.setAttribute('aria-label', 'Match ' + (i + 1) + ', ' + lv.p + ', ' + S.stars[i] + ' of 3 stars' + (i >= S.lvl ? ', locked' : '')); grid.append(b);
          });
          root.append(grid);
          const row = KV.el('div', 'gully-two');
          row.append(btn('Aaj ka match<small>' + (S.daily.date === ds.date && S.daily.best ? 'Aaj ka best ' + S.daily.best : 'Sabke liye same') + '</small>', 'alt', 'daily', () => showCard('d', 0)));
          const en = btn('Endless<small>' + (endlessOpen() ? (S.endless ? 'Best ' + S.endless : 'Jab tak out na ho') : 'Match ' + C.endless.unlockAfter + ' jeeto') + '</small>', 'alt', 'endless', () => showCard('e', 0));
          en.disabled = !endlessOpen(); row.append(en);
          row.append(btn('Dukaan<small>' + (nu ? (nu.cost > S.coins ? (nu.cost - S.coins) + ' aur: ' + nu.name : 'Le sakte ho: ' + nu.name) : 'Sab le liya') + '</small>', nu && nu.cost <= S.coins ? '' : 'alt', 'shop', () => showMenu('shop')));
          row.append(btn('Trophies<small>' + ACH.filter(a => S.ach[a[0]]).length + ' / ' + ACH.length + '</small>', 'alt', 'ach', () => showMenu('ach')));
          root.append(row);
          mount(root); go.focus({ preventScroll: true }); return;
        }
        const back = btn('Wapas', '', 'back', () => showMenu()); root.append(back);
        mount(root); back.focus({ preventScroll: true });
      }
      function showCard(mode, li) {
        const R = rules(mode, li), L = R.look, root = KV.el('div', 'gully-menu gully-card');
        const head = mode === 'c' ? 'Match ' + (li + 1) + ' of ' + N : mode === 'e' ? 'Endless' : 'Aaj ka match \u00b7 ' + R.date;
        root.append(KV.el('p', 'gully-kick', head + (mode === 'c' ? ' \u00b7 ' + L.tag : '')), KV.el('h3', '', mode === 'e' ? 'Jab tak out na ho' : L.p + ', ' + L.city));
        root.append(KV.el('p', 'gully-twist', mode === 'c' ? L.twist : mode === 'e' ? 'Koi target nahi. Har over bowling tez hoti jayegi. ' + R.wickets + ' wicket, jitne run bana sako.' : R.names.join('. ') + '. Dukaan ka saamaan yahan nahi chalta: sabke liye same match.'));
        if (R.stars) {
          root.append(KV.el('p', 'gully-goal', '<b>' + R.target + '</b> run chahiye, ' + R.balls + ' ball mein. ' + R.wickets + ' wicket.'));
          root.append(KV.el('div', 'gully-thr', R.stars.map((t, i) => '<span><span class="gully-stars">' + starRow(i + 1) + '</span><b>' + t + '</b></span>').join('')));
        }
        const best = mode === 'c' ? S.best[li] : mode === 'e' ? S.endless : S.daily.date === R.date ? S.daily.best : 0;
        if (best) root.append(KV.el('p', 'gully-sub', 'Tumhara best: <b>' + best + '</b>'));
        const go = btn('Khelo', 'gully-go', 'play', () => startMatch(R)), row = KV.el('div', 'gully-two');
        row.append(btn('Menu', 'alt', 'menu', () => showMenu()), btn('Dukaan', 'alt', 'shop', () => showMenu('shop')));
        root.append(go, row); mount(root); go.focus({ preventScroll: true });
      }

      // ---------- result of a match: stars, chillar, trophies, what comes next ----------
      function conclude(R, r) {
        const st = r.stat, stars = R.stars ? R.stars.filter(t => r.runs >= t).length : 0, won = stars > 0, K = C.coins, notes = [];
        let coins = Math.floor(r.runs * K.perRun) + stars * K.perStar, title, blurb, sub, nextLabel;
        S.life.windows += st.windows; S.life.walks += st.walks; S.tut = true;
        if (R.mode === 'c') {
          const i = R.li, L = LEVELS[i], first = won && S.stars[i] === 0, t = KV.pick(TITLES[3 - stars]);
          if (first) coins += K.firstClear;
          S.stars[i] = Math.max(S.stars[i], stars); S.best[i] = Math.max(S.best[i], r.runs);
          if (won && i + 1 < N) S.lvl = Math.max(S.lvl, i + 2);
          if (won && i === N - 1) S.done = true;
          title = L.p + ' ' + t[0]; blurb = t[1]; sub = 'Match ' + (i + 1) + ' of ' + N;
          if (st.connects === 0) notes.push('Ek bhi ball bat se nahi lagi. Tip: ball chalk ring ko chhue, tab tap karo.');
          else if (!won) notes.push((R.target - r.runs) + ' run se haar gaye. Saamne wale bol rahe hain kal wahi teams, wahi time.');
          else if (stars < 3) { const gap = R.stars[stars] - r.runs; notes.push(gap <= 12 ? 'Bas ' + gap + ' run aur hote toh ' + (stars + 1) + ' star.' : (stars + 1) + ' star ke liye ' + R.stars[stars] + ' chahiye.'); }
          else notes.push('Teeno star. ' + r.left + ' ball baaki the jab target paar hua.');
          if (first && i + 1 === C.endless.unlockAfter) notes.push('Endless mode khul gaya.');
          pending = won && i + 1 < N ? { mode: 'c', li: i + 1, card: true } : won ? null : { mode: 'c', li: i, card: false };
          nextLabel = won && i + 1 < N ? 'Next: Match ' + (i + 2) + ', ' + LEVELS[i + 1].p : won ? 'Tournament menu' : 'Retry Match ' + (i + 1);
        } else if (R.mode === 'e') {
          const tier = C.endless.tiers.findIndex(t => r.runs >= t), t = ENDLESS_TITLES[tier < 0 ? 3 : tier], prev = S.endless;
          title = t[0]; blurb = t[1]; sub = 'Endless';
          notes.push(r.runs > prev ? (prev ? 'Naya endless best. Pichhla ' + prev + ' tha.' : 'Pehla endless score. Ab isse todo.') : (prev - r.runs + 1) + ' run aur hote toh naya best.');
          S.endless = Math.max(prev, r.runs); pending = { mode: 'e', li: 0, card: false }; nextLabel = 'Endless again';
        } else {
          const t = KV.pick(TITLES[3 - stars]), prev = S.daily.date === R.date ? S.daily.best : 0;
          title = 'Aaj ' + R.look.p + ' ' + t[0]; blurb = t[1]; sub = 'Daily ' + R.date;
          notes.push(r.runs > prev ? 'Aaj ka best: ' + r.runs + '. Group mein bhejo, sabka match same hai.' : 'Aaj ka best abhi bhi ' + prev + ' hai.');
          S.daily = { date: R.date, best: Math.max(prev, r.runs) }; pending = { mode: 'd', li: 0, card: false }; nextLabel = 'Daily again';
        }
        if (st.windows) notes.push('Aunty ka message: ' + st.windows + ' kaanch ka hisaab shaam tak chahiye.');
        S.coins = Math.min(99999, S.coins + coins);
        const A = C.ach, got = { kaanch: S.life.windows >= A.windows, alarm: st.sixRow >= A.sixRow, gala: st.won >= A.argueWins, izzat: S.life.walks >= A.walks, last: st.lastSix,
          tuk: won && st.six === 0, perfect: st.perfects >= A.perfects, champ: S.done, shaam: R.mode === 'e' && r.runs >= A.endless, god: totalStars() >= N * 3 };
        ACH.forEach(([id, name, line]) => { if (got[id] && !S.ach[id]) { S.ach[id] = true; notes.push('Nayi trophy: ' + name + '. ' + line(S.life)); } });
        const nu = nextUp();
        if (nu) notes.push(nu.cost > S.coins ? (nu.cost - S.coins) + ' chillar aur, phir dukaan se \u201c' + nu.name + '\u201d.' : 'Dukaan mein \u201c' + nu.name + '\u201d le sakte ho.');
        save();
        const stats = [];
        if (R.stars) stats.push(['Chase', r.runs + ' / ' + R.target + (won ? ' (jeet)' : ' (haar)')], ['Stars', R.stars.map((t, i) => (i + 1) + ' star: ' + t).slice(1).join(', ')]);
        stats.push(['Sixes / fours', st.six + ' / ' + st.four], ['Wickets lost', r.wickets + ' / ' + R.wickets], ['Arguments won', st.won + ' / ' + st.disputes], ['Chillar', '+' + coins + ' (total ' + S.coins + ')']);
        return { score: r.runs, display: String(r.runs), title, blurb, note: notes.join(' '), stats, sub, nextLabel, stars: R.stars ? stars : undefined };
      }

      // ---------- one match ----------
      function startMatch(R) {
        clear(); if (dead) return;
        const T = R.T, M = R.mods, rnd = R.rnd, rr = (a, b) => a + rnd() * (b - a), pick = a => a[Math.floor(rnd() * a.length)];
        const CX = 186, Y0 = 162, YB = 466, YS = 526, RX = CX + 8, SX = Math.round(W * C.split);
        const FIELD = [{ x: 112, y: 300 }, { x: 258, y: 268 }].concat(M.fielders > 2 ? [{ x: 98, y: 222 }, { x: 268, y: 362 }] : []);
        const ZONE = [['LEFT TAP', 'ZAMEEN PE', 'safe \u00b7 deewar = ' + (M.groundRuns || C.runs.four), '53,179,122', '#7df0b6'], ['RIGHT TAP', 'UTHAKE', M.noSix ? 'yahan six = OUT' : 'risky \u00b7 upar se = 6', '245,183,0', '#ffd75a']];
        const wrapEl = KV.el('div', 'gully-play'), g = KV.makeCanvas(wrapEl, W, H), ctx = g.ctx;
        const lerp = (a, b, k) => a + (b - a) * k;
        const calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
        const endless = R.mode === 'e', target = R.target;
        const keysToo = !(window.matchMedia && matchMedia('(pointer: coarse)').matches);

        let phase = 'wait', pt = C.pace.wait + 0.5, clockT = 0, ended = false;
        let runs = 0, wickets = 0, bowled = 0, batCards = R.cards, trials = 0, pardons = R.pardons;
        let ball = null, shot = null, res = null, dispute = null, swingT = 9, breakAt = 0, breakText = '';
        let say = endless ? 'Endless. Koi target nahi, bas out mat hona.' : R.look.p + ', ' + R.look.city + '. ' + target + ' chahiye, ' + R.balls + ' ball mein.', sayLines = null, sayFor = null, saySize = 14, floats = [], shards = [];
        let chased = false, padT = [9, 9];
        let brokenPanes = 0, auntyT = 0, uncleT = 0, scooterT = 0, bricksDown = 0, catcher = -1;
        let freeze = 0, shake = 0, flash = null, meter = null, burst = null, bounced = false;
        const stat = { six: 0, four: 0, windows: 0, won: 0, disputes: 0, walks: 0, connects: 0, argued: 0, streak: 0, sixRun: 0, sixRow: 0, perfects: 0, lastSix: false, left: 0 };

        const overNo = () => Math.floor(bowled / C.perOver);
        const bowlerType = () => R.overs[endless ? overNo() % R.overs.length : Math.min(R.overs.length - 1, overNo())];
        const lastBall = () => !ball.trial && bowled === R.balls - 1;
        const fineFree = () => ball.trial || bowled < C.fineFreeBalls;
        const teaching = () => trials < R.trials && (phase === 'wait' || phase === 'runup' || (phase === 'flight' && !ball.swung));
        const hinting = () => ball.trial || (R.trials > 0 && stat.connects === 0 && bowled < C.hintBalls);
        const float = (s, x, y, size, c, t) => floats.push({ s, x, y, size, c, t: t || 1.2, t0: t || 1.2 });

        function newBall() {
          const trial = trials < R.trials, B = C.bowlers[bowlerType()], F = C.flight;
          const speed = endless ? Math.max(C.endless.minSpeed, 1 - C.endless.speedPerOver * overNo()) : 1;
          const t = rr(B.time[0], B.time[1]) * speed, b = rr(F.bounceAt[0], F.bounceAt[1]);
          const kick = trial ? 1 : M.wet ? rr(C.wetKick[0], C.wetKick[1]) : rnd() < B.kickChance ? rr(B.kick[0], B.kick[1]) : 1;
          const straight = !trial && bowled >= C.safeBalls && rnd() < B.straight;
          const gold = !trial && bowled > 0 && rnd() < C.gold.chance;
          const t1 = t * b, t2 = t * (1 - b) * kick;
          ball = { t: 0, t1, t2, T: t1 + t2, yb: lerp(Y0, YB, b), straight, trial, gold, bh: rr(10, 20), xEnd: CX + (straight ? rr(-3, 3) : rr(F.wideOffset[0], F.wideOffset[1])), swung: false };
          shot = null; res = null; catcher = -1; bricksDown = 0; bounced = false;
          if (trial) say = trials === 0 ? 'Trial 1: LEFT side tap karo' + (keysToo ? ' (ya Space)' : '') + '. Zameen pe, safe shot.' : 'Trial 2: ab RIGHT side tap karo' + (keysToo ? ' (ya Up key)' : '') + '. Uthake, risky shot.';
          else if (bowled === 0 && R.trials) say = 'Ab asli match. Jeetne ke liye ' + target + ' chahiye, ' + R.balls + ' ball mein.';
          if (gold) { say = 'Sunehri ball! Is pe jo banega, double.'; float('SUNEHRI BALL \u00d7' + C.gold.mult, W / 2, 250, 22, '#ffd75a', 1.3); }
          if (lastBall()) { say = 'Aakhri ball! Jo maaroge, double milega.'; float('LAST BALL \u00d7' + C.lastBallMult, W / 2, 222, 26, '#f5b700', 1.4); }
        }
        function ballPos(b) {
          let y, h;
          if (b.t < b.t1) { const s = b.t / b.t1; y = lerp(Y0, b.yb, s); h = 24 * (1 - s) + 14 * s * (1 - s); }
          else { const s = (b.t - b.t1) / b.t2; y = b.yb + (YB - b.yb) * s; h = b.bh * Math.abs(Math.sin(Math.PI * Math.min(s, 1.6) * 0.62)); }
          return { x: lerp(CX, b.xEnd, (y - Y0) / (YB - Y0)), y, h };
        }

        function swing(loft) {
          padT[loft ? 1 : 0] = 0;
          if (phase === 'break') { if (pt < C.pace.overBreak - C.pace.breakSkipAfter) pt = 0; return; }
          if (phase === 'wait' || phase === 'runup') { if (swingT > 0.5) swingT = 0; return; }
          if (phase !== 'flight' || ball.swung) return;
          if (hinting() && ball.t - ball.T < -T.edge * 2) { swingT = 0; float('Ruko... ring band hone do', RX, YB - 70, 14, '#fff1cf', 0.9); return; }
          ball.swung = true; swingT = 0;
          float(ZONE[loft ? 1 : 0][1], loft ? 302 : 58, 472, 13, ZONE[loft ? 1 : 0][4], 0.9);
          const err = ball.t - ball.T, a = Math.abs(err), p = ballPos(ball);
          const label = a <= T.perfect ? 'PERFECT!' : a > T.edge ? (err < 0 ? 'Bahut jaldi!' : 'Bahut der!') : Math.round(a * 1000) + ' ms ' + (err < 0 ? 'early' : 'late');
          meter = { err, label, loft, t: J.meterSeconds, gx: p.x, gy: p.y - p.h, good: a <= (loft ? T.six : T.good) };
          if (a > T.edge) { KV.sfx('tap'); return; }
          if (a <= T.perfect) stat.perfects++;
          hit(err, loft);
        }

        function launch(kind, to, dur, arc) {
          const p = ballPos(ball), big = kind === 'six' || kind === 'four';
          shot = { kind, x0: p.x, y0: p.y, h0: p.h, x1: to.x, y1: to.y, t: 0, dur, arc, landed: false };
          phase = 'result'; pt = dur + C.pace.result;
          burst = { x: p.x, y: p.y - p.h, t: 0.22, big, c: kind === 'six' ? '#f5b700' : '#fff1cf' };
          if (big) { freeze = C.pace.hitStop * (kind === 'six' ? 1.4 : 1); shake = kind === 'six' ? J.shakeSix : J.shakeFour; }
          KV.sfx(big ? 'good' : 'tap');
        }
        // Ground shot: wide window, tops out at 4, rarely out. Lofted: narrow window for 6, mistimed means a house or a catch.
        function hit(err, loft) {
          const a = Math.abs(err), early = err < 0, Rn = C.runs, K = C.risk, ck = R.catchK;
          stat.connects++;
          const side = early ? 0 : 1, r = rnd();
          const caught = () => { const who = FIELD.length > 2 && rnd() < 0.5 ? side + 2 : side, f = FIELD[who]; res = { kind: 'caught', out: true, runs: 0 }; catcher = who; launch('caught', { x: f.x + (side ? -9 : 9), y: f.y - 2 }, 0.75, 34); };
          const gap = () => ({ x: early ? rr(88, 150) : rr(216, 272), y: rr(170, 250) });
          const edge = () => { res = { kind: 'edge', runs: Rn.edge }; launch('run', { x: early ? 96 : 268, y: rr(330, 400) }, 0.5, 5); };
          if (loft) {
            if (a <= T.six) {
              if (M.noSix) { res = { kind: 'lost', out: true, runs: 0 }; launch('six', { x: rr(110, 250), y: -70 }, 0.85, 70); }
              else { res = { kind: 'six', runs: Rn.six }; launch('six', { x: rr(110, 250), y: -70 }, 0.85, 70); }
            } else if (a <= T.top) {
              if (r < K.loftTopCatch * ck) return caught();
              res = { kind: 'top', runs: Rn.topEdge }; launch('run', gap(), 0.8, 40);
            } else if (r < K.loftHouse) {
              if (early) { res = { kind: 'window', out: true, runs: 0, fine: C.windowFine }; launch('window', { x: 40, y: 238 }, 0.45, 26); }
              else { res = { kind: 'uncle', out: true, runs: 0 }; launch('uncle', { x: 326, y: 266 }, 0.6, 48); }
            } else if (r < K.loftHouse + K.loftCatch * ck) caught();
            else edge();
          } else if (a <= T.good) {
            if (M.groundRuns) { res = { kind: 'three', runs: M.groundRuns }; launch('run', { x: rr(100, 262), y: 96 }, 0.7, 10); }
            else { res = { kind: 'four', runs: Rn.four }; launch('four', { x: rr(100, 262), y: 66 }, 0.5, 22); }
          } else if (a <= T.ok) {
            if (r < K.okCatch * ck) return caught();
            const two = a < (T.good + T.ok) / 2;
            res = { kind: two ? 'two' : 'one', runs: two ? Rn.okNear : R.okFar }; if (res.runs === 2) res.kind = 'two'; launch('run', gap(), 0.65, 8);
          } else if (r < K.edgeCatch * ck) caught();
          else edge();
        }
        function miss() {
          if (ball.straight) { res = { kind: 'bowled', out: true, runs: 0 }; bricksDown = 0.01; }
          else res = { kind: ball.swung ? 'dot' : 'left', runs: 0 };
          shot = null; phase = 'result'; pt = C.pace.result;
          land();
        }
        function land() {
          const k = res.kind, boundary = k === 'six' || k === 'four';
          say = pick(SAY[k]);
          if (k === 'six') { stat.six++; scooterT = 1.6; KV.sfx('coin'); stat.sixRun++; stat.sixRow = Math.max(stat.sixRow, stat.sixRun); if (lastBall()) stat.lastSix = true; } else stat.sixRun = 0;
          if (k === 'four') {
            stat.four++; KV.sfx('coin'); shake = Math.max(shake, 2);
            for (let i = 0; i < 7; i++) shards.push({ x: shot.x1, y: 66, vx: KV.rand(-60, 60), vy: KV.rand(10, 90), t: KV.rand(0.3, 0.6), c: '#d9a08c' });
          }
          if (boundary) stat.streak++; else stat.streak = 0;
          if (res.runs) {
            const combo = boundary && stat.streak >= C.combo.at ? C.combo.bonus : 0;
            const got = (res.runs + combo) * (lastBall() ? C.lastBallMult : 1) * (ball.gold ? C.gold.mult : 1), big = res.runs >= 4;
            runs += got;
            float(big ? got + '!' : '+' + got, W / 2, 322, big ? 58 : 34, '#f5b700', big ? 1.4 : 1.1);
            if (stat.streak >= 2) float(stat.streak + ' boundary lagataar!' + (combo ? ' +' + combo + ' bonus' : stat.streak === C.combo.at - 1 ? ' Ek aur = bonus' : ''), W / 2, 276, 15, '#fff1cf', 1.4);
            if (!big) KV.sfx('tick');
            if (!endless && !chased && runs >= target) {
              chased = true; stat.left = R.balls - bowled - 1; KV.sfx('win');
              float('JEET GAYE!', W / 2, 232, 36, '#35e08a', 2);
              say = 'Target paar! Ab star ke liye khelo: ' + (R.stars[1] - runs > 0 ? R.stars[1] + ' pe do star.' : R.stars[2] + ' pe teen star.');
            }
          }
          if (k === 'window') {
            brokenPanes++; stat.windows++; auntyT = 3;
            for (let i = 0; i < 9; i++) shards.push({ x: 42, y: 238, vx: KV.rand(20, 110), vy: KV.rand(-90, 60), t: KV.rand(0.4, 0.8), c: '#e8f7fb' });
            if (!ball.trial && pardons > 0) { pardons--; res.out = false; say = 'Kaanch toota, par aunty ko mithai pahunchi thi. Is baar maaf. Not out.'; float('Aunty: maaf kiya', 104, 214, 15, '#35e08a', 1.6); KV.sfx('good'); }
            else {
              const fine = fineFree() ? 0 : Math.min(runs, res.fine); runs -= fine; res.paid = fine;
              if (fine) float('\u2212' + fine + ' fine', 104, 214, 17, '#ff8f7a', 1.4);
              else if (!ball.trial && bowled < C.fineFreeBalls) { say = 'Kaanch toota! Pehla over hai, aunty ne sirf warning di. Par out.'; float('Sirf warning', 104, 214, 15, '#fff1cf', 1.4); }
            }
          }
          if (res.out) {
            float(ball.trial ? 'TRIAL BALL' : 'OUT!', W / 2, 322, ball.trial ? 34 : 46, ball.trial ? '#fff1cf' : '#ff8f7a');
            if (!ball.trial) { flash = { c: '232,50,50', t: 0.35 }; shake = Math.max(shake, J.shakeOut); KV.sfx('bad'); }
          }
          if (k === 'uncle') uncleT = 3;
          if (ball.trial) say = res.out ? 'Trial ball thi, out nahi maana jayega.' : res.runs ? 'Trial ball pe laga? Toh count hoga, obviously.' : say;
        }

        function afterResult() {
          if (ball.trial) return advance();
          if (res.out && !M.noDispute && CLAIMS[res.kind] && rnd() < C.dispute.chance) return openDispute();
          if (res.out) { wickets++; if (M.noDispute) say = 'Uncle ne ungli utha di. Out. Jhagda mana hai.'; }
          advance();
        }
        function advance() {
          if (ball && ball.trial) { trials++; if (trials >= R.trials) { S.tut = true; save(); } } else bowled++;
          ball = null; shot = null;
          if (wickets >= R.wickets || bowled >= R.balls) { phase = 'over'; pt = C.pace.endPause; }
          else if (bowled > 0 && bowled % C.perOver === 0 && breakAt !== bowled) { phase = 'break'; pt = C.pace.overBreak; breakAt = bowled; breakText = KV.pick(BREAKS); KV.sfx('tick'); }
          else { phase = 'wait'; pt = C.pace.wait; }
        }

        function openDispute() {
          const Dp = C.dispute, box = KV.el('div', 'gully-dispute');
          const need = Math.max(Dp.shoutMin, Dp.shoutNeed[Math.min(stat.argued, Dp.shoutNeed.length - 1)] - R.shoutLess);
          const risk = fineFree() || res.paid ? 0 : Math.min(runs, Dp.argueFine);
          stat.disputes++;
          box.appendChild(KV.el('p', 'gully-claim', pick(CLAIMS[res.kind])));
          box.appendChild(KV.el('p', '', 'Fielders: out. Tum: not out. Ab?'));
          const opts = KV.el('div', 'gully-opts');
          const OPTS = [
            ['1. Jhagda karo', need + ' tap mein awaaz upar. ' + (risk ? 'Haare toh out plus ' + risk + ' run fine.' : 'Haare toh bas out, fine nahi.') + (res.paid ? ' Jeete toh fine wapas.' : ''), ''],
            ['2. Chup-chaap jao', 'Out, lekin koi fine nahi. Izzat bachi rahegi.', ' alt'],
            ['3. \u201cBat mera hai\u201d', batCards > 0 ? 'Pakka not out. ' + (batCards > 1 ? batCards + ' card bache hain.' : 'Aakhri card.') : 'Card khatam. Ab koi nahi darta.', ' alt']
          ];
          OPTS.forEach(([label, sub, cls], i) => {
            const b = KV.el('button', 'btn' + cls, label + '<small>' + sub + '</small>');
            b.type = 'button'; b.dataset.act = 'opt:' + i; if (i === 2 && batCards <= 0) b.disabled = true;
            b.addEventListener('click', () => choose(i));
            opts.appendChild(b);
          });
          box.appendChild(opts);
          const bar = KV.el('div', 'timer', '<i></i>'); box.appendChild(bar);
          wrapEl.appendChild(box);
          dispute = { t: Dp.seconds, total: Dp.seconds, arm: Dp.armDelay, box, opts, fill: bar.firstChild, need, risk, taps: 0, grace: 0, shouting: false };
          phase = 'dispute';
        }
        function choose(i) {
          if (!dispute || dispute.shouting || dispute.arm > 0 || (i === 2 && batCards <= 0)) return;
          KV.sfx('tap');
          if (i === 0) startShout(); else settle(i);
        }
        function startShout() {
          const Dp = C.dispute, d = dispute, panel = KV.el('div', 'gully-shout');
          d.shouting = true; d.t = d.total = Dp.shoutSeconds; d.grace = Dp.shoutGrace; stat.argued++;
          d.yell = KV.el('p', 'gully-yell', 'Tap tap tap! Awaaz upar!');
          const mash = KV.el('button', 'btn gully-mash', 'CHILLAO!<small>' + d.need + ' baar jaldi-jaldi tap karo (ya Space)</small>');
          mash.type = 'button'; mash.dataset.act = 'mash';
          mash.addEventListener('pointerdown', e => { e.preventDefault(); shout(); });
          const m = KV.el('div', 'gully-meter', '<i></i>'); d.meter = m.firstChild;
          panel.append(d.yell, mash, m);
          d.opts.replaceWith(panel);
        }
        function shout() {
          const d = dispute; if (!d || !d.shouting) return;
          d.taps++; KV.sfx('tick');
          d.yell.textContent = YELLS[(d.taps - 1) % YELLS.length];
          d.meter.style.transform = 'scaleX(' + Math.min(1, d.taps / d.need) + ')';
          if (d.taps >= d.need) settle(0, true);
        }
        function settle(i, won) {
          if (!dispute) return;
          const wasShout = dispute.shouting, risk = dispute.risk, short = dispute.need - dispute.taps, back = res.paid || 0;
          dispute.box.remove(); dispute = null;
          let out = true;
          if (i === 0 && won) { out = false; say = KV.pick(['Gala baith gaya, par not out!', 'Fielders thak ke maan gaye. Not out!', 'Itna chillaye ki aunty ne khidki band kar li. Not out.']); }
          else if (i === 2) { batCards--; out = false; say = '\u201cBat mera hai, main ghar ja raha hoon.\u201d Sab maan gaye. Not out.'; }
          else if (wasShout) { runs -= risk; say = (short <= 3 ? 'Bas ' + short + ' tap kam pade. ' : 'Awaaz kam pad gayi. ') + (risk ? 'Out, aur ' + risk + ' run fine alag.' : 'Out, par fine se bach gaye.'); }
          else { if (i === 1) stat.walks++; say = i === 1 ? 'Izzat se chale gaye. Out.' : 'Sochte reh gaye, sabne out de diya.'; }
          if (out) { wickets++; KV.sfx('bad'); } else { stat.won++; bricksDown = 0; KV.sfx('good'); }
          float(out ? 'OUT' : 'NOT OUT', W / 2, 322, 42, out ? '#ff8f7a' : '#35b37a');
          if (!out && back) { runs += back; res.paid = 0; float('+' + back + ' fine wapas', W / 2, 276, 17, '#35e08a', 1.4); }
          advance();
          if (phase === 'wait') pt += 0.7;
        }

        function finish() {
          if (ended) return; ended = true;
          api.end(conclude(R, { runs, wickets, stat, left: stat.left }));
        }

        function update(dt) {
          clockT += dt; auntyT -= dt; uncleT -= dt; scooterT -= dt;
          shake *= Math.exp(-dt * 10);
          if (flash) { flash.t -= dt; if (flash.t <= 0) flash = null; }
          if (burst) { burst.t -= dt; if (burst.t <= 0) burst = null; }
          if (freeze > 0) { freeze -= dt; return; }
          swingT += dt; padT[0] += dt; padT[1] += dt;
          if (meter) { meter.t -= dt; if (meter.t <= 0) meter = null; }
          for (let i = floats.length - 1; i >= 0; i--) { const f = floats[i]; f.t -= dt; f.y -= 26 * dt; if (f.t <= 0) floats.splice(i, 1); }
          for (let i = shards.length - 1; i >= 0; i--) { const s = shards[i]; s.t -= dt; s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 300 * dt; if (s.t <= 0) shards.splice(i, 1); }
          if (bricksDown > 0) bricksDown = Math.min(1, bricksDown + dt * 4);

          if (phase === 'dispute') {
            dispute.arm -= dt;
            if (dispute.shouting && dispute.taps === 0 && dispute.grace > 0) dispute.grace -= dt; else dispute.t -= dt;
            dispute.fill.style.transform = 'scaleX(' + Math.max(0, dispute.t / dispute.total).toFixed(3) + ')';
            if (dispute.t <= 0) settle(-1);
          } else if (phase === 'wait' || phase === 'break') {
            if ((pt -= dt) <= 0) { newBall(); phase = 'runup'; pt = C.pace.runup; }
          } else if (phase === 'runup') {
            if ((pt -= dt) <= 0) phase = 'flight';
          } else if (phase === 'flight') {
            ball.t += dt;
            if (!bounced && ball.t >= ball.t1) { bounced = true; KV.sfx('tick'); shards.push({ x: lerp(CX, ball.xEnd, (ball.yb - Y0) / (YB - Y0)), y: ball.yb, vx: 0, vy: -20, t: 0.25, c: 'rgba(255,241,207,.7)' }); }
            if (ballPos(ball).y >= YS) miss();
          } else if (phase === 'result') {
            if (shot) {
              shot.t += dt;
              if (!shot.landed && shot.t >= shot.dur) { shot.landed = true; land(); }
            } else if (ball) ball.t += dt;
            if ((pt -= dt) <= 0) afterResult();
          } else if (phase === 'over') {
            if ((pt -= dt) <= 0) return finish();
          }
          const wk = ['Wickets', wickets + ' / ' + R.wickets, wickets === R.wickets - 1];
          api.hud(endless ? [['Runs', runs + (S.endless ? ' (best ' + S.endless + ')' : '')], wk, ['Over', overNo() + 1]] : [['Chase', runs + ' / ' + target, false], wk, ['Balls left', R.balls - bowled]]);
        }

        function drawScene() {
          const L = R.look;
          ctx.fillStyle = '#b8a888'; ctx.fillRect(-10, -10, W + 20, H + 20);
          ctx.fillStyle = M.wet ? '#8f8674' : '#a5957a'; ctx.fillRect(70, 0, 220, H);
          ctx.fillStyle = 'rgba(0,0,0,.07)';
          for (let i = 0; i < 9; i++) ctx.fillRect(84 + (i * 67) % 190, 110 + (i * 131) % 400, 22, 7);
          ctx.fillStyle = '#6e6658'; ctx.fillRect(70, 72, 5, H); ctx.fillRect(285, 72, 5, H);

          // back wall: chalk box for the four, and the mohalla's signboard
          ctx.fillStyle = L.wall; ctx.fillRect(70, -10, 220, 82);
          ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 1;
          for (let y = 12; y < 72; y += 12) { ctx.beginPath(); ctx.moveTo(70, y); ctx.lineTo(290, y); ctx.stroke(); }
          ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(70, 68, 220, 4);
          ctx.strokeStyle = 'rgba(255,241,207,.85)'; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
          ctx.strokeRect(78, 16, 106, 44); ctx.setLineDash([]);
          D.text(ctx, M.groundRuns ? 'DEEWAR DOOR = ' + M.groundRuns : 'DEEWAR = 4', 131, 31, M.groundRuns ? 11 : 14, 'rgba(255,241,207,.92)', 'center', 800);
          D.text(ctx, M.noSix ? 'UPAR SE = OUT' : 'UPAR SE = 6', 131, 48, 10, 'rgba(255,241,207,.85)', 'center', 800);
          D.rr(ctx, 192, 14, 94, 46, 3, '#1c4fa0'); ctx.strokeStyle = '#fff1cf'; ctx.lineWidth = 1.5; ctx.strokeRect(194.5, 16.5, 89, 41);
          D.text(ctx, L.sign[0], 239, 26, 8.5, '#fff1cf', 'center', 800);
          D.text(ctx, L.sign[1], 239, 38, L.sign[1].length > 13 ? 8.5 : 10.5, '#fff', 'center', 800);
          D.text(ctx, L.sign[2], 239, 50, 8, '#fff1cf', 'center', 700);

          // parked scooter; its alarm goes off when a six flies over it
          const sx = 248, sy = 92, alarm = scooterT > 0 && (calm || Math.floor(scooterT * 8) % 2 === 0);
          ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(sx, sy + 13, 26, 5, 0, 0, 7); ctx.fill();
          ctx.fillStyle = '#17181a'; ctx.beginPath(); ctx.arc(sx - 17, sy + 8, 7, 0, 7); ctx.arc(sx + 17, sy + 8, 7, 0, 7); ctx.fill();
          D.rr(ctx, sx - 20, sy - 4, 30, 12, 5, '#4a7bd0'); D.rr(ctx, sx - 16, sy - 9, 18, 6, 3, '#1b1a17');
          D.rr(ctx, sx + 9, sy - 14, 6, 22, 3, '#4a7bd0'); D.rr(ctx, sx + 5, sy - 17, 14, 4, 2, '#1b1a17');
          if (alarm) { ctx.fillStyle = '#ffb020'; ctx.beginPath(); ctx.arc(sx - 22, sy, 4, 0, 7); ctx.arc(sx + 18, sy - 10, 4, 0, 7); ctx.fill(); }
          if (scooterT > 0) D.text(ctx, 'TYUN! TYUN!', sx - 4, sy - 26, 10, '#fff1cf', 'center', 800);

          // aunty's house (left)
          ctx.fillStyle = '#e3a3b6'; ctx.fillRect(-10, -10, 80, H + 20);
          ctx.fillStyle = '#c9839a'; ctx.fillRect(64, -10, 6, H + 20);
          D.text(ctx, 'AUNTY', 33, 194, 10, '#06222a', 'center', 800);
          D.rr(ctx, 12, 204, 46, 66, 3, '#fff1cf'); D.rr(ctx, 16, 208, 38, 58, 2, '#8fcbdd');
          ctx.fillStyle = '#fff1cf'; ctx.fillRect(34, 208, 2, 58); ctx.fillRect(16, 236, 38, 2);
          if (auntyT > 0) { ctx.fillStyle = '#c98a5a'; ctx.beginPath(); ctx.arc(35, 250, 9, 0, 7); ctx.fill(); ctx.fillStyle = '#1d1410'; ctx.beginPath(); ctx.arc(35, 247, 9, Math.PI, 0); ctx.fill(); ctx.beginPath(); ctx.arc(35, 238, 4, 0, 7); ctx.fill(); }
          ctx.strokeStyle = '#06222a'; ctx.lineWidth = 1.2;
          for (let i = 0; i < Math.min(brokenPanes, 4); i++) {
            const cx = 25 + (i % 2) * 19, cy = 222 + (i >> 1) * 29;
            for (let k = 0; k < 5; k++) { const an = k * 1.26 + i; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(an) * 9, cy + Math.sin(an) * 12); ctx.stroke(); }
          }
          D.text(ctx, 'JALDI', 35, 290, 9, 'rgba(6,34,42,.6)', 'center', 800);
          D.rr(ctx, 18, 400, 34, 60, 3, '#7a4a2c'); ctx.fillStyle = '#b5573c'; ctx.fillRect(8, 462, 14, 12); ctx.fillStyle = '#2c7a4b'; ctx.beginPath(); ctx.arc(15, 456, 9, 0, 7); ctx.fill();

          // uncle's house (right)
          ctx.fillStyle = '#9fc4a6'; ctx.fillRect(290, -10, 80, H + 20);
          ctx.fillStyle = '#7ba584'; ctx.fillRect(290, -10, 6, H + 20);
          D.text(ctx, 'UNCLE', 328, 224, 10, '#06222a', 'center', 800);
          if (uncleT > 0) { ctx.fillStyle = '#c98a5a'; ctx.beginPath(); ctx.arc(328, 240, 9, 0, 7); ctx.fill(); ctx.fillStyle = '#d8d8d2'; ctx.beginPath(); ctx.arc(328, 237, 9, Math.PI * 1.1, -0.1 * Math.PI); ctx.fill(); ctx.fillStyle = '#1d1410'; ctx.fillRect(322, 243, 12, 3); }
          D.rr(ctx, 302, 244, 52, 58, 3, '#1f5a3a');
          ctx.fillStyle = '#123d27'; for (let x = 308; x < 352; x += 9) ctx.fillRect(x, 248, 3, 50);
          D.text(ctx, 'DER SE', 328, 316, 9, 'rgba(6,34,42,.6)', 'center', 800);
          D.rr(ctx, 304, 150, 46, 16, 3, '#fff1cf'); D.text(ctx, 'NO BALLS', 327, 159, 8, '#06222a', 'center', 800);
          ctx.fillStyle = '#2c7a4b'; ctx.beginPath(); ctx.arc(330, 420, 22, 0, 7); ctx.fill(); ctx.fillStyle = '#3c9960'; ctx.beginPath(); ctx.arc(325, 414, 12, 0, 7); ctx.fill();

          // chalk crease, timing ring, and the dotted line that splits the two shots
          ctx.strokeStyle = 'rgba(255,241,207,.8)'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(112, YB + 14); ctx.lineTo(262, YB + 14); ctx.stroke();
          ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.ellipse(RX, YB, 26, 11, 0, 0, 7); ctx.stroke();
          ctx.strokeStyle = 'rgba(6,34,42,.5)'; ctx.setLineDash([3, 6]); ctx.beginPath(); ctx.moveTo(SX, 492); ctx.lineTo(SX, 556); ctx.stroke(); ctx.setLineDash([]);
        }
        function drawWeather() {
          if (M.dark) {
            ctx.fillStyle = 'rgba(6,12,36,.5)'; ctx.fillRect(0, 0, W, 556);
            const gl = ctx.createRadialGradient(RX, YB - 20, 10, RX, YB - 20, 150); gl.addColorStop(0, 'rgba(255,226,150,.3)'); gl.addColorStop(1, 'rgba(255,226,150,0)');
            ctx.fillStyle = gl; ctx.fillRect(0, 300, W, 256);
          }
          if (M.wet) {
            ctx.strokeStyle = 'rgba(220,240,255,.4)'; ctx.lineWidth = 1.2; ctx.beginPath();
            const off = calm ? 0 : clockT * 520;
            for (let i = 0; i < 26; i++) { const x = (i * 47 + 13) % W, y = (i * 89 + off) % 556; ctx.moveTo(x, y); ctx.lineTo(x - 3, y + 12); }
            ctx.stroke();
          }
        }
        // First balls only: a ring closes onto the chalk ring exactly when the ball arrives.
        function drawHint() {
          if (phase !== 'flight' || ball.swung || !hinting()) return;
          const rem = ball.T - ball.t, k = 1 + Math.max(0, rem) * 2.4, now = Math.abs(rem) < 0.09;
          ctx.strokeStyle = now ? '#35e08a' : '#f5b700'; ctx.lineWidth = now ? 4 : 3;
          ctx.beginPath(); ctx.ellipse(RX, YB, 26 * k, 11 * k, 0, 0, 7); ctx.stroke();
          outlined(now ? 'TAP!' : 'Ring band ho, tab tap', W / 2, now ? YB - 44 : 120, now ? 24 : 15, now ? '#35e08a' : '#fff1cf');
        }
        // Trial balls: tint the two tap zones and name them; the zone this trial is about pulses.
        function drawTeach() {
          if (!teaching()) return;
          const top = 338, bot = 556, pulse = calm ? 0.5 : 0.5 + 0.5 * Math.sin(clockT * 7);
          ZONE.forEach(([tap, name, sub, rgb, c], i) => {
            const on = i === trials, x = i ? SX : 0, w = i ? W - SX : SX, mx = i ? x + w / 2 : 78;
            ctx.fillStyle = 'rgba(' + rgb + ',' + (on ? 0.3 + 0.14 * pulse : 0.12).toFixed(3) + ')'; ctx.fillRect(x, top, w, bot - top);
            if (on) { ctx.strokeStyle = c; ctx.lineWidth = 3; ctx.strokeRect(x + 3, top + 3, w - 6, bot - top - 6); }
            ctx.globalAlpha = on ? 1 : 0.6;
            outlined(tap, mx, top + 26, on ? 22 : 17, c); outlined(name + (keysToo ? i ? ' \u00b7 Up key' : ' \u00b7 Space' : ''), mx, top + 50, keysToo ? 12.5 : 14, '#fff1cf'); outlined(sub, mx, top + 68, 11.5, '#fff1cf');
            ctx.globalAlpha = 1;
          });
          ctx.strokeStyle = '#fff1cf'; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.moveTo(SX, top); ctx.lineTo(SX, bot); ctx.stroke(); ctx.setLineDash([]);
        }
        // Two thumb pads: everything left of the dotted line plays along the ground, everything right of it lofts.
        function drawPads() {
          [[4, 'ZAMEEN PE', String(M.groundRuns || C.runs.four), 'safe', '#35b37a'], [294, 'UTHAKE', M.noSix ? 'OUT' : '6', M.noSix ? 'mat maaro' : 'risky', M.noSix ? '#d9634c' : '#f5b700']].forEach(([x, name, n, sub, c], i) => {
            const dn = padT[i] < 0.12 ? 3 : 0;
            D.rr(ctx, x + 3, 487, 62, 64, 9, '#06222a'); D.rr(ctx, x + dn, 484 + dn, 62, 64, 9, c, '#06222a');
            D.text(ctx, name, x + 31 + dn, 497 + dn, name.length > 7 ? 9.5 : 11, '#06222a', 'center', 800);
            D.text(ctx, n, x + 31 + dn, 520 + dn, n.length > 1 ? 20 : 26, '#06222a', 'center', 800);
            D.text(ctx, sub, x + 31 + dn, 540 + dn, 10, 'rgba(6,34,42,.8)', 'center', 800);
          });
        }
        function outlined(s, x, y, size, c) {
          ctx.font = '800 ' + size + 'px "Baloo 2", system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = '#06222a'; ctx.strokeText(s, x, y);
          D.text(ctx, s, x, y, size, c, 'center', 800);
        }
        // After every swing: which shot it was, where on the early-late scale it landed, plus a ghost of where the ball was.
        function drawMeter() {
          if (!meter) return;
          const w = 176, x0 = W / 2 - w / 2, y = 400, half = T.edge * 1.2;
          ctx.globalAlpha = Math.min(1, meter.t * 3);
          if (Math.abs(meter.err) <= T.edge * 1.6) { ctx.strokeStyle = meter.good ? '#f5b700' : '#ff8f7a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(meter.gx, meter.gy, 8, 0, 7); ctx.stroke(); }
          D.rr(ctx, x0 - 5, y - 11, w + 10, 22, 11, '#06222a');
          (meter.loft ? [[half, '#7a2f26'], [T.edge, '#d9634c'], [T.top, '#e9dcc0'], [T.six, '#f5b700']] : [[half, '#7a2f26'], [T.edge, '#e9dcc0'], [T.ok, '#cfe3b4'], [T.good, '#35b37a']]).forEach(([lim, c]) => {
            const zw = Math.max(5, lim / half * w); D.rr(ctx, W / 2 - zw / 2, y - 6, zw, 12, 5, c);
          });
          const mx = W / 2 + KV.clamp(meter.err / half, -1, 1) * w / 2;
          ctx.fillStyle = '#fff'; ctx.strokeStyle = '#06222a'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(mx, y - 5); ctx.lineTo(mx - 7, y - 17); ctx.lineTo(mx + 7, y - 17); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillRect(mx - 1.5, y - 8, 3, 16);
          D.rr(ctx, x0 - 5, y + 12, w + 10, 16, 8, 'rgba(6,34,42,.8)');
          D.text(ctx, 'EARLY', x0 + 2, y + 21, 9, '#fff1cf', 'left', 800); D.text(ctx, 'LATE', x0 + w - 2, y + 21, 9, '#fff1cf', 'right', 800);
          D.text(ctx, ZONE[meter.loft ? 1 : 0][1], W / 2, y + 21, 9, ZONE[meter.loft ? 1 : 0][4], 'center', 800);
          outlined(meter.label, W / 2, y - 30, meter.label === 'PERFECT!' ? 20 : 15, meter.good ? '#f5b700' : '#ff8f7a');
          ctx.globalAlpha = 1;
        }
        function drawBricks() {
          const k = bricksDown;
          [[-1, 0, -0.9], [0, -1, 0.3], [1, 0, 1.1]].forEach(([dx, lift, rot], i) => {
            ctx.save(); ctx.translate(CX + dx * 22 * k, YS + 14 - i * 11 * (1 - k) + lift * 16 * Math.sin(k * Math.PI)); ctx.rotate(rot * k);
            D.rr(ctx, -13, -5, 26, 10, 2, '#b5573c', '#7d3524'); ctx.restore();
          });
        }
        function drawBatter() {
          const bx = 160, by = 480, k = KV.clamp(swingT / 0.12, 0, 1), back = KV.clamp((swingT - 0.3) / 0.25, 0, 1);
          const th = lerp(lerp(2.0, -1.1, k), 2.0, back);
          if (swingT < 0.14) { ctx.strokeStyle = 'rgba(255,241,207,.55)'; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(bx + 8, by - 2, 30, th, 2.0); ctx.stroke(); }
          D.person(ctx, bx, by, '#e8327c');
          ctx.save(); ctx.translate(bx + 8, by - 2); ctx.rotate(th);
          D.rr(ctx, 0, -2, 12, 4, 2, '#1b1a17'); D.rr(ctx, 10, -4.5, 28, 10, 3, '#e2c08a', '#8a6a3a');
          ctx.restore();
        }
        function drawBall(x, y, h, r, alpha, gold) {
          if (alpha == null) { ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(x, y + 3, r, r * 0.45, 0, 0, 7); ctx.fill(); }
          else ctx.globalAlpha = alpha;
          if (gold && alpha == null) { ctx.fillStyle = 'rgba(255,215,90,.4)'; ctx.beginPath(); ctx.arc(x, y - h, r + 5, 0, 7); ctx.fill(); }
          ctx.fillStyle = gold ? '#ffcf33' : '#d8ec3e'; ctx.beginPath(); ctx.arc(x, y - h, r, 0, 7); ctx.fill();
          if (alpha == null) {
            ctx.strokeStyle = gold ? '#7a5200' : '#3d4a10'; ctx.lineWidth = 1.2; ctx.stroke();
            ctx.strokeStyle = '#fff'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x - r * 0.9, y - h, r, -0.7, 0.7); ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }
        function shotAt(s) {
          const x = lerp(shot.x0, shot.x1, s), y = lerp(shot.y0, shot.y1, s);
          let h = shot.arc * Math.sin(Math.PI * s) + shot.h0 * (1 - s), r = 6;
          if (shot.kind === 'six') r = 6 + 7 * Math.sin(Math.PI * Math.min(s, 0.8));
          if (shot.kind === 'caught') h = s < 0.6 ? shot.arc * Math.sin(Math.PI * s / 0.6) : 14 * Math.sin(Math.PI * 0.6 * (s - 0.6) / 0.4) + 2;
          return { x, y, h, r: r * lerp(1, 0.75, s) };
        }
        function drawShot() {
          const s = Math.min(1, shot.t / shot.dur), k = shot.kind, gold = ball && ball.gold;
          if ((k === 'six' || k === 'uncle' || k === 'window') && s >= 1) return;
          if (k === 'four' && s >= 1) { const b = Math.min(1, (shot.t - shot.dur) / 0.6); return drawBall(shot.x1, shot.y1 + 46 * b, 10 * Math.abs(Math.cos(b * 5)) * (1 - b), 5, null, gold); }
          if (k === 'six' || k === 'four') for (let i = 4; i >= 1; i--) { const q = s - i * 0.045; if (q > 0) { const p = shotAt(q); drawBall(p.x, p.y, p.h, p.r, 0.12 + 0.07 * (4 - i), gold); } }
          const p = shotAt(s); drawBall(p.x, p.y, p.h, p.r, null, gold);
        }
        function drawBurst() {
          if (!burst) return;
          const k = 1 - burst.t / 0.22, n = burst.big ? 10 : 6, r0 = 6 + k * (burst.big ? 16 : 8), r1 = r0 + (burst.big ? 16 : 8) * (1 - k);
          ctx.strokeStyle = burst.c; ctx.lineWidth = burst.big ? 3.5 : 2; ctx.globalAlpha = 1 - k * 0.6;
          for (let i = 0; i < n; i++) { const a = i * 6.283 / n + 0.3; ctx.beginPath(); ctx.moveTo(burst.x + Math.cos(a) * r0, burst.y + Math.sin(a) * r0); ctx.lineTo(burst.x + Math.cos(a) * r1, burst.y + Math.sin(a) * r1); ctx.stroke(); }
          ctx.globalAlpha = 1;
        }
        function drawBreak() {
          const o = overNo(), [name, , trait] = BOWLERS[bowlerType()];
          D.rr(ctx, 22, 196, W - 44, 164, 12, '#fff1cf', '#06222a');
          ctx.lineWidth = 4; ctx.strokeStyle = '#06222a'; ctx.beginPath(); ctx.roundRect(22, 196, W - 44, 164, 12); ctx.stroke();
          const left = R.balls - bowled, need = target - runs, nextStar = R.stars && R.stars.find(t => t > runs);
          const head = endless ? runs + ' run' + (S.endless > runs ? ', best se ' + (S.endless - runs) + ' door' : '') : need > 0 ? left + ' ball mein ' + need + ' chahiye' : nextStar ? 'agla star ' + nextStar + ' pe' : 'teeno star pakke';
          D.text(ctx, 'OVER ' + (o + 1) + ' \u00b7 ' + head + ' \u00b7 ' + wickets + ' out', W / 2, 218, 12, '#06222a', 'center', 800);
          D.text(ctx, 'Bowler: ' + name, W / 2, 246, 24, '#c2185b', 'center', 800);
          wrap(trait, W - 76, 14).forEach((l, i) => D.text(ctx, l, W / 2, 274 + i * 17, 14, '#06222a', 'center', 800));
          wrap(breakText, W - 76, 12).forEach((l, i) => D.text(ctx, l, W / 2, 318 + i * 15, 12, 'rgba(6,34,42,.8)', 'center', 700));
        }
        function wrap(s, max, size) {
          ctx.font = '800 ' + size + 'px "Baloo 2", system-ui, sans-serif';
          const out = []; let line = '';
          s.split(' ').forEach(w => { const t = line ? line + ' ' + w : w; if (line && ctx.measureText(t).width > max) { out.push(line); line = w; } else line = t; });
          out.push(line); return out;
        }
        function draw() {
          ctx.save();
          if (!calm && shake > 0.3) ctx.translate(KV.rand(-shake, shake), KV.rand(-shake, shake) * 0.6);
          drawScene(); drawWeather(); drawTeach(); drawPads();
          for (let i = 0; i < FIELD.length; i++) {
            const f = FIELD[i];
            D.person(ctx, f.x, f.y, i % 2 ? '#4a7bd0' : '#f5b700');
            if (catcher === i && shot && shot.t > shot.dur * 0.7) { ctx.strokeStyle = '#c98a5a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(f.x, f.y); ctx.lineTo(f.x + (i % 2 ? -9 : 9), f.y - 16); ctx.stroke(); }
          }
          const run = phase === 'runup' ? 1 - pt / C.pace.runup : phase === 'wait' || phase === 'over' || phase === 'break' ? 0 : 1;
          const bowlY = lerp(112, Y0 - 14, run), bw = BOWLERS[bowlerType()];
          D.person(ctx, CX - 6 + (phase === 'runup' && !calm ? Math.sin(clockT * 26) * 2 : 0), bowlY, bw[1], phase === 'wait' || phase === 'runup' ? bw[0] : '');
          if (phase === 'runup') drawBall(CX + 4, bowlY - 4, 8, 4, null, ball.gold);
          drawBricks();
          drawHint();
          if (phase === 'flight' || (phase === 'result' && !shot && ball)) {
            const p = ballPos(ball), r = lerp(5, 7.5, KV.clamp((p.y - Y0) / (YB - Y0), 0, 1)), y = Math.min(p.y, res && res.kind === 'bowled' ? YS : 9999);
            if (p.y < H + 20) { if (M.dark && ball.t < ball.t1) drawBall(p.x, y, p.h, r, 0.22, ball.gold); else drawBall(p.x, y, p.h, r, null, ball.gold); }
          }
          drawBatter();
          if (shot) drawShot();
          drawBurst();
          for (let i = 0; i < shards.length; i++) { const s = shards[i]; ctx.fillStyle = s.c; ctx.fillRect(s.x, s.y, 4, 4); }
          drawMeter();
          for (let i = 0; i < floats.length; i++) {
            const f = floats[i], pop = calm ? 1 : 1 + 0.5 * Math.max(0, 1 - (f.t0 - f.t) / 0.14);
            ctx.globalAlpha = Math.min(1, f.t * 2.5); outlined(f.s, f.x, f.y, f.size * pop, f.c);
          }
          ctx.globalAlpha = 1;
          if (phase === 'break') drawBreak();
          ctx.restore();
          if (flash && !calm) { ctx.fillStyle = 'rgba(' + flash.c + ',' + (flash.t * 0.9).toFixed(3) + ')'; ctx.fillRect(0, 0, W, H); }
          ctx.fillStyle = '#06222a'; ctx.fillRect(0, 556, W, 44);
          if (sayFor !== say) { sayFor = say; saySize = wrap(say, W - 20, 14).length > 1 ? 12.5 : 14; sayLines = saySize === 14 ? [say] : wrap(say, W - 20, 12.5).slice(0, 2); }
          const sz = saySize;
          for (let i = 0; i < sayLines.length; i++) D.text(ctx, sayLines[i], W / 2, 579 + (i - (sayLines.length - 1) / 2) * 16, sz, '#fff1cf', 'center', 800);
        }

        const keys = KV.keys(k => {
          if (dispute) {
            if (dispute.shouting) { if (k === ' ' || k === 'enter' || k === '1') shout(); return; }
            const i = '123'.indexOf(k); if (k.length === 1 && i >= 0) choose(i); return;
          }
          if (k === ' ' || k === 'enter' || k === 'arrowleft' || k === 'arrowdown') swing(false);
          else if (k === 'arrowup' || k === 'arrowright') swing(true);
        });
        const onDown = e => { e.preventDefault(); const r = g.canvas.getBoundingClientRect(); swing((e.clientX - r.left) / r.width > C.split); };
        g.canvas.addEventListener('pointerdown', onDown);
        if (S.tut) { const m = btn('Menu', 'alt gully-home', 'home', () => showMenu()); wrapEl.appendChild(m); }

        const loop = KV.loop(dt => { if (ended) return; update(dt); if (!ended) draw(); });
        node = wrapEl; stage.appendChild(wrapEl);
        game = { stop() { loop.stop(); keys.dispose(); g.canvas.removeEventListener('pointerdown', onDown); if (dispute) { dispute.box.remove(); dispute = null; } if (window.__kvProbe && window.__kvProbe.gully) window.__kvProbe.gully = null; } };
        if (window.__kvProbe) window.__kvProbe.gully = () => ({ phase, runs, wickets, bowled, rem: ball && phase === 'flight' && !ball.swung ? ball.T - ball.t : null, bounced, dispute: dispute ? { shouting: dispute.shouting, need: dispute.need, taps: dispute.taps, cards: batCards, armed: dispute.arm <= 0 } : null, clockT, swing, choose, shout, rules: R });
      }

      // A result button brings us back here: failed levels restart at once, a cleared one shows the next match card.
      const p = pending; pending = null;
      if (!started()) startMatch(rules('c', 0));
      else if (p && p.card) showCard(p.mode, p.li);
      else if (p) startMatch(rules(p.mode, p.li));
      else showMenu();
      return { destroy() { dead = true; clear(); } };
    }
  };
})();
