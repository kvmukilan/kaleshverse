window.KV_CONFIG.excuse = {
  // Izzat (lives) per run, and the clock warning.
  hearts: 3, timeWarn: 10,
  // Fragments written for the current person (and owned packs) are this many times likelier than the shared ones.
  ownWeight: 2,
  // Player: y of the bag mouth, bag width (and with the Bada jhola upgrade), easing, how far ahead a held key aims, half-width that a throw can hit, stun after a hit.
  player: { y: 512, bag: 72, bagWide: 96, ease: 15, keyLead: 24, body: 14, stun: 0.45 },
  // Falling tokens: radius, catch forgiveness, how much likelier the colour already in the bag / the trusted colour / an owned pack colour is,
  // chance of the golden newspaper (wild) per spawn.
  item: { r: 17, grace: 5, needBoost: 2.4, trustBoost: 1.3, packBoost: 1.5, gold: 0.03, absurd: 0.05 },
  // Damage to the patience bar = believability (0-100) x the set multiplier. sachHeal: share of the bar a caught truth gives back.
  hit: { three: 1, two: 0.4, absurd: 2, gold: 1.25, pack: 1.15, sachHeal: 0.12, flight: 0.5 },
  throw: { speed: 360, tele: 0.8, r: 9 },
  zig: { amp: 30, freq: 2.8 },
  // Wind (px/s sideways) comes in gusts of `gust` seconds with `calm` seconds between.
  wind: { gust: [2.2, 4], calm: [1.2, 2.4] },
  homing: { speed: 62 },
  // Shrinking bag: down to `min` of its width over `over` seconds; a solid set resets it.
  shrink: { min: 0.6, over: 16 },
  fog: { y0: 240, y1: 400 },
  // Hangover: controls flip for `on` seconds after `off` seconds of normal play, with a `warn` wobble first.
  mirror: { off: 6.5, warn: 1.2, on: 4.5 },
  magnet: { range: 100, reach: 260, pull: 95 },
  chai: { chance: 0.035, seconds: 4.5, slow: 0.5 },
  // What a daily / marathon twist switches on.
  twist: { fast: 1.22, wind: 55 },
  // believability of one sentence = plausibility share of baseMax + story bonus + the person's trust/doubt per fragment.
  // Level score = win + hearts kept share + time left share (a lost bout scores up to `fail` for damage done).
  score: { baseMax: 56, plausMax: 10, combo2: 8, combo3: 24, trust: 6, doubt: -8, absurdTriple: 50, truth: -20, win: 55, hearts: 25, time: 20, fail: 45 },
  // Reply tiers for one sentence, best first (score >= value).
  replyTiers: [84, 68, 50],
  // Campaign, one entry per day. kinds = colours raining, patience = bar size, gap = seconds between drops, fall = px/s,
  // sach = share of drops that are the truth, throwGap = seconds between throws (0 = none). stars = score for 1, 2, 3 stars.
  // absurd = share of drops that are the pigeon (three pigeons = jackpot).
  // Twists: zig (share of drops that weave), wind (px/s), homing (truth follows you), shrink, fog, mirror.
  levels: [
    { kinds: 2, patience: 220, seconds: 60, gap: 0.72, fall: 125, stars: [55, 72, 86] },
    { kinds: 3, patience: 300, seconds: 60, gap: 0.66, fall: 138, sach: 0.15, throwGap: 6.5, stars: [55, 72, 86] },
    { kinds: 3, patience: 360, seconds: 55, gap: 0.46, fall: 195, sach: 0.16, throwGap: 5.5, stars: [55, 72, 86] },
    { kinds: 4, patience: 360, seconds: 62, gap: 0.56, fall: 150, sach: 0.17, throwGap: 5.5, zig: 0.8, absurd: 0.05, stars: [55, 72, 85] },
    { kinds: 4, patience: 380, seconds: 62, gap: 0.54, fall: 156, sach: 0.18, throwGap: 5, wind: 62, absurd: 0.05, stars: [55, 72, 85] },
    { kinds: 4, patience: 400, seconds: 62, gap: 0.52, fall: 158, sach: 0.24, throwGap: 5, homing: true, absurd: 0.05, stars: [55, 71, 84] },
    { kinds: 4, patience: 420, seconds: 62, gap: 0.5, fall: 162, sach: 0.18, throwGap: 4.5, shrink: true, absurd: 0.05, stars: [55, 71, 84] },
    { kinds: 5, patience: 420, seconds: 64, gap: 0.48, fall: 164, sach: 0.19, throwGap: 4.5, fog: true, absurd: 0.05, stars: [55, 71, 84] },
    { kinds: 5, patience: 440, seconds: 64, gap: 0.46, fall: 168, sach: 0.2, throwGap: 4.2, mirror: true, absurd: 0.05, stars: [55, 70, 83] },
    { kinds: 5, patience: 560, seconds: 70, gap: 0.42, fall: 182, sach: 0.22, throwGap: 3.4, zig: 0.4, wind: 45, homing: true, shrink: true, fog: true, absurd: 0.05, stars: [55, 70, 82] }
  ],
  // Credibility (currency): score * perPoint per level (failShare of that on a fail), perStar for each star earned for the first time, set per solid excuse.
  econ: { perPoint: 0.4, perStar: 12, failShare: 0.5, set: 2, dailyFirst: 30, endlessPer: 0.06 },
  unlocks: { wide: 90, slow: 110, magnet: 150, heart: 190, med: 80, sarkari: 80, monsoon: 80, bijli: 80 },
  endlessAfter: 3,
  // Marathon: person n (from 0). A beaten person gives one izzat back; a timeout costs one. Twists start at twistFrom, two at twoFrom.
  endless: {
    kinds: 3, patience: 260, patienceUp: 25, seconds: 55, gap: 0.62, gapMul: 0.95, gapMin: 0.42, fall: 135, fallUp: 7, fallMax: 200,
    sach: 0.14, sachUp: 0.015, sachMax: 0.26, throwGap: 6, throwDown: 0.3, throwMin: 3.2, twistFrom: 2, twoFrom: 6, titleAt: [8, 5, 2]
  },
  // Daily: three people in a row on one set of izzat, two twists picked from the date.
  daily: { people: 3, kinds: 4, patience: 230, seconds: 45, gap: 0.54, fall: 150, sach: 0.17, throwGap: 5, absurd: 0.05, stars: [50, 66, 80] }
};
