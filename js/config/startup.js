// Startup Kalesh tuning: a side-scrolling jump runner. Distances are in logical pixels (canvas is view.w x view.h), heights are
// measured up from the road, times in seconds. Track pieces are sized in seconds-at-base-speed so a level stays fair at any speed.
window.KV_CONFIG.startup = {
  view: { w: 360, h: 600, groundY: 400, playerX: 104, dashY: 496 },
  phys: {
    gravity: 1900, jump: 520, holdGravity: 0.45, holdMax: 0.3,   // hold the button while rising for a higher jump
    coyote: 0.09, buffer: 0.13,                                    // late and early presses still count
    bounce: 430,                                                   // off a squashed bug or the rival
    slideMin: 0.42, slideMax: 1.0, fastFall: 2.6,
    standH: 42, slideH: 18, halfW: 9, ledge: 14, fellAt: -90, pickup: 25,
    puddleSlow: 0.5, puddleJump: 0.72, iceFast: 1.35, iceSlip: 0.26
  },
  start: { runway: 12, users: 100, hype: 20, equity: 100 },
  // The gap between you and the crumbling edge is your runway. It is stored in seconds and shown in months.
  runway: { secPerMonth: 2.5, max: 28, warn: 4, px: 94, curve: 7 },   // px / curve: how far behind you the edge is drawn (it saturates, so the edge is always on screen)
  hype: { max: 100, decay: 0.6, tailwind: 0.3, userBoost: 1, coin: 0.28, stomp: 5, chai: 10, fund: 12, hit: -8, fall: -10 },   // tailwind: extra speed at full hype
  user: { users: 12 },
  pay: { runway: 0.9, rupees: 500 },
  hit: { stumble: 0.4, slow: 0.6, invuln: 1.2, usersLose: 0.05, runway: 1.4 },
  fall: { runway: 3, usersLose: 0.08, invuln: 1.5, stop: 0.3 },
  bug: { coins: 1.25, speed: 16, hop: 38 },
  banner: { y: 24, h: 118 },
  balloon: { burn: 0.07, lo: 28, hi: 104, r: 13 },
  file: { runway: 0.6, from: 340, lead: 1.3, boxBy: 0.55, paperY: 26, paperDrift: 24 },
  // Funding: a jump held for holdFor seconds grabs the rope (a tap or running under does not): runway now; pay in equity and a backpack that lowers every jump for the rest of the level.
  fund: { runway: 9, equity: [20, 15, 12], backpack: 0.06, maxPacks: 3, highY: 150, highSeconds: 2.6, ropeY: [92, 158], reach: 12, holdFor: 0.2, lift: 0.42, names: ['Angel uncle', 'Seed round', 'Series A', 'Bridge round'] },
  chai: { seconds: 2.4, speed: 1.45, magnet: 90, ledge: 60 },
  rival: { ahead: 160, aheadSeconds: 5.5, drift: 75, steal: 0.05, away: 5, bonusCoins: 5 },
  bailout: { times: 1, runway: 5, hype: -8 },     // Papa's one-time rescue when the runway is gone
  valuation: { perUser: 10000, hypeDiv: 50, shutdownPerUser: 20 },
  tiers: [200000000, 50000000, 8000000],          // Unicorn, Funded, Bootstrapped; below that, service company (endless only)
  // ---- campaign. stars = share worth needed for 1 / 2 / 3 stars (0 = just reach the door). seconds = track length at base speed, speed px/s, burn = runway seconds lost per second, pay = payment coins laid
  // per second of road, market = users up for grabs on the whole road (shared over its blue coins), oops = how much runway a hit or fall costs (1 = hit.runway / fall.runway), rest = how much breathing road between obstacles (1 = plenty), feats = how often each track piece turns up, helis / chai = where along the track they appear (0..1).
  months: [
    { seconds: 40, speed: 165, burn: 1.0, market: 1040, oops: 0.6, rest: 1.15, pay: 2, stars: [0, 1.3e7, 1.75e7], feats: { gap: 3, banner: 1.5, steps: 1 }, helis: [0.74], chai: [0.5] },
    { seconds: 46, speed: 170, burn: 1.25, market: 1760, oops: 0.7, rest: 1.1, pay: 1.5, stars: [0, 1.6e7, 2.2e7], feats: { gap: 2, banner: 1, steps: 1, desk: 3 }, helis: [0.5], chai: [0.3] },
    { seconds: 50, speed: 175, burn: 1.5, market: 1130, oops: 1, rest: 1.05, pay: 1.5, stars: [0, 2.3e7, 3.2e7], feats: { gap: 2, banner: 1, steps: 1, desk: 1, bug: 3.5 }, helis: [0.35, 0.75], chai: [0.55] },
    { seconds: 54, speed: 180, burn: 1.32, market: 2200, oops: 1.1, rest: 1, pay: 1.4, stars: [0, 3e7, 3.9e7], feats: { gap: 1, banner: 1, bug: 1.5, car: 3.5 }, helis: [0.5], chai: [0.25, 0.8] },
    { seconds: 56, speed: 182, burn: 1.28, market: 2230, oops: 1.3, rest: 1, pay: 1.1, stars: [0, 4.1e7, 4.9e7], feats: { gap: 2, banner: 1, bug: 1.5, ice: 3.5, steps: 0.6 }, helis: [0.62], chai: [0.35] },
    { seconds: 58, speed: 186, burn: 1.1, market: 2670, oops: 1.4, rest: 0.95, creep: 0.007, pay: 1.3, stars: [0, 5e7, 6.2e7], feats: { gap: 2, banner: 1, bug: 1.5, balloon: 3.5, car: 0.7 }, helis: [0.4, 0.8], chai: [0.6] },
    { seconds: 60, speed: 190, burn: 1.41, market: 3000, oops: 1.7, rest: 0.92, pay: 1.3, rain: true, stars: [0, 5.7e7, 7e7], feats: { gap: 2, banner: 1, bug: 1.5, puddle: 3.5, car: 1, balloon: 0.5 }, helis: [0.33, 0.7], chai: [0.5] },
    { seconds: 62, speed: 194, burn: 1.78, market: 4400, oops: 2.2, rest: 0.9, pay: 1.9, rival: true, stars: [0, 7e7, 8.4e7], feats: { gap: 2, banner: 1, bug: 1.5, desk: 1, puddle: 0.7, steps: 1 }, helis: [0.4, 0.78], chai: [0.6] },
    { seconds: 64, speed: 198, burn: 1.65, market: 3830, oops: 2.5, rest: 0.9, pay: 1.6, hop: true, stars: [0, 8.4e7, 9.8e7], feats: { gap: 2, banner: 1, bug: 2.5, file: 3.5, balloon: 0.7 }, helis: [0.36, 0.72], chai: [0.5] },
    { seconds: 96, speed: 204, burn: 1.2, market: 6500, oops: 1.6, rest: 0.9, creep: 0.001, pay: 1.45, rain: true, rival: true, hop: true, stars: [0, 1.05e8, 1.32e8], feats: { gap: 2, banner: 1, bug: 1.6, desk: 1, car: 1.2, ice: 1, balloon: 1, puddle: 1, file: 1.2, steps: 0.6 }, helis: [0.2, 0.45, 0.7, 0.9], chai: [0.3, 0.62, 0.85] }
  ],
  daily: { stars: 0.8 },   // a daily road is new every day, so its star targets are this share of the month's
  // Endless: unlocked after unlockAt months. No door; burn and speed keep rising until the edge catches you.
  endless: { unlockAt: 3, growth: 0.009, speedUp: 0.0022, speedMax: 1.45, heliEvery: 24, chaiEvery: 17, badge: 90,
    track: { seconds: 150, speed: 180, burn: 1.0, pay: 1.3, coin: 14, rival: true, hop: true, feats: { gap: 2, banner: 1, bug: 1.6, desk: 1, car: 1.2, ice: 1, balloon: 1, puddle: 1, file: 1.2, steps: 0.6 } } },
  // Jugaad (the currency): per finished round, per star, per star never earned before, first daily of the day, per endlessEvery seconds survived.
  jugaad: { play: 4, star: 6, newStar: 6, daily: 15, endlessEvery: 10 },
  upgrades: {
    spring: { cost: [70] },                                   // one extra jump in mid-air
    magnet: { cost: [30, 70, 120], radius: [46, 64, 84] },    // coins fly to you from this far
    tiffin: { cost: [40, 90] },                               // hits absorbed per level
    fd: { cost: [25, 60, 110], runway: 2.5 },                 // extra runway seconds at the start
    pg: { cost: [35, 80, 140], burnCut: 0.06 },
    chai: { cost: [30, 70], seconds: 0.9 },
    lawyer: { cost: [50, 100], cut: 0.2 },                    // investors take this much less equity, and the backpack is lighter
    papa: { cost: [90] }
  },
  // ---- versus: rival founders on one road. Money is in rupees; shares are fractions of what the victim is carrying. Campaign upgrades do not count here.
  versus: {
    step: 1 / 120, zoom: 0.85, groundAt: 380, lead: 208,         // zoom: how far the camera pulls back; lead: where the front runner is drawn, in road pixels from the left
    track: { seconds: 74, speed: 160, rest: 1.25, pay: 1.2, ropes: [0.2, 0.46, 0.72], chai: [0.33, 0.62] }, rampUp: 0.12,
    // one of these roads per match, picked by the seed. month = whose scenery it borrows
    venues: [
      { month: 2, feats: { gap: 2, banner: 1.4, bug: 2 } },
      { month: 1, feats: { gap: 1.4, banner: 1.4, bug: 1, desk: 1.2 } },
      { month: 6, rain: true, feats: { gap: 1.6, banner: 1.3, bug: 1, puddle: 1.8 } },
      { month: 5, feats: { gap: 1.8, banner: 1.4, bug: 1.6, puddle: 0.7, steps: 0.6 } }
    ],
    market: 2800000, gold: 2.5,                                  // all the money lying on one road; a gold coin is worth this many blue ones
    start: 100000, startGap: 34,
    draft: { near: 20, far: 190, settle: 44, speed: 0.08, charge: 2 },     // run behind someone: a little faster until `settle` pixels behind, and glowing after `charge` seconds
    leap: { speed: 1.5 },                                       // a glowing jump travels this much faster, so it can land on the one ahead
    stomp: { share: 0.16, min: 30000, pocket: 0.5, half: 17, headLo: 18, stumble: 0.65, slow: 0.42, invuln: 2, bounce: 430, carry: 1.3 },
    tackle: { share: 0.09, min: 15000, pocket: 0.35, reach: 20, seconds: 0.36, lunge: 1.4, wait: 1.1 },
    hurt: { share: 0.04, min: 8000 },
    lost: { share: 0.12, min: 30000 },                           // fell in a hole, or the crumbling edge got you
    spill: { coins: 6, life: 4, vx: [20, 210], vy: [160, 330], wait: 0.3 },
    bag: { seconds: 11, perSecond: 14000, tick: 0.5, jump: 0.93, speed: 0.97, y: [66, 150], reach: 13 },
    edge: { span: [150, 98], min: 0.75, max: 1.12 },            // the road crumbles this far behind the leader; min / max: its own speed against theirs
    hang: { y: 172, wait: 0.45, max: 2.6, swing: 2.3, drop: 460, safe: 0.9 },   // Papa's cable: swing over the pack, tap to drop
    chai: { seconds: 1.1, speed: 1.32, magnet: 70 },
    apart: 28, push: 22,                                         // runners shoulder each other this far apart, this fast
    door: [200000, 80000, 0, 0], lastCall: 3.5,
    // react: seconds before answering a rival's move. aim: pixels of error on a leap. miss / jit: obstacles forgotten and mistimed. leap / dodge / tackle / rope: how often they try.
    bots: [
      { react: [0.4, 0.6], aim: 30, miss: 0.14, jit: 0.3, leap: 0.22, dodge: 0.06, tackle: 0.08, rope: 0.3, tell: 0.45, selfie: [6, 0.9, 0.5] },
      { react: [0.3, 0.46], aim: 24, miss: 0.09, jit: 0.24, leap: 0.45, dodge: 0.22, tackle: 0.2, rope: 0.45, tell: 0.42, copy: 0.5 },
      { react: [0.2, 0.3], aim: 9, miss: 0.025, jit: 0.15, leap: 0.9, dodge: 0.55, tackle: 0.7, rope: 0.9, tell: 0.28, shark: true }
    ]
  },
  ui: { toastSeconds: 2.6, toastGap: 3.2, floatSeconds: 0.9, shake: 0.28, hintSeconds: 7 }
};
