// Dosa Stall Kalesh tuning. Copy and jokes live in js/games/food.js.
window.KV_CONFIG.food = {
  slots: 3,
  spawn: { first: 0.4, whenEmpty: 0.8 },
  patience: { base: 8, perStep: 1.6, impatientMult: 0.62, wrongTap: 1.2, lowAt: 0.3 },
  pay: { perStep: 20, tipMax: 0.5, streakBonus: 4, streakCap: 10, premiumMult: 1.5, goldBonus: 10, pale: 0.55, burnt: 0.3 },
  // Seconds on the tawa: golden from goldAt, burning from burnAt, binned at charAt. Kadak orders want only the last kadakWindow seconds of golden.
  crisp: { goldAt: 1.4, burnAt: 3.6, charAt: 5.2, tawaHead: 0.35, charPatience: 1.5, kadakWindow: 0.9 },
  critic: { mult: 3 },
  rare: { mult: 4, chance: 0.04 },
  rival: { minQueue: 2, retry: 1.5 },
  closing: { maxSeconds: 10, endPause: 0.7 },
  // The first orders of Day 1 are Plain Dosas with glowing buttons and extra patience.
  hint: { orders: 2, patience: 1.6, switches: 2, serves: 3 },
  upgrades: {
    order: ['chai', 'tawa', 'board', 'mota', 'bhopu', 'chhotu'],
    price: { chai: 150, tawa: 260, board: 380, mota: 500, bhopu: 620, chhotu: 800 },
    chaiPatience: 1.25, boardTip: 1.6, motaWindow: 1.5, bhopuWindow: 1.7, bhopuPay: 15
  },
  // Bachat (savings) earned per level: a cut of the galla plus a bonus for every star earned for the first time.
  meta: { save: 0.03, starBonus: 20, endlessAfter: 3 },
  // One entry per day. rival: [firstMin, firstMax, everyMin, everyMax, window]. flare: [everyMin, everyMax, seconds, heatMult]. critics: seconds into the shift.
  levels: [
    { secs: 60, steps: 3, every: 2.6, short: 1.2, pat: 1.15, jaldi: 0, burn: false, rival: null, critics: [], burst: 0, premium: 0, flare: null, kadak: 0, rare: false, stars: [1100, 2000, 2800] },
    { secs: 70, steps: 3, every: 2.4, short: 1.1, pat: 1.05, jaldi: 0, burn: true, rival: null, critics: [], burst: 0, premium: 0, flare: null, kadak: 0, rare: false, stars: [1400, 2500, 3200] },
    { secs: 75, steps: 4, every: 2.2, short: 1, pat: 1, jaldi: 0.25, burn: true, rival: null, critics: [], burst: 0, premium: 0, flare: null, kadak: 0, rare: true, stars: [1700, 3000, 4100] },
    { secs: 80, steps: 4, every: 2.1, short: 0.95, pat: 0.96, jaldi: 0.2, burn: true, rival: [10, 14, 8, 12, 3], critics: [], burst: 0, premium: 0, flare: null, kadak: 0, rare: true, stars: [2100, 3400, 4500] },
    { secs: 85, steps: 4, every: 2, short: 0.9, pat: 0.92, jaldi: 0.22, burn: true, rival: [12, 16, 9, 13, 3], critics: [14, 44, 70], burst: 0, premium: 0, flare: null, kadak: 0, rare: true, stars: [2700, 5000, 6800] },
    { secs: 90, steps: 4, every: 2.6, short: 1.1, pat: 0.9, jaldi: 0.25, burn: true, rival: [14, 18, 10, 14, 3], critics: [35], burst: 11, premium: 0, flare: null, kadak: 0, rare: true, stars: [3200, 4900, 7000] },
    { secs: 90, steps: 5, every: 1.9, short: 0.85, pat: 0.9, jaldi: 0.25, burn: true, rival: [12, 16, 9, 13, 3], critics: [30, 66], burst: 0, premium: 0.5, flare: null, kadak: 0, rare: true, stars: [4300, 6800, 9500] },
    { secs: 95, steps: 5, every: 1.9, short: 0.85, pat: 0.86, jaldi: 0.28, burn: true, rival: [12, 16, 9, 13, 2.8], critics: [40], burst: 0, premium: 0.35, flare: [9, 14, 4, 2], kadak: 0, rare: true, stars: [4000, 5800, 7600] },
    { secs: 100, steps: 5, every: 1.8, short: 0.8, pat: 0.84, jaldi: 0.28, burn: true, rival: [12, 16, 9, 13, 2.8], critics: [30, 75], burst: 0, premium: 0.35, flare: null, kadak: 0.35, rare: true, stars: [4300, 6400, 8000] },
    { secs: 120, steps: 5, every: 1.7, short: 0.75, pat: 0.8, jaldi: 0.3, burn: true, rival: [10, 14, 8, 11, 2.6], critics: [20, 50, 80, 105], burst: 14, premium: 0.4, flare: [12, 18, 4, 2], kadak: 0.25, rare: true, stars: [5200, 7600, 9600] }
  ],
  // Endless night shift: difficulty steps up every stepSecs and the run ends when `lives` customers are lost.
  endless: {
    stepSecs: 20, lives: 5, criticEvery: 26,
    every: [2.2, -0.1, 1.2], short: [1, -0.04, 0.6], pat: [1, -0.045, 0.4], jaldi: [0.1, 0.04, 0.5], steps: [3, 0.5, 5],
    rivalFrom: 1, rival: [10, 14, 8, 12, 3], premiumFrom: 3, premium: 0.4, flareFrom: 4, flare: [10, 16, 4, 2], kadakFrom: 6, kadak: 0.25, burstFrom: 8, burst: 13,
    titles: [22000, 13000, 6000]
  },
  // Daily challenge: one fixed shift for everyone, seeded by the date, with two of these twists switched on.
  daily: {
    base: { secs: 90, steps: 4, every: 2, short: 0.9, pat: 0.92, jaldi: 0.2, burn: true, rival: [12, 16, 9, 13, 3], critics: [25, 60], burst: 0, premium: 0, flare: null, kadak: 0, rare: true },
    twists: { flare: { flare: [9, 14, 4, 2] }, kadak: { kadak: 0.35 }, burst: { burst: 11, every: 2.5 }, menu: { premium: 0.45, steps: 5 }, jaldi: { jaldi: 0.5 }, critics: { critics: [12, 30, 48, 66, 80] } },
    titles: [11000, 7500, 4500]
  },
  fx: { popMs: 850, exitMs: 320, flyMs: 380, sizzleSeconds: 0.32, sizzleVol: 0.07, quietSeconds: 1.6, ownLineChance: 0.6, streakEvery: 5, lastSeconds: 5, toastSeconds: 2.4 },
  achievements: { haath: 10, koyla: 3, chup: 4, raat: 40, roz: 3 }
};
