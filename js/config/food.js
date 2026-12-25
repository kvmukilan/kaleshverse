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
  // Versus: stalls across one queue. Every distance is canvas units and every stall uses its own tawa as 0,0. Campaign upgrades do not count here.
  versus: {
    secs: 75, step: 1 / 60, introSeconds: 6, closeSeconds: 1.8, bowls: ['masala', 'butter', 'onion'], menu: [2, 2], heat: 1,
    queueY: 300, topY: 168, bottomY: 432, tawaR: 78, plateDx: 14, catchX: 34, assist: 15, clash: 30, walk: 6,
    pair: { slots: 3, every: 4.2, gap: 86, bowlY: 121, bowlR: 26 }, many: { slots: 3, every: 3, scale: 0.6, gap: 47, bowlY: 113, bowlR: 21 },
    // bite: seconds a dosa sits on the plate before it is paid for. Until then a rival can knock it off.
    // guard: the first part of that, when it cannot be knocked, so losing a race by a blink is not a steal.
    bite: 1.4, guard: 0.45, patience: 24, firstSpawn: 0.4, whenEmpty: 0.5, vipEvery: 6, vipAt: 3, vipMult: 3,
    pay: { base: 70, perTop: 35, tip: 0.4, rough: 0.6 },
    flick: { slowest: 420, fastest: 680, bot: 540 },
    // swipe: finger travel that throws a landed dosa off your tawa. safe: seconds before another can land.
    splat: { swipe: 38, safe: 4 },
    joshGap: 600,
    // josh: how much faster (behind) or slower (ahead) this rival gets, at a gap of joshGap rupees. react: seconds between looks at the queue (each look acts on the previous one). think: pause before every move. move, drag, rub, spread, swipe: hand speed. wobble, aim: how shaky.
    // greed: pull of the big spender. aware: how much a rival's matching dosa puts them off. snipe: chance to go for a plated dosa. mean: chance to throw a spare dosa at your tawa.
    bots: [
      { react: 0.38, think: 0.5, move: 350, drag: 280, rub: 280, spread: 215, swipe: 340, turns: 2.1, wobble: 6, aim: 17, noise: 2, greed: 0.3, aware: 0, windup: 0.4, snipe: 0, spite: 0, mean: 0.1, hold: 5, hasty: 0.03, margin: 0.7, phone: [12, 17], phoneSeconds: 2.2 },
      { react: 0.38, think: 0.54, move: 370, drag: 295, rub: 295, spread: 230, swipe: 380, turns: 2.2, wobble: 5, aim: 15, noise: 1.2, greed: 2, aware: 0.3, windup: 0.42, snipe: 0.55, spite: 0.15, mean: 0.4, hold: 4, hasty: 0.01, margin: 1, josh: 0.25 },
      { react: 0.28, think: 0.21, move: 530, drag: 400, rub: 400, spread: 340, swipe: 540, turns: 2.3, wobble: 3, aim: 11, noise: 0.5, greed: 1.5, aware: 1, windup: 0.32, snipe: 0.95, spite: 0.25, mean: 0.5, hold: 6, hasty: 0, margin: 1.3, reserve: true }
    ]
  },
  fx: { sizzleSeconds: 0.32, sizzleVol: 0.07, quietSeconds: 1.8, ownLineChance: 0.6, streakEvery: 5, lastSeconds: 5, shake: 7, floatSecs: 1.1, maxBits: 140 },
  achievements: { haath: 10, koyla: 3, chup: 3, raat: 40, roz: 3 }
};
