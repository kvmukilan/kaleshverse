window.KV_CONFIG['kal-excuse'] = {
  // Defaults for one person's message: `pulls` lever pulls, lock up to all-but-one reel.
  pulls: 3, timeWarn: 8,
  // Fragments written for the current recipient (and owned packs) are this many times likelier than the shared ones.
  ownWeight: 2,
  // Each free reel flips through `loop` fragments. Reels nobody stops land by themselves after `auto` seconds.
  spin: { loop: 5, pace: [1, 1.12, 0.9, 1.05], stagger: 0.33, auto: 9 },
  lever: { travel: 0.55, tapSlop: 6 },
  // believability = plausibility share of baseMax + combo + audience trust/doubt per fragment + unused pulls
  score: {
    baseMax: 56, plausMax: 10, combo2: 8, comboMost: 16, combo3: 24, trust: 6, doubt: -8, absurdTriple: 50, unusedPull: 2,
    truth: -20, repeat: -12, followOk: 5, followBad: -15
  },
  readyAt: 80,
  // Plausibility needed for three dots and for two dots on a fragment.
  dots: [8, 5],
  // Per-message reply tiers, best first (score >= value). At or above replyTiers[1] counts as believed (streaks).
  replyTiers: [84, 68, 50],
  chat: { typing: 1.2, second: 1.0, hold: 3 },
  follow: { seconds: 8 },
  // Chance per pull that one reel carries a golden fragment.
  gold: 0.07,
  // Campaign, one entry per day. stars = level average needed for 1, 2, 3 stars. step = seconds per fragment on the reels.
  // Twists: noDoubt (no shaq tag), decoy (chance per reel per pull of a truth fragment), noRepeat, follow (follow-up call),
  // pulls/seconds overrides, reels: 4, blind (tags hidden while rolling).
  levels: [
    { msgs: 3, seconds: 34, step: 0.72, stars: [55, 70, 84], noDoubt: true },
    { msgs: 3, seconds: 32, step: 0.66, stars: [58, 72, 84] },
    { msgs: 3, seconds: 32, step: 0.62, stars: [60, 72, 84], decoy: 0.5 },
    { msgs: 3, seconds: 32, step: 0.58, stars: [60, 70, 80], decoy: 0.2, noRepeat: true },
    { msgs: 3, seconds: 28, step: 0.56, stars: [66, 78, 90], decoy: 0.35, follow: true },
    { msgs: 3, seconds: 20, step: 0.54, stars: [66, 76, 86], decoy: 0.2, pulls: 2 },
    { msgs: 3, seconds: 34, step: 0.54, stars: [76, 82, 89], decoy: 0.25, reels: 4 },
    { msgs: 3, seconds: 32, step: 0.58, stars: [75, 82, 89], decoy: 0.3, blind: true },
    { msgs: 3, seconds: 26, step: 0.5, stars: [78, 86, 92], decoy: 0.5 },
    { msgs: 4, seconds: 30, step: 0.48, stars: [70, 78, 85], decoy: 0.35, reels: 4, follow: true, noRepeat: true }
  ],
  // Credibility (currency): score * perPoint per level (failShare of that on a fail), perStar for each star earned for the first time.
  econ: { perPoint: 0.4, perStar: 12, failShare: 0.5, streak: 3, dailyFirst: 30, endlessPer: 0.06 },
  unlocks: { med: 90, sarkari: 90, monsoon: 90, bijli: 90, time: 110, slow: 130, pull: 170, nudge: 190 },
  effects: { time: 6, slow: 1.18 },
  endlessAfter: 3,
  // Marathon: message n (from 0). Three strikes (score under passAt) end the run.
  endless: {
    strikes: 3, passAt: 58, passUp: 2.5, passMax: 88, seconds: 30, secondsDown: 0.8, secondsMin: 17,
    step: 0.6, stepMul: 0.965, stepMin: 0.36, decoy: 0.2, decoyUp: 0.03, decoyMax: 0.6,
    fourFrom: 5, followFrom: 3, followChance: 0.4, blindFrom: 8, blindChance: 0.25,
    titleAt: [15, 11, 6]
  },
  // Daily: three people and two twists picked from the date.
  daily: { msgs: 3, seconds: 30, short: 20, step: 0.54, decoy: 0.3, stars: [58, 70, 82] }
};
KV.stretch(KV_CONFIG['kal-excuse'], KV_CONFIG.site.readPace, [
  'levels.*.seconds', 'levels.*.step', 'follow.seconds', 'spin.auto', 'chat.hold', 'effects.time', 'endless.seconds', 'endless.secondsDown', 'endless.secondsMin', 'endless.step', 'endless.stepMin', 'daily.seconds', 'daily.short', 'daily.step'
]);

(function () {
  const KV = window.KV;
  // Fragment: [text, plausibility 1-10, tag]. Tags: T travel, H health, G gadgets/bijli, F family/ghar, O office/paperwork, X absurd,
  // S a truth slip (penalised), W golden (counts as the recipient's trusted tag).
  // Reel 1 ends in "ne" so every reel 2 verb agrees with its own object and any pair stays grammatical. Reel 4 is its own sentence.
  const REELS = ['Kisne', 'Kya kiya', 'Upar se', 'Vaada'];
  const TAG_NAMES = { T: 'travel', H: 'health', G: 'tech', F: 'ghar', O: 'office', X: 'absurd', S: 'sach', W: 'pakka' };
  const COMMON = [
    [
      ['Auto wale bhaiya ne', 8, 'T'], ['Udan Cab ke driver ne', 8, 'T'], ['Traffic hawaldar ne', 7, 'T'], ['Metro ke guard ne', 6, 'T'],
      ['Padosi wali aunty ne', 6, 'F'], ['Chhote bhai ne', 7, 'F'], ['Society ke watchman ne', 7, 'F'], ['Padosi ke kutte ne', 4, 'F'],
      ['Bijli vibhaag ne', 7, 'G'], ['WiFi wale bhaiya ne', 8, 'G'], ['Phone ke naye update ne', 6, 'G'],
      ['Doctor sahab ne', 8, 'H'], ['Clinic ke compounder ne', 6, 'H'], ['Chemist ne', 6, 'H'],
      ['Bank ke manager ne', 6, 'O'], ['Courier wale ne', 7, 'O'],
      ['Ek bandar ne', 3, 'X'], ['Ek bahut confident kabootar ne', 2, 'X'], ['Sapne mein aaye school ke principal ne', 1, 'X']
    ],
    [
      ['aakhri minute pe meri ride cancel kar di', 9, 'T'], ['mujhe galat raasta bata diya', 7, 'T'], ['poori gali khod di', 6, 'T'], ['meri gaadi ke aage apni gaadi laga di', 7, 'T'], ['mujhe Silk Board pe hi utaar diya', 6, 'T'], ['mujhe Dadar ke galat platform pe bhej diya', 6, 'T'],
      ['mera phone silent pe daal diya', 7, 'G'], ['ghar ki bijli kaat di', 7, 'G'], ['mera charger utha liya', 6, 'G'], ['router ka taar nikal diya', 6, 'G'], ['mera phone paani mein gira diya', 6, 'G'],
      ['mujhe teen din ka bed rest likh diya', 8, 'H'], ['mujhe baasi samosa khila diya', 6, 'H'], ['mujhe galat dawai de di', 5, 'H'],
      ['darwaza bahar se band kar diya', 6, 'F'], ['ghar pe achanak mehmaan bula liye', 7, 'F'], ['mujhe sabzi lene bhej diya', 7, 'F'], ['mere saare kapde bhigo diye', 5, 'F'],
      ['mujhe do ghante line mein khada rakha', 7, 'O'], ['mujhe 45 minute hold pe rakha', 7, 'O'], ['mere form pe galat stamp laga di', 6, 'O'], ['meri file kahin rakh di', 6, 'O'],
      ['meri ek chappal chura li', 3, 'X'], ['meri bike ki chaabi nigal li', 2, 'X'], ['mujhe kisi aur ki baraat mein bhej diya', 1, 'X'], ['meri ghadi ek ghanta peeche kar di', 3, 'X']
    ],
    [
      ['aur raaste mein poora jaam laga tha', 9, 'T'], ['aur usi time baarish shuru ho gayi', 8, 'T'], ['aur metro mein bhi technical snag tha', 7, 'T'], ['aur Sony Signal pe aadha ghanta lag gaya', 8, 'T'], ['aur main bas paanch minute mein pahunch raha hoon', 4, 'T'],
      ['aur network ek dandi pe tha', 8, 'G'], ['aur mera phone 2% pe tha', 7, 'G'], ['aur poore ilaake ki light gayi hui thi', 7, 'G'], ['aur message shayad deliver hi nahi hua', 6, 'G'],
      ['aur subah se bukhaar jaisa lag raha hai', 7, 'H'], ['aur doctor ne stress lene se mana kiya hai', 5, 'H'], ['aur dawai ki wajah se aankh khuli hi nahi', 6, 'H'],
      ['aur ghar pe us waqt koi nahi tha', 7, 'F'], ['aur mummy ne kasam de di thi', 4, 'F'], ['aur padosi gawah hain', 5, 'F'],
      ['aur mere paas iski receipt bhi hai', 7, 'O'], ['aur complaint number bhi mil gaya hai', 7, 'O'], ['aur yeh sab CCTV mein record hai', 6, 'O'],
      ['aur meri chhathi indriya ne pehle hi warning di thi', 1, 'X'], ['aur sach bolun to main khud shock mein hoon', 3, 'X'], ['aur yeh mere saath pehli baar nahi hua', 2, 'X']
    ]
  ];
  // replies: four tiers, best first. jab: quotes the weakest bit back ({q}) when the excuse is not landing.
  const AUDIENCES = [
    {
      id: 'boss', name: 'Boss', opener: 'Sir,', trust: 'G', doubt: 'H',
      asks: ['Standup 10 baje tha. Kahan ho?', 'Client call shuru ho gayi. Join kyun nahi kiya?', 'Monday 9:30 ka review tha. Aap dikhe nahi.'],
      replies: [
        ['Okay, no worries. Take care.', 'Theek hai. Recording dekh lena, notes bhej dena.', 'Noted. Aaram se aao.'],
        ['Hmm. Okay. Jaldi join karo.', 'Theek hai. Next time pehle inform karna.', 'Fine. EOD tak update de dena.'],
        ['Is mahine teesri baar. Noted.', 'Kal is pe 1:1 mein baat karte hain.', 'Interesting. Appraisal cycle bhi paas hi hai.'],
        ['HR ko cc kar diya hai.', 'Let\u2019s connect. Cabin mein aao, jab bhi \u201cpahuncho\u201d.', 'Yeh message maine screenshot kar liya hai.']
      ],
      jab: ['\u201c{q}\u201d? Seriously?', '\u201c{q}\u201d... yeh naya hai.'],
      absurd: 'Itni ajeeb kahani koi bana nahi sakta. Okay, maan liya.',
      bank: [
        [['IT support wale ne', 8, 'G'], ['Office ki lift ne', 7, 'G'], ['Laptop ke fan ne', 5, 'G'], ['Client ke intern ne', 7, 'O'], ['Building ke security guard ne', 7, 'O'], ['HR ke automated mail ne', 5, 'O'], ['Pichhli company ke boss ne', 2, 'X']],
        [['VPN ka password badal diya', 8, 'G'], ['mera laptop format kar diya', 6, 'G'], ['meeting ka invite galat time pe bhej diya', 8, 'O'], ['mera ID card rakh liya', 6, 'O'], ['presentation wali pen drive le li', 5, 'O'], ['mujhe galat floor pe utaar diya', 4, 'T'], ['mujhe ek aur call pe atka diya', 8, 'O']],
        [['aur maine team group pe message daala tha', 8, 'O'], ['aur main mute pe tha, sab sun raha tha', 6, 'G'], ['aur call raaste se hi join ho rahi thi', 7, 'O'], ['aur mera kaam to kal raat hi ho gaya tha', 6, 'O'], ['aur laptop bhi restart maang raha tha', 7, 'G'], ['aur calendar ne reminder hi nahi diya', 7, 'G'], ['aur waise bhi yeh meeting ek email ho sakti thi', 1, 'X']]
      ]
    },
    {
      id: 'parents', name: 'Mummy', opener: 'Mummy,', trust: 'O', doubt: 'G',
      asks: ['14 missed calls. Phone kyun nahi uthaya?', 'Raat ke 11 baj gaye. Kahan ho?', 'Sunday ko ghar aane wale the. Kya hua?'],
      replies: [
        ['Theek hai beta. Khana time pe kha lena.', 'Achha achha. Apna dhyan rakho.', 'Koi baat nahi. Pahunch ke phone karna.'],
        ['Achha. Papa ko abhi mat batana.', 'Hmm. Theek hai. Ek message to kar dete.', 'Chalo theek hai. Sweater pehna hai na?'],
        ['Phone to haath se chhootta nahi, call nahi uthta?', 'Sharma ji ka beta roz phone karta hai.', 'Hum to bas ATM hain tumhare liye.'],
        ['Ghar aao. Baat karni hai.', 'Papa baat karenge tumse.', 'Theek hai. Jo man kare karo.']
      ],
      jab: ['\u201c{q}\u201d? Beta, main tumhari maa hoon.', '\u201c{q}\u201d? Yeh sab mujhe mat sikhao.'],
      absurd: 'Itna bada jhooth tum bol hi nahi sakte. Sach hoga. Khana kha lena.',
      bank: [
        [['Team lead ne', 8, 'O'], ['Hostel ke warden ne', 6, 'O'], ['Office ke cab wale ne', 8, 'T'], ['Roommate ne', 7, 'F'], ['Mess wale uncle ne', 6, 'F'], ['Dost ki mummy ne', 6, 'F']],
        [['mujhe late night shift de di', 8, 'O'], ['mujhe project mein phansa diya', 8, 'O'], ['mera phone silent pe kar diya', 7, 'G'], ['mera recharge khatam kar diya', 6, 'G'], ['meri ticket cancel kar di', 7, 'T'], ['mujhe khana khilaye bina jaane nahi diya', 6, 'F']],
        [['aur office mein phone allowed nahi hai', 7, 'O'], ['aur phone silent pe tha, abhi dekha', 7, 'G'], ['aur main meeting mein tha', 8, 'O'], ['aur padhai bhi pakka chal rahi thi', 3, 'O'], ['aur bas call karne ki hi der thi', 5, 'F'], ['aur maine khana time pe kha liya tha', 6, 'F'], ['aur dost ki mummy se pooch lo', 6, 'F'], ['aur balance bhi khatam ho gaya tha', 6, 'G']]
      ]
    },
    {
      id: 'landlord', name: 'Landlord', opener: 'Uncle ji,', trust: 'O', doubt: 'F',
      asks: ['Kiraya 5 tareekh ko aana tha. Aaj 19 hai.', '\u20b914,500 abhi tak nahi aaye. Kya scene hai?', 'Beta, kiraya aur \u20b91,200 maintenance dono pending hain.'],
      replies: [
        ['Theek hai beta, aaram se bhej dena.', 'Koi baat nahi. Aap log achhe bachche ho.', 'Chalo theek hai. Is hafte tak kar dena.'],
        ['Parso tak. Uske baad main khud aaunga.', 'Theek hai. Screenshot bhej dena.', 'Hmm. Sunday tak ka time hai.'],
        ['Pichhle mahine bhi yahi kahani thi.', 'Beta, mujhe bhi EMI deni hoti hai.', 'Agle mahine se kiraya 10% badh raha hai.'],
        ['Saamaan pack karna shuru kar do.', 'Deposit mein se kaat raha hoon.', 'Kal subah 7 baje aa raha hoon. Ghar pe rehna.']
      ],
      jab: ['\u201c{q}\u201d? Beta, main 30 saal se kiraya le raha hoon.', '\u201c{q}\u201d... achha ji.'],
      absurd: 'Itni ajeeb baat jhooth nahi ho sakti. Theek hai, agle hafte.',
      bank: [
        [['Bank ke server ne', 8, 'O'], ['Salary wale accountant ne', 8, 'O'], ['Company ki finance team ne', 7, 'O'], ['PaisaPe app ne', 8, 'G'], ['ATM machine ne', 7, 'G'], ['Flatmate ne', 7, 'F']],
        [['mera payment beech mein atka diya', 9, 'O'], ['meri salary hold kar di', 8, 'O'], ['mera account freeze kar diya', 6, 'O'], ['mere paise wapas bhej diye', 6, 'G'], ['OTP hi nahi bheja', 8, 'G'], ['mujhse poora kiraya udhaar le liya', 6, 'F']],
        [['aur bank bol raha hai teen working days lagenge', 9, 'O'], ['aur salary bhi is baar late aayi hai', 8, 'O'], ['aur screenshot maine bhej diya hai', 7, 'G'], ['aur mere yahan se paise kat chuke hain', 6, 'G'], ['aur kal pakka, mummy kasam', 3, 'F'], ['aur aapka nal bhi to do mahine se tapak raha hai', 4, 'F']]
      ]
    },
    {
      id: 'wedding', name: 'Dulha dost', opener: 'Bhai,', trust: 'T', doubt: 'O',
      asks: ['Baraat nikal gayi. Tu kahan hai?', 'Bhai sangeet shuru ho gaya. Tera dance tha.', 'Haldi 11 baje thi. Sab pooch rahe hain.'],
      replies: [
        ['Koi nahi bhai, aaram se aa. Plate rakhwa di hai.', 'Tension mat le. Bas aa ja.', 'Theek hai bhai. Paneer bacha ke rakhunga.'],
        ['Jaldi aa. Photo mein jagah chhod raha hoon.', 'Chal theek hai. Pheron se pehle aa jana.', 'Hmm. Aa ja, ghodi wala bhi late hai.'],
        ['Apni shaadi mein bhi late aayega tu.', 'Bhai tu har baar yahi karta hai.', 'Stage wali photo mein tu nahi hoga. Yaad rakhna.'],
        ['Tera naam card se kaat diya hai.', 'Lifafa courier kar dena. Aane ki zaroorat nahi.', 'Group se remove kar raha hoon.']
      ],
      jab: ['\u201c{q}\u201d? Bhai kuch bhi?', '\u201c{q}\u201d? Kal raat to bol raha tha sab set hai.'],
      absurd: 'Bhai yeh sirf tere saath hi ho sakta hai. Aa ja jaldi.',
      bank: [
        [['Train ke TT ne', 7, 'T'], ['Bus conductor ne', 7, 'T'], ['Flight ke pilot ne', 5, 'T'], ['Highway ke dhabe wale ne', 5, 'T'], ['Darzi ne', 8, 'F'], ['Mere manager ne', 8, 'O']],
        [['meri train chhudwa di', 7, 'T'], ['mujhe galat sheher ka ticket de diya', 5, 'T'], ['mujhe galat banquet hall bhej diya', 6, 'T'], ['meri sherwani chhoti kar di', 6, 'F'], ['meri chhutti cancel kar di', 8, 'O'], ['tera gift kahin aur deliver kar diya', 6, 'O']],
        [['aur highway pe tyre bhi puncture ho gaya', 7, 'T'], ['aur pheron tak pahunchna pakka hai', 6, 'T'], ['aur main raaste mein hi hoon, bas do minute', 4, 'T'], ['aur map galat hall dikha raha hai', 7, 'G'], ['aur lifafa maine pehle hi bhej diya hai', 7, 'O'], ['aur dil se to main wahin hoon', 2, 'X']]
      ]
    },
    {
      id: 'trainer', name: 'Gym trainer', opener: 'Coach,', trust: 'H', doubt: 'T',
      asks: ['Teen din se gym nahi aaye. Sab theek?', 'Subah 6 ka slot tha. Main wait kar raha tha.', 'Leg day pe hi kyun gayab hote ho?'],
      replies: [
        ['Recovery bhi training hai. Rest karo.', 'Koi nahi. Protein lete rehna.', 'Theek hai champ. Kal milte hain.'],
        ['Theek hai. Kal 6 baje, no bahana.', 'Chalo. Ghar pe 20 pushups kar lena.', 'Hmm. Diet to follow kar rahe ho na?'],
        ['Kal double leg day. Yaad rakhna.', 'Bahane se biceps nahi bante.', 'Tumhari membership tumse zyada regular hai.'],
        ['Membership ka paisa wapas nahi hoga.', '100 burpees. Aate hi.', 'Maine tumhari story dekhi. Chhole bhature the.']
      ],
      jab: ['\u201c{q}\u201d? Yeh kaunsa exercise hai?', '\u201c{q}\u201d? Roz naya bahana.'],
      absurd: 'Yeh sun ke meri heart rate badh gayi. Aaj rest le lo.',
      bank: [
        [['Physio ne', 8, 'H'], ['Ghutne ke doctor ne', 8, 'H'], ['Mummy ne', 7, 'F'], ['Halwai ne', 5, 'F'], ['Shaadi wale caterer ne', 5, 'F'], ['Office ke manager ne', 7, 'O']],
        [['mujhe aaram karne ko bol diya', 8, 'H'], ['meri pindli ki nas kheench di', 4, 'H'], ['mujhe ghee wale paranthe khila diye', 7, 'F'], ['mere gym ke joote chhupa diye', 5, 'F'], ['mera protein shaker tod diya', 5, 'F'], ['mujhe double shift de di', 8, 'O']],
        [['aur body abhi tak leg day se recover nahi hui', 7, 'H'], ['aur maine ghar pe hi stretching kar li thi', 5, 'H'], ['aur aaj waise bhi rest day hona chahiye', 4, 'H'], ['aur kal se pakka, double cardio', 3, 'H'], ['aur ghar pe shaadi ka mahaul chal raha hai', 7, 'F'], ['aur seedhiyan chadh ke aana bhi count hota hai', 3, 'X']]
      ]
    }
  ];
  // Fourth reel (a promise, its own sentence), used on four-reel days.
  COMMON.push([
    ['Agli baar ek ghanta pehle nikalunga', 7, 'T'], ['Live location abhi share kar raha hoon', 8, 'T'], ['Cab ka bill forward kar deta hoon', 7, 'T'],
    ['Screenshot abhi bhej raha hoon', 8, 'G'], ['Naya charger aaj hi le lunga', 6, 'G'], ['Ab se do alarm lagaunga', 6, 'G'],
    ['Doctor ka parcha bhej deta hoon', 8, 'H'], ['Kal tak bilkul fit ho jaunga', 6, 'H'],
    ['Mummy se baat karwa deta hoon', 6, 'F'], ['Ghar wale gawahi de denge', 5, 'F'],
    ['Receipt abhi forward kar raha hoon', 8, 'O'], ['Likh ke de sakta hoon', 6, 'O'], ['Complaint ki copy bhej deta hoon', 7, 'O'],
    ['Kasam se, kabootar ki kasam', 1, 'X'], ['Agle janam mein pakka time pe', 1, 'X']
  ]);
  AUDIENCES.find(a => a.id === 'boss').bank.push([['EOD tak deck bhej dunga', 8, 'O'], ['Recording dekh ke notes bhejta hoon', 8, 'G'], ['IT ka ticket number bhej raha hoon', 9, 'G']]);
  AUDIENCES.push(
    {
      id: 'teacher', name: 'Class teacher', opener: 'Ma\u2019am,', trust: 'F', doubt: 'G',
      asks: ['Kal ka homework kahan hai?', 'Assembly ke baad pahunche ho. Kyun?', 'Unit test ke din hi kyun gayab the?', 'PTM mein tumhare ghar se koi nahi aaya.'],
      replies: [
        ['Theek hai beta. Kal dikha dena.', 'Koi baat nahi. Baith jao.', 'Achha. Agli baar diary mein likhwa lena.'],
        ['Hmm. Kal pehle period mein copy chahiye.', 'Theek hai. Last warning hai.', 'Chalo baitho. Par main dekh rahi hoon.'],
        ['Yeh kahani main 15 saal se sun rahi hoon.', 'Poori class ko bhi suna do, sab hasenge.', 'Diary lao. Note likhna hai.'],
        ['Kal parents ko le ke aana.', 'Class ke bahar khade ho jao.', 'Principal sir ke office chalo.']
      ],
      jab: ['\u201c{q}\u201d? Beta, main bhi kabhi student thi.', '\u201c{q}\u201d? Naya bahana socho.'],
      absurd: 'Itni creativity essay mein dikhate to full marks milte. Baith jao.',
      skip: /principal/,
      bank: [
        [['Chhoti behen ne', 8, 'F'], ['Papa ne', 7, 'F'], ['Dadi ne', 7, 'F'], ['Hamare kutte ne', 5, 'F'], ['School bus wale uncle ne', 8, 'T'], ['Tuition wale sir ne', 7, 'O'], ['Bench partner ne', 6, 'O']],
        [['meri copy pe chai gira di', 8, 'F'], ['mera bag almaari mein band kar diya', 6, 'F'], ['mujhe raat ki shaadi mein ghaseet liya', 7, 'F'], ['meri homework wali copy rakh li', 7, 'O'], ['mujhe galat chapter bata diya', 7, 'O'], ['bus paanch minute pehle nikaal li', 8, 'T']],
        [['aur copy ghar pe hi reh gayi', 8, 'F'], ['aur mummy ne diary mein note bhi likha hai', 9, 'F'], ['aur ghar pe mehmaan aaye hue the', 7, 'F'], ['aur maine homework kiya tha, sachchi', 4, 'O'], ['aur poori raat light nahi thi', 7, 'G'], ['aur agla period to aapka hi favourite hai', 2, 'X']]
      ]
    },
    {
      id: 'police', name: 'Traffic police', opener: 'Sir,', trust: 'H', doubt: 'T',
      asks: ['Signal laal tha. Gaadi side mein lagao.', 'Helmet kahan hai? \u20b91,000 ka challan banta hai.', 'One-way mein ulta aa rahe ho. Licence dikhao.', 'Zebra crossing ke aage khade ho. Kagaz nikalo.'],
      replies: [
        ['Theek hai, jao. Aaram se chalana.', 'Chalo niklo. Agli baar dhyan rakhna.', 'Jao jao. Helmet pehen lena.'],
        ['Hmm. Is baar chhod raha hoon.', 'Warning hai. Number note kar liya hai.', 'Theek hai. Par signal pe rukna seekho.'],
        ['Yeh kahani roz pachaas log sunate hain.', 'Side mein khade raho. Sahab aa rahe hain.', 'Kagaz dikhao. Saare.'],
        ['\u20b91,000 ka challan. Online bhar dena.', 'Gaadi thane chalegi.', 'Camera mein sab aa gaya hai. Challan ghar pahunchega.']
      ],
      jab: ['\u201c{q}\u201d? Silk Board pe sab yahi bolte hain.', '\u201c{q}\u201d? Achha, aur?'],
      absurd: 'Yeh pehli baar suna hai. Jao, par kisi ko batana mat.',
      skip: /hawaldar|pahunch raha/,
      bank: [
        [['Peeche wali bus ke driver ne', 7, 'T'], ['Rasta Maps ne', 7, 'G'], ['Ambulance ke driver ne', 8, 'H'], ['Peeche baithi dadi ne', 7, 'F'], ['Hospital ke ward boy ne', 8, 'H'], ['Aage wale tempo ne', 6, 'T']],
        [['mujhe aage nikalne ka ishaara kar diya', 7, 'T'], ['mujhe is gali mein mod diya', 7, 'G'], ['mujhe turant hospital bula liya', 9, 'H'], ['mera helmet dhone ke liye bhigo diya', 5, 'F'], ['itna horn bajaya ki main aage aa gaya', 7, 'T'], ['mujhe abhi ke abhi dawai lene bhej diya', 8, 'H']],
        [['aur batti peeli hi thi, kasam se', 4, 'T'], ['aur hospital ka visiting time khatam ho raha hai', 9, 'H'], ['aur papa ka BP check karwana hai', 8, 'H'], ['aur licence ki photo phone mein hai', 7, 'O'], ['aur main to aapko dekh ke hi ruka hoon', 3, 'X'], ['aur helmet se baal kharab ho jaate hain', 1, 'X']]
      ]
    },
    {
      id: 'bankrm', name: 'Bank RM', opener: 'Sir ji,', trust: 'F', doubt: 'O',
      asks: ['Sir, pre-approved credit card hai. Kal branch aa rahe ho na?', 'Sir, 5 minute milenge? Ek zabardast insurance plan hai.', 'Sir aapne bola tha Monday ko form bharoge. Aaj Thursday hai.', 'Sir, personal loan sirf aaj 10.5% pe hai. Haan bol doon?'],
      replies: [
        ['Bilkul sir, koi jaldi nahi. Family first.', 'No problem sir. Aap aaram se batana.', 'Theek hai sir. Agle mahine yaad dila dunga.'],
        ['Theek hai sir. Kal 11 baje dobara call karta hoon.', 'Okay sir. Brochure GupShup pe bhej diya hai.', 'Samajh gaya sir. Bas ek missed call de dena.'],
        ['Sir yeh offer sirf aaj tak hai. Soch lijiye.', 'Sir main branch ke bahar hi khada hoon aapke liye.', 'Sir form to main ghar aa ke bharwa lunga.'],
        ['Sir main aapke office ke reception pe hoon.', 'Sir card dispatch ho chuka hai. Badhai ho.', 'Sir ab main roz call karunga. Target ka sawaal hai.']
      ],
      jab: ['\u201c{q}\u201d? Sir yeh to pichhle customer ne bhi bola tha.', '\u201c{q}\u201d? Sir system mein to kuch aur dikh raha hai.'],
      absurd: 'Sir itna risk hamare system mein fit nahi hota. Main call nahi karunga.',
      skip: /Bank ke manager|pahunch raha/,
      bank: [
        [['Mere CA ne', 8, 'O'], ['Papa ne', 8, 'F'], ['Mummy ne', 8, 'F'], ['Mere jija ji ne', 6, 'F'], ['Doosre bank ke RM ne', 7, 'O'], ['Aapke hi customer care ne', 7, 'O']],
        [['mera saara paisa FD mein daal diya', 8, 'F'], ['naya kharcha karne se saaf mana kar diya', 8, 'F'], ['mujhe behen ki shaadi ka budget thama diya', 8, 'F'], ['mujhe pehle hi teen card pakda diye', 7, 'O'], ['mujhse phir se KYC maang liya', 7, 'O'], ['mera PAN card laminate karne le liya', 5, 'O']],
        [['aur is mahine haath thoda tight hai', 8, 'F'], ['aur ghar pe pooche bina main sign nahi karta', 9, 'F'], ['aur EMI ka naam sunte hi papa ka BP badhta hai', 7, 'F'], ['aur main abhi roaming pe hoon', 6, 'G'], ['aur main khud aapko call karta hoon', 4, 'O'], ['aur sign karne ko pen bhi nahi hai', 2, 'X']]
      ]
    },
    {
      id: 'inlaws', name: 'Sasur ji', opener: 'Papa ji,', trust: 'T', doubt: ['O', 'G'],
      asks: ['Beta, Sunday lunch pe sab intezaar kar rahe the.', 'Diwali pe aa rahe ho na? Ticket book hui?', 'Mausi ji ke yahan function tha. Aap dikhe nahi.', 'Beta, video call pe sirf ceiling fan dikh raha tha. Sab theek?'],
      replies: [
        ['Koi baat nahi beta. Agle Sunday aa jana.', 'Arre theek hai. Sehat ka dhyan rakho.', 'Achha achha. Khana pack karwa ke bhej dete hain.'],
        ['Hmm. Theek hai. Mummy ji thoda naraz hain.', 'Chalo. Par Diwali pe koi bahana nahi.', 'Theek hai beta. Ek phone to kar dete.'],
        ['Hamare zamaane mein log paidal bhi aa jaate the.', 'Mummy ji ne aapki plate hata di hai.', 'Sharma ji ke bachche har Sunday aate hain.'],
        ['Theek hai. Hum hi aa jaate hain. Ek mahine ke liye.', 'Mummy ji baat karengi aapse.', 'Family group mein sab ne padh liya hai.']
      ],
      jab: ['\u201c{q}\u201d? Beta, maine 40 saal naukri ki hai.', '\u201c{q}\u201d? Yeh Mummy ji ko samjhana.'],
      absurd: 'Yeh sun ke Mummy ji bhi has padi. Maaf kiya.',
      bank: [
        [['Station ke coolie ne', 7, 'T'], ['Tatkal wale agent ne', 8, 'T'], ['Highway ke toll wale ne', 7, 'T'], ['Cab wale bhaiya ne', 8, 'T'], ['Society ke secretary ne', 6, 'F'], ['Mere boss ne', 7, 'O']],
        [['meri ticket waiting mein hi chhod di', 9, 'T'], ['mujhe galat coach mein chadha diya', 7, 'T'], ['meri gaadi ek ghanta rok ke rakhi', 7, 'T'], ['meri flight do ghante late kar di', 7, 'T'], ['mithai ka dabba hi badal diya', 5, 'F'], ['mujhe Sunday ko bhi office bula liya', 7, 'O']],
        [['aur train Itarsi pe teen ghante khadi rahi', 8, 'T'], ['aur ticket confirm hi nahi hui', 9, 'T'], ['aur mithai ka dabba main le chuka tha', 7, 'F'], ['aur agle Sunday pakka, likh ke le lo', 4, 'F'], ['aur Mummy ji ke haath ka khana main miss kar raha hoon', 6, 'F'], ['aur laptop pe ek zaroori call thi', 6, 'O']]
      ]
    },
    {
      id: 'hr', name: 'Appraisal panel', opener: 'Ma\u2019am,', trust: 'H', doubt: ['G', 'F'],
      asks: ['Form mein 9 sick leaves hain. Sab Monday ko.', 'Attendance 61% hai. Panel jaanna chahta hai kyun.', 'Aapne WFH likha tha. Background mein Goa ka beach tha.', 'Notice period mein bhi late? Explain kijiye.', 'Timesheet mein Friday ko 14 ghante likhe hain. Office 6 baje band hota hai.'],
      replies: [
        ['Panel satisfied hai. Rating: Exceeds Expectations.', 'Noted with thanks. Increment letter aa raha hai.', 'Theek hai. Hum isse close kar rahe hain.'],
        ['Okay. Is baar \u201cMeets Expectations\u201d.', 'Theek hai. Par documents share kar dena.', 'Noted. Panel aage badh raha hai.'],
        ['Panel ne ek doosre ko dekha. Phir aapko.', 'Yeh point minutes mein likha ja raha hai.', 'Hum iska root cause analysis karenge.'],
        ['Aapka increment \u201caspirational\u201d rahega.', 'PIP ka mail aaj shaam tak aa jayega.', 'Access card reception pe jama kar dena.']
      ],
      jab: ['\u201c{q}\u201d? Panel ke paas attendance ka data hai.', '\u201c{q}\u201d? Yeh form ke kis column mein likhein?'],
      absurd: 'Panel ne aisa case study mein bhi nahi padha. Full rating.',
      bank: [
        [['Company ke doctor ne', 9, 'H'], ['Office ki canteen ne', 6, 'H'], ['Office ke AC ne', 6, 'H'], ['Biometric machine ne', 8, 'G'], ['Pichhle manager ne', 7, 'O'], ['Payroll team ne', 7, 'O']],
        [['mujhe ghar se kaam karne ko bol diya', 8, 'H'], ['mujhe food poisoning de di', 7, 'H'], ['mujhe sardi-zukaam pakda diya', 7, 'H'], ['mera angootha pehchanne se mana kar diya', 8, 'G'], ['meri chhutti system mein chadhai hi nahi', 8, 'O'], ['mera timesheet galat bhar diya', 7, 'O']],
        [['aur medical certificate HR portal pe hai', 9, 'H'], ['aur doctor ne screen se door rehne ko bola tha', 7, 'H'], ['aur maine mail pe sabko inform kiya tha', 8, 'O'], ['aur mera kaam kabhi pending nahi raha', 6, 'O'], ['aur biometric mein to sabka yahi haal hai', 7, 'G'], ['aur Goa wala background virtual tha', 3, 'X']],
        [['Certificate dobara upload kar deta hoon', 9, 'H'], ['Saare mail forward kar raha hoon', 8, 'O'], ['Prescription ki photo bhej deta hoon', 9, 'H']]
      ]
    }
  );
  // Truth slips: believable, and exactly what you must not send. One list per reel.
  const TRUTH = [
    [['Meri apni neend ne', 9, 'S'], ['Natakflix ke agle episode ne', 9, 'S'], ['Meri susti ne', 9, 'S']],
    [['mujhe bistar se uthne hi nahi diya', 9, 'S'], ['mera alarm paanch baar snooze kar diya', 9, 'S'], ['mera jaane ka mood hi nahi banne diya', 9, 'S']],
    [['aur sach bolun to main so raha tha', 9, 'S'], ['aur asal mein mera mann hi nahi tha', 9, 'S'], ['aur main to bas reels dekh raha tha', 9, 'S']],
    [['Sach yeh hai ki agli baar bhi yahi hoga', 9, 'S'], ['Jhooth nahi bolunga, bhool gaya tha', 9, 'S']]
  ];
  // Rare golden fragments: count as the recipient's trusted kind of story.
  const GOLD = [['Khud Collector sahab ne', 10, 'W'], ['poore mohalle ke saamne mujhe rok liya', 10, 'W'], ['aur yeh aaj ke akhbaar mein bhi chhapa hai', 10, 'W'], ['Akhbaar ki cutting bhej raha hoon', 10, 'W']];
  // Excuse packs: strong fragments of one kind, bought with credibility. They load for people who trust that kind.
  const PACKS = {
    med: { tag: 'H', frags: [
      [['Family doctor ne', 9, 'H'], ['Dentist ne', 8, 'H'], ['Blood test wali lab ne', 8, 'H']],
      [['mujhe glucose ki bottle chadha di', 8, 'H'], ['mera root canal aaj hi kar diya', 8, 'H'], ['mujhe khaali pet test ke liye bula liya', 9, 'H']],
      [['aur doctor ka parcha mere paas hai', 9, 'H'], ['aur muh abhi tak sunn hai', 8, 'H'], ['aur report shaam tak aayegi', 8, 'H']],
      [['Parche ki photo bhej raha hoon', 9, 'H']]] },
    sarkari: { tag: 'O', frags: [
      [['Passport office ke babu ne', 9, 'O'], ['RTO ke clerk ne', 8, 'O'], ['Gas agency wale ne', 8, 'O']],
      [['mujhe lunch ke baad aane ko bol diya', 9, 'O'], ['mera token number hi skip kar diya', 8, 'O'], ['mujhse teen photocopy aur mangwa li', 9, 'O']],
      [['aur server subah se down tha', 9, 'O'], ['aur line gate ke bahar tak thi', 8, 'O'], ['aur token ki parchi mere paas hai', 8, 'O']],
      [['Token ki photo bhej raha hoon', 8, 'O']]] },
    monsoon: { tag: 'T', frags: [
      [['Mumbai ki baarish ne', 9, 'T'], ['Andheri subway ke paani ne', 9, 'T'], ['Local train ke megablock ne', 8, 'T']],
      [['poora raasta band kar diya', 9, 'T'], ['meri gaadi beech sadak pe band kar di', 8, 'T'], ['mujhe ghutne tak paani mein khada kar diya', 8, 'T']],
      [['aur Hindmata pe paani bhara hua tha', 9, 'T'], ['aur saari trainein 40 minute late thi', 9, 'T'], ['aur chhata bhi ulta ho gaya', 7, 'T']],
      [['Paani ki video bhej raha hoon', 9, 'T']]] },
    bijli: { tag: 'G', frags: [
      [['Transformer ke dhamake ne', 8, 'G'], ['Inverter ki battery ne', 8, 'G'], ['Broadband ke technician ne', 9, 'G']],
      [['poori building ka fuse uda diya', 8, 'G'], ['mera hotspot bhi band kar diya', 8, 'G'], ['modem badalne mein teen ghante laga diye', 9, 'G']],
      [['aur inverter bhi jawab de gaya', 8, 'G'], ['aur lift beech mein atak gayi thi', 8, 'G'], ['aur complaint ka SMS mere paas hai', 9, 'G']],
      [['Outage ka SMS forward kar raha hoon', 9, 'G']]] }
  };
  const UNLOCKS = [
    ['med', 'Medical pack', 'Doctor, dentist, parcha: pakke health bahane'],
    ['sarkari', 'Sarkari pack', 'Token, photocopy, server down: office bahane'],
    ['monsoon', 'Monsoon pack', 'Baarish, megablock: pakke travel bahane'],
    ['bijli', 'Bijli-WiFi pack', 'Transformer, modem: pakke tech bahane'],
    ['time', 'Lambi saans', 'Har message pe sochne ka zyada time'],
    ['slow', 'Dheemi reel', 'Reels thodi dheere ghoomti hain'],
    ['pull', 'Chautha pull', 'Har message pe ek pull zyada'],
    ['nudge', 'Nudge', 'Har message pe ek baar kamzor reel aage khiskao']
  ];
  const ACHS = [
    ['first', 'Pehla Jhooth', 'Din 1 paar karo'],
    ['kasam', 'Mummy Kasam', 'Mummy se teen sitare lo'],
    ['kabootar', 'Kabootar Certified', 'Teeno absurd hisse bhejo'],
    ['onepull', 'Ek Pull Wonder', 'Ek hi pull mein 85+ bhejo'],
    ['sach', 'Satyawadi, Galti Se', 'Sach wala hissa bhej do'],
    ['yaad', 'Badaam Wali Yaaddasht', 'Paanch follow-up sahi batao'],
    ['sona', 'Akhbaar Mein Chhap Gaye', 'Sone ka hissa pakdo'],
    ['streak', 'Lagataar Paanch', 'Paanch message lagataar manwao'],
    ['hafta', 'Das Din, Das Bahane', 'Poora campaign paar karo'],
    ['marathon', 'Lambi Race Ka Ghoda', 'Marathon mein 10 message tiko']
  ];
  // Campaign days: who, where, and the one new thing. Numbers live in config.levels.
  const LEVELS = [
    ['teacher', 'Lajpat Nagar, Delhi', 'Lever kheecho, reel roko, bhej do.'],
    ['parents', 'PG room, Hinjewadi, Pune', 'Shaq tag: pink wale hisse se bacho.'],
    ['trainer', 'Gym, Indiranagar, Bengaluru', 'Sach reel mein ghus aata hai. Us pe mat ruko.'],
    ['wedding', 'Baraat, Sindhi Camp, Jaipur', 'Wahi kism ki kahani lagataar do baar nahi chalegi.'],
    ['landlord', '1BHK, Andheri East, Mumbai', 'Bhejne ke baad phone aata hai. Kahani yaad rakho.'],
    ['police', 'Silk Board junction, Bengaluru', 'Signal chhota hai: kam time, sirf do pull.'],
    ['boss', 'Cyber City, Gurugram', 'Chauthi reel: saath mein vaada bhi karna hai.'],
    ['bankrm', 'Connaught Place, Delhi', 'Network kharab: tag reel rokne ke baad dikhega.'],
    ['inlaws', 'Civil Lines, Kanpur', 'Do log padh rahe hain: do tarah ka shaq.'],
    ['hr', 'Appraisal room, BKC, Mumbai', 'Sab kuch ek saath, chaar sawaal.']
  ];
  const TWISTS = { fast: 'tez reels', decoy: 'zyada sach', follow: 'follow-up call', short: 'chhota clock', blind: 'chhupe tag', four: 'chaar reels' };
  const FOLLOW_Q = ['Ek minute. Kisne kiya tha yeh sab?', 'Phir se batao, usne kya kiya tha?', 'Aur upar se kya hua tha?', 'Aur vaada kya kiya tha abhi?'];
  // Result titles by stars, best first.
  const TITLES = [
    ['Bahana Samrat', 'Sab ne maan liya. Resume pe \u201cstakeholder management\u201d likh sakte ho.'],
    ['Chal Jayega Champion', 'Kaam chal gaya. Thoda shaq hai, par saboot kisi ke paas nahi.'],
    ['Shaq Ke Ghere Mein', 'Bas nikal gaye. \u201cHmm\u201d kabhi achhi khabar nahi hoti.'],
    ['Pakde Gaye Ustad', 'Screenshot le liya gaya hai. Ek baar aur try karo, is baar kahani jod ke.']
  ];
  const RUN_TITLES = [
    ['Akhand Bahanebaaz', 'Itne log, itne bahane, aur awaaz tak nahi kaanpi.'],
    ['Lambi Race Ka Ghoda', 'Bahane khatam nahi hue, bas kismat thak gayi.'],
    ['Teen Bahane Ka Mehmaan', 'Shuruaat achhi thi. Phir sab ne aapas mein baat kar li.'],
    ['Pehle Mod Pe Pakde Gaye', 'Marathon tha, aap sprint mein hi phans gaye.']
  ];
  const COMBO_LABEL = { none: 'Kahani bikhri hui hai', two: 'Do hisse jud gaye', most: 'Kahani lagbhag judi hai', three: 'Poori kahani judi hui', absurd: 'Absurd jackpot' };
  const VERDICT = ['Maan gaye', 'Chal gaya', 'Shaq hai', 'Pakde gaye'];
  const N = LEVELS.length, KEY = 'g:kal-excuse:save';

  const has = (d, t) => Array.isArray(d) ? d.includes(t) : d === t;
  const trustOf = (f, aud, S) => f[2] === 'S' ? S.truth : f[2] === 'W' || f[2] === aud.trust ? S.trust : has(aud.doubt, f[2]) ? S.doubt : 0;
  const tierOf = (score, tiers) => { const i = tiers.findIndex(t => score >= t); return i < 0 ? tiers.length : i; };
  const byId = id => AUDIENCES.find(a => a.id === id);

  // Pure scoring, shared by the live meter and the final result. Works for three or four reels.
  function judge(frags, aud, S) {
    const n = frags.length;
    const parts = frags.map(f => f[1] * 2 + trustOf(f, aud, S));
    const base = frags.reduce((s, f) => s + f[1], 0) / (S.plausMax * n) * S.baseMax;
    const trust = frags.reduce((s, f) => s + trustOf(f, aud, S), 0) * 3 / n;
    const counts = {};
    frags.forEach(f => { const t = f[2] === 'W' ? aud.trust : f[2]; if (t !== 'S') counts[t] = (counts[t] || 0) + 1; });
    let combo = 'none', bonus = 0, story = null;
    if (counts.X === n) { combo = 'absurd'; bonus = S.absurdTriple; }
    else {
      let top = 0;
      Object.keys(counts).forEach(t => { if (t !== 'X' && counts[t] > top) { top = counts[t]; story = t; } });
      if (top === n) { combo = 'three'; bonus = S.combo3; } else if (top === 3) { combo = 'most'; bonus = S.comboMost; } else if (top === 2) { combo = 'two'; bonus = S.combo2; } else story = null;
    }
    return { score: Math.round(KV.clamp(base + trust + bonus, 0, 100)), combo, story, weakest: parts.indexOf(Math.min(...parts)) };
  }

  // Shared fragments plus the recipient's own and any owned packs, the latter repeated so they turn up more often.
  function bankFor(aud, ownWeight, reels, own) {
    const out = [];
    for (let i = 0; i < (reels || 3); i++) {
      let b = COMMON[i].filter(f => !(aud.skip && aud.skip.test(f[0])));
      for (let n = 0; n < ownWeight; n++) {
        if (aud.bank[i]) b = b.concat(aud.bank[i]);
        Object.keys(PACKS).forEach(id => { if (own && own[id] && aud.trust === PACKS[id].tag) b = b.concat(PACKS[id].frags[i]); });
      }
      out.push(b);
    }
    return out;
  }

  // One pull's worth of a reel: `n` different fragments, never the one already showing.
  function loopFor(pool, showing, n, rnd) {
    const out = [];
    for (let guard = 0; out.length < n && guard < 200; guard++) { const f = pool[Math.floor(rnd() * pool.length)]; if (f !== showing && !out.includes(f)) out.push(f); }
    return out;
  }

  // Loops for every free reel on one pull, with truth slips and the rare golden fragment mixed in.
  function makeLoops(bank, cur, locked, R, C, rnd) {
    const loops = cur.map((f, i) => {
      if (locked[i]) return null;
      const items = loopFor(bank[i], f, C.spin.loop, rnd);
      if (R.decoy && rnd() < R.decoy) items[Math.floor(rnd() * items.length)] = TRUTH[i][Math.floor(rnd() * TRUTH[i].length)];
      return items;
    });
    if (rnd() < C.gold) {
      const free = loops.map((l, i) => l ? i : -1).filter(i => i >= 0);
      if (free.length) { const i = free[Math.floor(rnd() * free.length)], l = loops[i]; let k = Math.floor(rnd() * l.length); if (l[k][2] === 'S') k = (k + 1) % l.length; l[k] = GOLD[i]; }
    }
    return loops;
  }

  // Rules for one message: the day's config plus what the player owns.
  function rulesFrom(C, L, own) {
    const reels = L.reels || 3;
    return {
      msgs: L.msgs || 3, reels, maxLocks: reels - 1, stars: L.stars,
      seconds: (L.seconds || 32) + (own.time ? C.effects.time : 0), pulls: (L.pulls || C.pulls) + (own.pull ? 1 : 0),
      step: L.step * (own.slow ? C.effects.slow : 1), nudges: own.nudge ? 1 : 0,
      decoy: L.decoy || 0, follow: !!L.follow, blind: !!L.blind, noDoubt: !!L.noDoubt, noRepeat: !!L.noRepeat
    };
  }
  function endlessRules(C, n, own, rnd) {
    const E = C.endless;
    return rulesFrom(C, {
      seconds: Math.max(E.secondsMin, E.seconds - n * E.secondsDown), step: Math.max(E.stepMin, E.step * Math.pow(E.stepMul, n)),
      decoy: Math.min(E.decoyMax, E.decoy + n * E.decoyUp), reels: n >= E.fourFrom && n % 2 === 1 ? 4 : 3,
      follow: n >= E.followFrom && rnd() < E.followChance, blind: n >= E.blindFrom && rnd() < E.blindChance, noRepeat: true
    }, own);
  }
  const endlessPass = (C, n) => Math.min(C.endless.passMax, Math.round(C.endless.passAt + n * C.endless.passUp));

  function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const dayKey = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const daySeed = key => { let h = 2166136261; for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 16777619); return h >>> 0; };
  // Today's challenge: same three people and two twists for everyone.
  function dailySpec(C, key) {
    const rnd = mulberry(daySeed(key)), auds = AUDIENCES.slice(), names = Object.keys(TWISTS), tw = [];
    for (let i = auds.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [auds[i], auds[j]] = [auds[j], auds[i]]; }
    while (tw.length < 2) { const t = names[Math.floor(rnd() * names.length)]; if (!tw.includes(t)) tw.push(t); }
    const D = C.daily, L = { msgs: D.msgs, seconds: D.seconds, step: D.step, decoy: D.decoy, stars: D.stars };
    if (tw.includes('fast')) L.step *= 0.82;
    if (tw.includes('decoy')) L.decoy = 0.6;
    if (tw.includes('follow')) L.follow = true;
    if (tw.includes('short')) { L.seconds = D.short; L.pulls = 2; }
    if (tw.includes('blind')) L.blind = true;
    if (tw.includes('four')) L.reels = 4;
    return { auds: auds.slice(0, D.msgs), twists: tw, L, seed: daySeed(key + ':reels') };
  }

  // ---------- saved progress: tolerates missing storage and garbage values ----------
  function loadSave() {
    let v = null;
    try { v = KV.store.get(KEY, null); } catch (e) { /* storage unavailable */ }
    const o = v && typeof v === 'object' && !Array.isArray(v) ? v : {};
    const int = (x, lo, hi) => { const n = Math.floor(Number(x)); return isFinite(n) ? KV.clamp(n, lo, hi) : lo; };
    const list = (a, hi) => LEVELS.map((_, i) => int(Array.isArray(a) ? a[i] : 0, 0, hi));
    const flags = (m, ids) => { const out = {}; if (m && typeof m === 'object') ids.forEach(id => { if (m[id] === true) out[id] = true; }); return out; };
    const d = o.daily && typeof o.daily === 'object' ? o.daily : {};
    return {
      lvl: int(o.lvl, 0, N), stars: list(o.stars, 3), best: list(o.best, 100), cr: int(o.cr, 0, 99999), plays: int(o.plays, 0, 1e6),
      own: flags(o.own, UNLOCKS.map(u => u[0])), ach: flags(o.ach, ACHS.map(a => a[0])), follow: int(o.follow, 0, 1e6),
      endless: int(o.endless, 0, 1e6), daily: { day: typeof d.day === 'string' ? d.day.slice(0, 10) : '', best: int(d.best, 0, 100) }
    };
  }
  function store(save) { try { KV.store.set(KEY, save); } catch (e) { /* storage unavailable */ } }
  const starTotal = save => save.stars.reduce((a, b) => a + b, 0);
  function nextUnlock(save, C) {
    const left = UNLOCKS.filter(u => !save.own[u[0]]).sort((a, b) => C.unlocks[a[0]] - C.unlocks[b[0]]);
    return left.length ? { id: left[0][0], name: left[0][1], cost: C.unlocks[left[0][0]] } : null;
  }

  // What the shell's Next / Retry button should start. Lives only for this page visit.
  let pending = null;

  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const quote = (frag, reel) => cap(reel === 0 ? frag[0].replace(/ ne$/, '') : reel === 2 ? frag[0].replace(/^aur /, '') : frag[0]);
  // Mid-sentence the first reel loses its capital, unless it starts with a name or an abbreviation.
  const PROPER = /^(?:[A-Z]{2}|WiFi|PaisaPe|Andheri|Mumbai|Udan|Natakflix|Rasta|Khud Collector)/;
  const lead = s => PROPER.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1);
  const fullText = (aud, cur) => aud.opener + ' ' + lead(cur[0][0]) + ' ' + cur[1][0] + ', ' + cur[2][0] + '.' + (cur[3] ? ' ' + cur[3][0] + '.' : '');

  KV.games['kal-excuse'] = {
    group: 'kal', name: 'Bahana Slot Machine', deva: '\u092c\u0939\u093e\u0928\u093e',
    tagline: 'Ten days, ten people to dodge, one slot machine that writes your excuses. Pull, stop each reel on the believable bit, hit send.',
    how: ['Someone texts you three times. Each person buys one kind of story (green tag) and doubts another (pink tag).', 'Pull the lever. Each reel flips through five excuse bits on repeat; tap a reel to stop it on the bit you want (more dots = easier to believe).', 'Same tag on every reel makes a solid story. Lock good bits and pull again; unused pulls add a confidence bonus.', 'Send before they call back. Your average earns stars and credibility, which buys excuse packs and upgrades for the harder days.'],
    controls: 'Drag or tap the lever, tap a reel to stop it, tap again to lock. Keys: Space pull / stop next reel, 1-4 stop or lock, N nudge, Enter send.',
    scoreLabel: 'believability', skipIntro: true,
    _judge: judge, _data: { AUDIENCES, COMMON, bankFor, loopFor },
    _core: { judge, bankFor, makeLoops, rulesFrom, endlessRules, endlessPass, dailySpec, loadSave, LEVELS, AUDIENCES, COMMON, PACKS, TRUTH, GOLD, UNLOCKS, ACHS, byId, fullText },
    progress() {
      const s = loadSave();
      if (!s.plays && !s.lvl) return '';
      return (s.lvl >= N ? 'Campaign clear' : 'Din ' + (s.lvl + 1) + ' of ' + N) + ' \u00b7 ' + starTotal(s) + (starTotal(s) === 1 ? ' star' : ' stars');
    },
    stars() { return starTotal(loadSave()); },
    create(stage, api) {
      const C = api.config, S = C.score;
      const root = KV.el('div', 'kal-excuse-root'), app = KV.el('div', 'kal-excuse-app');
      root.appendChild(app); stage.appendChild(root);
      // The game is laid out on a fixed 360 x 600 board and scaled to whatever width the shell gives the stage.
      let scale = 1;
      const fit = () => { scale = (root.clientWidth || 360) / 360; app.style.transform = 'scale(' + scale + ')'; root.style.height = Math.round(600 * scale) + 'px'; };
      fit();
      let ro = null;
      if (window.ResizeObserver) { ro = new ResizeObserver(fit); ro.observe(root); }
      addEventListener('resize', fit);
      const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      let save = loadSave(), rnd = Math.random;
      const pick = a => a[Math.floor(rnd() * a.length)];
      let run = null, R = null, results = [], idx = -1, strikes = 0, streak = 0, lastStory = null, newAch = [], believed = 0;
      let aud = null, ask = '', bank = null, timeLeft = 0, pulls = 0, nudges = 0, armed = false, ended = false, phase = 'menu';
      let cur = [], locked = [], spin = null, lastLoops = [], verdict = null, lastScore = null, repeated = false;
      let rows = [], sendBtn, nudgeBtn, meterFill, meterNum, meterDelta, react, lever, pips, clock, chat = null, follow = null, taught = false, taughtStop = false, byHand = 0;

      const btn = (cls, html, fn) => { const b = KV.el('button', cls, html); b.type = 'button'; b.addEventListener('click', fn); return b; };
      const header = a => '<div class="kal-excuse-who"><i>' + a.name.charAt(0) + '</i><b>' + a.name + '</b><small>' + run.label + '</small><span>' + (idx + 1) + (run.count < 99 ? ' / ' + run.count : '') + '</span></div>';
      const names = d => (Array.isArray(d) ? d : [d]).map(t => TAG_NAMES[t]).join(', ');
      const hint = a => 'Maanta hai: <b class="kal-excuse-t-good">' + TAG_NAMES[a.trust] + '</b>' + (a.doubt.length ? ' \u00b7 Shaq: <b class="kal-excuse-t-bad">' + names(a.doubt) + '</b>' : '');
      const grant = id => { if (!save.ach[id]) { save.ach[id] = true; newAch.push(ACHS.find(a => a[0] === id)[1]); } };
      const canAfford = () => UNLOCKS.some(u => !save.own[u[0]] && save.cr >= C.unlocks[u[0]]);
      const levelName = i => 'Din ' + (i + 1) + ', ' + byId(LEVELS[i][0]).name;

      // ---------- menu, shop, achievements ----------
      function screen(cls) { phase = 'menu'; run = null; spin = null; chat = null; follow = null; app.innerHTML = ''; const m = KV.el('div', 'kal-excuse-menu ' + cls); app.appendChild(m); return m; }
      const starRow = n => '<u class="kal-excuse-stars">' + [0, 1, 2].map(i => '<s' + (i < n ? ' class="on"' : '') + '></s>').join('') + '</u>';
      const head = (m, title) => m.append(KV.el('div', 'kal-excuse-mhead', '<b>' + title + '</b><span>Credibility <b>' + save.cr + '</b></span>'));

      function showMenu(sel) {
        const m = screen('kal-excuse-home'), open = Math.min(save.lvl, N - 1);
        if (sel == null || sel > open) sel = open;
        head(m, 'Bahana Machine');
        const lv = LEVELS[sel], L = C.levels[sel], a = byId(lv[0]);
        const go = btn('btn kal-excuse-go', '<b>' + (sel === open && save.lvl < N ? 'Continue: ' : 'Khelo: ') + levelName(sel) + '</b><small>' + lv[1] + '</small>', () => begin('campaign', sel));
        const grid = KV.el('div', 'kal-excuse-grid');
        LEVELS.forEach((x, i) => {
          const b = btn('kal-excuse-day' + (i === sel ? ' kal-excuse-sel' : ''), '<b>' + (i + 1) + '</b>' + starRow(save.stars[i]), () => { KV.sfx('tap'); showMenu(i); });
          b.disabled = i > open; b.setAttribute('aria-label', levelName(i) + (i > open ? ', locked' : ', ' + save.stars[i] + ' stars'));
          grid.append(b);
        });
        const info = KV.el('p', 'kal-excuse-info', '<b>Naya:</b> ' + lv[2] + '<br>Sitare: ' + L.stars.join(' / ') + ' average' + (save.best[sel] ? ' \u00b7 Best ' + save.best[sel] : '') + '<br>' + hint(L.noDoubt ? Object.assign({}, a, { doubt: [] }) : Object.assign({}, a, { doubt: [].concat(a.doubt) })));
        const modes = KV.el('div', 'kal-excuse-row');
        const today = dayKey(), dBest = save.daily.day === today ? save.daily.best : 0;
        const spec = dailySpec(C, today);
        modes.append(btn('kal-excuse-tile', '<b>Aaj ka bahana</b><small>' + spec.twists.map(t => TWISTS[t]).join(' + ') + (dBest ? ' \u00b7 best ' + dBest : '') + '</small>', () => begin('daily')));
        const eOpen = save.lvl >= C.endlessAfter;
        const en = btn('kal-excuse-tile', '<b>Marathon</b><small>' + (eOpen ? (save.endless ? 'Best ' + save.endless : 'Teen galti tak khelo') : 'Din ' + C.endlessAfter + ' ke baad khulega') + '</small>', () => begin('endless'));
        en.disabled = !eOpen; modes.append(en);
        const tabs = KV.el('div', 'kal-excuse-row'), nu = nextUnlock(save, C);
        const shop = btn('kal-excuse-tile' + (canAfford() ? ' kal-excuse-hot' : ''), '<b>Dukaan</b><small>' + (!nu ? 'Sab kharid liya' : save.cr >= nu.cost ? nu.name + ' kharid sakte ho' : nu.name + ': ' + (nu.cost - save.cr) + ' aur chahiye') + '</small>', () => { KV.sfx('tap'); showShop(); });
        const got = ACHS.filter(x => save.ach[x[0]]).length;
        tabs.append(shop, btn('kal-excuse-tile', '<b>Tamge</b><small>' + got + ' / ' + ACHS.length + ' mile</small>', () => { KV.sfx('tap'); showAch(); }));
        m.append(go, grid, info, modes, tabs);
        go.focus({ preventScroll: true });
      }

      // `next` set: this is the between-days stop, with a button straight into the next day.
      function showShop(next) {
        const m = screen('kal-excuse-shop');
        head(m, 'Dukaan');
        const list = KV.el('div', 'kal-excuse-list');
        UNLOCKS.forEach(u => {
          const cost = C.unlocks[u[0]], owned = !!save.own[u[0]];
          const b = btn('kal-excuse-item' + (owned ? ' kal-excuse-own' : ''), '<span><b>' + u[1] + '</b><small>' + u[2] + '</small></span><em>' + (owned ? 'Apna hai' : cost) + '</em>', () => {
            if (save.own[u[0]] || save.cr < cost) return;
            save.cr -= cost; save.own[u[0]] = true; store(save); KV.sfx('coin'); showShop(next);
          });
          b.disabled = owned || save.cr < cost;
          list.append(b);
        });
        m.append(list);
        const foot = KV.el('div', 'kal-excuse-row');
        if (next != null) foot.append(btn('btn', 'Shuru: ' + levelName(next), () => begin('campaign', next)));
        foot.append(btn('btn alt', next != null ? 'Menu' : 'Wapas', () => { KV.sfx('tap'); showMenu(); }));
        m.append(foot);
        foot.firstChild.focus({ preventScroll: true });
      }

      function showAch() {
        const m = screen('kal-excuse-ach');
        head(m, 'Tamge');
        m.append(KV.el('ul', 'kal-excuse-list', ACHS.map(a => '<li class="' + (save.ach[a[0]] ? 'kal-excuse-own' : '') + '"><b>' + a[1] + '</b><small>' + a[2] + '</small></li>').join('')));
        const back = btn('btn alt', 'Wapas', () => { KV.sfx('tap'); showMenu(); });
        m.append(back); back.focus({ preventScroll: true });
      }

      // ---------- a run: one campaign day, the daily, or a marathon ----------
      function begin(mode, level) {
        save = loadSave(); rnd = Math.random;
        results = []; idx = -1; strikes = 0; streak = 0; believed = 0; lastStory = null; newAch = []; byHand = 0; armed = false;
        if (mode === 'campaign') {
          const a = byId(LEVELS[level][0]), rules = rulesFrom(C, C.levels[level], save.own), asks = shuffled(a.asks);
          run = { mode, level, count: rules.msgs, label: 'Din ' + (level + 1) + ' \u00b7 ' + LEVELS[level][1].split(',')[0], stars: rules.stars, audAt: () => a, askAt: i => asks[i % asks.length], rulesAt: () => rules, intro: '<b>Naya:</b> ' + LEVELS[level][2] + ' Pass ke liye average <b>' + rules.stars[0] + '</b>.' };
        } else if (mode === 'daily') {
          const day = dayKey(), spec = dailySpec(C, day), rules = rulesFrom(C, spec.L, save.own);
          rnd = mulberry(spec.seed);
          run = { mode, day, count: rules.msgs, label: 'Aaj ka bahana', stars: rules.stars, audAt: i => spec.auds[i], askAt: () => pick(aud.asks), rulesAt: () => rules, intro: '<b>Aaj:</b> ' + spec.twists.map(t => TWISTS[t]).join(' + ') + '. Sab ke liye wahi reels.' };
        } else {
          run = { mode, count: 999, label: 'Marathon', audAt: () => { let a; do a = pick(AUDIENCES); while (aud && a.id === aud.id); return a; }, askAt: () => pick(aud.asks), rulesAt: i => endlessRules(C, i, save.own, rnd), intro: '<b>Marathon:</b> har message tez. ' + C.endless.strikes + ' baar pakde gaye to khatam.' };
        }
        save.plays++; store(save);
        KV.sfx('tap');
        startMessage();
      }
      function shuffled(arr) {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
        return a;
      }

      function startMessage() {
        idx++; R = run.rulesAt(idx);
        const base = run.audAt(idx);
        aud = Object.assign({}, base, { doubt: R.noDoubt ? [] : [].concat(base.doubt) });
        ask = run.askAt(idx); bank = bankFor(aud, C.ownWeight, R.reels, save.own);
        timeLeft = R.seconds; pulls = R.pulls; nudges = R.nudges; phase = 'play';
        cur = Array(R.reels).fill(null); locked = Array(R.reels).fill(false); lastLoops = Array(R.reels).fill(null);
        spin = null; verdict = null; lastScore = null; chat = null; follow = null; repeated = false;
        app.innerHTML = header(aud);
        clock = KV.el('div', 'kal-excuse-clock', '<i></i>').firstChild; app.append(clock.parentNode);
        const extra = R.noRepeat && lastStory ? '<small>Pichhli kahani <b class="kal-excuse-t-bad">' + TAG_NAMES[lastStory] + '</b> thi. Dobara nahi chalegi.</small>' : '';
        const bubble = KV.el('div', 'kal-excuse-ask', '<span>' + ask + '</span><small>' + hint(aud) + '</small>' + extra);
        const machine = KV.el('div', 'kal-excuse-machine' + (R.reels > 3 ? ' kal-excuse-four' : ''));
        const reels = KV.el('div', 'kal-excuse-reels');
        rows = cur.map((_, i) => {
          const b = btn('kal-excuse-reel', '<small><span>' + (i ? i + 1 + '<s> \u00b7 ' + REELS[i] + '</s>' : aud.opener) + '</span><em></em><u><b></b><b></b><b></b></u><i>Lock</i></small><div class="kal-excuse-win"><div class="kal-excuse-strip"><p>? ? ?</p></div></div>', e => tapReel(i, e));
          // Stopping happens on press, not release, so the reel stops on what the player saw. The click that follows is swallowed.
          b.addEventListener('pointerdown', () => { rows[i].ate = !!spin && !spin.done[i]; if (rows[i].ate) stop(i); });
          b.addEventListener('mousedown', e => e.preventDefault());
          b.disabled = true; reels.append(b);
          return { el: b, tag: b.querySelector('em'), dots: b.querySelector('u'), lock: b.querySelector('i'), strip: b.querySelector('.kal-excuse-strip'), ate: false };
        });
        lever = KV.el('button', 'kal-excuse-lever kal-excuse-nudge', '<b></b><span></span><em>Pull</em>'); lever.type = 'button';
        lever.setAttribute('aria-label', 'Pull the lever');
        lever.addEventListener('mousedown', e => e.preventDefault());
        wireLever(lever);
        machine.append(reels, lever);
        const meter = KV.el('div', 'kal-excuse-meter', '<div class="timer"><i></i></div><em></em><b>--</b>');
        meterFill = meter.querySelector('i'); meterNum = meter.querySelector('b'); meterDelta = meter.querySelector('em'); meterFill.style.transform = 'scaleX(0)';
        const firstEver = run.mode === 'campaign' && run.level === 0 && !save.lvl;
        react = KV.el('p', 'kal-excuse-react', idx === 0 && !firstEver ? run.intro : 'Lever neeche kheecho (ya tap karo). Machine bahana likhegi.');
        const acts = KV.el('div', 'kal-excuse-acts' + (R.nudges ? ' kal-excuse-tight' : ''));
        pips = KV.el('div', 'kal-excuse-pips');
        sendBtn = btn('btn', 'Bhej do', send); sendBtn.disabled = true;
        acts.append(btn('kal-excuse-mini', 'Menu', () => { KV.sfx('tap'); showMenu(); }));
        nudgeBtn = null;
        if (R.nudges) { nudgeBtn = btn('kal-excuse-mini', 'Nudge', nudge); acts.append(nudgeBtn); }
        acts.append(pips, sendBtn);
        app.append(bubble, machine, meter, react, acts);
        refresh();
      }

      // Drag the knob down and let go, or just tap. Keyboard activation arrives as a click with detail 0.
      function wireLever(el) {
        const knob = el.querySelector('span');
        let startY = null, dy = 0, max = 1;
        const set = y => { knob.style.transform = y ? 'translateY(' + y + 'px)' : ''; };
        const release = fire => {
          if (startY == null) return;
          startY = null; knob.classList.remove('kal-excuse-held'); set(0);
          if (fire) pull();
        };
        el.addEventListener('pointerdown', e => {
          if (el.disabled) return;
          startY = e.clientY; dy = 0; max = Math.max(1, el.clientHeight - knob.offsetHeight - 12);
          knob.classList.add('kal-excuse-held');
          try { el.setPointerCapture(e.pointerId); } catch (err) { /* capture unavailable */ }
        });
        el.addEventListener('pointermove', e => { if (startY == null) return; dy = KV.clamp((e.clientY - startY) / scale, 0, max); set(dy); });
        el.addEventListener('pointerup', () => { const tap = dy <= C.lever.tapSlop, far = dy >= max * C.lever.travel; if (tap) yank(); release(tap || far); });
        el.addEventListener('pointercancel', () => release(false));
        el.addEventListener('click', e => { if (e.detail === 0) { yank(); pull(); } });
      }
      function yank() { lever.classList.remove('kal-excuse-pulled'); void lever.offsetWidth; lever.classList.add('kal-excuse-pulled'); }

      function refresh() {
        const busy = !!spin, lockCount = locked.filter(Boolean).length;
        lever.disabled = busy || pulls <= 0;
        lever.classList.toggle('kal-excuse-nudge', !busy && !cur[0]);
        sendBtn.disabled = busy || !cur[0];
        sendBtn.classList.toggle('kal-excuse-ready', !busy && !!verdict && (verdict.score >= C.readyAt || pulls <= 0));
        if (nudgeBtn) nudgeBtn.disabled = busy || !verdict || nudges <= 0;
        pips.innerHTML = '<small>Pulls</small>' + Array.from({ length: R.pulls }, (_, i) => '<i class="' + (i < pulls ? 'on' : '') + '"></i>').join('');
        rows.forEach((r, i) => {
          const rolling = busy && !spin.done[i];
          r.el.disabled = busy ? !rolling : !cur[i] || pulls <= 0 || (!locked[i] && lockCount >= R.maxLocks);
          r.el.classList.toggle('kal-excuse-locked', locked[i]);
          r.el.classList.toggle('kal-excuse-spinning', rolling);
          r.el.setAttribute('aria-pressed', locked[i]);
          r.lock.textContent = rolling ? 'Stop' : locked[i] ? 'Locked' : 'Lock';
        });
      }

      function paintTag(i, f, hidden) {
        const t = rows[i].tag;
        t.textContent = hidden ? '?' : f ? TAG_NAMES[f[2]] : '';
        t.className = !f || hidden ? '' : f[2] === 'W' ? 'kal-excuse-t-gold' : f[2] === aud.trust ? 'kal-excuse-t-good' : f[2] === 'S' || has(aud.doubt, f[2]) ? 'kal-excuse-t-bad' : f[2] === 'X' ? 'kal-excuse-t-odd' : '';
        // One to three dots: how believable the fragment is by itself.
        const n = !f || hidden ? 0 : 3 - tierOf(f[1], C.dots);
        rows[i].dots.className = n ? 'kal-excuse-d' + n : '';
      }
      function show(i, f, roll) {
        const r = rows[i];
        r.strip.firstChild.textContent = f[0];
        if (roll && !still) { r.strip.classList.remove('kal-excuse-roll'); void r.strip.offsetWidth; r.strip.classList.add('kal-excuse-roll'); }
        paintTag(i, f, roll && R.blind);
      }

      // A click is a keyboard activation or the tail of a tap: stop a rolling reel, otherwise toggle its lock.
      function tapReel(i, e) {
        if (rows[i].ate) { rows[i].ate = false; return; }
        if (spin) { if (e.detail === 0) stop(i); return; }
        toggleLock(i);
      }

      function toggleLock(i) {
        if (phase !== 'play' || spin || ended || !cur[i] || pulls <= 0) return;
        if (!locked[i] && locked.filter(Boolean).length >= R.maxLocks) return;
        locked[i] = !locked[i]; KV.sfx('tap'); refresh();
      }

      // Every free reel gets its own short loop of fragments and flips through it until the player stops it.
      function pull() {
        if (phase !== 'play' || spin || ended || pulls <= 0) return;
        pulls--; armed = true;
        const loops = makeLoops(bank, cur, locked, R, C, rnd);
        spin = {
          t: 0, done: locked.slice(),
          reels: loops.map((items, i) => items ? { items, step: R.step * C.spin.pace[i], t: R.step * C.spin.pace[i] * C.spin.stagger * i, at: -1 } : null)
        };
        loops.forEach((l, i) => { if (l) lastLoops[i] = l; });
        KV.sfx('tap');
        rows.forEach(r => r.el.classList.remove('kal-excuse-landed', 'kal-excuse-weak'));
        meterDelta.textContent = '';
        react.innerHTML = taughtStop || save.lvl ? 'Reel pe tap karke roko. ' + hint(aud) : '<b>Reel pe tap karo</b> jab achha hissa dikhe. Paanch hisse baar baar ghoomte hain. ' + hint(aud);
        react.className = 'kal-excuse-react';
        taughtStop = true;
        refresh();
        stepSpin(0);
      }

      function stepSpin(dt) {
        spin.t += dt;
        spin.reels.forEach((r, i) => {
          if (!r || spin.done[i]) return;
          r.t += dt;
          const k = Math.floor(r.t / r.step) % r.items.length;
          if (k !== r.at) { r.at = k; show(i, r.items[k], true); if (dt) KV.sfx('tick'); }
        });
        if (spin.t >= C.spin.auto) settle();
      }

      function land(i, hand) {
        const r = rows[i], f = spin.reels[i].items[spin.reels[i].at];
        spin.done[i] = true; cur[i] = f;
        r.strip.classList.remove('kal-excuse-roll'); paintTag(i, f, false);
        r.el.classList.remove('kal-excuse-spinning'); void r.el.offsetWidth; r.el.classList.add('kal-excuse-landed');
        if (f[2] === 'W') { grant('sona'); KV.sfx('coin'); }
        else if (hand) { byHand++; KV.sfx(f[2] === aud.trust ? 'good' : f[2] === 'S' || has(aud.doubt, f[2]) ? 'bad' : 'tap'); }
      }

      function stop(i) {
        if (phase !== 'play' || ended || !spin || spin.done[i]) return;
        land(i, true);
        if (spin.done.every(Boolean)) settle(); else refresh();
      }

      // Anything still rolling (auto-stop, or the clock ran out) lands on whatever it is showing.
      function settle() {
        for (let i = 0; i < cur.length; i++) if (!spin.done[i]) land(i, false);
        spin = null;
        showVerdict();
      }

      // Once per message with the upgrade: the weakest free reel steps on to the next bit of its last loop.
      function nudge() {
        if (phase !== 'play' || spin || ended || !verdict || nudges <= 0) return;
        let i = verdict.weakest;
        if (locked[i]) i = locked.indexOf(false);
        const loop = lastLoops[i]; if (i < 0 || !loop) return;
        nudges--;
        cur[i] = loop[(loop.indexOf(cur[i]) + 1) % loop.length];
        show(i, cur[i], false);
        rows[i].el.classList.remove('kal-excuse-landed'); void rows[i].el.offsetWidth; rows[i].el.classList.add('kal-excuse-landed');
        showVerdict();
      }

      function showVerdict() {
        verdict = judge(cur, aud, S);
        repeated = R.noRepeat && !!verdict.story && verdict.story === lastStory;
        if (repeated) verdict.score = KV.clamp(verdict.score + S.repeat, 0, 100);
        const tier = tierOf(verdict.score, C.replyTiers), delta = lastScore == null ? 0 : verdict.score - lastScore;
        meterFill.style.transform = 'scaleX(' + verdict.score / 100 + ')'; meterFill.className = 'kal-excuse-m' + tier; meterNum.textContent = verdict.score;
        meterDelta.textContent = delta ? (delta > 0 ? '+' : '') + delta : ''; meterDelta.className = delta > 0 ? 'kal-excuse-t-good' : 'kal-excuse-t-bad';
        const big = verdict.combo === 'three' || verdict.combo === 'absurd';
        if (lastScore != null) KV.sfx(delta > 0 ? (big ? 'coin' : 'good') : 'bad');
        else if (big) KV.sfx('coin');
        lastScore = verdict.score;
        const story = COMBO_LABEL[verdict.combo] + '. ', weak = '\u201c' + quote(cur[verdict.weakest], verdict.weakest) + '\u201d';
        let msg;
        if (verdict.combo === 'absurd') msg = story + 'Itna ajeeb hai ki ' + aud.name + ' ko sach hi lagega.';
        else if (repeated) msg = 'Wahi ' + TAG_NAMES[verdict.story] + ' wali kahani dobara: ' + S.repeat + '. Kuch aur jodo.';
        else if (cur.some(f => f[2] === 'S')) msg = 'Reel pe sach aa gaya hai (' + S.truth + '). Use hatao, baaki lock karo.';
        else if (verdict.score >= C.readyAt) msg = story + aud.name + ' ko hazam ho jayega. Bhej do.';
        else if (pulls <= 0) msg = story + (nudges > 0 ? 'Pulls khatam. Nudge bacha hai.' : 'Pulls khatam. Yahi bhejna padega.');
        else msg = story + weak + ' hazam nahi ho raha. Baaki lock karke phir kheecho.';
        if (!taught && !save.lvl && pulls > 0 && verdict.score < C.readyAt) { taught = true; msg = 'Achhe hisse tap karke lock karo, phir lever kheecho. ' + weak + ' kamzor hai.'; }
        react.textContent = msg;
        react.className = 'kal-excuse-react ' + (tier <= 1 ? 'kal-excuse-good' : tier === 2 ? '' : 'kal-excuse-bad');
        rows.forEach((r, i) => r.el.classList.toggle('kal-excuse-weak', verdict.combo !== 'absurd' && i === verdict.weakest && verdict.score < C.readyAt));
        refresh();
      }

      // `late` is the clock sending for you: no confidence bonus for pulls you never got to.
      function send(late) {
        if (ended || phase !== 'play') return;
        if (spin) settle();
        if (!cur[0]) return;
        const bonus = late === true ? 0 : pulls * S.unusedPull, score = Math.min(100, verdict.score + bonus);
        const used = R.pulls - pulls;
        if (verdict.combo === 'absurd') grant('kabootar');
        if (used === 1 && score >= 85) grant('onepull');
        if (cur.some(f => f[2] === 'S')) grant('sach');
        lastStory = verdict.story;
        KV.sfx('tap');
        const pend = { score, bonus: score - verdict.score, used, text: fullText(aud, cur) };
        if (R.follow) askFollow(pend); else openChat(pend, 0);
      }

      // The call back: repeat one part of what you just sent, from memory.
      function askFollow(pend) {
        phase = 'follow';
        const reel = Math.floor(rnd() * cur.length), right = cur[reel];
        const pool = (lastLoops[reel] || []).concat(bank[reel]).filter(f => f !== right && f[2] !== 'S');
        const opts = [right];
        for (let g = 0; opts.length < 3 && g < 300; g++) { const f = g < 12 ? pool[Math.floor(rnd() * Math.min(pool.length, 5))] : pool[Math.floor(rnd() * pool.length)]; if (f && !opts.some(o => o[0] === f[0])) opts.push(f); }
        const panel = KV.el('div', 'kal-excuse-chat kal-excuse-call', header(aud) + '<p class="kal-excuse-ring">' + aud.name + ' ka phone aa gaya</p><div class="kal-excuse-ask"><span>' + FOLLOW_Q[reel] + '</span><small>Wahi bolo jo abhi bheja tha.</small></div><div class="kal-excuse-clock"><i></i></div>');
        const list = KV.el('div', 'kal-excuse-opts');
        const order = shuffled(opts);
        order.forEach((f, k) => list.append(btn('btn alt kal-excuse-opt', '<small>' + (k + 1) + '</small>' + quote(f, reel), () => answer(f === right))));
        panel.append(list);
        app.append(panel);
        follow = { t: C.follow.seconds, pend, bar: panel.querySelector('.kal-excuse-clock i'), order, right };
        list.firstChild.focus({ preventScroll: true });
      }
      function answer(ok) {
        if (phase !== 'follow' || ended) return;
        const f = follow; follow = null;
        f.pend.score = KV.clamp(f.pend.score + (ok ? S.followOk : S.followBad), 0, 100);
        if (ok) { save.follow++; if (save.follow >= 5) grant('yaad'); }
        KV.sfx(ok ? 'good' : 'bad');
        app.querySelector('.kal-excuse-call').remove();
        openChat(f.pend, ok ? 1 : -1);
      }

      function openChat(pend, followed) {
        const score = pend.score, tier = tierOf(score, C.replyTiers);
        const lines = verdict.combo === 'absurd' && followed >= 0 ? [aud.absurd]
          : tier >= 2 ? [followed < 0 ? 'Abhi to kuch aur bola tha. Kahani badal gayi?' : pick(aud.jab).replace('{q}', quote(cur[verdict.weakest], verdict.weakest)), pick(aud.replies[tier])]
            : [pick(aud.replies[tier])];
        if (tier <= 1) { streak++; believed++; if (streak >= 5) grant('streak'); } else streak = 0;
        const pass = run.mode !== 'endless' || score >= endlessPass(C, idx);
        if (!pass) strikes++;
        results.push({ aud, text: pend.text, score, tier, bonus: pend.bonus, used: pend.used, reply: lines[lines.length - 1] });
        phase = 'chat';
        const panel = KV.el('div', 'kal-excuse-chat', header(aud));
        const thread = KV.el('div', 'kal-excuse-thread');
        thread.append(KV.el('div', 'kal-excuse-ask', '<span>' + ask + '</span>'), KV.el('div', 'kal-excuse-out', '<span>' + pend.text + '</span><small>Seen</small>'));
        const typing = KV.el('div', 'kal-excuse-typing', '<i></i><i></i><i></i>');
        thread.append(typing);
        const last = isLast();
        const nextBtn = btn('btn', last ? 'Result dekho' : 'Agla message', advance);
        nextBtn.hidden = true;
        panel.append(thread, nextBtn);
        app.append(panel);
        const bits = [];
        if (pend.bonus) bits.push('confidence +' + pend.bonus);
        if (followed) bits.push(followed > 0 ? 'yaad tha +' + S.followOk : 'kahani badli ' + S.followBad);
        if (streak > 1) bits.push('streak ' + streak);
        if (run.mode === 'endless') bits.push(pass ? 'bach gaye' : 'galti ' + strikes + ' / ' + C.endless.strikes);
        chat = { t: 0, lines, shown: 0, doneAt: null, thread, typing, nextBtn, score, tier, bits };
      }
      const isLast = () => run.mode === 'endless' ? strikes >= C.endless.strikes : idx >= run.count - 1;

      function stepChat(dt) {
        chat.t += dt;
        const due = C.chat.typing + chat.shown * C.chat.second;
        if (chat.shown < chat.lines.length && chat.t >= due) {
          const b = KV.el('div', 'kal-excuse-ask kal-excuse-reply kal-excuse-r' + chat.tier, '<span>' + chat.lines[chat.shown] + '</span>');
          chat.thread.insertBefore(b, chat.typing); chat.shown++;
          KV.sfx(chat.tier <= 1 ? 'good' : 'bad');
          if (chat.shown >= chat.lines.length) {
            chat.typing.remove(); chat.doneAt = chat.t;
            chat.thread.append(KV.el('p', 'kal-excuse-stamp kal-excuse-r' + chat.tier, '<b>' + chat.score + '</b><span>' + VERDICT[chat.tier] + (chat.bits.length ? '<small>' + chat.bits.join(' \u00b7 ') + '</small>' : '') + '</span>'));
            chat.nextBtn.hidden = false;
            if (!still && chat.tier >= 3) { app.classList.remove('kal-excuse-shake'); void app.offsetWidth; app.classList.add('kal-excuse-shake'); }
            if (chat.tier === 0) KV.sfx('coin');
          }
        }
        if (chat.doneAt != null && chat.t >= chat.doneAt + C.chat.hold) advance();
      }

      // Tap during typing skips straight to the reply; after it, moves on.
      function advance() {
        if (ended || phase !== 'chat') return;
        if (chat.doneAt == null) { chat.t = C.chat.typing + chat.lines.length * C.chat.second; return; }
        if (isLast()) finish(); else startMessage();
      }

      function finish() {
        ended = true;
        const E = C.econ, avg = Math.round(results.reduce((s, r) => s + r.score, 0) / results.length);
        const best = results.reduce((a, r) => r.score > a.score ? r : a);
        const out = { note: 'Sabse achha bahana (' + best.aud.name + ' ko): \u201c' + best.text + '\u201d ' + best.aud.name + ': \u201c' + best.reply + '\u201d', shareNote: best.text };
        const stats = [];
        let earned = believed * E.streak, near = '';
        const starsFor = t => t.filter(x => avg >= x).length;
        const nearMiss = (t, st) => st < 3 ? (t[st] - avg) + ' short of ' + (st + 1) + (st ? ' stars' : ' star') + ' (needs ' + t[st] + ')' : 'Teeno sitare. Isse upar sirf sach bolna hai.';
        if (run.mode === 'campaign') {
          const i = run.level, st = starsFor(run.stars), gain = Math.max(0, st - save.stars[i]);
          earned += Math.round(avg * E.perPoint * (st ? 1 : E.failShare)) + gain * E.perStar;
          if (st) { save.lvl = Math.max(save.lvl, i + 1); grant('first'); if (LEVELS[i][0] === 'parents' && st === 3) grant('kasam'); if (save.lvl >= N) grant('hafta'); }
          save.stars[i] = Math.max(save.stars[i], st); save.best[i] = Math.max(save.best[i], avg);
          save.cr += earned;
          near = nearMiss(run.stars, st);
          Object.assign(out, { score: avg, display: avg + ' / 100', stars: st, sub: 'Din ' + (i + 1) + ' of ' + N + ' \u00b7 ' + best.aud.name, title: TITLES[3 - st][0], blurb: TITLES[3 - st][1] });
          results.forEach((r, k) => stats.push(['Message ' + (k + 1), r.score + ' \u00b7 ' + VERDICT[r.tier]]));
          stats.push(['Sitare', run.stars.join(' / ')]);
          if (!st) { out.nextLabel = 'Retry Din ' + (i + 1); pending = { mode: 'campaign', level: i, direct: true }; }
          else if (i + 1 < N) { out.nextLabel = 'Next: ' + levelName(i + 1); pending = { mode: 'campaign', level: i + 1, direct: !canAfford(), shop: true }; }
          else { out.nextLabel = 'Marathon khelo'; pending = { mode: 'endless', direct: true }; }
        } else if (run.mode === 'daily') {
          const st = starsFor(run.stars), first = save.daily.day !== run.day;
          earned += Math.round(avg * E.perPoint * 0.5) + (first ? E.dailyFirst : 0);
          save.daily = { day: run.day, best: first ? avg : Math.max(save.daily.best, avg) };
          save.cr += earned;
          near = nearMiss(run.stars, st);
          Object.assign(out, { score: avg, display: avg + ' / 100', stars: st, sub: 'Aaj ka bahana \u00b7 ' + new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }), title: TITLES[3 - st][0], blurb: TITLES[3 - st][1], nextLabel: 'Aaj ka bahana dobara' });
          results.forEach(r => stats.push([r.aud.name, r.score + ' \u00b7 ' + VERDICT[r.tier]]));
          stats.push(['Aaj ka best', String(save.daily.best)]);
          pending = { mode: 'daily', direct: true };
        } else {
          const total = results.reduce((s, r) => s + r.score, 0), n = results.length - strikes, tier = tierOf(n, C.endless.titleAt);
          earned += Math.round(total * E.endlessPer);
          const prev = save.endless;
          save.endless = Math.max(prev, total); save.cr += earned;
          if (n >= 10) grant('marathon');
          near = total > prev ? 'Naya Marathon best.' : (prev - total + 1) + ' aur chahiye the apna best todne ko.';
          Object.assign(out, { score: total, display: String(total), sub: 'Marathon \u00b7 ' + n + (n === 1 ? ' bahana chala' : ' bahane chale'), title: RUN_TITLES[tier][0], blurb: RUN_TITLES[tier][1], nextLabel: 'Marathon dobara' });
          stats.push(['Messages', results.length + ' (' + n + ' bache)'], ['Average', String(avg)], ['Marathon best', String(save.endless)]);
          pending = { mode: 'endless', direct: true };
        }
        const nu = nextUnlock(save, C);
        stats.push(['Credibility', '+' + earned + ' (total ' + save.cr + ')']);
        if (nu) stats.push(['Dukaan', save.cr >= nu.cost ? nu.name + ' kharid sakte ho' : nu.name + ': ' + (nu.cost - save.cr) + ' aur']);
        if (newAch.length) stats.push(['Tamga mila', newAch.join(', ')]);
        stats.push(['Reels roke', byHand + ' haath se']);
        out.blurb += ' ' + near;
        out.stats = stats;
        store(save);
        api.end(out);
      }

      // Out of time: whatever is on the reels goes out; an untouched machine fills itself in.
      function timeUp() {
        if (spin) settle();
        if (!cur[0]) {
          cur = bank.map(b => pick(b));
          cur.forEach((f, i) => show(i, f, false));
          showVerdict();
        }
        send(true);
      }

      const onKey = e => {
        if (ended || e.repeat || e.ctrlKey || e.metaKey || e.altKey || phase === 'menu') return;
        const k = e.key, n = parseInt(k, 10);
        if (phase === 'follow') { if (n >= 1 && n <= follow.order.length) answer(follow.order[n - 1] === follow.right); return; }
        if (e.target && e.target.tagName === 'BUTTON' && !e.target.disabled && (k === ' ' || k === 'Enter')) return;
        if (phase === 'chat') { if (k === 'Enter' || k === ' ') { e.preventDefault(); advance(); } return; }
        if (n >= 1 && n <= cur.length) { if (spin) stop(n - 1); else toggleLock(n - 1); return; }
        if (k === ' ') { e.preventDefault(); if (spin) stop(spin.done.indexOf(false)); else if (!lever.disabled) { yank(); pull(); } }
        else if (k === 'Enter') { if (!spin && cur[0]) send(); }
        else if (k === 'n' || k === 'N') nudge();
      };
      addEventListener('keydown', onKey);

      const loop = KV.loop(dt => {
        if (ended) return;
        if (phase === 'menu') { api.hud([['Credibility', save.cr], ['Sitare', starTotal(save) + ' / ' + N * 3], ['Din', Math.min(save.lvl + 1, N) + ' / ' + N]]); return; }
        if (phase === 'chat') stepChat(dt);
        else if (phase === 'follow') {
          follow.t -= dt; follow.bar.style.transform = 'scaleX(' + Math.max(0, follow.t / C.follow.seconds) + ')';
          if (follow.t <= 0) answer(false);
        } else {
          if (armed) timeLeft -= dt;
          if (spin) stepSpin(dt);
          if (timeLeft <= 0) timeUp();
          else { clock.style.transform = 'scaleX(' + timeLeft / R.seconds + ')'; clock.classList.toggle('kal-excuse-low', timeLeft <= C.timeWarn); }
        }
        if (ended || phase === 'menu') return;
        const shown = phase === 'chat' ? results[results.length - 1].score : verdict ? verdict.score : '--';
        const mid = run.mode === 'endless' ? ['Galti', strikes + ' / ' + C.endless.strikes, strikes >= C.endless.strikes - 1] : ['Score', shown];
        api.hud([[run.mode === 'campaign' ? 'Din ' + (run.level + 1) : run.label, (idx + 1) + (run.count < 99 ? ' / ' + run.count : '')], mid, ['Call back', Math.max(0, Math.ceil(timeLeft)) + 's', phase === 'play' && timeLeft <= C.timeWarn]]);
      });

      // First visit drops straight into Din 1. Next / Retry from the result screen start their day directly; otherwise the menu.
      const p = pending; pending = null;
      if (!save.plays && !save.lvl) begin('campaign', 0);
      else if (p && p.direct && (p.mode !== 'campaign' || p.level <= Math.min(save.lvl, N - 1))) begin(p.mode, p.level);
      else if (p && p.shop && p.level <= Math.min(save.lvl, N - 1)) showShop(p.level);
      else showMenu();

      return { destroy() { ended = true; loop.stop(); removeEventListener('keydown', onKey); removeEventListener('resize', fit); if (ro) ro.disconnect(); root.remove(); } };
    }
  };
})();
