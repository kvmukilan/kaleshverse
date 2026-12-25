(function () {
  const KV = window.KV, D = KV.draw;
  const SAY = {
    six: ['Scooter ke upar se! Chhakka!', 'Seedha agli gali mein. Six!', 'Ball chhat pe. Six, aur ball tum laoge.', 'Teesri manzil ki balcony. Six, aur ab ghanti bajani padegi.', 'Bijli ke taar ko chhoo ke gayi. Phir bhi six.'],
    four: ['Deewar pe direct. Chauka!', 'Thak! Deewar ka plaster gaya. Four.', 'Direct deewar. Chaar run pakke.', 'Chalk ke dabbe ke beech mein. Four.', 'Deewar pe laga, fielder hila bhi nahi. Chauka.'],
    three: ['Deewar door hai. Bhaag ke teen.', 'Lambi gali, lamba bhaagna. Teen run.', 'Ball rukti hi nahi. Teen le liye, saans gayi.'],
    two: ['Gap mein. Bhaag ke do.', 'Fielder chappal dhoondh raha tha. Do run.', 'Fielder phone dekh raha tha. Do run.'],
    one: ['Halka sa laga. Ek run.', 'Single le liya, saans phool gayi.', 'Tuk-tuk. Ek run, sab bore ho gaye.'],
    edge: ['Kinara laga, bach gaye. Ek run.', 'Galat shot, sahi kismat. Ek run.', 'Bat ka handle laga. Ek run, haath jhanjhana gaya.'],
    caught: ['One tip, one hand. Pakad liya!', 'Ek tappa, ek haath. Out hai boss.', 'Deewar se lag ke seedha haath mein. Ek haath, out.'],
    window: ['Kaanch toota! Out, aur aunty hisaab likh rahi hain.', 'Khidki gayi. Out plus jurmana.', 'Chhann! Aunty: \u201cPapa ko bhejo shaam ko.\u201d Out.'],
    uncle: ['Ball uncle ke ghar. Out. Ball bhi gayi.', 'Uncle ke aangan mein. Ab ball nahi milegi. Out.', 'Uncle ke gamle mein. Jo maarega wahi laayega. Out.'],
    roof: ['Aunty ki chhat pe. Upar kaun jayega? Out.', 'Seedha aunty ki tanki mein. Out, aur paani bhi ganda.', 'Ball chhat pe, aur seedhi aunty ke paas hai. Out.'],
    scooter: ['Scooter ko lagi! Do run, aur maalik balcony mein aa gaya.', 'TYUN TYUN. Scooter pe lagi, do run fix.', 'Scooter ka sheesha bach gaya. Do run.'],
    ran3: ['Bhaagte hi gaye. Teen se kam pe maane nahi.', 'Eent se eent, phir eent se eent. Saans gayi, run aaye.'],
    zero: ['Seedha fielder ke paas. Khaali jagah dekho.', 'Shot tha, run nahi. Fielder wahin khada tha.', 'Khade reh gaye. Koi run nahi.'],
    runout: ['Aadhe raaste mein eent gir gayi. Run out!', '“Haan bol, na bol!” Bola hi nahi. Run out.', 'Chappal phisli, eent udi. Run out.'],
    lost: ['Ball chhat pe gayi. Pol ka rule: upar gayi toh out.', 'Shot badhiya tha. Par ball chhat pe, aur seedhi kisi ke paas nahi. Out.', 'Upar se gayi. Yahan six nahi, seedha out.'],
    bowled: ['Eent udd gayi. Bowled!', 'Teeno eent gir gayi. Bowled.', 'Seedhi ball thi. Eent bikhar gayi, bowled.'],
    left: ['Balla ghumaya hi nahi. Dot ball.', 'Chhod di? Gully mein wide nahi hota. Dot.', 'Dekhte reh gaye. Dot ball.'],
    wide: ['Itni bahar? Wide. Ek run muft.', 'Ball naali ki taraf gayi. Wide, ek run.', 'Yeh ball padosi ke liye thi. Wide.'],
    dot: ['Hawa mein balla. Dot ball.', 'Balla ghooma, ball nahi mili. Dot.', 'Miss. Wicketkeeper toh hai hi nahi, khud ball lao.']
  };
  const CLAIMS = {
    caught: ['\u201cOne tip ke baad do haath se pakda. Sabne dekha.\u201d', '\u201cBall pehle naali ko lagi thi. Naali ke baad catch nahi hota.\u201d', '\u201cBall scooter se lag ke aayi. Scooter se lagi toh dead ball.\u201d', '\u201cUsne catch chhaati se lagaya. Chhaati se lagana allowed nahi.\u201d'],
    bowled: ['\u201cYeh no-ball tha. Chappal line ke aage thi.\u201d', '\u201cMain ready nahi tha. Yeh trial ball thi.\u201d', '\u201cBowler ne haath ghumaya hi nahi. Yeh throw tha, thurra.\u201d', '\u201cEent pehle se hil rahi thi. Hawa se giri.\u201d'],
    window: ['\u201cKhidki pehle se chatki hui thi. Us pe tape laga tha.\u201d', '\u201cKaanch tootne pe sirf jurmana hota hai, out nahi. Pichhle hafte yahi rule tha.\u201d', '\u201cBall ne nahi toda. Aunty ne khidki zor se band ki thi.\u201d'],
    uncle: ['\u201cBall gate se takra ke bahar aayi. Andar gayi hi nahi.\u201d', '\u201cUncle ka ghar boundary mein count nahi hota. Naya rule.\u201d', '\u201cUncle abhi ghar pe nahi hain. Jab uncle nahi, tab out nahi.\u201d'],
    runout: ['\u201cBat line ke andar tha. Chalk hi mit gayi thi.\u201d', '\u201cEent throw se nahi, bhaagne ki hawa se giri.\u201d', '\u201cFielder raaste mein khada tha. Dubara daud hogi.\u201d'],
    roof: ['\u201cTanki se lag ke wapas aa rahi hai. Ruko zara.\u201d', '\u201cAunty ne ball wapas phenk di. Matlab chhat pe gayi hi nahi.\u201d'],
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
    { p: 'Malviya Nagar', city: 'Delhi', sign: ['GALI NO. 7', 'MALVIYA NAGAR', 'NAI DILLI 110017'], wall: '#a84c34', tag: 'Ghar ki gali', twist: 'Seedha-saadha match. Chhotu ki dheemi ball. Fielder ke beech ki khaali jagah dhoondho.' },
    { p: 'Karol Bagh', city: 'Delhi', sign: ['GALI NO. 12', 'KAROL BAGH', 'NAI DILLI 110005'], wall: '#9a5a3c', tag: 'Naya: spin', twist: 'Pintu ki spin. Tappa ke baad ball rukti hai, der se ghumao.' },
    { p: 'Dadar', city: 'Mumbai', sign: ['CHAWL NO. 3', 'DADAR (W)', 'MUMBAI 400028'], wall: '#6f7f86', tag: 'Naya: baarish', twist: 'Monsoon. Geeli ball tappa ke baad skid karti hai, jaldi ghumao.' },
    { p: 'Khadia', city: 'Ahmedabad', sign: ['DESAI NI POL', 'KHADIA', 'AMDAVAD 380001'], wall: '#b08a4e', tag: 'Naya: six mana hai', twist: 'Pol itni patli hai ki upar gayi ball wapas nahi aati. Six maara toh OUT.' },
    { p: 'Triplicane', city: 'Chennai', sign: ['BIG STREET', 'TRIPLICANE', 'CHENNAI 600005'], wall: '#b5623c', tag: 'Naya: deewar door', twist: 'Chaudi sadak. Deewar door hai, zameen pe sirf 3 milenge. Bhaago ya uthao.' },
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
    ['goli', 'Gale ki goli', 'Jhagde mein har tap rassi zyada kheenchega.'],
    ['dua', 'Mummy ki dua', 'Fielder zyada catch chhodenge.'],
    ['grip', 'Naya grip', 'Six ki timing thodi maaf.'],
    ['chappal', 'Nayi chappal', 'Eenton ke beech tez bhaagoge.'],
    ['aunty', 'Aunty ko mithai', 'Har match ka pehla kaanch maaf. Not out, no fine.'],
    ['card', 'Doosra bat', 'Har match ek aur bat: \u201cbat mera hai\u201d do baar.'],
    ['eent', 'Chauthi eent', 'Har match mein ek wicket zyada.']
  ];
  // Versus rivals, easy to hard. Same order as config.versus.bots; `bat` and `bowl` say the habit you can play on.
  const RIVALS = [
    { name: 'Chhotu', grade: 'Easy', bat: 'Hits it all to the left', bowl: 'Slow and straight' },
    { name: 'Pintu', grade: 'Medium', bat: 'Slower ball fools him', bowl: 'Spin, and guards your last shot' },
    { name: 'Bade Bhaiya', grade: 'Hard', bat: 'Same ball twice? He eats it', bowl: 'Yorkers and surprise pace' }
  ];
  const TEAM = ['#e8327c', '#2f7de0'], TEAM2 = ['#ff7fb0', '#7db4f2'];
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
    const s = { lvl: KV.clamp(num(o.lvl, N) || 1, 1, N), stars: [], best: [], coins: num(o.coins, 99999), ups: {}, ach: {}, tut: o.tut === true, sw: o.sw === true, done: o.done === true,
      life: { windows: num(life.windows, 9999), walks: num(life.walks, 9999) }, endless: num(o.endless, 99999),
      vs: { won: [0, 1, 2].map(i => num(list(bag(o.vs).won)[i], 9999)), lost: [0, 1, 2].map(i => num(list(bag(o.vs).lost)[i], 9999)) },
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
  // The online room outlives a single match, so a rematch keeps the same friend. It closes when you leave the game or open its menu.
  let link = null, begun = null;
  const roomIn = hash => { const m = /^#[!/]*gully\b.*[?&]r=([A-HJ-NP-Z2-9]{6})(?:&|$)/i.exec(hash); return m ? m[1].toUpperCase() : null; };
  const leaveRoom = () => { if (link) { link.close(); link = null; } begun = null; };
  // Between matches: remember a start that arrives before the lobby is on screen.
  function onLink(type, m) { if (type === 'start') begun = m; }
  addEventListener('hashchange', () => { if (link && roomIn(location.hash) !== link.code) leaveRoom(); });

  const starRow = n => [0, 1, 2].map(i => '<i class="star' + (i < n ? ' on' : '') + '"></i>').join('');

  KV.games.gully = {
    name: 'Gully Cricket Kalesh', deva: '\u091b\u0915\u094d\u0915\u093e',
    tagline: 'A ten-mohalla gully tournament, from Malviya Nagar to Chandni Chowk. Swipe the ball into the gaps, steal runs and win the argument.',
    how: ['Swipe up to bat. Lift your finger as the ball reaches the chalk ring.',
      'Short swipe rolls, long swipe flies. The back wall is 4, over it is 6.',
      'Tap to run between the bricks. Hold to keep running.',
      'Given out? Tap fast to win the argument.'],
    versus: true, online: true, versusUnit: 'match points',
    versusHow: ['Bat: swipe up as the ball reaches the chalk ring, tap to run.',
      'Bowl: swipe down and lift where the ball should bounce. Faster swipe, faster ball. Curve it to spin.',
      'Drag your fielders into the gap. Points: runs you make, plus dots and wickets you bowl.'],
    controls: 'Swipe and tap. Keys: Left and Right aim, Space hits, Up lofts, Down pushes softly. Space also runs and pulls the rope.',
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
          catchK: (mods.catchMult || 1) * (up('dua') ? U.dua.mult : 1), cards: C.dispute.batCards + (up('card') ? U.card.cards : 0), pullK: up('goli') ? U.goli.mult : 1,
          scooter: L.scooter, wash: L.wash, car: L.car || null, fieldK: L.fieldSpeed || 1, tough: mode === 'c' ? li : N,
          runTime: C.run.time / (up('chappal') ? U.chappal.mult : 1), pardons: up('aunty') ? U.aunty.pardons : 0, rnd: ds ? ds.rng : Math.random,
          trials: mode === 'c' && !S.sw ? C.trialBalls : 0 };
      }

      // ---------- versus setup: the rival is the seed's remainder by 3, so a link brings back the same match ----------
      const friendOf = seed => (api.challenge && api.challenge.seed === seed ? api.challenge : null), chKey = api.challenge ? api.challenge.seed + '.' + api.challenge.score : undefined;
      const newSeed = lvl => Math.floor(Math.random() * 1.4e9) * 3 + lvl;
      function versusRules(seed, duel) {
        const V = C.versus, li = Math.floor(seeded('gali' + seed)() * N), src = { f: seeded('v' + seed) };
        return { mode: 'v', li: 0, look: LEVELS[li], balls: V.balls, wickets: V.wickets, stars: null, target: Infinity, overs: [0], mods: {}, T: Object.assign({}, C.timing), catchK: V.catchMult, cards: 0, pullK: 1,
          scooter: C.levels[li].scooter, wash: V.wash, car: null, fieldK: 1, tough: 0, runTime: C.run.time, pardons: 0, trials: 0, rnd: () => src.f(), reseed: k => { src.f = seeded(seed + ':' + k); },
          vs: { seed, duel: !!duel, lvl: seed % 3, bot: duel ? null : V.bots[seed % 3], rival: duel ? null : RIVALS[seed % 3], friend: duel ? null : friendOf(seed) } };
      }

      // ---------- menu, shop, trophies, pre-match card ----------
      function showMenu(tab) {
        if (link) leaveRoom();
        if (roomIn(location.hash)) history.replaceState(null, '', '#gully');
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
        } else if (tab === 'versus') {
          root.append(KV.el('h3', '', 'Versus'), KV.el('p', 'gully-sub', 'Bat ' + C.versus.balls + ' balls, then bowl ' + C.versus.balls + '. ' + C.versus.wickets + ' wickets each.'));
          RIVALS.forEach((v, i) => {
            const w = S.vs.won[i], l = S.vs.lost[i];
            root.append(btn('<span><b>' + v.name + '</b><small>Bats: ' + v.bat + '.</small><small>Bowls: ' + v.bowl + '.</small></span><em>' + v.grade + (w + l ? '<br>' + w + '-' + l : '') + '</em>', 'gully-row', 'vs:' + i, () => startMatch(versusRules(newSeed(i)))));
          });
          if (KV.net.enabled()) root.append(btn('<span><b>Online dost</b><small>Apne apne phone pe, live. Link bhejo.</small></span><em>Live</em>', 'gully-row gully-live', 'online', () => showLobby()));
          root.append(btn('<span><b>Two players, one phone</b><small>One bats, one bowls from the other end.</small></span><em>Dost</em>', 'gully-row alt', 'duel', () => startMatch(versusRules(newSeed(0), true))));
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
          root.append(btn('Versus<small>Bot ya dost: bat karo, phir bowling</small>', 'gully-vs', 'versus', () => showMenu('versus')), row);
          mount(root); go.focus({ preventScroll: true }); return;
        }
        const back = btn('Wapas', '', 'back', () => showMenu()); root.append(back);
        mount(root); back.focus({ preventScroll: true });
      }
      // ---------- online: the waiting room ----------
      function showLobby(code, owed) {      // owed: a rematch the server has not heard about yet
        if (!link) { begun = null; link = KV.net.room(code); }
        const L = link, root = KV.el('div', 'gully-menu gully-lobby'), head = KV.el('h3', '', 'Online dost'), line = KV.el('p', 'gully-goal', ''), acts = KV.el('div', 'gully-invite');
        line.setAttribute('role', 'status'); let failed = '';
        const url = () => api.link + '?r=' + L.code, text = () => 'Gully Cricket khelega? Live, abhi. ' + url();
        const wa = KV.el('a', 'btn wa', 'WhatsApp pe bulao'); wa.target = '_blank'; wa.rel = 'noopener';
        const copy = btn('Link copy karo', 'alt', 'copy', () => { const ok = y => { copy.textContent = y ? 'Copy ho gaya' : url(); }; try { navigator.clipboard.writeText(url()).then(() => ok(true), () => ok(false)); } catch (e) { ok(false); } });
        acts.append(KV.el('p', '', 'Yeh link ek dost ko bhejo. Jaise hi woh khole, match shuru. Yeh page khula rakhna.'), wa, copy);
        const FAIL = { full: 'Is room mein pehle se do log hain.', none: 'Yeh room band ho chuka hai. Dost se naya link maango, ya khud banao.', replaced: 'Yeh room doosre tab mein khula hai.' };
        const paint = () => {
          wa.href = 'https://wa.me/?text=' + encodeURIComponent(text());
          if (L.open && roomIn(location.hash) !== L.code) history.replaceState(null, '', '#gully?r=' + L.code);
          line.textContent = failed || (!L.open ? 'Jud rahe hain...' : L.peer ? 'Dost taiyaar ho raha hai...' : L.met ? 'Dost ka page band hai. Wapas aate hi match shuru.' : L.you ? 'Dost abhi page pe nahi hai. Aate hi match shuru.' : 'Dost ka intezaar...');
          acts.hidden = !!failed || !L.open || L.you !== 0 || L.met; fresh.hidden = !failed;
        };
        const fresh = btn('Naya room banao', '', 'newroom', () => { leaveRoom(); history.replaceState(null, '', '#gully'); showLobby(); });
        root.append(head, line, acts, fresh, btn('Wapas', 'alt', 'back', () => showMenu('versus'))); mount(root);
        const go = m => { begun = null; startMatch(netRules(L, m)); };
        L.on = (type, m) => {
          if (dead || link !== L) return onLink(type, m);
          if (type === 'start') return go(m);
          if (type === 'bye') failed = 'Dost chala gaya.'; else if (type === 'fail') failed = FAIL[m.why] || 'Room band ho gaya.';
          else if (type === 'fresh' || (type === 'hi' && owed)) owed = !L.again();
          paint();
        };
        paint(); if (begun) go(begun);
      }
      function netRules(L, m) {
        const me = L.you === m.first ? 0 : 1, R = versusRules(m.seed >>> 0, false);
        Object.assign(R.vs, { bot: null, friend: null, rival: { name: 'Dost', bat: '', bowl: '' }, net: { link: L, me, game: m.game } }); return R;
      }
      function concludeNet(net, sides, why) {
        const A = sides[net.me], B = sides[1 - net.me], d = A.runs - B.runs, line = x => x.runs + '/' + x.wk, walk = why === 'gone', cut = why === 'offline', won = walk || (!cut && d > 0);
        pending = { mode: 'n' };
        return { versus: true, won, persona: !cut, score: A.runs, display: A.runs + ' - ' + B.runs, sub: 'Versus \u00b7 online', nextLabel: why ? 'Phir se judo' : 'Rematch', stats: [['Tum', line(A)], ['Dost', line(B)]],
          title: walk ? 'Dost bhaag gaya' : cut ? 'Match toot gaya' : d > 0 ? 'Tum jeet gaye' : d ? 'Dost jeet gaya' : 'Barabari ka kalesh',
          blurb: walk ? 'Beech match mein chala gaya. Jeet tumhari.' : cut ? 'Network chala gaya. Is baar koi nahi jeeta.' : d > 0 ? 'Dost ball dhoondh ke laayega.' : d ? 'Ball dhoondhne tum jaoge.' : 'Same score. Ek aur over, abhi.' };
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
          if (st.connects === 0) notes.push('Ek bhi ball bat se nahi lagi. Tip: ball chalk ring ko chhue, tab ungli uthao.');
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
        stats.push(['Sixes / fours', st.six + ' / ' + st.four], ['Bhaag ke run', st.ran], ['Wickets lost', r.wickets + ' / ' + R.wickets], ['Arguments won', st.won + ' / ' + st.disputes], ['Chillar', '+' + coins + ' (total ' + S.coins + ')']);
        return { score: r.runs, display: String(r.runs), title, blurb, note: notes.join(' '), stats, sub, nextLabel, stars: R.stars ? stars : undefined };
      }

      // ---------- result of a versus match. Points (for challenge links) = runs made + what your bowling was worth ----------
      function concludeVersus(R, r) {
        const v = R.vs, [A, B] = r.sides, d = A.runs - B.runs, won = d > 0, line = x => x.runs + '/' + x.wk, display = A.runs + ' - ' + B.runs;
        pending = { mode: 'v', duel: v.duel, lvl: v.lvl };
        if (v.duel) return { versus: true, won: true, score: Math.max(A.runs, B.runs), display, sub: 'Versus \u00b7 two players', title: d ? 'Player ' + (won ? 1 : 2) + ' wins' : 'Barabari ka kalesh',
          blurb: d ? 'Player ' + (won ? 2 : 1) + ' ball dhoondh ke laayega.' : 'Same score. Ek aur over, abhi.', stats: [['Player 1 (pink)', line(A)], ['Player 2 (blue)', line(B)]], nextLabel: 'Rematch' };
        S.vs[won ? 'won' : 'lost'][v.lvl]++; save();
        const res = { versus: true, won, score: r.points, display, sub: 'Versus \u00b7 ' + v.rival.name, nextLabel: 'Rematch', challenge: { seed: v.seed, score: r.points },
          stats: [['You', line(A)], [v.rival.name, line(B)], ['Dots and wickets you bowled', r.dots + ' and ' + B.wk], ['Match points', r.points]] };
        if (v.friend) {
          const f = v.friend.score, g = r.points - f;
          pending.seed = v.seed;
          return Object.assign(res, { won: g > 0, title: g > 0 ? 'You beat your friend' : g ? 'Your friend wins' : 'Dead level with your friend', nextLabel: 'Play this match again',
            blurb: 'Match points: you ' + r.points + ', friend ' + f + '. ' + (g > 0 ? 'Ab bahane suno.' : g ? 'Bas ' + -g + ' kam.' : 'Ab toh ek aur over banta hai.'), note: won ? 'You also beat ' + v.rival.name + '.' : d ? v.rival.name + ' won the match, though.' : 'The match itself was a tie.' });
        }
        return Object.assign(res, { title: won ? 'Aaj Ki Gali Tumhari' : d ? 'Ball Tum Laoge' : 'Barabari ka kalesh', blurb: won ? v.rival.name + ' bol raha hai bat kharab tha.' : d ? v.rival.name + ' balcony tak sunaayi de raha hai.' : 'Same score. Ab ghar koi nahi jayega.',
          note: won ? '' : v.rival.bat + '. Drag a fielder there before you bowl.' });
      }

      // ---------- one match ----------
      function startMatch(R) {
        clear(); if (dead) return;
        const T = R.T, M = R.mods, F = C.field, P = C.power, B = C.ball, rnd = R.rnd, rr = (a, b) => a + rnd() * (b - a), pick = a => a[Math.floor(rnd() * a.length)];
        // Lane geometry: CX ball line, Y0 release, YB contact, YS striker's bricks, LX/RW the house walls, WY the back wall, RUN the batter's two creases.
        const CX = 186, Y0 = 162, YB = 466, YS = 526, RX = CX + 8, BX = 160, RUN = [480, 156], LX = 75, RW = 285, WY = 72, BRICK = [[CX, YS + 14], [222, 140]];
        const PANE = [204, 270], GATE = [244, 302], G = 8 * B.loftHeight / (B.loftTime * B.loftTime);
        const scooter = { x: R.scooter[0], y: R.scooter[1], w: 46, h: 20 }, car = R.car ? { x: R.car[0], y: R.car[1], w: 32, h: 64 } : null;
        // Washing hung over the back wall: a lofted ball into it drops dead. It is on another stretch of the wall every over.
        const wash = { x: 0, w: R.wash, sway: 0 }, WASH = [126, 180, 234];
        const SHOT = [['ZAMEEN PE', '#7df0b6'], ['UTHAKE', '#ffd75a']], BAT = { x: 180, y: 458 };
        const wrapEl = KV.el('div', 'gully-play'), g = KV.makeCanvas(wrapEl, W, H), ctx = g.ctx;
        const lerp = (a, b, k) => a + (b - a) * k;
        const curve = (v, pts) => { for (let i = 0; i < pts.length; i++) if (v <= pts[i][0]) return i ? lerp(pts[i - 1][1], pts[i][1], (v - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0])) : pts[0][1]; return pts[pts.length - 1][1]; };
        const calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
        const endless = R.mode === 'e', V = R.vs || null, VC = C.versus; let target = R.target;
        // Online: the batting side's phone runs the match and sends pictures of it; the bowling side shows them and sends its ball, fielders and taps.
        const NET = (V && V.net) || null, me = NET ? NET.me : 0, OC = C.online, auth = () => !NET || batting() === me, out = [];
        const sfx = name => { KV.sfx(name); if (NET && auth()) out.push(['s', name]); };
        const keysToo = !(window.matchMedia && matchMedia('(pointer: coarse)').matches);

        let phase = 'wait', pt = C.pace.wait + 0.5, clockT = 0, ended = false;
        let runs = 0, wickets = 0, bowled = 0, batCards = R.cards, trials = 0, tries = 0, pardons = R.pardons;
        let ball = null, live = null, res = null, tug = null, swingT = 9, breakAt = 0, breakText = '';
        let run = { on: false, from: 0, to: 1, p: 0, held: false, ht: 0, queue: false, back: false }, end = 0, ran = 0, batY = RUN[0];
        let say = V ? '' : endless ? 'Endless. Koi target nahi, bas out mat hona.' : R.look.p + ', ' + R.look.city + '. ' + target + ' chahiye, ' + R.balls + ' ball mein.', sayLines = null, sayFor = null, saySize = 14, floats = [], shards = [];
        let chased = false, drag = null, runPtr = null, runKey = null, keyAim = 0, usedKeys = false;
        let brokenPanes = 0, auntyT = 0, uncleT = 0, scooterT = 0, carT = 0, down = [0, 0], lastSet = null;
        let freeze = 0, shake = 0, flash = null, meter = null, burst = null, bounced = false;
        // Versus: team 0 is you or player 1 and bats first, team 1 is the rival or player 2.
        const coarse = !keysToo, sides = [{ runs: 0, wk: 0 }, { runs: 0, wk: 0 }], KEYS = [{ l: 'a', r: 'd', u: 'w', d: 's', go: [' ', 'f'], sel: ['q', 'e'] }, { l: 'arrowleft', r: 'arrowright', u: 'arrowup', d: 'arrowdown', go: ['enter'], sel: ['shift', '/'] }];
        let inn = 0, card = null, aimT = 0, throwPts = null, grabs = [], dots = 0, runs0 = 0, tugs = 0, kb = null, sel = 0;
        const human = team => (NET ? team === me : V.duel || team === 0), batting = () => inn, fielding = () => 1 - inn, botBats = () => !!V && !NET && !human(batting()), youField = () => !!V && human(fielding());
        const flipped = () => !!V && V.duel && coarse && inn === 1;
        const nameOf = team => (NET ? (team === me ? 'TUM' : 'DOST') : V.duel ? 'P' + (team + 1) : team ? V.rival.name : 'TUM');
        const bot = { eye: null, eyeT: 0, swingAt: 9, shot: null, expect: VC.pace.expect, last: null, intent: null, runT: 0, tapT: 0, lastHit: null, rnd: null, eyeRnd: null };
        const stat = { six: 0, four: 0, windows: 0, won: 0, disputes: 0, walks: 0, connects: 0, argued: 0, streak: 0, sixRun: 0, sixRow: 0, perfects: 0, lastSix: false, left: 0, ran: 0 };

        const overNo = () => Math.floor(bowled / C.perOver);
        const bowlerType = () => R.overs[endless ? overNo() % R.overs.length : Math.min(R.overs.length - 1, overNo())];
        const lastBall = () => !ball.trial && bowled === R.balls - 1;
        const fineFree = () => V || ball.trial || bowled < C.fineFreeBalls;
        const teaching = () => trials < R.trials && (phase === 'wait' || phase === 'runup' || (phase === 'flight' && !ball.swung));
        const hinting = () => V ? human(batting()) && bowled < VC.hintBalls : ball.trial || (R.trials > 0 && stat.connects === 0 && bowled < C.hintBalls);
        const float = (s, x, y, size, c, t) => { floats.push({ s, x, y, size, c, t: t || 1.2, t0: t || 1.2 }); if (NET && auth()) out.push(['f', s, x, y, size, c, t || 1.2]); };
        const inBox = (o, x, y, m) => Math.abs(x - o.x) < o.w / 2 + m && Math.abs(y - o.y) < o.h / 2 + m;

        // ---------- fielders ----------
        const SETS = V ? VC.fields : (M.fielders > 2 ? F.four : F.two).filter(s => s[0] <= R.tough && !s.slice(1).some(p => car && inBox(car, p[0], p[1], 12)));
        const crew = SETS[0].slice(1).map((p, i) => ({ i, x: p[0], y: p[1], hx: p[0], hy: p[1], c: i % 2 ? '#4a7bd0' : '#f5b700', stun: 0, bob: 0 }));
        const bowler = { x: CX - 6, y: 112, hx: CX - 6, hy: 112, bowler: true, stun: 0, bob: 0 };
        crew.push(bowler);
        function hangWash() {
          const at = R.trials && bowled < C.perOver ? [WASH[0]] : WASH.filter(x => x !== wash.x);
          wash.x = pick(at); wash.sway = 1;
        }
        function setField() {
          let s = pick(SETS); if (s === lastSet && SETS.length > 1) s = SETS[(SETS.indexOf(s) + 1) % SETS.length];
          if (trials < R.trials) s = SETS[0];
          lastSet = s; s.slice(1).forEach((p, i) => { crew[i].hx = p[0] + rr(-7, 7); crew[i].hy = p[1] + rr(-8, 8); });
        }
        function stroll(dt) {   // between balls everyone walks to the new field
          for (const f of crew) {
            f.stun = 0; if (f.bowler) continue; if (f.order) { f.hx = f.order.x; f.hy = f.order.y; }
            const dx = f.hx - f.x, dy = f.hy - f.y, d = Math.hypot(dx, dy), k = Math.min(d, 210 * dt);
            if (d > 0.5) { f.x += dx / d * k; f.y += dy / d * k; f.bob += dt; }
          }
        }

        function newBall() {
          const trial = trials < R.trials, W0 = C.bowlers[bowlerType()], Fl = C.flight;
          const speed = endless ? Math.max(C.endless.minSpeed, 1 - C.endless.speedPerOver * overNo()) : 1;
          const t = rr(W0.time[0], W0.time[1]) * speed, b = rr(Fl.bounceAt[0], Fl.bounceAt[1]);
          const kick = trial ? 1 : M.wet ? rr(C.wetKick[0], C.wetKick[1]) : rnd() < W0.kickChance ? rr(W0.kick[0], W0.kick[1]) : 1;
          const straight = !trial && bowled >= C.safeBalls && rnd() < W0.straight;
          const gold = !trial && bowled > 0 && rnd() < C.gold.chance;
          const t1 = t * b, t2 = t * (1 - b) * kick;
          ball = { t: 0, t1, t2, T: t1 + t2, yb: lerp(Y0, YB, b), straight, trial, gold, kick, bh: rr(10, 20), xEnd: CX + (straight ? rr(-3, 3) : rr(Fl.wideOffset[0], Fl.wideOffset[1])), swung: false };
          live = null; res = null; down = [0, 0]; bounced = false; ran = 0; end = 0;
          run = { on: false, from: 0, to: 1, p: 0, held: false, ht: 0, queue: false, back: false };
          if (trial) say = ['Trial 1: ring band ho tab CHHOTA swipe upar' + (keysToo ? ' (ya Space)' : '') + '. Ball zameen pe jayegi.', 'Trial 2: ab LAMBA swipe upar' + (keysToo ? ' (ya Up key)' : '') + '. Ball hawa mein jayegi.', 'Trial 3: chhota swipe, phir TAP karke bhaago' + (keysToo ? ' (Space, phir Space)' : '') + '.'][Math.min(trials, 2)];
          else if (bowled === 0 && R.trials) say = 'Ab asli match. ' + target + ' chahiye, ' + R.balls + ' ball mein. Khaali jagah dekh ke maaro.';
          if (gold) { say = 'Sunehri ball! Is pe jo banega, double.'; float('SUNEHRI BALL \u00d7' + C.gold.mult, W / 2, 250, 22, '#ffd75a', 1.3); }
          if (lastBall()) { say = 'Aakhri ball! Jo maaroge, double milega.'; float('LAST BALL \u00d7' + C.lastBallMult, W / 2, 222, 26, '#f5b700', 1.4); }
        }
        function ballPos(b) {
          let y, h;
          if (b.t < b.t1) { const s = b.t / b.t1; y = lerp(Y0, b.yb, s); h = 24 * (1 - s) + 14 * s * (1 - s); }
          else { const s = (b.t - b.t1) / b.t2; y = b.yb + (YB - b.yb) * s; h = b.bh * Math.abs(Math.sin(Math.PI * Math.min(s, 1.6) * 0.62)); }
          const x = b.xb == null ? lerp(CX, b.xEnd, (y - Y0) / (YB - Y0)) : y < b.yb ? lerp(CX, b.xb, (y - Y0) / (b.yb - Y0)) : lerp(b.xb, b.xEnd, (y - b.yb) / (YB - b.yb));
          return { x, y, h };
        }

        // ---------- the shot ----------
        // deg = swipe angle (0 up the lane, minus leg side), len = swipe length, 0 for a tap.
        function strike(deg, len, loft) {
          if (phase === 'wait' || phase === 'runup' || phase === 'bowl') { if (swingT > 0.5) swingT = 0; return; }
          if (phase !== 'flight' || ball.swung) return;
          if (hinting() && ball.t - ball.T < -T.edge * 2) { swingT = 0; float('Ruko... ring band hone do', RX, YB - 70, 14, '#fff1cf', 0.9); return; }
          ball.swung = true; swingT = 0;
          const err = ball.t - ball.T, a = Math.abs(err) / (V ? ease(ball, loft) : 1);
          if (V && Math.abs(ballPos(ball).x - RX) > VC.reach) { float('Pahunch se bahar', RX, YB - 60, 14, '#fff1cf', 0.9); return; }
          const label = a <= T.perfect ? 'PERFECT!' : a > T.edge ? (err < 0 ? 'Bahut jaldi!' : 'Bahut der!') : Math.round(Math.abs(err) * 1000) + ' ms ' + (err < 0 ? 'early' : 'late');
          meter = { err, label, loft, t: J.meterSeconds, good: a <= (loft ? T.six : T.good) };
          if (a > T.edge) { sfx('tap'); return; }
          if (a <= T.perfect) stat.perfects++;
          stat.connects++;
          const p = ballPos(ball), runTrial = ball.trial && trials === 2;
          if (runTrial) loft = false;
          let pw = loft ? curve(a, [[T.perfect, P.perfect], [T.six, P.six], [T.top, P.top], [T.ok, P.loftOk], [T.edge, P.loftEdge]]) : curve(a, [[T.perfect, P.perfect], [T.good, P.good], [T.ok, P.ok], [T.edge, P.edge]]);
          if (!loft) pw *= len <= 0 ? P.tap : lerp(P.short, 1, KV.clamp((len - C.swipe.min) / (C.swipe.full - C.swipe.min), 0, 1));
          if (runTrial) pw = Math.min(pw, P.trialRun);
          if (V) pw *= 1 + VC.paceBounce * (ball.pace - 0.5);
          const popped = !loft && a > T.ok, off = popped || (loft && a > T.ok) ? rr(-8, 8) : 0;
          const ang = (KV.clamp(deg, -C.swipe.maxSwipe, C.swipe.maxSwipe) * C.swipe.aim + err * (loft ? C.offLineLoft : C.offLine) + off) * Math.PI / 180;
          const v = loft ? B.loftRange / B.loftTime * Math.sqrt(pw) : B.speed * pw;
          live = { x: p.x, y: p.y, h: p.h, vx: Math.sin(ang) * v, vy: -Math.cos(ang) * v, vz: loft ? G * B.loftTime * Math.sqrt(pw) / 2 : popped ? Math.sqrt(2 * G * B.popHeight) : 0,
            loft, popped, t: 0, air: loft || popped, tips: 0, tipT: 9, by: null, holdT: 0, thr: null, over: false, gone: false, hide: false, trail: [] };
          if (V) { const q = guess(live, loft ? 0.9 : 0.6); bot.lastHit = [q[0], q[1]]; bot.runT = VC.runReact; }
          phase = 'live';
          const big = pw > 0.85;
          burst = { x: p.x, y: p.y - p.h, t: 0.22, big, c: loft ? '#f5b700' : '#fff1cf' }; if (NET) out.push(['b', burst.x, burst.y, big, burst.c]);
          if (big) { freeze = C.pace.hitStop * (loft ? 1.4 : 1); shake = loft ? J.shakeSix * 0.6 : J.shakeFour * 0.6; }
          sfx(big ? 'good' : 'tap');
        }

        // ---------- ball in the lane ----------
        function roll(b, dt) {
          b.t += dt; b.tipT += dt; b.trail.unshift([b.x, b.y, b.h]); if (b.trail.length > 6) b.trail.pop();
          b.x += b.vx * dt; b.y += b.vy * dt;
          if (b.h > 0 || b.vz > 0) {
            b.h += b.vz * dt; b.vz -= G * dt;
            if (b.h <= 0) {
              b.h = 0;
              if (b.air) { b.tips++; b.tipT = 0; const k = b.loft && b.tips === 1 ? B.landKeep : 0.9; b.vx *= k; b.vy *= k; if (!b.gone) shards.push({ x: b.x, y: b.y, vx: 0, vy: -20, t: 0.25, c: 'rgba(255,241,207,.7)' }); }
              if (b.air && b.vz < -70) b.vz = -b.vz * B.bounceKeep; else { b.vz = 0; b.air = false; }
            }
          } else {
            const v = Math.hypot(b.vx, b.vy), n = Math.max(0, v - B.friction * dt), k = v ? n / v : 0;
            b.vx *= k; b.vy *= k;
          }
          if (b.gone) { if (b.y < -60 || b.x < 34 || b.x > 326) b.hide = true; return; }
          if (b.y <= WY + 5 && b.vy < 0) {
            if (b.h > B.wallHeight && !b.dead && Math.abs(b.x - wash.x) < wash.w / 2 + 3) {
              b.y = WY + 6; b.vx *= 0.15; b.vy = 26; b.vz = 0; wash.sway = 1; sfx('tap'); float('Kapdon mein phansi!', wash.x, 58, 14, '#fff1cf', 1); return;
            }
            if (b.h > B.wallHeight) { b.gone = true; if (!b.dead) resolve(M.noSix ? 'lost' : 'six'); return; }
            b.y = WY + 5; b.vy *= -0.3; b.vx *= 0.4; if (!b.dead) return resolve(M.groundRuns ? 'three' : 'four');
          }
          const left = b.x < LX + 5 && b.vx < 0, right = b.x > RW - 5 && b.vx > 0;
          if (left || right) {
            const over = b.h > B.houseHeight, hole = b.h > 10 && (left ? b.y > PANE[0] && b.y < PANE[1] : b.y > GATE[0] && b.y < GATE[1]);
            if (!b.dead && (over || hole)) { b.gone = true; if (left && !over) b.hide = true; return resolve(left ? over ? 'roof' : 'window' : 'uncle'); }
            b.x = left ? LX + 5 : RW - 5; b.vx *= -B.sideKeep; b.vy *= 0.94; thud(b);
          }
          if (b.y > YS + 16 && b.vy > 0) { b.y = YS + 16; b.vy *= -0.3; }
          if (b.dead) return;
          if (b.h < 22 && inBox(scooter, b.x, b.y, 4)) { b.vx *= -0.2; b.vy *= -0.3; return resolve('scooter'); }
          if (car && b.h < 26 && inBox(car, b.x, b.y, 4)) {
            const px = car.w / 2 + 4 - Math.abs(b.x - car.x), py = car.h / 2 + 4 - Math.abs(b.y - car.y);
            if (px < py) { const s = b.x < car.x ? -1 : 1; b.x += s * px; b.vx = s * Math.abs(b.vx) * 0.6; } else { const s = b.y < car.y ? -1 : 1; b.y += s * py; b.vy = s * Math.abs(b.vy) * 0.45; }
            carT = 1; thud(b);
          }
        }
        function thud(b) { if (Math.hypot(b.vx, b.vy) < 60) return; sfx('tick'); for (let i = 0; i < 4; i++) shards.push({ x: b.x, y: b.y - b.h, vx: KV.rand(-50, 50), vy: KV.rand(-60, 20), t: 0.3, c: '#d9a08c' }); }
        // Where the ball will be t seconds from now, ignoring walls: good enough for a fielder's guess, and it is redone every frame.
        function guess(b, t) {
          let x = b.x, y = b.y, vx = b.vx, vy = b.vy;
          if (b.air) { const land = (b.vz + Math.sqrt(Math.max(0, b.vz * b.vz + 2 * G * b.h))) / G; if (t <= land) return [x + vx * t, y + vy * t]; x += vx * land; y += vy * land; const k = b.loft && !b.tips ? B.landKeep : 0.9; vx *= k; vy *= k; t -= land; }
          const v = Math.hypot(vx, vy); if (!v) return [x, y];
          const s = Math.min(t, v / B.friction), d = v * s - B.friction * s * s / 2; return [x + vx / v * d, y + vy / v * d];
        }
        function intercept(b, f, sp) {
          let at = null;
          for (let t = 0; t <= 2.6; t += 0.13) { const q = guess(b, t), x = KV.clamp(q[0], LX + 9, RW - 9), y = KV.clamp(q[1], WY + 12, RUN[0]); at = [x, y]; if (Math.hypot(x - f.x, y - f.y) <= sp * t + 4) return { at, when: t }; }
          return { at, when: 9 };
        }
        function chase(f, x, y, sp, dt) { const dx = x - f.x, dy = y - f.y, d = Math.hypot(dx, dy), k = Math.min(d, sp * dt); if (d > 0.5) { f.x += dx / d * k; f.y += dy / d * k; f.bob += dt; } }
        function field(dt) {
          const b = live, slow = ball.trial ? 1.2 : 0;
          if (b.over) return;
          if (b.thr) return thrown(dt);
          if (b.by) {
            b.holdT += dt; b.x = b.by.x + 6; b.y = b.by.y; b.h = 10;
            if (b.holdT >= F.pick && run.on) toss(); else if (b.holdT >= F.pick + F.hold && !run.on) deadBall();
            return;
          }
          const plans = [];
          for (const f of crew) {
            if (f.stun > 0) { f.stun -= dt; continue; }
            const sp = (f.bowler ? F.bowlerSpeed : F.speed) * R.fieldK;
            if (f.order) { chase(f, f.order.x, f.order.y, sp * VC.orderBoost, dt); continue; }
            if (b.t > F.react + slow) {
              const { at, when } = intercept(b, f, sp);
              plans.push({ f, at, when, sp });
            }
          }
          plans.sort((p, q) => p.when - q.when).slice(0, 2).forEach(({ f, at, sp }) => {
            const dx = at[0] - f.x, dy = at[1] - f.y, d = Math.hypot(dx, dy), k = Math.min(d, sp * dt);
            if (d > 0.5) { f.x += dx / d * k; f.y += dy / d * k; f.bob += dt; }
          });
          for (const f of crew) {
            if (f.stun > 0 || b.t < 0.06 || Math.hypot(b.x - f.x, b.y - f.y) > (f.bowler ? F.bowlerReach : F.reach) || b.h > (b.tips ? 24 : 34)) continue;
            if (f.bowler && Math.hypot(b.vx, b.vy) > F.dodge) { if (!f.ducked) { f.ducked = 0.5; float('Bacha!', f.x, f.y - 30, 13, '#fff1cf', 0.7); } continue; }
            if ((b.loft || b.popped) && !ball.trial && (b.tips === 0 || (b.tips === 1 && b.tipT < 0.4))) {
              const full = b.tips === 0;
              if (rnd() < Math.min(0.95, (full ? C.catches.full : C.catches.tip) * R.catchK)) { b.by = f; b.over = true; b.x = f.x + 7; b.y = f.y; b.h = 20; return resolve('caught'); }
              if (full) { f.stun = F.spill; b.vx *= 0.3; b.vy *= -0.25; b.vz = 40; b.tips = 2; float('Chhod diya!', f.x, f.y - 30, 15, '#35e08a', 1); sfx('good'); return; }
            }
            b.by = f; b.holdT = 0; sfx('tap'); return;
          }
          if (b.t > F.maxLive && !run.on) deadBall();
        }
        function toss() {
          const b = live, to = BRICK[run.to];
          b.thr = { x: b.x, y: b.y, to: run.to, t: 0, dur: Math.max(0.12, Math.hypot(to[0] - b.x, to[1] - b.y) / F.throwSpeed), hit: !ball.trial && rnd() < F.hit };
          sfx('tick');
        }
        function thrown(dt) {
          const b = live, h = b.thr, to = BRICK[h.to]; h.t += dt;
          const s = Math.min(1, h.t / h.dur), miss = h.hit ? 0 : 16;
          b.x = lerp(h.x, to[0] + miss, s); b.y = lerp(h.y, to[1], s); b.h = 12 + 22 * Math.sin(Math.PI * s);
          if (s < 1) return;
          b.over = true; b.h = 0; run.queue = false;
          if (h.hit) { down[h.to] = 0.01; shake = Math.max(shake, 3); thud({ x: b.x, y: b.y, h: 4, vx: 99, vy: 0 }); }
          if (run.on && run.p < C.run.safeAt) {
            if (h.hit) return resolve('runout');
            float('Nishana chook gaya!', to[0], to[1] - 34, 14, '#35e08a', 1.1);
          } else if (h.hit) float('Pahunch gaya!', to[0], to[1] - 34, 14, '#35e08a', 1);
          if (!run.on) deadBall();
        }
        function deadBall() {
          live.over = live.dead = true;
          resolve(ran === 0 ? 'zero' : ran === 1 ? (live.popped ? 'edge' : 'one') : ran === 2 ? 'two' : 'ran3');
        }

        // ---------- running between the bricks ----------
        function runPress() {
          if (phase !== 'live' || live.over) return;
          run.held = true; run.ht = 0;
          if (!run.on) startRun(); else if (!run.back) run.queue = true;
        }
        function startRun() { run.on = true; run.back = false; run.queue = false; run.from = end; run.to = 1 - end; run.p = 0; sfx('tick'); }
        function runRelease() {
          if (!run.held) return; run.held = false;
          if (run.on && !run.back && run.ht > C.run.tapTime && run.p < 0.5) { const f = run.from; run.from = run.to; run.to = f; run.p = 1 - run.p; run.back = true; run.queue = false; float('Wapas!', BX, batY - 34, 14, '#fff1cf', 0.7); }
        }
        function sprint(dt) {
          if (run.held) run.ht += dt;
          if (!run.on) return;
          run.p += dt / R.runTime; batY = lerp(RUN[run.from], RUN[run.to], Math.min(1, run.p));
          if (run.p < 1) return;
          end = run.to; run.on = false;
          if (!run.back) { ran++; stat.ran++; score(1, BX + 34, batY - 20); }
          const again = !live.over && !run.back && (run.queue || (run.held && run.ht > C.run.tapTime)); run.queue = false;
          if (again) startRun(); else if (live.over) deadBall();
        }

        function score(n, x, y, big) {
          const got = V ? n : n * (lastBall() ? C.lastBallMult : 1) * (ball.gold ? C.gold.mult : 1);
          if (got <= 0) return;
          runs += got; float(big ? got + '!' : '+' + got, x, y, big ? 58 : 30, '#f5b700', big ? 1.4 : 1); if (!big) sfx('tick');
          if (!endless && !chased && runs >= target) {
            chased = true; if (V) { sfx('win'); float(V.duel ? nameOf(inn) + ' JEET GAYA!' : nameOf(inn) + ' NE CHASE KAR LIYA', W / 2, 232, V.duel ? 32 : 19, '#35e08a', 2); return; }
            stat.left = R.balls - bowled - (ball.trial ? 0 : 1); sfx('win'); float('JEET GAYE!', W / 2, 232, 36, '#35e08a', 2);
          }
        }
        function miss() {
          if (ball.straight) down[0] = 0.01;
          resolve(ball.straight ? 'bowled' : ball.wide ? 'wide' : ball.swung ? 'dot' : 'left');
        }
        // The ball is finished with: work out runs, fines, noise and the line at the bottom.
        const BASE = { six: C.runs.six, four: C.runs.four, three: M.groundRuns || 0, scooter: C.runs.scooter };
        function resolve(k) {
          const boundary = k === 'six' || k === 'four', out = ['lost', 'roof', 'uncle', 'window', 'caught', 'runout', 'bowled'].includes(k), was = chased;
          res = { kind: k, out }; phase = 'result'; pt = k in BASE || out ? C.pace.result : C.pace.ranResult;
          if (live) live.dead = true; run.on = run.held = run.queue = false;
          say = pick(SAY[k]);
          if (k === 'six') { stat.six++; scooterT = 1.6; sfx('coin'); shake = J.shakeSix; stat.sixRun++; stat.sixRow = Math.max(stat.sixRow, stat.sixRun); if (lastBall()) stat.lastSix = true; } else stat.sixRun = 0;
          if (k === 'four' || k === 'three') {
            if (k === 'four') stat.four++; sfx('coin'); shake = Math.max(shake, J.shakeFour);
            for (let i = 0; i < 9; i++) shards.push({ x: live.x, y: WY - 4, vx: KV.rand(-60, 60), vy: KV.rand(10, 90), t: KV.rand(0.3, 0.6), c: '#d9a08c' });
          }
          if (k === 'scooter') { scooterT = 1.6; sfx('coin'); shake = Math.max(shake, 3); }
          if (boundary) stat.streak++; else stat.streak = 0;
          if (k in BASE) {
            const combo = !V && boundary && stat.streak >= C.combo.at ? C.combo.bonus : 0;
            score(BASE[k] - Math.min(ran, BASE[k]) + combo, W / 2, 322, k !== 'scooter');   // runs already run on this ball are part of the boundary
            if (!V && stat.streak >= 2) float(stat.streak + ' boundary lagataar!' + (combo ? ' +' + combo + ' bonus' : stat.streak === C.combo.at - 1 ? ' Ek aur = bonus' : ''), W / 2, 276, 15, '#fff1cf', 1.4);
          }
          if (k === 'wide') score(VC.wideRuns, W / 2, 322);
          if (chased && !was && !V) say = 'Target paar! Ab star ke liye khelo: ' + (R.stars[1] - runs > 0 ? R.stars[1] + ' pe do star.' : R.stars[2] + ' pe teen star.');
          if (k === 'window') {
            brokenPanes++; stat.windows++; auntyT = 3;
            if (NET) out.push(['k', live.y]);
            for (let i = 0; i < 12; i++) shards.push({ x: 58, y: live.y, vx: KV.rand(20, 130), vy: KV.rand(-90, 60), t: KV.rand(0.4, 0.8), c: '#e8f7fb' });
            if (!ball.trial && pardons > 0) { pardons--; res.out = false; say = 'Kaanch toota, par aunty ko mithai pahunchi thi. Is baar maaf. Not out.'; float('Aunty: maaf kiya', 112, 214, 15, '#35e08a', 1.6); sfx('good'); }
            else {
              const fine = fineFree() ? 0 : Math.min(runs, C.windowFine); runs -= fine; res.paid = fine;
              if (fine) float('\u2212' + fine + ' fine', 104, 214, 17, '#ff8f7a', 1.4);
              else if (!V && !ball.trial && bowled < C.fineFreeBalls) { say = 'Kaanch toota! Pehla over hai, aunty ne sirf warning di. Par out.'; float('Sirf warning', 104, 214, 15, '#fff1cf', 1.4); }
            }
          }
          if (res.out) {
            float(ball.trial ? 'TRIAL BALL' : k === 'runout' ? 'RUN OUT!' : 'OUT!', W / 2, 322, ball.trial ? 34 : 46, ball.trial ? '#fff1cf' : '#ff8f7a');
            if (!ball.trial) { flash = { c: '232,50,50', t: 0.35 }; shake = Math.max(shake, J.shakeOut); sfx('bad'); }
          }
          if (k === 'uncle') uncleT = 3;
          if (ball.trial) say = res.out ? 'Trial ball thi, out nahi maana jayega.' : k in BASE || ran ? 'Trial ball pe run? Toh count hoga, obviously.' : say;
        }

        function afterResult() {
          if (ball.trial) return advance();
          if (V) { if (res.out && CLAIMS[res.kind] && tugs < VC.tug.perInnings && rnd() < C.dispute.chance) { tugs++; return startTug(); } if (res.out) wickets++; return vsAdvance(); }
          if (res.out && !M.noDispute && CLAIMS[res.kind] && rnd() < C.dispute.chance) return startTug();
          if (res.out) { wickets++; if (M.noDispute) say = 'Uncle ne ungli utha di. Out. Jhagda mana hai.'; }
          advance();
        }
        function advance() {
          if (ball && ball.trial) {
            tries++;
            const learnt = trials === 2 ? ran > 0 : live && (trials === 0 || live.loft);
            if (learnt || tries >= C.trialTries) { trials++; tries = 0; }
            if (trials >= R.trials) { S.tut = S.sw = true; save(); }
          } else bowled++;
          ball = null; live = null; keyAim = 0; end = 0; setField();
          if (wickets >= R.wickets || bowled >= R.balls) { phase = 'over'; pt = C.pace.endPause; }
          else if (bowled > 0 && bowled % C.perOver === 0 && breakAt !== bowled) { phase = 'break'; pt = C.pace.overBreak; breakAt = bowled; hangWash(); breakText = KV.pick(BREAKS); sfx('tick'); }
          else { phase = 'wait'; pt = C.pace.wait; }
        }

        // ---------- disputed decision: a tug-of-war that starts by itself ----------
        function startTug() {
          const X = C.dispute;
          stat.disputes++; phase = 'tug'; drag = null;
          tug = { pos: 0, show: 0, arm: X.armDelay, grace: X.grace, t: X.seconds, taps: 0, kick: 9, drag: X.drag[Math.min(stat.argued, X.drag.length - 1)], risk: fineFree() || res.paid ? 0 : Math.min(runs, X.argueFine), claim: pick(CLAIMS[res.kind]), yell: '', grab: null, lift: 0, over: null };
          if (V) { tug.t = VC.tug.seconds; tug.arm = VC.tug.armDelay; tug.risk = 0; tug.hits = [0, 0]; bot.tapT = VC.tug.armDelay + 0.25; }
          sfx('bad');
        }
        // One tap on the rope from either side: batting pulls left (not out), fielding pulls right (out).
        function vsHeave(team) {
          if (!tug || tug.over || tug.arm > 0) return;
          if (!auth()) { if (team === me && NET.link.send({ g: NET.game, h: 1 })) { tug.kickF = 0; sfx('tick'); } return; }
          const bat = team === batting(), mine = human(team);
          tug.taps++; tug.hits[team]++; tug.pos += (bat ? 1 : -1) * VC.tug.pull; if (bat) tug.kick = 0; else tug.kickF = 0;
          if (mine) { tug.yell = YELLS[(tug.hits[team] - 1) % YELLS.length]; sfx('tick'); }
          for (let i = 0; i < 2; i++) shards.push({ x: (bat ? 74 : 286) + KV.rand(-14, 14), y: 330, vx: KV.rand(-60, 60), vy: KV.rand(-60, -10), t: 0.35, c: '#d8c49a' });
          if (Math.abs(tug.pos) >= 1) vsSettle(tug.pos > 0);
        }
        function vsSettle(notOut) {
          tug.over = notOut ? 'won' : 'lost'; pt = 1.1;
          if (notOut) { down = [0, 0]; say = 'Not out! ' + nameOf(batting()) + ' zyada zor se chillaya.'; } else { wickets++; say = 'Out hi hai. Fielders ki awaaz bhaari padi.'; }
          sfx(V.duel || notOut === (inn === 0) ? 'good' : 'bad'); shake = 4;
          float(notOut ? 'NOT OUT' : 'OUT', W / 2, 214, 42, notOut ? '#35e08a' : '#ff8f7a', 1.4);
        }
        function heave() {
          if (!tug || tug.over || tug.arm > 0) return;
          tug.taps++; tug.kick = 0; tug.pos += C.dispute.pull * R.pullK; tug.yell = YELLS[(tug.taps - 1) % YELLS.length]; sfx('tick');
          for (let i = 0; i < 2; i++) shards.push({ x: 74 + KV.rand(-14, 14), y: 330, vx: KV.rand(-60, 20), vy: KV.rand(-60, -10), t: 0.35, c: '#d8c49a' });
          if (tug.pos >= 1) settle('won');
        }
        function grabBat() { if (tug && !tug.over && tug.arm <= 0 && batCards > 0) settle('bat'); }
        function settle(how) {
          const back = res.paid || 0, tried = tug.taps >= C.dispute.walkTaps;
          const out = how === 'lost';
          tug.over = how; pt = 1.1; tug.grab = null;
          if (tried) stat.argued++;
          if (how === 'won') say = KV.pick(['Gala baith gaya, par not out!', 'Fielders thak ke maan gaye. Not out!', 'Itna khincha ki aunty ne khidki band kar li. Not out.']);
          else if (how === 'bat') { batCards--; say = '\u201cBat mera hai, main ghar ja raha hoon.\u201d Sab maan gaye. Not out.'; }
          else if (tried) { runs -= tug.risk; say = (tug.t <= 0 ? 'Bas zara sa reh gaya. ' : 'Fielders ne kheench liya. ') + (tug.risk ? 'Out, aur ' + tug.risk + ' run fine alag.' : 'Out, par fine se bach gaye.'); if (tug.risk) float('\u2212' + tug.risk + ' fine', W / 2, 400, 20, '#ff8f7a', 1.2); }
          else { stat.walks++; say = 'Izzat se chale gaye. Out.'; }
          if (out) { wickets++; sfx('bad'); } else { stat.won++; down = [0, 0]; sfx('good'); shake = 4; }
          float(out ? 'OUT' : 'NOT OUT', W / 2, 214, 42, out ? '#ff8f7a' : '#35e08a', 1.4);
          if (!out && back) { runs += back; res.paid = 0; float('+' + back + ' fine wapas', W / 2, 400, 17, '#35e08a', 1.4); }
        }
        function tugStep(dt) {
          const X = C.dispute; tug.kick += dt; tug.show += (tug.pos - tug.show) * Math.min(1, dt * 14);
          if (tug.over) { if (tug.over === 'bat') tug.lift = Math.min(1, tug.lift + dt * 5); if (tug.over !== 'lost') tug.pos = Math.min(1.1, tug.pos + dt * 2); else tug.pos = Math.max(-1.25, tug.pos - dt); if ((pt -= dt) <= 0) { tug = null; if (V) vsAdvance(); else advance(); } return; }
          if (tug.arm > 0) { tug.arm -= dt; return; }
          if (V) {
            tug.t -= dt; tug.kickF = (tug.kickF == null ? 9 : tug.kickF) + dt;
            if (V.bot && (bot.tapT -= dt) <= 0) { bot.tapT = V.bot.tapGap * (0.75 + 0.5 * rnd()); vsHeave(1); }
            if (tug && !tug.over && tug.t <= 0) vsSettle(tug.pos > 0);
            return;
          }
          if (tug.taps === 0 && tug.grace > 0) { tug.grace -= dt; return; }
          tug.t -= dt; tug.pos -= tug.drag * (1 + X.heave * Math.sin(tug.t * 8)) * dt;
          if (tug.pos <= -1) settle('lost'); else if (tug.t <= 0) settle(tug.pos > 0 ? 'won' : 'lost');
        }

        // ---------- versus: two innings, bowling by swipe, and the rival's brain ----------
        const lengthOf = yb => (yb - Y0) / (YB - Y0);
        const ease = (b, loft) => { const n = lengthOf(b.yb), E = VC.ease, N0 = VC.length; return n >= N0.toss ? E.toss : n >= N0.yorker ? (loft ? E.yorkerLoft : E.yorker) : n < N0.short && loft ? E.shortLoft : 1; };
        const points = () => { const Q = VC.points; return sides[0].runs + dots * Q.dot + (inn ? wickets * Q.wicket : 0) + (phase === 'over' && sides[0].runs > sides[1].runs ? Q.win : 0); };
        const need = () => sides[0].runs + 1 - runs;
        const gauss = f => { let u = 0; while (!u) u = f(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.283 * f()); };
        const axis = team => {
          const on = k => (keys.down.has(k) ? 1 : 0), sets = V.duel ? [KEYS[team]] : KEYS; let x = 0, y = 0;
          sets.forEach(q => { x += on(q.r) - on(q.l); y += on(q.d) - on(q.u); }); return { x: KV.clamp(x, -1, 1), y: KV.clamp(y, -1, 1) };
        };
        function vsStart() { card = { t: VC.introSeconds, age: 0, first: true }; phase = 'card'; say = NET ? 'Dost aa gaya. Match shuru.' : V.duel ? 'P1 bats first. Tap when both are ready.' : V.rival.bowl + '.'; }
        function vsReady() {
          R.reseed(inn + '.' + bowled); bot.rnd = seeded(V.seed + ':bot:' + inn + '.' + bowled); bot.eyeRnd = seeded(V.seed + ':eye:' + inn + '.' + bowled);
          ball = null; live = null; res = null; down = [0, 0]; ran = end = 0; keyAim = 0; runs0 = runs; run = { on: false, from: 0, to: 1, p: 0, held: false, ht: 0, queue: false, back: false };
          const left = R.balls - bowled, words = inn ? nameOf(1) + ' ko ' + left + ' ball mein ' + need() + ' chahiye.' : '';
          if (NET || youField()) {
            phase = 'bowl'; aimT = V.duel ? VC.duelAimSeconds : VC.aimSeconds; bot.eye = null; bot.eyeT = 0.3; kb = null; sel = 0;
            say = NET ? words || 'DOST ball daalega. Ring band ho tab swipe upar.' : V.duel ? (words || 'P2 bowls. P1, watch the ring.') : words + (bowled ? '' : keysToo ? ' Arrows: tappa. Space dabao, chhodo. Shift: fielder.' : ' Fielder kheencho, phir ball daalo.');
          } else {
            phase = 'wait'; pt = VC.wait; botField();
            say = bowled ? left + ' ball baaki. ' + (bot.bowl.follow && bot.lastHit ? V.rival.name + ' ne wahin fielder laga diya.' : 'Khaali jagah dekho.') : 'Ring band ho tab swipe upar. Phir tap karke bhaago.';
          }
        }
        function vsAdvance() {
          if (inn && runs === runs0 && !ball.wide) dots++;
          bowled++; sides[inn].runs = runs; sides[inn].wk = wickets; grabs = []; crew.forEach(f => { f.order = null; });
          if (chased || wickets >= R.wickets || bowled >= R.balls) {
            if (inn) {
              phase = 'over'; pt = VC.endPause; const d = sides[0].runs - sides[1].runs;
              if (d > 0) float((NET ? nameOf(0) : V.duel ? 'P1' : 'TUM') + ' JEET GAY' + (V.duel ? 'A!' : 'E!'), W / 2, 250, 34, '#35e08a', 2); else if (!d) float('BARABARI!', W / 2, 250, 34, '#ffd75a', 2);
              say = d > 0 ? 'Target bach gaya!' : d ? 'Chase ho gaya.' : 'Dono ke run barabar.'; return;
            }
            inn = 1; target = runs + 1; runs = wickets = bowled = tugs = 0; bot.lastHit = null; bot.last = null; bot.expect = VC.pace.expect; batY = RUN[0];
            R.reseed('wash'); hangWash(); lastSet = null; setField(); card = { t: VC.changeSeconds, age: 0 }; phase = 'card'; sfx('coin');
            say = NET ? 'Badli! Ab doosre ki batting.' : V.duel ? 'Swap: P1 bowls now.' : V.rival.bat + '.'; ball = null; live = null; drag = null; return;
          }
          vsReady();
        }
        // Bot captain: a seeded field, plus a man where you hit the last one if that is their habit.
        function botField() {
          setField(); bot.bowl = V.bot.bowl;
          if (bot.bowl.follow && bot.lastHit) {
            const Z = VC.zone, q = bot.lastHit, f = crew.filter(o => !o.bowler).sort((a, b) => Math.hypot(a.hx - q[0], a.hy - q[1]) - Math.hypot(b.hx - q[0], b.hy - q[1]))[0];
            f.hx = KV.clamp(q[0], Z[0], Z[2]); f.hy = KV.clamp(q[1], Z[1] + 40, Z[3]);
          }
        }
        function botDelivery() {
          const W0 = V.bot.bowl, f = bot.rnd, mix = q => lerp(q[0], q[1], f()), y = mix(W0.y), n = lengthOf(y);
          const spin = f() < W0.spin ? (f() < 0.5 ? -1 : 1) * (0.4 + 0.6 * f()) : 0, turn = spin * VC.turn * Math.min(1, (YB - y) / 110);
          const at = CX + W0.x + gauss(f) * W0.sdX - turn;      // where it should cross the crease, worked back to a bounce point
          return { x: CX + (at - CX) * n, y, pace: mix(W0.pace), spin };
        }
        // The one way a ball gets bowled, by finger, keys or bot: a bounce point, a pace and a spin.
        function bowl(q) {
          if (!auth()) {      // online: the ball goes to the batter's phone; if it gets lost on the way we may bowl again
            throwPts = null; kb = null; if (NET.link.send({ g: NET.game, n: ballNo(), b: [q.x, q.y, q.pace, q.spin] })) { sent = OC.resend; say = 'Ball gayi!'; sfx('tap'); } return;
          }
          const P0 = VC.pace, yb = KV.clamp(q.y, VC.bounceY[0], VC.bounceY[1]), xb = KV.clamp(q.x, VC.bounceX[0], VC.bounceX[1]), n = lengthOf(yb), pace = KV.clamp(q.pace, 0, 1), spin = KV.clamp(q.spin, -1, 1);
          const t = lerp(P0.slow, P0.fast, pace), kick = 1 + VC.hold * Math.abs(spin), t1 = t * n, t2 = t * (1 - n) * kick, xEnd = endOf(xb, yb, spin);
          ball = { t: 0, t1, t2, T: t1 + t2, yb, xb, xEnd, straight: Math.abs(xEnd - CX) <= VC.brick, wide: xEnd < VC.wideX[0] || xEnd > VC.wideX[1], trial: false, gold: false, kick, bh: n < VC.length.short ? 26 : rr(10, 18), swung: false, pace, spin };
          bounced = false; throwPts = null; kb = null; phase = 'runup'; pt = C.pace.runup; bowler.x = CX - 6; sfx('tap');
          if (youField()) say = (pace > 0.65 ? 'Tez' : pace < 0.25 ? 'Dheemi' : 'Medium') + (Math.abs(spin) > 0.25 ? ' spin' : '') + (n >= VC.length.toss ? ', par full toss!' : n >= VC.length.yorker ? ' yorker!' : n < VC.length.short ? ', short.' : ', achhi length.');
        }
        const endOf = (xb, yb, spin) => xb + (xb - CX) * (YB - yb) / (yb - Y0) + spin * VC.turn * Math.min(1, (YB - yb) / 110);
        // A finger path becomes a ball: it bounces where the finger lifts, as fast as the finger was going, and turns the way the path was bending.
        function readSwipe(pts, now) {
          const a = pts[0], z = pts[pts.length - 1], dx = z[0] - a[0], dy = z[1] - a[1], len = Math.hypot(dx, dy); if (dy < VC.minSwipe) return null;
          let path = 0, from = now, dev = 0;
          for (let i = pts.length - 1; i > 0; i--) { if (now - pts[i - 1][2] > VC.speedWindow && path) break; path += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); from = pts[i - 1][2]; }
          for (const p of pts) { const d = ((p[0] - a[0]) * dy - (p[1] - a[1]) * dx) / len; if (Math.abs(d) > Math.abs(dev)) dev = d; }
          const v = path / Math.max(0.03, now - from), c = dev / len, K = VC.curve;
          return { x: z[0], y: z[1], pace: KV.clamp((v - VC.swipeSpeed[0]) / (VC.swipeSpeed[1] - VC.swipeSpeed[0]), 0, 1), spin: -Math.sign(c) * KV.clamp((Math.abs(c) - K[0]) / (K[1] - K[0]), 0, 1) };
        }
        const secs = () => performance.now() / 1000;
        function creep(dt) { for (const f of crew) if (f.order) chase(f, f.order.x, f.order.y, VC.creep, dt); }
        function vsBetween(dt) {
          if (phase === 'card') { card.age += dt; if (!V.duel) card.t -= dt; if (card.t <= 0) { card = null; vsReady(); } return; }
          bowler.x += (CX - 6 - bowler.x) * Math.min(1, dt * 7); bowler.y += (112 - bowler.y) * Math.min(1, dt * 7);
          if (phase === 'wait') { if ((pt -= dt) <= 0) bowl(botDelivery()); return; }
          if (botBats() && (bot.eyeT -= dt) <= 0) { bot.eyeT = V.bot.look; bot.eye = chooseShot(); }
          if (!NET) keyBowl(dt);
          if (phase === 'bowl' && (aimT -= dt) <= 0) { float('Jaldi daal bhai!', W / 2, 250, 20, '#ffd75a', 1); bowl((throwPts && readSwipe(throwPts, secs())) || { x: CX + 6, y: 372, pace: 0.05, spin: 0 }); }
        }

        // ---------- rival batting: looks for the gap it can see, then swings with human error ----------
        function openness(deg) {        // how far the nearest fielder stays from a ground shot along this swipe
          let x = RX, y = YB - 12, worst = 90; const a = deg * C.swipe.aim * Math.PI / 180, dy = -Math.cos(a); let dx = Math.sin(a), gone = 0;
          while (y > WY + 8) { x += dx * 12; y += dy * 12; gone += 12; if (x < LX + 5 || x > RW - 5) dx = -dx * 0.7; for (const f of crew) if (!f.bowler) worst = Math.min(worst, Math.hypot(f.x - x, f.y - y) - gone * 0.08); }
          return worst;
        }
        function chooseShot() {
          const Q = V.bot, f = bot.eyeRnd, rate = need() / Math.max(1, R.balls - bowled), loft = f() < Q.loft + (rate > 3.5 ? 0.3 : rate < 1.5 ? -0.2 : 0);
          let best = null;
          for (let d = loft ? -28 : -80; d <= (loft ? 22 : 80); d += 10) {
            const wall = RX + Math.tan(d * C.swipe.aim * Math.PI / 180) * 390;
            const v = (loft ? Math.min(60, Math.abs(wall - wash.x)) : openness(d)) - Math.abs(d - Q.habit[0]) / 50 * Q.habit[1] + f() * 14;
            if (!best || v > best.v) best = { deg: d, loft, v };
          }
          if (f() < Q.bluff) best.show = -best.deg || 40;       // the hard one sometimes points the bat the wrong way
          return best;
        }
        function planShot() {
          const Q = V.bot, f = bot.rnd, b = ball, L = bot.last, eye = bot.eye || { deg: Q.habit[0], loft: false };
          const same = L && Math.abs(L.pace - b.pace) < 0.14 && Math.abs(L.xb - b.xb) < 14 && Math.abs(L.yb - b.yb) < 30 && L.spin * b.spin >= 0 && Math.abs(L.spin - b.spin) < 0.4;
          const sd = Q.sd * (1 + 0.35 * Math.abs(b.spin) + 0.4 * Math.max(0, b.pace - 0.5)) * (same ? Q.repeat : 1);
          bot.shot = { deg: KV.clamp(eye.deg + gauss(f) * Q.aimSd, -90, 90), len: eye.loft ? C.swipe.loft : C.swipe.full, loft: eye.loft };
          bot.swingAt = Math.max(0.25, b.T + Q.early - Q.fool * (b.T - bot.expect) + gauss(f) * sd);
          if (b.wide && f() < Q.leave) bot.swingAt = 99;
          bot.margin = Q.runMargin * (0.88 + 0.24 * f()); bot.expect = lerp(bot.expect, b.T, 0.5); bot.last = b;
        }
        function botRun(dt) {
          const b = live; bot.runT -= dt;
          if (bot.runT > 0 || b.over || b.by || b.thr || ((b.loft || b.popped) && !b.tips) || run.queue || (run.on && run.p < 0.7)) return;
          bot.runT = 0.12;
          let soon = 9; for (const f of crew) if (f.stun <= 0) soon = Math.min(soon, intercept(b, f, f.bowler ? F.bowlerSpeed : F.speed).when);
          const to = BRICK[run.on ? run.from : 1 - end], q = guess(b, Math.min(soon, 2.6)), time = soon + F.pick + Math.hypot(to[0] - q[0], to[1] - q[1]) / F.throwSpeed - (run.on ? (1 - run.p) * R.runTime : 0);
          if (time > R.runTime * bot.margin) { runPress(); runRelease(); }
        }

        // ---------- versus input ----------
        const teamAt = p => (!V.duel ? me : p.y > 350 ? batting() : fielding());
        const inZone = p => ({ x: KV.clamp(p.x, VC.zone[0], VC.zone[2]), y: KV.clamp(p.y, VC.zone[1], VC.zone[3]) });
        function vsDown(e, p) {       // true when the touch belongs to a card, the rope or the fielding side
          if (card) { if (!NET && card.age > 0.5) { card = null; vsReady(); } return true; }
          if (phase === 'tug') { vsHeave(V.duel ? (p.y > H / 2 ? batting() : fielding()) : me); return true; }
          const near = r => crew.filter(f => !f.bowler).map(f => ({ f, d: Math.hypot(f.x - p.x, f.y - 2 - p.y) })).sort((a, b) => a.d - b.d).find(o => o.d < r && !o.f.order);
          const mine = youField() && (!V.duel || teamAt(p) === fielding() || (phase === 'bowl' && near(24)));
          if (!mine) return !human(batting());
          if (phase === 'bowl' || phase === 'runup' || phase === 'flight' || phase === 'live') {
            const o = near(phase === 'bowl' ? 26 : 70);
            if (o) { grabs.push({ id: e.pointerId, f: o.f, moved: phase !== 'bowl' }); if (phase !== 'bowl') { o.f.order = inZone(p); place(o.f); } return true; }
          }
          if (phase === 'bowl' && !throwPts && sent <= 0) { throwPts = [[p.x, p.y, secs()]]; throwPts.id = e.pointerId; }
          return true;
        }
        function vsMove(e, p) {
          const h = grabs.find(q => q.id === e.pointerId);
          if (h) { h.f.order = inZone(p); place(h.f); return true; }
          if (throwPts && throwPts.id === e.pointerId) { throwPts.push([p.x, p.y, secs()]); if (throwPts.length > 240) throwPts.splice(1, 1); return true; }
          return false;
        }
        function vsUp(e, p) {
          const i = grabs.findIndex(q => q.id === e.pointerId);
          if (i >= 0) { const f = grabs[i].f; if (f.order && phase === 'bowl') { f.hx = f.order.x; f.hy = f.order.y; } place(f, true); f.order = null; grabs.splice(i, 1); return true; }
          if (!throwPts || throwPts.id !== e.pointerId) return false;
          const last = throwPts[throwPts.length - 1]; if (Math.hypot(last[0] - p.x, last[1] - p.y) > 1) throwPts.push([p.x, p.y, secs()]);
          const q = readSwipe(throwPts, secs()); throwPts = null;
          if (phase !== 'bowl') return true;
          if (q) bowl(q); else float('Neeche ki taraf swipe', W / 2, 250, 16, '#fff1cf', 0.9);
          return true;
        }
        function vsDrop(id) { if (id == null || (throwPts && throwPts.id === id)) throwPts = null; grabs = grabs.filter(q => { const drop = id == null || q.id === id; if (drop) { place(q.f, true); q.f.order = null; } return !drop; }); }
        // Keys. Bowling: move the mark, hold the action key for pace (steer meanwhile for spin), let go to bowl. The select key moves on to a fielder.
        function vsKey(k) {
          if (card) { if (NET || card.age < 0.5 || !KEYS.some(q => q.go.includes(k))) return; card = null; return vsReady(); }
          const team = V.duel ? KEYS.findIndex(q => [q.l, q.r, q.u, q.d, ...q.go, ...q.sel].includes(k)) : me; if (team < 0) return;
          const Q = V.duel ? [KEYS[team]] : KEYS, is = w => Q.some(q => (Array.isArray(q[w]) ? q[w].includes(k) : q[w] === k)), go = is('go');
          if (phase === 'tug') { if (go || is('u')) vsHeave(team); return; }
          if (!human(team)) return;
          if (team === fielding()) { if (is('sel')) sel = (sel + 1) % crew.length; else if (go && phase === 'bowl' && kb && !kb.hold) { sel = 0; kb.hold = k; kb.t = 0; } return; }
          if (phase === 'live') { if ((go || is('u')) && !runPtr) { runKey = k; runPress(); } return; }
          usedKeys = true;
          if (is('l') || is('r')) keyAim = KV.clamp(keyAim + (is('l') ? -1 : 1) * C.swipe.keyNudge, -C.swipe.maxSwipe, C.swipe.maxSwipe);
          else if (go) strike(keyAim, C.swipe.full, false); else if (is('d')) strike(keyAim, 0, false); else if (is('u')) strike(keyAim, C.swipe.loft, true);
        }
        const keyPace = () => 1 - Math.abs(1 - (kb.t / VC.keys.power) % 2);
        const keyMark = () => ({ x: kb.x + (kb.hold ? Math.sin(kb.t * 7) * VC.keys.wobble * (0.3 + keyPace()) : 0), y: kb.y, pace: kb.hold ? keyPace() : 0.3, spin: kb.spin });
        function keyBowl(dt) {
          const a = axis(fielding());
          if (!kb) kb = { x: CX + 6, y: 390, hold: null, t: 0, spin: 0, on: false };
          if (a.x || a.y || kb.hold) kb.on = true;
          if (kb.hold) { kb.t += dt; kb.spin = KV.clamp(kb.spin + a.x * dt * 2.2, -1, 1); if (!keys.down.has(kb.hold)) bowl(keyMark()); return; }
          if (sel) { const f = crew.filter(o => !o.bowler)[sel - 1]; if (f) { const z = inZone({ x: f.hx + a.x * dt * VC.keys.move, y: f.hy + a.y * dt * VC.keys.move }); f.hx = z.x; f.hy = z.y; if (a.x || a.y) place(f, true); } else sel = 0; return; }
          kb.x = KV.clamp(kb.x + a.x * dt * VC.keys.move, VC.bounceX[0], VC.bounceX[1]); kb.y = KV.clamp(kb.y + a.y * dt * VC.keys.move, VC.bounceY[0], VC.bounceY[1]);
        }
        function vsHud() {
          const cur = i => (i === inn ? runs + '/' + wickets : i < inn ? sides[i].runs + '/' + sides[i].wk : '-'), left = ['Balls left', Math.max(0, R.balls - bowled)];
          if (NET) return api.hud([['Tum', cur(me) + (me && inn ? ' of ' + target : '')], left, ['Dost', cur(1 - me) + (!me && inn ? ' of ' + target : ''), false]]);
          if (V.friend) return api.hud([['Score', inn ? cur(1) + ' (T ' + target + ')' : cur(0)], left, ['Points', (inn ? points() : runs) + ' / ' + V.friend.score]]);
          api.hud([[V.duel ? 'P1 pink' : 'You', cur(0)], left, [V.duel ? 'P2 blue' : V.rival.name, cur(1) + (inn ? ' of ' + target : ''), false]]);
        }

        // ---------- versus drawing ----------
        // Text for whoever sits at the bowler's end of a shared phone is drawn the other way up.
        const faceTop = (x, y, fn) => { ctx.save(); ctx.translate(x, y); if (V.duel && coarse) ctx.rotate(Math.PI); fn(); ctx.restore(); };
        function drawPitch() {
          if (phase !== 'bowl' || (NET && !youField())) return;
          const at = n => lerp(Y0, YB, n), y1 = at(VC.length.yorker), y2 = at(VC.length.toss);
          ctx.fillStyle = 'rgba(125,240,182,.22)'; ctx.fillRect(CX - 40, y1, 80, y2 - y1); ctx.fillStyle = 'rgba(255,90,72,.2)'; ctx.fillRect(CX - 40, y2, 80, YB + 10 - y2);
          D.text(ctx, 'YORKER', CX + 44, (y1 + y2) / 2 + 1, 8.5, '#0b4a2c', 'left', 800); D.text(ctx, 'FULL TOSS', CX + 44, y2 + 13, 8.5, '#7a2f26', 'left', 800);
          const Z = VC.zone;
          for (const f of crew) {
            if (f.bowler) continue;
            const held = !!f.order || (sel && crew.filter(o => !o.bowler)[sel - 1] === f);
            ctx.strokeStyle = held ? '#ffd75a' : 'rgba(6,34,42,.6)'; ctx.lineWidth = held ? 3 : 2; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.arc(f.x, f.y + 2, 21, 0, 7); ctx.stroke(); ctx.setLineDash([]);
            if (!held) for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(f.x, f.y + 2); ctx.rotate(i * Math.PI / 2); ctx.fillStyle = '#fff1cf'; ctx.beginPath(); ctx.moveTo(27, 0); ctx.lineTo(22, -4); ctx.lineTo(22, 4); ctx.fill(); ctx.restore(); }
            if (f.order) { const o = inZone(f.order); ctx.fillStyle = 'rgba(255,215,90,.35)'; ctx.beginPath(); ctx.arc(o.x, o.y, 10, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(255,215,90,.4)'; ctx.lineWidth = 1.5; ctx.strokeRect(Z[0] - 8, Z[1] - 8, Z[2] - Z[0] + 16, Z[3] - Z[1] + 16); }
          }
          // The rival points the bat where it means to hit: block it, or leave it open and trap it.
          const e = botBats() && bot.eye;
          if (e) {
            const a = (e.show == null ? e.deg : e.show) * C.swipe.aim * Math.PI / 180; ctx.strokeStyle = e.loft ? '#ffd75a' : '#7df0b6'; ctx.lineWidth = 4; ctx.lineCap = 'round';
            for (let i = 0; i < 3; i++) { const d = 30 + i * 17 + (calm ? 0 : (clockT * 26) % 17); ctx.globalAlpha = 0.9 - i * 0.22; ctx.save(); ctx.translate(BX + 14 + Math.sin(a) * d, YB - Math.cos(a) * d); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(-7, 6); ctx.lineTo(0, -1); ctx.lineTo(7, 6); ctx.stroke(); ctx.restore(); }
            ctx.globalAlpha = 1; ctx.lineCap = 'butt';
          }
        }
        function drawBowling() {
          if (phase === 'runup' && ball && Math.abs(ball.spin) > 0.3) {      // a spinner's wrist gives it away
            const d = Math.sign(ball.spin); ctx.strokeStyle = '#ffd75a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(bowler.x, bowler.y - 38, 8, d > 0 ? Math.PI : 0, d > 0 ? 0.2 : Math.PI - 0.2, d < 0); ctx.stroke();
            ctx.fillStyle = '#ffd75a'; ctx.beginPath(); ctx.moveTo(bowler.x + d * 13, bowler.y - 38); ctx.lineTo(bowler.x + d * 3, bowler.y - 38); ctx.lineTo(bowler.x + d * 8, bowler.y - 30); ctx.fill();
          }
          if (phase !== 'bowl') return;
          const mine = !NET || youField(), q = !mine ? null : throwPts ? readSwipe(throwPts, secs()) : kb && kb.on && !sel ? keyMark() : null, hot = p => (p > 0.65 ? '#ff5a48' : p > 0.25 ? '#ffd75a' : '#7df0b6');
          if (q) {
            const x = KV.clamp(q.x, VC.bounceX[0], VC.bounceX[1]), y = KV.clamp(q.y, VC.bounceY[0], VC.bounceY[1]), x2 = endOf(x, y, q.spin), c = hot(q.pace), hit = Math.abs(x2 - CX) <= VC.brick, wide = x2 < VC.wideX[0] || x2 > VC.wideX[1];
            if (throwPts) { ctx.strokeStyle = c; ctx.lineWidth = 7; ctx.globalAlpha = 0.6; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); throwPts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke(); ctx.globalAlpha = 1; ctx.lineCap = 'butt'; }
            ctx.strokeStyle = '#fff1cf'; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.moveTo(CX, Y0); ctx.lineTo(x, y); ctx.lineTo(x2, YB + 6); ctx.stroke(); ctx.setLineDash([]);
            ctx.strokeStyle = c; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x, y, 24, 10, 0, 0, 7); ctx.stroke(); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill();
            ctx.fillStyle = wide ? '#ff5a48' : hit ? '#35e08a' : '#fff1cf'; ctx.beginPath(); ctx.arc(x2, YB + 8, 6, 0, 7); ctx.fill();
            const s = (q.pace > 0.65 ? 'TEZ' : q.pace > 0.25 ? 'MEDIUM' : 'DHEEMI') + (Math.abs(q.spin) > 0.25 ? ' + SPIN' : ''); faceTop(W / 2, 236, () => { outlined(s, 0, 0, 16, c); if (wide) outlined('WIDE!', 0, 20, 14, '#ff8f7a'); });
            if (kb && kb.hold && !throwPts) { D.rr(ctx, 296, 330, 14, 110, 6, '#06222a', '#fff1cf'); D.rr(ctx, 299, 437 - 104 * q.pace, 8, Math.max(4, 104 * q.pace), 4, c); }
          } else if (mine && bowled === 0 && !grabs.length && sent <= 0) {
            const k = calm ? 1 : KV.clamp((clockT % 1.7) / 0.6, 0, 1), y0 = 150, y1 = 392, y = lerp(y0, y1, k), x = CX + 8;
            ctx.strokeStyle = '#ffd75a'; ctx.globalAlpha = 0.85; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y); ctx.stroke(); ctx.lineCap = 'butt'; ctx.globalAlpha = 1;
            if (k === 1) { ctx.strokeStyle = '#ffd75a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y1, 24, 10, 0, 0, 7); ctx.stroke(); }
            finger(x, y, k < 1); faceTop(W / 2, 420, () => { if (!V.duel) outlined('YAHAN TAPPA', 0, 0, 15, '#ffd75a'); });
          }
          // time left to bowl
          const f = KV.clamp(aimT / (V.duel ? VC.duelAimSeconds : VC.aimSeconds), 0, 1); D.rr(ctx, 20, 546, W - 40, 9, 4, '#06222a'); D.rr(ctx, 22, 548, Math.max(5, (W - 44) * f), 5, 2, f < 0.3 ? '#ff5a48' : '#f5b700');
          if (V.duel && !throwPts) faceTop(W / 2, 20, () => { D.rr(ctx, -112, -15, 224, 30, 9, TEAM[fielding()]); D.text(ctx, keysToo ? 'Mark, hold, let go' : 'Drag fielders. Swipe to bowl.', 0, 1, 13.5, '#fff', 'center', 800); });
        }
        function drawTugSides(tapOn) {
          const side = (team, x, y, top) => { const go = () => { outlined(nameOf(team) + ': TAP TAP!', 0, 32, 15, TEAM2[team]); finger(0, 0, tapOn); }; if (top) faceTop(x, y, go); else { ctx.save(); ctx.translate(x, y); go(); ctx.restore(); } };
          if (V.duel) { side(batting(), 90, 430, false); side(fielding(), 270, 112, true); } else side(me, me === batting() ? 90 : 270, 430, false);
          outlined(nameOf(batting()) + ': NOT OUT', 62, 246, 11, '#fff1cf'); outlined('OUT', 309, 246, 11, '#fff1cf');
        }
        function drawCard() {
          const first = card.first, duel = V.duel, y0 = 168;
          ctx.fillStyle = 'rgba(6,34,42,.55)'; ctx.fillRect(-10, -10, W + 20, 566);
          D.rr(ctx, 22, y0, W - 44, 236, 12, '#fff1cf', '#06222a');
          const t = (s0, y, size, c) => D.text(ctx, s0, W / 2, y, size, c || '#06222a', 'center', 800);
          t(first ? (NET ? 'ONLINE' : V.friend ? 'FRIEND KA MATCH' : 'VERSUS') : 'BADLI', y0 + 24, 14, '#c2185b');
          t(first ? (duel ? 'P1 vs P2' : 'Tum vs ' + V.rival.name) : (NET ? (me ? 'Tumhe' : 'Dost ko') : duel ? 'P2 ko' : V.rival.name + ' ko') + ' ' + target + ' chahiye', y0 + 54, 25);
          // who does what now: batter on one side, bowler on the other
          const bat = batting(), z = 1.9;
          big(112, y0 + 118, z, 0, TEAM[bat]); drawBat(142, y0 + 116, 0.35, 0.75); big(248, y0 + 118, z, 0, TEAM[1 - bat]); drawBall(280, y0 + 108, 0, 8, null, false);
          D.text(ctx, nameOf(bat) + (duel ? ' bats' : ' batting'), 112, y0 + 156, 13, '#06222a', 'center', 800); D.text(ctx, nameOf(1 - bat) + (duel ? ' bowls' : ' bowling'), 248, y0 + 156, 13, '#06222a', 'center', 800);
          const line = NET ? (bat === me ? 'Ring band ho tab swipe upar. Phir tap karke bhaago.' : 'Neeche swipe karo. Jahan ungli uthegi, wahan tappa.') : V.friend && first ? 'Dost ke ' + V.friend.score + ' points. Tod do.' : duel ? (first ? (coarse ? 'Batter: bottom end. Bowler: top end.' : 'P1: WASD + Space. P2: arrows + Enter. Q or Shift picks a fielder.') : coarse ? 'Screen ghoom gayi. Apni jagah baitho.' : 'Same keys, new job.') : inn ? V.rival.bat + '.' : V.rival.bowl + '.';
          wrap(line, W - 84, 14).forEach((l, i) => t(l, y0 + 182 + i * 16, 14));
          if (duel && coarse) faceTop(W / 2, 128, () => outlined(nameOf(1 - bat) + ': AB BOWLING KARO', 0, 0, 18, TEAM2[1 - bat]));
          t(R.balls + ' balls, ' + R.wickets + ' wickets' + (NET ? '' : '. Tap to start'), y0 + 218, 12, 'rgba(6,34,42,.75)');
        }

        function finish(why) {
          if (ended) return; ended = true;
          const done = NET ? concludeNet(NET, sides, why) : V ? concludeVersus(R, { sides, dots, points: points() }) : conclude(R, { runs, wickets, stat, left: stat.left });
          if (pending) pending.ch = chKey;
          api.end(done);
        }

        // ---------- online ----------
        const ballNo = () => inn * 100 + bowled, now = () => performance.now() / 1000, FX = { tick: 1, tap: 1 };
        let sent = 0, trouble = '', heard = now(), beatT = 0, snapT = 0, seq = 0, handT = 0, handing = false, orders = {}, orderT = 0, shown = null, feed = [], off = null, jitter = 0;
        // The other side calls itself TUM and us DOST.
        const mirror = t => t.replace(/\b(TUM|DOST)\b/g, m => (m === 'TUM' ? 'DOST' : 'TUM')).replace(/\bTUM ko\b/g, 'TUMHE');
        const place = (f, done) => { if (NET && !auth()) { const o = f.order || (done && { x: f.hx, y: f.hy }); if (o) orders[f.i] = [o.x, o.y, done ? 1 : 0]; if (done) orderT = 0; } };
        function pack() {
          const b = live;
          return { q: ++seq, at: now(), p: phase, pt, i: inn, r: runs, w: wickets, n: bowled, ch: chased, tg: inn ? target : 0, sd: sides, c: card, a: aimT, wash: wash.x, cr: crew.map(f => [f.x, f.y, f.hx, f.hy, f.stun, f.ducked || 0]),
            bl: ball, bo: bounced, l: b && { x: b.x, y: b.y, h: b.h, by: b.by ? crew.indexOf(b.by) : -1, thr: !!b.thr, gone: b.gone, hide: b.hide, dead: !!b.dead }, k: res && res.kind, rn: [run.on, run.from, run.to, run.p, run.back], e: end, by: batY, dn: down, tug, say, sw: swingT,
            tm: [auntyT, uncleT, scooterT, carT, brokenPanes], sk: shake, fl: flash };
        }
        function unpack(m) {
          const fresh = phase !== m.p || inn !== m.i || bowled !== m.n;
          phase = m.p; pt = m.pt; inn = m.i; runs = m.r; wickets = m.w; bowled = m.n; chased = m.ch; target = m.i ? m.tg : Infinity; m.sd.forEach((o, i) => Object.assign(sides[i], o)); card = m.c; aimT = m.a; wash.x = m.wash;
          m.cr.forEach((q, i) => { const f = crew[i]; f.bob += Math.min(0.05, Math.hypot(q[0] - f.x, q[1] - f.y) / 90); [f.x, f.y] = q; f.stun = q[4]; f.ducked = q[5]; if (fresh) { f.hx = q[2]; f.hy = q[3]; } });
          ball = m.bl; bounced = m.bo; const trail = live && m.l ? live.trail : []; live = m.l && Object.assign({}, m.l, { by: m.l.by < 0 ? null : crew[m.l.by], trail }); res = m.k ? { kind: m.k } : null;
          [run.on, run.from, run.to, run.p, run.back] = m.rn; end = m.e; batY = m.by; down = m.dn; swingT = m.sw; [auntyT, uncleT, scooterT, carT, brokenPanes] = m.tm; shake = Math.max(shake, m.sk); if (m.fl) flash = { c: m.fl.c, t: m.fl.t };
          const kickF = tug && m.tug ? tug.kickF : 9; tug = m.tug; if (tug) tug.kickF = Math.min(kickF, tug.kickF == null ? 9 : tug.kickF);
          if (fresh && phase === 'bowl') { sent = 0; sel = 0; kb = null; }
          if (fresh && phase !== 'bowl') { sent = 0; throwPts = null; kb = null; if (phase === 'result' || phase === 'card' || phase === 'tug') { grabs = []; crew.forEach(f => { f.order = null; }); orders = {}; } }
          if (phase === 'runup' || phase === 'flight' || phase === 'live') say = 'Fielder kheencho, run roko.';
          else if (phase !== 'bowl') say = mirror(m.say);
          else if (fresh) say = (inn ? 'DOST ko ' + (R.balls - bowled) + ' ball mein ' + need() + ' chahiye.' : '') + (bowled ? (inn ? '' : R.balls - bowled + ' ball baaki. Fielder kheencho, phir ball daalo.') : keysToo ? ' Arrows: tappa. Space dabao, chhodo. Shift: fielder.' : ' Fielder kheencho, phir neeche swipe.');
        }
        function replay(list) {
          for (const e of list || []) {
            if (e[0] === 's') KV.sfx(e[1]);
            else if (e[0] === 'f') floats.push({ s: mirror(String(e[1])), x: e[2], y: e[3], size: e[4], c: e[5], t: e[6], t0: e[6] });
            else if (e[0] === 'b') burst = { x: e[1], y: e[2], t: 0.22, big: e[3], c: e[4] };
            else if (e[0] === 'k') for (let i = 0; i < 12; i++) shards.push({ x: 58, y: e[1], vx: KV.rand(20, 130), vy: KV.rand(-90, 60), t: KV.rand(0.4, 0.8), c: '#e8f7fb' });
          }
        }
        // The bowling side's step: play the batter's pictures back a moment late, so they stay smooth on an uneven network.
        function watch(dt) {
          sent -= dt; if (tug) { tug.kick += dt; tug.kickF += dt; }
          const T = off == null ? 0 : now() - off - KV.clamp(OC.delay[0] + jitter * 1.3, OC.delay[0], OC.delay[1]);
          while (feed.length && feed[0].at <= T) { shown = feed.shift(); unpack(shown); replay(shown.ev); }
          const b = feed[0], a = shown;
          if (a && b && a.p === b.p && a.i === b.i && a.n === b.n && b.at > a.at) {
            const k = KV.clamp((T - a.at) / (b.at - a.at), 0, 1), mix = (x, y) => lerp(x, y, k);
            b.cr.forEach((q, i) => { crew[i].x = mix(a.cr[i][0], q[0]); crew[i].y = mix(a.cr[i][1], q[1]); }); pt = mix(a.pt, b.pt); aimT = mix(a.a, b.a); batY = mix(a.by, b.by); swingT = b.sw < a.sw ? swingT + dt : mix(a.sw, b.sw);
            if (a.bl && b.bl) ball.t = mix(a.bl.t, b.bl.t); if (a.l && b.l) { live.x = mix(a.l.x, b.l.x); live.y = mix(a.l.y, b.l.y); live.h = mix(a.l.h, b.l.h); live.trail.unshift([live.x, live.y, live.h]); if (live.trail.length > 6) live.trail.pop(); }
            if (a.rn[0] && b.rn[0] && a.rn[1] === b.rn[1]) run.p = mix(a.rn[3], b.rn[3]);
            if (a.tug && b.tug) { tug.pos = mix(a.tug.pos, b.tug.pos); tug.show = mix(a.tug.show, b.tug.show); tug.t = mix(a.tug.t, b.tug.t); }
          }
          if (phase === 'bowl' && sent <= 0) keyBowl(dt);
          if (phase === 'over' && !feed.length && (overT += dt) > VC.endPause) return finish();
          vsHud();
        }
        let overT = 0;
        const fin = a => Array.isArray(a) && a.every(Number.isFinite);
        function hear(m) {
          if (m.g !== NET.game) return; heard = now();
          if (m.s && Array.isArray(m.s.cr) && m.s.cr.length === crew.length) {
            const q = m.s;
            if (auth() || q.i < inn) return;
            if (q.i === inn) handing = false;      // the friend's phone is running the match now
            const d = now() - q.at; off = off == null ? d : Math.min(d, off + 0.0004); jitter = Math.max(d - off, jitter * 0.98);
            // The innings changed and the bat is ours now: take the match over exactly as it stands.
            if (q.i > inn && q.i === me) { feed = []; shown = null; unpack(q); sent = 0; tugs = 0; keyAim = 0; usedKeys = false; drag = null; runPtr = null; grabs = []; throwPts = null; lastSet = null; swingT = 9; meter = null; out.length = 0; snapT = 0; return; }
            q.ev = m.ev; if (!feed.length || q.at > feed[feed.length - 1].at) feed.push(q); if (feed.length > 60) feed.splice(0, 30).forEach(o => replay((o.ev || []).filter(e => !FX[e[1]])));
          } else if (auth()) {
            if (m.b && fin(m.b) && m.b.length === 4 && phase === 'bowl' && m.n === ballNo()) bowl({ x: m.b[0], y: m.b[1], pace: m.b[2], spin: m.b[3] });
            else if (m.h) vsHeave(1 - me);
            else if (m.o && typeof m.o === 'object') for (const i in m.o) {
              const f = crew[i], o = m.o[i]; if (!f || f.bowler || !fin(o)) continue; const z = inZone({ x: o[0], y: o[1] });
              if (phase === 'bowl') { f.hx = z.x; f.hy = z.y; } f.order = o[2] || !(phase === 'bowl' || phase === 'runup' || phase === 'flight' || phase === 'live') ? null : z;
            }
          }
        }
        // Runs every step on both phones: pictures or heartbeats out, and the watch on the other side's silence.
        let was = auth(), lost = 0;
        function pump(dt) {
          const L = NET.link, quiet = now() - heard;
          if (was && !auth()) { handing = true; handT = 0; feed = []; shown = null; off = null; jitter = 0; drag = null; runPtr = null; runKey = null; } was = auth();
          if ((snapT -= dt) <= 0) {
            snapT = 1 / OC.snaps;
            if (auth()) { if (L.send({ g: NET.game, s: pack(), ev: out.slice(-24) })) out.length = 0; }
            else if (handing && (handT -= snapT) <= 0) { handT = 0.25; L.send({ g: NET.game, s: hand || (hand = pack()) }); }
          }
          if (!auth()) out.length = 0;
          if ((orderT -= dt) <= 0) { orderT = 1 / OC.orders; if (Object.keys(orders).length && L.send({ g: NET.game, o: orders })) orders = {}; }
          if ((beatT -= dt) <= 0) { beatT = OC.beat; L.send({ g: NET.game, k: 1 }); }
          trouble = phase === 'over' ? '' : !L.open ? 'Tumhara network gaya.' : !L.peer ? 'Dost ka network gaya.' : quiet > OC.stall ? 'Dost ka network slow hai.' : '';
          lost = trouble ? lost + dt : 0;
          if (lost > OC.giveUp) finish(L.open && !L.peer ? 'gone' : 'offline');
        }
        let hand = null;
        function drawTrouble() {
          D.rr(ctx, 30, 236, W - 60, 86, 12, '#06222a', '#ffd75a'); D.text(ctx, trouble, W / 2, 264, 17, '#fff1cf', 'center', 800);
          D.text(ctx, 'Match ruka hai. ' + Math.max(0, Math.ceil(OC.giveUp - lost)) + ' second intezaar.', W / 2, 292, 13.5, '#ffd75a', 'center', 800);
        }
        if (NET) NET.link.on = (type, m) => {
          if (ended) return onLink(type, m);
          if (type === 'msg') hear(m); else if (type === 'bye' || type === 'fail') finish(phase === 'over' ? '' : type === 'bye' ? 'gone' : 'offline');
          else if (type === 'fresh') showLobby(NET.link.code, !NET.link.again());     // the friend reloaded the page: start again together
          else if (type === 'hi' || type === 'peer') heard = now();
        };

        function update(dt) {
          clockT += dt; auntyT -= dt; uncleT -= dt; scooterT -= dt; carT -= dt;
          shake *= Math.exp(-dt * 10); wash.sway *= Math.exp(-dt * 1.5);
          if (flash) { flash.t -= dt; if (flash.t <= 0) flash = null; }
          if (burst) { burst.t -= dt; if (burst.t <= 0) burst = null; }
          if (freeze > 0) { freeze -= dt; return; }
          swingT += dt;
          if (meter) { meter.t -= dt; if (meter.t <= 0) meter = null; }
          for (let i = floats.length - 1; i >= 0; i--) { const f = floats[i]; f.t -= dt; f.y -= 26 * dt; if (f.t <= 0) floats.splice(i, 1); }
          for (let i = shards.length - 1; i >= 0; i--) { const s = shards[i]; s.t -= dt; s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 300 * dt; if (s.t <= 0) shards.splice(i, 1); }
          for (let i = 0; i < 2; i++) if (down[i] > 0) down[i] = Math.min(1, down[i] + dt * 4);
          for (const f of crew) if (f.ducked) f.ducked = Math.max(0, f.ducked - dt);
          const turn = V ? (human(batting()) ? axis(batting()).x : 0) : (keys.down.has('arrowright') ? 1 : 0) - (keys.down.has('arrowleft') ? 1 : 0);
          if (turn) keyAim = KV.clamp(keyAim + turn * C.swipe.keyRate * dt, -C.swipe.maxSwipe, C.swipe.maxSwipe);
          if (runKey && !keys.down.has(runKey)) { runKey = null; runRelease(); }
          if (!auth()) return watch(dt);

          if (phase === 'wait' || phase === 'break' || phase === 'runup' || phase === 'over' || phase === 'bowl' || phase === 'card') {
            if (V && phase === 'runup') creep(dt); else stroll(dt); batY += KV.clamp(RUN[0] - batY, -340 * dt, 340 * dt);
          }
          if (phase === 'tug') tugStep(dt);
          else if (V && (phase === 'card' || phase === 'wait' || phase === 'bowl')) vsBetween(dt);
          else if (phase === 'wait' || phase === 'break') {
            bowler.x += (CX - 6 - bowler.x) * Math.min(1, dt * 7); bowler.y += (112 - bowler.y) * Math.min(1, dt * 7);
            if ((pt -= dt) <= 0) { newBall(); phase = 'runup'; pt = C.pace.runup; bowler.x = CX - 6; }
          } else if (phase === 'runup') {
            bowler.y = lerp(112, Y0 - 14, 1 - Math.max(0, pt) / C.pace.runup);
            if ((pt -= dt) <= 0) { phase = 'flight'; if (botBats()) planShot(); }
          } else if (phase === 'flight') {
            if (V) { creep(dt); if (botBats() && !ball.swung && ball.t >= bot.swingAt) strike(bot.shot.deg, bot.shot.len, bot.shot.loft); if (phase !== 'flight') return vsHud(); }
            ball.t += dt; bowler.x += (142 - bowler.x) * Math.min(1, dt * 2.5);     // follow-through off the pitch
            if (!bounced && ball.t >= ball.t1) { bounced = true; sfx('tick'); shards.push({ x: ball.xb == null ? lerp(CX, ball.xEnd, (ball.yb - Y0) / (YB - Y0)) : ball.xb, y: ball.yb, vx: 0, vy: -20, t: 0.25, c: 'rgba(255,241,207,.7)' }); }
            if (ballPos(ball).y >= YS) miss();
          } else if (phase === 'live') {
            if (botBats()) botRun(dt);
            sprint(dt);
            if (phase === 'live' && !live.by && !live.over) roll(live, dt);
            if (phase === 'live') field(dt);
          } else if (phase === 'result') {
            if (live && !live.by && !live.thr) roll(live, dt); else if (!live && ball) ball.t += dt;
            if ((pt -= dt) <= 0) afterResult();
          } else if (phase === 'over') {
            if ((pt -= dt) <= 0) return finish();
          }
          if (V) return vsHud();
          const wk = ['Wickets', wickets + ' / ' + R.wickets, wickets === R.wickets - 1];
          api.hud(endless ? [['Runs', runs + (S.endless ? ' (best ' + S.endless + ')' : '')], wk, ['Over', overNo() + 1]] : [['Chase', runs + ' / ' + target, false], wk, ['Balls left', R.balls - bowled]]);
        }

        // ---------- drawing ----------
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
          ctx.strokeRect(78, 34, 106, 31); ctx.setLineDash([]);
          D.text(ctx, M.groundRuns ? 'DEEWAR DOOR = ' + M.groundRuns : 'DEEWAR = 4', 131, 44, M.groundRuns ? 11 : 13.5, 'rgba(255,241,207,.92)', 'center', 800);
          D.text(ctx, M.noSix ? 'UPAR SE = OUT' : 'UPAR SE = 6', 131, 58, 10, 'rgba(255,241,207,.85)', 'center', 800);
          D.rr(ctx, 192, 32, 94, 35, 3, '#1c4fa0'); ctx.strokeStyle = '#fff1cf'; ctx.lineWidth = 1.2; ctx.strokeRect(194, 34, 90, 31);
          D.text(ctx, L.sign[0], 239, 41, 8, '#fff1cf', 'center', 800);
          D.text(ctx, L.sign[1], 239, 51, L.sign[1].length > 13 ? 8.5 : 10.5, '#fff', 'center', 800);
          D.text(ctx, L.sign[2], 239, 60, 7.5, '#fff1cf', 'center', 700);

          // washing line
          ctx.strokeStyle = '#fff1cf'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(72, 5); ctx.lineTo(288, 5); ctx.stroke();
          const n = Math.max(3, Math.round(wash.w / 18)), cw = wash.w / n, cloth = ['#e8327c', '#fff1cf', '#35b37a', '#f5b700', '#4a7bd0', '#e2742f'];
          for (let i = 0; i < n; i++) {
            const x = wash.x - wash.w / 2 + i * cw, sw = calm ? 0 : Math.sin(clockT * 2.4 + i) * (1.2 + wash.sway * 6), h = 22 + (i * 5) % 9;
            ctx.fillStyle = cloth[i % 6]; ctx.strokeStyle = '#06222a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + 1, 5); ctx.lineTo(x + cw - 1, 5); ctx.lineTo(x + cw - 1 + sw, 5 + h); ctx.lineTo(x + 1 + sw, 5 + h); ctx.closePath(); ctx.fill(); ctx.stroke();
          }

          // parked scooter: a ground shot into it is worth 2 and sets the alarm off
          const sx = scooter.x, sy = scooter.y, alarm = scooterT > 0 && (calm || Math.floor(scooterT * 8) % 2 === 0);
          ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(sx, sy + 13, 26, 5, 0, 0, 7); ctx.fill();
          ctx.fillStyle = '#17181a'; ctx.beginPath(); ctx.arc(sx - 17, sy + 8, 7, 0, 7); ctx.arc(sx + 17, sy + 8, 7, 0, 7); ctx.fill();
          D.rr(ctx, sx - 20, sy - 4, 30, 12, 5, '#4a7bd0'); D.rr(ctx, sx - 16, sy - 9, 18, 6, 3, '#1b1a17');
          D.rr(ctx, sx + 9, sy - 14, 6, 22, 3, '#4a7bd0'); D.rr(ctx, sx + 5, sy - 17, 14, 4, 2, '#1b1a17');
          D.text(ctx, '2', sx - 5, sy + 3, 11, '#fff1cf', 'center', 800);
          if (alarm) { ctx.fillStyle = '#ffb020'; ctx.beginPath(); ctx.arc(sx - 22, sy, 4, 0, 7); ctx.arc(sx + 18, sy - 10, 4, 0, 7); ctx.fill(); }
          if (scooterT > 0) D.text(ctx, 'TYUN! TYUN!', sx - 4, sy + 26, 10, '#fff1cf', 'center', 800);

          // aunty's house (left)
          ctx.fillStyle = '#e3a3b6'; ctx.fillRect(-10, -10, 80, H + 20);
          ctx.fillStyle = '#c9839a'; ctx.fillRect(64, -10, 6, H + 20);
          D.text(ctx, 'AUNTY', 33, 194, 10, '#06222a', 'center', 800);
          D.rr(ctx, 12, 204, 58, 66, 3, '#fff1cf'); D.rr(ctx, 16, 208, 50, 58, 2, '#8fcbdd');
          ctx.fillStyle = '#fff1cf'; ctx.fillRect(40, 208, 2, 58); ctx.fillRect(16, 236, 50, 2);
          if (auntyT > 0) { ctx.fillStyle = '#c98a5a'; ctx.beginPath(); ctx.arc(41, 250, 9, 0, 7); ctx.fill(); ctx.fillStyle = '#1d1410'; ctx.beginPath(); ctx.arc(41, 247, 9, Math.PI, 0); ctx.fill(); ctx.beginPath(); ctx.arc(41, 238, 4, 0, 7); ctx.fill(); }
          ctx.strokeStyle = '#06222a'; ctx.lineWidth = 1.2;
          for (let i = 0; i < Math.min(brokenPanes, 4); i++) {
            const cx = 28 + (i % 2) * 25, cy = 222 + (i >> 1) * 29;
            for (let k = 0; k < 5; k++) { const an = k * 1.26 + i; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(an) * 10, cy + Math.sin(an) * 12); ctx.stroke(); }
          }
          D.rr(ctx, 18, 400, 34, 60, 3, '#7a4a2c'); ctx.fillStyle = '#b5573c'; ctx.fillRect(8, 462, 14, 12); ctx.fillStyle = '#2c7a4b'; ctx.beginPath(); ctx.arc(15, 456, 9, 0, 7); ctx.fill();

          // uncle's house (right)
          ctx.fillStyle = '#9fc4a6'; ctx.fillRect(290, -10, 80, H + 20);
          ctx.fillStyle = '#7ba584'; ctx.fillRect(290, -10, 6, H + 20);
          D.text(ctx, 'UNCLE', 328, 224, 10, '#06222a', 'center', 800);
          if (uncleT > 0) { ctx.fillStyle = '#c98a5a'; ctx.beginPath(); ctx.arc(328, 240, 9, 0, 7); ctx.fill(); ctx.fillStyle = '#d8d8d2'; ctx.beginPath(); ctx.arc(328, 237, 9, Math.PI * 1.1, -0.1 * Math.PI); ctx.fill(); ctx.fillStyle = '#1d1410'; ctx.fillRect(322, 243, 12, 3); }
          D.rr(ctx, 290, 244, 64, 58, 3, '#1f5a3a');
          ctx.fillStyle = '#123d27'; for (let x = 296; x < 352; x += 9) ctx.fillRect(x, 248, 3, 50);
          D.rr(ctx, 304, 150, 46, 16, 3, '#fff1cf'); D.text(ctx, 'NO BALLS', 327, 159, 8, '#06222a', 'center', 800);
          ctx.fillStyle = '#2c7a4b'; ctx.beginPath(); ctx.arc(330, 420, 22, 0, 7); ctx.fill(); ctx.fillStyle = '#3c9960'; ctx.beginPath(); ctx.arc(325, 414, 12, 0, 7); ctx.fill();

          if (car) {
            const x = car.x, y = car.y, w = car.w, h = car.h;
            ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(x + 3, y + 5, w / 2 + 3, h / 2 + 2, 0, 0, 7); ctx.fill();
            ctx.fillStyle = '#17181a'; [[-1, -0.6], [1, -0.6], [-1, 0.6], [1, 0.6]].forEach(q => ctx.fillRect(x + q[0] * w / 2 - 2.5, y + q[1] * h / 2 - 6, 5, 12));
            D.rr(ctx, x - w / 2, y - h / 2, w, h, 8, '#f4f1ea', '#9a958a'); D.rr(ctx, x - w / 2 + 4, y - h / 2 + 14, w - 8, 10, 3, '#35505c'); D.rr(ctx, x - w / 2 + 4, y + h / 2 - 14, w - 8, 8, 3, '#35505c');
            ctx.fillStyle = carT > 0 && Math.floor(carT * 8) % 2 === 0 ? '#ffb020' : '#d8c49a'; ctx.fillRect(x - w / 2 + 3, y - h / 2 + 1, 7, 4); ctx.fillRect(x + w / 2 - 10, y - h / 2 + 1, 7, 4);
          }

          // both creases, and the timing ring
          ctx.strokeStyle = 'rgba(255,241,207,.8)'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(112, YB + 14); ctx.lineTo(262, YB + 14); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(128, 166); ctx.lineTo(246, 166); ctx.stroke();
          ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.ellipse(RX, YB, 26, 11, 0, 0, 7); ctx.stroke(); ctx.setLineDash([]);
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
          if (now) outlined('AB!', RX, YB - 44, 24, '#35e08a');
        }
        function finger(x, y, press) {
          ctx.fillStyle = 'rgba(255,241,207,.35)'; ctx.beginPath(); ctx.arc(x, y, press ? 17 : 12, 0, 7); ctx.fill();
          ctx.fillStyle = '#fff1cf'; ctx.strokeStyle = '#06222a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 8.5, 0, 7); ctx.fill(); ctx.stroke();
        }
        // Trial balls: a ghost finger shows the swipe, short and green or long and yellow.
        function drawTeach() {
          if (teaching()) {
            const loft = trials === 1, len = loft ? 150 : 58, k = calm ? 1 : KV.clamp((clockT % 1.3) / 0.55, 0, 1), x = 246, y0 = 440, c = loft ? '#ffd75a' : '#7df0b6';
            ctx.strokeStyle = c; ctx.globalAlpha = 0.85; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 - len * k); ctx.stroke(); ctx.lineCap = 'butt'; ctx.globalAlpha = 1;
            finger(x, y0 - len * k, k < 1);
            outlined(loft ? 'LAMBA SWIPE' : 'CHHOTA SWIPE', x - 4, y0 + 58, 14, c);
          } else if (phase === 'live' && ball.trial && trials === 2 && !run.on && !live.over) {
            const k = calm ? 1 : Math.floor(clockT * 5) % 2; finger(246, 440, k); outlined('TAP = BHAAGO!', 212, 408, 20, '#7df0b6');
          }
        }
        // The line the ball will take from the current drag or arrow-key aim. Green runs along the ground, yellow flies; a red cross means a house or the washing.
        function drawAim() {
          if (!auth() || !(phase === 'wait' || phase === 'runup' || (phase === 'flight' && !ball.swung))) return;
          let deg, loft, ground = 1;
          if (drag) { const s = swipeOf(drag); if (s.len < C.swipe.min) return; deg = s.deg; loft = s.loft; ground = Math.min(1, s.len / C.swipe.full); }
          else if (usedKeys) { deg = keyAim; loft = false; } else return;
          const a = KV.clamp(deg, -C.swipe.maxSwipe, C.swipe.maxSwipe) * C.swipe.aim * Math.PI / 180; let x = RX, y = YB - 12, dx = Math.sin(a), dy = -Math.cos(a), left = loft ? 999 : lerp(180, 440, ground), hit = false;
          ctx.strokeStyle = loft ? '#ffd75a' : '#7df0b6'; ctx.lineWidth = loft ? 4 : 3; ctx.globalAlpha = drag ? 0.9 : 0.55; ctx.setLineDash([9, 7]); ctx.beginPath(); ctx.moveTo(x, y);
          for (let i = 0; i < 4 && left > 0; i++) {
            const toSide = dx > 0 ? (RW - 5 - x) / dx : dx < 0 ? (LX + 5 - x) / dx : 1e9, toWall = (y - WY - 4) / -dy, d = Math.min(toSide, toWall, left);
            x += dx * d; y += dy * d; left -= d; ctx.lineTo(x, y);
            if (d === toWall) break; if (d === toSide) { if (loft) { hit = true; break; } dx = -dx * 0.66; const n = Math.hypot(dx, dy); dx /= n; dy /= n; }
          }
          ctx.stroke(); ctx.setLineDash([]);
          if (loft && (hit || M.noSix || Math.abs(x - wash.x) < wash.w / 2 + 3)) { ctx.strokeStyle = '#ff5a48'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x - 9, y - 9); ctx.lineTo(x + 9, y + 9); ctx.moveTo(x + 9, y - 9); ctx.lineTo(x - 9, y + 9); ctx.stroke(); }
          else { ctx.fillStyle = loft ? '#ffd75a' : '#7df0b6'; ctx.beginPath(); ctx.arc(x, y, loft ? 8 : 5, 0, 7); ctx.fill(); }
          ctx.globalAlpha = 1;
        }
        function drawSwipe() {
          if (!drag || drag.pts.length < 2) return;
          ctx.strokeStyle = swipeOf(drag).loft ? 'rgba(255,215,90,.8)' : 'rgba(125,240,182,.8)'; ctx.lineWidth = 8; ctx.lineCap = ctx.lineJoin = 'round';
          ctx.beginPath(); drag.pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke(); ctx.lineCap = 'butt';
        }
        function outlined(s, x, y, size, c) {
          ctx.font = '800 ' + size + 'px "Baloo 2", system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = '#06222a'; ctx.strokeText(s, x, y);
          D.text(ctx, s, x, y, size, c, 'center', 800);
        }
        // After every swing: which shot it was and where on the early-late scale it landed.
        function drawMeter() {
          if (!meter) return;
          const w = 112, mid = 294, x0 = mid - w / 2, y = 524, half = T.edge * 1.2, s = SHOT[meter.loft ? 1 : 0];
          ctx.globalAlpha = Math.min(1, meter.t * 3);
          D.rr(ctx, x0 - 5, y - 11, w + 10, 22, 11, '#06222a');
          (meter.loft ? [[half, '#7a2f26'], [T.edge, '#d9634c'], [T.top, '#e9dcc0'], [T.six, '#f5b700']] : [[half, '#7a2f26'], [T.edge, '#e9dcc0'], [T.ok, '#cfe3b4'], [T.good, '#35b37a']]).forEach(([lim, c]) => {
            const zw = Math.max(5, lim / half * w); D.rr(ctx, mid - zw / 2, y - 6, zw, 12, 5, c);
          });
          const mx = mid + KV.clamp(meter.err / half, -1, 1) * w / 2;
          ctx.fillStyle = '#fff'; ctx.strokeStyle = '#06222a'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(mx, y - 5); ctx.lineTo(mx - 7, y - 17); ctx.lineTo(mx + 7, y - 17); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillRect(mx - 1.5, y - 8, 3, 16);
          D.rr(ctx, x0 - 5, y + 12, w + 10, 16, 8, 'rgba(6,34,42,.8)');
          D.text(ctx, 'EARLY', x0 + 1, y + 21, 8.5, '#fff1cf', 'left', 800); D.text(ctx, 'LATE', x0 + w - 1, y + 21, 8.5, '#fff1cf', 'right', 800);
          outlined(s[0], mid, y - 44, 11, s[1]);
          outlined(meter.label, mid, y - 28, meter.label === 'PERFECT!' ? 19 : 14, meter.good ? '#f5b700' : '#ff8f7a');
          ctx.globalAlpha = 1;
        }
        function drawBricks(e) {
          const k = down[e], z = e ? 0.72 : 1, [bx, by] = BRICK[e], danger = live && live.thr && !live.over && live.thr.to === e;
          if (danger) { ctx.strokeStyle = '#ff5a48'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(bx, by - 8, 20 + (calm ? 0 : 5 * Math.sin(clockT * 22)), 0, 7); ctx.stroke(); }
          [[-1, 0, -0.9], [0, -1, 0.3], [1, 0, 1.1]].forEach(([dx, lift, rot], i) => {
            ctx.save(); ctx.translate(bx + dx * 22 * k, by - i * 11 * z * (1 - k) + lift * 16 * Math.sin(k * Math.PI)); ctx.rotate(rot * k);
            D.rr(ctx, -13 * z, -5 * z, 26 * z, 10 * z, 2, '#b5573c', '#7d3524'); ctx.restore();
          });
        }
        function drawBatter() {
          const by = batY + (run.on && !calm ? Math.sin(clockT * 28) * 2 : 0), k = KV.clamp(swingT / 0.12, 0, 1), back = KV.clamp((swingT - 0.3) / 0.25, 0, 1);
          let th = lerp(lerp(2.0, -1.1, k), 2.0, back);
          if (drag && phase === 'flight' && swingT > 0.5) th = 2.35;                    // backlift while the finger is down
          if (run.on) th = RUN[run.to] < RUN[run.from] ? -1.3 : 1.3;
          if (swingT < 0.14) { ctx.strokeStyle = 'rgba(255,241,207,.55)'; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(BX + 8, by - 2, 30, th, 2.0); ctx.stroke(); }
          if (run.on && !calm) for (let i = 1; i < 3; i++) { ctx.fillStyle = 'rgba(255,241,207,' + 0.3 / i + ')'; ctx.beginPath(); ctx.arc(BX - 3 + 6 * (i % 2), by + 8 + (RUN[run.from] > RUN[run.to] ? 9 : -9) * i, 4, 0, 7); ctx.fill(); }
          D.person(ctx, BX, by, V ? TEAM[batting()] : '#e8327c', V && (phase === 'bowl' || phase === 'wait') ? nameOf(batting()) : '');
          ctx.save(); ctx.translate(BX + 8, by - 2); ctx.rotate(th);
          D.rr(ctx, 0, -2, 12, 4, 2, '#1b1a17'); D.rr(ctx, 10, -4.5, 28, 10, 3, '#e2c08a', '#8a6a3a');
          ctx.restore();
          // while the ball is live: a green prompt says a run is on, tap to go
          if (phase === 'live' && !botBats() && !live.over && !run.on && !live.loft && !(ball.trial && trials === 2)) {
            const y = by + (end ? 26 : -34), q = calm ? 0 : Math.sin(clockT * 12) * 1.5;
            D.rr(ctx, BX - 34, y - 9 + q, 68, 18, 9, '#35b37a', '#06222a'); D.text(ctx, 'BHAAGO', BX, y + 1 + q, 12, '#06222a', 'center', 800);
          }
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
        function drawLive() {
          const b = live, gold = ball && ball.gold, r = b.gone && b.y < 100 ? 7 : 5.5 + Math.min(5, b.h / 18);
          if (b.hide) return;
          if (!b.by && !b.dead || b.gone) b.trail.forEach((q, i) => { if (i % 2) drawBall(q[0], q[1], q[2], r * 0.9, 0.24 - i * 0.03, gold); });
          drawBall(b.x, b.y, b.h, r, null, gold);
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
        const big = (x, y, z, lean, shirt) => { ctx.save(); ctx.translate(x, y); ctx.rotate(lean); ctx.scale(z, z); D.person(ctx, 0, 0, shirt); ctx.restore(); };
        function drawBat(x, y, rot, z) {
          ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(z, z);
          D.rr(ctx, -4, -44, 8, 30, 4, '#1b1a17'); D.rr(ctx, -11, -18, 22, 62, 7, '#e2c08a', '#8a6a3a'); ctx.fillStyle = '#e8327c'; ctx.fillRect(-9, 2, 18, 12); ctx.restore();
        }
        // The whole argument is one picture: a rope, a red knot, a green line to reach and a red line to stay away from.
        function drawTug() {
          const y = 300, kx = W / 2 - tug.show * 78, wob = calm ? 0 : Math.sin(clockT * 9) * 1.5, won = tug.over && tug.over !== 'lost', lost = tug.over === 'lost', pull = Math.max(0, 1 - tug.kick / 0.16);
          ctx.fillStyle = 'rgba(6,34,42,.72)'; ctx.fillRect(-10, -10, W + 20, 566);
          ctx.fillStyle = '#a5957a'; ctx.fillRect(-10, 232, W + 20, 124); ctx.fillStyle = '#6e6658'; ctx.fillRect(-10, 232, W + 20, 4); ctx.fillRect(-10, 352, W + 20, 4);
          ctx.fillStyle = 'rgba(53,179,122,.35)'; ctx.fillRect(0, 236, 102, 116); ctx.fillStyle = 'rgba(232,50,50,.28)'; ctx.fillRect(258, 236, 102, 116);
          ctx.lineWidth = 4; ctx.strokeStyle = '#35e08a'; ctx.beginPath(); ctx.moveTo(102, 238); ctx.lineTo(102, 350); ctx.stroke(); ctx.strokeStyle = '#ff5a48'; ctx.beginPath(); ctx.moveTo(258, 238); ctx.lineTo(258, 350); ctx.stroke();
          const bx = Math.max(32, kx - 104), fx = kx + 88 + (V && tug.kickF != null ? Math.max(0, 1 - tug.kickF / 0.16) * 5 : 0);
          ctx.strokeStyle = '#6b4a22'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(bx + 8, y + wob); ctx.quadraticCurveTo(kx, y - wob, fx + 90, y + wob); ctx.stroke();
          ctx.strokeStyle = '#d8b06a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(bx + 8, y + wob); ctx.quadraticCurveTo(kx, y - wob, fx + 90, y + wob); ctx.stroke();
          ctx.fillStyle = '#e8327c'; ctx.beginPath(); ctx.moveTo(kx - 7, y - 4); ctx.lineTo(kx + 7, y - 4); ctx.lineTo(kx + 4, y + 26); ctx.lineTo(kx, y + 18); ctx.lineTo(kx - 4, y + 26); ctx.closePath(); ctx.fill();
          big(bx - pull * 5, y - (won && !calm ? Math.abs(Math.sin(clockT * 10)) * 12 : 0), 2.3, won ? 0 : lost ? 0.5 : -0.28 - pull * 0.18, V ? TEAM[batting()] : '#e8327c');
          if (tug.over === 'bat') drawBat(bx + 20, y - 48 - 14 * tug.lift, 0.25, 1);
          const strain = calm ? 0 : Math.sin(tug.t * 8) * 0.07, cols = V ? [TEAM[fielding()], TEAM2[fielding()], TEAM2[fielding()]] : ['#f5b700', '#4a7bd0', '#35b37a'];
          for (let i = 2; i >= 0; i--) big(fx + i * 34, y + (i % 2 ? 5 : -3), 1.9, won ? -0.7 : lost ? 0 : 0.24 + strain, cols[i]);
          // the claim, shouted in a bubble
          const lines = wrap(tug.claim, W - 64, 14).slice(0, 3), top = 214 - lines.length * 18;
          if (!tug.over) {
            D.rr(ctx, 16, top - 14, W - 32, lines.length * 18 + 14, 10, '#fff1cf', '#06222a'); ctx.fillStyle = '#fff1cf'; ctx.beginPath(); ctx.moveTo(60, 212); ctx.lineTo(84, 212); ctx.lineTo(66, 230); ctx.fill();
            lines.forEach((l, i) => D.text(ctx, l, W / 2, top + 4 + i * 18, 14, '#06222a', 'center', 800));
            if (tug.yell) outlined(tug.yell, W / 2, 378, 17 + pull * 5, '#ffd75a');
            const tapOn = calm || Math.floor(clockT * 7) % 2 === 0;
            if (V) drawTugSides(tapOn); else { finger(56, 420, tapOn); outlined('TAP TAP TAP!', 78, 452, 15, '#7df0b6'); }
            const f = KV.clamp(tug.t / (V ? VC.tug.seconds : C.dispute.seconds), 0, 1); D.rr(ctx, 30, 528, W - 60, 12, 6, '#06222a', '#fff1cf'); D.rr(ctx, 32, 530, Math.max(8, (W - 64) * f), 8, 4, '#f5b700');
            if (tug.risk) outlined('\u2212' + tug.risk, 324, 250, 16, '#ff8f7a');
          }
          // the bat itself, waiting to be swiped up
          if (batCards > 0 && !tug.over) {
            const dy = tug.grab ? Math.min(0, tug.grab.y - tug.grab.y0) : 0, by = BAT.y + 6 + dy;
            for (let i = 1; i < batCards; i++) drawBat(BAT.x + 34 * i, by + 6, 0.2, 0.8);
            ctx.fillStyle = 'rgba(255,215,90,.22)'; ctx.beginPath(); ctx.arc(BAT.x, by, 46, 0, 7); ctx.fill(); drawBat(BAT.x, by, -0.08, 0.95);
            const c = calm ? 0 : (clockT * 1.6) % 1; ctx.strokeStyle = '#ffd75a'; ctx.lineWidth = 4; ctx.lineCap = ctx.lineJoin = 'round';
            for (let i = 0; i < 2; i++) { const cy = 440 - ((c + i / 2) % 1) * 26; ctx.globalAlpha = 1 - ((c + i / 2) % 1); ctx.beginPath(); ctx.moveTo(BAT.x + 40, cy + 26); ctx.lineTo(BAT.x + 49, cy + 17); ctx.lineTo(BAT.x + 58, cy + 26); ctx.stroke(); }
            ctx.globalAlpha = 1; ctx.lineCap = 'butt'; outlined('BAT MERA HAI!', BAT.x + 98, 494, 14, '#ffd75a'); outlined(keysToo ? 'upar swipe / Up' : 'upar swipe', BAT.x + 98, 511, 11.5, '#fff1cf');
          }
        }
        function draw() {
          ctx.save();
          if (!calm && shake > 0.3) ctx.translate(KV.rand(-shake, shake), KV.rand(-shake, shake) * 0.6);
          if (flipped()) { ctx.translate(W, H); ctx.rotate(Math.PI); }
          drawScene(); drawWeather(); drawBricks(1); if (V) drawPitch(); drawAim();
          const bw = V ? [nameOf(fielding()), TEAM[fielding()]] : BOWLERS[bowlerType()];
          for (const f of crew) {
            const mine = live && live.by === f && !live.thr, y = f.y + (calm ? 0 : Math.sin(f.bob * 26) * 1.5);
            if (f.bowler) { ctx.save(); ctx.translate(f.x, y); if (f.ducked) ctx.rotate(-0.7); D.person(ctx, phase === 'runup' && !calm ? Math.sin(clockT * 26) * 2 : 0, 0, bw[1], phase === 'wait' || phase === 'runup' || phase === 'bowl' ? bw[0] : ''); ctx.restore(); }
            else D.person(ctx, f.x, y, V ? TEAM2[fielding()] : f.c);
            if (mine) { ctx.strokeStyle = '#c98a5a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(f.x, f.y); ctx.lineTo(live.x, live.y - live.h); ctx.stroke(); }
            if (f.stun > 0) D.text(ctx, '?!', f.x + 12, f.y - 16, 13, '#fff1cf', 'center', 800);
          }
          if (phase === 'runup') drawBall(bowler.x + 10, bowler.y - 4, 8, 4, null, ball.gold);
          if (V && phase === 'bowl') drawBall(bowler.x + 10, bowler.y - 4, 8, 5, null, false);
          drawBricks(0); drawHint(); drawTeach(); if (V) drawBowling();
          if (phase === 'flight' || (phase === 'result' && !live && ball)) {
            const p = ballPos(ball), r = lerp(5, 7.5, KV.clamp((p.y - Y0) / (YB - Y0), 0, 1)), y = Math.min(p.y, res && res.kind === 'bowled' ? YS : 9999);
            if (p.y < 548) { if (M.dark && ball.t < ball.t1) drawBall(p.x, y, p.h, r, 0.22, ball.gold); else drawBall(p.x, y, p.h, r, null, ball.gold); }
          }
          drawBatter();
          if (live && phase !== 'tug') drawLive();
          drawBurst(); drawSwipe();
          drawMeter();
          if (tug) drawTug();
          for (let i = 0; i < shards.length; i++) { const s = shards[i]; ctx.fillStyle = s.c; ctx.fillRect(s.x, s.y, 4, 4); }
          for (let i = 0; i < floats.length; i++) {
            const f = floats[i], pop = calm ? 1 : 1 + 0.5 * Math.max(0, 1 - (f.t0 - f.t) / 0.14);
            ctx.globalAlpha = Math.min(1, f.t * 2.5); outlined(f.s, f.x, f.y, f.size * pop, f.c);
          }
          ctx.globalAlpha = 1;
          if (phase === 'break') drawBreak();
          if (card) drawCard();
          if (NET && trouble) drawTrouble();
          ctx.restore();
          if (flash && !calm) { ctx.fillStyle = 'rgba(' + flash.c + ',' + (flash.t * 0.9).toFixed(3) + ')'; ctx.fillRect(0, 0, W, H); }
          const turn = flipped(), wide = turn ? W - 140 : W - 20;     // turned round, the Menu button sits on the end of the bar
          if (turn) { ctx.save(); ctx.translate(W, H); ctx.rotate(Math.PI); }
          ctx.fillStyle = '#06222a'; ctx.fillRect(0, 556, W, 44);
          if (sayFor !== say) { sayFor = say; saySize = wrap(say, wide, 14).length > 1 ? 12.5 : 14; sayLines = saySize === 14 ? [say] : wrap(say, wide, 12.5).slice(0, 2); }
          for (let i = 0; i < sayLines.length; i++) D.text(ctx, sayLines[i], W / 2, 579 + (i - (sayLines.length - 1) / 2) * 16, saySize, '#fff1cf', 'center', 800);
          if (turn) ctx.restore();
        }

        // ---------- input ----------
        // Lengths are in finger pixels, only lightly scaled with the stage, so a flick feels the same on every phone.
        function swipeOf(d) {
          const up = flipped() ? -1 : 1, dx = (d.x - d.x0) * up, dy = (d.y - d.y0) * up, len = Math.hypot(dx, dy) / d.k;
          const deg = dy < 0 ? Math.atan2(dx, -dy) * 180 / Math.PI : Math.abs(dx) > dy * 0.5 ? Math.sign(dx) * 90 : 0;
          return { len, deg, loft: len >= C.swipe.loft };
        }
        const skipBreak = () => { if (phase === 'break' && pt < C.pace.overBreak - C.pace.breakSkipAfter) pt = 0; };
        const keys = KV.keys(k => {
          if (V) return vsKey(k);
          const go = k === ' ' || k === 'enter';
          if (phase === 'tug') { if (go) heave(); else if (k === 'arrowup') grabBat(); return; }
          if (phase === 'break') { if (go || k === 'arrowup') skipBreak(); return; }
          if (phase === 'live') { if ((go || k === 'arrowup') && !runPtr) { runKey = k; runPress(); } return; }
          if (k === 'arrowleft' || k === 'arrowright') { usedKeys = true; keyAim = KV.clamp(keyAim + (k === 'arrowleft' ? -1 : 1) * C.swipe.keyNudge, -C.swipe.maxSwipe, C.swipe.maxSwipe); }
          else if (go) { usedKeys = true; strike(keyAim, C.swipe.full, false); }
          else if (k === 'arrowdown') { usedKeys = true; strike(keyAim, 0, false); }
          else if (k === 'arrowup') { usedKeys = true; strike(keyAim, C.swipe.loft, true); }
        });
        const cv = g.canvas;
        const local = e => { const p = g.toLocal(e); return flipped() ? { x: W - p.x, y: H - p.y } : p; };
        const onDown = e => {
          e.preventDefault();
          const p = local(e); try { cv.setPointerCapture(e.pointerId); } catch (x) { /* synthetic pointer */ }
          if (V && vsDown(e, p)) return;
          if (phase === 'tug') { if (!tug.over && batCards > 0 && Math.abs(p.x - BAT.x) < 60 && Math.abs(p.y - BAT.y) < 80) tug.grab = { id: e.pointerId, y0: p.y, y: p.y }; heave(); return; }
          if (phase === 'break') return skipBreak();
          if (phase === 'live') { runPtr = { id: e.pointerId }; runPress(); return; }
          if (drag) return;
          usedKeys = false; keyAim = 0;
          drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, k: KV.clamp(cv.getBoundingClientRect().width / W, 0.7, 1.25), pts: [[p.x, p.y]] };
        };
        const onMove = e => {
          const p = local(e);
          if (V && vsMove(e, p)) return;
          if (tug && tug.grab && tug.grab.id === e.pointerId) { tug.grab.y = p.y; if (tug.grab.y0 - p.y > C.dispute.grabSwipe) grabBat(); return; }
          if (drag && drag.id === e.pointerId) { drag.x = e.clientX; drag.y = e.clientY; drag.pts.push([p.x, p.y]); if (drag.pts.length > 14) drag.pts.shift(); }
        };
        const onUp = e => {
          if (V && vsUp(e, local(e))) return;
          if (runPtr && runPtr.id === e.pointerId) { runPtr = null; runRelease(); return; }
          if (tug && tug.grab && tug.grab.id === e.pointerId) { tug.grab = null; return; }
          if (!drag || drag.id !== e.pointerId) return;
          drag.x = e.clientX; drag.y = e.clientY;
          const s = swipeOf(drag); drag = null;
          strike(s.len < C.swipe.min ? 0 : s.deg, s.len < C.swipe.min ? 0 : s.len, s.loft);
        };
        const onCancel = e => { if (V) vsDrop(e.pointerId); if (drag && drag.id === e.pointerId) drag = null; if (runPtr && runPtr.id === e.pointerId) { runPtr = null; runRelease(); } if (tug) tug.grab = null; };
        const onBlur = () => { if (V) vsDrop(); drag = null; runPtr = null; runKey = null; keys.down.clear(); runRelease(); };
        const noMenu = e => e.preventDefault();
        cv.addEventListener('pointerdown', onDown); cv.addEventListener('pointermove', onMove); cv.addEventListener('pointerup', onUp); cv.addEventListener('pointercancel', onCancel); cv.addEventListener('contextmenu', noMenu);
        addEventListener('blur', onBlur);
        if (S.tut || V) { const m = btn('Menu', 'alt gully-home', 'home', () => showMenu()); wrapEl.appendChild(m); }

        hangWash(); setField(); if (V) vsStart();
        // Versus runs on a fixed step, so the same seed plays the same on every phone.
        let acc = 0;
        const loop = KV.loop(dt => { if (ended) return; if (V) { for (acc += dt; acc >= VC.step && !ended; acc -= VC.step) if (!NET) update(VC.step); else { if (!trouble) update(VC.step); if (!ended) pump(VC.step); } } else update(dt); if (!ended) draw(); });
        node = wrapEl; stage.appendChild(wrapEl);
        game = { stop() { loop.stop(); keys.dispose(); removeEventListener('blur', onBlur); if (window.__kvProbe && window.__kvProbe.gully) window.__kvProbe.gully = null; } };
        if (window.__kvProbe) window.__kvProbe.gully = () => ({ phase, runs, wickets, bowled, trials, target, rem: ball && phase === 'flight' && !ball.swung ? ball.T - ball.t : null, T: ball ? ball.T : 1, kick: ball ? ball.kick : 1, bounced, crew, scooter, car, wash, live, run, end, ran, res, stat, floats,
          tug: tug ? { pos: tug.pos, taps: tug.taps, armed: tug.arm <= 0, over: tug.over, cards: batCards } : null, clockT, strike, runPress, runRelease, heave, grabBat, rules: R, ball, vs: V ? { inn, card, sides, aimT, tug, bot, dots, tugs, bowl, vsHeave, order: (i, x, y) => { crew[i].order = x == null ? null : { x, y }; }, points: points() } : null });
      }

      // A result button brings us back here: failed levels restart at once, a cleared one shows the next match card.
      let p = pending; pending = null;
      if (p && p.ch !== chKey) p = null;
      const pendingNet = !!(p && p.mode === 'n' && link), room = KV.net.enabled() ? roomIn(location.hash) : null;
      if (link && (!pendingNet || link.over)) leaveRoom();
      if (pendingNet && !link) { history.replaceState(null, '', '#gully'); showLobby(); }
      else if (pendingNet) showLobby(link.code, !link.again());
      else if (room) showLobby(room);
      else if (api.live) showLobby();
      else if (p && p.mode === 'n') showMenu('versus');
      else if (p && p.mode === 'v') startMatch(versusRules(p.seed != null ? p.seed : newSeed(p.lvl), p.duel));
      else if (api.challenge && !p) startMatch(versusRules(api.challenge.seed));   // a friend's link: straight into their match
      else if (!started()) startMatch(rules('c', 0));
      else if (p && p.card) showCard(p.mode, p.li);
      else if (p) startMatch(rules(p.mode, p.li));
      else showMenu();
      return { destroy() { dead = true; clear(); } };
    }
  };
})();
