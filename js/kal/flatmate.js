window.KV_CONFIG['kal-flatmate'] = {
  days: 30,
  maxSeconds: 150,                      // no new slip is dealt after this; the one on the table still plays out
  easySlips: 4,                         // opening slips (after rent) of the very first month are the obvious ones
  tick: 3,                              // tick sound and blinking bar below this many seconds
  closeSeconds: 0.9,                    // beat between the last slip and the result screen
  feedback: { fair: 1.1, unfair: 3.4, skipAfter: 0.45 },   // verdict pause; tap/Enter skips once skipAfter has passed
  peace: { start: 100, max: 100, low: 30, fair: 4, unfair: 28, timeout: 20, graceSlips: 3, graceFactor: 0.5 },
  finale: { score: 2, peace: 1.5 },     // month end: the last slips are the trickier ones, worth double points and 1.5x the kalesh
  urgent: { time: 0.6, score: 2 },      // "due today" slips: shorter timer, double points
  golden: { chance: 0.35, score: 3 },   // rare "landlord uncle is watching" slip, once a month at most
  score: { exact: 100, speedBonus: 50, streakStep: 10, streakMax: 50, partial: 40, peacePoint: 3 },
  notesShown: 3,
  // One entry per month. timer: [first slip, last slip] seconds. packs: how many extra bill packs are in the deck; fresh: slips forced from the newest pack.
  // Twists: urgent (count of due-today slips), shuffle (cards change seats), big (peace multiplier on bills of bigAmount or more),
  // dark (habits vanish this many seconds into a slip), peaceStart / heal overrides, pool (one clock for the whole month, seconds).
  levels: [
    { slips: 14, timer: [13, 6.5], finale: 4, packs: 0 },
    { slips: 14, timer: [12, 6.2], finale: 4, packs: 1, fresh: 5 },
    { slips: 15, timer: [11.5, 6], finale: 4, packs: 1, urgent: 4 },
    { slips: 15, timer: [11.5, 5.8], finale: 4, packs: 1, urgent: 2, shuffle: true },
    { slips: 16, timer: [11, 5.6], finale: 5, packs: 2, fresh: 5, urgent: 2, big: 1.6, stars: [0.46, 0.66, 0.84] },
    { slips: 16, timer: [11, 5.4], finale: 5, packs: 2, urgent: 3, dark: 2.6, stars: [0.5, 0.68, 0.86] },
    { slips: 16, timer: [10.5, 5.2], finale: 5, packs: 2, urgent: 3, peaceStart: 60, heal: 2, stars: [0.56, 0.72, 0.9] },
    { slips: 17, timer: [10.5, 5], finale: 5, packs: 3, fresh: 5, urgent: 3, pool: 86, stars: [0.56, 0.72, 0.9] },
    { slips: 17, timer: [10, 4.8], finale: 6, packs: 3, urgent: 4, shuffle: true, big: 1.6, stars: [0.58, 0.75, 0.93] },
    { slips: 18, timer: [9.5, 4.6], finale: 6, packs: 3, urgent: 4, shuffle: true, dark: 2.4, big: 1.6, stars: [0.55, 0.75, 0.95] }
  ],
  bigAmount: 1500,
  stars: [0.42, 0.63, 0.82],            // share of the month's par score needed for 1, 2 and 3 stars (later months override with their own `stars`)
  parSpeed: 0.7,                        // par assumes this much of the speed bonus on every slip
  fund: { perPoints: 20, perStar: 25, endless: 30 },   // flat fund earned: score / perPoints + stars * perStar (endless: score / endless)
  ups: {
    board: { cost: 120, secs: 1.5 },    // extra seconds on every slip (pool months get secs * slips / 2)
    app: { cost: 200, forgive: 1 },     // unfair splits forgiven per month
    chai: { cost: 280, heal: 3 },       // extra peace per fair split
    sticky: { cost: 380, after: 3.2 },  // seconds before one non-payer is crossed out
    jar: { cost: 500, max: 100 },       // streak bonus cap
    noodles: { cost: 650, below: 25, gain: 30 }   // once a month, peace under `below` gets `gain` back
  },
  endless: { unlockAfter: 3, timer: [10, 3.6], shrink: 0.16, heat: 0.035, heal: 2, urgentEvery: 5, packs: 3, titles: [9000, 5500, 3000] },
  daily: { slips: 14, timer: [11, 5.5], finale: 4, packs: 3, urgent: 3 },
  ach: { streak: 10, fast: 5, fastSecs: 2.2, close: 15, endless: 30, days: 3 },
  titles: [3000, 2200, 1300]            // score thresholds for the top three titles in daily and endless
};
KV.stretch(KV_CONFIG['kal-flatmate'], KV_CONFIG.site.readPace, [
  'maxSeconds', 'feedback.unfair', 'levels.*.timer', 'levels.*.dark', 'levels.*.pool', 'ups.board.secs', 'ups.sticky.after', 'endless.timer', 'endless.shrink', 'daily.timer'
]);

(function () {
  const KV = window.KV;
  const B = 0, M = 1, K = 2, T = 3, ALL = [B, M, K, T];
  const MATES = [
    { name: 'Bunty', habits: ['AC at 18 all night', 'Daily dinner order'] },
    { name: 'Meenal', habits: ['Has the cook', 'Gym at 6 am'] },
    { name: 'Kabir', habits: ['WFH, gamer', 'Never buys milk'] },
    { name: 'Tara', habits: ['Always travelling', '6 chais a day'] }
  ];
  // t: title, a: amount, c: clue, w: who should fairly pay, y: why, e: easy enough for the opening slips
  const SLIPS = [
    { t: 'Wifi bill', a: 1200, c: 'Four phones, three laptops, one smart bulb nobody admits to buying.', w: ALL, y: 'Everyone is on the wifi.', e: 1 },
    { t: 'Society maintenance', a: 3200, c: 'Lift, security, and a notice about slippers outside the door.', w: ALL, y: 'Charged per flat, not per person.', e: 1 },
    { t: 'Bai for common areas', a: 1600, c: 'Hall, kitchen, bathrooms. Everybody\u2019s mess, nobody\u2019s fault.', w: ALL, y: 'Common areas, common bill.', e: 1 },
    { t: 'Water cans', a: 480, c: 'Twelve 20-litre cans at \u20b940. Everyone drinks water. Allegedly.', w: ALL, y: 'All four drink it.', e: 1 },
    { t: 'Fridge repair', a: 1500, c: 'It gave up under the weight of everyone\u2019s leftovers.', w: ALL, y: 'Everyone\u2019s dabbas were in there.' },
    { t: 'Bijli bill, base units', a: 1800, c: 'Fans, lights, fridge, geyser. The AC units are on a separate slip.', w: ALL, y: 'Fans, lights and geyser are shared.' },
    { t: 'Water purifier service', a: 900, c: 'The filter was last changed two tenants ago.', w: ALL, y: 'Same water, same filter, all four.' },
    { t: 'Tanker water, summer', a: 1000, c: 'Borewell dried up in April. Society split the tanker per flat.', w: ALL, y: 'Per-flat charge, so all four.' },
    { t: 'Diwali cleaning', a: 2000, c: 'Two bhaiyas, one day, fans to floor. Even the loft got opened.', w: ALL, y: 'The whole flat got cleaned.', e: 1 },
    { t: 'Broker\u2019s renewal fee', a: 4000, c: 'He did nothing all year, then showed up with the 11-month agreement.', w: ALL, y: 'All four names are on the agreement.' },
    { t: 'Dustbin bags and phenyl', a: 260, c: 'From the kirana downstairs. Put on the flat\u2019s khata.', w: ALL, y: 'Household supplies, all four.' },
    { t: 'Bhookh Express dinner', a: 640, c: 'One biryani, one cold drink, one person. Like every night.', w: [B], y: 'Bunty is the daily dinner order.', e: 1 },
    { t: 'Bijli bill, AC units', a: 2100, c: 'One room ran the AC at 18 degrees with a blanket on.', w: [B], y: 'Only Bunty runs the AC all night.', e: 1 },
    { t: 'Duplicate key', a: 150, c: 'Bunty lost his. Third time this year.', w: [B], y: 'His key, his \u20b9150.', e: 1 },
    { t: 'Midnight dessert order', a: 380, c: 'Gulab jamun at 12:40 am, same account as the daily biryani.', w: [B], y: 'Same Bhookh Express account: Bunty.' },
    { t: 'AC gas refill', a: 1800, c: 'Technician said the compressor \u201chas not rested since March\u201d.', w: [B], y: 'The all-night AC is Bunty\u2019s.' },
    { t: 'Cook\u2019s salary', a: 3000, c: 'Didi makes one tiffin. Three flatmates have never met her.', w: [M], y: 'Only Meenal eats what the cook makes.', e: 1 },
    { t: 'Chota Basket sabzi', a: 1150, c: 'Bhindi, atta, dal for the tiffin. Everyone else lives on delivery and vibes.', w: [M], y: 'Ration for Meenal\u2019s tiffin.', e: 1 },
    { t: 'Mixer repair', a: 900, c: 'Someone crushed ice for a protein shake at 5:45 am, before the gym.', w: [M], y: 'The 6 am gym person: Meenal.' },
    { t: 'Geyser timer switch', a: 550, c: 'Burnt out. It was coming on at 5:30 every morning for one early bath.', w: [M], y: 'Only Meenal is up before 6.' },
    { t: 'Milk, six packets', a: 180, c: 'Tara bought it for her chai. All six went into one man\u2019s cold coffee. \u201cBorrowed.\u201d', w: [K], y: 'Kabir never buys milk, he only finishes it.' },
    { t: 'Wifi speed upgrade', a: 500, c: '300 Mbps, needed \u201cfor work\u201d. The work has a leaderboard.', w: [K], y: 'The upgrade is for Kabir\u2019s gaming.', e: 1 },
    { t: 'Daytime power units', a: 950, c: 'PC, monitor and fan, 10 to 6, while the other three were out.', w: [K], y: 'Only Kabir is home all day.' },
    { t: 'Gaming chair delivery', a: 300, c: 'Delivery and assembly charge. The box is still in the hall.', w: [K], y: 'One gamer in this flat: Kabir.', e: 1 },
    { t: 'Inverter battery water', a: 240, c: 'Three power cuts, and one person could not let the match disconnect.', w: [K], y: 'The inverter ran Kabir\u2019s PC.' },
    { t: 'Chai patti and sugar', a: 280, c: 'One person drinks six cups a day. The rest tried it once.', w: [T], y: 'Six cups a day is Tara.', e: 1 },
    { t: 'Udan Cab to airport, 5 am', a: 700, c: 'Work trip. The suitcase wheels woke up the whole flat.', w: [T], y: 'Tara is the one who travels.', e: 1 },
    { t: 'Courier holding fee', a: 200, c: 'Parcel sat with the guard for two weeks. Owner was out of town. Again.', w: [T], y: 'Out of town again: Tara.' },
    { t: 'Adrak and elaichi', a: 160, c: 'A quarter kilo of ginger a week. Nobody cooks. Something is being brewed.', w: [T], y: 'It all goes into Tara\u2019s chai.' },
    { t: 'Gas cylinder', a: 1100, c: 'The stove sees exactly two things: the cook\u2019s tiffin and endless chai.', w: [M, T], y: 'Tiffin is Meenal, chai is Tara.' },
    { t: 'Balcony plants', a: 450, c: 'Meenal and Tara\u2019s \u201cgarden project\u201d. The tulsi survived. The rest did not.', w: [M, T], y: 'Their project, their pots.', e: 1 },
    { t: 'Match-night snacks', a: 1800, c: 'Bunty and Kabir hosted the final. Meenal was at the gym, Tara in Pune.', w: [B, K], y: 'Only the two hosts ate.', e: 1 },
    { t: '2 am pizza', a: 900, c: 'One came out of the AC room, one paused the game. Two pizzas.', w: [B, K], y: 'AC room is Bunty, game is Kabir.' },
    { t: 'Ice cream tub', a: 400, c: 'Meenal\u2019s cheat day. Kabir \u201cjust tasted\u201d half of it.', w: [M, K], y: 'Half a tub is not tasting, Kabir.', e: 1 },
    { t: 'Cold coffee sachets', a: 360, c: 'One box. The gamer and the dinner-order guy finished it in four days.', w: [B, K], y: 'Gamer is Kabir, dinner orders are Bunty.' },
    { t: 'Natakflix subscription', a: 650, c: 'Three profiles: Bunty, Meenal, Kabir. Tara says she has no time.', w: [B, M, K], y: 'Three profiles, three payers.', e: 1 },
    { t: 'House party cleanup', a: 800, c: 'Tara was travelling. The other three danced till the neighbours called.', w: [B, M, K], y: 'Tara was not even in the city.', e: 1 },
    { t: 'Sunday dinner order', a: 1350, c: 'Bunty ordered for everyone at home. Tara\u2019s flight was delayed.', w: [B, M, K], y: 'Tara was stuck at the airport.' },
    { t: 'Mosquito bat and coils', a: 420, c: 'Bought in the week one room was locked and its owner was in Hyderabad.', w: [B, M, K], y: 'Tara was away that week.' },
    { t: 'Movie night tickets', a: 1200, c: 'Everyone went except Kabir, who had \u201ca ranked match\u201d.', w: [B, M, T], y: 'Kabir stayed home with his match.', e: 1 },
    { t: 'Chai-samosa evening', a: 320, c: 'Tara made chai. Meenal and Bunty got samosas. Kabir was on a call.', w: [B, M, T], y: 'Kabir was on a call, ate nothing.' },
    { t: 'Brunch, Indiranagar', a: 2400, c: 'Three went. One said \u201cfive minutes\u201d and stayed in the lobby of his game.', w: [B, M, T], y: 'The gamer, Kabir, never came.' }
  ];
  const RENT = { t: 'Rent, HSR 4BHK', a: 48000, c: 'Four rooms, same size. Landlord uncle wants it by the 5th. No discussion.', w: ALL, y: 'Same rooms, same rent.' };
  const HINTS = [
    'Everyone lives here, so tap <b>All four</b>, then <b>Split</b>.',
    'The clue points at someone. Match it to the <b>habits</b> on the cards.',
    'Tap only the people who used it. Fair and fast scores more.'
  ];
  const STARTERS = ['House rule: jiska kharcha, uska bill.', 'Whoever finished the achaar: we know.', 'Geyser OFF after bath. Please. \u2013 M', 'Guard bhaiya has a parcel. Whose?', 'Dahi is NOT common property.', 'Label your dabbas. Final warning.'];
  const NOTES = {
    fair: ['Sahi hisaab. The fridge is quiet.', 'Clean split. Koi shikayat nahi.', 'Fair. Suspiciously peaceful.', 'Hisaab barabar. Nobody slammed a door.', 'Paid on Hisaab Barabar in one go. Rare.', 'No voice notes sent. A good sign.', 'Group chat reacted with a thumbs up.'],
    over: ['{n}: \u201c{x} mera? Maine toh chhua bhi nahi.\u201d', '{n} wants a word about that {x}.', '{n} has started labelling the eggs.', '{n}: \u201cNo no, it\u2019s fine.\u201d It is not fine.', '{n} sent a 3-minute voice note about {x}.', '{n} is typing\u2026 still typing\u2026', '{n}: \u201c{x}? Screenshot bhejo, hisaab dikhao.\u201d'],
    under: ['\u201cKoi baat nahi, {n}. Hum hain na.\u201d \u2013 everyone else', 'Reminder: {n}\u2019s kharcha is not a group activity.', '{n} dodged {x}. The fridge remembers.', 'Thank you for sponsoring {n}. \u2013 Management', '{n}: \u201cNext time pakka.\u201d Saved {x}.', '{n} just reacted with a laughing face.'],
    timeout: ['Nobody did the hisaab. Split four ways. Nobody is happy.', 'Slip ignored. Sab barabar, sab naraaz.', 'Too slow. Landlord-style split: everyone pays.'],
    finale: ['Month end. Salary khatam, patience bhi. Sab double.', '28th. Everyone is broke and counting. Sab double.', 'Month-end hisaab. Har rupaya personal. Sab double.'],
    low: ['Flat meeting, Sunday 11 am. Attendance compulsory.', 'Someone has been seen on a flat-hunting group.']
  };
  const TITLES = [
    ['Hisaab Ka Devta', 'Every rupee accounted for. The flat wants you to file their ITR too.'],
    ['Fair-Share Manager', 'A few grumbles, zero door slams. You may keep the group admin rights.'],
    ['Adjust Kar Lo Bhai', 'Your favourite sentence is \u201cchhodo na, next month dekh lenge\u201d. The fridge disagrees.'],
    ['Reason the Group Went Silent', 'Three people are typing in a new group that does not have you in it.']
  ];

  // Extra bill packs, added to the deck as the months go by: monsoon, festive season, year end.
  const PACKS = [
    [
      { t: 'Bathroom seepage fix', a: 1400, c: 'The wall behind the geyser has grown a damp patch shaped like Karnataka.', w: ALL, y: 'Common wall, common bill.' },
      { t: 'Udan Cab surge, Silk Board', a: 540, c: 'Ten minutes of rain, fare tripled. One suitcase, one boarding pass.', w: [T], y: 'Airport run in the rain: Tara.' },
      { t: 'Indoor clothes stand', a: 650, c: 'Nothing has dried since Tuesday. All four rooms smell of damp towel.', w: ALL, y: 'Everyone\u2019s towels are on it.' },
      { t: 'Umbrella, third one', a: 350, c: 'The last two were left in autos. Needed for the 5:45 am walk to the gym.', w: [M], y: 'The 6 am gym walk is Meenal\u2019s.' },
      { t: 'UPS for the router', a: 1300, c: 'Power dips when it rains. Someone lost a ranked match and ordered this at 2 am.', w: [K], y: 'Ranked match means Kabir.' },
      { t: 'Pakoda and chai evening', a: 420, c: 'It rained. Tara made chai, Bunty ordered pakodas, Kabir paused his game. Meenal was at the gym.', w: [B, K, T], y: 'Meenal was at the gym, as always.' },
      { t: 'Mosquito mesh, all windows', a: 2200, c: 'Every window in the flat. The mosquitoes had started paying rent.', w: ALL, y: 'All four rooms got the mesh.' }
    ],
    [
      { t: 'Kaju katli, 1 kg', a: 1100, c: 'Bought \u201cfor guests\u201d. No guests came. The empty box was found in the AC room.', w: [B], y: 'The AC room is Bunty\u2019s.' },
      { t: 'Mithai for the neighbours', a: 800, c: 'One box for each neighbour who complained about the party.', w: ALL, y: 'The flat\u2019s apology, the flat\u2019s bill.' },
      { t: 'Tatkal tickets home', a: 1900, c: 'Three went home for the long weekend. One stayed: \u201cranked season ends this week\u201d.', w: [B, M, T], y: 'Kabir stayed back with his season.' },
      { t: 'Card night snacks', a: 950, c: 'Teen patti till 3 am. Meenal left at 9 for her morning gym. The other three played on.', w: [B, K, T], y: 'Meenal left before the first chips packet.' },
      { t: 'Rangoli colours and diyas', a: 300, c: 'Meenal and Tara did the doorstep. The boys \u201csupervised\u201d from the sofa.', w: [M, T], y: 'Their rangoli, their colours.' },
      { t: 'New doormat', a: 250, c: 'The old one did not survive the big cleaning.', w: ALL, y: 'One door, four pairs of feet.' }
    ],
    [
      { t: 'New Year terrace party', a: 3200, c: 'Everyone was there. Everyone denies making the playlist.', w: ALL, y: 'All four danced. There is video.' },
      { t: 'Goa trip advance', a: 6000, c: 'Three are going. Meenal has a 10K run that weekend.', w: [B, K, T], y: 'Meenal is running, not going.' },
      { t: 'Deposit cut: wall paint', a: 5000, c: 'Landlord uncle counted every nail hole in the hall. Twice.', w: ALL, y: 'Hall is common. So are the nail holes.' },
      { t: 'Room heater', a: 1700, c: 'Somebody runs the AC at 18 and then says the room is cold.', w: [B], y: 'AC at 18 is Bunty. So is the heater.' },
      { t: 'Protein powder, 2 kg', a: 2800, c: 'Delivered to the flat. Only one person here has seen a gym from the inside.', w: [M], y: 'The gym person is Meenal.' },
      { t: 'Steel flask, 1 litre', a: 700, c: 'So that the six cups a day can travel too.', w: [T], y: 'Six cups, always travelling: Tara.' }
    ]
  ];
  const MONTHS = [
    ['June', 'Move-in month', 'Tap who really used it, then Split. The last slips count double.'],
    ['July', 'Monsoon bills', 'New: leaks, surge fares and damp towels join the pile.'],
    ['August', 'Due today', 'New: \u201cDue today\u201d slips have a short fuse and pay double.'],
    ['September', 'Room swap', 'New: the four cards change seats after every slip.'],
    ['October', 'Festive season', 'New: big bills. Getting \u20b91,500 or more wrong hurts much more.'],
    ['November', 'Power cuts', 'New: the habits go dark a moment into each slip. Remember them.'],
    ['December', 'Appraisal season', 'New: tempers are short. Peace starts low and heals slowly.'],
    ['January', 'One clock', 'New: one clock for the whole month. Dawdle now, pay later.'],
    ['February', 'Short month', 'New: seat swaps and big bills together, and more due today.'],
    ['March', 'Lease renewal', 'Everything at once. The deposit is watching.']
  ];
  const UPS = [
    ['board', 'Fridge whiteboard', 'More time on every slip'],
    ['app', 'Hisaab Barabar Pro', 'First unfair split each month is forgiven'],
    ['chai', 'Sunday chai session', 'Fair splits heal more peace'],
    ['sticky', 'Habit stickers', 'One wrong flatmate gets crossed out'],
    ['jar', 'Streak jar', 'Streak bonus grows twice as high'],
    ['noodles', '1 am Noodles', 'Once a month, low peace bounces back']
  ];
  const ACH = [
    ['perfect', 'Hisaab Barabar', 'A month with every split fair'],
    ['streak', 'Dus Ka Dum', 'Ten fair splits in a row'],
    ['fast', 'UPI Se Tez', 'Five fair splits in a month, each in about two seconds'],
    ['close', 'Chalta Hai Champion', 'Clear a month with peace nearly gone'],
    ['ex', 'Ex-Flatmates', 'Let peace hit zero'],
    ['uncle', 'Uncle Approved', 'Get a landlord-uncle slip right'],
    ['daily', 'Roz Ka Hisaab', 'Play the daily hisaab on three days'],
    ['endless', 'Permanent Tenant', 'Sort thirty slips in one endless run'],
    ['lease', '11-Month Agreement', 'Finish all ten months'],
    ['deposit', 'Deposit Wapas', 'Three stars on every month']
  ];
  const LV = MONTHS.length, KEY = 'g:kal-flatmate:save';

  const names = list => list.length === 4 ? 'all four' : list.map(i => MATES[i].name).join(', ').replace(/, ([^,]*)$/, ' and $1');
  const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const shuffler = rnd => a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const num = n => Math.round(n).toLocaleString('en-IN');
  const today = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };

  // Saved progress. Anything missing, old or garbage falls back to a fresh flat.
  function load() {
    let r = null; try { r = KV.store.get(KEY, null); } catch (e) { /* fresh */ }
    if (!r || typeof r !== 'object' || Array.isArray(r)) r = {};
    const int = (v, lo, hi, d) => { v = Math.floor(Number(v)); return isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d; };
    const list = (a, hi) => MONTHS.map((_, i) => int(Array.isArray(a) ? a[i] : 0, 0, hi, 0));
    const flags = (o, defs) => { const out = {}; defs.forEach(([id]) => { if (o && typeof o === 'object' && o[id]) out[id] = 1; }); return out; };
    const dl = r.daily && typeof r.daily === 'object' ? r.daily : {};
    return {
      played: !!r.played, lvl: int(r.lvl, 1, LV, 1), stars: list(r.stars, 3), best: list(r.best, 1e7), fund: int(r.fund, 0, 1e6, 0),
      ups: flags(r.ups, UPS), ach: flags(r.ach, ACH), endless: int(r.endless, 0, 1e9, 0),
      daily: { d: int(dl.d, 0, 99999999, 0), best: int(dl.best, 0, 1e9, 0), days: int(dl.days, 0, 1e6, 0) }
    };
  }
  const store = s => { try { KV.store.set(KEY, s); } catch (e) { /* play on without saving */ } };
  const starSum = s => s.stars.reduce((a, b) => a + b, 0);
  const starText = n => '\u2605'.repeat(n) + '\u2606'.repeat(3 - n);
  let retry = null;   // set when a result offers an instant retry, read by the next create()

  KV.games['kal-flatmate'] = {
    group: 'kal', name: 'Flatmate Hisaab', deva: '\u0939\u093f\u0938\u093e\u092c',
    tagline: 'Four flatmates, ten months of bills. Decide who really pays before the fridge notes start.',
    how: ['A slip arrives with a clue. Tap the flatmate(s) who should fairly pay it, then Split.', 'Match the clue to the habits on each card: who runs the AC, who has the cook, who drinks the milk.', 'Fair and fast splits score big. Unfair ones drain flat peace. The last slips of a month count double.', 'Each month adds a twist. Earn stars and flat fund, buy upgrades, then try the daily hisaab and endless lease.'],
    controls: 'Tap names, then Split. Keys: 1-4 pick, A for all four, Enter or Space to split.',
    scoreLabel: 'points',
    progress() { const s = load(); return s.played ? 'Month ' + s.lvl + ' of ' + LV + ' \u00b7 ' + starSum(s) + ' stars' : ''; },
    stars() { return starSum(load()); },
    create(stage, api) {
      const C = api.config, S = C.score, P = C.peace;
      const sv = load();
      const root = KV.el('div', 'kal-flatmate-root');
      stage.appendChild(root);
      let stopGame = null, keyFn = null;
      const onKey = e => { if (keyFn && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && e.key) keyFn(e); };
      addEventListener('keydown', onKey);
      // The shell shrinks the stage on short phones; below these widths the layout tightens, then drops the fridge.
      const size = () => { const w = stage.clientWidth; root.classList.toggle('kal-flatmate-s', w > 0 && w < 350); root.classList.toggle('kal-flatmate-xs', w > 0 && w < 300); };
      const watch = typeof ResizeObserver === 'function' ? new ResizeObserver(size) : null;
      if (watch) watch.observe(stage);
      const clear = () => { if (stopGame) stopGame(); stopGame = keyFn = null; root.innerHTML = ''; root.className = 'kal-flatmate-root'; size(); };
      const cheapest = () => UPS.filter(([id]) => !sv.ups[id]).map(([id, name]) => [C.ups[id].cost, name]).sort((a, b) => a[0] - b[0])[0];
      const grant = id => { if (sv.ach[id]) return false; sv.ach[id] = 1; return true; };

      // Par is what a clean, brisk month scores; star thresholds are shares of it.
      function parOf(n, mults) {
        let p = P.max * S.peacePoint;
        for (let i = 0; i < n; i++) p += (S.exact + S.speedBonus * C.parSpeed + Math.min(S.streakMax, i * S.streakStep)) * mults[i];
        return p;
      }
      const roughStars = L => { const m = []; for (let i = 0; i < L.slips; i++) m.push(i >= L.slips - L.finale ? C.finale.score : i > 1 && i < 2 + (L.urgent || 0) ? C.urgent.score : 1); const p = parOf(L.slips, m); return (L.stars || C.stars).map(f => Math.round(p * f / 50) * 50); };

      // ---------- between-month screen ----------
      function menu() {
        clear(); root.classList.add('kal-flatmate-menu');
        const next = Math.min(sv.lvl, LV), done = sv.stars[LV - 1] > 0, endlessOpen = sv.lvl > C.endless.unlockAfter || done;
        api.hud([['Flat fund', KV.inr(sv.fund)], ['Stars', starSum(sv) + ' / ' + LV * 3], ['Month', next + ' / ' + LV]]);
        const btn = (cls, html, fn) => { const b = KV.el('button', cls, html); b.type = 'button'; b.addEventListener('click', fn); return b; };
        const head = KV.el('div', 'kal-flatmate-m-head', '<b>Flat 302, HSR Layout</b><span>Flat fund ' + KV.inr(sv.fund) + '</span>');
        const m = MONTHS[next - 1], th = roughStars(C.levels[next - 1]);
        const go = btn('btn kal-flatmate-m-go', '<b>' + (done ? 'Replay' : sv.stars[next - 1] ? 'Improve' : 'Start') + ' Month ' + next + ': ' + m[0] + '</b><small>' + m[2] + '</small><small>Stars at about ' + th.map(num).join(', ') + '</small>', () => play({ mode: 'level', n: next }));
        const grid = KV.el('div', 'kal-flatmate-m-levels');
        MONTHS.forEach((mm, i) => {
          const b = btn('kal-flatmate-m-lv' + (i + 1 === next ? ' kal-flatmate-cur' : ''), '<b>' + (i + 1) + '</b><span>' + (i < sv.lvl ? starText(sv.stars[i]) : 'locked') + '</span>', () => play({ mode: 'level', n: i + 1 }));
          b.disabled = i >= sv.lvl; b.setAttribute('aria-label', 'Month ' + (i + 1) + ', ' + mm[0] + (i < sv.lvl ? ', ' + sv.stars[i] + ' of 3 stars' : ', locked'));
          grid.appendChild(b);
        });
        const modes = KV.el('div', 'kal-flatmate-m-modes');
        const dBest = sv.daily.d === today() && sv.daily.best ? 'Today\u2019s best ' + num(sv.daily.best) : 'Same slips for everyone today';
        const daily = btn('btn alt', '<b>Daily hisaab</b><small>' + dBest + '</small>', () => play({ mode: 'daily' }));
        const endless = btn('btn alt', '<b>Endless lease</b><small>' + (endlessOpen ? (sv.endless ? 'Best ' + num(sv.endless) : 'How long can peace last?') : 'Opens after Month ' + C.endless.unlockAfter) + '</small>', () => play({ mode: 'endless' }));
        endless.disabled = !endlessOpen;
        modes.append(daily, endless);
        const shop = KV.el('div', 'kal-flatmate-m-shop');
        UPS.forEach(([id, name, what]) => {
          const cost = C.ups[id].cost, own = sv.ups[id], short = cost - sv.fund;
          const b = btn('kal-flatmate-m-up' + (own ? ' kal-flatmate-own' : short > 0 ? ' kal-flatmate-poor' : ''), '<b>' + name + '</b><span>' + what + '</span><em>' + (own ? 'Bought' : short > 0 ? KV.inr(short) + ' more' : 'Buy ' + KV.inr(cost)) + '</em>', () => {
            if (sv.ups[id] || sv.fund < cost) { KV.sfx('bad'); return; }
            sv.fund -= cost; sv.ups[id] = 1; store(sv); KV.sfx('coin'); menu();
          });
          b.setAttribute('aria-disabled', own || short > 0 ? 'true' : 'false');
          shop.appendChild(b);
        });
        const got = ACH.filter(([id]) => sv.ach[id]), todo = ACH.find(([id]) => !sv.ach[id]);
        const ach = KV.el('div', 'kal-flatmate-m-ach', '<span>Badges ' + got.length + ' / ' + ACH.length + '</span>' + got.map(([, name, how]) => '<i class="kal-flatmate-got" title="' + how + '">' + name + '</i>').join('') + (todo ? '<i>Next: ' + todo[2] + '</i>' : ''));
        root.append(head, go, grid, modes, KV.el('p', 'kal-flatmate-m-h', 'Spend the flat fund'), shop, ach);
        go.focus({ preventScroll: true });
      }

      // ---------- one month, daily or endless run ----------
      function play(spec) {
        clear();
        const mode = spec.mode, lvN = mode === 'level' ? KV.clamp(spec.n | 0, 1, LV) : 0, endlessRun = mode === 'endless';
        const E = C.endless, L = mode === 'level' ? C.levels[lvN - 1] : mode === 'daily' ? C.daily : { slips: Infinity, timer: E.timer, finale: 0, packs: E.packs, heal: E.heal };
        const seed = today(), rnd = mode === 'daily' ? mulberry(seed) : Math.random, shuffle = shuffler(rnd);
        const N = L.slips, U = sv.ups, tutorial = mode === 'level' && lvN === 1 && !sv.played;
        const twist = mode === 'daily' ? { shuffle: rnd() < 0.5, dark: rnd() < 0.4 ? 2.8 : 0, big: rnd() < 0.5 ? 1.6 : 0 } : L;
        const streakMax = U.jar ? C.ups.jar.max : S.streakMax, heal = (L.heal != null ? L.heal : P.fair) + (U.chai ? C.ups.chai.heal : 0);

        // deck
        const packs = PACKS.slice(0, L.packs || 0), fresh = packs.length && L.fresh ? shuffle(packs[packs.length - 1]).slice(0, L.fresh) : [];
        const poolAll = SLIPS.concat(...packs);
        let deck;
        if (tutorial) {
          const easy = shuffle(SLIPS.filter(s => s.e)), solo = easy.findIndex(s => s.w.length === 1);
          easy.unshift(easy.splice(solo, 1)[0]);   // slip two is a one-person bill, so the second lesson follows the first
          const opening = easy.slice(0, C.easySlips), rest = shuffle(SLIPS.filter(s => !opening.includes(s)));
          const hard = rest.filter(s => !s.e).slice(0, L.finale);
          deck = [RENT].concat(opening, rest.filter(s => !hard.includes(s))).slice(0, N - L.finale).concat(hard);
        } else if (endlessRun) deck = [RENT].concat(shuffle(poolAll));
        else {
          const rest = shuffle(poolAll.filter(s => !fresh.includes(s)));
          const hard = rest.filter(s => !s.e).slice(0, L.finale);   // the month ends on the trickier bills
          deck = [RENT].concat(shuffle(fresh.concat(rest.filter(s => !hard.includes(s)).slice(0, N - 1 - L.finale - fresh.length))), hard);
        }
        // per-slip flags: finale, due today, landlord uncle
        const flags = [];
        if (!endlessRun) {
          for (let i = 0; i < N; i++) flags.push({ fin: i >= N - L.finale });
          const mid = shuffle(flags.map((f, i) => i).filter(i => i > 1 && !flags[i].fin));
          mid.slice(0, L.urgent || 0).forEach(i => { flags[i].urgent = true; });
          if (!tutorial && rnd() < C.golden.chance && mid.length > (L.urgent || 0)) flags[mid[mid.length - 1]].gold = true;
        }
        const flagAt = i => endlessRun ? { urgent: i > 0 && i % E.urgentEvery === 0, gold: i > 0 && i % 17 === 0 } : flags[i];
        const multOf = f => (f.fin ? C.finale.score : 1) * (f.urgent ? C.urgent.score : 1) * (f.gold ? C.golden.score : 1);
        const marks = endlessRun ? null : (L.stars || C.stars).map(f => Math.round(parOf(N, flags.map(multOf)) * f / 10) * 10);

        // DOM
        const peaceBar = KV.el('div', 'kal-flatmate-peace-bar', '<i></i>'), streakEl = KV.el('span', 'kal-flatmate-streak');
        const peaceRow = KV.el('div', 'kal-flatmate-peace', '<span>Flat peace</span>'); peaceRow.append(peaceBar, streakEl);
        const goalEl = KV.el('div', 'kal-flatmate-goal');
        const slipEl = KV.el('div', 'kal-flatmate-slip');
        const slipTop = KV.el('div', 'kal-flatmate-slip-top'), slipHead = KV.el('div', 'kal-flatmate-slip-head'), clueEl = KV.el('p', 'kal-flatmate-clue'), whyEl = KV.el('p', 'kal-flatmate-why');
        const timerEl = KV.el('div', 'timer', '<i></i>'), popEl = KV.el('span', 'kal-flatmate-pop');
        slipEl.append(slipTop, slipHead, clueEl, whyEl, timerEl, popEl);
        const matesEl = KV.el('div', 'kal-flatmate-mates');
        const cards = MATES.map((m, i) => {
          const b = KV.el('button', 'kal-flatmate-mate', '<span class="kal-flatmate-face">' + m.name[0] + '</span><b>' + m.name + '<small>' + (i + 1) + '</small></b><span class="kal-flatmate-habits">' + m.habits.join('<br>') + '</span><span class="kal-flatmate-tab">Tab: square</span><span class="kal-flatmate-tag"></span>');
          b.type = 'button'; b.setAttribute('aria-pressed', 'false');
          matesEl.appendChild(b);
          return { el: b, tag: b.lastChild, tab: b.children[3], key: b.querySelector('small') };
        });
        const acts = KV.el('div', 'kal-flatmate-acts');
        const allBtn = KV.el('button', 'btn alt', 'All four'), goBtn = KV.el('button', 'btn', '');
        allBtn.type = goBtn.type = 'button'; acts.append(allBtn, goBtn);
        const fridge = KV.el('div', 'kal-flatmate-fridge', '<span class="kal-flatmate-fridge-h">On the fridge</span>');
        root.append(peaceRow, goalEl, slipEl, matesEl, acts, fridge);

        let slip = null, flag = {}, open = false, sel = new Set(), slipT = 0, slipTotal = 1, lockT = 0, lockTotal = 0, clock = 0, ended = false, result = null, closeT = 0, tickAt = 0, warned = false;
        let peace = L.peaceStart || P.start, score = 0, streak = 0, bestStreak = 0, handled = 0, exact = 0, billed = 0, fastOnes = 0, goldHit = false, shownStars = 0;
        let forgive = U.app ? C.ups.app.forgive : 0, noodles = !!U.noodles, crossed = -1, order = [0, 1, 2, 3], day = 1, dark = false;
        const poolTotal = L.pool ? L.pool + (U.board ? C.ups.board.secs * N / 2 : 0) : 0; let pool = poolTotal;
        const net = [0, 0, 0, 0];   // charged minus fair share, per flatmate
        const dayOf = n => endlessRun ? n + 1 : Math.min(C.days, 1 + Math.floor(Math.min(n, N - 1) / (N - 1) * (C.days - 1)));

        const recent = [];   // templates still visible on the fridge, so notes do not repeat side by side
        const line = list => { let n; do { n = KV.pick(list); } while (recent.includes(n) && list.length > C.notesShown); recent.push(n); if (recent.length > C.notesShown) recent.shift(); return n; };
        function pin(text, kind) {
          [...fridge.querySelectorAll('.kal-flatmate-note')].forEach((n, i) => { n.classList.remove('kal-flatmate-new'); n.classList.add('kal-flatmate-old'); if (i >= C.notesShown - 1) n.remove(); });
          fridge.firstChild.after(KV.el('p', 'kal-flatmate-note kal-flatmate-new ' + (kind || ''), text));
        }
        if (tutorial) shuffler(Math.random)(STARTERS).slice(0, 2).forEach(t => fridge.appendChild(KV.el('p', 'kal-flatmate-note kal-flatmate-old', t)));
        else {
          fridge.appendChild(KV.el('p', 'kal-flatmate-note kal-flatmate-old', KV.pick(STARTERS)));
          pin(mode === 'level' ? MONTHS[lvN - 1][0] + ': ' + MONTHS[lvN - 1][2] : mode === 'daily' ? 'Daily hisaab. Same slips for everyone today.' : 'Endless lease. Slips get faster, tempers get shorter.', 'kal-flatmate-sour');
        }

        function goal() {
          if (!marks) { goalEl.textContent = sv.endless ? 'Best run ' + num(sv.endless) : 'No end. Only peace.'; return; }
          const got = marks.filter(m => score >= m).length;
          goalEl.innerHTML = marks.map((m, i) => '<span class="' + (i < got ? 'kal-flatmate-lit' : '') + '">' + '\u2605'.repeat(i + 1) + ' ' + num(m) + '</span>').join('');
          if (got > shownStars) { shownStars = got; goalEl.classList.remove('kal-flatmate-ding'); void goalEl.offsetWidth; goalEl.classList.add('kal-flatmate-ding'); KV.sfx('coin'); }
        }
        function refresh() {
          cards.forEach((c, i) => { const on = sel.has(i); c.el.classList.toggle('kal-flatmate-on', on); c.el.setAttribute('aria-pressed', on); });
          goBtn.disabled = !sel.size;
          goBtn.textContent = sel.size ? 'Split: ' + KV.inr(slip.a / sel.size) + (sel.size > 1 ? ' each' : ', ' + MATES[[...sel][0]].name + ' pays') : 'Tap who pays';
          allBtn.classList.toggle('kal-flatmate-nudge', tutorial && handled === 0 && !sel.size);
          goBtn.classList.toggle('kal-flatmate-nudge', tutorial && handled === 0 && sel.size > 0);
        }
        function showTabs() {
          cards.forEach((c, i) => {
            const v = Math.round(net[i]);
            c.tab.textContent = v > 0 ? 'Overcharged ' + KV.inr(v) : v < 0 ? 'Free ride ' + KV.inr(-v) : 'Tab: square';
            c.tab.className = 'kal-flatmate-tab' + (v > 0 ? ' kal-flatmate-owed' : v < 0 ? ' kal-flatmate-free' : '');
          });
        }
        function pop(text, good) {
          popEl.textContent = text; popEl.className = 'kal-flatmate-pop';
          void popEl.offsetWidth; popEl.className = 'kal-flatmate-pop kal-flatmate-go ' + (good ? 'kal-flatmate-plus' : 'kal-flatmate-minus');
        }
        function seat() {
          order = shuffler(Math.random)(order);
          order.forEach((m, pos) => { matesEl.appendChild(cards[m].el); cards[m].key.textContent = pos + 1; });
        }

        function nextSlip() {
          if (endlessRun && handled >= deck.length) deck = deck.concat(shuffle(poolAll));
          slip = deck[handled]; flag = flagAt(handled); open = true; day = dayOf(handled); sel = new Set(); crossed = -1; dark = false;
          const span = endlessRun ? Math.max(E.timer[1], E.timer[0] - handled * E.shrink) : L.timer[0] + (L.timer[1] - L.timer[0]) * handled / (N - 1);
          slipTotal = slipT = (span + (U.board ? C.ups.board.secs : 0)) * (flag.urgent ? C.urgent.time : 1);
          tickAt = C.tick;
          const mult = multOf(flag), label = flag.gold ? 'Uncle is watching' : flag.urgent ? 'Due today' : flag.fin ? 'Month end' : '';
          slipTop.innerHTML = '<span>Slip ' + (handled + 1) + (endlessRun ? '' : ' of ' + N) + '</span>' + (label ? '<em>' + label + ': ' + mult + 'x</em>' : '') + '<span>' + (endlessRun ? 'Run' : 'Day ' + day) + '</span>';
          slipEl.classList.toggle('kal-flatmate-finale', !!flag.fin); slipEl.classList.toggle('kal-flatmate-urgent', !!flag.urgent); slipEl.classList.toggle('kal-flatmate-gold', !!flag.gold);
          if (flag.fin && handled === N - L.finale) { pin(line(NOTES.finale), 'kal-flatmate-sour'); KV.sfx('tick'); }
          if (flag.gold) { pin('Landlord uncle is at the door. Best behaviour.', 'kal-flatmate-sour'); KV.sfx('tick'); }
          popEl.className = 'kal-flatmate-pop';
          slipHead.innerHTML = '<h4>' + slip.t + '</h4><span class="kal-flatmate-amt">' + KV.inr(slip.a) + '</span>';
          clueEl.textContent = slip.c;
          const hint = tutorial && HINTS[handled];
          whyEl.className = 'kal-flatmate-why' + (hint ? ' kal-flatmate-hint' : '');
          whyEl.innerHTML = '<span>' + (hint || (twist.big && slip.a >= C.bigAmount ? 'Big bill. Get this one right.' : 'Who actually used it?')) + '</span>';
          cards.forEach(c => { c.el.classList.remove('kal-flatmate-ok', 'kal-flatmate-bad', 'kal-flatmate-miss', 'kal-flatmate-x'); c.tag.textContent = ''; });
          matesEl.classList.remove('kal-flatmate-dark');
          if (twist.shuffle && handled > 0) seat();
          slipEl.classList.remove('kal-flatmate-in', 'kal-flatmate-won', 'kal-flatmate-lost'); void slipEl.offsetWidth; slipEl.classList.add('kal-flatmate-in');
          refresh();
        }

        function resolve(timedOut) {
          if (lockT > 0 || ended || !slip || !open) return;
          const late = timedOut && sel.size > 0;   // time ran out on a half-made split: it goes through as tapped
          if (timedOut && !late) sel = new Set(ALL);
          if (!sel.size) return;
          if (late) timedOut = false;
          const fairSet = new Set(slip.w), chosen = [...sel];
          const over = chosen.filter(i => !fairSet.has(i)), under = slip.w.filter(i => !sel.has(i));
          const hit = chosen.length - over.length, overlap = hit / (chosen.length + under.length);
          const isExact = !over.length && !under.length && !timedOut;
          const charged = slip.a / chosen.length, fairShare = slip.a / slip.w.length, grace = tutorial && handled < P.graceSlips ? P.graceFactor : 1;
          const mult = multOf(flag), used = slipTotal - slipT;
          const heat = (flag.fin ? C.finale.peace : 1) * (twist.big && slip.a >= C.bigAmount ? twist.big : 1) * (endlessRun ? 1 + handled * E.heat : 1);
          chosen.forEach(i => { net[i] += charged; });
          slip.w.forEach(i => { net[i] -= fairShare; });
          billed += slip.a; handled++; open = false;
          matesEl.classList.remove('kal-flatmate-dark');

          let verdict;
          if (isExact) {
            streak++; exact++; bestStreak = Math.max(bestStreak, streak);
            if (used <= C.ach.fastSecs) fastOnes++;
            if (flag.gold) goldHit = true;
            const gain = Math.round((S.exact + S.speedBonus * Math.max(0, slipT / slipTotal) + Math.min(streakMax, (streak - 1) * S.streakStep)) * mult);
            score += gain;
            peace = Math.min(P.max, peace + heal);
            pin(line(NOTES.fair), 'kal-flatmate-good');
            pop('+' + gain, true); KV.sfx(streak > 2 || mult > 1 ? 'coin' : 'good');
            verdict = '<b>' + (late ? 'Just in time.' : 'Fair split.') + '</b> ' + slip.y;
          } else {
            let loss, gain = 0, spared = false;
            if (timedOut) { loss = Math.round(P.timeout * heat); pin(line(NOTES.timeout), 'kal-flatmate-sour'); }
            else {
              gain = Math.round(S.partial * overlap * mult); score += gain;
              loss = Math.max(1, Math.round(P.unfair * (1 - overlap) * grace * heat));
              if (forgive > 0) { forgive--; spared = true; loss = 0; pin('Hisaab Barabar Pro fixed that split quietly. Once.', 'kal-flatmate-good'); }
              else {
                const who = over.length ? KV.pick(over) : KV.pick(under);
                pin(line(over.length ? NOTES.over : NOTES.under).replace('{n}', MATES[who].name).replace('{x}', KV.inr(over.length ? charged : fairShare)), over.length ? 'kal-flatmate-sour' : '');
              }
            }
            if (!spared) streak = 0;
            peace = Math.max(0, peace - loss);
            if (noodles && peace > 0 && peace < C.ups.noodles.below) { noodles = false; peace += C.ups.noodles.gain; pin('Two-minute noodles at 1 am. Everyone forgave everyone.', 'kal-flatmate-good'); }
            pop(spared ? 'Forgiven' : 'Peace \u2212' + loss, spared); KV.sfx('bad');
            verdict = '<b>' + (timedOut ? 'Too slow.' : late ? 'Time up, and unfair.' : 'Unfair.') + '</b> Fair was ' + names(slip.w) + (slip.w.length > 1 ? ', ' + KV.inr(fairShare) + ' each' : ', full ' + KV.inr(fairShare)) + '. ' + slip.y;
            if (!warned && peace > 0 && peace <= P.low) { warned = true; pin(line(NOTES.low), 'kal-flatmate-sour'); }
          }
          cards.forEach((c, i) => {
            const should = fairSet.has(i), did = sel.has(i);
            c.el.classList.remove('kal-flatmate-on', 'kal-flatmate-x');
            if (should && did) { c.el.classList.add('kal-flatmate-ok'); c.tag.textContent = Math.abs(charged - fairShare) < 1 ? 'Pays ' + KV.inr(charged) : charged < fairShare ? 'Pays only ' + KV.inr(charged) : 'Pays extra'; }
            else if (did) { c.el.classList.add('kal-flatmate-bad'); c.tag.textContent = 'Not theirs'; }
            else if (should) { c.el.classList.add('kal-flatmate-miss'); c.tag.textContent = 'Got away'; }
            else c.tag.textContent = '';
          });
          showTabs(); goal();
          if (streak >= C.ach.streak && grant('streak')) pin('Badge: Dus Ka Dum. Ten fair splits in a row.', 'kal-flatmate-good');
          whyEl.className = 'kal-flatmate-why ' + (isExact ? 'kal-flatmate-yes' : 'kal-flatmate-no'); whyEl.innerHTML = '<span>' + verdict + '</span>';
          slipEl.classList.remove('kal-flatmate-in'); slipEl.classList.add(isExact ? 'kal-flatmate-won' : 'kal-flatmate-lost');
          streakEl.textContent = streak > 1 ? 'Streak ' + streak : '';
          allBtn.classList.remove('kal-flatmate-nudge'); goBtn.classList.remove('kal-flatmate-nudge');
          goBtn.disabled = false; goBtn.textContent = handled >= N || peace <= 0 ? (endlessRun ? 'End the run' : 'Close the month') : 'Next slip';
          lockT = lockTotal = isExact ? C.feedback.fair : C.feedback.unfair;
        }

        const skip = () => { if (lockT > 0 && lockTotal - lockT >= C.feedback.skipAfter) lockT = 0.0001; };
        function toggle(i) { if (lockT > 0 || ended || i === crossed) return; if (sel.has(i)) sel.delete(i); else sel.add(i); KV.sfx('tap'); refresh(); }
        function pickAll() { if (lockT > 0 || ended) return; sel = sel.size >= (crossed < 0 ? 4 : 3) ? new Set() : new Set(ALL.filter(i => i !== crossed)); KV.sfx('tap'); refresh(); }
        const go = () => { if (ended) return; if (lockT > 0) skip(); else resolve(false); };

        // Pointer clicks drop focus so Enter/Space always means "split" for mixed mouse and keyboard play.
        const tap = fn => e => { if (e.detail > 0) e.currentTarget.blur(); fn(); };
        cards.forEach((c, i) => c.el.addEventListener('click', tap(() => toggle(i))));
        allBtn.addEventListener('click', tap(pickAll));
        goBtn.addEventListener('click', tap(go));
        keyFn = e => {
          const k = e.key.toLowerCase();
          if (k >= '1' && k <= '4') toggle(order[+k - 1]);
          else if (k === 'a') pickAll();
          else if (k === 'enter' || k === ' ') {
            if (/^(BUTTON|A)$/.test(document.activeElement.tagName)) return;   // native click handles it
            e.preventDefault(); go();
          }
        };

        function settlements() {
          const owes = net.map((v, i) => ({ i, v: Math.round(v) })), out = [];
          const debtors = owes.filter(o => o.v < 0).sort((a, b) => a.v - b.v), creditors = owes.filter(o => o.v > 0).sort((a, b) => b.v - a.v);
          let d = 0, c = 0;
          while (d < debtors.length && c < creditors.length) {
            const amt = Math.min(-debtors[d].v, creditors[c].v);
            if (amt >= 1) out.push([MATES[debtors[d].i].name + ' owes ' + MATES[creditors[c].i].name, amt]);
            debtors[d].v += amt; creditors[c].v -= amt;
            if (debtors[d].v >= 0) d++;
            if (c < creditors.length && creditors[c].v <= 0) c++;
          }
          return out.sort((a, b) => b[1] - a[1]);
        }

        function finish() {
          if (ended) return; ended = true;
          const survived = peace > 0, left = endlessRun ? 0 : N - handled;
          const bonus = survived && !endlessRun ? Math.round(peace * S.peacePoint) : 0;
          score += bonus;
          const stars = marks ? (survived ? marks.filter(m => score >= m).length : 0) : null;
          const dues = settlements(), moved = net.reduce((s, v) => s + Math.abs(v), 0) / 2, fresh = [];
          const earn = Math.round(score / (endlessRun ? C.fund.endless : C.fund.perPoints)) + (stars || 0) * C.fund.perStar;
          const badge = id => { if (grant(id)) fresh.push(ACH.find(a => a[0] === id)[1]); };

          // save
          sv.played = true; sv.fund += earn;
          let nextLabel, sub, record = false;
          if (mode === 'level') {
            record = score > sv.best[lvN - 1] && sv.best[lvN - 1] > 0;
            sv.best[lvN - 1] = Math.max(sv.best[lvN - 1], score); sv.stars[lvN - 1] = Math.max(sv.stars[lvN - 1], stars);
            if (stars > 0 && lvN === sv.lvl && lvN < LV) sv.lvl = lvN + 1;
            sub = 'Month ' + lvN + ' of ' + LV + ' \u00b7 ' + MONTHS[lvN - 1][0];
            if (stars > 0 && lvN < LV) nextLabel = 'Next: Month ' + (lvN + 1) + ', ' + MONTHS[lvN][0];
            else if (stars > 0) nextLabel = 'Back to the flat';
            else { nextLabel = 'Retry Month ' + lvN; retry = spec; }
            if (stars > 0 && handled && exact === handled && !left) badge('perfect');
            if (stars > 0 && peace <= C.ach.close) badge('close');
            if (sv.stars[LV - 1] > 0) badge('lease');
            if (sv.stars.every(s => s === 3)) badge('deposit');
          } else if (mode === 'daily') {
            if (sv.daily.d !== seed) { sv.daily = { d: seed, best: 0, days: sv.daily.days + 1 }; }
            record = score > sv.daily.best && sv.daily.best > 0; sv.daily.best = Math.max(sv.daily.best, score);
            sub = 'Daily hisaab'; nextLabel = 'Try today\u2019s slips again'; retry = spec;
            if (sv.daily.days >= C.ach.days) badge('daily');
          } else {
            record = score > sv.endless && sv.endless > 0; sv.endless = Math.max(sv.endless, score);
            sub = 'Endless lease \u00b7 ' + handled + ' slips'; nextLabel = 'Sign another lease'; retry = spec;
            if (handled >= C.ach.endless) badge('endless');
          }
          if (!survived) badge('ex');
          if (fastOnes >= C.ach.fast) badge('fast');
          if (goldHit) badge('uncle');
          store(sv);

          const tier = stars != null ? 3 - stars : (t => t < 0 ? TITLES.length - 1 : t)((endlessRun ? E.titles : C.titles).findIndex(t => score >= t));
          const [title, blurb] = TITLES[tier];
          const nextMark = marks && survived && stars < 3 ? marks[stars] - score : 0, up = cheapest();
          const lines = [], shut = mode === 'daily' ? 'Today\u2019s hisaab is closed.' : 'Month closed.';
          if (!survived) lines.push(endlessRun ? 'Peace ran out after ' + handled + ' slips.' : 'Peace hit zero on day ' + day + '. The flat group has been renamed \u201cEx-Flatmates\u201d.');
          else if (left) lines.push('The 30th arrived with ' + left + ' slip' + (left > 1 ? 's' : '') + ' still on the table. Landlord uncle does not wait.');
          else if (dues.length) lines.push(shut + ' Rent paid, but ' + dues[0][0].replace(' owes ', ' still owes ') + ' ' + KV.inr(dues[0][1]) + '.');
          else lines.push(shut + ' Rent paid, nobody owes anybody. Frame this.');
          if (nextMark > 0) lines.push(num(nextMark) + ' short of ' + (stars + 1) + ' star' + (stars ? 's' : '') + '.');
          if (record) lines.push('New best for this one.');
          if (fresh.length) lines.push('Badge earned: ' + fresh.join(', ') + '.');
          lines.push('Flat fund +' + KV.inr(earn) + '.' + (up ? (sv.fund >= up[0] ? ' You can afford ' + up[1] + '.' : ' ' + KV.inr(up[0] - sv.fund) + ' more for ' + up[1] + '.') : ''));
          const stats = [['Slips sorted', handled + (endlessRun ? '' : ' of ' + N)], ['Spot on', exact + ' of ' + handled], ['Best streak', bestStreak], ['Wrongly billed', KV.inr(moved) + ' of ' + KV.inr(billed)], ['Peace left', peace + ' / ' + P.max + (bonus ? ' (+' + bonus + ' pts)' : '')]];
          if (marks) stats.push(['Stars at', marks.map(num).join(' / ')]);
          if (dues.length) stats.push([dues[0][0], KV.inr(dues[0][1])]); else stats.push(['Month-end dues', handled ? 'Nil. Unheard of.' : 'Nothing billed']);
          // Hold the result briefly so a last-second Enter does not land on the shell's button.
          goBtn.disabled = allBtn.disabled = true; goBtn.textContent = survived ? (endlessRun ? 'Run over' : 'Month closed') : 'Flat meeting called';
          closeT = C.closeSeconds;
          result = { score, display: num(score), title, blurb, note: lines.join(' '), stats, sub, nextLabel };
          if (stars != null) result.stars = stars;
        }

        goal(); nextSlip();
        const loop = KV.loop(dt => {
          if (ended) { if (result && (closeT -= dt) <= 0) { const r = result; result = null; api.end(r); } return; }
          clock += dt;
          const over = () => peace <= 0 || handled >= N || (!endlessRun && (clock >= C.maxSeconds || (poolTotal && pool <= 0)));
          if (lockT > 0) { if ((lockT -= dt) <= 0) { lockT = 0; if (!over()) nextSlip(); } }
          else if (poolTotal) {
            slipT = Math.max(0, slipT - dt);
            if ((pool -= dt) <= 0) { pool = 0; if (sel.size) resolve(true); else open = false; }
            else if (pool < tickAt) { tickAt = Math.ceil(pool) - 1; KV.sfx('tick'); }
          } else {
            if ((slipT -= dt) <= 0) resolve(true);
            else if (slipT < tickAt) { tickAt = Math.ceil(slipT) - 1; KV.sfx('tick'); }
          }
          if (open && lockT <= 0) {
            const used = slipTotal - slipT;
            if (twist.dark && !dark && used >= twist.dark) { dark = true; matesEl.classList.add('kal-flatmate-dark'); }
            if (U.sticky && crossed < 0 && used >= C.ups.sticky.after && slip.w.length < 4) {
              crossed = KV.pick(ALL.filter(i => !slip.w.includes(i)));
              cards[crossed].el.classList.add('kal-flatmate-x'); cards[crossed].tag.textContent = 'Not this one';
              if (sel.delete(crossed)) refresh();
            }
          }
          const left = poolTotal ? pool : slipT, frac = poolTotal ? pool / poolTotal : slipT / slipTotal;
          timerEl.firstChild.style.transform = 'scaleX(' + KV.clamp(frac, 0, 1) + ')';
          timerEl.classList.toggle('kal-flatmate-hurry', lockT <= 0 && left < C.tick);
          peaceBar.firstChild.style.transform = 'scaleX(' + peace / P.max + ')';
          peaceBar.classList.toggle('kal-flatmate-low', peace <= P.low);
          api.hud([['Peace', peace, peace <= P.low], mode === 'level' ? ['Month ' + lvN, 'Day ' + day] : [mode === 'daily' ? 'Daily' : 'Endless', mode === 'daily' ? 'Day ' + day : 'Slip ' + (handled + (open ? 1 : 0))], ['Score', num(score)]]);
          if (lockT <= 0 && !open && over()) finish();
        });
        stopGame = () => { ended = true; result = null; loop.stop(); };
      }

      const r = retry; retry = null;
      if (r) play(r); else if (!sv.played) play({ mode: 'level', n: 1 }); else menu();
      return { destroy() { clear(); if (watch) watch.disconnect(); removeEventListener('keydown', onKey); } };
    }
  };
})();
