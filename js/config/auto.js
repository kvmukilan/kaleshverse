// Auto Kalesh tuning (base values live in js/config.js). Distances in canvas px (360 x 600), times in seconds, money in rupees.
Object.assign(window.KV_CONFIG.auto, {
  // steering is a spring towards the lane (or the finger): stiff = pull, damp = how fast the wobble dies; wet is used in rain without New Tyres
  steer: { stiff: 300, damp: 25, wetStiff: 150, wetDamp: 12, airStiff: 0.45, dragGain: 1.35, dragStart: 14, holdMs: 160 },
  body: 13,                                                                    // half width of the auto for collisions
  jitter: { small: 18, big: 10 },                                              // how far off lane centre an obstacle may sit
  clock: { warnSeconds: 10 },
  spawn: { graceSeconds: 2.6, easySeconds: 6 },                                // only the gentle obstacle types appear in the first seconds
  passenger: { first: 1.0, wait: [0.5, 1.3], cueSeconds: 1.1, pickupHalf: 55 },
  rideMeters: [350, 750], metersPerKm: 250,
  // The haggle tug-of-war. Fares are multiples of the meter. Hold hoists the fare tag; the passenger's limit moves on the pole.
  haggle: {
    seconds: 5, firstSeconds: 9, pace: 0.72, max: 2.6, rise: [0.35, 1.05], riseRamp: 1.1, minHoist: 1.05,
    perfect: 0.12, perfectTip: 10, cutShare: 0.35, crashDrop: 0.2, spread: 0.1, hintRuns: 3,
    // limit = where the passenger loses it; sway and hz = how the limit moves; patience = seconds of anger before walking off
    who: {
      late: { limit: 1.3, sway: 0.06, hz: 0.5, wave: 'climb', climb: 0.09, patience: 0.5 },
      aunty: { limit: 1.18, sway: 0.03, hz: 0.4, wave: 'sine', climb: 0, patience: 0.22 },
      student: { limit: 1.27, sway: 0.12, hz: 1.1, wave: 'jitter', climb: 0, patience: 0.32 },
      newbie: { limit: 1.6, sway: 0.28, hz: 0.38, wave: 'sine', climb: 0, patience: 0.8 },
      shaadi: { limit: 1.42, sway: 0.24, hz: 0.95, wave: 'beat', climb: 0, patience: 0.45 },
      vip: { limit: 2.2, sway: 0.03, hz: 0.3, wave: 'sine', climb: 0, patience: 0.6 }
    }
  },
  vipChance: 0.05,                                                             // the rare passenger
  nightCharge: { from: 0.75, bonus: 0.12 },                                    // in the last quarter of a shift every limit sits higher
  drop: { tip: 10, clearPx: 700 },
  horn: { cooldown: 2.2 },
  cut: { px: 95, reward: 5, gap: 15, chainSeconds: 3.5, chainMax: 3 },         // close cuts: late swerves, squeezes and jumps; chained ones pay more
  air: { gravity: 900, breaker: 165, ramp: 360, clear: 10, gap: 85, reward: 5, coin: 3, afterSeconds: 7 },
  cng: { perCut: 0.25, perRide: 0.34, start: 1, seconds: 1.5, mult: 1.6 },     // the boost tank
  ask: { from: 0.3, to: 0.6, seconds: 3.4, fakeChance: 0.3, fakeAfter: 0.9, tip: 15 },
  chatterEvery: 3.6,
  tip: { clean: 10, streakMax: 5 },                                            // a ride with no hits tips clean x streak
  challan: 50,
  night: 0.42,
  scooty: { blinkAt: 40, blinkSeconds: 0.7, slide: 210 },
  vision: { dark: 200, darkLamp: 300, fog: 210, fogLamp: 330 },                // px of road you can see ahead
  // One entry per campaign shift, in order. stars = earnings needed for 1, 2, 3 stars; gap and speed run [start, end] across the shift;
  // bump = chance [speed-breaker, ramp] instead of a normal row; dbl = chance [start, end] that a row blocks two lanes; w = obstacle weights; crowd = extra passenger weights.
  levels: [
    { secs: 80, clock: [1080, 1320], bump: [0.16, 0], stars: [350, 800, 1250], gap: [310, 240], speed: [160, 255], dbl: [0, 0.12], w: { pothole: 3, cow: 2 } },
    { secs: 90, clock: [1050, 1290], bump: [0.08, 0.14], stars: [550, 1100, 1600], gap: [295, 215], speed: [165, 285], dbl: [0.04, 0.28], w: { pothole: 3, cow: 2, bus: 2, barricade: 1.5 } },
    { secs: 95, clock: [960, 1200], bump: [0.12, 0.08], stars: [600, 1100, 1550], gap: [285, 205], speed: [170, 295], dbl: [0.05, 0.32], w: { pothole: 3, cow: 1.5, bus: 2, barricade: 1, cop: 2.2 }, crowd: { aunty: 3 } },
    { secs: 100, clock: [1020, 1260], bump: [0.08, 0.1], stars: [750, 1400, 2000], gap: [290, 205], speed: [165, 290], dbl: [0.05, 0.32], rain: true, fareMult: 1.25, w: { puddle: 3, pothole: 1, bus: 2, cow: 1, barricade: 1 } },
    { secs: 100, clock: [1080, 1320], bump: [0.12, 0.1], stars: [700, 1300, 1900], gap: [280, 195], speed: [170, 305], dbl: [0.06, 0.34], w: { scooty: 3, pothole: 2, bus: 1.5, cow: 1, cop: 1 }, crowd: { student: 3 } },
    { secs: 105, clock: [1320, 1560], bump: [0.1, 0.1], stars: [750, 1350, 1950], gap: [285, 200], speed: [170, 300], dbl: [0.06, 0.34], dark: true, fareMult: 1.1, w: { pothole: 3, bus: 2, cow: 2, barricade: 1.5, scooty: 1 } },
    { secs: 105, clock: [420, 660], bump: [0.1, 0.1], stars: [850, 1450, 2000], gap: [280, 195], speed: [170, 305], dbl: [0.07, 0.36], fog: true, w: { erick: 3, pothole: 2, bus: 1.5, barricade: 1, cop: 1 } },
    { secs: 110, clock: [1110, 1350], bump: [0.08, 0.12], stars: [900, 1500, 2100], gap: [275, 190], speed: [175, 310], dbl: [0.08, 0.38], w: { baraat: 2, cow: 2, pothole: 2, erick: 1, bus: 1 }, crowd: { shaadi: 5 } },
    { secs: 115, clock: [990, 1230], bump: [0.08, 0.1], stars: [1100, 1700, 2350], gap: [270, 185], speed: [175, 320], dbl: [0.08, 0.4], w: { tram: 2.5, bus: 1.5, pothole: 2, scooty: 1.5, cop: 1, erick: 1 } },
    { secs: 130, clock: [1080, 1320], bump: [0.08, 0.12], stars: [1400, 2200, 3000], gap: [265, 175], speed: [180, 330], dbl: [0.1, 0.44], rain: true, fareMult: 1.25, w: { puddle: 2, pothole: 2, bus: 2, cow: 1.5, barricade: 1.5, cop: 1, scooty: 1.5, erick: 1 }, crowd: { late: 3 } }
  ],
  endless: {
    unlockAfter: 3, rampSeconds: 170, clock: [1320, 1680], gap: [285, 140], speed: [170, 400], bump: [0.09, 0.1], dbl: [0.05, 0.6],
    w: { pothole: 3, cow: 2, bus: 2, barricade: 1.5, cop: 1, scooty: 1.5, erick: 1 },
    unlockSeconds: { bus: 8, barricade: 14, cop: 20, scooty: 30, erick: 40 },
    titles: [3000, 2000, 1000]
  },
  daily: { secs: 90, titles: [2200, 1500, 800] },
  upgrades: { tyres: 900, horn: 1300, lamp: 1500, bumper: 2200, stereo: 2600, meter: 3200, nimbu: 4000 },
  boost: { steer: 1.3, hornCooldown: 0.5, fare: 1.15, tips: 2, lives: 1 },
  badge: { cows: 25, challans: 3, streak: 5, cuts: 12, threeStars: 5, dailyDays: 3, endless: 2500 },
  failsBeforeCard: 2,
  // Versus: every auto, human or bot, drives by the same numbers. Garage upgrades do not count here.
  versus: {
    secs: 75, step: 1 / 60, introSeconds: 4.5,
    speed: [185, 265],                                                         // road scroll, start to end of the match
    band: [215, 478], edge: [80, 280], startY: 420,                            // how far up, down and across an auto may drive
    drive: { max: [330, 210], grip: 14, gain: 9, keySpeed: [300, 230], dragGain: 1.35, tapSeconds: 0.2, tapSlop: 10 },
    box: [31, 48], bounce: 0.45,                                               // auto against auto
    dhakka: { speed: 430, seconds: 0.2, cool: 2.2, knock: 430, stun: 0.32, immune: 1, reach: 120, cut: 0.5, spill: 10 },
    crash: { stun: 0.45, immune: 1.4, back: 330, fare: 0.85, spill: 20, note: 5 },
    kickDecay: 5,
    // passengers: seconds between them for 2, 3 and 4 autos (always fewer than the autos could carry)
    pax: { first: 1.4, every: [4.4, 3.1, 2.5], jitter: 0.25, swap: 0.68, stopBefore: 3, cue: 1.1, reach: [28, 46], meter: [35, 70], ride: [650, 1100], clearPx: 190 },
    haggle: { seconds: 4.5, limitPlus: 0.3, rise: [0.25, 0.55], riseRamp: 1.4, leash: 125 },
    undercut: { after: 0.3, seconds: 0.6, reach: [108, 60], share: 0.85, cool: 0.3 },     // stay alongside a haggle this long and the passenger is yours
    drop: { tip: 10, half: 24 },
    night: { last: 15, mult: 2 },                                              // fares sealed in the last seconds are doubled
    rows: { graceSeconds: 3, gap: [330, 240], dbl: [0.05, 0.28] },
    weights: { pothole: 3, cow: 1.5, barricade: 1, bus: 0.8 },                 // the city's own shift adds puddles, trams and e-rickshaws
    hintHaggles: 2,
    // react: seconds between looks (each look acts on the previous one). aim: px error. miss: chance to overlook an obstacle.
    // margin: how far under the limit they sell, noise: error on that. undercut: chance to go after a rival's haggle. guard: chance per look to sell when someone pulls alongside.
    // dhakka: chance per look to shove when it would hurt, windup: visible warning before it. front: how far up the road they like to drive.
    bots: [
      { react: 0.42, aim: 16, miss: 0.22, margin: 0.42, noise: 0.12, undercut: 0.12, guard: 0.15, dhakka: 0, windup: 0.4, front: 410, aware: 0, chai: [7, 11], chaiSeconds: 1.7 },
      { react: 0.36, aim: 14, miss: 0.18, margin: 0.0, noise: 0.2, undercut: 0.5, guard: 0.08, dhakka: 0.1, windup: 0.36, front: 375, aware: 0.3 },
      { react: 0.3, aim: 6, miss: 0.05, margin: 0.12, noise: 0.06, undercut: 0.7, guard: 0.45, dhakka: 0.25, windup: 0.3, front: 320, aware: 0.8 }
    ]
  }
});
