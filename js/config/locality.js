// Pata Batao tuning. Distances are km on the real map, times are seconds, canvas sizes are logical px (360 x 600).
window.KV_CONFIG.locality = {
  cities: ['blr', 'mum', 'del', 'hyd', 'maa', 'pnq'],   // campaign order: two levels per city
  view: { top: 72, bottom: 72 },                        // order ticket above the map, dashboard below it
  scooter: { speedKm: 3.0, accel: 9, turn: 14, keyKm: 9, touchLift: 46, arriveKm: 0.12 },
  // Points for one drop: full marks inside bullKm, falling in a straight line to nothing at zeroKm.
  score: { max: 100, bullKm: 0.6, zeroKm: 9, speedBonus: 15, bonusFrom: 60 },
  stampKm: 2,                 // a drop this close earns the locality's stamp
  missKm: 6,                  // farther than this is a miss (three end an endless run)
  areaKm: 0.4,                // every locality is a patch, not a point: this much is forgiven (big ones carry their own)
  cityEase: { blr: 1, mum: 1.15, del: 1.3, hyd: 0.85, maa: 0.9, pnq: 0.9 },   // km are divided by this before scoring, so big cities are not harsher
  reveal: { seconds: 3.4, skipAfter: 0.9, line: 0.55, ride: 1.1 },
  ready: 0.7,                 // order ticket slides in; the clock waits
  warnSeconds: 3,
  tightSeconds: 5,            // levels with a clock shorter than this suggest the dukaan on their card
  blindSeconds: 0.9,          // dropping faster than this without moving gets a remark
  traffic: { slow: 0.3, radiusKm: 1.7, speedKm: 1.1 },
  fog: { radiusKm: 4.2, speedKm: 0.9, clearKm: 1.3 },
  night: { lampKm: 4.5, dim: 0.2 },
  flood: { radiusKm: 2.2, minKm: 0.7, keepKm: 0.9, count: 7, grow: 0.8 },   // patches never sit closer than keepKm to any locality
  change: { at: 0.34 },       // share of the clock after which the customer changes the address
  double: { timeMult: 1.75 },
  hint: { radiusKm: 5.5, seconds: 1.8, offset: 0.55 },
  juice: { shakeMiss: 7, shakeStamp: 3, shakeLate: 5 },
  coins: { perPoint: 0.1, perStar: 10, firstClear: 20, stamp: 5 },

  // Campaign. pool = which five localities of the city; drops beyond five are filled from the other five.
  // time = seconds per drop; stars = share of (drops x 100) needed for 1, 2, 3 stars; one star clears the level.
  levels: [
    { city: 'blr', pool: 'easy', drops: 5, time: 14, stars: [0.45, 0.68, 0.86], mods: {} },
    { city: 'blr', pool: 'hard', drops: 6, time: 10, stars: [0.5, 0.7, 0.87], mods: { traffic: 5 } },
    { city: 'mum', pool: 'easy', drops: 5, time: 10, stars: [0.5, 0.7, 0.87], mods: { nolabels: true } },
    { city: 'mum', pool: 'hard', drops: 6, time: 7, stars: [0.5, 0.7, 0.87], mods: { double: true } },
    { city: 'del', pool: 'easy', drops: 5, time: 8.5, stars: [0.52, 0.72, 0.88], mods: { fog: 5 } },
    { city: 'del', pool: 'hard', drops: 6, time: 7, stars: [0.52, 0.72, 0.88], mods: { metro: true } },
    { city: 'hyd', pool: 'easy', drops: 5, time: 5, stars: [0.55, 0.73, 0.88], mods: { night: true } },
    { city: 'hyd', pool: 'hard', drops: 6, time: 5.6, stars: [0.55, 0.73, 0.88], mods: { change: true } },
    { city: 'maa', pool: 'easy', drops: 5, time: 4.5, stars: [0.58, 0.74, 0.89], mods: { rot: -90 } },
    { city: 'maa', pool: 'hard', drops: 6, time: 2.5, stars: [0.58, 0.74, 0.89], mods: { flood: true } },
    { city: 'pnq', pool: 'easy', drops: 5, time: 3.2, stars: [0.6, 0.75, 0.9], mods: { noroads: true } },
    { city: 'pnq', pool: 'hard', drops: 6, time: 1.8, stars: [0.6, 0.75, 0.9], mods: { double: true, night: true, traffic: 4 } }
  ],
  daily: { drops: 5, time: 9, stars: [0.5, 0.7, 0.87], mods: ['traffic', 'fog', 'nolabels', 'night', 'rot'] },
  endless: { unlockAfter: 2, lives: 3, perCity: 5, time: { start: 11, step: 0.3, min: 5 }, mods: [null, 'traffic', 'fog', 'nolabels', 'night'], tiers: [1500, 900, 400] },
  // Dukaan. Bought once, on for campaign and endless (the daily run is the same kit for everyone).
  upgrades: {
    tips: { cost: 60, mult: 1.5 },        // tips multiplied
    chai: { cost: 70, seconds: 2.5 },     // more clock per drop
    engine: { cost: 90, mult: 1.3 },      // scooter speed
    horn: { cost: 100, slow: 0.65 },      // jams slow you less
    light: { cost: 120, lamp: 1.5, fog: 0.7 },   // bigger headlight, smaller clouds
    gps: { cost: 160 }                    // a rough zone flashes at the start of every drop
  },
  badges: { bull: 0.6, half: 5, hopper: 3, streak: 3, endless: 12, km: 500 },
  persona: { farKm: 2, minFar: 2, spreadKm: 5, leanKm: 1.5 },

  // Versus: everyone on one map, stock scooters, same clock. 1 to 3 rivals, or two people on one phone.
  versus: {
    orders: 7, clock: 11, ready: 0.9, teachMax: 8,
    lastCall: 3.2,                       // the first parcel down cuts the clock to this for everyone else
    points: { close: 50, race: [50, 25, 12] },   // closeness, plus a race share for correct drops (within stampKm) in the order they were made
    gridKm: [0.75, 1.0],                 // starting ring: two riders, more riders
    jams: 2,
    shove: { reachPx: 10, graceKm: 1.6, knockKm: 5, slow: 0.45, seconds: 0.45, cool: 0.9 },
    legKm: 7,                            // each order is at least this far from the last one where the city allows
    reveal: { line: 0.5, look: 1.0, seconds: 2.7, ride: 1.8 },
    view: { ticket: 72, strip: 26, bottom: 72, pads: 148 },
    pad: { gain: 2.1 },                  // two players: map px moved per px of thumb
    // think = seconds from reading the order to setting off; known / lost = how far out they believe a place is; press = delay before DROP
    bots: {
      pintu: { knows: 2, think: [1.4, 2.4], knownKm: [0.5, 1.6], lostKm: [4, 8], aimKm: 1.6, press: 0.4, noticeKm: 1.2, notice: 0.35, gapKm: 1.8, copy: 0.5, patience: 6 },
      sunny: { knows: 6, think: [0.85, 1.25], knownKm: [0.3, 1.2], lostKm: [4, 7], aimKm: 0.5, press: 0.2 },
      madam: { weak: 2, think: [1.05, 1.6], knownKm: [0.2, 1.1], lostKm: [3, 6], aimKm: 0.4, press: 0.2, feint: 0.3, feintSec: [0.5, 0.8] }
    }
  }
};
