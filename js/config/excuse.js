window.KV_CONFIG.excuse = {
  // Defaults for one person's message: `pulls` lever pulls, lock up to all-but-one reel.
  pulls: 3, timeWarn: 8,
  // Fragments written for the current recipient (and owned packs) are this many times likelier than the shared ones.
  ownWeight: 2,
  // Each free reel flips through `loop` fragments. Reels nobody stops land by themselves after `auto` seconds.
  spin: { loop: 5, pace: [1, 1.12, 0.9, 1.05], stagger: 0.33, auto: 9 },
  lever: { travel: 0.55, tapSlop: 6 },
  // believability = plausibility share of baseMax + combo + audience trust/doubt per fragment + unused pulls
  score: {
    baseMax: 56, plausMax: 10, combo2: 8, comboMost: 16, combo3: 24, trust: 6, doubt: -8, absurdTriple: 50, unusedPull: 2,
    truth: -20, repeat: -12, followOk: 5, followBad: -15
  },
  readyAt: 80,
  // Plausibility needed for three dots and for two dots on a fragment.
  dots: [8, 5],
  // Per-message reply tiers, best first (score >= value). At or above replyTiers[1] counts as believed (streaks).
  replyTiers: [84, 68, 50],
  chat: { typing: 1.2, second: 1.0, hold: 3 },
  follow: { seconds: 8 },
  // Chance per pull that one reel carries a golden fragment.
  gold: 0.07,
  // Campaign, one entry per day. stars = level average needed for 1, 2, 3 stars. step = seconds per fragment on the reels.
  // Twists: noDoubt (no shaq tag), decoy (chance per reel per pull of a truth fragment), noRepeat, follow (follow-up call),
  // pulls/seconds overrides, reels: 4, blind (tags hidden while rolling).
  levels: [
    { msgs: 3, seconds: 34, step: 0.72, stars: [55, 70, 84], noDoubt: true },
    { msgs: 3, seconds: 32, step: 0.66, stars: [58, 72, 84] },
    { msgs: 3, seconds: 32, step: 0.62, stars: [60, 72, 84], decoy: 0.5 },
    { msgs: 3, seconds: 32, step: 0.58, stars: [60, 70, 80], decoy: 0.2, noRepeat: true },
    { msgs: 3, seconds: 28, step: 0.56, stars: [66, 78, 90], decoy: 0.35, follow: true },
    { msgs: 3, seconds: 20, step: 0.54, stars: [66, 76, 86], decoy: 0.2, pulls: 2 },
    { msgs: 3, seconds: 34, step: 0.54, stars: [76, 82, 89], decoy: 0.25, reels: 4 },
    { msgs: 3, seconds: 32, step: 0.58, stars: [75, 82, 89], decoy: 0.3, blind: true },
    { msgs: 3, seconds: 26, step: 0.5, stars: [78, 86, 92], decoy: 0.5 },
    { msgs: 4, seconds: 30, step: 0.48, stars: [70, 78, 85], decoy: 0.35, reels: 4, follow: true, noRepeat: true }
  ],
  // Credibility (currency): score * perPoint per level (failShare of that on a fail), perStar for each star earned for the first time.
  econ: { perPoint: 0.4, perStar: 12, failShare: 0.5, streak: 3, dailyFirst: 30, endlessPer: 0.06 },
  unlocks: { med: 90, sarkari: 90, monsoon: 90, bijli: 90, time: 110, slow: 130, pull: 170, nudge: 190 },
  effects: { time: 6, slow: 1.18 },
  endlessAfter: 3,
  // Marathon: message n (from 0). Three strikes (score under passAt) end the run.
  endless: {
    strikes: 3, passAt: 58, passUp: 2.5, passMax: 88, seconds: 30, secondsDown: 0.8, secondsMin: 17,
    step: 0.6, stepMul: 0.965, stepMin: 0.36, decoy: 0.2, decoyUp: 0.03, decoyMax: 0.6,
    fourFrom: 5, followFrom: 3, followChance: 0.4, blindFrom: 8, blindChance: 0.25,
    titleAt: [15, 11, 6]
  },
  // Daily: three people and two twists picked from the date.
  daily: { msgs: 3, seconds: 30, step: 0.54, decoy: 0.3, stars: [58, 70, 82] }
};
