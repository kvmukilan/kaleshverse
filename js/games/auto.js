(function () {
  const KV = window.KV, D = KV.draw;

  // ---------- copy ----------
  // Ten shifts across real routes. `twist` is the one new thing; `go` is the banner shown as the shift starts.
  const LEVELS = [
    { city: 'Bengaluru', route: 'Indiranagar to Koramangala', twist: 'Your first evening shift. Potholes, cows and speed-breakers.', go: 'Chalo! Pehli shift.',
      places: ['Indiranagar', 'Koramangala', 'Sony Signal', 'Domlur', 'Ejipura', 'HSR Layout', 'BTM Layout', 'Jayanagar 4th Block'] },
    { city: 'Bengaluru', route: 'Silk Board junction', twist: 'New: buses that never give side, metro barricades, and plank ramps to fly over them.', go: 'Silk Board. Bhagwan bharose.',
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
    { id: 'tyres', name: 'New Tyres', does: 'Sharper steering. No sliding in rain.' },
    { id: 'horn', name: 'Pressure Horn', does: 'Honk twice as often. Scooties move too.' },
    { id: 'lamp', name: 'Fog Lamp', does: 'See much further at night and in fog.' },
    { id: 'bumper', name: 'Steel Bumper', does: 'One extra hit before the auto gives up.' },
    { id: 'stereo', name: 'Stereo and Seat Cover', does: 'Happy passengers. Every tip is doubled.' },
    { id: 'meter', name: 'Digital Meter', does: 'Nobody argues with digital. Fares up 15%.' },
    { id: 'nimbu', name: 'Nimbu-Mirchi', does: 'Ignores your first crash of every shift.' }
  ];
  const ACH = [
    { id: 'zero', name: 'Zero Scratch', how: 'Finish a shift without a single hit.' },
    { id: 'double', name: 'Night Charge Laga Diya', how: 'Seal a fare at double the meter.' },
    { id: 'streak', name: 'Paanch Sitara Driver', how: 'Five smooth rides in a row.' },
    { id: 'cows', name: 'Hatt Hatt Champion', how: 'Honk 25 cows off the road.' },
    { id: 'challan', name: 'Challan Collector', how: 'Three challans in one shift.' },
    { id: 'vip', name: 'Pehchana Nahi?', how: 'Drop the passenger in sunglasses at night.' },
    { id: 'three', name: 'Union Ka Favourite', how: 'Three stars on five shifts.' },
    { id: 'bharat', name: 'Bharat Darshan', how: 'Clear all ten shifts.' },
    { id: 'daily', name: 'Roz Ka Driver', how: 'Drive the daily route on three different days.' },
    { id: 'raat', name: 'Raat Ka Raja', how: 'Earn \u20b92,500 in one endless night.' },
    { id: 'udan', name: 'Hawa Hawai', how: 'Jump clean over a cow.' },
    { id: 'cuts', name: 'Kya Cut Maara', how: 'Twelve close cuts in one shift.' }
  ];
  const PERSONAS = [
    { id: 'late', shirt: '#4a7bd0',
      tug: ['Haan haan, chalo bas.', 'Bus ka ticket itne ka nahi tha!', 'Itne mein toh bus khareed lunga!'],
      asks: ['Bhaiya {p}, jaldi. 9 baje ki sleeper bus hai.', '{p} chalo boss. Bus nikal jayegi.'],
      chat: ['Thoda fast chalao na.', 'Bus wala call kar raha hai: "sir kahan ho?"', 'Maps 40 minute bol raha hai. Aap 20 mein kar doge?', 'Ghar pe bola tha 7 baje nikal gaya. Abhi nikla hoon.'],
      pay: 'UPI kar diya. Check kar lo.' },
    { id: 'aunty', shirt: '#e8327c',
      tug: ['40 hi lagta hai, beta.', 'Tumhari mummy ko phone karun?', 'Isse accha paidal chali jaungi!'],
      asks: ['{p}? Roz jaati hoon, 40 rupaye lagta hai.', '{p} chaloge? Meter se, haan.'],
      chat: ['Dheere! Bag mein ande hain.', 'Tumhara meter tez chal raha hai.', 'Beta, horn kam bajaya karo.', 'Pehle 10 rupaye mein poora sheher ghoom lete the.'],
      pay: '5 rupaye chhutta wapas do.' },
    { id: 'student', shirt: '#35b37a',
      tug: ['Student discount?', 'Mess ka poora mahina nikal gaya!', 'Itne mein semester fees bhar dunga!'],
      asks: ['Bhaiya {p}? Student hoon, thoda kam karo.', '{p} drop kar do. UPI chalega na?'],
      chat: ['Cash nahi hai, scanner hai na?', 'Us auto ko overtake karo!', 'Ek second, reel bana raha hoon.', 'Attendance short hai, kal jaana zaroori hai.'],
      pay: 'Scanner dikhao bhaiya.' },
    { id: 'newbie', shirt: '#f5b700',
      tug: ['Oh okay. Is that normal?', 'Map toh kam bata raha tha...', 'Naya hoon, pagal nahi!'],
      asks: ['Excuse me, {p} jaoge? I am new here.', 'Bhaiya {p}? Map pe paas dikh raha hai.'],
      chat: ['Roz itna traffic hota hai?', 'Map kuch aur rasta dikha raha hai.', 'AC nahi hai? Joking, joking.', 'Yahan sab log itna horn kyun bajate hain?'],
      pay: 'Thank you bhaiya. Five stars.' },
    { id: 'shaadi', shirt: '#a35bd6',
      tug: ['Chalo chalo, khaana lag gaya.', 'Lifafe se nikaalna padega!', 'Itne mein toh apni shaadi ho jayegi!'],
      asks: ['Jaldi {p}! Shaadi mein khaana khatam ho jayega.', '{p} chalo. Baraat nikal gayi hai.'],
      chat: ['Gift bhool gaye. Chhodo, lifafa de denge.', 'Paneer khatam hua toh aapki zimmedari.', 'Mera kurta crush mat hone dena.', 'DJ ka gaana yahan tak aa raha hai.'],
      pay: 'Shagun samjho, rakh lo.' }
  ];
  const VIP = { id: 'vip', shirt: '#111111',
    tug: ['Haan, rakh lo.', 'Mera manager baat karega.', 'Mujhe jaante nahi ho!'],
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
  const SEALED = ['Theek hai, chalo. Lekin jaldi.', 'Chalo bhaiya.', 'Accha accha, done.'];
  const PERFECT = ['Pakka! Ek rupaya aur nahi.', 'Bas, yahin ruk jao. Done.', 'Uff. Theek hai, yahi final.'];
  const CUTDOWN = ['Itna nahi. {m} final.', '{m} dunga. Baithna hai toh bolo.', 'Meter dekha hai? {m} lo.'];
  const CUTS = ['Kya cut maara!', 'Baal baal bache!', 'Do ungli ka gap!', 'Mirror mod liya!'];
  const FLY = { cow: 'Gaay ke upar se!', barricade: 'Metro ke upar se!', cop: 'Checking ke upar se!', def: 'Udan!' };
  const OOF = ['Ande! Mere ande!', 'Sar chhat pe laga!', 'Yeh auto hai ya jhoola?', 'Breaker tha bhaiya, runway nahi.'];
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
  const SIZE = { pothole: [34, 24], puddle: [54, 28], bus: [40, 92], tram: [40, 170], cow: [38, 50], erick: [34, 48], scooty: [20, 38], breaker: [240, 16], ramp: [58, 44], baraat: [150, 40], barricade: [56, 22], cop: [50, 34] };
  const GENTLE = ['pothole', 'puddle', 'cow'], LOW = ['pothole', 'puddle', 'cow', 'barricade', 'cop'];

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
      ups: flags(o.ups, UPS), ach: flags(o.ach, ACH), endless: int(o.endless, 0, 1e8), cows: int(o.cows, 0, 1e7), days: int(o.days, 0, 1e5), hag: int(o.hag, 0, 99), cng: int(o.cng, 0, 99), fails: int(o.fails, 0, 99),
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
    const W = 360, H = 600, AY = 500, L = C.lanes, HORN = { x: 329, y: 568, r: 26 }, CNG = { x: 31, y: 568, r: 26 }, HG = C.haggle;
    const maxLives = C.lives + (ups.bumper ? C.boost.lives : 0), tipX = ups.stereo ? C.boost.tips : 1;
    const wet = T.rain && !ups.tyres, stiff = (wet ? C.steer.wetStiff : C.steer.stiff) * (ups.tyres ? C.boost.steer : 1), damp = wet ? C.steer.wetDamp : C.steer.damp * (ups.tyres ? Math.sqrt(C.boost.steer) : 1);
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
    let steered = !first, picked = !first, press = null, ended = false, actx = null;
    let vx = 0, aim = null, z = 0, vz = 0, flying = false, sq = 0, sqv = 0, pace = 1, boostT = 0, boostE = 0, tank = C.cng.start, chain = 0, chainT = 0, cuts = 0, topMult = 0, cowJump = false;
    let coins = [], bits = [], hop = null, stamp = null, haggles = save.hag, boosts = save.cng, dustT = 0, puffT = 0;
    const streaks = Array.from({ length: 16 }, (_, i) => ({ x: i % 2 ? 6 + Math.random() * 56 : 298 + Math.random() * 56, y: Math.random() * H, f: 1.4 + Math.random() }));
    const bubble = { s: '', t: 0 };
    const rain = T.rain ? Array.from({ length: 34 }, () => ({ x: Math.random() * W, y: Math.random() * H })) : null;

    const k = () => endless ? Math.min(1, clockT / T.rampSeconds) : Math.min(1, clockT / secs);
    const mix = (pair, t) => pair[0] + (pair[1] - pair[0]) * t;
    const inLane = (o, l) => l >= o.lane && l < o.lane + (o.span || 1);
    const solid = o => o.type !== 'breaker' && o.type !== 'ramp';
    const live = o => solid(o) && !o.hit && !o.gone;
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

    // ----- juice -----
    function spray(n, px, py, o) {
      if (calm) n = Math.ceil(n / 3);
      for (let i = 0; i < n && bits.length < 170; i++) {
        const a = KV.rand(o.a0 || 0, o.a1 || Math.PI * 2), s = KV.rand(o.v * 0.4, o.v), t = KV.rand(o.t * 0.6, o.t);
        bits.push({ x: px + KV.rand(-4, 4), y: py + KV.rand(-3, 3), vx: Math.cos(a) * s, vy: Math.sin(a) * s, t, life: t, r: KV.rand(o.r * 0.5, o.r), color: Array.isArray(o.color) ? KV.pick(o.color) : o.color, road: o.road !== false, grow: o.grow || 0, sq: o.sq });
      }
    }
    function tone(f0, f1, d, vol, type) {
      if (KV.muted) return;
      try {
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        if (actx.state === 'suspended') actx.resume();
        const t = actx.currentTime, o = actx.createOscillator(), v = actx.createGain();
        o.type = type || 'triangle'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + d);
        v.gain.setValueAtTime(vol, t); v.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(v).connect(actx.destination); o.start(t); o.stop(t + d + 0.02);
      } catch (e) { /* audio unavailable */ }
    }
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

    function markCut(from) {
      const near = obs.find(o => live(o) && inLane(o, from) && AY - o.y - o.h / 2 > 0 && AY - o.y - o.h / 2 < C.cut.px);
      if (near) near.cut = true;
    }
    function steerTo(target) {
      if (ended) return;
      const to = KV.clamp(target, 0, 2); aim = null; if (to === lane) return;
      markCut(lane); lane = to; steered = true; sqv -= 2.2; KV.sfx('tick');
    }
    // the finger drags the auto anywhere on the road; letting go settles it into the nearest lane
    function dragTo(px) {
      if (ended) return;
      aim = KV.clamp(px, L[0] - 8, L[2] + 8); steered = true;
      const to = L.reduce((b, v, i) => Math.abs(v - aim) < Math.abs(L[b] - aim) ? i : b, 0);
      if (to !== lane) { markCut(lane); lane = to; KV.sfx('tick'); }
    }
    function boost() {
      if (ended || boostT > 0) return;
      if (tank < 1) { float('CNG bharo: close cuts', '#fff1cf'); return; }
      tank = 0; boostT = C.cng.seconds; boosts++; sqv -= 3.4; tone(120, 620, 0.5, 0.06, 'sawtooth');
      spray(16, x, AY + 26, { a0: 0.9, a1: 2.2, v: 260, t: 0.5, r: 7, color: ['#7be3ad', '#35b37a', '#fff1cf'] });
      if (ride && !ride.ask) say(P(['Arre udaa rahe ho kya!', 'Pakad ke baitho sab!', 'Yeh auto hai ya rocket?']), 1.8);
    }
    function horn() {
      if (ended || hornCd > 0) return;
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
      if (key === 'arrowleft' || key === 'a') steerTo(lane - 1);
      else if (key === 'arrowright' || key === 'd') steerTo(lane + 1);
      else if (key === 'arrowup' || key === 'w' || key === 'shift') boost();
      else if (key === ' ' && neg) pull('key');
      else if (key === ' ' || key === 'h') horn();
    });
    // One thumb: drag steers, a quick tap hops one lane, holding still pulls the fare up during a haggle, a flick up boosts.
    const tapSteer = () => { if (press.tapped) return; press.tapped = true; steerTo(lane + (press.x < W / 2 ? -1 : 1)); };
    const onDown = e => {
      const p = g.toLocal(e);
      if (Math.hypot(p.x - HORN.x, p.y - HORN.y) < HORN.r + 12) return horn();
      if (Math.hypot(p.x - CNG.x, p.y - CNG.y) < CNG.r + 12) return boost();
      if (press) return;
      press = { id: e.pointerId, x: p.x, y: p.y, ax: 0, px: 0, t: 0, drag: false, tapped: false, up: false };
      try { g.canvas.setPointerCapture(e.pointerId); } catch (err) { /* pointer already gone */ }
    };
    const onMove = e => {
      if (!press || e.pointerId !== press.id) return;
      const p = g.toLocal(e), dx = p.x - press.x, dy = p.y - press.y;
      if (!press.drag && !press.up && !press.tapped && !press.pull && dy < -34 && -dy > Math.abs(dx) * 1.4) { press.up = true; return boost(); }
      if (!press.drag && !press.up && Math.abs(dx) > C.steer.dragStart && Math.abs(dx) > Math.abs(dy) * 0.8) { press.drag = true; press.ax = aim != null ? aim : x; press.px = press.x; }
      if (press.drag) {
        const want = press.ax + (p.x - press.px) * C.steer.dragGain, to = KV.clamp(want, L[0] - 8, L[2] + 8);
        if (to !== want) { press.ax = to; press.px = p.x; }                  // no dead travel after pushing past the kerb
        dragTo(to);
      }
    };
    const onUp = e => {
      if (!press || (e && e.pointerId !== press.id)) return;
      if (!press.drag && !press.up && !press.pull && !(e && e.type === 'pointercancel')) tapSteer();
      press = null; aim = null;
    };
    const onBlur = () => { keys.down.clear(); press = null; aim = null; };
    addEventListener('blur', onBlur);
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
      const big = SIZE[type][0] > 100 || type === 'tram' || type === 'ramp', j = big ? 0 : GENTLE.includes(type) ? C.jitter.small : C.jitter.big;
      obs.push(Object.assign({ type, lane: l, off: 0, x: L[l] + (l === 0 ? R(0, j) : l === 2 ? R(-j, 0) : R(-j, j)), y: -60 - (SIZE[type][1] > 100 ? 50 : 0), w: SIZE[type][0], h: SIZE[type][1], f: type === 'bus' || type === 'tram' ? 0.55 : 1, hit: false }, more));
    }
    function spawnRow() {
      const blocked = new Set(obs.filter(o => o.f < 1 && !o.gone && o.y < 380).map(o => o.lane));
      const free = [0, 1, 2].filter(l => !blocked.has(l));
      const guard = pax ? pax.side : cue ? cue.side : ride && ride.left * C.pxPerMeter < C.drop.clearPx ? ride.drop : -1;     // keep the pickup or drop kerb clear
      const pickable = free.filter(l => l !== guard);
      if (!neg && clockT > C.air.afterSeconds) {
        const roll = rnd(), b = T.bump;
        if (roll < b[0] && !blocked.size) { put('breaker', 0, { span: 3, x: W / 2 }); prevOpen = [0, 1, 2]; return; }
        if (roll > 1 - b[1] && pickable.length && !cue && !pax) {
          // a plank ramp with something to fly over behind it, and loose change hanging in the air
          const l = P(pickable), v = Math.max(T.speed[0], speed), hang = 2 * C.air.ramp / C.air.gravity, far = Math.max(C.air.gap, hang * v * 0.45);
          const over = P(['cow', 'barricade', 'pothole'].filter(t => T.w[t]));
          put('ramp', l); put(over, l, { x: L[l], y: -60 - far, still: true });
          for (const q of [0.25, 0.5, 0.75]) { const t = hang * q; coins.push({ x: L[l], y: -60 - v * t, z: C.air.ramp * t - C.air.gravity * t * t / 2 }); }
          prevOpen = [0, 1, 2]; nextRow += v * hang * 0.8; return;
        }
      }
      let type = pickType();
      if (neg && !GENTLE.includes(type)) type = T.w.puddle ? 'puddle' : 'pothole';        // both hands are busy: keep the road kind
      if (type === 'baraat') {
        const pairs = [[0, 1], [1, 2]].filter(p => {
          const open = p[0] ? 0 : 2;
          return p.every(l => pickable.includes(l)) && free.includes(open) && !(prevOpen.length === 1 && Math.abs(open - prevOpen[0]) === 2);
        });
        if (pairs.length) { const p = P(pairs); put('baraat', p[0], { span: 2, x: (L[p[0]] + L[p[1]]) / 2 }); prevOpen = [p[0] ? 0 : 2]; return; }
        type = 'pothole';
      }
      let n = !neg && rnd() < mix(T.dbl, k()) ? 2 : 1;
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

    // ----- the haggle: a tug-of-war on the kerb while the auto keeps rolling -----
    function startHaggle() {
      const who = pax.who, meters = Math.round(R(C.rideMeters[0], C.rideMeters[1]) / 50) * 50, me = HG.who[who.id], late = k() >= C.nightCharge.from;
      const meter = Math.round((C.fare.base + meters * C.fare.perMeter) * fareX / 5) * 5, place = P(places), t = picked && haggles ? HG.seconds : HG.firstSeconds;
      neg = { who, me, meters, meter, place, side: pax.side, y: Math.max(pax.y, AY - 14), t, secs: t, age: 0, phase: rnd() * 6, base: me.limit + R(-HG.spread, HG.spread) + (late ? C.nightCharge.bonus : 0),
        f: 1, held: 0, pull: null, heat: 0, stage: -1, tickAt: 1.1, ask: P(who.asks).replace('{p}', place), line: '' };
      neg.line = neg.ask; neg.lim = limitOf(neg); pax = null; picked = true; KV.sfx('tap');
    }
    function limitOf(n) {
      const a = n.age * n.me.hz * Math.PI * 2 + n.phase, m = n.me;
      const w = m.wave === 'jitter' ? 0.6 * Math.sin(a) + 0.4 * Math.sin(a * 2.7) : m.wave === 'beat' ? 2 * Math.abs(Math.sin(a / 2)) - 1 : Math.sin(a);
      return KV.clamp(n.base + m.sway * w + m.climb * Math.min(n.age, 4), 1.1, HG.max - 0.05);
    }
    function pull(by) { if (neg && !neg.pull) { neg.pull = by; neg.held = 0; sqv += 1.6; } }
    function updateHaggle(dt, d) {
      const n = neg; n.age += dt; n.t -= dt; n.lim = limitOf(n); n.y += (AY + 4 - n.y) * Math.min(1, dt * 7);
      if (press && !press.drag && !press.up && !press.pull && !press.tapped && press.t * 1000 >= C.steer.holdMs) { press.pull = true; pull('touch'); }
      const holding = n.pull === 'key' ? keys.down.has(' ') : n.pull === 'touch' ? !!(press && press.pull) : false;
      if (holding) {
        n.held += dt; n.f = Math.min(HG.max, n.f + mix(HG.rise, Math.min(1, n.held / HG.riseRamp)) * dt);
        if (n.f >= n.tickAt) { n.tickAt += 0.1; tone(260 + n.f * 240, 300 + n.f * 260, 0.05, 0.04, 'square'); }
      } else if (n.pull) {
        if (n.f >= HG.minHoist) return seal();
        n.pull = null;                                                        // a touch too short to count: let the tag drop back
      } else n.f = Math.max(1, n.f - dt);
      const over = n.f > n.lim, mood = (n.f - 1) / (n.lim - 1), stage = over ? 2 : mood > 0.72 ? 1 : n.pull ? 0 : -1;
      if (stage > n.stage) { n.stage = stage; n.line = n.who.tug[stage]; if (stage === 2) KV.sfx('bad'); }
      n.heat = KV.clamp(n.heat + (over ? dt / n.me.patience : -dt * 1.5), 0, 1);
      if (over && Math.random() < dt * 30) spray(1, n.side ? 330 : 30, n.y - 48, { a0: -2.4, a1: -0.7, v: 70, t: 0.6, r: 6, color: ['#fff1cf', '#ff8a7a'], road: false, grow: 8 });
      if (n.heat >= 1) return walkOff();
      if (n.t <= 0) seal();
    }
    const endHaggle = () => { const n = neg; neg = null; haggles++; if (press && press.pull) press.tapped = true; return n; };
    function seal() {
      const n = endHaggle(), over = n.f > n.lim, tight = !over && n.f >= HG.minHoist && n.lim - n.f <= HG.perfect;
      const mult = over ? 1 + (n.lim - 1) * HG.cutShare : n.f, fare = Math.round(n.meter * mult), at = n.side ? 330 : 30;
      const span = C.ask.from + rnd() * (C.ask.to - C.ask.from);
      ride = { fare, total: n.meters, left: n.meters, place: n.place, who: n.who, hits: 0, drop: rnd() < 0.5 ? 0 : 2, askAt: n.meters * (1 - span), ask: null, said: [], chatT: 2.2 };
      hop = { x: at, y: n.y, t: 0.42, secs: 0.42, shirt: n.who.shirt };
      topMult = Math.max(topMult, mult); if (mult >= 1.995) doubleOK = true;
      stamp = { s: KV.inr(fare), sub: over ? 'KAAT DIYA' : tight ? 'PAKKA!' : 'DONE', color: over ? '#ff8a7a' : tight ? '#f5b700' : '#7be3ad', t: 1.2 };
      say(over ? P(CUTDOWN).replace('{m}', KV.inr(fare)) : tight ? P(PERFECT) : P(SEALED), 2);
      if (tight) { const tip = HG.perfectTip * tipX; earn(tip, true); float('+' + KV.inr(tip) + ' perfect', '#f5b700'); spray(18, at, poleY(n.f), { v: 190, t: 0.7, r: 4, color: ['#f5b700', '#fff1cf', '#e8327c'], road: false, sq: true }); KV.sfx('coin'); }
      else KV.sfx(over ? 'bad' : 'good');
    }
    function walkOff() {
      const n = endHaggle(), at = n.side ? 320 : 40; refused++; banner(P(REJECTS), 2); KV.sfx('bad'); shake = 0.2;
      spray(10, at, n.y - 40, { a0: -2.8, a1: -0.3, v: 120, t: 0.7, r: 8, color: ['#fff1cf', '#ff8a7a'], grow: 10 });
      walkers.push({ x: at, y: n.y, shirt: n.who.shirt, cross: true });
      paxT = R(C.passenger.wait[0], C.passenger.wait[1]);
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
        walkers.push({ x: ride.drop === 0 ? 46 : 314, y: AY, shirt: ride.who.shirt, from: x, t: 0.4 });
        if (clean && lives < maxLives && !endless) { lives++; mend = 1.2; float('Auto repaired +1', '#7be3ad'); }
        if (streak > 1) float('Smooth ride x' + streak, '#7be3ad');
      }
      ride = null; bubble.t = 0; hop = null; sqv += 2;
      spray(12, x, AY - 10, { v: 170, t: 0.7, r: 4, color: ['#f5b700', '#ffe08a'], sq: true });
      if (done) tank = Math.min(1, tank + C.cng.perRide);
      paxT = R(C.passenger.wait[0], C.passenger.wait[1]);
    }

    function crash(o) {
      o.hit = true; inv = C.invuln; boostT = 0; chain = 0; sqv += 5; vx += (x < o.x ? -1 : 1) * 160;
      spray(16, (x + o.x) / 2, AY - 18, { v: 230, t: 0.6, r: 5, color: o.type === 'puddle' ? ['#bfe6f2', '#5d93aa'] : ['#f5b700', '#1e8e5a', '#6f6a55', '#fff1cf'], sq: o.type !== 'puddle' });
      if (neg) { neg.base -= HG.crashDrop; neg.line = 'Chalana aata bhi hai?'; }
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

    // close cuts, squeezes and jumps: small tip, chained for more, and it fills the CNG tank
    function flair(o, label, color) {
      chain = chainT > 0 ? Math.min(chain + 1, C.cut.chainMax) : 1; chainT = C.cut.chainSeconds; cuts++;
      const got = C.cut.reward * chain; earn(got, true); tank = Math.min(1, tank + C.cng.perCut);
      float(label + ' +' + KV.inr(got) + (chain > 1 ? ' x' + chain : ''), color || '#fff1cf'); KV.sfx('coin');
      spray(7, (x + o.x) / 2, AY, { v: 170, t: 0.35, r: 3, color: ['#fff1cf', '#f5b700'] });
    }
    function launch(v, o) {
      o.hit = true; vz = v * (boostT > 0 ? 1.12 : 1); z = 0.1; flying = true; sqv -= v / 70;
      tone(180, 420, 0.22, 0.06); spray(8, x, AY + 22, { a0: 0.4, a1: 2.7, v: 120, t: 0.45, r: 6, color: '#cbbd9d', grow: 10 });
    }
    function land() {
      z = 0; flying = false; sqv += Math.min(5.5, -vz / 55); if (vz < -200) { shake = 0.14; if (ride && !ride.ask) say(P(OOF), 1.8); }
      vz = 0; tone(150, 60, 0.12, 0.09);
      spray(12, x, AY + 18, { v: 130, t: 0.5, r: 7, color: T.rain ? '#9fc6d4' : '#cbbd9d', grow: 12 });
    }
    // everything that keeps the auto feeling like a thing with weight
    function motion(dt, d) {
      const to = aim != null ? aim : L[lane], air = flying ? C.steer.airStiff : 1, steps = Math.ceil(dt / 0.012), h = dt / (steps || 1);
      for (let i = 0; i < steps; i++) {
        vx += ((to - x) * stiff * air - vx * damp * Math.sqrt(air)) * h; x += vx * h;
        sqv += (-sq * 320 - sqv * 13) * h; sq = KV.clamp(sq + sqv * h, -0.3, 0.34);
        if (flying) { vz -= C.air.gravity * h; z += vz * h; if (z <= 0) land(); }
      }
      x = KV.clamp(x, 80, 280);
      const slip = Math.abs(vx);
      if (!flying && (dustT -= dt) <= 0 && (slip > 150 || T.rain)) {
        dustT = 0.03; const col = T.rain ? 'rgba(191,230,242,.8)' : 'rgba(203,189,157,.8)';
        for (const s of [-15, 15]) spray(1, x + s, AY + 20, { a0: 1, a1: 2.1, v: 60, t: slip > 150 ? 0.45 : 0.22, r: slip > 150 ? 6 : 3, color: col, grow: 9 });
      }
      if ((puffT -= dt) <= 0) {
        puffT = boostE > 0.3 ? 0.02 : lives === 1 ? 0.09 : 0.22;
        spray(1, x - 6, AY + 28, { a0: 1.2, a1: 1.9, v: boostE > 0.3 ? 200 : 40, t: boostE > 0.3 ? 0.4 : 0.6, r: boostE > 0.3 ? 8 : 5, color: boostE > 0.3 ? ['#7be3ad', '#fff1cf', '#35b37a'] : lives === 1 ? '#2a2a2a' : 'rgba(120,120,120,.6)', grow: boostE > 0.3 ? -8 : 10, road: boostE < 0.3 });
      }
      for (const b of bits) { b.t -= dt; b.x += b.vx * dt; b.y += b.vy * dt + (b.road ? d : 0); b.vx *= 1 - 2 * dt; b.vy *= 1 - 2 * dt; b.r = Math.max(0.2, b.r + b.grow * dt); }
      if (bits.length) bits = bits.filter(b => b.t > 0);
      for (const s of streaks) { s.y += d * s.f; if (s.y > H + 60) { s.y = -80 - Math.random() * 200; s.x = Math.random() < 0.5 ? 6 + Math.random() * 56 : 298 + Math.random() * 56; } }
      if (hop && (hop.t -= dt) <= 0) { hop = null; sqv += 3.2; }
      if (stamp && (stamp.t -= dt) <= 0) stamp = null;
    }

    function updateRide(dt, d) {
      ride.left -= d / C.pxPerMeter;
      if (ride.left <= 0) return pay(1);
      const a = ride.ask;
      if (a) {
        a.t -= dt;
        if (a.fake != null && C.ask.seconds - a.t >= C.ask.fakeAfter) { a.lane = a.fake; a.fake = null; KV.sfx('tap'); say(P(FAKE_FIX).replace(/\{b\}/g, LANE_NAME[a.lane]), a.t); }
        if (a.fake == null && lane === a.lane && Math.abs(x - L[lane]) < 22) {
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
      neg = null;
      if (ride && !broke) money += Math.round(ride.fare * (1 - ride.left / ride.total));
      // ----- bank it -----
      const s = save, had = Object.assign({}, s.ach), B = C.badge;
      s.hag = Math.min(99, haggles); s.cng = Math.min(99, boosts);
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
        three: s.stars.filter(v => v === 3).length >= B.threeStars, bharat: cleared(s) === N, daily: s.days >= B.dailyDays, raat: endless && money >= B.endless, udan: cowJump, cuts: cuts >= B.cuts };
      ACH.forEach(a => { if (won[a.id]) s.ach[a.id] = true; });
      const fresh = ACH.filter(a => s.ach[a.id] && !had[a.id]).map(a => a.name);
      persist(s);
      note = (broke ? 'Auto broke down at ' + clockText() + '. Mechanic bola: \u201ckal aana\u201d. ' : endless ? '' : 'Shift over. Meter band, ghar chalo. ') + near +
        (fresh.length ? ' New badge: ' + fresh.join(', ') + '.' : '');
      const hint = nextUnlock(s, C.upgrades);
      api.end({
        score: money, display: KV.inr(money), title: TITLES[tier], blurb: BLURBS[tier], note, stars, sub, nextLabel,
        stats: [['Rides completed', rides], ['Passengers who walked off', refused], ['Tips and close cuts', KV.inr(extras)], ['Best haggle', topMult ? topMult.toFixed(1) + 'x meter' : 'None'], ['Best smooth-ride streak', bestStreak],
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
      if (press) { press.t += dt; if (!neg && !press.drag && !press.up && !press.tapped && !press.pull && press.t * 1000 >= C.steer.holdMs) tapSteer(); }
      inv -= dt; hornCd -= dt; bubble.t -= dt; chainT -= dt; boostT -= dt;
      const want = mix(T.speed, k());
      speed = Math.min(want, speed + 30 * dt);
      boostE += ((boostT > 0 ? 1 : 0) - boostE) * Math.min(1, dt * 9);
      pace += ((boostT > 0 ? C.cng.mult : neg ? HG.pace : 1) - pace) * Math.min(1, dt * 7);
      const d = speed * pace * dt; scroll += d;
      motion(dt, d);
      if (neg) updateHaggle(dt, d);

      if ((nextRow -= d) <= 0) { nextRow = mix(T.gap, k()) * R(0.85, 1.25); spawnRow(); }
      let old = false;
      for (const o of obs) {
        o.y += d * o.f;
        if (o.y > H + 120) old = true;
        if (o.gone) { o.x += o.vx * 190 * dt; continue; }
        if (o.type === 'scooty') {
          if (o.turn != null && o.y > C.scooty.blinkAt && (o.blink += dt) > C.scooty.blinkSeconds) { o.lane = o.turn; o.turn = null; }
          if (o.turn == null) o.x += KV.clamp(L[o.lane] - o.x, -C.scooty.slide * dt, C.scooty.slide * dt);
        }
        if (o.hit) continue;
        const dx = Math.abs(o.x - x), dy = Math.abs(o.y - AY);
        if (!solid(o)) {
          if (!flying && (o.type === 'breaker' ? dy < 14 : dx < o.w / 2 + 4 && dy < o.h / 2)) launch(o.type === 'breaker' ? C.air.breaker : C.air.ramp, o);
          continue;
        }
        const level = dy < o.h / 2 + 20, gap = dx - o.w / 2 - C.body, low = LOW.includes(o.type);
        if (level && inv > 0) o.stale = true;
        if (level && gap < 0 && low && (z > C.air.clear || o.flew)) { o.flew = true; if (z < C.air.clear) { z = C.air.clear; vz = Math.max(vz, -30); flying = true; } continue; }
        if (level && gap < 0 && boostT > 0 && (o.type === 'pothole' || o.type === 'puddle')) { o.stale = true; continue; }
        if (inv <= 0 && level && gap < 0) { crash(o); if (ended) return; }
        else if (level) o.gap = Math.min(o.gap == null ? 99 : o.gap, gap);
        else if (o.y - o.h / 2 > AY + 20 && !o.passed) {
          o.passed = true;
          if (o.flew) { flair(o, FLY[o.type] || FLY.def, '#7be3ad'); if (o.type === 'cow') cowJump = true; }
          else if (!o.stale && (o.cut || o.gap < C.cut.gap)) flair(o, KV.pick(CUTS));
        }
      }
      if (old) obs = obs.filter(o => o.y <= H + 120);
      for (const c of coins) {
        c.y += d;
        if (!c.got && z > C.air.clear && Math.abs(c.x - x) < 28 && Math.abs(c.y - AY) < 24) { c.got = true; earn(C.air.coin, true); spray(5, c.x, AY - z, { v: 120, t: 0.4, r: 3, color: ['#f5b700', '#fff1cf'], sq: true }); KV.sfx('coin'); }
      }
      if (coins.length && (coins[0].y > H || coins[0].got)) coins.shift();
      for (const w of walkers) { w.y += d; if (w.t > 0) w.t -= dt; }
      if (walkers.length && walkers[0].y > H + 30) walkers.shift();

      if (!pax && !ride && !cue && !neg && (paxT -= dt) <= 0) {
        const sides = [0, 2].filter(s => !obs.some(o => solid(o) && inLane(o, s) && !o.gone && (o.f < 1 ? o.y < AY : o.y < 150)));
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
        if (Math.abs(pax.y - AY) < C.passenger.pickupHalf && lane === pax.side && Math.abs(x - L[lane]) < 24 && !flying && !obs.some(o => o.type === 'ramp' && !o.hit && o.y < AY)) startHaggle();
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
      const lean = KV.clamp(vx / 1100, -0.34, 0.34), up = z * 0.62 + boostE * 10, big = 1 + z / 230 + boostE * 0.04;
      ctx.fillStyle = 'rgba(0,0,0,' + (0.3 - Math.min(0.15, z / 500)) + ')'; ctx.beginPath(); ctx.ellipse(x + 2 + z * 0.25, AY + 4 + z * 0.12, 20 + z * 0.08, 30 + z * 0.05, lean, 0, 7); ctx.fill();
      if (inv > 0 && Math.floor(clockT * 14) % 2) ctx.globalAlpha = 0.4;
      ctx.save(); ctx.translate(x, AY - up); ctx.rotate(lean + (neg && neg.pull ? Math.sin(clockT * 40) * 0.015 : 0)); ctx.transform(1, 0, -lean * 0.45, 1, 0, 0); ctx.scale(big * (1 + sq), big * (1 - sq));
      D.rr(ctx, -19, 8, 6, 14, 2, '#111'); D.rr(ctx, 13, 8, 6, 14, 2, '#111');
      ctx.save(); ctx.translate(0, -26); ctx.rotate(lean * 1.6); D.rr(ctx, -3, -5, 6, 10, 2, '#111'); ctx.restore();
      if (ups.bumper) D.rr(ctx, -17, -27, 34, 5, 2, '#c9d2d6');
      D.rr(ctx, -16, -24, 32, 50, 9, '#f5b700');
      D.rr(ctx, -16, 4, 32, 22, 7, '#1e8e5a');
      D.rr(ctx, -13, -18, 26, 26, 6, '#1b1a17');
      D.rr(ctx, -9, -22, 18, 6, 3, '#bfe6f2');
      if (ride && !hop) { ctx.fillStyle = ride.who.shirt; ctx.beginPath(); ctx.arc(0, 2, 8, 0, 7); ctx.fill(); ctx.fillStyle = '#c98a5a'; ctx.beginPath(); ctx.arc(0, 0, 5, 0, 7); ctx.fill(); }
      D.rr(ctx, -6, 18, 12, 5, 1, '#fff1cf');
      if (nimbu) { ctx.fillStyle = '#e9d94a'; ctx.beginPath(); ctx.arc(0, 30, 3.5, 0, 7); ctx.fill(); D.rr(ctx, -1.5, 33, 3, 7, 1, '#2f9e4f'); }
      if (lives < maxLives) { ctx.strokeStyle = 'rgba(27,26,23,.75)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-15, -14); ctx.lineTo(-9, -18); ctx.lineTo(-11, -11); ctx.lineTo(-5, -15); if (lives === 1) { ctx.moveTo(15, 12); ctx.lineTo(8, 15); ctx.lineTo(11, 20); ctx.lineTo(4, 23); } ctx.stroke(); }
      ctx.restore(); ctx.globalAlpha = 1;
      if (hop) {
        const t = 1 - hop.t / hop.secs, hx = hop.x + (x - hop.x) * t, hy = hop.y + (AY - hop.y) * t - Math.sin(t * Math.PI) * 60;
        ctx.save(); ctx.translate(hx, hy); ctx.rotate((x > hop.x ? 1 : -1) * t * 6.28); D.person(ctx, 0, 0, hop.shirt); ctx.restore();
      }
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
      if (o.type === 'breaker') {
        ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(60, oy - 4, 240, h / 2 + 8); D.rr(ctx, 62, oy - h / 2, 236, h, 7, '#2a2b2e');
        for (let i = 0; i < 9; i++) { ctx.fillStyle = i % 2 ? '#f5b700' : '#fff1cf'; ctx.beginPath(); ctx.moveTo(70 + i * 26, oy + h / 2 - 2); ctx.lineTo(82 + i * 26, oy + h / 2 - 2); ctx.lineTo(76 + i * 26, oy - h / 2 + 2); ctx.fill(); }
        return;
      }
      if (o.type === 'ramp') {
        ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.moveTo(ox - w / 2 - 6, oy - h / 2 + 10); ctx.lineTo(ox + w / 2 + 6, oy - h / 2 + 10); ctx.lineTo(ox + w / 2, oy + h / 2 + 3); ctx.lineTo(ox - w / 2, oy + h / 2 + 3); ctx.fill();
        ctx.fillStyle = '#c98f52'; ctx.beginPath(); ctx.moveTo(ox - w / 2 - 5, oy - h / 2); ctx.lineTo(ox + w / 2 + 5, oy - h / 2); ctx.lineTo(ox + w / 2, oy + h / 2); ctx.lineTo(ox - w / 2, oy + h / 2); ctx.fill();
        ctx.strokeStyle = '#8d5f30'; ctx.lineWidth = 1.5; ctx.beginPath(); for (const q of [-0.17, 0.17]) { ctx.moveTo(ox + w * q * 1.15, oy - h / 2); ctx.lineTo(ox + w * q, oy + h / 2); } ctx.stroke();
        D.rr(ctx, ox - w / 2 - 6, oy - h / 2 - 3, w + 12, 5, 2, '#fff1cf');
        for (let i = 0; i < 2; i++) { const cy = oy + 8 - i * 12 - (clockT * 24) % 12 * 0.4; ctx.strokeStyle = '#06222a'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(ox - 10, cy + 4); ctx.lineTo(ox, cy - 5); ctx.lineTo(ox + 10, cy + 4); ctx.stroke(); }
        return;
      }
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
      // auto health: a tab on top of the panel
      const tab = 34 + maxLives * 14;
      D.rr(ctx, 62, 534, tab, 18, 6, mend > 0 ? '#1e6b4a' : 'rgba(6,34,42,.92)'); D.text(ctx, 'AUTO', 68, 542, 8, '#f5b700', 'left', 800);
      for (let i = 0; i < maxLives; i++) D.rr(ctx, 92 + i * 14, 537, 11, 9, 3, i < lives ? '#35b37a' : '#5b3a3a');
      // CNG tank: fills with close cuts, a full one is a boost
      const full = tank >= 1, on = boostT > 0, fillT = on ? boostT / C.cng.seconds : tank;
      ctx.beginPath(); ctx.arc(CNG.x, CNG.y, CNG.r, 0, 7); ctx.fillStyle = '#24473f'; ctx.fill();
      ctx.save(); ctx.clip(); ctx.fillStyle = full || on ? '#35d08a' : '#2f9e6b'; ctx.fillRect(CNG.x - 28, CNG.y + 26 - 52 * fillT, 56, 60); ctx.restore();
      ctx.lineWidth = 3; ctx.strokeStyle = '#06222a'; ctx.stroke();
      if (full) { const t = (clockT * 1.4) % 1; ctx.beginPath(); ctx.arc(CNG.x, CNG.y, CNG.r + 2 + t * 7, 0, 7); ctx.strokeStyle = 'rgba(123,227,173,' + (1 - t) + ')'; ctx.stroke(); }
      ctx.strokeStyle = full ? '#06222a' : '#bfe6d2'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(CNG.x - 7, CNG.y - 6); ctx.lineTo(CNG.x, CNG.y - 13); ctx.lineTo(CNG.x + 7, CNG.y - 6); ctx.stroke();
      D.text(ctx, 'CNG', CNG.x, CNG.y + 6, 12, full ? '#06222a' : '#eafff4', 'center', 800);
      // horn
      const ready = hornCd <= 0;
      ctx.beginPath(); ctx.arc(HORN.x, HORN.y, HORN.r, 0, 7); ctx.fillStyle = ready ? '#f5b700' : '#6f6a55'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#06222a'; ctx.stroke();
      if (!ready) { ctx.beginPath(); ctx.moveTo(HORN.x, HORN.y); ctx.arc(HORN.x, HORN.y, HORN.r - 2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - hornCd / hornEvery)); ctx.closePath(); ctx.fillStyle = 'rgba(245,183,0,.55)'; ctx.fill(); }
      D.text(ctx, 'HORN', HORN.x, HORN.y + 1, 12, '#06222a', 'center', 800);
      if (ready && obs.some(o => honkable(o) && live(o) && o.lane === lane && o.y > 0 && o.y < AY - 40)) {
        const t = (clockT * 2.2) % 1; ctx.beginPath(); ctx.arc(HORN.x, HORN.y, HORN.r + 2 + t * 10, 0, 7); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,241,207,' + (1 - t) + ')'; ctx.stroke();
      }
      // passenger strip: a speech bubble whenever somebody is talking
      const talk = neg ? neg.line : ride && bubble.t > 0 ? bubble.s : '', tx = neg ? (neg.side ? 306 : 54) : KV.clamp(x, 84, 276);
      if (talk) {
        ctx.fillStyle = '#fff1cf'; ctx.beginPath();
        if (neg) { ctx.moveTo(neg.side ? 290 : 70, 548); ctx.lineTo(tx, 536); ctx.lineTo(neg.side ? 296 : 64, 566); } else { ctx.moveTo(tx - 8, 549); ctx.lineTo(tx, 535); ctx.lineTo(tx + 8, 549); }
        ctx.fill(); D.rr(ctx, 62, 546, 236, 50, 12, '#fff1cf');
        const hot = neg && neg.f > neg.lim;
        wrap(talk, 218, 13).forEach((ln, i, a) => D.text(ctx, ln, 180, (a.length === 1 ? 570 : 562) + i * 16, 13, hot ? '#b3202a' : ride && ride.ask ? '#8a4b00' : '#06222a', 'center', 800));
        if (neg) { D.rr(ctx, 74, 590, 212, 3, 1.5, 'rgba(6,34,42,.18)'); D.rr(ctx, 74, 590, Math.max(1, 212 * neg.t / neg.secs), 3, 1.5, '#e8327c'); }
        else D.rr(ctx, 74, 590, Math.max(3, 212 * (1 - ride.left / ride.total)), 3, 1.5, '#35b37a');
        return;
      }
      D.rr(ctx, 62, 546, 236, 50, 8, 'rgba(6,34,42,.92)');
      if (ride) {
        D.text(ctx, ride.place.toUpperCase() + ' \u00b7 ' + km(ride.left), 70, 557, 9, '#f5b700', 'left', 800);
        D.rr(ctx, 214, 554, 76, 6, 3, 'rgba(255,241,207,.25)'); D.rr(ctx, 214, 554, Math.max(4, 76 * (1 - ride.left / ride.total)), 6, 3, '#35b37a');
        wrap('Drop on the ' + (ride.drop === 0 ? 'LEFT' : 'RIGHT') + ' kerb, in the green box.', 220, 12).forEach((ln, i, a) => D.text(ctx, ln, 70, (a.length === 1 ? 578 : 572) + i * 13, 12, '#7be3ad', 'left', 700));
      } else {
        const s = pax || cue ? 'Savaari on the ' + ((pax || cue).side === 0 ? 'LEFT' : 'RIGHT') + '. Get into that lane.' : !steered ? (touch ? 'Drag to steer, or tap a side.' : 'Left and Right arrows steer. Space honks.') : 'Khaali. Look for a waving savaari.';
        D.text(ctx, 'METER: FOR HIRE' + (streak > 0 ? ' \u00b7 SMOOTH STREAK x' + streak : ''), 70, 557, 9, '#f5b700', 'left', 800);
        wrap(s, 220, 12).forEach((ln, i, a) => D.text(ctx, ln, 70, (a.length === 1 ? 578 : 572) + i * 13, 12, '#fff1cf', 'left', 700));
      }
    }

    // ----- the kerb: a running passenger, a rope and the fare tag being hoisted up a pole -----
    const poleY = f => 432 - 330 * (Math.min(f, HG.max) - 1) / (HG.max - 1);
    function bigFace(cx, cy, r, who, mood, heat) {
      const skin = heat > 0 ? '#e0603f' : mood > 0.72 ? '#d58152' : '#c98a5a', id = who.id, ink = '#1d1410', shut = Math.sin(clockT * 1.7) > 0.985;
      ctx.lineCap = 'round';
      if (id === 'aunty') { ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(cx, cy - r - 2, r * 0.42, 0, 7); ctx.fill(); }
      ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(cx, cy - 1.5, r + 1.5, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
      ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
      ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI * 1.12, Math.PI * 1.88); ctx.fill();
      if (id === 'student') { D.rr(ctx, cx - r - 1, cy - r - 1, r * 2 + 2, r * 0.62, 5, '#35b37a'); D.rr(ctx, cx - r - 5, cy - r * 0.55, r * 1.6, 3.5, 2, '#1e8e5a'); }
      if (id === 'shaadi') { ctx.fillStyle = '#e8327c'; ctx.beginPath(); ctx.ellipse(cx, cy - r * 0.72, r * 1.12, r * 0.5, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#f5b700'; ctx.lineWidth = 2.5; for (const q of [-0.6, 0, 0.6]) { ctx.beginPath(); ctx.moveTo(cx + q * r - 4, cy - r * 0.42); ctx.lineTo(cx + q * r + 5, cy - r * 1.05); ctx.stroke(); } ctx.fillStyle = '#f5b700'; ctx.beginPath(); ctx.arc(cx, cy - r * 0.72, 3, 0, 7); ctx.fill(); }
      if (id === 'newbie') { D.rr(ctx, cx - r, cy - r * 0.62, r * 2, 4, 2, '#4a7bd0'); }
      if (id === 'aunty') { ctx.fillStyle = '#c9302c'; ctx.beginPath(); ctx.arc(cx, cy - r * 0.34, 2.2, 0, 7); ctx.fill(); }
      const ex = r * 0.4, ey = cy - 1, frown = heat > 0 ? 1 : mood;
      if (id === 'vip') { D.rr(ctx, cx - r * 0.82, ey - 4, r * 0.72, 7, 3, '#0b0b0b'); D.rr(ctx, cx + r * 0.1, ey - 4, r * 0.72, 7, 3, '#0b0b0b'); ctx.strokeStyle = '#0b0b0b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - 3, ey - 2); ctx.lineTo(cx + 3, ey - 2); ctx.stroke(); }
      else for (const s of [-1, 1]) {
        if (shut) { ctx.fillStyle = ink; ctx.fillRect(cx + s * ex - 3, ey, 6, 1.5); } else { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx + s * ex, ey, heat > 0 ? 4.4 : 3.6, 0, 7); ctx.fill(); ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(cx + s * ex + (x > cx ? 1.2 : -1.2), ey, 1.8, 0, 7); ctx.fill(); }
        ctx.strokeStyle = ink; ctx.lineWidth = 2.2; const tl = (frown - 0.35) * 5; ctx.beginPath(); ctx.moveTo(cx + s * (ex + 4), ey - 6.5 - tl * 0.6); ctx.lineTo(cx + s * (ex - 3.5), ey - 6.5 + tl); ctx.stroke();
      }
      if (id === 'aunty') { ctx.strokeStyle = '#f5b700'; ctx.lineWidth = 1.4; for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(cx + s * ex, ey, 5.6, 0, 7); ctx.stroke(); } }
      const my = cy + r * 0.52, bend = 5 - frown * 9;                              // smile bends down in the middle, a frown bends up
      if (heat > 0) { ctx.fillStyle = '#5a1512'; ctx.beginPath(); ctx.ellipse(cx, my, r * 0.34, 2.5 + heat * 4, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(cx - r * 0.2, my - 2.5 - heat * 2, r * 0.4, 2); }
      else { ctx.strokeStyle = ink; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(cx - r * 0.38, my); ctx.quadraticCurveTo(cx, my + bend, cx + r * 0.38, my); ctx.stroke(); }
      if ((id === 'late' || mood > 0.8) && heat <= 0) { const t = (clockT * 1.3) % 1; ctx.fillStyle = 'rgba(191,230,242,' + (1 - t) + ')'; ctx.beginPath(); ctx.arc(cx + r * 0.85, cy - r * 0.5 + t * 14, 2.8, 0, 7); ctx.fill(); }
    }
    function drawHaggle() {
      const n = neg, right = n.side === 2, px = right ? 330 : 30, s = right ? 1 : -1, over = n.f > n.lim, mood = KV.clamp((n.f - 1) / (n.lim - 1), 0, 1), ly = poleY(n.lim), fy = poleY(n.f), tight = !over && n.lim - n.f <= HG.perfect;
      // pole: green is safe, gold is the sweet spot, red is where they walk
      D.rr(ctx, px - 15, 90, 30, 360, 8, 'rgba(6,34,42,.9)');
      ctx.save(); ctx.beginPath(); ctx.roundRect(px - 8, 97, 16, 343, 6); ctx.clip();
      ctx.fillStyle = '#2f9e6b'; ctx.fillRect(px - 8, 97, 16, 343);
      ctx.fillStyle = '#c9302c'; ctx.fillRect(px - 8, 97, 16, ly - 97);
      ctx.strokeStyle = 'rgba(255,241,207,.35)'; ctx.lineWidth = 3; for (let y = 92; y < ly; y += 11) { ctx.beginPath(); ctx.moveTo(px - 9, y + 8); ctx.lineTo(px + 9, y - 4); ctx.stroke(); }
      const gold = poleY(n.lim - HG.perfect); ctx.fillStyle = '#2f9e6b'; ctx.fillRect(px - 8, ly, 16, 304); ctx.fillStyle = '#f5b700'; ctx.fillRect(px - 8, ly, 16, gold - ly);
      ctx.restore();
      D.rr(ctx, px - 21, ly - 2.5, 42, 5, 2, over ? '#ff5a4a' : '#fff1cf');
      // rope: auto to hands, hands up to the tag
      const pulling = !!n.pull, tug = pulling ? 1 : 0, bob = Math.abs(Math.sin(clockT * 11)) * 5, by = n.y - bob, shakeX = over ? Math.sin(clockT * 70) * 2 : 0;
      const hx = px - s * 13, hy = by - 6, ax = x + (right ? 14 : -14), sag = pulling ? 2 + Math.sin(clockT * 50) * 2 : 22;
      ctx.strokeStyle = '#8a6a3c'; ctx.lineWidth = 4.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(ax, AY - 6 - z * 0.6); ctx.quadraticCurveTo((ax + hx) / 2, (AY - 6 + hy) / 2 + sag, hx, hy); ctx.moveTo(hx, hy); ctx.lineTo(px - s * 11, fy + 8); ctx.stroke();
      ctx.strokeStyle = '#e8cf9a'; ctx.lineWidth = 2; ctx.stroke();
      // the passenger, jogging along and leaning back into the rope
      ctx.save(); ctx.translate(px + shakeX, by); ctx.rotate(s * tug * (0.06 + mood * 0.2));
      const leg = Math.sin(clockT * 22) * 6; ctx.strokeStyle = '#1d1410'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-4, 12); ctx.lineTo(-5 + leg * 0.5, 22 + leg * 0.4); ctx.moveTo(4, 12); ctx.lineTo(5 - leg * 0.5, 22 - leg * 0.4); ctx.stroke();
      if (n.who.id === 'newbie') D.rr(ctx, s * 4 - 7, -10, 14, 22, 5, '#4a7bd0');
      D.rr(ctx, -10, -12, 20, 27, 7, n.who.shirt);
      if (n.who.id === 'late') { ctx.fillStyle = '#fff1cf'; ctx.beginPath(); ctx.moveTo(-2, -12); ctx.lineTo(2, -12); ctx.lineTo(3, 2); ctx.lineTo(0, 6); ctx.lineTo(-3, 2); ctx.fill(); }
      ctx.strokeStyle = '#c98a5a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-s * 7, -6); ctx.lineTo(-s * 14, -6); ctx.stroke();
      ctx.restore();
      bigFace(px + shakeX + s * tug * mood * 4, by - 29, 17 + n.heat * 3, n.who, mood, n.heat);
      // fare tag
      const pop = pulling ? 1.08 : 1;
      ctx.save(); ctx.translate(KV.clamp(px, 31, 329) + shakeX, fy); ctx.rotate(Math.sin(clockT * (over ? 45 : 6)) * (over ? 0.09 : 0.03)); ctx.scale(pop, pop);
      D.rr(ctx, -27, -11, 54, 22, 6, over ? '#ff5a4a' : tight ? '#f5b700' : '#fff1cf'); ctx.lineWidth = 2; D.rr(ctx, -27, -11, 54, 22, 6, null, '#06222a');
      D.text(ctx, KV.inr(n.meter * n.f), 0, 1, 14, '#06222a', 'center', 800); ctx.restore();
      // learn by doing: shown for the first few haggles only
      if (haggles < HG.hintRuns) {
        const p = 0.5 + 0.5 * Math.sin(clockT * 9), go = !n.pull, now = n.pull && n.lim - n.f < 0.2;
        if (go || now) {
          const cy = 104, r = go ? 34 + p * 8 : 46 - p * 6;
          ctx.fillStyle = now ? 'rgba(232,50,60,.85)' : 'rgba(6,34,42,.8)'; ctx.beginPath(); ctx.arc(180, cy, 32, 0, 7); ctx.fill();
          ctx.strokeStyle = now ? '#fff1cf' : '#f5b700'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(180, cy, r, 0, 7); ctx.stroke();
          D.text(ctx, now ? 'CHHODO' : 'HOLD', 180, now || touch ? cy + 1 : cy - 6, now ? 14 : 17, '#fff1cf', 'center', 800); if (!now && !touch) D.text(ctx, 'SPACE', 180, cy + 11, 11, '#f5b700', 'center', 800);
          D.banner(ctx, now ? 'Let go now!' : 'Hold to pull the fare up', W, 170);
        }
      }
    }
    function drawBit(b) {
      ctx.globalAlpha = Math.max(0, b.t / b.life); ctx.fillStyle = b.color;
      if (b.sq) { ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.t * 9); ctx.fillRect(-b.r, -b.r * 0.6, b.r * 2, b.r * 1.2); ctx.restore(); } else { ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7); ctx.fill(); }
      ctx.globalAlpha = 1;
    }
    function chip(px, a, b, color) {
      D.rr(ctx, px - 27, 50, 54, 40, 8, color); D.text(ctx, a, px, 62, 9.5, '#06222a', 'center', 800); D.text(ctx, b, px, 77, 11, '#06222a', 'center', 800);
    }
    function draw() {
      ctx.save();
      if (shake > 0 && !calm) ctx.translate((Math.random() * 10 - 5) * shake / 0.35, (Math.random() * 10 - 5) * shake / 0.35);
      if (boostE > 0.01 && !calm) { const s = 1 + boostE * 0.05; ctx.translate(180 + (x - 180) * 0.3, AY); ctx.scale(s, s); ctx.translate(-(180 + (x - 180) * 0.3), -AY); }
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
      if (target) {                                     // pickup lane glow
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

      for (const o of obs) if (!solid(o)) drawObs(o);
      for (const o of obs) if (solid(o)) drawObs(o);
      for (const c of coins) if (!c.got) {
        ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(c.x, c.y + 4, 6, 3, 0, 0, 7); ctx.fill();
        const cw = 2 + 6 * Math.abs(Math.sin(clockT * 5 + c.z)), cy = c.y - c.z * 0.62; ctx.fillStyle = '#f5b700'; ctx.strokeStyle = '#8a5a00'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(c.x, cy, cw, 8, 0, 0, 7); ctx.fill(); ctx.stroke();
      }
      for (const w of walkers) {
        const t = w.t > 0 ? 1 - w.t / 0.4 : 1, wx = w.from != null ? w.from + (w.x - w.from) * t : w.x;
        D.person(ctx, wx, w.y - (t < 1 ? Math.sin(t * Math.PI) * 34 : 0), w.shirt);
        if (w.cross) { ctx.strokeStyle = '#c9302c'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(wx - 5, w.y - 32); ctx.lineTo(wx + 5, w.y - 24); ctx.moveTo(wx + 5, w.y - 32); ctx.lineTo(wx - 5, w.y - 24); ctx.stroke(); }
      }
      for (const b of bits) if (b.road) drawBit(b);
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
      for (const b of bits) if (!b.road) drawBit(b);
      const rush = calm ? 0 : Math.min(0.5, Math.max(0, speed * pace - 230) / 420) + boostE * 0.3;
      if (rush > 0.02) {
        ctx.strokeStyle = 'rgba(255,250,235,' + rush + ')'; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath();
        for (const s of streaks) { ctx.moveTo(s.x, s.y); ctx.lineTo(s.x, s.y + 24 + rush * 90); }
        ctx.stroke();
      }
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
      if (neg) drawHaggle();
      if (stamp) {
        const t = 1.2 - stamp.t, s = t < 0.14 ? 2.1 - t * 7.8 : 1, y = 118; ctx.save(); ctx.globalAlpha = Math.min(1, stamp.t / 0.3); ctx.translate(180, y); ctx.rotate(-0.09); ctx.scale(s, s);
        D.rr(ctx, -66, -34, 132, 64, 10, 'rgba(6,34,42,.88)'); ctx.lineWidth = 3.5; D.rr(ctx, -66, -34, 132, 64, 10, null, stamp.color);
        D.text(ctx, stamp.s, 0, -9, 28, stamp.color, 'center', 800); D.text(ctx, stamp.sub, 0, 16, 12, '#fff1cf', 'center', 800); ctx.restore();
      }
      if (cue) { ctx.globalAlpha = 0.55 + 0.45 * pulse; chip(cue.side === 0 ? 30 : 330, 'SAVAARI', 'AHEAD', '#35b37a'); ctx.globalAlpha = 1; }
      if (ride && dropY <= -60) chip(ride.drop === 0 ? 30 : 330, 'DROP', ride.drop === 0 ? 'LEFT' : 'RIGHT', 'rgba(53,179,122,.9)');
      if (!steered && !neg) {
        ctx.globalAlpha = 0.5 + 0.4 * pulse; chevrons(70, 380, -1, '#fff1cf'); chevrons(290, 380, 1, '#fff1cf'); ctx.globalAlpha = 1;
        if (touch) { const fx = 180 + Math.sin(clockT * 3) * 60; ctx.fillStyle = 'rgba(255,241,207,.85)'; ctx.beginPath(); ctx.arc(fx, 400, 11, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(255,241,207,.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(fx, 400, 17, 0, 7); ctx.stroke(); }
        D.text(ctx, touch ? 'DRAG' : 'LEFT', 82, 414, 11, '#fff1cf', 'center', 800); D.text(ctx, touch ? 'DRAG' : 'RIGHT', 278, 414, 11, '#fff1cf', 'center', 800);
      } else if (boosts < 1 && tank >= 1 && !neg && !cue && !pax && !(ride && ride.ask) && clockT > 9) {
        const t = (clockT * 1.2) % 1; ctx.globalAlpha = 1 - t; ctx.strokeStyle = '#7be3ad'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.moveTo(166, 330 - t * 40 + i * 16); ctx.lineTo(180, 316 - t * 40 + i * 16); ctx.lineTo(194, 330 - t * 40 + i * 16); ctx.stroke(); }
        ctx.globalAlpha = 1; D.banner(ctx, touch ? 'Flick up for CNG boost' : 'Up arrow for CNG boost', W, 70);
      }
      for (const f of floats) { if (f.t <= 0) continue; ctx.globalAlpha = Math.min(1, f.t / 0.4); D.text(ctx, f.s, KV.clamp(f.x, 100, 260), f.y, 17, f.color, 'center', 800); ctx.globalAlpha = 1; }
      if (flash > 0 && !calm) { ctx.fillStyle = 'rgba(232,50,60,' + (0.4 * flash / 0.35) + ')'; ctx.fillRect(-8, -8, W + 16, H + 16); }
      ctx.restore();
      drawPanel();
      if (toast) D.banner(ctx, toast.s, W, 26);
    }

    banner(endless ? 'Raat bhar chalao. Mechanic so raha hai.' : mode === 'daily' ? 'Aaj ka route: ' + LV.city + '.' : LV.go, 2.6);
    if (hook) hook.auto = () => ({ lane, x, obs, pax, ride: !!ride, neg: neg ? { f: neg.f, lim: neg.lim, who: neg.who.id, held: neg.held, pull: neg.pull, heat: neg.heat } : null, ask: ride && ride.ask ? ride.ask.lane : null,
      drop: ride && ride.left * C.pxPerMeter < 520 ? ride.drop : null, lives, hornReady: hornCd <= 0, hornAll: !!ups.horn, money, clockT, extras, refused, topMult, tank, z, cuts, boosting: boostT > 0 });
    const loop = KV.loop(dt => { if (ended) return; update(dt); if (!ended && !(hook && hook.noDraw)) draw(); });
    return {
      stop() {
        ended = true; loop.stop(); keys.dispose(); neg = null;
        g.canvas.removeEventListener('pointerdown', onDown); g.canvas.removeEventListener('pointermove', onMove);
        g.canvas.removeEventListener('pointerup', onUp); g.canvas.removeEventListener('pointercancel', onUp); removeEventListener('blur', onBlur);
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
    tagline: 'Ten shifts across India, three lanes, zero rules. Swerve, jump, and tug the fare out of every savaari.',
    how: ['Drag to steer round potholes, buses and barricades. Honk at cows. Three hits and the auto is done.', 'Drive in the edge lane next to a waving passenger. They grab the rope and run alongside.', 'Hold to hoist the fare up the pole, let go before it hits the red. Every passenger has a different limit, and it moves. Push too long and they walk off.', 'Close cuts and ramp jumps tip you and fill the CNG tank. Flick up for a boost.', 'Stop at the DROP board for tips. Earn the goal to clear the shift. Savings buy upgrades in the garage.'],
    controls: 'Touch: drag or tap a side to steer, hold to pull the fare, flick up to boost, HORN to honk. Keys: Left and Right steer, hold Space to pull the fare, Up boosts, Space or H honks.',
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
