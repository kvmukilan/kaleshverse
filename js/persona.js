// The "kalesh personality" on every result card, read from how the round was actually played.
// A game has `did` rules (test, name, line) and three outcome lines: bad, ok, great.
// In a test, n('Label') is the first number of that stat, n('Label', 1) the second, and NaN when the game did not report it.
(function () {
  const KV = window.KV;
  const SETS = {
    office: {
      did: [
        [n => n('Meetings') >= 3, 'Calendar Ka Shikaar', 'Kaam kab kiya? Meetings ke beech mein, shayad.'],
        [n => n('Meetings') === 0, 'Ghosting Professional', 'Ek bhi meeting nahi. HR ko lagta hai tum resign kar chuke ho.'],
        [n => n('Files') >= 8 && n('Best streak') >= 4, 'Silent Overachiever', 'Itna kaam? Ab sabka kaam tumhe hi milega.'],
        [n => n('Files') <= 3, 'Laptop Khol Ke Baithne Wala', 'Screen on, status green, kaam zero.']],
      bad: ['Walking Red Flag', 'Boss ne naam nahi liya, par sabko pata hai kiski baat thi.'], ok: ['Chaos Coordinator', 'Kuch bhi plan se nahi hua, phir bhi sab ho gaya.'], great: ['6 PM Ka Baazigar', 'Bag pehle se pack tha. Bas ghadi ka intezaar tha.']
    },
    auto: {
      did: [
        [n => n('Passengers who walked off') >= 2, 'Meter Kharab Hai Bhaiya', 'Savaari se zyada behas uthayi.'],
        [n => n('Best haggle') >= 1.9, 'Double Fare Don', 'Baarish nahi thi, raat nahi thi. Phir bhi double liya.'],
        [n => n('Best smooth-ride streak') >= 4, 'Suspiciously Smooth Operator', 'Auto itna smooth? Zaroor kuch chhupa rahe ho.'],
        [n => n('Rides completed') === 0, 'Nahi Jayega Bhaiya', 'Poori shift ghoome. Kisi ko kahin nahi chhoda.']],
      bad: ['Certified Traffic Jam', 'Tum traffic mein nahi the. Tum hi traffic the.'], ok: ['Shortcut Specialist', 'Shortcut lamba tha, par confidence full tha.'], great: ['Sadak Ka Sultan', 'Horn bhi bajata hai toh log side dete hain.']
    },
    shaadi: {
      did: [
        [n => n('Izzat') <= 0, 'Main Hi Phoophaji Hoon', 'Shaadi kisi aur ki thi, tamasha tumhara.'],
        [n => n('Izzat') >= 85, 'Rishtedaar Whisperer', 'Phoophaji tak khush hain. Yeh record hai.'],
        [n => n('Snatched') >= 3, 'Buffet Line Ka Gunda', 'Doosron ka kaam chheen ke apna number badhaya.'],
        [n => n('Shagun') >= 2000, 'Lifafa Inspector', 'Dulha dulhan baad mein, pehle lifafe gine.']],
      bad: ['Shaadi Mein Zaroor Aana', 'Aaye, khaaye, aur kalesh karke nikal gaye.'], ok: ['Chaos Coordinator', 'Mandap thoda jhuka, par video mein nahi dikhega.'], great: ['Mohalle Ka Wedding Planner', 'Ab har cousin ki shaadi mein tum hi bhaagoge.']
    },
    locality: {
      did: [
        [(n, t) => /bang on/.test(t('Closest')), 'Human Google Maps', 'Pin itna sahi ki map bhi sharma gaya.'],
        [n => n('Average miss') >= 6, 'Bas Paanch Minute Mein Pahuncha', 'Doosre zone mein khade ho, phir bhi yahi bologe.'],
        [n => n('Average miss') < 1.5, 'Galli Galli Ka Gyaani', 'Address nahi chahiye, landmark bhi nahi. Bas naam bolo.']],
      bad: ['Confidently Lost', 'Raasta nahi pata tha, par pucha bhi nahi.'], ok: ['Bhaiya Left Se Right', 'Pahunch toh gaye. Kaise, yeh mat puchho.'], great: ['Mohalla GPS', 'Delivery wale ab tumhe call karte hain.']
    },
    gully: {
      did: [
        [n => n('Arguments won') >= 2, 'Not Out Maa Kasam', 'Cricket average. Behas world class.'],
        [n => n('Arguments won', 1) >= 1 && n('Arguments won') === 0, 'Bat Leke Ghar Jaunga', 'Har faisle pe lada, ek bhi nahi jeeta.'],
        [n => n('Sixes / fours') >= 4, 'Padosi Ka Dushman', 'Har ball chhat pe. Gali mein ab ball nahi bachi.'],
        [n => n('Bhaag ke run') >= 10, 'Single Chura Lunga', 'Shot chhota, daud lambi.'],
        [n => n('Sixes / fours') === 0 && n('Sixes / fours', 1) === 0, 'Tuk Tuk Academy', 'Bat aise pakda jaise ball ko chot lag jayegi.']],
      bad: ['Main Toh Trial Khel Raha Tha', 'Out hone ke baad hi yaad aata hai ki trial ball thi.'], ok: ['Gali Ka Drama King', 'Khel kam, commentary zyada.'], great: ['Jiska Bat Uski Batting', 'Bat bhi tumhara, gali bhi tumhari.']
    },
    train: {
      did: [
        [n => n('Trains missed') >= 3, 'Agli Wali Pakad Lenge', 'Har train agli wali thi.'],
        [n => n('Trains missed') === 0 && n('Stations') >= 4, 'Fourth Seat Ka Haqdaar', 'Ek bhi train nahi chhodi. Aadhi seat pe poora haq.'],
        [n => n('Best streak') >= 5, 'Kohni Ka Kalakaar', 'Bheed ne raasta diya nahi, tumne liya.']],
      bad: ['Platform Ka Permanent Resident', 'Station master ab naam se jaanta hai.'], ok: ['Dabbe Ka Diplomat', 'Dhakka diya, phir sorry bhi bola.'], great: ['Local Ka Legend', 'Darwaza band hone se pehle andar, chai haath mein.']
    },
    excuse: {
      did: [
        [n => n('Sach pakda') >= 1, 'Galti Se Sach Bol Diya', 'Jhooth ki tayyari thi, muh se sach nikal gaya.'],
        [n => n('Bahane maare') >= 5 && n('Bahane maare', 1) / n('Bahane maare') >= 0.75, 'Certified Bahanebaaz', 'Har bahana solid. Thoda darr lag raha hai tumse.'],
        [n => n('Bahane maare', 1) === 0, 'Kutta Homework Kha Gaya', 'Kutta hai hi nahi. Sabko pata hai.'],
        [n => n('Dodge') >= 8, 'Chappal Dodge Champion', 'Bachpan ki training kaam aayi.']],
      bad: ['Walking Red Flag', 'Bahana sunne se pehle hi log mana kar dete hain.'], ok: ['Network Issue Expert', 'Awaaz kat rahi hai... hello... hello...'], great: ['Dadi Phir Se Beemar Hain', 'Is mahine chauthi baar. Aur log phir bhi maan gaye.']
    },
    society: {
      did: [
        [n => n('Takkar') >= 4, 'Speed Breaker Ka Dushman', 'Jitna kaam, utni takkar.'],
        [n => n('Takkar') === 0 && n('Jobs done') >= 4, 'Notice Board Ka Hero', 'Ek bhi takkar nahi. Aunty log shak kar rahe hain.'],
        [n => n('Kept waiting') >= 3, 'Dekhte Hain, Karte Hain', 'Complaint register bhar gaya, kaam register khaali.']],
      bad: ['WhatsApp Group Ka Villain', 'Good morning message bhi ab tumhare khilaf hai.'], ok: ['Lift Mein Awkward Smile', 'Log pasand karte hain, bas maintenance nahi dete.'], great: ['Secretary For Life', 'Agla election hoga hi nahi.']
    },
    startup: {
      did: [
        [n => n('Your share') < 20, 'Founder, Technically', 'Company tumhari hai. Bas kaagaz pe nahi.'],
        [n => n('Your share') >= 80, 'Bootstrapped And Bitter', 'Investor nahi mila. Bologe ki chahiye hi nahi tha.'],
        [n => n('Runway left') < 1, 'Runway Khatam, Reels Chalu', 'Salary ki jagah learning milegi.']],
      bad: ['Stealth Mode Since Forever', 'Product nahi hai, par logo bahut accha hai.'], ok: ['Chaos Coordinator', 'Pivot kiya, phir pivot se pivot kiya.'], great: ['LinkedIn Pe Rone Wala Founder', 'Kal subah 5 baje ek lambi post aayegi.']
    },
    backbench: {
      did: [
        [(n, t) => /studying/i.test(t('Main kaand')), 'Undercover Topper', 'Last bench pe baith ke padhai? Gaddaar.'],
        [n => n('Caught') >= 3, 'Principal Office Ka Regular', 'Papa ko laane ki zaroorat nahi, woh wahin hain.'],
        [n => n('Caught') === 0, 'Innocent Face, Criminal Record', 'Sab kiya, pakde ek baar bhi nahi gaye.']],
      bad: ['Class Ka Permanent Suspect', 'Kisi ne bhi kiya ho, naam tumhara aayega.'], ok: ['Main Nahi Sir, Yeh Tha', 'Dosti apni jagah, jaan apni jagah.'], great: ['Last Bench Ka CEO', 'Poori class tumhare signal pe chalti hai.']
    },
    returns: {
      did: [
        [n => n('Fell off or broke') >= 3, 'Fragile Ka Matlab Football', 'Parcel pahuncha. Kai tukdon mein.'],
        [n => n('Wrong chute') >= 4, 'Andaaza Department Head', 'Padha nahi, feel kiya. Feeling galat thi.'],
        [n => n('Wrong chute') === 0 && n('Right chute') >= 5, 'Barcode Ka Baap', 'Machine ne chutti maang li hai.'],
        [n => n('Sabotage') >= 2, 'Teesre Counter Ka Saanp', 'Apna kaam kam, doosre ka nuksaan zyada.']],
      bad: ['Refund Kabhi Nahi Aayega', 'Aur customer ko pata hai kiski wajah se.'], ok: ['7 Se 10 Working Days', 'Ho jayega. Kab, yeh system batayega.'], great: ['Sharma Ji Ka Returned Beta', 'Ek dum sahi jagah pahunchaya gaya.']
    },
    food: {
      did: [
        [n => n('Kaccha / jale', 1) >= 3, 'Smoke Alarm Chef', 'Dosa nahi tha, warning thi.'],
        [n => n('Fed to the dog') >= 2, 'Gali Ke Kutte Ka Favourite', 'Usne paanch star diye hain.'],
        [n => n('Golden') >= 6, 'Tawa Whisperer', 'Dosa khud palat jaata hai tumhe dekh ke.'],
        [n => n('Walked away') >= 3, 'Bas Do Minute Bhaiya', 'Woh do minute abhi tak chal rahe hain.'],
        [n => n('You snatched / lost') >= 3, 'Customer Chor', 'Padosi ka grahak, tumhara galla.']],
      bad: ['Ghar Ka Khana Better Tha', 'Customer ne muh pe nahi bola. Review mein bola.'], ok: ['Extra Chutney Diplomat', 'Dosa theek tha. Chutney ne izzat bachayi.'], great: ['Annapurna Pro Max', 'Queue dekh ke log line mein lag jaate hain, bina puchhe.']
    },
    flatmate: {
      did: [
        [n => n('Left out') >= 4, 'Yeh Kiska Doodh Hai', 'Bahar pada hai, aur ab chal bhi raha hai.'],
        [n => n('Left out') === 0 && n('Items packed') >= 6, 'Fridge Ka Tetris Champion', 'Sab fit. Ab darwaza koi mat kholna.'],
        [n => n('Peace left') < 40, 'Passive Aggressive Sticky Note', 'Baat nahi karte, fridge pe likhte hain.']],
      bad: ['Walking Red Flag', 'Flat group ka ek aur group hai. Tumhare bina.'], ok: ['Splitwise Ka Vakeel', 'Chaudah rupaye ka hisaab, chaudah message mein.'], great: ['Flat Ki Mummy', 'Sabka khayal rakha. Kisi ne thank you nahi bola.']
    }
  };
  // Yesterday's thinking games share the outcome lines of their newer versions and add their own readings.
  const KAL = {
    excuse: [
      [n => n('Average') >= 80, 'Certified Bahanebaaz', 'Har bahana solid. Thoda darr lag raha hai tumse.'],
      [n => n('Reels roke') === 0, 'Kismat Ke Bharose', 'Ek bhi reel khud nahi roki. Bahana bhi luck pe.']],
    flatmate: [
      [n => n('Slips sorted') >= 5 && n('Spot on') / n('Slips sorted') >= 0.8, 'Splitwise Ka Supreme Court', 'Faisla tumhara, rona sabka.'],
      [n => n('Slips sorted') >= 5 && n('Spot on') / n('Slips sorted') < 0.4, 'Bill Kisi Ka, Bhare Koi', 'Jo sabse chup tha, usi pe bill daal diya.'],
      [n => n('Peace left') < 40, 'Passive Aggressive Sticky Note', 'Ab sab fridge pe likh ke baat karte hain.']],
    society: [
      [n => n('Ignored') >= 4, 'Blue Tick Bandit', 'Message dekha, jawab nahi diya. Sabko pata hai.'],
      [n => n('Shanti') < 30, 'WhatsApp Group Ka Villain', 'Good morning message bhi ab tumhare khilaf hai.'],
      [n => n('Dimag') < 25, 'Therapist Dhoondh Raha Secretary', 'Society bach gayi. Tum nahi.']],
    returns: [
      [n => n('Correct calls') >= 8 && n('Wrong or too slow') === 0, 'Rule Card Ka Baap', 'Terms and conditions tumse darte hain.'],
      [n => n('Wrong or too slow') >= 5, 'System Down Hai Sir', 'System theek tha. Problem counter pe baithi thi.']],
    shaadi: [
      [n => n('Izzat') <= 0, 'Main Hi Phoophaji Hoon', 'Shaadi kisi aur ki thi, tamasha tumhara.'],
      [n => n('Izzat') >= 85, 'Rishtedaar Whisperer', 'Phoophaji tak khush hain. Yeh record hai.'],
      [n => n('Budget') === 0, 'Udhaar Wali Shaadi', 'Phere ho gaye. Caterer abhi gate pe khada hai.']],
    startup: SETS.startup.did.concat([
      [n => n('Distractions tapped') >= 4, 'Shiny Object Founder', 'Har naye trend pe pivot.']]),
    locality: [
      [n => n('City answered for you') >= 3, 'Decision Paralysis PG Wala', 'Sheher ne jawab diya, tum sochte reh gaye.'],
      [n => n('Blind taps') >= 3, 'Bina Padhe Terms Accept', 'Sawaal padha hi nahi, jawab de diya.']]
  };
  for (const g in KAL) SETS['kal-' + g] = Object.assign({}, SETS[g], { did: KAL[g] });
  SETS['kal-hatke'] = {
    did: [
      [n => n('Sahi jawaab') === 0, 'Zubaan Pe Tha Yaar', 'Time khatam hote hi sab yaad aa gaya.'],
      [n => n('Sahi jawaab') >= 3 && n('x3 se mile') === 0, 'Overconfident Daavbaaz', 'Jis topic pe sabse zyada bharosa tha, wahi dhokha de gaya.'],
      [n => n('Ekdum hatke') >= 2, 'Group Ka Wikipedia', 'Aisi cheezein yaad hain jo kisi ne poochhi bhi nahi.'],
      [n => n('Sabne bola') >= 3, 'Bheed Ke Saath Chalne Wala', 'Jo sabke dimaag mein pehle aaya, wahi tumhare bhi.'],
      [n => n('Sahi jawaab') === 5, 'Local Ho Kya', 'Paanch mein paanch. Yahin ke lagte ho.']],
    bad: ['Bas Ghoomne Aaya Tha', 'Shehar se zyada hotel ka WiFi password yaad hai.'], ok: ['Aadha Local', 'Raasta pata hai, naam nahi.'], great: ['Pura Mohalla Zubaani', 'Tumse directions lene ke baad map ki zaroorat nahi.']
  };
  const seen = {};

  // Returns { name, line }, or null when one label cannot fit (two players on one phone, a cut connection).
  KV.persona = (id, r) => {
    const G = SETS[id]; if (!G || r.persona === false) return null;
    const text = label => { const s = (r.stats || []).find(x => x[0] === label); return s ? String(s[1]) : ''; };
    const num = (label, i) => { const m = text(label).replace(/,/g, '').match(/\d+(?:\.\d+)?/g); return m && m[i || 0] != null ? Number(m[i || 0]) : NaN; };
    const vs = r.versus || r.challenge, mood = vs ? (r.won ? 'great' : 'bad') : r.stars >= 3 ? 'great' : r.stars === 0 ? 'bad' : 'ok';
    const pool = G.did.filter(x => x[0](num, text)).map(x => ({ name: x[1], line: x[2] })), fallback = { name: G[mood][0], line: G[mood][1] };
    const fresh = pool.filter(p => p.name !== seen[id]), pick = fresh.length ? fresh[Math.floor(Math.random() * fresh.length)] : fallback;
    seen[id] = pick.name; return pick;
  };
  KV.persona.sets = SETS;
})();
