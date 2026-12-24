// Gully Cricket Kalesh tuning. Times are seconds, timing windows are seconds off the ideal contact.
window.KV_CONFIG.gully = {
  perOver: 6,
  trialBalls: 2,                                // free balls before the very first match: one teaches the ground shot, one the loft
  split: 0.58,                                  // taps left of this fraction of the width are ground shots, so a centre tap is the safe one
  pace: { wait: 0.55, runup: 0.55, result: 1.0, endPause: 1.1, overBreak: 2.4, breakSkipAfter: 0.6, hitStop: 0.07 },
  // Bowler types. time = travel time range, kick = pace change after the tappa (<1 skids on, >1 holds up).
  bowlers: [
    { time: [1.05, 1.2], kickChance: 0, kick: [1, 1], straight: 0.15 },
    { time: [0.92, 1.06], kickChance: 0.85, kick: [1.2, 1.45], straight: 0.24 },
    { time: [0.74, 0.88], kickChance: 0.6, kick: [0.7, 0.88], straight: 0.3 },
    { time: [0.66, 0.84], kickChance: 0.65, kick: [0.7, 1.4], straight: 0.32 }
  ],
  wetKick: [0.7, 0.88],                         // monsoon: every ball skids on like this
  flight: { bounceAt: [0.42, 0.72], wideOffset: [16, 26] },
  safeBalls: 4,                                 // no straight (bowled-able) ball this early in a match
  hintBalls: 3,                                 // closing ring shown until the first connection, at most this many balls
  // Ground shot: within good = 4. Lofted shot: within six = 6, six..top = top edge, beyond = trouble.
  timing: { perfect: 0.03, six: 0.06, top: 0.1, good: 0.075, ok: 0.135, edge: 0.2 },
  runs: { six: 6, four: 4, okNear: 2, okFar: 1, edge: 1, topEdge: 2 },
  lastBallMult: 2,
  risk: { okCatch: 0.08, edgeCatch: 0.25, loftTopCatch: 0.2, loftHouse: 0.35, loftCatch: 0.15 },
  windowFine: 5,
  fineFreeBalls: 6,                             // no run fines at all in the first over; one ball never costs both fines
  dispute: {
    chance: 0.7, seconds: 7, armDelay: 0.4, argueFine: 3, batCards: 1,
    shoutSeconds: 3.2, shoutGrace: 0.6,         // the clock waits this long for the first tap
    shoutNeed: [9, 11, 13, 15], shoutMin: 6     // taps to out-shout the fielders; each argument is harder (15 in 3.2 s is 4.7 a second)
  },
  combo: { at: 3, bonus: 2 },                   // from the third boundary in a row, each one adds this many runs
  gold: { chance: 0.05, mult: 2 },              // rare golden ball: whatever you score off it is multiplied
  coins: { perRun: 0.5, perStar: 12, firstClear: 20 },
  juice: { shakeSix: 7, shakeFour: 4, shakeOut: 5, meterSeconds: 1.4 },

  // Campaign. overs = bowler type per over. stars = runs for 1, 2, 3 stars (1 star is the chase itself).
  levels: [
    { balls: 18, wickets: 3, overs: [0, 0, 0], stars: [28, 52, 82], mods: {} },
    { balls: 18, wickets: 3, overs: [0, 1, 1], stars: [34, 56, 86], mods: {} },
    { balls: 24, wickets: 3, overs: [0, 2, 1, 2], stars: [42, 64, 96], mods: { wet: true } },
    { balls: 24, wickets: 3, overs: [1, 0, 2, 1], stars: [58, 80, 100], mods: { noSix: true } },
    { balls: 24, wickets: 3, overs: [0, 1, 2, 2], stars: [48, 74, 104], mods: { groundRuns: 3 } },
    { balls: 24, wickets: 3, overs: [1, 2, 2, 3], stars: [52, 78, 104], mods: { noDispute: true } },
    { balls: 24, wickets: 3, overs: [2, 1, 3, 2], stars: [54, 78, 108], mods: { catchMult: 2, fielders: 4 } },
    { balls: 24, wickets: 3, overs: [1, 2, 3, 2], stars: [56, 76, 96], mods: { dark: true } },
    { balls: 24, wickets: 2, overs: [2, 3, 2, 3], stars: [60, 80, 104], mods: {} },
    { balls: 30, wickets: 3, overs: [3, 3, 3, 3, 3], stars: [72, 100, 130], mods: {} }
  ],
  endless: { unlockAfter: 3, wickets: 3, overs: [0, 1, 2, 3], speedPerOver: 0.03, minSpeed: 0.62, tiers: [120, 70, 35] },
  daily: { balls: 24, wickets: 3, stars: [50, 76, 104], mods: 2 },
  // Shop. Bought once, on for every campaign and endless match (the daily challenge is same kit for everyone).
  upgrades: {
    bat: { cost: 60, mult: 1.15 },              // ground-shot timing windows wider
    goli: { cost: 70, taps: 3 },                // fewer taps needed in a shouting match
    dua: { cost: 90, mult: 0.6 },               // catch chances scaled
    grip: { cost: 110, mult: 1.2 },             // six window wider
    chappal: { cost: 120, okFar: 1 },           // far singles become twos
    aunty: { cost: 140, pardons: 1 },           // first broken window of a match: not out, no fine
    card: { cost: 160, cards: 1 },              // one more "bat mera hai" card per match
    eent: { cost: 220, wickets: 1 }             // one more wicket in hand
  },
  ach: { windows: 5, sixRow: 4, argueWins: 3, walks: 5, perfects: 10, endless: 100 }
};
