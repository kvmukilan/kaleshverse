// Startup Kalesh tuning. Per-card effects sit beside their jokes in js/games/startup.js.
window.KV_CONFIG['kal-startup'] = {
  seconds: 75,
  start: { cash: 10000, users: 100, hype: 20, burn: 120, equity: 100 },
  burnMin: 60, minEquity: 5, hypeMax: 100,
  hypeDecay: 0.5,          // hype points lost per second
  organic: 0.5,            // users gained per second per hype point
  revPerUser: 0.012,       // rupees per user per second
  card: { start: 9, min: 6, firstDelay: 0.6, resultSeconds: 1.8, inputLock: 0.3, lastCall: 4 },   // no new card in the last lastCall seconds
  expire: { hype: -5 },
  // Office bubbles. gap = seconds between spawns, life = seconds on screen; both ramp from start to end of round.
  pop: {
    first: 2.5, gapStart: 2.4, gapEnd: 1.25, life: 3.0, lifeEnd: 2.1, max: 3, bugsFrom: 12, angelFrom: 15, angelChance: 0.025, angelCash: 2500,   // the rare angel-uncle bubble
    trapsFrom: 20, mix: { lead: 0.4, pay: 0.26, trap: 0.16 },   // remainder are bugs; traps are distractions you must NOT tap
    trap: { hype: -5, cash: 400 },                 // cost of tapping a distraction (it also breaks the streak)
    lead: { base: 25, frac: 0.05 },                // users gained = base + frac * users
    pay: { base: 150, perUser: 0.05, max: 1500 },  // rupees gained
    bug: { loseFrac: 0.05, hype: -2, fixHype: 1 },
    streakEvery: 5, streakHype: 3, bonusStep: 0.1, bonusMax: 0.5   // each streakEvery catches in a row: +hype and +bonusStep on lead/pay values
  },
  levels: [400, 1500, 5000, 15000],                // users needed for each office upgrade
  levelUp: { hype: 6, cash: 500 },                 // cash bonus is multiplied by the new level
  bailout: { times: 1, cash: 3000, hype: -8 },     // Papa's one-time rescue when cash hits zero
  scene: { w: 336, h: 200, desks: [1, 2, 4, 6, 8], sample: 0.4, maxPoints: 240, noteValue: 1000, maxNotes: 24, noteEvery: 0.8, noteLife: 0.9 },
  toastSeconds: 2.4, floatSeconds: 0.9, flashSeconds: 0.35,
  valuation: { perUser: 10000, hypeDiv: 50, shutdownPerUser: 20 },
  warn: { runway: 10, hype: 12, countdown: 5 },
  tiers: [200000000, 50000000, 8000000]   // Unicorn, Funded, Bootstrapped; below that, service company
  ,
  // ---- campaign. seconds = length, stars = share worth for 1 / 2 / 3 stars, mods = overrides merged over everything above.
  months: [
    { seconds: 60, stars: [1e7, 5e7, 10e7], mods: { pop: { bugsFrom: 999, trapsFrom: 999 } } },
    { seconds: 70, stars: [1.5e7, 6e7, 15e7], mods: { pop: { trapsFrom: 999 } } },
    { seconds: 75, stars: [1.5e7, 5.5e7, 15e7], mods: {} },
    { seconds: 80, stars: [2e7, 5e7, 16e7], mods: { card: { start: 5, min: 3.5 } } },
    { seconds: 80, stars: [1.5e7, 4.5e7, 14e7], mods: { start: { burn: 200 }, pop: { pay: { base: 80, perUser: 0.03 } } } },
    { seconds: 85, stars: [2e7, 4.5e7, 16e7], mods: { burnCreep: 2.5 } },
    { seconds: 85, stars: [2.5e7, 5e7, 20e7], mods: { pop: { life: 1.9, lifeEnd: 1.4 } } },
    { seconds: 90, stars: [2.5e7, 5e7, 14e7], mods: { churn: 0.014 } },
    { seconds: 90, stars: [2.5e7, 4e7, 24e7], mods: { pop: { mix: { lead: 0.3, pay: 0.2, trap: 0.12 }, bug: { loseFrac: 0.09, hype: -3 } } } },
    { seconds: 120, stars: [3e7, 6e7, 20e7], mods: { start: { burn: 150 }, churn: 0.008, burnCreep: 1.2, card: { start: 7, min: 4.5 }, pop: { life: 2.5, lifeEnd: 1.6, mix: { lead: 0.34, pay: 0.22, trap: 0.16 } } } }
  ],
  // Endless: unlocked after unlockAt months; burn compounds by (growth + accel * seconds) per second until the cash is gone.
  endless: { unlockAt: 3, growth: 0.006, accel: 0.00012, mods: { seconds: 120 } },
  // Jugaad (the currency): per finished round, per star, per star never earned before, first daily of the day, per endlessEvery seconds survived.
  jugaad: { play: 4, star: 6, newStar: 6, daily: 15, endlessEvery: 12 },
  upgrades: {
    tiffin: { cost: [30, 70, 130], burnCut: 0.08 },
    fd: { cost: [25, 60, 110], cash: 2500 },
    qa: { cost: [40, 90], life: 0.15 },
    ca: { cost: [35, 80], seconds: 1.5 },
    talker: { cost: [50, 100, 160], odds: 0.05 },
    phones: { cost: [60] },
    papa: { cost: [90] }
  }
};

(function () {
  const KV = window.KV;
  // Option: l label, cost paid up front, p chance it works, win/lose effects.
  // Effect: c cash, u users added, um users multiplier, h hype, b burn per second, eq % of your equity given away, s line shown.
  const CARDS = [
    { t: 'The "rockstar" intern', d: 'Second-year student. Wants a stipend and the title Chief Vibes Officer.',
      a: { l: 'Hire him', cost: 1500, p: 0.55, win: { um: 1.3, h: 6, b: 15, s: 'He shipped the app in one night. Nobody knows how.' }, lose: { h: -4, b: 15, s: 'He rewrote everything in a language he invented.' } },
      b: { l: 'Offer "exposure"', cost: 0, p: 0.4, win: { u: 200, h: 3, s: 'He is working for exposure. Somehow.' }, lose: { h: -7, s: 'He posted your offer letter online. It is doing numbers.' } } },
    { t: 'Pivot to AI?', d: 'Every pitch deck in the co-working space now says AI. Yours says "tiffin delivery in HSR Layout".',
      a: { l: 'Just add "AI" to the name', cost: 0, p: 0.6, win: { h: 14, s: 'Same app, now "AI-powered". Investors are calling.' }, lose: { h: -9, um: 0.95, s: 'A user asked what the AI does. Silence.' } },
      b: { l: 'Actually build it', cost: 3000, p: 0.5, win: { um: 1.6, h: 10, b: 20, s: 'It works. It recommends dal every time, but it works.' }, lose: { h: -3, b: 20, s: 'The "AI" is two interns and a spreadsheet.' } } },
    { t: 'Beanbags', d: 'The team says real startups have beanbags. The team is sitting on a mattress.',
      a: { l: 'Buy six beanbags', cost: 1200, p: 1, win: { h: 6, s: 'The office looks funded. Nobody can get up.' } },
      b: { l: 'Shift to the garage', cost: 0, p: 1, win: { b: -20, h: -4, s: 'Rent saved. The scooter is now a standing desk.' } } },
    { t: 'Investor uncle', d: 'He wants 40% of the company. In return: money for chai, and "guidance".',
      a: { l: 'Take the deal', cost: 0, p: 1, win: { c: 8000, eq: 40, s: 'Cash in the bank. He has added you to four family groups.' } },
      b: { l: 'Counter: 10%, and he pays for chai', cost: 0, p: 0.35, win: { c: 6000, eq: 10, h: 5, s: 'He respects the bargaining. Deal done over cutting chai.' }, lose: { h: -3, s: 'He left. You paid \u20b924 for both chais.' } } },
    { t: 'Co-founder wants a sabbatical', d: 'He needs to "find himself" in Kasol. Launch is next week.',
      a: { l: 'Let him go', cost: 0, p: 0.5, win: { h: 7, b: -20, s: 'He came back with a vision and a beard.' }, lose: { um: 0.85, h: -3, s: 'He now runs a trekking reels account. Full time.' } },
      b: { l: 'Bribe him with a new laptop', cost: 2500, p: 1, win: { um: 1.12, h: 2, s: 'He stayed. The laptop has stickers already.' } } },
    { t: 'Viral for the wrong reason', d: 'Your error page saying "Server so gaya, kal aana" is trending.',
      a: { l: 'Lean in. Sell the T-shirt', cost: 0, p: 0.6, win: { u: 700, h: 15, c: 1500, s: 'T-shirts sold out. Somebody opened the app also.' }, lose: { h: -10, s: 'The joke got old by lunch. The bug did not.' } },
      b: { l: 'Post a serious apology', cost: 0, p: 1, win: { u: 100, h: -3, s: 'Very professional. Very boring. Trend over.' } } },
    { t: 'Server down', d: 'The whole app runs on one old laptop under the stairs. It is hot enough for dosa.',
      a: { l: 'Move to Badal Seva', cost: 2000, p: 1, win: { um: 1.12, b: 10, s: 'App is up. The laptop has retired with honour.' } },
      b: { l: 'Restart and pray', cost: 0, p: 0.5, win: { h: 2, s: 'It worked. Nobody touch anything.' }, lose: { um: 0.8, h: -5, s: 'Down for six hours. Users went back to phone calls.' } } },
    { t: 'Papa\u2019s friend will invest', d: 'One condition: you hire his son, who is "very good with computers".',
      a: { l: 'Take money, take son', cost: 0, p: 1, win: { c: 5000, eq: 10, b: 20, s: 'The son is Head of Strategy. He strategises till lunch.' } },
      b: { l: 'Refuse politely', cost: 0, p: 0.6, win: { h: 3, s: 'Uncle took it well. Team is relieved.' }, lose: { h: -4, s: 'Uncle told the whole colony you have "attitude".' } } },
    { t: 'Launch party', d: 'Marketing wants free pizza for everyone who downloads the app.',
      a: { l: 'Order the pizza', cost: 1800, p: 0.65, win: { u: 600, h: 10, s: 'Full house. Half of them even kept the app.' }, lose: { u: 40, h: -2, s: 'Forty people came. Thirty-eight work on the same floor.' } },
      b: { l: 'Spam the family groups', cost: 0, p: 0.5, win: { u: 300, h: 2, s: 'Mausi alone forwarded it to nine groups.' }, lose: { h: -4, s: 'Chacha replied with a good morning rose.' } } },
    { t: 'The finance-reels guy', d: 'Two lakh followers. For a fee he will call your app "the next big thing, bro".',
      a: { l: 'Pay him cash', cost: 4000, p: 0.5, win: { um: 1.7, h: 12, s: 'His followers downloaded it without reading. Perfect.' }, lose: { h: 1, s: 'His followers were bots. Polite bots.' } },
      b: { l: 'Pay him in equity', cost: 0, p: 0.5, win: { um: 1.45, h: 8, eq: 5, s: 'He is now a "co-founder" in his bio.' }, lose: { h: -1, s: 'He asked what equity is, then asked for cash.' } } },
    { t: 'Big customer, big demand', d: 'Your largest client wants a custom feature: a button that does their job.',
      a: { l: 'Build it for a fee', cost: 0, p: 1, win: { c: 4000, h: -4, s: 'Paid. You are now 10% a service company.' } },
      b: { l: 'Say "not on the roadmap"', cost: 0, p: 0.5, win: { u: 250, h: 6, s: 'Focus! The product got better for everyone.' }, lose: { um: 0.88, s: 'They left and took their sister companies.' } } },
    { t: '"Top 30 Founders of Your Pin Code"', d: 'A magazine nobody has seen will feature you. There is a "processing fee".',
      a: { l: 'Pay the fee', cost: 2500, p: 1, win: { h: 12, s: 'You are an award-winning founder. Mummy framed it.' } },
      b: { l: 'Nominate yourself for free', cost: 0, p: 0.3, win: { h: 10, s: 'You won. There were three nominations.' }, lose: { h: -2, s: 'You lost to a man who sells phone covers.' } } },
    { t: 'The CA is not picking up', d: 'Tax filing is due. Your accountant was last seen in March.',
      a: { l: 'Hire a proper accountant', cost: 1500, p: 1, win: { b: 5, s: 'Filed on time. She found money you forgot about.', c: 600 } },
      b: { l: 'Ignore it', cost: 0, p: 0.5, win: { s: 'Nothing happened. Yet.' }, lose: { c: -3000, s: 'Late fee. With interest. And one more late fee.' } } },
    { t: 'Team offsite', d: 'Morale is low. Someone has made a deck titled "Why We Deserve Coorg".',
      a: { l: 'Go to Coorg', cost: 3000, p: 0.7, win: { um: 1.25, h: 6, s: 'Team came back charged. Three features shipped.' }, lose: { um: 0.9, s: 'Two engineers fell in love with a cafe and resigned.' } },
      b: { l: 'Samosas on the terrace', cost: 300, p: 1, win: { h: 2, u: 50, s: 'Cheap, hot, effective. Chutney was the highlight.' } } },
    { t: 'A rival copied your app', d: 'Same colours, same buttons. Their name is yours with an extra "z".',
      a: { l: 'Post an angry thread', cost: 0, p: 0.5, win: { h: 10, u: 150, s: 'Thread went viral. Humble Network is on your side.' }, lose: { h: -6, s: 'Four likes on the thread. Two were yours.' } },
      b: { l: 'Ship faster instead', cost: 1500, p: 1, win: { um: 1.18, s: 'By the time they copied it, you had moved on.' } } },
    { t: 'VC wants a hockey stick', d: 'She asks for the growth chart. Yours looks like a parking lot.',
      a: { l: 'Rotate the chart 90 degrees', cost: 0, p: 0.4, win: { c: 9000, eq: 15, h: 8, s: 'Term sheet signed. Nobody tilt the laptop.' }, lose: { h: -12, s: 'She rotated it back. Meeting ended early.' } },
      b: { l: 'Show the real numbers', cost: 0, p: 0.6, win: { c: 5000, eq: 12, s: 'She liked the honesty. Small cheque, clean deal.' }, lose: { h: -2, s: '"Let\u2019s stay in touch." She will not.' } } },
    { t: 'Mummy calling', d: '"Beta, Sharma ji\u2019s son got a government job. When will you get a real one?"',
      a: { l: 'Show her the app', cost: 0, p: 0.5, win: { u: 120, h: 4, s: 'Five stars, and a recipe in the review.' }, lose: { h: -3, s: 'She asked where the "salary" button is.' } },
      b: { l: 'Borrow from Papa', cost: 0, p: 1, win: { c: 5000, h: -6, s: '\u20b95,000 on PaisaPe. Daily status call also received.' } } },
    { t: 'Start charging?', d: 'Users love the app. Users have also never paid for anything.',
      a: { l: 'Charge \u20b949 a month', cost: 0, p: 0.55, win: { c: 3500, um: 0.95, s: 'People paid! Real revenue. Screenshot it.' }, lose: { um: 0.75, h: -3, s: 'Users discovered the uninstall button.' } },
      b: { l: 'Free forever', cost: 0, p: 1, win: { um: 1.15, h: 3, b: 12, s: 'Growth is up. So is the server bill.' } } },
    { t: 'Referral scheme', d: 'Growth team (one person) wants to pay \u20b950 for every friend referred.',
      a: { l: 'Launch refer and earn', cost: 2500, p: 0.7, win: { um: 1.55, h: 4, s: 'Whole hostels are signing up.' }, lose: { um: 1.1, c: -1000, s: 'One man referred himself 300 times.' } },
      b: { l: 'Refer and earn good karma', cost: 0, p: 0.3, win: { um: 1.2, h: 5, s: 'People are doing it for karma. Unbelievable.' }, lose: { h: -1, s: 'Zero referrals. Karma is not a currency.' } } },
    { t: 'Late-night news panel', d: 'A local channel wants you on the 11 pm debate: "Are startups a scam?"',
      a: { l: 'Go on air', cost: 0, p: 0.6, win: { h: 12, u: 300, s: 'You got one full sentence in. It was a good one.' }, lose: { h: -7, s: 'Four panellists shouted at you together.' } },
      b: { l: 'Skip it and code', cost: 0, p: 1, win: { um: 1.08, s: 'Quiet night. Two bugs fixed.' } } },
    { t: 'Magarmach Mandi calling', d: 'The TV pitch show has a slot. You pay your own train ticket to Mumbai.',
      a: { l: 'Go and pitch', cost: 2000, p: 0.4, win: { c: 10000, eq: 20, h: 20, s: 'All five judges fought over you. On national TV.' }, lose: { h: 6, u: 250, s: 'They said no, but your face is a meme now.' } },
      b: { l: 'Watch from home', cost: 0, p: 1, win: { h: -1, s: 'You shouted advice at the TV. It did not help.' } } },
    { t: 'Landlord raises the rent', d: 'He has heard you are a "tech company" and has done some maths.',
      a: { l: 'Pay the new rent', cost: 0, p: 1, win: { b: 18, s: 'Paid. He has started calling you "sir".' } },
      b: { l: 'Work from the chai tapri', cost: 0, p: 0.6, win: { b: -25, h: 3, s: 'Free wifi, unlimited chai, best office so far.' }, lose: { b: -25, um: 0.9, h: -4, s: 'It rained. The standup happened under a tarpaulin.' } } },
    { t: 'App store review bombing', d: 'One angry user has left 14 one-star reviews. All say "worst".',
      a: { l: 'Call him and say sorry', cost: 0, p: 0.65, win: { h: 5, u: 80, s: 'He changed all 14 to five stars. He just wanted a call.' }, lose: { h: -4, s: 'He recorded the call. Review number 15 is audio.' } },
      b: { l: 'Buy fake five-star reviews', cost: 1000, p: 0.45, win: { um: 1.2, h: 6, s: 'Rating restored. Do not read the reviewers\u2019 names.' }, lose: { um: 0.85, h: -8, s: 'All fake reviews say "Nice product seller". Caught.' } } },
    { t: 'Hire a senior from a big company', d: 'Twelve years of experience. Asks about "work-life balance" and the cab policy.',
      a: { l: 'Hire her', cost: 2000, p: 0.7, win: { um: 1.35, h: 5, b: 25, s: 'She fixed in a day what was broken for a month.' }, lose: { b: 25, h: -2, s: 'She scheduled eleven meetings about meetings.' } },
      b: { l: 'Give the work to the intern', cost: 0, p: 0.4, win: { um: 1.15, s: 'The intern managed. He has not slept.' }, lose: { um: 0.9, h: -3, s: 'The intern deleted the database. He is very sorry.' } } },
    { t: 'A tax notice has arrived', d: 'Fourteen pages. The only line you understand is "within 7 days".',
      a: { l: 'Pay a CA to reply', cost: 1200, p: 1, win: { h: 2, s: 'Replied in three pages. Matter "closed for now".' } },
      b: { l: 'Reply yourself', cost: 0, p: 0.4, win: { h: 4, s: 'You quoted the correct section. Even you are shocked.' }, lose: { c: -2500, s: 'Wrong form. Penalty, plus a second notice about the first.' } } },
    { t: 'Best engineer wants a 40% hike', d: 'He has a counter-offer from a Bellandur tech park. The printout is on your desk, face up.',
      a: { l: 'Match the offer', cost: 0, p: 1, win: { b: 22, um: 1.15, s: 'He stayed. He updated his Humble Network profile anyway.' } },
      b: { l: 'Offer ESOPs instead', cost: 0, p: 0.45, win: { eq: 3, um: 1.12, h: 3, s: 'He took the ESOPs. He says "we" a lot now.' }, lose: { um: 0.85, h: -4, s: 'He asked what ESOPs buy at the kirana shop. Then he left.' } } },
    { t: 'Dream hire, 90-day notice', d: 'Perfect candidate. Her notice period is 90 days. Demo day is not.',
      a: { l: 'Pay her buyout', cost: 3000, p: 0.8, win: { um: 1.4, h: 4, b: 18, s: 'She joined on Monday. By Friday the backlog was scared.' }, lose: { c: 1500, h: -2, s: 'Her old company counter-offered. Half the buyout came back.' } },
      b: { l: 'Wait for her', cost: 0, p: 1, win: { h: 1, s: 'You are waiting. So is the roadmap.' } } },
    { t: 'PaisaPe is holding your money', d: '\u20b94,200 of settlements stuck in "risk review". The support bot says it values you.',
      a: { l: 'Call support 14 times', cost: 0, p: 0.6, win: { c: 4200, s: 'Call 14 worked. Settlement in T+2. Maybe T+5.' }, lose: { h: -2, s: 'You know the hold music by heart now.' } },
      b: { l: 'Complain in public', cost: 0, p: 0.5, win: { c: 4200, h: 5, s: 'Public shaming works. Released in 20 minutes.' }, lose: { h: -5, s: 'They replied "DM us". The DM is also a bot.' } } },
    { t: 'Big client, 90-day payment terms', d: 'They love the product. Money comes after the PO, after "vendor onboarding".',
      a: { l: 'Take the deal', cost: 0, p: 1, win: { u: 400, h: 6, b: 10, s: 'Their logo is on your website. Money next financial year.' } },
      b: { l: 'Ask for 50% advance', cost: 0, p: 0.45, win: { c: 3500, u: 300, h: 4, s: 'They paid an advance. Their finance team is in shock.' }, lose: { h: -3, s: '"We will revert." They have not reverted.' } } },
    { t: 'Free Badal Seva credits end tonight', d: 'From tomorrow the cloud bill is real, and it is in dollars.',
      a: { l: 'Optimise the code tonight', cost: 0, p: 0.55, win: { b: -25, h: 3, s: 'Bill cut in half. One all-nighter, eleven chais.' }, lose: { um: 0.9, s: 'Optimised too much. Login now works "eventually".' } },
      b: { l: 'Just pay the bill', cost: 0, p: 1, win: { b: 15, s: 'Paid. The invoice has line items nobody can explain.' } } },
    { t: '"Humbled and thrilled to announce..."', d: 'The Humble Network post is drafted. You have nothing to announce.',
      a: { l: 'Post it anyway', cost: 0, p: 0.55, win: { h: 12, u: 150, s: '412 comments saying "Congratulations!" Nobody asked for what.' }, lose: { h: -6, s: 'A senior commented: "Announce what exactly?"' } },
      b: { l: 'Post a real customer story', cost: 0, p: 1, win: { h: 5, u: 120, s: 'Fewer likes, three real leads. Strange feeling.' } } },
    { t: 'Investor wants to try the app', d: 'On his own phone. It is seven years old and at 2% battery.',
      a: { l: '"Sir, use my phone"', cost: 0, p: 0.7, win: { h: 6, c: 2500, eq: 4, s: 'Smooth demo. He did not notice it was a video.' }, lose: { h: -6, s: 'Mummy called on your phone in the middle of the demo.' } },
      b: { l: 'Let him try', cost: 0, p: 0.35, win: { h: 10, c: 6000, eq: 8, s: 'It ran on the old phone. He said "robust".' }, lose: { h: -8, s: 'It crashed. Then his phone switched off. Poetry.' } } },
    { t: 'Diwali gifts', d: 'The team expects something. Last year it was a diary with another company\u2019s logo.',
      a: { l: 'Dry fruit boxes for all', cost: 1500, p: 1, win: { h: 5, um: 1.08, s: 'Team is happy. Half the kaju vanished before distribution.' } },
      b: { l: 'A heartfelt e-mail', cost: 0, p: 0.25, win: { h: 3, s: 'Somebody replied "touching". Possibly sarcasm.' }, lose: { h: -5, um: 0.93, s: 'The e-mail is now a meme on the team GupShup group.' } } },
    { t: 'Startup grant of \u20b97,000', d: 'Needs 14 documents, each attested, one of them in triplicate.',
      a: { l: 'Do the paperwork', cost: 400, p: 0.5, win: { c: 7000, s: 'Approved! The money will arrive "shortly".' }, lose: { h: -2, s: 'Rejected. Document 9 had a blue stamp, not black.' } },
      b: { l: 'Skip it and build', cost: 0, p: 1, win: { um: 1.08, s: 'No grant, but two features shipped.' } } },
    { t: 'Rishta aunty on the phone', d: '"So beta, what is your package? App means... what exactly?"',
      a: { l: 'Say "I am the CEO"', cost: 0, p: 0.5, win: { h: 6, u: 60, s: 'Aunty told the whole building. Six downloads from B wing.' }, lose: { h: -3, s: '"CEO of how many people?" Two. Including you.' } },
      b: { l: '"Like a job, but worse"', cost: 0, p: 1, win: { h: 1, s: 'Honest. The rishta went to a bank officer.' } } },
    { t: 'AC goes off at 7 pm', d: 'HSR co-working rules. Your team starts working at 6.',
      a: { l: 'Pay for night AC', cost: 800, p: 1, win: { um: 1.1, b: 6, s: 'Cool air, warm laptops. The night shift is shipping.' } },
      b: { l: 'Buy two table fans', cost: 200, p: 0.6, win: { um: 1.06, s: 'Fans work. Papers fly. Morale okay.' }, lose: { h: -2, um: 0.95, s: 'Two fans, eight people, one fight.' } } },
    { t: 'College fest wants a sponsor', d: '\u20b92,000 for a banner next to the momo stall.',
      a: { l: 'Sponsor it', cost: 2000, p: 0.65, win: { u: 500, um: 1.15, h: 7, s: 'Students came for free stickers and stayed for the app.' }, lose: { u: 60, s: 'The banner was hung behind the generator.' } },
      b: { l: 'Send interns with QR codes', cost: 0, p: 0.5, win: { u: 250, h: 3, s: 'The interns were persuasive. Mostly near the momo stall.' }, lose: { h: -1, s: 'The interns enjoyed the fest. That is all.' } } },
    { t: 'Stuck at Silk Board', d: 'Investor meeting in Koramangala in 10 minutes. The signal has not changed since you were born.',
      a: { l: 'Pitch from the Udan Cab', cost: 0, p: 0.5, win: { c: 4000, eq: 6, h: 6, s: 'She liked the hustle. The driver liked the pitch more.' }, lose: { h: -4, s: 'Network dropped at "our revenue is". It stayed dropped.' } },
      b: { l: 'Get out and run', cost: 0, p: 0.7, win: { c: 5000, eq: 8, h: 3, s: 'Reached sweating, two minutes late. Cheque signed.' }, lose: { h: -2, s: 'Reached in 40 minutes. She had left for the airport.' } } }
  ];
  const TITLES = ['Unicorn (Pending Audit)', 'Funded and Insufferable', 'Bootstrapped and Bitter', 'Back to the Service Company'];
  const BLURBS = [
    'Your bio says "building". The relatives who said "get a job" now say "we always knew".',
    'Three podcasts booked. You have started saying "ecosystem".',
    'Alive, unfunded, and proud of it. The office chai is still on your personal PaisaPe.',
    'Notice period is 90 days. The laptop bag is free, at least.'
  ];

  const LEVELS = ['Papa\u2019s garage', 'HSR co-working desk', '2BHK office, Koramangala', 'Tech park floor, ORR', 'Glass tower, Cyber Hub'];
  const LEVEL_LINES = ['', 'Shifted to a co-working desk. Free coffee!', 'Own 2BHK office. The bedroom is the server room.', 'A whole tech park floor. The lift needs an ID card.', 'Glass tower. The reception has a second reception.'];
  const POP = {
    lead: { names: ['Lead', 'Sign-up', 'Referral', 'Demo call'] },
    pay: { names: ['UPI in', 'Invoice paid', 'Order'] },
    bug: { names: ['Bug!', 'App crash', 'OTP fail', 'Server hot'] },
    angel: { names: ['Angel uncle'] },
    trap: { names: ['Reels', 'Cricket score', 'Chai gossip', 'Crypto tip', 'Sale alert'], lines: ['One reel became forty.', 'You checked the score. Then the highlights.', 'Twenty minutes on who is resigning.', 'It was not a tip.', 'You bought a third power bank.'] }
  };
  const WALL = ['#3b4a4f', '#1f6072', '#2b6f63', '#27557d', '#4a3a78'];
  const SHIRTS = ['#f5b700', '#e8327c', '#35b37a', '#fff1cf', '#ff8f7a', '#7fc8e8', '#f5b700', '#e8327c'];
  // Bubble anchors in % of the office, kept clear of the whiteboard (top right) and the toast (top left).
  const SLOTS = [[16, 43], [44, 43], [16, 79], [49, 79], [82, 79]];

  const money = n => {
    const a = Math.abs(n), sign = n < 0 ? '-' : '';
    if (a >= 1e12) return sign + '\u20b9' + (a / 1e12).toFixed(2) + ' lakh crore';
    if (a >= 1e7) return sign + '\u20b9' + (a / 1e7).toFixed(a >= 1e9 ? 0 : 2) + ' crore';
    if (a >= 1e5) return sign + '\u20b9' + (a / 1e5).toFixed(1) + ' lakh';
    return sign + KV.inr(a);
  };
  const count = n => Math.round(n).toLocaleString('en-IN');

  const odds = (o, bonus) => (o.p >= 1 ? 1 : Math.min(0.95, o.p + (bonus || 0)));
  function hint(o, bonus) {
    const parts = [o.cost > 0 ? 'Costs ' + KV.inr(o.cost) : o.win.c > 0 ? 'Get ' + KV.inr(o.win.c) : 'Free'];
    parts.push(o.p >= 1 ? 'sure thing' : Math.round(odds(o, bonus) * 100) + '% works');
    if (o.win.eq) parts.push('gives away ' + o.win.eq + '%');
    return parts.join(' \u00b7 ');
  }

  // ---- campaign: ten months, one new problem each. Numbers live in KV_CONFIG['kal-startup'].months.
  const MONTHS = [
    { n: 'Papa\u2019s garage, Jayanagar', twist: 'Tap the bubbles, pick your cards. Nothing else can hurt you yet.' },
    { n: 'HSR co-working desk', twist: 'Bugs arrive. Squash the pink ones before they cost you users.' },
    { n: 'Koramangala 2BHK', twist: 'Distractions arrive. Grey bubbles are a trap: leave them alone.' },
    { n: 'Stuck at Silk Board', twist: 'Every decision is taken from the back of a cab. Cards time out much faster.' },
    { n: 'Funding winter, Indiranagar', twist: 'Investors are "taking a pause". Burn is high and payments are small.' },
    { n: 'Appraisal season, Bellandur', twist: 'Everybody wants a hike. Burn creeps up every single second.' },
    { n: 'Monsoon on the ORR', twist: 'The wifi comes and goes with the rain. Bubbles vanish faster.' },
    { n: 'Rival with an extra z, Whitefield', twist: 'They are poaching your users. Users leak away all month.' },
    { n: 'Audit month, MG Road', twist: 'The auditors opened the code. Far more bugs, and each one hurts more.' },
    { n: 'Demo day, Palace Grounds', twist: 'Two full minutes. Bugs, distractions, rain, rivals: sab ek saath.' }
  ];
  const UPG = [
    { id: 'tiffin', n: 'Mummy\u2019s tiffin', d: 'Team eats at home. Burn 8% lower.' },
    { id: 'fd', n: 'Papa\u2019s broken FD', d: 'Start with \u20b92,500 more.' },
    { id: 'qa', n: 'Tester didi', d: 'Bubbles stay 15% longer.' },
    { id: 'ca', n: 'CA on speed dial', d: 'Cards wait 1.5s longer.' },
    { id: 'talker', n: 'MBA cousin', d: 'Every gamble +5% odds.' },
    { id: 'phones', n: 'Big headphones', d: 'Distractions do not break streaks.' },
    { id: 'papa', n: 'Papa, one more time', d: 'One extra rescue when cash dies.' }
  ];
  const ACH = [
    { id: 'first', n: 'Chai Pe Charcha', d: 'Clear your first month.', test: r => r.stars > 0 },
    { id: 'whole', n: 'Bootstrapped Baba', d: 'Clear a month with 100% of your company.', test: r => r.stars > 0 && r.equity >= 99.5 },
    { id: 'raise', n: 'Dhanda Pani', d: 'Raise \u20b920,000 in one month.', test: r => r.raised >= 20000 },
    { id: 'focus', n: 'Phone on Silent', d: 'Ignore every distraction in a month (3 or more).', test: r => !r.shutdown && r.trapSeen >= 3 && !r.trapHits },
    { id: 'streak', n: 'Hustle Culture Survivor', d: 'Catch 30 bubbles in a row.', test: r => r.bestStreak >= 30 },
    { id: 'papa', n: 'Papa Ko Mat Batana', d: 'Clear a month after Papa rescued you.', test: r => r.stars > 0 && r.bailouts > 0 },
    { id: 'daily', n: 'Daily Standup', d: 'Finish a daily challenge.', test: (r, job) => job.mode === 'daily' },
    { id: 'long', n: 'Ramen Profitable', d: 'Survive four and a half minutes in endless.', test: (r, job) => job.mode === 'endless' && r.time >= 150 },
    { id: 'sharma', n: 'Sharma Ji Ka Beta', d: 'Collect 20 stars.', test: (r, job, s, total) => total >= 20 },
    { id: 'unicorn', n: 'Unicorn (Audit Complete)', d: 'Three stars on demo day.', test: (r, job) => job.mode === 'level' && job.level === MONTHS.length - 1 && r.stars === 3 }
  ];

  const KEY = 'g:kal-startup:save';
  const cfg = () => window.KV_CONFIG['kal-startup'];
  const sum = a => a.reduce((t, v) => t + v, 0);
  const today = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
  const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const merge = (a, b) => {
    const o = Object.assign({}, a);
    for (const k in b) o[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object' ? merge(a[k], b[k]) : b[k];
    return o;
  };
  let pending = null;   // what the shell's "next" button should start; lives only for this page visit

  // Saved progress. Anything missing, old or garbage falls back to a fresh save.
  function load() {
    const v = KV.store.get(KEY, null), o = v && typeof v === 'object' && !Array.isArray(v) ? v : {};
    const num = (x, max) => (typeof x === 'number' && isFinite(x) && x >= 0 ? Math.min(max, Math.floor(x)) : 0);
    const arr = (a, max) => MONTHS.map((_, i) => num(Array.isArray(a) ? a[i] : 0, max));
    const s = { plays: num(o.plays, 1e9), lvl: num(o.lvl, MONTHS.length), stars: arr(o.stars, 3), best: arr(o.best, 1e15), jp: num(o.jp, 1e6), up: {}, ach: {}, endless: num(o.endless, 1e18), daily: { date: 0, best: 0 } };
    const up = o.up && typeof o.up === 'object' ? o.up : {}, ach = o.ach && typeof o.ach === 'object' ? o.ach : {};
    UPG.forEach(u => { s.up[u.id] = num(up[u.id], cfg().upgrades[u.id].cost.length); });
    ACH.forEach(a => { if (ach[a.id]) s.ach[a.id] = 1; });
    if (o.daily && typeof o.daily === 'object') s.daily = { date: num(o.daily.date, 99999999), best: num(o.daily.best, 1e15) };
    return s;
  }
  const nextCost = (s, u) => cfg().upgrades[u.id].cost[s.up[u.id]];
  const monthName = i => 'Month ' + (i + 1) + ', ' + MONTHS[i].n;

  // Fill in what a round needs to know about its job: thresholds, label, daily seed.
  function prepare(job) {
    const M = cfg().months;
    if (job.mode === 'daily') { job.seed = today(); job.level = 2 + job.seed % (MONTHS.length - 2); }
    if (job.mode !== 'endless') job.stars = M[job.level].stars;
    job.label = job.mode === 'endless' ? 'Endless' : job.mode === 'daily' ? 'Daily challenge' : 'Month ' + (job.level + 1) + ' of ' + MONTHS.length;
    return job;
  }

  // The round's config: base tuning, then the month's twist, then whatever the player has bought.
  function configFor(job, s) {
    const base = cfg(), U = base.upgrades, u = s.up;
    const C = merge(base, job.mode === 'endless' ? base.endless.mods : base.months[job.level].mods);
    if (job.mode !== 'endless') C.seconds = base.months[job.level].seconds;
    C.start = Object.assign({}, C.start, { cash: C.start.cash + U.fd.cash * u.fd, burn: Math.round(C.start.burn * (1 - U.tiffin.burnCut * u.tiffin)) });
    C.pop = Object.assign({}, C.pop, { life: C.pop.life * (1 + U.qa.life * u.qa), lifeEnd: C.pop.lifeEnd * (1 + U.qa.life * u.qa) });
    C.card = Object.assign({}, C.card, { start: C.card.start + U.ca.seconds * u.ca, min: C.card.min + U.ca.seconds * u.ca });
    C.bailout = Object.assign({}, C.bailout, { times: (job.mode === 'endless' ? 0 : C.bailout.times) + u.papa });
    C.oddsBonus = U.talker.odds * u.talker; C.trapSafe = u.phones > 0;
    return C;
  }

  // Bank a finished round: stars, Jugaad, achievements, and what the shell's main button does next.
  function settle(job, r) {
    const s = load(), J = cfg().jugaad, th = job.stars, last = MONTHS.length - 1;
    const out = { stats: [], stars: r.stars == null ? undefined : r.stars };
    let earn = J.play;
    s.plays++;
    if (job.mode === 'level') {
      const gained = Math.max(0, r.stars - s.stars[job.level]);
      s.stars[job.level] += gained; s.best[job.level] = Math.max(s.best[job.level], r.score);
      if (r.stars > 0) s.lvl = Math.max(s.lvl, job.level + 1);
      earn += r.stars * J.star + gained * J.newStar;
      out.sub = monthName(job.level);
    } else if (job.mode === 'daily') {
      if (s.daily.date !== job.seed) s.daily = { date: job.seed, best: 0 };
      if (!s.daily.best) earn += J.daily;
      s.daily.best = Math.max(s.daily.best, r.score);
      earn += r.stars * J.star;
      out.sub = 'Daily challenge ' + String(job.seed).replace(/(\d{4})(\d\d)(\d\d)/, '$3/$2') + ' \u00b7 ' + MONTHS[job.level].n;
    } else {
      s.endless = Math.max(s.endless, r.score);
      earn += Math.floor(r.time / J.endlessEvery);
      out.sub = 'Endless \u00b7 survived ' + Math.floor(r.time * KV.config.site.readPace) + 's';
    }
    s.jp += earn;
    const total = sum(s.stars), fresh = ACH.filter(a => !s.ach[a.id] && a.test(r, job, s, total));
    fresh.forEach(a => { s.ach[a.id] = 1; });
    KV.store.set(KEY, s);

    if (job.mode === 'endless') out.note = 'The burn won after ' + Math.floor(r.time * KV.config.site.readPace) + ' seconds. It always does. Your best: ' + money(s.endless) + '.';
    else if (r.shutdown) out.note = 'Cash hit zero ' + r.left + ' seconds before month end. A bigger company bought the beanbags.';
    else if (r.stars < 3) out.note = money(th[r.stars] - r.score) + ' short of ' + (r.stars + 1) + (r.stars ? ' stars.' : ' star. You need 1 star to move on.');
    else out.note = 'Three stars. The judges clapped; one of them was awake.';
    if (th) out.stats.push(['Stars at', th.map(money).join(' / ')]);
    out.stats.push(['Jugaad earned', '+' + earn + ' (you have ' + s.jp + ')']);
    const open = UPG.filter(u => nextCost(s, u) != null).sort((a, b) => nextCost(s, a) - nextCost(s, b))[0];
    const canBuy = open && nextCost(s, open) <= s.jp;
    if (open) out.stats.push(['Next upgrade', canBuy ? open.n + ': you can afford it' : (nextCost(s, open) - s.jp) + ' more Jugaad for ' + open.n]);
    fresh.forEach(a => out.stats.push(['Achievement', a.n]));

    if (job.mode === 'level' && r.stars > 0 && job.level < last) { pending = { mode: 'level', level: job.level + 1, brief: true }; out.nextLabel = 'Next: ' + monthName(job.level + 1); }
    else if (job.mode === 'level' && r.stars > 0) { pending = { menu: true }; out.nextLabel = 'Campaign done: endless, daily and shop'; }
    else if (job.mode === 'level') { pending = { mode: 'level', level: job.level, brief: canBuy }; out.nextLabel = canBuy ? 'Upgrade, then retry Month ' + (job.level + 1) : 'Retry Month ' + (job.level + 1); }
    else { pending = { mode: job.mode }; out.nextLabel = job.mode === 'daily' ? 'Retry today\u2019s challenge' : 'Go again'; }
    return out;
  }

  const starRow = n => '<span class="kal-startup-stars">' + [0, 1, 2].map(i => '<i' + (i < n ? ' class="kal-startup-on"' : '') + '>\u2605</i>').join('') + '</span>';
  function button(cls, html, fn, off) {
    const b = KV.el('button', cls, html);
    b.type = 'button'; b.disabled = !!off; b.addEventListener('click', fn);
    return b;
  }

  // ---- between-level briefing: the goal and the month's twist, one tap to start
  function brief(stage, api, job, go) {
    const s = load(), th = cfg().months[job.level].stars, m = MONTHS[job.level];
    const root = KV.el('div', 'kal-startup-root kal-startup-brief');
    const afford = UPG.filter(u => nextCost(s, u) != null && nextCost(s, u) <= s.jp).length;
    root.append(
      KV.el('p', 'kal-startup-kicker', 'Month ' + (job.level + 1) + ' of ' + MONTHS.length), KV.el('h4', '', m.n),
      KV.el('p', 'kal-startup-twist', m.twist),
      KV.el('p', 'kal-startup-goals', th.map((t, i) => starRow(i + 1) + '<b>' + money(t) + '</b>').join('') + '<small>Worth of your shares at month end. 1 star clears the month.' + (s.best[job.level] ? ' Your best: ' + money(s.best[job.level]) + '.' : '') + '</small>'),
      button('btn kal-startup-wide', 'Start the month', () => go(Object.assign({}, job, { brief: false }))),
      button('btn alt kal-startup-wide', 'Menu and shop<small>' + s.jp + ' Jugaad' + (afford ? ' \u00b7 you can afford an upgrade' : '') + '</small>', () => go({ menu: true }))
    );
    stage.appendChild(root);
    api.hud([['Jugaad', s.jp], ['Stars', sum(s.stars) + ' / ' + MONTHS.length * 3], ['Month', (job.level + 1) + ' / ' + MONTHS.length]]);
    const keys = KV.keys(k => { if (k === 'enter' || k === ' ' || k === '1') go(Object.assign({}, job, { brief: false })); else if (k === '2' || k === 'm') go({ menu: true }); });
    return { destroy() { keys.dispose(); root.remove(); } };
  }

  // ---- menu: continue, month select, daily, endless, shop, achievements
  function menu(stage, api, go) {
    const s = load(), n = MONTHS.length, cur = Math.min(s.lvl, n - 1), E = cfg().endless;
    const root = KV.el('div', 'kal-startup-root kal-startup-menu');
    api.hud([['Jugaad', s.jp], ['Stars', sum(s.stars) + ' / ' + n * 3], ['Months', s.lvl + ' / ' + n]]);
    root.append(button('btn kal-startup-wide', (s.lvl >= n ? 'Replay: ' : 'Continue: ') + monthName(cur), () => go({ mode: 'level', level: cur, brief: true })));
    const grid = KV.el('div', 'kal-startup-months');
    MONTHS.forEach((m, i) => {
      const b = button('kal-startup-lv', '<b>' + (i + 1) + '</b>' + starRow(s.stars[i]), () => go({ mode: 'level', level: i, brief: true }), i > s.lvl);
      b.setAttribute('aria-label', monthName(i) + ', ' + s.stars[i] + ' of 3 stars' + (i > s.lvl ? ', locked' : '')); grid.appendChild(b);
    });
    const locked = s.lvl < E.unlockAt, dailyBest = s.daily.date === today() && s.daily.best;
    const modes = KV.el('div', 'kal-startup-modes');
    modes.append(
      button('btn alt', 'Daily challenge<small>' + (dailyBest ? 'Today\u2019s best ' + money(dailyBest) : 'Same month for everyone today') + '</small>', () => go({ mode: 'daily' }), s.lvl < 2),
      button('btn alt', 'Endless<small>' + (locked ? 'Clear Month ' + E.unlockAt + ' to unlock' : s.endless ? 'Best ' + money(s.endless) : 'Burn rises till cash dies') + '</small>', () => go({ mode: 'endless' }), locked)
    );
    const shop = KV.el('div', 'kal-startup-shop');
    UPG.forEach(u => {
      const c = nextCost(s, u), max = cfg().upgrades[u.id].cost.length;
      shop.appendChild(button('kal-startup-up', '<b>' + u.n + '</b><small>' + u.d + '</small><em>' + (c == null ? 'Maxed' : (max > 1 ? 'Lv ' + s.up[u.id] + '/' + max + ' \u00b7 ' : '') + c + ' Jugaad') + '</em>', () => {
        const t = load(); if (nextCost(t, u) == null || nextCost(t, u) > t.jp) return;
        t.jp -= nextCost(t, u); t.up[u.id]++; KV.store.set(KEY, t); KV.sfx('coin'); go({ menu: true });
      }, c == null || c > s.jp));
    });
    const got = ACH.filter(a => s.ach[a.id]).length;
    const ach = KV.el('details', 'kal-startup-ach', '<summary>Achievements ' + got + ' / ' + ACH.length + '</summary><ul>' + ACH.map(a => '<li' + (s.ach[a.id] ? ' class="kal-startup-on"' : '') + '><b>' + a.n + '</b> ' + a.d + '</li>').join('') + '</ul>');
    root.append(grid, modes, KV.el('h5', '', 'Spend Jugaad <span>' + s.jp + ' in hand, earned every round</span>'), shop, ach);
    stage.appendChild(root);
    return { destroy() { root.remove(); } };
  }

  // ---- one round (a month, the daily challenge or an endless run)
  function round(stage, api, job, C) {
      const W = C.scene.w, H = C.scene.h, endless = job.mode === 'endless', th = job.stars || null;
      const R = job.seed != null ? mulberry(job.seed) : Math.random;
      const rand = (a, b) => a + R() * (b - a), pickR = arr => arr[Math.floor(R() * arr.length)];
      const prog = () => Math.min(1, time / C.seconds);
      const calm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      const root = KV.el('div', 'kal-startup-root');
      const day = KV.el('div', 'kal-startup-day', '<span><b>' + job.label + '</b><em></em></span><div class="timer"><i></i></div>');
      const office = KV.el('div', 'kal-startup-office');
      const { ctx } = KV.makeCanvas(office, W, H);
      const toast = KV.el('div', 'kal-startup-toast'), tip = KV.el('div', 'kal-startup-tip', 'Tap the bubbles');
      office.append(toast, tip);
      const mini = KV.el('div', 'kal-startup-mini', ['Burn', 'Runway', 'Your share'].map(k => '<div><b>' + k + '</b><span></span></div>').join(''));
      const slot = KV.el('div', 'kal-startup-slot');
      const goal = KV.el('div', 'kal-startup-goal');
      root.append(day, goal, office, mini, slot); stage.appendChild(root);
      const dayText = day.querySelector('em'), dayFill = day.querySelector('i');
      const [burnEl, runwayEl, shareEl] = [...mini.children];

      let { cash, users, hype, burn, equity } = C.start;
      let goalCache = '';
      let time = 0, ended = false, card = null, wait = C.card.firstDelay, resultAge = 0, miniCache = '';
      let seen = 0, won = 0, gambled = 0, dithered = 0, raised = 0, level = 0, bailouts = 0;
      let caught = 0, popped = 0, streak = 0, bestStreak = 0, trapHits = 0, trapSeen = 0, lastCall = false, popWait = C.pop.first, toastT = 0, flashT = 0, flashGood = true;
      let histT = 0, noteT = 0, lastSec = -1;
      const hist = [users], pops = [], floats = [], notes = [];
      let deck = [];
      const draw = () => { if (!deck.length) { deck = CARDS.slice(); for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; } } return deck.pop(); };
      const net = () => burn - users * C.revPerUser;
      const valuation = () => users * C.valuation.perUser * (1 + hype / C.valuation.hypeDiv);
      const addHype = d => { hype = KV.clamp(hype + d, 0, C.hypeMax); };

      function apply(e) {
        if (e.c) { cash += e.c; if (e.c > 0) raised += e.c; }
        if (e.u) users += e.u;
        if (e.um) users *= e.um;
        users = Math.max(0, users);
        if (e.h) addHype(e.h);
        if (e.b) burn = Math.max(C.burnMin, burn + e.b);
        if (e.eq) equity = Math.max(C.minEquity, equity * (1 - e.eq / 100));
      }

      // ---- office feedback: toasts, floating numbers, flashes
      function say(text) { toast.textContent = text; toast.classList.add('kal-startup-on'); toastT = C.toastSeconds; }
      function float(text, bad, x, y) {
        const el = KV.el('span', 'kal-startup-float' + (bad ? ' kal-startup-down' : ''), text);
        el.style.left = x + '%'; el.style.top = y + '%';
        office.appendChild(el); floats.push({ el, t: C.floatSeconds });
      }
      function flash(good) {
        flashGood = good; flashT = C.flashSeconds;
        office.classList.remove('kal-startup-shake'); if (!good) { void office.offsetWidth; office.classList.add('kal-startup-shake'); }
      }

      // ---- tappable office bubbles
      function spawnPop() {
        const free = SLOTS.filter(s => !pops.some(p => p.slot === s));
        if (!free.length || pops.length >= C.pop.max) return;
        const r = R(), mix = C.pop.mix;
        let kind = time < C.pop.bugsFrom ? (popped % 2 ? 'pay' : 'lead') : r < mix.lead ? 'lead' : r < mix.lead + mix.pay ? 'pay' : r < mix.lead + mix.pay + mix.trap ? 'trap' : 'bug';
        if (kind === 'trap' && (time < C.pop.trapsFrom || pops.some(p => p.kind === 'trap'))) kind = 'lead';
        if (kind !== 'trap' && time > C.pop.angelFrom && R() < C.pop.angelChance) kind = 'angel';
        const value = kind === 'lead' ? Math.round(C.pop.lead.base + users * C.pop.lead.frac)
          : kind === 'pay' ? Math.min(C.pop.pay.max, Math.round((C.pop.pay.base + users * C.pop.pay.perUser) / 10) * 10) : kind === 'angel' ? C.pop.angelCash : 0;
        const label = kind === 'lead' ? '+' + count(value) : kind === 'pay' || kind === 'angel' ? '+' + KV.inr(value) : kind === 'trap' ? 'Ignore' : 'Squash';
        const el = KV.el('button', 'kal-startup-pop kal-startup-pop-' + kind, '<b>' + pickR(POP[kind].names) + '</b><span>' + label + '</span><i></i>');
        el.type = 'button'; el.tabIndex = -1;
        const s = pickR(free), life = C.pop.life + (C.pop.lifeEnd - C.pop.life) * prog();
        const x = s[0] + rand(-3, 3), y = s[1] + rand(-2, 2);
        el.style.left = x + '%'; el.style.top = y + '%';
        const name = el.firstChild.textContent;
        const p = { el, kind, name, value, slot: s, t: life, life, x, y, ring: el.lastChild };
        el.addEventListener('pointerdown', ev => { ev.preventDefault(); grab(p); });
        office.appendChild(el); pops.push(p);
        if (kind !== 'trap') popped++;
        else if (!trapSeen++) say('Grey bubble = distraction. Do not tap it.');
      }
      function dropPop(p) { p.el.remove(); pops.splice(pops.indexOf(p), 1); }
      function grab(p) {
        if (ended || !pops.includes(p)) return;
        dropPop(p);
        if (tip.isConnected) tip.remove();
        if (p.kind === 'trap') {
          trapHits++; if (!C.trapSafe) breakStreak(); addHype(C.pop.trap.hype); cash -= C.pop.trap.cash;
          float('-' + KV.inr(C.pop.trap.cash) + ' wasted', true, p.x, p.y); say(POP.trap.lines[POP.trap.names.indexOf(p.name)]);
          flash(false); KV.sfx('bad'); return;
        }
        caught++; streak++; bestStreak = Math.max(bestStreak, streak);
        const got = Math.round(p.value * (1 + streakBonus()));
        if (p.kind === 'lead') { users += got; float('+' + count(got) + ' users', false, p.x, p.y); KV.sfx('good'); }
        else if (p.kind === 'angel') { cash += p.value; raised += p.value; float('+' + KV.inr(p.value), false, p.x, p.y); say('An angel uncle walked in, paid and asked for nothing. Rare.'); KV.sfx('win'); }
        else if (p.kind === 'pay') { cash += got; float('+' + KV.inr(got), false, p.x, p.y); KV.sfx('coin'); }
        else { addHype(C.pop.bug.fixHype); float('Fixed!', false, p.x, p.y); KV.sfx('tap'); }
        if (streak % C.pop.streakEvery === 0) { addHype(C.pop.streakHype); say('Hustle streak x' + streak + '. Bubbles now pay +' + Math.round(streakBonus() * 100) + '%'); }
      }
      // Every streakEvery catches in a row make leads and payments worth more, up to bonusMax.
      function streakBonus() { return Math.min(C.pop.bonusMax, Math.floor(streak / C.pop.streakEvery) * C.pop.bonusStep); }
      function breakStreak() { if (streak >= C.pop.streakEvery) float('Streak x' + streak + ' gone', true, 80, 52); streak = 0; }
      function missPop(p) {
        dropPop(p);
        if (p.kind === 'trap') { float('Focused', false, p.x, p.y); return; }
        breakStreak();
        if (p.kind !== 'bug') { float('Missed', true, p.x, p.y); return; }
        const lost = Math.round(users * C.pop.bug.loseFrac);
        users -= lost; addHype(C.pop.bug.hype);
        float('-' + count(lost) + ' users', true, p.x, p.y); flash(false); KV.sfx('bad');
      }

      // ---- decision cards
      function showCard() {
        const c = draw(), el = KV.el('div', 'kal-startup-card');
        el.append(KV.el('h4', '', c.t), KV.el('p', '', c.d));
        const opts = KV.el('div', 'kal-startup-opts');
        const btns = [c.a, c.b].map((o, i) => {
          const b = KV.el('button', 'btn' + (i ? ' alt' : ''), '<kbd>' + (i + 1) + '</kbd>' + o.l + '<small>' + hint(o, C.oddsBonus) + '</small>');
          b.type = 'button'; b.addEventListener('click', () => choose(o));
          opts.appendChild(b); return b;
        });
        const bar = KV.el('div', 'timer', '<i></i>');
        el.append(opts, bar);
        const total = C.card.start + (C.card.min - C.card.start) * prog();
        card = { c, btns, fill: bar.firstChild, t: total, total, age: 0 };
        seen++; slot.replaceChildren(el);
      }

      function choose(o, forced) {
        if (!card || ended || (!forced && (card.age < C.card.inputLock || o.cost > cash))) return;
        const before = { cash, users, hype, burn, equity };
        cash -= o.cost;
        const ok = R() < odds(o, C.oddsBonus), e = ok ? o.win : o.lose;
        if (o.p < 1 && !forced) { gambled++; if (ok) won++; }
        apply(e);
        if (forced) addHype(C.expire.hype);
        const good = ok && !forced;
        showResult((forced ? 'You dithered, so your co-founder picked "' + o.l + '". ' : '') + e.s, good, before);
        flash(good); KV.sfx(!good ? 'bad' : cash > before.cash ? 'coin' : 'good');
        card = null; wait = C.card.resultSeconds; resultAge = 0;
      }

      function showResult(line, good, b) {
        const el = KV.el('div', 'kal-startup-card kal-startup-result' + (good ? '' : ' kal-startup-bad'));
        const chips = [];
        const chip = (d, text) => { if (d) chips.push('<span class="' + (d > 0 ? '' : 'kal-startup-down') + '">' + text + '</span>'); };
        const sign = n => (n > 0 ? '+' : '-');
        const dc = Math.round(cash - b.cash), du = Math.round(users - b.users), dh = Math.round(hype - b.hype), db = Math.round(burn - b.burn), de = Math.round(equity - b.equity);
        chip(dc, 'Cash ' + sign(dc) + KV.inr(Math.abs(dc)));
        chip(du, 'Users ' + sign(du) + count(Math.abs(du)));
        chip(dh, 'Hype ' + sign(dh) + Math.abs(dh));
        chip(-db, 'Burn ' + sign(db) + KV.inr(Math.abs(db)));
        chip(de, 'Your share ' + sign(de) + Math.abs(de) + '%');
        el.append(KV.el('p', '', line), KV.el('div', 'kal-startup-deltas', chips.join('') || '<span>No change</span>'), KV.el('small', 'kal-startup-skip', 'Tap for next'));
        el.addEventListener('click', skip);
        slot.replaceChildren(el);
        if (du) float((du > 0 ? '+' : '-') + count(Math.abs(du)) + ' users', du < 0, 78, 22);
      }
      // Too late for another decision: the last few seconds are bubbles only.
      function showLastCall() {
        lastCall = true;
        const el = KV.el('div', 'kal-startup-card kal-startup-result kal-startup-last');
        el.append(KV.el('p', '', 'Judges are walking in. No more decisions. Grab the last bubbles, jaldi!'));
        slot.replaceChildren(el);
      }
      function skip() { if (!card && resultAge > C.card.inputLock) wait = 0; }

      function levelUp() {
        level++;
        addHype(C.levelUp.hype); cash += C.levelUp.cash * level;
        say(count(C.levels[level - 1]) + ' users! ' + LEVEL_LINES[level]);
        flash(true); KV.sfx('win');
      }

      function bailout() {
        bailouts++; cash = C.bailout.cash; addHype(C.bailout.hype);
        say('Cash over. Papa sent ' + KV.inr(C.bailout.cash) + ' on PaisaPe: "Last time, beta."');
        flash(false); KV.sfx('bad');
      }

      function finish(shutdown) {
        if (ended) return; ended = true;
        const val = shutdown && !endless ? users * C.valuation.shutdownPerUser : valuation();
        const score = Math.round(val * equity / 100);
        const stars = th ? (shutdown ? 0 : th.filter(t => score >= t).length) : null;
        const tier = th ? 3 - stars : [...C.tiers, -Infinity].findIndex(t => score >= t);
        const out = settle(job, { score, stars, shutdown, time, equity, raised, bestStreak, trapHits, trapSeen, bailouts, left: Math.ceil((C.seconds - time) * KV.config.site.readPace) });
        api.end(Object.assign(out, {
          score, display: money(score), title: TITLES[tier], blurb: BLURBS[tier],
          stats: out.stats.concat([['Company valuation', money(val)], ['Your share', Math.round(equity) + '%'], ['Users', count(users)], ['Office', LEVELS[level]], ['Bubbles caught', caught + ' of ' + popped], ['Best hustle streak', bestStreak], ['Distractions tapped', trapHits + ' of ' + trapSeen], ['Money raised', KV.inr(raised)], ['Gambles that worked', won + ' of ' + gambled], ['Times you dithered', dithered]])
        }));
      }
      if (job.first && th) say('Goal: shares worth ' + money(th[0]) + ' by month end.');

      function pick(i) { if (card) choose(i ? card.c.b : card.c.a); else skip(); }
      const keys = KV.keys(k => {
        if (k === '1' || k === 'arrowleft' || k === 'a') pick(0);
        else if (k === '2' || k === 'arrowright' || k === 'd') pick(1);
        else if ((k === ' ' || k === 'arrowup' || k === 'w') && pops.length) {
          const useful = pops.filter(p => p.kind !== 'trap');
          grab((useful.length ? useful : pops).reduce((a, b) => (b.t < a.t ? b : a)));
        }
      });

      // ---- office scene: desks grow with users, whiteboard chart, cash pile that burns
      function paint() {
        const g = ctx, D = KV.draw, floorY = H - 30;
        g.fillStyle = WALL[level]; g.fillRect(0, 0, W, H);
        if (level === 0) { g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = 1; for (let y = 22; y < floorY; y += 9) { g.beginPath(); g.moveTo(0, y); g.lineTo(190, y); g.stroke(); } }
        else for (let i = 0; i < Math.min(level + 1, 4); i++) {
          D.rr(g, 10 + i * 46, 24, 36, 30, 3, level >= 3 ? '#9fd6ea' : '#fff1cf');
          if (level >= 3) { g.fillStyle = '#27557d'; for (let k = 0; k < 4; k++) g.fillRect(13 + i * 46 + k * 8, 54 - 8 - ((i * 7 + k * 5) % 14), 6, 8 + ((i * 7 + k * 5) % 14)); }
        }
        g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(0, floorY, W, H - floorY);
        D.text(g, LEVELS[level], 8, 11, 11, '#fff1cf', 'left', 800);

        const desks = C.scene.desks[level], bob = 0.6 + hype / 40;
        for (let i = desks - 1; i >= 0; i--) {
          const back = i >= 4, x = 26 + (i % 4) * 44 + (back ? 10 : 0), y = back ? floorY - 26 : floorY + 6;
          D.person(g, x, y - 14 + Math.sin(time * 7 + i * 1.7) * bob, SHIRTS[i]);
          D.rr(g, x - 17, y - 6, 34, 13, 3, '#8a5a2b');
          D.rr(g, x - 7, y - 13, 14, 9, 2, '#06222a');
          g.fillStyle = flashT > 0 && !flashGood ? '#e8327c' : '#7fe3b0'; g.fillRect(x - 5, y - 11, 10, 5);
        }
        if (level === 0) { // the scooter that shares the garage
          g.fillStyle = '#06222a'; g.beginPath(); g.arc(120, floorY + 12, 8, 0, 7); g.arc(160, floorY + 12, 8, 0, 7); g.fill();
          D.rr(g, 118, floorY - 4, 44, 11, 5, '#e8327c'); D.rr(g, 154, floorY - 20, 4, 18, 2, '#06222a'); D.rr(g, 148, floorY - 23, 14, 4, 2, '#06222a');
        }

        // whiteboard chart
        const bx = 198, by = 6, bw = W - bx - 6, bh = 84;
        D.rr(g, bx, by, bw, bh, 6, '#fff1cf');
        D.text(g, 'USERS', bx + 7, by + 10, 9.5, '#06222a', 'left', 800);
        D.text(g, count(users), bx + bw - 7, by + 10, 11, '#06222a', 'right', 800);
        const lo = Math.min(...hist), hi = Math.max(...hist, lo + 1), n = hist.length, up = hist[n - 1] >= hist[Math.max(0, n - 6)];
        const px = i => bx + 7 + (bw - 14) * (n > 1 ? i / (n - 1) : 0), py = v => by + 56 - 36 * (v - lo) / (hi - lo);
        g.beginPath(); hist.forEach((v, i) => (i ? g.lineTo(px(i), py(v)) : g.moveTo(px(i), py(v))));
        g.lineWidth = 2.5; g.lineJoin = 'round'; g.strokeStyle = up ? '#1f9461' : '#e8327c'; g.stroke();
        g.lineTo(px(n - 1), by + 58); g.lineTo(px(0), by + 58); g.closePath(); g.fillStyle = up ? 'rgba(53,179,122,.22)' : 'rgba(232,50,124,.18)'; g.fill();
        g.fillStyle = up ? '#1f9461' : '#e8327c'; g.beginPath(); g.arc(px(n - 1), py(hist[n - 1]), 3.5 + (flashT > 0 ? 2 : 0), 0, 7); g.fill();
        D.text(g, 'HYPE', bx + 7, by + 72, 9.5, '#06222a', 'left', 800);
        D.rr(g, bx + 38, by + 67, bw - 46, 10, 5, 'rgba(6,34,42,.18)');
        D.rr(g, bx + 38, by + 67, Math.max(6, (bw - 46) * hype / C.hypeMax), 10, 5, hype < C.warn.hype ? '#e8327c' : '#f5b700');

        if (streak >= 2) {
          const hot = streakBonus() > 0;
          D.rr(g, bx, by + bh + 4, bw, 17, 8, hot ? '#f5b700' : 'rgba(6,34,42,.55)');
          D.text(g, 'STREAK x' + streak + (hot ? '  +' + Math.round(streakBonus() * 100) + '%' : ''), bx + bw / 2, by + bh + 13, 10.5, hot ? '#06222a' : '#fff1cf', 'center', 800);
        }

        // cash pile: one note per noteValue rupees, and notes fly off as cash burns
        const stack = KV.clamp(Math.ceil(cash / C.scene.noteValue), 0, C.scene.maxNotes);
        for (let i = 0; i < stack; i++) {
          const col = i % 4, row = Math.floor(i / 4);
          D.rr(g, bx + 4 + col * 31, H - 9 - row * 6, 28, 5, 1.5, '#35b37a', '#06222a');
        }
        if (!stack) D.text(g, 'Khali', bx + bw / 2, H - 12, 11, '#ff8f7a', 'center', 800);
        for (const nt of notes) { g.globalAlpha = Math.max(0, nt.t / C.scene.noteLife); D.rr(g, nt.x, nt.y, 22, 5, 1.5, '#e8327c'); }
        g.globalAlpha = 1;
        if (flashT > 0 && !calm) { g.fillStyle = flashGood ? 'rgba(53,179,122,' + 0.35 * flashT / C.flashSeconds + ')' : 'rgba(232,50,124,' + 0.4 * flashT / C.flashSeconds + ')'; g.fillRect(0, 0, W, H); }
      }

      // The whole company runs slower by the reading pace, so its economy and star targets stay as tuned. Seconds on screen are real ones.
      const pace = KV.config.site.readPace;
      const loop = KV.loop(real => {
        const dt = real / pace;
        time += dt;
        users += hype * C.organic * dt;
        hype = Math.max(0, hype - C.hypeDecay * dt);
        cash -= net() * dt;
        if (C.churn) users -= users * C.churn * dt;
        if (C.burnCreep) burn += C.burnCreep * dt;
        if (endless) burn *= Math.exp((C.endless.growth + C.endless.accel * time) * dt);
        while (level < C.levels.length && users >= C.levels[level]) levelUp();

        if (card) {
          card.age += dt; card.t -= dt;
          card.fill.style.transform = 'scaleX(' + Math.max(0, card.t / card.total) + ')';
          card.btns[0].disabled = card.c.a.cost > cash; card.btns[1].disabled = card.c.b.cost > cash;
          if (card.t <= 0) {
            dithered++;
            const both = [card.c.a, card.c.b], free = both.filter(o => o.cost <= cash);
            choose(free.length ? pickR(free) : both[1], true);
          }
        } else {
          resultAge += dt;
          if ((wait -= dt) <= 0 && !lastCall) { if (endless || C.seconds - time > C.card.lastCall) showCard(); else showLastCall(); }
        }

        if ((popWait -= dt) <= 0) { spawnPop(); popWait = (C.pop.gapStart + (C.pop.gapEnd - C.pop.gapStart) * prog()) * rand(0.75, 1.25); }
        for (const p of pops.slice()) {
          p.t -= dt;
          if (p.t <= 0) missPop(p); else p.ring.style.transform = 'scaleX(' + p.t / p.life + ')';
        }
        for (const f of floats.slice()) if ((f.t -= dt) <= 0) { f.el.remove(); floats.splice(floats.indexOf(f), 1); }
        if (toastT > 0 && (toastT -= dt) <= 0) toast.classList.remove('kal-startup-on');
        if (flashT > 0) flashT -= dt;
        if ((histT += dt) >= C.scene.sample) { histT = 0; hist.push(users); if (hist.length > C.scene.maxPoints) hist.shift(); }
        if ((noteT += dt) >= C.scene.noteEvery && net() > 0) { noteT = 0; notes.push({ x: W - 110 + KV.rand(0, 60), y: H - 20, t: C.scene.noteLife, vx: KV.rand(-14, 14) }); }
        for (const nt of notes.slice()) { nt.t -= dt; nt.y -= 34 * dt; nt.x += nt.vx * dt; if (nt.t <= 0) notes.splice(notes.indexOf(nt), 1); }

        const left = endless ? Infinity : Math.max(0, C.seconds - time), n = net();
        const runway = n > 0 ? cash / n : Infinity, lowRunway = runway < Math.min(C.warn.runway, left);
        const sec = Math.ceil(left * pace);
        if (!endless && sec !== lastSec) { lastSec = sec; if (sec <= C.warn.countdown && sec > 0) KV.sfx('tick'); }
        const dayLine = endless ? 'survived ' + Math.floor(time * pace) + 's' : 'ends in ' + sec + 's';
        if (dayText.textContent !== dayLine) dayText.textContent = dayLine;
        const worth = Math.round(valuation() * equity / 100), nextStar = th ? th.find(t => worth < t) : null;
        const goalLine = 'Shares ' + money(worth) + (th ? (nextStar ? ' \u00b7 ' + (th.indexOf(nextStar) + 1) + (th.indexOf(nextStar) ? ' stars' : ' star') + ' at ' + money(nextStar) : ' \u00b7 3 stars, hold on') : endless ? ' \u00b7 burn keeps rising' : '');
        if (goalLine !== goalCache) { goalCache = goalLine; goal.textContent = goalLine; }
        dayFill.style.transform = 'scaleX(' + Math.min(1, time / C.seconds) + ')';
        const m = [(n >= 0 ? '-' : '+') + KV.inr(Math.abs(n)), runway === Infinity || runway > left ? 'Enough' : Math.ceil(runway * pace) + 's', Math.round(equity) + '%', lowRunway];
        if (m.join() !== miniCache) {
          miniCache = m.join();
          burnEl.lastChild.textContent = m[0]; runwayEl.lastChild.textContent = m[1]; shareEl.lastChild.textContent = m[2];
          runwayEl.className = lowRunway ? 'kal-startup-warn' : '';
        }
        paint();
        api.hud([['Cash', KV.inr(Math.max(0, cash)), lowRunway], ['Users', count(users)], ['Hype', Math.round(hype), hype < C.warn.hype]]);
        if (cash <= 0 && bailouts < C.bailout.times && (endless || time < C.seconds)) bailout();
        if (cash <= 0) finish(true); else if (!endless && time >= C.seconds) finish(false);
      });
      return { destroy() { loop.stop(); keys.dispose(); root.remove(); } };
  }

  KV.games['kal-startup'] = {
    group: 'kal', name: 'Startup Boardroom', deva: '\u0927\u0902\u0927\u093e', money: true, skipIntro: true,
    tagline: '\u20b910,000, one bad idea and ten months to demo day. Do not run out of cash.',
    how: ['Tap the bubbles in your office: leads bring users, UPI brings cash, bugs must be squashed. Leave the grey distractions alone.', 'Decisions arrive on cards. Each button shows its cost and its odds.', 'Cash burns every second. Your score is what your share is worth at month end, so mind the equity.', 'Ten months, three stars each. Stars earn Jugaad for upgrades; then endless and a daily challenge.'],
    controls: 'Tap bubbles and choices. Keys: Space grabs the most urgent useful bubble, 1 / 2 (or left / right) picks a choice.',
    scoreLabel: 'worth of shares',
    progress() { const s = load(); return s.plays ? (s.lvl >= MONTHS.length ? 'Campaign done' : 'Month ' + (s.lvl + 1) + ' of ' + MONTHS.length) + ' \u00b7 ' + sum(s.stars) + ' stars' : ''; },
    stars() { return sum(load().stars); },
    queue(job) { pending = job; },   // start this job on the next create(); used by tests
    create(stage, api) {
      const first = !load().plays;
      let inner = null;
      const go = job => {
        if (inner) inner.destroy();
        if (!job || job.menu) inner = menu(stage, api, go);
        else if (job.brief) inner = brief(stage, api, job, go);
        else { prepare(job); job.first = first; inner = round(stage, api, job, configFor(job, load())); }
      };
      const job = pending || (first ? { mode: 'level', level: 0 } : null);
      pending = null;
      go(job);
      return { destroy() { if (inner) inner.destroy(); inner = null; } };
    }
  };
})();
