// Gully Cricket Kalesh tuning. Times are seconds, timing windows are seconds off the ideal contact,
// distances are pixels of the 360 x 600 lane. Angles are degrees, 0 is straight at the back wall, minus is leg side (left).
window.KV_CONFIG.gully = {
  perOver: 6,
  trialBalls: 3,                                // free balls before the first match: short swipe, long swipe, run between the bricks
  trialTries: 2,                                // a trial ball that is missed comes back this many times in all
  pace: { wait: 0.55, runup: 0.6, result: 0.9, ranResult: 0.55, endPause: 1.1, overBreak: 2.4, breakSkipAfter: 0.6, hitStop: 0.07 },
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
  // The ball is hit when the finger lifts. Lengths are screen pixels on a phone-wide stage.
  swipe: {
    min: 14,                                    // shorter than this is a tap: a soft push down the lane
    loft: 92,                                   // from this length on the shot goes up in the air
    full: 58,                                   // a ground swipe this long has full power
    aim: 0.5, maxSwipe: 90,                     // ball angle = swipe angle x aim
    keyRate: 105, keyNudge: 10                  // arrow keys turn the aim: degrees of swipe a second, and per press
  },
  timing: { perfect: 0.03, six: 0.05, top: 0.1, good: 0.065, ok: 0.135, edge: 0.2 },
  // Power after contact at each timing window, and how far off line the bat sends it (early = leg, late = off).
  power: { perfect: 1, good: 0.77, ok: 0.46, edge: 0.3, six: 0.9, top: 0.52, loftOk: 0.42, loftEdge: 0.3, short: 0.8, tap: 0.48, trialRun: 0.42 },
  offLine: 85, offLineLoft: 150,                // degrees of drift per second of timing error
  ball: { speed: 640, friction: 290, loftRange: 580, loftTime: 1.12, loftHeight: 104, popHeight: 24, wallHeight: 50, houseHeight: 58, sideKeep: 0.62, bounceKeep: 0.45, landKeep: 0.55 },
  runs: { six: 6, four: 4, scooter: 2 },
  lastBallMult: 2,
  // Running between the bricks. Press runs one; hold keeps running; let go before halfway to turn back.
  run: { time: 1.02, tapTime: 0.25, safeAt: 0.94 },
  field: {
    react: 0.24, speed: 92, reach: 14, bowlerReach: 9, bowlerSpeed: 58, dodge: 270, pick: 0.36, hold: 0.3, throwSpeed: 430, hit: 0.72, spill: 0.8, maxLive: 8,
    // Where they stand. A new set before every ball, so the gap keeps moving. First number = first level (0-based) that may use it.
    two: [[0, [112, 300], [258, 268]], [0, [104, 210], [252, 330]], [0, [128, 250], [262, 210]], [1, [196, 232], [104, 300]], [1, [150, 190], [246, 250]], [2, [192, 190], [262, 320]], [3, [166, 240], [232, 190]], [4, [140, 200], [196, 270]]],
    four: [[0, [112, 300], [258, 268], [98, 206], [240, 170]], [0, [128, 230], [196, 210], [264, 300], [100, 330]], [0, [150, 180], [230, 200], [100, 280], [264, 340]], [0, [112, 200], [174, 250], [236, 250], [262, 160]]]
  },
  catches: { full: 0.72, tip: 0.35 },            // chance a fielder under the ball holds it: on the full, or one tip one hand
  windowFine: 5,
  fineFreeBalls: 6,                             // no run fines at all in the first over; one ball never costs both fines
  // Rope pull after a disputed decision. The knot goes from 0 to +1 (not out) or -1 (out).
  dispute: {
    chance: 0.7, armDelay: 0.35, grace: 0.7, seconds: 5, argueFine: 3, batCards: 1,
    pull: 0.13, drag: [0.4, 0.47, 0.54, 0.6],   // each tap, and the fielders' pull a second; every argument in a match is harder
    heave: 0.25, walkTaps: 2,                   // fewer taps than this counts as walking off
    grabSwipe: 42                               // swipe up this far on the bat to grab it
  },
  combo: { at: 3, bonus: 2 },                   // from the third boundary in a row, each one adds this many runs
  gold: { chance: 0.05, mult: 2 },              // rare golden ball: whatever you score off it is multiplied
  coins: { perRun: 0.5, perStar: 12, firstClear: 20 },
  juice: { shakeSix: 7, shakeFour: 4, shakeOut: 5, meterSeconds: 1.4 },

  // Campaign. overs = bowler type per over. stars = runs for 1, 2, 3 stars (1 star is the chase itself).
  // scooter / car = where they are parked in the lane (centre x, y). wash = width of the washing on the back wall: no six through it.
  levels: [
    { balls: 18, wickets: 3, overs: [0, 0, 0], stars: [24, 52, 76], wash: 74, scooter: [248, 92], mods: {} },
    { balls: 18, wickets: 3, overs: [0, 1, 1], stars: [30, 52, 78], wash: 84, scooter: [112, 92], mods: {} },
    { balls: 24, wickets: 3, overs: [0, 2, 1, 2], stars: [34, 58, 84], wash: 84, scooter: [248, 92], car: [92, 190], mods: { wet: true } },
    { balls: 24, wickets: 3, overs: [1, 0, 2, 1], stars: [46, 72, 98], wash: 40, scooter: [180, 92], mods: { noSix: true } },
    { balls: 24, wickets: 3, overs: [0, 1, 2, 2], stars: [42, 60, 80], wash: 92, scooter: [112, 92], car: [268, 200], mods: { groundRuns: 3 } },
    { balls: 24, wickets: 3, overs: [1, 2, 2, 3], stars: [34, 56, 84], wash: 92, scooter: [248, 92], car: [92, 150], mods: { noDispute: true } },
    { balls: 24, wickets: 3, overs: [2, 1, 3, 2], stars: [40, 60, 86], wash: 92, scooter: [112, 92], mods: { catchMult: 1.4, fielders: 4 } },
    { balls: 24, wickets: 3, overs: [1, 2, 3, 2], stars: [46, 68, 92], wash: 96, scooter: [220, 92], car: [92, 220], mods: { dark: true } },
    { balls: 24, wickets: 2, overs: [2, 3, 2, 3], stars: [52, 78, 104], wash: 100, scooter: [248, 92], car: [268, 230], mods: {} },
    { balls: 30, wickets: 3, overs: [3, 3, 3, 3, 3], stars: [82, 104, 130], wash: 104, scooter: [150, 92], car: [268, 170], mods: {} }
  ],
  endless: { unlockAfter: 3, wickets: 3, overs: [0, 1, 2, 3], speedPerOver: 0.045, minSpeed: 0.55, tiers: [200, 110, 50], wash: 92, scooter: [248, 92], car: [92, 190] },
  daily: { balls: 24, wickets: 3, stars: [36, 56, 80], mods: 2, wash: 92, scooter: [248, 92] },
  // Shop. Bought once, on for every campaign and endless match (the daily challenge is same kit for everyone).
  upgrades: {
    bat: { cost: 60, mult: 1.15 },              // ground-shot timing windows wider
    goli: { cost: 70, mult: 1.25 },             // each tap pulls the rope harder
    dua: { cost: 90, mult: 0.6 },               // catch chances scaled
    grip: { cost: 110, mult: 1.2 },             // six window wider
    chappal: { cost: 120, mult: 1.18 },         // faster between the bricks
    aunty: { cost: 140, pardons: 1 },           // first broken window of a match: not out, no fine
    card: { cost: 160, cards: 1 },              // one more "bat mera hai" bat per match
    eent: { cost: 220, wickets: 1 }             // one more wicket in hand
  },
  // Versus: one over each, you bat then bowl. Its own scale: nothing here touches the campaign, and shop items do not count.
  versus: {
    balls: 6, wickets: 2, step: 1 / 120, wash: 74, hintBalls: 2, catchMult: 1,
    introSeconds: 4, changeSeconds: 3.6, wait: 1.1, endPause: 1.6,
    aimSeconds: 7, duelAimSeconds: 10,          // time to set the field and bowl before a gentle ball goes by itself
    // Match points, used to compare friends on a challenge link.
    points: { wicket: 5, dot: 2, win: 10 },
    fields: [[0, [112, 296], [258, 268], [180, 206]], [0, [100, 220], [250, 320], [214, 200]], [0, [128, 260], [262, 214], [186, 300]], [0, [146, 200], [246, 250], [100, 320]]],
    zone: [90, 96, 270, 340],                   // where a fielder may stand: x1, y1, x2, y2
    creep: 60, orderBoost: 1.2,                 // px a second while the bowler runs in; speed bonus for the fielder under your finger
    // Bowling. pace 0 to 1 comes from the speed of the swipe (logical px a second), spin -1 to 1 from its curve.
    pace: { slow: 1.22, fast: 0.72, expect: 0.98 }, swipeSpeed: [300, 1900], speedWindow: 0.16, minSwipe: 40, curve: [0.05, 0.2],
    turn: 30, hold: 0.3,                        // px the ball turns after the tappa at full spin, and how much it slows
    bounceY: [262, 462], bounceX: [130, 242],
    brick: 10, wideX: [152, 228], wideRuns: 1, reach: 40,   // half width that hits the bricks; past wideX is a wide; bat reach
    length: { short: 0.56, yorker: 0.84, toss: 0.95 },      // where it bounces, 0 bowler to 1 batter
    ease: { toss: 1.45, shortLoft: 1.25, yorker: 0.8, yorkerLoft: 0.55 },   // timing windows for the batter at each length
    paceBounce: 0.16,                           // a quick ball flies further off the bat
    keys: { move: 150, power: 0.75, wobble: 9 },
    runReact: 0.22,
    tug: { perInnings: 1, seconds: 4, armDelay: 0.7, pull: 0.1 },
    // Rivals, easy to hard. Batting: timing sd and habit of swinging early (seconds), fool = how much a change of pace drags the swing off,
    // repeat = timing sd multiplier against the same ball twice, habit = favourite swipe angle and its pull, look = seconds to notice a moved fielder.
    bots: [
      { sd: 0.12, early: -0.03, fool: 0.45, repeat: 0.9, aimSd: 20, loft: 0.3, habit: [-50, 60], look: 1.1, leave: 0, bluff: 0, runMargin: 1.3, tapGap: 0.2,
        bowl: { pace: [0, 0.25], y: [310, 440], x: 10, sdX: 17, spin: 0, follow: 0 } },
      { sd: 0.08, early: 0, fool: 0.5, repeat: 0.8, aimSd: 14, loft: 0.3, habit: [30, 14], look: 0.7, leave: 0.4, bluff: 0, runMargin: 1.18, tapGap: 0.165,
        bowl: { pace: [0.15, 0.55], y: [330, 435], x: 4, sdX: 13, spin: 0.75, follow: 1 } },
      { sd: 0.044, early: 0, fool: 0.28, repeat: 0.45, aimSd: 8, loft: 0.42, habit: [0, 0], look: 0.4, leave: 0.8, bluff: 0.3, runMargin: 1.04, tapGap: 0.135,
        bowl: { pace: [0.2, 1], y: [370, 448], x: 0, sdX: 8, spin: 0.55, follow: 1 } }
    ]
  },
  // Live play with a friend. Seconds unless noted.
  online: {
    snaps: 20, orders: 15, beat: 0.5,           // pictures, fielder moves a second; heartbeat gap
    delay: [0.07, 0.3],                         // how late the bowling side shows the batter's pictures: steady network, bad network
    resend: 1.5,                                // the bowler may bowl again if the ball got lost
    stall: 1.8, giveUp: 25                      // silence before the match pauses, and pause before it is called off
  },
  ach: { windows: 5, sixRow: 4, argueWins: 3, walks: 5, perfects: 10, endless: 100 }
};
