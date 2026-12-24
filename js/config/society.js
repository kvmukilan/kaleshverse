// Society Kalesh tuning. Meters run 0..max; fund is shown as thousands of rupees.
window.KV_CONFIG.society = {
  seconds: 90, days: 30, max: 100,
  start: { peace: 60, fund: 60, sanity: 60 },
  warnBelow: 25, midBelow: 50, fundUnit: 1000,
  firstSpawn: 1.6, typing: 1.2, spawnEvery: { start: 4.2, min: 1.5 },
  timer: { start: 12, min: 7.5 }, hotBelow: 0.35, maxPending: 3, replyLock: 0.35,
  ignore: { peace: -10, sanity: -6 }, pileOn: 2, pileOnDelay: 0.5,
  // group life between complaints: good mornings, forwards, residents replying to each other
  ambient: { first: 6.5, every: { start: 5, min: 3.6 }, replyDelay: 1.3, weights: { gm: 3, fwd: 3, chat: 4 } },
  gm: { life: 6, peace: 1 },
  forward: { life: 5.5, sanity: 2, peace: -3 },
  mute: { uses: 2, secs: 6, peace: -6, sanity: 6 },
  pin: { add: 8, cooldown: 10 },
  // costs on reply buttons are multiplied by up to this as the AGM nears
  costRise: 1.6,
  // quiet-moment jobs, one offered per meter after a reply empties the queue: [shanti, fund, dimag]
  chore: { peace: [4, 0, -2], fund: [-2, 4, 0], sanity: [0, 0, 4] },
  feedMax: 14, liveVisible: 28,
  streak: { every: 5, peace: 2 },
  rare: { chance: 0.05, gain: 4 },
  urgent: { chance: 0, timer: 0.55, penalty: 2 },
  burstGap: 0.5, resumeMs: 900000, dailyAfter: 2, endlessAfter: 3,
  score: { sum: 2, min: 4, agmBonus: 200, earlyMax: 150, streak: 4, endlessSec: 10, endlessReply: 8, neverSecs: 180, izzatBase: 10, izzatPer: 25, izzatStar: 10 },
  // Campaign: each month overrides the base tuning above and adds one twist. stars: [score for 2, score for 3].
  levels: [
    { seconds: 70, fwd: false, costRise: 1, spawnEvery: { start: 4.8, min: 2.8 }, stars: [1000, 1120] },
    { seconds: 75, costRise: 1.2, spawnEvery: { start: 4.4, min: 2.3 }, stars: [950, 1120] },
    { seconds: 80, costRise: 1.3, spawnEvery: { start: 4.2, min: 1.9 }, burst: 0.35, stars: [930, 1050] },
    { seconds: 80, costRise: 1.3, spawnEvery: { start: 4.2, min: 1.8 }, fundCost: 1.5, stars: [850, 1040] },
    { seconds: 85, costRise: 1.4, spawnEvery: { start: 4.0, min: 1.7 }, leak: { key: 'peace', every: 5, by: -2 }, stars: [830, 1040] },
    { seconds: 85, costRise: 1.4, spawnEvery: { start: 4.0, min: 1.6 }, urgent: { chance: 0.3, timer: 0.55, penalty: 2 }, stars: [900, 1080] },
    { seconds: 90, costRise: 1.5, spawnEvery: { start: 3.8, min: 1.6 }, leak: { key: 'sanity', every: 4, by: -2 }, stars: [700, 1000] },
    { seconds: 90, costRise: 1.5, spawnEvery: { start: 3.8, min: 1.5 }, blind: 0.5, stars: [720, 850] },
    { seconds: 95, costRise: 1.5, spawnEvery: { start: 3.6, min: 1.5 }, peaceLoss: 1.6, burst: 0.25, stars: [700, 830] },
    { seconds: 110, costRise: 1.6, spawnEvery: { start: 3.4, min: 1.4 }, burst: 0.3, urgent: { chance: 0.2, timer: 0.55, penalty: 2 }, blind: 0.2, leak: { key: 'fund', every: 7, by: -2 }, stars: [600, 840] }
  ],
  daily: { seconds: 90, costRise: 1.5, spawnEvery: { start: 4.0, min: 1.6 }, burst: 0.25, urgent: { chance: 0.15, timer: 0.55, penalty: 2 }, stars: [850, 1050] },
  // endless: `seconds` is how long the ramp takes; costs keep rising after it
  endless: { seconds: 120, costRise: 1.6, spawnEvery: { start: 4.0, min: 1.4 }, burst: 0.25, urgent: { chance: 0.15, timer: 0.55, penalty: 2 } },
  upgrades: {
    yoga: { cost: 80, add: 15 }, fd: { cost: 80, add: 15 }, joshi: { cost: 120, mult: 1.3 }, mute3: { cost: 120, add: 1 },
    chai: { cost: 160, add: 2 }, skin: { cost: 160, mult: 0.6 }, admin: { cost: 200, life: 3, peace: 2 }
  }
};
