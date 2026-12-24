// Startup Kalesh tuning. Per-card effects sit beside their jokes in js/games/startup.js.
window.KV_CONFIG.startup = {
  seconds: 75,
  start: { cash: 10000, users: 100, hype: 20, burn: 120, equity: 100 },
  burnMin: 60, minEquity: 5, hypeMax: 100,
  hypeDecay: 0.5,          // hype points lost per second
  organic: 0.5,            // users gained per second per hype point
  revPerUser: 0.012,       // rupees per user per second
  card: { start: 9, min: 6, firstDelay: 0.6, resultSeconds: 1.8, inputLock: 0.3, lastCall: 4 },   // no new card in the last lastCall seconds
  expire: { hype: -5 },
  // Office bubbles. gap = seconds between spawns, life = seconds on screen; both ramp from start to end of round.
  pop: {
    first: 2.5, gapStart: 2.4, gapEnd: 1.25, life: 3.0, lifeEnd: 2.1, max: 3, bugsFrom: 12, angelFrom: 15, angelChance: 0.025, angelCash: 2500,   // the rare angel-uncle bubble
    trapsFrom: 20, mix: { lead: 0.4, pay: 0.26, trap: 0.16 },   // remainder are bugs; traps are distractions you must NOT tap
    trap: { hype: -5, cash: 400 },                 // cost of tapping a distraction (it also breaks the streak)
    lead: { base: 25, frac: 0.05 },                // users gained = base + frac * users
    pay: { base: 150, perUser: 0.05, max: 1500 },  // rupees gained
    bug: { loseFrac: 0.05, hype: -2, fixHype: 1 },
    streakEvery: 5, streakHype: 3, bonusStep: 0.1, bonusMax: 0.5   // each streakEvery catches in a row: +hype and +bonusStep on lead/pay values
  },
  levels: [400, 1500, 5000, 15000],                // users needed for each office upgrade
  levelUp: { hype: 6, cash: 500 },                 // cash bonus is multiplied by the new level
  bailout: { times: 1, cash: 3000, hype: -8 },     // Papa's one-time rescue when cash hits zero
  scene: { w: 336, h: 200, desks: [1, 2, 4, 6, 8], sample: 0.4, maxPoints: 240, noteValue: 1000, maxNotes: 24, noteEvery: 0.8, noteLife: 0.9 },
  toastSeconds: 2.4, floatSeconds: 0.9, flashSeconds: 0.35,
  valuation: { perUser: 10000, hypeDiv: 50, shutdownPerUser: 20 },
  warn: { runway: 10, hype: 12, countdown: 5 },
  tiers: [200000000, 50000000, 8000000]   // Unicorn, Funded, Bootstrapped; below that, service company
  ,
  // ---- campaign. seconds = length, stars = share worth for 1 / 2 / 3 stars, mods = overrides merged over everything above.
  months: [
    { seconds: 60, stars: [1e7, 5e7, 10e7], mods: { pop: { bugsFrom: 999, trapsFrom: 999 } } },
    { seconds: 70, stars: [1.5e7, 6e7, 15e7], mods: { pop: { trapsFrom: 999 } } },
    { seconds: 75, stars: [1.5e7, 5.5e7, 15e7], mods: {} },
    { seconds: 80, stars: [2e7, 5e7, 16e7], mods: { card: { start: 5, min: 3.5 } } },
    { seconds: 80, stars: [1.5e7, 4.5e7, 14e7], mods: { start: { burn: 200 }, pop: { pay: { base: 80, perUser: 0.03 } } } },
    { seconds: 85, stars: [2e7, 4.5e7, 16e7], mods: { burnCreep: 2.5 } },
    { seconds: 85, stars: [2.5e7, 5e7, 20e7], mods: { pop: { life: 1.9, lifeEnd: 1.4 } } },
    { seconds: 90, stars: [2.5e7, 5e7, 14e7], mods: { churn: 0.014 } },
    { seconds: 90, stars: [2.5e7, 4e7, 24e7], mods: { pop: { mix: { lead: 0.3, pay: 0.2, trap: 0.12 }, bug: { loseFrac: 0.09, hype: -3 } } } },
    { seconds: 120, stars: [3e7, 6e7, 20e7], mods: { start: { burn: 150 }, churn: 0.008, burnCreep: 1.2, card: { start: 7, min: 4.5 }, pop: { life: 2.5, lifeEnd: 1.6, mix: { lead: 0.34, pay: 0.22, trap: 0.16 } } } }
  ],
  // Endless: unlocked after unlockAt months; burn compounds by (growth + accel * seconds) per second until the cash is gone.
  endless: { unlockAt: 3, growth: 0.006, accel: 0.00012, mods: { seconds: 120 } },
  // Jugaad (the currency): per finished round, per star, per star never earned before, first daily of the day, per endlessEvery seconds survived.
  jugaad: { play: 4, star: 6, newStar: 6, daily: 15, endlessEvery: 12 },
  upgrades: {
    tiffin: { cost: [30, 70, 130], burnCut: 0.08 },
    fd: { cost: [25, 60, 110], cash: 2500 },
    qa: { cost: [40, 90], life: 0.15 },
    ca: { cost: [35, 80], seconds: 1.5 },
    talker: { cost: [50, 100, 160], odds: 0.05 },
    phones: { cost: [60] },
    papa: { cost: [90] }
  }
};
