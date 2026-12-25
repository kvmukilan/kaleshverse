// Dosa Stall Kalesh tuning. Distances are canvas units (the stall is 360 x 600), times are seconds. Copy and jokes live in js/games/food.js.
window.KV_CONFIG.food = {
  slots: 3,
  tawa: { one: { r: 104, y: 284 }, two: { r: 80, y: 288, dx: 86 } },
  // brush: ladle width as a share of the tawa. ladle: batter in one ladle, 1 = exactly one perfect spiral. setAt: coverage that holds when the finger lifts. lumpAt: layers of batter that count as a lump.
  spread: { brush: 0.29, dosa: 0.9, ladle: 2.4, setAt: 0.6, fullAt: 0.955, lumpAt: 3.1, cookWhileSpreading: 0.3, goodAt: 0.82 },
  // Bits dropped by one handful, how wide they scatter, and stroke length for the ones you rub or shake on.
  fill: { masala: { n: 1, scatter: 0 }, onion: { n: 8, scatter: 34 }, cheese: { n: 10, scatter: 32 }, butter: { stroke: 105 }, podi: { stroke: 135 }, enough: 0.5, stray: 0.35 },
  // Seconds after the batter sets.
  crisp: { goldAt: 2.1, burnAt: 6.2, charAt: 9, folded: 0.45 },
  fold: { need: 0.75, keep: 0.42, time: 0.16 },
  flick: { min: 230, slowest: 620, fastest: 1500, drag: 0.35, catchX: 47, assist: 16, keySpeed: 950, plateY: 140, reach: 178 },
  spawn: { first: 0.3, whenEmpty: 0.6 },
  patience: { base: 15, perTop: 2, impatientMult: 0.62, wrong: 0.2, lowAt: 0.3 },
  pay: { base: 70, perTop: 35, premiumMult: 1.35, tipMax: 0.5, streakBonus: 5, streakCap: 10, goldBonus: 15, pale: 0.5, burnt: 0.25, perMistake: 0.35, minMatch: 0.25, roughFloor: 0.6, pappuHit: 40 },
  critic: { mult: 3, flashEvery: 4.5, flashSecs: 1.1 },
  rare: { mult: 4, chance: 0.04 },
  // Pappu ropes a customer. yank: finger travel that snaps the rope.
  rival: { minQueue: 2, retry: 1.5, dist: 84, yank: 85 },
  smoke: { puffs: 6, r: 44, life: 6.5, wipe: 95 },
  closing: { maxSeconds: 14, endPause: 0.8 },
  // Day 1: how many customers come one at a time with a ghost hand, and how long before the hand returns for someone who is stuck.
  teach: { orders: 4, idle: 3.5 },
  keys: { speed: 560, spiral: 1.2, shake: 260 },
  upgrades: {
    order: ['chai', 'tawa', 'board', 'mota', 'bhopu', 'chhotu'],
    price: { chai: 150, tawa: 260, board: 380, mota: 500, bhopu: 620, chhotu: 800 },
    chaiPatience: 1.25, ladleBrush: 1.35, boardAssist: 46, boardCatch: 6, motaWindow: 1.5, bhopuYank: 2, bhopuSmoke: 2.5
  },
  // Bachat (savings) earned per level: a cut of the galla plus a bonus for every star earned for the first time.
  meta: { save: 0.06, starBonus: 30, endlessAfter: 3 },
  // One entry per day. top: most toppings on one dosa. heat: how fast the tawa cooks. pull: [firstMin, firstMax, everyMin, everyMax, seconds to lose the customer]. smoke: [everyMin, everyMax]. flare: [everyMin, everyMax, seconds, heat]. critics: seconds into the shift. sway: how far the crowd shuffles. wind: sideways push. fresh: bowls that are new today.
  levels: [
    { secs: 55, tawas: 1, bowls: ['masala', 'butter'], top: 1, heat: 1, every: 3.2, pat: 1.5, jaldi: 0, burn: false, fresh: [], stars: [700, 1500, 2300] },
    { secs: 65, tawas: 1, bowls: ['masala', 'butter', 'onion'], top: 2, heat: 1, every: 3.4, pat: 1.25, jaldi: 0, burn: true, fresh: ['onion'], stars: [800, 1700, 2600] },
    { secs: 75, tawas: 2, bowls: ['masala', 'butter', 'onion'], top: 2, heat: 1, every: 2.8, pat: 1.1, jaldi: 0.2, burn: true, rare: true, fresh: [], stars: [1100, 2200, 3200] },
    { secs: 80, tawas: 1, bowls: ['masala', 'butter', 'onion'], top: 2, heat: 1.08, every: 3, pat: 1.05, jaldi: 0.15, burn: true, rare: true, pull: [7, 9, 10, 13, 4.5], fresh: [], stars: [1200, 2400, 3500] },
    { secs: 80, tawas: 1, bowls: ['masala', 'butter', 'onion'], top: 2, heat: 1.1, every: 3, pat: 1, jaldi: 0.2, burn: true, rare: true, critics: [6, 26, 48, 66], fresh: [], stars: [1600, 3200, 4600] },
    { secs: 85, tawas: 2, bowls: ['masala', 'butter', 'onion'], top: 2, heat: 1.1, every: 6, pat: 1, jaldi: 0.2, burn: true, rare: true, burst: 11, sway: 20, critics: [40], fresh: [], stars: [1700, 3100, 4500] },
    { secs: 90, tawas: 1, bowls: ['masala', 'butter', 'onion', 'cheese', 'podi'], top: 3, heat: 1.1, every: 3, pat: 0.98, jaldi: 0.2, burn: true, rare: true, premium: 0.55, pull: [18, 24, 16, 20, 4.2], fresh: ['cheese', 'podi'], stars: [2000, 3600, 5200] },
    { secs: 90, tawas: 2, bowls: ['masala', 'butter', 'onion', 'cheese', 'podi'], top: 3, heat: 1.15, every: 2.8, pat: 0.95, jaldi: 0.25, burn: true, rare: true, premium: 0.35, flare: [7, 11, 6, 2.6], critics: [45], fresh: [], stars: [2900, 3900, 5200] },
    { secs: 95, tawas: 1, bowls: ['masala', 'butter', 'onion', 'cheese', 'podi'], top: 3, heat: 1.2, every: 2.8, pat: 0.92, jaldi: 0.25, burn: true, rare: true, premium: 0.35, smoke: [9, 13], pull: [20, 26, 18, 24, 4], fresh: [], stars: [2700, 3700, 5000] },
    { secs: 110, tawas: 2, bowls: ['masala', 'butter', 'onion', 'cheese', 'podi'], top: 3, heat: 1.2, every: 2.6, pat: 0.9, jaldi: 0.3, burn: true, rare: true, premium: 0.4, wind: 330, critics: [20, 50, 80], pull: [24, 30, 24, 30, 4], flare: [26, 34, 5, 2.4], burst: 28, fresh: [], stars: [4500, 5700, 7200] }
  ],
  // Endless night shift: difficulty steps up every stepSecs and the run ends when `lives` customers are lost.
  endless: {
    stepSecs: 20, lives: 5, criticEvery: 26, bowls: ['masala', 'butter', 'onion', 'cheese', 'podi'], tawas: 2,
    every: [3.2, -0.15, 1.6], pat: [1.15, -0.05, 0.5], jaldi: [0.1, 0.04, 0.5], top: [1, 0.5, 3], heat: [1, 0.04, 1.6],
    pullFrom: 1, pull: [8, 12, 12, 16, 4.2], premiumFrom: 2, premium: 0.4, flareFrom: 3, flare: [12, 18, 5, 2.4], smokeFrom: 5, smoke: [14, 20], windFrom: 7, wind: 260, burstFrom: 6, burst: 17,
    titles: [9000, 5000, 2200]
  },
  // Daily challenge: one fixed shift for everyone, seeded by the date, with two of these twists switched on.
  daily: {
    base: { secs: 90, tawas: 2, bowls: ['masala', 'butter', 'onion'], top: 2, heat: 1.1, every: 2.8, pat: 1, jaldi: 0.2, burn: true, rare: true, critics: [25, 60], pull: [14, 18, 16, 22, 4.3], fresh: [] },
    twists: { flare: { flare: [9, 14, 5, 2.4] }, smoke: { smoke: [10, 15] }, burst: { burst: 12, every: 5, sway: 18 }, menu: { premium: 0.5, top: 3, bowls: ['masala', 'butter', 'onion', 'cheese', 'podi'] }, wind: { wind: 280 }, jaldi: { jaldi: 0.5 }, critics: { critics: [10, 28, 46, 64, 80] } },
    titles: [4200, 2800, 1500]
  },
  fx: { sizzleSeconds: 0.32, sizzleVol: 0.07, quietSeconds: 1.8, ownLineChance: 0.6, streakEvery: 5, lastSeconds: 5, shake: 7, floatSecs: 1.1, maxBits: 140 },
  achievements: { haath: 10, koyla: 3, chup: 3, raat: 40, roz: 3 }
};
