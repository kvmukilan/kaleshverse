// Auto Kalesh tuning (base values live in js/config.js). Distances in canvas px (360 x 600), times in seconds, money in rupees.
Object.assign(window.KV_CONFIG.auto, {
  speedSteer: 620,
  clock: { warnSeconds: 10 },
  spawn: { graceSeconds: 2.6, easySeconds: 6 },                                // only the gentle obstacle types appear in the first seconds
  passenger: { first: 1.0, wait: [0.5, 1.3], cueSeconds: 1.1, pickupHalf: 55 },
  negotiateSeconds: 5, negotiateFirst: 8, resumeGrace: 1.0,
  rideMeters: [350, 750], metersPerKm: 250,
  // chance each persona accepts [meter, meter + 20, one and a half, double]; the best quote differs per passenger
  haggle: {
    late: [1, 0.9, 0.75, 0.35], aunty: [1, 0.5, 0.15, 0.03], student: [1, 0.65, 0.3, 0.08],
    newbie: [1, 0.95, 0.85, 0.6], shaadi: [1, 0.85, 0.7, 0.4], vip: [1, 1, 0.95, 0.9]
  },
  vipChance: 0.05,                                                             // the rare passenger
  nightCharge: { from: 0.75, bonus: 0.15 },                                    // in the last quarter of a shift greedy quotes land more often
  drop: { tip: 10, clearPx: 700 },
  horn: { cooldown: 2.2 },
  cut: { px: 95, reward: 5 },
  ask: { from: 0.3, to: 0.6, seconds: 3.4, fakeChance: 0.3, fakeAfter: 0.9, tip: 15 },
  chatterEvery: 3.6,
  tip: { clean: 10, streakMax: 5 },                                            // a ride with no hits tips clean x streak
  challan: 50,
  night: 0.42,
  scooty: { blinkAt: 40, blinkSeconds: 0.7, slide: 210 },
  vision: { dark: 200, darkLamp: 300, fog: 210, fogLamp: 330 },                // px of road you can see ahead
  rainSteer: 0.62,
  // One entry per campaign shift, in order. stars = earnings needed for 1, 2, 3 stars; gap and speed run [start, end] across the shift;
  // dbl = chance [start, end] that a row blocks two lanes; w = obstacle weights; crowd = extra passenger weights.
  levels: [
    { secs: 80, clock: [1080, 1320], stars: [350, 800, 1250], gap: [310, 240], speed: [160, 255], dbl: [0, 0.12], w: { pothole: 3, cow: 2 } },
    { secs: 90, clock: [1050, 1290], stars: [550, 1100, 1600], gap: [295, 215], speed: [165, 285], dbl: [0.04, 0.28], w: { pothole: 3, cow: 2, bus: 2, barricade: 1.5 } },
    { secs: 95, clock: [960, 1200], stars: [600, 1100, 1550], gap: [285, 205], speed: [170, 295], dbl: [0.05, 0.32], w: { pothole: 3, cow: 1.5, bus: 2, barricade: 1, cop: 2.2 }, crowd: { aunty: 3 } },
    { secs: 100, clock: [1020, 1260], stars: [750, 1400, 2000], gap: [290, 205], speed: [165, 290], dbl: [0.05, 0.32], rain: true, fareMult: 1.25, w: { puddle: 3, pothole: 1, bus: 2, cow: 1, barricade: 1 } },
    { secs: 100, clock: [1080, 1320], stars: [700, 1300, 1900], gap: [280, 195], speed: [170, 305], dbl: [0.06, 0.34], w: { scooty: 3, pothole: 2, bus: 1.5, cow: 1, cop: 1 }, crowd: { student: 3 } },
    { secs: 105, clock: [1320, 1560], stars: [750, 1350, 1950], gap: [285, 200], speed: [170, 300], dbl: [0.06, 0.34], dark: true, fareMult: 1.1, w: { pothole: 3, bus: 2, cow: 2, barricade: 1.5, scooty: 1 } },
    { secs: 105, clock: [420, 660], stars: [850, 1450, 2000], gap: [280, 195], speed: [170, 305], dbl: [0.07, 0.36], fog: true, w: { erick: 3, pothole: 2, bus: 1.5, barricade: 1, cop: 1 } },
    { secs: 110, clock: [1110, 1350], stars: [900, 1500, 2100], gap: [275, 190], speed: [175, 310], dbl: [0.08, 0.38], w: { baraat: 2, cow: 2, pothole: 2, erick: 1, bus: 1 }, crowd: { shaadi: 5 } },
    { secs: 115, clock: [990, 1230], stars: [1100, 1700, 2350], gap: [270, 185], speed: [175, 320], dbl: [0.08, 0.4], w: { tram: 2.5, bus: 1.5, pothole: 2, scooty: 1.5, cop: 1, erick: 1 } },
    { secs: 130, clock: [1080, 1320], stars: [1400, 2200, 3000], gap: [265, 175], speed: [180, 330], dbl: [0.1, 0.44], rain: true, fareMult: 1.25, w: { puddle: 2, pothole: 2, bus: 2, cow: 1.5, barricade: 1.5, cop: 1, scooty: 1.5, erick: 1 }, crowd: { late: 3 } }
  ],
  endless: {
    unlockAfter: 3, rampSeconds: 170, clock: [1320, 1680], gap: [285, 140], speed: [170, 400], dbl: [0.05, 0.6],
    w: { pothole: 3, cow: 2, bus: 2, barricade: 1.5, cop: 1, scooty: 1.5, erick: 1 },
    unlockSeconds: { bus: 8, barricade: 14, cop: 20, scooty: 30, erick: 40 },
    titles: [3000, 2000, 1000]
  },
  daily: { secs: 90, titles: [2200, 1500, 800] },
  upgrades: { tyres: 900, horn: 1300, lamp: 1500, bumper: 2200, stereo: 2600, meter: 3200, nimbu: 4000 },
  boost: { steer: 1.35, hornCooldown: 0.5, fare: 1.15, tips: 2, lives: 1 },
  badge: { cows: 25, challans: 3, streak: 5, threeStars: 5, dailyDays: 3, endless: 2500 },
  failsBeforeCard: 2
});
