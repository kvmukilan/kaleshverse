window.KV_CONFIG['kal-locality'] = {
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
KV.stretch(KV_CONFIG['kal-locality'], KV_CONFIG.site.readPace, [
  'seconds.*', 'reactSeconds', 'reveal.boardSeconds'
]);

(function () {
  const KV = window.KV;
  let fresh = null;   // the stamp earned by the last result, so the book can highlight it once

  // Bengaluru questions. a: answer, r: reaction, to: localities it points at, strongest first
  const QUAD = [
    { q: 'How do you get to work?', opts: [
      { a: 'Metro. One hand on the pole, one on reels.', r: 'Green Line regular. Your thumb never rests.', to: ['jayanagar', 'malleshwaram', 'basavanagudi'] },
      { a: 'Office cab. Window seat. Guaranteed nap.', r: 'Ninety minutes of sleep on company time. Respect.', to: ['ecity', 'whitefield', 'hebbal'] },
      { a: 'Bike, through gaps that do not exist', r: 'On the service road, physics is only a suggestion.', to: ['marathahalli', 'hsr', 'koramangala'] },
      { a: 'I walk. Everything is 500 metres away.', r: 'And you mention it in every single conversation.', to: ['indiranagar', 'koramangala', 'hsr'] }
    ] },
    { q: 'It is Saturday. What is the plan?', opts: [
      { a: 'Cafe, then another cafe, then a rooftop', r: 'Three venues, one outfit, zero savings.', to: ['indiranagar', 'koramangala'] },
      { a: 'Dosa at 7 am, back in bed by 10', r: 'Peak efficiency. The day is already a success.', to: ['basavanagudi', 'malleshwaram'] },
      { a: 'Laundry, groceries and one pitch deck', r: 'Hustle, but with fabric softener.', to: ['hsr', 'marathahalli', 'koramangala'] },
      { a: 'The mall. It has AC and parking.', r: 'Three hours of walking, one pair of socks bought.', to: ['whitefield', 'hebbal', 'ecity'] }
    ] },
    { q: 'Coffee order?', opts: [
      { a: 'Filter coffee, steel tumbler, standing up', r: '\u20b915, and sitting down would only ruin it.', to: ['malleshwaram', 'basavanagudi'] },
      { a: 'Cold brew with oat milk, thanks', r: '\u20b9340. It costs a lunch and you regret nothing.', to: ['indiranagar', 'koramangala', 'hsr'] },
      { a: 'Whatever the office machine gives. Free hai.', r: 'It is brown and it is hot. Good enough.', to: ['ecity', 'marathahalli', 'whitefield'] },
      { a: 'Whichever one I can grab before a flight', r: 'You have a favourite boarding gate, do you not.', to: ['hebbal', 'whitefield'] }
    ] },
    { q: 'It just started raining. You\u2026', opts: [
      { a: 'Make bajji and chai, sit on the balcony', r: 'The only correct answer, honestly.', to: ['jayanagar', 'malleshwaram'] },
      { a: 'Open Rasta Maps and sigh at the red lines', r: 'Dark red. Maroon, even. 4 km, 58 minutes.', to: ['marathahalli', 'hebbal', 'ecity'] },
      { a: 'Declare work from home on the team chat', r: 'Sent before the second drop landed.', to: ['whitefield', 'ecity', 'hsr'] },
      { a: 'Order in and tip the delivery rider well', r: 'Good tipper. The city needs more of you.', to: ['hsr', 'koramangala', 'indiranagar'] }
    ] },
    { q: 'What rent is \u201creasonable\u201d for a 2BHK?', opts: [
      { a: 'Rent? Thatha built this house in 1974.', r: 'Generational wealth is a jackfruit tree in the yard.', to: ['basavanagudi', 'jayanagar'] },
      { a: '\u20b948k, but I can walk to my co-working desk', r: 'A desk you also pay rent for. Beautiful.', to: ['hsr', 'koramangala', 'indiranagar'] },
      { a: '\u20b965k for a lake view. The lake is seasonal.', r: 'In summer it is a lovely field view.', to: ['hebbal', 'whitefield'] },
      { a: '\u20b922k, with a balcony and total silence', r: 'Everyone is jealous, until they check the distance.', to: ['ecity', 'marathahalli'] }
    ] },
    { q: 'A friend says \u201clet us meet\u201d. You reply\u2026', opts: [
      { a: '\u201cCome to my side. I do not cross the flyover.\u201d', r: 'Boundaries. Literal, geographical boundaries.', to: ['indiranagar', 'koramangala'] },
      { a: '\u201cSure. I will start now and reach by dinner.\u201d', r: 'Same city, technically. Different time zone.', to: ['whitefield', 'ecity', 'hebbal'] },
      { a: '\u201cJust come home, Amma has made lunch.\u201d', r: 'Nobody has ever said no to this.', to: ['malleshwaram', 'jayanagar', 'basavanagudi'] },
      { a: '\u201cSending a calendar invite. 30 minutes okay?\u201d', r: 'Agenda attached. Friendship is item three.', to: ['hsr', 'marathahalli', 'koramangala'] }
    ] },
    { q: 'What is the next table talking about?', opts: [
      { a: 'Their seed round, loudly', r: 'Pre-revenue, post-confidence.', to: ['koramangala', 'hsr', 'indiranagar'] },
      { a: 'Which PG has the better dinner menu', r: 'Wednesday is egg curry day. This matters.', to: ['marathahalli', 'ecity'] },
      { a: 'Whose son has moved to which country', r: 'With full visa status, as a courtesy.', to: ['jayanagar', 'malleshwaram'] },
      { a: 'How quickly they reached the airport', r: '\u201c22 minutes at 4 am\u201d is a full personality.', to: ['hebbal', 'whitefield'] }
    ] },
    { q: 'What gets you up at 6 am on a Sunday?', opts: [
      { a: 'Flowers and vegetables before the rush', r: 'Bargained for the coriander and won.', to: ['malleshwaram', 'basavanagudi'] },
      { a: 'A walk in Lalbagh, then the dosa queue', r: 'The walk is only there to justify the butter.', to: ['basavanagudi', 'jayanagar'] },
      { a: 'Cycling by the lake in full racing gear', r: 'Twelve kilometres, forty photos.', to: ['hebbal', 'hsr', 'whitefield'] },
      { a: 'Nothing. Absolutely nothing.', r: 'Saturday night answered this one for you.', to: ['koramangala', 'indiranagar', 'marathahalli'] }
    ] },
    { q: 'The auto anna says \u201cmeter mele fifty\u201d. You\u2026', opts: [
      { a: 'Say \u201cmeter haaki, anna\u201d, then pay the fifty', r: 'A full negotiation, lost in under ten seconds.', to: ['koramangala', 'indiranagar', 'hsr'] },
      { a: 'Open Chalo Cabs and get cancelled thrice', r: '\u201cDriver is finishing a trip nearby.\u201d Sure he is.', to: ['marathahalli', 'whitefield', 'hebbal'] },
      { a: 'Bargain in Kannada and win', r: 'Local discount unlocked. He also knows your uncle.', to: ['basavanagudi', 'malleshwaram'] },
      { a: 'Walk to the stop. The AC bus will come.', r: 'Faith, patience and a monthly pass.', to: ['ecity', 'hebbal', 'marathahalli'] }
    ] },
    { q: 'Your \u201c10-minute\u201d order is on the way. It is\u2026', opts: [
      { a: 'One coriander bunch and a phone charger', r: 'Chota Basket fee \u20b935, coriander \u20b912. No regrets.', to: ['hsr', 'marathahalli', 'koramangala'] },
      { a: 'Nothing. I walk to the same shop since 2003.', r: 'The shopkeeper keeps your account in a notebook.', to: ['jayanagar', 'basavanagudi'] },
      { a: 'Sourdough and something fermented', r: 'Your fridge has more jars than food.', to: ['indiranagar', 'whitefield'] },
      { a: 'Ten minutes? Out here the app says 45.', r: 'The rider calls twice. You go down to the gate.', to: ['ecity', 'hebbal', 'whitefield'] }
    ] },
    { q: 'How do you give directions to your house?', opts: [
      { a: '\u201cOpposite the big tree. Ask anyone.\u201d', r: 'No door number needed. The tree is the landmark.', to: ['basavanagudi', 'malleshwaram'] },
      { a: '\u201cTower C, gate 2, tell security my flat.\u201d', r: 'Then an app approval, an OTP and a visitor slip.', to: ['whitefield', 'hebbal', 'ecity'] },
      { a: '\u201cAbove the cafe that used to be a cafe.\u201d', r: 'It will be a third cafe by the time they arrive.', to: ['indiranagar', 'koramangala'] },
      { a: '\u201cService road, then call me. No, the other one.\u201d', r: 'Live location shared. Still lost.', to: ['marathahalli', 'hsr', 'ecity'] }
    ] },
    { q: 'What is your area group fighting about?', opts: [
      { a: 'Who parked in front of whose gate', r: '\u201cTyres will be deflated\u201d has been said, politely.', to: ['jayanagar', 'malleshwaram', 'indiranagar'] },
      { a: 'Tanker timings and whose turn it is', r: 'Kaveri water is a rumour here. The tanker is real.', to: ['marathahalli', 'whitefield', 'ecity'] },
      { a: 'Clubhouse booking for a birthday party', r: 'Forty-seven messages. One slot. No survivors.', to: ['hebbal', 'whitefield', 'ecity'] },
      { a: 'Flatmate needed: \u201cveg preferred, chill vibes\u201d', r: 'Rent split to the rupee, on an app, by midnight.', to: ['hsr', 'marathahalli', 'koramangala'] }
    ] },
    { q: 'Dinner tonight is\u2026', opts: [
      { a: 'Curd rice at home, by 8', r: 'With pickle. Asleep before the group chat wakes up.', to: ['malleshwaram', 'jayanagar', 'basavanagudi'] },
      { a: 'A new place: small plates, large bill', r: 'Six plates, four bites each, \u20b93,400 for two.', to: ['indiranagar', 'koramangala'] },
      { a: 'Biryani at 1 am from Bhookh Express', r: 'Ordered at 12:40. The \u201cquick sync\u201d ran long.', to: ['koramangala', 'hsr', 'marathahalli'] },
      { a: 'Tech park food court, token number 87', r: 'A tray, a token and a fifteen-minute wait.', to: ['ecity', 'whitefield', 'hebbal'] }
    ] },
    { q: 'A cousin is visiting. Where do you take them?', opts: [
      { a: 'Gandhi Bazaar, then Bugle Rock, then more dosa', r: 'Three stops, 600 metres, two breakfasts.', to: ['basavanagudi'] },
      { a: 'The 4th Block complex. Everything is there only.', r: '\u201cWhy go anywhere else?\u201d Asked sincerely.', to: ['jayanagar'] },
      { a: 'Sampige Road: flowers, silk and one more coffee', r: 'They leave with jasmine and a steel filter.', to: ['malleshwaram'] },
      { a: 'A brewery with a two-hour wait', r: '\u201cTable for six? 9:45.\u201d You said okay.', to: ['whitefield', 'indiranagar', 'koramangala'] }
    ] },
    { q: 'What jams your road every single time?', opts: [
      { a: 'Kadlekai Parishe. Groundnuts till the horizon.', r: 'You complain every year and still buy two kilos.', to: ['basavanagudi'] },
      { a: 'Friday night. Every Friday night.', r: 'Valet queue from the pub to your gate.', to: ['koramangala', 'indiranagar'] },
      { a: 'Two drops of rain and the underpass is a lake', r: 'The office cab has become a ferry.', to: ['hebbal', 'marathahalli', 'whitefield'] },
      { a: 'Metro work. Barricades since I can remember.', r: '\u201cInconvenience regretted.\u201d Since 2019.', to: ['hsr', 'marathahalli', 'ecity'] }
    ] }
  ];

  const DUO = [
    { q: 'Breakfast?', opts: [
      { a: 'Benne masala dosa at a standing counter', r: 'Butter is a food group. Everyone knows.', to: ['basavanagudi', 'malleshwaram'] },
      { a: 'Avocado toast, and we call it brunch', r: '\u20b9480 for toast. Lovely plating, though.', to: ['koramangala', 'indiranagar', 'whitefield'] }
    ] },
    { q: 'Sunday escape?', opts: [
      { a: 'Nandi Hills sunrise. Leave at 4 am.', r: 'You and nine thousand others had the same idea.', to: ['hebbal', 'malleshwaram', 'jayanagar'] },
      { a: 'Sleep. My bed is the getaway.', r: 'Zero traffic on this route.', to: ['marathahalli', 'hsr', 'ecity'] }
    ] },
    { q: 'Monday, 9 am. Where are you?', opts: [
      { a: 'ORR. 2 km done in the last 40 minutes.', r: 'You know every hoarding near Tin Factory by heart.', to: ['marathahalli', 'whitefield', 'hebbal'] },
      { a: 'On a call from bed, camera off', r: '\u201cCan you all see my screen?\u201d Thankfully, no.', to: ['hsr', 'koramangala', 'ecity'] }
    ] },
    { q: 'Evening walk?', opts: [
      { a: 'Same park, same bench, same friends', r: 'Laughing club at 6, gossip by 6:15.', to: ['jayanagar', 'basavanagudi', 'hebbal'] },
      { a: 'From my desk to the pantry and back', r: 'Step count 412. Snack count 3.', to: ['ecity', 'marathahalli', 'whitefield'] }
    ] },
    { q: 'Your Kannada?', opts: [
      { a: 'Fluent, and I will fix yours kindly', r: 'Swalpa patience, lots of pride.', to: ['malleshwaram', 'jayanagar', 'basavanagudi'] },
      { a: '\u201cSwalpa adjust maadi\u201d and \u201coota aaytha?\u201d', r: 'Two phrases, used with full confidence.', to: ['koramangala', 'hsr', 'whitefield'] }
    ] },
    { q: 'Parking?', opts: [
      { a: 'My own slot, flat number painted on it', r: 'And a laminated notice for anyone who dares.', to: ['whitefield', 'ecity', 'hebbal'] },
      { a: 'Circle for ten minutes, then half on the footpath', r: 'The towing van knows your number plate.', to: ['indiranagar', 'koramangala', 'jayanagar'] }
    ] },
    { q: 'Power cut. You\u2026', opts: [
      { a: 'Did not notice. The generator kicked in.', r: 'Maintenance is \u20b97,500 a month for this exact moment.', to: ['whitefield', 'hebbal', 'ecity'] },
      { a: 'Step out. The whole street is already there.', r: 'Best conversations of the week, by candlelight.', to: ['malleshwaram', 'jayanagar', 'marathahalli'] }
    ] },
    { q: 'A friend needs a 5 am airport drop.', opts: [
      { a: '\u201cEasy. I will even come in for coffee.\u201d', r: 'Back home before the milk arrives.', to: ['hebbal', 'malleshwaram', 'indiranagar'] },
      { a: '\u201cLove you, but take the airport bus.\u201d', r: 'From your side it is an inter-state trip.', to: ['ecity', 'hsr', 'marathahalli'] }
    ] },
    { q: 'Friday night?', opts: [
      { a: 'A pub on 12th Main. The wait is 45 minutes.', r: 'You wait on the footpath, in your best shoes.', to: ['indiranagar'] },
      { a: 'Terrace party. Someone has brought a guitar.', r: 'The neighbours\u2019 group has been informed. By the neighbours.', to: ['koramangala', 'hsr'] }
    ] }
  ];

  // Compact form for the other cities: [question, [answer, reaction, 'keys strongest first'], ...]
  const MUM_Q = [
    ['How do you get to work?',
      ['Fast local. Fixed door, fixed gang.', 'The fourth seat is a negotiation, not a right.', 'borivali dadar thane'],
      ['Metro. It has AC and I have dignity again.', 'You still stand like it is a local. Habit.', 'ghatkopar andheri'],
      ['Cab on the Sea Link. Toll is a lifestyle cost.', 'Window down for exactly eight minutes of joy.', 'bandra parel colaba'],
      ['I walk. The office is inside my township.', 'Your commute is one lift and one signal.', 'powai parel chembur']],
    ['It is Sunday evening. Where are you?',
      ['Carter Road, pretending to jog', 'Three rounds, two coffees, one very famous dog spotted.', 'bandra'],
      ['Marine Drive, sitting on the wall', 'Sea, breeze and one man selling chana. Perfect.', 'colaba dadar'],
      ['By the lake or the national park. Proper air.', 'You sent a photo captioned \u201cthis is also Mumbai\u201d.', 'borivali thane powai'],
      ['The mall. All of us. The entire family.', 'Food court table hunted like a fast-local seat.', 'ghatkopar chembur thane']],
    ['Monsoon has arrived. You\u2026',
      ['Check if trains are running, then leave anyway', 'Water on the tracks, spirit at 100 percent.', 'chembur dadar borivali'],
      ['Work from home. JVLR is a river today.', 'Laptop, chai and a window full of grey.', 'powai andheri'],
      ['Go to the sea face to get hit by a wave', 'Soaked, happy and holding a bhutta.', 'colaba bandra'],
      ['Order vada pav and bhajiya for the whole floor', 'Rain is a food festival with a weather warning.', 'parel ghatkopar dadar']],
    ['What rent is \u201creasonable\u201d for a 1BHK?',
      ['Rent? It is pagdi. Do not ask more questions.', '1974 prices, 1924 plumbing.', 'colaba dadar'],
      ['\u20b975k, but the sea is technically visible', 'From the bathroom window, on tiptoe. Sea-facing.', 'bandra parel'],
      ['\u20b932k for a 2BHK with a lake nearby', 'Town people have gone quiet.', 'thane borivali'],
      ['\u20b945k, split three ways with strugglers', 'One of you will be famous. Two will pay the light bill.', 'andheri powai ghatkopar']],
    ['A friend says \u201clet us meet\u201d. You reply\u2026',
      ['\u201cCome to Bandra only. Everything is here.\u201d', 'It is. Parking is not.', 'bandra'],
      ['\u201cTown? Too far. Send photos.\u201d', 'You last crossed Mahim two years ago.', 'borivali thane andheri'],
      ['\u201cMeet at Dadar. Equally bad for everyone.\u201d', 'The only fair answer in this city.', 'dadar chembur'],
      ['\u201cAfter 8. I will come straight from office.\u201d', 'You arrived at 9:40 with a laptop bag.', 'parel powai ghatkopar']],
    ['Street food order?',
      ['Vada pav, dry chutney, one fried chilli', '\u20b920 and it beats every burger in the city.', 'dadar borivali'],
      ['Cheese burst pizza dosa. Do not judge me.', 'More cheese than batter. This is science.', 'ghatkopar chembur'],
      ['Pani puri, but only from my guy', 'He knows your spice level and your office gossip.', 'chembur andheri thane'],
      ['Something small, plated, with microgreens', '\u20b9640 and still hungry. Vada pav after.', 'parel bandra colaba']],
    ['What is the next table talking about?',
      ['An audition, a pilot and a \u201cbig banner\u201d', 'It is \u201calmost confirmed\u201d. Since March.', 'andheri bandra'],
      ['Redevelopment: when, which builder, how many extra feet', 'The society meeting is in its ninth year.', 'chembur dadar ghatkopar'],
      ['Appraisals, and which tower has better coffee', 'Lanyard still on at dinner.', 'parel powai'],
      ['How the club is not what it used to be', 'Said from the same cane chair since 1988.', 'colaba']],
    ['How do you give directions to your house?',
      ['\u201cEast or West? First tell me that.\u201d', 'The most important question in the suburbs.', 'ghatkopar andheri borivali'],
      ['\u201cTake the freeway. I am 20 minutes from town.\u201d', 'You say this at every single party.', 'chembur'],
      ['\u201cIt is a township. Tell the gate my wing.\u201d', 'Then a second gate. Then a third.', 'powai thane'],
      ['\u201cJust say the building name. The taxi knows.\u201d', 'Kaali-peeli navigation: never wrong.', 'colaba dadar bandra']],
    ['What jams your road every time?',
      ['Bridge work. It opens \u201cnext month\u201d.', 'It has been next month for four years.', 'parel andheri'],
      ['Ghodbunder Road. Just, Ghodbunder Road.', 'A truck broke down. A truck always breaks down.', 'thane borivali'],
      ['A film shoot, vanity van parked sideways', 'You slowed down to check who it was.', 'bandra andheri'],
      ['Tourists, taxis and everyone going to the Gateway', 'Your traffic island is a monument.', 'colaba']],
    ['It is 11:30 pm. You are\u2026',
      ['On the last fast local, half asleep, fully standing', 'You will wake up exactly at your station. Mumbai magic.', 'borivali thane'],
      ['At a bar in an old mill compound', 'The bill arrived. Everyone looked at their phones.', 'parel bandra'],
      ['Eating bhurji pav outside the station', 'Butter level: unreasonable. Mood: fixed.', 'ghatkopar chembur dadar'],
      ['Still on a call with the US team', 'The lake outside is asleep. You are not.', 'powai andheri']],
    ['Weekend getaway?',
      ['Lonavala. Along with the rest of the city.', 'Three hours in the ghat for one plate of bhajiya.', 'thane chembur powai'],
      ['Alibaug, by ferry from the Gateway', 'You said \u201clet us do this more often\u201d. Again.', 'colaba parel bandra'],
      ['The national park at 6 am', 'A leopard has seen you. You have not seen it.', 'borivali'],
      ['Sleep. The week had ten commutes in it.', 'Return journeys count double.', 'andheri ghatkopar dadar']]
  ];
  const MUM_D = [
    ['Train or cab?',
      ['Train. Faster, cheaper, character-building.', 'Your elbows are registered weapons.', 'dadar borivali ghatkopar'],
      ['Cab. I have suffered enough.', 'Surge 1.8x and you still said yes.', 'bandra colaba parel']],
    ['Sea view or lake view?',
      ['Sea. Even a slice of it.', 'Salt on the grills, pride in the heart.', 'dadar colaba bandra'],
      ['Lake. Calm, green, mosquitoes included.', 'Evening walk sorted for life.', 'powai thane']],
    ['Breakfast?',
      ['Misal pav, extra tarri, sweat on the forehead', 'Nose running, soul smiling.', 'thane dadar chembur'],
      ['Eggs at a cafe with a queue', 'Forty-five minutes for a table. For eggs.', 'andheri bandra parel']],
    ['The flat?',
      ['Tiny, old, ten minutes from everything', 'You can cook, shower and open the door from one spot.', 'chembur dadar colaba'],
      ['Big, new, one hour from everyone', 'Friends visit once and discuss the commute for a year.', 'thane borivali powai']],
    ['Your Marathi?',
      ['Fluent. Chal, bas, zhala.', 'The vegetable vendor gives you the real price.', 'dadar thane borivali'],
      ['\u201cKay zhala\u201d and \u201cthoda thoda\u201d', 'Said with a smile. It works.', 'andheri powai bandra']],
    ['Friday night?',
      ['Khau galli run with the full gang', 'Seven stalls, one stomach, no regrets.', 'ghatkopar chembur borivali'],
      ['Rooftop with a cover charge', 'The DJ played one old song and everyone screamed.', 'parel bandra andheri']]
  ];

  const DEL_Q = [
    ['How do you get to work?',
      ['Metro. I know which coach stops at the escalator.', 'Rajiv Chowk interchange: survived, again.', 'dwarka rohini cp'],
      ['My own car. Alone. AC on full.', 'One person, five seats, forty minutes of horn.', 'gurgaon saket noida'],
      ['Rickshaw, through a lane no car can enter', 'Bhaiya took a shortcut through somebody\u2019s shop.', 'chandni karolbagh lajpat'],
      ['Expressway, till the toll booth of sadness', 'Fast lane is slow. Slow lane is parked.', 'noida gurgaon']],
    ['Winter Sunday. Your plan?',
      ['Dhoop, moongfali and a park bench', 'Peels in a paper cone. Peak Delhi.', 'rohini dwarka lajpat'],
      ['Brunch, then photos near a ruin', 'You stood by a 700-year-old wall for the light.', 'saket hauzkhas'],
      ['Nihari or bedmi puri before 9 am', 'The queue was forty people. Worth it.', 'chandni karolbagh'],
      ['A slow walk around the Inner Circle', 'Bought three books off the pavement. Read none.', 'cp']],
    ['Shopping means\u2026',
      ['Bargaining from \u20b91,200 down to \u20b9350', 'You walked away twice. He called you back twice.', 'lajpat karolbagh'],
      ['The mall. Fixed price, free AC.', 'Bought nothing. Ate at the food court. Success.', 'saket gurgaon noida'],
      ['Wholesale. Why buy one when you can buy twelve?', 'Twelve of them, for the \u201cwhole family\u201d.', 'karolbagh chandni'],
      ['One designer store behind a blue door', 'No price tags. You asked and regretted it.', 'hauzkhas']],
    ['What is the fight in your area?',
      ['Parking. It is always parking.', '\u201cYeh meri jagah hai\u201d was said by all six parties.', 'lajpat karolbagh rohini'],
      ['Whose society has the better clubhouse', 'The pool is closed for maintenance. Both pools.', 'gurgaon noida dwarka'],
      ['Loud music after midnight', 'The bar says it is \u201cacoustic night\u201d.', 'hauzkhas saket'],
      ['Which shop is the real, original one', 'There are four. All say \u201casli\u201d. All since 1872.', 'chandni']],
    ['The air is \u201csevere\u201d today. You\u2026',
      ['Three purifiers and a work-from-home mail', 'Your flat hums like a spaceship.', 'noida gurgaon saket'],
      ['Chai at the stall as usual. Har saal ka hai.', 'Lungs of steel, heart of gold.', 'karolbagh chandni rohini'],
      ['Mask on, metro, life goes on', 'You can not see the next pillar. You go anyway.', 'dwarka cp lajpat'],
      ['Book tickets to the hills. Immediately.', 'So did everyone else. See you in the jam.', 'saket hauzkhas']],
    ['A friend says \u201clet us meet\u201d. You reply\u2026',
      ['\u201cCP. It is central for everyone.\u201d', 'Nobody found parking. Everybody came.', 'cp'],
      ['\u201cCome to my side, the border jam is unreal.\u201d', 'Two cities, one toll, zero motivation.', 'gurgaon noida'],
      ['\u201cGhar aa ja. Mummy is making rajma chawal.\u201d', 'Nobody has ever refused this.', 'rohini dwarka lajpat'],
      ['\u201cThat new place in the village. 9 pm?\u201d', 'You reached at 10:15. Table gone.', 'hauzkhas saket']],
    ['Late night food?',
      ['Paratha, white butter, no discussion', 'One is a meal. You had three.', 'chandni karolbagh'],
      ['Momos with the chutney that hurts', 'Steamed, fried or tandoori? You said \u201call\u201d.', 'lajpat rohini dwarka'],
      ['Butter chicken delivered at 1 am', 'The Bhookh Express rider knows your tower.', 'noida gurgaon saket'],
      ['Kebab rolls outside the bar', 'The best part of the night, honestly.', 'hauzkhas cp']],
    ['How do you give directions to your house?',
      ['\u201cSector 11, Pocket 4, second gate, call me.\u201d', 'They are at Pocket 4 of the wrong sector.', 'rohini dwarka noida'],
      ['\u201cTower name, then security will call up.\u201d', 'Entry pass, photo and a sticker for the car.', 'gurgaon noida'],
      ['\u201cLeave the car. Walk in. Ask for me by name.\u201d', 'The whole lane knows which house.', 'chandni karolbagh'],
      ['\u201cBehind the deer park, the lane with the cafes\u201d', 'Rasta Maps gave up at the last turn.', 'hauzkhas saket lajpat']],
    ['Your ride?',
      ['Big. White. Slightly too big for the lane.', 'Never been off-road. Has been on a divider.', 'rohini gurgaon saket'],
      ['Scooter. It goes where your car only dreams.', 'Parked inside the shop.', 'karolbagh chandni lajpat'],
      ['Metro card with auto top-up', 'Your car is a blue line.', 'dwarka cp'],
      ['Cab on the app, with a speech about surge', 'Three cancelled. The fourth asked \u201ckahan jaana hai?\u201d', 'noida saket hauzkhas']],
    ['What is the next table talking about?',
      ['A wedding with nine functions', 'Venue is a farmhouse. Budget is a rumour.', 'karolbagh lajpat rohini'],
      ['Circle rates, builder floors and a \u201csure shot\u201d plot', 'Bhaisaab knows a dealer.', 'dwarka noida gurgaon'],
      ['An art opening none of them understood', '\u201cVery layered,\u201d said all three.', 'cp hauzkhas'],
      ['Funding, attrition and the new campus', 'Lanyards on the table like trophies.', 'gurgaon noida']],
    ['Summer, 46 degrees. You\u2026',
      ['Banta, shikanji and a shop awning', '\u20b920 and the world is okay again.', 'cp chandni karolbagh'],
      ['Do not leave the mall till sunset', 'You walked 9,000 steps on marble.', 'saket gurgaon'],
      ['Cooler on, khus smell, afternoon nap', 'The best sleep technology ever made.', 'rohini dwarka lajpat'],
      ['AC at 18 and a blanket', 'The light bill will be a horror film.', 'noida hauzkhas saket']]
  ];
  const DEL_D = [
    ['Dilli or NCR?',
      ['Dilli. Proper Dilli.', 'With a pincode that starts with 11.', 'chandni cp karolbagh'],
      ['NCR. We have space and lifts.', 'And one toll plaza that tests your faith.', 'gurgaon noida']],
    ['Breakfast?',
      ['Chole bhature. Then a nap.', 'Lassi also. Then a longer nap.', 'karolbagh lajpat rohini'],
      ['Toast, with a view of a ruin', '\u20b9520, and the ruin is free.', 'hauzkhas saket gurgaon']],
    ['Metro or car?',
      ['Metro. Reaches on time.', 'You know every announcement by heart.', 'dwarka cp rohini'],
      ['Car. Reaches whenever.', 'The podcast is three episodes in.', 'saket gurgaon noida']],
    ['Evening?',
      ['Park walk, uncles discussing everything', 'Cricket, property prices and knee pain, in one lap.', 'rohini dwarka lajpat'],
      ['Rooftop with fairy lights', 'The heater is on. So is the bill.', 'cp hauzkhas saket']],
    ['The house?',
      ['Builder floor, family on every level', 'Chacha above, tau below, privacy nowhere.', 'lajpat karolbagh chandni'],
      ['24th floor, facing other 24th floors', 'On a clear day you can see the opposite lift lobby.', 'noida gurgaon dwarka']],
    ['A wedding invite arrives.',
      ['Count the functions, plan the outfits', 'Five outfits. One is \u201cjust for mehendi\u201d.', 'lajpat karolbagh chandni'],
      ['Check how far the farmhouse is', '48 km. You will go for the food.', 'saket gurgaon noida']]
  ];

  const HYD_Q = [
    ['How do you get to work?',
      ['Office shuttle on the ORR, earphones in', 'Asleep by the second exit.', 'gachibowli kondapur kukatpally'],
      ['Metro, changing at the interchange with everyone', 'You moved with the crowd. You had no choice.', 'kukatpally ameerpet secunderabad'],
      ['Bike, through gullies only locals know', 'The shortcut went through a wedding procession.', 'charminar himayatnagar'],
      ['The driver knows. I just sit.', 'You have not seen your own car keys in years.', 'jubilee banjara']],
    ['Biryani is\u2026',
      ['A daily right. Lunch and dinner both.', 'Double masala, extra salan. Obviously.', 'secunderabad charminar himayatnagar'],
      ['Friday team lunch: one bucket, twelve people', 'Someone took all the pieces. HR was informed.', 'madhapur gachibowli kondapur'],
      ['A midnight order after the last show', 'Bhookh Express at 1 am. No shame.', 'madhapur ameerpet kukatpally'],
      ['Only from \u201cmy place\u201d. You would not know it.', 'The table is always in somebody\u2019s name.', 'banjara jubilee']],
    ['Evening plan?',
      ['Irani chai, Osmania biscuit, two hours of nothing', 'One chai, three refills of gossip.', 'himayatnagar secunderabad charminar'],
      ['Cable bridge: photos, traffic, repeat', 'Forty selfies and one near miss with a bike.', 'madhapur gachibowli'],
      ['A cafe on a road with a number', 'The valet took your car and your evening.', 'banjara jubilee'],
      ['Punugulu and mirchi bajji at the corner bandi', '\u20b940. Life is good.', 'kondapur kukatpally ameerpet']],
    ['What rent is \u201creasonable\u201d?',
      ['\u20b938k, gated tower, a pool I never use', 'The clubhouse gym saw you once, in January.', 'kondapur gachibowli'],
      ['\u20b99k for a hostel bed with three meals', 'Sunday is chicken curry. The queue starts at 12.', 'ameerpet madhapur kukatpally'],
      ['Own house. Nana built it when this was the edge.', 'Now it is the centre and worth a small country.', 'himayatnagar secunderabad charminar'],
      ['If you have to ask, wrong road number', 'The gate alone costs a flat.', 'jubilee banjara']],
    ['Somebody is late. They say\u2026',
      ['\u201cBas, paanch minute mein aata.\u201d An hour ago.', 'Hyderabadi five minutes: a unit of hope.', 'charminar himayatnagar secunderabad'],
      ['\u201cStuck at the junction. The U-turn is 2 km away.\u201d', 'This city was planned by someone who loved U-turns.', 'kondapur gachibowli madhapur'],
      ['\u201cMetro was packed. I let three go.\u201d', 'The fourth was also packed. They got in.', 'ameerpet kukatpally'],
      ['\u201cThe driver went for lunch.\u201d', 'A problem, technically.', 'jubilee banjara']],
    ['What is the next table talking about?',
      ['Visa slots, test scores and which university', 'One cousin is already in Texas. Obviously.', 'kukatpally ameerpet'],
      ['Friday\u2019s release, first day first show', 'The review came with full hand actions.', 'jubilee madhapur'],
      ['Land near the new ring road', '\u201cAppreciation pakka,\u201d said the uncle.', 'kondapur gachibowli banjara'],
      ['How the old bakery changed its puff recipe', 'A serious matter. Voices were raised.', 'secunderabad himayatnagar']],
    ['Weekend?',
      ['Long drive on the ORR, chai at a dhaba', 'Drove 60 km for tea. Would do it again.', 'gachibowli kondapur jubilee'],
      ['Pearls and bangles with visiting relatives', 'You bargained in three languages.', 'charminar himayatnagar'],
      ['Tank Bund or Necklace Road with ice cream', 'Buddha statue photo number 400.', 'secunderabad himayatnagar ameerpet'],
      ['A brewery with a queue and a DJ', 'Table at 10:30. You waited.', 'madhapur banjara gachibowli']],
    ['How do you give directions to your house?',
      ['\u201cRoad No. 10. No, the other Road No. 10.\u201d', 'There are two. Nobody knows why.', 'banjara jubilee'],
      ['\u201cPhase 2, Block C, tell security.\u201d', 'App approval pending. Guest waiting.', 'kondapur gachibowli kukatpally'],
      ['\u201cCome to the kaman and ask anyone.\u201d', 'The chai wala walked them to your door.', 'charminar secunderabad'],
      ['\u201cHostel lane, opposite the coaching centre\u201d', 'There are forty coaching centres. Good luck.', 'ameerpet madhapur']],
    ['Summer, 43 degrees. You\u2026',
      ['Office. Central AC is my summer home.', 'You stayed late for the temperature.', 'gachibowli madhapur'],
      ['Mango season. Nothing else matters.', 'A full box, \u201cfor the family\u201d.', 'himayatnagar secunderabad kukatpally'],
      ['Falooda, then fruit salad with ice cream', 'A classic. Queue of scooters outside.', 'ameerpet charminar'],
      ['Pool. At somebody\u2019s farmhouse.', 'You know a guy who knows a guy with a farmhouse.', 'jubilee banjara kondapur']],
    ['Your languages?',
      ['\u201cKaiku\u201d, \u201cnakko\u201d, \u201chau\u201d. Full fluent, miya.', 'Hyderabadi is its own language. You speak it best.', 'charminar himayatnagar secunderabad'],
      ['Telugu at home, English at work, Hindi in the auto', 'Three languages before 9 am.', 'kukatpally ameerpet kondapur'],
      ['\u201cKonchem konchem.\u201d I am learning.', 'The cab driver appreciates the effort.', 'gachibowli madhapur'],
      ['English, plus one \u201canna\u201d for the waiter', 'It works. Service improved.', 'banjara jubilee']],
    ['Sunday breakfast?',
      ['Ghee karam dosa at a tiffin centre, standing', 'Token in hand since 7:15.', 'kukatpally ameerpet kondapur'],
      ['Paya and naan, early', 'Gone by 8. You know the drill.', 'charminar'],
      ['Puff and Irani chai at an old bakery', 'Same table since your college days.', 'secunderabad himayatnagar'],
      ['Brunch buffet. It is 1 pm.', 'Three plates in. Biryani counter still to go.', 'banjara jubilee gachibowli']]
  ];
  const HYD_D = [
    ['Old city or hi-tech city?',
      ['Old city. That is the real one.', 'Hau. Bilkul.', 'charminar himayatnagar secunderabad'],
      ['Hi-tech. I like lifts and parking.', 'And a food court on every floor.', 'gachibowli madhapur kondapur']],
    ['Irani chai or cold coffee?',
      ['Irani chai, cup and saucer', 'Poured into the saucer. Correct technique.', 'secunderabad charminar ameerpet'],
      ['Cold coffee, \u20b9380', 'With a foam heart. Very nice.', 'banjara jubilee madhapur']],
    ['Movie?',
      ['First day first show, single screen, whistles', 'Paper confetti at the hero\u2019s entry.', 'kukatpally ameerpet secunderabad'],
      ['Recliner seats, Tuesday night', 'You slept through the second half. \u20b9600.', 'jubilee gachibowli kondapur']],
    ['Home?',
      ['Independent house with a mango tree', 'Raw mango with chilli powder. Summer sorted.', 'himayatnagar secunderabad jubilee'],
      ['Flat on the 18th floor', 'You can see the ORR and three cranes.', 'kondapur gachibowli kukatpally']],
    ['Haleem season?',
      ['I have a schedule and a ranking', 'On a spreadsheet. Shared with the group.', 'himayatnagar charminar banjara'],
      ['I go where the office gang goes', 'One plate became three.', 'madhapur gachibowli ameerpet']]
  ];

  const MAA_Q = [
    ['How do you get to work?',
      ['Suburban train. I get a seat. Do not ask how.', 'Boarded at the first station. Champion.', 'tambaram tnagar'],
      ['Office bus down OMR, AC on full', 'Slept at the toll, woke at the gate.', 'omr velachery'],
      ['Two-wheeler, via a shortcut past the temple tank', 'The flower seller waved. You are a regular.', 'mylapore triplicane tnagar'],
      ['Car. Ten minutes. I planned my life well.', 'The rest of the group hates you.', 'adyar nungambakkam annanagar']],
    ['Coffee?',
      ['Filter kaapi, davara-tumbler, one metre pull', 'Strong decoction, less sugar. You said it twice.', 'mylapore triplicane tnagar'],
      ['Cold brew at a cafe with a bookshelf', '\u20b9320. The books are decorative.', 'besant nungambakkam adyar'],
      ['Vending machine on the 7th floor', 'It says cappuccino. It is not.', 'velachery omr'],
      ['Tea, actually. Corner kadai, with a bajji.', 'Master knows: one strong, less sugar.', 'tambaram annanagar triplicane']],
    ['Evening?',
      ['Beach. Sundal, molaga bajji, sea breeze.', 'Sand in your slippers, happiness in your heart.', 'besant triplicane'],
      ['Tower Park walk, four rounds, then juice', 'The uncle group overtook you twice.', 'annanagar'],
      ['Mall. It has AC and a food court.', 'One movie, one popcorn, \u20b9900.', 'velachery omr'],
      ['A kutcheri, or a walk around the tank', 'You hummed along, slightly off. Nobody minded.', 'mylapore tnagar adyar']],
    ['The sky looks dark in November. You\u2026',
      ['Move the car to the flyover. Now.', 'Experience is a strict teacher.', 'velachery tambaram omr'],
      ['Stock candles, milk and bread', 'One bread packet was left. You got it.', 'tnagar annanagar adyar'],
      ['Make hot bajji and check the weather blogger', '\u201cIsolated heavy spells.\u201d You nodded gravely.', 'triplicane mylapore'],
      ['Declare work from home for the week', 'Approved on the team chat before the first drop.', 'nungambakkam omr besant']],
    ['Shopping?',
      ['Silk saree showroom, four floors, whole family', 'Three hours, one saree, free coffee on every floor.', 'tnagar mylapore'],
      ['A boutique with six items and no prices', 'You touched a kurta. It cost a month\u2019s rent.', 'nungambakkam adyar besant'],
      ['Online. It reaches the tower lobby.', 'Sab Milega Bazaar box number four this week.', 'velachery omr'],
      ['The local bazaar. They know my size.', 'And your mother\u2019s, and your sister\u2019s.', 'tambaram annanagar triplicane']],
    ['A friend says \u201clet us meet\u201d. You reply\u2026',
      ['\u201cBessie at 6? Usual spot.\u201d', 'The usual spot has a queue now.', 'besant adyar'],
      ['\u201cOMR? Why will I come till there?\u201d', 'Fair. It has a toll.', 'tnagar mylapore annanagar'],
      ['\u201cI am on OMR. See you next quarter.\u201d', 'Friendship, now a calendar event.', 'omr velachery tambaram'],
      ['\u201cCome home. Amma made sambar.\u201d', 'With appalam. You went.', 'triplicane mylapore annanagar']],
    ['Lunch?',
      ['Full meals on a banana leaf, unlimited', 'You folded the leaf correctly. Respect.', 'triplicane tnagar mylapore'],
      ['Biryani. Bucket if possible.', 'Brinjal curry on the side, as the law requires.', 'velachery tambaram annanagar'],
      ['Salad bowl. I am being good this week.', 'Followed by a parotta at 5.', 'nungambakkam besant'],
      ['Food court combo, with a token', 'Number 112. They are on 74.', 'omr']],
    ['How do you give directions to your house?',
      ['\u201c4th Avenue, 12th Main Road. It is a grid, pa.\u201d', 'Easy, if you know the grid.', 'annanagar'],
      ['\u201cNear the tank. The old house with the swing.\u201d', 'The oonjal is the landmark.', 'mylapore triplicane'],
      ['\u201cPhase 3, Tower 9. Tell the gate.\u201d', 'Visitor pass, OTP, small interview.', 'omr velachery'],
      ['\u201cAfter the bridge, the lane with the big trees\u201d', 'Shade for the car. Luxury.', 'adyar besant nungambakkam']],
    ['What is the next table talking about?',
      ['Which sabha has the best canteen this season', 'The keerai vadai got a standing ovation.', 'mylapore tnagar'],
      ['Entrance coaching and whose child got what rank', 'The child is eating in silence.', 'annanagar adyar tambaram'],
      ['Appraisals and onsite chances', '\u201cNext cycle, definitely,\u201d said the manager. Again.', 'velachery omr'],
      ['Last night\u2019s match and what the captain should do', 'Yellow jersey on. Whistle ready.', 'triplicane tambaram']],
    ['It is 40 degrees and humid. You\u2026',
      ['Tender coconut, twice a day', 'The seller cuts it before you ask.', 'adyar besant annanagar'],
      ['Nannari sarbath or rose milk', 'Pink, cold, perfect.', 'tnagar mylapore triplicane'],
      ['Stay in office till the sun gives up', 'Central AC: the real employee benefit.', 'nungambakkam omr velachery'],
      ['What summer? It is always like this.', 'Hot, hotter, hottest. You are used to it.', 'tambaram velachery']],
    ['Sunday morning?',
      ['Idli, vadai, pongal. All three.', 'The sambar was poured, not served.', 'tnagar mylapore tambaram'],
      ['Drive down ECR, breakfast by the sea', 'You left at 6. So did the whole city.', 'besant adyar omr'],
      ['Fish market at dawn', 'You checked the gills like a professional.', 'triplicane besant'],
      ['Sleep, then brunch, then sleep', 'The week was long. The commute was longer.', 'nungambakkam velachery']]
  ];
  const MAA_D = [
    ['Beach?',
      ['Marina. Big, loud, classic.', 'Bajji stalls, kites and a full family outing.', 'triplicane mylapore tnagar'],
      ['Elliot\u2019s. Smaller, calmer.', 'And closer to dessert.', 'besant adyar']],
    ['December?',
      ['Music season. I have a schedule.', 'Printed. Highlighted.', 'mylapore tnagar adyar'],
      ['Finally, weather for a jacket', 'It is 24 degrees. You wore a hoodie.', 'annanagar nungambakkam omr']],
    ['Home?',
      ['Independent house, grills, one coconut tree', 'The coconuts are counted.', 'adyar mylapore tambaram'],
      ['Apartment with a pool and a gym', 'You pay for both. You use the lift.', 'annanagar velachery omr']],
    ['Your Tamil?',
      ['Proper. With \u201cda\u201d, \u201cpa\u201d and \u201cmachan\u201d.', 'Semma.', 'triplicane tambaram tnagar'],
      ['\u201cKonjam konjam.\u201d I can order food.', 'Enough to get a dosa. That is survival.', 'omr nungambakkam velachery']],
    ['Dinner?',
      ['Parotta and salna at the roadside kadai', 'Kothu sound from the tawa. Music.', 'tambaram triplicane velachery'],
      ['Wood-fired pizza and a mocktail', 'Lovely. Parotta on the way home?', 'nungambakkam besant adyar']]
  ];

  const PNQ_Q = [
    ['How do you get to work?',
      ['Two-wheeler. Like everyone. Like always.', 'Scarf, goggles, gloves. Full Pune armour.', 'sadashiv kothrud aundh'],
      ['Company bus to the IT park, 1 hour 20', 'For 14 km. You did the maths and cried.', 'pimpri hinjewadi hadapsar'],
      ['Walk. The office is in the next building.', 'Township life. Lunch at home.', 'hadapsar baner viman'],
      ['Cab. I work when I feel like it.', 'A \u201cconsultant\u201d. Laptop open at the cafe by 11.', 'viman kp camp']],
    ['It is 2 pm. You are\u2026',
      ['Asleep. Shop shut. Come at 4.', 'The afternoon nap is constitutional here.', 'sadashiv kothrud'],
      ['In a stand-up that should have been a mail', 'Camera off. Lunch on.', 'hadapsar hinjewadi baner'],
      ['At a cafe, \u201cworking\u201d. Third coffee.', 'One mail sent. Good day.', 'kp viman baner'],
      ['Eating a thali at a table shared with strangers', 'Unlimited aamras in season. Belt loosened.', 'camp aundh pimpri']],
    ['Breakfast?',
      ['Misal. Medium tikhat. Extra pav.', 'Tarri levels were discussed seriously.', 'pimpri kothrud sadashiv'],
      ['Bun maska and Irani chai', 'Dipped properly. No crumbs wasted.', 'camp kp'],
      ['Poha from the tapri outside office', '\u20b920, with sev and a piece of lemon.', 'aundh hadapsar hinjewadi'],
      ['A smoothie bowl. It is purple.', '\u20b9450. It has seeds you can not name.', 'baner kp viman']],
    ['A friend says \u201clet us meet\u201d. You reply\u2026',
      ['\u201cFC Road. Where else?\u201d', 'Parking took longer than the meeting.', 'kothrud sadashiv aundh'],
      ['\u201cI am in Hinjawadi. Meet me in the next life.\u201d', 'Or Saturday. Same thing.', 'hinjewadi pimpri'],
      ['\u201cKP, after 8. There is a new place.\u201d', 'There is always a new place.', 'kp viman'],
      ['\u201cCome to the high street, I will walk down.\u201d', 'You were still late.', 'baner aundh']],
    ['What is the board outside your house?',
      ['A list of rules. Numbered.', 'Rule one: do not ring the bell between 1 and 4.', 'sadashiv kothrud'],
      ['A tower name in a foreign language', 'Nobody can pronounce it. Not even the builder.', 'baner hadapsar hinjewadi'],
      ['A brass plate with a retired rank', 'The garden is immaculate.', 'aundh camp'],
      ['\u201cNo parking in front of gate\u201d, with a car there', 'It is your own car.', 'pimpri viman kp']],
    ['Weekend?',
      ['Sinhagad at sunrise, pithla bhakri on top', 'Legs shaking, heart full.', 'aundh kothrud sadashiv'],
      ['Lonavala or Mulshi with the office gang', 'Seven cars, one playlist fight.', 'hinjewadi baner hadapsar'],
      ['Brunch that ends at 5 pm', 'You called it \u201ca quiet Sunday\u201d.', 'kp viman'],
      ['Family, shopping, an early dinner', 'Home by 9. Proper.', 'camp pimpri hadapsar']],
    ['What is the next table talking about?',
      ['Which class their child goes to after school', 'Four classes. The child is seven.', 'kothrud aundh pimpri'],
      ['How green and quiet Pune was before', 'Said every year since 1990.', 'camp sadashiv'],
      ['Notice period buyout and a Bengaluru offer', '\u201cBut Pune weather\u201d won the argument.', 'hadapsar baner hinjewadi'],
      ['A pop-up, a gig and a vintage sale', 'All three in the same lane.', 'kp viman']],
    ['How do you give directions to your house?',
      ['\u201cNear the old wada, opposite the bakery.\u201d', 'The wada has a name. Everyone knows it.', 'sadashiv camp'],
      ['\u201cPhase 3. Turn left before the jam.\u201d', 'There is no \u201cbefore the jam\u201d.', 'hinjewadi'],
      ['\u201cLane 5, the one with the big banyan\u201d', 'Every lane has a big banyan.', 'kp'],
      ['\u201cBehind the mall, C wing, 14th floor\u201d', 'The intercom is not working. Call me.', 'viman hadapsar baner']],
    ['It rained for twenty minutes. Now\u2026',
      ['The river road is closed. Take the bridge.', 'Everyone took the bridge.', 'kothrud sadashiv'],
      ['The underpass is a pool and the bus is stuck', 'Phase 2 has become Phase Sea.', 'hinjewadi baner'],
      ['Bhajiya, chai, balcony. Perfect.', 'Pune monsoon: the reason you never left.', 'aundh pimpri kothrud'],
      ['Power cut, generator on, life continues', 'Township perks.', 'hadapsar viman kp']],
    ['Dessert?',
      ['Mastani. Mango. Large.', 'A milkshake that needs a spoon and a nap.', 'kothrud sadashiv'],
      ['Shrewsbury biscuits from the old bakery', 'Sold out by noon. You knew to go early.', 'camp kp'],
      ['Cheesecake from someone on the high street', '\u20b9380 a slice. You shared. Barely.', 'viman baner aundh'],
      ['Whatever the cafeteria has. Gulab jamun.', 'Two pieces. No guilt.', 'hadapsar pimpri hinjewadi']],
    ['Your two-wheeler?',
      ['A scooter older than my cousin. Starts first kick.', 'Serviced on schedule since 2009.', 'pimpri sadashiv kothrud'],
      ['A cruiser I ride on Sundays only', 'To breakfast. 6 km away.', 'kp aundh viman'],
      ['Electric scooter, charging in the basement', 'Range anxiety on the highway.', 'baner hinjewadi hadapsar'],
      ['None. Rickshaw and negotiation.', '\u201cMeter ne chala\u201d became a full debate.', 'camp viman']]
  ];
  const PNQ_D = [
    ['Old Pune or new Pune?',
      ['Peth. Tradition. Rules.', 'And the best bakarwadi.', 'sadashiv kothrud camp'],
      ['High-rise, high street, high-speed internet', 'And a balcony facing another balcony.', 'baner hinjewadi hadapsar']],
    ['1 pm to 4 pm?',
      ['Sacred. Sleeping.', 'Phone on silent. World on hold.', 'sadashiv kothrud aundh'],
      ['Back-to-back calls', 'You ate lunch on mute.', 'hinjewadi baner viman']],
    ['Evening?',
      ['A walk up the tekdi', 'Same hill, same friends, since school.', 'kothrud aundh pimpri'],
      ['Craft beer with a view of a flyover', 'The flyover is still \u201cunder construction\u201d.', 'baner kp viman']],
    ['Your Marathi?',
      ['Shuddha. I will correct yours.', 'Politely. With a small lecture.', 'kothrud sadashiv pimpri'],
      ['\u201cHo\u201d, \u201cnako\u201d, \u201ckay mhantos\u201d', 'The rickshaw kaka smiled. The fare stayed the same.', 'viman kp hinjewadi']],
    ['Home?',
      ['Old society, trees older than me', 'Mango, chafa and a swing.', 'aundh camp kothrud'],
      ['2BHK in a township with a \u201ccentral park\u201d', 'The park is a lawn with rules.', 'hadapsar pimpri hinjewadi']]
  ];

  const norm = list => list.map(([q, ...opts]) => ({ q, opts: opts.map(([a, r, to]) => ({ a, r, to: to.split(' ') })) }));

  // Each place: name, local-script name, pincode, signboard tag, roast, vibe (O old-school, P posh, T tech and hustle, F far and family).
  // The order of places inside a city is part of the friend code: append only, never reorder.
  const CITIES = {
    blr: { name: 'Bengaluru', lang: 'kn', late: 'Silk Board moved faster than you. The city has answered.', quad: QUAD, duo: DUO, places: {
      indiranagar: ['Indiranagar', 'ಇಂದಿರಾನಗರ', '560038', 'Brunch is a personality.', 'You say \u201clow-key plan\u201d and book a table for twelve on 12th Main. The Domlur flyover is your border.', 'P'],
      koramangala: ['Koramangala', 'ಕೋರಮಂಗಲ', '560034', 'Pre-revenue, post-confidence.', 'One startup idea, one co-founder search, one momo cart near Sony Signal that knows your order.', 'T'],
      whitefield: ['Whitefield', 'ವೈಟ್‌ಫೀಲ್ಡ್', '560066', 'Gated, guarded and far.', 'Your society has a clubhouse, a committee and its own weather. MG Road is a twice-a-year trip.', 'F'],
      jayanagar: ['Jayanagar', 'ಜಯನಗರ', '560011', '4th Block is the centre of the universe.', 'You know every block by number and have been \u201cjust going to the complex\u201d since 1998.', 'O'],
      malleshwaram: ['Malleshwaram', 'ಮಲ್ಲೇಶ್ವರಂ', '560003', 'Coffee by six, jasmine by seven.', 'Filter coffee by six, 8th Cross flowers by seven, home by nine. Happier than the whole group.', 'O'],
      hsr: ['HSR Layout', 'ಹೆಚ್.ಎಸ್.ಆರ್ ಬಡಾವಣೆ', '560102', 'Sector number as a personality.', 'Flat on 27th Main, office on 27th Main, gym on 27th Main. You call it work-life balance.', 'T'],
      ecity: ['Electronic City', 'ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಸಿಟಿ', '560100', 'Peace, parking and a toll receipt.', 'Balcony, parking, silence. Meeting you needs two weeks\u2019 notice and a trip past Silk Board.', 'F'],
      basavanagudi: ['Basavanagudi', 'ಬಸವನಗುಡಿ', '560004', 'Nothing good has opened since 1985.', 'You eat standing in Gandhi Bazaar, pay exact change and trust nothing opened after 1985.', 'O'],
      hebbal: ['Hebbal', 'ಹೆಬ್ಬಾಳ', '560024', '22 minutes to the airport.', 'You measure life in minutes to the airport. The lake view is seasonal; the flyover knows you.', 'F'],
      marathahalli: ['Marathahalli', 'ಮಾರತಹಳ್ಳಿ', '560037', 'Outer Ring Road survivor.', 'You cross the Outer Ring Road at 9 am and still say \u201creaching in ten minutes\u201d. A true optimist.', 'T']
    } },
    mum: { name: 'Mumbai', lang: 'mr', late: 'The fast local left without you. The city has answered.', quad: norm(MUM_Q), duo: norm(MUM_D), places: {
      bandra: ['Bandra', 'वांद्रे', '400050', 'Queen of the suburbs, and she knows.', 'You say \u201ctown is too far\u201d and \u201cAndheri is too far\u201d in one breath. Carter Road is your gym, your therapist and your evening plan.', 'P'],
      andheri: ['Andheri', 'अंधेरी', '400058', 'Everyone here is \u201cin talks\u201d for something.', 'Half your building is auditioning, the other half is in a metro queue. You ask \u201cEast or West?\u201d and judge the answer.', 'T'],
      dadar: ['Dadar', 'दादर', '400028', 'Centre of the map, centre of the crowd.', 'You change trains here with your eyes shut. Shivaji Park in the evening, the flower market at dawn, elbows fit for the national team.', 'O'],
      powai: ['Powai', 'पवई', '400076', 'A lake, a campus and a very long signal.', 'You live in a township that looks like its brochure and work 900 metres away. JVLR has seen you at your worst.', 'T'],
      borivali: ['Borivali', 'बोरिवली', '400092', 'The 8:11 fast is a family member.', 'A national park for a neighbour, and a seat on the fast local that you guard like ancestral property.', 'F'],
      thane: ['Thane', 'ठाणे', '400601', 'Not Mumbai, says Mumbai. Better, says Thane.', 'Lakes, flyovers and a 3BHK for the price of a Bandra parking slot. You have said \u201cit is only 40 minutes\u201d at every party.', 'F'],
      chembur: ['Chembur', 'चेंबूर', '400071', 'Quietly well-fed.', 'You know which cart does which chaat and you are not sharing. The freeway is your secret, and you tell everyone.', 'O'],
      colaba: ['Colaba', 'कुलाबा', '400005', 'SoBo. Everything else is \u201cthe suburbs\u201d.', 'You think the city ends at Worli. Your building has a name, not a number, and a lift with a collapsible gate.', 'P'],
      ghatkopar: ['Ghatkopar', 'घाटकोपर', '400077', 'Khau galli is the real GDP.', 'Dinner is a seven-stall walk and a dosa with more cheese than batter. The metro changed your life and you mention it weekly.', 'F'],
      parel: ['Lower Parel', 'लोअर परळ', '400013', 'Old mills, new lifts.', 'Your office is a glass tower where a mill used to be, lunch costs a 1995 salary, and the bridge has been \u201calmost ready\u201d your whole career.', 'T']
    } },
    del: { name: 'Delhi NCR', lang: 'hi', late: 'Even the Rajiv Chowk crowd moved faster. The city has answered.', quad: norm(DEL_Q), duo: norm(DEL_D), places: {
      hauzkhas: ['Hauz Khas', 'हौज़ ख़ास', '110016', 'A 14th-century fort with a cover charge.', 'Your evening has a monument, a lake and a staircase to a bar with no signboard. You call it \u201cthe village\u201d with a straight face.', 'P'],
      cp: ['Connaught Place', 'कनॉट प्लेस', '110001', 'Going in circles since 1933.', 'Inner Circle, Outer Circle, and you still came out of the wrong metro gate. Rajiv Chowk at 6 pm built your character.', 'O'],
      karolbagh: ['Karol Bagh', 'करोल बाग़', '110005', 'Whatever it is, bhaiya has it in the back.', 'A lehenga, a phone screen and a gearbox, all fixed in one lane. You have never paid the first price in your life.', 'O'],
      lajpat: ['Lajpat Nagar', 'लाजपत नगर', '110024', 'Central Market is a contact sport.', 'You bargain like it is cardio: momos in one hand, four shopping bags in the other, car parked \u201cjust for five minutes\u201d.', 'O'],
      dwarka: ['Dwarka', 'द्वारका', '110075', 'Sector number, pocket number, then we talk.', 'Wide roads, big parks and a metro ride long enough for a novel. You live next to the airport and still leave three hours early.', 'F'],
      rohini: ['Rohini', 'रोहिणी', '110085', 'Sector se pehchaan.', 'Your address is a maths problem: sector, pocket, block. Everything you need is within two sectors, so why leave?', 'F'],
      saket: ['Saket', 'साकेत', '110017', 'Malls on one side, the Qutub on the other.', 'Your weekend is a mall, a second mall and a \u201cquick\u201d coffee that takes three hours. South Delhi is not a place, it is your tone.', 'P'],
      chandni: ['Chandni Chowk', 'चाँदनी चौक', '110006', 'Dilli 6. The original.', 'You know which lane is for parathas, which for wedding cards and which for getting lost. Everything new is \u201ctheek hai, par woh baat nahi\u201d.', 'O'],
      gurgaon: ['Gurugram', 'गुरुग्राम', '122002', 'Glass towers, a golf course, one puddle.', 'You live in a tower named after a European city and work in another. One hour of rain and your SUV is a boat.', 'T'],
      noida: ['Noida', 'नोएडा', '201301', 'Sector 18 is downtown. Fight me.', 'Wide expressway, wider confidence. You tell Delhi people \u201cit is basically Delhi\u201d and everyone else that it is better.', 'T']
    } },
    hyd: { name: 'Hyderabad', lang: 'te', late: 'Paanch minute bolke one hour. The city has answered.', quad: norm(HYD_Q), duo: norm(HYD_D), places: {
      banjara: ['Banjara Hills', 'బంజారా హిల్స్', '500034', 'Road number as a status symbol.', 'You say \u201cRoad No. 12\u201d the way others say a surname. Brunch at 1, coffee at 5, biryani at midnight.', 'P'],
      jubilee: ['Jubilee Hills', 'జూబ్లీ హిల్స్', '500033', 'After the check post, everything is ours.', 'Your neighbour is a film star, a producer or a gate so tall you will never find out. The check post is your north star.', 'P'],
      gachibowli: ['Gachibowli', 'గచ్చిబౌలి', '500032', 'The ORR is my front door.', 'Flat, office and gym inside a 2 km circle of glass. You moved here \u201cfor two years\u201d, many years ago.', 'T'],
      madhapur: ['Madhapur', 'మాదాపూర్', '500081', 'Hostel, hi-tech and hope.', 'Your PG has a better address than most offices. The cable bridge is your date spot, photo studio and traffic jam.', 'T'],
      kukatpally: ['Kukatpally', 'కూకట్‌పల్లి', '500072', 'Coaching, tiffins, metro.', 'Half the colony is preparing for an exam, the other half is sending someone abroad. The 7 am tiffin centre is non-negotiable.', 'F'],
      secunderabad: ['Secunderabad', 'సికింద్రాబాద్', '500003', 'The twin that keeps to itself.', 'Wide cantonment roads, old bakeries and a clock tower. You call the other half \u201cthe city\u201d like it is another country.', 'O'],
      charminar: ['Charminar', 'చార్మినార్', '500002', 'Purana Shehar. Asli Hyderabad.', 'Irani chai at 6 am, bangles at Laad Bazaar, haleem debates all year. You say \u201chau\u201d and \u201cnakko\u201d and nobody dares correct you.', 'O'],
      ameerpet: ['Ameerpet', 'అమీర్‌పేట', '500016', 'Six-week course, lifelong confidence.', 'You learnt three programming languages from pamphlets on one footpath. Hostel, mess, metro interchange: your golden triangle.', 'T'],
      kondapur: ['Kondapur', 'కొండాపూర్', '500084', 'Gated community, ungated traffic.', 'A new tower every month, a new cafe every week, the same junction jam every evening. Your society app pings more than your office.', 'F'],
      himayatnagar: ['Himayatnagar', 'హిమాయత్‌నగర్', '500029', 'Old-school central, and proud.', 'Tank Bund is your evening walk and every shop owner knows your father. Anything beyond Panjagutta is \u201coutskirts\u201d.', 'O']
    } },
    maa: { name: 'Chennai', lang: 'ta', late: 'The 21G came and went. The city has answered.', quad: norm(MAA_Q), duo: norm(MAA_D), places: {
      mylapore: ['Mylapore', 'மயிலாப்பூர்', '600004', 'Filter coffee, kutcheri, repeat.', 'December is your festival: one sabha for the music, another for the canteen. You can rate a filter coffee by its smell.', 'O'],
      tnagar: ['T. Nagar', 'தி. நகர்', '600017', 'Ranganathan Street is a full-body workout.', 'You go for one blouse piece and return with a mixie, six sarees and a steel dabba. The crowd is not a problem, it is the atmosphere.', 'O'],
      adyar: ['Adyar', 'அடையாறு', '600020', 'Banyan trees and old money.', 'Quiet roads, big trees and a bakery you defend like family. You say \u201cit was so peaceful before\u201d about a place that still is.', 'P'],
      annanagar: ['Anna Nagar', 'அண்ணா நகர்', '600040', 'Tower Park, and a grid that makes sense.', 'Numbered streets, wide avenues and an evening walk with a tower in it. You find the rest of the city \u201ca bit unplanned\u201d.', 'F'],
      velachery: ['Velachery', 'வேளச்சேரி', '600042', 'Dry for ten months. A lake for two.', 'Great flat, great mall, great connectivity. Every November you read the forecast like a fisherman and move the car to the flyover.', 'T'],
      besant: ['Besant Nagar', 'பெசன்ட் நகர்', '600090', 'Bessie. The beach is the living room.', 'Your evening is Elliot\u2019s Beach, a cone of sundal and a cafe you call \u201cour place\u201d. You own more linen than is strictly necessary.', 'P'],
      nungambakkam: ['Nungambakkam', 'நுங்கம்பாக்கம்', '600034', 'Where the city dresses up.', 'Boutiques, bistros and a road everyone still calls by its old name. Your \u201cquick coffee\u201d always becomes dinner.', 'P'],
      tambaram: ['Tambaram', 'தாம்பரம்', '600045', 'Gateway to the city, says Tambaram.', 'You board the train while it is empty and watch everyone else fight. The city thinks you live far. You think the city is far.', 'F'],
      omr: ['Sholinganallur', 'சோழிங்கநல்லூர்', '600119', 'OMR. Tech park, toll, tower.', 'Your day is one long straight road with a food court at each end. You say \u201cECR is right there\u201d and go twice a year.', 'T'],
      triplicane: ['Triplicane', 'திருவல்லிக்கேணி', '600005', 'Mansions, messes and Marina.', 'Bachelor mansion, full meals at the mess, cricket near Chepauk, the beach in walking distance. You need nothing else and say so.', 'O']
    } },
    pnq: { name: 'Pune', lang: 'mr', late: 'It is past 1 pm, the city is napping. It has answered.', quad: norm(PNQ_Q), duo: norm(PNQ_D), places: {
      kp: ['Koregaon Park', 'कोरेगाव पार्क', '411001', 'Lane number as a lifestyle.', 'Leafy lanes, loud brunches and a bakery queue you pretend not to mind. You say \u201cLane 6\u201d like the whole country knows.', 'P'],
      kothrud: ['Kothrud', 'कोथरूड', '411038', 'Proper Pune, with parking.', 'A class for everything: music, maths, abacus, German. The tekdi is your gym and you have opinions on everyone else\u2019s misal.', 'O'],
      baner: ['Baner', 'बाणेर', '411045', 'A new cafe every Tuesday.', 'High street, high rise, high rent. You moved for the office and stayed for the breweries.', 'T'],
      hinjewadi: ['Hinjawadi', 'हिंजवडी', '411057', 'Phase 1, Phase 2, Phase patience.', 'One road in, one road out and two lakh people on it. You know the exact minute to leave so that you lose only one hour.', 'T'],
      viman: ['Viman Nagar', 'विमान नगर', '411014', 'Ten minutes to the airport, and it shows.', 'Malls, students and a boarding pass always in your wallet. You pick up everybody\u2019s parents from the airport.', 'P'],
      sadashiv: ['Sadashiv Peth', 'सदाशिव पेठ', '411030', 'Closed 1 to 4. Do not knock.', 'You have a signboard with rules and you enforce them. Bakarwadi, misal and opinions, all served sharp.', 'O'],
      aundh: ['Aundh', 'औंध', '411007', 'Old Pune manners, new Pune prices.', 'Wide roads, retired colonels and a market that has everything. You are five minutes from Baner and want that on record.', 'F'],
      hadapsar: ['Hadapsar', 'हडपसर', '411028', 'A township with its own weather.', 'School, mall, office park and flyover, all inside the township. You have not been to the old city since that wedding.', 'F'],
      camp: ['Camp', 'कॅम्प', '411001', 'MG Road, bun maska, old charm.', 'Bakeries from another century, Sunday walks on MG Road and a tailor who knew your grandfather. You say \u201cCantonment\u201d when feeling formal.', 'O'],
      pimpri: ['Pimpri-Chinchwad', 'पिंपरी-चिंचवड', '411018', 'Not Pune, says Pune. Better roads, says PCMC.', 'Factories, flyovers and the best planned roads in the district. You say \u201cPCMC\u201d with the pride of a separate nation.', 'F']
    } }
  };

  // One question a day, the same for everyone: [question, [answer, city it leans to, reaction], ...]
  const DAILY = [
    ['Today\u2019s chai?', ['Cutting, half glass, at the tapri', 'mum', 'Two sips and back to work.'], ['Irani, with a biscuit to dip', 'hyd', 'Saucer technique approved.'], ['Filter kaapi. Chai is for others.', 'maa', 'Strong decoction, stronger opinions.'], ['Kulhad, extra adrak', 'del', 'Winter in a clay cup.']],
    ['Stuck in traffic. Who do you blame?', ['One famous junction, personally', 'blr', 'It can not hear you. Nobody is moving.'], ['The bridge that is \u201copening soon\u201d', 'mum', 'Soon is a flexible word.'], ['A U-turn that is 2 km away', 'hyd', 'You will be back here in ten minutes.'], ['Two-wheelers. All of them. Me also.', 'pnq', 'Honest. Rare. Respect.']],
    ['Rain plan?', ['Bhajiya and a sea view', 'mum', 'Wet shoes, warm heart.'], ['First, check the weather blogger', 'maa', 'He said \u201cwait and watch\u201d. You are waiting.'], ['Work from home, obviously', 'blr', 'Mail sent before the second drop.'], ['What rain? It is 44 degrees.', 'del', 'Shikanji is the only forecast.']],
    ['Tonight\u2019s dinner?', ['Biryani. Was that a question?', 'hyd', 'Double masala. Correct.'], ['Butter chicken and too much naan', 'del', 'You said \u201cbas ek aur\u201d three times.'], ['Parotta and salna', 'maa', 'Torn by hand, as intended.'], ['Pav bhaji, extra butter', 'mum', 'The butter is the bhaji.']],
    ['Somebody says \u201cfive minutes\u201d. You expect them in\u2026', ['Five minutes. Train timing.', 'mum', 'The 8:11 waits for nobody.'], ['One hour, minimum', 'hyd', '\u201cBas aa raha.\u201d Sure.'], ['After their afternoon nap', 'pnq', 'So, 4:15.'], ['Whenever the map turns green', 'blr', 'It has been maroon since morning.']],
    ['Weekend escape?', ['A hill at sunrise, with ten thousand others', 'blr', 'Fog, selfies and a traffic jam at 5 am.'], ['A fort trek and pithla bhakri', 'pnq', 'Legs gone. Worth it.'], ['A long drive along the coast', 'maa', 'Windows down, sea on the left.'], ['The hills. With the whole city.', 'del', 'Same jam, better view.']],
    ['How do you call the waiter?', ['\u201cBoss!\u201d', 'mum', 'He came. It always works.'], ['\u201cAnna!\u201d', 'maa', 'Extra sambar arrived unasked.'], ['\u201cBhaiya!\u201d', 'del', 'With one hand raised. Classic.'], ['\u201cKaka!\u201d', 'pnq', 'He will come after finishing his sentence.']],
    ['Best compliment?', ['\u201cSemma!\u201d', 'maa', 'Mass.'], ['\u201cEk number!\u201d', 'pnq', 'Kadak.'], ['\u201cSakkath!\u201d', 'blr', 'Bombat.'], ['\u201cKirrak!\u201d', 'hyd', 'Full kirrak.']],
    ['Evening snack?', ['Vada pav', 'mum', 'The only burger that matters.'], ['Momos, red chutney', 'del', 'Tears. Of joy, mostly.'], ['Mirchi bajji', 'hyd', 'Stuffed, fried, perfect.'], ['Sundal on the beach', 'maa', 'Paper cone, raw mango on top.']],
    ['How do you say no?', ['\u201cNakko.\u201d', 'hyd', 'Short. Final. Elegant.'], ['\u201cBeda.\u201d', 'blr', 'With a small head shake.'], ['\u201cNako.\u201d', 'pnq', 'One letter less, same firmness.'], ['\u201cVendam.\u201d', 'maa', 'Said twice, for clarity.']],
    ['Sunday breakfast?', ['Chole bhature', 'del', 'See you after the nap.'], ['Benne dosa', 'blr', 'Butter first, questions later.'], ['Pongal and vadai', 'maa', 'Ghee is a love language.'], ['Misal pav', 'pnq', 'Tikhat level: brave.']],
    ['Late for work. Your excuse?', ['\u201cTrains were late.\u201d They were not.', 'mum', 'Nobody ever checks.'], ['\u201cToo much rush in the metro\u201d', 'del', 'Believable every single day.'], ['\u201cThe ring road was jammed\u201d', 'blr', 'Not even an excuse. Just the news.'], ['\u201cPuncture near the tekdi\u201d', 'pnq', 'Third puncture this month.']],
    ['Winter means\u2026', ['A sweater at 22 degrees', 'maa', 'Monkey cap optional.'], ['Proper fog, proper cold', 'del', 'Gajar halwa season.'], ['A shawl in the evening. Perfect.', 'pnq', 'The weather you tell everyone about.'], ['Slightly less sweat', 'mum', 'That is the whole season.']],
    ['Favourite place to do nothing?', ['A sea-facing wall', 'mum', 'Best seat in the city. Free.'], ['A bridge with a view', 'hyd', 'Photo first, view later.'], ['A brewery', 'blr', 'Doing nothing, by the pitcher.'], ['A monument lawn in the winter sun', 'del', 'With oranges. Always oranges.']]
  ];

  const LATE = ['Time up. We picked for you, like an auto choosing its own route.', 'Too slow. The signal turned green and the city answered for you.', 'Still thinking? The city got bored and chose on your behalf.'];
  const BLIND = ['You did not even read that. The city noticed.', 'Tapped like a signal about to turn red. Read the next one.', 'Speed is for the highway. Slow down, read, then tap.'];
  const LEADS = ['New leader: {L}.', '{L} takes the lead.', 'Now leaning {L}.', '{L} pulls ahead.'];
  const DARK = 'Too close to call. Board hidden till the result.';

  // [title pattern, note] from best match to worst; thresholds live in config.tiers
  const TITLES = [
    ['Pakka {L}', 'No doubt at all. You could give directions here with your eyes closed.'],
    ['Mostly {L}', 'A strong match. One or two answers gave away your other life.'],
    ['{L}, Swalpa Adjust', 'You fit in here, but another pincode clearly has your heart too.'],
    ['Confused, But {L}', 'A little bit of everywhere. Very {C} of you.']
  ];

  // Friend compare lines, keyed by the two vibes in alphabetical order. {X} is the place with the first vibe, {Y} the other.
  const PAIRS = {
    OO: ['Both of you think the city peaked decades ago. You will agree on everything over one more chai.', 'Two old souls. Dinner by 8, home by 9, and a full review of how things used to be.'],
    PP: ['Brunch on one side, drinks on the other, and a bill neither of you will look at directly.', 'You will pick a new place, wait 45 minutes for a table and call it a great night.'],
    TT: ['Calendar invite sent, agenda attached. You will catch up between two calls and call it quality time.', 'Both free only after 9 pm. This friendship runs on food delivery and voice notes.'],
    FF: ['You both think the other lives far. You are both correct. See you at a wedding.', 'Two people with parking, peace and a long ride to everything. Meet midway, once a quarter.'],
    FO: ['{X} takes ninety minutes to reach {Y}, and {Y} says \u201cyou should have started earlier\u201d.', '{Y} has the food, {X} has the parking. A fair trade, if somebody drives.'],
    FP: ['{Y} says \u201cjust come over\u201d. {X} looks at the map and laughs. Video call it is.', '{X} has space, {Y} has plans. One of you is always the one travelling.'],
    FT: ['{Y} is free after 9 pm, {X} is asleep by 10. You have a one-hour window. Use it.', 'Both of you know every toll and flyover. This friendship is mostly live locations.'],
    OP: ['{X} wants dinner at 7:30 at the usual place. {Y} wants a 9:45 table somewhere new. Lunch it is.', '{Y} orders small plates. {X} asks where the rest of the food is. Good friends, different stomachs.'],
    OT: ['{X} has not changed in forty years. {Y} changes every quarter. Somehow it works.', '{Y} sends a calendar invite. {X} says \u201cjust come home\u201d. Go home.'],
    PT: ['{X} picks the place, {Y} expenses it. A perfect system.', '{Y} talks funding, {X} talks brunch. Both are describing the same Saturday.']
  };
  const SAME = ['Same pincode. You two have definitely fought over the same parking spot.', 'Same locality. One of you has to move, or you become flatmates.'];
  const CROSS = ' Different cities, though: somebody has to book a ticket.';

  // id, name, how to earn it; thresholds live in config.badges
  const BADGES = [
    ['first', 'Pehla Stamp', 'Get your first stamp'],
    ['pakka', 'Pakka Local', 'Match {pakka}% or more anywhere'],
    ['pair', 'Do Pincode, Ek Dil', 'Two different stamps in one city'],
    ['half', 'Aadha Sheher', '{half} stamps in one city'],
    ['hopper', 'City Hopper', 'Stamps in {hopper} cities'],
    ['all', 'Bharat Darshan', 'A stamp in every city'],
    ['streak', 'Roz Ka Customer', 'Answer the daily question {streak} days running'],
    ['jodi', 'Jodi No. 1', 'Compare codes with a friend']
  ];

  const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const SK = 'g:kal-locality:';

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const points = (o, k, w) => { const n = o.to.indexOf(k); return n < 0 ? 0 : w[n] || 0; };
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  const cityIds = C => C.cities.filter(id => CITIES[id]);

  // Ranks the tally and turns it into a match %. Pure, so it can be simulated.
  function judge(tally, asked, timeouts, blind, C) {
    const M = C.match;
    const ranked = shuffle(Object.keys(tally)).sort((a, b) => tally[b] - tally[a]);
    const top = ranked[0], second = ranked[1];
    const best = asked.reduce((s, q) => s + Math.max(...q.opts.map(o => points(o, top, C.weights))), 0);
    const fit = tally[top] / Math.max(1, best);
    const margin = Math.min(1, (tally[top] - tally[second]) / Math.max(1, tally[top]) / M.marginFull);
    const raw = M.floor + (M.ceil - M.floor) * (M.fitWeight * fit + M.marginWeight * margin) - M.timeoutPenalty * timeouts - M.blindPenalty * blind;
    const score = Math.round(KV.clamp(raw, M.min, M.ceil));
    let tier = C.tiers.findIndex(min => score >= min); if (tier < 0) tier = C.tiers.length;
    return { ranked, top, second, score, tier };
  }

  // ---------- saved collection: every read is validated, so garbage or missing storage means an empty book ----------
  function loadBook(C) {
    const raw = KV.store.get(SK + 'book', null), book = {};
    cityIds(C).forEach(id => {
      book[id] = {};
      const src = isObj(raw) && isObj(raw[id]) ? raw[id] : {};
      Object.keys(CITIES[id].places).forEach(k => { const v = Number(src[k]); if (isFinite(v) && v > 0) book[id][k] = Math.round(KV.clamp(v, 1, 99)); });
    });
    return book;
  }
  function loadLast(C) {
    const v = KV.store.get(SK + 'last', null);
    if (!isObj(v) || cityIds(C).indexOf(v.c) < 0) return null;
    const P = CITIES[v.c].places, s = Number(v.s);
    if (!P[v.k] || !P[v.r] || v.k === v.r || !isFinite(s)) return null;
    return { c: v.c, k: v.k, r: v.r, s: Math.round(KV.clamp(s, 1, 99)) };
  }
  function loadDaily() {
    const v = KV.store.get(SK + 'daily', null), d = { day: 0, pick: -1, streak: 0, moods: {} };
    if (!isObj(v)) return d;
    if (Number.isInteger(v.day) && v.day > 0) d.day = v.day;
    if (Number.isInteger(v.pick) && v.pick >= 0 && v.pick < 4) d.pick = v.pick;
    if (Number.isInteger(v.streak) && v.streak > 0) d.streak = Math.min(v.streak, 9999);
    if (isObj(v.moods)) Object.keys(CITIES).forEach(id => { const n = Number(v.moods[id]); if (Number.isInteger(n) && n > 0) d.moods[id] = Math.min(n, 9999); });
    return d;
  }
  const loadFlags = () => { const v = KV.store.get(SK + 'flags', null); return isObj(v) ? { jodi: v.jodi === true, pakka: v.pakka === true } : { jodi: false, pakka: false }; };
  const today = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };

  function summary(C) {
    const book = loadBook(C), ids = cityIds(C);
    const per = ids.map(id => Object.keys(book[id]).length);
    return { book, ids, per, stamps: per.reduce((a, b) => a + b, 0), cities: per.filter(n => n > 0).length, total: ids.reduce((s, id) => s + Object.keys(CITIES[id].places).length, 0) };
  }
  function earned(C) {
    const s = summary(C), f = loadFlags(), d = loadDaily(), B = C.badges, most = Math.max(0, ...s.per);
    const live = d.day >= today() - 1 ? d.streak : 0;
    return { first: s.stamps > 0, pakka: f.pakka, pair: most >= B.pair, half: most >= B.half, hopper: s.cities >= B.hopper, all: s.cities === s.ids.length, streak: live >= B.streak || KV.store.get(SK + 'streakBadge', false) === true, jodi: f.jodi };
  }

  // Friend code: city, top place, runner-up and match % packed into four letters plus a check letter.
  function encode(C, last) {
    const ids = cityIds(C), keys = Object.keys(CITIES[last.c].places);
    let n = ((ids.indexOf(last.c) * 16 + keys.indexOf(last.k)) * 16 + keys.indexOf(last.r)) * 128 + last.s, s = '', sum = 0;
    for (let i = 0; i < 4; i++) { const d = n % 32; s = ALPHA[d] + s; sum += d * (i + 3); n = Math.floor(n / 32); }
    return 'KV-' + s + ALPHA[(sum + 11) % 32];
  }
  function decode(C, text) {
    let t = String(text || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (t.length === 7 && t.slice(0, 2) === 'KV') t = t.slice(2);
    if (t.length !== 5) return null;
    let n = 0, sum = 0;
    for (let i = 0; i < 4; i++) { const d = ALPHA.indexOf(t[i]); if (d < 0) return null; n = n * 32 + d; sum += d * (6 - i); }
    if (ALPHA[(sum + 11) % 32] !== t[4]) return null;
    const s = n % 128, r = Math.floor(n / 128) % 16, k = Math.floor(n / 2048) % 16, ci = Math.floor(n / 32768);
    const id = cityIds(C)[ci]; if (!id) return null;
    const keys = Object.keys(CITIES[id].places);
    if (!keys[k] || !keys[r] || k === r || s < 1 || s > 99) return null;
    return { c: id, k: keys[k], r: keys[r], s };
  }
  // Symmetric, so both friends see the same number and line.
  function compare(C, a, b) {
    const X = C.compat, pa = CITIES[a.c].places[a.k], pb = CITIES[b.c].places[b.k];
    const seed = [encode(C, a), encode(C, b)].sort().join('');
    let h = 7; for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 100003;
    const same = a.c === b.c && a.k === b.k, cross = a.c !== b.c;
    const first = pa[5] <= pb[5] ? [pa, pb] : [pb, pa], key = first[0][5] + first[1][5];
    const base = same ? X.same : (X.pair[key] || X.fallback) + (cross ? X.crossCity : 0);
    const pct = Math.round(KV.clamp(base + (h % (2 * X.jitter + 1)) - X.jitter, X.min, X.max));
    const lines = same ? SAME : PAIRS[key] || SAME;
    const line = lines[h % lines.length].replace('{X}', first[0][0]).replace('{Y}', first[1][0]).replace('{X}', first[0][0]).replace('{Y}', first[1][0]);
    return { pct, line: line + (cross ? CROSS : '') };
  }

  KV.games['kal-locality'] = {
    group: 'kal', name: 'Which Locality Are You?', deva: '\u092a\u0924\u093e',
    tagline: 'Ten quick questions per city. One pincode that explains your whole personality.',
    how: ['Tap the answer that sounds most like you. No right answers, only pincodes.', 'Watch the board: it shows which localities you are leaning towards.', 'Each question has a short timer. Dither and the city answers for you.', 'Every result is a stamp. Six cities, sixty stamps, one daily question.'],
    controls: 'Tap an answer, or press 1 to 4 on the keyboard.',
    scoreLabel: 'match', shareTail: 'Which one are you?', skipIntro: true,
    progress() {
      try { const C = window.KV_CONFIG['kal-locality'], s = summary(C); return s.stamps ? s.stamps + ' of ' + s.total + ' stamps \u00b7 ' + s.cities + (s.cities === 1 ? ' city' : ' cities') : ''; } catch (e) { return ''; }
    },
    create(stage, api) {
      const C = api.config, N = C.rounds.length, W = C.weights;
      const root = KV.el('div', 'kal-locality-root');
      stage.appendChild(root);
      let loop = null, onKey = null, dead = false;
      const keys = KV.keys(k => { if (onKey) onKey(k); });
      const pulse = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
      const btn = (label, cls, fn) => { const b = KV.el('button', 'btn ' + (cls || '')); b.type = 'button'; b.textContent = label; b.addEventListener('click', () => { if (!dead) fn(b); }); return b; };
      const text = (tag, cls, s) => { const e = KV.el(tag, cls); e.textContent = s; return e; };
      function clear(cls) { if (loop) { loop.stop(); loop = null; } onKey = null; root.innerHTML = ''; root.className = 'kal-locality-root' + (cls ? ' ' + cls : ''); }
      const head = (title, sub) => { const h = KV.el('div', 'kal-locality-head'); h.append(text('h4', '', title)); if (sub) h.append(text('p', '', sub)); return h; };
      const back = () => btn('Back to stamp book', 'alt kal-locality-back', () => { KV.sfx('tap'); menu(); });

      // ---------- stamp book (first screen once something is saved) ----------
      function menu() {
        clear('kal-locality-menu');
        const s = summary(C), d = loadDaily(), got = earned(C), nBadges = BADGES.filter(b => got[b[0]]).length;
        const dailyDone = d.day === today(), streak = d.day >= today() - 1 ? d.streak : 0;
        api.hud([['Stamps', s.stamps + ' / ' + s.total], ['Cities', s.cities + ' / ' + s.ids.length], ['Daily', dailyDone ? 'Done' : 'New', !dailyDone]]);
        root.append(head('Your stamp book', 'Pick a city. Every result stamps one locality.'));
        const grid = KV.el('div', 'kal-locality-cities');
        let focus = null;
        s.ids.forEach((id, i) => {
          const b = btn('', 'kal-locality-city', () => { KV.sfx('tap'); cityPage(id); });
          const n = s.per[i], all = Object.keys(CITIES[id].places).length;
          b.append(text('b', '', CITIES[id].name), text('span', '', n ? n + ' / ' + all : 'New'));
          const pips = KV.el('i'); pips.style.setProperty('--got', Math.round(100 * n / all) + '%'); b.append(pips);
          if (!n) b.classList.add('kal-locality-fresh');
          if (fresh && fresh.c === id) b.classList.add('kal-locality-bump');
          if (!focus && !n) focus = b;
          grid.append(b);
        });
        const row = KV.el('div', 'kal-locality-row');
        const dq = btn(dailyDone ? 'Daily: done' + (streak > 1 ? ' \u00b7 ' + streak + ' days' : '') : 'Daily question', dailyDone ? 'alt' : '', () => { KV.sfx('tap'); daily(); });
        row.append(dq, btn('Friend compare', 'alt', () => { KV.sfx('tap'); friend(); }));
        const next = BADGES.find(b => !got[b[0]]);
        const bl = btn('', 'alt kal-locality-badgeline', () => { KV.sfx('tap'); badges(); });
        bl.append(text('b', '', 'Badges ' + nBadges + ' / ' + BADGES.length), text('span', '', next ? 'Next: ' + next[1] : 'All collected. Legend.'));
        root.append(grid, row, bl);
        (focus || grid.firstChild).focus({ preventScroll: true });
        fresh = null;
      }

      function cityPage(id) {
        clear('kal-locality-menu');
        const city = CITIES[id], book = loadBook(C)[id], keysAll = Object.keys(city.places), n = Object.keys(book).length;
        api.hud([['City', city.name], ['Stamps', n + ' / ' + keysAll.length], ['Best', n ? Math.max(...Object.values(book)) + '%' : '\u2013']]);
        root.append(head(city.name, n === keysAll.length ? 'Full page. You are officially from everywhere.' : n ? 'Answer differently to land in a new locality.' : 'No stamps here yet. Ten questions will fix that.'));
        const grid = KV.el('div', 'kal-locality-stamps');
        keysAll.forEach(k => {
          const st = KV.el('span', book[k] ? 'kal-locality-got' : '');
          st.append(text('b', '', city.places[k][0]), text('small', '', book[k] ? book[k] + '%' : 'not yet'));
          grid.append(st);
        });
        const go = btn('Play ' + city.name, 'kal-locality-play', () => { KV.sfx('tap'); quiz(id); });
        root.append(grid, go, back());
        go.focus({ preventScroll: true });
      }

      function badges() {
        clear('kal-locality-menu');
        const got = earned(C);
        root.append(head('Badges', 'Small honours for serious pincode research.'));
        const list = KV.el('div', 'kal-locality-badges');
        BADGES.forEach(([id, name, how]) => {
          const li = KV.el('span', got[id] ? 'kal-locality-got' : '');
          li.append(text('b', '', name), text('small', '', how.replace(/\{(\w+)\}/, (m, k) => C.badges[k])));
          list.append(li);
        });
        const b = back(); root.append(list, b); b.focus({ preventScroll: true });
      }

      function daily() {
        clear('kal-locality-menu');
        const day = today(), d = loadDaily(), item = DAILY[day % DAILY.length], done = d.day === day;
        root.append(head('Daily question', 'One a day. Same question for everyone today.'));
        const card = KV.el('div', 'kal-locality-card');
        card.append(text('p', 'kal-locality-q', item[0]));
        const list = KV.el('div', 'kal-locality-opts'), out = text('p', 'kal-locality-react', '');
        const buttons = item.slice(1).map((o, i) => {
          const b = KV.el('button', 'btn', '<kbd>' + (i + 1) + '</kbd><span></span>');
          b.type = 'button'; b.lastChild.textContent = o[0];
          b.addEventListener('click', () => answer(i, true));
          list.append(b); return b;
        });
        function answer(i, live) {
          const o = item[i + 1]; if (!o || dead) return;
          if (live) {
            if (loadDaily().day === day) return;
            const streak = d.day === day - 1 ? d.streak + 1 : 1;
            d.moods[o[1]] = (d.moods[o[1]] || 0) + 1;
            KV.store.set(SK + 'daily', { day, pick: i, streak, moods: d.moods }); d.day = day; d.streak = streak;
            if (streak >= C.badges.streak) KV.store.set(SK + 'streakBadge', true);
            KV.sfx('good');
          }
          buttons.forEach((b, n) => { b.disabled = true; if (n === i) b.classList.add('kal-locality-picked'); });
          const top = Object.keys(d.moods).sort((a, b) => d.moods[b] - d.moods[a])[0];
          out.textContent = o[2] + ' Today you are a little bit ' + CITIES[o[1]].name + '.' + (d.streak > 1 ? ' Streak: ' + d.streak + ' days.' : '') + (top && d.moods[top] > 1 ? ' Overall mood: ' + CITIES[top].name + '.' : '') + ' New question tomorrow.';
          out.classList.remove('kal-locality-quiet'); if (live) pulse(out, 'kal-locality-pop');
          onKey = null;
        }
        card.append(list);
        const b = back(); root.append(card, out, b);
        if (done && d.pick >= 0) { answer(d.pick, false); b.focus({ preventScroll: true }); }
        else { out.classList.add('kal-locality-quiet'); onKey = k => { const i = '1234'.indexOf(k); if (k.length === 1 && i >= 0) answer(i, true); }; }
      }

      function friend() {
        clear('kal-locality-menu');
        const me = loadLast(C);
        root.append(head('Friend compare', 'Swap codes with a friend to see if you two can share a city.'));
        const mine = KV.el('div', 'kal-locality-mine');
        const out = text('p', 'kal-locality-react kal-locality-quiet', '');
        if (me) {
          const code = encode(C, me), p = CITIES[me.c].places[me.k];
          mine.append(text('small', '', 'Your code \u00b7 ' + p[0] + ', ' + CITIES[me.c].name), text('b', '', code));
          mine.append(btn('Copy my code', 'alt', b => {
            const msg = 'My locality code is ' + code + '. Paste it in Which Locality Are You? on KaleshVerse to see if we can share a city.';
            const done = ok => { b.textContent = ok ? 'Copied' : 'Copy failed: ' + code; };
            try { navigator.clipboard.writeText(msg).then(() => done(true), () => done(false)); } catch (e) { done(false); }
          }));
        } else mine.append(text('small', '', 'Play one city to get your own code.'));
        const form = KV.el('form', 'kal-locality-form');
        const input = KV.el('input', 'kal-locality-code'); input.type = 'text'; input.maxLength = 12; input.placeholder = 'KV-XXXXX';
        input.setAttribute('aria-label', 'Friend\u2019s code'); input.autocomplete = 'off'; input.spellcheck = false; input.setAttribute('autocapitalize', 'characters');
        const go = KV.el('button', 'btn', 'Compare'); go.type = 'submit';
        form.append(input, go);
        form.addEventListener('submit', e => {
          e.preventDefault(); if (dead) return;
          const them = decode(C, input.value);
          out.classList.remove('kal-locality-quiet', 'kal-locality-late');
          if (!them) { out.textContent = 'That code does not look right. It should read like KV-AB2CD.'; out.classList.add('kal-locality-late'); KV.sfx('bad'); }
          else if (!me) { out.textContent = 'Your friend is ' + CITIES[them.c].places[them.k][0] + ', ' + CITIES[them.c].name + '. Play one city to compare.'; }
          else if (encode(C, them) === encode(C, me)) { out.textContent = 'That is your own code. Self-love is nice, but send it to a friend.'; KV.sfx('tap'); }
          else {
            const r = compare(C, me, them), tp = CITIES[them.c].places[them.k];
            out.textContent = CITIES[me.c].places[me.k][0] + ' \u00d7 ' + tp[0] + (them.c !== me.c ? ' (' + CITIES[them.c].name + ')' : '') + ': ' + r.pct + '% compatible. ' + r.line;
            const f = loadFlags(); f.jodi = true; KV.store.set(SK + 'flags', f); KV.sfx('coin');
          }
          pulse(out, 'kal-locality-pop');
        });
        root.append(mine, form, out, back());
      }

      // ---------- the quiz for one city ----------
      function quiz(cityId) {
        clear();
        const city = CITIES[cityId], PLACES = city.places;
        const dots = KV.el('div', 'kal-locality-dots', C.rounds.map(() => '<span></span>').join(''));
        const lean = KV.el('div', 'kal-locality-lean', '<b>Leaning towards</b><div class="kal-locality-lean-row"><span></span><span></span><span></span></div><p></p>');
        const leanSlots = [...lean.querySelectorAll('span')], leanMsg = lean.querySelector('p');
        const body = KV.el('div', 'kal-locality-body');
        root.append(dots, lean, body);

        const pools = { quad: shuffle(city.quad), duo: shuffle(city.duo) };
        const order = C.rounds.map(kind => pools[kind].pop());
        const tally = {}; Object.keys(PLACES).forEach(k => { tally[k] = 0; });
        const lateLines = LATE.concat(city.late);
        let idx = -1, opts = [], buttons = [], fill = null, react = null, card = null, cont = null;
        let t = 0, limit = 0, phase = 'deal', ended = false, timeouts = 0, blind = 0, idleRun = 0;
        let leader = null, lastSec = 0, verdict = null, elim = [], chips = {};

        const rankNow = () => Object.keys(tally).filter(k => tally[k] > 0).sort((a, b) => tally[b] - tally[a]);

        function paintLean() {
          const dark = idx >= N - C.hideLeanLast, top = rankNow().slice(0, 3);
          lean.classList.toggle('kal-locality-dark', dark || !top.length);
          leanMsg.textContent = dark ? DARK : 'Answer one and ' + city.name + ' starts guessing.';
          if (dark) return;
          leanSlots.forEach((s, i) => {
            const k = top[i], label = k ? PLACES[k][0] : '';
            s.style.setProperty('--fill', k ? Math.round(100 * tally[k] / tally[top[0]]) + '%' : '0%');
            if (s.textContent !== label) { s.textContent = label; if (k) pulse(s, 'kal-locality-bump'); }
            s.hidden = !k;
          });
        }

        function paintDots(missed) {
          [...dots.children].forEach((d, i) => {
            if (i < idx) { if (!d.className) d.className = 'kal-locality-done'; }
            else if (i === idx) d.className = phase === 'react' ? (missed ? 'kal-locality-missed' : 'kal-locality-done') : 'kal-locality-on';
          });
        }

        function ask() {
          idx++; phase = 'deal'; t = C.dealSeconds;
          const item = order[idx], kind = C.rounds[idx];
          limit = C.seconds[kind] * (idleRun >= C.idleAfter ? C.idleFactor : 1); lastSec = Math.ceil(limit);
          opts = shuffle(item.opts);
          body.innerHTML = '';
          card = KV.el('div', 'kal-locality-card kal-locality-' + kind);
          const kicker = KV.el('p', 'kal-locality-kicker'); kicker.textContent = city.name + ' \u00b7 ' + (kind === 'duo' ? 'quick one ' : '') + (idx + 1) + ' of ' + N;
          const q = KV.el('p', 'kal-locality-q'); q.textContent = item.q;
          const list = KV.el('div', 'kal-locality-opts');
          buttons = opts.map((o, i) => {
            const b = KV.el('button', 'btn', '<kbd>' + (i + 1) + '</kbd><span></span>');
            b.type = 'button'; b.lastChild.textContent = o.a; b.style.animationDelay = (0.08 + i * 0.07) + 's';
            b.addEventListener('click', () => choose(i, false));
            list.appendChild(b); return b;
          });
          const bar = KV.el('div', 'timer', '<i></i>'); fill = bar.firstChild;
          card.append(kicker, q, list, bar);
          react = KV.el('p', 'kal-locality-react');
          react.textContent = idx === 0 ? 'Tap the one that sounds like you. Go with your gut.' : (kind === 'duo' ? 'This or that. Jaldi bolo.' : '');
          if (!react.textContent) react.classList.add('kal-locality-quiet');
          body.append(card, react);
          paintDots(); paintLean();
        }

        function floatChips(list) {
          const row = KV.el('div', 'kal-locality-floats');
          row.style.top = (lean.offsetTop + lean.offsetHeight - 4) + 'px';
          list.forEach((k, n) => {
            const f = KV.el('span'); f.textContent = '+ ' + PLACES[k][0];
            f.style.animationDelay = n * 0.09 + 's';
            row.appendChild(f);
          });
          row.lastChild.addEventListener('animationend', () => row.remove());
          root.appendChild(row);
        }

        function choose(i, late) {
          if (phase !== 'ask' || ended || dead) return;
          const o = opts[i], spent = limit - Math.max(0, t), rushed = !late && spent < C.blindSeconds;
          o.to.forEach((k, n) => { tally[k] += W[n] || 0; });
          if (late) { timeouts++; idleRun++; } else idleRun = 0;
          if (rushed) blind++;
          phase = 'react'; t = C.reactSeconds;
          card.classList.remove('kal-locality-hurry');
          buttons.forEach((b, n) => { b.disabled = true; if (n === i) b.classList.add('kal-locality-picked'); });
          floatChips(o.to.slice(0, W.length));

          const now = rankNow()[0], dark = idx >= N - C.hideLeanLast;
          let line = late ? KV.pick(lateLines) : rushed ? KV.pick(BLIND) : o.r;
          if (!late && !rushed && !dark && leader && now !== leader) line += ' ' + KV.pick(LEADS).replace('{L}', PLACES[now][0]);
          const swapped = leader && now !== leader; leader = now;
          react.textContent = line;
          react.className = 'kal-locality-react' + (late || rushed ? ' kal-locality-late' : '');
          pulse(react, 'kal-locality-pop');
          if (late || rushed) pulse(card, 'kal-locality-shake');
          KV.sfx(late || rushed ? 'bad' : swapped && !dark ? 'coin' : 'good');
          paintDots(late); paintLean();
        }

        function startReveal() {
          verdict = judge(tally, order, timeouts, blind, C);
          phase = 'elim'; t = C.reveal.elimEvery * 2;
          lean.hidden = true; body.innerHTML = '';
          const box = KV.el('div', 'kal-locality-reveal', '<p>Checking your pincode\u2026</p><small>Asking three autos, two uncles and one very confident security guard.</small><div class="kal-locality-chips"></div>');
          const grid = box.lastChild; chips = {};
          shuffle(Object.keys(PLACES)).forEach(k => { const c = KV.el('span'); c.textContent = PLACES[k][0]; chips[k] = c; grid.appendChild(c); });
          elim = verdict.ranked.slice(2).reverse();
          cont = box.firstChild;
          body.appendChild(box);
        }

        function showBoard() {
          phase = 'board'; t = C.reveal.boardSeconds;
          const v = verdict, p = PLACES[v.top], top3 = v.ranked.slice(0, 3).filter(k => tally[k] > 0);
          const sum = top3.reduce((s, k) => s + tally[k], 0) || 1;
          body.innerHTML = '';
          const board = KV.el('div', 'kal-locality-board',
            '<p class="kal-locality-youare">You are</p>' +
            '<div class="kal-locality-sign"><span></span><strong></strong><small></small></div>' +
            '<div class="kal-locality-pct"><b></b><span>match</span><em></em></div>' +
            '<p class="kal-locality-tag"></p><div class="kal-locality-mix"></div>' +
            '<p class="kal-locality-foot">KaleshVerse \u00b7 Which one are you?</p>');
          const script = board.querySelector('.kal-locality-sign span');
          if (p[1]) { script.textContent = p[1]; script.lang = city.lang; } else script.remove();
          const strong = board.querySelector('strong'); strong.textContent = p[0];
          if (p[0].length > 12) strong.classList.add('kal-locality-long');
          board.querySelector('.kal-locality-sign small').textContent = city.name + (p[2] ? ' ' + p[2].slice(0, 3) + ' ' + p[2].slice(3) : '');
          board.querySelector('.kal-locality-pct b').textContent = v.score + '%';
          board.querySelector('em').textContent = TITLES[v.tier][0].replace('{L}', '').replace(/^[\s,]+|[\s,]+$/g, '');
          board.querySelector('.kal-locality-tag').textContent = '\u201c' + p[3] + '\u201d';
          const mix = board.querySelector('.kal-locality-mix');
          top3.forEach((k, i) => {
            const pc = Math.round(100 * tally[k] / sum), row = KV.el('div', '', '<span></span><i><u></u></i><b></b>');
            row.firstChild.textContent = PLACES[k][0]; row.lastChild.textContent = pc + '%';
            row.querySelector('u').style.width = pc + '%'; row.querySelector('u').style.animationDelay = (0.5 + i * 0.15) + 's';
            mix.appendChild(row);
          });
          const go = KV.el('button', 'btn kal-locality-go', '<i></i><span>Roast me properly</span>');
          go.type = 'button'; go.addEventListener('click', finish); fill = go.firstChild;
          body.append(board, go);
          go.focus({ preventScroll: true });
          KV.sfx('coin');
        }

        function finish() {
          if (ended || dead || phase !== 'board') return; ended = true;
          const v = verdict, p = PLACES[v.top];
          const pair = tally[v.top] + tally[v.second] || 1, share = Math.round(100 * tally[v.second] / pair);
          const before = earned(C), book = loadBook(C), isNew = !book[cityId][v.top];
          book[cityId][v.top] = Math.max(book[cityId][v.top] || 0, v.score);
          KV.store.set(SK + 'book', book);
          const last = { c: cityId, k: v.top, r: v.second, s: v.score };
          KV.store.set(SK + 'last', last);
          if (v.score >= C.badges.pakka) { const f = loadFlags(); f.pakka = true; KV.store.set(SK + 'flags', f); }
          const after = earned(C), won = BADGES.filter(b => after[b[0]] && !before[b[0]]).map(b => b[1]);
          const have = Object.keys(book[cityId]).length, all = Object.keys(PLACES).length;
          fresh = { c: cityId, k: v.top };
          const note = (isNew ? 'New stamp: ' + p[0] + '. ' : 'You already had the ' + p[0] + ' stamp. Answer differently to land somewhere new. ') +
            (won.length ? 'Badge unlocked: ' + won.join(', ') + '. ' : '') + 'Your friend code is ' + encode(C, last) + '.';
          const stats = [['Runner-up', PLACES[v.second][0] + ' (' + (100 - share) + ' / ' + share + ')'], [city.name + ' stamps', have + ' of ' + all]];
          if (timeouts) stats.push(['City answered for you', timeouts + ' of ' + N]); else if (blind) stats.push(['Blind taps', blind + ' of ' + N]);
          body.innerHTML = '';
          api.end({
            score: v.score, display: v.score + '%', title: TITLES[v.tier][0].replace('{L}', p[0]), blurb: p[4], note, stats,
            sub: city.name, nextLabel: 'Stamp book: pick the next city'
          });
        }

        onKey = k => {
          const i = '1234'.indexOf(k);
          if (k.length === 1 && i >= 0 && i < opts.length) choose(i, false);
        };

        loop = KV.loop(dt => {
          t -= dt;
          if (phase === 'deal') {
            if (t <= 0) { phase = 'ask'; t = limit; }
          } else if (phase === 'ask') {
            fill.style.transform = 'scaleX(' + Math.max(0, t / limit) + ')';
            const sec = Math.ceil(t);
            if (sec !== lastSec) { lastSec = sec; if (sec > 0 && sec <= C.warnSeconds) { KV.sfx('tick'); card.classList.add('kal-locality-hurry'); } }
            if (t <= 0) choose(Math.floor(Math.random() * opts.length), true);
          } else if (phase === 'react') {
            if (t <= 0) { phase = 'out'; t = C.outSeconds; card.classList.add('kal-locality-out'); }
          } else if (phase === 'out') {
            if (t <= 0) { if (idx + 1 < N) ask(); else startReveal(); }
          } else if (phase === 'elim') {
            if (t <= 0) {
              if (elim.length) { chips[elim.shift()].className = 'kal-locality-cut'; KV.sfx('tick'); t = C.reveal.elimEvery; }
              else {
                phase = 'duel'; t = C.reveal.duelSeconds;
                cont.textContent = 'It is between ' + PLACES[verdict.top][0] + ' and ' + PLACES[verdict.second][0] + '\u2026';
                [verdict.top, verdict.second].forEach(k => chips[k].className = 'kal-locality-final');
                KV.sfx('tap');
              }
            }
          } else if (phase === 'duel') {
            if (t <= 0) showBoard();
          } else if (phase === 'board') {
            fill.style.transform = 'scaleX(' + KV.clamp(t / C.reveal.boardSeconds, 0, 1) + ')';
            if (t <= 0) { finish(); return; }
          }
          const asking = phase === 'ask' || phase === 'deal', secs = phase === 'ask' ? Math.max(0, Math.ceil(t)) : null;
          api.hud([
            [city.name, Math.min(idx + 1, N) + ' / ' + N],
            ['Time', secs == null ? (asking ? Math.ceil(limit) + ' s' : '\u2013') : secs + ' s', secs != null && secs <= C.warnSeconds],
            ['Slips', timeouts + blind, timeouts + blind > 0]
          ]);
        });

        ask();
      }

      // First visit drops straight into the default city; the stamp book appears once there is a stamp.
      if (summary(C).stamps > 0) menu(); else quiz(cityIds(C)[0]);
      return { destroy() { dead = true; if (loop) loop.stop(); keys.dispose(); onKey = null; } };
    }
  };
  // Exposed for simulation and tests only.
  KV.games['kal-locality']._dev = { CITIES, DAILY, judge, encode, decode, compare };
})();
