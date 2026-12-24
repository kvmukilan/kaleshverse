// Return Kalesh tuning. Ticket data in js/games/returns.js is written around the policy numbers below.
window.KV_CONFIG.returns = {
  // Campaign days. rules = how many rules (in card order) are live; time = seconds to decide at the start / end of the shift;
  // stars = score for 1, 2, 3 stars; policy overrides the base numbers for that day.
  levels: [
    { secs: 60, rules: 2, time: [11, 8], stars: [700, 1600, 3200] },
    { secs: 70, rules: 3, time: [10, 7.5], stars: [1100, 2200, 4200] },
    { secs: 75, rules: 4, time: [10, 7], stars: [1700, 2900, 4900] },
    { secs: 80, rules: 5, time: [9.5, 6.5], stars: [1800, 3000, 5100] },
    { secs: 85, rules: 6, time: [9.5, 6], stars: [1900, 3100, 5300] },
    { secs: 75, rules: 6, time: [6.5, 5], rushAll: true, stars: [2500, 3700, 6200] },
    { secs: 90, rules: 6, time: [8, 5.5], policy: { returnDays: 10 }, stars: [2400, 3400, 5400] },
    { secs: 90, rules: 6, time: [7.5, 5], policy: { priceLimit: 10000 }, stars: [2500, 3500, 5500] },
    { secs: 100, rules: 6, time: [7.5, 5], memoEvery: 5, stars: [3000, 4000, 6200] },
    { secs: 120, rules: 6, time: [7, 4.5], policy: { serialReturns: 3 }, audit: 0.3, stars: [4400, 5800, 9000] }
  ],
  endless: { unlockLevel: 3, startRules: 2, ruleEvery: 4, time: [10, 2.8], rampParcels: 60, memoEvery: 10, tiers: [2500, 6000, 11000] },
  daily: { secs: 75, rules: 6, time: [8, 5], tiers: [1500, 3000, 5200] },
  memos: [{ returnDays: 10 }, { priceLimit: 10000 }, { serialReturns: 3 }, { returnDays: 7 }, { priceLimit: 20000 }, { serialReturns: 5 }],
  boundaryBias: 0.3,                      // on days with changed numbers, share of parcels picked to sit between the old and new number
  audit: { chance: 0.06, fromLevel: 3, mult: 2, drop: 1 }, // head office audit parcel: points x mult, a mistake costs `drop` stars of rating
  warmup: { tickets: 2, extraSeconds: 6 },// day 1 opens with two fixed easy parcels with extra time
  hurrySeconds: 3,                        // timer turns urgent and ticks under this
  newRuleGrace: 2.5,                      // extra seconds on the first return after a new rule or memo
  stampSeconds: 0.6, wrongSeconds: 1.7,   // pause after a right / wrong call
  policy: { returnDays: 7, priceLimit: 20000, serialReturns: 5 },
  mix: { approve: 0.36, reject: 0.34, escalate: 0.30 },
  score: { correct: 100, speedBonus: 50, streakStep: 10, streakCap: 8, wrong: -120, timeout: -60 },
  streakChime: 5,                         // every Nth call in a streak gets the coin sound and heals the rating
  rush: { seconds: 20, mult: 1.5 },       // closing sale rush: correct calls pay more
  swipe: { preview: 18, commit: 64, tilt: 0.06 }, // px before the ghost stamp shows / before a release counts; degrees per px
  // each mistake drops the rating; at min the counter shuts and the shift ends early
  rating: { start: 5, drop: 0.5, min: 1, streakHeal: 0.5, warnAt: 2.5, warnStrikes: 3 },
  pay: { rate: 0.1, perStar: 40 },        // incentive earned per shift: score x rate + stars x perStar
  upgrades: {
    card: { cost: 250, seconds: 1.5 },    // laminated rule card: more time per parcel
    thumb: { cost: 400, speedMult: 1.5 },   // rubber thumb: bigger speed bonus
    dial: { cost: 600, forgive: 1 },      // senior on speed dial: first mistakes of a shift are forgiven
    flask: { cost: 800, heal: 1 },        // chai flask: a streak heals a full star
    register: { cost: 1100, streakCap: 12 }, // streak register: streak bonus keeps growing
    banner: { cost: 1500, rushSeconds: 15 }  // sale banner: longer closing rush
  },
  badges: { bricks: 10, streak: 15, parcels: 26, audits: 8, dailies: 3 }
};
