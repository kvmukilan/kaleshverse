(function () {
  const KV = window.KV;
  // Fragment: [text, plausibility 1-10, tag]. Tags: T travel, H health, G gadgets/bijli, F family/ghar, O office/paperwork, X absurd,
  // S a truth slip. One list per sentence slot: who did it, what they did, and what happened on top.
  // Slot 1 ends in "ne" so every slot 2 verb agrees with its own object and any pair stays grammatical.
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
  // Excuse packs: strong fragments of one kind, bought with credibility. Owning one makes that colour fall more often and hit harder.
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
  // ---------- the falling things ----------
  // Each excuse kind has its own colour AND token shape, so the game reads without the labels.
  const KINDS = {
    T: { col: '#4fb0ff', shape: 0, items: [['tyre', 'Flat tyre'], ['umbrella', 'Geela chhata'], ['suitcase', 'Station pe rishtedaar']] },
    H: { col: '#4ad27a', shape: 1, items: [['slip', 'Doctor ki parchi'], ['pills', 'Dawai'], ['thermo', 'Bukhaar']] },
    G: { col: '#f5b700', shape: 2, items: [['battery', 'Phone 2%'], ['candle', 'Bijli gul'], ['router', 'WiFi band']] },
    F: { col: '#ff8a3d', shape: 3, items: [['cup', 'Mehmaan ki chai'], ['key', 'Chaabi andar'], ['sabzi', 'Sabzi ka thaila']] },
    O: { col: '#c39bff', shape: 4, items: [['file', 'File atki'], ['stamp', 'Galat stamp'], ['receipt', 'Receipt']] },
    X: { col: '#f3ead2', shape: 5, items: [['pigeon', 'Confident kabootar']] }
  };
  const ORDER = ['T', 'H', 'G', 'F', 'O'];
  const SACH = [['ticket', 'Movie ticket'], ['bat', 'Cricket bat'], ['pillow', 'Takiya']];
  const INK = '#06222a', CREAM = '#fff1cf', HALDI = '#f5b700', RANI = '#e8327c', LEAF = '#35b37a', RED = '#e5484d';
  // How each person looks, what they throw, and the room behind them.
  const LOOKS = {
    teacher: { shirt: '#c2185b', hair: 'bun', glasses: 1, shot: 'chalk', wall: '#31594a', frame: '#1f3d33' },
    parents: { shirt: '#e0a800', hair: 'bun', bindi: 1, shot: 'chappal', wall: '#7a4a5e', frame: '#9fd3e6' },
    trainer: { shirt: '#1b1b1b', hair: 'short', band: 1, shot: 'dumbbell', wall: '#3c4a63', frame: '#55657f' },
    wedding: { shirt: '#b3261e', hair: 'pagdi', shot: 'chappal', wall: '#7a2f52', frame: '#f5b700' },
    landlord: { shirt: '#f4efe1', hair: 'bald', mous: 1, shot: 'chappal', wall: '#4d5d52', frame: '#8fb7c9' },
    police: { shirt: '#c8b68a', hair: 'cap', mous: 1, shot: 'file', wall: '#51616b', frame: '#2c3a42' },
    boss: { shirt: '#2f4b7c', hair: 'short', glasses: 1, tie: 1, shot: 'file', wall: '#3f4f66', frame: '#e9eef2' },
    bankrm: { shirt: '#f4efe1', hair: 'short', tie: 1, shot: 'file', wall: '#5b4a6e', frame: '#d9c7a0' },
    inlaws: { shirt: '#e8e2d0', hair: 'grey', mous: 1, shot: 'chappal', wall: '#6e4f3c', frame: '#c98a5a' },
    hr: { shirt: '#455a64', hair: 'bun', glasses: 1, lanyard: 1, shot: 'file', wall: '#3d4d57', frame: '#e9eef2' }
  };
  const UNLOCKS = [
    ['wide', 'Bada jhola', 'Jhola chauda: pakadna aasaan'],
    ['magnet', 'Chumbak', 'Jhole ke rang wale tukde khinche aate hain'],
    ['slow', 'Slow-motion chai', 'Chai ka glass pakdo: sab dheema'],
    ['heart', 'Moti chamdi', 'Ek izzat zyada'],
    ['med', 'Medical pack', 'Health tukde zyada, zor se lagte hain'],
    ['sarkari', 'Sarkari pack', 'Office tukde zyada, zor se lagte hain'],
    ['monsoon', 'Monsoon pack', 'Travel tukde zyada, zor se lagte hain'],
    ['bijli', 'Bijli-WiFi pack', 'Tech tukde zyada, zor se lagte hain']
  ];
  const ACHS = [
    ['first', 'Pehla Jhooth', 'Din 1 paar karo'],
    ['kasam', 'Mummy Kasam', 'Mummy se teen sitare lo'],
    ['kabootar', 'Kabootar Certified', 'Teen kabootar ek saath pakdo'],
    ['bedaag', 'Bedaag Jhola', 'Ek bhi izzat khoye bina din paar karo'],
    ['sach', 'Satyawadi, Galti Se', 'Sach wali cheez pakad lo'],
    ['dodge', 'Chappal Proof', 'Ek din mein 8 phenki hui cheezein dodge karo'],
    ['sona', 'Akhbaar Mein Chhap Gaye', 'Sone ka akhbaar pakdo'],
    ['streak', 'Lagataar Paanch', 'Paanch pakke set lagataar maaro'],
    ['hafta', 'Das Din, Das Bahane', 'Poora campaign paar karo'],
    ['marathon', 'Lambi Race Ka Ghoda', 'Marathon mein 5 logon ko manao']
  ];
  // Campaign days: who, where, and the one new thing. Numbers live in config.levels.
  const LEVELS = [
    ['teacher', 'Lajpat Nagar, Delhi', 'Jhola khiskao. Ek rang ke teen pakdo.'],
    ['parents', 'PG room, Hinjewadi, Pune', 'Laal kaante wala sach mat pakdo. Chappal se bacho.'],
    ['trainer', 'Gym, Indiranagar, Bengaluru', 'Leg day tempo: sab kuch tez girta hai.'],
    ['wedding', 'Baraat, Sindhi Camp, Jaipur', 'Naagin dance: tukde lehra ke girte hain.'],
    ['landlord', '1BHK, Andheri East, Mumbai', 'Monsoon ki hawa tukde udaati hai.'],
    ['police', 'Silk Board junction, Bengaluru', 'Chipku challan: sach peechha karta hai.'],
    ['boss', 'Cyber City, Gurugram', 'Appraisal pressure: jhola sikudta jaata hai.'],
    ['bankrm', 'Connaught Place, Delhi', 'Network fog: beech mein rang gayab.'],
    ['inlaws', 'Civil Lines, Kanpur', 'Party ka hangover: control ulta ho jaata hai.'],
    ['hr', 'Appraisal room, BKC, Mumbai', 'Sab kuch ek saath.']
  ];
  const TWISTS = { fast: 'tez baarish', zig: 'naagin tukde', wind: 'hawa', homing: 'chipku sach', shrink: 'sikudta jhola', fog: 'network fog', mirror: 'ulta control' };
  // Result titles by stars, best first.
  const TITLES = [
    ['Bahana Samrat', 'Sab ne maan liya. Resume pe \u201cstakeholder management\u201d likh sakte ho.'],
    ['Chal Jayega Champion', 'Kaam chal gaya. Thoda shaq hai, par saboot kisi ke paas nahi.'],
    ['Shaq Ke Ghere Mein', 'Bas nikal gaye. \u201cHmm\u201d kabhi achhi khabar nahi hoti.'],
    ['Pakde Gaye Ustad', 'Screenshot le liya gaya hai. Ek baar aur try karo, is baar ek hi rang pakdo.']
  ];
  const RUN_TITLES = [
    ['Akhand Bahanebaaz', 'Itne log, itne bahane, aur jhola tak nahi kaanpa.'],
    ['Lambi Race Ka Ghoda', 'Bahane khatam nahi hue, bas izzat khatam ho gayi.'],
    ['Teen Bahane Ka Mehmaan', 'Shuruaat achhi thi. Phir sab ne aapas mein baat kar li.'],
    ['Pehle Mod Pe Pakde Gaye', 'Marathon tha, aap sprint mein hi phans gaye.']
  ];
  const VERDICT = ['Maan gaye', 'Chal gaya', 'Shaq hai', 'Pakde gaye'];
  const N = LEVELS.length, KEY = 'g:excuse:save', VERSION = 2, W = 360, H = 600, TOP = 112;

  const has = (d, t) => Array.isArray(d) ? d.includes(t) : d === t;
  const trustOf = (f, aud, S) => f[2] === 'S' ? S.truth : f[2] === 'W' || f[2] === aud.trust ? S.trust : has(aud.doubt, f[2]) ? S.doubt : 0;
  const tierOf = (score, tiers) => { const i = tiers.findIndex(t => score >= t); return i < 0 ? tiers.length : i; };
  const byId = id => AUDIENCES.find(a => a.id === id);

  // How believable three fragments are to one person: plausibility + one story + what this person trusts or doubts.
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
      if (top === n) { combo = 'three'; bonus = S.combo3; } else if (top === 2) { combo = 'two'; bonus = S.combo2; } else story = null;
    }
    return { score: Math.round(KV.clamp(base + trust + bonus, 0, 100)), combo, story, weakest: parts.indexOf(Math.min(...parts)) };
  }

  // Shared fragments plus the recipient's own and any owned packs, the latter repeated so they turn up more often.
  function bankFor(aud, ownWeight, own) {
    const out = [];
    for (let i = 0; i < 3; i++) {
      let b = COMMON[i].filter(f => !(aud.skip && aud.skip.test(f[0])));
      for (let n = 0; n < ownWeight; n++) {
        if (aud.bank[i]) b = b.concat(aud.bank[i]);
        Object.keys(PACKS).forEach(id => { if (own && own[id]) b = b.concat(PACKS[id].frags[i]); });
      }
      out.push(b);
    }
    return out;
  }
  // The colours that rain for this person: what they trust, what they doubt, then fillers.
  function kindsFor(aud, n) {
    const out = [aud.trust];
    if (n >= 3) [].concat(aud.doubt).forEach(t => { if (!out.includes(t)) out.push(t); });
    ORDER.forEach(t => { if (out.length < n && !out.includes(t)) out.push(t); });
    return out.slice(0, Math.max(2, n));
  }
  // What three caught tags amount to. 'W' (the golden newspaper) joins whatever the rest of the bag holds.
  function comboOf(raw, trust) {
    const counts = {};
    raw.forEach(t => { if (t !== 'W') counts[t] = (counts[t] || 0) + 1; });
    let major = trust, top = 0;
    raw.forEach(t => { if (t !== 'W' && counts[t] > top) { top = counts[t]; major = t; } });
    const tags = raw.map(t => t === 'W' ? major : t), n = tags.filter(t => t === major).length;
    return { tags, major, combo: n === 3 ? (major === 'X' ? 'absurd' : 'three') : n === 2 ? 'two' : 'none' };
  }

  // Rules for one bout: the day's config plus what the player owns.
  function rulesFrom(C, L, own) {
    return {
      kinds: L.kinds || 3, patience: L.patience, seconds: L.seconds, gap: L.gap, fall: L.fall, sach: L.sach || 0,
      throwGap: L.throwGap || 0, zig: L.zig || 0, wind: L.wind || 0, homing: !!L.homing, shrink: !!L.shrink, fog: !!L.fog, mirror: !!L.mirror,
      stars: L.stars, bag: own.wide ? C.player.bagWide : C.player.bag, absurd: L.absurd || 0
    };
  }
  function applyTwist(C, L, t) {
    const T = C.twist;
    if (t === 'fast') { L.fall *= T.fast; L.gap /= T.fast; } else if (t === 'zig') L.zig = 1; else if (t === 'wind') L.wind = T.wind; else L[t] = true;
  }
  function endlessRules(C, n, own, rnd) {
    const E = C.endless, names = Object.keys(TWISTS);
    const L = {
      kinds: Math.min(5, E.kinds + Math.floor(n / 2)), patience: E.patience + n * E.patienceUp, seconds: E.seconds,
      gap: Math.max(E.gapMin, E.gap * Math.pow(E.gapMul, n)), fall: Math.min(E.fallMax, E.fall + n * E.fallUp),
      sach: Math.min(E.sachMax, E.sach + n * E.sachUp), throwGap: Math.max(E.throwMin, E.throwGap - n * E.throwDown), absurd: C.item.absurd
    };
    const count = n >= E.twoFrom ? 2 : n >= E.twistFrom ? 1 : 0, tw = [];
    while (tw.length < count) { const t = names[Math.floor(rnd() * names.length)]; if (!tw.includes(t)) tw.push(t); }
    tw.forEach(t => applyTwist(C, L, t));
    return rulesFrom(C, L, own);
  }

  function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const dayKey = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const daySeed = key => { let h = 2166136261; for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 16777619); return h >>> 0; };
  // Today's challenge: same three people and two twists for everyone.
  function dailySpec(C, key) {
    const rnd = mulberry(daySeed(key)), auds = AUDIENCES.slice(), names = Object.keys(TWISTS), tw = [];
    for (let i = auds.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [auds[i], auds[j]] = [auds[j], auds[i]]; }
    while (tw.length < 2) { const t = names[Math.floor(rnd() * names.length)]; if (!tw.includes(t)) tw.push(t); }
    const L = Object.assign({}, C.daily);
    tw.forEach(t => applyTwist(C, L, t));
    return { auds: auds.slice(0, C.daily.people), twists: tw, L, seed: daySeed(key + ':rain') };
  }

  // ---------- saved progress: tolerates missing storage and garbage values ----------
  // Saves from the old slot-machine version (no `v`) keep their credibility but start the campaign again.
  function loadSave() {
    let v = null;
    try { v = KV.store.get(KEY, null); } catch (e) { /* storage unavailable */ }
    const o = v && typeof v === 'object' && !Array.isArray(v) ? v : {}, cur = o.v === VERSION;
    const int = (x, lo, hi) => { const n = Math.floor(Number(x)); return isFinite(n) ? KV.clamp(n, lo, hi) : lo; };
    const list = (a, hi) => LEVELS.map((_, i) => int(cur && Array.isArray(a) ? a[i] : 0, 0, hi));
    const flags = (m, ids) => { const out = {}; if (m && typeof m === 'object') ids.forEach(id => { if (m[id] === true) out[id] = true; }); return out; };
    const d = cur && o.daily && typeof o.daily === 'object' ? o.daily : {};
    return {
      v: VERSION, lvl: cur ? int(o.lvl, 0, N) : 0, stars: list(o.stars, 3), best: list(o.best, 100), cr: int(o.cr, 0, 99999), plays: int(o.plays, 0, 1e6),
      own: flags(o.own, UNLOCKS.map(u => u[0])), ach: cur ? flags(o.ach, ACHS.map(a => a[0])) : {},
      endless: cur ? int(o.endless, 0, 1e6) : 0, daily: { day: typeof d.day === 'string' ? d.day.slice(0, 10) : '', best: int(d.best, 0, 100) }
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
  // Read-only view of the round in progress, for automated play tests.
  let peek = null;

  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const quote = (frag, reel) => cap(reel === 0 ? frag[0].replace(/ ne$/, '') : reel === 2 ? frag[0].replace(/^aur /, '') : frag[0]);
  // Mid-sentence the first part loses its capital, unless it starts with a name or an abbreviation.
  const PROPER = /^(?:[A-Z]{2}|WiFi|PaisaPe|Andheri|Mumbai|Udan|Natakflix|Rasta|Khud Collector)/;
  const lead = s => PROPER.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1);
  const fullText = (aud, cur) => aud.opener + ' ' + lead(cur[0][0]) + ' ' + cur[1][0] + ', ' + cur[2][0] + '.';

  // ---------- drawing ----------
  const TAU = Math.PI * 2;
  function poly(c, n, r, rot) { c.beginPath(); for (let i = 0; i < n; i++) { const a = rot + i * TAU / n; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); }
  // Token outline for a kind, centred on 0,0.
  function tokenPath(c, shape, r) {
    if (shape === 0) { c.beginPath(); c.arc(0, 0, r, 0, TAU); }
    else if (shape === 1) { c.beginPath(); c.roundRect(-r * 0.9, -r * 0.9, r * 1.8, r * 1.8, r * 0.3); }
    else if (shape === 2) poly(c, 6, r * 1.05, 0);
    else if (shape === 3) poly(c, 5, r * 1.08, -Math.PI / 2);
    else if (shape === 4) poly(c, 4, r * 1.15, 0);
    else poly(c, 8, r * 1.02, Math.PI / 8);
  }
  function spikes(c, r, n) { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, q = i % 2 ? r * 0.74 : r * 1.12; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } c.closePath(); }
  // Small ink pictures, drawn inside a circle of radius ~10 around 0,0.
  function icon(c, id) {
    c.lineWidth = 2; c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = INK; c.fillStyle = INK;
    const line = (...p) => { c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.stroke(); };
    const box = (x, y, w, h, r, fill) => { c.beginPath(); c.roundRect(x, y, w, h, r || 0); if (fill) { c.fillStyle = fill; c.fill(); } c.stroke(); };
    switch (id) {
      case 'tyre': c.lineWidth = 4; c.beginPath(); c.arc(0, -1, 6, Math.PI * 0.75, Math.PI * 2.25); c.stroke(); c.lineWidth = 3; line(-6, 7, 6, 7); break;
      case 'umbrella': c.beginPath(); c.arc(0, 0, 8, Math.PI, 0); c.closePath(); c.fill(); line(0, 0, 0, 7, -3, 8); break;
      case 'suitcase': box(-8, -4, 16, 11, 2, CREAM); line(-3, -4, -3, -8, 3, -8, 3, -4); line(-8, 1, 8, 1); break;
      case 'slip': box(-6, -8, 12, 16, 1, '#fff'); c.strokeStyle = RED; c.lineWidth = 2.5; line(0, -4, 0, 4); line(-4, 0, 4, 0); break;
      case 'pills': c.save(); c.rotate(-0.6); box(-8, -4, 16, 8, 4, '#fff'); c.fillStyle = RED; c.beginPath(); c.roundRect(-8, -4, 8, 8, [4, 0, 0, 4]); c.fill(); c.restore(); break;
      case 'thermo': c.lineWidth = 4; line(-5, -6, 3, 3); c.fillStyle = RED; c.beginPath(); c.arc(5, 5, 4, 0, TAU); c.fill(); c.stroke(); break;
      case 'battery': box(-8, -5, 15, 10, 2, '#fff'); c.fillRect(7, -2, 2.5, 4); c.fillStyle = RED; c.fillRect(-6, -3, 3, 6); break;
      case 'candle': box(-3, -2, 6, 10, 1, '#fff'); c.fillStyle = '#ff7a1a'; c.beginPath(); c.ellipse(0, -6, 2.5, 4, 0, 0, TAU); c.fill(); break;
      case 'router': box(-8, 1, 16, 6, 2, '#fff'); line(-5, 1, -7, -7); line(5, 1, 7, -7); c.fillStyle = RED; c.beginPath(); c.arc(0, 4, 1.5, 0, TAU); c.fill(); break;
      case 'cup': box(-6, -2, 10, 9, 2, '#fff'); c.beginPath(); c.arc(5, 2, 3, -1.3, 1.3); c.stroke(); c.lineWidth = 1.5; line(-3, -5, -2, -8); line(1, -5, 2, -8); break;
      case 'key': c.lineWidth = 2.5; c.beginPath(); c.arc(-5, 0, 3.5, 0, TAU); c.stroke(); line(-1, 0, 8, 0); line(5, 0, 5, 4); line(8, 0, 8, 3); break;
      case 'sabzi': c.fillStyle = '#2f9e44'; c.beginPath(); c.arc(-3, -4, 3.5, 0, TAU); c.arc(3, -5, 3.5, 0, TAU); c.fill(); c.beginPath(); c.moveTo(-7, -2); c.lineTo(7, -2); c.lineTo(5, 8); c.lineTo(-5, 8); c.closePath(); c.fillStyle = CREAM; c.fill(); c.stroke(); break;
      case 'file': c.beginPath(); c.moveTo(-8, -6); c.lineTo(-2, -6); c.lineTo(0, -3); c.lineTo(8, -3); c.lineTo(8, 7); c.lineTo(-8, 7); c.closePath(); c.fillStyle = '#e7c66b'; c.fill(); c.stroke(); break;
      case 'stamp': box(-3, -8, 6, 8, 2, RANI); box(-7, 0, 14, 5, 1, INK); line(-7, 8, 7, 8); break;
      case 'receipt': c.beginPath(); c.moveTo(-5, -8); c.lineTo(5, -8); c.lineTo(5, 7); c.lineTo(2.5, 5); c.lineTo(0, 7); c.lineTo(-2.5, 5); c.lineTo(-5, 7); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.stroke(); c.lineWidth = 1.5; line(-2, -4, 2, -4); line(-2, -1, 2, -1); break;
      case 'pigeon': c.fillStyle = '#7d8a94'; c.beginPath(); c.ellipse(-1, 2, 7, 5, -0.2, 0, TAU); c.fill(); c.beginPath(); c.arc(5, -4, 3.5, 0, TAU); c.fill(); c.fillStyle = '#ff7a1a'; c.beginPath(); c.moveTo(8, -4); c.lineTo(11, -3); c.lineTo(8, -2); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(5.5, -4.5, 1, 0, TAU); c.fill(); break;
      case 'ticket': c.save(); c.rotate(-0.25); box(-9, -5, 18, 10, 2, '#fff'); c.setLineDash([2, 2]); c.lineWidth = 1.5; line(3, -5, 3, 5); c.setLineDash([]); c.fillStyle = INK; poly(c, 3, 3, 0); c.save(); c.translate(-3, 0); poly(c, 3, 3.2, 0); c.fill(); c.restore(); c.restore(); break;
      case 'bat': c.save(); c.rotate(0.7); box(-3, -9, 6, 12, 2, '#e0b86a'); c.lineWidth = 3; line(0, 3, 0, 9); c.restore(); c.fillStyle = RED; c.beginPath(); c.arc(-6, 5, 2.5, 0, TAU); c.fill(); break;
      case 'pillow': box(-9, -5, 18, 11, 5, '#fff'); c.lineWidth = 1.5; line(-1, -2, 3, -2, -1, 2, 3, 2); break;
      case 'paper': box(-8, -6, 16, 12, 1, '#fff'); c.fillRect(-6, -4, 12, 2.5); c.lineWidth = 1.2; line(-6, 1, 6, 1); line(-6, 4, 2, 4); break;
      case 'chai': c.beginPath(); c.moveTo(-5, -7); c.lineTo(5, -7); c.lineTo(3.5, 8); c.lineTo(-3.5, 8); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.stroke(); c.fillStyle = '#a5672b'; c.beginPath(); c.moveTo(-4.6, -2); c.lineTo(4.6, -2); c.lineTo(3.5, 8); c.lineTo(-3.5, 8); c.closePath(); c.fill(); break;
      case 'chalk': box(-9, -3, 18, 6, 2, '#fff'); break;
      case 'chappal': c.beginPath(); c.ellipse(0, 0, 11, 6, 0, 0, TAU); c.fillStyle = '#3b6fd6'; c.fill(); c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 2.5; line(-6, -5, 3, 0, -6, 5); break;
      case 'dumbbell': c.lineWidth = 3; line(-6, 0, 6, 0); box(-11, -6, 5, 12, 1.5, '#444'); box(6, -6, 5, 12, 1.5, '#444'); break;
    }
  }

  KV.games.excuse = {
    name: 'Bahana Machine', deva: '\u092c\u0939\u093e\u0928\u093e',
    tagline: 'Excuses are raining. Slide your jhola, catch three bits of one colour and fire the bahana at whoever is angry today. Dodge the truth and the flying chappal.',
    how: ['Slide the jhola under the falling bits. Three of the same colour and shape make a solid excuse that shoots up and knocks down their patience bar.', 'Two alike is a weak excuse. Three different ones backfire and cost you izzat, so let the wrong colours fall.', 'Never catch the red spiky ones (that is the truth) and step out from under anything they throw at you.', 'Empty the patience bar before the clock runs out. Stars come from izzat kept and time left; credibility buys a wider jhola, a magnet and slow-motion chai.'],
    controls: 'Drag anywhere to slide the jhola. Keys: Left / Right arrows or A / D. Esc opens the menu.',
    scoreLabel: 'believability', shareTail: 'Apna bahana pakad ke dikhao.', skipIntro: true,
    _core: { judge, bankFor, kindsFor, comboOf, rulesFrom, endlessRules, dailySpec, loadSave, LEVELS, AUDIENCES, COMMON, PACKS, UNLOCKS, ACHS, byId, fullText },
    _peek() { return peek ? peek() : null; },
    progress() {
      const s = loadSave();
      if (!s.plays && !s.lvl) return '';
      return (s.lvl >= N ? 'Campaign clear' : 'Din ' + (s.lvl + 1) + ' of ' + N) + ' \u00b7 ' + starTotal(s) + (starTotal(s) === 1 ? ' star' : ' stars');
    },
    stars() { return starTotal(loadSave()); },
    create(stage, api) {
      const C = api.config, S = C.score, P = C.player, D = KV.draw;
      const root = KV.el('div', 'excuse-root');
      stage.appendChild(root);
      const cv = KV.makeCanvas(root, W, H), ctx = cv.ctx;
      // Menus are DOM, laid out on a fixed 360 x 600 board over the canvas and scaled to the stage width.
      const app = KV.el('div', 'excuse-app');
      const pause = KV.el('button', 'excuse-pause', 'Menu'); pause.type = 'button'; pause.setAttribute('aria-label', 'Menu'); pause.hidden = true;
      root.append(app, pause);
      const fit = () => { app.style.transform = 'scale(' + (root.clientWidth || W) / W + ')'; };
      fit();
      let ro = null;
      if (window.ResizeObserver) { ro = new ResizeObserver(fit); ro.observe(root); }
      addEventListener('resize', fit);
      const still = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
      let save = loadSave(), rnd = Math.random;
      const pick = a => a[Math.floor(rnd() * a.length)];
      const rand = (a, b) => a + rnd() * (b - a);
      let run = null, R = null, aud = null, look = null, bank = null, kinds = [], G = null, idx = -1, phase = 'menu', ended = false;
      let hearts = 0, maxHearts = 0, results = [], bouts = [], newAch = [], streak = 0, total = 0, won = 0;
      let stat = null, ptrX = null, taught = false;

      const btn = (cls, html, fn) => { const b = KV.el('button', cls, html); b.type = 'button'; b.addEventListener('click', fn); return b; };
      const grant = id => { if (!save.ach[id]) { save.ach[id] = true; newAch.push(ACHS.find(a => a[0] === id)[1]); } };
      const canAfford = () => UNLOCKS.some(u => !save.own[u[0]] && save.cr >= C.unlocks[u[0]]);
      const levelName = i => 'Din ' + (i + 1) + ', ' + byId(LEVELS[i][0]).name;
      const packFor = tag => Object.keys(PACKS).some(id => save.own[id] && PACKS[id].tag === tag);
      const dot = t => '<i class="excuse-dot" style="background:' + KINDS[t].col + '"></i>';
      const hint = (a, n) => 'Maanta hai ' + dot(a.trust) + (n >= 3 && [].concat(a.doubt).length ? ' \u00b7 Shaq ' + [].concat(a.doubt).map(dot).join('') : '');

      // ---------- menu, shop, achievements ----------
      function screen(cls) { phase = 'menu'; run = null; G = null; app.hidden = false; pause.hidden = true; app.innerHTML = ''; const m = KV.el('div', 'excuse-menu ' + cls); app.appendChild(m); return m; }
      const starRow = n => '<u class="excuse-stars">' + [0, 1, 2].map(i => '<s' + (i < n ? ' class="on"' : '') + '></s>').join('') + '</u>';
      const head = (m, title) => m.append(KV.el('div', 'excuse-mhead', '<b>' + title + '</b><span>Credibility <b>' + save.cr + '</b></span>'));

      function showMenu(sel) {
        const m = screen('excuse-home'), open = Math.min(save.lvl, N - 1);
        if (sel == null || sel > open) sel = open;
        head(m, 'Bahana Machine');
        const lv = LEVELS[sel], L = C.levels[sel], a = byId(lv[0]);
        const go = btn('btn excuse-go', '<b>' + (sel === open && save.lvl < N ? 'Continue: ' : 'Khelo: ') + levelName(sel) + '</b><small>' + lv[1] + '</small>', () => begin('campaign', sel));
        const grid = KV.el('div', 'excuse-grid');
        LEVELS.forEach((x, i) => {
          const b = btn('excuse-day' + (i === sel ? ' excuse-sel' : ''), '<b>' + (i + 1) + '</b>' + starRow(save.stars[i]), () => { KV.sfx('tap'); showMenu(i); });
          b.disabled = i > open; b.setAttribute('aria-label', levelName(i) + (i > open ? ', locked' : ', ' + save.stars[i] + ' stars'));
          grid.append(b);
        });
        const info = KV.el('p', 'excuse-info', '<b>Naya:</b> ' + lv[2] + '<br>Sitare: ' + L.stars.join(' / ') + (save.best[sel] ? ' \u00b7 Best ' + save.best[sel] : '') + '<br>' + hint(a, L.kinds));
        const modes = KV.el('div', 'excuse-row');
        const today = dayKey(), dBest = save.daily.day === today ? save.daily.best : 0;
        const spec = dailySpec(C, today);
        modes.append(btn('excuse-tile', '<b>Aaj ka bahana</b><small>' + spec.twists.map(t => TWISTS[t]).join(' + ') + (dBest ? ' \u00b7 best ' + dBest : '') + '</small>', () => begin('daily')));
        const eOpen = save.lvl >= C.endlessAfter;
        const en = btn('excuse-tile', '<b>Marathon</b><small>' + (eOpen ? (save.endless ? 'Best ' + save.endless : 'Izzat khatam hone tak') : 'Din ' + C.endlessAfter + ' ke baad khulega') + '</small>', () => begin('endless'));
        en.disabled = !eOpen; modes.append(en);
        const tabs = KV.el('div', 'excuse-row'), nu = nextUnlock(save, C);
        const shop = btn('excuse-tile' + (canAfford() ? ' excuse-hot' : ''), '<b>Dukaan</b><small>' + (!nu ? 'Sab kharid liya' : save.cr >= nu.cost ? nu.name + ' kharid sakte ho' : nu.name + ': ' + (nu.cost - save.cr) + ' aur chahiye') + '</small>', () => { KV.sfx('tap'); showShop(); });
        const got = ACHS.filter(x => save.ach[x[0]]).length;
        tabs.append(shop, btn('excuse-tile', '<b>Tamge</b><small>' + got + ' / ' + ACHS.length + ' mile</small>', () => { KV.sfx('tap'); showAch(); }));
        m.append(go, grid, info, modes, tabs);
        go.focus({ preventScroll: true });
      }

      // `next` set: this is the between-days stop, with a button straight into the next day.
      function showShop(next) {
        const m = screen('excuse-shop');
        head(m, 'Dukaan');
        const list = KV.el('div', 'excuse-list');
        UNLOCKS.forEach(u => {
          const cost = C.unlocks[u[0]], owned = !!save.own[u[0]];
          const b = btn('excuse-item' + (owned ? ' excuse-own' : ''), '<span><b>' + u[1] + '</b><small>' + u[2] + '</small></span><em>' + (owned ? 'Apna hai' : cost) + '</em>', () => {
            if (save.own[u[0]] || save.cr < cost) return;
            save.cr -= cost; save.own[u[0]] = true; store(save); KV.sfx('coin'); showShop(next);
          });
          b.disabled = owned || save.cr < cost;
          list.append(b);
        });
        m.append(list);
        const foot = KV.el('div', 'excuse-row');
        if (next != null) foot.append(btn('btn', 'Shuru: ' + levelName(next), () => begin('campaign', next)));
        foot.append(btn('btn alt', next != null ? 'Menu' : 'Wapas', () => { KV.sfx('tap'); showMenu(); }));
        m.append(foot);
        foot.firstChild.focus({ preventScroll: true });
      }

      function showAch() {
        const m = screen('excuse-ach');
        head(m, 'Tamge');
        m.append(KV.el('ul', 'excuse-list', ACHS.map(a => '<li class="' + (save.ach[a[0]] ? 'excuse-own' : '') + '"><b>' + a[1] + '</b><small>' + a[2] + '</small></li>').join('')));
        const back = btn('btn alt', 'Wapas', () => { KV.sfx('tap'); showMenu(); });
        m.append(back); back.focus({ preventScroll: true });
      }

      // ---------- a run: one campaign day, the daily (three people), or a marathon ----------
      function begin(mode, level) {
        save = loadSave(); rnd = Math.random;
        results = []; bouts = []; idx = -1; streak = 0; total = 0; won = 0; newAch = []; aud = null;
        stat = { sets: 0, solid: 0, dodged: 0, sach: 0, lost: 0 };
        maxHearts = C.hearts + (save.own.heart ? 1 : 0); hearts = maxHearts;
        if (mode === 'campaign') {
          const a = byId(LEVELS[level][0]), rules = rulesFrom(C, C.levels[level], save.own);
          run = { mode, level, count: 1, label: 'Din ' + (level + 1), place: LEVELS[level][1], stars: rules.stars, audAt: () => a, rulesAt: () => rules, intro: LEVELS[level][2] };
        } else if (mode === 'daily') {
          const day = dayKey(), spec = dailySpec(C, day), rules = rulesFrom(C, spec.L, save.own);
          rnd = mulberry(spec.seed);
          run = { mode, day, count: spec.auds.length, label: 'Aaj', place: 'Aaj ka bahana', stars: rules.stars, audAt: i => spec.auds[i], rulesAt: () => rules, intro: 'Aaj: ' + spec.twists.map(t => TWISTS[t]).join(' + ') };
        } else {
          run = { mode, count: 999, label: 'Marathon', place: 'Marathon', audAt: () => { let a; do a = pick(AUDIENCES); while (aud && a.id === aud.id); return a; }, rulesAt: i => endlessRules(C, i, save.own, rnd), intro: 'Marathon: izzat khatam hone tak' };
        }
        save.plays++; store(save);
        KV.sfx('tap');
        app.hidden = true; pause.hidden = false; phase = 'play';
        startBout();
      }

      function startBout() {
        idx++; R = run.rulesAt(idx);
        aud = run.audAt(idx); look = LOOKS[aud.id];
        bank = bankFor(aud, C.ownWeight, save.own); kinds = kindsFor(aud, R.kinds);
        G = {
          t: 0, timeLeft: R.seconds, patience: R.patience, shown: R.patience, px: W / 2, tx: W / 2, lastPx: W / 2, lean: 0, bagW: R.bag,
          slots: [], items: [], shots: [], parts: [], floats: [], bubbles: [], spawnT: 1, lastX: -99, throwT: R.throwGap ? R.throwGap * 0.7 : Infinity, tele: null,
          wind: 0, windTo: 0, windT: R.wind ? rand(1, 2) : Infinity, mir: R.mirror ? { on: false, warn: false, t: C.mirror.off * 0.6 } : null,
          slow: 0, stun: 0, squash: 0, shake: 0, flinch: 0, hurt: 0, shrinkT: 0, bossX: W / 2, say: null, ticker: null, over: null, overT: 0, dmg: 0, clean: hearts,
          banner: idx === 0 ? run.intro : aud.name, bannerT: 2.6
        };
        say(pick(aud.asks), 3.2);
      }

      // ---------- effects ----------
      const float = (x, y, text, color, big) => G.floats.push({ x: KV.clamp(x, 50, W - 50), y, text, color, life: 1.3, big: !!big });
      function burst(x, y, color, n, speed) {
        if (still) n = Math.ceil(n / 3);
        for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = (speed || 120) * (0.4 + Math.random() * 0.8); G.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, life: 0.5 + Math.random() * 0.4, color, r: 2 + Math.random() * 2.5 }); }
      }
      const shake = n => { if (!still) G.shake = Math.max(G.shake, n); };
      const say = (text, secs) => { G.say = { text, t: secs || 2.4 }; };
      function loseHeart() {
        hearts = Math.max(0, hearts - 1); stat.lost++; G.hurt = 1; streak = 0; shake(9); KV.sfx('bad');
        if (hearts <= 0 && !G.over) endBout('fail');
      }

      // ---------- spawning ----------
      function spawn() {
        let x; do x = rand(26, W - 26); while (Math.abs(x - G.lastX) < 56);
        G.lastX = x;
        const it = { x, x0: x, y: TOP - 8, vy: R.fall * rand(0.9, 1.12), ph: rand(0, TAU), rot: rand(-0.2, 0.2), zig: R.zig > 0 && rnd() < R.zig };
        const r = rnd();
        if (save.own.slow && r < C.chai.chance) Object.assign(it, { kind: 'c', icon: 'chai', label: 'Chai' });
        else if (r < C.chai.chance + C.item.gold) Object.assign(it, { kind: 'g', icon: 'paper', label: 'Akhbaar' });
        else if (rnd() < R.sach) { const s = pick(SACH); Object.assign(it, { kind: 's', icon: s[0], label: s[1], homing: R.homing }); }
        else {
          const need = G.slots.length ? G.slots[0].tag : null;
          const pool = kinds.map(t => [t, (t === need ? C.item.needBoost : 1) * (t === aud.trust ? C.item.trustBoost : 1) * (packFor(t) ? C.item.packBoost : 1)]);
          if (R.absurd) pool.push(['X', R.absurd * kinds.length * (need === 'X' ? C.item.needBoost * 3 : 1)]);
          let sum = pool.reduce((s, p) => s + p[1], 0) * rnd(), tag = pool[0][0];
          for (const p of pool) { sum -= p[1]; if (sum <= 0) { tag = p[0]; break; } }
          const o = pick(KINDS[tag].items);
          Object.assign(it, { kind: 'k', tag, icon: o[0], label: o[1] });
        }
        G.items.push(it);
      }

      function catchItem(it) {
        G.squash = 1;
        const y = P.y - 6;
        if (it.kind === 'c') { G.slow = C.chai.seconds; float(G.px, y, 'Chai break: slow-mo', HALDI); burst(it.x, y, '#a5672b', 10); KV.sfx('coin'); return; }
        if (it.kind === 's') {
          G.slots = []; stat.sach++; streak = 0; grant('sach');
          G.patience = Math.min(R.patience, G.patience + C.hit.sachHeal * R.patience);
          float(G.px, y, 'Sach nikal gaya!', '#ff8fa0', true); say('\u201c' + cap(pick(TRUTH[2])[0].replace(/^aur /, '')) + '\u201d? Aha!', 2.6);
          burst(it.x, y, RED, 14); shake(6); KV.sfx('bad'); G.hurt = 0.6;
          return;
        }
        if (it.kind === 'g') { grant('sona'); KV.sfx('coin'); }
        const tag = it.kind === 'g' ? 'W' : it.tag, first = G.slots[0];
        G.slots.push({ tag });
        burst(it.x, y, it.kind === 'g' ? HALDI : KINDS[tag].col, 8, 90);
        if (it.kind !== 'g') KV.sfx(!first || first.tag === tag || first.tag === 'W' ? 'good' : 'tap');
        if (G.slots.length === 3) fire();
      }

      // Three in the bag: build the sentence from the fragment banks and send it up.
      function fire() {
        const raw = G.slots.map(s => s.tag), c = comboOf(raw, aud.trust);
        G.slots = [];
        const cur = c.tags.map((t, i) => { let pool = bank[i].filter(f => f[2] === t); if (!pool.length) pool = COMMON[i].filter(f => f[2] === t); return pick(pool.length ? pool : bank[i]); });
        G.bubbles.push({ x0: G.px, y0: P.y - 14, t: 0, combo: c.combo, tag: c.major, gold: raw.includes('W'), v: judge(cur, aud, S), text: fullText(aud, cur), cur });
        G.squash = -1; KV.sfx('tap');
      }

      function land(b) {
        const hx = G.bossX, hy = 62;
        stat.sets++;
        if (b.combo === 'none') {
          G.ticker = { text: b.text, t: 3.2, tier: 3 };
          say(pick(aud.jab).replace('{q}', quote(b.cur[b.v.weakest], b.v.weakest)), 2.8);
          float(hx, hy + 40, 'Kahani bikhar gayi!', '#ff8fa0', true); burst(hx, hy + 20, RED, 16);
          loseHeart();
          return;
        }
        const dmg = b.v.score * C.hit[b.combo] * (b.gold ? C.hit.gold : 1) * (packFor(b.tag) ? C.hit.pack : 1);
        const solid = b.combo !== 'two', tier = solid ? Math.min(tierOf(b.v.score, C.replyTiers), 2) : 2;
        const reply = b.combo === 'absurd' ? aud.absurd : tier >= 2 ? pick(aud.jab).replace('{q}', quote(b.cur[b.v.weakest], b.v.weakest)) : pick(aud.replies[tier]);
        G.patience = Math.max(0, G.patience - dmg); G.dmg += dmg; total += Math.round(dmg);
        G.flinch = 1; G.shrinkT = solid ? 0 : G.shrinkT;
        G.ticker = { text: b.text, t: 3.4, tier: solid ? Math.min(tier, 1) : 2 };
        say(reply, 2.8);
        burst(hx, hy, solid ? KINDS[b.tag].col : '#bbb', solid ? 22 : 8, 170);
        float(hx, hy + 44, (b.combo === 'absurd' ? 'Absurd jackpot' : solid ? VERDICT[Math.min(tier, 1)] : 'Kamzor bahana') + ' -' + Math.round(dmg), solid ? '#9df0b8' : CREAM, solid);
        KV.sfx(solid ? 'coin' : 'good'); if (solid) shake(3);
        results.push({ aud, text: b.text, dmg, score: b.v.score, tier, reply, solid });
        if (solid) { stat.solid++; streak++; if (streak >= 5) grant('streak'); } else streak = 0;
        if (b.combo === 'absurd') grant('kabootar');
        if (G.patience <= 0 && !G.over) endBout('win');
      }

      function endBout(how) {
        G.over = how; G.overT = how === 'win' ? 1.7 : 1.3; G.tele = null;
        const score = how === 'win' ? Math.round(S.win + S.hearts * hearts / maxHearts + S.time * G.timeLeft / R.seconds) : Math.round(S.fail * Math.min(1, G.dmg / R.patience));
        bouts.push({ aud, how, score });
        if (how === 'win') {
          won++; G.items.forEach(it => burst(it.x, it.y, CREAM, 4, 60)); G.items = []; G.shots = [];
          say(pick(aud.replies[0]), 3); KV.sfx('win'); G.banner = 'Maan gaye!'; G.bannerT = 1.7;
          if (stat.dodged >= 8) grant('dodge');
        } else { KV.sfx('lose'); say(pick(aud.replies[3]), 3); G.banner = how === 'time' ? 'Time khatam!' : 'Pakde gaye!'; G.bannerT = 1.4; }
      }
      function afterBout() {
        const how = G.over;
        if (run.mode === 'campaign') return finish();
        if (run.mode === 'daily') return how === 'win' && idx < run.count - 1 ? startBout() : finish();
        if (how === 'time') hearts = Math.max(0, hearts - 1);
        else if (how === 'win') hearts = Math.min(maxHearts, hearts + 1);
        if (hearts > 0) startBout(); else finish();
      }

      // ---------- one frame of play ----------
      function step(dt) {
        G.t += dt;
        const wdt = dt * (G.slow > 0 ? C.chai.slow : 1);
        G.slow = Math.max(0, G.slow - dt); G.stun = Math.max(0, G.stun - dt); G.hurt = Math.max(0, G.hurt - dt * 2);
        G.squash *= Math.pow(0.002, dt); G.flinch = Math.max(0, G.flinch - dt * 2.4); G.shake = Math.max(0, G.shake - dt * 26);
        G.bannerT -= dt; G.shown += (G.patience - G.shown) * Math.min(1, dt * 8);
        if (G.say && (G.say.t -= dt) <= 0) G.say = null;
        if (G.ticker && (G.ticker.t -= dt) <= 0) G.ticker = null;

        // Hangover: the controls flip for a few seconds at a time, with a warning wobble first.
        const m = G.mir;
        if (m && !G.over) {
          m.t -= dt;
          if (m.t <= 0) {
            if (!m.on && !m.warn) { m.warn = true; m.t = C.mirror.warn; KV.sfx('tick'); }
            else if (m.warn) { m.warn = false; m.on = true; m.t = C.mirror.on; float(G.px, P.y - 40, 'Ulta!', '#d6b3ff', true); KV.sfx('bad'); }
            else { m.on = false; m.t = C.mirror.off; float(G.px, P.y - 40, 'Seedha', CREAM); }
          }
        }
        const flip = !!(m && m.on);
        // Player: pointer sets a target, keys push it, the bag eases there.
        const k = keys.down, dir = (k.has('arrowright') || k.has('d') ? 1 : 0) - (k.has('arrowleft') || k.has('a') ? 1 : 0);
        if (dir) { ptrX = null; G.tx = G.px + (flip ? -dir : dir) * P.keyLead; }
        else if (ptrX != null) G.tx = flip ? W - ptrX : ptrX;
        const half = G.bagW / 2;
        G.tx = KV.clamp(G.tx, half - 6, W - half + 6);
        if (!G.over) G.px += (G.tx - G.px) * Math.min(1, dt * P.ease * (G.stun > 0 ? 0.2 : 1));
        G.lean += (KV.clamp((G.px - G.lastPx) / Math.max(dt, 0.001) / 600, -1, 1) - G.lean) * Math.min(1, dt * 10); G.lastPx = G.px;
        if (R.shrink) { G.shrinkT += wdt; G.bagW = R.bag * (1 - (1 - C.shrink.min) * Math.min(1, G.shrinkT / C.shrink.over)); }
        // The person paces above, drifting towards wherever the player is.
        G.bossX += (KV.clamp(W / 2 + Math.sin(G.t * 0.7) * 70 + (G.px - W / 2) * 0.25, 70, W - 70) - G.bossX) * Math.min(1, dt * 2.5);

        // Sentences in flight.
        for (let i = G.bubbles.length - 1; i >= 0; i--) { const b = G.bubbles[i]; b.t += dt / C.hit.flight; if (b.t >= 1) { G.bubbles.splice(i, 1); if (!G.over || G.over === 'win') land(b); } }
        for (let i = G.parts.length - 1; i >= 0; i--) { const p = G.parts[i]; p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 420 * dt; if (p.life <= 0) G.parts.splice(i, 1); }
        for (let i = G.floats.length - 1; i >= 0; i--) { const f = G.floats[i]; f.life -= dt; f.y -= 34 * dt; if (f.life <= 0) G.floats.splice(i, 1); }

        if (G.over) { G.overT -= dt; if (G.overT <= 0) afterBout(); return; }

        G.timeLeft -= wdt;
        if (G.timeLeft <= 0) { G.timeLeft = 0; endBout('time'); return; }
        if (R.wind) {
          G.windT -= wdt;
          if (G.windT <= 0) { const calm = G.windTo !== 0; G.windTo = calm ? 0 : (rnd() < 0.5 ? -1 : 1) * R.wind; G.windT = calm ? rand(C.wind.calm[0], C.wind.calm[1]) : rand(C.wind.gust[0], C.wind.gust[1]); if (!calm) KV.sfx('tick'); }
          G.wind += (G.windTo - G.wind) * Math.min(1, wdt * 2.5);
        }
        G.spawnT -= wdt;
        if (G.spawnT <= 0) { spawn(); G.spawnT = R.gap * rand(0.8, 1.2); }

        const need = G.slots.length ? G.slots[0].tag : null, mouth = P.y;
        for (let i = G.items.length - 1; i >= 0; i--) {
          const it = G.items[i], py = it.y;
          it.y += it.vy * wdt; it.x0 += G.wind * wdt;
          if (it.homing && it.y < mouth - 30) it.x0 += Math.sign(G.px - it.x) * Math.min(C.homing.speed * wdt, Math.abs(G.px - it.x));
          if (save.own.magnet && need && (it.tag === need || it.kind === 'g') && it.y > mouth - C.magnet.reach && Math.abs(G.px - it.x) < C.magnet.range) it.x0 += Math.sign(G.px - it.x) * Math.min(C.magnet.pull * wdt, Math.abs(G.px - it.x));
          it.x0 = KV.clamp(it.x0, 16, W - 16);
          it.x = it.zig ? KV.clamp(it.x0 + Math.sin(G.t * C.zig.freq + it.ph) * C.zig.amp, 16, W - 16) : it.x0;
          if (py < mouth + 10 && it.y >= mouth - 8 && Math.abs(it.x - G.px) <= half + C.item.grace) { G.items.splice(i, 1); catchItem(it); if (G.over) return; continue; }
          if (it.y > H - 14) { G.items.splice(i, 1); burst(it.x, H - 12, it.kind === 's' ? RED : it.kind === 'k' ? KINDS[it.tag].col : CREAM, 4, 50); }
        }

        // Throws: a wind-up with a marker on the floor, then the thing flies to where the player was standing.
        G.throwT -= wdt;
        if (G.throwT <= 0 && !G.tele) { G.tele = { x: G.px, t: C.throw.tele }; G.throwT = R.throwGap * rand(0.8, 1.2); KV.sfx('tick'); }
        if (G.tele && (G.tele.t -= wdt) <= 0) { G.shots.push({ sx: G.bossX + 26, sy: 50, tx: G.tele.x, ty: H - 22, t: 0, dur: (H - 72) / C.throw.speed, x: G.bossX, y: 50, icon: look.shot }); G.tele = null; KV.sfx('tap'); }
        for (let i = G.shots.length - 1; i >= 0; i--) {
          const s = G.shots[i]; s.t += wdt / s.dur;
          s.x = s.sx + (s.tx - s.sx) * s.t; s.y = s.sy + (s.ty - s.sy) * s.t;
          if (s.y > mouth - 4 && s.y < H - 8 && Math.abs(s.x - G.px) < P.body + C.throw.r) {
            G.shots.splice(i, 1); G.stun = P.stun; burst(s.x, s.y, CREAM, 12); float(G.px, mouth - 20, 'Dhishoom!', '#ff8fa0', true); loseHeart(); if (G.over) return; continue;
          }
          if (s.t >= 1) { G.shots.splice(i, 1); stat.dodged++; burst(s.tx, H - 14, '#cdbf9c', 6, 60); float(s.tx, H - 40, 'Bach gaye', CREAM); }
        }
      }

      // ---------- drawing a frame ----------
      function wrap(text, maxW, lines) {
        const words = String(text).split(' '), out = []; let cur = '';
        for (const w of words) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width <= maxW || !cur) cur = t; else { out.push(cur); cur = w; } }
        if (cur) out.push(cur);
        if (out.length > lines) { out.length = lines; out[lines - 1] = out[lines - 1].replace(/.{2}$/, '') + '\u2026'; }
        return out;
      }
      function token(it, x, y, r, hidden) {
        ctx.save(); ctx.translate(x, y); ctx.rotate(it.rot || 0); ctx.lineWidth = 2.5; ctx.strokeStyle = INK;
        if (hidden) { ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = '#8b989d'; ctx.fill(); ctx.stroke(); D.text(ctx, '?', 0, 1, 15, INK, 'center', 800); ctx.restore(); return; }
        if (it.kind === 's') {
          if (it.homing) { ctx.beginPath(); ctx.arc(0, 0, r + 5 + Math.sin(G.t * 9) * 2, 0, TAU); ctx.strokeStyle = 'rgba(229,72,77,.6)'; ctx.stroke(); ctx.strokeStyle = INK; }
          spikes(ctx, r, 9); ctx.fillStyle = RED; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, r * 0.72, 0, TAU); ctx.fillStyle = '#ffd9dc'; ctx.fill();
        } else if (it.kind === 'g') { spikes(ctx, r, 12); ctx.fillStyle = HALDI; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, r * 0.7, 0, TAU); ctx.fillStyle = '#fff6c9'; ctx.fill(); }
        else if (it.kind === 'c') { ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = '#ffe9c4'; ctx.fill(); ctx.setLineDash([4, 3]); ctx.stroke(); ctx.setLineDash([]); }
        else { const K = KINDS[it.tag]; tokenPath(ctx, K.shape, r); ctx.fillStyle = K.col; ctx.fill(); ctx.stroke(); }
        ctx.scale(r / 15, r / 15); icon(ctx, it.icon);
        ctx.restore();
      }
      function label(s, x, y) {
        ctx.font = '700 9px "Baloo 2", system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        x = KV.clamp(x, ctx.measureText(s).width / 2 + 3, W - ctx.measureText(s).width / 2 - 3);
        ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(6,34,42,.85)'; ctx.strokeText(s, x, y); ctx.fillStyle = CREAM; ctx.fillText(s, x, y);
      }
      function heart(x, y, on) {
        ctx.beginPath(); ctx.moveTo(x, y + 5); ctx.bezierCurveTo(x - 9, y - 2, x - 4, y - 8, x, y - 3); ctx.bezierCurveTo(x + 4, y - 8, x + 9, y - 2, x, y + 5);
        ctx.fillStyle = on ? RANI : 'rgba(255,241,207,.18)'; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = INK; ctx.stroke();
      }

      function drawPerson() {
        const x = G.bossX, f = G.flinch, lost = G.over === 'win', L = look, mad = G.shown / R.patience;
        const bob = Math.sin(G.t * 3) * 1.5, y = 64 + bob - f * 6;
        ctx.save(); ctx.translate(x, y); ctx.rotate((f ? -0.12 * f : 0) + (lost ? 0.1 : 0)); ctx.scale(1 + f * 0.08, 1 - f * 0.1);
        ctx.lineWidth = 2.5; ctx.strokeStyle = INK;
        // shoulders
        ctx.beginPath(); ctx.roundRect(-34, 22, 68, 40, 16); ctx.fillStyle = L.shirt; ctx.fill(); ctx.stroke();
        if (L.tie) { ctx.beginPath(); ctx.moveTo(-4, 24); ctx.lineTo(4, 24); ctx.lineTo(6, 46); ctx.lineTo(0, 52); ctx.lineTo(-6, 46); ctx.closePath(); ctx.fillStyle = RANI; ctx.fill(); ctx.stroke(); }
        if (L.lanyard) { ctx.beginPath(); ctx.moveTo(-12, 24); ctx.lineTo(0, 44); ctx.lineTo(12, 24); ctx.strokeStyle = HALDI; ctx.stroke(); ctx.strokeStyle = INK; D.rr(ctx, -6, 42, 12, 9, 2, '#fff', INK); }
        // throwing arm, raised during the wind-up
        const up = G.tele ? 1 - G.tele.t / C.throw.tele : 0;
        ctx.save(); ctx.translate(30, 30); ctx.rotate(-0.3 - up * 1.9); ctx.beginPath(); ctx.roundRect(-5, -4, 34, 10, 5); ctx.fillStyle = L.shirt; ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(31, 1, 6, 0, TAU); ctx.fillStyle = '#c98a5a'; ctx.fill(); ctx.stroke();
        if (G.tele) { ctx.translate(34, -4); ctx.rotate(0.6); icon(ctx, L.shot); }
        ctx.restore();
        // head
        ctx.beginPath(); ctx.arc(0, 0, 22, 0, TAU); ctx.fillStyle = mad > 0.5 && !lost ? '#d08a5c' : '#c98a5a'; ctx.fill(); ctx.stroke();
        ctx.fillStyle = L.hair === 'grey' ? '#cfd3d6' : '#1d1410';
        if (L.hair === 'bun') { ctx.beginPath(); ctx.arc(0, -24, 9, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(0, -3, 22, Math.PI * 1.05, Math.PI * 1.95); ctx.fill(); }
        else if (L.hair === 'short' || L.hair === 'grey') { ctx.beginPath(); ctx.arc(0, -3, 22, Math.PI * 1.02, Math.PI * 1.98); ctx.fill(); }
        else if (L.hair === 'cap') { ctx.beginPath(); ctx.roundRect(-23, -24, 46, 14, 5); ctx.fillStyle = '#5b5134'; ctx.fill(); ctx.stroke(); ctx.fillRect(-26, -12, 52, 4); ctx.beginPath(); ctx.arc(0, -17, 3, 0, TAU); ctx.fillStyle = HALDI; ctx.fill(); }
        else if (L.hair === 'pagdi') { ctx.beginPath(); ctx.ellipse(0, -15, 25, 13, 0, Math.PI, 0); ctx.fillStyle = HALDI; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-25, -15); ctx.lineTo(25, -15); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -22, 4, 0, TAU); ctx.fillStyle = RANI; ctx.fill(); }
        if (L.band) { ctx.fillStyle = RANI; ctx.fillRect(-21, -13, 42, 5); }
        if (L.bindi) { ctx.beginPath(); ctx.arc(0, -10, 2.3, 0, TAU); ctx.fillStyle = RED; ctx.fill(); }
        // face: brows flatten as patience drains
        const tilt = lost ? -2 : 2 + mad * 5;
        ctx.lineWidth = 3; ctx.strokeStyle = L.hair === 'grey' ? '#8a8f93' : INK;
        ctx.beginPath(); ctx.moveTo(-14, -6 - tilt); ctx.lineTo(-4, -6); ctx.moveTo(14, -6 - tilt); ctx.lineTo(4, -6); ctx.stroke();
        ctx.strokeStyle = INK; ctx.fillStyle = INK;
        if (lost || f > 0.4) { ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-12, 1); ctx.lineTo(-5, 1); ctx.moveTo(5, 1); ctx.lineTo(12, 1); ctx.stroke(); }
        else { ctx.beginPath(); ctx.arc(-8, 1, 2.4, 0, TAU); ctx.arc(8, 1, 2.4, 0, TAU); ctx.fill(); }
        if (L.glasses) { ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-15, -5, 12, 11, 3); ctx.roundRect(3, -5, 12, 11, 3); ctx.moveTo(-3, 0); ctx.lineTo(3, 0); ctx.stroke(); }
        ctx.lineWidth = 2.5;
        if (f > 0.4) { ctx.beginPath(); ctx.ellipse(0, 13, 4, 5, 0, 0, TAU); ctx.fill(); }
        else { ctx.beginPath(); if (lost) ctx.arc(0, 9, 6, 0.2, Math.PI - 0.2); else ctx.arc(0, 17, 7, Math.PI + 0.35, -0.35); ctx.stroke(); }
        if (L.mous) { ctx.beginPath(); ctx.moveTo(-10, 9); ctx.quadraticCurveTo(0, 3, 10, 9); ctx.lineWidth = 4; ctx.strokeStyle = L.hair === 'grey' ? '#cfd3d6' : '#1d1410'; ctx.stroke(); }
        ctx.restore();
        // steam while still properly angry
        if (mad > 0.55 && !G.over && !still) for (let i = -1; i <= 1; i += 2) { const a = (G.t * 1.4 + (i > 0 ? 0.5 : 0)) % 1; ctx.beginPath(); ctx.arc(x + i * 30, y - 16 - a * 16, 3 + a * 3, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,' + (0.5 - a * 0.5) + ')'; ctx.fill(); }
      }

      function drawPlayer() {
        const x = G.px, y = P.y, half = G.bagW / 2, sq = G.squash, lean = G.lean * 0.14;
        ctx.save(); ctx.translate(x, y); ctx.lineWidth = 2.5; ctx.strokeStyle = INK;
        if (G.stun > 0 && Math.floor(G.t * 20) % 2) ctx.globalAlpha = 0.5;
        // shadow, legs, body, head
        ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(0, H - y - 8, 24, 5, 0, 0, TAU); ctx.fill();
        ctx.save(); ctx.rotate(lean);
        D.rr(ctx, -9, 62, 7, 14, 3, '#28424d', INK); D.rr(ctx, 2, 62, 7, 14, 3, '#28424d', INK);
        D.rr(ctx, -13, 40, 26, 26, 8, '#f4efe1', INK);
        ctx.beginPath(); ctx.moveTo(-12, 46); ctx.lineTo(-half * 0.55, 30); ctx.moveTo(12, 46); ctx.lineTo(half * 0.55, 30); ctx.lineWidth = 6; ctx.strokeStyle = '#c98a5a'; ctx.stroke(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK;
        ctx.restore();
        // the jhola, mouth open at y = 0
        const h = 34 * (1 - sq * 0.18), top = sq > 0 ? sq * 5 : 0, w = half * (1 + sq * 0.08);
        ctx.beginPath(); ctx.moveTo(-w, top); ctx.lineTo(w, top); ctx.lineTo(w * 0.74, top + h); ctx.quadraticCurveTo(0, top + h + 8, -w * 0.74, top + h); ctx.closePath();
        ctx.fillStyle = G.hurt > 0 ? '#ff9aa5' : '#d9a441'; ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(0, top, w, 6, 0, 0, TAU); ctx.fillStyle = '#5a3a12'; ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-w * 0.86, top + 13); ctx.lineTo(w * 0.86, top + 13); ctx.lineWidth = 2; ctx.strokeStyle = RANI; ctx.stroke(); ctx.strokeStyle = INK;
        // three slots on the bag front
        for (let i = 0; i < 3; i++) {
          const sx = (i - 1) * Math.min(19, w * 0.46), sy = top + 23, s = G.slots[i];
          ctx.save(); ctx.translate(sx, sy); ctx.lineWidth = 1.8;
          if (s && s.tag !== 'W') { tokenPath(ctx, KINDS[s.tag].shape, 7); ctx.fillStyle = KINDS[s.tag].col; ctx.fill(); ctx.stroke(); }
          else if (s) { spikes(ctx, 7, 8); ctx.fillStyle = HALDI; ctx.fill(); ctx.stroke(); }
          else { ctx.beginPath(); ctx.arc(0, 0, 6, 0, TAU); ctx.fillStyle = 'rgba(6,34,42,.28)'; ctx.fill(); }
          ctx.restore();
        }
        // head peeking under the bag
        ctx.beginPath(); ctx.arc(0, 47, 9, 0, TAU); ctx.fillStyle = '#c98a5a'; ctx.fill(); ctx.stroke();
        ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-3, 47, 1.4, 0, TAU); ctx.arc(3, 47, 1.4, 0, TAU); ctx.fill();
        if (G.mir && (G.mir.on || G.mir.warn)) for (let i = 0; i < 3; i++) { const a = G.t * 5 + i * TAU / 3; ctx.beginPath(); ctx.arc(Math.cos(a) * 15, 40 + Math.sin(a) * 5, 2.5, 0, TAU); ctx.fillStyle = '#d6b3ff'; ctx.fill(); }
        ctx.restore();
      }

      function draw() {
        const g = G, sx = g.shake ? (Math.random() - 0.5) * g.shake : 0, sy = g.shake ? (Math.random() - 0.5) * g.shake : 0;
        ctx.save(); ctx.clearRect(0, 0, W, H); ctx.translate(sx, sy);
        // room behind the person, then the play field
        ctx.fillStyle = look.wall; ctx.fillRect(-10, -10, W + 20, TOP + 10);
        D.rr(ctx, 60, 26, 240, 72, 6, look.frame, INK);
        const bg = ctx.createLinearGradient(0, TOP, 0, H); bg.addColorStop(0, '#0c3a47'); bg.addColorStop(1, '#134f5f');
        ctx.fillStyle = bg; ctx.fillRect(-10, TOP, W + 20, H);
        ctx.fillStyle = 'rgba(255,241,207,.05)'; for (let i = 0; i < 9; i++) ctx.fillRect(20 + i * 40, TOP, 2, H);
        ctx.fillStyle = '#0a2f3a'; ctx.fillRect(-10, H - 12, W + 20, 30);
        if (R.wind && Math.abs(g.wind) > 4 && !still) { ctx.strokeStyle = 'rgba(255,241,207,.35)'; ctx.lineWidth = 2; for (let i = 0; i < 9; i++) { const wx = ((g.t * g.wind * 4 + i * 97) % (W + 60) + W + 60) % (W + 60) - 30, wy = TOP + 30 + (i * 53) % 400; ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx - Math.sign(g.wind) * 22, wy); ctx.stroke(); } }
        if (g.mir && g.mir.on) { ctx.fillStyle = 'rgba(160,100,255,.16)'; ctx.fillRect(-10, TOP, W + 20, H); }
        if (g.slow > 0) { ctx.fillStyle = 'rgba(245,183,0,.10)'; ctx.fillRect(-10, TOP, W + 20, H); }

        drawPerson();
        ctx.fillStyle = INK; ctx.fillRect(-10, TOP - 6, W + 20, 6);

        // falling things
        const fogged = it => R.fog && it.y > C.fog.y0 && it.y < C.fog.y1;
        for (const it of g.items) {
          const hid = fogged(it) && it.kind !== 'c';
          token(it, it.x, it.y, C.item.r, hid);
          if (!hid && it.y < P.y - 26) label(it.label, it.x, it.y + C.item.r + 8);
        }
        if (R.fog) {
          ctx.fillStyle = 'rgba(180,196,202,.22)'; ctx.fillRect(-10, C.fog.y0, W + 20, C.fog.y1 - C.fog.y0);
          ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 6; ctx.setLineDash([26, 18]); for (let i = 0; i < 4; i++) { ctx.lineDashOffset = g.t * (10 + i * 7); ctx.beginPath(); ctx.moveTo(-10, C.fog.y0 + 20 + i * 36); ctx.lineTo(W + 10, C.fog.y0 + 20 + i * 36); ctx.stroke(); } ctx.setLineDash([]);
        }
        // where the next throw will land
        if (g.tele) {
          const a = 0.5 + 0.5 * Math.sin(g.t * 22), tx = g.tele.x;
          ctx.strokeStyle = 'rgba(229,72,77,' + (0.35 + a * 0.4) + ')'; ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(g.bossX + 26, 50); ctx.lineTo(tx, H - 22); ctx.stroke(); ctx.setLineDash([]);
          ctx.beginPath(); ctx.ellipse(tx, H - 12, 22, 6, 0, 0, TAU); ctx.fillStyle = 'rgba(229,72,77,' + (0.4 + a * 0.4) + ')'; ctx.fill();
          ctx.save(); ctx.translate(tx, H - 34); poly(ctx, 3, 11, -Math.PI / 2); ctx.fillStyle = RED; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke(); D.text(ctx, '!', 0, 1, 12, '#fff', 'center', 800); ctx.restore();
        }
        for (const s of g.shots) { ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(g.t * 14); ctx.scale(1.25, 1.25); icon(ctx, s.icon); ctx.restore(); }

        drawPlayer();

        // sentences flying up: a speech bubble with three dots
        for (const b of g.bubbles) {
          const e = b.t * b.t * (3 - 2 * b.t), x = b.x0 + (g.bossX - b.x0) * e, y = b.y0 + (84 - b.y0) * e, bad = b.combo === 'none', s = 1 + Math.sin(b.t * Math.PI) * 0.5;
          ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 2.5; ctx.strokeStyle = INK;
          ctx.beginPath(); ctx.roundRect(-20, -13, 40, 24, 10); ctx.fillStyle = bad ? '#ffb3ba' : b.combo === 'two' ? '#e6e6e6' : b.gold ? '#ffe27a' : '#fff'; ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(-6, 10); ctx.lineTo(-10, 19); ctx.lineTo(2, 10); ctx.fill(); ctx.stroke();
          for (let i = -1; i <= 1; i++) { const t = b.cur[i + 1][2], K = KINDS[t] || KINDS.X; ctx.save(); ctx.translate(i * 11, -1); ctx.lineWidth = 1.5; tokenPath(ctx, K.shape, 4.5); ctx.fillStyle = K.col; ctx.fill(); ctx.stroke(); ctx.restore(); }
          ctx.restore();
        }
        for (const p of g.parts) { ctx.globalAlpha = Math.min(1, p.life * 2.5); ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, TAU); ctx.fill(); }
        ctx.globalAlpha = 1;

        // top: patience bar, what they trust / doubt, their line
        const bw = 212, frac = Math.max(0, g.shown / R.patience);
        D.rr(ctx, 8, 6, bw, 15, 7, INK);
        if (frac > 0.01) D.rr(ctx, 10, 8, (bw - 4) * frac, 11, 5, frac > 0.5 ? RANI : frac > 0.25 ? '#ff9d5c' : HALDI);
        D.text(ctx, aud.name, 16, 14.5, 10.5, '#fff', 'left', 800);
        let cx = bw + 22;
        const chip = (t, ok) => { ctx.save(); ctx.translate(cx, 14); ctx.lineWidth = 1.8; ctx.strokeStyle = INK; tokenPath(ctx, KINDS[t].shape, 7.5); ctx.fillStyle = KINDS[t].col; ctx.fill(); ctx.stroke(); ctx.lineWidth = 2.4; ctx.strokeStyle = ok ? '#0b6b3a' : '#a3121b'; ctx.beginPath(); if (ok) { ctx.moveTo(-4, 0); ctx.lineTo(-1, 3.5); ctx.lineTo(4.5, -3.5); } else { ctx.moveTo(-3.5, -3.5); ctx.lineTo(3.5, 3.5); ctx.moveTo(3.5, -3.5); ctx.lineTo(-3.5, 3.5); } ctx.stroke(); ctx.restore(); cx += 19; };
        chip(aud.trust, true);
        [].concat(aud.doubt).forEach(t => { if (kinds.includes(t)) chip(t, false); });
        // clock
        const tf = g.timeLeft / R.seconds, low = g.timeLeft <= C.timeWarn;
        D.rr(ctx, 8, 24, bw, 5, 2.5, 'rgba(6,34,42,.7)'); if (tf > 0.01) D.rr(ctx, 8, 24, bw * tf, 5, 2.5, low && Math.floor(g.t * 6) % 2 ? RED : CREAM);
        if (g.say) {
          ctx.font = '700 10.5px "Baloo 2", system-ui, sans-serif';
          const lines = wrap(g.say.text, 118, 3), left = g.bossX > W / 2, bx = left ? Math.max(6, g.bossX - 34 - 132) : Math.min(W - 138, g.bossX + 34), bh = lines.length * 12 + 10, by = 36;
          ctx.globalAlpha = Math.min(1, g.say.t * 4);
          D.rr(ctx, bx, by, 132, bh, 8, '#fff', INK);
          lines.forEach((l, i) => D.text(ctx, l, bx + 7, by + 11 + i * 12, 10.5, INK, 'left', 700));
          ctx.globalAlpha = 1;
        }
        // the excuse that just landed
        if (g.ticker) {
          ctx.font = '700 11px "Baloo 2", system-ui, sans-serif';
          const lines = wrap('\u201c' + g.ticker.text + '\u201d', W - 28, 3), th = lines.length * 13 + 8, col = [LEAF, LEAF, HALDI, RANI][g.ticker.tier];
          ctx.globalAlpha = Math.min(1, g.ticker.t * 3) * 0.94;
          D.rr(ctx, 6, TOP + 4, W - 12, th, 7, INK); ctx.fillStyle = col; ctx.fillRect(6, TOP + 8, 4, th - 8);
          lines.forEach((l, i) => D.text(ctx, l, 16, TOP + 15 + i * 13, 11, CREAM, 'left', 700));
          ctx.globalAlpha = 1;
        }
        for (const f of g.floats) { ctx.globalAlpha = Math.min(1, f.life * 2); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.font = '800 ' + (f.big ? 17 : 13) + 'px "Baloo 2", system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const hw = ctx.measureText(f.text).width / 2 + 4, fx = KV.clamp(f.x, hw, W - hw); ctx.strokeText(f.text, fx, f.y); ctx.fillStyle = f.color; ctx.fillText(f.text, fx, f.y); }
        ctx.globalAlpha = 1;
        for (let i = 0; i < maxHearts; i++) heart(16 + i * 20, H - 20 + (g.hurt > 0 && i === hearts ? -4 : 0), i < hearts);
        if (g.mir && g.mir.warn && Math.floor(g.t * 8) % 2) D.banner(ctx, 'Sar ghoom raha hai...', W, 300, '#4b2a7a');
        if (g.mir && g.mir.on) { ctx.save(); ctx.translate(W - 34, H - 22); ctx.strokeStyle = '#d6b3ff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-14, -4); ctx.lineTo(14, -4); ctx.lineTo(9, -9); ctx.moveTo(14, 5); ctx.lineTo(-14, 5); ctx.lineTo(-9, 10); ctx.stroke(); ctx.restore(); }
        if (g.bannerT > 0) D.banner(ctx, g.banner, W, 250, g.over === 'win' ? '#0b6b3a' : g.over ? '#8c1c3f' : INK);
        // first ever level: show the move, not a paragraph
        if (!taught && run.mode === 'campaign' && run.level === 0 && !save.lvl && !g.over) {
          const a = Math.sin(g.t * 4) * 6;
          ctx.fillStyle = CREAM; ctx.strokeStyle = INK; ctx.lineWidth = 2;
          for (const d of [-1, 1]) { ctx.save(); ctx.translate(g.px + d * (g.bagW / 2 + 20 + a), P.y + 14); ctx.scale(d, 1); ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(-4, -9); ctx.lineTo(-4, 9); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
          if (g.bannerT <= 0) D.banner(ctx, 'Drag / arrow keys. Ek rang ke 3 pakdo.', W, 300);
        }
        ctx.restore();
      }

      function finish() {
        ended = true; peek = null;
        const E = C.econ, solid = results.filter(r => r.solid);
        const best = results.length ? (solid.length ? solid : results).reduce((a, r) => r.dmg > a.dmg ? r : a) : null;
        const out = best ? { note: 'Sabse achha bahana (' + best.aud.name + ' ko): \u201c' + best.text + '\u201d ' + best.aud.name + ': \u201c' + best.reply + '\u201d', shareNote: best.text } : { note: 'Ek bhi bahana poora nahi bana. Ek hi rang ke teen pakdo.' };
        const stats = [];
        let earned = stat.solid * E.set, near = '';
        const starsFor = (t, v) => t.filter(x => v >= x).length;
        const nearMiss = (t, st, v) => st < 3 ? (t[st] - v) + ' short of ' + (st + 1) + (st ? ' stars' : ' star') + ' (needs ' + t[st] + ')' : 'Teeno sitare. Isse upar sirf sach bolna hai.';
        if (run.mode === 'campaign') {
          const i = run.level, b = bouts[0], sc = b.score, st = b.how === 'win' ? Math.max(1, starsFor(run.stars, sc)) : 0, gain = Math.max(0, st - save.stars[i]);
          earned += Math.round(sc * E.perPoint * (st ? 1 : E.failShare)) + gain * E.perStar;
          if (st) { save.lvl = Math.max(save.lvl, i + 1); grant('first'); if (LEVELS[i][0] === 'parents' && st === 3) grant('kasam'); if (!stat.lost) grant('bedaag'); if (save.lvl >= N) grant('hafta'); }
          save.stars[i] = Math.max(save.stars[i], st); save.best[i] = Math.max(save.best[i], sc);
          save.cr += earned;
          near = st ? nearMiss(run.stars, st, sc) : b.how === 'time' ? 'Clock nikal gaya. Ek hi rang pe tike raho, set jaldi banenge.' : 'Izzat khatam. Laal kaante aur udti cheezon se door raho.';
          Object.assign(out, { score: sc, display: sc + ' / 100', stars: st, sub: 'Din ' + (i + 1) + ' of ' + N + ' \u00b7 ' + aud.name, title: TITLES[3 - st][0], blurb: TITLES[3 - st][1] });
          stats.push(['Jagah', run.place], ['Sitare', run.stars.join(' / ')]);
          if (!st) { out.nextLabel = 'Retry Din ' + (i + 1); pending = { mode: 'campaign', level: i, direct: !canAfford(), shop: true }; }
          else if (i + 1 < N) { out.nextLabel = 'Next: ' + levelName(i + 1); pending = { mode: 'campaign', level: i + 1, direct: !canAfford(), shop: true }; }
          else { out.nextLabel = 'Marathon khelo'; pending = { mode: 'endless', direct: true }; }
        } else if (run.mode === 'daily') {
          const sc = Math.round(bouts.reduce((s, b) => s + b.score, 0) / run.count), all = won >= run.count, st = all ? Math.max(1, starsFor(run.stars, sc)) : 0, first = save.daily.day !== run.day;
          earned += Math.round(sc * E.perPoint * 0.5) + (first ? E.dailyFirst : 0);
          save.daily = { day: run.day, best: first ? sc : Math.max(save.daily.best, sc) };
          save.cr += earned;
          near = all ? nearMiss(run.stars, st, sc) : won + ' / ' + run.count + ' log maane.';
          Object.assign(out, { score: sc, display: sc + ' / 100', stars: st, sub: 'Aaj ka bahana \u00b7 ' + new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }), title: TITLES[3 - st][0], blurb: TITLES[3 - st][1], nextLabel: 'Aaj ka bahana dobara' });
          bouts.forEach(b => stats.push([b.aud.name, b.score + ' \u00b7 ' + (b.how === 'win' ? 'maan gaye' : 'pakde gaye')]));
          stats.push(['Aaj ka best', String(save.daily.best)]);
          pending = { mode: 'daily', direct: true };
        } else {
          const tier = tierOf(won, C.endless.titleAt);
          earned += Math.round(total * E.endlessPer);
          const prev = save.endless;
          save.endless = Math.max(prev, total); save.cr += earned;
          if (won >= 5) grant('marathon');
          near = total > prev ? 'Naya Marathon best.' : (prev - total + 1) + ' aur chahiye the apna best todne ko.';
          Object.assign(out, { score: total, display: String(total), sub: 'Marathon \u00b7 ' + won + (won === 1 ? ' insaan maana' : ' log maane'), title: RUN_TITLES[tier][0], blurb: RUN_TITLES[tier][1], nextLabel: 'Marathon dobara' });
          stats.push(['Marathon best', String(save.endless)]);
          pending = { mode: 'endless', direct: true };
        }
        stats.push(['Bahane maare', stat.sets + ' (' + stat.solid + ' pakke)'], ['Dodge', stat.dodged + ' bache, ' + stat.lost + ' izzat gayi']);
        if (stat.sach) stats.push(['Sach pakda', String(stat.sach)]);
        const nu = nextUnlock(save, C);
        stats.push(['Credibility', '+' + earned + ' (total ' + save.cr + ')']);
        if (nu) stats.push(['Dukaan', save.cr >= nu.cost ? nu.name + ' kharid sakte ho' : nu.name + ': ' + (nu.cost - save.cr) + ' aur']);
        if (newAch.length) stats.push(['Tamga mila', newAch.join(', ')]);
        out.blurb += ' ' + near;
        out.stats = stats;
        store(save);
        api.end(out);
      }

      // ---------- input ----------
      const keys = KV.keys(k => { if (k === 'escape' && phase === 'play' && !ended) { KV.sfx('tap'); showMenu(); } });
      const c = cv.canvas;
      const move = e => { ptrX = cv.toLocal(e).x; };
      const down = e => { if (phase !== 'play') return; e.preventDefault(); try { c.setPointerCapture(e.pointerId); } catch (err) { /* capture unavailable */ } move(e); };
      const drag = e => { if (phase === 'play' && (e.pointerType === 'mouse' || e.buttons || e.pressure > 0)) move(e); };
      const up = e => { if (e.pointerType !== 'mouse') ptrX = null; };
      c.addEventListener('pointerdown', down); c.addEventListener('pointermove', drag); c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
      pause.addEventListener('click', () => { if (phase === 'play' && !ended) { KV.sfx('tap'); showMenu(); } });

      peek = () => phase !== 'play' || !G ? { phase } : {
        phase, over: G.over, px: G.px, bagW: G.bagW, y: P.y, hearts, patience: G.patience, max: R.patience, timeLeft: G.timeLeft, slots: G.slots.map(s => s.tag),
        items: G.items.map(it => ({ x: it.x, y: it.y, vy: it.vy, kind: it.kind, tag: it.tag || null, fog: !!(R.fog && it.y > C.fog.y0 && it.y < C.fog.y1) })),
        shots: G.shots.map(s => ({ x: s.x, y: s.y, tx: s.tx })), tele: G.tele ? G.tele.x : null, mirror: !!(G.mir && G.mir.on), trust: aud.trust
      };

      const loop = KV.loop(dt => {
        if (ended) return;
        if (phase === 'menu') { api.hud([['Credibility', save.cr], ['Sitare', starTotal(save) + ' / ' + N * 3], ['Din', Math.min(save.lvl + 1, N) + ' / ' + N]]); return; }
        step(dt);
        if (ended || phase !== 'play' || !G) return;
        if (G.dmg > 0) taught = true;
        draw();
        const mid = run.mode === 'endless' ? ['Score', total] : ['Sabr', Math.ceil(100 * Math.max(0, G.patience) / R.patience) + '%'];
        api.hud([[run.label, run.mode === 'campaign' ? aud.name : aud.name + (run.count < 99 ? ' ' + (idx + 1) + '/' + run.count : ' #' + (idx + 1))], mid, ['Time', Math.ceil(G.timeLeft) + 's', G.timeLeft <= C.timeWarn]]);
      });

      // First visit drops straight into Din 1. Next / Retry from the result screen start their day directly; otherwise the menu.
      const p = pending; pending = null;
      if (!save.plays && !save.lvl) begin('campaign', 0);
      else if (p && p.direct && (p.mode !== 'campaign' || p.level <= Math.min(save.lvl, N - 1))) begin(p.mode, p.level);
      else if (p && p.shop && p.level <= Math.min(save.lvl, N - 1)) showShop(p.level);
      else showMenu();

      return { destroy() { ended = true; peek = null; loop.stop(); keys.dispose(); removeEventListener('resize', fit); if (ro) ro.disconnect(); root.remove(); } };
    }
  };
})();
