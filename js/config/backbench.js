// Backbench Kalesh tuning. Times in seconds, rates in points per second.
window.KV_CONFIG.backbench = {
  maxStrikes: 3, rollNo: 47, minTell: 0.42,
  // level 1 only: the first tells are slow and never fake; the first catch before warningBefore is only a warning; things appear on the desk one by one (seconds into the period, same order as activities)
  intro: { firstBoard: [4, 5], laterFirstBoard: [3.4, 4.2], cardSeconds: 3.3, safeTells: 2, tellSeconds: 1.2, warningBefore: 25 },
  unlockAt: [10, 21, 0, 32],
  // window = how long before sir's eyes land you got hidden (seconds, measured when the grace ends)
  closeCall: { window: 0.3, bonus: 40 },
  // start/end values are blended over the period, so sir gets twitchier near the bell
  prof: {
    board: { start: [2.8, 5.6], end: [1.7, 3.9] },
    // readAt = fraction of the tell after which a real turn and a fake-out look different
    tell: { start: 0.85, end: 0.72, readAt: 0.3 },
    fakeBonus: 30,
    fakeChance: { start: 0.2, end: 0.4 },
    face: [1.3, 2.4],
    doubleTake: { chance: 0.18, board: [0.6, 1.0] },
    writeCharsPerSecond: 9
  },
  // hide = how long you stay visible after letting go. Order: plane, chit, tiffin, copy. Sliding a thing under the desk hides it at once.
  // rest = seconds before it is ready again after the box is empty, the page is full or the chit has done its runs
  activities: [{ hide: 0, rest: 0 }, { hide: 0.12, rest: 5 }, { hide: 0.18, rest: 6 }, { hide: 0.26, rest: 7 }],
  // restAlone: that wait is cut to this fraction when nothing else is ready to grab
  restAlone: 0.2, grabRadius: 48,
  // pull back up to maxPull px, it flies pull * reach px. Over-pulling reaches sir. Points are before combo.
  plane: { minPull: 14, maxPull: 88, reach: 4.2, flight: 0.42, hitRadius: 27, bullRadius: 11, hit: 14, bull: 20, targetSeconds: 7, hitSirTell: 0.6, keyPull: 45 },
  // lane = how far from the line under the bench before you drop it
  chit: { catch: 26, touch: 12, lane: 34, hop: 6, deliver: 13, runs: 3 },
  tiffin: { mouth: 34, pick: 46, bite: 11, box: 6, boxBonus: 20 },
  copy: { x0: 26, x1: 330, y0: 497, y1: 545, amp: 19, step: 6, tolerance: 15, ahead: 3, keyTolerance: 26, perPoint: 0.85, pageBonus: 25 },
  // keyboard hand speeds in px per second
  keys: { hand: 400, pen: 215, aim: 48 },
  // window: combo grows only if something paid this recently. grace: seconds with empty hands before it drops.
  combo: { max: 3, rampSeconds: 5, window: 2, grace: 1 },
  caught: { grace: 0.1, penalty: 120, stunSeconds: 2, chalkSeconds: 0.32, sorryTaps: 4, sorryRefund: 60, sorryLeft: 0.45 },
  // while sir stares: a marker sweeps the strip, tap inside the zone to nod. A good nod pays and keeps your combo.
  nod: { after: 0.3, seconds: 0.95, zone: 0.3, from: [0.38, 0.7], gap: 0.35, bonus: 25 },
  attendance: { jitter: 0.05, calls: 5, callSeconds: 1.05, graceSeconds: 0.45, bonus: 150, absentPenalty: 150, proxyPenalty: 40, friendBonus: 120, need: 0.75 },
  // the topper's letters fall at `fall` px/s; pink wrong whispers cost jokePenalty and daze your hand
  viva: { jitter: 0.05, faceSeconds: 0.9, seconds: 2.9, perLetterSeconds: 0.68, every: 0.5, fall: [70, 105], jokeEvery: 1, reach: 30, magnet: 95, handSpeed: 900, keySpeed: 380, lift: 30, top: 235, dazed: 0.7, jokePenalty: 30, bonus: 100, perLetter: 25, wrongPenalty: 80, resultSeconds: 1.6 },
  score: { bell: 150, perUnusedStrike: 100 },
  // rare power cut: sir cannot see, kaand pays double
  rare: { chance: 0.16, seconds: 4.5, mult: 2 },
  // one entry per lecture. stars = score for 1 (pass), 2 and 3 stars. tell/board multiply the base durations.
  levels: [
    { seconds: 80, stars: [1200, 3000, 4800], intro: true },
    { seconds: 85, stars: [1500, 3400, 5400], tell: 0.92, board: 0.72 },
    { seconds: 85, stars: [2200, 4100, 6100], fake: [0.45, 0.62], doubleTake: 0.4 },
    { seconds: 90, stars: [1900, 3300, 4900], mirror: true, board: 0.55, face: [0.7, 1.2], fake: [0, 0], doubleTake: 0.38 },
    { seconds: 90, stars: [2700, 4400, 5900], patrol: { first: 13, every: [14, 20], seconds: [3.8, 5] } },
    { seconds: 90, stars: [3200, 4900, 6600], tell: 0.92, hod: { first: 15, every: [15, 22], tell: 0.6, face: 2.1, strikes: 2 } },
    { seconds: 95, stars: [4000, 5700, 7200], rolls: 3, proxy: true, tell: 0.9, fake: [0.25, 0.45] },
    { seconds: 95, stars: [4200, 5600, 7200], vivas: 4, vivaTime: 0.78, tell: 0.86 },
    { seconds: 100, stars: [5000, 6000, 7500], maxStrikes: 2, penalty: 200, tell: 0.88, board: 0.85, fake: [0.25, 0.45] },
    { seconds: 110, stars: [5500, 6500, 7600], exam: true, rolls: 1, vivas: 0, tell: 0.84, fake: [0.3, 0.5], patrol: { first: 16, every: [17, 24], seconds: [3.6, 4.8] }, hod: { first: 28, every: [24, 32], tell: 0.6, face: 2, strikes: 2 } }
  ],
  // daily challenge: one of these twists, picked by the date
  daily: { seconds: 90, titles: [6200, 4600, 2800], twists: [1, 2, 3, 4, 5, 6, 7, 8], unlockAfter: 3 },
  // endless: everything, getting worse. A missed roll call is a strike. Always ends at capSeconds.
  endless: { seconds: 360, unlockAfter: 3, rampSeconds: 100, kMax: 3, boardKMax: 1.6, rollEvery: [24, 30], vivaEvery: [34, 42], absentStrike: true, fake: [0.25, 0.5], patrol: { first: 95, every: [20, 28], seconds: [3.6, 4.8] }, hod: { first: 50, every: [24, 34], tell: 0.6, face: 2, strikes: 2 }, titles: [20000, 12000, 6000] },
  // friend challenge: one of these lectures, picked by the seed, without perks. round = what changes in it. step = fixed update step in seconds.
  challenge: { twists: [1, 2, 4, 5], step: 1 / 60, round: { seconds: 70, rolls: 1, vivas: 1 } },
  credits: { perPoints: 25, perStar: 25, failDiv: 60 },
  perks: {
    prices: { tall: 150, decoy: 250, proxy: 300, topper: 350, chai: 450, khabri: 600 },
    tallHide: 0.4, chaiMax: 3.6, chaiRamp: 3.5, topperBonus: 1.5, khabriTell: 0.12, khabriReadAt: 0.12
  },
  badges: { fakes: 4, close: 4, nods: 6, sorry: 10, vivas: 10, endless: 9000 }
};
