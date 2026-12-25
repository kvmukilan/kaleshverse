window.KV_CONFIG.flatmate = {
  // ---- the fridge and the belt (canvas is 360 x 600 logical) ----
  cell: { max: 40 },                     // largest a fridge cell is drawn, px; bigger fridges get smaller cells
  grid: { cols: 6, rows: 8, door: 2 },   // main columns, rows (row 0 is the freezer), door columns (shelves of 2 rows each)
  // belt.cell is the largest an item is drawn while waiting; big ones shrink to fit their slot
  layout: { gridY: 72, fridgeH: 306, doorGap: 10, beltY: 396, beltH: 84, noteY: 486, barY: 558 },
  belt: { cap: 3, cell: 28, keep: 2, quick: 0.4, warn: 2.5, ease: 11 },   // cap: items waiting before the oldest is pushed off; keep/quick: with fewer than `keep` items waiting, the next one arrives after `quick` seconds
  drag: { lift: 1.65, tapMs: 330, tapMove: 9, magnet: 1 },          // lift: touch drags hold the piece this many cells above the thumb; magnet: cells searched for a legal spot
  timeSlack: 14,                         // delivery timer = pieces * gap + this
  closeSeconds: 1.2,                     // beat between the last item and the result screen
  peace: { start: 100, max: 100, low: 30, left: 14, leftRepeat: 6, guestLeft: 8, clash: 7, clashMax: 2, melt: 8, clear: 2 },
  score: { cell: 10, adj: 8, adjMax: 6, clear: 120, comboStep: 0.25, comboMax: 2, multi: 1.5, clash: 30, left: 120, scrub: 5, fair: 300, allIn: 150, snug: 40, snack: 50, peacePoint: 3, time: 3,
           adjPar: 8, parFill: 0.7, parCombo: 1.5, parEarly: 0.3 },   // par assumes: 8 neighbour points an item, this share of the food cooked off in shelves, this share of the clock left
  feel: { shake: 7, pop: 0.22, floatLife: 1.1, anger: 2.4, tick: 5 },

  // One entry per month. cells: fridge cells of food each flatmate brings; gap: seconds between arrivals.
  // Twists: mould {first, every, spread, max}, guest (tiffin count), sweets, cut {first, every, len}, cols/rows (smaller fridge),
  // prefill (mess already inside), sneak {first, every}, puzzle {slack} with leftMult (month-end leftovers that must fit).
  levels: [
    // starLeft overrides the global one for that month. parClears overrides the shelf-clear estimate in a month's par; stars overrides the global star shares.
    { cells: 11, gap: 7.0, cols: 6, rows: 7, kinds: 'milk curd shaker beer melon', stars: [0.5, 0.9, 1.02] },
    { cells: 14, gap: 6.2, cols: 6, rows: 6, kinds: 'milk curd shaker beer melon patila eggs achaar onion', stars: [0.5, 0.9, 1.02] },
    { cells: 16, gap: 5.8, cols: 7, rows: 6, kinds: 'milk curd shaker beer melon patila eggs achaar onion kela', mould: { first: 4, every: 5, spread: 6, max: 10 }, stars: [0.5, 0.88, 1.02] },
    { cells: 17, gap: 5.6, cols: 7, rows: 6, guest: 5 },
    { cells: 19, gap: 5.6, cols: 7, rows: 6, sweets: true },
    { cells: 21, gap: 5.4, cols: 7, rows: 6, guest: 4, cut: { first: 10, every: 13, len: 8 } },
    { cells: 22, gap: 5.2, cols: 6, rows: 5, guest: 5 },
    { cells: 20, gap: 5.2, cols: 7, rows: 5, prefill: 7, sneak: { first: 8, every: 11 } },
    { cells: 15, gap: 5.0, cols: 7, rows: 7, noCook: true, puzzle: { slack: 0, shelfSlack: 6 }, leftMult: 2, kinds: 'patila cooker beer kela onion curd shaker milk', parClears: 0, stars: [0.35, 0.6, 0.9], starLeft: [0.08, 0, 0] },
    { cells: 22, gap: 4.8, cols: 7, rows: 5, guest: 4, sweets: true, mould: { first: 8, every: 9, spread: 10, max: 7 }, cut: { first: 18, every: 22, len: 8 }, sneak: { first: 14, every: 17 }, stars: [0.45, 0.72, 0.95] }
  ],
  kinds: 'patila cooker beer kela melon onion curd shaker',   // default set for months that do not name their own
  stars: [0.5, 0.8, 1.0],               // share of the month's par score needed for 1, 2 and 3 stars
  starLeft: [0.15, 0.06, 0],              // most food left out or melted, as a share of the month's items, that still allows 1, 2 and 3 stars
  fund: { perPoints: 18, perStar: 25, endless: 28 },   // flat fund earned: score / perPoints + stars * perStar
  ups: {
    shelf: { cost: 480 },                // one more shelf row in the fridge
    hold: { cost: 220 },                 // a side table that parks one item
    undo: { cost: 260, count: 2 },       // take-backs per month
    chai: { cost: 800, slow: 1.18, snack: 20, atLeast: 0.5 },   // deliveries arrive this much slower; every `snack` seconds the fullest shelf (at least this full) is emptied
    labels: { cost: 400, factor: 0.5 },  // wrong-neighbour kalesh is multiplied by this
    noodles: { cost: 700, below: 25, gain: 30 }   // once a month, peace under `below` gets `gain` back
  },
  // endless: sneak.every drops by sneak.shrink for each item packed, down to sneak.min, and one more thing is stuffed in for every sneak.pack items, so the mess slowly wins
  endless: { unlockAfter: 3, cols: 7, rows: 6, gap: 6.0, gapMin: 4.0, shrink: 0.025, guestEvery: 6, sneak: { first: 45, every: 14, min: 6, shrink: 0.1, pack: 28 }, mouldAfter: 24, mould: { first: 2, every: 9, spread: 10, max: 6 }, titles: [12000, 6500, 3000] },
  daily: { cells: 20, gap: 5.4, cols: 7, rows: 6, twists: [{ mould: { first: 5, every: 8, spread: 9, max: 8 } }, { guest: 4 }, { cut: { first: 12, every: 18, len: 9 } }, { sweets: true }] },
  // friend challenge: everyone gets secs seconds and packs as much of the same long delivery as they can. cells is far more than fits in the time; prefill is mess already inside; aim fills the score bar when there is no friend's score yet; step: fixed update step in seconds. Upgrades do not count.
  challenge: { step: 1 / 60, secs: 75, aim: 5000, cells: 80, gap: 4.4, cols: 7, rows: 7, prefill: 4, twists: [{ mould: { first: 5, every: 7, spread: 9, max: 8 } }, { guest: 17 }, { cut: { first: 10, every: 14, len: 9 } }, { sweets: true }] },
  ach: { neat: 24, scrub: 10, close: 15, endless: 40, days: 3 },
  titles: [2600, 1900, 1100]             // score thresholds for the top three titles in daily
};
