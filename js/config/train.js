// Local Train Kalesh tuning. Distances in canvas px (360 x 600), times in seconds.
window.KV_CONFIG.train = {
  clock: { startMinute: 480, minutesPerSecond: 1, warnSeconds: 12 },   // 8:00 AM, office in-time 9:30
  player: { speed: 170, radius: 8, startY: 526, pushFactor: 0.62, contactSeconds: 0.15, bumpCooldown: 0.7, impulseDecay: 6, knock: 230 },
  dhakka: { seconds: 0.2, speed: 430, radius: 48, impulse: 300, cooldown: 2, button: { x: 320, y: 532, r: 28 } },
  train: { arriveSeconds: 2, departSeconds: 1.0, missWaitSeconds: 2.5, doors: [75, 180, 285], doorJitter: 26, doorHalfWidth: 19, snapDepth: 34, snapPad: 12, dragSlop: 18, slideSpeed: 110 },
  halt: { start: 7.5, step: 0.3, min: 4.2 },
  crowd: {
    lanes: 8, laneTop: 152, laneGap: 47, jitterY: 5, radius: 9,
    perLaneStart: 2.8, perLaneStep: 0.35, perLaneMax: 6.5,
    speed: [28, 70], speedUpPerStation: 0.035,
    share: 0.75, spring: 42, damping: 10, shoveKick: 7
  },
  bag: { startStation: 1, every: 2, max: 4, radius: 14 },
  vendor: { startStation: 2, every: 4, max: 2, w: 46, h: 26, speed: [10, 18] },
  alight: { perDoor: [3, 5], overSeconds: 1.2, speed: 85, travel: 170, radius: 9, share: 0.3 },
  // The crowd hanging at each door: taps needed to squeeze in. Waiting boarders pile in after the alighters and add to it.
  pack: { start: [1, 3], perStation: 0.3, max: 9, lightDoorBonus: 2 },
  waiters: { perDoor: [1, 2], perStation: 0.3, max: 5, enterGap: 0.45, enterSpeed: 80, share: 0.6 },
  runner: { startStation: 2, chance: 0.55, delay: [0.6, 3], warnSeconds: 0.8, speed: 250, radius: 10 },
  shed: { startStation: 3, chance: 0.14, holdSeconds: 1.1 },
  announceSeconds: 3.2,
  hintStations: 2,
  score: { station: 100, perSecondLeft: 30, streakStep: 15, streakMax: 6, finishPerSecond: 12 },
  // Campaign. diff + hop * ramp drives crowd, halt and door packing (it replaces the old station index).
  // stars: [score for 2 stars, score for 3]; reaching the destination in time is 1 star.
  levels: [
    { hops: 10, seconds: 90, diff: 0, ramp: 0.25, stars: [3100, 3650] },
    { hops: 11, seconds: 94, diff: 1.5, ramp: 0.25, bags: 3, stars: [3150, 3800] },
    { hops: 8, seconds: 80, diff: 2.5, ramp: 0.35, bags: 2, vendors: 2, stars: [2050, 2600] },
    { hops: 10, seconds: 90, diff: 3.5, ramp: 0.3, bags: 2, vendors: 1, runner: 0.9, stars: [2550, 3050] },
    { hops: 9, seconds: 95, diff: 4.5, ramp: 0.4, bags: 3, vendors: 1, runner: 0.4, shed: 0.35, stars: [2250, 2650] },
    { hops: 8, seconds: 84, diff: 5, ramp: 0.4, bags: 2, vendors: 1, runner: 0.4, rain: true, stars: [1700, 2400] },
    { hops: 7, seconds: 70, diff: 6, ramp: 0.45, bags: 3, vendors: 1, runner: 0.4, shed: 0.1, fc: true, stars: [1800, 2100] },
    { hops: 7, seconds: 70, diff: 7.5, ramp: 0.5, bags: 3, vendors: 1, runner: 0.5, doors: 2, packPlus: 2, stars: [1500, 1950] },
    { hops: 8, seconds: 78, diff: 8.5, ramp: 0.45, bags: 4, vendors: 2, runner: 0.6, shed: 0.15, fc: true, stars: [1750, 2050] },
    { hops: 8, seconds: 86, diff: 9, ramp: 0.5, bags: 4, vendors: 2, runner: 0.6, shed: 0.15, fc: true, rain: true, stars: [1100, 1650] }
  ],
  introSeconds: 3, retryIntroSeconds: 0.9,
  twoDoors: [110, 250],
  fc: { fine: 150, packLess: 3 },
  rain: { grip: 5, speed: 0.92 },
  coin: { chance: 0.4, values: [5, 10, 10, 20], radius: 16 },
  cash: { perScore: 0.05, perStar: 15, failFactor: 0.6 },
  // Upgrades: cost in rupees and what each one changes.
  upgrades: {
    shoes: { cost: 150, speed: 1.13 },
    bag: { cost: 200, pushFactor: 0.84, knock: 0.5 },
    app: { cost: 250 },
    gym: { cost: 300, cooldown: 1.2, radius: 62 },
    elbow: { cost: 350, taps: 0.65 },
    season: { cost: 300, cash: 1.3 },
    pass: { cost: 400 }
  },
  endless: { unlockLevel: 3, lives: 3, diffPerStation: 0.55, diffMax: 14, titles: [5500, 3800, 2200] },
  daily: { seconds: 90, diff: 2.5, ramp: 0.5, titles: [3300, 2400, 1400] }
};
