(function () {
  const KV = window.KV, W = 360, H = 600, TAU = Math.PI * 2;
  const { rr, text } = KV.draw;
  // Toppings: [label, bowl colour]. masala, onion and cheese are dropped by the handful; butter and podi are rubbed or shaken on as the hand moves.
  const ING = {
    masala: ['Masala', '#f0a92a'], butter: ['Makhan', '#ffe36e'], onion: ['Pyaaz', '#e39ac4'], cheese: ['Cheese', '#ffc24a'], podi: ['Podi', '#c4552c']
  };
  const DISHES = [
    { n: 'Plain Dosa', s: [] },
    { n: 'Masala Dosa', s: ['masala'] },
    { n: 'Butter Dosa', s: ['butter'] },
    { n: 'Onion Dosa', s: ['onion'] },
    { n: 'Butter Masala', s: ['masala', 'butter'] },
    { n: 'Onion Masala', s: ['onion', 'masala'] },
    { n: 'Onion Butter', s: ['onion', 'butter'] },
    { n: 'Sab Kuch Daal Do', s: ['onion', 'masala', 'butter'] },
    { n: 'Cheese Dosa', s: ['cheese'], premium: true },
    { n: 'Podi Dosa', s: ['podi', 'butter'], premium: true },
    { n: 'Podi Onion', s: ['onion', 'podi'], premium: true },
    { n: 'Cheese Masala', s: ['masala', 'cheese', 'butter'], premium: true }
  ];
  // Bought with bachat between days; they stay for good.
  const UPGRADES = {
    chai: ['Free Cutting Chai', 'Waiting customers sip chai. Patience lasts longer.'],
    tawa: ['Bada Kalchul', 'A wider ladle. The batter spreads in fewer rounds.'],
    board: ['Chamakta Board', 'Glowing plates. A flicked dosa bends towards them.'],
    mota: ['Mota Tawa', 'Thick cast iron. Dosas stay golden much longer.'],
    bhopu: ['Bhopu aur Pankha', 'One tug snaps Pappu\u2019s rope, and the fan clears his smoke.'],
    chhotu: ['Chhotu ko rakh lo', 'Your helper folds any golden dosa that matches an order.']
  };
  // [place, what is new today, sky, far colour]
  const DAYS = [
    ['Gandhi Bazaar', 'Pour, fold, flick. The ghost hand shows each move once. Today nothing burns.', '#f6b26b', '#a8553c'],
    ['Malleshwaram 8th Cross', 'The tawa runs hot now. A forgotten dosa turns to koyla. The onion bowl is open.', '#8fd0d6', '#35706f'],
    ['Jayanagar 4th Block', 'Doosra tawa. Two smaller tawas, both cooking at once.', '#a9d6a0', '#4d7d4a'],
    ['Majestic Bus Stand', 'Pappu ropes your customers. Swipe them back before he reels them in.', '#e8c07a', '#7a5a3a'],
    ['Koramangala 5th Block', 'Food critics pay triple, but their camera flash hides your tawa.', '#c7b2e6', '#5d4a86'],
    ['Silk Board Junction', 'The signal turns green, everyone arrives together, and nobody stands still.', '#b9bfc4', '#5c666b'],
    ['Indiranagar 100 Feet Road', 'Bada Menu. Cheese by the handful, and a podi shaker you actually shake.', '#e58fb8', '#6b2a58'],
    ['Chickpet Market', 'An old cylinder. When the gas flares, slap the red knob shut.', '#f08a5a', '#7a2f22'],
    ['KR Market, 5 am', 'Pappu blows smoke over your tawa. Wipe it away with your hand.', '#4c5a86', '#222b4d'],
    ['Lalbagh, Sunday', 'Flower show, and a strong wind. Dosas drift, so aim off.', '#9fe0b4', '#2f7a4f']
  ];
  const DAILY_PLACES = ['VV Puram Food Street', 'Chandni Chowk, Delhi', 'Juhu Chowpatty, Mumbai', 'Mylapore, Chennai', 'Charminar, Hyderabad', 'FC Road, Pune', 'Park Street, Kolkata', 'Hazratganj, Lucknow', 'MG Road, Kochi', 'Law Garden, Ahmedabad'];
  const TWISTS = { flare: 'flaring gas', smoke: 'Pappu\u2019s smoke', burst: 'crowds in bursts', menu: 'the Bada Menu', wind: 'a strong wind', jaldi: 'everyone in a hurry', critics: 'a busload of critics' };
  // id: [name, how to earn it]
  const BADGES = {
    bohni: ['Pehli Bohni', 'Serve your first golden dosa.'],
    haath: ['Sunehra Haath', 'Ten golden dosas in a row.'],
    koyla: ['Koyla Udyog', 'Turn three dosas to charcoal in one shift.'],
    chup: ['Pappu Chup', 'Snap Pappu\u2019s rope three times in a shift and lose nobody to him.'],
    critic: ['Critic Ka Dost', 'Serve a food critic a golden dosa.'],
    sabko: ['Sabko Khilaya', 'Finish a day with nobody walking away.'],
    samrat: ['Dus Din Ka Dhandha', 'Clear all ten days.'],
    hotel: ['Teen Sitara Hotel', 'Three stars on every day.'],
    raat: ['Raat Ki Rani', 'Serve forty dosas in one endless night.'],
    roz: ['Roz Ka Customer', 'Play the daily challenge on three different days.']
  };
  // How each regular looks, matching PEOPLE by position.
  const LOOKS = ['bald specs', 'short beard', 'bun saree', 'short', 'short specs', 'bun', 'helmet', 'short small', 'cap mush', 'short beard', 'cap mush', 'short specs'];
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
  const BURNT = ['Yeh toh jal gaya, ustaad!', 'Koyla free mein diya kya?', 'Itna kadak? Daant tootega.', 'Smoky flavour bolke mat bechna.'];
  const CHARRED = ['Koyla ban gaya! Flick it off the tawa.', 'Tawa pe hawan ho gaya. Hatao isko.', 'Yeh ab papad bhi nahi raha. Phenko.'];
  const WRONG = ['Arre bhaiya, yeh kya daal diya?', 'Maine yeh kab bola?', 'Dhyaan kidhar hai, ustaad?', 'Yeh kisne maanga tha?', 'Bhaiya, photo toh dekh lete.'];
  const ROUGH = ['Yeh dosa hai ya India ka naksha?', 'Beech mein chhed kyun hai?', 'Design accha hai, dosa kam hai.'];
  const DROPPED = ['Dosa gaya. Kutta khush.', 'Catch nahi hua! Kutte ki party.', 'Zameen ko bhi bhook lagi thi.'];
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
  const RAW = [250, 240, 208], GOLD = [231, 166, 72], DEEP = [186, 108, 38], CHAR = [44, 28, 22];
  const INK = '#06222a', CREAM = '#fff1cf', HALDI = '#f5b700', RANI = '#e8327c', LEAF = '#35b37a';
  const lerp3 = (a, b, f) => a.map((v, i) => v + (b[i] - v) * KV.clamp(f, 0, 1));
  const css = (c, a) => 'rgba(' + c.map(Math.round).join(',') + ',' + (a == null ? 1 : a) + ')';
  const STAR = n => [0, 1, 2].map(i => '<i class="food-star' + (i < n ? ' food-on' : '') + '"></i>').join('');
  const circle = (g, x, y, r, fill, stroke, lw) => { g.beginPath(); g.arc(x, y, r, 0, TAU); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 2; g.stroke(); } };
  const ease = p => 1 - (1 - p) * (1 - p);
  const layer = (w, h, s) => { const c = document.createElement('canvas'); c.width = Math.ceil(w * s); c.height = Math.ceil(h * s); const g = c.getContext('2d'); g.scale(s, s); return { c, g }; };

  // ---------- toppings, drawn the same on the tawa and on the order picture ----------
  function drawBit(g, id, x, y, rot, s) {
    g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(s, s);
    if (id === 'masala') {
      g.fillStyle = '#a8660f'; for (const [a, b, r] of [[-13, 2, 12], [2, -6, 14], [13, 4, 11], [0, 8, 13]]) { g.beginPath(); g.arc(a, b + 1.5, r, 0, TAU); g.fill(); }
      g.fillStyle = '#f7b52f'; for (const [a, b, r] of [[-13, 2, 10.5], [2, -6, 12.5], [13, 4, 9.5], [0, 8, 11.5]]) { g.beginPath(); g.arc(a, b, r, 0, TAU); g.fill(); }
      g.fillStyle = '#ffdc7a'; for (const [a, b] of [[-14, -2], [3, -10], [12, 1]]) { g.beginPath(); g.arc(a, b, 3.5, 0, TAU); g.fill(); }
      g.fillStyle = '#2f8f4a'; for (const [a, b] of [[-7, 6], [6, 0], [-3, -8], [14, 8]]) g.fillRect(a, b, 5, 2.6);
    } else if (id === 'onion') { g.beginPath(); g.arc(0, 0, 6.5, 0, TAU); g.fillStyle = 'rgba(255,240,250,.75)'; g.fill(); g.lineWidth = 2.6; g.strokeStyle = '#c04a94'; g.stroke(); }
    else if (id === 'cheese') { rr(g, -9, -2.8, 18, 5.6, 2, '#ff9d1f'); rr(g, -8.4, -2.8, 16.8, 3.6, 1.6, '#ffd84a'); }
    else if (id === 'podi') { circle(g, 0, 0, 2.3, '#8f2f14'); circle(g, 3, 2.5, 1.4, '#d4602f'); }
    else if (id === 'butter') { circle(g, 0, 0, 7, 'rgba(255,226,60,.8)'); circle(g, -2, -2.5, 2.2, 'rgba(255,255,235,.9)'); }
    g.restore();
  }
  const seedAt = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
  // The order: a picture of the finished dosa on a leaf.
  const PICS = {};
  function orderPic(d) {
    if (PICS[d.n]) return PICS[d.n];
    const L = layer(72, 72, 3), g = L.g; g.translate(36, 36);
    circle(g, 0, 0, 33, '#fdf7e6', INK, 2); circle(g, 0, 0, 28, '#e7a648', '#9b5f1c', 1.5);
    g.strokeStyle = 'rgba(140,80,15,.35)'; g.lineWidth = 1.2; g.beginPath(); for (let a = 0; a < 18; a += 0.2) g.lineTo(Math.cos(a) * a * 1.4, Math.sin(a) * a * 1.4); g.stroke();
    const s = d.s;
    if (s.includes('butter')) { g.strokeStyle = '#ffe23c'; g.lineWidth = 6; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(-17, -12); g.lineTo(-4, -20); g.lineTo(4, -8); g.lineTo(18, -14); g.stroke(); g.strokeStyle = '#fffbe0'; g.lineWidth = 1.6; g.stroke(); rr(g, -8, -21, 15, 11, 2, '#fff6b0', '#a88600'); }
    if (s.includes('podi')) for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 5 * Math.sqrt(i) ; if (r < 25) drawBit(g, 'podi', Math.cos(a) * r, Math.sin(a) * r, 0, 0.75); }
    if (s.includes('onion')) for (let i = 0; i < 7; i++) { const a = i * 0.9 + 0.3, r = 18; drawBit(g, 'onion', Math.cos(a) * r, Math.sin(a) * r, 0, 0.72); }
    if (s.includes('cheese')) for (let i = 0; i < 8; i++) { const a = i * 0.8, r = 20; drawBit(g, 'cheese', Math.cos(a) * r, Math.sin(a) * r, a + (i % 2 ? 0.5 : 2), 0.85); }
    if (s.includes('masala')) drawBit(g, 'masala', 0, 6, 0, 0.6);
    return PICS[d.n] = L.c;
  }

  // ---------- people ----------
  function drawPerson(g, x, y, o) {
    const look = o.look || '', mood = o.mood == null ? 1 : o.mood, has = k => look.includes(k), sc = has('small') ? 0.86 : 1;
    g.save(); g.translate(x, y); g.scale(sc, sc);
    if (sc < 1) g.translate(0, 8);
    rr(g, -24, 17, 48, 48, [18, 18, 4, 4], o.shirt, INK);
    if (has('saree')) { g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(-20, 22); g.lineTo(-6, 18); g.lineTo(24, 52); g.lineTo(24, 64); g.fill(); }
    if (has('bun')) circle(g, 0, -21, 8, o.hair, INK, 2);
    g.lineWidth = 2; circle(g, 0, 0, 19, mood < 0.3 ? '#cf7350' : '#c98a5a', INK, 2);
    if (!has('bald')) { g.beginPath(); g.arc(0, -1, 19, Math.PI * 1.04, -Math.PI * 0.04); g.quadraticCurveTo(4, -9, -19, -3); g.fillStyle = o.hair; g.fill(); }
    else { g.fillStyle = o.hair; g.fillRect(-19, -5, 4, 9); g.fillRect(15, -5, 4, 9); }
    if (has('helmet')) { g.beginPath(); g.arc(0, -2, 21, Math.PI, 0); g.fillStyle = '#ee7d4a'; g.fill(); g.strokeStyle = INK; g.stroke(); g.fillStyle = CREAM; g.fillRect(-21, -5, 42, 4); }
    if (has('cap')) { g.beginPath(); g.arc(0, -5, 19, Math.PI, 0); g.fillStyle = '#7a4a22'; g.fill(); g.fillRect(-24, -7, 48, 4); }
    if (has('turban')) { g.fillStyle = RANI; g.beginPath(); g.ellipse(0, -13, 23, 13, 0, 0, TAU); g.fill(); g.strokeStyle = HALDI; g.lineWidth = 3; g.beginPath(); g.moveTo(-20, -8); g.quadraticCurveTo(0, -26, 20, -14); g.stroke(); }
    g.fillStyle = INK; g.strokeStyle = INK; g.lineWidth = 2;
    const by = mood < 0.3 ? 3 : mood < 0.6 ? 1 : -1;
    if (has('shades')) { rr(g, -14, -3, 12, 8, 3, INK); rr(g, 2, -3, 12, 8, 3, INK); g.fillRect(-3, -1, 6, 2); }
    else { circle(g, -7, 1, 2.3, INK); circle(g, 7, 1, 2.3, INK); g.beginPath(); g.moveTo(-11, -5 - (by < 0 ? 0 : 0)); g.lineTo(-4, -5 + by); g.moveTo(11, -5); g.lineTo(4, -5 + by); g.stroke(); }
    if (has('specs')) { g.lineWidth = 1.6; g.beginPath(); g.arc(-7, 1, 5.5, 0, TAU); g.moveTo(12.5, 1); g.arc(7, 1, 5.5, 0, TAU); g.stroke(); }
    if (has('beard')) { g.fillStyle = o.hair; g.beginPath(); g.arc(0, 3, 16.5, 0.25, Math.PI - 0.25); g.quadraticCurveTo(0, 6, 16, 7); g.fill(); }
    if (has('mush')) { g.fillStyle = o.hair; g.beginPath(); g.ellipse(-4, 7, 6, 2.6, -0.2, 0, TAU); g.ellipse(4, 7, 6, 2.6, 0.2, 0, TAU); g.fill(); }
    g.strokeStyle = has('beard') ? CREAM : INK; g.lineWidth = 2.2; g.beginPath();
    if (o.eat) { g.fillStyle = '#7a1f1f'; g.arc(0, 11, 4 + Math.abs(Math.sin(o.eat * 18)) * 2, 0, TAU); g.fill(); }
    else if (mood > 0.6) g.arc(0, 8, 5, 0.2, Math.PI - 0.2);
    else if (mood > 0.3) { g.moveTo(-4, 11); g.lineTo(4, 11); }
    else g.arc(0, 15, 5, Math.PI + 0.2, -0.2);
    g.stroke();
    g.restore();
  }

  // ---------- a rolled dosa ----------
  function drawRoll(g, x, y, rot, s, col, tops) {
    g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineWidth = 2.5;
    tops.forEach((id, i) => { const c = ING[id][1], o = (i - (tops.length - 1) / 2) * 11; circle(g, -76, o, 8, c); circle(g, 76, o, 8, c); });
    rr(g, -78, -21, 156, 42, 21, css(col), css(lerp3(col, CHAR, 0.65)));
    rr(g, -70, -16, 140, 9, 5, css(lerp3(col, [255, 250, 225], 0.35), 0.8));
    g.strokeStyle = css(lerp3(col, CHAR, 0.5), 0.55); g.lineWidth = 2; g.beginPath(); g.moveTo(-72, 8); g.quadraticCurveTo(0, 1, 74, 9); g.stroke();
    g.fillStyle = css(lerp3(col, CHAR, 0.45), 0.4); for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(-60 + i * 15, seedAt(i, 3) * 22 - 8, 4, 2.4, i, 0, TAU); g.fill(); }
    g.restore();
  }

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
    const old = o.v !== 2; // scores from the button version are on another scale; stars, bachat, upgrades and badges carry over
    S = {
      v: 2, played: o.played === true, unlocked: Math.max(1, num(o.unlocked, N)), stars: per(o.stars, 3), best: per(old ? null : o.best, 1e7),
      bachat: num(o.bachat, 1e7), ups: list(o.ups, UPGRADES), ach: list(o.ach, BADGES), endless: num(old ? 0 : o.endless, 1e8),
      daily: { day: typeof d.day === 'string' ? d.day.slice(0, 10) : '', best: num(old ? 0 : d.best, 1e8), days: num(d.days, 1e5) }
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
    tagline: 'Spread it, fill it, fold it, flick it. Ten days across Bengaluru, zero patience.',
    how: ['Circle outwards on the hot tawa to spread the batter. No holes, no lumps.', 'Drag toppings from the bowls to match the picture on the counter. Rub the butter, shake the podi.', 'When it turns golden, swipe across to fold. Then flick it up to the right customer.', 'Earn stars to open the next day. Spend your bachat on a better stall.'],
    controls: 'Drag, swipe and flick with one finger. Keys: arrows move the hand, Space does the job (hold it to spread), 1 to 6 grab a bowl.',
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
        root.classList.remove('food-live'); menu.hidden = false; menu.innerHTML = ''; menu.append(...nodes); menu.scrollTop = 0;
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
        const E = C.endless, v = k => { const [a, d, lim] = E[k], x = a + d * st; return d < 0 ? Math.max(lim, x) : Math.min(lim, x); }, from = (k, none) => st >= E[k + 'From'] ? E[k] : none;
        return {
          secs: Infinity, tawas: E.tawas, bowls: E.bowls, top: Math.floor(v('top')), heat: v('heat'), every: v('every'), pat: v('pat'), jaldi: v('jaldi'), burn: true, critics: [], rare: true, fresh: [],
          pull: from('pull', null), premium: from('premium', 0), flare: from('flare', null), smoke: from('smoke', null), wind: from('wind', 0), burst: from('burst', 0)
        };
      }

      // ---------- one shift ----------
      function startRun(mode, lv) {
        menu.hidden = true; menu.innerHTML = ''; root.classList.add('food-live');
        let P = mode === 'day' ? C.levels[lv] : mode === 'daily' ? dailyPlan() : endlessPlan(0);
        const rnd = P.rnd || Math.random, rand = (a, b) => a + rnd() * (b - a), pick = arr => arr[Math.floor(rnd() * arr.length)];
        const place = mode === 'day' ? DAYS[lv][0] : mode === 'daily' ? P.place : 'Night shift';
        const calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
        const view = KV.makeCanvas(root, W, H), g = view.ctx, cv = view.canvas;
        cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Dosa stall. Spread batter on the tawa, add toppings, fold, and flick the dosa to a customer. Arrow keys move the hand, Space acts.');

        const F = C.fill, SP = C.spread, K = C.crisp, teach = mode === 'day' && lv === 0;
        const burnAt = K.goldAt + (K.burnAt - K.goldAt) * (owned('mota') ? C.upgrades.motaWindow : 1), charAt = burnAt + K.charAt - K.burnAt;
        const catchX = C.flick.catchX + (owned('board') ? C.upgrades.boardCatch : 0), assist = owned('board') ? C.upgrades.boardAssist : C.flick.assist;
        const T1 = C.tawa.one, T2 = C.tawa.two;
        const tawas = (P.tawas === 2 ? [W / 2 - T2.dx, W / 2 + T2.dx] : [W / 2]).map((x, i) => { const t = P.tawas === 2 ? T2 : T1; return { i, x, y: t.y, r: t.r, R: t.r * SP.dosa, d: null }; });
        const slotX = [62, 180, 298], KNOB = { x: W / 2, y: P.tawas === 2 ? 392 : 408 };
        const slots = slotX.map((x, i) => ({ x, i, c: null }));
        const leaving = [], flying = [], bits = [], floats = [], puffs = [], loose = [];
        const bowls = ['pot'].concat(P.bowls).map((id, i, a) => ({ id, x: W * (i + 0.5) / a.length, y: 520, bump: 0 }));
        const bowlR = Math.min(34, W / bowls.length * 0.45);

        let state = 'play', T = 0, clock = 0, spawnT = C.spawn.first, burstT = P.burst || Infinity, closeT = 0, endT = 0, ended = false, stageNo = 0, lives = C.endless.lives;
        let money = 0, streak = 0, bestStreak = 0, served = 0, walked = 0, stolen = 0, snaps = 0, golden = 0, pale = 0, burnt = 0, charred = 0, dropped = 0;
        let serial = 0, criticDue = 0, criticAt = mode === 'endless' ? C.endless.criticEvery : 0, lastPerson = null, pull = null, pullT = Infinity;
        let flareT = Infinity, flareOn = 0, smokeT = Infinity, flash = 0, flashT = 0, windT = 0, wind = 0, shake = 0, lastSec = 0, sayAt = -9, actx = null, green = 0;
        let line = '', lineTone = '', idle = 0, tipsShown = {}, dog = null, pappu = 0, pappuHit = 0;
        let act = null, touch = false; // act: what the finger is doing right now
        const kb = { on: false, x: tawas[0].x, y: tawas[0].y, held: null, aim: null, spin: 0, was: false, arm: false };
        const critics = (P.critics || []).slice(), fresh = [], newBowls = (P.fresh || []).slice();

        const say = (s, tone) => { line = s; lineTone = tone || ''; sayAt = T; };
        const waiting = () => slots.filter(s => s.c).map(s => s.c).sort((a, b) => a.id - b.id);
        const cooking = () => !ended && (state === 'play' || state === 'closing');
        const float = (s, x, y, col, size) => { floats.push({ s, x: KV.clamp(x, 60, W - 60), y, col: col || HALDI, size: size || 20, t: 0 }); if (floats.length > 9) floats.shift(); };
        const burstBits = (x, y, col, n, v) => { for (let i = 0; i < n && bits.length < C.fx.maxBits; i++) { const a = Math.random() * TAU, s = v * (0.3 + Math.random()); bits.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - v * 0.4, r: 2 + Math.random() * 3, col, t: 0.5 + Math.random() * 0.4 }); } };
        const jolt = n => { if (!calm) shake = Math.max(shake, n); };
        function badge(id) { if (S.ach.includes(id)) return; S.ach.push(id); fresh.push(id); save(); float('Badge: ' + BADGES[id][0], W / 2, 256, HALDI, 17); KV.sfx('good'); }

        // A short burst of filtered noise; KV.sfx has tones only.
        function sizzle() {
          if (KV.muted) return;
          try {
            actx = actx || new (window.AudioContext || window.webkitAudioContext)();
            if (actx.state === 'suspended') actx.resume();
            const len = C.fx.sizzleSeconds, n = Math.floor(actx.sampleRate * len), buf = actx.createBuffer(1, n, actx.sampleRate), d = buf.getChannelData(0);
            for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (Math.random() < 0.02 ? 1 : 0.45);
            const src = actx.createBufferSource(), hp = actx.createBiquadFilter(), v = actx.createGain(), t = actx.currentTime;
            src.buffer = buf; hp.type = 'highpass'; hp.frequency.value = 3800;
            v.gain.setValueAtTime(C.fx.sizzleVol, t); v.gain.exponentialRampToValueAtTime(0.0001, t + len);
            src.connect(hp).connect(v).connect(actx.destination); src.start(t);
          } catch (e) { /* audio unavailable */ }
        }

        // Switch on whatever today's plan includes. Called again whenever an endless night steps up.
        function applyPlan() {
          if (P.pull && pullT === Infinity) pullT = rand(P.pull[0], P.pull[1]);
          if (P.flare && flareT === Infinity) flareT = rand(P.flare[0], P.flare[1]);
          if (P.smoke && smokeT === Infinity) smokeT = rand(P.smoke[0], P.smoke[1]) * 0.7;
          if (P.burst && burstT === Infinity) burstT = P.burst;
        }

        // ---------- customers ----------
        function pickDish() {
          const fits = DISHES.filter(d => d.s.length <= P.top && d.s.every(i => P.bowls.includes(i)));
          const prem = fits.filter(d => d.premium), plain = fits.filter(d => !d.premium);
          return P.premium && prem.length && rnd() < P.premium ? pick(prem) : pick(plain);
        }
        function spawn(slot) {
          const critic = criticDue > 0; if (critic) criticDue--;
          const rare = !critic && P.rare && serial > 3 && rnd() < C.rare.chance && !waiting().some(w => w.rare), impatient = !critic && !rare && rnd() < P.jaldi;
          let person; do { person = pick(PEOPLE); } while (person === lastPerson || waiting().some(w => w.person === person)); lastPerson = person;
          if (rare) person = CATERER;
          const gentle = teach && serial < C.teach.orders;
          const dish = gentle ? DISHES[[0, 1, 2, 1][serial % 4]] : newBowls.length ? DISHES.find(d => d.s.includes(newBowls[0]) && d.s.length <= P.top) : pickDish();
          if (!gentle && newBowls.length) newBowls.shift();
          const total = (C.patience.base + C.patience.perTop * dish.s.length) * P.pat * (impatient ? C.patience.impatientMult : 1) * (owned('chai') ? C.upgrades.chaiPatience : 1);
          const mult = critic ? C.critic.mult : rare ? C.rare.mult : 1, base = Math.round((C.pay.base + C.pay.perTop * dish.s.length) * (dish.premium ? C.pay.premiumMult : 1));
          const c = { id: ++serial, slot, dish, total, t: total, base, mult, critic, rare, impatient, gentle, person, name: critic ? 'Food critic' : person[0], x: slot.x < W / 2 ? -40 : W + 40, off: 0, hop: 0, phase: Math.random() * 6, state: 'in' };
          c.draw = { shirt: critic ? '#2a2a33' : person[1], hair: critic ? '#5a3a1c' : person[2], look: critic ? 'short shades' : rare ? 'turban mush' : LOOKS[PEOPLE.indexOf(person)] };
          slot.c = c;
          if (critic) { flashT = C.critic.flashEvery * 0.6; say('A food critic! Golden pays triple. Mind the flash.', 'good'); KV.sfx('good'); }
          else if (rare) { say('Shaadi caterer: ' + q(CATERER[3]) + ' Pays four times!', 'good'); KV.sfx('good'); }
          else if (!gentle && T - sayAt > C.fx.quietSeconds) say(c.name + ': ' + q(person[3]));
        }
        const custX = c => c.x + c.off;
        function remove(c, how) { c.slot.c = null; c.state = how; c.out = 0; leaving.push(c); if (pull && pull.c === c) endPull(); }
        function lose() { if (mode === 'endless' && --lives <= 0 && !endT) { state = 'over'; endT = C.closing.endPause; say('Paanch customer gaye. Shutter down!', 'bad'); } }
        function walkOff(c) {
          walked++; streak = 0; float('Chala gaya!', custX(c), 100, '#ff8a75', 18); jolt(4);
          say(c.critic ? 'The critic left. Review: \u201cOne star. Only queue, no dosa.\u201d' : c.name + ' left: ' + q(c.person[5]), 'bad');
          KV.sfx('bad'); remove(c, 'angry'); lose();
        }

        // ---------- dosas ----------
        const GN = 26;
        function newDosa(tw) {
          const s = 2, L = layer(tw.r * 2, tw.r * 2, s), M = layer(tw.r * 2, tw.r * 2, s), B = layer(tw.r * 2, tw.r * 2, s);
          for (const l of [L, M, B]) l.g.translate(tw.r, tw.r);
          const grid = new Float32Array(GN * GN), cells = [], step = tw.R * 2 / GN;
          for (let j = 0; j < GN; j++) for (let i = 0; i < GN; i++) { const x = -tw.R + (i + 0.5) * step, y = -tw.R + (j + 0.5) * step; if (x * x + y * y < tw.R * tw.R * 0.94) cells.push([j * GN + i, x, y]); }
          const brush = tw.r * SP.brush * (owned('tawa') ? C.upgrades.ladleBrush : 1);
          return tw.d = { tw, state: 'spread', grid, cells, brush, used: 0, cap: SP.ladle * Math.PI * tw.R * tw.R / (2 * brush), cov: 0, lump: 0, q: 0, cook: 0, phase: 'pale', amt: {}, bits: [], marks: [], L, M, B, dirty: true, shown: -1, fold: 0, dir: 0, squash: 0, x: tw.x, y: tw.y, seed: Math.random() * 99, path: [] };
        }
        // Lay batter along a stroke, in tawa coordinates.
        function pour(d, x0, y0, x1, y1) {
          const dist = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(dist / 5)), per = dist / n, k = 1 / (1.75 * d.brush), b2 = d.brush * d.brush;
          for (let s = 1; s <= n; s++) {
            const x = x0 + (x1 - x0) * s / n, y = y0 + (y1 - y0) * s / n;
            for (const [i, cx, cy] of d.cells) { const dx = cx - x, dy = cy - y; if (dx * dx + dy * dy < b2) d.grid[i] += per * k; }
          }
          d.used += dist;
          const m = d.M.g; m.save(); m.beginPath(); m.arc(0, 0, d.tw.R, 0, TAU); m.clip();
          m.strokeStyle = '#fff'; m.lineCap = 'round'; m.lineWidth = d.brush * 2; m.beginPath(); m.moveTo(x0, y0); m.lineTo(x1 + 0.01, y1); m.stroke(); m.restore();
          d.path.push(x1, y1); measure(d); d.dirty = true;
        }
        function measure(d) {
          let on = 0, lump = 0; for (const [i] of d.cells) { const v = d.grid[i]; if (v > 0.2) on++; if (v > SP.lumpAt) lump++; }
          d.cov = on / d.cells.length; d.lump = on ? lump / on : 0;
          d.q = KV.clamp((d.cov - 0.3) / 0.6, 0, 1) * (1 - 0.6 * d.lump);
        }
        function setDosa(d) {
          if (d.state !== 'spread') return;
          d.state = 'cook'; d.squash = 1; idle = 0; sizzle();
          const good = d.q >= SP.goodAt; float(good ? 'Gol!' : d.lump > 0.3 ? 'Mota mota' : 'Tedha medha', d.tw.x, d.tw.y - 20, good ? HALDI : CREAM, 22); KV.sfx(good ? 'good' : 'tap');
        }
        const phaseOf = d => d.cook < K.goldAt ? 'pale' : d.cook < burnAt ? 'gold' : d.cook < charAt ? 'burnt' : 'char';
        const colorOf = d => d.cook < K.goldAt ? lerp3(RAW, GOLD, Math.pow(d.cook / K.goldAt, 1.4)) : d.cook < burnAt ? lerp3(GOLD, DEEP, (d.cook - K.goldAt) / (burnAt - K.goldAt)) : lerp3(DEEP, CHAR, (d.cook - burnAt) / (charAt - burnAt) * 1.25);
        const topsOn = d => P.bowls.filter(id => (d.amt[id] || 0) >= F.enough);
        const covered = (d, x, y) => { const s = d.tw.R * 2 / GN, i = Math.floor((x + d.tw.R) / s), j = Math.floor((y + d.tw.R) / s); return i >= 0 && j >= 0 && i < GN && j < GN && d.grid[j * GN + i] > 0.2; };
        function dropFill(d, id, x, y) { // x, y relative to the tawa
          if (d.state === 'spread') { if (d.cov < 0.3) return; setDosa(d); }
          const f = F[id]; let hit = 0;
          for (let i = 0; i < f.n; i++) {
            const a = Math.random() * TAU, r = f.scatter * Math.sqrt((i + 0.5) / f.n) * Math.min(1, d.tw.r / 95), bx = x + Math.cos(a) * r, by = y + Math.sin(a) * r;
            if (covered(d, bx, by)) { hit++; d.bits.push([id, bx, by, Math.random() * 6, 1]); } else loose.push({ id, x: d.tw.x + bx, y: d.tw.y + by, t: 0 });
          }
          d.amt[id] = (d.amt[id] || 0) + hit / f.n; d.dirty = true; d.squash = 0.6;
          burstBits(d.tw.x + x, d.tw.y + y, ING[id][1], 8, 90); KV.sfx(hit ? 'tap' : 'bad'); if (hit) sizzle();
        }
        function rubFill(d, id, x0, y0, x1, y1) {
          if (d.state === 'spread') { if (d.cov < 0.3) return; setDosa(d); }
          const dist = Math.hypot(x1 - x0, y1 - y0); if (!covered(d, x1, y1) || dist < 0.5) return;
          const was = d.amt[id] || 0, now = Math.min(1.3, was + dist / F[id].stroke * (90 / d.tw.R)); if (was >= 1.3) return;
          d.amt[id] = now;
          if (id === 'butter') d.marks.push([x0, y0, x1, y1]);
          else for (let i = 0; i < Math.ceil(dist / 5); i++) d.bits.push([id, x1 + (Math.random() - 0.5) * 34, y1 + (Math.random() - 0.5) * 34, Math.random() * 6, 1]);
          if (id === 'podi') d.bits = d.bits.filter(b => b[0] !== 'podi' || covered(d, b[1], b[2]));
          d.dirty = true; if (was < F.enough && now >= F.enough) { KV.sfx('tick'); burstBits(d.tw.x + x1, d.tw.y + y1, ING[id][1], 6, 70); }
          if (was < 1 && now >= 1) { KV.sfx('tap'); sizzle(); }
        }
        // Paint the open dosa (and its plain underside) into its own layer; only when something visible changed.
        function paintDosa(d) {
          const c = colorOf(d), key = Math.round(d.cook * 9); if (!d.dirty && key === d.shown) return; d.shown = key; d.dirty = false;
          const R = d.tw.R, r = d.tw.r;
          for (const [L, back] of [[d.L, false], [d.B, true]]) {
            const p = L.g; p.globalCompositeOperation = 'source-over'; p.clearRect(-r, -r, r * 2, r * 2); p.drawImage(d.M.c, -r, -r, r * 2, r * 2);
            p.globalCompositeOperation = 'source-in'; p.fillStyle = css(back ? lerp3(c, DEEP, 0.35) : c); p.fillRect(-r, -r, r * 2, r * 2);
            p.globalCompositeOperation = 'source-atop';
            const cookF = KV.clamp(d.cook / K.goldAt, 0, 1), spot = css(lerp3(c, CHAR, 0.45), 0.42 * cookF);
            p.fillStyle = spot; for (let i = 0; i < 34; i++) { const a = seedAt(d.seed, i) * TAU, q2 = Math.sqrt(seedAt(i, d.seed)) * R; p.beginPath(); p.ellipse(Math.cos(a) * q2, Math.sin(a) * q2, 2 + seedAt(i, 7) * 6, 2 + seedAt(i, 9) * 4, a, 0, TAU); p.fill(); }
            if (back) continue;
            // Thick batter stays pale and lumpy.
            const st = R * 2 / GN; p.fillStyle = css(RAW, 0.5); for (const [i, x, y] of d.cells) if (d.grid[i] > SP.lumpAt) { p.beginPath(); p.arc(x, y, st * 0.95, 0, TAU); p.fill(); }
            // The groove left by the ladle.
            p.strokeStyle = css(lerp3(c, CHAR, 0.4), 0.38); p.lineWidth = 2.2; p.lineJoin = 'round'; p.beginPath(); for (let i = 0; i < d.path.length; i += 2) if (isNaN(d.path[i])) { i += 2; if (i < d.path.length) p.moveTo(d.path[i], d.path[i + 1]); } else p.lineTo(d.path[i], d.path[i + 1]); p.stroke();
            if (d.marks.length) { p.lineCap = 'round'; for (const [col, w] of [['rgba(255,214,30,.95)', 13], ['rgba(255,250,205,.95)', 3.5]]) { p.strokeStyle = col; p.lineWidth = w; p.beginPath(); for (const m of d.marks) { p.moveTo(m[0], m[1]); p.lineTo(m[2], m[3]); } p.stroke(); } }
            for (const b of d.bits) drawBit(p, b[0], b[1], b[2], b[3], b[4]);
            if (d.cook > burnAt) { p.fillStyle = css(CHAR, 0.55 * KV.clamp((d.cook - burnAt) / (charAt - burnAt), 0, 1)); p.fillRect(-r, -r, r * 2, r * 2); }
          }
        }
        function foldDone(d) { d.state = 'folding'; d.ft = 0; KV.sfx('tap'); idle = 0; }
        function clearTawa(d) { if (d.tw.d === d) d.tw.d = null; }
        function throwDosa(d, vx, vy) {
          const sp = Math.hypot(vx, vy) || 1, v = KV.clamp(sp, C.flick.slowest, C.flick.fastest);
          d.vx = vx / sp * v; d.vy = vy / sp * v; d.state = 'fly'; d.air = 0; d.spin = (d.vx >= 0 ? 1 : -1) * 9; clearTawa(d); flying.push(d); KV.sfx('tap'); idle = 0;
          // A little help: bend towards the plate it was nearly aimed at.
          if (d.vy < 0) {
            const tt = (d.y - C.flick.plateY) / -d.vy, px = d.x + d.vx * tt; let best = null;
            for (const c of waiting()) { const e = Math.abs(custX(c) - px); if (e < catchX + assist && (!best || e < best[0])) best = [e, c]; }
            if (best && tt > 0) d.vx += KV.clamp(custX(best[1]) - px, -assist, assist) / tt;
          }
        }
        function bin(d, x, y) {
          clearTawa(d); if (d.phase === 'char') { float('Saaf!', x, y, CREAM, 16); return; }
          dropped++; streak = 0; dog = { x: x < W / 2 ? -40 : W + 40, to: KV.clamp(x, 40, W - 40), t: 0, dir: x < W / 2 ? 1 : -1 };
          say(pick(DROPPED), 'bad'); float('Gir gaya!', x, y, '#ff8a75', 18); KV.sfx('bad'); jolt(C.fx.shake);
        }

        function serve(d, c) {
          const have = P.bowls.filter(id => (d.amt[id] || 0) >= F.stray), want = c.dish.s, ph = d.phase, x = custX(c);
          clearTawa(d);
          if (ph === 'char') { c.t -= c.total * C.patience.wrong; c.hop = 1; streak = 0; float('Koyla?!', x, 196, '#ff8a75', 20); say(c.name + ': ' + q(pick(BURNT)), 'bad'); KV.sfx('bad'); jolt(C.fx.shake); return; }
          const missing = want.filter(id => (d.amt[id] || 0) < F.enough).length, extra = have.filter(id => !want.includes(id)).length, wrong = missing + extra;
          const gold = ph === 'gold', right = !wrong, good = gold && right, frac = KV.clamp(c.t / c.total, 0, 1);
          const cut = (ph === 'pale' ? C.pay.pale : ph === 'burnt' ? C.pay.burnt : 1) * Math.max(C.pay.minMatch, 1 - C.pay.perMistake * wrong) * (C.pay.roughFloor + (1 - C.pay.roughFloor) * d.q);
          let total = Math.round(c.base * cut);
          if (good) { streak++; golden++; bestStreak = Math.max(bestStreak, streak); total = Math.round((total + c.base * C.pay.tipMax * frac * d.q) * c.mult) + C.pay.goldBonus + C.pay.streakBonus * Math.min(streak, C.pay.streakCap); }
          else { streak = 0; total *= c.mult; if (ph === 'pale') pale++; else if (ph === 'burnt') burnt++; }
          money += total; served++; idle = 0;
          const grade = !right ? 'Galat' : ph === 'pale' ? 'Kaccha' : ph === 'burnt' ? 'Jala' : d.q >= SP.goodAt ? 'Golden' : 'Tedha';
          float(grade + ' +' + KV.inr(total), x, 196, good ? HALDI : CREAM, c.mult > 1 ? 25 : 20);
          if (good) { burstBits(x, 130, HALDI, 16, 170); KV.sfx(c.mult > 1 ? 'good' : 'coin'); badge('bohni'); if (streak >= C.achievements.haath) badge('haath'); if (streak % C.fx.streakEvery === 0) float('Streak x' + streak, W / 2, 232, LEAF, 24); }
          else { KV.sfx(ph === 'pale' && right ? 'tap' : 'bad'); jolt(3); }
          if (c.critic) { say('The critic wrote ' + q(good ? pick(REVIEWS) : ph === 'burnt' ? 'charcoal, but make it breakfast' : wrong ? 'ordered one thing, met another' : 'pale, like my enthusiasm') + '.', good ? 'good' : 'bad'); if (good) badge('critic'); }
          else say(c.name + ': ' + q(!right ? pick(WRONG) : ph === 'pale' ? pick(PALE) : ph === 'burnt' ? pick(BURNT) : d.q < 0.6 ? pick(ROUGH) : c.rare || rnd() < C.fx.ownLineChance ? c.person[4] : pick(SERVED)), good ? 'good' : 'bad');
          if (mode === 'endless' && served >= C.achievements.raat) badge('raat');
          c.roll = { col: colorOf(d), tops: topsOn(d) }; c.mood = good ? 1 : right ? 0.5 : 0.2; remove(c, 'eat');
        }

        // ---------- Pappu, smoke, gas ----------
        function endPull() { if (pull) pull.c.off = 0; pull = null; pullT = P.pull ? rand(P.pull[2], P.pull[3]) : Infinity; }
        function snapRope(why) {
          const p = pull; if (!p) return; snaps++; const x = custX(p.c); p.c.hop = 1; endPull(); pappuHit = 1;
          const l = pick(SHOUTS); say(why || 'You: ' + q(l) + ' The queue stays.', 'good'); float('Wapas!', x, 96, LEAF, 22); burstBits(x, 110, LEAF, 10, 140); KV.sfx('good'); idle = 0;
          if (snaps >= C.achievements.chup && !stolen) badge('chup');
        }
        function yank(c, dx) {
          if (!pull || pull.c !== c) return;
          const away = -dx * pull.side; pull.got = Math.max(0, pull.got + away * (owned('bhopu') ? C.upgrades.bhopuYank : 1));
          pull.p = Math.max(0, pull.p - Math.max(0, away) / 260); if (pull.got >= C.rival.yank) snapRope();
        }
        function hitPappu() {
          pappuHit = 1; money += C.pay.pappuHit; float('Pappu pe! +' + KV.inr(C.pay.pappuHit), pull ? (pull.side > 0 ? 300 : 60) : W / 2, 90, HALDI, 19); jolt(5); KV.sfx('good');
          if (pull) snapRope(RIVAL + ' ne muft ka dosa khaaya. Muh pe.');
        }
        function wipe(x, y, dist) { for (const p of puffs) if (Math.hypot(p.x - x, p.y - y) < p.r + 12) p.life -= dist / C.smoke.wipe; }
        const smokyAt = (x, y) => puffs.some(p => p.life > 0.25 && Math.hypot(p.x - x, p.y - y) < p.r);
        function knobOff() { if (flareOn <= 0) return; flareOn = 0; flareT = rand(P.flare[0], P.flare[1]); KV.sfx('good'); float('Gas kam!', KNOB.x, KNOB.y - 24, LEAF, 18); burstBits(KNOB.x, KNOB.y, '#ff8a3a', 8, 110); idle = 0; }

        // ---------- hands: one finger, whatever it lands on decides the move ----------
        const tawaAt = (x, y, pad) => tawas.reduce((b, t) => { const e = Math.hypot(x - t.x, y - t.y) - t.r; return e < pad && (!b || e < b[0]) ? [e, t] : b; }, null);
        const ladle = (t, x, y) => { let d = t.d; if (!d) d = newDosa(t); d.path.push(NaN, NaN); if (!d.used) sizzle(); act = { kind: 'ladle', d, lx: x - t.x, ly: y - t.y }; pour(d, act.lx - 3, act.ly, act.lx, act.ly); };
        function down(x, y) {
          if (!cooking()) return; idle = 0;
          if (flareOn > 0 && Math.hypot(x - KNOB.x, y - KNOB.y) < 36) { knobOff(); act = { kind: 'none' }; return; }
          if (y > 458) {
            const b = bowls.reduce((a, o) => Math.abs(o.x - x) < Math.abs(a.x - x) ? o : a); b.bump = 1; KV.sfx('tick');
            act = b.id === 'pot' ? { kind: 'ladlewait' } : { kind: 'carry', id: b.id, y0: y, over: null }; return;
          }
          if (y < C.flick.reach && pull && Math.abs(x - custX(pull.c)) < 58) { act = { kind: 'yank', c: pull.c }; return; }
          if (smokyAt(x, y)) { act = { kind: 'wipe' }; return; }
          const hit = tawaAt(x, y, 26); if (!hit) { for (const c of waiting()) if (y < C.flick.reach && Math.abs(x - custX(c)) < 40) c.hop = 1; act = { kind: 'none' }; return; }
          const t = hit[1], d = t.d;
          if (!d || d.state === 'spread') ladle(t, x, y);
          else if (d.phase === 'char' || d.state === 'folded') { d.held = true; act = { kind: 'flick', d, log: [[evT, x, y]], x0: x, y0: y, t0: evT }; }
          else if (d.state === 'cook') act = { kind: 'fold', d, x0: x, y0: y };
          else act = { kind: 'none' };
        }
        function move(x, y, px, py) {
          if (!act || !cooking()) return; const dist = Math.hypot(x - px, y - py); idle = 0;
          if (puffs.length && act.kind !== 'carry') wipe(x, y, act.kind === 'wipe' ? dist : dist * 0.5);
          if (act.kind === 'ladlewait') { const h = tawaAt(x, y, -4); if (h && (!h[1].d || h[1].d.state === 'spread')) ladle(h[1], x, y); }
          else if (act.kind === 'ladle') {
            const d = act.d, t = d.tw; if (d.state !== 'spread') return;
            let nx = x - t.x, ny = y - t.y; const r = Math.hypot(nx, ny); if (r > t.R) { nx *= t.R / r; ny *= t.R / r; }
            pour(d, act.lx, act.ly, nx, ny); act.lx = nx; act.ly = ny;
            if (d.cov >= SP.fullAt || d.used >= d.cap) { setDosa(d); act = { kind: 'none' }; }
          } else if (act.kind === 'carry') {
            if (F[act.id].stroke) { const h = tawaAt(x, y, 0); if (h && h[1].d && ['cook', 'spread'].includes(h[1].d.state) && h[1].d.phase !== 'char') rubFill(h[1].d, act.id, px - h[1].x, py - h[1].y, x - h[1].x, y - h[1].y); }
          } else if (act.kind === 'fold') {
            const d = act.d; if (d.state !== 'cook') return;
            const dx = x - act.x0, dy = y - act.y0, len = Math.hypot(dx, dy); if (len > 8) d.dir = Math.atan2(dy, dx);
            d.fold = KV.clamp((len - 8) / (d.tw.R * C.fold.need), 0, 1); if (d.fold >= 1) { foldDone(d); act = { kind: 'none' }; }
          } else if (act.kind === 'flick') { act.log.push([evT, x, y]); if (act.log.length > 60) act.log.shift(); act.d.hx = x; act.d.hy = y; }
          else if (act.kind === 'yank') yank(act.c, x - px);
        }
        function up(x, y) {
          const a = act; act = null; if (!a || !cooking()) return;
          if (a.kind === 'ladle') { if (a.d.cov >= SP.setAt) setDosa(a.d); }
          else if (a.kind === 'carry') {
            const h = tawaAt(x, y, 6); if (F[a.id].stroke) return;
            const windy = x + wind * 0.06;
            if (h && h[1].d && ['cook', 'spread'].includes(h[1].d.state) && h[1].d.phase !== 'char') dropFill(h[1].d, a.id, windy - h[1].x, y - h[1].y);
            else if (y < 455) { for (let i = 0; i < Math.min(5, F[a.id].n); i++) loose.push({ id: a.id, x: windy + (Math.random() - 0.5) * 40, y: y + (Math.random() - 0.5) * 30, t: 0 }); KV.sfx('tap'); if (h && h[1].d && h[1].d.state === 'folded') float('Fold ho gaya', x, y - 20, CREAM, 15); }
            else float('Kheencho!', x, y - 46, CREAM, 16);
          } else if (a.kind === 'fold') { const d = a.d; if (d.state === 'cook') { if (d.fold >= C.fold.keep) foldDone(d); else d.back = true; } }
          else if (a.kind === 'flick') {
            const d = a.d; d.held = false; const n = a.log.length, end = a.log[n - 1], p = a.log.find(o => end[0] - o[0] < 0.1), dt = end[0] - p[0];
            let vx = 0, vy = 0;
            if (evT - end[0] < 0.18 && dt > 0.012) { vx = (end[1] - p[1]) / dt; vy = (end[2] - p[2]) / dt; }
            // A quick swipe always counts, even when a slow phone only reports a couple of points.
            const all = Math.max(0.05, evT - a.t0), far = Math.hypot(x - a.x0, y - a.y0); if (Math.hypot(vx, vy) < C.flick.min && far > 45 && all < 0.5) { vx = (x - a.x0) / all; vy = (y - a.y0) / all; }
            if (Math.hypot(vx, vy) >= C.flick.min) { if (d.state === 'cook') { d.state = 'folded'; } throwDosa(d, vx, vy); }
            else if (y < C.flick.reach) { const c = waiting().find(o => Math.abs(custX(o) - x) < catchX); if (c) serve(d, c); }
          }
        }

        // ---------- pointer ----------
        let pid = null, last = null, evT = 0; // evT: seconds, from the event itself so a dropped frame cannot spoil a flick
        const stamp = e => { evT = (e.timeStamp || performance.now()) / 1000; };
        const pd = e => { e.preventDefault(); if (pid !== null) return; pid = e.pointerId; try { cv.setPointerCapture(pid); } catch (err) { /* synthetic pointer */ } touch = true; kb.on = false; kb.held = kb.aim = null; stamp(e); last = view.toLocal(e); down(last.x, last.y); };
        const pm = e => { if (e.pointerId !== pid) return; const l = e.getCoalescedEvents ? e.getCoalescedEvents() : []; for (const v of l.length ? l : [e]) { stamp(v); const p = view.toLocal(v); move(p.x, p.y, last.x, last.y); last = p; } };
        const pu = e => { if (e.pointerId !== pid) return; pid = null; const p = view.toLocal(e); stamp(e); if (e.type === 'pointercancel') { if (act && act.d) { act.d.held = false; act.d.back = true; } act = null; } else { if (last && (p.x !== last.x || p.y !== last.y)) move(p.x, p.y, last.x, last.y); up(p.x, p.y); } last = null; };
        cv.addEventListener('pointerdown', pd); cv.addEventListener('pointermove', pm); cv.addEventListener('pointerup', pu); cv.addEventListener('pointercancel', pu);

        // ---------- keyboard: arrows move the hand, Space does whatever the hand is over ----------
        const nearTawa = () => tawas.reduce((a, t) => Math.hypot(kb.x - t.x, kb.y - t.y) < Math.hypot(kb.x - a.x, kb.y - a.y) ? t : a);
        const keys = KV.keys(k => {
          if (!cooking()) return; const arrow = k.startsWith('arrow'), n = k.length === 1 ? '123456'.indexOf(k) : -1;
          if (!arrow && k !== ' ' && n < 0) return;
          if (!kb.on) { kb.on = true; act = null; } idle = 0;
          if (kb.aim) {
            const list = waiting().sort((a, b) => a.slot.i - b.slot.i); let i = list.indexOf(kb.aim.c);
            if (k === 'arrowleft') i = Math.max(0, i - 1); else if (k === 'arrowright') i = Math.min(list.length - 1, i + 1); else if (k === 'arrowdown') { kb.aim = null; return; }
            else if (k === ' ' || k === 'arrowup') { const d = kb.aim.d, c = kb.aim.c; kb.aim = null; if (d.tw.d !== d || !c.slot.c) return; const tx = custX(c), dx = tx - d.x, dy = C.flick.plateY - d.y, L = Math.hypot(dx, dy), t = L / C.flick.keySpeed; throwDosa(d, dx / t - wind * t * 0.35, dy / t); return; }
            if (list[i]) kb.aim.c = list[i]; KV.sfx('tick'); return;
          }
          if (n >= 0 && bowls[n]) { grab(bowls[n]); return; }
          if (k === ' ') { kb.arm = true; keyAct(); }
        });
        function grab(b) { b.bump = 1; KV.sfx('tick'); if (b.id === 'pot') { kb.held = null; const t = tawas.find(o => !o.d) || nearTawa(); kb.x = t.x; kb.y = t.y; } else { kb.held = b.id; kb.x = b.x; kb.y = 440; } }
        function keyAct() {
          const { x, y } = kb;
          if (kb.held) { const t = nearTawa(), d = t.d; if (Math.hypot(x - t.x, y - t.y) > t.r) { kb.held = null; return; } if (F[kb.held].stroke) return; if (d && ['cook', 'spread'].includes(d.state) && d.phase !== 'char') dropFill(d, kb.held, x + wind * 0.06 - t.x, y - t.y); kb.held = null; return; }
          if (flareOn > 0 && Math.hypot(x - KNOB.x, y - KNOB.y) < 46) { knobOff(); return; }
          if (y > 440) { grab(bowls.reduce((a, o) => Math.abs(o.x - x) < Math.abs(a.x - x) ? o : a)); return; }
          if (y < C.flick.reach) { if (pull) yank(pull.c, -pull.side * C.rival.yank * 0.55); return; }
          if (smokyAt(x, y)) { wipe(x, y, C.smoke.wipe * 0.8); return; }
          const d = nearTawa().d; if (!d) return;
          if (d.phase === 'char') { d.state = 'folded'; throwDosa(d, d.tw.x < W / 2 ? -700 : 700, 120); }
          else if (d.state === 'cook') { d.dir = 0; d.auto = true; }
          else if (d.state === 'folded') { const list = waiting(), have = topsOn(d).join(); if (list.length) kb.aim = { d, c: list.find(c => P.bowls.filter(i => c.dish.s.includes(i)).join() === have) || list[0] }; }
        }
        function stepKeys(dt) {
          if (!kb.on) return; const D = keys.down, dx = (D.has('arrowright') ? 1 : 0) - (D.has('arrowleft') ? 1 : 0), dy = (D.has('arrowdown') ? 1 : 0) - (D.has('arrowup') ? 1 : 0), sp = D.has(' '); if (!sp) kb.arm = false; // the press that threw a dosa must not also pour the next one
          const ox = kb.x, oy = kb.y; if (kb.aim) { if (!kb.aim.c.slot.c) { const l = waiting(); if (l.length) kb.aim.c = l[0]; else kb.aim = null; } kb.was = sp; return; }
          if (dx || dy) { const n = Math.hypot(dx, dy); kb.x = KV.clamp(kb.x + dx / n * C.keys.speed * dt, 12, W - 12); kb.y = KV.clamp(kb.y + dy / n * C.keys.speed * dt, 60, 540); idle = 0; }
          const t = nearTawa(), on = Math.hypot(kb.x - t.x, kb.y - t.y) < t.r + 8, d = t.d;
          if (puffs.length && (dx || dy)) wipe(kb.x, kb.y, Math.hypot(kb.x - ox, kb.y - oy) * 0.7);
          if (sp && kb.arm && on && !kb.held && (!d || d.state === 'spread') && !smokyAt(kb.x, kb.y)) {
            // Hold Space and the ladle circles outward by itself; arrows push it where you want.
            idle = 0;
            if (!d || !act || act.kind !== 'ladle') { if (!d) { kb.x = t.x; kb.y = t.y; kb.spin = 0; } ladle(t, kb.x, kb.y); }
            const a = act; if (a && a.kind === 'ladle') {
              let nx, ny; if (dx || dy) { nx = kb.x - t.x; ny = kb.y - t.y; } else { kb.spin += dt / C.keys.spiral; const r = Math.min(1, kb.spin) * t.R * 0.78, w = Math.sqrt(kb.spin) * TAU * 2.1; nx = Math.cos(w) * r; ny = Math.sin(w) * r; }
              move(t.x + nx, t.y + ny, t.x + a.lx, t.y + a.ly); kb.x = t.x + nx; kb.y = t.y + ny;
            }
          } else if (kb.was && !sp && act && act.kind === 'ladle') up(kb.x, kb.y);
          if (kb.held && F[kb.held].stroke && on && d && ['cook', 'spread'].includes(d.state) && d.phase !== 'char') {
            let x1 = kb.x, y1 = kb.y; if (sp) { kb.spin += dt; x1 = t.x + Math.sin(kb.spin * 9) * t.R * 0.5; y1 = t.y + Math.cos(kb.spin * 4) * t.R * 0.35; kb.x = x1; kb.y = y1; }
            if (Math.hypot(x1 - ox, y1 - oy) < 60) rubFill(d, kb.held, ox - t.x, oy - t.y, x1 - t.x, y1 - t.y);
            if ((d.amt[kb.held] || 0) >= 1) kb.held = null;
          }
          kb.was = sp;
        }

        // ---------- the ghost hand: shows the next move, only while it is still new or when the player is stuck ----------
        const fineMouse = !!(window.matchMedia && matchMedia('(pointer: fine)').matches);
        const TIPS = {
          spread: ['Press the tawa and circle outwards', 'Circle outwards on the tawa, or hold Space'], wait: ['Ruko... golden hone do', 'Ruko... golden hone do'],
          fill: ['Drag it onto the dosa', 'Drag it onto the dosa, or arrows and Space'], rub: ['Rub it all over the dosa', 'Rub it on the dosa, or hold Space over it'],
          fold: ['Golden! Swipe across to fold', 'Golden! Swipe across to fold, or press Space'], flick: ['Flick it up to the customer', 'Flick it to the customer, or Space, then Space']
        };
        function tutor() {
          if (!cooking()) return null;
          if (flareOn > 0 && (tipsShown.flare || 0) < 2) return { k: 'tap', a: [KNOB.x, KNOB.y] };
          if (pull && (tipsShown.pull || 0) < 2) { const x = custX(pull.c); return { k: 'line', a: [x, 70], b: [x - pull.side * 90, 70] }; }
          if (puffs.length > 2 && (tipsShown.smoke || 0) < 2) { const p = puffs[0]; return { k: 'rub', a: [p.x, p.y], b: [p.x, p.y] }; }
          const c = waiting()[0]; if (!c) return null;
          const learning = teach && served < 3, fresher = (P.fresh || []).find(id => !tipsShown[id] && waiting().some(w => w.dish.s.includes(id)));
          if (!learning && !fresher && idle < C.teach.idle * (teach ? 1 : 2)) return null;
          const t = tawas.find(o => o.d) || tawas[0], d = t.d, me = fresher && !learning ? waiting().find(w => w.dish.s.includes(fresher)) : c;
          if (!d || d.state === 'spread') return fresher && !learning && idle < 2 ? null : { k: 'spiral', t, tip: 'spread' };
          if (d.phase === 'char') return { k: 'line', a: [t.x, t.y], b: [t.x < W / 2 ? 10 : W - 10, t.y + 20], tip: 'fold' };
          if (d.state === 'cook') {
            const id = me.dish.s.find(i => (d.amt[i] || 0) < F.enough);
            if (id) { const b = bowls.find(o => o.id === id); return { k: F[id].stroke ? 'dragrub' : 'line', a: [b.x, b.y], b: [t.x, t.y], tip: F[id].stroke ? 'rub' : 'fill' }; }
            if (fresher && !learning) return null;
            return d.phase === 'pale' ? { k: 'none', tip: 'wait' } : { k: 'line', a: [t.x - t.r * 0.95, t.y + 10], b: [t.x + t.r * 0.6, t.y - 4], tip: 'fold' };
          }
          return d.state === 'folded' ? { k: 'line', fast: true, a: [t.x, t.y], b: [custX(c), 150], tip: 'flick' } : null;
        }
        function drawGhost(h) {
          const per = h.fast ? 1 : 1.7, u = clock % per / per, p = KV.clamp(u * 1.25, 0, 1); let x, y;
          if (h.k === 'none') return;
          if (h.k === 'spiral') { const s = Math.sqrt(p), w = s * TAU * 2.1, r = s * h.t.R * 0.7; x = h.t.x + Math.cos(w) * r; y = h.t.y + Math.sin(w) * r; g.strokeStyle = 'rgba(255,241,207,.55)'; g.lineWidth = 5; g.lineCap = 'round'; g.setLineDash([2, 10]); g.beginPath(); for (let i = 0; i <= 60; i++) { const q2 = Math.sqrt(i / 60), a = q2 * TAU * 2.1; g.lineTo(h.t.x + Math.cos(a) * q2 * h.t.R * 0.7, h.t.y + Math.sin(a) * q2 * h.t.R * 0.7); } g.stroke(); g.setLineDash([]); }
          else if (h.k === 'tap') { x = h.a[0]; y = h.a[1] + Math.sin(clock * 9) * 5; circle(g, h.a[0], h.a[1], 24 + (clock * 40 % 16), null, CREAM, 3); }
          else if (h.k === 'rub') { x = h.a[0] + Math.sin(clock * 8) * 45; y = h.a[1] + Math.cos(clock * 5) * 20; }
          else {
            const e = h.k === 'dragrub' ? KV.clamp(p * 2, 0, 1) : ease(p); x = h.a[0] + (h.b[0] - h.a[0]) * e; y = h.a[1] + (h.b[1] - h.a[1]) * e; if (h.k === 'dragrub' && p > 0.5) { x += Math.sin(p * 22) * 40; }
            g.strokeStyle = 'rgba(255,241,207,.6)'; g.lineWidth = 5; g.lineCap = 'round'; g.setLineDash([2, 11]); g.beginPath(); g.moveTo(h.a[0], h.a[1]); g.lineTo(h.b[0], h.b[1]); g.stroke(); g.setLineDash([]);
          }
          drawHand(x, y, 0.92);
        }
        function drawHand(x, y, a) {
          g.save(); g.globalAlpha = a; g.translate(x, y); g.lineWidth = 2; g.fillStyle = '#fff'; g.strokeStyle = INK;
          g.beginPath(); g.moveTo(-4, 2); g.quadraticCurveTo(0, -6, 5, 2); g.lineTo(6, 16); g.quadraticCurveTo(22, 15, 23, 24); g.lineTo(20, 40); g.lineTo(0, 40); g.quadraticCurveTo(-12, 28, -10, 21); g.quadraticCurveTo(-7, 18, -3, 23); g.closePath(); g.fill(); g.stroke(); g.restore();
        }

        // ---------- the still parts of the stall, painted once ----------
        const theme = mode === 'day' ? DAYS[lv] : mode === 'daily' ? DAYS[P.place.length % N] : ['', '', '#22305c', '#121a38'];
        const bg = layer(W, H, Math.min(window.devicePixelRatio || 1, 2));
        (() => {
          const b = bg.g, sky = b.createLinearGradient(0, 26, 0, 120); sky.addColorStop(0, theme[2]); sky.addColorStop(1, css([255, 236, 200], 0.9)); b.fillStyle = theme[2]; b.fillRect(0, 0, W, 180); b.fillStyle = sky; b.globalAlpha = 0.75; b.fillRect(0, 0, W, 180); b.globalAlpha = 1;
          b.fillStyle = theme[3]; b.globalAlpha = 0.55; const sd = place.length * 7 + 3; let x = -10, i = 0;
          while (x < W) { const w = 26 + seedAt(sd, i) * 34, h = 30 + seedAt(i, sd) * 52; b.fillRect(x, 122 - h, w, h); if (i % 3 === 1) { b.beginPath(); b.arc(x + w / 2, 122 - h, w / 2.4, Math.PI, 0); b.fill(); } if (i % 4 === 2) b.fillRect(x + w / 2 - 1.5, 104 - h, 3, 20); x += w + 4; i++; }
          b.globalAlpha = 1;
          // stove top
          const m = b.createLinearGradient(0, 172, 0, 470); m.addColorStop(0, '#9fabb1'); m.addColorStop(1, '#5f6c73'); b.fillStyle = m; b.fillRect(0, 172, W, 300);
          b.fillStyle = 'rgba(255,255,255,.07)'; for (let k = 0; k < 26; k++) b.fillRect(0, 176 + k * 11.3, W, 1.5);
          // bowl shelf
          b.fillStyle = '#5b2f17'; b.fillRect(0, 468, W, 132); b.fillStyle = '#7a4322'; b.fillRect(0, 468, W, 9); b.strokeStyle = 'rgba(0,0,0,.18)'; b.lineWidth = 2; for (let k = 0; k < 4; k++) { b.beginPath(); b.moveTo(0, 496 + k * 27); b.quadraticCurveTo(W / 2, 490 + k * 27, W, 498 + k * 27); b.stroke(); }
          // burners and tawas
          for (const t of tawas) {
            circle(b, t.x, t.y, t.r + 11, '#30383c', INK, 2); b.save(); b.translate(t.x, t.y); b.rotate(tawas.length > 1 ? (t.i ? 0.9 : 2.24) : 0.75); rr(b, t.r - 4, -9, 40, 18, 8, '#2a1a10', INK); b.restore();
            const p = b.createRadialGradient(t.x - t.r * 0.3, t.y - t.r * 0.35, 6, t.x, t.y, t.r); p.addColorStop(0, '#565d61'); p.addColorStop(0.7, '#25292b'); p.addColorStop(1, '#141618'); circle(b, t.x, t.y, t.r, p, '#0b0d0e', 4); circle(b, t.x, t.y, t.R, null, 'rgba(255,241,207,.1)', 1.5);
          }
        })();
        const front = layer(W, 90, Math.min(window.devicePixelRatio || 1, 2));
        (() => {
          const b = front.g; // counter ledge, 104 to 176
          rr(b, -4, 2, W + 8, 72, 2, '#c98a4a', INK); b.fillStyle = '#e0a661'; b.fillRect(0, 3, W, 7); b.fillStyle = 'rgba(90,45,15,.35)'; b.fillRect(0, 66, W, 8);
          for (let i = 0; i < 12; i++) { b.fillStyle = i % 2 ? HALDI : RANI; b.beginPath(); b.moveTo(i * 30, 66); b.lineTo(i * 30 + 30, 66); b.lineTo(i * 30 + 15, 77); b.fill(); }
        })();
        function drawAwning(prog) {
          for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? CREAM : RANI; g.beginPath(); g.rect(i * 30, 0, 30, 22); g.arc(i * 30 + 15, 22, 15, 0, Math.PI); g.fill(); }
          rr(g, 60, 3, W - 120, 20, 7, INK); const label = state === 'closing' ? 'Last orders' : mode === 'day' ? 'Day ' + (lv + 1) + ' \u00b7 ' + place : mode === 'daily' ? place : 'Night level ' + (stageNo + 1);
          text(g, label, W / 2, 14, 13, CREAM, 'center', 800); rr(g, 0, 0, W, 4, 0, 'rgba(6,34,42,.6)'); g.fillStyle = state === 'closing' ? RANI : HALDI; g.fillRect(0, 0, W * KV.clamp(prog, 0, 1), 4);
        }

        // ---------- moving parts ----------
        function drawCustomer(c) {
          const f = c.t / c.total, hop = c.hop > 0 ? Math.sin(c.hop * Math.PI) * 9 : 0, eat = c.state === 'eat', jig = !eat && !calm && f < C.patience.lowAt && !c.gentle ? Math.sin(clock * 38) * 1.6 : c.impatient && !eat ? Math.abs(Math.sin(clock * 7)) * 3 : 0;
          drawPerson(g, custX(c) + (f < C.patience.lowAt ? jig : 0), 66 - hop - (c.impatient ? jig : 0) + Math.sin(clock * 2 + c.phase) * 1.2, { ...c.draw, mood: eat ? c.mood : f, eat: eat && c.out > 0.15 ? c.out : 0 });
          if (eat && c.roll) drawRoll(g, custX(c) + 4, 86, -0.5, 0.36, c.roll.col, c.roll.tops);
        }
        function drawOrder(c) {
          const x = custX(c), y = C.flick.plateY, f = KV.clamp(c.t / c.total, 0, 1), aim = kb.aim && kb.aim.c === c;
          if (owned('board')) circle(g, x, y, 40, 'rgba(255,214,60,.35)');
          circle(g, x, y, 35, c.critic || c.rare ? '#ffd9e8' : '#2c5e3a', INK, 2); g.drawImage(orderPic(c.dish), x - 31, y - 31, 62, 62);
          g.lineCap = 'round'; circle(g, x, y, 35, null, 'rgba(6,34,42,.55)', 6); g.beginPath(); g.arc(x, y, 35, -Math.PI / 2, -Math.PI / 2 + TAU * f); g.strokeStyle = f > 0.55 ? '#5fe08f' : f > C.patience.lowAt ? HALDI : '#ff4b2e'; g.lineWidth = 5; g.stroke();
          if (c.mult > 1) { rr(g, x + 14, y - 44, 28, 19, 8, RANI, CREAM); text(g, 'x' + c.mult, x + 28, y - 34, 14, CREAM, 'center', 800); }
          if (aim) circle(g, x, y, 42 + Math.sin(clock * 10) * 2, null, CREAM, 3);
        }
        function drawTawa(t) {
          const d = t.d, hot = flareOn > 0, n = 18;
          // flames under the rim
          for (let i = 0; i < n; i++) { const a = i / n * TAU, l = (hot ? 17 : 5) + Math.sin(clock * 17 + i * 2.1) * (hot ? 7 : 2); g.save(); g.translate(t.x, t.y); g.rotate(a); g.beginPath(); g.moveTo(t.r + 3, -6); g.quadraticCurveTo(t.r + 5 + l, -3, t.r + 6 + l, 0); g.quadraticCurveTo(t.r + 5 + l, 3, t.r + 3, 6); g.fillStyle = hot ? (i % 2 ? '#ff5a1e' : '#ffb21e') : (i % 2 ? '#4aa3ff' : '#ff9a2e'); g.fill(); g.restore(); }
          if (!d) return;
          if (d.state === 'spread' || d.state === 'cook' || d.state === 'folding') {
            paintDosa(d); const sq = 1 + Math.sin(d.squash * Math.PI) * 0.05, r = t.r;
            g.save(); g.translate(t.x, t.y); g.scale(sq, sq);
            const p = d.state === 'folding' ? 1 : d.fold;
            if (p > 0.01) {
              const x0 = -t.R + p * t.R, box = r * 1.05;
              g.save(); g.rotate(d.dir); g.beginPath(); g.rect(x0, -box, box * 2.1, box * 2); g.clip(); g.rotate(-d.dir); g.drawImage(d.L.c, -r, -r, r * 2, r * 2); g.restore();
              g.save(); g.rotate(d.dir); g.beginPath(); g.rect(x0, -box, box * 2, box * 2); g.clip(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 8; g.translate(2 * x0, 0); g.scale(-1, 1); g.beginPath(); g.rect(-box, -box, box + x0, box * 2); g.clip(); g.rotate(-d.dir); g.drawImage(d.B.c, -r, -r, r * 2, r * 2); g.restore();
            } else g.drawImage(d.L.c, -r, -r, r * 2, r * 2);
            g.restore();
          }
          if (d.state !== 'spread' && d.state !== 'fly') {
            // Rim gauge: how cooked the dosa is, in the same colours as the dosa.
            const f = KV.clamp(d.cook / charAt, 0, 1), a0 = -Math.PI / 2, ph = d.phase; g.lineCap = 'butt';
            g.lineWidth = 6; for (const [u, v, col] of [[0, K.goldAt / charAt, '#e8dcb4'], [K.goldAt / charAt, burnAt / charAt, HALDI], [burnAt / charAt, 1, '#c2321c']]) { g.globalAlpha = 0.3; g.strokeStyle = col; g.beginPath(); g.arc(t.x, t.y, t.r + 2, a0 + TAU * u, a0 + TAU * v); g.stroke(); g.globalAlpha = 1; if (f > u) { g.beginPath(); g.arc(t.x, t.y, t.r + 2, a0 + TAU * u, a0 + TAU * Math.min(f, v)); g.stroke(); } }
            if (ph === 'gold' && !calm) circle(g, t.x, t.y, t.r + 8 + Math.sin(clock * 8) * 2, null, 'rgba(255,214,60,.7)', 3);
          }
        }
        function drawFolded(d) { drawRoll(g, d.x, d.y, d.state === 'fly' ? d.air * d.spin : d.held ? KV.clamp((d.hx - d.gx0 || 0) / 200, -0.3, 0.3) : 0, (d.tw.R / 94) * (d.state === 'fly' ? Math.max(0.42, 1 - d.air * 1.3) : 1 + Math.sin(d.squash * Math.PI) * 0.12), colorOf(d), topsOn(d)); }
        function drawBowl(b) {
          const r = bowlR * (1 + Math.sin(b.bump * Math.PI) * 0.12), x = b.x, y = b.y, want = !act && !kb.held && b.id !== 'pot' && waiting().some(c => c.dish.s.includes(b.id));
          circle(g, x, y + 4, r, 'rgba(0,0,0,.3)'); circle(g, x, y, r, '#d7dde0', INK, 2.5); circle(g, x, y, r - 5, b.id === 'pot' ? '#f3e3b3' : ING[b.id][1], 'rgba(6,34,42,.35)', 1.5);
          g.save(); g.beginPath(); g.arc(x, y, r - 5, 0, TAU); g.clip();
          if (b.id === 'pot') { circle(g, x - 5, y - 4, 4, 'rgba(255,255,255,.8)'); circle(g, x + 8, y + 7, 3, 'rgba(255,255,255,.8)'); }
          else if (b.id === 'butter') { rr(g, x - 12, y - 9, 24, 18, 3, '#fff3a0', '#c9a100'); rr(g, x - 12, y - 9, 24, 5, 3, '#fffbe0'); }
          else if (b.id === 'masala') drawBit(g, 'masala', x, y, 0, r / 28);
          else for (let i = 0; i < (b.id === 'podi' ? 26 : 9); i++) drawBit(g, b.id, x + Math.cos(i * 2.4) * Math.sqrt(i) * (b.id === 'podi' ? 4.5 : 7), y + Math.sin(i * 2.4) * Math.sqrt(i) * (b.id === 'podi' ? 4.5 : 7), i, 0.9);
          g.restore();
          if (b.id === 'pot' && !(act && act.kind.startsWith('ladle'))) drawLadle(x + 5, y - 4, 0.8);
          text(g, b.id === 'pot' ? 'Batter' : ING[b.id][0], x, y + r + 13, W / bowls.length < 66 ? 12 : 14, CREAM, 'center', 800);
          if (want) circle(g, x, y - r - 7, 3.5, HALDI, INK, 1.5);
        }
        function drawLadle(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(0.7); rr(g, 8, -4, 62, 8, 4, '#b9c3c8', INK); circle(g, 0, 0, 15, '#dfe6e9', INK, 2.5); circle(g, 0, 0, 10, '#f3e3b3'); g.restore(); }
        function drawHeld(id, x, y) {
          const wob = Math.sin(clock * 22) * 2;
          if (id === 'butter') { rr(g, x - 13, y - 10, 26, 20, 3, '#fff3a0', '#a88600'); rr(g, x - 13, y - 10, 26, 6, 3, '#fffbe0'); }
          else if (id === 'podi') { g.save(); g.translate(x + wob, y - 14); g.rotate(Math.PI + 0.2); rr(g, -11, -16, 22, 30, 5, '#d7dde0', INK); rr(g, -11, -16, 22, 9, 4, RANI, INK); g.restore(); }
          else if (id === 'masala') drawBit(g, id, x, y, 0, 1.05);
          else for (let i = 0; i < 7; i++) drawBit(g, id, x + Math.cos(i * 2.4) * Math.sqrt(i) * 6, y + Math.sin(i * 2.4) * Math.sqrt(i) * 6, i * 1.3, 1);
        }
        function drawPappu() {
          if (pappu <= 0.01 && pappuHit <= 0) return; const s = pappuSide, x = s > 0 ? W + 40 - pappu * 66 : -40 + pappu * 66, y = 66 - (pappuHit > 0 ? Math.sin(pappuHit * Math.PI) * 12 : 0);
          drawPerson(g, x, y, { shirt: RANI, hair: '#1d1410', look: 'short mush', mood: pappuHit > 0 ? 0.1 : 1 });
          rr(g, x - 25, 87, 50, 15, 4, HALDI, INK); text(g, 'PAPPU', x, 95, 12, INK, 'center', 800);
          if (pull) { const cx = custX(pull.c); g.strokeStyle = '#5a3414'; g.lineWidth = 7; g.beginPath(); g.moveTo(x - s * 22, 82); g.lineTo(cx, 92); g.stroke(); g.strokeStyle = '#e2b36a'; g.lineWidth = 4; g.setLineDash([7, 4]); g.lineDashOffset = -clock * 30 * s; g.stroke(); g.setLineDash([]); g.beginPath(); g.ellipse(cx, 93, 27, 6, 0, 0, TAU); g.stroke(); }
        }
        let pappuSide = 1, wrapKey = '', wrapped = [];
        function drawLine() {
          const h = tut && tut.tip ? TIPS[tut.tip][kb.on || (fineMouse && !touch) ? 1 : 0] : '', s = h || line; if (!s) return;
          if (s !== wrapKey) { wrapKey = s; g.font = '700 14px "Baloo 2", system-ui, sans-serif'; wrapped = ['']; for (const w of s.split(' ')) { const n = wrapped.length - 1; if (wrapped[n] && g.measureText(wrapped[n] + ' ' + w).width > W - 34) { if (wrapped.length === 2) { wrapped[1] += ' \u2026'; break; } wrapped.push(w); } else wrapped[n] += (wrapped[n] ? ' ' : '') + w; } }
          const two = wrapped.length > 1; rr(g, 8, 424, W - 16, 40, 9, 'rgba(6,34,42,.88)', h ? HALDI : lineTone === 'good' ? LEAF : lineTone === 'bad' ? RANI : 'rgba(255,241,207,.25)');
          wrapped.forEach((l, i) => text(g, l, W / 2, two ? 436 + i * 16 : 445, two ? 14 : h ? 16 : 14, h ? HALDI : CREAM, 'center', h ? 800 : 700));
        }

        let tut = null;
        function draw() {
          g.save(); if (shake > 0.2) g.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
          g.drawImage(bg.c, 0, 0, W, H);
          if (P.burst) { rr(g, 336, 40, 18, 44, 5, INK); circle(g, 345, 51, 6, green > 0 ? '#4a1a12' : '#ff4b2e'); circle(g, 345, 72, 6, green > 0 ? '#4dff8c' : '#123a22'); }
          for (const c of leaving) drawCustomer(c); for (const s of slots) if (s.c) drawCustomer(s.c);
          drawPappu();
          g.drawImage(front.c, 0, 102, W, 90);
          for (const s of slots) if (s.c) drawOrder(s.c); else { circle(g, s.x, C.flick.plateY, 30, 'rgba(90,45,15,.18)'); }
          if (dog) { const x = dog.x; g.save(); g.translate(x, 178); g.scale(dog.dir, 1); g.lineWidth = 2; rr(g, -18, -9, 30, 14, 7, '#c98a4a', INK); circle(g, 17, -10, 8, '#c98a4a', INK, 2); circle(g, 20, -11, 1.6, INK); g.strokeStyle = INK; const l = Math.sin(clock * 24) * 4; g.beginPath(); g.moveTo(-12, 5); g.lineTo(-12 - l, 13); g.moveTo(6, 5); g.lineTo(6 + l, 13); g.moveTo(-18, -5); g.lineTo(-25, -13 + l); g.stroke(); if (dog.t > 0) rr(g, 20, -8, 14, 6, 3, '#e7a648', INK); g.restore(); }
          for (const t of tawas) drawTawa(t);
          // gas knob
          const k = KNOB, on = flareOn > 0; circle(g, k.x, k.y, on ? 18 + Math.sin(clock * 20) * 2 : 12, on ? '#ff3b1e' : '#3b4549', on ? CREAM : INK, on ? 3 : 2); g.save(); g.translate(k.x, k.y); g.rotate(on ? clock * 9 : 0.3); rr(g, -2.5, on ? -15 : -9, 5, on ? 15 : 9, 2, CREAM); g.restore();
          drawLine();
          bowls.forEach(drawBowl);
          for (const l of loose) { g.globalAlpha = 1 - l.t; drawBit(g, l.id, l.x, l.y, l.t * 3, 1); g.globalAlpha = 1; }
          for (const t of tawas) if (t.d && t.d.state === 'folded') drawFolded(t.d);
          for (const p of puffs) { g.globalAlpha = KV.clamp(p.life * 1.5, 0, 0.93); const s = g.createRadialGradient(p.x, p.y, 4, p.x, p.y, p.r); s.addColorStop(0, '#d9d4cf'); s.addColorStop(0.75, '#a9a39e'); s.addColorStop(1, 'rgba(150,145,140,0)'); circle(g, p.x, p.y, p.r, s); } g.globalAlpha = 1;
          for (const d of flying) drawFolded(d);
          if (P.wind) for (let i = 0; i < 11; i++) { const x = ((i * 71 + windT * 0.5 * (0.7 + seedAt(i, 1) * 0.6)) % (W + 40) + W + 40) % (W + 40) - 20, y = 60 + seedAt(i, 2) * 340 + Math.sin(clock * 3 + i) * 9; g.save(); g.translate(x, y); g.rotate(clock * 2 + i); g.fillStyle = i % 2 ? '#ff7aa8' : '#fff1cf'; g.beginPath(); g.ellipse(0, 0, 6, 3, 0, 0, TAU); g.fill(); g.restore(); }
          for (const b of bits) { g.globalAlpha = Math.min(1, b.t * 3); circle(g, b.x, b.y, b.r, b.col); } g.globalAlpha = 1;
          if (kb.aim) { const d = kb.aim.d, x = custX(kb.aim.c); g.strokeStyle = CREAM; g.lineWidth = 4; g.setLineDash([3, 10]); g.lineCap = 'round'; g.beginPath(); g.moveTo(d.x, d.y); g.lineTo(x, 180); g.stroke(); g.setLineDash([]); }
          if (flash > 0) { const a = (calm ? 0.4 : 0.92) * Math.min(1, flash / C.critic.flashSecs * 1.4); for (const t of tawas) { const s = g.createRadialGradient(t.x, t.y, 10, t.x, t.y, t.r + 40); s.addColorStop(0, 'rgba(255,255,245,' + a + ')'); s.addColorStop(0.75, 'rgba(255,255,245,' + a * 0.9 + ')'); s.addColorStop(1, 'rgba(255,255,245,0)'); circle(g, t.x, t.y, t.r + 40, s); } }
          if (act && last) { if (act.kind === 'ladle' || act.kind === 'ladlewait') drawLadle(last.x, last.y, 1); else if (act.kind === 'carry') drawHeld(act.id, last.x, last.y - 8); }
          if (kb.on) { if (act && act.kind === 'ladle') drawLadle(kb.x, kb.y, 1); else { if (kb.held) drawHeld(kb.held, kb.x, kb.y - 8); if (!kb.aim) drawHand(kb.x, kb.y, 1); } }
          drawAwning(state === 'closing' ? closeT / C.closing.maxSeconds : mode === 'endless' ? 1 - T / C.endless.stepSecs % 1 : 1 - T / P.secs);
          if (tut && !act && !(kb.on && kb.held)) drawGhost(tut);
          for (const f of floats) { const s = Math.min(1, f.t * 8); g.globalAlpha = Math.min(1, (C.fx.floatSecs - f.t) * 3); g.font = '800 ' + f.size * (0.6 + 0.4 * s) + 'px "Baloo 2", system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 5; g.lineJoin = 'round'; g.strokeStyle = INK; const w = g.measureText(f.s).width / 2 + 6, x = KV.clamp(f.x, w, W - w), y = f.y - ease(Math.min(1, f.t)) * 26; g.strokeText(f.s, x, y); g.fillStyle = f.col; g.fillText(f.s, x, y); } g.globalAlpha = 1;
          g.restore();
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
          const stats = [['Dosas served', served], ['Golden', golden], ['Kaccha / jale', pale + ' / ' + (burnt + charred)], ['Walked away', walked + stolen], ['Fed to the dog', dropped], ['Best streak', bestStreak], ['Bachat', '+' + KV.inr(gain) + ' (now ' + KV.inr(S.bachat) + ')']];
          for (const id of fresh) stats.push(['New badge', BADGES[id][0]]);
          api.end({ score: money, display: KV.inr(money), title, blurb, stars, sub, nextLabel, note: note + ' ' + unlockLine(), stats });
        }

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

        function stepDosas(dt) {
          const heat = P.heat * (flareOn > 0 ? P.flare[3] : 1);
          for (const t of tawas) {
            const d = t.d; if (!d) continue;
            if (d.squash > 0) d.squash = Math.max(0, d.squash - dt * 5);
            const rate = d.state === 'spread' ? SP.cookWhileSpreading : d.state === 'folded' ? K.folded : 1, was = d.phase;
            d.cook += dt * heat * rate; if (d.state === 'spread') d.cook = Math.min(d.cook, K.goldAt * 0.6);
            // Where nothing burns (day 1) the dosa waits at golden while you learn.
            if (!P.burn) d.cook = Math.min(d.cook, (K.goldAt + burnAt) / 2);
            d.phase = phaseOf(d);
            if (d.phase !== was) {
              if (d.phase === 'gold') { KV.sfx('tick'); d.squash = 0.6; }
              else if (d.phase === 'burnt') { KV.sfx('bad'); float('Jal raha hai!', t.x, t.y - 30, '#ff8a75', 18); }
              else if (d.phase === 'char') { charred++; streak = 0; d.fold = 0; if (act && act.d === d) act = null; say(pick(CHARRED), 'bad'); float('Koyla!', t.x, t.y - 20, '#ff8a75', 24); burstBits(t.x, t.y, '#333', 18, 120); KV.sfx('bad'); jolt(C.fx.shake); if (charred >= C.achievements.koyla) badge('koyla'); }
            }
            if (d.phase !== 'pale' && Math.random() < dt * (d.phase === 'gold' ? 3 : 14) && bits.length < C.fx.maxBits) bits.push({ x: t.x + (Math.random() - 0.5) * t.r, y: t.y + (Math.random() - 0.5) * t.r, vx: 0, vy: -40, r: 3 + Math.random() * 4, col: d.phase === 'gold' ? 'rgba(255,255,255,.3)' : 'rgba(60,60,60,.5)', t: 0.8, up: true });
            if (owned('chhotu') && d.state === 'cook' && d.phase === 'gold' && !d.auto && !(act && act.d === d)) { const have = topsOn(d).join(); if (waiting().some(c => P.bowls.filter(i => c.dish.s.includes(i)).join() === have)) { d.auto = true; d.dir = 0; } }
            if (d.auto && d.state === 'cook') { d.fold += dt / C.fold.time; if (d.fold >= 1) { d.auto = false; foldDone(d); } }
            else if (d.back) { d.fold -= dt * 6; if (d.fold <= 0) { d.fold = 0; d.back = false; } if (act && act.d === d) d.back = false; }
            if (d.state === 'folding' && (d.ft += dt) > 0.1) { d.state = 'folded'; d.squash = 1; d.x = t.x; d.y = t.y; }
            if (d.state === 'folded') { const tx = d.held ? d.hx || t.x : t.x, ty = d.held ? d.hy || t.y : t.y, f = Math.min(1, dt * (d.held ? 30 : 12)); if (!d.held) d.hx = d.hy = 0; d.gx0 = t.x; d.x += (tx - d.x) * f; d.y += (ty - d.y) * f; }
          }
          for (let i = flying.length - 1; i >= 0; i--) {
            const d = flying[i], oy = d.y; d.air += dt; const f = Math.exp(-C.flick.drag * dt); d.vx = d.vx * f + wind * dt * 2.2; d.vy *= f; d.x += d.vx * dt; d.y += d.vy * dt;
            if (pull && d.y < 158 && d.y > 30 && Math.abs(d.x - (pull.side > 0 ? 336 : 24)) < 20) { flying.splice(i, 1); hitPappu(); continue; }
            if (d.vy < 0 && d.y <= C.flick.plateY + 16 && oy > 60) { let best = null; for (const c of waiting()) { const e = Math.abs(custX(c) - d.x); if (e < catchX && (!best || e < best[0])) best = [e, c]; } if (best) { flying.splice(i, 1); serve(d, best[1]); continue; } }
            if (d.y < 70 || d.y > H + 30 || d.x < -40 || d.x > W + 40) { flying.splice(i, 1); bin(d, d.x, KV.clamp(d.y, 90, 440)); }
          }
        }
        function stepCrowd(dt) {
          for (const s of slots) {
            const c = s.c; if (!c) continue;
            c.x += (s.x - c.x) * Math.min(1, dt * 7); if (c.hop > 0) c.hop = Math.max(0, c.hop - dt * 3);
            c.off = pull && pull.c === c ? pull.side * pull.p * C.rival.dist : P.sway ? Math.sin(clock * 0.95 + s.i) * P.sway : 0;
            if (Math.abs(s.x - c.x) < 6) c.state = 'wait';
            if (!c.gentle && c.state === 'wait') { const was = c.t / c.total; c.t -= dt; if (was >= C.patience.lowAt && c.t / c.total < C.patience.lowAt) KV.sfx('tick'); }
            if ((c.t <= 0 && !flying.length) || (state === 'closing' && closeT <= 0)) walkOff(c);
          }
          for (let i = leaving.length - 1; i >= 0; i--) { const c = leaving[i]; c.out += dt; if (c.hop > 0) c.hop = Math.max(0, c.hop - dt * 3); if (c.state === 'eat') { c.hop = c.hop || (c.mood > 0.6 && c.out < 0.7 ? 1 : 0); if (c.out > 0.7) c.x += (c.slot.i === 0 ? -1 : 1) * 330 * dt; } else c.x += (c.state === 'stolen' ? pappuSide : c.slot.i === 0 ? -1 : 1) * 260 * dt; if (c.x < -60 || c.x > W + 60) leaving.splice(i, 1); }
        }
        function stepTwists(dt) {
          // Pappu's rope
          if (pull) {
            pull.p += dt / P.pull[4];
            if (pull.p >= 1) { const c = pull.c; stolen++; streak = 0; say(c.name + ' walked over to ' + RIVAL + '. Dhokha!', 'bad'); float('Dhokha!', custX(c), 100, '#ff8a75', 22); KV.sfx('bad'); jolt(C.fx.shake); remove(c, 'stolen'); lose(); }
          } else if (P.pull && state === 'play' && (pullT -= dt) <= 0) {
            const l = slots.filter(s => s.c && !s.c.gentle && s.c.state === 'wait').map(s => s.c);
            if (l.length >= C.rival.minQueue || (l.length && waiting().length === l.length && mode === 'endless')) { const side = rnd() < 0.5 ? -1 : 1, c = l.reduce((a, b) => (b.slot.x - a.slot.x) * side < 0 ? b : a); pull = { c, side, p: 0, got: 0 }; pappuSide = side; say('Pappu: ' + q(pick(RIVAL_CALLS)), 'bad'); KV.sfx('bad'); }
            else pullT = C.rival.retry;
          }
          pappu += ((pull ? 1 : smokeAnim > 0 ? 0.9 : 0) - pappu) * Math.min(1, dt * 9); if (pappuHit > 0) pappuHit = Math.max(0, pappuHit - dt * 1.6); if (smokeAnim > 0) smokeAnim -= dt;
          // smoke over the tawa
          if (P.smoke && state === 'play' && (smokeT -= dt) <= 0) {
            smokeT = rand(P.smoke[0], P.smoke[1]); smokeAnim = 1.1; if (!pull) pappuSide = rnd() < 0.5 ? -1 : 1; const t = pick(tawas), n = C.smoke.puffs;
            for (let i = 0; i < n; i++) { const a = i / n * TAU, r = i ? t.r * 0.55 : 0; puffs.push({ x: pappuSide > 0 ? W : 0, y: 120, tx: t.x + Math.cos(a) * r, ty: t.y + Math.sin(a) * r, r: C.smoke.r * (0.9 + rnd() * 0.3), life: 1 }); }
            say('Pappu ne dhuaan chhod diya! Haath se hatao.', 'bad'); KV.sfx('bad');
          }
          for (let i = puffs.length - 1; i >= 0; i--) { const p = puffs[i]; p.x += (p.tx - p.x) * dt * 3.2; p.y += (p.ty - p.y) * dt * 3.2; p.life -= dt / C.smoke.life * (owned('bhopu') ? C.upgrades.bhopuSmoke : 1); if (p.life <= 0) { puffs.splice(i, 1); if (!puffs.length) tipsShown.smoke = (tipsShown.smoke || 0) + 1; } }
          // gas
          if (flareOn > 0) { flareOn -= dt; if (flareOn <= 0) flareT = rand(P.flare[0], P.flare[1]); }
          else if (P.flare && state === 'play' && (flareT -= dt) <= 0) { flareOn = P.flare[2]; say('Gas tez ho gayi! Knob band karo!', 'bad'); KV.sfx('bad'); jolt(5); }
          // critic's camera
          const cr = waiting().find(c => c.critic); if (flash > 0) flash -= dt;
          if (cr && (flashT -= dt) <= 0) { flashT = C.critic.flashEvery; flash = C.critic.flashSecs; cr.hop = 1; float('Click!', custX(cr), 60, CREAM, 17); KV.sfx('tick'); }
          wind = P.wind ? P.wind * (Math.sin(clock * 0.55) * 0.75 + Math.sin(clock * 1.35 + 1) * 0.25) : 0; windT += wind * dt * 1.6;
        }

        // The shutter comes down but nobody already in the queue is dropped: cook for them or watch them leave.
        function lastOrders() { state = 'closing'; closeT = C.closing.maxSeconds; endPull(); pullT = Infinity; flareOn = 0; say('Shutter aadha neeche. No new customers: finish the queue!', 'good'); KV.sfx('good'); }

        function step(dt) {
          clock += dt; idle += dt; if (green > 0) green -= dt;
          for (let i = floats.length - 1; i >= 0; i--) if ((floats[i].t += dt) > C.fx.floatSecs) floats.splice(i, 1);
          for (let i = bits.length - 1; i >= 0; i--) { const b = bits[i]; b.x += b.vx * dt; b.y += b.vy * dt; if (!b.up) b.vy += 420 * dt; if ((b.t -= dt) <= 0) bits.splice(i, 1); }
          for (let i = loose.length - 1; i >= 0; i--) if ((loose[i].t += dt * 1.6) >= 1) loose.splice(i, 1);
          for (const b of bowls) if (b.bump > 0) b.bump = Math.max(0, b.bump - dt * 5);
          if (dog) { dog.t += dt; dog.x += dog.dir * 260 * dt; if (dog.x < -60 || dog.x > W + 60) dog = null; }
          shake *= Math.exp(-dt * 9);
          if (endT > 0) { if ((endT -= dt) <= 0) finish(); return; }
          stepKeys(dt); stepDosas(dt);
          if (state === 'closing') {
            closeT -= dt; stepCrowd(dt); stepTwists(dt); if (!waiting().length && !flying.length && !endT) endT = C.closing.endPause; tut = tutor(); return;
          }
          if (!(teach && served < 2)) T += dt; // the clock waits while day 1 teaches the first two dosas
          if (mode === 'endless') {
            const st = Math.floor(T / C.endless.stepSecs);
            if (st !== stageNo) { stageNo = st; P = endlessPlan(st); applyPlan(); say('Raat gehri ho rahi hai. Level ' + (st + 1) + ': faster, fussier crowd.', 'good'); KV.sfx('good'); }
            if (T >= criticAt) { criticAt += C.endless.criticEvery; criticDue++; }
          } else {
            const sec = Math.ceil(P.secs - T); if (sec !== lastSec) { lastSec = sec; if (sec > 0 && sec <= C.fx.lastSeconds) KV.sfx('tick'); }
            while (critics.length && T >= critics[0]) { critics.shift(); criticDue++; }
          }
          stepCrowd(dt); if (endT > 0) return;
          stepTwists(dt); if (endT > 0) return;
          const free = slots.filter(s => !s.c), n = waiting().length;
          if (P.burst && (burstT -= dt) <= 0) { burstT = P.burst; if (free.length) { free.forEach(spawn); green = 2; spawnT = P.every; say('Signal chhoota! Poori bheed ek saath aa gayi.', 'bad'); KV.sfx('tick'); } }
          else if (free.length && !(teach && serial <= C.teach.orders - 1 && n)) { if (!n) spawnT = Math.min(spawnT, C.spawn.whenEmpty); if ((spawnT -= dt) <= 0) { spawn(mode === 'day' && lv === 0 && !serial ? slots[1] : pick(free)); spawnT = P.every; } }
          tut = tutor();
          if (T >= P.secs) { if (waiting().length) lastOrders(); else finish(); }
        }
        let smokeAnim = 0;
        /*HOOK*/
        const loop = KV.loop(dt => { if (ended) return; step(dt); if (ended) return; draw(); hud(); });
        say(teach ? 'Tawa garam hai. Pehla customer aa raha hai.' : mode === 'endless' ? 'Raat ki shift shuru. Lose ' + C.endless.lives + ' customers and it is over.' : place + '. Tawa garam hai, queue aa rahi hai.');
        applyPlan(); hud();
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
