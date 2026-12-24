window.KV_CONFIG.locality = {
  cities: ['blr', 'mum', 'del', 'hyd', 'maa', 'pnq'],   // picker order; the first is the first-visit default. Append only: the index is part of friend codes
  // round order: 'quad' is a four-option question, 'duo' is a quick this-or-that
  rounds: ['quad', 'quad', 'duo', 'quad', 'quad', 'duo', 'quad', 'quad', 'duo', 'quad'],
  seconds: { quad: 11, duo: 6 },   // answer time; running out picks an answer for you
  warnSeconds: 3,
  idleAfter: 2, idleFactor: 0.5,   // after this many timeouts in a row the clock runs at this fraction, so an idle round still ends
  dealSeconds: 0.55,        // options deal in; taps are ignored and the clock waits
  blindSeconds: 0.9,        // answering faster than this counts as "tapped without reading"
  reactSeconds: 1.9,        // pause on the reaction line after each answer
  outSeconds: 0.2,          // card slides away
  hideLeanLast: 2,          // the leaning board goes dark for the last N questions
  weights: [4, 2, 1],       // points for the 1st, 2nd, 3rd locality listed on an answer
  reveal: { elimEvery: 0.3, duelSeconds: 1.5, boardSeconds: 14 },
  // match % = floor..ceil scaled by fit (share of the winner's best possible total) and margin over the runner-up
  // (a lead of marginFull of the winner's total counts as a full margin), minus penalties
  match: { floor: 52, ceil: 99, fitWeight: 0.6, marginWeight: 0.4, marginFull: 0.45, timeoutPenalty: 5, blindPenalty: 3, min: 35 },
  tiers: [93, 83, 72],      // match % needed for the top three titles
  badges: { pakka: 93, pair: 2, half: 5, hopper: 3, streak: 3 },
  // friend compare %: base by vibe pair (O old-school, P posh, T tech, F far), a different city subtracts, small stable jitter
  compat: { same: 96, pair: { OO: 90, PP: 88, TT: 85, FF: 83, FO: 72, FP: 54, FT: 77, OP: 58, OT: 66, PT: 80 }, fallback: 70, crossCity: -6, jitter: 3, min: 31, max: 99 }
};
