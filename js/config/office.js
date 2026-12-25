// Tuning for Office Kalesh. Loaded after js/config.js; overrides and extends KV_CONFIG.office.
Object.assign(window.KV_CONFIG.office, {
  hintSeconds: 20, escapeHeadStart: 1.3, warnSeconds: 4.5, escapeSeconds: 9,
  player: { speed: 138, chaiSpeed: 200, radius: 9, cornerAssist: 14, keySpeed: 1.12 },   // keySpeed: keys have no auto-pathing, so they walk a little faster
  touch: { dragStart: 16, snap: 28 },
  manager: { patrol: 60, chaseStart: 96, chaseEnd: 122, escape: 114, sight: 105, loseSight: 150, alert: 0.5, catchDist: 17, cooldown: 3.5 },
  meetingSeconds: 4.5,
  mash: { meeting: 0.3, talk: 0.4, print: 0.2, minHold: 1.8 },
  combo: { window: 4.5, bonus: 25, max: 5 },
  colleague: { speed: 44, chase: 70, notice: 62, catchDist: 15, talkSeconds: 3.4, rest: 7 },
  events: { firstAt: 13, every: [5, 8], quietEnd: 9 },
  mail: { count: 6, seconds: 10, points: 30 },
  bug: { count: 5, seconds: 11, points: 45, penalty: -50 },
  cake: { seconds: 9, points: 120, distract: 6 },
  print: { seconds: 13, points: 150, auto: 2.6, reach: 22 },
  drill: { seconds: 10, points: 220, cool: 3 },
  gold: { chance: 0.07, points: 300 },
  suit: { sight: 132 }, dark: { sight: 100, radius: 104 }, vp: { patrol: 1.2 },
  // Each meeting after the first adds this much time, penalty and minimum sit-through (up to `cap` steps).
  escalate: { seconds: 0.7, penalty: -50, minHold: 0.35, cap: 4 },
  idle: { seconds: 3.5, grace: 10 },
  chai: { every: 13, boost: 5 },
  score: { task: 100, meeting: -150, escape: 500, quotaBonus: 300 },
  xp: { perScore: 0.05, perStar: 30 },
  quickRetrySeconds: 90,

  // One entry per campaign day. secs: shift length. quota: files for the bonus. stars: score for 1/2/3 stars.
  // layout: 4 rows x 3 blocks. D desk, W wide block joined to the '-' on its right, V tall block joined to the '|' below, '.' open floor.
  // buddy: second the chatty colleague appears. hrAt: fraction of the shift when HR joins. hard: boss speed multiplier.
  days: [
    { secs: 60, quota: 7, stars: [1200, 2600, 3800], layout: ['DDD', 'DDD', 'DDD', 'DDD'], events: ['mail'], hard: 0.92, endHour: 18 },
    { secs: 65, quota: 8, stars: [1500, 2900, 4000], layout: ['DDD', 'DD.', '.DD', 'DDD'], events: ['mail', 'cake'], buddy: 8, hard: 0.96, endHour: 18 },
    { secs: 70, quota: 9, stars: [1700, 2700, 3700], layout: ['W-D', 'DDD', 'DW-', 'DDD'], events: ['mail', 'cake', 'print'], buddy: 10, hrAt: 0.45, hard: 1, endHour: 18 },
    { secs: 75, quota: 10, stars: [1800, 2700, 3500], layout: ['DDD', '.W-', 'W-.', 'DDD'], events: ['mail', 'cake', 'print'], buddy: 10, hrAt: 0.5, suit: true, hard: 1.04, endHour: 18 },
    { secs: 75, quota: 10, stars: [1700, 2900, 3900], layout: ['D.D', '...', '.D.', 'D.D'], events: ['mail', 'cake', 'print'], buddy: 10, hrAt: 0.4, hard: 1.04, endHour: 18 },
    { secs: 80, quota: 11, stars: [2000, 2800, 3600], layout: ['VW-', '|.D', 'D.V', 'W-|'], events: ['mail', 'cake', 'print'], buddy: 8, two: true, home: true, hard: 1.02, endHour: 18 },
    { secs: 80, quota: 11, stars: [2400, 3300, 4300], layout: ['DDD', 'W-D', 'DDD', 'DW-'], events: ['drill', 'mail', 'drill', 'print'], buddy: 10, hrAt: 0.35, hard: 1.08, endHour: 18 },
    { secs: 85, quota: 12, stars: [2200, 3000, 3900], layout: ['DVD', 'D|D', 'DDD', '.D.'], events: ['mail', 'cake', 'print'], buddy: 10, hrAt: 0.5, vp: true, hard: 1.08, endHour: 18 },
    { secs: 85, quota: 12, stars: [2600, 3800, 5000], layout: ['DDD', 'D.D', 'D.D', 'DDD'], events: ['mail', 'cake', 'print'], buddy: 10, hrAt: 0.4, dark: true, hard: 1.06, endHour: 18 },
    { secs: 105, quota: 15, stars: [2000, 2900, 3700], layout: ['W-D', 'D.D', 'DW-', 'DDD'], events: ['bug', 'mail', 'bug', 'cake', 'print'], buddy: 8, hrAt: 0.3, vp: true, hard: 1.06, endHour: 23 }
  ],
  endless: { unlockDay: 3, strikes: 3, ramp: 150, top: 1.3, buddy: 8, hrAt: 25, vpAt: 70, layout: ['DDD', 'D.D', 'DDD', 'DDD'], events: ['mail', 'cake', 'print', 'bug', 'drill'], tiers: [5000, 3200, 1600] },
  daily: { unlockDay: 1, secs: 75, quota: 10, hard: 1.05, hrAt: 0.4, buddy: 9, tiers: [4200, 3200, 2000],
    layouts: [['DDD', 'DDD', 'DDD', 'DDD'], ['DDD', 'DD.', '.DD', 'DDD'], ['W-D', 'DDD', 'DW-', 'DDD'], ['D.D', '...', '.D.', 'D.D'], ['DVD', 'D|D', 'DDD', '.D.']] },
  // Friend challenge: the seed picks one layout, three of the events and one of the mods ('' is none). Perks do not count. step: fixed update step in seconds.
  challenge: { step: 1 / 60, secs: 70, quota: 9, hard: 1, hrAt: 0.4, buddy: 9, mods: ['', 'suit', 'vp'], events: ['mail', 'cake', 'print', 'drill', 'bug'],
    layouts: [['DDD', 'DD.', '.DD', 'DDD'], ['W-D', 'DDD', 'DW-', 'DDD'], ['DDD', '.W-', 'W-.', 'DDD'], ['DVD', 'D|D', 'DDD', '.D.'], ['DDD', 'D.D', 'D.D', 'DDD']] },
  perks: {
    shoes: { cost: 150, speed: 1.08 },
    chai: { cost: 180, every: 0.6, boost: 3 },
    phones: { cost: 220, mul: 0.55 },
    block: { cost: 260, mul: 0.65 },
    macro: { cost: 300, window: 1.5, max: 7 },
    busy: { cost: 340, idle: 6.5, sight: 0.9 },
    cab: { cost: 380, seconds: 3, head: 1 },
    call: { cost: 450, cool: 4.5 }
  },
  ranks: [0, 3, 6, 10, 14, 18, 22, 26, 30],
  badges: { cake: 3, prints: 5, chai: 10, streak: 5, gateLeft: 6, endless: 3000, threeStarDays: 5 }
});
