window.KV_CONFIG.flatmate = {
  days: 30,
  maxSeconds: 150,                      // no new slip is dealt after this; the one on the table still plays out
  easySlips: 4,                         // opening slips (after rent) of the very first month are the obvious ones
  tick: 3,                              // tick sound and blinking bar below this many seconds
  closeSeconds: 0.9,                    // beat between the last slip and the result screen
  feedback: { fair: 1.1, unfair: 3.4, skipAfter: 0.45 },   // verdict pause; tap/Enter skips once skipAfter has passed
  peace: { start: 100, max: 100, low: 30, fair: 4, unfair: 28, timeout: 20, graceSlips: 3, graceFactor: 0.5 },
  finale: { score: 2, peace: 1.5 },     // month end: the last slips are the trickier ones, worth double points and 1.5x the kalesh
  urgent: { time: 0.6, score: 2 },      // "due today" slips: shorter timer, double points
  golden: { chance: 0.35, score: 3 },   // rare "landlord uncle is watching" slip, once a month at most
  score: { exact: 100, speedBonus: 50, streakStep: 10, streakMax: 50, partial: 40, peacePoint: 3 },
  notesShown: 3,
  // One entry per month. timer: [first slip, last slip] seconds. packs: how many extra bill packs are in the deck; fresh: slips forced from the newest pack.
  // Twists: urgent (count of due-today slips), shuffle (cards change seats), big (peace multiplier on bills of bigAmount or more),
  // dark (habits vanish this many seconds into a slip), peaceStart / heal overrides, pool (one clock for the whole month, seconds).
  levels: [
    { slips: 14, timer: [13, 6.5], finale: 4, packs: 0 },
    { slips: 14, timer: [12, 6.2], finale: 4, packs: 1, fresh: 5 },
    { slips: 15, timer: [11.5, 6], finale: 4, packs: 1, urgent: 4 },
    { slips: 15, timer: [11.5, 5.8], finale: 4, packs: 1, urgent: 2, shuffle: true },
    { slips: 16, timer: [11, 5.6], finale: 5, packs: 2, fresh: 5, urgent: 2, big: 1.6, stars: [0.46, 0.66, 0.84] },
    { slips: 16, timer: [11, 5.4], finale: 5, packs: 2, urgent: 3, dark: 2.6, stars: [0.5, 0.68, 0.86] },
    { slips: 16, timer: [10.5, 5.2], finale: 5, packs: 2, urgent: 3, peaceStart: 60, heal: 2, stars: [0.56, 0.72, 0.9] },
    { slips: 17, timer: [10.5, 5], finale: 5, packs: 3, fresh: 5, urgent: 3, pool: 86, stars: [0.56, 0.72, 0.9] },
    { slips: 17, timer: [10, 4.8], finale: 6, packs: 3, urgent: 4, shuffle: true, big: 1.6, stars: [0.58, 0.75, 0.93] },
    { slips: 18, timer: [9.5, 4.6], finale: 6, packs: 3, urgent: 4, shuffle: true, dark: 2.4, big: 1.6, stars: [0.55, 0.75, 0.95] }
  ],
  bigAmount: 1500,
  stars: [0.42, 0.63, 0.82],            // share of the month's par score needed for 1, 2 and 3 stars (later months override with their own `stars`)
  parSpeed: 0.7,                        // par assumes this much of the speed bonus on every slip
  fund: { perPoints: 20, perStar: 25, endless: 30 },   // flat fund earned: score / perPoints + stars * perStar (endless: score / endless)
  ups: {
    board: { cost: 120, secs: 1.5 },    // extra seconds on every slip (pool months get secs * slips / 2)
    app: { cost: 200, forgive: 1 },     // unfair splits forgiven per month
    chai: { cost: 280, heal: 3 },       // extra peace per fair split
    sticky: { cost: 380, after: 3.2 },  // seconds before one non-payer is crossed out
    jar: { cost: 500, max: 100 },       // streak bonus cap
    noodles: { cost: 650, below: 25, gain: 30 }   // once a month, peace under `below` gets `gain` back
  },
  endless: { unlockAfter: 3, timer: [10, 3.6], shrink: 0.16, heat: 0.035, heal: 2, urgentEvery: 5, packs: 3, titles: [9000, 5500, 3000] },
  daily: { slips: 14, timer: [11, 5.5], finale: 4, packs: 3, urgent: 3 },
  ach: { streak: 10, fast: 5, fastSecs: 2.2, close: 15, endless: 30, days: 3 },
  titles: [3000, 2200, 1300]            // score thresholds for the top three titles in daily and endless
};
