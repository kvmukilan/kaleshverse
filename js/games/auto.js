(function () {
  const KV = window.KV, D = KV.draw;

  // ---------- copy ----------
  // Ten shifts across real routes. `twist` is the one new thing; `go` is the banner shown as the shift starts.
  const LEVELS = [
    { city: 'Bengaluru', route: 'Indiranagar to Koramangala', twist: 'Your first evening shift. Potholes and cows only.', go: 'Chalo! Pehli shift.',
      places: ['Indiranagar', 'Koramangala', 'Sony Signal', 'Domlur', 'Ejipura', 'HSR Layout', 'BTM Layout', 'Jayanagar 4th Block'] },
    { city: 'Bengaluru', route: 'Silk Board junction', twist: 'New: buses that never give side, and metro barricades.', go: 'Silk Board. Bhagwan bharose.',
      places: ['Silk Board', 'Marathahalli', 'Bellandur', 'KR Puram', 'Tin Factory', 'Electronic City', 'Majestic', 'Hebbal'] },
    { city: 'Chennai', route: 'T. Nagar to Mylapore', twist: 'New: police checking. A challan costs \u20b950. And everyone here knows the exact fare.', go: 'Meter podunga, anna.',
      places: ['T. Nagar', 'Mylapore', 'Adyar', 'Guindy', 'Anna Nagar', 'Egmore', 'Velachery', 'Besant Nagar'] },
    { city: 'Mumbai', route: 'Bandra to Andheri, July', twist: 'New: monsoon. Steering slides, puddles hide craters, and wet passengers pay 25% more.', go: 'Baarish shuru. Sambhal ke.',
      places: ['Bandra Station', 'Andheri East', 'Juhu', 'Kurla', 'Powai', 'Goregaon', 'Santacruz', 'Ghatkopar'] },
    { city: 'Pune', route: 'FC Road to Koregaon Park', twist: 'New: scooties. They blink once, then change lane anyway.', go: 'Scooty se door raho.',
      places: ['FC Road', 'Koregaon Park', 'Swargate', 'Kothrud', 'Hinjewadi', 'Viman Nagar', 'Shivajinagar', 'Deccan'] },
    { city: 'Hyderabad', route: 'Charminar to Hitech City, night', twist: 'New: night shift. You only see what the headlight shows.', go: 'Raat ki shift. Light kam hai.',
      places: ['Charminar', 'Hitech City', 'Ameerpet', 'Banjara Hills', 'Secunderabad', 'Gachibowli', 'Tank Bund', 'Kukatpally'] },
    { city: 'Delhi', route: 'Chandni Chowk to Connaught Place, January', twist: 'New: winter fog, and e-rickshaws that only move for a horn.', go: 'Kohra hai. Horn pe bharosa.',
      places: ['Chandni Chowk', 'Connaught Place', 'Lajpat Nagar', 'Karol Bagh', 'Saket', 'Hauz Khas', 'Sarojini Nagar', 'ITO'] },
    { city: 'Jaipur', route: 'MI Road, wedding season', twist: 'New: a baraat blocks two lanes and no horn will move it. Wedding guests pay well.', go: 'Shaadi season. Baraat aage hai.',
      places: ['MI Road', 'Hawa Mahal', 'Bapu Bazaar', 'C-Scheme', 'Malviya Nagar', 'Raja Park', 'Sindhi Camp', 'Johari Bazaar'] },
    { city: 'Kolkata', route: 'Park Street to Howrah Bridge', twist: 'New: trams own the middle lane, and they are very long.', go: 'Tram ko rasta do, dada.',
      places: ['Park Street', 'Howrah Bridge', 'Gariahat', 'Salt Lake', 'Esplanade', 'Shyambazar', 'Ballygunge', 'New Market'] },
    { city: 'Bengaluru', route: 'Silk Board, Friday 6 PM, raining', twist: 'Everything at once. This is the final exam.', go: 'Friday. Baarish. Silk Board.',
      places: ['Silk Board', 'Majestic', 'Marathahalli', 'KR Puram', 'Hebbal', 'Tin Factory', 'Malleshwaram', 'Whitefield'] }
  ];
  const UPS = [
    { id: 'tyres', name: 'New Tyres', does: 'Faster lane changes. No sliding in rain.' },
    { id: 'horn', name: 'Pressure Horn', does: 'Honk twice as often. Scooties move too.' },
    { id: 'lamp', name: 'Fog Lamp', does: 'See much further at night and in fog.' },
    { id: 'bumper', name: 'Steel Bumper', does: 'One extra hit before the auto gives up.' },
    { id: 'stereo', name: 'Stereo and Seat Cover', does: 'Happy passengers. Every tip is doubled.' },
    { id: 'meter', name: 'Digital Meter', does: 'Nobody argues with digital. Fares up 15%.' },
    { id: 'nimbu', name: 'Nimbu-Mirchi', does: 'Ignores your first crash of every shift.' }
  ];
  const ACH = [
    { id: 'zero', name: 'Zero Scratch', how: 'Finish a shift without a single hit.' },
    { id: 'double', name: 'Night Charge Laga Diya', how: 'Get a double fare accepted.' },
    { id: 'streak', name: 'Paanch Sitara Driver', how: 'Five smooth rides in a row.' },
    { id: 'cows', name: 'Hatt Hatt Champion', how: 'Honk 25 cows off the road.' },
    { id: 'challan', name: 'Challan Collector', how: 'Three challans in one shift.' },
    { id: 'vip', name: 'Pehchana Nahi?', how: 'Drop the passenger in sunglasses at night.' },
    { id: 'three', name: 'Union Ka Favourite', how: 'Three stars on five shifts.' },
    { id: 'bharat', name: 'Bharat Darshan', how: 'Clear all ten shifts.' },
    { id: 'daily', name: 'Roz Ka Driver', how: 'Drive the daily route on three different days.' },
    { id: 'raat', name: 'Raat Ka Raja', how: 'Earn \u20b92,500 in one endless night.' }
  ];
  const PERSONAS = [
    { id: 'late', shirt: '#4a7bd0', tag: 'Has a bus to catch. Will pay extra to save time.',
      asks: ['Bhaiya {p}, jaldi. 9 baje ki sleeper bus hai.', '{p} chalo boss. Bus nikal jayegi.'],
      chat: ['Thoda fast chalao na.', 'Bus wala call kar raha hai: "sir kahan ho?"', 'Maps 40 minute bol raha hai. Aap 20 mein kar doge?', 'Ghar pe bola tha 7 baje nikal gaya. Abhi nikla hoon.'],
      pay: 'UPI kar diya. Check kar lo.' },
    { id: 'aunty', shirt: '#e8327c', tag: 'Knows the exact fare. Bargains hard.',
      asks: ['{p}? Roz jaati hoon, 40 rupaye lagta hai.', '{p} chaloge? Meter se, haan.'],
      chat: ['Dheere! Bag mein ande hain.', 'Tumhara meter tez chal raha hai.', 'Beta, horn kam bajaya karo.', 'Pehle 10 rupaye mein poora sheher ghoom lete the.'],
      pay: '5 rupaye chhutta wapas do.' },
    { id: 'student', shirt: '#35b37a', tag: 'Student budget. Will try "thoda kam karo".',
      asks: ['Bhaiya {p}? Student hoon, thoda kam karo.', '{p} drop kar do. UPI chalega na?'],
      chat: ['Cash nahi hai, scanner hai na?', 'Us auto ko overtake karo!', 'Ek second, reel bana raha hoon.', 'Attendance short hai, kal jaana zaroori hai.'],
      pay: 'Scanner dikhao bhaiya.' },
    { id: 'newbie', shirt: '#f5b700', tag: 'New in the city. Has no idea what it costs.',
      asks: ['Excuse me, {p} jaoge? I am new here.', 'Bhaiya {p}? Map pe paas dikh raha hai.'],
      chat: ['Roz itna traffic hota hai?', 'Map kuch aur rasta dikha raha hai.', 'AC nahi hai? Joking, joking.', 'Yahan sab log itna horn kyun bajate hain?'],
      pay: 'Thank you bhaiya. Five stars.' },
    { id: 'shaadi', shirt: '#a35bd6', tag: 'Wedding guest. The buffet will not wait.',
      asks: ['Jaldi {p}! Shaadi mein khaana khatam ho jayega.', '{p} chalo. Baraat nikal gayi hai.'],
      chat: ['Gift bhool gaye. Chhodo, lifafa de denge.', 'Paneer khatam hua toh aapki zimmedari.', 'Mera kurta crush mat hone dena.', 'DJ ka gaana yahan tak aa raha hai.'],
      pay: 'Shagun samjho, rakh lo.' }
  ];
  const VIP = { id: 'vip', shirt: '#111111', tag: 'Sunglasses at night. Says "no photos" to nobody. Money is no problem.',
    asks: ['{p}. Jaldi. Aur peeche mat dekhna.', '{p} chalo. Koi pooche toh main nahi tha.'],
    chat: ['Aapne mujhe pehchana nahi? Good.', 'Meri gaadi kharab hai. Teeno.', 'Yeh auto wala scene film mein daalunga.', 'Selfie baad mein. Pehle pahunchao.'],
    pay: 'Keep the change. Aur chup rehna.' };
  const LANE_ASK = [
    ['Yahan se left lena!', 'Left side rakho, aage mudna hai.'],
    ['Beech mein chalao, gaddhe kam hain.', 'Middle lane, middle lane!'],
    ['Right lena, right!', 'Right side rakho, U-turn aa raha hai.']
  ];
  const LANE_NAME = ['Left', 'Middle', 'Right'];
  const FAKE_FIX = ['Nahi nahi, {b}! {b}!', 'Sorry, {b}. Map ghoom gaya.', 'Arre woh nahi, {b} wala!'];
  const DROP_OK = ['Bilkul gate pe. Waah.', 'Yahin, yahin. Bas.', 'Ekdum sahi jagah roka.'];
  const DROP_MISS = ['Beech road pe utaar diya?', 'Ab road cross karna padega.', 'Thoda side mein rokte na.'];
  const ASK_OK = ['Haan, bas yahi.', 'Perfect. Aap toh local ho.', 'Sahi pakde.'];
  const ASK_MISS = ['Arre, nikal gaya. Chhodo.', 'Koi nahi, aage se le lena.'];
  const OUCH = ['Arre arre! Dekh ke bhaiya!', 'Meri kamar! Paise kaatunga.', 'Phone gir gaya mera!', 'Licence hai na aapke paas?'];
  const REJECTS = ['\u201cItna? Bhaago Cabs book kar lunga.\u201d', '\u201cLoot hai kya? Rehne do.\u201d', '\u201cPaidal jaunga, health banegi.\u201d', '\u201cMeter kis liye lagaya hai phir?\u201d', '\u201cPeeche wala auto 20 kam bol raha hai.\u201d'];
  const HITS = {
    pothole: ['Gaddha! Suspension gaya.', 'Pothole. Last monsoon ka yaadgaar.'],
    puddle: ['Paani ke neeche gaddha tha.', 'Puddle nahi, swimming pool tha.'],
    bus: ['Bus ne side nahi di.', 'Bus ka road hai, hum guest hain.'],
    tram: ['Tram patri se nahi hatti.', 'Tram 150 saal se yahin hai. Aap naye ho.'],
    cow: ['Gaay hilti nahi. Horn bajao.', 'Cow 1, auto 0.'],
    erick: ['E-rickshaw beech mein khada tha.', 'E-rickshaw ko horn chahiye tha.'],
    scooty: ['Scooty ne indicator diya tha. Ek baar.', 'Scooty wali ne dekha bhi nahi.'],
    baraat: ['Baraat mein ghus gaye. Dulha naraaz.', 'Band wale ka dhol phat gaya.'],
    barricade: ['Work in progress since 2019.', 'Metro ka kaam chal raha hai. Hamesha.']
  };
  const CHALLANS = ['Challan {m}. Receipt nahi milegi.', 'Lane cutting ka fine: {m}.', '\u201cPaper dikhao.\u201d {m} gaye.'];
  const SHOPS = [['#e8327c', 'CHAI'], ['#35b37a', 'XEROX'], ['#f5b700', 'MEDICAL'], ['#4a7bd0', 'TIFFIN'], ['#a35bd6', 'RECHARGE'], ['#d9663a', 'TAILOR']];
  const TITLES = ['Meter Down Maharaja', 'Silk Board Survivor', 'Share Auto Regular', 'Learner Licence'];
  const BLURBS = ['Traffic parts when it hears your horn. The union wants your autograph.', 'You have seen things. Mostly brake lights.', 'Decent shift. Half of it went in CNG and chai.', 'Today the passengers took you for a ride.'];
  const SIZE = { pothole: [34, 24], puddle: [54, 28], bus: [40, 92], tram: [40, 170], cow: [38, 50], erick: [34, 48], scooty: [20, 38], baraat: [150, 40], barricade: [56, 22], cop: [50, 34] };
  const GENTLE = ['pothole', 'puddle', 'cow'];

  // ---------- saved progress ----------
  const KEY = 'g:auto:save', N = LEVELS.length;
  const int = (v, lo, hi) => { v = Math.floor(Number(v)); return isFinite(v) ? KV.clamp(v, lo, hi) : lo; };
  const flags = (m, list) => { const r = {}; if (m && typeof m === 'object') list.forEach(x => { if (m[x.id] === true) r[x.id] = true; }); return r; };
  function load() {
    const v = KV.store.get(KEY, null), o = v && typeof v === 'object' && !Array.isArray(v) ? v : {};
    const row = (a, hi) => LEVELS.map((_, i) => int(Array.isArray(a) ? a[i] : 0, 0, hi));
    const d = o.daily && typeof o.daily === 'object' ? o.daily : {};
    return {
      unlocked: int(o.unlocked, 1, N), stars: row(o.stars, 3), best: row(o.best, 1e7), wallet: int(o.wallet, 0, 1e8), plays: int(o.plays, 0, 1e7),
      ups: flags(o.ups, UPS), ach: flags(o.ach, ACH), endless: int(o.endless, 0, 1e8), cows: int(o.cows, 0, 1e7), days: int(o.days, 0, 1e5), fails: int(o.fails, 0, 99),
      daily: { day: typeof d.day === 'string' ? d.day.slice(0, 10) : '', best: int(d.best, 0, 1e8) }
    };
  }
  const persist = s => KV.store.set(KEY, s);
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const totalStars = s => s.stars.reduce((a, b) => a + b, 0);
  const cleared = s => s.stars.filter(x => x > 0).length;
  const shiftName = i => 'Shift ' + (i + 1) + ', ' + LEVELS[i].city;
  function nextUnlock(s, costs) {
    const left = UPS.filter(u => !s.ups[u.id]).sort((a, b) => costs[a.id] - costs[b.id]);
    if (!left.length) return '';
    const can = left.filter(u => costs[u.id] <= s.wallet);
    return can.length ? 'You can afford ' + can[can.length - 1].name + '. Open the garage.' : KV.inr(costs[left[0].id] - s.wallet) + ' more for ' + left[0].name + '.';
  }
  function seeded(seed) {                                         // mulberry32
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  let pending = null;                                             // what the next create() should open, set when a run ends

  // ---------- one shift on the road ----------
  function runShift(stage, api, C, save, mode, li) {
    const day = today(), daySeed = Number(day.replace(/-/g, ''));
    const rnd = mode === 'daily' ? seeded(daySeed) : Math.random;
    const R = (a, b) => a + rnd() * (b - a), P = arr => arr[Math.floor(rnd() * arr.length)];
    if (mode === 'daily') li = 1 + daySeed % (N - 1);
    const endless = mode === 'endless', campaign = mode === 'level';
    const LV = LEVELS[endless ? 0 : li], T = endless ? C.endless : C.levels[li], ups = save.ups;
    const places = endless ? LEVELS.reduce((a, l) => a.concat(l.places.slice(0, 2)), []) : LV.places;
    const secs = endless ? Infinity : mode === 'daily' ? C.daily.secs : T.secs, goal = campaign ? T.stars : null;
    const W = 360, H = 600, AY = 500, L = C.lanes, HORN = { x: 329, y: 568, r: 26 };
    const maxLives = C.lives + (ups.bumper ? C.boost.lives : 0), tipX = ups.stereo ? C.boost.tips : 1;
    const steerRate = C.speedSteer * (ups.tyres ? C.boost.steer : 1) * (T.rain && !ups.tyres ? C.rainSteer : 1);
    const hornEvery = C.horn.cooldown * (ups.horn ? C.boost.hornCooldown : 1), fareX = (T.fareMult || 1) * (ups.meter ? C.boost.fare : 1);
    const sight = T.dark ? (ups.lamp ? C.vision.darkLamp : C.vision.dark) : T.fog ? (ups.lamp ? C.vision.fogLamp : C.vision.fog) : 0;
    const g = KV.makeCanvas(stage, W, H), ctx = g.ctx, hook = window.__kvProbe;
    const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const touch = window.matchMedia && matchMedia('(pointer: coarse)').matches;
    const first = save.plays === 0;
    let lane = 1, x = L[1], speed = T.speed[0], scroll = 0, nextRow = T.speed[0] * C.spawn.graceSeconds, lives = maxLives, money = 0, extras = 0;
    let clockT = 0, inv = 0, shake = 0, flash = 0, mend = 0, hornCd = 0, hornFx = 0, lastTick = 0, prevOpen = [0, 1, 2];
    let obs = [], pax = null, cue = null, paxT = C.passenger.first, ride = null, neg = null, toast = null, floats = [], walkers = [];
    let rides = 0, refused = 0, streak = 0, bestStreak = 0, hitsTaken = 0, challans = 0, cowsMoved = 0, doubleOK = false, vipDone = false, nimbu = !!ups.nimbu;
    let steered = !first, picked = !first, swipe = null, ended = false, actx = null;
    const bubble = { s: '', t: 0 };
    const rain = T.rain ? Array.from({ length: 34 }, () => ({ x: Math.random() * W, y: Math.random() * H })) : null;

    const k = () => endless ? Math.min(1, clockT / T.rampSeconds) : Math.min(1, clockT / secs);
    const mix = (pair, t) => pair[0] + (pair[1] - pair[0]) * t;
    const inLane = (o, l) => l >= o.lane && l < o.lane + (o.span || 1);
    const live = o => !o.hit && !o.gone;
    const honkable = o => o.type === 'cow' || o.type === 'erick' || (o.type === 'scooty' && ups.horn);
    const say = (s, t) => { bubble.s = s; bubble.t = t || 3; };
    const float = (s, color) => floats.push({ s, color: color || '#f5b700', x, y: AY - 44 - 22 * floats.filter(f => f.t > 0.7).length, t: 1.3 });
    const banner = (s, t) => { toast = { s, t: t || 1.8 }; };
    const km = m => (m / C.metersPerKm).toFixed(1) + ' km';
    const clockText = () => {
      if (endless) return Math.floor(clockT / 60) + ':' + String(Math.floor(clockT % 60)).padStart(2, '0');
      const m = Math.floor(mix(T.clock, Math.min(1, clockT / secs))) % 1440;
      return ((Math.floor(m / 60) + 11) % 12 + 1) + ':' + String(m % 60).padStart(2, '0') + (m >= 720 ? ' PM' : ' AM');
    };
    const earn = (n, extra) => { money += n; if (extra) extras += n; };

    function hornSound() {
      if (KV.muted) return;
      try {
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        if (actx.state === 'suspended') actx.resume();
        [0, 0.16].forEach(at => {
          const t = actx.currentTime + at, gain = actx.createGain();
          gain.gain.setValueAtTime(0.05, t); gain.gain.setValueAtTime(0.05, t + 0.09); gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
          gain.connect(actx.destination);
          [392, 494].forEach(f => { const o = actx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.connect(gain); o.start(t); o.stop(t + 0.15); });
        });
      } catch (e) { /* audio unavailable */ }
    }

    function steerTo(target) {
      if (neg || ended) return;
      const to = KV.clamp(target, 0, 2); if (to === lane) return;
      const near = obs.find(o => live(o) && inLane(o, lane) && AY - o.y - o.h / 2 > 0 && AY - o.y - o.h / 2 < C.cut.px);
      if (near) near.cut = true;
      lane = to; steered = true; KV.sfx('tick');
    }
    function horn() {
      if (neg || ended || hornCd > 0) return;
      hornCd = hornEvery; hornFx = 0.45; hornSound();
      let moved = 0;
      for (const o of obs) if (honkable(o) && live(o) && o.y > -20 && o.y < AY) {
        o.gone = true; o.vx = (o.lane === 0 || (o.lane === 1 && rnd() < 0.5)) ? -1 : 1; moved++;
        if (o.type === 'cow') cowsMoved++;
      }
      if (moved) float('Hatt! Hatt!', '#fff1cf');
      else if (obs.some(o => (o.type === 'bus' || o.type === 'tram') && live(o) && o.lane === lane && o.y > 120 && o.y < AY)) banner(P(['Bus ko horn se farak nahi padta.', 'Usne suna. Usko farak nahi pada.']));
      else if (obs.some(o => o.type === 'baraat' && live(o) && o.y > 60 && o.y < AY)) banner('Baraat ka DJ aapke horn se tez hai.');
      else if (ride) say(ride.who.id === 'aunty' ? 'Kaan phat gaye! Horn kam bajao.' : 'Kis pe horn maar rahe ho?', 2);
    }

    const keys = KV.keys(key => {
      if (neg) { const i = '1234'.indexOf(key); if (key.length === 1 && i >= 0) choose(i); return; }
      if (key === 'arrowleft' || key === 'a') steerTo(lane - 1);
      else if (key === 'arrowright' || key === 'd') steerTo(lane + 1);
      else if (key === ' ' || key === 'h' || key === 'arrowup') horn();
    });
    const onDown = e => {
      const p = g.toLocal(e);
      if (Math.hypot(p.x - HORN.x, p.y - HORN.y) < HORN.r + 12) return horn();
      const from = lane, dir = p.x < W / 2 ? -1 : 1;
      steerTo(lane + dir); swipe = { id: e.pointerId, x: p.x, from, dir };
    };
    const onMove = e => {
      if (!swipe || e.pointerId !== swipe.id) return;
      const dx = g.toLocal(e).x - swipe.x;
      if (Math.abs(dx) < 26) return;
      if (Math.sign(dx) !== swipe.dir) steerTo(swipe.from + Math.sign(dx));     // a swipe wins over where the finger first landed
      swipe = null;
    };
    const onUp = () => { swipe = null; };
    g.canvas.addEventListener('pointerdown', onDown); g.canvas.addEventListener('pointermove', onMove);
    g.canvas.addEventListener('pointerup', onUp); g.canvas.addEventListener('pointercancel', onUp);

    function pickType() {
      const un = T.unlockSeconds || {};
      let pool = Object.keys(T.w).filter(t => clockT >= (un[t] || 0));
      if (clockT < C.spawn.easySeconds) { const easy = pool.filter(t => GENTLE.includes(t)); if (easy.length) pool = easy; }
      let r = rnd() * pool.reduce((s, t) => s + T.w[t], 0);
      return pool.find(t => (r -= T.w[t]) <= 0) || 'pothole';
    }
    function put(type, l, more) {
      obs.push(Object.assign({ type, lane: l, x: L[l], y: -60 - (SIZE[type][1] > 100 ? 50 : 0), w: SIZE[type][0], h: SIZE[type][1], f: type === 'bus' || type === 'tram' ? 0.55 : 1, hit: false }, more));
    }
    function spawnRow() {
      const blocked = new Set(obs.filter(o => o.f < 1 && !o.gone && o.y < 380).map(o => o.lane));
      const free = [0, 1, 2].filter(l => !blocked.has(l));
      const guard = pax ? pax.side : cue ? cue.side : ride && ride.left * C.pxPerMeter < C.drop.clearPx ? ride.drop : -1;     // keep the pickup or drop kerb clear
      const pickable = free.filter(l => l !== guard);
      let type = pickType();
      if (type === 'baraat') {
        const pairs = [[0, 1], [1, 2]].filter(p => {
          const open = p[0] ? 0 : 2;
          return p.every(l => pickable.includes(l)) && free.includes(open) && !(prevOpen.length === 1 && Math.abs(open - prevOpen[0]) === 2);
        });
        if (pairs.length) { const p = P(pairs); put('baraat', p[0], { span: 2, x: (L[p[0]] + L[p[1]]) / 2 }); prevOpen = [p[0] ? 0 : 2]; return; }
        type = 'pothole';
      }
      let n = rnd() < mix(T.dbl, k()) ? 2 : 1;
      n = Math.min(n, free.length - 1, pickable.length);
      const chosen = [];
      for (let i = 0; i < n; i++) chosen.push(pickable.splice(Math.floor(rnd() * pickable.length), 1)[0]);
      let open = free.filter(l => !chosen.includes(l));
      // never ask for a two-lane jump between consecutive rows
      if (open.length === 1 && prevOpen.length === 1 && Math.abs(open[0] - prevOpen[0]) === 2) { chosen.pop(); open = free.filter(l => !chosen.includes(l)); }
      prevOpen = open;
      chosen.forEach((l, i) => {
        let t = i ? pickType() : type, more = null;
        if (t === 'baraat') t = 'pothole';
        if (t === 'tram' && l !== 1) t = 'bus';
        if (t === 'bus' && ride && l === ride.drop) t = 'pothole';             // a slow bus would park on the drop box
        if (t === 'scooty') {
          const turns = [l - 1, l + 1].filter(q => q >= 0 && q <= 2 && q !== guard && free.includes(q));
          if (chosen.length > 1 || !turns.length) t = 'pothole'; else more = { turn: P(turns), blink: 0 };
        }
        put(t, l, more);
      });
    }

    function startNegotiation() {
      const who = pax.who, meters = Math.round(R(C.rideMeters[0], C.rideMeters[1]) / 50) * 50;
      const meter = Math.round((C.fare.base + meters * C.fare.perMeter) * fareX / 5) * 5, place = P(places);
      const late = k() >= C.nightCharge.from, mood = C.haggle[who.id];
      const chances = C.offers.map((o, i) => o.chance >= 1 ? 1 : KV.clamp(mood[i] + (late ? C.nightCharge.bonus : 0), 0.03, 0.95));
      const box = KV.el('div', 'neg');
      box.appendChild(KV.el('p', 'who', P(who.asks).replace('{p}', place)));
      box.appendChild(KV.el('p', '', '<b>' + who.tag + '</b>' + (late ? ' It is late: night charge sounds fair.' : '') + '<br>' + km(meters) + ' away. Meter says <b>' + KV.inr(meter) + '</b>. Your quote?'));
      const opts = KV.el('div', 'opts');
      C.offers.forEach((o, i) => {
        const fare = Math.round(meter * o.mult + o.add);
        const b = KV.el('button', 'btn' + (i ? ' alt' : ''), (touch ? '' : (i + 1) + '. ') + o.label + '<small>' + KV.inr(fare) + ' \u00b7 ' + Math.round(chances[i] * 100) + '% says yes</small>');
        b.type = 'button'; b.addEventListener('click', () => choose(i));
        opts.appendChild(b);
      });
      box.appendChild(opts);
      const bar = KV.el('div', 'timer', '<i></i>'); box.appendChild(bar);
      stage.appendChild(box);
      const t = picked ? C.negotiateSeconds : C.negotiateFirst;                 // the very first passenger waits a little longer
      neg = { t, secs: t, box, fill: bar.firstChild, meter, meters, place, who, chances };
      pax = null; picked = true; KV.sfx('tap');
    }
    function choose(i) {
      if (!neg) return;
      const o = C.offers[i], n = neg;
      n.box.remove(); neg = null; inv = Math.max(inv, C.resumeGrace);
      if (o && rnd() < n.chances[i]) {
        const span = C.ask.from + rnd() * (C.ask.to - C.ask.from);
        ride = { fare: Math.round(n.meter * o.mult + o.add), total: n.meters, left: n.meters, place: n.place, who: n.who, hits: 0, drop: rnd() < 0.5 ? 0 : 2, askAt: n.meters * (1 - span), ask: null, said: [], chatT: 1.2 };
        if (i === 3) doubleOK = true;
        banner('Chalo! ' + n.place, 1.4); say(i >= 2 ? 'Theek hai, chalo. Lekin jaldi.' : 'Chalo bhaiya.', 1.2); KV.sfx('good');
      } else {
        refused++; banner(o ? P(REJECTS) : '\u201cJaldi bolo na!\u201d Savaari chali gayi.', 2); KV.sfx('bad');
        walkers.push({ x: lane === 0 ? 46 : 314, y: AY, shirt: n.who.shirt });
        paxT = R(C.passenger.wait[0], C.passenger.wait[1]);
      }
    }

    function pay(fraction) {
      const done = fraction === 1, clean = done && ride.hits === 0, atGate = done && lane === ride.drop && Math.abs(x - L[lane]) < 22;
      if (done) { streak = clean ? Math.min(streak + 1, C.tip.streakMax) : 0; bestStreak = Math.max(bestStreak, streak); }
      const tip = ((clean ? C.tip.clean * streak : 0) + (atGate ? C.drop.tip : 0)) * tipX, got = Math.round(ride.fare * fraction) + tip;
      money += got; extras += tip; rides += done ? 1 : 0;
      float('+' + KV.inr(got)); KV.sfx('coin');
      if (done) {
        if (ride.who.id === 'vip') vipDone = true;
        banner((atGate ? P(DROP_OK) : rnd() < 0.5 ? P(DROP_MISS) : ride.who.pay) + (tip ? ' +' + KV.inr(tip) + ' tip.' : ''), 2.2);
        walkers.push({ x: ride.drop === 0 ? 46 : 314, y: AY, shirt: ride.who.shirt });
        if (clean && lives < maxLives && !endless) { lives++; mend = 1.2; float('Auto repaired +1', '#7be3ad'); }
        if (streak > 1) float('Smooth ride x' + streak, '#7be3ad');
      }
      ride = null; bubble.t = 0;
      paxT = R(C.passenger.wait[0], C.passenger.wait[1]);
    }

    function crash(o) {
      o.hit = true; inv = C.invuln;
      if (o.type !== 'cop' && nimbu) { nimbu = false; float('Nimbu-mirchi ne bacha liya', '#7be3ad'); KV.sfx('good'); return; }
      shake = 0.35; flash = 0.35; KV.sfx('bad');
      speed = Math.max(T.speed[0], speed * C.speed.hitSlowdown);
      if (o.type === 'cop') {
        const fine = Math.min(money, C.challan); money -= fine; challans++;
        banner(P(CHALLANS).replace('{m}', KV.inr(C.challan))); float(fine ? '-' + KV.inr(fine) : 'Jeb khaali thi', '#ff8a7a');
        return;
      }
      lives--; hitsTaken++; banner(P(HITS[o.type] || HITS.pothole));
      if (ride) {
        ride.hits++; ride.fare = Math.round(ride.fare * (1 - C.hitFarePenalty));
        float('Fare -' + Math.round(C.hitFarePenalty * 100) + '%', '#ff8a7a'); say(P(OUCH), 2.4);
        if (streak > 1) float('Smooth streak gaya', '#ff8a7a');
        streak = 0;
      } else float(lives > 0 ? 'Dhadaam!' : 'Auto gaya', '#ff8a7a');
      if (lives <= 0) finish(true);
    }

    function updateRide(dt, d) {
      ride.left -= d / C.pxPerMeter;
      if (ride.left <= 0) return pay(1);
      const a = ride.ask;
      if (a) {
        a.t -= dt;
        if (a.fake != null && C.ask.seconds - a.t >= C.ask.fakeAfter) { a.lane = a.fake; a.fake = null; KV.sfx('tap'); say(P(FAKE_FIX).replace(/\{b\}/g, LANE_NAME[a.lane]), a.t); }
        if (a.fake == null && lane === a.lane && Math.abs(x - L[lane]) < 14) {
          const tip = C.ask.tip * tipX; earn(tip, true); float('+' + KV.inr(tip) + ' tip'); say(P(ASK_OK), 2); KV.sfx('coin'); ride.ask = null;
        } else if (a.t <= 0) { say(P(ASK_MISS), 2); ride.ask = null; }
        return;
      }
      if (ride.askAt != null && ride.left <= ride.askAt && ride.left > 120) {
        ride.askAt = null;
        const target = P([0, 1, 2].filter(l => l !== lane));
        const decoy = rnd() < C.ask.fakeChance ? P([0, 1, 2].filter(l => l !== target)) : null;
        // with a decoy the passenger first names the wrong lane, then corrects to the target
        ride.ask = { lane: decoy != null ? decoy : target, fake: decoy != null ? target : null, t: C.ask.seconds };
        say(P(LANE_ASK[decoy != null ? decoy : target]), C.ask.seconds);
        KV.sfx('tap'); ride.chatT = C.ask.seconds + 1.5;
        return;
      }
      if ((ride.chatT -= dt) <= 0) {
        const pool = ride.who.chat.filter(s => !ride.said.includes(s));
        if (pool.length) { const s = P(pool); ride.said.push(s); say(s, 2.8); }
        ride.chatT = C.chatterEvery;
      }
    }

    function finish(broke) {
      if (ended) return; ended = true;
      if (neg) { neg.box.remove(); neg = null; }
      if (ride && !broke) money += Math.round(ride.fare * (1 - ride.left / ride.total));
      // ----- bank it -----
      const s = save, had = Object.assign({}, s.ach), B = C.badge;
      s.plays++; s.wallet += money; s.cows += cowsMoved;
      let stars = null, sub, tier, note, nextLabel, near = '';
      if (campaign) {
        stars = goal.filter(v => money >= v).length; tier = 3 - stars;
        const was = s.stars[li];
        s.stars[li] = Math.max(was, stars); s.best[li] = Math.max(s.best[li], money);
        if (stars > 0) { s.fails = 0; s.unlocked = Math.max(s.unlocked, Math.min(N, li + 2)); } else s.fails++;
        sub = 'Shift ' + (li + 1) + ' of ' + N + ' \u00b7 ' + LV.city;
        near = stars === 3 ? 'Three stars. Nothing left to prove here.' : KV.inr(goal[stars] - money) + ' short of ' + (stars ? (stars + 1) + ' stars' : 'clearing the shift') + ' (needs ' + KV.inr(goal[stars]) + ').';
        if (stars > 0 && li < N - 1) { nextLabel = 'Next: ' + shiftName(li + 1); pending = { mode: 'level', level: li + 1, card: true }; }
        else if (stars > 0) { nextLabel = 'Drive all night: endless'; pending = { mode: 'endless' }; }
        else { nextLabel = 'Retry ' + shiftName(li); pending = { mode: 'level', level: li, card: s.fails >= C.failsBeforeCard }; }
      } else if (endless) {
        tier = C.endless.titles.findIndex(v => money >= v); if (tier < 0) tier = 3;
        near = money > s.endless ? 'New endless best.' : KV.inr(s.endless - money) + ' short of your endless best.';
        s.endless = Math.max(s.endless, money); sub = 'Raat Bhar \u00b7 endless';
        nextLabel = 'One more night'; pending = { mode: 'endless' };
      } else {
        tier = C.daily.titles.findIndex(v => money >= v); if (tier < 0) tier = 3;
        if (s.daily.day !== day) { s.daily = { day, best: 0 }; s.days++; }
        near = money > s.daily.best ? 'Best on today\u2019s route so far.' : KV.inr(s.daily.best - money) + ' short of your best today.';
        s.daily.best = Math.max(s.daily.best, money); sub = 'Daily route \u00b7 ' + LV.city + ' \u00b7 ' + day.slice(8) + '/' + day.slice(5, 7);
        nextLabel = 'Retry today\u2019s route'; pending = { mode: 'daily' };
      }
      const won = { zero: !broke && hitsTaken === 0 && rides >= 3, double: doubleOK, streak: bestStreak >= B.streak, cows: s.cows >= B.cows, challan: challans >= B.challans, vip: vipDone,
        three: s.stars.filter(v => v === 3).length >= B.threeStars, bharat: cleared(s) === N, daily: s.days >= B.dailyDays, raat: endless && money >= B.endless };
      ACH.forEach(a => { if (won[a.id]) s.ach[a.id] = true; });
      const fresh = ACH.filter(a => s.ach[a.id] && !had[a.id]).map(a => a.name);
      persist(s);
      note = (broke ? 'Auto broke down at ' + clockText() + '. Mechanic bola: \u201ckal aana\u201d. ' : endless ? '' : 'Shift over. Meter band, ghar chalo. ') + near +
        (fresh.length ? ' New badge: ' + fresh.join(', ') + '.' : '');
      const hint = nextUnlock(s, C.upgrades);
      api.end({
        score: money, display: KV.inr(money), title: TITLES[tier], blurb: BLURBS[tier], note, stars, sub, nextLabel,
        stats: [['Rides completed', rides], ['Passengers who walked off', refused], ['Tips and close cuts', KV.inr(extras)], ['Best smooth-ride streak', bestStreak],
          ['Savings', KV.inr(s.wallet)]].concat(hint ? [['Garage', hint]] : [])
      });
    }

    function update(dt) {
      clockT += dt;
      const leftS = secs - clockT;
      if (leftS <= 0) return finish(false);
      if (leftS <= C.clock.warnSeconds && Math.ceil(leftS) !== lastTick) {
        lastTick = Math.ceil(leftS); KV.sfx('tick');
        if (lastTick === C.clock.warnSeconds) banner('Shift khatam hone wali hai. Last savaari!', 2.2);
      }
      if (toast && (toast.t -= dt) <= 0) toast = null;
      for (const f of floats) { f.t -= dt; f.y -= 40 * dt; }
      if (floats.length && floats[0].t <= 0) floats = floats.filter(f => f.t > 0);
      shake -= dt; flash -= dt; hornFx -= dt; mend -= dt;
      hud();
      if (neg) {
        neg.t -= dt; neg.fill.style.transform = 'scaleX(' + Math.max(0, neg.t / neg.secs) + ')';
        if (neg.t <= 0) choose(-1);
        return;
      }
      inv -= dt; hornCd -= dt; bubble.t -= dt;
      const want = mix(T.speed, k());
      speed = Math.min(want, speed + 30 * dt);
      const d = speed * dt; scroll += d;
      x += KV.clamp(L[lane] - x, -steerRate * dt, steerRate * dt);

      if ((nextRow -= d) <= 0) { spawnRow(); nextRow = mix(T.gap, k()) * R(0.85, 1.25); }
      let old = false;
      for (const o of obs) {
        o.y += d * o.f;
        if (o.y > H + 120) old = true;
        if (o.gone) { o.x += o.vx * 190 * dt; continue; }
        if (o.type === 'scooty') {
          if (o.turn != null && o.y > C.scooty.blinkAt && (o.blink += dt) > C.scooty.blinkSeconds) { o.lane = o.turn; o.turn = null; }
          o.x += KV.clamp(L[o.lane] - o.x, -C.scooty.slide * dt, C.scooty.slide * dt);
        }
        if (o.hit) continue;
        if (inv <= 0 && Math.abs(o.x - x) < (o.w / 2 + 9) && Math.abs(o.y - AY) < o.h / 2 + 20) { crash(o); if (ended) return; }
        else if (o.cut && o.y - o.h / 2 > AY + 24) { o.cut = false; earn(C.cut.reward, true); float('Kya cut maara! +' + KV.inr(C.cut.reward), '#fff1cf'); }
      }
      if (old) obs = obs.filter(o => o.y <= H + 120);
      for (const w of walkers) w.y += d;
      if (walkers.length && walkers[0].y > H + 30) walkers.shift();

      if (!pax && !ride && !cue && (paxT -= dt) <= 0) {
        const sides = [0, 2].filter(s => !obs.some(o => inLane(o, s) && !o.gone && (o.f < 1 ? o.y < AY : o.y < 150)));
        if (sides.length) {
          let who = P(PERSONAS);
          const crowd = T.crowd && Object.keys(T.crowd)[0];
          if (crowd && rnd() < T.crowd[crowd] / (T.crowd[crowd] + PERSONAS.length)) who = PERSONAS.find(p => p.id === crowd);
          if (rnd() < C.vipChance && clockT > 15) who = VIP;
          cue = { side: P(sides), t: C.passenger.cueSeconds, who }; KV.sfx('tap');
        } else paxT = 0.3;
      }
      if (cue && (cue.t -= dt) <= 0) { pax = { side: cue.side, y: -30, who: cue.who }; cue = null; }
      if (pax) {
        pax.y += d;
        if (Math.abs(pax.y - AY) < C.passenger.pickupHalf && lane === pax.side && Math.abs(x - L[lane]) < 22) startNegotiation();
        else if (pax.y > H + 40) {
          pax = null; paxT = R(C.passenger.wait[0], C.passenger.wait[1]);
          banner(picked ? 'Savaari nikal gayi.' : 'Savaari chhoot gayi. Kinare chalo.', 2);
        }
      }
      if (ride) updateRide(dt, d);
    }
    function hud() {
      const warn = secs - clockT <= C.clock.warnSeconds;
      api.hud([goal ? ['Goal ' + KV.inr(goal[Math.min(2, goal.filter(v => money >= v).length)]), KV.inr(money)] : ['Earned', KV.inr(money)],
        [endless ? 'Night' : 'Shift', clockText(), warn], ['Fare', ride ? KV.inr(ride.fare) : 'Empty']]);
    }

    // ---------- drawing ----------
    function drawAuto() {
      if (inv > 0 && Math.floor(clockT * 14) % 2) ctx.globalAlpha = 0.4;
      const tilt = KV.clamp((L[lane] - x) / 60, -0.3, 0.3);
      ctx.save(); ctx.translate(x, AY); ctx.rotate(tilt);
      ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(2, 4, 20, 30, 0, 0, 7); ctx.fill();
      D.rr(ctx, -19, 8, 6, 14, 2, '#111'); D.rr(ctx, 13, 8, 6, 14, 2, '#111'); D.rr(ctx, -3, -31, 6, 10, 2, '#111');
      if (ups.bumper) D.rr(ctx, -17, -27, 34, 5, 2, '#c9d2d6');
      D.rr(ctx, -16, -24, 32, 50, 9, '#f5b700');
      D.rr(ctx, -16, 4, 32, 22, 7, '#1e8e5a');
      D.rr(ctx, -13, -18, 26, 26, 6, '#1b1a17');
      D.rr(ctx, -9, -22, 18, 6, 3, '#bfe6f2');
      if (ride) { ctx.fillStyle = ride.who.shirt; ctx.beginPath(); ctx.arc(0, 2, 8, 0, 7); ctx.fill(); ctx.fillStyle = '#c98a5a'; ctx.beginPath(); ctx.arc(0, 0, 5, 0, 7); ctx.fill(); }
      D.rr(ctx, -6, 18, 12, 5, 1, '#fff1cf');
      if (nimbu) { ctx.fillStyle = '#e9d94a'; ctx.beginPath(); ctx.arc(0, 30, 3.5, 0, 7); ctx.fill(); D.rr(ctx, -1.5, 33, 3, 7, 1, '#2f9e4f'); }
      ctx.restore(); ctx.globalAlpha = 1;
      if (hornFx > 0) {
        const t = 1 - hornFx / 0.45; ctx.strokeStyle = 'rgba(255,241,207,' + (1 - t) + ')'; ctx.lineWidth = 3;
        for (const r of [30, 55]) { ctx.beginPath(); ctx.arc(x, AY - 30, r + t * 60, Math.PI * 1.2, Math.PI * 1.8); ctx.stroke(); }
      }
    }
    function hornTag(o) {
      if (live(o) && hornCd <= 0 && o.lane === lane && o.y > 40 && o.y < AY - 40) {
        D.rr(ctx, o.x - 24, o.y - o.h / 2 - 22, 48, 17, 6, '#fff1cf'); D.text(ctx, 'HORN!', o.x, o.y - o.h / 2 - 13, 11, '#06222a', 'center', 800);
      }
    }
    function drawObs(o) {
      const ox = o.x, oy = o.y, w = o.w, h = o.h;
      if (o.type === 'pothole') {
        ctx.fillStyle = '#17181a'; ctx.beginPath(); ctx.ellipse(ox, oy, w / 2, h / 2, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#3b4d57'; ctx.beginPath(); ctx.ellipse(ox - 2, oy + 2, w / 3, h / 4, 0, 0, 7); ctx.fill();
      } else if (o.type === 'puddle') {
        ctx.fillStyle = '#2f5d73'; ctx.beginPath(); ctx.ellipse(ox, oy, w / 2, h / 2, 0, 0, 7); ctx.fill();
        ctx.strokeStyle = 'rgba(191,230,242,.7)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(ox, oy, w / 4 + 4 * Math.sin(clockT * 5 + oy), h / 4, 0, 0, 7); ctx.stroke();
      } else if (o.type === 'bus' || o.type === 'tram') {
        const body = o.type === 'bus' ? '#c9302c' : '#2b62a8', rows = Math.floor((h - 16) / 19);
        D.rr(ctx, ox - w / 2, oy - h / 2, w, h, 6, body); D.rr(ctx, ox - w / 2 + 4, oy - h / 2 + 4, w - 8, h - 8, 4, '#e2e2dc');
        for (let i = 0; i < rows; i++) D.rr(ctx, ox - w / 2 + 7, oy - h / 2 + 10 + i * 19, w - 14, 12, 2, '#274a5c');
        D.rr(ctx, ox - w / 2 + 4, oy + h / 2 - 12, w - 8, 8, 2, body);
        if (o.type === 'tram') { ctx.strokeStyle = '#1b1a17'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ox, oy - h / 2); ctx.lineTo(ox, oy - h / 2 - 14); ctx.stroke(); }
      } else if (o.type === 'cow') {
        ctx.fillStyle = '#f3efe4'; ctx.beginPath(); ctx.ellipse(ox, oy, w / 2, h / 2, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#3a2a20'; ctx.beginPath(); ctx.ellipse(ox - 6, oy - 4, 7, 9, 0.5, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(ox + 8, oy + 10, 6, 5, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#e9dcc7'; ctx.beginPath(); ctx.ellipse(ox, oy + h / 2 + 2, 9, 10, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#3a2a20'; ctx.fillRect(ox - 9, oy + h / 2 - 4, 4, 3); ctx.fillRect(ox + 5, oy + h / 2 - 4, 4, 3);
        hornTag(o);
      } else if (o.type === 'erick') {
        D.rr(ctx, ox - w / 2 - 2, oy + 6, 5, 12, 2, '#111'); D.rr(ctx, ox + w / 2 - 3, oy + 6, 5, 12, 2, '#111');
        D.rr(ctx, ox - w / 2, oy - h / 2, w, h, 7, '#2f9e4f'); D.rr(ctx, ox - w / 2 + 3, oy - h / 2 + 8, w - 6, h - 20, 4, '#e9f3e6');
        D.rr(ctx, ox - 8, oy + h / 2 - 9, 16, 5, 1, '#f5b700');
        hornTag(o);
      } else if (o.type === 'scooty') {
        D.rr(ctx, ox - 3, oy - h / 2, 6, 9, 2, '#111'); D.rr(ctx, ox - 3, oy + h / 2 - 9, 6, 9, 2, '#111');
        D.rr(ctx, ox - w / 2, oy - h / 2 + 6, w, h - 12, 7, '#12a5a5');
        ctx.fillStyle = '#e8327c'; ctx.beginPath(); ctx.arc(ox, oy + 2, 7, 0, 7); ctx.fill();
        if (o.turn != null && o.blink > 0 && Math.floor(clockT * 8) % 2) {
          const dir = o.turn > o.lane ? 1 : -1;
          ctx.fillStyle = '#ffb020'; ctx.beginPath(); ctx.arc(ox + dir * (w / 2 + 2), oy + h / 2 - 10, 4.5, 0, 7); ctx.fill();
          chevrons(ox + dir * 24, oy, dir, '#ffb020');
        }
        if (ups.horn) hornTag(o);
      } else if (o.type === 'baraat') {
        D.rr(ctx, ox - w / 2, oy - 26, w, 14, 4, '#e8327c'); D.text(ctx, 'BARAAT \u00b7 ROAD BAND', ox, oy - 18, 9, '#fff1cf', 'center', 800);
        for (let i = 0; i < 6; i++) D.person(ctx, ox - w / 2 + 14 + i * 24.5, oy + 6 + (i % 2 ? Math.sin(clockT * 9 + i) * 2 : 0), ['#f5b700', '#a35bd6', '#fff1cf', '#e8327c', '#35b37a', '#4a7bd0'][i]);
      } else if (o.type === 'cop') {
        D.rr(ctx, ox - w / 2, oy + 4, w, 12, 3, '#fff1cf');
        ctx.fillStyle = '#c9302c'; for (let i = 0; i < 3; i++) ctx.fillRect(ox - w / 2 + 6 + i * 16, oy + 4, 8, 12);
        D.person(ctx, ox, oy - 6, '#b99a5b');
        D.rr(ctx, ox - 7, oy - 19, 14, 5, 2, '#7a6436');
        D.text(ctx, 'CHECKING', ox, oy + 25, 10, '#fff1cf', 'center', 800);
      } else {
        D.rr(ctx, ox - w / 2, oy - h / 2, w, h, 3, '#f5b700');
        ctx.save(); ctx.beginPath(); ctx.rect(ox - w / 2, oy - h / 2, w, h); ctx.clip(); ctx.fillStyle = '#1b1a17';
        for (let i = -1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(ox - w / 2 + i * 14, oy + h / 2); ctx.lineTo(ox - w / 2 + i * 14 + 7, oy + h / 2); ctx.lineTo(ox - w / 2 + i * 14 + 18, oy - h / 2); ctx.lineTo(ox - w / 2 + i * 14 + 11, oy - h / 2); ctx.fill(); }
        ctx.restore();
      }
    }
    function chevrons(cx, cy, dir, color) {
      ctx.strokeStyle = color; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (let i = 0; i < 2; i++) { const px = cx + dir * i * 14; ctx.beginPath(); ctx.moveTo(px - dir * 7, cy - 12); ctx.lineTo(px + dir * 7, cy); ctx.lineTo(px - dir * 7, cy + 12); ctx.stroke(); }
    }
    const wrapCache = { s: null, lines: [] };
    function wrap(s, maxW, size) {
      if (wrapCache.s === s) return wrapCache.lines;
      ctx.font = '700 ' + size + 'px "Baloo 2", system-ui, sans-serif';
      const lines = [''];
      for (const w of s.split(' ')) { const t = lines[lines.length - 1] ? lines[lines.length - 1] + ' ' + w : w; if (ctx.measureText(t).width > maxW && lines[lines.length - 1]) lines.push(w); else lines[lines.length - 1] = t; }
      wrapCache.s = s; wrapCache.lines = lines.slice(0, 2);
      return wrapCache.lines;
    }
    function drawPanel() {
      // lives
      D.rr(ctx, 3, 546, 54, 50, 8, mend > 0 ? '#1e6b4a' : 'rgba(6,34,42,.92)');
      D.text(ctx, 'AUTO', 30, 558, 9, '#f5b700', 'center', 800);
      const lw = maxLives > 3 ? 10 : 12, gap = maxLives > 3 ? 12 : 15;
      for (let i = 0; i < maxLives; i++) D.rr(ctx, 30 - (maxLives * gap - (gap - lw)) / 2 + i * gap, 568, lw, 18, 4, i < lives ? '#35b37a' : '#5b3a3a');
      // horn
      const ready = hornCd <= 0;
      ctx.beginPath(); ctx.arc(HORN.x, HORN.y, HORN.r, 0, 7); ctx.fillStyle = ready ? '#f5b700' : '#6f6a55'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#06222a'; ctx.stroke();
      if (!ready) { ctx.beginPath(); ctx.moveTo(HORN.x, HORN.y); ctx.arc(HORN.x, HORN.y, HORN.r - 2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - hornCd / hornEvery)); ctx.closePath(); ctx.fillStyle = 'rgba(245,183,0,.55)'; ctx.fill(); }
      D.text(ctx, 'HORN', HORN.x, HORN.y + 1, 12, '#06222a', 'center', 800);
      if (ready && !neg && obs.some(o => honkable(o) && live(o) && o.lane === lane && o.y > 0 && o.y < AY - 40)) {
        const t = (clockT * 2.2) % 1; ctx.beginPath(); ctx.arc(HORN.x, HORN.y, HORN.r + 2 + t * 10, 0, 7); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,241,207,' + (1 - t) + ')'; ctx.stroke();
      }
      // passenger strip
      D.rr(ctx, 62, 546, 236, 50, 8, 'rgba(6,34,42,.92)');
      if (ride) {
        D.text(ctx, ride.place.toUpperCase() + ' \u00b7 ' + km(ride.left), 70, 557, 9, '#f5b700', 'left', 800);
        D.rr(ctx, 214, 554, 76, 6, 3, 'rgba(255,241,207,.25)'); D.rr(ctx, 214, 554, Math.max(4, 76 * (1 - ride.left / ride.total)), 6, 3, '#35b37a');
        const talk = bubble.t > 0, s = talk ? '\u201c' + bubble.s + '\u201d' : 'Drop on the ' + (ride.drop === 0 ? 'LEFT' : 'RIGHT') + ' kerb. Stop in the green box.';
        wrap(s, 220, 12).forEach((ln, i, a) => D.text(ctx, ln, 70, (a.length === 1 ? 578 : 572) + i * 13, 12, ride.ask ? '#ffe08a' : talk ? '#fff1cf' : '#7be3ad', 'left', 700));
      } else {
        const s = pax || cue ? 'Savaari on the ' + ((pax || cue).side === 0 ? 'LEFT' : 'RIGHT') + '. Get into that lane.' : !steered ? (touch ? 'Tap left or right side to change lane.' : 'Arrow keys change lane. Space honks.') : 'Khaali. Look for a waving savaari.';
        D.text(ctx, 'METER: FOR HIRE' + (streak > 0 ? ' \u00b7 SMOOTH STREAK x' + streak : ''), 70, 557, 9, '#f5b700', 'left', 800);
        wrap(s, 220, 12).forEach((ln, i, a) => D.text(ctx, ln, 70, (a.length === 1 ? 578 : 572) + i * 13, 12, '#fff1cf', 'left', 700));
      }
    }
    function chip(px, a, b, color) {
      D.rr(ctx, px - 27, 50, 54, 40, 8, color); D.text(ctx, a, px, 62, 9.5, '#06222a', 'center', 800); D.text(ctx, b, px, 77, 11, '#06222a', 'center', 800);
    }
    function draw() {
      ctx.save();
      if (shake > 0 && !calm) ctx.translate((Math.random() * 10 - 5) * shake / 0.35, (Math.random() * 10 - 5) * shake / 0.35);
      ctx.fillStyle = '#b9a98a'; ctx.fillRect(-8, -8, W + 16, H + 16);
      for (let i = 0; i < 6; i++) {
        const y = ((scroll + i * 130) % 780) - 130, shop = SHOPS[i];
        D.rr(ctx, 4, y, 44, 70, 4, shop[0]); D.rr(ctx, 6, y + 6, 40, 12, 2, '#fff1cf'); D.text(ctx, shop[1], 26, y + 13, 7.5, '#06222a', 'center', 800);
        ctx.fillStyle = '#2c7a4b'; ctx.beginPath(); ctx.arc(332, y + 40, 20, 0, 7); ctx.fill();
        ctx.fillStyle = '#3c9960'; ctx.beginPath(); ctx.arc(328, y + 35, 11, 0, 7); ctx.fill();
      }
      ctx.fillStyle = T.rain ? '#33383f' : '#3a3d42'; ctx.fillRect(60, -8, 240, H + 16);
      ctx.fillStyle = '#f5b700'; ctx.fillRect(60, -8, 4, H + 16); ctx.fillRect(296, -8, 4, H + 16);
      ctx.fillStyle = 'rgba(255,255,255,.75)';
      for (const lx of [140, 220]) for (let y = (scroll % 60) - 60; y < H; y += 60) ctx.fillRect(lx - 2, y, 4, 30);

      const pulse = 0.5 + 0.5 * Math.sin(clockT * 9);
      const target = pax || cue;
      if (target && !neg) {                                     // pickup lane glow
        ctx.fillStyle = 'rgba(53,179,122,' + (0.14 + 0.12 * pulse) + ')'; ctx.fillRect(L[target.side] - 38, 0, 76, 540);
      }
      if (ride && ride.ask) {
        const al = ride.ask.lane;
        ctx.fillStyle = 'rgba(245,183,0,' + (0.16 + 0.14 * pulse) + ')'; ctx.fillRect(L[al] - 38, AY - 150, 76, 190);
        D.text(ctx, 'YAHAN', L[al], AY - 136, 12, 'rgba(255,224,138,' + (0.6 + 0.4 * pulse) + ')', 'center', 800);
        if (al !== lane) chevrons(x + (al > lane ? 34 : -34), AY - 2, al > lane ? 1 : -1, '#ffe08a');
      }
      const dropY = ride ? AY - ride.left * C.pxPerMeter : -999;
      if (ride && dropY > -60) {                                // stop zone painted on the road next to the drop board
        ctx.fillStyle = 'rgba(53,179,122,' + (0.3 + 0.15 * pulse) + ')'; ctx.fillRect(L[ride.drop] - 38, dropY - 46, 76, 92);
        ctx.strokeStyle = 'rgba(255,241,207,.8)'; ctx.lineWidth = 2; ctx.setLineDash([8, 6]); ctx.strokeRect(L[ride.drop] - 37, dropY - 45, 74, 90); ctx.setLineDash([]);
      }
      if (!endless || T.dark) {
        const dusk = T.dark ? 0.5 : C.night * Math.min(1, clockT / secs);
        ctx.fillStyle = 'rgba(8,14,44,' + dusk + ')'; ctx.fillRect(-8, -8, W + 16, H + 16);
      } else { ctx.fillStyle = 'rgba(8,14,44,' + C.night + ')'; ctx.fillRect(-8, -8, W + 16, H + 16); }
      ctx.fillStyle = 'rgba(255,241,207,.16)';
      ctx.beginPath(); ctx.moveTo(x - 8, AY - 28); ctx.lineTo(x + 8, AY - 28); ctx.lineTo(x + 46, AY - 190); ctx.lineTo(x - 46, AY - 190); ctx.fill();

      for (const o of obs) drawObs(o);
      for (const w of walkers) D.person(ctx, w.x, w.y, w.shirt);
      if (ride && dropY > -60) {
        const px = ride.drop === 0 ? 30 : 330;
        D.rr(ctx, px - 28, dropY - 22, 56, 40, 6, '#06222a'); D.rr(ctx, px - 25, dropY - 19, 50, 34, 4, '#35b37a');
        D.text(ctx, 'DROP', px, dropY - 9, 12, '#06222a', 'center', 800); D.text(ctx, 'YAHAN', px, dropY + 5, 9.5, '#06222a', 'center', 800);
        if (!ride.ask && lane !== ride.drop) chevrons(x + (ride.drop > lane ? 34 : -34), AY - 2, ride.drop > lane ? 1 : -1, '#7be3ad');
      }
      if (pax) {
        const px = pax.side === 0 ? 46 : 314;
        D.person(ctx, px, pax.y, pax.who.shirt);
        ctx.strokeStyle = '#c98a5a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px, pax.y - 2); ctx.lineTo(px + (pax.side === 0 ? 12 : -12), pax.y - 16 + Math.sin(clockT * 12) * 3); ctx.stroke();
        D.rr(ctx, px - 24, pax.y - 44, 48, 18, 6, '#fff1cf'); D.text(ctx, 'AUTO!', px, pax.y - 34, 11, '#06222a', 'center', 800);
        if (lane !== pax.side && pax.y < AY) chevrons(x + (pax.side > lane ? 34 : -34), AY - 2, pax.side > lane ? 1 : -1, '#7be3ad');
      }
      drawAuto();
      if (sight) {                                               // night or fog: the road beyond the headlight fades out
        const edge = Math.max(0, AY - sight), fade = ctx.createLinearGradient(0, edge - 70, 0, edge + 70), tone = T.dark ? '4,8,22' : '214,218,214', a = T.dark ? 0.93 : 0.9;
        fade.addColorStop(0, 'rgba(' + tone + ',' + a + ')'); fade.addColorStop(1, 'rgba(' + tone + ',0)');
        ctx.fillStyle = fade; ctx.fillRect(-8, -8, W + 16, edge + 80);
      }
      if (rain) {
        ctx.strokeStyle = 'rgba(191,230,242,.45)'; ctx.lineWidth = 1.5; ctx.beginPath();
        for (const r of rain) { const ry = (r.y + clockT * 620) % H, rx = (r.x - clockT * 90 % W + W) % W; ctx.moveTo(rx, ry); ctx.lineTo(rx - 4, ry + 16); }
        ctx.stroke();
      }
      if (cue) { ctx.globalAlpha = 0.55 + 0.45 * pulse; chip(cue.side === 0 ? 30 : 330, 'SAVAARI', 'AHEAD', '#35b37a'); ctx.globalAlpha = 1; }
      if (ride && dropY <= -60) chip(ride.drop === 0 ? 30 : 330, 'DROP', ride.drop === 0 ? 'LEFT' : 'RIGHT', 'rgba(53,179,122,.9)');
      if (!steered && !neg) {
        ctx.globalAlpha = 0.5 + 0.4 * pulse; chevrons(70, 380, -1, '#fff1cf'); chevrons(290, 380, 1, '#fff1cf'); ctx.globalAlpha = 1;
        D.text(ctx, touch ? 'TAP' : 'LEFT', 82, 410, 11, '#fff1cf', 'center', 800); D.text(ctx, touch ? 'TAP' : 'RIGHT', 278, 410, 11, '#fff1cf', 'center', 800);
      }
      for (const f of floats) { if (f.t <= 0) continue; ctx.globalAlpha = Math.min(1, f.t / 0.4); D.text(ctx, f.s, KV.clamp(f.x, 100, 260), f.y, 17, f.color, 'center', 800); ctx.globalAlpha = 1; }
      if (flash > 0 && !calm) { ctx.fillStyle = 'rgba(232,50,60,' + (0.4 * flash / 0.35) + ')'; ctx.fillRect(-8, -8, W + 16, H + 16); }
      ctx.restore();
      drawPanel();
      if (toast) D.banner(ctx, toast.s, W, 26);
    }

    banner(endless ? 'Raat bhar chalao. Mechanic so raha hai.' : mode === 'daily' ? 'Aaj ka route: ' + LV.city + '.' : LV.go, 2.6);
    if (hook) hook.auto = () => ({ lane, obs, pax, ride: !!ride, neg: neg ? { chances: neg.chances, meter: neg.meter } : null, ask: ride && ride.ask ? ride.ask.lane : null, drop: ride && ride.left * C.pxPerMeter < 520 ? ride.drop : null, lives, hornReady: hornCd <= 0, hornAll: !!ups.horn, money, clockT, choose });
    const loop = KV.loop(dt => { if (ended) return; update(dt); if (!ended && !(hook && hook.noDraw)) draw(); });
    return {
      stop() {
        ended = true; loop.stop(); keys.dispose(); if (neg) { neg.box.remove(); neg = null; }
        g.canvas.removeEventListener('pointerdown', onDown); g.canvas.removeEventListener('pointermove', onMove);
        g.canvas.removeEventListener('pointerup', onUp); g.canvas.removeEventListener('pointercancel', onUp);
        g.canvas.remove();
        if (actx) { try { actx.close(); } catch (e) { /* already closed */ } }
        if (hook) delete hook.auto;
      }
    };
  }

  // ---------- the stand: shifts, garage, badges ----------
  const starRow = n => '<span class="auto-stars" role="img" aria-label="' + n + ' of 3 stars">' + [0, 1, 2].map(i => '<i' + (i < n ? ' class="on"' : '') + '></i>').join('') + '</span>';
  function needCss(root) {
    if (root.querySelector('link')) return;                                        // works even if the page forgot the stylesheet tag
    if ([].some.call(document.styleSheets, s => /css\/games\/auto\.css/.test(s.href || ''))) return;
    const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = 'css/games/auto.css'; root.appendChild(link);
  }

  KV.games.auto = {
    name: 'Auto Kalesh', deva: '\u0911\u091f\u094b',
    tagline: 'Ten shifts across India, three lanes, zero rules. Pick up passengers and haggle the fare.',
    how: ['Dodge potholes, buses and barricades. Honk at cows. Three hits and the auto is done.', 'Drive in the edge lane next to a waving passenger to pick them up.', 'Quote a fare. Greedy quotes pay more but get refused more. Read the passenger.', 'Follow their directions and stop at the DROP board for tips. Rides without a scratch repair the auto and build a tip streak.', 'Earn the goal to clear the shift. Savings buy upgrades in the garage.'],
    controls: 'Arrow keys to change lane, Space to honk, 1 to 4 to quote. On touch: tap or swipe left and right, tap HORN.',
    scoreLabel: 'earned', money: true, skipIntro: true, shareTail: 'Meter se chaloge?',
    progress() { const s = load(); return s.plays ? 'Shift ' + Math.min(N, s.unlocked) + ' of ' + N + ' \u00b7 ' + totalStars(s) + ' stars' : ''; },
    stars() { return totalStars(load()); },
    create(stage, api) {
      const C = api.config, hook = window.__kvProbe;
      let save = load(), screen = null, game = null;
      let start = (hook && hook.autoStart) || pending || null; pending = null;

      needCss(stage);
      function clear() { if (game) { game.stop(); game = null; } if (screen) { screen.remove(); screen = null; } }
      function play(mode, level) { clear(); save = load(); game = runShift(stage, api, C, save, mode, level || 0); }
      function mount(cls) {
        clear(); save = load();
        screen = KV.el('div', 'auto-root ' + cls); stage.appendChild(screen);
        api.hud([['Savings', KV.inr(save.wallet)], ['Stars', totalStars(save) + ' / ' + N * 3], ['Shifts', cleared(save) + ' / ' + N]]);
        return screen;
      }
      const btn = (label, cls, fn) => { const b = KV.el('button', 'btn ' + (cls || ''), label); b.type = 'button'; b.addEventListener('click', () => { KV.sfx('tap'); fn(); }); return b; };
      const endlessOpen = () => cleared(save) >= C.endless.unlockAfter;

      // Before a new shift: the goal, the one new thing, and a way into the garage.
      function showCard(i) {
        const root = mount('auto-card'), lv = LEVELS[i], t = C.levels[i], hint = nextUnlock(save, C.upgrades);
        root.append(KV.el('p', 'auto-kicker', 'Shift ' + (i + 1) + ' of ' + N + ' \u00b7 ' + lv.city), KV.el('h3', '', lv.route), KV.el('p', 'auto-twist', lv.twist),
          KV.el('p', 'auto-goal', 'Earn <b>' + KV.inr(t.stars[0]) + '</b> in ' + t.secs + ' seconds to clear it.<br>' + starRow(2) + ' ' + KV.inr(t.stars[1]) + ' &nbsp; ' + starRow(3) + ' ' + KV.inr(t.stars[2]) +
            (save.best[i] ? '<br>Your best here: ' + KV.inr(save.best[i]) + ' ' + starRow(save.stars[i]) : '')));
        const go = btn('Start shift', 'go', () => play('level', i));
        const row = KV.el('div', 'auto-row'); row.append(btn('Garage', 'alt', () => showMenu('garage')), btn('All shifts', 'alt', () => showMenu('shifts')));
        root.append(go, row);
        if (hint) root.append(KV.el('p', 'auto-hint', 'Savings ' + KV.inr(save.wallet) + '. ' + hint));
        go.focus({ preventScroll: true });
      }

      function showMenu(tab) {
        const root = mount('auto-menu'), cur = Math.min(N, save.unlocked) - 1;
        const tabs = KV.el('div', 'auto-tabs');
        [['shifts', 'Shifts'], ['garage', 'Garage'], ['badges', 'Badges ' + Object.keys(save.ach).length + '/' + ACH.length]].forEach(([id, label]) => {
          const b = btn(label, id === tab ? '' : 'alt', () => showMenu(id)); b.setAttribute('aria-pressed', String(id === tab)); tabs.append(b);
        });
        root.append(tabs);
        if (tab === 'garage') {
          root.append(KV.el('p', 'auto-hint', 'Savings <b>' + KV.inr(save.wallet) + '</b>. Every rupee you earn on a shift lands here.'));
          const list = KV.el('div', 'auto-list');
          UPS.forEach(u => {
            const cost = C.upgrades[u.id], own = !!save.ups[u.id], can = save.wallet >= cost;
            const item = KV.el('div', 'auto-item' + (own ? ' own' : ''), '<span><b>' + u.name + '</b><small>' + u.does + '</small></span>');
            const b = btn(own ? 'Fitted' : KV.inr(cost), own || !can ? 'alt' : '', () => {
              const s = load(); if (s.ups[u.id] || s.wallet < cost) return;
              s.wallet -= cost; s.ups[u.id] = true; persist(s); KV.sfx('coin'); showMenu('garage');
            });
            b.disabled = own || !can; if (!own && !can) b.title = KV.inr(cost - save.wallet) + ' more';
            item.append(b); list.append(item);
          });
          root.append(list);
        } else if (tab === 'badges') {
          const list = KV.el('div', 'auto-list');
          ACH.forEach(a => list.append(KV.el('div', 'auto-item' + (save.ach[a.id] ? ' own' : ' locked'), '<span><b>' + a.name + '</b><small>' + a.how + '</small></span><em>' + (save.ach[a.id] ? 'Done' : 'Locked') + '</em>')));
          root.append(list);
        } else {
          const grid = KV.el('div', 'auto-grid');
          LEVELS.forEach((lv, i) => {
            const open = i < save.unlocked;
            const b = btn('<b>' + (i + 1) + '</b><small>' + lv.city + '</small>' + (open ? starRow(save.stars[i]) : '<small>Locked</small>'), 'alt' + (i === cur ? ' cur' : ''), () => showCard(i));
            b.disabled = !open; b.setAttribute('aria-label', shiftName(i) + (open ? ', ' + save.stars[i] + ' stars' : ', locked')); grid.append(b);
          });
          const day = today(), dBest = save.daily.day === day ? save.daily.best : 0;
          const row = KV.el('div', 'auto-row');
          const daily = btn('<b>Daily route</b><small>' + (dBest ? 'Today: ' + KV.inr(dBest) : 'Same road for everyone today') + '</small>', 'alt', () => play('daily'));
          const endl = btn('<b>Raat Bhar</b><small>' + (endlessOpen() ? (save.endless ? 'Endless. Best ' + KV.inr(save.endless) : 'Endless night shift') : 'Clear ' + C.endless.unlockAfter + ' shifts to unlock') + '</small>', 'alt', () => play('endless'));
          endl.disabled = !endlessOpen(); row.append(daily, endl);
          root.append(grid, row);
        }
        const all = cleared(save) === N;
        const go = btn(all ? 'Drive all night' : (save.stars[cur] ? 'Replay ' : 'Continue: ') + shiftName(cur), 'go', () => all ? play('endless') : showCard(cur));
        root.append(go);
        const hint = tab === 'shifts' && nextUnlock(save, C.upgrades);
        if (hint) root.append(KV.el('p', 'auto-hint', hint));
        if (tab === 'shifts') go.focus({ preventScroll: true });
      }

      if (!start) start = save.plays ? { menu: true } : { mode: 'level', level: 0 };
      const lvl = int(start.level, 0, Math.max(0, Math.min(N, save.unlocked) - 1));
      if (start.menu) showMenu('shifts');
      else if (start.mode === 'endless' && !endlessOpen() && !(hook && hook.autoStart)) showMenu('shifts');
      else if (start.mode === 'level' && start.card) showCard(lvl);
      else play(start.mode === 'daily' || start.mode === 'endless' ? start.mode : 'level', hook && hook.autoStart ? int(start.level, 0, N - 1) : lvl);
      return { destroy() { clear(); } };
    }
  };
})();
