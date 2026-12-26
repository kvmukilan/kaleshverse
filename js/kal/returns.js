// Return Kalesh tuning. Ticket data in js/games/returns.js is written around the policy numbers below.
window.KV_CONFIG['kal-returns'] = {
  // Campaign days. rules = how many rules (in card order) are live; time = seconds to decide at the start / end of the shift;
  // stars = score for 1, 2, 3 stars; policy overrides the base numbers for that day.
  levels: [
    { secs: 60, rules: 2, time: [11, 8], stars: [700, 1600, 3200] },
    { secs: 70, rules: 3, time: [10, 7.5], stars: [1100, 2200, 4200] },
    { secs: 75, rules: 4, time: [10, 7], stars: [1700, 2900, 4900] },
    { secs: 80, rules: 5, time: [9.5, 6.5], stars: [1800, 3000, 5100] },
    { secs: 85, rules: 6, time: [9.5, 6], stars: [1900, 3100, 5300] },
    { secs: 75, rules: 6, time: [6.5, 5], rushAll: true, stars: [2500, 3700, 6200] },
    { secs: 90, rules: 6, time: [8, 5.5], policy: { returnDays: 10 }, stars: [2400, 3400, 5400] },
    { secs: 90, rules: 6, time: [7.5, 5], policy: { priceLimit: 10000 }, stars: [2500, 3500, 5500] },
    { secs: 100, rules: 6, time: [7.5, 5], memoEvery: 5, stars: [3000, 4000, 6200] },
    { secs: 120, rules: 6, time: [7, 4.5], policy: { serialReturns: 3 }, audit: 0.3, stars: [4400, 5800, 9000] }
  ],
  endless: { unlockLevel: 3, startRules: 2, ruleEvery: 4, time: [10, 2.8], rampParcels: 60, memoEvery: 10, tiers: [2500, 6000, 11000] },
  daily: { secs: 75, rules: 6, time: [8, 5], tiers: [1500, 3000, 5200] },
  memos: [{ returnDays: 10 }, { priceLimit: 10000 }, { serialReturns: 3 }, { returnDays: 7 }, { priceLimit: 20000 }, { serialReturns: 5 }],
  boundaryBias: 0.3,                      // on days with changed numbers, share of parcels picked to sit between the old and new number
  audit: { chance: 0.06, fromLevel: 3, mult: 2, drop: 1 }, // head office audit parcel: points x mult, a mistake costs `drop` stars of rating
  warmup: { tickets: 2, extraSeconds: 6 },// day 1 opens with two fixed easy parcels with extra time
  hurrySeconds: 3,                        // timer turns urgent and ticks under this
  newRuleGrace: 2.5,                      // extra seconds on the first return after a new rule or memo
  stampSeconds: 0.6, wrongSeconds: 1.7,   // pause after a right / wrong call
  policy: { returnDays: 7, priceLimit: 20000, serialReturns: 5 },
  mix: { approve: 0.36, reject: 0.34, escalate: 0.30 },
  score: { correct: 100, speedBonus: 50, streakStep: 10, streakCap: 8, wrong: -120, timeout: -60 },
  streakChime: 5,                         // every Nth call in a streak gets the coin sound and heals the rating
  rush: { seconds: 20, mult: 1.5 },       // closing sale rush: correct calls pay more
  swipe: { preview: 18, commit: 64, tilt: 0.06 }, // px before the ghost stamp shows / before a release counts; degrees per px
  // each mistake drops the rating; at min the counter shuts and the shift ends early
  rating: { start: 5, drop: 0.5, min: 1, streakHeal: 0.5, warnAt: 2.5, warnStrikes: 3 },
  pay: { rate: 0.1, perStar: 40 },        // incentive earned per shift: score x rate + stars x perStar
  upgrades: {
    card: { cost: 250, seconds: 1.5 },    // laminated rule card: more time per parcel
    thumb: { cost: 400, speedMult: 1.5 },   // rubber thumb: bigger speed bonus
    dial: { cost: 600, forgive: 1 },      // senior on speed dial: first mistakes of a shift are forgiven
    flask: { cost: 800, heal: 1 },        // chai flask: a streak heals a full star
    register: { cost: 1100, streakCap: 12 }, // streak register: streak bonus keeps growing
    banner: { cost: 1500, rushSeconds: 15 }  // sale banner: longer closing rush
  },
  badges: { bricks: 10, streak: 15, parcels: 26, audits: 8, dailies: 3 }
};
KV.stretch(KV_CONFIG['kal-returns'], KV_CONFIG.site.readPace, [
  'levels.*.secs', 'levels.*.time', 'daily.secs', 'daily.time', 'endless.time', 'warmup.extraSeconds', 'newRuleGrace', 'wrongSeconds', 'rush.seconds', 'upgrades.card.seconds', 'upgrades.banner.rushSeconds'
]);

(function () {
  const KV = window.KV;
  const STORE = 'Sab Milega Bazaar';

  // Rules in the order they land on the card. Escalate beats Reject; nothing broken means Approve.
  // `field` names the ticket tile the rule reads, so a broken rule can be pointed at.
  const RULES = [
    { id: 'late', field: 'days', verdict: 'reject', label: P => 'Delivered more than ' + P.returnDays + ' days ago', short: P => 'over ' + P.returnDays + ' days', test: (t, P) => t.days > P.returnDays },
    { id: 'used', field: 'note', verdict: 'reject', label: () => '<span>Desk check: </span>used, worn or washed', short: () => 'used or worn', test: t => t.cond === 'used' },
    { id: 'wrong', field: 'note', verdict: 'escalate', label: () => '<span>Desk check: </span>wrong item in the box', short: () => 'wrong item in the box', test: t => t.cond === 'wrong' },
    { id: 'pricey', field: 'price', verdict: 'escalate', label: P => 'Price above ' + KV.inr(P.priceLimit), short: P => 'price above ' + KV.inr(P.priceLimit), test: (t, P) => t.price > P.priceLimit },
    { id: 'cat', field: 'cat', verdict: 'reject', label: () => 'Type is Food or Innerwear', short: () => 'Food or Innerwear', test: t => t.cat === 'Food' || t.cat === 'Innerwear' },
    { id: 'serial', field: 'past', verdict: 'escalate', label: P => P.serialReturns + ' or more returns this month', short: P => P.serialReturns + '+ returns this month', test: (t, P) => t.past >= P.serialReturns }
  ];
  const VERDICTS = ['reject', 'escalate', 'approve'];
  const WORD = { reject: 'Reject', escalate: 'Escalate', approve: 'Approve' };
  const STAMP = { reject: 'REJECTED', escalate: 'ESCALATED', approve: 'APPROVED' };
  const SWIPE = { reject: '\u2190 swipe \u00b7 A', escalate: '\u2191 swipe \u00b7 S', approve: 'swipe \u2192 \u00b7 D' };
  const KEYS = { a: 'reject', arrowleft: 'reject', 1: 'reject', s: 'escalate', arrowdown: 'escalate', arrowup: 'escalate', 2: 'escalate', d: 'approve', arrowright: 'approve', 3: 'approve' };

  // [item, price, type, days since delivery, past returns this month, condition, customer reason, desk check]
  // *stars* in the desk check mark the words a clerk's eye should land on.
  const TICKETS = [
    // clean: the everyday reasons
    ['Kurta set', 1899, 'Fashion', 2, 1, 'ok', 'Photo mein haldi yellow tha. This is school bus yellow.', '*Tags attached.* Never worn.'],
    ['Sneakers, size 9', 3499, 'Fashion', 4, 4, 'ok', 'Ordered size 8 and size 9 to try at home. Keeping the 8.', '*Unworn.* Soles are spotless.'],
    ['Cotton kurti, size M', 749, 'Fashion', 3, 2, 'ok', 'Your M is a normal person\u2019s S. Size chart is fiction.', '*Tags attached.* Tried once, did not go past the shoulders.'],
    ['Pressure cooker 5L', 2450, 'Kitchen', 3, 0, 'ok', 'Mummy says the old one has a better seeti.', '*Sealed box.* Not opened.'],
    ['Bluetooth earbuds', 1299, 'Electronics', 1, 1, 'ok', 'Price dropped \u20b9300 the day after I ordered. Will buy again at the new price.', '*Sealed.* Honest, at least.'],
    ['Yoga mat', 799, 'Fitness', 6, 0, 'ok', 'New Year resolution ended on 3 January.', '*Never opened.* Still rolled in its plastic.'],
    ['Wall clock', 649, 'Home', 7, 1, 'ok', 'Reviews say it ticks loudly. Papa is a light sleeper.', '*Original box.* Battery never put in.'],
    ['Novel box set', 999, 'Books', 5, 0, 'ok', 'Bought to look intellectual on video calls. Camera stays off anyway.', '*Shrink wrap intact.*'],
    ['Mixer grinder', 3299, 'Kitchen', 3, 1, 'ok', 'A video review says it sounds like an auto starting.', '*Sealed.* Customer has only heard it online.'],
    ['Office chair', 6999, 'Home', 6, 0, 'ok', 'Looks too comfortable. Manager will think I am sleeping on calls.', '*Not assembled.* All screws still in the packet.'],
    ['Silk-blend saree', 2799, 'Fashion', 1, 2, 'ok', 'Bua ji saw the same saree on the neighbour.', '*Tags attached.* Never draped.'],
    ['Remote control car', 1199, 'Toys', 4, 1, 'ok', 'Gift for my nephew. Nephew wanted a phone.', '*Sealed box.*'],
    ['Smartwatch', 4999, 'Electronics', 2, 0, 'ok', 'My son ordered it from my phone. He is 9. He also knows my UPI PIN now.', '*Sealed.* Screen film still on.'],
    ['Dumbbells 10 kg', 1799, 'Fitness', 5, 0, 'ok', 'Delivery bhaiya carried it up 3 floors and looked at me with too much respect.', '*Sealed.* Too heavy to lift onto the belt, ironically.'],
    ['Face cream', 599, 'Beauty', 3, 1, 'ok', 'Says glow in 7 days. Shaadi is on Sunday.', '*Seal unbroken.*'],
    ['Air fryer', 5499, 'Kitchen', 7, 2, 'ok', 'Family meeting decided that fried means fried.', '*Sealed box.* Never plugged in.'],
    ['Backpack', 1499, 'Fashion', 2, 0, 'ok', 'Only added it to cross \u20b9499 for free delivery. Then forgot to remove it.', '*Tags attached.* Unused.'],
    ['Study table', 4299, 'Home', 3, 3, 'ok', 'Beta says he studies better on the bed.', '*Flat-packed.* Tape never cut.'],
    ['Dinner set, 24 pieces', 2199, 'Kitchen', 4, 0, 'ok', 'Got three dinner sets at the wedding. This is the one I paid for myself.', '*Sealed box.* Gift wrap from someone else still on it.'],
    ['Trolley bag', 3799, 'Fashion', 2, 1, 'ok', 'Goa trip is still only in the group chat.', '*Unused.* Wheels have never touched a floor.'],
    ['Phone, 128 GB', 19999, 'Electronics', 2, 0, 'ok', 'Ordered at 2 am in the sale. EMI message came at 9 am. Reality also.', '*Sealed box.* Seal checked twice.'],
    ['Bedside lamp', 899, 'Home', 5, 4, 'ok', 'Same lamp is \u20b9350 at the Sunday market near my house.', '*Unused.* Bulb still taped inside.'],
    ['Formal trousers', 1399, 'Fashion', 6, 3, 'ok', 'Paid by card, offer said 10% off, got 0% off.', '*Tags attached.* Never worn.'],
    ['Wireless mouse', 449, 'Electronics', 1, 0, 'ok', 'Ordered twice. The app hung, I pressed Buy again.', '*Sealed.* The twin has been kept.'],
    // too late
    ['Woollen sweater', 1299, 'Fashion', 45, 1, 'ok', 'Winter is over, so I do not need it.', '*Tags attached.* Never worn.'],
    ['Festive lights 20 m', 499, 'Home', 32, 0, 'ok', 'Festival khatam, so returning.', '*Sealed pack.*'],
    ['Exam guide', 399, 'Books', 60, 0, 'ok', 'Exam is over. I passed without opening it.', '*Unopened.* Spine uncracked.'],
    ['Umbrella', 449, 'Home', 9, 2, 'ok', 'It has not rained once since I bought it.', '*Sealed* in its cover.'],
    ['Party speaker', 8999, 'Electronics', 8, 1, 'ok', 'Society secretary found out before I could open it.', '*Sealed box.*'],
    ['Rakhi gift hamper', 899, 'Home', 21, 0, 'ok', 'It reached two days after Rakhi. Bhaiya has already been given cash.', '*Sealed.* Ribbon intact.'],
    ['Room cooler', 7499, 'Home', 15, 0, 'ok', 'Was at my native place for two weeks. Parcel was lying with the neighbour.', '*Sealed box.* Neighbour confirms it was a good stool.'],
    ['School shoes', 699, 'Fashion', 10, 1, 'ok', 'School reopened and they changed the uniform colour.', '*Unworn.* In the box.'],
    // between the usual numbers and the festive / audit ones
    ['Raincoat', 799, 'Fashion', 8, 0, 'ok', 'Bought it, and the monsoon went to some other city.', '*Sealed* in its pouch.'],
    ['Sample papers, class 10', 349, 'Books', 10, 1, 'ok', 'Board changed the pattern the day after it arrived.', '*Unopened.* Still smells like the press.'],
    ['Microwave oven', 11499, 'Kitchen', 3, 0, 'ok', 'Mummy will only reheat on the gas. Final decision.', '*Sealed box.*'],
    ['Queen mattress', 13999, 'Home', 5, 1, 'ok', 'Bed is 6 by 5. Mattress is 6 by 5 and a half. Nobody measured.', '*Still rolled* in its plastic.'],
    ['Gear cycle', 16500, 'Fitness', 4, 0, 'ok', 'Office is 22 km away via Silk Board. I did the maths.', '*Boxed.* Pedals still taped to the frame.'],
    ['Ceiling fan', 2199, 'Home', 9, 3, 'ok', 'Electrician is coming \u201ckal\u201d. He has been coming kal since last week.', '*Sealed box.* Blades never unpacked.'],
    // used
    ['Sherwani', 7999, 'Fashion', 2, 0, 'used', 'Fitting was not proper.', '*Worn once* to a wedding. Gulab jamun stain on the sleeve.'],
    ['Non-stick tawa', 899, 'Kitchen', 3, 1, 'used', 'Dosa is sticking.', '*Used.* Half a dosa is still attached.'],
    ['Lehenga', 15999, 'Fashion', 4, 2, 'used', 'Changed my mind about the colour.', '*Worn.* She is wearing it in yesterday\u2019s profile photo.'],
    ['Cricket bat', 2999, 'Fitness', 5, 0, 'used', 'Does not hit sixes as advertised.', '*Used.* Tennis ball marks and a little window glass.'],
    ['Double bedsheet', 1099, 'Home', 6, 1, 'used', 'Not as soft as the hotel one.', '*Washed twice.* Returned while still wet.'],
    ['Running shoes', 3999, 'Fashion', 3, 0, 'used', 'They did not make me run.', '*Worn.* Soles show one walk to the chaat stall.'],
    ['Camping tent', 5499, 'Fitness', 6, 1, 'used', 'Trip is over.', '*Used.* Contains sand, one sock and a Manali bus ticket.'],
    ['Blazer', 4499, 'Fashion', 1, 3, 'used', 'Colour looks different in office light.', '*Worn.* Visiting cards and an interview pass in the pocket.'],
    ['Party heels', 2299, 'Fashion', 2, 2, 'used', 'Not comfortable.', '*Worn.* Sangeet confetti in the box. Heels agree about the comfort.'],
    ['Suitcase, large', 4999, 'Fashion', 5, 0, 'used', 'Too big for me.', '*Used.* Airline tag says DEL to GOI, three days ago.'],
    ['Printer', 6499, 'Electronics', 6, 1, 'used', 'Do not need it now.', '*Used.* 214 pages printed. All one school project, due yesterday.'],
    ['Water bottle, 1 litre', 399, 'Kitchen', 4, 0, 'used', 'Leaks a little.', '*Used.* Still has nimbu paani in it.'],
    // no-return types
    ['Mango pickle 1 kg', 349, 'Food', 2, 0, 'ok', 'It is not like Nani\u2019s.', '*Sealed jar.*'],
    ['Cotton vests, pack of 3', 499, 'Innerwear', 1, 1, 'ok', 'Papa only trusts his old brand.', '*Sealed pack.*'],
    ['Kaju katli 500 g', 699, 'Food', 3, 0, 'ok', 'Guests cancelled.', '*Sealed box.* Staff would like it noted they are hungry.'],
    ['Boxer shorts, pack of 2', 599, 'Innerwear', 2, 2, 'ok', 'Wife says cartoon print is too much at 34.', '*Unopened.*'],
    ['Protein powder 2 kg', 2999, 'Food', 5, 1, 'ok', 'Gym membership expired.', '*Seal intact.*'],
    ['Namkeen 1 kg', 299, 'Food', 4, 0, 'used', 'Too tasty, got over too fast. Refund for emotional damage.', '*Eaten.* Empty packet returned.'],
    ['Green tea, 100 bags', 449, 'Food', 2, 1, 'ok', 'Chota Basket delivered chai patti in 10 minutes. Back to normal life.', '*Sealed.* 100 of 100 bags present.'],
    ['Thermal innerwear set', 899, 'Innerwear', 3, 0, 'ok', 'Shimla trip cancelled. Delhi is not that cold, I have decided.', '*Sealed pack.*'],
    ['Dry fruit gift box', 1499, 'Food', 6, 0, 'ok', 'Received the same box from four relatives. It is going around the family.', '*Sealed.* Gift tag has three crossed-out names.'],
    // something else in the box
    ['Smartphone', 14999, 'Electronics', 1, 0, 'wrong', 'Phone is not switching on.', 'Box contains *a brick*. A good quality brick.'],
    ['Laptop', 45999, 'Electronics', 2, 1, 'wrong', 'Not what I ordered.', 'Box contains *two bars of washing soap* and a potato.'],
    ['Hair dryer', 1299, 'Beauty', 2, 0, 'wrong', 'Stopped working.', '*A different, much older dryer.* Someone\u2019s name is on it in marker.'],
    ['Gold-plated necklace', 2499, 'Fashion', 3, 1, 'wrong', 'Did not like the design.', 'Box contains *a necklace made of paper clips*.'],
    ['Tablet', 12999, 'Electronics', 2, 0, 'wrong', 'Screen is not responding to touch.', 'Box contains *a school slate* and one chalk.'],
    ['Wireless headphones', 2999, 'Electronics', 4, 2, 'wrong', 'Sound is very flat.', 'Box contains *a kitchen tile*. Sound would be flat.'],
    ['Gaming console', 18999, 'Electronics', 3, 0, 'wrong', 'Not working properly.', 'Box contains *a steel tiffin*, three compartments, washed.'],
    ['Branded jeans', 2499, 'Fashion', 2, 1, 'wrong', 'Quality is not as expected.', '*Not our jeans.* Label says \u201cOrignal Jeans\u201d, spelled like that.'],
    ['Power bank', 1499, 'Electronics', 5, 0, 'wrong', 'Does not charge.', '*An old TV remote* wrapped in bubble wrap. Batteries removed.'],
    // expensive
    ['55 inch television', 42999, 'Electronics', 3, 0, 'ok', 'Will not fit through the drawing room door.', '*Sealed box.* Does not fit on our belt either.'],
    ['Treadmill', 34999, 'Fitness', 5, 1, 'ok', 'Realised it will only be used to dry clothes.', '*Sealed.* Customer notes a clothes stand costs \u20b9600.'],
    ['Double-door fridge', 38500, 'Kitchen', 2, 0, 'ok', 'Mummy says the old fridge has ten good years left.', '*Unopened.* The old fridge is from 1998.'],
    ['Massage chair', 64999, 'Home', 6, 0, 'ok', 'Ordered at 2 am. Woke up at 9 am.', '*Sealed box.*'],
    ['DSLR camera', 52999, 'Electronics', 4, 1, 'used', 'Bought for cousin\u2019s wedding. Wedding is over.', '*Used.* 2,300 photos of one paneer counter on the card.'],
    ['1.5 ton AC', 36990, 'Electronics', 4, 0, 'ok', 'Landlord says no drilling in the wall. Deposit is \u20b950,000.', '*Sealed.* Both units.'],
    ['Flagship phone', 79999, 'Electronics', 1, 0, 'ok', 'Papa saw the bank SMS.', '*Sealed box.* Customer sounded scared.'],
    ['Sofa set, 5 seater', 27500, 'Home', 6, 1, 'ok', 'Lift is too small and we are on the 4th floor.', '*Still wrapped.* It is in the society parking.'],
    // serial returners
    ['Jeans', 1599, 'Fashion', 2, 8, 'ok', 'Ordered 9 sizes, returning 8.', '*Unworn.* Tags attached on all 8.'],
    ['Phone cover', 199, 'Electronics', 1, 11, 'ok', 'Does not match today\u2019s outfit.', '*Sealed.* This is cover number twelve.'],
    ['Sunglasses', 899, 'Fashion', 3, 6, 'ok', 'Friends said I look like the villain\u2019s assistant.', '*Unused*, in its case.'],
    ['Steel lunch box', 349, 'Kitchen', 2, 5, 'ok', 'Dal does not taste premium in it.', '*Unused.* Sticker still on.'],
    ['Lipstick', 449, 'Beauty', 1, 9, 'ok', 'Shade \u201cSunset Rani\u201d looks like \u201cEvening Traffic\u201d.', '*Seal unbroken.*'],
    ['Formal shirt', 1199, 'Fashion', 12, 7, 'ok', 'Interview got cancelled.', '*Tags attached.*'],
    ['Printed kurta', 999, 'Fashion', 2, 14, 'ok', 'Ordering is my hobby. Returning is my cardio.', '*Tags attached.* Pickup bhaiya knows her dog by name.'],
    ['Table fan', 1899, 'Home', 3, 5, 'ok', 'Cash on delivery tha. I did not have change.', '*Sealed box.* Fifth \u201cno change\u201d this month.']
  ].map(([item, price, cat, days, past, cond, reason, note]) => ({ item, price, cat, days, past, cond, reason, note: note.replace(/\*(.+?)\*/g, '<b>$1</b>') }));

  const PRAISE = ['Sahi pakde.', 'Ekdum theek.', 'Policy ki jai.', 'Head office is quietly impressed.', 'Clean call.', 'Bilkul sahi.', 'Rulebook approves.', 'Thappa perfect.', 'Manager nodded. From a distance.', 'Audit-proof.'];
  // keyed by correct verdict, then by what the player did
  const REVIEWS = {
    approve: {
      reject: ['\u201cGenuine return reject kar diya. The whole society group has been informed.\u201d', '\u201cOne star. My chacha knows a lawyer.\u201d', '\u201cNever shopping here again. See you at the next sale.\u201d', '\u201cTags were on! I am tagging you everywhere.\u201d', '\u201cConsumer court jaunga. After lunch.\u201d'],
      escalate: ['Manager: \u201cIske liye mujhe bulaya? Khud karo.\u201d', 'Manager was having lunch. Was.', 'Manager: \u201cSealed hai, time pe hai. Problem kya hai?\u201d']
    },
    reject: {
      approve: ['Head office: \u201cRefund de diya? Salary se katega.\u201d', 'Accounts has sent a very sad email.', 'The refund went through. So did your appraisal.', 'Refund will reflect in 5 to 7 working days. So will the warning letter.'],
      escalate: ['Manager: \u201cRule card pe likha hai. Padho.\u201d', 'Manager came down two floors for this. He took the stairs back angrily.']
    },
    escalate: {
      approve: ['Head office: \u201cYou refunded THAT? Come upstairs.\u201d', 'Fraud team found out from the news.', 'The customer is thrilled. Nobody else is.'],
      reject: ['Customer went straight to the manager. Manager asks why you did not.', '\u201cOne star. Staff refused to call a senior.\u201d', 'Customer has posted a 14-part thread. You are in part 3.']
    },
    timeout: ['\u201cWaited so long that I am reviewing the waiting. One star.\u201d', 'The belt moved on. The customer did not.', '\u201cCounter pe koi hai? Hello?\u201d', '\u201cYour call is important to us.\u201d Apparently not.']
  };
  // result titles by stars (campaign) or score tier (daily, endless)
  const TITLES = [
    ['Brick Refunder', 'The brick got store credit. It is shopping the sale right now.'],
    ['Chalta Hai Clerk', 'Some refunds were correct. The law of averages thanks you.'],
    ['Rulebook Topper', 'You read the fine print. All of it. Voluntarily. Under time pressure.'],
    ['Returns Desk ka Sher', 'Not one brick got past you. Head office wants your photo on the wall, next to the fire exit plan.']
  ];
  const SHUT = ['Counter Band', 'The manager pulled the shutter down himself. He has not done physical work since 2019.'];
  const COACH = [
    'First parcel. Nothing on the rule card is broken, so <b>Approve</b>: swipe it right, or tap the button.',
    'Now match each tile to the rule card. Check <b>Delivered</b> on this one.'
  ];
  // one campaign day per returns counter; numbers live in config.levels
  const DAYS = [
    { place: 'Koramangala, Bengaluru', twist: 'Two rules only. Read the tiles, stamp the parcel.' },
    { place: 'Dadar, Mumbai', twist: 'People are posting bricks back. Something else in the box? Escalate.' },
    { place: 'Lajpat Nagar, Delhi', twist: 'Costly returns need a senior. Price above the limit? Escalate.' },
    { place: 'T. Nagar, Chennai', twist: 'Hygiene memo. Food and Innerwear never come back: Reject.' },
    { place: 'Salt Lake, Kolkata', twist: 'Serial returners. Too many returns this month? Escalate.' },
    { place: 'Hitech City, Hyderabad', twist: 'Big sale day. The belt runs fast and every call pays sale rush points.' },
    { place: 'Chandni Chowk, Delhi', twist: 'Festive week. The return window is longer: read the rule card.' },
    { place: 'BKC, Mumbai', twist: 'Audit day. The price limit has dropped: read the rule card.' },
    { place: 'Andheri, Mumbai', twist: 'Monsoon. Head office keeps sending memos that change the numbers mid-shift.' },
    { place: 'Silk Board, Bengaluru', twist: 'Year-end clearance. Gold audit parcels pay double, and hurt double.' }
  ];
  const UPS = {
    card: ['Laminated rule card', u => '+' + u.seconds + ' s on every parcel'],
    thumb: ['Rubber thumb', u => 'Speed bonus \u00d7' + u.speedMult],
    dial: ['Senior on speed dial', () => 'First mistake of a shift is forgiven'],
    flask: ['Chai flask', u => 'A streak heals ' + u.heal + ' full star'],
    register: ['Streak register', u => 'Streak bonus grows till ' + u.streakCap],
    banner: ['Sale banner', u => 'Closing rush lasts ' + u.rushSeconds + ' s longer']
  };
  const BADGES = [
    ['brick', 'Eent ka Jawab', B => 'Catch ' + B.bricks + ' boxes with something else inside'],
    ['tawa', 'Dosa Detective', () => 'Reject the tawa with half a dosa on it'],
    ['streak', 'Policy ki Jai', B => B.streak + ' correct calls in a row'],
    ['clean', 'Paanch Sitara Counter', () => 'A full shift without one mistake'],
    ['fast', 'Thappa Machine', B => B.parcels + ' parcels in one shift'],
    ['shut', 'Salary Se Katega', () => 'Get your counter shut by the manager'],
    ['audit', 'Audit-proof', B => B.audits + ' head office audit parcels right'],
    ['daily', 'Roz ka Customer', B => 'Play the daily run on ' + B.dailies + ' different days'],
    ['all', 'Tees Maar Clerk', () => 'Three stars on every day. Tees of them.']
  ];
  const MEMO_RULE = { returnDays: 'late', priceLimit: 'pricey', serialReturns: 'serial' };

  const clock = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const num = n => Math.round(n).toLocaleString('en-IN');
  const town = i => DAYS[i].place.split(',')[0];
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const nice = day => Number(day.slice(8)) + ' ' + MONTHS[Number(day.slice(5, 7)) - 1];
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  function seeded(str) {
    let a = 2166136261; for (let i = 0; i < str.length; i++) a = Math.imul(a ^ str.charCodeAt(i), 16777619);
    return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }

  // Saved progress. Anything missing, old or garbage falls back to a fresh desk.
  const KEY = 'g:kal-returns:save';
  const int = (v, hi) => { v = Math.floor(Number(v)); return isFinite(v) ? KV.clamp(v, 0, hi) : 0; };
  function load() {
    let r = KV.store.get(KEY, null); if (!r || typeof r !== 'object' || Array.isArray(r)) r = {};
    const N = DAYS.length, list = (a, hi) => DAYS.map((_, i) => int(Array.isArray(a) ? a[i] : 0, hi));
    const flags = (o, ids) => { const out = {}; ids.forEach(k => { if (o && typeof o === 'object' && o[k] === true) out[k] = true; }); return out; };
    const st = r.stats && typeof r.stats === 'object' ? r.stats : {}, d = r.daily && typeof r.daily === 'object' ? r.daily : {};
    return {
      played: r.played === true, lvl: int(r.lvl, N - 1), stars: list(r.stars, 3), best: list(r.best, 1e7), cash: int(r.cash, 1e7),
      ups: flags(r.ups, Object.keys(UPS)), ach: flags(r.ach, BADGES.map(b => b[0])),
      stats: { bricks: int(st.bricks, 1e6), audits: int(st.audits, 1e6), days: Array.isArray(st.days) ? st.days.filter(x => typeof x === 'string').slice(-5) : [] },
      endless: int(r.endless, 1e8), daily: { day: typeof d.day === 'string' ? d.day : '', best: int(d.best, 1e8) }
    };
  }
  const starTotal = s => s.stars.reduce((a, b) => a + b, 0);
  let retry = null; // set by a failed day or a finished endless / daily run so the shell's button restarts it straight away

  KV.games['kal-returns'] = {
    group: 'kal', name: 'Return Counter', deva: '\u0935\u093e\u092a\u0938\u0940',
    tagline: 'You run the returns desk at ' + STORE + '. Ten counters, ten days, one rule card that keeps growing.',
    how: ['A return rolls in. Match its tiles and the desk check against the rule card.', 'Breaks an Escalate rule? Escalate. Else breaks a Reject rule? Reject. Else approve.', 'Each mistake costs half a star of rating. At 1 star the manager shuts your counter.', 'Clear a day to open the next city. Spend your incentive on desk upgrades.'],
    controls: 'Swipe the parcel left to reject, up to escalate, right to approve. Or tap the buttons, or keys A, S, D.',
    scoreLabel: 'points',
    progress() { const s = load(); return s.played ? 'Day ' + (s.lvl + 1) + ' of ' + DAYS.length + ' \u00b7 ' + starTotal(s) + ' stars' : ''; },
    stars() { return starTotal(load()); },
    create(stage, api) {
      const C = api.config, save = load(), N = DAYS.length;
      const root = KV.el('div', 'kal-returns-root'); stage.appendChild(root);
      const persist = () => KV.store.set(KEY, save);
      const owns = id => !!save.ups[id];
      const endlessOpen = () => save.lvl >= C.endless.unlockLevel || save.stars[C.endless.unlockLevel - 1] > 0;
      let run = null, done = false;
      const queued = retry; retry = null;

      // ---------- the desk: day picker, daily, endless, upgrades, badges ----------
      function showMenu(sel, tab) {
        run = null; root.innerHTML = ''; root.className = 'kal-returns-root kal-returns-menu';
        if (sel == null) sel = save.lvl;
        const L = C.levels[sel], day = today();
                const grid = KV.el('div', 'kal-returns-days');
        DAYS.forEach((d, i) => {
          const open = i <= save.lvl;
          const b = KV.el('button', 'kal-returns-day' + (i === sel ? ' kal-returns-on' : ''), '<b>' + (i + 1) + '</b><span>' + [0, 1, 2].map(k => '<i' + (k < save.stars[i] ? ' class="kal-returns-lit"' : '') + '></i>').join('') + '</span>');
          b.type = 'button'; b.disabled = !open; b.setAttribute('aria-label', 'Day ' + (i + 1) + ', ' + d.place + (open ? ', ' + save.stars[i] + ' of 3 stars' : ', locked'));
          b.addEventListener('click', () => { KV.sfx('tap'); showMenu(i, tab); }); grid.appendChild(b);
        });
        const brief = KV.el('div', 'kal-returns-brief', '<b>Day ' + (sel + 1) + ' \u00b7 ' + DAYS[sel].place + '</b><span>' + DAYS[sel].twist + '</span><small>Stars at ' + L.stars.map(num).join(' / ') + (save.best[sel] ? ' \u00b7 your best ' + num(save.best[sel]) : '') + '</small>');
        const go = KV.el('button', 'btn kal-returns-go', (save.stars[sel] ? 'Replay' : 'Start') + ' Day ' + (sel + 1));
        go.type = 'button'; go.addEventListener('click', () => startRun('day', sel));
        const modes = KV.el('div', 'kal-returns-modes');
        const dailyBest = save.daily.day === day ? save.daily.best : 0;
        const mk = (label, sub, fn, off) => { const b = KV.el('button', 'btn alt', label + '<small>' + sub + '</small>'); b.type = 'button'; b.disabled = !!off; b.addEventListener('click', fn); modes.appendChild(b); };
        mk('Daily run', dailyBest ? 'today\u2019s best ' + num(dailyBest) : 'same parcels for everyone today', () => startRun('daily'));
        mk('Endless shift', endlessOpen() ? (save.endless ? 'best ' + num(save.endless) : 'no clock, belt keeps speeding up') : 'opens after Day ' + C.endless.unlockLevel, () => startRun('endless'), !endlessOpen());
        const got = BADGES.filter(b => save.ach[b[0]]).length;
        const tabs = KV.el('div', 'kal-returns-tabs');
        [['shop', 'Desk upgrades'], ['badges', 'Badges ' + got + '/' + BADGES.length]].forEach(([id, label]) => {
          const b = KV.el('button', id === (tab || 'shop') ? 'kal-returns-on' : '', label); b.type = 'button';
          b.addEventListener('click', () => { KV.sfx('tap'); showMenu(sel, id); }); tabs.appendChild(b);
        });
        const list = KV.el('ul', 'kal-returns-list');
        if (tab === 'badges') BADGES.forEach(([id, name, desc]) => list.appendChild(KV.el('li', save.ach[id] ? 'kal-returns-got' : '', '<span><b>' + name + '</b><small>' + desc(C.badges) + '</small></span><em>' + (save.ach[id] ? 'Earned' : 'Not yet') + '</em>')));
        else Object.keys(UPS).forEach(id => {
          const u = C.upgrades[id], li = KV.el('li', owns(id) ? 'kal-returns-got' : '', '<span><b>' + UPS[id][0] + '</b><small>' + UPS[id][1](u) + '</small></span>');
          if (owns(id)) li.appendChild(KV.el('em', '', 'On desk'));
          else {
            const short = u.cost - save.cash, b = KV.el('button', 'btn', short > 0 ? KV.inr(short) + ' more' : 'Buy ' + KV.inr(u.cost));
            b.type = 'button'; b.disabled = short > 0;
            b.addEventListener('click', () => { if (save.cash < u.cost || owns(id)) return; save.cash -= u.cost; save.ups[id] = true; persist(); KV.sfx('coin'); showMenu(sel, 'shop'); });
            li.appendChild(b);
          }
          list.appendChild(li);
        });
        root.append(grid, brief, go, modes, tabs, list);
      }

      // ---------- one shift ----------
      function startRun(mode, level) {
        const L = mode === 'day' ? C.levels[level] : C[mode], P = Object.assign({}, C.policy, L.policy);
        const rnd = mode === 'daily' ? seeded('returns ' + today()) : Math.random;
        const firstEver = mode === 'day' && level === 0 && !save.played;
        const targets = mode === 'day' ? L.stars : L.tiers;
        const rushSecs = C.rush.seconds + (owns('banner') ? C.upgrades.banner.rushSeconds : 0);
        const auditChance = L.audit || (mode === 'day' && level < C.audit.fromLevel - 1 ? 0 : C.audit.chance);
        const speedBonus = C.score.speedBonus * (owns('thumb') ? C.upgrades.thumb.speedMult : 1);
        const streakCap = owns('register') ? C.upgrades.register.streakCap : C.score.streakCap;
        const heal = owns('flask') ? C.upgrades.flask.heal : C.rating.streakHeal;

        root.innerHTML = ''; root.className = 'kal-returns-root';
        const card = KV.el('div', 'kal-returns-card', '<p class="kal-returns-card-head">Rule card<span></span></p>');
        const cardTip = card.querySelector('span');
        const ruleList = KV.el('ul', 'kal-returns-rules');
        const belt = KV.el('div', 'kal-returns-belt');
        const goal = KV.el('p', 'kal-returns-goal', '<i></i><span></span>'), goalFill = goal.firstChild, goalText = goal.lastChild;
        const intro = mode === 'day' ? '<b>Day ' + (level + 1) + ' \u00b7 ' + town(level) + '.</b> ' + DAYS[level].twist
          : mode === 'daily' ? '<b>Daily run.</b> Same parcels for everyone today. ' + L.secs + ' seconds, all six rules.'
          : '<b>Endless shift.</b> No clock. The belt speeds up until the manager shuts the counter.';
        const log = KV.el('p', 'kal-returns-log kal-returns-ok', intro);
        const actions = KV.el('div', 'kal-returns-actions');
        VERDICTS.forEach(v => {
          const b = KV.el('button', 'btn kal-returns-b-' + v, WORD[v] + '<small>' + SWIPE[v] + '</small>');
          b.type = 'button'; b.addEventListener('click', () => decide(v)); actions.appendChild(b);
        });
        card.appendChild(ruleList); belt.appendChild(goal); root.append(card, belt, log, actions);

        let shift = mode === 'endless' ? Infinity : L.secs, score = 0, streak = 0, bestStreak = 0, rush = false, stars = C.rating.start, closing = false;
        let processed = 0, correct = 0, wrong = 0, timeouts = 0, dealt = 0, bestCatch = null, bricks = 0, audits = 0, tawa = false;
        let forgive = owns('dial') ? C.upgrades.dial.forgive : 0, memoAt = 0, shownGoal = -1, strikes = 99;
        let active = RULES.slice(0, mode === 'endless' ? L.startRules : L.rules);
        let freshRule = mode === 'day' && level > 0 && level < RULES.length - 1 ? active[active.length - 1] : null;
        let force = freshRule ? t => freshRule.test(t, P) : null, freshMemo = false;
        let phase = 'wait', wait = firstEver ? 0.3 : 0.8, cur = null, audit = false, tLeft = 0, tTotal = 1, fill = null, ticketEl = null, ghost = null, drag = null;
        const used = new Set();

        const pick = a => a[Math.floor(rnd() * a.length)];
        function judge(t, pol) {
          pol = pol || P;
          const hits = active.filter(r => r.test(t, pol));
          const rule = hits.find(r => r.verdict === 'escalate') || hits[0] || null;
          return { verdict: rule ? rule.verdict : 'approve', rule };
        }
        const moved = t => judge(t, C.policy).verdict !== judge(t).verdict; // parcels the day's changed numbers decide differently

        function renderRules() {
          ruleList.innerHTML = '';
          cardTip.textContent = freshRule ? (freshMemo ? 'Memo: number changed' : 'New rule') : 'Escalate beats Reject'; cardTip.classList.toggle('kal-returns-tip-new', !!freshRule);
          active.forEach(r => {
            const li = KV.el('li', 'kal-returns-rule kal-returns-v-' + r.verdict + (r === freshRule ? ' kal-returns-new' : ''), '<b>' + WORD[r.verdict].toUpperCase() + '</b>' + r.label(P));
            li.dataset.rule = r.id; ruleList.appendChild(li);
          });
          ruleList.appendChild(KV.el('li', 'kal-returns-rule kal-returns-v-approve', '<b>APPROVE</b>Nothing above is broken'));
        }
        function renderGoal() {
          const i = targets.findIndex(t => score < t), top = i < 0 ? targets[targets.length - 1] : targets[i];
          if (i !== shownGoal && shownGoal >= 0) pulse(goal, 'kal-returns-goal-hit');
          shownGoal = i;
          goalText.textContent = (rush ? 'Sale rush \u00d7' + C.rush.mult + ' \u00b7 ' : '') + (i < 0 ? num(score) + (mode === 'day' ? ' \u00b7 all 3 stars' : ' \u00b7 top title') : num(score) + ' / ' + num(top) + (mode === 'day' ? ' for ' + (i + 1) + (i ? ' stars' : ' star') : ' for \u201c' + TITLES[i + 1][0] + '\u201d'));
          goalFill.style.transform = 'scaleX(' + KV.clamp(score / top, 0, 1) + ')';
        }

        function pickTicket() {
          // day 1 opens with a fixed warm-up: one clean parcel, one late one
          const want = firstEver && dealt === 0 ? 'approve' : null;
          if (firstEver && dealt === 1) force = t => RULES[0].test(t, P);
          const base = t => RULES.filter(r => r.test(t, P)).every(r => active.includes(r)) && (!want || judge(t).verdict === want);
          let fits = t => base(t) && (!force || force(t));
          if (!TICKETS.some(fits)) fits = base;
          else if (!force && !want && L.policy && rnd() < C.boundaryBias && TICKETS.some(t => base(t) && moved(t))) fits = t => base(t) && moved(t);
          let pool = TICKETS.filter(t => fits(t) && !used.has(t));
          if (!pool.length) { TICKETS.filter(fits).forEach(t => used.delete(t)); pool = TICKETS.filter(fits); }
          const byVerdict = {};
          pool.forEach(t => { const v = judge(t).verdict; (byVerdict[v] = byVerdict[v] || []).push(t); });
          const options = VERDICTS.filter(v => byVerdict[v]);
          let roll = rnd() * options.reduce((s, v) => s + C.mix[v], 0), verdict = options[0];
          for (const v of options) { if ((roll -= C.mix[v]) <= 0) { verdict = v; break; } }
          const t = pick(byVerdict[verdict]);
          used.add(t); force = null;
          return t;
        }

        const tile = (key, label, value, unit) => '<span data-f="' + key + '"><b>' + label + '</b><em>' + value + '</em>' + (unit ? '<small>' + unit + '</small>' : '') + '</span>';

        function deal() {
          cur = pickTicket();
          audit = dealt >= 2 && !freshRule && rnd() < auditChance;
          const t = cur, progress = mode === 'endless' ? Math.min(1, processed / L.rampParcels) : 1 - shift / L.secs;
          tTotal = L.time[0] + (L.time[1] - L.time[0]) * progress + (freshRule ? C.newRuleGrace : 0) + (firstEver && dealt < C.warmup.tickets ? C.warmup.extraSeconds : 0) + (owns('card') ? C.upgrades.card.seconds : 0);
          tLeft = tTotal;
          ticketEl = KV.el('div', 'kal-returns-ticket' + (audit ? ' kal-returns-audit' : ''));
          ticketEl.append(
            KV.el('h4', '', t.item),
            KV.el('div', 'kal-returns-facts', tile('price', 'Price', KV.inr(t.price)) + tile('days', 'Delivered', t.days, t.days === 1 ? 'day ago' : 'days ago') + tile('past', 'Returns', t.past, 'this month') + tile('cat', 'Type', t.cat)),
            KV.el('p', 'kal-returns-says', '\u201c' + t.reason + '\u201d'),
            KV.el('p', 'kal-returns-note', '<i>Desk check</i>' + t.note)
          );
          ticketEl.lastChild.dataset.f = 'note';
          if (audit) ticketEl.appendChild(KV.el('span', 'kal-returns-ribbon', 'Head office audit \u00b7 \u00d7' + C.audit.mult));
          const bar = KV.el('div', 'timer', '<i></i>'); fill = bar.firstChild; ticketEl.appendChild(bar);
          ghost = KV.el('div', 'kal-returns-stamp kal-returns-ghost'); ticketEl.appendChild(ghost);
          bindSwipe(ticketEl);
          belt.querySelectorAll('.kal-returns-ticket, .kal-returns-pop').forEach(n => n.remove()); belt.appendChild(ticketEl);
          if (firstEver && dealt < COACH.length) say(COACH[dealt], true);
          else if (audit) say('<b>Head office audit parcel.</b> Right call pays \u00d7' + C.audit.mult + '. Wrong call costs a full star.', true);
          dealt++; phase = 'ticket';
        }

        // Drag the parcel: left reject, right approve, up escalate. A ghost stamp previews the call.
        function swipeVerdict(dx, dy) {
          if (Math.hypot(dx, dy) < C.swipe.preview) return null;
          if (-dy > Math.abs(dx)) return 'escalate';
          if (Math.abs(dx) > Math.abs(dy)) return dx < 0 ? 'reject' : 'approve';
          return null;
        }
        function bindSwipe(el) {
          const move = e => {
            if (!drag || e.pointerId !== drag.id) return;
            const dx = e.clientX - drag.x, dy = Math.min(0, e.clientY - drag.y), v = swipeVerdict(dx, dy);
            el.style.transform = 'translate(' + dx + 'px,' + dy + 'px) rotate(' + (dx * C.swipe.tilt) + 'deg)';
            ghost.textContent = v ? STAMP[v] : ''; ghost.className = 'kal-returns-stamp kal-returns-ghost' + (v ? ' kal-returns-s-' + v : '');
            ghost.style.opacity = v ? KV.clamp(Math.hypot(dx, dy) / C.swipe.commit, 0.25, 1) : 0;
            drag.dx = dx; drag.dy = dy;
          };
          const up = e => {
            if (!drag || e.pointerId !== drag.id) return;
            const v = swipeVerdict(drag.dx, drag.dy), far = Math.hypot(drag.dx, drag.dy) >= C.swipe.commit;
            drag = null; el.classList.remove('kal-returns-drag');
            if (e.type === 'pointerup' && v && far && el === ticketEl && phase === 'ticket') return decide(v);
            ghost.style.opacity = 0; el.style.transform = '';
          };
          el.addEventListener('pointerdown', e => {
            if (phase !== 'ticket' || drag || el !== ticketEl) return;
            drag = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0 };
            el.classList.add('kal-returns-drag');
            try { el.setPointerCapture(e.pointerId); } catch (err) { /* pointer already gone */ }
          });
          el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
        }

        function say(html, good) { log.innerHTML = html; log.className = 'kal-returns-log ' + (good ? 'kal-returns-ok' : 'kal-returns-bad'); }
        function pulse(el, cls) { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }

        // choice is a verdict, or null when the timer ran out
        function decide(choice) {
          if (phase !== 'ticket' || done) return;
          const { verdict, rule } = judge(cur), ok = choice === verdict, el = ticketEl;
          let delta;
          processed++; drag = null; el.classList.remove('kal-returns-drag');
          if (ok) {
            streak++; bestStreak = Math.max(bestStreak, streak); correct++;
            const base = C.score.correct + Math.round(speedBonus * tLeft / tTotal) + Math.min(streak - 1, streakCap) * C.score.streakStep;
            delta = Math.round(base * (rush ? C.rush.mult : 1) * (audit ? C.audit.mult : 1));
            if (cur.cond !== 'ok') bestCatch = cur;
            if (cur.cond === 'wrong') bricks++;
            if (audit) audits++;
            if (cur.item === 'Non-stick tawa') tawa = true;
            if (streak % C.streakChime === 0 && mode !== 'endless') { stars = Math.min(C.rating.start, stars + heal); strikes = Math.ceil((stars - C.rating.min) / C.rating.drop); }
            say(KV.pick(PRAISE) + ' <b>+' + delta + '</b>' + (streak > 1 ? ' \u00b7 streak ' + streak : '') + (audit ? ' \u00b7 audit passed' : rush ? ' \u00b7 sale rush' : ''), true);
            KV.sfx(audit || streak % C.streakChime === 0 ? 'coin' : 'good');
          } else {
            streak = 0;
            if (choice) wrong++; else timeouts++;
            const review = KV.pick(choice ? REVIEWS[verdict][choice] : REVIEWS.timeout), why = '<br>Correct: <b>' + WORD[verdict] + '</b> \u00b7 ' + (rule ? rule.short(P) : 'no rule broken') + '.';
            if (forgive > 0) {
              forgive--; delta = 0;
              say(review + why + ' <b>Senior covered for you.</b> No star lost.', false);
            } else {
              delta = choice ? C.score.wrong : C.score.timeout;
              stars = Math.max(C.rating.min, stars - (audit ? C.audit.drop : C.rating.drop));
              const left = Math.ceil((stars - C.rating.min) / C.rating.drop);
              closing = left <= 0;
              strikes = left;
              say(review + ' <b>' + delta + '</b>' + why + (closing ? ' Counter shut.' : ''), false);
            }
            KV.sfx('bad');
          }
          score = Math.max(0, score + delta);

          // stamp it, point at the rule that decided it, then send the parcel on its way
          ghost.remove();
          el.appendChild(KV.el('div', 'kal-returns-stamp kal-returns-hit kal-returns-s-' + (choice || 'slow'), choice ? STAMP[choice] : 'TOO SLOW'));
          belt.appendChild(KV.el('span', 'kal-returns-pop ' + (ok ? 'kal-returns-ok' : 'kal-returns-bad'), (delta > 0 ? '+' : '') + delta));
          if (!ok) el.style.transform = '';
          el.classList.add('kal-returns-done', ok ? 'kal-returns-out-' + choice : 'kal-returns-wrong');
          pulse(root, ok ? 'kal-returns-flash-ok' : 'kal-returns-flash-bad');

          if (freshRule) freshRule = null;
          if (!closing && mode === 'endless' && processed % L.ruleEvery === 0 && active.length < RULES.length) {
            freshRule = RULES[active.length]; active = active.concat(freshRule);
            const fr = freshRule; freshMemo = false; force = t => fr.test(t, P); KV.sfx('tick');
          } else if (!closing && L.memoEvery && processed % L.memoEvery === 0) {
            // a memo changes one number on the card; the next parcel is one that the change decides differently
            const memo = C.memos[memoAt % C.memos.length], key = Object.keys(memo)[0], r = RULES.find(x => x.id === MEMO_RULE[key]);
            memoAt++;
            if (active.includes(r) && P[key] !== memo[key]) {
              const old = Object.assign({}, P); Object.assign(P, memo);
              freshRule = r; freshMemo = true; force = t => judge(t, old).verdict !== judge(t).verdict; KV.sfx('tick');
            }
          }
          renderRules();
          if (rule) {
            const f = el.querySelector('[data-f="' + rule.field + '"]');
            if (f) f.classList.add(ok ? 'kal-returns-why' : 'kal-returns-missed');
            if (!ok) pulse(ruleList.querySelector('[data-rule="' + rule.id + '"]'), 'kal-returns-missed');
          }
          renderGoal();
          phase = 'wait'; wait = ok ? C.stampSeconds : C.wrongSeconds;
        }

        function finish() {
          if (done) return; done = true;
          const final = Math.round(score), day = today(), shut = closing && mode !== 'endless';
          const tier = targets.filter(t => final >= t).length, st = mode === 'day' ? (shut ? 0 : tier) : null;
          const pay = Math.round(final * C.pay.rate) + (st || 0) * C.pay.perStar;
          const notes = [], firstClear = mode === 'day' && st > 0 && !save.stars[level];
          save.played = true; save.cash += pay;
          save.stats.bricks += bricks; save.stats.audits += audits;
          if (mode === 'day') {
            notes.push(shut ? 'Manager shut your counter with ' + clock(shift) + ' left.' : st ? 'Shift cleared at ' + town(level) + '.' : 'Shift over, target missed.');
            if (!shut && st < 3) notes.push(num(targets[st] - final) + ' short of ' + (st + 1) + (st ? ' stars.' : ' star.'));
            save.stars[level] = Math.max(save.stars[level], st); save.best[level] = Math.max(save.best[level], final);
            if (st > 0 && level === save.lvl && level < N - 1) save.lvl++;
            if (firstClear && level + 1 === C.endless.unlockLevel) notes.push('Endless shift unlocked.');
          } else if (mode === 'daily') {
            if (save.daily.day !== day) save.daily = { day, best: 0 };
            notes.push(final > save.daily.best && save.daily.best ? 'New daily best, was ' + num(save.daily.best) + '.' : save.daily.best > final ? num(save.daily.best - final) + ' short of today\u2019s best.' : 'Daily run done. New parcels tomorrow.');
            save.daily.best = Math.max(save.daily.best, final);
            if (!save.stats.days.includes(day)) save.stats.days.push(day);
          } else {
            notes.push(final > save.endless && save.endless ? 'New endless best, was ' + num(save.endless) + '.' : save.endless > final ? num(save.endless - final) + ' short of your best.' : 'Counter shut after ' + processed + ' parcels.');
            save.endless = Math.max(save.endless, final);
          }
          const earned = {
            brick: save.stats.bricks >= C.badges.bricks, tawa, streak: bestStreak >= C.badges.streak, clean: mode !== 'endless' && !shut && wrong + timeouts === 0 && processed >= 8,
            fast: processed >= C.badges.parcels, shut: closing, audit: save.stats.audits >= C.badges.audits, daily: save.stats.days.length >= C.badges.dailies, all: save.stars.every(s => s === 3)
          };
          const fresh = BADGES.filter(b => earned[b[0]] && !save.ach[b[0]]);
          fresh.forEach(b => { save.ach[b[0]] = true; });
          notes.push('Incentive +' + KV.inr(pay) + '.');
          const nextUp = Object.keys(UPS).filter(id => !owns(id)).sort((a, b) => C.upgrades[a].cost - C.upgrades[b].cost)[0];
          if (nextUp) notes.push(save.cash >= C.upgrades[nextUp].cost ? 'You can afford the ' + UPS[nextUp][0].toLowerCase() + '.' : KV.inr(C.upgrades[nextUp].cost - save.cash) + ' more for the ' + UPS[nextUp][0].toLowerCase() + '.');
          if (fresh.length) notes.push('Badge earned: ' + fresh.map(b => b[1]).join(', ') + '.');
          if (bestCatch && notes.length < 4) notes.push('Catch of the shift: the ' + bestCatch.item.toLowerCase() + '.');
          persist();
          const [title, blurb] = shut ? SHUT : TITLES[mode === 'day' ? st : tier];
          const failed = mode === 'day' && !st;
          if (mode !== 'day' || failed) retry = { mode, level };
          const res = {
            score: final, display: num(final), title, blurb, note: notes.join(' '),
            sub: mode === 'day' ? 'Day ' + (level + 1) + ' of ' + N + ' \u00b7 ' + town(level) : mode === 'daily' ? 'Daily run \u00b7 ' + nice(day) : 'Endless shift',
            nextLabel: failed ? 'Retry Day ' + (level + 1) : mode === 'endless' ? 'Another endless shift' : mode === 'daily' ? 'Run the daily again' : level < N - 1 ? 'Next: Day ' + (level + 2) + ', ' + town(level + 1) : 'Back to the desk',
            stats: [['Returns handled', processed], ['Correct calls', correct], ['Wrong or too slow', wrong + timeouts], ['Best streak', bestStreak]]
          };
          if (st != null) res.stars = st;
          api.end(res);
        }

        function tick(dt) {
          if (done) return;
          if (phase === 'ticket' || dealt) shift -= dt;
          if (!rush && (L.rushAll || shift <= rushSecs) && shift > 0) {
            rush = true; root.classList.add('kal-returns-rush'); renderGoal(); if (!L.rushAll) KV.sfx('coin');
          }
          if (phase === 'ticket') {
            const before = Math.ceil(tLeft);
            tLeft -= dt; fill.style.transform = 'scaleX(' + Math.max(0, tLeft / tTotal) + ')';
            if (tLeft <= C.hurrySeconds) { ticketEl.classList.add('kal-returns-hurry'); if (Math.ceil(tLeft) < before && tLeft > 0) KV.sfx('tick'); }
            if (tLeft <= 0) decide(null);
          } else if ((wait -= dt) <= 0) { if (closing) return finish(); if (shift > 0) deal(); }
          api.hud([mode === 'endless' ? ['Parcels', processed] : ['Shift left', clock(shift), shift <= 10], ['Score', num(score)], [strikes <= C.rating.warnStrikes ? (strikes === 1 ? 'Last strike' : strikes + ' strikes left') : 'Rating', stars.toFixed(1) + ' / 5', stars <= C.rating.warnAt]]);
          if (shift <= 0) finish();
        }

        renderRules(); renderGoal();
        run = { tick, decide };
      }

      const keys = KV.keys(k => { if (run && KEYS[k]) run.decide(KEYS[k]); });
      const loop = KV.loop(dt => {
        if (run) run.tick(dt);
        else api.hud([['Day', (save.lvl + 1) + ' of ' + N], ['Stars', starTotal(save) + ' / ' + N * 3], ['Incentive', KV.inr(save.cash)]]);
      });
      if (!save.played) startRun('day', 0);
      else if (queued) startRun(queued.mode, queued.level);
      else showMenu();
      return { destroy() { loop.stop(); keys.dispose(); run = null; done = true; } };
    }
  };
})();
