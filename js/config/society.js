// Society Kalesh tuning. A top-down compound on a 360x600 canvas; all positions are in those logical pixels.
window.KV_CONFIG.society = {
  W: 360, H: 600, top: 50,
  shantiMax: 100,
  loss: { crash: 8, timeout: 12 },
  // stars: Shanti left at month-end for 2 and 3 stars
  stars: [55, 85],
  grab: 34, snap: 22, arrive: 15, step: 6, pad: 8, maxPath: 420,
  stun: 1.1, safe: 2.4, puddleSlow: 0.45, hotBelow: 0.3,
  firstSpawn: 0.8, tutorialHold: true,
  resumeMs: 900000, dailyAfter: 2, endlessAfter: 3,
  yard: { x1: 92, x2: 268, y1: 58, y2: 590 },
  gates: { main: { x: 180, y: 584 }, back: { x: 130, y: 62 } },
  // where helpers wait just inside a gate, in order
  slots: { main: [[180, 560], [152, 562], [208, 562], [166, 538], [194, 538], [138, 540]], back: [[130, 84], [130, 116], [130, 146]] },
  // things paths and helpers cannot go through: [x, y, w, h]
  blocks: {
    A: [10, 66, 74, 96], B: [276, 66, 74, 96], C: [10, 196, 74, 96], D: [276, 196, 74, 96],
    tank: [152, 54, 56, 52], bins: [10, 318, 74, 62], parking: [10, 406, 74, 150], park: [276, 318, 74, 104], club: [276, 448, 74, 104], cabin: [226, 562, 34, 28]
  },
  // where a job can light up: door point the helper must reach, and which block it belongs to
  spots: {
    A: { x: 98, y: 142, at: 'A' }, B: { x: 262, y: 100, at: 'B' }, C: { x: 98, y: 236, at: 'C' }, D: { x: 262, y: 284, at: 'D' },
    tank: { x: 180, y: 120, at: 'tank' }, bins: { x: 98, y: 350, at: 'bins' }, parking: { x: 98, y: 430, at: 'parking' },
    park: { x: 262, y: 372, at: 'park' }, club: { x: 262, y: 520, at: 'club' }
  },
  // speed in px/s, r = body radius, life = how much longer than usual its job waits, pay = base Fund
  helpers: {
    plumber: { speed: 58, r: 9, life: 1, pay: 50, spots: ['A', 'B', 'C', 'D'] },
    electric: { speed: 58, r: 9, life: 1, pay: 50, spots: ['A', 'B', 'C', 'D', 'club'] },
    rider: { speed: 86, r: 9, life: 0.85, pay: 40, spots: ['A', 'B', 'C', 'D'] },
    tanker: { speed: 34, r: 15, life: 1.7, pay: 90, spots: ['tank'] },
    guard: { speed: 54, r: 9, life: 1, pay: 50, spots: ['parking', 'park', 'club'] },
    garbage: { speed: 42, r: 13, life: 1.35, pay: 70, spots: ['bins', 'park'] }
  },
  score: { timeBonus: 40, streakStep: 0.1, streakCap: 10, shanti: 4, clear: 100, izzatBase: 10, izzatPer: 40, izzatStar: 10, neverSecs: 180, chain: 12, tankers: 10 },
  hazards: {
    giveWay: 7,   // gap in px the dog, the rallies and the reversing car keep from a helper that is standing still
    doorGap: 46,  // and how far from a waiting door they stop to rest
    car: { slot: [56, 482], out: 168, speed: 46, r: 13, warn: 1.3, wait: [5, 9], pause: 0.9 },
    dog: { speed: 38, r: 7, rest: [1, 3.5] },
    kids: { speed: 72, r: 8, loop: [[112, 196], [248, 196], [248, 440], [112, 440]] },
    colonel: { speed: 24, r: 8, route: [[180, 150], [128, 220], [128, 400], [180, 500], [232, 400], [232, 220]] },
    crowd: { speed: 16, r: 15, rest: [1, 2.5] }
  },
  puddles: [[176, 226, 30, 16], [226, 180, 24, 14], [122, 470, 26, 14], [200, 420, 28, 15], [140, 160, 22, 12]],
  // narrow enough that a tanker and a cyclist can pass each other on both sides
  shamiana: [152, 266, 56, 76],
  scaffolds: [[84, 66, 30, 54], [246, 214, 30, 56], [84, 258, 26, 34], [250, 448, 26, 46]],
  bumps: [[112, 318], [248, 318]],
  // power cut: how dark it is, how far each light reaches, and how often and how long footprints show
  torch: { night: 0.93, helper: 58, spot: 26, gate: 34, colonel: 30, kids: 26, dog: 20, crowd: 34, car: 30, beam: 46, stepGap: 13, stepLife: 2 },
  // Campaign. jobs = how many helpers come this month; every = seconds between arrivals [start, end]; life = seconds a job waits; max = jobs open at once.
  levels: [
    { jobs: 8, every: [6.5, 5.5], life: 28, max: 2, types: ['plumber', 'electric', 'rider'], car: true },
    { jobs: 10, every: [6, 5], life: 26, max: 3, types: ['plumber', 'electric', 'rider', 'tanker'], car: true, dog: true, feature: 'tanker' },
    { jobs: 12, every: [5.4, 4.4], life: 23, max: 3, types: ['plumber', 'electric', 'rider', 'tanker', 'guard'], car: true, dog: true, kids: 1, feature: 'guard' },
    { jobs: 13, every: [5.2, 4.2], life: 22, max: 4, types: ['plumber', 'electric', 'rider', 'tanker', 'guard'], car: true, dog: true, kids: 1, puddles: true },
    { jobs: 14, every: [5, 4], life: 22, max: 4, types: ['plumber', 'electric', 'rider', 'tanker', 'guard', 'garbage'], car: true, dog: true, kids: 1, shamiana: true, feature: 'garbage' },
    { jobs: 15, every: [4.6, 3.8], life: 21, max: 4, types: ['plumber', 'electric', 'rider', 'tanker', 'guard', 'garbage'], car: true, dog: true, kids: 2, colonel: true },
    { jobs: 17, every: [4.4, 3.6], life: 20, max: 4, types: ['plumber', 'electric', 'rider', 'tanker', 'guard', 'garbage'], car: true, dog: true, kids: 2, colonel: true, scaffolds: true },
    { jobs: 17, every: [4.4, 3.6], life: 20, max: 4, types: ['plumber', 'electric', 'rider', 'tanker', 'guard', 'garbage'], car: true, dog: true, kids: 2, colonel: true, dark: true },
    { jobs: 18, every: [4.2, 3.4], life: 20, max: 5, types: ['plumber', 'electric', 'rider', 'tanker', 'guard', 'garbage'], car: true, dog: true, kids: 1, colonel: true, crowd: 2 },
    { jobs: 18, every: [5, 4.1], life: 24, max: 4, types: ['plumber', 'electric', 'rider', 'tanker', 'guard', 'garbage'], car: true, dog: true, kids: 1, colonel: true, crowd: 1, puddles: true, shamiana: true, scaffolds: true, darkAt: 0.6 }
  ],
  daily: { jobs: 14, every: [4.8, 3.8], life: 21, max: 4, types: ['plumber', 'electric', 'rider', 'tanker', 'guard', 'garbage'], car: true, dog: true, kids: 1, colonel: true },
  // friend challenge: a fixed guest list from the seed, plus one of the extras. Upgrades do not count. apart: how many jobs in a row are all of different kinds; step: fixed update step in seconds.
  challenge: { step: 1 / 60, jobs: 14, every: [4.8, 3.8], life: 22, max: 4, apart: 3, types: ['plumber', 'electric', 'rider', 'tanker', 'guard', 'garbage'], car: true, dog: true, kids: 1, extras: [{ colonel: true }, { puddles: true }, { shamiana: true }] },
  // endless: `ramp` seconds to reach the fastest arrivals; trouble joins as the term drags on
  endless: { ramp: 150, every: [5, 2.6], life: 21, lifeMin: 15, max: 5, types: ['plumber', 'electric', 'rider', 'tanker', 'guard', 'garbage'], car: true, dog: true, kidsAt: [15, 70], colonelAt: 40, crowdAt: 100 },
  upgrades: {
    chai: { cost: 80, mult: 1.22 }, biscuit: { cost: 80, mult: 2.2 }, bump: { cost: 120, mult: 0.6 }, joshi: { cost: 120, mult: 1.25 },
    gate2: { cost: 160 }, skin: { cost: 160, mult: 0.6 }
  }
};
