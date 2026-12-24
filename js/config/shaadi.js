// Shaadi Kalesh tuning overrides and additions (base values are in js/config.js).
Object.assign(window.KV_CONFIG.shaadi, {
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
