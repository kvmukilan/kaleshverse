// Society Kalesh tuning. Meters run 0..max; fund is shown as thousands of rupees.
window.KV_CONFIG['kal-society'] = {
  seconds: 90, days: 30, max: 100,
  start: { peace: 60, fund: 60, sanity: 60 },
  warnBelow: 25, midBelow: 50, fundUnit: 1000,
  firstSpawn: 1.6, typing: 1.2, spawnEvery: { start: 4.2, min: 1.5 },
  timer: { start: 12, min: 7.5 }, hotBelow: 0.35, maxPending: 3, replyLock: 0.35,
  ignore: { peace: -10, sanity: -6 }, pileOn: 2, pileOnDelay: 0.5,
  // group life between complaints: good mornings, forwards, residents replying to each other
  ambient: { first: 6.5, every: { start: 5, min: 3.6 }, replyDelay: 1.3, weights: { gm: 3, fwd: 3, chat: 4 } },
  gm: { life: 6, peace: 1 },
  forward: { life: 5.5, sanity: 2, peace: -3 },
  mute: { uses: 2, secs: 6, peace: -6, sanity: 6 },
  pin: { add: 8, cooldown: 10 },
  // costs on reply buttons are multiplied by up to this as the AGM nears
  costRise: 1.6,
  // quiet-moment jobs, one offered per meter after a reply empties the queue: [shanti, fund, dimag]
  chore: { peace: [4, 0, -2], fund: [-2, 4, 0], sanity: [0, 0, 4] },
  feedMax: 14, liveVisible: 28,
  streak: { every: 5, peace: 2 },
  rare: { chance: 0.05, gain: 4 },
  urgent: { chance: 0, timer: 0.55, penalty: 2 },
  burstGap: 0.5, resumeMs: 900000, dailyAfter: 2, endlessAfter: 3,
  score: { sum: 2, min: 4, agmBonus: 200, earlyMax: 150, streak: 4, endlessSec: 10, endlessReply: 8, neverSecs: 180, izzatBase: 10, izzatPer: 25, izzatStar: 10 },
  // Campaign: each month overrides the base tuning above and adds one twist. stars: [score for 2, score for 3].
  levels: [
    { seconds: 70, fwd: false, costRise: 1, spawnEvery: { start: 4.8, min: 2.8 }, stars: [1000, 1120] },
    { seconds: 75, costRise: 1.2, spawnEvery: { start: 4.4, min: 2.3 }, stars: [950, 1120] },
    { seconds: 80, costRise: 1.3, spawnEvery: { start: 4.2, min: 1.9 }, burst: 0.35, stars: [930, 1050] },
    { seconds: 80, costRise: 1.3, spawnEvery: { start: 4.2, min: 1.8 }, fundCost: 1.5, stars: [850, 1040] },
    { seconds: 85, costRise: 1.4, spawnEvery: { start: 4.0, min: 1.7 }, leak: { key: 'peace', every: 5, by: -2 }, stars: [830, 1040] },
    { seconds: 85, costRise: 1.4, spawnEvery: { start: 4.0, min: 1.6 }, urgent: { chance: 0.3, timer: 0.55, penalty: 2 }, stars: [900, 1080] },
    { seconds: 90, costRise: 1.5, spawnEvery: { start: 3.8, min: 1.6 }, leak: { key: 'sanity', every: 4, by: -2 }, stars: [700, 1000] },
    { seconds: 90, costRise: 1.5, spawnEvery: { start: 3.8, min: 1.5 }, blind: 0.5, stars: [720, 850] },
    { seconds: 95, costRise: 1.5, spawnEvery: { start: 3.6, min: 1.5 }, peaceLoss: 1.6, burst: 0.25, stars: [700, 830] },
    { seconds: 110, costRise: 1.6, spawnEvery: { start: 3.4, min: 1.4 }, burst: 0.3, urgent: { chance: 0.2, timer: 0.55, penalty: 2 }, blind: 0.2, leak: { key: 'fund', every: 7, by: -2 }, stars: [600, 840] }
  ],
  daily: { seconds: 90, costRise: 1.5, spawnEvery: { start: 4.0, min: 1.6 }, burst: 0.25, urgent: { chance: 0.15, timer: 0.55, penalty: 2 }, stars: [850, 1050] },
  // endless: `seconds` is how long the ramp takes; costs keep rising after it
  endless: { seconds: 120, costRise: 1.6, spawnEvery: { start: 4.0, min: 1.4 }, burst: 0.25, urgent: { chance: 0.15, timer: 0.55, penalty: 2 } },
  upgrades: {
    yoga: { cost: 80, add: 15 }, fd: { cost: 80, add: 15 }, joshi: { cost: 120, mult: 1.3 }, mute3: { cost: 120, add: 1 },
    chai: { cost: 160, add: 2 }, skin: { cost: 160, mult: 0.6 }, admin: { cost: 200, life: 3, peace: 2 }
  }
};
KV.stretch(KV_CONFIG['kal-society'], KV_CONFIG.site.readPace, [
  'seconds', 'timer.*', 'spawnEvery.*', 'ambient.first', 'ambient.every.*', 'gm.life', 'forward.life', 'mute.secs', 'pin.add', 'pin.cooldown', 'score.neverSecs', 'levels.*.seconds', 'levels.*.spawnEvery.*', 'levels.*.leak.every', 'daily.seconds', 'daily.spawnEvery.*', 'endless.seconds', 'endless.spawnEvery.*'
]);
KV_CONFIG['kal-society'].score.endlessSec /= KV_CONFIG.site.readPace;

(function () {
  const KV = window.KV;
  const GROUP = 'Shanti Niketan Official (No GM msgs)';
  // who, flat, msg, opts: [label, shanti, fund, dimag, what happened]
  const COMPLAINTS = [
    { who: 'Sharma ji', flat: 'A-302', msg: 'Someone parked a white hatchback in MY slot. Again. I am blocking it with my scooter.', opts: [
      ['Call the tow truck', 9, -8, 1, 'Towed. The owner was Sharma ji\u2019s own damaad.'],
      ['Go down and mediate', 7, 0, -8, 'Forty minutes in the basement. Nobody moved. Everybody shouted.'],
      ['Fine both of them \u20b9500', -6, 6, 1, 'Both paid. Both are now united against you.']] },
    { who: 'Mrs. Mehta', flat: 'B-104', msg: 'C-501 is playing music at 1 AM. The bass is coming through my pillow.', opts: [
      ['Knock on C-501 yourself', 8, 0, -7, 'Bunty lowered it. He also invited you in. You declined.'],
      ['Circulate a strict notice', 3, 0, -2, 'Notice pasted in lift. Someone drew a moustache on it.'],
      ['Mute group, go to sleep', -8, 0, 7, 'You slept well. Mrs. Mehta did not. She has screenshots.']] },
    { who: 'Verma uncle', flat: 'A-101', msg: 'Water tanker was promised at 7. It is 10. I have soap in my eyes.', opts: [
      ['Order an emergency tanker', 10, -10, 2, 'Tanker arrived. Verma uncle is rinsed and grateful.'],
      ['Call the tanker wala 14 times', 6, 0, -9, 'He said \u201cbas paanch minute\u201d. Fourteen times.'],
      ['\u201cPlease adjust today\u201d', -9, 0, 3, 'Residents are adjusting. Loudly. In this group.']] },
    { who: 'Col. Bhalla (Retd)', flat: 'D-401', msg: 'Lift is stuck between 3 and 4 since morning. In my time this would be a court martial.', opts: [
      ['Pay the technician\u2019s visit fee', 9, -9, 2, 'Lift fixed. The Colonel saluted. You saluted back, somehow.'],
      ['Ask the watchman to \u201csee it\u201d', -5, 0, -3, 'He saw it. He confirmed it is stuck.'],
      ['\u201cStairs are good for health\u201d', -8, 0, 4, 'The seventh floor did not find it funny.']] },
    { who: 'Pinky aunty', flat: 'B-203', msg: 'Who used the terrace last night?? There are paper plates and one chappal.', opts: [
      ['Send housekeeping, fund pays', 7, -5, 2, 'Terrace cleaned. The chappal remains unclaimed.'],
      ['Check the CCTV footage', 6, 0, -8, 'Three hours of footage. It was the committee treasurer\u2019s birthday.'],
      ['Terrace booking fee from now', -4, 8, -1, 'New rule passed. New arguments unlocked.']] },
    { who: 'Bunty', flat: 'C-501', msg: 'Bro why is the wifi router of the clubhouse password changed. I have a client call.', opts: [
      ['Share the password', 4, 0, -1, 'Shared. Now forty people are streaming Natakflix on it.'],
      ['Clubhouse pass, \u20b9200 a month', -5, 7, 0, 'Bunty paid. Bunty also posted a long status about it.'],
      ['Explain it is for office use', -3, 0, -5, 'He replied with a voice note. Four minutes long.']] },
    { who: 'Tinku\u2019s mummy', flat: 'A-204', msg: 'Kids are not allowed to play cricket in the parking?? Where will they go? Tinku is crying.', opts: [
      ['Net the back lawn for cricket', 10, -9, 1, 'Nets are up. Tinku hit a six into D wing anyway.'],
      ['Allow it from 5 to 7 only', 5, 0, -3, 'Timings agreed. Now the car owners are typing.'],
      ['Rules are rules', -9, 0, 2, 'Tinku has been told you are the reason. He believes it.']] },
    { who: 'Mr. Rao', flat: 'D-102', msg: 'Stray dog feeding near gate is creating problem. Also some people are against me saying this.', opts: [
      ['Set up a feeding corner far from gate', 8, -5, -1, 'A corner with a board. Both sides call it their victory.'],
      ['Host a meeting of both sides', 6, 0, -10, 'Two hours. One samosa. Zero agreement, but they felt heard.'],
      ['\u201cNot a committee matter\u201d', -8, 0, 3, 'It is now very much a committee matter.']] },
    { who: 'Mrs. D\u2019Souza', flat: 'C-303', msg: 'Water is dripping from the flat above into my kitchen. They are saying it is \u201cnatural\u201d.', opts: [
      ['Send the society plumber', 9, -7, 1, 'Leak fixed. The upstairs flat says it was never leaking.'],
      ['Inspect it yourself', 5, 0, -7, 'You stood under the drip and confirmed: it is a drip.'],
      ['Bill the upstairs flat', -4, 6, -2, 'Recovered the money. Lost a dinner invitation.']] },
    { who: 'Chopra ji', flat: 'B-401', msg: 'Maintenance has gone up by \u20b9200?! I want to see every receipt since 2019.', opts: [
      ['Scan and send every receipt', 6, 0, -10, 'Sent 312 pages. He replied \u201cok\u201d.'],
      ['Waive his increase this once', 3, -6, 3, 'He is happy. Eleven others now want the same.'],
      ['\u201cRaise it at the AGM\u201d', -5, 0, 4, 'He has started a list of points. It is long.']] },
    { who: 'Nair sir', flat: 'D-203', msg: 'Generator did not start during power cut. My inverter also gave up. I am typing this in darkness.', opts: [
      ['Buy diesel and service it', 9, -10, 2, 'Generator roared back. So did everyone\u2019s AC.'],
      ['Go and crank it yourself', 7, 0, -8, 'It started on the ninth pull. Your shoulder did not recover.'],
      ['\u201cLight aa jayegi\u201d', -8, 0, 3, 'Light did come. After three hours and sixty messages.']] },
    { who: 'Pinky aunty', flat: 'B-203', msg: 'Bhookh Express delivery boys are using the residents\u2019 lift. With helmets on. I am not feeling safe.', opts: [
      ['Hire a lobby attendant', 7, -9, 2, 'Attendant hired. He mostly watches reels, but politely.'],
      ['Draft a delivery policy', 4, 0, -6, 'Policy drafted. Clause 4(b) is being debated since.'],
      ['Charge a parcel handling fee', -7, 7, -1, 'Fund is up. Biryani deliveries are now a political issue.']] },
    { who: 'Sharma ji', flat: 'A-302', msg: 'Whoever is drying clothes on the common corridor railing, I can see everything. EVERYTHING.', opts: [
      ['Install drying stands on terrace', 8, -6, 1, 'Stands installed. A bedsheet war has begun upstairs.'],
      ['Request politely, flat by flat', 6, 0, -8, 'Eleven doorbells. Seven lectures. Two cups of chai.'],
      ['\u20b9100 fine per towel', -6, 6, 0, 'Railings are empty. So is the goodwill.']] },
    { who: 'Mrs. Mehta', flat: 'B-104', msg: 'Renovation drilling in A-103 from 8 AM. On a SUNDAY. Is there no law?', opts: [
      ['Talk to the contractor', 7, 0, -6, 'He agreed to start at 10. He started at 8:15.'],
      ['Charge a renovation deposit', 2, 8, -3, 'Deposit collected. Drilling is now officially paid for.'],
      ['Put phone on silent', -9, 0, 6, 'Peaceful for you. A-103 has moved on to the hammer.']] },
    { who: 'Verma uncle', flat: 'A-101', msg: 'Good morning. Sharing 14 photos of flowers. Also, the garden has no flowers. Why?', opts: [
      ['Hire the mali twice a week', 8, -7, 2, 'Marigolds planted. Verma uncle is photographing them daily.'],
      ['Make him Garden In-charge', 7, 0, 3, 'He accepted with a speech. The garden has never been better.'],
      ['Remind: no GM messages', -6, 0, -2, 'He sent a \u201cGood Night\u201d instead. With 9 photos.']] },
    { who: 'Bunty', flat: 'C-501', msg: 'My guest\u2019s car got clamped?? He was here for 20 mins only. This is harassment bro.', opts: [
      ['Unclamp, waive the fine', 6, -3, -1, 'Unclamped. The guest left a one-star review of the society.'],
      ['Unclamp after he pays', -5, 6, -2, 'Paid in coins. All of it. In coins.'],
      ['Explain visitor parking rules', 2, 0, -7, 'You explained. He explained back. Nobody learnt anything.']] },
    { who: 'Col. Bhalla (Retd)', flat: 'D-401', msg: 'Night watchman was found sleeping at 0300 hours. I have photographic evidence.', opts: [
      ['Add a second night guard', 9, -10, 3, 'Two guards now. They take turns sleeping.'],
      ['Do a surprise round tonight', 6, 0, -9, 'You did the round. The guard was awake. You were not.'],
      ['Cut his day\u2019s pay', -6, 3, -2, 'He is awake now. And looking for another job.']] },
    { who: 'Tinku\u2019s mummy', flat: 'A-204', msg: 'Swimming pool is green. Not blue-green. GREEN green. Children\u2019s summer camp starts Monday.', opts: [
      ['Full cleaning and chlorine', 10, -11, 2, 'Pool is blue. Tinku says it smells like a hospital.'],
      ['Close the pool this season', -8, 5, 3, 'Pool closed. Summer camp is now happening in your lobby.'],
      ['Ask for volunteers to clean', 3, 0, -8, 'Two volunteers came. One was you.']] },
    { who: 'Mr. Rao', flat: 'D-102', msg: 'Festival committee wants \u20b92,000 per flat for the function. I never go. Why should I pay?', opts: [
      ['Make contribution voluntary', 6, -6, 0, 'Collections halved. The DJ has been downgraded to a speaker.'],
      ['Convince him over chai', 7, 3, -8, 'He paid after the third cup. And a guarantee of front-row seats.'],
      ['\u201cCompulsory. Committee decision.\u201d', -8, 6, 1, 'He paid. He will be raising it at the AGM, in detail.']] },
    { who: 'Mrs. D\u2019Souza', flat: 'C-303', msg: 'Pigeons have taken over the duct. Yesterday one came inside and sat on the fridge.', opts: [
      ['Install pigeon nets', 9, -8, 2, 'Nets up. The pigeons have shifted to your balcony.'],
      ['Go shoo them yourself', 4, 0, -7, 'They left for ten minutes. They came back with friends.'],
      ['Nets at residents\u2019 own cost', -5, 2, 2, 'Half the building did it. The pigeons chose the other half.']] },
    { who: 'Chopra ji', flat: 'B-401', msg: 'Who approved painting the building this \u201cpeach\u201d colour? It is looking like a sweet shop.', opts: [
      ['Run a poll for the colour', 6, 0, -6, 'Poll result: 31 colours, one vote each.'],
      ['Repaint the front in cream', 7, -12, 1, 'Cream it is. Chopra ji says it now looks like a hospital.'],
      ['\u201cPaint is already bought\u201d', -6, 2, 4, 'Peach stays. So does the sweet shop nickname.']] },
    { who: 'Nair sir', flat: 'D-203', msg: 'Garbage was not collected for two days. The smell has reached the third floor and my patience.', opts: [
      ['Pay a private collector today', 9, -6, 2, 'Bins are empty. The air is breathable. Briefly.'],
      ['Chase the contractor all day', 6, 0, -9, 'He came at 9 PM. You had called 22 times.'],
      ['\u201cSegregate properly first\u201d', -8, 0, 2, 'A wet-versus-dry debate has started. It is not dry.']] },
    { who: 'Pinky aunty', flat: 'B-203', msg: 'New tenant in A-403 is a bachelor. Just informing. No reason. Just informing.', opts: [
      ['\u201cHe pays rent. Welcome him.\u201d', 4, 0, 4, 'Silence in the group. Then one thumbs up. Progress.'],
      ['Collect a move-in charge', -3, 7, -1, 'Charge collected. He asked for a receipt. Fair.'],
      ['Promise to \u201ckeep an eye\u201d', 2, 0, -8, 'Pinky aunty now sends you his daily timings.']] },
    { who: 'Sharma ji', flat: 'A-302', msg: 'I am proposing we buy a society treadmill. I have found one for \u20b965,000 only. My cousin sells.', opts: [
      ['Approve it. Gym ho jayega.', 6, -13, 2, 'Treadmill delivered. Currently used for drying a towel.'],
      ['Ask for three quotations', 2, 0, -5, 'All three quotations are from the same cousin.'],
      ['\u201cWalk in the compound\u201d', -5, 0, 4, 'He is walking. Past your door. Every morning. Slowly.']] },
    { who: 'Mr. Rao', flat: 'D-102', msg: 'C-204 is charging his electric scooter from the parking common meter. Daily. Who is paying this bill? We are.', opts: [
      ['Install a paid charging point', 8, -9, 1, 'Point installed at \u20b912 a unit. Three more scooters appeared overnight.'],
      ['Bill C-204 \u20b9400 a month', -4, 5, -1, 'He paid. He also asked why the lobby AC is free then.'],
      ['Go and read the meter daily', 3, 0, -8, 'You now know the meter reading by heart. 48,213.']] },
    { who: 'Mrs. Mehta', flat: 'B-104', msg: 'Guard is not letting my maid in without Darwaza app approval. She is standing since 6:40. My chai is pending.', opts: [
      ['Print ID cards for all staff', 8, -5, 0, 'Cards printed. The cook\u2019s photo is of somebody else. Nobody minds.'],
      ['Approve each entry yourself', 5, 0, -9, '61 approvals before 8 AM. Your thumb has filed a complaint.'],
      ['\u201cRules are for safety\u201d', -8, 0, 2, 'Mrs. Mehta made her own chai. She will remember this.']] },
    { who: 'Nair sir', flat: 'D-203', msg: 'Overhead tank is overflowing since 5 AM. It is raining only on my balcony. Who is motor in-charge?', opts: [
      ['Fit an auto cut-off sensor', 9, -7, 2, 'Sensor fitted. It beeps. Loudly. At 5 AM. But no overflow.'],
      ['Run up and switch it off', 6, 0, -6, 'Seven floors. Lift was busy. Motor is off. So are your knees.'],
      ['Blame the watchman in the group', -6, 0, -2, 'He has read it. His nephew translated.']] },
    { who: 'Chopra ji', flat: 'B-401', msg: 'A silver car is parked in front of the main gate with \u201cback in 5 min\u201d on the dashboard. It has been 2 hours.', opts: [
      ['Announce it on the lobby speaker', 6, 0, -4, 'Owner came running. In a towel. From the gym.'],
      ['Clamp it, \u20b9500 fine', -3, 6, -1, 'Fine collected. The note now says \u201cback in 10 min\u201d.'],
      ['Push it aside with four volunteers', 8, 0, -8, 'It moved. One volunteer has pulled something. It is you.']] },
    { who: 'Pinky aunty', flat: 'B-203', msg: 'Somebody is taking my newspaper from the door. Only on Sundays. Only the supplement with the puzzles.', opts: [
      ['Order a society copy for the lobby', 7, -3, 1, 'Lobby copy arrives daily. The puzzle is always already filled.'],
      ['Wake up at 6 and catch the thief', 5, 0, -8, 'It was Verma uncle. He returns it by 9. He thought she knew.'],
      ['\u201cPlease read it online\u201d', -7, 0, 3, 'She has asked what is the password of online.']] },
    { who: 'Tinku\u2019s mummy', flat: 'A-204', msg: 'Lift has no fan since a week. Tinku counted 43 seconds from 7th floor to ground. In May. With his school bag.', opts: [
      ['Replace the fan today', 8, -4, 2, 'New fan. It only works when the door is open. Still, progress.'],
      ['Log a complaint with the lift company', 3, 0, -6, 'Ticket number is 9 digits long. Visit is \u201cwithin 7 working days\u201d.'],
      ['\u201c43 seconds only\u201d', -8, 0, 3, 'Tinku has now timed you climbing the stairs. He posted it.']] },
    { who: 'Bunty', flat: 'C-501', msg: 'bro Sab Milega Bazaar says DELIVERED. guard uncle says \u201cdekha nahi\u201d. it was earphones worth 1,499.', opts: [
      ['Build a parcel shelf with a register', 8, -5, 0, 'Shelf built. Register has 3 entries, all signed \u201cBunty\u201d.'],
      ['Check the gate camera', 6, 0, -7, 'Found it. Delivered to C-105. They had opened it \u201cby mistake\u201d.'],
      ['\u201cSociety is not responsible\u201d', -7, 0, 2, 'He agreed. Then he changed the group icon to a missing poster.']] },
    { who: 'Col. Bhalla (Retd)', flat: 'D-401', msg: 'Intercom is dead since three weeks. This morning I had to shout for the milk from the fourth floor balcony.', opts: [
      ['Repair the whole wing\u2019s wiring', 9, -10, 2, 'Intercom works. First call was the Colonel, testing. At 0545.'],
      ['Give everyone the guard\u2019s mobile number', 4, 0, -3, 'The guard now gets 90 calls a day. You are on his speed dial.'],
      ['\u201cShouting is working, no?\u201d', -9, 0, 3, 'He shouted your name next. The whole wing heard.']] }
  ];
  const PILE_ON = [
    ['Mrs. Mehta', '+1. Same problem.'], ['Verma uncle', 'Is Secretary sahab even reading this?'], ['Bunty', 'bro committee is on airplane mode'],
    ['Col. Bhalla (Retd)', 'Unacceptable. Noted in my diary.'], ['Chopra ji', 'This is what we pay \u20b93,500 maintenance for?'], ['Pinky aunty', 'I am not saying anything. But everyone is seeing.'],
    ['Nair sir', 'Second reminder. Kindly do the needful.'], ['Tinku\u2019s mummy', 'Blue ticks are showing. Just saying.'], ['Mr. Rao', 'In the old committee this never happened.'],
    ['Sharma ji', 'I will raise this at the AGM.'], ['Mrs. D\u2019Souza', 'Hello?? Anybody??'], ['Chopra ji', 'Forwarding this to the builder group also.'],
    ['Bunty', 'secretary uncle last seen: just now'], ['Mrs. Mehta', 'I have taken a screenshot. With time.']
  ];
  // who, greeting, line under it
  const GMS = [
    ['Verma uncle', 'Good Morning', 'Smile, it is free. Unlike maintenance.'],
    ['Mrs. D\u2019Souza', 'Happy Sunday', 'To all members and their families.'],
    ['Verma uncle', 'Suprabhat', 'Aapka din mangalmay ho. 14 photos attached.'],
    ['Nair sir', 'Good Morning', 'Today\u2019s thought: Be like a tree. Stay grounded.'],
    ['Pinky aunty', 'Good Night', 'Sweet dreams to all. (Sent at 6:10 AM.)'],
    ['Sharma ji', 'Happy Monday', 'Rise and shine, respected members.'],
    ['Col. Bhalla (Retd)', 'Good Morning', 'Early to bed, early to rise. Sent at 0500.'],
    ['Mrs. Mehta', 'Good Afternoon', 'Lunch ho gaya sabka?']
  ];
  // who, forward text, who falls for it, what they say
  const FORWARDS = [
    ['Verma uncle', 'Drinking jeera water at 4 AM facing east cures BP, sugar and laziness. Doctors are hiding this. Share in 10 groups.', 'Mrs. Mehta', 'Is this true?? I have set an alarm for 3:55.'],
    ['Pinky aunty', 'URGENT: Water supply will be cut for 3 days from tomorrow. My cousin in the municipality confirmed. Fill all buckets!!', 'Nair sir', 'Filled 11 buckets and the bathtub. Tank is now empty for everyone.'],
    ['Sharma ji', 'Free 50 GB data for all users today only. Click the blue link and forward to 20 people before midnight.', 'Chopra ji', 'I clicked. Now my phone is talking in another language.'],
    ['Mr. Rao', '2 BHK for sale, 5 min from highway (by helicopter). 62 lakh negotiable. Serious buyers DM. No brokers.', 'Bunty', 'uncle this is the 6th time. also I am a broker now'],
    ['Chopra ji', 'Tonight at 12:30 AM cosmic rays will pass near Earth. Switch off your phones and keep them away from the body.', 'Tinku\u2019s mummy', 'Switched off wifi also. Tinku\u2019s online class is tomorrow, will it be safe?'],
    ['Mrs. Mehta', 'A new Rs 1,000 note with a chip is coming. It can be tracked from satellite. Forwarded as received.', 'Col. Bhalla (Retd)', 'I have informed my bank manager. He did not take it seriously.'],
    ['Nair sir', 'Chota Basket is giving 5 kg onions free to the first 500 people who forward this message. I got mine!', 'Pinky aunty', 'Forwarded to 40 people. Where do I collect the onions?'],
    ['Bunty', 'guys vote for my cousin in Natakflix dance contest. link in bio. takes 2 min only. pls pls', 'Verma uncle', 'I voted 14 times. Is he the one in the yellow shirt?']
  ];
  // residents talking to each other: who, message, who replies, reply
  const CHATTER = [
    ['Bunty', 'anyone has a spare extension board? urgent', 'Mrs. Mehta', 'Beta, first return my steel stool. It is since Diwali.'],
    ['Verma uncle', 'Today\u2019s thought: Patience is bitter, but its fruit is sweet.', 'Chopra ji', 'Like the maintenance bill.'],
    ['Tinku\u2019s mummy', 'Tinku got 38 out of 40 in Maths!!', 'Pinky aunty', 'Very good. Who got 40?'],
    ['Nair sir', 'Whose black sedan has headlights ON since last night?', 'Bunty', 'mine uncle. battery is gone. anyone has jumper cables'],
    ['Mr. Rao', 'Lost: one steel dabba lid. Last seen at the potluck.', 'Mrs. D\u2019Souza', 'Mine is also missing. Since 2022. I know who has it.'],
    ['Col. Bhalla (Retd)', 'Morning walk group assembles at 0530 sharp.', 'Bunty', 'sir that is when I go to sleep'],
    ['Sharma ji', 'Wrong group. Kindly ignore.', 'Pinky aunty', 'Already read. Already forwarded.'],
    ['Mrs. Mehta', 'Who is frying fish at this hour?', 'Mrs. D\u2019Souza', 'It is 1 PM. It is called lunch.'],
    ['Chopra ji', 'Bhookh Express boy rang MY bell for C-501\u2019s biryani. Third time this week.', 'Bunty', 'uncle did you keep it. it shows delivered'],
    ['Pinky aunty', 'Tiffin service from B-203 starting Monday. Rajma chawal \u20b990. Order by 10 AM.', 'Sharma ji', 'No advertisements in the group please. Also, two plates.'],
    ['Mrs. D\u2019Souza', 'Does anyone have the plumber Raju\u2019s number?', 'Nair sir', 'He has changed it. Because of this group.'],
    ['Tinku\u2019s mummy', 'Carpool for school van? It is \u20b92,800 a month now.', 'Mr. Rao', 'In my time we walked. 4 km. Uphill both ways.']
  ];
  // one small job per quiet moment, one per meter: label, shanti, fund, dimag, what happened
  const CHORES = {
    peace: [
      ['Lobby round, namaste to everyone', 'Eleven namastes. One aunty asked if you have lost weight.'],
      ['Get the staircase tube light changed', 'Stairs are lit. People can now see who is not greeting them.'],
      ['Send kaju katli to the angry flats', 'Half a kilo. Complaints have paused for chewing.'],
      ['Sit with the guard, sort the visitor register', 'He showed you his daughter\u2019s report card. 91 percent.']],
    fund: [
      ['Chase the maintenance defaulters', 'Two paid on PaisaPe. One said \u201ccheque is ready\u201d. Since March.'],
      ['Rent out the clubhouse for a birthday', 'Booking money is in. Balloons are still stuck to the ceiling fan.'],
      ['Sell the old newspapers and scrap', 'Raddi wala weighed it twice. You weighed it a third time.'],
      ['Collect the pending parking sticker fees', 'Nine paid. Sharma ji wants a sticker for his damaad also.']],
    sanity: [
      ['Phone down. One cutting chai.', 'Four whole minutes. Nobody died. Two people tagged you.'],
      ['Sit on the terrace for five minutes', 'Nice breeze. Somebody\u2019s bedsheet waved at you.'],
      ['Walk in the compound, phone at home', 'Three rounds. Stopped only twice, both times by Verma uncle.'],
      ['Close the door. Eat lunch while it is hot.', 'Dal chawal, hot. You had forgotten that was possible.']]
  };
  const MILESTONES = [
    [0.34, 'Notice: committee meeting agenda circulated. 41 points. 38 are from Chopra ji.'],
    [0.5, 'Mid-month. Plumber, tanker wala and your patience have all revised their rates.'],
    [0.67, 'Reminder: meeting this Sunday, 10 AM sharp. (It will start at 11:20.)'],
    [0.9, 'Meeting is tomorrow. Samosas ordered: 120. Chairs arranged: 30.']
  ];
  const MEMBERS = 'Sharma ji, Mrs. Mehta, Bunty, Pinky aunty, +44';
  const QUIET = ['Group is quiet. Do not trust it.', 'No open complaints. Someone is typing\u2026', 'Enjoy the silence. It is temporary.'];
  // by stars: 0 (voted out) to 3
  const TITLES = [
    ['Left the Group', 'The society has pinned your last message. It was \u201cok\u201d.'],
    ['Adjust Kar Liya', 'Meeting happened. Samosas were cold. So was the applause.'],
    ['Committee ka Chanakya', 'Peace kept, fund intact, only mild eye twitching when the phone buzzes.'],
    ['Secretary for Life', 'Re-elected unopposed. You did not even stand. You were not even in the room.']
  ];
  const ENDLESS_TITLES = [
    [3200, 'Last Seen: Never', 'They have stopped holding elections. It is just you now. Forever.'],
    [2200, 'Permanent Secretary', 'Three committees have come and gone. Your phone has not been charged fully since.'],
    [1200, 'Acting Secretary', 'A respectable term. The handover file is one sticky note.'],
    [-Infinity, 'Left the Group', 'The society has pinned your last message. It was \u201cok\u201d.']
  ];
  const END_NOTES = {
    agm: 'Month closed. Minutes will be circulated never.',
    peace: 'Shanti hit zero. An emergency meeting voted you out in the parking lot.',
    fund: 'The maintenance fund is empty. The lift, the pump and the treasurer have all stopped working.',
    sanity: 'Dimag hit zero. You resigned by voice note and switched off your phone.'
  };
  // one line per month, in the order of config.levels: name, the new thing
  const LEVELS = [
    ['New Secretary', 'April. You got the job because you missed the meeting. Reply to complaints, keep all three meters alive.'],
    ['Tanker Summer', 'New: forwards. Tap a \u201cForwarded many times\u201d message to delete it before somebody believes it.'],
    ['School Reopens', 'New: the 7 AM rush. Complaints now land two at a time. Tap a message to switch.'],
    ['Monsoon Leaks', 'New: everything is damp. Anything that costs Fund costs half as much again.'],
    ['Function Month', 'New: loudspeaker rehearsals. Shanti leaks away on its own all month.'],
    ['Colonel\u2019s Inspection', 'New: URGENT complaints. Half the time to reply, double the drama if you do not.'],
    ['Painting Season', 'New: drilling from 8 AM. Dimag leaks away on its own all month.'],
    ['Audit Month', 'New: the auditor has the files. Some replies hide their effects. Read the words.'],
    ['Election Fever', 'New: Chopra ji is contesting. Every Shanti loss is half as bad again.'],
    ['AGM Day', 'Everything at once. 41 agenda points. 120 samosas. One of you.']
  ];
  // id, name, what it changes
  const UPGRADES = [
    ['yoga', 'Yoga at 6 AM', 'Start every month with more Dimag'],
    ['fd', 'Corpus FD', 'Start every month with more Fund'],
    ['joshi', 'Joshi ji, co-secretary', 'Complaint timers run slower'],
    ['mute3', 'Phone on silent', 'One extra Mute every month'],
    ['chai', 'Chai wala on speed dial', 'Quiet-moment jobs give more'],
    ['skin', 'Moti chamdi', 'Ignored complaints hurt less'],
    ['admin', 'Only admins can send', 'Forwards wait longer, deleting one adds Shanti']
  ];
  // id, name, how
  const BADGES = [
    ['blue', 'Blue Tick Wala', 'Close a month with nothing ignored'],
    ['fwd', 'Forward ka Dushman', 'Delete 25 forwards in all'],
    ['kanjoos', 'Kanjoos Committee', 'Close a month with Fund at 90 or more'],
    ['doot', 'Shanti Doot', 'Close a month with Shanti at 100'],
    ['rapid', 'Rapid Fire Reply', '15 on-time replies in a row'],
    ['bache', 'Bal Bal Bache', 'Close a month with a meter at 10 or less'],
    ['never', 'Last Seen: Never', 'Last 3 minutes in Endless'],
    ['roz', 'Roz ka Kaam', 'Play the Daily Kalesh on 3 different days'],
    ['life', 'Secretary for Life', 'Close all 10 months'],
    ['full', 'Full Marks, No Tuition', '3 stars on every month']
  ];
  const RARE = [
    ['Mr. Rao', 'Thank you, Secretary ji. Good work this month. (Nobody has ever typed this before.)'],
    ['Mrs. D\u2019Souza', 'Sending plum cake to the committee. No complaint. Just cake.'],
    ['Builder office', 'Pending deposit refund has been credited to the society account. Sorry for 6 years delay.']
  ];
  const METERS = [['peace', 'Shanti'], ['fund', 'Fund'], ['sanity', 'Dimag']];
  const COLORS = ['#f5b700', '#ff8fb8', '#7fe0b0', '#9fd4ff', '#ffb38a', '#d6b8ff'];
  const SAVE = 'g:kal-society:save';
  const num = (v, lo, hi, d) => (typeof v === 'number' && isFinite(v) ? KV.clamp(Math.floor(v), lo, hi) : d);
  const flags = (v, list) => { const o = {}; list.forEach(([id]) => { if (v && typeof v === 'object' && v[id] === true) o[id] = true; }); return o; };
  // Anything saved is treated as untrusted: missing, old or garbage values fall back to a fresh game.
  function load() {
    let r = null; try { r = KV.store.get(SAVE, null); } catch (e) { r = null; }
    if (!r || typeof r !== 'object') r = {};
    const arr = (v, hi) => LEVELS.map((_, i) => num(Array.isArray(v) ? v[i] : null, 0, hi, 0));
    return {
      unlocked: num(r.unlocked, 0, LEVELS.length, 0), stars: arr(r.stars, 3), best: arr(r.best, 99999),
      izzat: num(r.izzat, 0, 999999, 0), ups: flags(r.ups, UPGRADES), ach: flags(r.ach, BADGES),
      fwd: num(r.fwd, 0, 999999, 0), endless: num(r.endless, 0, 9999999, 0), played: r.played === true,
      days: Array.isArray(r.days) ? r.days.filter(d => typeof d === 'string').slice(-3) : [],
      daily: r.daily && typeof r.daily === 'object' && typeof r.daily.date === 'string' ? { date: r.daily.date, best: num(r.daily.best, 0, 99999, 0) } : null
    };
  }
  const store = s => { try { KV.store.set(SAVE, s); } catch (e) { /* play on without saving */ } };
  const totalStars = s => s.stars.reduce((a, b) => a + b, 0);
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  function seeded(str) {
    let h = 2166136261; for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
    return () => { h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  // what the shell's primary button should restart straight into (a retry), kept only for this page visit
  let resume = null;

  KV.games['kal-society'] = {
    group: 'kal', name: 'Society GupShup', deva: '\u0938\u091a\u093f\u0935',
    tagline: 'You are the society secretary. The residents\u2019 GupShup group never sleeps. Survive ten months to the AGM.',
    how: ['Complaints land in the group with a timer. Pick a reply before it runs out, or the whole group piles on.', 'Every reply trades Shanti (peace), Fund and Dimag (your sanity). The effects are written on the button.', 'Cleared everything? Use the quiet moment for one small job. Pin buys a complaint more time, Mute freezes the group.', 'Close the month with no meter at zero. Stars earn Izzat, Izzat buys help for the next month.'],
    controls: 'Tap a reply, or press 1 / 2 / 3. Tap a message (or Up / Down) to switch. Space deletes a forward, P pins, M mutes.',
    scoreLabel: 'points',
    progress() {
      const s = load(); if (!s.played) return '';
      return (s.unlocked >= LEVELS.length ? 'All 10 months closed' : 'Month ' + (s.unlocked + 1) + ' of ' + LEVELS.length) + ' \u00b7 ' + totalStars(s) + ' stars';
    },
    stars() { return totalStars(load()); },
    create(stage, api) {
      const G = api.config;
      const root = KV.el('div', 'kal-society-root'); stage.appendChild(root);
      let save = load(), running = null;
      const stopRound = () => { if (running) { running.loop.stop(); running.keys.dispose(); running = null; } };
      const nextUp = () => UPGRADES.filter(u => !save.ups[u[0]]).sort((a, b) => G.upgrades[a[0]].cost - G.upgrades[b[0]].cost)[0];
      const nextUpText = () => {
        const u = nextUp(); if (!u) return 'All bought';
        const need = G.upgrades[u[0]].cost - save.izzat;
        return need > 0 ? need + ' more Izzat for ' + u[1] : u[1] + ' is affordable now';
      };

      // ---------- between-month screen ----------
      function menu(tab) {
        stopRound(); root.className = 'kal-society-root'; root.innerHTML = '';
        const m = KV.el('div', 'kal-society-menu');
        const hd = KV.el('div', 'kal-society-mhead', '<b>Shanti Niketan CHS, Kothrud</b><span></span>');
        hd.lastChild.textContent = 'Izzat ' + save.izzat + ' \u00b7 ' + totalStars(save) + ' of ' + LEVELS.length * 3 + ' stars';
        const done = save.unlocked >= LEVELS.length, n = Math.min(save.unlocked, LEVELS.length - 1);
        const go = KV.el('button', 'btn kal-society-cta'); go.type = 'button';
        go.textContent = done ? 'Endless term. Best ' + save.endless.toLocaleString('en-IN') : 'Play Month ' + (n + 1) + ': ' + LEVELS[n][0];
        go.addEventListener('click', () => done ? play('endless') : play('level', n));
        const hint = KV.el('p', 'kal-society-next'); hint.textContent = 'Next help: ' + nextUpText();
        const tabs = KV.el('div', 'kal-society-tabs'), pane = KV.el('div', 'kal-society-pane');
        [['months', 'Months'], ['help', 'Help'], ['badges', 'Badges']].forEach(([id, label]) => {
          const b = KV.el('button', 'kal-society-tab' + (id === tab ? ' kal-society-on' : ''), label); b.type = 'button'; b.dataset.tab = id;
          b.setAttribute('aria-pressed', id === tab ? 'true' : 'false');
          b.addEventListener('click', () => { KV.sfx('tap'); menu(id); });
          tabs.appendChild(b);
        });
        if (tab === 'months') {
          pane.classList.add('kal-society-grid');
          LEVELS.forEach((L, i) => {
            const b = KV.el('button', 'kal-society-lv', '<b>' + (i + 1) + '</b><span></span><i>' + [0, 1, 2].map(k => '<u class="' + (k < save.stars[i] ? 'kal-society-star' : '') + '"></u>').join('') + '</i>');
            b.type = 'button'; b.dataset.level = i; b.children[1].textContent = L[0]; b.disabled = i > save.unlocked;
            b.setAttribute('aria-label', 'Month ' + (i + 1) + ', ' + L[0] + ', ' + save.stars[i] + ' of 3 stars' + (b.disabled ? ', locked' : ''));
            b.addEventListener('click', () => play('level', i));
            pane.appendChild(b);
          });
        } else if (tab === 'help') {
          UPGRADES.forEach(([id, name, what]) => {
            const cost = G.upgrades[id].cost, own = save.ups[id];
            const row = KV.el('div', 'kal-society-row' + (own ? ' kal-society-own' : ''), '<p><b></b><span></span></p>');
            row.querySelector('b').textContent = name; row.querySelector('span').textContent = what;
            const b = KV.el('button', 'kal-society-buy', own ? 'Done' : String(cost)); b.type = 'button'; b.dataset.up = id;
            b.disabled = own || save.izzat < cost; b.setAttribute('aria-label', own ? name + ', bought' : 'Buy ' + name + ' for ' + cost + ' Izzat');
            b.addEventListener('click', () => {
              if (save.ups[id] || save.izzat < cost) return;
              save.izzat -= cost; save.ups[id] = true; store(save); KV.sfx('coin'); menu('help');
            });
            row.appendChild(b); pane.appendChild(row);
          });
        } else {
          BADGES.forEach(([id, name, how]) => {
            const row = KV.el('div', 'kal-society-row' + (save.ach[id] ? ' kal-society-own' : ''), '<p><b></b><span></span></p><em></em>');
            row.querySelector('b').textContent = name; row.querySelector('span').textContent = how; row.lastChild.textContent = save.ach[id] ? 'Got it' : '';
            pane.appendChild(row);
          });
        }
        const modes = KV.el('div', 'kal-society-modes');
        const dOpen = save.unlocked >= G.dailyAfter, eOpen = save.unlocked >= G.endlessAfter, dBest = save.daily && save.daily.date === today() ? save.daily.best : 0;
        const d = KV.el('button', 'btn alt kal-society-mode', '<b>Daily Kalesh</b><span></span>'); d.type = 'button'; d.dataset.mode = 'daily'; d.disabled = !dOpen;
        d.lastChild.textContent = !dOpen ? 'After Month ' + G.dailyAfter : dBest ? 'Today\u2019s best ' + dBest : 'Same for everyone today';
        d.addEventListener('click', () => play('daily'));
        const e = KV.el('button', 'btn alt kal-society-mode', '<b>Endless term</b><span></span>'); e.type = 'button'; e.dataset.mode = 'endless'; e.disabled = !eOpen;
        e.lastChild.textContent = !eOpen ? 'After Month ' + G.endlessAfter : save.endless ? 'Best ' + save.endless.toLocaleString('en-IN') : 'No AGM. No exit.';
        e.addEventListener('click', () => play('endless'));
        modes.append(d, e);
        m.append(hd, go, hint, tabs, pane, modes); root.appendChild(m);
        api.hud([['Izzat', save.izzat], ['Stars', totalStars(save) + ' / ' + LEVELS.length * 3], ['Badges', Object.keys(save.ach).length + ' / ' + BADGES.length]]);
      }

      // Config for one round: base tuning, then the month (or mode), then whatever help has been bought.
      function paramsFor(mode, n) {
        const U = G.upgrades, own = id => save.ups[id];
        const P = Object.assign({}, G, mode === 'level' ? G.levels[n] : G[mode]);
        P.start = Object.assign({}, P.start);
        if (own('yoga')) P.start.sanity += U.yoga.add;
        if (own('fd')) P.start.fund += U.fd.add;
        P.timerMult = own('joshi') ? U.joshi.mult : 1;
        P.mute = Object.assign({}, P.mute, { uses: P.mute.uses + (own('mute3') ? U.mute3.add : 0) });
        P.choreAdd = own('chai') ? U.chai.add : 0;
        P.ignoreMult = own('skin') ? U.skin.mult : 1;
        P.forward = Object.assign({}, P.forward, own('admin') ? { life: P.forward.life + U.admin.life, bonus: U.admin.peace } : { bonus: 0 });
        return P;
      }

      // ---------- one round ----------
      function play(mode, n) {
        stopRound(); root.className = 'kal-society-root'; root.innerHTML = '';
        const C = paramsFor(mode, n), endless = mode === 'endless';
        const rng = mode === 'daily' ? seeded('kal-society-' + today()) : Math.random;
        const rand = (a, b) => a + rng() * (b - a), pick = a => a[Math.floor(rng() * a.length)];
        const shuffled = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
        const head = KV.el('div', 'kal-society-head', '<div class="kal-society-dp" aria-hidden="true">SN</div><div class="kal-society-title"><b></b><span></span></div><button type="button" class="kal-society-mute"></button>');
        head.querySelector('b').textContent = GROUP;
        const sub = head.querySelector('span'), muteBtn = head.querySelector('button');
        const agmBar = KV.el('div', 'kal-society-agm', '<i></i>');
        const strip = KV.el('div', 'kal-society-meters');
        const feed = KV.el('div', 'kal-society-feed');
        const tray = KV.el('div', 'kal-society-tray');
        root.append(head, agmBar, strip, feed, tray);

        const m = Object.assign({}, C.start);
        METERS.forEach(([k]) => { m[k] = KV.clamp(m[k], 0, C.max); });
        const meterEl = {}, shown = {}, colorOf = {};
        METERS.forEach(([k, label]) => {
          const el = meterEl[k] = KV.el('div', 'kal-society-meter', '<span></span><b></b><em></em><div class="kal-society-mbar"><i></i></div>');
          el.firstChild.textContent = label; strip.appendChild(el);
        });
        let deck = [], decks = {}, pending = [], live = [], selected = null, queue = [], nextC = null;
        let elapsed = 0, spawnT = C.firstSpawn, ambT = C.ambient.first, muteT = 0, mutesLeft = C.mute.uses, pinCd = 0, lock = 0, leakT = C.leak ? C.leak.every : 0;
        let ended = false, replied = 0, ignored = 0, deleted = 0, trayKey = null, trayFill = null, dirty = true, subKey = '', clock = 6 * 60 + 38;
        let hinted = mode !== 'level' || n > 0, switchHinted = hinted, milestone = 0, lastAmb = '', earned = false, chores = null, choresDone = 0, streak = 0, bestStreak = 0;
        const progress = () => Math.min(1, elapsed / C.seconds);
        const heat = () => endless ? elapsed / C.seconds : progress();
        const lerp = r => r.start + (r.min - r.start) * progress();
        const colorFor = who => colorOf[who] || (colorOf[who] = COLORS[Object.keys(colorOf).length % COLORS.length]);
        const money = v => '\u20b9' + Math.abs(v) * C.fundUnit / 1000 + 'k';
        const draw = (name, list) => { if (!decks[name] || !decks[name].length) decks[name] = shuffled(list); return decks[name].pop(); };
        const drawComplaint = () => { if (!deck.length) deck = shuffled(COMPLAINTS); return deck.pop(); };
        function stamp() {
          clock += 2 + Math.floor(Math.random() * 9);
          const h = Math.floor(clock / 60) % 24, mm = clock % 60;
          return (h % 12 || 12) + ':' + (mm < 10 ? '0' : '') + mm + (h < 12 ? ' am' : ' pm');
        }

        function fx(o) {
          return METERS.map(([k, label], i) => {
            const d = o[i + 1]; if (!d) return '';
            return '<span class="kal-society-' + (d > 0 ? 'up' : 'down') + '">' + label + ' ' + (d > 0 ? '+' : '\u2212') + (k === 'fund' ? money(d) : Math.abs(d)) + '</span>';
          }).join('');
        }

        // costs creep up as the month-end gets closer; gains stay the same
        function priced(o) {
          const k = 1 + (C.costRise - 1) * heat(), mult = [k * (C.peaceLoss || 1), k * (C.fundCost || 1), k];
          return [o[0]].concat(o.slice(1, 4).map((d, i) => d < 0 ? Math.round(d * mult[i]) : d), o[4]);
        }

        function paintMeters() {
          METERS.forEach(([k]) => {
            if (shown[k] === m[k]) return; shown[k] = m[k];
            const el = meterEl[k];
            el.children[1].textContent = k === 'fund' ? money(m[k]) : m[k];
            el.querySelector('i').style.transform = 'scaleX(' + m[k] / C.max + ')';
            el.classList.toggle('kal-society-mid', m[k] < C.midBelow && m[k] >= C.warnBelow);
            el.classList.toggle('kal-society-low', m[k] < C.warnBelow);
          });
        }

        function apply(dp, df, ds) {
          [dp, df, ds].forEach((d, i) => {
            const k = METERS[i][0], before = m[k];
            m[k] = KV.clamp(before + d, 0, C.max);
            if (!d) return;
            const em = meterEl[k].children[2];
            em.textContent = (d > 0 ? '+' : '\u2212') + (k === 'fund' ? money(d) : Math.abs(d));
            em.className = d > 0 ? 'kal-society-up' : 'kal-society-down';
            void em.offsetWidth; em.classList.add('kal-society-go');
          });
        }

        // opts: flat, quote [who, text], tag, time (false to hide)
        function bubble(cls, who, text, opts) {
          opts = opts || {};
          const b = KV.el('div', 'kal-society-msg ' + cls);
          if (who) {
            const top = KV.el('div', 'kal-society-top'), nm = KV.el('b', 'kal-society-who');
            nm.textContent = who + (opts.flat ? ' \u00b7 ' + opts.flat : ''); nm.style.color = colorFor(who);
            top.appendChild(nm);
            if (opts.time !== false) top.appendChild(KV.el('time', '', stamp()));
            b.appendChild(top);
          }
          if (opts.quote) {
            const q = KV.el('div', 'kal-society-quote', '<b></b><span></span>');
            q.firstChild.textContent = opts.quote[0]; q.lastChild.textContent = opts.quote[1];
            q.style.borderColor = colorFor(opts.quote[0]); b.appendChild(q);
          }
          if (opts.tag) b.appendChild(KV.el('i', 'kal-society-tag', opts.tag));
          const p = KV.el('p'); p.textContent = text; b.appendChild(p);
          feed.appendChild(b); dirty = true;
          return b;
        }
        const sys = text => bubble('kal-society-sys', null, text);

        // Drop old closed messages until the feed fits (the newest always stays), then keep the selected complaint in view.
        function layout() {
          dirty = false;
          for (let guard = 0; guard < 40 && (feed.scrollHeight > feed.clientHeight + 1 || feed.children.length > C.feedMax); guard++) {
            // oldest closed message first; a forward that can still be deleted goes only when nothing else is left
            const closed = Array.prototype.filter.call(feed.children, c => !c.classList.contains('kal-society-open'));
            const old = closed.find(c => !c.classList.contains('kal-society-live')) || closed[0];
            if (!old || old === feed.lastChild) break;
            old.remove();
          }
          feed.scrollTop = feed.scrollHeight;
          if (selected && selected.el.offsetTop - 6 < feed.scrollTop) feed.scrollTop = Math.max(0, selected.el.offsetTop - 6);
        }

        function select(item) {
          selected = item; dirty = true;
          pending.forEach(p => p.el.classList.toggle('kal-society-sel', p === item));
        }

        function close(item) {
          pending = pending.filter(p => p !== item);
          item.el.classList.remove('kal-society-open', 'kal-society-sel', 'kal-society-hot');
          item.bar.remove(); item.pin.remove();
          if (selected === item) select(pending[0] || null);
          dirty = true;
        }

        function answer(i) {
          const item = selected; if (ended || !item || lock > 0) return;
          const o = item.opts[i]; if (!o) return;
          replied++; earned = true; lock = C.replyLock; hinted = true; root.classList.remove('kal-society-first');
          apply(o[1], o[2], o[3]);
          KV.sfx(o[2] > 0 ? 'coin' : o[1] + o[2] + o[3] >= 0 ? 'good' : 'tap');
          streak = item.hot ? 0 : streak + 1; bestStreak = Math.max(bestStreak, streak);
          close(item); item.el.remove();
          const r = bubble('kal-society-me', null, o[0], { quote: [item.c.who, item.c.msg] });
          r.appendChild(KV.el('small', '', o[4]));
          r.appendChild(KV.el('div', 'kal-society-fx', fx(o) + '<time>' + stamp() + ' <u>\u2713\u2713</u></time>'));
          if (streak && streak % C.streak.every === 0) {
            apply(C.streak.peace, 0, 0); KV.sfx('coin');
            sys(streak + ' replies on time, in a row. The group is suspicious. Shanti +' + C.streak.peace);
          }
        }

        function chore(i) {
          const o = chores && chores[i]; if (ended || selected || !o || lock > 0) return;
          earned = false; chores = null; choresDone++; lock = C.replyLock;
          apply(o[1], o[2], o[3]); KV.sfx(o[2] > 0 ? 'coin' : 'good');
          const r = bubble('kal-society-me', null, o[0]);
          r.appendChild(KV.el('small', '', o[4]));
          r.appendChild(KV.el('div', 'kal-society-fx', fx(o) + '<time>' + stamp() + '</time>'));
        }

        function expire(item) {
          const k = (item.urgent ? C.urgent.penalty : 1) * C.ignoreMult;
          const dp = Math.round(C.ignore.peace * k * (C.peaceLoss || 1)), ds = Math.round(C.ignore.sanity * k);
          ignored++; streak = 0; apply(dp, 0, ds);
          KV.sfx('bad');
          root.classList.remove('kal-society-shake'); void root.offsetWidth; root.classList.add('kal-society-shake');
          close(item); item.el.classList.add('kal-society-missed');
          const quote = [item.c.who, item.c.msg];
          shuffled(PILE_ON.filter(p => p[0] !== item.c.who)).slice(0, C.pileOn)
            .forEach((p, i) => queue.push({ t: C.pileOnDelay * (i + 1), run: () => bubble('kal-society-in kal-society-pile', p[0], p[1], { quote }) }));
          queue.push({ t: C.pileOnDelay * (C.pileOn + 1), run: () => sys('Ignored. Shanti \u2212' + -dp + ', Dimag \u2212' + -ds) });
        }

        function pin() {
          const item = selected;
          if (ended || !item || item.pinned || pinCd > 0) return;
          item.pinned = true; pinCd = C.pin.cooldown;
          item.t += C.pin.add; item.total = Math.max(item.total, item.t);
          item.pin.textContent = 'Pinned'; item.pin.disabled = true;
          item.el.classList.add('kal-society-pinned'); item.el.classList.remove('kal-society-hot'); item.hot = false;
          KV.sfx('tick');
        }

        function mute() {
          if (ended || muteT > 0 || mutesLeft <= 0) return;
          mutesLeft--; muteT = C.mute.secs;
          apply(C.mute.peace, 0, C.mute.sanity);
          root.classList.add('kal-society-muted'); KV.sfx('good');
          sys('You muted the group for 8 hours. Bliss. Shanti \u2212' + -C.mute.peace + ', Dimag +' + C.mute.sanity);
        }

        function unmute() {
          muteT = 0; root.classList.remove('kal-society-muted');
          sys(Math.floor(rand(23, 68)) + ' unread messages');
          spawnT = Math.min(spawnT, C.typing);
        }

        function spawn(c) {
          const urgent = rng() < (C.urgent.chance || 0), blind = rng() < (C.blind || 0);
          const el = bubble('kal-society-in kal-society-open' + (urgent ? ' kal-society-urgent' : ''), c.who, c.msg, { flat: c.flat, time: false, tag: urgent ? 'URGENT' : '' });
          const pinBtn = KV.el('button', 'kal-society-pin', 'Pin +' + C.pin.add + 's'); pinBtn.type = 'button';
          el.firstChild.appendChild(pinBtn);
          const bar = KV.el('div', 'timer', '<i></i>'); el.appendChild(bar);
          const total = lerp(C.timer) * C.timerMult * (urgent ? C.urgent.timer : 1);
          const item = { c, opts: c.opts.map(priced), urgent, blind, el, bar, pin: pinBtn, fill: bar.firstChild, t: total, total };
          el.addEventListener('click', () => { if (pending.includes(item) && selected !== item) { select(item); KV.sfx('tap'); } });
          pinBtn.addEventListener('click', e => { e.stopPropagation(); if (pending.includes(item)) { select(item); pin(); } });
          pending.push(item); KV.sfx('tick');
          if (!selected) select(item);
          if (!hinted) root.classList.add('kal-society-first');
          if (pending.length === 2 && !switchHinted) { switchHinted = true; sys('Two complaints open. Tap a message to switch.'); }
        }

        // Ambient group life: good mornings (ignorable), forwards (delete them) and residents replying to each other.
        function act(a) {
          if (ended || !live.includes(a)) return;
          live = live.filter(x => x !== a);
          a.el.classList.remove('kal-society-live'); a.chip.remove(); dirty = true;
          if (a.kind === 'fwd') {
            deleted++; apply(C.forward.bonus, 0, C.forward.sanity); KV.sfx('good');
            a.el.classList.add('kal-society-deleted');
            a.el.querySelector('p').textContent = 'This message was deleted by admin.';
            const tag = a.el.querySelector('.kal-society-tag'); if (tag) tag.remove();
          } else {
            apply(C.gm.peace, 0, 0); KV.sfx('tick');
            a.el.appendChild(KV.el('span', 'kal-society-react', 'You: Namaste ji'));
          }
        }

        function lapse(a) {
          live = live.filter(x => x !== a);
          a.el.classList.remove('kal-society-live'); a.chip.remove(); dirty = true;
          if (a.kind !== 'fwd' || !a.el.isConnected) return;
          apply(C.forward.peace, 0, 0);
          bubble('kal-society-in kal-society-pile', a.d[2], a.d[3], { quote: [a.d[0], a.d[1]] });
        }

        function ambient() {
          if (rng() < C.rare.chance) {
            const d = draw('rare', RARE);
            bubble('kal-society-in kal-society-rare', d[0], d[1]); apply(C.rare.gain, C.rare.gain, C.rare.gain); KV.sfx('coin');
            return;
          }
          const W = C.ambient.weights, kinds = Object.keys(W).filter(k => k !== lastAmb && (k !== 'fwd' || C.fwd !== false));
          let r = rng() * kinds.reduce((t, k) => t + W[k], 0);
          const kind = lastAmb = kinds.find(k => (r -= W[k]) < 0) || kinds[0];
          if (kind === 'chat') {
            const d = draw('chat', CHATTER);
            bubble('kal-society-in kal-society-pile', d[0], d[1]);
            queue.push({ t: C.ambient.replyDelay, run: () => bubble('kal-society-in kal-society-pile', d[2], d[3], { quote: [d[0], d[1]] }) });
            return;
          }
          const d = draw(kind, kind === 'fwd' ? FORWARDS : GMS);
          const el = kind === 'fwd'
            ? bubble('kal-society-in kal-society-fwd kal-society-live', d[0], d[1], { tag: 'Forwarded many times' })
            : bubble('kal-society-in kal-society-gm kal-society-live', d[0], d[2]);
          if (kind === 'gm') { const card = KV.el('div', 'kal-society-card'); card.textContent = d[1]; el.insertBefore(card, el.lastChild); }
          const chip = KV.el('button', 'kal-society-chip', kind === 'fwd' ? 'Delete' : 'React'); chip.type = 'button';
          el.firstChild.appendChild(chip);
          const a = { kind, d, el, chip, t: C[kind === 'fwd' ? 'forward' : 'gm'].life };
          el.addEventListener('click', () => act(a));
          live.push(a);
        }

        function option(o, i, onPick, blind) {
          const b = KV.el('button', 'btn alt kal-society-opt', '<kbd>' + (i + 1) + '</kbd><span class="kal-society-lbl"></span><span class="kal-society-fx">' + (blind ? '<span class="kal-society-blind">File is with the auditor</span>' : fx(o)) + '</span>');
          b.type = 'button'; b.querySelector('.kal-society-lbl').textContent = o[0];
          b.addEventListener('click', () => onPick(i));
          tray.appendChild(b);
        }

        function renderTray() {
          const key = selected ? selected.c.msg : earned ? 'chores' : 'quiet';
          if (key === trayKey) return;
          // the buttons just changed under the player's thumb: ignore taps for a moment
          if (trayKey !== null) lock = Math.max(lock, C.replyLock);
          trayKey = key; dirty = true;
          tray.innerHTML = '';
          trayFill = null; chores = null;
          tray.classList.toggle('kal-society-lull', !selected);
          if (!selected) {
            if (!earned) {
              const q = KV.el('p', 'kal-society-quiet', '<b></b><span></span>');
              q.firstChild.textContent = pick(QUIET);
              q.lastChild.textContent = replied ? 'Clear the next complaint to earn another small job.' : 'Complaints land above. Your replies show up here.';
              tray.appendChild(q); return;
            }
            const to = KV.el('p', 'kal-society-to');
            to.innerHTML = '<b>Quiet moment.</b> Do one small job:'; tray.appendChild(to);
            chores = METERS.map(([k], i) => {
              const d = draw('chore-' + k, CHORES[k]), o = [d[0], 0, 0, 0, d[1]];
              C.chore[k].forEach((v, j) => { o[j + 1] = v; });
              o[i + 1] += C.choreAdd;
              return o;
            });
            chores.forEach((o, i) => option(o, i, chore));
            return;
          }
          const to = KV.el('p', 'kal-society-to', '<b></b><span></span>');
          to.firstChild.textContent = 'Reply to ' + selected.c.who + ' '; to.lastChild.textContent = selected.c.flat;
          const bar = KV.el('div', 'timer', '<i></i>'); trayFill = bar.firstChild;
          tray.append(to, bar);
          selected.opts.forEach((o, i) => option(o, i, answer, selected.blind));
        }

        function finish(cause) {
          if (ended) return; ended = true;
          const S = C.score, vals = [m.peace, m.fund, m.sanity], cleared = cause === 'agm';
          const score = endless ? Math.round(elapsed * S.endlessSec + replied * S.endlessReply + bestStreak * S.streak)
            : cleared ? Math.round(vals.reduce((a, b) => a + b, 0) * S.sum + Math.min(...vals) * S.min + S.agmBonus + bestStreak * S.streak)
              : Math.round(progress() * S.earlyMax);
          const stats = [['Shanti', m.peace + ' / ' + C.max], ['Fund left', KV.inr(m.fund * C.fundUnit)], ['Dimag', m.sanity + ' / ' + C.max], ['Replied', replied], ['Ignored', ignored], ['Best streak', bestStreak]];
          let stars = null, note = END_NOTES[cause], title, blurb, sub, nextLabel;
          const gain = st => Math.round(S.izzatBase + score / S.izzatPer + st * S.izzatStar);
          save = load(); save.played = true; save.fwd += deleted;
          let izzat;
          if (mode === 'level') {
            const T = C.stars;
            stars = cleared ? 1 + (score >= T[0]) + (score >= T[1]) : 0;
            [title, blurb] = TITLES[stars]; sub = 'Month ' + (n + 1) + ' of ' + LEVELS.length + ': ' + LEVELS[n][0];
            izzat = gain(stars);
            if (cleared) {
              save.unlocked = Math.max(save.unlocked, n + 1);
              save.stars[n] = Math.max(save.stars[n], stars); save.best[n] = Math.max(save.best[n], score);
              if (stars < 3) note += ' ' + (T[stars - 1] - score) + ' short of ' + (stars + 1) + ' stars (needs ' + T[stars - 1] + ').';
              else note += ' Three stars. Nobody will thank you, but the register will.';
              resume = null;
              nextLabel = n + 1 < LEVELS.length ? 'Next: Month ' + (n + 2) + ', ' + LEVELS[n + 1][0] : 'Back to the society';
            } else {
              note += ' Last the whole month for 1 star; 2 stars needs ' + T[0] + '.';
              resume = { mode, n, at: Date.now() }; nextLabel = 'Retry Month ' + (n + 1);
            }
          } else if (endless) {
            [, title, blurb] = KV.titleFor(ENDLESS_TITLES, score); sub = 'Endless term';
            const s = Math.floor(elapsed); note += ' You lasted ' + Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + s % 60 + '.';
            if (save.endless && score < save.endless) note += ' ' + (save.endless - score) + ' short of your best.';
            save.endless = Math.max(save.endless, score); izzat = gain(0);
            if (elapsed >= S.neverSecs) save.ach.never = true;
            resume = { mode, at: Date.now() }; nextLabel = 'One more term';
          } else {
            const T = C.stars, day = today();
            stars = cleared ? 1 + (score >= T[0]) + (score >= T[1]) : 0;
            [title, blurb] = TITLES[stars]; sub = 'Daily Kalesh';
            const prev = save.daily && save.daily.date === day ? save.daily.best : 0;
            if (prev && score < prev) note += ' ' + (prev - score) + ' short of today\u2019s best.';
            save.daily = { date: day, best: Math.max(prev, score) };
            if (!save.days.includes(day)) save.days = save.days.concat(day).slice(-3);
            if (save.days.length >= 3) save.ach.roz = true;
            izzat = gain(stars);
            resume = { mode, at: Date.now() }; nextLabel = 'Daily again';
          }
          save.izzat += izzat;
          if (cleared) {
            if (!ignored) save.ach.blue = true;
            if (m.fund >= 90) save.ach.kanjoos = true;
            if (m.peace >= C.max) save.ach.doot = true;
            if (Math.min(...vals) <= 10) save.ach.bache = true;
          }
          if (save.fwd >= 25) save.ach.fwd = true;
          if (bestStreak >= 15) save.ach.rapid = true;
          if (save.unlocked >= LEVELS.length) save.ach.life = true;
          if (save.stars.every(x => x === 3)) save.ach.full = true;
          store(save);
          const u = nextUp(), need = u ? G.upgrades[u[0]].cost - save.izzat : 0;
          stats.push(['Izzat earned', '+' + izzat], ['Next help', !u ? 'All bought' : need > 0 ? need + ' Izzat away' : 'Ready to buy']);
          api.end({ score, display: score.toLocaleString('en-IN'), title, blurb, note, stats, stars: stars == null ? undefined : stars, sub, nextLabel });
        }

        muteBtn.addEventListener('click', mute);
        const keys = KV.keys(k => {
          if (k === '1' || k === '2' || k === '3') (selected ? answer : chore)(+k - 1);
          else if (k === 'p') pin();
          else if (k === 'm') mute();
          else if (k === ' ' || k === 'd') { const a = live.find(x => x.kind === 'fwd') || live[0]; if (a) act(a); }
          else if ((k === 'arrowup' || k === 'arrowdown') && pending.length > 1) {
            const i = pending.indexOf(selected) + (k === 'arrowup' ? -1 : 1);
            select(pending[(i + pending.length) % pending.length]);
          }
        });

        if (mode === 'level') {
          sys('Month ' + (n + 1) + ': ' + LEVELS[n][0] + '. ' + LEVELS[n][1]);
          sys('Goal: reach month-end with no meter at zero. 2 stars ' + C.stars[0] + ', 3 stars ' + C.stars[1] + '.');
        } else if (endless) sys('Endless term. No AGM is coming. Everything gets dearer and faster. Last as long as you can.');
        else sys('Daily Kalesh. Same complaints for everyone today. 2 stars ' + C.stars[0] + ', 3 stars ' + C.stars[1] + '.');
        nextC = drawComplaint();

        const loop = KV.loop(dt => {
          if (ended) return;
          elapsed += dt; lock -= dt; pinCd -= dt;
          let typing = null;
          if (muteT > 0) { if ((muteT -= dt) <= 0) unmute(); }
          else {
            for (const p of pending.slice()) {
              p.t -= dt;
              const hot = p.t < p.total * C.hotBelow;
              if (hot && !p.hot) { p.hot = true; p.el.classList.add('kal-society-hot'); KV.sfx('tick'); }
              if (p.t <= 0) expire(p);
            }
            // a forward pushed below the fold by open complaints does not tick until its header can be seen
            const fold = feed.scrollTop + feed.clientHeight - C.liveVisible;
            for (const a of live.slice()) if (a.el.offsetTop <= fold && (a.t -= dt) <= 0) lapse(a);
            for (const q of queue.slice()) {
              if ((q.t -= dt) > 0) continue;
              queue.splice(queue.indexOf(q), 1); q.run();
            }
            if (pending.length < C.maxPending) {
              spawnT -= dt;
              if (spawnT <= 0) {
                spawn(nextC); nextC = drawComplaint();
                spawnT = rng() < (C.burst || 0) && pending.length < C.maxPending ? C.burstGap : lerp(C.spawnEvery);
              } else if (spawnT < C.typing) typing = nextC.who;
            }
            if ((ambT -= dt) <= 0) { ambient(); ambT = lerp(C.ambient.every) * rand(0.8, 1.2); }
            if (C.leak && (leakT -= dt) <= 0) { leakT = C.leak.every; apply.apply(null, METERS.map(([k]) => k === C.leak.key ? C.leak.by : 0)); }
            if (!endless && milestone < MILESTONES.length && progress() >= MILESTONES[milestone][0]) sys(MILESTONES[milestone++][1]);
          }
          for (const p of pending) p.fill.style.transform = 'scaleX(' + Math.max(0, p.t / p.total) + ')';
          renderTray();
          if (trayFill && selected) trayFill.style.transform = 'scaleX(' + Math.max(0, selected.t / selected.total) + ')';
          tray.classList.toggle('kal-society-hot', !!(selected && selected.hot));
          tray.classList.toggle('kal-society-lock', lock > 0);
          for (const p of pending) if (!p.pinned) p.pin.disabled = pinCd > 0;
          paintMeters();

          const subText = muteT > 0 ? 'Muted. ' + Math.ceil(muteT) + 's of peace left' : typing ? typing + ' is typing' : MEMBERS;
          if (subText !== subKey) { subKey = subText; sub.textContent = subText; sub.className = typing ? 'kal-society-typing' : ''; }
          const muteText = muteT > 0 ? 'Muted' : 'Mute \u00d7' + mutesLeft;
          if (muteBtn.textContent !== muteText) { muteBtn.textContent = muteText; muteBtn.disabled = muteT > 0 || mutesLeft <= 0; }
          const days = Math.max(0, Math.ceil((1 - progress()) * C.days)), secs = Math.floor(elapsed);
          agmBar.firstChild.style.transform = 'scaleX(' + (endless ? 1 : progress()) + ')';
          api.hud([endless ? ['Survived', Math.floor(secs / 60) + ':' + (secs % 60 < 10 ? '0' : '') + secs % 60] : ['Month ends', days > 1 ? days + ' days' : days === 1 ? '1 day' : 'Today', days <= 3],
            ['On time', streak + ' in a row'], ['Ignored', ignored, ignored > 0]]);
          if (dirty) layout();
          const dead = METERS.find(([k]) => m[k] <= 0);
          if (dead) finish(dead[0]); else if (!endless && elapsed >= C.seconds) finish('agm');
        });
        running = { loop, keys };
      }

      const r = resume; resume = null;
      if (r && Date.now() - r.at < G.resumeMs && (r.mode !== 'level' || r.n <= save.unlocked)) play(r.mode, r.n);
      else if (save.played) menu('months');
      else play('level', 0);

      return { destroy() { stopRound(); root.remove(); } };
    }
  };
})();
