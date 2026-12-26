// All tuning lives here. Copy and jokes live in each game file.
window.KV_CONFIG = {
  site: {
    name: 'KaleshVerse',
    shareUrl: 'https://kvmukilan.github.io/kaleshverse/',   // public URL, appended to shared results
    order: ['office', 'auto', 'shaadi', 'locality', 'gully', 'train', 'excuse', 'society', 'startup', 'backbench', 'returns', 'food', 'flatmate'],
    online: { url: '' },     // address of the room server in /server; live play stays hidden while this is empty
    readPace: 1.8,           // reading time in the thinking games: every reading clock, round and gap is stretched by this (1 = original speed)
    // Thinking games, shown first on the hub. They load after the page, from js/kal/<name>.js and css/kal.css.
    kal: ['hatke', 'excuse', 'flatmate', 'society', 'returns', 'shaadi', 'startup', 'locality'],
    nextUp: [],
    short: { locality: 'Pata Batao' },   // optional shorter names for the small hub tiles
    sponsors: {}             // e.g. { office: 'Your Brand' } shows "This shift is sponsored by Your Brand"
  },
  office: {
    shiftSeconds: 75, startHour: 9, endHour: 18, quota: 8, escapeSeconds: 9,
    player: { speed: 138, chaiSpeed: 200, radius: 9 },
    manager: { patrol: 64, chase: 106, escape: 126, sight: 120, catchDist: 17, cooldown: 3.5 },
    hrJoinsAtHour: 13,
    meetingSeconds: 3.2,
    chai: { every: 13, boost: 5 },
    score: { task: 100, meeting: -60, escape: 500, quotaBonus: 300 }
  },
  auto: {
    lives: 3, lanes: [100, 180, 260],
    speed: { start: 200, max: 440, accel: 4.5, hitSlowdown: 0.7 },
    spawn: { gapStart: 270, gapMin: 165, doubleChance: 0.45 },
    passengerWait: [2.5, 5], negotiateSeconds: 5,
    pxPerMeter: 3, rideMeters: [400, 900], fare: { base: 30, perMeter: 0.15 },
    offers: [
      { label: 'Meter se', mult: 1, add: 0, chance: 1 },
      { label: 'Meter + \u20b920', mult: 1, add: 20, chance: 0.75 },
      { label: 'One and a half', mult: 1.5, add: 0, chance: 0.45 },
      { label: 'Double. Night charge.', mult: 2, add: 0, chance: 0.2 }
    ],
    hitFarePenalty: 0.25, invuln: 1.4
  },
  shaadi: {
    budget: 500000, izzat: 100, crises: 14, maxActive: 3,
    spawnEvery: { start: 4.0, min: 2.2 }, timer: { start: 11, min: 6.5 },
    expirePenalty: 18,
    score: { izzat: 10, budgetPer1000: 1 }
  }
};
