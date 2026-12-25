// Return Kalesh tuning. The belt, the scanner and the chutes are drawn in js/games/returns.js; every number that changes how it plays is here.
window.KV_CONFIG.returns = {
  // Campaign days. parcels = returns that ride the belt that shift; speed = belt px/s at the start / end of the shift;
  // gap = seconds between parcels at the start / end. kinds = what can be wrong with a parcel (worn, wrong, late, pieces, serial).
  // fragile / gold / stack = chance per parcel. fresh = the one new thing that day (gets a picture card and an early parcel).
  levels: [
    { parcels: 10, speed: [24, 30], gap: [4.6, 3.9], kinds: ['worn'], fresh: 'worn' },
    { parcels: 13, speed: [28, 34], gap: [4.0, 3.4], kinds: ['worn', 'wrong'], fresh: 'wrong' },
    { parcels: 15, speed: [38, 46], gap: [3.3, 2.8], kinds: ['worn', 'wrong', 'late'], fresh: 'late' },
    { parcels: 16, speed: [38, 46], gap: [3.2, 2.7], kinds: ['worn', 'wrong', 'late'], fragile: 0.4, fresh: 'fragile' },
    { parcels: 18, speed: [40, 50], gap: [2.9, 2.4], kinds: ['worn', 'wrong', 'late', 'pieces', 'serial'], fragile: 0.15, fresh: 'serial' },
    { parcels: 24, speed: [50, 62], gap: [2.5, 2.0], kinds: ['worn', 'wrong', 'late', 'pieces', 'serial'], fragile: 0.12, avalanche: { every: 8, size: 5 }, fresh: 'avalanche' },
    { parcels: 24, speed: [46, 56], gap: [3.2, 2.6], kinds: ['worn', 'wrong', 'late', 'pieces', 'serial'], fragile: 0.12, stack: 0.45, fresh: 'stack' },
    { parcels: 28, belts: 2, speed: [40, 50], gap: [2.1, 1.65], kinds: ['worn', 'wrong', 'late', 'pieces', 'serial'], fragile: 0.12, gold: 0.2, fresh: 'belts' },
    { parcels: 30, speed: [56, 68], gap: [1.9, 1.45], kinds: ['worn', 'wrong', 'late', 'pieces', 'serial'], fragile: 0.15, stack: 0.2, gold: 0.1, jam: { every: [7, 11], shakes: 6 }, fresh: 'jam' },
    { parcels: 36, speed: [60, 76], gap: [1.7, 1.2], kinds: ['worn', 'wrong', 'late', 'pieces', 'serial'], fragile: 0.15, stack: 0.2, gold: 0.25, avalanche: { every: 12, size: 4 }, dim: true, fresh: 'dim' }
  ],
  // stars: share of a perfect-pace shift (parcels x par points) needed for 1, 2, 3 stars
  par: 150, starShare: [0.45, 0.8, 1.15],
  // endless: every `stageEvery` parcels the next day's troubles join in; the belt ramps over rampParcels
  endless: { unlockLevel: 3, speed: [30, 92], gap: [3.6, 1.3], rampParcels: 80, stageEvery: 7, fragile: 0.15, gold: 0.12, stack: 0.2, stackFrom: 30, tiers: [4000, 9000, 15000] },
  daily: { parcels: 28, speed: [44, 58], gap: [2.8, 2.2], kinds: ['worn', 'wrong', 'late', 'pieces', 'serial'], fragile: 0.2, gold: 0.15, stack: 0.2, tiers: [2000, 4000, 5800] },
  mix: { approve: 0.4, reject: 0.3, escalate: 0.3 },   // share of parcels that belong in each chute
  minSpacing: 66,                         // px a parcel must clear the entrance before the next one drops
  // the flick: finger speed (canvas px/s) below `drop` just puts the parcel down; launch speed = finger speed x gain, kept within min..max
  flick: { drop: 130, gain: 0.55, min: 520, max: 1050, drag: 1.0, slide: 40, bounce: 0.58, rest: 42, reach: 34, keySpeed: 600,
    // keyboard: holding a flick key swings the aim `swing` degrees either side of the chute once per `period` s; under `tap` s puts the parcel back; pull = aim help
    key: { swing: 38, period: 1.9, tap: 0.09, maxHold: 3, pull: 0.5 }, assistDeg: 20, assistPull: 0.65 },
  chute: { rim: 5 },                      // radius of the rim posts either side of a chute mouth
  floorSeconds: 5,                        // a parcel left lying on the floor this long is swept away as a miss
  scanner: { w: 76, h: 74, speed: 700, keySpeed: 250, dwell: 0.1 },
  fragile: { maxSpeed: 660 },             // a fragile parcel launched faster than this shatters: a snappy flick breaks it, a slow push does not
  audit: { mult: 2, drop: 1 },            // gold audit parcel: points x mult, a mistake costs `drop` stars of rating
  jam: { surge: 1.7, surgeShare: 0.6, surgeMax: 4 }, // after a jam the belt runs x surge for (jam seconds x surgeShare), capped
  avalancheWarn: 1.2,                     // seconds of rumble before a sale-day burst
  stackChanceInBurst: 0.4,
  dim: { light: 78, dark: 0.9 },          // night shift: radius of the scanner's light and how dark the rest is
  score: { correct: 100, speedBonus: 50, streakStep: 10, streakCap: 8, swish: 20, bank: 40, wrong: -120, lost: -60 },
  streakChime: 5,                         // every Nth right call in a row gets the coin sound and heals the rating
  rating: { start: 5, drop: 0.5, min: 1, streakHeal: 0.5, warnAt: 2.5, warnStrikes: 3 },
  pay: { rate: 0.1, perStar: 40 },        // incentive earned per shift: score x rate + stars x perStar
  upgrades: {
    lens: { cost: 250, w: 112 },          // bada scanner: wider X-ray window
    dial: { cost: 400, forgive: 1 },      // senior on speed dial: first mistake of a shift is forgiven
    brake: { cost: 600, slow: 0.3, seconds: 3.5, cooldown: 11 }, // belt brake pedal
    magnet: { cost: 800, radius: 100, pull: 1300 },              // magnetic chutes pull a flying parcel in
    thumb: { cost: 1100, tough: 1.6 },    // rubber thumb: fragile parcels survive harder flicks
    flask: { cost: 1500, heal: 1 }        // chai flask: a streak heals a full star
  },
  badges: { bricks: 10, streak: 15, banks: 12, audits: 8, dailies: 3 },
  // Versus: two counters, one belt. Whoever owns the chute or floor a parcel ends up on owns the points or the blame. Upgrades do not count.
  versus: {
    seconds: 75, step: 1 / 60, introSeconds: 2.5,
    speed: [44, 58], gap: [2.1, 1.5],       // belt px/s and seconds between parcels in each lane, start / end of the match
    lip: 0.55,                              // share of its speed a parcel keeps when it crosses to the other counter
    mix: { ok: 0.36, worn: 0.26, wrong: 0.22, serial: 0.16 }, gold: 0.14,
    sale: { seconds: 15, mult: 2, gold: 0.3 }, // the finish: points doubled, more gold
    bombs: { at: [9, 23, 37, 51, 63], jitter: 4, fuse: 9 }, // the ringing box: whoever's side it goes off on pays
    floorSeconds: 6, holdSeconds: 2.6,      // a parcel left on your floor is your miss; a parcel cannot be hogged
    points: { right: 100, streakStep: 10, streakCap: 5, swish: 20, bank: 40, gold: 2, wrong: 80, sabotage: 40, left: 60, boom: 150 },
    rating: { start: 5, min: 1, drop: 1, goldDrop: 1, heal: 0.5, healEvery: 3, shutSeconds: 4, reopen: 3 }, // at 1 star the shutter comes down for shutSeconds
    // react: seconds before acting on what it sees. read: seconds an X-ray must be in view. hand: px/s. aim: degrees off. slip: share of wrong chutes.
    // shy: how unwilling it is to take from your lane. gold / bomb: how keen it is on those. dump: share of junk thrown at you. sabotage: share of those aimed at your green chute. holdBomb: sits on a ringing box until this many seconds are left.
    bots: [
      { react: 0.62, read: 0.6, hand: 260, swipe: 0.22, recover: 0.6, aim: 15, slip: 0.16, noise: 0.8, gold: 0.1, bomb: 0.4, dump: 0, sabotage: 0, shy: 9, holdBomb: 9, pause: [8, 13], pauseSeconds: 1.8 },
      { react: 0.5, read: 0.5, hand: 310, swipe: 0.2, recover: 0.52, aim: 13, slip: 0.13, noise: 0.5, gold: 0.7, bomb: 1.2, dump: 0.15, shy: 0.5, sabotage: 0, holdBomb: 9 },
      { react: 0.36, read: 0.4, hand: 400, swipe: 0.15, recover: 0.34, aim: 9, slip: 0.07, noise: 0.25, gold: 0.8, bomb: 2, dump: 0.3, sabotage: 0.4, shy: 0.1, holdBomb: 2.2 }
    ]
  }
};
