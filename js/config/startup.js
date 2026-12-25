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
  ui: { toastSeconds: 2.6, toastGap: 3.2, floatSeconds: 0.9, shake: 0.28, hintSeconds: 7 }
};
