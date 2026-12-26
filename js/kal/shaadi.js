window.KV_CONFIG['kal-shaadi'] = {
    budget: 500000, izzat: 100, crises: 14, maxActive: 3,
    spawnEvery: { start: 4.0, min: 2.2 }, timer: { start: 11, min: 6.5 },
    expirePenalty: 18,
    score: { izzat: 10, budgetPer1000: 1 }
  };
// Shaadi Kalesh tuning overrides and additions (base values are in js/config.js).
Object.assign(window.KV_CONFIG['kal-shaadi'], {
  budget: 120000, izzat: 100, izzatStart: 55, crises: 14, maxActive: 3,
  // Seconds between arrivals, first to last crisis. The clock keeps running whether or not the player is ready.
  firstSpawn: 0.8, spawnEvery: { start: 5.4, end: 3.4 },
  timer: { first: 16, start: 12, min: 8 },
  // Izzat lost when a crisis is ignored, first to last.
  expire: { start: 9, end: 20 }, hotSeconds: 3, endPause: 0.9,
  // Sasta/jugaad odds: full for the first `hold` of the crisis timer, then lose up to `drop` by the time it runs out.
  odds: { hold: 0.2, drop: 0.3, floor: 0.1 },
  // Seconds a freshly shown card ignores taps, so a tap meant for the previous card or mini-game cannot pick a fix.
  tapGuard: { card: 0.28, afterMini: 0.6 },
  // budgetShare: points for finishing with the whole starting budget unspent (pro rata, shagun can push it past).
  score: { izzat: 10, budgetShare: 200, perCrisisOnWalkout: 10 },
  tiers: [1080, 780, 400],   // default star thresholds, three stars first (daily uses these)
  briefSeconds: 3.2,         // the goal card shown before the first crisis of a wedding; a tap skips it
  streak: { from: 3, izzat: 1 },   // from this many fixes in a row, each success earns bonus izzat
  weather: { firstAt: 7, on: 6, off: 9, rainOdds: 0.2 },
  warn: { izzat: 25, budget: 20000 },
  // Shagun envelopes that pop up on the lawn. amounts: [rupees, weight]
  shagun: {
    every: [3, 5.5], calmRate: 1.4, life: 2.8, firstLifeMult: 2, firstAt: 3,
    bill: 3000, blessChance: 0.035, blessIzzat: 4,
    amounts: [[101, 2], [501, 5], [1100, 5], [2100, 3], [5100, 1.5], [11000, 0.4]]
  },
  // Hands-on jugaad. Timers of other crises pause while one runs.
  mini: {
    grace: 0.9,
    chase: { taps: 4, time: 3.8, knock: 0.16, speedup: 1.22, dodge: [0.55, 1.0] },
    collect: { time: 6.5, need: 6, every: 0.5, show: 0.9, decoyChance: 0.28 },
    mash: { time: 4.5, need: 15, decay: 1.2 }
  }
  ,
  // The season. n crises; pace speeds up both arrivals and crisis timers; stars are the 1, 2 and 3 star scores.
  // Twists: shagunRate, vip (chance a crisis counts double), pair (chance two arrive together), weather ('rain' | 'dark'),
  // costMult, bills (chance a lifafa is a bill), maxActive, miniHard (hands-on jugaad gets this much less time).
  levels: [
    { n: 9, budget: 80000, pace: 0.85, izzatStart: 65, stars: [350, 720, 1000] },
    { n: 10, budget: 40000, pace: 0.9, shagunRate: 1.8, stars: [400, 700, 950] },
    { n: 11, budget: 110000, pace: 0.95, vip: 0.35, stars: [400, 720, 1000] },
    { n: 12, budget: 110000, pace: 1, pair: 0.45, stars: [480, 740, 1000] },
    { n: 12, budget: 110000, pace: 1.05, weather: 'rain', stars: [480, 740, 1000] },
    { n: 13, budget: 120000, pace: 1.05, costMult: 1.5, stars: [480, 740, 1000] },
    { n: 13, budget: 100000, pace: 1.1, bills: 0.3, stars: [560, 780, 1020] },
    { n: 14, budget: 100000, pace: 1.15, weather: 'dark', stars: [560, 780, 1020] },
    { n: 15, budget: 110000, pace: 1.1, maxActive: 4, pair: 0.35, miniHard: 1.2, stars: [560, 780, 1020] },
    { n: 18, budget: 130000, pace: 1.2, vip: 0.25, weather: 'rain', costMult: 1.25, stars: [600, 800, 1040] }
  ],
  daily: { n: 12, budget: 100000, pace: 1.05 },
  // Endless: ramps to full speed over `ramp` crises, then every crisis after that makes arrivals faster, failures
  // harsher and hands-on jugaad shorter. Score is fixes that worked plus shagun.
  endless: {
    unlockAfter: 3, level: { budget: 150000, pace: 1.05, vip: 0.15, bills: 0.12 },
    ramp: 20, faster: 0.02, harsher: 0.05, miniHarder: 0.012, perFix: 100, per1000: 5, tiers: [45, 32, 18]
  },
  // Planner fees earned per wedding (rupees per point, plus a bonus for each new star) and what they buy.
  meta: {
    feePerPoint: 10, starBonus: 3000,
    upgrades: {
      walkie: { cost: 15000, timer: 1.2 },
      diary: { cost: 20000, life: 1.5, amount: 1.25 },
      rate: { cost: 30000, pay: 0.85 },
      cousins: { cost: 35000, chase: 1, collect: 1, mash: 3 },
      mausi: { cost: 45000, odds: 0.08 },
      skin: { cost: 60000, izzat: 10, expire: 0.75 }
    }
  }
});
KV.stretch(KV_CONFIG['kal-shaadi'], KV_CONFIG.site.readPace, [
  'timer.*', 'spawnEvery.*', 'briefSeconds', 'shagun.every', 'shagun.firstAt', 'weather.firstAt', 'weather.on', 'weather.off'
]);

(function () {
  const KV = window.KV;
  const PHASES = ['Mehendi', 'Sangeet', 'Baraat', 'Pheras', 'Reception'];
  // x: marker position across the venue strip, in percent
  const PLACES = {
    gate: { x: 10, name: 'At the gate' }, stage: { x: 32, name: 'On the stage' }, mandap: { x: 52, name: 'At the mandap' },
    buffet: { x: 73, name: 'At the buffet' }, road: { x: 92, name: 'Out on the road' }
  };
  // pay: [label, cost, izzat, line]     sure fix
  // cheap: [label, cost, chance, izzat on win, izzat on fail, win line, fail line]
  // jug: [label, chance, izzat on win, izzat on fail, win line, fail line]   free; chance is ignored when `mini` is set
  // mini: { kind: 'chase' | 'collect' | 'mash', ask, ... }                   the player does the jugaad by hand
  const CRISES = [
    { t: 'DJ stuck in traffic', at: 'stage', d: 'Sangeet starts in ten minutes and the speakers are on the Silk Board flyover.',
      pay: ['Backup DJ from Band Baaja Bazaar', 25000, 5, 'Backup DJ arrived in nine minutes with his own fog machine.'],
      cheap: ['Tent-wala\u2019s spare speakers', 6000, 0.7, 3, -8, 'Crackly, but loud. Nobody can tell.', 'Only the left speaker works. Bhangra in mono.'],
      jug: ['Cousin\u2019s Bluetooth speaker', 0.5, 6, -12, 'Cousin\u2019s playlist is a hit. Uncles are dancing.', 'The speaker died mid-song. So did the mood.'] },
    { t: 'Paneer khatam', at: 'buffet', d: 'The caterer says 200 plates. There are 340 guests.',
      pay: ['40 kg shahi paneer on Bhookh Express', 40000, 6, 'Forty kilos of paneer arrived on four scooters. Buffet saved.'],
      cheap: ['Top it up with aloo and matar', 8000, 0.55, 3, -10, 'Matar paneer, mostly matar. Passed.', 'Chacha is asking where the paneer in matar paneer went.'],
      jug: ['\u201cServe smaller pieces\u201d', 0.3, 5, -15, 'Nobody noticed. Mostly gravy anyway.', 'Mausi counted the pieces. Loudly.'] },
    { t: 'Fufaji is upset', at: 'gate', d: 'Nobody received him at the gate. He is walking to the exit with his bag.',
      pay: ['Gift him a gold coin', 30000, 8, 'Fufaji weighed the coin in his palm and sat down. Front row.'],
      cheap: ['Shawl, garland and a front-row chair', 5100, 0.75, 5, -9, 'Fufaji is in the front row, pretending he was never upset.', 'He accepted the shawl and left anyway.'],
      jug: ['Run and touch his feet', 0, 8, -14, 'Fufaji melted. He is now giving blessings to strangers.', 'Fufaji left. He took Bua with him.'],
      mini: { kind: 'chase', who: 'Fufaji', goal: 'EXIT', ask: 'Tap Fufaji before he reaches the exit' } },
    { t: 'Photographer missing', at: 'stage', d: 'Last seen eating at the chaat counter of the wedding next door.',
      pay: ['Pay him double to come back', 20000, 4, 'He is back, with a plate of chaat and a second lens.'],
      cheap: ['Hire the next-door wedding\u2019s assistant', 5000, 0.65, 3, -8, 'The assistant is hungry for work. Good angles.', 'He shot the whole varmala in portrait mode.'],
      jug: ['Hand a phone to the nephew', 0.7, 5, -12, 'The nephew\u2019s reels are better than the album will be.', 'Every photo has a thumb in it.'] },
    { t: 'Ghodi refuses to move', at: 'road', d: 'The baraat is stuck 400 metres away. The mare has opinions.',
      pay: ['Rent a vintage car', 35000, 6, 'Groom arrived in a 1962 convertible. The ghodi watched, unimpressed.'],
      cheap: ['Bribe her with jalebi and gajar', 1100, 0.6, 5, -9, 'One kilo of jalebi later, she trots.', 'She ate the jalebi and sat down.'],
      jug: ['Groom on a scooter, you push', 0, 9, -12, 'Groom on a scooter. The internet loves it.', 'The scooter stalled. The baraat walked in without the groom.'],
      mini: { kind: 'mash', verb: 'PUSH', ask: 'Push the scooter to the gate. Tap fast.' } },
    { t: 'Generator failed', at: 'road', d: 'Full blackout. Someone is already blaming the bride\u2019s side.',
      pay: ['Rent a second generator', 30000, 5, 'Lights back in four minutes. The DJ restarted the same song.'],
      cheap: ['Diesel for the old backup', 7000, 0.7, 3, -9, 'It coughs, it smokes, it runs.', 'It ran for four minutes. Just long enough for hope.'],
      jug: ['Everyone, phone torches on', 0, 7, -13, 'Candlelight wedding. Very aesthetic.', 'Dadi tripped over the mandap wiring.'],
      mini: { kind: 'collect', item: 'Phone', decoy: '2% left', ask: 'Tap the phones to switch torches on. Skip the dead ones.' } },
    { t: 'Pandit ji double-booked', at: 'mandap', d: 'He has another wedding at 9 and wants to do the pheras in fast-forward.',
      pay: ['Extra dakshina to stay', 21000, 5, 'Pandit ji switched his phone off. All seven pheras, full length.'],
      cheap: ['Auto fare and a box of kaju katli', 5100, 0.8, 4, -9, 'Pandit ji will \u201cadjust\u201d. Full seven pheras.', 'He took the mithai and checked his watch at every phera.'],
      jug: ['Agree to speed pheras', 0.35, 4, -14, 'Seven pheras in four minutes. Guests are grateful.', 'He skipped a phera. Nani noticed.'] },
    { t: 'Groom\u2019s shoes stolen', at: 'mandap', d: 'The saalis have named a price with too many zeroes. Negotiations have collapsed.',
      pay: ['Pay the saalis in full', 51000, 8, 'Paid in full. The saalis counted it twice, in front of everyone.'],
      cheap: ['Counter-offer one-tenth and a selfie', 5100, 0.55, 6, -10, 'They took one-tenth and the selfie. Legendary bargaining.', 'Offer rejected. Groom did the pheras in bathroom slippers.'],
      jug: ['Chase the saali yourself', 0, 9, -10, 'Shoes recovered. The saalis demand a rematch.', 'She is fast. Groom did the pheras in bathroom slippers.'],
      mini: { kind: 'chase', who: 'Saali', goal: 'HIDEOUT', ask: 'Tap the saali before she hides the shoes' } },
    { t: 'Surprise guests', at: 'gate', d: 'The neighbour brought eleven relatives. None were invited.',
      pay: ['Add a table and eleven plates', 22000, 4, 'Eleven extra plates. They are already asking what is for dessert.'],
      cheap: ['Plastic chairs behind the last row', 4000, 0.7, 3, -7, 'Seated, fed and unseen.', 'They shifted themselves to the front row.'],
      jug: ['Seat them near the speakers', 0.6, 3, -10, 'They cannot hear enough to complain.', 'They complained. On the mic.'] },
    { t: 'Mehendi artist no-show', at: 'stage', d: 'Forty women are waiting with their hands out.',
      pay: ['Call the premium artist', 28000, 5, 'Premium artist, four assistants. Forty hands done before dinner.'],
      cheap: ['The parlour aunty from the lane', 6000, 0.7, 4, -8, 'Fast hands, old designs. Dadi approves.', 'She did eleven hands and went for chai.'],
      jug: ['The cousin who \u201cdid a course\u201d', 0.3, 5, -13, 'Abstract designs. Everyone calls it modern.', 'It looks like a map of the metro.'] },
    { t: 'Rain on the lawn', at: 'mandap', d: 'An open-air mandap and one very dark cloud.',
      pay: ['Waterproof tent, now', 60000, 7, 'The tent went up as the first drop fell. Papa says it was his idea.'],
      cheap: ['Blue tarpaulin from the tent-wala', 12000, 0.65, 5, -12, 'Ugly, dry, effective.', 'The tarpaulin collected water, then released it on the pandit.'],
      jug: ['Hold the shamiana up yourself', 0, 9, -16, 'Six cousins, four poles, dry mandap. \u201cBaarish shubh hoti hai.\u201d', 'The mandap is a swimming pool.'],
      mini: { kind: 'mash', verb: 'HOLD', ask: 'Keep the shamiana up till the cloud passes. Tap fast.' } },
    { t: 'Dulhe ke dost on the dance floor', at: 'stage', d: 'They have requested the same song six times and removed a shirt.',
      pay: ['Bouncers for the stage', 15000, 3, 'Two bouncers on stage. The boys are now dancing very politely.'],
      cheap: ['Send them a tray of paneer tikka', 3000, 0.85, 3, -7, 'Paneer tikka works faster than security.', 'They ate on the dance floor. With their hands up.'],
      jug: ['Tell them the bar is at the other end', 0.65, 5, -9, 'They left at once. The floor is saved.', 'They found the mic instead.'] },
    { t: 'Caterer wants advance', at: 'buffet', d: 'He has stopped the tandoor until the balance is cleared.',
      pay: ['Clear the full balance', 45000, 5, 'Balance cleared. The tandoor is back on and he is calling you \u201cbeta\u201d again.'],
      cheap: ['Half now on PaisaPe, half after dessert', 20000, 0.75, 3, -10, 'He checked the screenshot twice. Tandoor is back on.', 'He is serving, but the rotis are coming one at a time.'],
      jug: ['Send Tauji to \u201chave a word\u201d', 0.5, 6, -15, 'Tauji had a word. Tandoor is back on.', 'Tauji is now arguing about GST.'] },
    { t: 'Wrong name on the stage', at: 'stage', d: 'The flower backdrop says \u201cRahul weds Priyanka\u201d. Neither is getting married today.',
      pay: ['Florist redoes it', 18000, 4, 'New backdrop, right names. Rahul and Priyanka, whoever you are, all the best.'],
      cheap: ['Print two names and tape them on', 1500, 0.45, 3, -9, 'From ten feet away, perfect.', 'The tape gave up during the varmala.'],
      jug: ['Stand a tall cousin in front', 0.7, 4, -12, 'The cousin has not moved in two hours. Hero.', 'The cousin went for dinner. Photos are ruined.'] },
    { t: 'Varmala drone crashed', at: 'buffet', d: 'It was meant to deliver the garlands. It delivered itself into the paneer.',
      pay: ['Two designer garlands, express', 12000, 3, 'Designer garlands, delivered by a human this time.'],
      cheap: ['Garlands from the phoolwala outside', 1100, 0.7, 4, -8, 'Fresh marigolds. Looks traditional.', 'The garland still had a price tag.'],
      jug: ['String new ones from the decor', 0, 6, -9, 'Two garlands from the gate decor. Nobody will count the flowers.', 'Half a garland. The groom got the smaller half.'],
      mini: { kind: 'collect', item: 'Genda', decoy: 'Plastic', ask: 'Pick the fresh genda phool. Skip the plastic ones.' } },
    { t: 'Bua vs Mausi', at: 'stage', d: 'Both want the front-row sofa. Words have been exchanged about 1997.',
      pay: ['Rent a second sofa', 10000, 5, 'Two sofas, same size. They measured.'],
      cheap: ['Two \u201cVIP\u201d ribbons on two equal chairs', 500, 0.6, 5, -10, 'Both believe they got the better chair.', 'They compared ribbons. One was longer.'],
      jug: ['Make them sit together', 0.25, 10, -14, 'They bonded over criticising the decor.', 'They are no longer on speaking terms. Again.'] },
    { t: 'Tauji wants the mic', at: 'stage', d: 'He has a forty-minute speech and a poem he wrote in 1987.',
      pay: ['Start the fireworks early', 15000, 4, 'The fireworks drowned out stanza one. Tauji is clapping too.'],
      cheap: ['Tip the DJ to \u201close\u201d the mic', 2100, 0.7, 4, -8, 'The mic is \u201cnot working\u201d. What a pity.', 'The DJ handed it over anyway. Stanza two has begun.'],
      jug: ['Block him yourself', 0, 8, -12, 'Tauji diverted to the dessert counter. Poem postponed.', 'Tauji has the mic. He has started from his own wedding.'],
      mini: { kind: 'chase', who: 'Tauji', goal: 'MIC', ask: 'Tap Tauji before he reaches the mic' } },
    { t: 'Lifafa counter unmanned', at: 'gate', d: 'Guests are handing shagun envelopes to whoever is standing nearest.',
      pay: ['Hire a cashier with a register', 8000, 3, 'Every name is going into the register. Papa has relaxed.'],
      cheap: ['Steel trunk, padlock, one sleepy cousin', 1500, 0.7, 3, -7, 'Trunk locked. Cousin awake. Diary updated.', 'The cousin slept. Three lifafas are \u201cmisplaced\u201d.'],
      jug: ['Collect them yourself', 0, 6, -9, 'Every lifafa noted in the diary, with the amount. Especially the \u20b9101 ones.', 'Papa is asking who gave what. Nobody knows.'],
      mini: { kind: 'collect', item: 'Lifafa', decoy: 'Visiting card', ask: 'Grab the lifafas. Skip the visiting cards.' } },
    { t: 'Gas cylinder khatam', at: 'buffet', d: 'The halwai is frying the last jalebi on the final flame.',
      pay: ['Two cylinders, \u201curgent\u201d rate', 9000, 4, 'Two cylinders in ten minutes. Jalebi production has resumed.'],
      cheap: ['Borrow one from the neighbour aunty', 1100, 0.8, 5, -9, 'Aunty gave the cylinder and her opinion on the menu.', 'Aunty wants nine invitations first.'],
      jug: ['\u201cSalad is also food\u201d', 0.2, 4, -14, 'Guests are calling it a healthy wedding.', 'A man is holding an empty plate and making eye contact.'] },
    { t: 'Chappal mix-up', at: 'mandap', d: 'Sixty pairs outside the mandap. Chachaji has left in someone\u2019s size-six sandals.',
      pay: ['Token counter with a boy', 6000, 3, 'The boy hands out tokens like a bank teller. Not one pair lost.'],
      cheap: ['Chalk numbers on every sole', 500, 0.5, 3, -7, 'Pair 34, please collect. It works.', 'The chalk rubbed off on the carpet. So did the system.'],
      jug: ['Announce \u201ccheck your feet\u201d', 0.65, 4, -9, 'Six people looked down and quietly swapped.', 'Nobody looked. Chachaji is still in the sandals.'] },
    { t: 'Kids near the chocolate fountain', at: 'buffet', d: 'Four children, one fountain, zero adults. A lehenga is in the splash zone.',
      pay: ['Nanny for a kids\u2019 corner', 12000, 4, 'Kids\u2019 corner with colouring books. The lehenga survives.'],
      cheap: ['Pay the eldest kid to supervise', 500, 0.55, 4, -9, 'The eldest runs a tight ship. Fountain is safe.', 'The eldest took the money and joined them.'],
      jug: ['Catch the ringleader', 0, 7, -11, 'Chintu intercepted. He has been given a job: counting chairs.', 'Chintu reached the fountain. The lehenga did not survive.'],
      mini: { kind: 'chase', who: 'Chintu', goal: 'FOUNTAIN', ask: 'Tap Chintu before he reaches the fountain' } },
    { t: 'Relatives need a pickup', at: 'road', d: 'Nine people at the railway station. They were told \u201ckoi aa jayega\u201d.',
      pay: ['Book two Udan Cab SUVs', 7000, 4, 'Two SUVs. Mamaji got the front seat and the AC vent.'],
      cheap: ['Send the tempo that brought the flowers', 1500, 0.65, 3, -8, 'They arrived smelling of marigold. Happy.', 'Mamaji rode next to the generator. He has feedback.'],
      jug: ['\u201cAuto le lo, hum de denge\u201d', 0.35, 3, -11, 'They took an auto. Nobody mentioned the fare again.', 'They kept the receipt. It is on the family GupShup group.'] }
  ];
  const GIVERS = ['Sharma ji', 'Mama ji', 'Padosi', 'Office wale', 'Door ke chacha', 'Papa\u2019s friend', 'Verma aunty', 'Bua'];
  const IGNORED = ['nobody handled it. The aunties are talking.', 'left to sort itself out. It did not.', 'ignored. It is now a story on the family GupShup group.', 'nobody came. Bua has already told Mausi.', 'still pending. Papa is asking where you are.'];
  const VENUE = (() => {
    const cols = ['#f5b700', '#e8327c', '#fff1cf', '#35b37a'];
    let lights = '';
    for (let i = 0; i < 12; i++) { const x = 15 + 30 * i; lights += '<circle class="kal-shaadi-bulb" style="animation-delay:' + (i % 4) * 0.3 + 's" cx="' + x + '" cy="' + (10 + 8 * Math.abs(Math.sin(Math.PI * x / 90))).toFixed(1) + '" r="3" fill="' + cols[i % 4] + '"/>'; }
    const guest = (x, y, c) => '<circle cx="' + x + '" cy="' + y + '" r="4" fill="#c98a5a"/><rect x="' + (x - 5) + '" y="' + (y + 4) + '" width="10" height="12" rx="3" fill="' + c + '"/>';
    const label = (x, s) => '<text x="' + x + '" y="129" text-anchor="middle" font-size="8.5" font-weight="800" letter-spacing=".8" fill="#fff1cf" fill-opacity=".75">' + s + '</text>';
    return '<svg viewBox="0 0 360 172" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<rect width="360" height="172" fill="#06222a"/><rect y="118" width="360" height="54" fill="#14553f"/><rect x="304" y="118" width="56" height="54" fill="#27343a"/>' +
      '<path d="M308 146h10m8 0h10m8 0h10" stroke="#fff1cf" stroke-opacity=".5" stroke-width="2"/>' +
      '<path d="M0 10Q45 26 90 10T180 10T270 10T360 10" fill="none" stroke="#fff1cf" stroke-opacity=".35"/>' + lights +
      // gate
      '<rect x="14" y="62" width="8" height="56" fill="#f5b700"/><rect x="50" y="62" width="8" height="56" fill="#f5b700"/><path d="M16 64Q36 34 56 64" fill="none" stroke="#e8327c" stroke-width="7"/>' +
      // stage
      '<rect x="92" y="56" width="48" height="48" rx="4" fill="#e8327c"/><text x="116" y="78" text-anchor="middle" font-size="8" font-weight="800" fill="#fff1cf">RAHUL</text><text x="116" y="87" text-anchor="middle" font-size="6" fill="#fff1cf">weds</text><text x="116" y="97" text-anchor="middle" font-size="8" font-weight="800" fill="#fff1cf">PRIYANKA</text>' +
      '<rect x="82" y="104" width="68" height="14" fill="#7a4a2a"/><rect x="82" y="84" width="9" height="20" fill="#1b2a30"/><rect x="141" y="84" width="9" height="20" fill="#1b2a30"/><circle cx="86.5" cy="94" r="3" fill="#5c7480"/><circle cx="145.5" cy="94" r="3" fill="#5c7480"/>' +
      // mandap
      '<rect x="166" y="66" width="4" height="52" fill="#fff1cf"/><rect x="206" y="66" width="4" height="52" fill="#fff1cf"/><polygon points="158,68 188,40 218,68" fill="#f5b700"/><path d="M166 68q11 12 22 0q11 12 22 0" fill="none" stroke="#e8327c" stroke-width="3"/><polygon points="183,116 188,100 193,116" fill="#ff8f3a"/><rect x="180" y="114" width="16" height="4" fill="#7a4a2a"/>' +
      // buffet
      '<rect x="230" y="62" width="68" height="10" rx="2" fill="#35b37a"/><path d="M230 72h68" stroke="#fff1cf" stroke-width="3" stroke-dasharray="6 6"/><rect x="232" y="72" width="3" height="46" fill="#fff1cf"/><rect x="293" y="72" width="3" height="46" fill="#fff1cf"/>' +
      '<rect x="238" y="98" width="52" height="20" fill="#fff1cf"/><path d="M242 98a7 7 0 0 1 14 0zM257 98a7 7 0 0 1 14 0zM272 98a7 7 0 0 1 14 0z" fill="#b9c4c8"/>' +
      // road: car
      '<path d="M314 112v-10h8l5-9h16l5 9h4v10z" fill="#f5b700"/><circle cx="323" cy="113" r="5" fill="#06222a"/><circle cx="345" cy="113" r="5" fill="#06222a"/>' +
      label(36, 'GATE') + label(116, 'STAGE') + label(188, 'MANDAP') + label(264, 'BUFFET') + label(333, 'ROAD') +
      guest(70, 144, '#e8327c') + guest(152, 150, '#f5b700') + guest(224, 142, '#35b37a') + guest(286, 152, '#fff1cf') + guest(22, 152, '#5aa9e6') +
      '</svg>';
  })();

  const pct = n => Math.round(n * 100) + '%';
  const weighted = list => { let r = Math.random() * list.reduce((s, a) => s + a[1], 0); for (const a of list) { if ((r -= a[1]) <= 0) return a[0]; } return list[0][0]; };
  const press = (el, fn) => el.addEventListener('pointerdown', e => { e.preventDefault(); fn(); });

  // Hands-on jugaad. Each returns { el, update(dt) -> true | false | undefined, key(k) }.
  function miniShell(spec, countText) {
    const el = KV.el('div', 'kal-shaadi-mini');
    const count = KV.el('b', 'kal-shaadi-count', countText);
    const ask = KV.el('p', 'kal-shaadi-ask'); ask.append(document.createTextNode(spec.ask + ' '), count);
    const bar = KV.el('div', 'timer', '<i></i>'), arena = KV.el('div', 'kal-shaadi-arena kal-shaadi-' + spec.kind);
    el.append(ask, bar, arena);
    return { el, count, fill: bar.firstChild, arena };
  }
  const MINIS = {
    chase(spec, m, grace) {
      const s = miniShell(spec, '0 / ' + m.taps), LANES = [14, 44, 74];
      const goal = KV.el('div', 'kal-shaadi-goal', spec.goal);
      const who = KV.el('button', 'kal-shaadi-runner', '<i></i><u></u><span>' + spec.who + '</span>'); who.type = 'button';
      s.arena.append(goal, who);
      LANES.forEach((y, i) => { const k = KV.el('span', 'kal-shaadi-lane', String(i + 1)); k.style.top = y + '%'; s.arena.appendChild(k); });
      let p = 0, v = 1 / m.time, lane = 1, taps = 0, result, dodgeT = KV.rand(m.dodge[0], m.dodge[1]);
      const swerve = () => { lane = (lane + (Math.random() < 0.5 ? 1 : 2)) % 3; dodgeT = KV.rand(m.dodge[0], m.dodge[1]); };
      const place = () => { who.style.left = (3 + p * 68) + '%'; who.style.top = LANES[lane] + '%'; };
      const hit = () => {
        if (result != null) return;
        taps++; s.count.textContent = taps + ' / ' + m.taps; KV.sfx('tap');
        who.classList.remove('kal-shaadi-pop'); void who.offsetWidth; who.classList.add('kal-shaadi-pop');
        if (taps >= m.taps) { result = true; return; }
        p = Math.max(0, p - m.knock); v *= m.speedup; swerve(); place();
      };
      press(who, hit); place();
      return {
        el: s.el,
        update(dt) {
          if (result != null) return result;
          if ((grace -= dt) > 0) return;
          p += v * dt; if ((dodgeT -= dt) <= 0) swerve();
          place(); s.fill.style.transform = 'scaleX(' + Math.max(0, 1 - p) + ')';
          if (p >= 1) result = false;
        },
        key(k) { const i = '123'.indexOf(k); if (i < 0 || k === '') return; if (i === lane) hit(); else KV.sfx('tick'); }
      };
    },
    collect(spec, m, grace) {
      const s = miniShell(spec, '0 / ' + m.need);
      const holes = [];
      for (let i = 0; i < 6; i++) {
        const b = KV.el('button', 'kal-shaadi-hole', '<kbd>' + (i + 1) + '</kbd><span></span>'); b.type = 'button';
        const h = { b, label: b.lastChild, kind: null, t: 0 }; holes.push(h); s.arena.appendChild(b);
        press(b, () => tap(h));
      }
      let T = m.time, spawnT = 0, got = 0, result;
      const clear = h => { h.kind = null; h.b.className = 'kal-shaadi-hole'; h.label.textContent = ''; };
      const flash = (h, cls) => { h.b.classList.add(cls); };
      function tap(h) {
        if (result != null || !h.kind) return;
        const good = h.kind === 'good'; clear(h); flash(h, good ? 'kal-shaadi-yes' : 'kal-shaadi-no');
        got = Math.max(0, got + (good ? 1 : -1)); s.count.textContent = got + ' / ' + m.need;
        KV.sfx(good ? 'coin' : 'bad');
        if (got >= m.need) result = true;
      }
      return {
        el: s.el,
        update(dt) {
          if (result != null) return result;
          if ((grace -= dt) > 0) return;
          T -= dt; s.fill.style.transform = 'scaleX(' + Math.max(0, T / m.time) + ')';
          for (const h of holes) if (h.kind && (h.t -= dt) <= 0) clear(h);
          if ((spawnT -= dt) <= 0) {
            spawnT = m.every;
            const free = holes.filter(h => !h.kind);
            if (free.length) {
              const h = KV.pick(free), bad = spec.decoy && Math.random() < m.decoyChance;
              h.kind = bad ? 'bad' : 'good'; h.t = m.show; h.label.textContent = bad ? spec.decoy : spec.item;
              h.b.className = 'kal-shaadi-hole kal-shaadi-up kal-shaadi-' + h.kind;
            }
          }
          if (T <= 0) result = false;
        },
        key(k) { const i = '123456'.indexOf(k); if (i >= 0 && k !== '') tap(holes[i]); }
      };
    },
    mash(spec, m, grace) {
      const s = miniShell(spec, '');
      const meter = KV.el('div', 'kal-shaadi-meter', '<i></i>');
      const btn = KV.el('button', 'btn kal-shaadi-mash', spec.verb + '<small>tap tap tap</small>'); btn.type = 'button';
      s.arena.append(meter, btn);
      let T = m.time, val = 0, result;
      const tap = () => { if (result != null) return; val++; KV.sfx('tap'); if (val >= m.need) result = true; };
      press(btn, tap);
      return {
        el: s.el,
        update(dt) {
          if (result != null) return result;
          meter.firstChild.style.transform = 'scaleX(' + Math.min(1, val / m.need) + ')';
          if ((grace -= dt) > 0) return;
          T -= dt; val = Math.max(0, val - m.decay * dt);
          s.fill.style.transform = 'scaleX(' + Math.max(0, T / m.time) + ')';
          if (T <= 0) result = false;
        },
        key(k) { if (k === ' ' || k === 'enter' || k === '1') tap(); }
      };
    }
  };

  // ---------- the season: name, place, the one new thing. Numbers for each wedding are in config (levels). ----------
  const LEVELS = [
    ['Roka at home', 'Rajouri Garden, Delhi', 'A small function. Fix each crisis before its bar runs out.'],
    ['Mehendi', 'Chandni Chowk, Delhi', 'Tight budget. The lawn is full of lifafas: tap them or go broke.'],
    ['Sangeet', 'GT Karnal Road, Delhi', 'VIP rishtedaar are watching some crises. Izzat counts double there.'],
    ['Baraat', 'Silk Board, Bengaluru', 'Traffic. Crises now arrive two at a time.'],
    ['Monsoon wedding', 'Marine Drive, Mumbai', 'Baarish. While it rains, sasta and jugaad odds drop.'],
    ['Destination wedding', 'Lake Pichola, Udaipur', 'Destination rates. Everything costs one and a half times.'],
    ['Reception', 'Park Street, Kolkata', 'Vendors slip BILLS among the lifafas. Do not tap a bill.'],
    ['Pheras at midnight', 'Hazratganj, Lucknow', 'Bijli keeps going. In the dark you cannot see the odds.'],
    ['Double booking', 'Sector 17, Chandigarh', 'Two weddings, one lawn. Four crises at once, and faster hands needed.'],
    ['The big fat finale', 'Amer Road, Jaipur', 'Eighteen crises, VIPs, rain and palace prices. Everything you have learnt.']
  ];
  const UPGRADES = {
    walkie: ['Walkie-talkie', 'Crises wait 20% longer'],
    diary: ['Lifafa diary', 'Lifafas stay longer and pay 25% more'],
    rate: ['Vendor rate card', 'Pakka fixes cost 15% less'],
    cousins: ['Cousin army', 'Hands-on jugaad needs fewer taps'],
    mausi: ['Mausi network', 'Sasta fixes work 8% more often'],
    skin: ['Moti chamdi', 'Start with +10 izzat, ignored crises hurt less']
  };
  const BADGES = {
    pehli: ['Pehli Shaadi', 'Finish your first wedding'],
    kanjoos: ['Kanjoos Planner', 'Earn a star without one pakka fix'],
    haath: ['Haath Ka Kaam', 'Win 5 hands-on jugaads in one wedding'],
    lifafa: ['Lifafa Inspector', 'Collect 15 lifafas in one wedding'],
    changa: ['Sab Changa Si', 'Finish a wedding on 100 izzat'],
    fufaji: ['Fufaji Approved', 'Catch Fufaji before the exit'],
    zero: ['Zero Kalesh', 'A wedding with nothing failed and nothing ignored'],
    season: ['Season Sorted', 'Earn a star at all ten weddings'],
    raat: ['Raat Bhar Jagrata', 'Handle 30 crises in one endless night']
  };
  const DAILY_TWISTS = [['vip', 0.35, 'VIP rishtedaar are watching.'], ['pair', 0.4, 'Crises arrive in pairs.'], ['weather', 'rain', 'Baarish on and off.'], ['costMult', 1.4, 'Wedding-season rates: everything costs more.'], ['bills', 0.3, 'Bills are hiding among the lifafas.'], ['weather', 'dark', 'Bijli keeps going.']];
  // best to worst: three, two, one, zero stars
  const TITLES = [
    ['Wedding Planner of the Year', 'Three aunties have asked for your card. One has a daughter.'],
    ['Jugaad Champion', 'Held together with tape, charm and one sleepy cousin.'],
    ['Shaadi Ho Gayi, Bas', 'They are married. The album will be cropped.'],
    ['Family GupShup Villain', 'This wedding will be discussed for three generations.']
  ];
  const STAR = n => '<span class="kal-shaadi-stars" aria-hidden="true">' + [0, 1, 2].map(i => '<i' + (i < n ? ' class="kal-shaadi-on"' : '') + '></i>').join('') + '</span>';

  // ---------- saved progress: one object, sanitised on load, kept in memory when storage is unavailable ----------
  const KEY = 'g:kal-shaadi:save', N = LEVELS.length;
  let S = null, pending = null;
  function load() {
    if (S) return S;
    const raw = KV.store.get(KEY, null), o = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
    const num = (v, max) => { v = Math.floor(Number(v)); return isFinite(v) && v > 0 ? Math.min(v, max) : 0; };
    const list = (v, ok) => (Array.isArray(v) ? v : []).filter((x, i, a) => typeof x === 'string' && Object.prototype.hasOwnProperty.call(ok, x) && a.indexOf(x) === i);
    const per = (v, max) => Array.from({ length: N }, (_, i) => num(Array.isArray(v) ? v[i] : 0, max));
    const d = o.daily && typeof o.daily === 'object' ? o.daily : {};
    S = {
      v: 1, played: o.played === true, unlocked: Math.max(1, num(o.unlocked, N)), stars: per(o.stars, 3), best: per(o.best, 1e6),
      fees: num(o.fees, 1e8), ups: list(o.ups, UPGRADES), ach: list(o.ach, BADGES), endless: num(o.endless, 1e7),
      daily: { day: typeof d.day === 'string' ? d.day.slice(0, 10) : '', best: num(d.best, 1e6) }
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
  const shuffled = (arr, rng) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  KV.games['kal-shaadi'] = {
    group: 'kal', name: 'Shaadi Planner', deva: '\u0936\u093e\u0926\u0940',
    tagline: 'Ten weddings, one planner, zero margin. Protect the family izzat.',
    how: ['Crises pop up around the venue. Fix each before its bar runs out.', 'Pakka costs a lot. Sasta and jugaad are a gamble, and the odds drop the longer you wait.', 'Some jugaad you do with your own hands. Tap shagun lifafas on the lawn for extra budget.', 'Izzat and leftover budget become stars. Stars open the next wedding; your fees buy upgrades.'],
    controls: 'Tap a fix, tap the ! markers to switch crisis. Keys: 1 2 3 choose, arrows switch, E grabs a lifafa.',
    scoreLabel: 'points', skipIntro: true,
    progress() { const s = load(); return !s.played ? '' : (s.stars[N - 1] ? 'Season done' : 'Wedding ' + s.unlocked + ' of ' + N) + ' \u00b7 ' + starTotal() + (starTotal() === 1 ? ' star' : ' stars'); },
    stars() { return starTotal(); },
    create(stage, api) {
      const C = api.config, M = C.mini, U = C.meta.upgrades;
      load();
      const root = KV.el('div', 'kal-shaadi-root'); stage.appendChild(root);
      let loop = null, keys = null, dead = false;
      const quiet = () => { if (loop) { loop.stop(); loop = null; } if (keys) { keys.dispose(); keys = null; } };
      const has = id => S.ups.includes(id);
      const btn = (cls, html, fn) => { const b = KV.el('button', cls, html); b.type = 'button'; b.addEventListener('click', fn); return b; };
      const nextUp = () => Object.keys(UPGRADES).filter(id => !has(id)).sort((a, b) => U[a].cost - U[b].cost)[0];
      const levelName = i => 'Wedding ' + (i + 1) + ': ' + LEVELS[i][0];

      // ---------- between-wedding screen: continue, pick a wedding, daily, endless, upgrades, badges ----------
      function menu() {
        quiet(); root.className = 'kal-shaadi-root kal-shaadi-menu'; root.innerHTML = ''; api.hud([['Stars', starTotal() + ' / ' + N * 3], ['Fees', KV.inr(S.fees)], ['Badges', S.ach.length + ' / ' + Object.keys(BADGES).length]]);
        const cur = Math.min(S.unlocked, N) - 1, done = S.stars[N - 1] > 0;
        const go = btn('btn kal-shaadi-go', '<small>' + (done ? 'Season done. Play any wedding again' : S.stars[cur] ? 'Replay' : 'Continue') + '</small>' + levelName(cur) + '<span>' + LEVELS[cur][1] + '</span>', () => start({ mode: 'level', level: cur }));
        const grid = KV.el('div', 'kal-shaadi-grid');
        LEVELS.forEach((L, i) => {
          const open = i < S.unlocked, b = btn('kal-shaadi-lv' + (i === cur ? ' kal-shaadi-cur' : ''), '<b>' + (i + 1) + '</b>' + (open ? STAR(S.stars[i]) : '<span>Locked</span>'), () => start({ mode: 'level', level: i }));
          b.disabled = !open; b.setAttribute('aria-label', levelName(i) + ', ' + L[1] + (open ? ', ' + S.stars[i] + ' of 3 stars' : ', locked')); grid.appendChild(b);
        });
        const today = S.daily.day === dayKey() ? S.daily.best : 0, endOpen = S.unlocked > C.endless.unlockAfter;
        const modes = KV.el('div', 'kal-shaadi-modes');
        const daily = btn('btn alt kal-shaadi-mode', 'Aaj ki shaadi<small>' + (today ? 'Today\u2019s best ' + today.toLocaleString('en-IN') : 'Same wedding for everyone today') + '</small>', () => start({ mode: 'daily' }));
        const endless = btn('btn alt kal-shaadi-mode', 'Endless season<small>' + (!endOpen ? 'Opens after wedding ' + C.endless.unlockAfter : S.endless ? 'Best ' + S.endless.toLocaleString('en-IN') : 'How long can you last?') + '</small>', () => start({ mode: 'endless' }));
        endless.disabled = !endOpen; modes.append(daily, endless);
        const shop = KV.el('div', 'kal-shaadi-shop'), want = nextUp();
        shop.appendChild(KV.el('p', 'kal-shaadi-h', 'Upgrades <span>' + (want ? (S.fees >= U[want].cost ? 'You can afford ' + UPGRADES[want][0] : KV.inr(U[want].cost - S.fees) + ' more for ' + UPGRADES[want][0]) : 'All bought') + '</span>'));
        Object.keys(UPGRADES).forEach(id => {
          const own = has(id), b = btn('kal-shaadi-up' + (own ? ' kal-shaadi-own' : ''), '<b>' + UPGRADES[id][0] + '</b><span>' + UPGRADES[id][1] + '</span><em>' + (own ? 'Bought' : KV.inr(U[id].cost)) + '</em>', () => {
            if (has(id) || S.fees < U[id].cost) return;
            S.fees -= U[id].cost; S.ups.push(id); save(); KV.sfx('coin'); menu();
          });
          b.disabled = !own && S.fees < U[id].cost; if (own) b.setAttribute('aria-disabled', 'true'); shop.appendChild(b);
        });
        const badges = KV.el('p', 'kal-shaadi-badges', Object.keys(BADGES).map(id => '<span class="' + (S.ach.includes(id) ? 'kal-shaadi-on' : '') + '" title="' + BADGES[id][1] + '">' + BADGES[id][0] + '</span>').join(''));
        root.append(go, grid, modes, shop, badges);
        go.focus({ preventScroll: true });
      }

      // Everything one wedding needs, from the level table, the mode and the upgrades the player owns.
      function params(ctx) {
        const base = { n: C.crises, budget: C.budget, izzatStart: C.izzatStart, maxActive: C.maxActive, pace: 1, vip: 0, pair: 0, weather: null, costMult: 1, bills: 0, shagunRate: 1, miniHard: 1, stars: C.tiers.slice().reverse(), rng: Math.random };
        let P;
        if (ctx.mode === 'level') P = Object.assign(base, C.levels[ctx.level], { name: levelName(ctx.level), place: LEVELS[ctx.level][1], brief: LEVELS[ctx.level][2] });
        else if (ctx.mode === 'daily') {
          const rng = seeded('shaadi' + dayKey()), tw = DAILY_TWISTS[Math.floor(rng() * DAILY_TWISTS.length)];
          P = Object.assign(base, C.daily, { name: 'Aaj ki shaadi', place: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }), brief: tw[2] + ' Same wedding for everyone today.', rng });
          P[tw[0]] = tw[1];
        } else P = Object.assign(base, C.endless.level, { n: Infinity, name: 'Endless season', place: 'Every banquet hall on the highway', brief: 'The weddings never stop. Last as long as you can.', stars: null });
        if (has('skin')) P.izzatStart += U.skin.izzat;
        return P;
      }

      function start(ctx) {
        quiet(); root.className = 'kal-shaadi-root'; root.innerHTML = '';
        const P = params(ctx), endless = ctx.mode === 'endless', firstEver = !S.played && ctx.mode === 'level' && ctx.level === 0;
        const phases = KV.el('div', 'kal-shaadi-phases', PHASES.map(p => '<span>' + p + '</span>').join(''));
        const venue = KV.el('div', 'kal-shaadi-venue', VENUE + '<div class="kal-shaadi-sky"></div>');
        const log = KV.el('p', 'kal-shaadi-log', firstEver ? 'Guests are arriving. Something will go wrong any second.' : P.name + ', ' + P.place + '.');
        const panel = KV.el('div', 'kal-shaadi-panel');
        root.append(phases, venue, log, panel);

        let deck = shuffled(CRISES, P.rng);
        let budget = P.budget, izzat = Math.min(C.izzat, P.izzatStart), dealt = 0, resolved = 0, spawnT = firstEver ? C.firstSpawn : C.briefSeconds, active = [], focus = null, ended = false, endT = 0;
        let mini = null, miniCard = null, guardT = 0, waiting = false, envs = [], envT = C.shagun.firstAt, envSeen = firstEver ? 0 : 1, floats = [], refs = null, lastPhase = -1;
        let streak = 0, wOn = false, wT = P.weather ? C.weather.firstAt : Infinity;
        const st = { paid: 0, cheapWin: 0, cheapN: 0, jugWin: 0, jugN: 0, ignored: 0, shagun: 0, lifafas: 0, ok: 0, failed: 0, minis: 0, bestStreak: 0, fufaji: false };
        // 0..1 through the wedding; in endless it is how far up the ramp the night has climbed
        const progress = () => endless ? Math.min(1, resolved / C.endless.ramp) : resolved / P.n;
        const over = () => endless ? Math.max(0, resolved - C.endless.ramp) : 0;
        const lerp = (r, k) => r.start + (r.end - r.start) * k;
        const price = (c, kind) => Math.round(c[kind][1] * P.costMult * (kind === 'pay' && has('rate') ? U.rate.pay : 1) / 100) * 100;
        // Sasta and jugaad odds hold for a moment, then slide while the crisis is left waiting. Rain takes more off.
        const odds = (card, base, cheap) => Math.max(C.odds.floor, base + (cheap && has('mausi') ? U.mausi.odds : 0) - (wOn && P.weather === 'rain' ? C.weather.rainOdds : 0) - C.odds.drop * KV.clamp((1 - card.t / card.total - C.odds.hold) / (1 - C.odds.hold), 0, 1));
        const say = (s, good) => { log.textContent = s; log.className = 'kal-shaadi-log ' + (good ? 'kal-shaadi-good' : 'kal-shaadi-bad'); };

        function float(text, xPct, yPct, good, wide) {
          const f = KV.el('span', 'kal-shaadi-float ' + (good ? 'kal-shaadi-good' : 'kal-shaadi-bad')); f.textContent = text;
          f.style.left = KV.clamp(xPct, wide ? 30 : 14, wide ? 70 : 86) + '%'; f.style.top = yPct + '%';
          venue.appendChild(f); floats.push({ el: f, t: 1.1 });
        }
        function shake() { venue.classList.remove('kal-shaadi-shake'); void venue.offsetWidth; venue.classList.add('kal-shaadi-shake'); }

        function refreshButtons() {
          if (!refs) return;
          refs.pay.disabled = price(refs.card.c, 'pay') > budget; refs.cheap.disabled = price(refs.card.c, 'cheap') > budget;
        }
        function setFocus(card) {
          focus = card; if (card) guardT = Math.max(guardT, C.tapGuard.card);
          active.forEach(a => a.marker.classList.toggle('kal-shaadi-sel', a === card));
          renderPanel();
        }
        // Updates the parts of the open card that change while it is on screen, without rebuilding it under the player's finger.
        function syncCard() {
          if (!refs) return;
          const more = active.length - 1;
          refs.next.hidden = more < 1; refs.next.textContent = more + ' more waiting \u203a';
          const card = refs.card, c = card.c, dark = wOn && P.weather === 'dark';
          const cheap = (dark ? '??' : pct(odds(card, c.cheap[2], true))) + ' works', jug = c.mini ? '' : (dark ? '??' : pct(odds(card, c.jug[1]))) + ' works';
          if (cheap !== refs.cheapPct) { refs.cheapPct = cheap; refs.cheapMeta.textContent = KV.inr(price(c, 'cheap')) + ' \u00b7 ' + cheap; }
          if (jug && jug !== refs.jugPct) { refs.jugPct = jug; refs.jugMeta.textContent = 'Free \u00b7 ' + jug; }
          const late = !dark && odds(card, c.cheap[2]) < c.cheap[2] - 0.005;
          if (late !== refs.late) { refs.late = late; refs.cheapMeta.classList.toggle('kal-shaadi-drop', late); refs.jugMeta.classList.toggle('kal-shaadi-drop', late && !c.mini); }
        }
        function cycle(step) {
          if (mini || active.length < 2) return;
          const order = active.slice().sort((a, b) => PLACES[a.c.at].x - PLACES[b.c.at].x || a.slot - b.slot);
          setFocus(order[(order.indexOf(focus) + step + order.length) % order.length]); KV.sfx('tap');
        }
        function option(n, cls, label, meta, fn) {
          const b = KV.el('button', 'btn kal-shaadi-opt ' + cls, '<kbd>' + n + '</kbd><span></span><small>' + meta + '</small>');
          b.type = 'button'; b.children[1].textContent = label; b.addEventListener('click', () => { if (guardT <= 0) fn(); }); return b;
        }
        function renderPanel() {
          panel.innerHTML = ''; refs = null;
          if (mini) { panel.appendChild(mini.el); return; }
          if (!focus) {
            let html;
            if (dealt >= P.n) html = '<b>Vidaai time.</b>Everyone is crying on schedule.';
            else if (dealt || firstEver) html = '<b>All calm. Suspicious.</b>Tap the shagun lifafas on the lawn while you can.';
            else html = '<small>' + P.place + '</small><b>' + P.name + '</b>' + P.brief + (P.stars ? '<span class="kal-shaadi-goal3">' + P.stars.map((t, i) => STAR(i + 1) + ' ' + t.toLocaleString('en-IN')).join('') + '</span>' : '') + '<em>Tap to begin</em>';
            const calm = KV.el('div', 'kal-shaadi-calm', html);
            if (!dealt && !firstEver) calm.addEventListener('pointerdown', () => { spawnT = Math.min(spawnT, 0.15); });
            panel.appendChild(calm); return;
          }
          const card = focus, c = card.c, el = KV.el('div', 'kal-shaadi-card' + (card.vip ? ' kal-shaadi-vip' : ''));
          const head = KV.el('div', 'kal-shaadi-head', '<span>' + (card.vip ? 'VIP watching \u00b7 izzat \u00d72' : PLACES[c.at].name) + '</span>');
          const next = KV.el('button', 'kal-shaadi-next'); next.type = 'button';
          next.addEventListener('click', () => cycle(1)); head.appendChild(next);
          const h = KV.el('h4'); h.textContent = c.t; const d = KV.el('p'); d.textContent = c.d;
          const pay = option(1, 'kal-shaadi-pay', c.pay[0], KV.inr(price(c, 'pay')) + ' \u00b7 pakka', () => choose(card, 'pay'));
          const cheap = option(2, 'kal-shaadi-cheap', c.cheap[0], '', () => choose(card, 'cheap'));
          const jug = option(3, 'kal-shaadi-jug', c.jug[0], 'Free \u00b7 your hands', () => choose(card, 'jug'));
          const bar = KV.el('div', 'timer', '<i></i>');
          el.append(head, h, d, bar, pay, cheap, jug);
          panel.appendChild(el); refs = { card, pay, cheap, next, cheapMeta: cheap.lastChild, jugMeta: jug.lastChild, fill: bar.firstChild };
          refreshButtons(); syncCard();
        }

        function resolve(card, ok, delta, line, extra) {
          // endless nights get harsher the longer they run
          if (delta < 0) delta = Math.round(delta * (1 + over() * C.endless.harsher));
          if (card.vip) delta *= 2;
          if (ok) { st.ok++; streak++; st.bestStreak = Math.max(st.bestStreak, streak); if (streak >= C.streak.from) { delta += C.streak.izzat; extra = (extra || '') + '  \u00d7' + streak + ' streak'; } } else { st.failed++; streak = 0; }
          izzat = KV.clamp(izzat + delta, 0, C.izzat);
          say(line, ok); float((delta > 0 ? '+' : '') + delta + ' izzat' + (extra || ''), PLACES[card.c.at].x, 22 + card.slot * 26, ok, !!extra);
          if (!ok) shake();
          card.marker.remove(); active = active.filter(a => a !== card); resolved++;
          if (focus === card) setFocus(active.slice().sort((a, b) => a.t - b.t)[0] || null); else syncCard();
        }
        function choose(card, kind) {
          if (mini || ended || endT || !active.includes(card)) return;
          const c = card.c, cost = kind === 'jug' ? 0 : price(c, kind);
          if (cost > budget) { KV.sfx('bad'); say('Not enough budget for that. Go sasta, do jugaad, or collect shagun.', false); return; }
          if (kind === 'pay') {
            budget -= cost; st.paid++; KV.sfx('coin');
            resolve(card, true, c.pay[2], c.pay[3], '  \u2212' + KV.inr(cost));
          } else if (kind === 'cheap') {
            budget -= cost; const ok = Math.random() < odds(card, c.cheap[2], true); st.cheapN++; if (ok) st.cheapWin++;
            KV.sfx(ok ? 'good' : 'bad'); resolve(card, ok, ok ? c.cheap[3] : c.cheap[4], ok ? c.cheap[5] : c.cheap[6]);
          } else if (c.mini) {
            const m = Object.assign({}, M[c.mini.kind]), hard = P.miniHard * (1 + over() * C.endless.miniHarder);
            m.time /= hard; if (has('cousins')) { const k = U.cousins[c.mini.kind]; if (m.taps) m.taps -= k; else m.need -= k; }
            KV.sfx('tap'); miniCard = card; mini = MINIS[c.mini.kind](c.mini, m, M.grace);
            root.classList.add('kal-shaadi-busy'); renderPanel();
          } else jugDone(card, Math.random() < odds(card, c.jug[1]));
        }
        function jugDone(card, ok) {
          const j = card.c.jug; st.jugN++; if (ok) { st.jugWin++; if (card.c.mini) { st.minis++; if (card.c.mini.who === 'Fufaji') st.fufaji = true; } }
          KV.sfx(ok ? 'good' : 'bad'); resolve(card, ok, ok ? j[2] : j[3], ok ? j[4] : j[5]);
        }

        function deal() {
          if (dealt && dealt % deck.length === 0) deck = shuffled(CRISES, P.rng);
          const c = deck[dealt % deck.length], k = endless ? progress() : dealt / Math.max(1, P.n - 1);
          dealt++;
          const total = (dealt === 1 && firstEver ? C.timer.first : (C.timer.start + (C.timer.min - C.timer.start) * k) / P.pace) * (has('walkie') ? U.walkie.timer : 1);
          const used = active.filter(a => a.c.at === c.at).map(a => a.slot); let slot = 0; while (used.includes(slot)) slot++;
          const vip = P.rng() < P.vip;
          const marker = KV.el('button', 'kal-shaadi-mark' + (vip ? ' kal-shaadi-vip' : ''), '<b>' + (vip ? 'VIP' : '!') + '</b>'); marker.type = 'button';
          marker.setAttribute('aria-label', c.t);
          marker.style.left = PLACES[c.at].x + '%'; marker.style.top = (8 + slot * 27) + '%';
          const card = { c, marker, slot, vip, t: total, total, tick: 0 };
          marker.addEventListener('click', () => { if (mini || focus === card) return; setFocus(card); KV.sfx('tap'); });
          venue.appendChild(marker); active.push(card); KV.sfx('tick');
          if (!focus) setFocus(card); else syncCard();
        }

        function spawnEnv() {
          const first = envSeen++ === 0, roll = first ? 1 : Math.random();
          const kind = roll < P.bills ? 'bill' : roll < P.bills + C.shagun.blessChance ? 'bless' : 'cash';
          const amt = kind === 'cash' ? Math.round(weighted(C.shagun.amounts) * (has('diary') ? U.diary.amount : 1)) : 0;
          const b = KV.el('button', 'kal-shaadi-env kal-shaadi-' + kind + (first ? ' kal-shaadi-first' : ''), '<i></i><span>' + (kind === 'bill' ? 'BILL' : kind === 'bless' ? 'Aashirwad' : KV.inr(amt)) + '</span>' + (first ? '<em>Tap the lifafa</em>' : '')); b.type = 'button';
          b.setAttribute('aria-label', kind === 'bill' ? 'Vendor bill, do not tap' : kind === 'bless' ? 'Dadi\u2019s blessing' : 'Lifafa, ' + amt + ' rupees');
          const x = KV.rand(8, 84); b.style.left = x + '%';
          const env = { el: b, kind, amt, x, t: C.shagun.life * (first ? C.shagun.firstLifeMult : 1) * (has('diary') ? U.diary.life : 1) };
          press(b, () => grab(env));
          venue.appendChild(b); envs.push(env);
        }
        function grab(env) {
          if (ended || !envs.includes(env)) return;
          envs = envs.filter(e => e !== env); env.el.remove();
          if (env.kind === 'bill') { budget = Math.max(0, budget - C.shagun.bill); KV.sfx('bad'); float('\u2212' + KV.inr(C.shagun.bill) + ' tent-wala\u2019s bill', env.x, 58, false, true); }
          else if (env.kind === 'bless') { izzat = KV.clamp(izzat + C.shagun.blessIzzat, 0, C.izzat); KV.sfx('good'); float('+' + C.shagun.blessIzzat + ' izzat \u00b7 Dadi ka aashirwad', env.x, 58, true, true); }
          else { budget += env.amt; st.shagun += env.amt; st.lifafas++; KV.sfx('coin'); float('+' + KV.inr(env.amt) + ' ' + KV.pick(GIVERS), env.x, 58, true, true); }
          refreshButtons();
        }
        const firstCash = () => envs.find(e => e.kind !== 'bill');

        function finish() {
          if (ended) return; ended = true; quiet();
          const done = izzat > 0, level = ctx.mode === 'level' ? ctx.level : -1, fresh = [];
          const badge = id => { if (!S.ach.includes(id)) { S.ach.push(id); fresh.push(BADGES[id][0]); } };
          const score = endless ? st.ok * C.endless.perFix + Math.round(st.shagun / 1000) * C.endless.per1000
            : done ? Math.round(izzat * C.score.izzat + budget / P.budget * C.score.budgetShare) : Math.round(resolved * C.score.perCrisisOnWalkout);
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
            if (stars) { badge('pehli'); if (!st.paid) badge('kanjoos'); if (!st.failed) badge('zero'); if (S.stars.every(Boolean)) badge('season'); }
            if (!stars) { nextLabel = 'Retry wedding ' + (level + 1); pending = ctx; }
            else if (level + 1 < N) { nextLabel = 'Next: ' + LEVELS[level + 1][0] + ', ' + LEVELS[level + 1][1].split(',')[0]; pending = { mode: 'level', level: level + 1, shop: true }; }
            else { nextLabel = 'Endless season'; pending = { mode: 'endless', shop: true }; }
          } else if (endless) {
            S.endless = Math.max(S.endless, score); sub = 'Endless season'; pending = ctx; nextLabel = 'One more night';
            [title, blurb] = TITLES[st.ok >= C.endless.tiers[0] ? 0 : st.ok >= C.endless.tiers[1] ? 1 : st.ok >= C.endless.tiers[2] ? 2 : 3];
            note = 'Handled ' + st.ok + ' crises before the rishtedaar walked out.' + (S.endless > score ? ' Your best night is ' + S.endless.toLocaleString('en-IN') + '.' : '');
            if (st.ok >= 30) badge('raat');
          } else {
            const day = dayKey(), prev = S.daily.day === day ? S.daily.best : 0;
            S.daily = { day, best: Math.max(prev, score) }; sub = 'Aaj ki shaadi, ' + P.place; pending = ctx; nextLabel = 'Try today\u2019s again';
            [title, blurb] = TITLES[3 - stars];
            note = !done ? 'Izzat hit zero. The rishtedaar have walked out.' : prev && score <= prev ? 'Today\u2019s best is still ' + prev.toLocaleString('en-IN') + '.' : 'Today\u2019s best. Everyone gets this same wedding today.';
          }
          if (done && st.minis >= 5) badge('haath'); if (st.lifafas >= 15) badge('lifafa'); if (done && izzat >= C.izzat) badge('changa'); if (st.fufaji) badge('fufaji');
          S.fees += fee; save();
          const want = nextUp();
          const stats = [[endless ? 'Handled' : 'Izzat', endless ? st.ok : izzat + ' / ' + C.izzat], ['Budget', KV.inr(budget)], ['Shagun', KV.inr(st.shagun) + ' (' + st.lifafas + ')'],
            ['Sasta', st.cheapWin + ' of ' + st.cheapN + ' worked'], ['Jugaad', st.jugWin + ' of ' + st.jugN + ' worked'], ['Ignored', st.ignored], ['Streak', st.bestStreak + ' in a row'],
            ['Fees', '+' + KV.inr(fee) + ' earned'], ['Upgrade', want ? (S.fees >= U[want].cost ? UPGRADES[want][0] + ' ready' : KV.inr(U[want].cost - S.fees) + ' to ' + UPGRADES[want][0]) : 'All bought']];
          if (fresh.length) stats.push(['Badge', fresh.join(', ')]);
          api.end({ score, display: score.toLocaleString('en-IN'), title, blurb, note, stats, sub, nextLabel, stars: P.stars ? stars : undefined });
        }

        keys = KV.keys(k => {
          if (ended || endT) return;
          if (mini) { mini.key(k); return; }
          if (!dealt && !firstEver && (k === ' ' || k === 'enter')) { spawnT = Math.min(spawnT, 0.15); return; }
          if (k === 'arrowright' || k === 'arrowdown' || k === 'd') cycle(1);
          else if (k === 'arrowleft' || k === 'arrowup' || k === 'a') cycle(-1);
          else if (k === 'e' || k === ' ') { const e = firstCash(); if (e) grab(e); }
          // keys skip the short new-card guard but not the longer one after a mini-game, where 1 and Space were being mashed
          else if (focus && guardT <= C.tapGuard.card && (k === '1' || k === '2' || k === '3')) choose(focus, ['pay', 'cheap', 'jug'][k - 1]);
        });

        renderPanel();
        loop = KV.loop(dt => {
          for (const f of floats) if ((f.t -= dt) <= 0) f.el.remove();
          floats = floats.filter(f => f.t > 0);
          if (endT) { if ((endT -= dt) <= 0) finish(); return; }
          guardT -= dt;
          if (waiting !== guardT > 0) { waiting = guardT > 0; panel.classList.toggle('kal-shaadi-wait', waiting); }
          if (mini) {
            const r = mini.update(dt);
            if (r != null) { const card = miniCard; mini = miniCard = null; root.classList.remove('kal-shaadi-busy'); guardT = C.tapGuard.afterMini; jugDone(card, r); }
          } else {
            for (const a of active.slice()) {
              a.t -= dt;
              a.marker.style.setProperty('--p', Math.max(0, a.t / a.total));
              if (a.t <= C.hotSeconds) {
                a.marker.classList.add('kal-shaadi-hot');
                if (Math.ceil(a.t) !== a.tick) { a.tick = Math.ceil(a.t); if (a.t > 0) KV.sfx('tick'); }
              }
              if (a.t <= 0) { st.ignored++; KV.sfx('bad'); resolve(a, false, -Math.round(lerp(C.expire, progress()) * (has('skin') ? U.skin.expire : 1)), a.c.t + ': ' + KV.pick(IGNORED)); }
            }
            if (refs) { syncCard(); refs.fill.style.transform = 'scaleX(' + Math.max(0, refs.card.t / refs.card.total) + ')'; refs.fill.parentNode.classList.toggle('kal-shaadi-hot', refs.card.t <= C.hotSeconds); }
            // Crises arrive on the wedding's clock, not the player's: being quick buys calm, being slow stacks them up.
            if (dealt < P.n && (spawnT -= dt) <= 0 && active.length < P.maxActive) {
              deal(); if (dealt < P.n && active.length < P.maxActive && P.rng() < P.pair) deal();
              spawnT = lerp(C.spawnEvery, endless ? progress() : dealt / P.n) / P.pace / (1 + over() * C.endless.faster);
            }
            if (dealt && (wT -= dt) <= 0) {
              wOn = !wOn; wT = wOn ? C.weather.on : C.weather.off; root.classList.toggle('kal-shaadi-' + P.weather, wOn);
              if (wOn) { KV.sfx('tick'); say(P.weather === 'rain' ? 'Baarish shuru. Sasta and jugaad odds are slipping.' : 'Bijli gayi. You cannot see the odds till it is back.', false); }
              else say(P.weather === 'rain' ? 'Rain stopped. Odds are back to normal.' : 'Bijli aa gayi. Everyone cheered.', true);
            }
            for (const e of envs.slice()) if ((e.t -= dt) <= 0) { e.el.remove(); envs = envs.filter(x => x !== e); }
            if (dealt && (envT -= dt * P.shagunRate * (active.length ? 1 : C.shagun.calmRate)) <= 0) { spawnEnv(); envT = KV.rand(C.shagun.every[0], C.shagun.every[1]); }
          }
          const ph = endless ? Math.floor(resolved / 3) % PHASES.length : Math.min(PHASES.length - 1, Math.floor(progress() * PHASES.length));
          if (ph !== lastPhase) { lastPhase = ph; [...phases.children].forEach((s, i) => { s.className = i < ph ? 'kal-shaadi-done' : i === ph ? 'kal-shaadi-on' : ''; }); }
          api.hud([['Izzat', izzat + ' / ' + C.izzat, izzat <= C.warn.izzat], ['Budget', KV.inr(budget), budget < C.warn.budget], endless ? ['Handled', st.ok] : ['Crises', resolved + ' / ' + P.n]]);
          if (izzat <= 0 || resolved >= P.n) { envs.forEach(e => e.el.remove()); envs = []; endT = C.endPause; }
        });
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
