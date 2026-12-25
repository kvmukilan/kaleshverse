window.KV_CONFIG.flatmate = {
  // ---- the fridge and the belt (canvas is 360 x 600 logical) ----
  cell: 34,                              // fridge cell, px
  grid: { cols: 6, rows: 8, door: 2 },   // main columns, rows (row 0 is the freezer), door columns (shelves of 2 rows each)
  // belt.cell is the largest an item is drawn while waiting; big ones shrink to fit their slot
  layout: { gridY: 72, doorGap: 10, beltY: 396, beltH: 84, noteY: 486, barY: 558 },
  belt: { cap: 3, cell: 28, keep: 2, quick: 0.4, warn: 2.5, ease: 11 },   // cap: items waiting before the oldest is pushed off; keep/quick: with fewer than `keep` items waiting, the next one arrives after `quick` seconds
  drag: { lift: 56, tapMs: 330, tapMove: 9, magnet: 1 },          // lift: touch drags hold the piece this far above the thumb; magnet: cells searched for a legal spot
  timeSlack: 14,                         // delivery timer = pieces * gap + this
  closeSeconds: 1.2,                     // beat between the last item and the result screen
  peace: { start: 100, max: 100, low: 30, left: 14, leftRepeat: 6, guestLeft: 8, clash: 7, clashMax: 2, melt: 8, clear: 2 },
  score: { cell: 10, adj: 8, adjMax: 6, clear: 120, comboStep: 0.5, multi: 1.5, clash: 30, left: 80, scrub: 5, fair: 300, allIn: 150, peacePoint: 3, time: 3,
           adjPar: 8, parFill: 0.7, parCombo: 1.5, parEarly: 0.3 },   // par assumes: 8 neighbour points an item, this share of the food cooked off in shelves, this share of the clock left
  feel: { shake: 7, pop: 0.22, floatLife: 1.1, anger: 2.4, tick: 5 },

  // One entry per month. cells: fridge cells of food each flatmate brings; gap: seconds between arrivals.
  // Twists: mould {first, every, spread, max}, guest (tiffin count), sweets, cut {first, every, len}, cols/rows (smaller fridge),
  // prefill (mess already inside), sneak {first, every}, puzzle {slack} with leftMult (month-end leftovers that must fit).
  levels: [
    // parClears overrides the shelf-clear estimate in a month's par; stars overrides the global star shares.
    { cells: 10, gap: 7.5, kinds: 'milk curd shaker beer melon' },
    { cells: 13, gap: 6.0, kinds: 'milk curd shaker beer melon patila eggs achaar onion' },
    { cells: 14, gap: 5.0, mould: { first: 4, every: 6, spread: 6, max: 10 } },
    { cells: 14, gap: 4.4, guest: 5 },
    { cells: 18, gap: 4.2, sweets: true },
    { cells: 16, gap: 3.8, cut: { first: 10, every: 14, len: 8 } },
    { cells: 14, gap: 3.4, cols: 5, rows: 7 },
    { cells: 16, gap: 3.0, prefill: 7, sneak: { first: 8, every: 11 } },
    { cells: 7, gap: 2.8, puzzle: { slack: 2 }, leftMult: 2, kinds: 'milk eggs achaar onion shaker dabba beer', parClears: 4 },
    { cells: 22, gap: 2.2, guest: 3, sweets: true, mould: { first: 8, every: 9, spread: 10, max: 7 }, cut: { first: 18, every: 22, len: 8 }, sneak: { first: 14, every: 17 } }
  ],
  kinds: 'milk curd shaker beer melon patila eggs achaar onion',   // default set for months that do not name their own
  stars: [0.45, 0.65, 0.82],             // share of the month's par score needed for 1, 2 and 3 stars
  fund: { perPoints: 18, perStar: 25, endless: 28 },   // flat fund earned: score / perPoints + stars * perStar
  ups: {
    shelf: { cost: 140 },                // one more shelf row in the fridge
    hold: { cost: 220 },                 // a side table that parks one item
    undo: { cost: 300, count: 2 },       // take-backs per month
    chai: { cost: 380, slow: 1.18 },     // deliveries arrive this much slower
    labels: { cost: 480, factor: 0.5 },  // wrong-neighbour kalesh is multiplied by this
    noodles: { cost: 650, below: 25, gain: 30 }   // once a month, peace under `below` gets `gain` back
  },
  endless: { unlockAfter: 3, cells: 0, gap: 6.2, gapMin: 3.2, shrink: 0.045, guestEvery: 9, mouldAfter: 24, mould: { first: 2, every: 9, spread: 10, max: 6 }, titles: [5200, 3200, 1600] },
  daily: { cells: 15, gap: 5.4, parClears: 2, twists: [{ mould: { first: 5, every: 8, spread: 9, max: 8 } }, { guest: 4 }, { cut: { first: 12, every: 18, len: 9 } }, { sweets: true }] },
  ach: { neat: 24, scrub: 10, close: 15, endless: 40, days: 3 },
  titles: [2600, 1900, 1100]             // score thresholds for the top three titles in daily
};
