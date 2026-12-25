// Shaadi Kalesh tuning (base values are in js/config.js). The game is a slingshot: drag back, release, land the fix on the crisis.
Object.assign(window.KV_CONFIG.shaadi, {
  izzat: 100, izzatStart: 55, crises: 12, maxActive: 3,
  // Seconds between arrivals, first to last crisis of a wedding (divided by the level's pace).
  firstSpawn: 1.2, spawnEvery: { start: 6, end: 3.6 },
  // Seconds a crisis waits before it counts as ignored, first to last (divided by pace). `first` is the very first one ever.
  timer: { first: 40, start: 13, min: 8.5 }, hotSeconds: 3,
  // Izzat: a fix earns min..max depending on how much of the ring was left; ignoring costs start..end over the wedding.
  gain: { min: 1, max: 4 }, expire: { start: 9, end: 15 }, streak: { from: 3, izzat: 1 },
  endPause: 1.1, briefSeconds: 3.4,
  fling: {
    minPull: 14, maxPull: 130,          // drag distance in canvas units: below min is a cancelled throw, max is full power
    minRange: 36, maxRange: 440,        // how far the fix lands at zero and full power
    maxAngle: 80,                       // degrees either side of straight up
    timeBase: 0.34, speed: 560,         // flight seconds = timeBase + range / speed
    lift: 0.1,                          // arc height as a share of range (looks only)
    preview: 0.55, previewDots: 13,     // share of the arc shown as dots before the upgrade
    reload: 2.1, swap: 0.5,             // seconds for a belt slot to refill; share of that when the belt swaps in a needed fix
    cooldown: 0.25, splash: 2, bull: 9, // seconds between throws; extra hit radius; a landing this close to centre is a bullseye
    high: { hold: 0.55, still: 6, keep: 16, time: 1.5, lift: 0.34 },   // high lob: seconds held still, how still, how far it may be corrected, flight time factor, arc height
    keyTurn: 85, keyCharge: 1.15, keyIdle: 0.55   // keyboard: degrees per second, seconds to full power, idle preview power
  },
  gold: { chance: 0.12, times: 2, splash: 10 },     // now and then a belt slot refills with a gold fix: izzat factor, extra hit radius
  waste: 1,                                         // izzat lost when a throw helps nobody
  rush: { from: 0.72, faster: 1.12, extra: 1, banner: 2.2 },   // the last stretch: share of crises seen, pace factor, extra crises at once
  dadi: { izzat: 8, radius: 15, walkSpeed: 16 },
  wind: { accel: 70, period: 9, gust: 0.35 },       // sideways push in units/s² at strength 1; seconds per swing
  baraat: { speed: 34, y: 318, people: 5, gap: 24, radius: 13 },
  waiter: { speed: 46, radius: 12, lanes: [250, 336] },
  dark: { firstAt: 6, on: 5, off: 7, glow: 120 },
  movers: { horse: 34, kid: 1.1, kidRadius: 30 },   // horse units/s, kid radians/s around the fountain
  // Lifafas fly across the lawn. amounts: [rupees, weight]
  shagun: {
    every: [2.6, 4.6], speed: [46, 84], radius: 14, bill: 3000, billIzzat: 3, blessChance: 0.04, blessIzzat: 4,
    amounts: [[101, 2], [501, 5], [1100, 5], [2100, 3], [5100, 1.5], [11000, 0.4]]
  },
  // Points: izzat, plus `aim` times the share of throws that helped, plus shagun (capped), plus bullseyes. On a walkout only the crises seen count.
  score: { izzat: 5, aim: 300, rupeesPerPoint: 100, shagunCap: 240, bull: 5, perCrisisOnWalkout: 10 },
  tiers: [860, 700, 440],
  warn: { izzat: 25 },
  // The season. n crises; pace speeds up arrivals and rings; stars are the 1, 2 and 3 star scores.
  // kinds: crises that can happen. Twists: lifafa (rate, 0 = none), dadi (1 seated, 2 also one on a walk), baraat, wind (strength),
  // rain (looks only), waiters (how many), bills (chance a lifafa is a bill), dark, maxActive.
  levels: [
    { n: 13, pace: 0.9, harsh: 0.8, izzatStart: 62, lifafa: 0, kinds: ['paneer', 'fufaji', 'guests', 'bua'], stars: [400, 690, 790] },
    { n: 15, pace: 0.92, harsh: 0.85, lifafa: 1.5, kinds: ['paneer', 'fufaji', 'guests', 'bua', 'mic', 'dj'], stars: [430, 740, 890] },
    { n: 16, pace: 0.97, harsh: 0.9, lifafa: 1, dadi: 1, kinds: ['paneer', 'fufaji', 'guests', 'mic', 'dj', 'gen'], stars: [430, 740, 880] },
    { n: 17, pace: 0.95, harsh: 0.65, lifafa: 1, dadi: 1, baraat: 1, kinds: ['paneer', 'fufaji', 'mic', 'dj', 'gen', 'ghodi', 'bua'], stars: [380, 680, 820] },
    { n: 18, pace: 1.04, harsh: 0.9, lifafa: 1, wind: 1, rain: 1, kinds: ['paneer', 'fufaji', 'mic', 'gen', 'rain', 'name', 'guests'], stars: [430, 700, 860] },
    { n: 19, pace: 1.05, harsh: 0.9, lifafa: 1, dadi: 1, waiters: 2, kinds: ['paneer', 'fufaji', 'mic', 'dj', 'gen', 'guests', 'bua', 'ghodi'], stars: [430, 700, 850] },
    { n: 20, pace: 1.2, harsh: 1.15, lifafa: 1.6, bills: 0.4, waiters: 1, kinds: ['paneer', 'fufaji', 'mic', 'dj', 'gen', 'guests', 'bua', 'name'], stars: [450, 700, 860] },
    { n: 21, pace: 1.22, harsh: 1.2, lifafa: 1, dark: 1, dadi: 1, kinds: ['paneer', 'fufaji', 'mic', 'dj', 'gen', 'guests', 'bua', 'ghodi'], stars: [450, 700, 860] },
    { n: 22, pace: 1.1, harsh: 0.73, lifafa: 1, maxActive: 4, dadi: 1, waiters: 2, kinds: ['paneer', 'fufaji', 'mic', 'dj', 'gen', 'guests', 'bua', 'chintu', 'tauji', 'ghodi'], stars: [450, 680, 840] },
    { n: 19, pace: 0.93, harsh: 0.68, izzatStart: 60, lifafa: 1.2, maxActive: 4, dadi: 2, baraat: 1, wind: 0.6, rain: 1, bills: 0.25,
      kinds: ['paneer', 'fufaji', 'mic', 'dj', 'gen', 'guests', 'bua', 'chintu', 'tauji', 'ghodi', 'rain', 'name'], stars: [420, 680, 840] }
  ],
  // Aaj ki shaadi: one of these twists, picked by the date, on top of `base`.
  daily: {
    base: { n: 18, pace: 1.02, harsh: 0.9, lifafa: 1, kinds: ['paneer', 'fufaji', 'mic', 'dj', 'gen', 'guests', 'bua', 'ghodi', 'rain'] },
    twists: [{ dadi: 2 }, { baraat: 1 }, { wind: 1, rain: 1 }, { waiters: 2 }, { bills: 0.35, lifafa: 1.6 }, { dark: 1 }]
  },
  // Endless: reaches full speed over `ramp` crises, then every crisis after that makes arrivals and rings faster and
  // ignored crises harsher. Score is fixes plus shagun.
  endless: {
    unlockAfter: 3,
    level: { pace: 1.05, lifafa: 1.2, dadi: 1, waiters: 1, bills: 0.15, kinds: ['paneer', 'fufaji', 'mic', 'dj', 'gen', 'guests', 'bua', 'ghodi', 'chintu', 'tauji', 'name'] },
    badge: 30, ramp: 16, faster: 0.022, harsher: 0.05, perFix: 100, per1000: 5, tiers: [40, 28, 16]
  },
  // Planner fees earned per wedding (rupees per point, plus a bonus for each new star) and what they buy.
  meta: {
    feePerPoint: 10, starBonus: 3000, legacyRefund: 20000,
    upgrades: {
      nazar: { cost: 15000, preview: 1 },
      haath: { cost: 20000, reload: 0.6 },
      dabba: { cost: 30000, splash: 9 },
      walkie: { cost: 35000, timer: 1.25 },
      diary: { cost: 45000, radius: 1.35, amount: 1.25, slow: 0.8 },
      skin: { cost: 60000, izzat: 10, expire: 0.75 }
    }
  },
  // Two planners, one lawn. Versus has its own numbers: nothing here touches the campaign, and campaign upgrades do not count.
  versus: {
    seconds: 75, step: 1 / 60, introSeconds: 2.6,
    fling: {
      minPull: 14, maxPull: 118, minRange: 40, maxRange: 430, maxAngle: 80,   // same pull as the campaign; full power reaches the rival's end
      timeBase: 0.3, speed: 330, lift: 0.1, preview: 0.55, rivalPreview: 0.4, // slower flight than the campaign, so a throw can be read and answered
      reload: 1.9, swap: 0.5, cooldown: 0.25, splash: 3, bull: 9,
      high: { hold: 0.5, still: 6, keep: 16, time: 1.4, lift: 0.34 },
      keyTurn: 85, keyCharge: 1.15, keyIdle: 0.5
    },
    radius: 24, active: 4, few: 2, fewWait: 0.6,         // size of a crisis; most at once; below `few` the next one hurries
    gap: [2.3, 1.5], timer: [12, 9], hotSeconds: 3,     // seconds between crises and on each ring, start / end of the match
    midShare: 0.7, gold: 0.15,                            // share of rounds with a crisis on the centre line; share of VIP crises
    rush: { seconds: 15, mult: 2 },                       // the finish: every fix counts double
    points: { right: 100, streakStep: 5, streakCap: 5, bull: 20, steal: 30, gold: 2, wrong: 50, ignored: 50, midIgnored: 25, dadi: 80, lifafa: 40, knock: 20 },
    mess: { seconds: 4.5, reload: 0.5 },                  // your helper is away mopping: the belt refills at this share of its speed
    knock: 24,                                            // two low throws this close in the air: the later one knocks the earlier one down
    smack: { radius: 24, stun: 1.1, safe: 4 },            // a fix that lands on the other planner; seconds dazed, then seconds safe
    dadi: { rx: 78, ry: 50, period: 17, radius: 15 },
    lifafa: { every: [5, 8], speed: [44, 70], radius: 14 },
    baraat: { at: 28, seconds: 15, people: 5, gap: 25, radius: 13 },
    horse: 34, kid: 1.1, kidRadius: 26,
    // react: seconds before acting on what it sees. grab / pull: seconds to take a fix off the belt and to draw the band. aim: how far off it lands (units).
    // recover: seconds after a throw. slip: share of wrong fixes by mistake. shy: how unwilling it is to fling at your side. gold / lifafa: how keen it is on those.
    // lob: share of the time it lobs over dancers. watch: share of the time it reads your pull and goes elsewhere. dump: wrong fixes on your side on purpose. smack: flings at you when you aim at a VIP.
    // form: how much good and bad days change it, from the seed and shown on the match card.
    bots: [
      { react: 0.62, grab: 0.55, pull: 0.65, recover: 1.2, aim: 26, slip: 0.12, noise: 0.8, shy: 9, gold: 0, lifafa: 0, lob: 0.2, watch: 0, dump: 0, smack: 0, pause: [9, 14], pauseSeconds: 2.2 },
      { react: 0.5, grab: 0.53, pull: 0.5, recover: 0.7, aim: 18.4, slip: 0.05, noise: 0.5, shy: 0.5, gold: 0.3, lifafa: 0.5, lob: 0.5, watch: 0.1, dump: 0, smack: 0, form: 0.4 },
      { react: 0.38, grab: 0.46, pull: 0.42, recover: 0.5, aim: 14, slip: 0.04, noise: 0.2, shy: 0.1, gold: 0.7, lifafa: 0.2, lob: 0.95, watch: 0.7, dump: 0.12, smack: 0.6, form: 0.2 }
    ]
  }
});
