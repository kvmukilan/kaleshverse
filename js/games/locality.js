(function () {
  const KV = window.KV;

  // The sixty localities: name, local-script name, pincode, signboard line, roast.
  const TXT = {
    blr: { name: "Bengaluru", lang: "kn", late: "Silk Board moved faster than you. The city has answered.", places: {
      indiranagar: ["Indiranagar", "ಇಂದಿರಾನಗರ", "560038", "Brunch is a personality.", "You say “low-key plan” and book a table for twelve on 12th Main. The Domlur flyover is your border."],
      koramangala: ["Koramangala", "ಕೋರಮಂಗಲ", "560034", "Pre-revenue, post-confidence.", "One startup idea, one co-founder search, one momo cart near Sony Signal that knows your order."],
      whitefield: ["Whitefield", "ವೈಟ್‌ಫೀಲ್ಡ್", "560066", "Gated, guarded and far.", "Your society has a clubhouse, a committee and its own weather. MG Road is a twice-a-year trip."],
      jayanagar: ["Jayanagar", "ಜಯನಗರ", "560011", "4th Block is the centre of the universe.", "You know every block by number and have been “just going to the complex” since 1998."],
      malleshwaram: ["Malleshwaram", "ಮಲ್ಲೇಶ್ವರಂ", "560003", "Coffee by six, jasmine by seven.", "Filter coffee by six, 8th Cross flowers by seven, home by nine. Happier than the whole group."],
      hsr: ["HSR Layout", "ಹೆಚ್.ಎಸ್.ಆರ್ ಬಡಾವಣೆ", "560102", "Sector number as a personality.", "Flat on 27th Main, office on 27th Main, gym on 27th Main. You call it work-life balance."],
      ecity: ["Electronic City", "ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಸಿಟಿ", "560100", "Peace, parking and a toll receipt.", "Balcony, parking, silence. Meeting you needs two weeks’ notice and a trip past Silk Board."],
      basavanagudi: ["Basavanagudi", "ಬಸವನಗುಡಿ", "560004", "Nothing good has opened since 1985.", "You eat standing in Gandhi Bazaar, pay exact change and trust nothing opened after 1985."],
      hebbal: ["Hebbal", "ಹೆಬ್ಬಾಳ", "560024", "22 minutes to the airport.", "You measure life in minutes to the airport. The lake view is seasonal; the flyover knows you."],
      marathahalli: ["Marathahalli", "ಮಾರತಹಳ್ಳಿ", "560037", "Outer Ring Road survivor.", "You cross the Outer Ring Road at 9 am and still say “reaching in ten minutes”. A true optimist."]
    } },
    mum: { name: "Mumbai", lang: "mr", late: "The fast local left without you. The city has answered.", places: {
      bandra: ["Bandra", "वांद्रे", "400050", "Queen of the suburbs, and she knows.", "You say “town is too far” and “Andheri is too far” in one breath. Carter Road is your gym, your therapist and your evening plan."],
      andheri: ["Andheri", "अंधेरी", "400058", "Everyone here is “in talks” for something.", "Half your building is auditioning, the other half is in a metro queue. You ask “East or West?” and judge the answer."],
      dadar: ["Dadar", "दादर", "400028", "Centre of the map, centre of the crowd.", "You change trains here with your eyes shut. Shivaji Park in the evening, the flower market at dawn, elbows fit for the national team."],
      powai: ["Powai", "पवई", "400076", "A lake, a campus and a very long signal.", "You live in a township that looks like its brochure and work 900 metres away. JVLR has seen you at your worst."],
      borivali: ["Borivali", "बोरिवली", "400092", "The 8:11 fast is a family member.", "A national park for a neighbour, and a seat on the fast local that you guard like ancestral property."],
      thane: ["Thane", "ठाणे", "400601", "Not Mumbai, says Mumbai. Better, says Thane.", "Lakes, flyovers and a 3BHK for the price of a Bandra parking slot. You have said “it is only 40 minutes” at every party."],
      chembur: ["Chembur", "चेंबूर", "400071", "Quietly well-fed.", "You know which cart does which chaat and you are not sharing. The freeway is your secret, and you tell everyone."],
      colaba: ["Colaba", "कुलाबा", "400005", "SoBo. Everything else is “the suburbs”.", "You think the city ends at Worli. Your building has a name, not a number, and a lift with a collapsible gate."],
      ghatkopar: ["Ghatkopar", "घाटकोपर", "400077", "Khau galli is the real GDP.", "Dinner is a seven-stall walk and a dosa with more cheese than batter. The metro changed your life and you mention it weekly."],
      parel: ["Lower Parel", "लोअर परळ", "400013", "Old mills, new lifts.", "Your office is a glass tower where a mill used to be, lunch costs a 1995 salary, and the bridge has been “almost ready” your whole career."]
    } },
    del: { name: "Delhi NCR", lang: "hi", late: "Even the Rajiv Chowk crowd moved faster. The city has answered.", places: {
      hauzkhas: ["Hauz Khas", "हौज़ ख़ास", "110016", "A 14th-century fort with a cover charge.", "Your evening has a monument, a lake and a staircase to a bar with no signboard. You call it “the village” with a straight face."],
      cp: ["Connaught Place", "कनॉट प्लेस", "110001", "Going in circles since 1933.", "Inner Circle, Outer Circle, and you still came out of the wrong metro gate. Rajiv Chowk at 6 pm built your character."],
      karolbagh: ["Karol Bagh", "करोल बाग़", "110005", "Whatever it is, bhaiya has it in the back.", "A lehenga, a phone screen and a gearbox, all fixed in one lane. You have never paid the first price in your life."],
      lajpat: ["Lajpat Nagar", "लाजपत नगर", "110024", "Central Market is a contact sport.", "You bargain like it is cardio: momos in one hand, four shopping bags in the other, car parked “just for five minutes”."],
      dwarka: ["Dwarka", "द्वारका", "110075", "Sector number, pocket number, then we talk.", "Wide roads, big parks and a metro ride long enough for a novel. You live next to the airport and still leave three hours early."],
      rohini: ["Rohini", "रोहिणी", "110085", "Sector se pehchaan.", "Your address is a maths problem: sector, pocket, block. Everything you need is within two sectors, so why leave?"],
      saket: ["Saket", "साकेत", "110017", "Malls on one side, the Qutub on the other.", "Your weekend is a mall, a second mall and a “quick” coffee that takes three hours. South Delhi is not a place, it is your tone."],
      chandni: ["Chandni Chowk", "चाँदनी चौक", "110006", "Dilli 6. The original.", "You know which lane is for parathas, which for wedding cards and which for getting lost. Everything new is “theek hai, par woh baat nahi”."],
      gurgaon: ["Gurugram", "गुरुग्राम", "122002", "Glass towers, a golf course, one puddle.", "You live in a tower named after a European city and work in another. One hour of rain and your SUV is a boat."],
      noida: ["Noida", "नोएडा", "201301", "Sector 18 is downtown. Fight me.", "Wide expressway, wider confidence. You tell Delhi people “it is basically Delhi” and everyone else that it is better."]
    } },
    hyd: { name: "Hyderabad", lang: "te", late: "Paanch minute bolke one hour. The city has answered.", places: {
      banjara: ["Banjara Hills", "బంజారా హిల్స్", "500034", "Road number as a status symbol.", "You say “Road No. 12” the way others say a surname. Brunch at 1, coffee at 5, biryani at midnight."],
      jubilee: ["Jubilee Hills", "జూబ్లీ హిల్స్", "500033", "After the check post, everything is ours.", "Your neighbour is a film star, a producer or a gate so tall you will never find out. The check post is your north star."],
      gachibowli: ["Gachibowli", "గచ్చిబౌలి", "500032", "The ORR is my front door.", "Flat, office and gym inside a 2 km circle of glass. You moved here “for two years”, many years ago."],
      madhapur: ["Madhapur", "మాదాపూర్", "500081", "Hostel, hi-tech and hope.", "Your PG has a better address than most offices. The cable bridge is your date spot, photo studio and traffic jam."],
      kukatpally: ["Kukatpally", "కూకట్‌పల్లి", "500072", "Coaching, tiffins, metro.", "Half the colony is preparing for an exam, the other half is sending someone abroad. The 7 am tiffin centre is non-negotiable."],
      secunderabad: ["Secunderabad", "సికింద్రాబాద్", "500003", "The twin that keeps to itself.", "Wide cantonment roads, old bakeries and a clock tower. You call the other half “the city” like it is another country."],
      charminar: ["Charminar", "చార్మినార్", "500002", "Purana Shehar. Asli Hyderabad.", "Irani chai at 6 am, bangles at Laad Bazaar, haleem debates all year. You say “hau” and “nakko” and nobody dares correct you."],
      ameerpet: ["Ameerpet", "అమీర్‌పేట", "500016", "Six-week course, lifelong confidence.", "You learnt three programming languages from pamphlets on one footpath. Hostel, mess, metro interchange: your golden triangle."],
      kondapur: ["Kondapur", "కొండాపూర్", "500084", "Gated community, ungated traffic.", "A new tower every month, a new cafe every week, the same junction jam every evening. Your society app pings more than your office."],
      himayatnagar: ["Himayatnagar", "హిమాయత్‌నగర్", "500029", "Old-school central, and proud.", "Tank Bund is your evening walk and every shop owner knows your father. Anything beyond Panjagutta is “outskirts”."]
    } },
    maa: { name: "Chennai", lang: "ta", late: "The 21G came and went. The city has answered.", places: {
      mylapore: ["Mylapore", "மயிலாப்பூர்", "600004", "Filter coffee, kutcheri, repeat.", "December is your festival: one sabha for the music, another for the canteen. You can rate a filter coffee by its smell."],
      tnagar: ["T. Nagar", "தி. நகர்", "600017", "Ranganathan Street is a full-body workout.", "You go for one blouse piece and return with a mixie, six sarees and a steel dabba. The crowd is not a problem, it is the atmosphere."],
      adyar: ["Adyar", "அடையாறு", "600020", "Banyan trees and old money.", "Quiet roads, big trees and a bakery you defend like family. You say “it was so peaceful before” about a place that still is."],
      annanagar: ["Anna Nagar", "அண்ணா நகர்", "600040", "Tower Park, and a grid that makes sense.", "Numbered streets, wide avenues and an evening walk with a tower in it. You find the rest of the city “a bit unplanned”."],
      velachery: ["Velachery", "வேளச்சேரி", "600042", "Dry for ten months. A lake for two.", "Great flat, great mall, great connectivity. Every November you read the forecast like a fisherman and move the car to the flyover."],
      besant: ["Besant Nagar", "பெசன்ட் நகர்", "600090", "Bessie. The beach is the living room.", "Your evening is Elliot’s Beach, a cone of sundal and a cafe you call “our place”. You own more linen than is strictly necessary."],
      nungambakkam: ["Nungambakkam", "நுங்கம்பாக்கம்", "600034", "Where the city dresses up.", "Boutiques, bistros and a road everyone still calls by its old name. Your “quick coffee” always becomes dinner."],
      tambaram: ["Tambaram", "தாம்பரம்", "600045", "Gateway to the city, says Tambaram.", "You board the train while it is empty and watch everyone else fight. The city thinks you live far. You think the city is far."],
      omr: ["Sholinganallur", "சோழிங்கநல்லூர்", "600119", "OMR. Tech park, toll, tower.", "Your day is one long straight road with a food court at each end. You say “ECR is right there” and go twice a year."],
      triplicane: ["Triplicane", "திருவல்லிக்கேணி", "600005", "Mansions, messes and Marina.", "Bachelor mansion, full meals at the mess, cricket near Chepauk, the beach in walking distance. You need nothing else and say so."]
    } },
    pnq: { name: "Pune", lang: "mr", late: "It is past 1 pm, the city is napping. It has answered.", places: {
      kp: ["Koregaon Park", "कोरेगाव पार्क", "411001", "Lane number as a lifestyle.", "Leafy lanes, loud brunches and a bakery queue you pretend not to mind. You say “Lane 6” like the whole country knows."],
      kothrud: ["Kothrud", "कोथरूड", "411038", "Proper Pune, with parking.", "A class for everything: music, maths, abacus, German. The tekdi is your gym and you have opinions on everyone else’s misal."],
      baner: ["Baner", "बाणेर", "411045", "A new cafe every Tuesday.", "High street, high rise, high rent. You moved for the office and stayed for the breweries."],
      hinjewadi: ["Hinjawadi", "हिंजवडी", "411057", "Phase 1, Phase 2, Phase patience.", "One road in, one road out and two lakh people on it. You know the exact minute to leave so that you lose only one hour."],
      viman: ["Viman Nagar", "विमान नगर", "411014", "Ten minutes to the airport, and it shows.", "Malls, students and a boarding pass always in your wallet. You pick up everybody’s parents from the airport."],
      sadashiv: ["Sadashiv Peth", "सदाशिव पेठ", "411030", "Closed 1 to 4. Do not knock.", "You have a signboard with rules and you enforce them. Bakarwadi, misal and opinions, all served sharp."],
      aundh: ["Aundh", "औंध", "411007", "Old Pune manners, new Pune prices.", "Wide roads, retired colonels and a market that has everything. You are five minutes from Baner and want that on record."],
      hadapsar: ["Hadapsar", "हडपसर", "411028", "A township with its own weather.", "School, mall, office park and flyover, all inside the township. You have not been to the old city since that wedding."],
      camp: ["Camp", "कॅम्प", "411001", "MG Road, bun maska, old charm.", "Bakeries from another century, Sunday walks on MG Road and a tailor who knew your grandfather. You say “Cantonment” when feeling formal."],
      pimpri: ["Pimpri-Chinchwad", "पिंपरी-चिंचवड", "411018", "Not Pune, says Pune. Better roads, says PCMC.", "Factories, flyovers and the best planned roads in the district. You say “PCMC” with the pride of a separate nation."]
    } }
  };

  // ---------- map data ----------
  // Hand-drawn from approximate real coordinates (latitude,longitude). Lines are simplified: good to a few hundred metres, not survey grade.
  // box = [south, north, west, east]. pos = locality: [lat, lon, optional patch radius in km for sprawling areas].
  // roads: [weight, points] where 2 is a highway or ring road. lakes and green: [lat, lon, radius east-west km, radius north-south km, tilt degrees].
  // marks: [label, lat, lon, side] with side l/r/u/d for where the label sits.
  const GEO = {
    blr: {
      box: [12.80, 13.12, 77.46, 77.78], hub: [12.9767, 77.5713],
      pos: { indiranagar: [12.9725, 77.641], koramangala: [12.9352, 77.6245], whitefield: [12.9698, 77.75, 1.5], jayanagar: [12.928, 77.5835], malleshwaram: [13.003, 77.57],
        hsr: [12.912, 77.642], ecity: [12.848, 77.664, 1.5], basavanagudi: [12.9425, 77.5735], hebbal: [13.038, 77.594], marathahalli: [12.956, 77.7] },
      easy: ['whitefield', 'ecity', 'hebbal', 'indiranagar', 'jayanagar'], hard: ['koramangala', 'hsr', 'marathahalli', 'malleshwaram', 'basavanagudi'],
      lakes: [[12.983, 77.62, 0.45, 0.6, 0], [12.935, 77.665, 1.7, 0.7, 20], [12.945, 77.738, 1.1, 0.5, -20], [13.046, 77.586, 0.5, 0.4, 0], [13.009, 77.574, 0.2, 0.4, 0], [12.906, 77.615, 0.45, 0.6, 0], [12.921, 77.64, 0.4, 0.3, 0], [13.08, 77.61, 0.4, 0.7, 0], [13.045, 77.612, 0.35, 0.3, 0], [12.875, 77.60, 0.5, 0.35, 0], [12.9, 77.578, 0.3, 0.4, 0]],
      rivers: [],
      green: [[12.9507, 77.5848, 0.55, 0.6, 0], [12.976, 77.594, 0.7, 0.5, 0], [12.80, 77.575, 3, 1.6, 0], [13.07, 77.57, 1.3, 0.9, 0]],
      roads: [
        [2, '13.043,77.592 13.045,77.620 13.036,77.640 13.022,77.652 13.005,77.662 12.996,77.670 12.988,77.688 12.975,77.698 12.957,77.701 12.940,77.697 12.928,77.682 12.922,77.668 12.923,77.650 12.9177,77.6238 12.9165,77.610 12.9166,77.5997 12.9155,77.5735 12.917,77.562 12.926,77.548 12.935,77.535 12.943,77.526 12.960,77.513 12.985,77.518 13.010,77.527 13.028,77.540 13.040,77.556 13.042,77.575 13.043,77.592'],
        [2, '12.964,77.604 12.944,77.609 12.925,77.618 12.9177,77.6238 12.902,77.628 12.888,77.640 12.878,77.647 12.848,77.665 12.80,77.70'],
        [2, '12.984,77.585 13.014,77.583 13.043,77.592 13.10,77.597 13.12,77.61'],
        [2, '12.978,77.572 13.000,77.557 13.023,77.551 13.028,77.540 13.040,77.520 13.06,77.48'],
        [1, '12.963,77.566 12.953,77.545 12.943,77.526 12.915,77.485 12.90,77.46'],
        [1, '12.977,77.618 12.985,77.640 12.992,77.655 12.996,77.669 13.005,77.69 13.02,77.74 13.03,77.78'],
        [1, '12.963,77.627 12.961,77.638 12.958,77.665 12.956,77.701 12.956,77.715 12.957,77.732 12.970,77.750'],
        [1, '12.945,77.600 12.9166,77.5997 12.88,77.597 12.80,77.58'],
        [1, '12.9155,77.5735 12.89,77.563 12.85,77.535 12.80,77.50'],
        [1, '12.925,77.635 12.921,77.666 12.90,77.70 12.87,77.76'],
        [1, '13.045,77.475 12.99,77.475 12.94,77.49 12.895,77.52 12.865,77.565 12.855,77.61 12.848,77.66']
      ],
      rail: ['12.918,77.484 12.9767,77.5713 12.9936,77.598 12.9907,77.652 13.0005,77.675 12.995,77.761', '12.9767,77.5713 13.023,77.551 13.06,77.50'],
      metro: [
        ['#8e3fa8', '12.907,77.476 12.9145,77.4875 12.9415,77.525 12.9465,77.530 12.962,77.5335 12.9708,77.5373 12.9755,77.5555 12.9757,77.5728 12.9796,77.5927 12.9755,77.6068 12.973,77.617 12.9765,77.6265 12.9783,77.6387 12.9858,77.6449 12.9907,77.6525 12.9998,77.677 12.9965,77.692 12.9885,77.7115 12.9875,77.738 12.9955,77.758'],
        ['#2e9e4f', '13.048,77.500 13.0365,77.5253 13.0285,77.540 13.0232,77.550 13.008,77.5565 13.0005,77.5497 12.9965,77.563 12.9905,77.5705 12.9757,77.5728 12.961,77.5745 12.9505,77.5737 12.9465,77.580 12.9385,77.580 12.9295,77.5802 12.9215,77.5802 12.9152,77.5736 12.896,77.5701 12.8795,77.5625 12.862,77.530'],
        ['#d9a400', '12.9215,77.5802 12.917,77.588 12.9166,77.5997 12.9165,77.6103 12.9172,77.6225 12.907,77.6265 12.889,77.640 12.871,77.652 12.8465,77.6715 12.817,77.695']
      ],
      marks: [['Silk Board', 12.9177, 77.6238, 'l'], ['Majestic', 12.9767, 77.5713, 'l'], ['Lalbagh', 12.9507, 77.5848, 'l'], ['MG Road', 12.9756, 77.6068, 'u'], ['Tin Factory', 12.9966, 77.669, 'u'], ['Airport, 25 km', 13.105, 77.6, 'r']]
    },
    mum: {
      box: [18.89, 19.26, 72.76, 73.06], hub: [19.0653, 72.8793],
      pos: { bandra: [19.058, 72.831], andheri: [19.1197, 72.8464], dadar: [19.019, 72.843], powai: [19.118, 72.907], borivali: [19.2291, 72.8573], thane: [19.19, 72.973, 1.2],
        chembur: [19.057, 72.899], colaba: [18.914, 72.823], ghatkopar: [19.086, 72.9085], parel: [18.9965, 72.83] },
      easy: ['colaba', 'bandra', 'andheri', 'borivali', 'thane'], hard: ['dadar', 'parel', 'chembur', 'ghatkopar', 'powai'],
      land: [
        // Mumbai island and Salsette: west coast south to north, then back down the Thane Creek side
        '18.893,72.809 18.905,72.811 18.914,72.8125 18.925,72.820 18.940,72.8225 18.954,72.8135 18.950,72.803 18.9445,72.794 18.955,72.796 18.966,72.801 18.980,72.810 18.992,72.813 19.012,72.814 19.0235,72.8165 19.018,72.826 19.027,72.836 19.040,72.839 19.047,72.834 19.0445,72.824 19.0418,72.8185 19.050,72.819 19.066,72.8215 19.085,72.825 19.10,72.8255 19.13,72.812 19.141,72.804 19.132,72.795 19.155,72.787 19.177,72.794 19.197,72.797 19.215,72.787 19.241,72.780 19.27,72.777 19.40,72.77 19.40,72.995 19.26,72.992 19.20,72.988 19.18,72.983 19.165,72.976 19.150,72.972 19.135,72.965 19.125,72.956 19.10,72.947 19.08,72.94 19.060,72.948 19.04,72.955 19.02,72.948 19.00,72.93 19.003,72.90 18.998,72.866 18.965,72.850 18.937,72.845 18.922,72.836 18.911,72.828 18.90,72.817',
        // the mainland across Thane Creek (Navi Mumbai)
        '19.40,73.005 19.26,73.003 19.20,72.998 19.155,72.992 19.12,72.997 19.10,72.997 19.07,72.988 19.03,73.005 19.00,73.03 18.97,73.03 18.97,73.0 18.95,72.955 18.92,72.94 18.80,72.93 18.80,73.30 19.40,73.30',
        '18.968,72.928 18.966,72.936 18.960,72.936 18.958,72.928 18.962,72.924'
      ],
      lakes: [[19.127, 72.905, 0.9, 0.55, 20], [19.15, 72.91, 0.9, 1.4, 0], [19.19, 72.917, 0.5, 0.9, 0], [19.1931, 72.9752, 0.15, 0.2, 0]],
      rivers: [],
      green: [[19.205, 72.915, 3.6, 5.2, 0], [19.15, 72.88, 1.4, 1.2, 0]],
      roads: [
        [2, '19.056,72.846 19.081,72.852 19.10,72.855 19.118,72.857 19.137,72.857 19.165,72.859 19.187,72.861 19.207,72.866 19.23,72.866 19.26,72.870'],
        [2, '19.042,72.867 19.06,72.885 19.078,72.912 19.108,72.935 19.13,72.942 19.165,72.965 19.188,72.963 19.215,72.978 19.26,72.985'],
        [2, '19.047,72.826 19.036,72.8165 19.024,72.8145 19.015,72.817'],
        [2, '19.042,72.867 19.05,72.895 19.05,72.93 19.062,72.965 19.07,72.995 19.045,73.03 19.03,73.06'],
        [1, '18.926,72.822 18.944,72.8235 18.954,72.8155 18.968,72.807 18.978,72.811 19.0,72.8145 19.015,72.817'],
        [1, '18.945,72.840 18.975,72.848 19.0,72.858 19.02,72.875 19.045,72.895 19.06,72.92'],
        [1, '19.137,72.857 19.13,72.875 19.122,72.905 19.117,72.922 19.115,72.938'],
        [1, '19.056,72.846 19.045,72.855 19.042,72.867'],
        [1, '19.215,72.978 19.255,72.97 19.27,72.96'],
        [1, '19.20,72.998 19.155,73.0 19.12,73.005 19.075,73.015 19.02,73.04']
      ],
      rail: [
        '18.9353,72.8273 18.945,72.8235 18.952,72.819 18.963,72.816 18.969,72.8194 18.982,72.824 18.9957,72.8303 19.008,72.836 19.0186,72.8432 19.028,72.847 19.040,72.847 19.0551,72.8401 19.069,72.840 19.082,72.842 19.0995,72.844 19.1197,72.8464 19.136,72.849 19.1645,72.849 19.187,72.849 19.204,72.852 19.2291,72.8573 19.25,72.859 19.27,72.86',
        '18.9398,72.8355 18.951,72.838 18.961,72.839 18.9764,72.8327 18.994,72.833 19.009,72.838 19.0186,72.8445 19.027,72.850 19.047,72.863 19.0653,72.8793 19.079,72.897 19.0861,72.909 19.1123,72.9283 19.1295,72.928 19.1439,72.9388 19.155,72.947 19.172,72.956 19.1846,72.971 19.196,72.995 19.215,73.01',
        '18.9398,72.8355 18.962,72.843 18.977,72.844 18.986,72.843 18.9985,72.855 19.0162,72.859 19.038,72.864 19.051,72.869 19.0653,72.8793 19.066,72.890 19.0626,72.9011 19.055,72.915 19.048,72.932 19.058,72.965 19.063,72.999 19.065,73.01 19.03,73.04'
      ],
      metro: [['#2a7de1', '19.131,72.816 19.1275,72.830 19.1205,72.848 19.117,72.857 19.108,72.880 19.103,72.888 19.096,72.897 19.087,72.908']],
      marks: [['Gateway', 18.922, 72.8347, 'r'], ['CSMT', 18.9398, 72.8355, 'r'], ['Sea Link', 19.03, 72.8155, 'l'], ['Airport', 19.0974, 72.8745, 'r'], ['National Park', 19.222, 72.915, 'u'], ['Juhu Beach', 19.1, 72.8255, 'l']]
    },
    del: {
      box: [28.42, 28.78, 76.98, 77.40], hub: [28.598, 77.222],
      pos: { hauzkhas: [28.552, 77.196], cp: [28.6318, 77.218], karolbagh: [28.647, 77.19], lajpat: [28.5688, 77.2408], dwarka: [28.582, 77.052, 2], rohini: [28.718, 77.115, 2], saket: [28.5244, 77.212],
        chandni: [28.6535, 77.231], gurgaon: [28.4724, 77.0722, 2.5], noida: [28.5705, 77.3229, 1.5] },
      easy: ['cp', 'chandni', 'gurgaon', 'noida', 'dwarka'], hard: ['hauzkhas', 'saket', 'lajpat', 'karolbagh', 'rohini'],
      lakes: [[28.557, 77.309, 0.5, 0.9, 0]],
      rivers: [['28.80,77.21 28.745,77.225 28.712,77.232 28.685,77.235 28.668,77.240 28.645,77.252 28.628,77.255 28.605,77.262 28.585,77.272 28.565,77.292 28.547,77.308 28.52,77.325 28.48,77.335 28.44,77.35 28.40,77.365', 4]],
      green: [[28.61, 77.175, 1.2, 2.5, 0], [28.69, 77.215, 0.5, 1.3, 0], [28.53, 77.17, 1.3, 1.2, 0], [28.465, 77.23, 3, 2.2, 0], [28.485, 77.11, 1.2, 1, 0]],
      roads: [
        [2, '28.707,77.178 28.704,77.224 28.668,77.232 28.645,77.25 28.628,77.251 28.60,77.256 28.589,77.257 28.573,77.259 28.565,77.238 28.567,77.21 28.575,77.185 28.592,77.162 28.612,77.148 28.63,77.138 28.65,77.125 28.67,77.13 28.69,77.15 28.707,77.178'],
        [1, '28.548,77.252 28.540,77.228 28.544,77.205 28.547,77.19 28.557,77.165 28.575,77.125 28.62,77.09 28.638,77.073 28.679,77.093 28.703,77.131 28.737,77.160 28.72,77.20 28.71,77.225'],
        [2, '28.592,77.162 28.565,77.135 28.545,77.125 28.51,77.10 28.497,77.088 28.4724,77.0722 28.462,77.05 28.445,77.037 28.43,77.015 28.40,76.98'],
        [1, '28.707,77.178 28.737,77.16 28.80,77.13'],
        [2, '28.573,77.259 28.578,77.29 28.575,77.315 28.555,77.325 28.52,77.365 28.48,77.40'],
        [1, '28.589,77.257 28.618,77.28 28.625,77.32 28.635,77.37 28.64,77.42'],
        [1, '28.573,77.259 28.535,77.28 28.493,77.303 28.40,77.31'],
        [1, '28.52,77.186 28.495,77.15 28.481,77.093 28.4724,77.0722']
      ],
      rail: [],
      metro: [
        ['#d9a400', '28.7453,77.1375 28.73,77.15 28.726,77.163 28.7068,77.1806 28.703,77.194 28.6955,77.2145 28.677,77.225 28.6675,77.2282 28.658,77.2301 28.643,77.222 28.6327,77.2193 28.6149,77.2119 28.597,77.211 28.5745,77.2092 28.5599,77.2068 28.5433,77.2066 28.5281,77.2054 28.5206,77.2014 28.5131,77.1864 28.499,77.161 28.481,77.126 28.4813,77.093 28.4722,77.0724 28.4593,77.0727'],
        ['#2a6fdb', '28.5519,77.0586 28.5657,77.067 28.581,77.057 28.592,77.0405 28.602,77.026 28.6155,77.022 28.619,77.033 28.6215,77.056 28.6285,77.0758 28.6365,77.0965 28.649,77.1227 28.658,77.143 28.6515,77.158 28.6425,77.178 28.644,77.1885 28.644,77.20 28.6327,77.2193 28.6259,77.2338 28.6205,77.25 28.6233,77.2679 28.618,77.2795 28.604,77.289 28.589,77.302 28.578,77.3175 28.5708,77.3261 28.564,77.3343 28.5747,77.356 28.586,77.373 28.628,77.375'],
        ['#d8342c', '28.7208,77.1071 28.715,77.1154 28.7073,77.126 28.698,77.14 28.6957,77.1526 28.682,77.165 28.673,77.17 28.667,77.199 28.667,77.216 28.6675,77.2282 28.668,77.25 28.672,77.278 28.6734,77.2893 28.676,77.321 28.67,77.36 28.673,77.42'],
        ['#8e3fa8', '28.6675,77.2282 28.657,77.2365 28.64,77.24 28.6282,77.241 28.6259,77.2338 28.6149,77.2119 28.602,77.228 28.584,77.238 28.5708,77.2365 28.555,77.242 28.5519,77.2513 28.544,77.264 28.529,77.288 28.502,77.299 28.4932,77.303 28.40,77.312']
      ],
      stations: [['Rajiv Chowk', 28.6327, 77.2193], ['Kashmere Gate', 28.6675, 77.2282], ['Chandni Chowk', 28.658, 77.2301], ['Central Secretariat', 28.6149, 77.2119], ['INA', 28.5745, 77.2092], ['Green Park', 28.5599, 77.2068],
        ['Hauz Khas', 28.5433, 77.2066], ['Malviya Nagar', 28.5281, 77.2054], ['Saket', 28.5206, 77.2014], ['Qutab Minar', 28.5131, 77.1864], ['Sikanderpur', 28.4813, 77.093], ['IFFCO Chowk', 28.4722, 77.0724],
        ['Millennium City Centre', 28.4593, 77.0727], ['Vishwavidyalaya', 28.6955, 77.2145], ['Azadpur', 28.7068, 77.1806], ['Samaypur Badli', 28.7453, 77.1375], ['Dwarka Sector 21', 28.5519, 77.0586], ['Janakpuri West', 28.6285, 77.0758],
        ['Rajouri Garden', 28.649, 77.1227], ['Karol Bagh', 28.644, 77.1885], ['Mandi House', 28.6259, 77.2338], ['Yamuna Bank', 28.6233, 77.2679], ['Noida Sector 18', 28.5708, 77.3261], ['Botanical Garden', 28.564, 77.3343],
        ['Noida City Centre', 28.5747, 77.356], ['Rithala', 28.7208, 77.1071], ['Rohini West', 28.715, 77.1154], ['Netaji Subhash Place', 28.6957, 77.1526], ['Shahdara', 28.6734, 77.2893], ['Lajpat Nagar', 28.5708, 77.2365],
        ['Nehru Place', 28.5519, 77.2513], ['Badarpur Border', 28.4932, 77.303], ['ITO', 28.6282, 77.241]],
      stFor: { hauzkhas: 'Hauz Khas', cp: 'Rajiv Chowk', karolbagh: 'Karol Bagh', lajpat: 'Lajpat Nagar', dwarka: 'Dwarka Sector 21', rohini: 'Rohini West', saket: 'Saket', chandni: 'Chandni Chowk', gurgaon: 'IFFCO Chowk', noida: 'Noida Sector 18' },
      marks: [['India Gate', 28.6129, 77.2295, 'l'], ['Red Fort', 28.6562, 77.241, 'r'], ['Qutub Minar', 28.5245, 77.1855, 'l'], ['IGI Airport', 28.556, 77.09, 'u'], ['Akshardham', 28.6127, 77.2773, 'r']]
    },
    hyd: {
      box: [17.30, 17.55, 78.31, 78.56], hub: [17.418, 78.456],
      pos: { banjara: [17.414, 78.439], jubilee: [17.4305, 78.409], gachibowli: [17.442, 78.3505], madhapur: [17.445, 78.3915], kukatpally: [17.493, 78.402], secunderabad: [17.44, 78.4988],
        charminar: [17.3616, 78.4747], ameerpet: [17.4375, 78.4483], kondapur: [17.46, 78.368], himayatnagar: [17.403, 78.486] },
      easy: ['charminar', 'secunderabad', 'gachibowli', 'banjara', 'kukatpally'], hard: ['jubilee', 'madhapur', 'kondapur', 'ameerpet', 'himayatnagar'],
      lakes: [[17.4239, 78.4738, 0.95, 1.25, 0], [17.43, 78.3895, 0.3, 0.55, 20], [17.345, 78.435, 0.9, 0.8, 0], [17.325, 78.37, 2.2, 1.2, 0]],
      rivers: [['17.36,78.31 17.372,78.36 17.371,78.43 17.372,78.475 17.375,78.50 17.38,78.53 17.385,78.58', 3]],
      green: [[17.42, 78.42, 0.85, 0.85, 0], [17.383, 78.401, 0.55, 0.5, 0], [17.4135, 78.5287, 1.2, 1.0, 0], [17.458, 78.33, 1.2, 1.1, 0]],
      roads: [
        [2, '17.52,78.30 17.497,78.357 17.493,78.392 17.485,78.41 17.469,78.425 17.455,78.435 17.437,78.448 17.427,78.451 17.412,78.461 17.404,78.465 17.392,78.47 17.385,78.483 17.375,78.50 17.369,78.526 17.349,78.548 17.33,78.57'],
        [2, '17.32,78.42 17.345,78.395 17.36,78.37 17.39,78.352 17.42,78.34 17.445,78.325 17.47,78.30'],
        [1, '17.395,78.44 17.399,78.415 17.405,78.395 17.44,78.355 17.47,78.335 17.49,78.31'],
        [1, '17.427,78.451 17.412,78.44 17.4266,78.4156 17.448,78.392 17.45,78.381 17.46,78.367 17.48,78.36 17.497,78.357'],
        [1, '17.427,78.451 17.437,78.455 17.444,78.462 17.443,78.486 17.44,78.499 17.428,78.53 17.40,78.56'],
        [1, '17.404,78.465 17.41,78.475 17.425,78.486 17.44,78.499'],
        [1, '17.395,78.44 17.37,78.43 17.33,78.43 17.30,78.42'],
        [1, '17.385,78.483 17.3616,78.4747 17.33,78.47']
      ],
      rail: [],
      metro: [
        ['#d8342c', '17.4965,78.372 17.493,78.392 17.485,78.41 17.469,78.425 17.455,78.435 17.4358,78.4447 17.427,78.451 17.4118,78.462 17.404,78.465 17.392,78.468 17.378,78.486 17.375,78.50 17.3706,78.5251 17.349,78.548'],
        ['#2a6fdb', '17.442,78.377 17.449,78.382 17.438,78.397 17.4266,78.4156 17.434,78.428 17.4358,78.4447 17.4375,78.457 17.444,78.47 17.4435,78.486 17.436,78.505 17.428,78.53 17.40,78.555'],
        ['#2e9e4f', '17.4488,78.4965 17.44,78.497 17.405,78.497 17.385,78.49 17.378,78.486']
      ],
      marks: [['Hussain Sagar', 17.4239, 78.4738, 'd'], ['Golconda Fort', 17.3833, 78.4011, 'd'], ['HITEC City', 17.4504, 78.381, 'u'], ['Osmania Univ', 17.4135, 78.5287, 'd'], ['Airport, 20 km', 17.315, 78.43, 'r']]
    },
    maa: {
      box: [12.87, 13.14, 80.08, 80.33], hub: [13.0827, 80.2757],
      pos: { mylapore: [13.0328, 80.2695], tnagar: [13.041, 80.2337], adyar: [13.0065, 80.2575], annanagar: [13.086, 80.212], velachery: [12.9765, 80.221], besant: [13.0, 80.2675],
        nungambakkam: [13.061, 80.2415], tambaram: [12.9255, 80.118, 1], omr: [12.8995, 80.229], triplicane: [13.0595, 80.2755] },
      easy: ['tnagar', 'annanagar', 'tambaram', 'besant', 'omr'], hard: ['mylapore', 'triplicane', 'nungambakkam', 'adyar', 'velachery'],
      land: ['13.40,80.32 13.14,80.303 13.115,80.299 13.105,80.3015 13.088,80.2985 13.075,80.2905 13.060,80.2845 13.045,80.2815 13.030,80.2795 13.014,80.2785 13.000,80.274 12.985,80.2675 12.965,80.2635 12.945,80.2605 12.92,80.257 12.90,80.254 12.87,80.25 12.60,80.22 12.60,79.60 13.40,79.60'],
      lakes: [[12.9365, 80.2246, 1.2, 2.0, 0], [13.035, 80.155, 0.6, 0.8, 0]],
      rivers: [['13.068,80.288 13.075,80.27 13.073,80.26 13.074,80.243 13.072,80.223 13.075,80.198 13.07,80.16 13.06,80.10 13.055,80.04', 2.5], ['13.0135,80.278 13.0155,80.259 13.019,80.243 13.021,80.228 13.03,80.21 13.018,80.19 13.01,80.17 12.995,80.14 12.97,80.10 12.96,80.04', 3]],
      green: [[13.003, 80.235, 1.2, 0.9, 0], [12.93, 80.17, 1.1, 1.1, 0]],
      roads: [
        [2, '13.079,80.28 13.068,80.272 13.064,80.266 13.057,80.256 13.052,80.2505 13.042,80.247 13.03,80.24 13.022,80.228 13.015,80.223 13.0085,80.213 13.007,80.203 12.987,80.176 12.968,80.15 12.951,80.14 12.925,80.119 12.905,80.097 12.87,80.08'],
        [2, '13.0065,80.247 12.99,80.249 12.965,80.246 12.945,80.238 12.915,80.23 12.90,80.2275 12.87,80.226'],
        [1, '12.985,80.26 12.95,80.255 12.92,80.252 12.87,80.245'],
        [1, '13.105,80.215 13.07,80.203 13.05,80.212 13.035,80.212 13.02,80.205 13.007,80.203 12.99,80.205 12.978,80.22'],
        [1, '13.082,80.275 13.08,80.26 13.078,80.24 13.073,80.222 13.073,80.195 13.065,80.165 13.05,80.11 13.045,80.04'],
        [1, '12.91,80.10 12.97,80.125 13.035,80.145 13.065,80.16 13.10,80.16 13.14,80.17'],
        [1, '12.978,80.22 12.94,80.205 12.918,80.192 12.915,80.14 12.925,80.125'],
        [1, '13.0085,80.22 13.0065,80.247 13.0064,80.2575 13.0,80.268'],
        [1, '13.08,80.287 13.05,80.2805 13.032,80.2775 13.016,80.2755']
      ],
      rail: [
        '13.092,80.292 13.083,80.284 13.081,80.273 13.078,80.261 13.073,80.243 13.0645,80.233 13.052,80.227 13.038,80.23 13.0225,80.2265 13.0085,80.213 12.995,80.199 12.987,80.176 12.968,80.15 12.951,80.14 12.938,80.13 12.9258,80.118 12.90,80.095 12.87,80.07',
        '13.0827,80.2757 13.10,80.27 13.108,80.245 13.11,80.21 13.115,80.155 13.12,80.04'
      ],
      metro: [['#2a6fdb', '13.092,80.292 13.083,80.284 13.074,80.273 13.0645,80.281 13.057,80.2805 13.046,80.279 13.035,80.268 13.027,80.264 13.022,80.259 13.016,80.249 13.006,80.249 12.997,80.25 12.987,80.252 12.977,80.243 12.971,80.234 12.978,80.223']],
      marks: [['Marina Beach', 13.052, 80.2835, 'r'], ['Central', 13.0827, 80.2757, 'l'], ['Airport', 12.9941, 80.1709, 'l'], ['Guindy', 13.0085, 80.213, 'l'], ['Koyambedu', 13.0685, 80.204, 'l']]
    },
    pnq: {
      box: [18.43, 18.68, 73.70, 73.97], hub: [18.524, 73.866],
      pos: { kp: [18.5366, 73.8937], kothrud: [18.5074, 73.8067], baner: [18.559, 73.7855], hinjewadi: [18.592, 73.7385, 1.2], viman: [18.569, 73.914], sadashiv: [18.5105, 73.8495],
        aundh: [18.56, 73.809], hadapsar: [18.503, 73.934, 1], camp: [18.515, 73.879], pimpri: [18.626, 73.8, 1.5] },
      easy: ['hinjewadi', 'pimpri', 'hadapsar', 'kothrud', 'kp'], hard: ['baner', 'aundh', 'viman', 'sadashiv', 'camp'],
      lakes: [[18.535, 73.785, 0.5, 0.3, 0], [18.44, 73.765, 1.4, 0.5, 30]],
      rivers: [['18.60,73.68 18.585,73.74 18.578,73.77 18.568,73.795 18.568,73.815 18.573,73.833 18.565,73.85 18.553,73.863 18.541,73.865 18.531,73.861', 3],
        ['18.44,73.775 18.465,73.80 18.487,73.822 18.50,73.835 18.513,73.842 18.521,73.851 18.531,73.861', 2.5],
        ['18.531,73.861 18.5385,73.875 18.542,73.888 18.548,73.905 18.541,73.925 18.535,73.945 18.53,73.99', 3.5],
        ['18.655,73.73 18.64,73.765 18.627,73.785 18.612,73.805 18.595,73.82 18.578,73.83 18.573,73.833', 2]],
      green: [[18.525, 73.82, 1.1, 1.5, 0], [18.4973, 73.8469, 0.35, 0.35, 0], [18.482, 73.85, 0.7, 0.7, 0], [18.50, 73.765, 1.4, 1.3, 0], [18.44, 73.86, 2.2, 0.8, 0], [18.60, 73.87, 1.4, 1, 0]],
      roads: [
        [2, '18.70,73.72 18.65,73.74 18.598,73.763 18.575,73.772 18.555,73.78 18.535,73.782 18.507,73.79 18.48,73.80 18.457,73.823 18.44,73.85 18.41,73.87'],
        [2, '18.530,73.851 18.548,73.843 18.563,73.842 18.573,73.833 18.582,73.83 18.603,73.82 18.623,73.802 18.64,73.79 18.648,73.775 18.655,73.77 18.70,73.72'],
        [2, '18.531,73.868 18.547,73.888 18.555,73.90 18.563,73.913 18.563,73.935 18.58,73.99'],
        [2, '18.5018,73.8636 18.50,73.885 18.505,73.90 18.503,73.928 18.495,73.95 18.49,73.99'],
        [1, '18.5018,73.8636 18.48,73.858 18.4529,73.8652 18.41,73.865'],
        [1, '18.5155,73.842 18.508,73.83 18.5073,73.807 18.485,73.80'],
        [1, '18.508,73.83 18.507,73.805 18.507,73.79 18.505,73.74 18.505,73.68'],
        [1, '18.530,73.851 18.5523,73.8246 18.559,73.787 18.573,73.772'],
        [1, '18.5523,73.8246 18.561,73.808 18.58,73.79 18.598,73.763 18.5928,73.738 18.585,73.70'],
        [1, '18.547,73.888 18.565,73.895 18.58,73.915']
      ],
      rail: ['18.70,73.70 18.648,73.77 18.64,73.79 18.6232,73.802 18.605,73.817 18.582,73.832 18.563,73.841 18.532,73.852 18.5289,73.8744 18.527,73.895 18.52,73.93 18.51,73.99'],
      metro: [
        ['#8e3fa8', '18.629,73.803 18.618,73.812 18.607,73.818 18.59,73.826 18.582,73.832 18.572,73.836 18.562,73.843 18.55,73.845 18.532,73.85 18.528,73.857 18.519,73.857 18.511,73.857 18.5018,73.862'],
        ['#18a5b8', '18.507,73.805 18.509,73.82 18.508,73.829 18.512,73.838 18.516,73.842 18.523,73.853 18.528,73.857 18.529,73.866 18.529,73.873 18.533,73.878 18.540,73.884 18.546,73.888 18.548,73.902 18.558,73.911']
      ],
      marks: [['Shaniwar Wada', 18.5195, 73.8553, 'l'], ['Pune Station', 18.5289, 73.8744, 'u'], ['Airport', 18.5822, 73.9197, 'u'], ['University', 18.5523, 73.8246, 'u'], ['Katraj', 18.4529, 73.8652, 'r']]
    }
  };

  const LINE = s => s.trim().split(/\s+/).map(p => p.split(',').map(Number));
  const CITY = {};
  Object.keys(GEO).forEach(id => {
    const g = GEO[id], t = TXT[id], places = {};
    Object.keys(g.pos).forEach(k => { const p = t.places[k], q = g.pos[k]; places[k] = { key: k, name: p[0], script: p[1], pin: p[2], tag: p[3], roast: p[4], lat: q[0], lon: q[1], r: q[2] || 0 }; });
    CITY[id] = { id, name: t.name, lang: t.lang, late: t.late, places, box: g.box, hub: g.hub, easy: g.easy, hard: g.hard,
      land: (g.land || []).map(LINE), lakes: g.lakes || [], rivers: (g.rivers || []).map(r => [LINE(r[0]), r[1]]), green: g.green || [],
      roads: g.roads.map(r => [r[0], LINE(r[1])]), rail: (g.rail || []).map(LINE), metro: (g.metro || []).map(m => [m[0], LINE(m[1])]),
      stations: g.stations || [], stFor: g.stFor || {}, marks: g.marks || [], coastal: !!g.land };
  });

  // Level names and the one-line twist. Numbers live in config.levels.
  const LEVELS = [
    ['Famous Five', 'Drag the pin to where the order goes. The scooter follows. Press DROP when it gets there.'],
    ['Silk Board Special', 'Red jams crawl along the big roads. Ride through one and the scooter crawls too.'],
    ['Signboards Washed Off', 'The monsoon took the landmark labels. Only the coast and the rail lines are left to go by.'],
    ['Double Order', 'Two parcels, one clock. Drop both, in any order.'],
    ['Winter Smog', 'Thick clouds drift over the map. Your headlight clears a small patch.'],
    ['Metro Pe Milo', 'The customer wants to meet at the metro. Drop on the right station dot.'],
    ['Night Shift', 'After dark you only see what the headlight shows.'],
    ['Bhaiya, Wrong Location', 'Half way there the customer calls and changes the address.'],
    ['Map Ghoom Gaya', 'The phone is sideways. The sea is at the bottom and north is on the right.'],
    ['Waterlogged', 'Flooded patches block the way. Ride around them.'],
    ['Rasta Maps Offline', 'No roads loaded. Rivers, hills and the rail line are all you get.'],
    ['Last Shift', 'Night, jams and double orders, all at once.']
  ];
  const SHORT = { blr: 'Blr', mum: 'Mum', del: 'Delhi', hyd: 'Hyd', maa: 'Chn', pnq: 'Pune' };
  const MODTXT = { traffic: 'Jams on the big roads', fog: 'Smog clouds', nolabels: 'No landmark labels', night: 'Night map', rot: 'Map turned sideways' };

  // [title, note] from three stars down to none. {L} is the city.
  const TITLES = [
    ['Pakka {L}', 'No doubt at all. You could give directions here with your eyes closed.'],
    ['Mostly {L}', 'A strong round. One or two pins gave away your other life.'],
    ['{L}, Swalpa Adjust', 'You get around here, but the rider had to call twice.'],
    ['Address Not Found, {L}', 'The parcels are still in the box. The customers are still on the phone.']
  ];
  const ENDLESS_TITLES = [['Raat Bhar Delivery Wala', 'The whole country on one tank of petrol. Take tomorrow off.'], ['Full Shift Rider', 'A solid shift. The app has run out of orders to throw at you.'], ['Part-Time Pilot', 'A few good drops, then the map won.'], ['Trainee Rider', 'Three wrong doors already. Keep the helmet on and try again.']];
  const BLIND = ['You did not even look at the map.', 'Dropped like a signal about to turn red.', 'Speed is for the highway. Look first.'];
  const CALLS = ['\u201cBhaiya, wrong location!\u201d', '\u201cSorry, actually I am at\u2026\u201d', '\u201cNot there. Come here.\u201d'];

  // Dukaan: id, name, what it does
  const UPS = [
    ['tips', 'Extra Smile', 'Tips are one and a half times bigger'],
    ['chai', 'Cutting Chai', 'More time on the clock for every drop'],
    ['engine', 'Tez Scooter', 'The scooter rides faster'],
    ['horn', 'Pom Pom Horn', 'Jams slow you down much less'],
    ['light', 'Fog Light', 'Bigger headlight at night, thinner smog'],
    ['gps', 'Rasta Maps Pro', 'A rough zone flashes at the start of every drop']
  ];
  // id, name, how to earn it; thresholds live in config.badges
  const BADGES = [
    ['first', 'Pehla Stamp', 'Earn your first stamp'],
    ['pakka', 'Pakka Local', 'Drop within {bull} km of the exact spot'],
    ['half', 'Aadha Sheher', '{half} stamps in one city'],
    ['poora', 'Poora Sheher', 'All ten stamps of one city'],
    ['hopper', 'City Hopper', 'Stamps in {hopper} cities'],
    ['all', 'Bharat Darshan', 'A stamp in every city'],
    ['streak', 'Roz Ka Customer', 'Play the daily drops {streak} days running'],
    ['night', 'Night Rider', '{endless} drops in one endless run'],
    ['champ', 'Sab Pata Hai', 'Clear all twelve levels']
  ];

  const KEY = 'g:locality:save', N = LEVELS.length, W = 360, H = 600;
  const num = (v, max) => (typeof v === 'number' && isFinite(v) && v > 0 ? Math.min(Math.floor(v), max) : 0);
  const list = v => (Array.isArray(v) ? v : []);
  const bag = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  const cityIds = () => Object.keys(CITY);
  // Saved progress, rebuilt field by field so missing, old or garbage values fall back to a fresh start.
  function load() {
    const C0 = KV.config.locality, o = bag(KV.store.get(KEY, null)), daily = bag(o.daily), life = bag(o.life);
    const s = { v: 2, lvl: KV.clamp(num(o.lvl, N) || 1, 1, N), stars: [], best: [], coins: num(o.coins, 99999), ups: {}, ach: {}, stamps: {}, tut: o.tut === true, done: o.done === true,
      endless: num(o.endless, 999999), life: { drops: num(life.drops, 999999), bulls: num(life.bulls, 999999) },
      daily: { date: typeof daily.date === 'string' ? daily.date.slice(0, 10) : '', best: num(daily.best, 99999), streak: num(daily.streak, 9999) } };
    const vs = bag(o.vs); s.vs = { city: CITY[vs.city] ? vs.city : s.lvl > 1 ? C0.levels[s.lvl - 1].city : 'blr', mask: num(vs.mask, 7) || 2, wins: {} }; RIVALS.forEach(b => { s.vs.wins[b.id] = num(bag(vs.wins)[b.id], 9999); });
    for (let i = 0; i < N; i++) { s.stars[i] = i < s.lvl ? num(list(o.stars)[i], 3) : 0; s.best[i] = i < s.lvl ? num(list(o.best)[i], 99999) : 0; }
    UPS.forEach(u => { s.ups[u[0]] = bag(o.ups)[u[0]] === true; });
    BADGES.forEach(a => { s.ach[a[0]] = bag(o.ach)[a[0]] === true; });
    cityIds().forEach(id => { s.stamps[id] = {}; Object.keys(CITY[id].places).forEach(k => { if (bag(bag(o.stamps)[id])[k] === true) s.stamps[id][k] = true; }); });
    return s;
  }
  let S = null, pending = null, live = null, openedLink = '';
  const save = () => KV.store.set(KEY, S);
  const state = () => S || (S = load());
  const totalStars = () => state().stars.reduce((a, b) => a + b, 0);
  const stampCount = id => Object.keys(state().stamps[id]).length;
  const allStamps = () => cityIds().reduce((t, id) => t + stampCount(id), 0);
  const started = () => { const s = state(); return s.tut || s.lvl > 1 || s.stars[0] > 0 || s.coins > 0 || allStamps() > 0; };
  const dayStr = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const today = () => dayStr(new Date());
  const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayStr(d); };
  function seeded(str) {
    let a = 2166136261; for (let i = 0; i < str.length; i++) { a ^= str.charCodeAt(i); a = Math.imul(a, 16777619); }
    return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function shuffled(arr, rnd) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const starRow = n => [0, 1, 2].map(i => '<i class="star' + (i < n ? ' on' : '') + '"></i>').join('');
  const kmTxt = k => (k < 10 ? k.toFixed(1) : String(Math.round(k))) + ' km';

  // ---------- projection and map painting ----------
  // Flat-earth projection is fine at city scale: km east and north of the box centre, turned by rot degrees, scaled to fit the rect.
  function projection(c, rot, rect) {
    const b = c.box, lat0 = (b[0] + b[1]) / 2, lon0 = (b[2] + b[3]) / 2, kx = 111.32 * Math.cos(lat0 * Math.PI / 180), ky = 110.57;
    const a = (rot || 0) * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), hw = (b[3] - b[2]) / 2 * kx, hh = (b[1] - b[0]) / 2 * ky;
    const ex = Math.abs(hw * ca) + Math.abs(hh * sa), ey = Math.abs(hw * sa) + Math.abs(hh * ca);
    const s = Math.min(rect.w / (2 * ex), rect.h / (2 * ey)), cx = rect.x + rect.w / 2, cy = rect.y + rect.h / 2;
    return { s, a, cx, cy, north: [-sa, -ca],
      P(lat, lon) { const x = (lon - lon0) * kx, y = (lat - lat0) * ky; return [cx + s * (x * ca - y * sa), cy - s * (x * sa + y * ca)]; },
      // screen offset (px) -> km east, km north
      km(dx, dy) { const xr = dx / s, yr = -dy / s; return [xr * ca + yr * sa, -xr * sa + yr * ca]; } };
  }
  const PAL = {
    day: { sea: '#58bfd0', land: '#f4e3b7', green: '#b6d38a', ink: '#06222a', road: '#fffaf0', hwy: '#f5b700', case: '#06222a', label: '#06222a', pill: 'rgba(255,241,207,.94)', mark: '#e8327c' },
    night: { sea: '#062f3d', land: '#0c2a33', green: '#113c33', ink: '#02141a', road: '#6f8587', hwy: '#b98a00', case: '#02141a', label: '#fff1cf', pill: 'rgba(6,34,42,.9)', mark: '#e8327c' }
  };
  function trace(g, pr, pts, smooth, close) {
    const q = pts.map(p => pr.P(p[0], p[1]));
    g.beginPath(); g.moveTo(q[0][0], q[0][1]);
    if (smooth && q.length > 2) {
      for (let i = 1; i < q.length - 1; i++) g.quadraticCurveTo(q[i][0], q[i][1], (q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2);
      g.lineTo(q[q.length - 1][0], q[q.length - 1][1]);
    } else for (let i = 1; i < q.length; i++) g.lineTo(q[i][0], q[i][1]);
    if (close) g.closePath();
  }
  function blob(g, pr, e) { const p = pr.P(e[0], e[1]); g.beginPath(); g.ellipse(p[0], p[1], Math.max(1.5, e[2] * pr.s), Math.max(1.5, e[3] * pr.s), -(pr.a + (e[4] || 0) * Math.PI / 180), 0, 7); }
  function pill(g, text, x, y, size, fg, bg, align) {
    g.font = '800 ' + size + 'px "Baloo 2", system-ui, sans-serif';
    const w = g.measureText(text).width + 8, h = size + 5, x0 = align === 'left' ? x : align === 'right' ? x - w : x - w / 2;
    g.fillStyle = bg; g.beginPath(); g.roundRect(x0, y - h / 2, w, h, 4); g.fill();
    g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = fg; g.fillText(text, x0 + 4, y + 0.5);
    return { x: x0, y: y - h / 2, w, h };
  }
  function paintMap(g, pr, c, rect, o) {
    const p = o.night ? PAL.night : PAL.day;
    g.save(); g.beginPath(); g.rect(rect.x, rect.y, rect.w, rect.h); g.clip();
    g.fillStyle = c.coastal ? p.sea : p.land; g.fillRect(rect.x, rect.y, rect.w, rect.h);
    g.lineJoin = 'round'; g.lineCap = 'round';
    if (c.coastal) {
      // a pale surf line, then the land
      c.land.forEach(poly => { trace(g, pr, poly, true, true); g.strokeStyle = o.night ? 'rgba(120,200,215,.25)' : 'rgba(255,255,255,.6)'; g.lineWidth = 7; g.stroke(); });
      c.land.forEach(poly => { trace(g, pr, poly, true, true); g.fillStyle = p.land; g.fill(); g.strokeStyle = p.ink; g.lineWidth = 1.6; g.stroke(); });
    }
    c.green.forEach(e => { blob(g, pr, e); g.fillStyle = p.green; g.fill(); });
    c.rivers.forEach(r => { trace(g, pr, r[0], true); g.strokeStyle = p.ink; g.lineWidth = r[1] + 2; g.stroke(); });
    c.rivers.forEach(r => { trace(g, pr, r[0], true); g.strokeStyle = p.sea; g.lineWidth = r[1]; g.stroke(); });
    c.lakes.forEach(e => { blob(g, pr, e); g.fillStyle = p.sea; g.fill(); g.strokeStyle = p.ink; g.lineWidth = 1.3; g.stroke(); });
    if (o.roads) {
      [1, 2].forEach(wt => {
        c.roads.forEach(r => { if (r[0] === wt) { trace(g, pr, r[1], true); g.strokeStyle = p.case; g.lineWidth = wt === 2 ? 4.6 : 3; g.stroke(); } });
        c.roads.forEach(r => { if (r[0] === wt) { trace(g, pr, r[1], true); g.strokeStyle = wt === 2 ? p.hwy : p.road; g.lineWidth = wt === 2 ? 2.6 : 1.4; g.stroke(); } });
      });
    }
    c.rail.forEach(r => {
      trace(g, pr, r, true); g.strokeStyle = o.night ? '#5d7c82' : p.ink; g.lineWidth = 2.2; g.stroke();
      g.setLineDash([3, 3]); g.strokeStyle = o.night ? '#0c2a33' : '#fff'; g.lineWidth = 1; g.stroke(); g.setLineDash([]);
    });
    if (o.roads || o.stations) c.metro.forEach(m => { trace(g, pr, m[1], true); g.strokeStyle = p.case; g.lineWidth = 3.6; g.stroke(); g.strokeStyle = m[0]; g.lineWidth = 2.2; g.stroke(); });
    if (o.stations) c.stations.forEach(st => { const q = pr.P(st[1], st[2]); g.beginPath(); g.arc(q[0], q[1], 4.2, 0, 7); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = p.ink; g.lineWidth = 1.8; g.stroke(); });
    if (o.labels) c.marks.forEach(m => {
      const q = pr.P(m[1], m[2]), side = m[3] || 'r';
      g.save(); g.translate(q[0], q[1]); g.rotate(Math.PI / 4); g.fillStyle = p.mark; g.fillRect(-3, -3, 6, 6); g.strokeStyle = p.ink; g.lineWidth = 1.2; g.strokeRect(-3, -3, 6, 6); g.restore();
      g.font = '800 9.5px "Baloo 2", system-ui, sans-serif'; const w = g.measureText(m[0]).width + 8;
      let x = side === 'l' ? q[0] - 7 : side === 'r' ? q[0] + 7 : q[0], al = side === 'l' ? 'right' : side === 'r' ? 'left' : 'center';
      const y = side === 'u' ? q[1] - 12 : side === 'd' ? q[1] + 12 : q[1];
      // keep the label on the map
      const x0 = al === 'left' ? x : al === 'right' ? x - w : x - w / 2, over = Math.max(rect.x + 2 - x0, 0) - Math.max(x0 + w - (rect.x + rect.w - 2), 0);
      pill(g, m[0], x + over, KV.clamp(y, rect.y + 9, rect.y + rect.h - 9), 9.5, p.label, p.pill, al);
    });
    // scale bar and north arrow
    const bar = 5 * pr.s, bx = rect.x + 10, by = rect.y + rect.h - 12;
    g.strokeStyle = p.label; g.lineWidth = 2; g.beginPath(); g.moveTo(bx, by - 4); g.lineTo(bx, by); g.lineTo(bx + bar, by); g.lineTo(bx + bar, by - 4); g.stroke();
    g.font = '800 9.5px "Baloo 2", system-ui, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = p.label; g.fillText('5 km', bx + bar + 5, by - 2);
    const nx = rect.x + rect.w - 22, ny = rect.y + 22, n = pr.north;
    g.beginPath(); g.arc(nx, ny, 15, 0, 7); g.fillStyle = p.pill; g.fill(); g.strokeStyle = p.label; g.lineWidth = 1.5; g.stroke();
    g.save(); g.translate(nx, ny); g.rotate(Math.atan2(n[0], -n[1])); g.lineWidth = 1.2;
    g.beginPath(); g.moveTo(0, -5); g.lineTo(3.6, 2); g.lineTo(-3.6, 2); g.closePath(); g.fillStyle = PAL.day.mark; g.fill(); g.stroke();
    g.beginPath(); g.moveTo(0, 9); g.lineTo(3.6, 2); g.lineTo(-3.6, 2); g.closePath(); g.fillStyle = p.pill; g.fill(); g.stroke(); g.restore();
    g.fillStyle = p.label; g.font = '800 8.5px "Baloo 2", system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('N', nx + n[0] * 9.5, ny + n[1] * 9.5 + 0.5);
    g.restore();
  }

  // Riders, pins, parcels and jams, shared by the campaign and versus screens.
  function painter(ctx) {
    const BODY = '"Baloo 2", system-ui, sans-serif';
    // draw text shrunk (down to a floor, then cut) so it never runs past maxW
    function fitText(text, x, y, maxW, size, color, align, font, weight) {
      let z = size; const f = () => { ctx.font = (weight || 800) + ' ' + z + 'px ' + (font || BODY); return ctx.measureText(text).width; };
      while (f() > maxW && z > size * 0.62) z -= 0.5;
      if (f() > maxW) { while (text.length > 4 && ctx.measureText(text + '\u2026').width > maxW) text = text.slice(0, -1); text += '\u2026'; }
      ctx.textAlign = align || 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = color; ctx.fillText(text, x, y);
    }
    function drawScooter(sc, clock, night, col) {
      col = col || { body: '#f5b700', box: '#e8327c' };
      const k = sc.sq, bob = sc.v > 4 ? Math.sin(clock * 30) * 0.4 : 0;
      ctx.save(); ctx.translate(sc.x, sc.y + bob);
      ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(1, 3, 11, 6, sc.a, 0, 7); ctx.fill();
      ctx.rotate(sc.a); ctx.scale(1.15 * (1 + k * 0.35), 1.15 * (1 - k * 0.25));
      if (night) { const g = ctx.createLinearGradient(6, 0, 38, 0); g.addColorStop(0, 'rgba(255,241,160,.55)'); g.addColorStop(1, 'rgba(255,241,160,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(7, 0); ctx.lineTo(38, -13); ctx.lineTo(38, 13); ctx.closePath(); ctx.fill(); }
      ctx.lineWidth = 1.4; ctx.strokeStyle = '#06222a';
      KV.draw.rr(ctx, -4, -3.6, 13, 7.2, 3.4, col.body, '#06222a');                 // body
      KV.draw.rr(ctx, -11, -5.2, 8, 10.4, 2, col.box, '#06222a');                  // delivery box
      ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(-5, 0); ctx.moveTo(-7, -3); ctx.lineTo(-7, 3); ctx.strokeStyle = '#fff1cf'; ctx.lineWidth = 1; ctx.stroke();
      ctx.strokeStyle = '#06222a'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(7, -5.5); ctx.lineTo(7, 5.5); ctx.stroke();   // handlebar
      ctx.beginPath(); ctx.arc(1.5, 0, 3.7, 0, 7); ctx.fillStyle = sc.jam ? '#ff8f7a' : col.head || '#fff1cf'; ctx.fill(); ctx.lineWidth = 1.3; ctx.stroke();   // helmet
      ctx.restore();
    }
    function drawPeg(x, y, color, r) {
      r = Math.max(0.1, r);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x - r * 1.5, y - r * 1.7, x - r, y - r * 3.2, x, y - r * 3.2); ctx.bezierCurveTo(x + r, y - r * 3.2, x + r * 1.5, y - r * 1.7, x, y);
      ctx.fillStyle = color; ctx.fill(); ctx.strokeStyle = '#06222a'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y - r * 2.1, r * 0.45, 0, 7); ctx.fillStyle = '#fff'; ctx.fill();
    }
    function drawParcel(x, y, k, color) {
      ctx.save(); ctx.translate(x, y); ctx.scale(k, k); KV.draw.rr(ctx, -5, -5, 10, 10, 2, color || '#e8327c', '#06222a');
      ctx.strokeStyle = '#fff1cf'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(5, 0); ctx.moveTo(0, -5); ctx.lineTo(0, 5); ctx.stroke(); ctx.restore();
    }
    // jam: a red haze and a line of stuck cars
    function drawJam(j, clock, s) {
        const r = KV.config.locality.traffic.radiusKm * s; ctx.beginPath(); ctx.arc(j.x, j.y, r, 0, 7); ctx.fillStyle = 'rgba(232,50,60,' + (0.2 + 0.06 * Math.sin(clock * 5)) + ')'; ctx.fill();
        ctx.setLineDash([3, 3]); ctx.strokeStyle = 'rgba(190,30,40,.9)'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.setLineDash([]);
        for (let k = -3; k <= 3; k++) {
          const p = alongRoute(j.r, KV.clamp(j.d + k * 6.5, 0, j.r.len)); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(p[2]);
          KV.draw.rr(ctx, -2.6, -1.9, 5.2, 3.8, 1, ['#e8327c', '#fff', '#d8342c', '#f5b700'][(k + 7) % 4], '#06222a'); ctx.restore();
        }
    }
    return { fitText, drawScooter, drawPeg, drawParcel, drawJam };
  }
  // ---------- versus: the race itself, with no drawing in it ----------
  // Everything random is rolled from the seed before the first order. Bots get the same clock, scooter, jams and shoves as people.
  const RIVALS = [
    { id: 'pintu', name: 'Pintu Peecha', short: 'Pintu', color: '#35b37a', what: 'Knows two places. For the rest, tails whoever looks sure. Lead him wrong.' },
    { id: 'sunny', name: 'Shortcut Sunny', short: 'Sunny', color: '#ff8a1f', what: 'Off like a shot, every time. Right on the home side, lost beyond it.' },
    { id: 'madam', name: 'Meter Madam', short: 'Madam', color: '#9a5be0', what: 'Knows nearly every lane. Thinks first, and may set off the wrong way to fool you.' }
  ];
  const VS_SETUPS = 48;
  // A match seed carries its own set-up (city and which rivals), so a challenge link needs nothing else.
  const vsPack = (base, city, mask) => base * VS_SETUPS + cityIds().indexOf(city) * 8 + mask;
  const vsUnpack = seed => ({ seed, city: cityIds()[(seed % VS_SETUPS) >> 3], mask: (seed % 8) || 2 });
  const vsFresh = (city, mask) => vsPack(Math.floor(Math.random() * 8e7), city, mask);
  function alongRoute(r, d) {
    let i = 1; while (i < r.cum.length - 1 && r.cum[i] < d) i++;
    const a = r.q[i - 1], b = r.q[i], t = (d - r.cum[i - 1]) / Math.max(1e-6, r.cum[i] - r.cum[i - 1]);
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, Math.atan2(b[1] - a[1], b[0] - a[0])];
  }
  function makeRace(spec, C, rect) {
    const X = C.versus, SC = C.scooter, city = CITY[spec.city], pr = projection(city, 0, rect), s = pr.s, ease = C.cityEase[spec.city] || 1, rnd = seeded('versus-' + spec.seed);
    const hyp = Math.hypot, clampPt = p => { p.x = KV.clamp(p.x, rect.x + 3, rect.x + rect.w - 3); p.y = KV.clamp(p.y, rect.y + 3, rect.y + rect.h - 3); return p; };
    const px = {}, names = Object.keys(city.places); names.forEach(k => { const p = city.places[k], q = pr.P(p.lat, p.lon); px[k] = { x: q[0], y: q[1] }; });
    const gap = (a, b) => hyp(a.x - b.x, a.y - b.y), mid = pr.P(city.hub[0], city.hub[1]), hub = { x: mid[0], y: mid[1] };
    const between = (r, a) => a[0] + r() * (a[1] - a[0]), off = (p, km, a) => clampPt({ x: p.x + Math.cos(a) * km * s, y: p.y + Math.sin(a) * km * s });
    const orders = [], riders = [], ev = [];
    // long legs only, so that which way somebody sets off means something
    for (let bag0 = shuffled(names, rnd), at = hub; orders.length < X.orders;) { const far = bag0.filter(k => gap(px[k], at) > X.legKm * ease * s), k = far[0] || bag0.slice().sort((p, q) => gap(px[q], at) - gap(px[p], at))[0]; orders.push(k); at = px[k]; bag0 = bag0.filter(q => q !== k); }
    const human = (id, name, color) => riders.push({ id, name, color, human: true });
    if (spec.duel) { human('left', 'Left', '#f5b700'); human('right', 'Right', '#3f9bf0'); } else human('you', 'You', '#f5b700');
    if (!spec.duel) RIVALS.forEach((b, i) => {
      // a fixed-length roll per rival, so adding or removing one never changes another
      const r = seeded('rival-' + spec.seed + b.id), B = X.bots[b.id], home = names[Math.floor(r() * names.length)], near = names.slice().sort((p, q) => gap(px[p], px[home]) - gap(px[q], px[home]));
      const fringe = names.slice().sort((p, q) => gap(px[q], hub) - gap(px[p], hub)).slice(0, B.weak || 0), bel = {};
      names.forEach(k => {
        const a = r() * 6.283, good = r(), bad = r(), known = b.id === 'madam' ? fringe.indexOf(k) < 0 : near.indexOf(k) < B.knows;
        if (known) bel[k] = off(px[k], B.knownKm[0] + good * (B.knownKm[1] - B.knownKm[0]), a);
        // what they do not know they imagine closer to home than it is
        else { const g = Math.max(1, gap(px[k], px[home])), km = Math.max(B.lostKm[0] + bad * (B.lostKm[1] - B.lostKm[0]), 0) * s; bel[k] = b.id === 'sunny' ? clampPt({ x: px[k].x + (px[home].x - px[k].x) / g * Math.min(km, g * 0.8), y: px[k].y + (px[home].y - px[k].y) / g * Math.min(km, g * 0.8) }) : off(px[k], km / s, a); }
        bel[k].known = known;
      });
      const plan = orders.map(() => ({ think: between(r, B.think), aim: r() * B.aimKm, a: r() * 6.283, feint: r() < (B.feint || 0), side: r() < 0.5 ? -1 : 1, hold: between(r, B.feintSec || [0, 0]) }));
      if (spec.mask & (1 << i)) riders.push({ id: b.id, name: b.short, color: b.color, human: false, bel, plan, B, home: px[home], homeName: city.places[home].name });
    });
    riders.forEach(r => Object.assign(r, { x: hub.x, y: hub.y, a: -Math.PI / 2, v: 0, sq: 0, slow: 0, kx: 0, ky: 0, jam: false, total: 0, firsts: 0, res: [], pin: { x: hub.x, y: hub.y }, armed: false, moved: false, out: null, brain: {} }));
    // jams crawl along the big roads, as in the campaign
    const hwy = city.roads.filter(r => r[0] === 2).map(r => { const q = r[1].map(p => pr.P(p[0], p[1])), cum = [0]; for (let i = 1; i < q.length; i++) cum[i] = cum[i - 1] + hyp(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]); return { q, cum, len: cum[cum.length - 1] }; });
    const inMap = (x, y) => x > rect.x + 6 && x < rect.x + rect.w - 6 && y > rect.y + 6 && y < rect.y + rect.h - 6, jams = [];
    for (let i = 0; i < X.jams && hwy.length; i++) { const r = hwy[i % hwy.length], d = (0.2 + rnd() * 0.6) * r.len, p = alongRoute(r, d); jams.push({ r, d, v: (rnd() < 0.5 ? -1 : 1) * C.traffic.speedKm * s * (0.6 + rnd() * 0.7), x: p[0], y: p[1], a: p[2] }); }
    const spin = orders.map(() => rnd() * 6.283);
    const Q = { spec, city, pr, s, rect, riders, orders, jams, ev, idx: -1, phase: 'ready', pt: 0, rt: 0, t: 0, time: X.clock, last: false, hit: false, target: null, done: false, clock: 0 };

    function grid(i) { const n = riders.length, base = Q.target || hub, a = spin[Math.max(0, Q.idx)] + i * 6.283 / n, r = n > 2 ? X.gridKm[1] : X.gridKm[0]; return off(base, r, a); }
    function next() {
      const from = Q.target || hub; Q.idx++;
      if (Q.idx >= orders.length) { Q.done = true; Q.phase = 'done'; ev.push({ type: 'done' }); return; }
      // everyone starts from the last real address, in a ring turned differently each time
      riders.forEach((r, i) => { Q.target = from; const g = grid(i); r.x = g.x; r.y = g.y; r.pin = { x: g.x, y: g.y }; r.armed = r.moved = false; r.out = null; r.v = 0; r.kx = r.ky = r.slow = 0; r.start = g; r.brain = { t: 0, lag: 0, hit: 0 }; });
      const k = orders[Q.idx], p = city.places[k]; Q.from = from; Q.key = k; Q.place = p; Q.target = { x: px[k].x, y: px[k].y };
      Q.phase = 'ready'; Q.pt = 0; Q.t = Q.time; Q.last = false; Q.hit = Q.home = false; Q.rt = 0; Q.tail = 0; ev.push({ type: 'order' });
    }
    function drop(r, forced) {
      if (Q.phase !== 'aim' || r.out) return;
      const nth = riders.filter(o => o.out).length; r.out = { x: r.x, y: r.y, t: Q.t, nth, forced: !!forced }; r.armed = false; r.sq = 1; ev.push({ type: 'drop', r, nth, forced });
      if (nth === 0 && !forced && riders.length > 1) { if (Q.t > X.lastCall) Q.t = X.lastCall; Q.last = true; ev.push({ type: 'last', r }); }
      if (riders.every(o => o.out)) { Q.tail = 0.3; Q.phase = 'tail'; }
    }
    function score() {
      const P = X.points, ok = [];
      riders.forEach(r => {
        const raw = gap(r.out, Q.target) / s, eff = Math.max(0, raw - (Q.place.r || C.areaKm)) / ease;
        r.now = { key: Q.key, name: Q.place.name, raw, eff, close: Math.round(P.close * KV.clamp(1 - (eff - C.score.bullKm) / (C.score.zeroKm - C.score.bullKm), 0, 1)), race: 0, rank: -1, nth: r.out.nth, sahi: eff <= C.stampKm };
        if (r.now.sahi && !r.out.forced) ok.push(r);
      });
      // the race pays only for drops that are actually right, in the order they were made
      ok.sort((a, b) => a.out.nth - b.out.nth).forEach((r, i) => { r.now.race = P.race[i] || 0; r.now.rank = i; if (!i) r.firsts++; });
      riders.forEach(r => { r.now.pts = r.now.close + r.now.race; r.total += r.now.pts; r.res.push(r.now); });
    }
    function think(r, dt) {
      const b = r.brain, B = r.B, p = r.plan[Q.idx], bel = r.bel[Q.key]; b.t += dt;
      if (r.out) return;
      const go = (q, arm) => { r.pin = clampPt({ x: q.x, y: q.y }); r.moved = true; b.go = b.go || Q.pt; if (arm) b.arm = true; };
      const mine = () => off(bel, p.aim, p.a);
      if (r.id === 'pintu' && !bel.known) {
        // nobody to follow yet: potter about and ask around
        if (!b.lead && Q.phase === 'aim') { const L = riders.filter(o => o !== r && gap(o, o.start) > B.noticeKm * s).sort((x, y) => gap(y, y.start) - gap(x, x.start))[0]; if (L) { b.lag += dt; if (b.lag > B.notice) { b.lead = L; ev.push({ type: 'tail', r }); } } else if (b.t > p.think) go({ x: r.start.x + Math.cos(b.t * 2.2) * 0.9 * s, y: r.start.y + Math.sin(b.t * 2.2) * 0.9 * s }); }
        const L = b.lead;
        if (L && L.out) { b.hit += dt; if (b.hit > B.copy && !b.arm) go(off(L.out, p.aim, p.a), true); }
        else if (L) { const d = gap(L, r) || 1, k = Math.max(0, d - B.gapKm * s) / d; go({ x: r.x + (L.x - r.x) * k, y: r.y + (L.y - r.y) * k }); }
        else if (b.t > B.patience) { if (!b.arm) go(bel, true); }
      } else if (b.t > p.think && !b.arm) {
        if (p.feint && b.t < p.think + p.hold) {
          if (!b.fake) { const a = Math.atan2(bel.y - r.y, bel.x - r.x) + p.side * 1.9; b.fake = off(r, 3, a); go(b.fake); }
        } else go(mine(), true);
      }
      if (b.arm && Q.phase === 'aim' && gap(r, r.pin) <= Math.max(1.5, SC.arriveKm * s)) { b.wait = (b.wait || 0) + dt; if (b.wait > B.press) drop(r); }
    }
    function ride(r, dt, boost) {
      const dx = r.pin.x - r.x, dy = r.pin.y - r.y, d = hyp(dx, dy); let f = 1;
      if (!boost) { r.jam = jams.some(j => gap(j, r) < C.traffic.radiusKm * s); if (r.jam) f = C.traffic.slow; if (r.slow > 0) { r.slow -= dt; f *= X.shove.slow; } } else r.jam = false;
      const vmax = boost || SC.speedKm * s * f, x0 = r.x, y0 = r.y;
      if (d > 0.4) {
        r.v += (vmax - r.v) * Math.min(1, SC.accel * dt); const step = Math.min(d, r.v * dt); r.x += dx / d * step; r.y += dy / d * step;
        let da = Math.atan2(dy, dx) - r.a; while (da > Math.PI) da -= 6.2832; while (da < -Math.PI) da += 6.2832; r.a += da * Math.min(1, SC.turn * dt);
      } else r.v = 0;
      if (!boost && (r.kx || r.ky)) { r.x += r.kx * dt; r.y += r.ky * dt; const k = Math.pow(0.004, dt); r.kx *= k; r.ky *= k; if (hyp(r.kx, r.ky) < 1) r.kx = r.ky = 0; }
      clampPt(r); r.vx = dt ? (r.x - x0) / dt : 0; r.vy = dt ? (r.y - y0) / dt : 0; r.go = hyp(r.vx, r.vy) > 3;
      return hyp(r.pin.x - r.x, r.pin.y - r.y);
    }
    // Riding into someone knocks them off their line; whoever was closing in faster loses less.
    function shoves(dt) {
      const Z = X.shove;
      for (let i = 0; i < riders.length; i++) for (let j = i + 1; j < riders.length; j++) {
        const a = riders[i], b = riders[j], key = i + '-' + j; Q.cool = Q.cool || {}; Q.cool[key] = Math.max(0, (Q.cool[key] || 0) - dt);
        const d = gap(a, b); if (a.out || b.out || Q.cool[key] > 0 || d > Z.reachPx || (!a.go && !b.go)) continue;
        if (gap(a, a.start) < Z.graceKm * s || gap(b, b.start) < Z.graceKm * s) continue;
        const nx = d ? (b.x - a.x) / d : 1, ny = d ? (b.y - a.y) / d : 0, push = (a.vx || 0) * nx + (a.vy || 0) * ny, pull = -((b.vx || 0) * nx + (b.vy || 0) * ny);
        if (push + pull < 1) continue;
        const even = Math.abs(push - pull) < 4, A = push > pull, hit = (r, sx, sy, k) => { r.kx += sx * Z.knockKm * s * k; r.ky += sy * Z.knockKm * s * k; if (k >= 0.7) r.slow = Z.seconds; };
        hit(b, nx, ny, even ? 0.7 : A ? 1 : 0.25); hit(a, -nx, -ny, even ? 0.7 : A ? 0.25 : 1);
        Q.cool[key] = Z.cool; ev.push({ type: 'shove', a, b, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, won: even ? null : A ? a : b });
      }
    }
    Q.setPin = (r, x, y) => { if (r.out || Q.phase === 'reveal' || Q.phase === 'tail') return; r.pin = clampPt({ x, y }); const first = !r.moved; r.moved = true; return first; };
    Q.press = r => { if (r.out || (Q.phase !== 'aim' && Q.phase !== 'ready')) return false; r.armed = true; return true; };
    Q.skip = () => { if (Q.phase === 'reveal' && Q.hit && Q.rt > X.reveal.line + C.reveal.skipAfter) { Q.rt = X.reveal.seconds; } };
    Q.update = (dt, wait) => {
      Q.clock += dt; if (Q.done) return;
      jams.forEach(j => { j.d += j.v * dt; if (j.d < 0 || j.d > j.r.len) { j.v = -j.v; j.d = KV.clamp(j.d, 0, j.r.len); } const p = alongRoute(j.r, j.d); if (!inMap(p[0], p[1])) { j.v = -j.v; j.d += j.v * dt * 2; } else { j.x = p[0]; j.y = p[1]; j.a = p[2]; } });
      riders.forEach(r => { r.sq = Math.max(0, r.sq - dt * 4); });
      if (Q.phase === 'ready') {
        if (wait) return;                                    // a first-timer is still finding the pin
        Q.pt += dt; riders.forEach(r => { if (!r.human) { const pin = r.pin, m = r.moved; think(r, dt); if (Q.phase === 'ready' && r.brain.arm !== true) { r.pin = pin; r.moved = m; r.brain.fake = null; } } });
        if (Q.pt >= X.ready) { Q.phase = 'aim'; ev.push({ type: 'go' }); }
      } else if (Q.phase === 'aim') {
        riders.forEach(r => { if (!r.human) think(r, dt); });
        if (Q.phase !== 'aim') return;
        riders.forEach(r => { if (r.out) return; const d = ride(r, dt, 0); if (r.human && r.armed && d <= Math.max(1.5, SC.arriveKm * s)) drop(r); });
        if (Q.phase !== 'aim') return;
        shoves(dt); Q.t -= dt;
        if (Q.t <= 0) { Q.t = 0; riders.forEach(r => drop(r, true)); }
      } else if (Q.phase === 'tail') { Q.tail -= dt; if (Q.tail <= 0) { Q.phase = 'reveal'; Q.rt = 0; Q.hit = false; ev.push({ type: 'reveal' }); } }
      else {
        const V = X.reveal; Q.rt += dt;
        if (!Q.hit && Q.rt >= V.line) { Q.hit = true; score(); ev.push({ type: 'hit' }); }
        if (Q.hit && !Q.home && Q.rt >= V.line + V.look) { Q.home = true; riders.forEach((r, i) => { r.pin = grid(i); }); }
        if (Q.home) riders.forEach(r => ride(r, dt, Math.max(SC.speedKm * s * 2, gap(r, r.pin) / Math.max(0.15, V.line + V.ride - Q.rt))));
        if (Q.rt >= V.seconds) next();
      }
    };
    Q.table = () => riders.slice().sort((a, b) => b.total - a.total);
    next();
    return Q;
  }

  KV.games.locality = {
    versus: true,
    versusHow: ['Everyone races to the same address on one map. Drag the pin to where you think it is; your scooter follows.', 'The first correct drop takes the most points, but a rival who sets off first may still be wrong.', 'Seven orders. Finish with more points than your friend.'],
    name: 'Pata Batao', deva: '\u092a\u0924\u093e \u092c\u0924\u093e\u0913',
    tagline: 'A delivery run on the real maps of six cities. Ride the scooter to where you think the locality is and drop the parcel.',
    how: ['An order names a locality. Drag the pin on the map to where you think it is; the scooter rides after it.',
      'Press DROP when the scooter is there, before the clock runs out. You score by how many kilometres you missed by.',
      'Every drop shows the real spot, the signboard and the pincode. Land within 2 km and the locality goes in your stamp book.',
      'Six cities, two levels each, and every level adds one new problem: jams, smog, night, floods, a map turned sideways.',
      'Tips buy a faster scooter, a longer clock and a louder horn in the dukaan. Versus, endless and five daily drops are on the menu.'],
    controls: 'Drag or tap on the map to move the pin, then tap DROP. Keyboard: arrow keys move the pin, Space drops. Two players: a thumb pad each, or WASD + Space against arrows + Enter.',
    scoreLabel: 'points', shareTail: 'Tumhe apna sheher kitna pata hai?', skipIntro: true,
    progress() {
      const s = state(); if (!started()) return '';
      const li = Math.min(s.lvl, N) - 1, c = CITY[KV.config.locality.levels[li].city];
      return (s.done ? 'All six cities done' : 'Level ' + s.lvl + ' of ' + N + ', ' + c.name) + ' \u00b7 ' + totalStars() + ' stars';
    },
    stars: () => totalStars(),

    create(stage, api) {
      const C = api.config, J = C.juice, SCR = C.score;
      state();
      let node = null, game = null, keys = null, dead = false;
      const clear = () => { if (game) { game.stop(); game = null; } if (keys) { keys.dispose(); keys = null; } if (node) { node.remove(); node = null; } live = null; };
      const btn = (html, cls, act, fn) => { const b = KV.el('button', 'btn ' + (cls || ''), html); b.type = 'button'; b.dataset.act = act; b.addEventListener('click', () => { KV.sfx('tap'); fn(); }); return b; };
      const badgeCount = () => BADGES.filter(a => S.ach[a[0]]).length;
      const mount = root => { clear(); node = root; stage.appendChild(root); api.hud([['Tips', KV.inr(S.coins)], ['Stars', totalStars() + ' / ' + N * 3], ['Stamps', allStamps() + ' / 60']]); };
      const endlessOpen = () => S.lvl > C.endless.unlockAfter || S.done;
      const nextUp = () => UPS.map(u => ({ id: u[0], name: u[1], cost: C.upgrades[u[0]].cost })).filter(u => !S.ups[u.id]).sort((a, b) => a.cost - b.cost)[0];
      const lvCity = i => CITY[C.levels[i].city];
      const modObj = m => (m === 'traffic' ? { traffic: 4 } : m === 'fog' ? { fog: 4 } : m === 'rot' ? { rot: -90 } : m ? { [m]: true } : {});
      const openCities = () => cityIds().filter((id, i) => S.done || i * 2 < S.lvl);

      function kit(mode) {
        const U = C.upgrades, up = id => mode !== 'd' && S.ups[id];
        return { speed: C.scooter.speedKm * (up('engine') ? U.engine.mult : 1), extra: up('chai') ? U.chai.seconds : 0, slow: up('horn') ? U.horn.slow : C.traffic.slow,
          lamp: C.night.lampKm * (up('light') ? U.light.lamp : 1), fogK: up('light') ? U.light.fog : 1, gps: !!up('gps'), tips: up('tips') ? U.tips.mult : 1 };
      }
      function dailySpec() {
        const date = today(), r = seeded('pata-' + date), ids = cityIds(), city = ids[Math.floor(r() * ids.length)];
        const queue = shuffled(Object.keys(CITY[city].places), r).slice(0, C.daily.drops), mod = C.daily.mods[Math.floor(r() * C.daily.mods.length)];
        return { date, city, queue, mod, rnd: r };
      }
      // Everything one run needs: the level's numbers, its twist, and whatever has been bought.
      function rules(mode, li) {
        const goal = (L, n) => L.stars.map(f => Math.round(f * n * SCR.max));
        if (mode === 'c') {
          const L = C.levels[li], c = CITY[L.city], other = L.pool === 'easy' ? c.hard : c.easy;
          const queue = shuffled(shuffled(c[L.pool], Math.random).concat(shuffled(other, Math.random)).slice(0, L.drops), Math.random);
          return { mode, li, city: L.city, queue, n: queue.length, time: () => L.time, sec: L.time, stars: goal(L, queue.length), mods: L.mods, kit: kit(mode), tut: li === 0 && !S.tut, name: LEVELS[li][0], rnd: Math.random };
        }
        if (mode === 'd') {
          const d = dailySpec(), L = C.daily;
          return { mode, li: 0, city: d.city, queue: d.queue, n: d.queue.length, time: () => L.time, sec: L.time, stars: goal(L, d.queue.length), mods: modObj(d.mod), mod: d.mod, kit: kit(mode), date: d.date, name: 'Aaj ke paanch drop', rnd: d.rnd };
        }
        const E = C.endless, T = E.time, order = shuffled(openCities(), Math.random);
        return { mode, li: 0, city: order[0], order, queue: [], n: Infinity, time: i => Math.max(T.min, T.start - T.step * i), sec: T.start, stars: null, mods: {}, kit: kit(mode), lives: E.lives, name: 'Endless', rnd: Math.random };
      }

      // ---------- menu, dukaan, stamp book, badges, pre-level card ----------
      function showMenu(tab, arg) {
        const root = KV.el('div', 'locality-menu');
        if (tab === 'shop') {
          root.append(KV.el('h3', '', 'Dukaan'), KV.el('p', 'locality-sub', 'Tips: <b>' + KV.inr(S.coins) + '</b>. Bought once, fitted for every campaign and endless run.'));
          UPS.forEach(([id, name, what]) => {
            const cost = C.upgrades[id].cost, have = S.ups[id], short = cost - S.coins;
            const b = btn('<span><b>' + name + '</b><small>' + what + '</small></span><em>' + (have ? 'Fitted' : short > 0 ? KV.inr(short) + ' more' : KV.inr(cost)) + '</em>', 'locality-row' + (have ? ' alt' : ''), 'buy:' + id, () => {
              S.coins -= cost; S.ups[id] = true; save(); KV.sfx('coin'); showMenu('shop');
            });
            b.disabled = have || short > 0; root.append(b);
          });
        } else if (tab === 'ach') {
          root.append(KV.el('h3', '', 'Badges'), KV.el('p', 'locality-sub', badgeCount() + ' of ' + BADGES.length + ' earned.'));
          BADGES.forEach(([id, name, how]) => root.append(KV.el('p', 'locality-ach' + (S.ach[id] ? ' on' : ''), '<b>' + name + '</b><small>' + how.replace(/\{(\w+)\}/g, (m, k) => C.badges[k]) + '</small>')));
        } else if (tab === 'book') {
          const cid = CITY[arg] ? arg : lvCity(Math.min(S.lvl, N) - 1).id, c = CITY[cid];
          root.append(KV.el('h3', '', 'Stamp book'));
          const tabs = KV.el('div', 'locality-tabs');
          cityIds().forEach(id => { const b = btn(CITY[id].name.split(' ')[0] + '<small>' + stampCount(id) + '/10</small>', id === cid ? '' : 'alt', 'city:' + id, () => showMenu('book', id)); tabs.append(b); });
          const info = KV.el('p', 'locality-info', 'Drop within ' + C.stampKm + ' km of a locality to stamp it. Tap a stamp to read it.');
          const grid = KV.el('div', 'locality-book');
          Object.keys(c.places).forEach(k => {
            const p = c.places[k], on = S.stamps[cid][k] === true;
            const b = btn('<span lang="' + c.lang + '">' + p.script + '</span><b>' + p.name + '</b><em>' + (on ? p.pin : '\u00b7 \u00b7 \u00b7 \u00b7 \u00b7 \u00b7') + '</em>', 'locality-stamp' + (on ? ' on' : ''), 'stamp:' + k, () => {
              info.innerHTML = on ? '<b>' + p.name + ' ' + p.pin + '.</b> ' + p.tag + ' ' + p.roast : '<b>' + p.name + '</b> is not stamped yet. Land a drop within ' + C.stampKm + ' km of it.';
              info.classList.toggle('on', on);
            });
            grid.append(b);
          });
          root.append(tabs, info, grid);
        } else {
          const li = Math.min(S.lvl, N) - 1, nu = nextUp(), ds = dailySpec();
          root.append(KV.el('h3', '', 'Pata Batao'));
          const go = btn('<small>' + (S.done ? 'Ride again' : S.stars[li] ? 'Replay' : 'Next shift') + '</small>Level ' + (li + 1) + ': ' + lvCity(li).name + ', ' + LEVELS[li][0], 'locality-go', 'continue', () => showCard('c', li));
          root.append(go);
          const grid = KV.el('div', 'locality-grid');
          cityIds().forEach((id, ci) => {
            const col = KV.el('div', 'locality-col', '<span>' + SHORT[id] + '</span>');
            [ci * 2, ci * 2 + 1].forEach(i => {
              const b = btn('<b>' + (i + 1) + '</b><span class="locality-stars">' + starRow(S.stars[i]) + '</span>', 'alt', 'lvl:' + i, () => showCard('c', i));
              b.disabled = i >= S.lvl; b.setAttribute('aria-label', 'Level ' + (i + 1) + ', ' + CITY[id].name + ', ' + LEVELS[i][0] + ', ' + S.stars[i] + ' of 3 stars' + (i >= S.lvl ? ', locked' : '')); col.append(b);
            });
            grid.append(col);
          });
          root.append(grid);
          const row = KV.el('div', 'locality-two');
          row.append(btn('Versus<small>Rivals, or two on one phone</small>', '', 'versus', () => showVersus()));
          row.append(btn('Aaj ke 5 drop<small>' + (S.daily.date === ds.date && S.daily.best ? 'Today\u2019s best ' + S.daily.best : CITY[ds.city].name + ', same for everyone') + '</small>', 'alt', 'daily', () => showCard('d', 0)));
          const en = btn('Endless<small>' + (endlessOpen() ? (S.endless ? 'Best ' + S.endless : 'Till three wrong doors') : 'Clear level ' + C.endless.unlockAfter) + '</small>', 'alt', 'endless', () => showCard('e', 0));
          en.disabled = !endlessOpen(); row.append(en);
          row.append(btn('Stamp book<small>' + allStamps() + ' of 60 localities</small>', 'alt', 'book', () => showMenu('book')));
          row.append(btn('Dukaan<small>' + (nu ? (nu.cost > S.coins ? KV.inr(nu.cost - S.coins) + ' more: ' + nu.name : 'You can buy: ' + nu.name) : 'All fitted') + '</small>', nu && nu.cost <= S.coins ? '' : 'alt', 'shop', () => showMenu('shop')));
          const bd = btn('Badges<small>' + badgeCount() + ' / ' + BADGES.length + '</small>', 'alt', 'ach', () => showMenu('ach'));
          row.append(bd); root.append(row);
          mount(root); go.focus({ preventScroll: true }); return;
        }
        const back = btn('Back', '', 'back', () => showMenu()); root.append(back);
        mount(root); back.focus({ preventScroll: true });
      }
      function showCard(mode, li) {
        const R = rules(mode, li), c = CITY[R.city], root = KV.el('div', 'locality-menu locality-card');
        const head = mode === 'c' ? 'Level ' + (li + 1) + ' of ' + N + ' \u00b7 ' + c.name : mode === 'e' ? 'Endless' : 'Daily \u00b7 ' + R.date + ' \u00b7 ' + c.name;
        root.append(KV.el('p', 'locality-kick', head), KV.el('h3', '', mode === 'c' ? LEVELS[li][0] : mode === 'e' ? 'Till three wrong doors' : 'Aaj ke paanch drop'));
        root.append(KV.el('p', 'locality-twist', mode === 'c' ? LEVELS[li][1]
          : mode === 'e' ? 'Five drops, then a new city and a new problem. The clock gets shorter. A drop more than ' + C.missKm + ' km out is a wrong door; three and the shift is over.'
          : 'Five fixed drops, the same for everyone today. ' + (MODTXT[R.mod] || '') + '. Dukaan upgrades are switched off here.'));
        if (R.stars) {
          const dbl = R.mods.double;
          root.append(KV.el('p', 'locality-goal', '<b>' + R.n + '</b> drops, <b>' + (dbl ? Math.round(R.sec * C.double.timeMult + R.kit.extra) : Math.round((R.sec + R.kit.extra) * 10) / 10) + '</b> seconds ' + (dbl ? 'for each pair' : 'each') + '. Up to ' + SCR.max + ' points a drop, more if you are quick.'));
          root.append(KV.el('div', 'locality-thr', R.stars.map((t, i) => '<span><span class="locality-stars">' + starRow(i + 1) + '</span><b>' + t + '</b></span>').join('')));
        }
        if (mode === 'c' && R.sec < C.tightSeconds && !(S.ups.chai && S.ups.engine)) root.append(KV.el('p', 'locality-sub', 'Short clock. <b>Cutting Chai</b> and a <b>Tez Scooter</b> from the dukaan make this one fair.'));
        const best = mode === 'c' ? S.best[li] : mode === 'e' ? S.endless : S.daily.date === R.date ? S.daily.best : 0;
        if (best) root.append(KV.el('p', 'locality-sub', 'Your best: <b>' + best + '</b>'));
        const go = btn('Start riding', 'locality-go', 'play', () => startRun(R)), row = KV.el('div', 'locality-two');
        row.append(btn('Menu', 'alt', 'menu', () => showMenu()), btn('Dukaan', 'alt', 'shop', () => showMenu('shop')));
        root.append(go, row); mount(root); go.focus({ preventScroll: true });
      }

      // ---------- result of a run: stars, tips, stamps, badges, what comes next ----------
      function conclude(R, r) {
        const stars = R.stars ? R.stars.filter(t => r.total >= t).length : 0, won = stars > 0, K = C.coins, notes = [], c = CITY[r.city];
        const res = r.results, n = res.length, avg = n ? res.reduce((a, x) => a + x.raw, 0) / n : 0;
        const bestDrop = res.slice().sort((a, b) => a.raw - b.raw)[0], worst = res.slice().sort((a, b) => b.raw - a.raw)[0];
        let coins = Math.floor(r.total * K.perPoint) + stars * K.perStar + r.newStamps.length * K.stamp, title, blurb, sub, nextLabel;
        S.tut = true;
        const persona = st => {
          if (st < 3 && r.near) return ['Thinks Everything Is Near ' + r.near, 'Most of your wrong pins landed around ' + r.near + '. ' + c.name + ' is a little bigger than that.'];
          if (st < 3 && r.lean) return ['Always A Little Too ' + r.lean.dir, 'Your pins sit about ' + kmTxt(r.lean.km) + ' ' + r.lean.dir.toLowerCase() + ' of where they should. Turn the map in your head a little.'];
          const t = TITLES[3 - st]; return [t[0].replace('{L}', c.name), t[1]];
        };
        if (R.mode === 'c') {
          const i = R.li, first = won && S.stars[i] === 0, t = persona(stars);
          if (first) coins += K.firstClear;
          S.stars[i] = Math.max(S.stars[i], stars); S.best[i] = Math.max(S.best[i], r.total);
          if (won && i + 1 < N) S.lvl = Math.max(S.lvl, i + 2);
          if (won && i === N - 1) S.done = true;
          title = t[0]; blurb = t[1]; sub = 'Level ' + (i + 1) + ' of ' + N + ' \u00b7 ' + c.name;
          if (!won) notes.push((R.stars[0] - r.total) + ' points short of clearing ' + LEVELS[i][0] + '. Every reveal showed you the real spot: use it.');
          else if (stars < 3) notes.push((R.stars[stars] - r.total) + ' more points for ' + (stars + 1) + ' stars.');
          else notes.push('All three stars. The customers are confused by how fast that was.');
          if (first && i + 1 === C.endless.unlockAfter) notes.push('Endless mode is open.');
          if (first && i + 1 < N && lvCity(i + 1).id !== c.id) notes.push('New city unlocked: ' + lvCity(i + 1).name + '.');
          pending = won && i + 1 < N ? { mode: 'c', li: i + 1, card: true } : won ? { mode: 'm' } : { mode: 'c', li: i, card: false };
          nextLabel = won && i + 1 < N ? 'Next: Level ' + (i + 2) + ', ' + lvCity(i + 1).name : won ? 'Back to the menu' : 'Retry level ' + (i + 1);
        } else if (R.mode === 'e') {
          const tier = C.endless.tiers.findIndex(t => r.total >= t), t = ENDLESS_TITLES[tier < 0 ? 3 : tier], prev = S.endless;
          title = t[0]; blurb = t[1]; sub = 'Endless \u00b7 ' + n + ' drops';
          notes.push(r.total > prev ? (prev ? 'New endless best. The old one was ' + prev + '.' : 'First endless score. Now beat it.') : (prev - r.total + 1) + ' more points would have been a new best.');
          S.endless = Math.max(prev, r.total); pending = { mode: 'e', li: 0, card: false }; nextLabel = 'Endless again';
        } else {
          const t = persona(stars), same = S.daily.date === R.date, prev = same ? S.daily.best : 0;
          title = t[0]; blurb = t[1]; sub = 'Daily ' + R.date + ' \u00b7 ' + c.name;
          notes.push(r.total > prev ? 'Today\u2019s best: ' + r.total + '. Send it to the group, everyone gets the same five drops.' : 'Today\u2019s best is still ' + prev + '.');
          if (!same) S.daily.streak = S.daily.date === yesterday() ? S.daily.streak + 1 : 1;
          S.daily.date = R.date; S.daily.best = Math.max(prev, r.total); pending = { mode: 'd', li: 0, card: false }; nextLabel = 'Daily again';
        }
        if (r.newStamps.length) { const p = r.newStamps[0]; notes.push('New stamp: ' + p.name + ' ' + p.pin + '. ' + p.roast + (r.newStamps.length > 1 ? ' Plus ' + (r.newStamps.length - 1) + ' more in the stamp book.' : '')); }
        coins = Math.round(coins * R.kit.tips); S.coins = Math.min(99999, S.coins + coins);
        const B = C.badges, counts = cityIds().map(stampCount);
        const got = { first: allStamps() > 0, pakka: S.life.bulls > 0, half: counts.some(x => x >= B.half), poora: counts.some(x => x >= 10), hopper: counts.filter(x => x > 0).length >= B.hopper,
          all: counts.every(x => x > 0), streak: S.daily.streak >= B.streak, night: R.mode === 'e' && n >= B.endless, champ: S.done };
        BADGES.forEach(([id, name]) => { if (got[id] && !S.ach[id]) { S.ach[id] = true; notes.push('New badge: ' + name + '.'); } });
        const nu = nextUp();
        if (nu) notes.push(nu.cost > S.coins ? KV.inr(nu.cost - S.coins) + ' more in tips buys \u201c' + nu.name + '\u201d.' : 'You can afford \u201c' + nu.name + '\u201d in the dukaan.');
        save();
        const stats = [];
        if (R.stars) stats.push(['Points', r.total + ' / ' + R.stars[0] + ' to clear' + (won ? ' (cleared)' : '')]);
        if (bestDrop) stats.push(['Closest', bestDrop.name + ', ' + (bestDrop.raw < 0.05 ? 'bang on' : kmTxt(bestDrop.raw) + ' off')]);
        if (worst && n > 1) stats.push(['Farthest', worst.name + ', ' + kmTxt(worst.raw) + ' off']);
        if (n) stats.push(['Average miss', kmTxt(avg)]);
        if (r.lean) stats.push(['Your pins lean', kmTxt(r.lean.km) + ' ' + r.lean.dir.toLowerCase()]);
        stats.push(['Stamps', res.filter(x => x.stamp).length + ' of ' + n + ' drops' + (r.newStamps.length ? ', ' + r.newStamps.length + ' new' : '') + ' (book ' + allStamps() + ' / 60)'], ['Tips', '+' + KV.inr(coins) + ' (total ' + KV.inr(S.coins) + ')']);
        return { score: r.total, display: String(r.total), title, blurb, note: notes.join(' '), stats, sub, nextLabel, stars: R.stars ? stars : undefined };
      }

      // ---------- versus: card, race on screen, result ----------
      const VX = C.versus;
      const vsSpec = seed => vsUnpack(seed), vsNew = () => vsSpec(vsFresh(S.vs.city, S.vs.mask));
      function showVersus() {
        const root = KV.el('div', 'locality-menu locality-versus'), V = S.vs;
        root.append(KV.el('h3', '', 'Versus'), KV.el('p', 'locality-sub', 'One map, one order, everybody racing for it. The first <b>correct</b> drop takes the most.'));
        const cast = KV.el('div', 'locality-cast');
        RIVALS.forEach((b, i) => {
          const on = !!(V.mask & (1 << i)), w = V.wins[b.id];
          const e = btn('<i style="background:' + b.color + '"></i><span><b>' + b.name + '</b><small>' + b.what + '</small>' + (w ? '<small class="locality-won">Beaten ' + w + (w === 1 ? ' time' : ' times') + '</small>' : '') + '</span>', 'locality-rival' + (on ? ' on' : ' alt'), 'rival:' + b.id, () => {
            const m = V.mask ^ (1 << i); if (!m) return; V.mask = m; save(); showVersus();
          });
          e.setAttribute('aria-pressed', String(on)); cast.append(e);
        });
        const tabs = KV.el('div', 'locality-tabs locality-six');
        cityIds().forEach(id => { const b = btn(SHORT[id], id === V.city ? '' : 'alt', 'vcity:' + id, () => { V.city = id; save(); showVersus(); }); b.setAttribute('aria-label', CITY[id].name); b.setAttribute('aria-pressed', String(id === V.city)); tabs.append(b); });
        const n = RIVALS.filter((b, i) => V.mask & (1 << i)).length, go = btn('Race ' + (n === 1 ? 'one rival' : n === 2 ? 'two rivals' : 'all three'), 'locality-go', 'race', () => startVersus(vsNew())), row = KV.el('div', 'locality-two');
        row.append(btn('Two players<small>One phone, a thumb each</small>', 'alt', 'duel', () => startVersus(Object.assign(vsNew(), { duel: true }))), btn('Menu', 'alt', 'menu', () => showMenu()));
        root.append(cast, tabs, go, row); mount(root); go.focus({ preventScroll: true });
      }
      function concludeVersus(Q) {
        const spec = Q.spec, T = Q.table(), top = T[0], draw = T[1].total === top.total, me = Q.riders[0], rows = T.map((r, i) => [(i + 1) + '. ' + r.name, r.total + ' points, first ' + r.firsts + (r.firsts === 1 ? ' time' : ' times')]);
        const avg = r => r.res.reduce((a, x) => a + x.raw, 0) / r.res.length;
        if (spec.duel) {
          pending = { mode: 'v', spec: Object.assign(vsNew(), { duel: true }) };
          return { score: top.total, display: Q.riders[0].total + ' : ' + Q.riders[1].total, title: draw ? 'Barabar' : top.name + ' Side Jeet Gaya', sub: 'Versus \u00b7 ' + Q.city.name + ' \u00b7 two players', nextLabel: 'Rematch',
            blurb: draw ? 'Same points, same phone, one argument.' : (T[1] === me ? 'Left' : 'Right') + ' side buys the chai.', stats: rows.concat(Q.riders.map(r => [r.name + ', average miss', kmTxt(avg(r))])), versus: true, won: true };
        }
        const won = top === me && !draw, place = T.indexOf(me) + 1, notes = [], rivals = Q.riders.slice(1), lead = T[0] === me ? T[1] : T[0], f = spec.friend;
        if (won) { rivals.forEach(r => { S.vs.wins[r.id] = Math.min(9999, S.vs.wins[r.id] + 1); }); save(); }
        let title = won ? 'Sabse Pehle Pahunche' : draw && me.total === top.total ? 'Photo Finish' : 'Order ' + lead.name + ' Le Gaya', blurb;
        const wrongFirst = lead.res.filter(x => x.nth === 0 && !x.sahi).length, beat = me.res.filter(x => x.sahi && x.rank > 0).length;
        if (won) blurb = rivals.length > 1 ? 'The whole pack is still looking for parking.' : { pintu: 'Pintu followed you everywhere, including to second place.', sunny: 'Sunny got there faster. Just not there.', madam: 'Meter Madam has asked for your number. Professionally.' }[lead.id];
        else blurb = { pintu: 'Beaten by someone who was following you.', sunny: 'Sunny guessed loudly, and today the guesses landed.', madam: 'Meter Madam did not even look at the map.' }[lead.id];
        if (f != null) { title = me.total > f ? 'Dost Ko Hara Diya' : me.total === f ? 'Dosti Barabar' : 'Dost Jeet Gaya'; notes.push(me.total > f ? 'You beat your friend\u2019s ' + f + ' by ' + (me.total - f) + '.' : me.total === f ? 'Exactly the same as your friend: ' + f + '.' : 'Your friend\u2019s ' + f + ' stands. You were ' + (f - me.total) + ' short.'); }
        if (!won && beat > 1) notes.push('You had ' + beat + ' right, but late. Set off sooner.');
        else if (!won && wrongFirst > 1) notes.push(lead.name + ' was first and wrong ' + wrongFirst + ' times.');
        const again = f != null && me.total <= f;
        pending = { mode: 'v', spec: again ? spec : Object.assign(vsSpec(vsFresh(spec.city, spec.mask))) };
        return { score: me.total, display: String(me.total), title, blurb, note: notes.join(' '), sub: 'Versus \u00b7 ' + Q.city.name + ' \u00b7 ' + ['1st', '2nd', '3rd', '4th'][place - 1] + ' of ' + T.length, nextLabel: again ? 'Same match again' : 'Rematch',
          stats: rows.concat([['Your average miss', kmTxt(avg(me))]]), versus: true, won: f != null ? me.total > f : won, challenge: { seed: spec.seed, score: me.total } };
      }

      function startVersus(spec) {
        clear(); if (dead) return;
        const root = KV.el('div', 'locality-play'), cv = KV.makeCanvas(root, W, H), ctx = cv.ctx, canvas = cv.canvas, duel = !!spec.duel;
        root.append(btn('Menu', 'alt locality-home' + (duel ? ' locality-mid' : ''), 'menu', () => showVersus()));
        node = root; stage.appendChild(root);
        const calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches), fine = !!(window.matchMedia && matchMedia('(pointer: fine)').matches);
        const V = VX.view, TOP = V.ticket + V.strip, BOT = H - (duel ? V.pads : V.bottom), rect = { x: 0, y: TOP, w: W, h: BOT - TOP };
        const Q = makeRace(spec, C, rect), R = Q.riders, me = R[0], s = Q.s, T = KV.draw.text, { fitText, drawPeg, drawParcel, drawScooter, drawJam } = painter(ctx);
        const DROP = { x: 96, y: BOT + 10, w: 168, h: V.bottom - 20 };
        // two players: a thumb pad and a DROP key each, left and right, so no hand is ever over the map
        const PADS = duel ? R.map((r, i) => ({ r, x: i ? W - 156 : 8, y: BOT + 8, w: 148, h: 82, k: { x: i ? W - 156 : 8, y: BOT + 96, w: 148, h: 46 }, press: 0 })) : [];
        const off = document.createElement('canvas'); off.width = canvas.width; off.height = canvas.height;
        const og = off.getContext('2d'); og.scale(canvas.width / W, canvas.height / H); paintMap(og, Q.pr, Q.city, rect, { labels: true, roads: true });
        const parts = [], floats = [], trail = [], pegs = [], drags = {};
        let shake = 0, banner = { text: Q.city.name, t: 1.6 }, press = 0, tick = 0, doneT = 0, over = false, trailT = 0, padHint = 0, lastFlash = 0;
        const teach = duel || !S.tut;
        const burst = (x, y, color, n) => { if (calm) n = Math.ceil(n / 3); for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = 30 + Math.random() * 90; parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 20, life: 0.5 + Math.random() * 0.4, color, size: 2 + Math.random() * 2.5 }); } };
        const say = (text, x, y, color) => floats.push({ text, x: KV.clamp(x, 40, W - 40), y: Math.max(y, rect.y + 12), life: 1.2, color: color || '#fff1cf' });

        // ---------- input ----------
        const pinTo = (r, x, y) => { if (Q.setPin(r, x, y)) KV.sfx('tick'); };
        function action(r) {
          press = 1; const pd = PADS.find(p => p.r === r); if (pd) pd.press = 1;
          if (Q.phase === 'reveal') { Q.skip(); return; }
          if (Q.press(r)) KV.sfx('tick');
        }
        const inside = (p, b, m) => p.x >= b.x - m && p.x <= b.x + b.w + m && p.y >= b.y - m && p.y <= b.y + b.h + m;
        const down = e => {
          e.preventDefault(); const p = cv.toLocal(e); if (over) return;
          if (Q.phase === 'reveal' && !duel) { action(me); return; }
          try { canvas.setPointerCapture(e.pointerId); } catch (x) { /* older browsers */ }
          if (duel) {
            const pd = PADS.find(q => inside(p, q.k, 5)); if (pd) { action(pd.r); return; }
            const q = p.y >= BOT - 6 ? PADS[p.x < W / 2 ? 0 : 1] : null;
            if (q && !drags[e.pointerId]) drags[e.pointerId] = { pad: q, x: p.x, y: p.y }; else if (!q) padHint = 1.4;
            return;
          }
          if (inside(p, DROP, 4) || (p.y >= BOT && p.x > DROP.x && p.x < DROP.x + DROP.w)) { action(me); return; }
          if (p.y >= BOT) return;
          drags[e.pointerId] = { x0: p.x, y0: p.y, far: 0, touch: e.pointerType === 'touch' }; pinTo(me, p.x, p.y);
        };
        const move = e => {
          const d = drags[e.pointerId]; if (!d) return; const p = cv.toLocal(e);
          if (d.pad) { const g = VX.pad.gain, pin = d.pad.r.pin; pinTo(d.pad.r, pin.x + (p.x - d.x) * g, pin.y + (p.y - d.y) * g); d.x = p.x; d.y = p.y; return; }
          d.far = Math.max(d.far, Math.hypot(p.x - d.x0, p.y - d.y0)); pinTo(me, p.x, p.y - (d.touch ? Math.min(C.scooter.touchLift, d.far * 0.8) : 0));
        };
        const up = e => { delete drags[e.pointerId]; };
        canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
        keys = KV.keys(k => { if (over) return; if (duel) { if (k === ' ' || k === 'f') action(R[0]); else if (k === 'enter') action(R[1]); } else if (k === ' ' || k === 'enter') action(me); });
        const steer = (r, dt, L, Rt, U, D) => { const h = ks => ks.some(k => keys.down.has(k)) ? 1 : 0, x = h(Rt) - h(L), y = h(D) - h(U); if (x || y) { const m = C.scooter.keyKm * s * dt / Math.hypot(x, y); pinTo(r, r.pin.x + x * m, r.pin.y + y * m); } };

        // ---------- update ----------
        const heard = {
          order() { Object.keys(drags).forEach(k => { if (!drags[k].pad) delete drags[k]; }); trail.length = 0; tick = 0; },
          drop(e) { burst(e.r.x, e.r.y, e.r.color, 8); if (!e.forced) { KV.sfx('tap'); } },
          last(e) { lastFlash = 1; shake = Math.max(shake, 3); banner = { text: (e.r === me && !duel ? 'You dropped' : e.r.name + ' dropped') + '. Last call!', t: 1.3 }; KV.sfx('coin'); },
          tail(e) { say(KV.pick(['Bhaiya, wait!', 'Peeche peeche', 'Same way!']), e.r.x, e.r.y - 14, e.r.color); },
          shove(e) { shake = Math.max(shake, 3); burst(e.x, e.y, '#fff1cf', 5); say(KV.pick(['Side!', 'Arre!', 'Pom pom']), e.x, e.y - 14, '#ff8f7a'); KV.sfx('bad'); },
          hit() {
            const g = R.find(r => r.now.rank === 0); pegs.push({ key: Q.key, name: Q.place.name, x: Q.target.x, y: Q.target.y });
            burst(Q.target.x, Q.target.y, g ? g.color : '#ff8f7a', 16); if (g) say(g === me && !duel ? 'You got it!' : g.name + ' got it', Q.target.x, Q.target.y - 34, g.color);
            const mine = duel ? !!g : g === me; KV.sfx(mine ? 'coin' : g ? 'good' : 'bad'); if (!g) shake = 6;
          },
          done() { over = true; doneT = 0.9; }
        };
        function update(dt) {
          shake *= Math.pow(0.002, dt); press = Math.max(0, press - dt * 5); PADS.forEach(p => { p.press = Math.max(0, p.press - dt * 5); }); padHint = Math.max(0, padHint - dt); lastFlash = Math.max(0, lastFlash - dt);
          if (banner) { banner.t -= dt; if (banner.t <= 0) banner = null; }
          for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 160 * dt; if (p.life <= 0) parts.splice(i, 1); }
          for (let i = floats.length - 1; i >= 0; i--) { const f = floats[i]; f.life -= dt; f.y -= 22 * dt; if (f.life <= 0) floats.splice(i, 1); }
          for (let i = trail.length - 1; i >= 0; i--) { trail[i].life -= dt; if (trail[i].life <= 0) trail.splice(i, 1); }
          if (over) { doneT -= dt; if (doneT <= 0) { const out = concludeVersus(Q); clear(); api.end(out); } return; }
          if (duel) { steer(R[0], dt, ['a'], ['d'], ['w'], ['s']); steer(R[1], dt, ['arrowleft'], ['arrowright'], ['arrowup'], ['arrowdown']); }
          else steer(me, dt, ['arrowleft', 'a'], ['arrowright', 'd'], ['arrowup', 'w'], ['arrowdown', 's']);
          Q.update(dt, teach && Q.idx === 0 && Q.clock < VX.teachMax && R.some(r => r.human && !r.moved));
          Q.ev.splice(0).forEach(e => { if (heard[e.type]) heard[e.type](e); });
          trailT -= dt; if (trailT <= 0) { trailT = 0.06; if (Q.phase === 'aim') R.forEach(r => { if (r.go && !r.out) trail.push({ x: r.x - Math.cos(r.a) * 7, y: r.y - Math.sin(r.a) * 7, life: 1, color: r.color }); }); }
          if (Q.phase === 'aim' && Q.t < C.warnSeconds + 0.3 && Math.ceil(Q.t) !== tick) { tick = Math.ceil(Q.t); KV.sfx('tick'); }
          const n = Math.min(Q.idx + 1, Q.orders.length) + ' / ' + Q.orders.length, best = Q.table().find(r => r !== me);
          api.hud(duel ? [['Order', n], ['Left', R[0].total], ['Right', R[1].total]] : [['Order', n], ['You', me.total], spec.friend != null ? ['Friend', spec.friend] : [best.name, best.total, best.total > me.total]]);
        }

        // ---------- drawing ----------
        const DISPLAY = '"Rozha One", "Noto Serif Devanagari", Georgia, serif', BODY = '"Baloo 2", system-ui, sans-serif', INK = '#06222a', CREAM = '#fff1cf';
        function drawTicket() {
          const p = Q.place, show = Q.phase === 'reveal' && Q.hit, slide = Q.phase === 'ready' ? -V.ticket * Math.pow(1 - KV.clamp(Q.pt / 0.35, 0, 1), 3) * (Q.idx || Q.pt ? 1 : 0) : 0;
          KV.draw.rr(ctx, 0, 0, W, V.ticket, 0, INK); ctx.save(); ctx.translate(0, slide); KV.draw.rr(ctx, 0, 0, W, V.ticket, 0, show ? '#17694a' : CREAM);
          if (show) {
            ctx.lineWidth = 2; KV.draw.rr(ctx, 4, 4, W - 8, V.ticket - 8, 7, null, '#fff'); fitText(p.script, 14, 16, 200, 12.5, '#d6f0e2', 'left', BODY, 700); fitText(p.name, 14, 37, 215, 22, '#fff', 'left', DISPLAY, 400); fitText(p.tag, 14, 58, W - 28, 11.5, '#eaf7ef', 'left', BODY, 700);
            if (!duel) T(ctx, me.now.raw < 0.05 ? 'Bang on' : kmTxt(me.now.raw) + ' off', W - 14, 34, 15, me.now.sahi ? '#f5b700' : '#ffb3a3', 'right', 800);
          } else {
            T(ctx, 'ORDER ' + Math.min(Q.idx + 1, Q.orders.length) + ' / ' + Q.orders.length, 12, 12, 10, '#e8327c', 'left', 800); T(ctx, Q.last ? 'LAST CALL' : Q.city.name.toUpperCase(), W - 12, 12, 10, Q.last ? '#e8327c' : 'rgba(6,34,42,.6)', 'right', 800);
            fitText(p.name, 12, 37, 216, 26, INK, 'left', DISPLAY, 400); fitText(p.script, W - 12, 36, 116, 14, 'rgba(6,34,42,.78)', 'right', BODY, 700);
            const f = KV.clamp(Q.t / Q.time, 0, 1), warn = Q.last || Q.t < C.warnSeconds, bw = W - 24, h = Q.last ? 9 : 6;
            KV.draw.rr(ctx, 12, V.ticket - 9 - h / 2, bw, h, 3, 'rgba(6,34,42,.18)'); if (f > 0) KV.draw.rr(ctx, 12, V.ticket - 9 - h / 2, Math.max(5, bw * f), h, 3, warn ? '#e8327c' : f > 0.5 ? '#35b37a' : '#f5b700');
          }
          ctx.restore(); ctx.fillStyle = INK; ctx.fillRect(0, V.ticket - 1, W, V.strip + 2);
          // one chip per rider, always in the same place: colour, name, total; the parcel lights up in the order they dropped
          const n = R.length, w = (W - 6 - (n - 1) * 4) / n, top = Math.max(...R.map(r => r.total));
          R.forEach((r, i) => {
            const x = 3 + i * (w + 4), y = V.ticket + 3, h = V.strip - 5, lead = top > 0 && r.total === top; ctx.lineWidth = 2;
            KV.draw.rr(ctx, x + 1, y, w - 2, h, 6, r.color, lead ? '#fff' : INK); fitText(r.name, x + 7, y + h / 2 + 1, w - 47, n > 3 ? 11 : 12.5, INK, 'left', BODY, 800);
            if (show) T(ctx, '+' + r.now.pts, x + w - 7, y + h / 2 + 1, 13, r.now.rank === 0 ? '#fff' : INK, 'right', 800);
            else { T(ctx, String(r.total), x + w - 7, y + h / 2 + 1, 13, INK, 'right', 800); if (r.out) drawParcel(x + w - 36, y + h / 2, 0.8, CREAM); }
          });
        }
        function key(b, r, dn, label, lit) {
          KV.draw.rr(ctx, b.x + 4, b.y + 4, b.w, b.h, 10, '#02141a'); ctx.lineWidth = 3;
          KV.draw.rr(ctx, b.x + dn, b.y + dn, b.w, b.h, 10, lit, CREAM); fitText(label, b.x + b.w / 2 + dn, b.y + b.h / 2 + dn + 1, b.w - 12, 21, INK, 'center', BODY, 800);
        }
        const labelOf = r => over ? 'MATCH OVER' : Q.phase === 'reveal' ? 'NEXT' : r.out ? 'DROPPED' : r.armed ? 'RIDING\u2026' : 'DROP', litOf = r => over || r.out && Q.phase !== 'reveal' ? '#7f959b' : Q.phase === 'reveal' ? '#35b37a' : r.armed ? CREAM : r.color;
        function drawDash() {
          KV.draw.rr(ctx, 0, BOT, W, H - BOT, 0, INK); ctx.fillStyle = '#f5b700'; ctx.fillRect(0, BOT, W, 2);
          if (!duel) {
            key(DROP, me, press > 0 ? 3 : 0, labelOf(me), litOf(me)); const f = spec.friend;
            T(ctx, 'POINTS', W - 44, BOT + 16, 9.5, '#f5b700', 'center', 800); T(ctx, String(me.total), W - 44, BOT + 36, 22, f != null && me.total > f ? '#7be0ab' : CREAM, 'center', 800);
            if (f != null) T(ctx, me.total > f ? 'Dost beaten' : 'Beat ' + f, W - 44, BOT + 57, 11, '#f5b700', 'center', 800); return;
          }
          PADS.forEach((p, i) => {
            const r = p.r, active = Object.keys(drags).some(k => drags[k].pad === p), cx = p.x + p.w / 2, cy = p.y + p.h / 2;
            ctx.lineWidth = active ? 3.5 : 2; KV.draw.rr(ctx, p.x, p.y, p.w, p.h, 12, active ? '#12505f' : '#0d3b48', r.color);
            ctx.fillStyle = r.color; ctx.globalAlpha = active ? 0.9 : 0.5; [0, 1, 2, 3].forEach(k => { ctx.save(); ctx.translate(cx, cy); ctx.rotate(k * Math.PI / 2); ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(7, -20); ctx.lineTo(-7, -20); ctx.closePath(); ctx.fill(); ctx.restore(); }); ctx.beginPath(); ctx.arc(cx, cy, 6, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
            if (fine) T(ctx, i ? 'arrows' : 'W A S D', p.x + 8, p.y + 11, 10, CREAM, 'left', 700);
            key(p.k, r, p.press > 0 ? 3 : 0, labelOf(r) + (fine && labelOf(r) === 'DROP' ? (i ? ' (Enter)' : ' (Space)') : ''), litOf(r));
          });
        }
        function hand(x, y, tx, ty, color) {
          const t = (Q.clock % 1.8) / 1.8, k = 1 - Math.pow(1 - Math.min(1, t * 1.4), 3); ctx.globalAlpha = t > 0.85 ? (1 - t) / 0.15 : 1;
          ctx.beginPath(); ctx.arc(x + tx * k, y + ty * k, 11, 0, 7); ctx.fillStyle = 'rgba(255,241,207,.92)'; ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.stroke(); ctx.globalAlpha = 1;
        }
        function draw() {
          const clock = Q.clock, rv = Q.phase === 'reveal';
          ctx.save(); if (shake > 0.3 && !calm) ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
          ctx.fillStyle = INK; ctx.fillRect(-10, -10, W + 20, H + 20); ctx.drawImage(off, 0, 0, W, H);
          ctx.save(); ctx.beginPath(); ctx.rect(rect.x, rect.y, rect.w, rect.h); ctx.clip();
          Q.jams.forEach(j => drawJam(j, clock, s));
          // where each local rider lives: a hint about what they know
          R.forEach(r => { if (!r.home || r.id === 'madam') return; ctx.save(); ctx.translate(r.home.x + (r.id === 'pintu' ? 9 : -9), r.home.y); ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(0, -6); ctx.lineTo(6, 0); ctx.lineTo(4, 0); ctx.lineTo(4, 6); ctx.lineTo(-4, 6); ctx.lineTo(-4, 0); ctx.closePath(); ctx.fillStyle = r.color; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore(); });
          trail.forEach(t => { ctx.globalAlpha = t.life * 0.75; ctx.beginPath(); ctx.arc(t.x, t.y, 2.4 * t.life + 0.8, 0, 7); ctx.fillStyle = t.color; ctx.fill(); }); ctx.globalAlpha = 1;
          pegs.forEach(g => { if (rv && g.key === Q.key) return; const l = g.x > W - 90; drawPeg(g.x, g.y, '#7f959b', 3.4); pill(ctx, g.name, l ? g.x - 7 : g.x + 7, g.y - 8, 8.5, INK, 'rgba(255,241,207,.85)', l ? 'right' : 'left'); });
          if (rv || Q.phase === 'aim' || Q.phase === 'tail') R.forEach(r => {
            if (!r.out) return;
            if (rv) { const p = KV.clamp(Q.rt / VX.reveal.line, 0, 1); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(r.out.x, r.out.y); ctx.lineTo(r.out.x + (Q.target.x - r.out.x) * p, r.out.y + (Q.target.y - r.out.y) * p); ctx.strokeStyle = INK; ctx.lineWidth = 4.6; ctx.stroke(); ctx.setLineDash([6, 5]); ctx.strokeStyle = r.color; ctx.lineWidth = 2.6; ctx.stroke(); ctx.setLineDash([]); }
          });
          R.forEach(r => { if (r.out && Q.phase !== 'ready') { drawParcel(r.out.x, r.out.y, 1.25, r.color); T(ctx, String(r.out.nth + 1), r.out.x, r.out.y + 0.5, 9.5, INK, 'center', 800); } });
          if (rv && Q.hit) {
            const since = Q.rt - VX.reveal.line, rip = since % 1.1, x = Q.target.x, y = Q.target.y, l = x > W - 100;
            ctx.beginPath(); ctx.arc(x, y, 5 + rip * 26, 0, 7); ctx.strokeStyle = 'rgba(53,179,122,' + (1 - rip / 1.1) + ')'; ctx.lineWidth = 2.5; ctx.stroke();
            drawPeg(x, y, '#35b37a', 4.8 * Math.min(1, since / 0.18)); pill(ctx, Q.place.name, l ? x - 9 : x + 9, y - 10, 10.5, '#fff', '#17694a', l ? 'right' : 'left');
          }
          if (!rv && Q.phase !== 'done') R.forEach(r => {
            if (!r.human || r.out || !r.moved) return;
            if (Math.hypot(r.x - r.pin.x, r.y - r.pin.y) > 3) { ctx.beginPath(); ctx.moveTo(r.x, r.y); ctx.lineTo(r.pin.x, r.pin.y); ctx.setLineDash([2, 5]); ctx.lineDashOffset = -clock * 22; ctx.strokeStyle = 'rgba(6,34,42,.75)'; ctx.lineWidth = 2; ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; }
            const pu = 1 + (calm ? 0 : Math.sin(clock * 6) * 0.12), col = duel ? r.color : r.armed ? '#f5b700' : '#e8327c';
            ctx.beginPath(); ctx.arc(r.pin.x, r.pin.y, 8 * pu, 0, 7); ctx.strokeStyle = INK; ctx.lineWidth = 4.4; ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.stroke();
            ctx.beginPath(); [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(v => { ctx.moveTo(r.pin.x + v[0] * 9, r.pin.y + v[1] * 9); ctx.lineTo(r.pin.x + v[0] * 13, r.pin.y + v[1] * 13); }); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
          });
          R.slice().reverse().forEach(r => {
            if (!duel && r === me) { ctx.beginPath(); ctx.arc(r.x, r.y, 13, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke(); }
            drawScooter({ x: r.x, y: r.y, a: r.a, v: r.go ? 20 : 0, sq: r.sq, jam: r.jam || r.slow > 0 }, clock, false, r === me && !duel ? null : { body: r.color, box: r.color, head: r.color });
          });
          parts.forEach(p => { ctx.globalAlpha = KV.clamp(p.life * 2, 0, 1); ctx.fillStyle = p.color; ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size); }); ctx.globalAlpha = 1;
          floats.forEach(f => { ctx.globalAlpha = KV.clamp(f.life * 1.6, 0, 1); ctx.font = '800 14px ' + BODY; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.strokeText(f.text, f.x, f.y); ctx.fillStyle = f.color; ctx.fillText(f.text, f.x, f.y); }); ctx.globalAlpha = 1;
          if (lastFlash > 0) { ctx.strokeStyle = 'rgba(232,50,124,' + lastFlash + ')'; ctx.lineWidth = 10; ctx.strokeRect(rect.x, rect.y, rect.w, rect.h); }
          const idle = teach && Q.idx === 0 && !rv;
          if (idle && !duel) { if (!me.moved) { hand(me.x, me.y + 12, 74, -58, INK); KV.draw.banner(ctx, 'Drag on the map. The scooter follows.', W, BOT - 24); } else if (!me.armed && !me.out) KV.draw.banner(ctx, 'Think it is there? Press DROP.', W, BOT - 24, '#e8327c'); }
          else if (duel && (padHint > 0 || idle && R.some(r => !r.moved))) KV.draw.banner(ctx, 'Slide on your pad, then DROP', W, BOT - 24);
          if (banner) { ctx.globalAlpha = KV.clamp(banner.t * 3, 0, 1); KV.draw.banner(ctx, banner.text, W, rect.y + 24, INK, '#f5b700'); ctx.globalAlpha = 1; }
          ctx.restore(); drawTicket(); drawDash();
          if (idle && duel) PADS.forEach(p => { if (!p.r.moved) hand(p.x + p.w / 2 - 24, p.y + p.h / 2 + 14, 48, -28, p.r.color); });
          ctx.restore();
        }
        live = () => ({ versus: true, duel, seed: spec.seed, phase: Q.phase, idx: Q.idx, t: Q.t, scale: s, friend: spec.friend, target: Q.target, place: Q.place.name, drop: DROP, pads: PADS.map(p => ({ x: p.x, y: p.y, w: p.w, h: p.h, k: p.k })), riders: R.map(r => ({ id: r.id, x: r.x, y: r.y, pin: { x: r.pin.x, y: r.pin.y }, out: r.out && { x: r.out.x, y: r.out.y, nth: r.out.nth }, armed: r.armed, total: r.total })) });
        game = KV.loop(dt => { update(dt); if (game) draw(); });
      }

      // ---------- one run ----------
      function startRun(R) {
        clear(); if (dead) return;
        const root = KV.el('div', 'locality-play'), cv = KV.makeCanvas(root, W, H), ctx = cv.ctx, canvas = cv.canvas;
        root.append(btn('Menu', 'alt locality-home', 'menu', () => showMenu()));
        node = root; stage.appendChild(root);
        const calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
        const V = C.view, BOT = H - V.bottom, rect = { x: 0, y: V.top, w: W, h: BOT - V.top }, DROP = { x: 96, y: BOT + 10, w: 168, h: V.bottom - 20 };
        const layer = () => { const c = document.createElement('canvas'); c.width = canvas.width; c.height = canvas.height; const g = c.getContext('2d'); g.scale(canvas.width / W, canvas.height / H); return [c, g]; };
        const [off, og] = layer(), [fx, fg] = layer();
        const SC = C.scooter, K = R.kit, T = KV.draw.text, rnd = R.rnd || Math.random, dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
        const easeOut = t => 1 - Math.pow(1 - KV.clamp(t, 0, 1), 3), back = t => { t = KV.clamp(t, 0, 1); return Math.max(0.02, 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2)); };
        let city, pr, s = 1, M = {}, ease = 1, jams = [], clouds = [], floods = [], floodPlan = [], pegs = [], stPx = [], hwy = [];
        const sc = { x: 0, y: 0, a: -Math.PI / 2, v: 0, sq: 0, jam: false }, pin = { x: 0, y: 0 };
        let order = null, idx = 0, total = 0, lives = R.lives || 0, block = 0, blockLeft = 0, queue = R.queue.slice();
        const results = [], parts = [], floats = [], trail = [], newStamps = [];
        let shake = 0, clock = 0, drag = null, armed = false, moved = false, banner = null, done = false, doneT = 0, trailT = 0, jamSaid = 0, press = 0, lastTick = 0;

        const along = alongRoute;
        const inMap = (x, y, pad) => x > rect.x + pad && x < rect.x + rect.w - pad && y > rect.y + pad && y < rect.y + rect.h - pad;
        function setCity(id, mods) {
          city = CITY[id]; M = mods || {}; pr = projection(city, M.rot, rect); s = pr.s; ease = C.cityEase[id] || 1;
          og.clearRect(0, 0, W, H); paintMap(og, pr, city, rect, { night: !!M.night, labels: !M.nolabels, roads: !M.noroads, stations: !!M.metro });
          hwy = M.noroads ? [] : city.roads.filter(r => r[0] === 2).map(r => {
            const q = r[1].map(p => pr.P(p[0], p[1])), cum = [0];
            for (let i = 1; i < q.length; i++) cum[i] = cum[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]);
            return { q, cum, len: cum[cum.length - 1] };
          });
          jams = [];
          for (let i = 0; i < (M.traffic || 0) && hwy.length; i++) {
            const r = hwy[i % hwy.length]; let d = 0, p = null;
            for (let k = 0; k < 20; k++) { d = rnd() * r.len; p = along(r, d); if (inMap(p[0], p[1], 12)) break; }
            jams.push({ r, d, v: (rnd() < 0.5 ? -1 : 1) * C.traffic.speedKm * s * (0.6 + rnd() * 0.7), x: p[0], y: p[1], a: p[2] });
          }
          clouds = [];
          for (let i = 0; i < (M.fog || 0); i++) {
            const a = rnd() * 6.283, v = C.fog.speedKm * s * (0.6 + rnd() * 0.8);
            clouds.push({ x: rect.x + rnd() * rect.w, y: rect.y + rnd() * rect.h, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: C.fog.radiusKm * s * K.fogK * (0.8 + rnd() * 0.4), lobes: [0, 1, 2, 3, 4, 5].map(() => [rnd() * 2 - 1, rnd() * 2 - 1, 0.42 + rnd() * 0.25]) });
          }
          floods = []; pegs = []; floodPlan = M.flood ? planFloods() : [];
          stPx = M.metro ? city.stations.map(st => { const q = pr.P(st[1], st[2]); return { name: st[0], x: q[0], y: q[1] }; }) : [];
          const h = pr.P(city.hub[0], city.hub[1]); sc.x = pin.x = h[0]; sc.y = pin.y = h[1]; sc.v = 0;
        }
        // Waterlogging: the biggest dry-free patches between the localities, picked once, rising one by one as the level goes on.
        function planFloods() {
          const F = C.flood, pts = Object.keys(city.places).map(k => { const p = city.places[k]; return pr.P(p.lat, p.lon); }), keep = F.keepKm * s, pad = 0.5 * s;
          const x0 = Math.max(rect.x, Math.min(...pts.map(q => q[0])) - pad), x1 = Math.min(rect.x + rect.w, Math.max(...pts.map(q => q[0])) + pad);
          const y0 = Math.max(rect.y, Math.min(...pts.map(q => q[1])) - pad), y1 = Math.min(rect.y + rect.h, Math.max(...pts.map(q => q[1])) + pad), cand = [];
          for (let i = 0; i < 260; i++) {
            const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0), r = Math.min(F.radiusKm * s, ...pts.map(q => Math.hypot(q[0] - x, q[1] - y) - keep));
            // only patches that sit across a straight ride between two localities are worth having
            const across = pts.some((p, a) => pts.some((q, b) => { if (b <= a) return false; const dx = q[0] - p[0], dy = q[1] - p[1], t = KV.clamp(((x - p[0]) * dx + (y - p[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(p[0] + dx * t - x, p[1] + dy * t - y) < r * 0.6; }));
            if (r >= F.minKm * s && across) cand.push({ x, y, r, k: 0 });
          }
          cand.sort((a, b) => b.r - a.r); const out = [];
          cand.forEach(c => { if (out.length < F.count && out.every(o => Math.hypot(o.x - c.x, o.y - c.y) > o.r + c.r + 0.8 * s)) out.push(c); });
          return out;
        }
        function addFlood() { for (let i = floods.length ? 1 : 2; i > 0 && floodPlan.length; i--) floods.push(floodPlan.shift()); }
        function burst(x, y, color, n) { if (calm) n = Math.ceil(n / 3); for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = 30 + Math.random() * 90; parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 20, life: 0.5 + Math.random() * 0.4, color, size: 2 + Math.random() * 2.5 }); } }
        const say = (text, x, y, color) => floats.push({ text, x: KV.clamp(x, 30, W - 30), y, life: 1.3, color: color || '#fff1cf' });

        function nextOrder() {
          if (R.mode === 'e' && blockLeft <= 0) {
            const mk = C.endless.mods[block % C.endless.mods.length];
            setCity(R.order[block % R.order.length], modObj(mk));
            queue = shuffled(Object.keys(city.places), Math.random).slice(0, C.endless.perCity); blockLeft = queue.length; block++;
            banner = { text: city.name + (mk ? ' \u00b7 ' + MODTXT[mk] : ''), t: 2.2 };
          }
          const n = M.double && queue.length >= 2 ? 2 : 1, keys = queue.splice(0, n);
          const targets = keys.map(k => {
            const p = city.places[k]; let lat = p.lat, lon = p.lon, label = p.name, st = null;
            if (M.metro) { const q = city.stations.find(x => x[0] === city.stFor[k]); if (q) { st = q[0]; lat = q[1]; lon = q[2]; label = q[0]; } }
            const xy = pr.P(lat, lon); return { p, x: xy[0], y: xy[1], label, st };
          });
          const base = R.time(idx) * (n === 2 ? C.double.timeMult : 1) + K.extra;
          order = { targets, time: base, t: base, phase: 'ready', pt: 0, drops: [], res: null, rt: 0, hit: false, hold: !!R.tut && idx === 0, decoy: null, rang: -9, hints: null };
          if (M.change && n === 1) {
            const others = Object.keys(city.places).filter(k => k !== keys[0] && !pegs.some(g => g.key === k));
            if (others.length) { order.decoy = city.places[KV.pick(others)]; order.switchAt = base * (1 - C.change.at); }
          }
          if (M.flood) addFlood();
          if (K.gps) order.hints = targets.map(t => { const a = Math.random() * 6.283, d = Math.random() * C.hint.offset * C.hint.radiusKm * s; return { x: t.x + Math.cos(a) * d, y: t.y + Math.sin(a) * d }; });
          armed = false; moved = false; drag = null;
        }

        function drop(forced) {
          if (!order || order.phase !== 'aim') return;
          let st = null;
          if (stPx.length) { st = stPx.reduce((b, q) => (dist(q, sc) < dist(b, sc) ? q : b)); sc.x = pin.x = st.x; sc.y = pin.y = st.y; }
          order.drops.push({ x: sc.x, y: sc.y, st: st && st.name, t: Math.max(0, order.t) });
          sc.sq = 1; burst(sc.x, sc.y, '#e8327c', 8); KV.sfx('tap'); armed = false;
          if (order.drops.length < order.targets.length && !forced) { say('1 of 2 dropped', sc.x, sc.y - 16, '#f5b700'); return; }
          while (order.drops.length < order.targets.length) order.drops.push({ x: sc.x, y: sc.y, st: st && st.name, t: 0 });
          const Tg = order.targets, D = order.drops; let map = [0, 1];
          if (Tg.length === 2 && dist(D[0], Tg[1]) + dist(D[1], Tg[0]) < dist(D[0], Tg[0]) + dist(D[1], Tg[1])) map = [1, 0];
          order.res = Tg.map((t, i) => {
            const d = D[map[i]], raw = dist(d, t) / s, eff = t.st ? (d.st === t.st ? 0 : raw / ease) : Math.max(0, raw - (t.p.r || C.areaKm)) / ease;
            const base = Math.round(SCR.max * KV.clamp(1 - (eff - SCR.bullKm) / (SCR.zeroKm - SCR.bullKm), 0, 1)), bonus = base >= SCR.bonusFrom ? Math.round(SCR.speedBonus * KV.clamp(d.t / order.time, 0, 1)) : 0;
            const e = pr.km(d.x - t.x, d.y - t.y);
            return { t, d, raw: t.st && d.st === t.st ? 0 : raw, eff, pts: base + bonus, stamp: eff <= C.stampKm, miss: eff > C.missKm, key: t.p.key, name: t.p.name, city: city.id, ex: e[0], ey: e[1], isNew: false };
          });
          order.phase = 'reveal'; order.rt = 0; order.hit = false; drag = null;
          if (forced) { banner = { text: city.late.split('. ')[0] + '.', t: 2.4 }; shake = Math.max(shake, J.shakeLate); KV.sfx('bad'); }
          else if (!moved && order.time - D[0].t < C.blindSeconds) banner = { text: KV.pick(BLIND), t: 2 };
        }
        // The moment the line reaches the real spot: points, stamp, lives.
        function impact() {
          order.hit = true;
          order.res.forEach((r, i) => {
            total += r.pts; results.push(r); pegs.push({ key: r.key, name: r.name, x: r.t.x, y: r.t.y });
            S.life.drops++; if (r.raw <= C.badges.bull) S.life.bulls++;
            say('+' + r.pts, r.t.x, r.t.y - 22 - i * 4, r.miss ? '#ff8f7a' : '#fff1cf');
            if (r.stamp) {
              if (S.stamps[city.id][r.key] !== true) { S.stamps[city.id][r.key] = true; r.isNew = true; newStamps.push(r.t.p); }
              burst(r.t.x, r.t.y, '#f5b700', 14); burst(r.t.x, r.t.y, '#35b37a', 8);
            } else burst(r.t.x, r.t.y, r.miss ? '#ff8f7a' : '#fff1cf', 6);
            if (r.miss && R.mode === 'e') lives--;
          });
          const any = order.res.some(r => r.stamp), bad = order.res.some(r => r.miss);
          KV.sfx(any ? 'coin' : bad ? 'bad' : 'good'); shake = Math.max(shake, bad ? J.shakeMiss : any ? J.shakeStamp : 0);
          if (newStamps.length) save();
          const last = order.res[order.res.length - 1].t; pin.x = last.x; pin.y = last.y;
        }
        function advance() {
          const n = order.targets.length; idx += n; blockLeft -= n; order = null;
          if ((R.mode === 'e' && lives <= 0) || (R.mode !== 'e' && !queue.length)) { done = true; doneT = 0.7; return; }
          nextOrder();
        }
        function finish() {
          // where the wrong pins cluster, and which way the pins lean, for the title
          const mine = results.filter(r => r.city === city.id), P = C.persona, far = mine.filter(r => r.eff > P.farKm);
          let near = null, lean = null;
          if (far.length >= P.minFar) {
            const mx = far.reduce((a, r) => a + r.d.x, 0) / far.length, my = far.reduce((a, r) => a + r.d.y, 0) / far.length;
            if (far.every(r => Math.hypot(r.d.x - mx, r.d.y - my) <= P.spreadKm * s)) {
              let bd = 1e9; city.marks.forEach(m => { const q = pr.P(m[1], m[2]), d = Math.hypot(q[0] - mx, q[1] - my); if (d < bd && inMap(q[0], q[1], 0) && m[0].indexOf(',') < 0) { bd = d; near = m[0]; } });
              if (bd > 6 * s) near = null;
            }
          }
          if (mine.length >= 3) {
            const ex = mine.reduce((a, r) => a + r.ex, 0) / mine.length, ey = mine.reduce((a, r) => a + r.ey, 0) / mine.length, km = Math.hypot(ex, ey);
            if (km >= P.leanKm) lean = { km, dir: ['East', 'North-East', 'North', 'North-West', 'West', 'South-West', 'South', 'South-East'][((Math.round(Math.atan2(ey, ex) / (Math.PI / 4)) % 8) + 8) % 8] };
          }
          const out = conclude(R, { total, results, newStamps, near, lean, city: city.id });
          clear(); api.end(out);
        }

        // ---------- input ----------
        function movePin(x, y) { pin.x = KV.clamp(x, rect.x + 3, rect.x + rect.w - 3); pin.y = KV.clamp(y, rect.y + 3, rect.y + rect.h - 3); if (!moved) KV.sfx('tick'); moved = true; }
        function action() {
          press = 1;
          if (done || !order) return;
          if (order.phase === 'reveal') { if (order.hit && order.rt > C.reveal.line + C.reveal.skipAfter) order.rt = C.reveal.seconds; return; }
          if (order.phase !== 'aim') return;
          if (dist(sc, pin) <= Math.max(1.5, SC.arriveKm * s)) drop(false); else if (!armed) { armed = true; KV.sfx('tick'); }
        }
        const down = e => {
          e.preventDefault(); const p = cv.toLocal(e);
          if (done || !order) return;
          if (order.phase === 'reveal' || (p.x >= DROP.x && p.x <= DROP.x + DROP.w && p.y >= DROP.y - 4 && p.y <= H)) { action(); return; }
          if (p.y >= BOT) return;
          // A tap lands exactly; as a touch drags, the pin rises above the finger so the thumb does not hide it.
          drag = { id: e.pointerId, x0: p.x, y0: p.y, far: 0, touch: e.pointerType === 'touch' };
          try { canvas.setPointerCapture(e.pointerId); } catch (x) { /* older browsers */ }
          movePin(p.x, p.y);
        };
        const move = e => {
          if (!drag || e.pointerId !== drag.id || !order || order.phase === 'reveal') return;
          const p = cv.toLocal(e); drag.far = Math.max(drag.far, Math.hypot(p.x - drag.x0, p.y - drag.y0));
          movePin(p.x, p.y - (drag.touch ? Math.min(SC.touchLift, drag.far * 0.8) : 0));
        };
        const up = e => { if (drag && e.pointerId === drag.id) drag = null; };
        canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
        keys = KV.keys(k => { if (k === ' ' || k === 'enter') action(); });

        // ---------- update ----------
        function ride(dt, boost) {
          const dx = pin.x - sc.x, dy = pin.y - sc.y, d = Math.hypot(dx, dy);
          let f = 1; if (!boost) jams.forEach(j => { if (Math.hypot(j.x - sc.x, j.y - sc.y) < C.traffic.radiusKm * s) f = Math.min(f, K.slow); });
          sc.jam = f < 1;
          const vmax = boost || K.speed * s * f;
          if (d > 0.4) {
            sc.v += (vmax - sc.v) * Math.min(1, SC.accel * dt);
            const step = Math.min(d, sc.v * dt), ox = sc.x, oy = sc.y; sc.x += dx / d * step; sc.y += dy / d * step;
            let da = Math.atan2(dy, dx) - sc.a; while (da > Math.PI) da -= 6.2832; while (da < -Math.PI) da += 6.2832; sc.a += da * Math.min(1, SC.turn * dt);
            if (!boost) floods.forEach(fl => {
              const r = fl.r * fl.k, fd = Math.hypot(sc.x - fl.x, sc.y - fl.y);
              if (fd < r && r > 2) {
                let nx = (sc.x - fl.x) / (fd || 1), ny = (sc.y - fl.y) / (fd || 1); if (!fd) { nx = 1; ny = 0; }
                // slide round the edge, on whichever side is nearer the pin
                let tx = -ny, ty = nx; if (tx * (pin.x - sc.x) + ty * (pin.y - sc.y) < 0) { tx = -tx; ty = -ty; }
                const px = fl.x + nx * r + tx * step * 0.9, py = fl.y + ny * r + ty * step * 0.9, pd = Math.hypot(px - fl.x, py - fl.y) || 1;
                sc.x = fl.x + (px - fl.x) / pd * r; sc.y = fl.y + (py - fl.y) / pd * r; sc.wet = 0.3;
              }
            });
            trailT -= dt; if (trailT <= 0 && Math.hypot(sc.x - ox, sc.y - oy) > 0.05) { trailT = 0.05; trail.push({ x: sc.x - Math.cos(sc.a) * 7, y: sc.y - Math.sin(sc.a) * 7, life: 0.7 }); }
          } else sc.v = 0;
          return d;
        }
        function update(dt) {
          clock += dt; shake *= Math.pow(0.002, dt); press = Math.max(0, press - dt * 5); sc.sq = Math.max(0, sc.sq - dt * 4); sc.wet = Math.max(0, (sc.wet || 0) - dt);
          if (banner) { banner.t -= dt; if (banner.t <= 0) banner = null; }
          jams.forEach(j => {
            j.d += j.v * dt; if (j.d < 0 || j.d > j.r.len) { j.v = -j.v; j.d = KV.clamp(j.d, 0, j.r.len); }
            const p = along(j.r, j.d); if (!inMap(p[0], p[1], 6)) { j.v = -j.v; j.d += j.v * dt * 2; } else { j.x = p[0]; j.y = p[1]; j.a = p[2]; }
          });
          clouds.forEach(c => { c.x += c.vx * dt; c.y += c.vy * dt; if (c.x < rect.x || c.x > rect.x + rect.w) c.vx = -c.vx; if (c.y < rect.y || c.y > rect.y + rect.h) c.vy = -c.vy; });
          floods.forEach(f => { f.k = Math.min(1, f.k + dt / C.flood.grow); });
          for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 160 * dt; if (p.life <= 0) parts.splice(i, 1); }
          for (let i = floats.length - 1; i >= 0; i--) { const f = floats[i]; f.life -= dt; f.y -= 24 * dt; if (f.life <= 0) floats.splice(i, 1); }
          for (let i = trail.length - 1; i >= 0; i--) { trail[i].life -= dt; if (trail[i].life <= 0) trail.splice(i, 1); }
          if (done) { doneT -= dt; if (doneT <= 0) finish(); return; }
          if (!order) return;
          if (order.phase !== 'reveal') {
            const kd = keys.down, kx = (kd.has('arrowright') || kd.has('d') ? 1 : 0) - (kd.has('arrowleft') || kd.has('a') ? 1 : 0), ky = (kd.has('arrowdown') || kd.has('s') ? 1 : 0) - (kd.has('arrowup') || kd.has('w') ? 1 : 0);
            if (kx || ky) { const m = SC.keyKm * s * dt / Math.hypot(kx, ky); movePin(pin.x + kx * m, pin.y + ky * m); }
          }
          if (order.phase === 'ready') { order.pt += dt; ride(dt, 0); if (order.pt >= C.ready) { order.phase = 'aim'; } }
          else if (order.phase === 'aim') {
            const d = ride(dt, 0);
            if (sc.jam && clock - jamSaid > 2.5) { jamSaid = clock; say(KV.pick(['Jam!', 'Pom pom', 'Swalpa adjust']), sc.x, sc.y - 14, '#ff8f7a'); KV.sfx('tick'); }
            if (!(order.hold && !moved)) order.t -= dt;
            if (order.decoy && order.t <= order.switchAt) { order.decoy = null; order.rang = clock; shake = Math.max(shake, 4); KV.sfx('bad'); banner = { text: KV.pick(CALLS), t: 1.8 }; }
            if (order.t <= C.warnSeconds && Math.ceil(order.t) !== lastTick) { lastTick = Math.ceil(order.t); if (order.t > 0) KV.sfx('tick'); }
            if (order.t <= 0) drop(true);
            else if (armed && (d <= Math.max(1.5, SC.arriveKm * s) || (sc.wet > 0.25 && floods.some(f => Math.hypot(pin.x - f.x, pin.y - f.y) < f.r)))) drop(false);
          } else {
            order.rt += dt;
            if (!order.hit && order.rt >= C.reveal.line) impact();
            if (order.hit) { const d = dist(sc, pin); ride(dt, Math.max(SC.speedKm * s * 2, d / Math.max(0.15, C.reveal.line + C.reveal.ride - order.rt))); }
            if (order.rt >= C.reveal.seconds) advance();
          }
          const tl = order && order.phase !== 'reveal' ? Math.max(0, order.t) : 0;
          api.hud([R.mode === 'e' ? ['Wrong doors left', lives, lives <= 1] : ['Drop', Math.min(idx + 1, R.n) + ' / ' + R.n], ['Points', total], ['Time', order && order.phase !== 'reveal' ? tl.toFixed(1) : '\u2013', !!order && order.phase === 'aim' && tl <= C.warnSeconds]]);
        }

        // ---------- drawing ----------
        const DISPLAY = '"Rozha One", "Noto Serif Devanagari", Georgia, serif', BODY = '"Baloo 2", system-ui, sans-serif';
        const { fitText, drawScooter, drawPeg, drawParcel, drawJam } = painter(ctx);
        function drawStamp(x, y, k, code) {
          ctx.save(); ctx.translate(KV.clamp(x, rect.x + 30, rect.x + rect.w - 30), KV.clamp(y, rect.y + 30, rect.y + rect.h - 30)); ctx.rotate(-0.24); ctx.scale(k, k); ctx.globalAlpha = KV.clamp(2.4 - k, 0, 1);
          ctx.beginPath(); ctx.arc(0, 0, 23, 0, 7); ctx.fillStyle = 'rgba(255,241,207,.9)'; ctx.fill();
          ctx.strokeStyle = '#e8327c'; ctx.lineWidth = 2.6; ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 18.5, 0, 7); ctx.lineWidth = 1; ctx.stroke();
          T(ctx, 'SAHI PATA', 0, -7, 6.8, '#e8327c', 'center', 800); T(ctx, code, 0, 3, 10, '#e8327c', 'center', 800);
          ctx.beginPath(); ctx.moveTo(-9, 10); ctx.lineTo(9, 10); ctx.stroke(); ctx.restore();
        }
        function overlay(alpha) {
          if (!M.night && !clouds.length) return;
          fg.clearRect(0, 0, W, H);
          if (M.night) { fg.fillStyle = 'rgba(2,12,16,' + (1 - C.night.dim) + ')'; fg.fillRect(rect.x, rect.y, rect.w, rect.h); }
          fg.fillStyle = M.night ? 'rgba(46,64,70,.97)' : 'rgba(229,233,226,.97)';
          clouds.forEach(c => c.lobes.forEach(l => { fg.beginPath(); fg.arc(c.x + l[0] * c.r * 0.55, c.y + l[1] * c.r * 0.38, c.r * l[2], 0, 7); fg.fill(); }));
          fg.globalCompositeOperation = 'destination-out';
          const r0 = (M.night ? K.lamp : C.fog.clearKm) * s, gr = fg.createRadialGradient(sc.x, sc.y, r0 * 0.5, sc.x, sc.y, r0);
          gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); fg.fillStyle = gr; fg.beginPath(); fg.arc(sc.x, sc.y, r0, 0, 7); fg.fill();
          fg.globalCompositeOperation = 'source-over';
          ctx.globalAlpha = alpha; ctx.drawImage(fx, 0, 0, W, H); ctx.globalAlpha = 1;
        }
        function drawTicket() {
          if (!order) { KV.draw.rr(ctx, 0, 0, W, V.top, 0, '#fff1cf'); return; }
          const o = order, slide = o.phase === 'ready' ? -V.top * (1 - easeOut(o.pt / C.ready)) : 0, two = o.targets.length === 2;
          KV.draw.rr(ctx, 0, 0, W, V.top, 0, '#06222a');
          ctx.save(); ctx.translate(0, slide);
          if (o.phase === 'reveal' && o.hit) {
            // the locality's signboard
            KV.draw.rr(ctx, 0, 0, W, V.top, 0, '#17694a'); ctx.lineWidth = 2; KV.draw.rr(ctx, 4, 4, W - 8, V.top - 8, 7, null, '#fff');
            if (two) o.res.forEach((r, i) => {
              const y = 22 + i * 29, p = r.t.p;
              fitText(p.name, 14, y, 170, 18, '#fff', 'left', DISPLAY, 400);
              T(ctx, p.pin, 196, y + 1, 12, '#f5b700', 'left', 800);
              T(ctx, (r.raw < 0.05 ? 'bang on' : kmTxt(r.raw)) + '  +' + r.pts, W - 14, y + 1, 12.5, '#fff1cf', 'right', 800);
            }); else {
              const r = o.res[0], p = r.t.p;
              fitText(p.script, 14, 16, 200, 12.5, '#d6f0e2', 'left', BODY, 700);
              KV.draw.rr(ctx, W - 92, 8, 80, 17, 4, '#fff1cf'); T(ctx, 'PIN ' + p.pin, W - 52, 17, 11, '#06222a', 'center', 800);
              fitText(r.t.st ? r.t.st + ' Metro' : p.name, 14, 37, 220, 22, '#fff', 'left', DISPLAY, 400);
              T(ctx, r.raw < 0.05 ? 'Bang on' : kmTxt(r.raw) + ' off', W - 14, 38, 15, r.miss ? '#ffb3a3' : '#f5b700', 'right', 800);
              fitText(p.tag, 14, 58, W - 28, 11.5, '#eaf7ef', 'left', BODY, 700);
            }
          } else {
            KV.draw.rr(ctx, 0, 0, W, V.top, 0, '#fff1cf');
            const ring = clock - o.rang < 1.2, jx = ring && !calm ? Math.sin(clock * 60) * 2.5 : 0;
            T(ctx, R.mode === 'e' ? 'ORDER ' + (idx + 1) : 'ORDER ' + Math.min(idx + 1, R.n) + (two ? ' + ' + (idx + 2) : '') + ' / ' + R.n, 12, 12, 10, '#e8327c', 'left', 800);
            T(ctx, city.name.toUpperCase(), W - 12, 12, 10, 'rgba(6,34,42,.6)', 'right', 800);
            if (two) o.targets.forEach((t, i) => {
              const y = 30 + i * 21, gone = o.drops.length > i;
              ctx.beginPath(); ctx.arc(20, y, 7, 0, 7); ctx.fillStyle = gone ? '#35b37a' : '#06222a'; ctx.fill(); T(ctx, String(i + 1), 20, y + 0.5, 9.5, '#fff1cf', 'center', 800);
              fitText(t.label, 34, y, 190, 18, '#06222a', 'left', DISPLAY, 400); fitText(t.p.script, W - 12, y, 110, 12, 'rgba(6,34,42,.75)', 'right', BODY, 700);
            }); else {
              const t = o.targets[0], p = o.decoy || t.p, name = o.decoy ? o.decoy.name : t.label;
              fitText(name, 12 + jx, 36, 216, 25, ring ? '#e8327c' : '#06222a', 'left', DISPLAY, 400);
              fitText(p.script, W - 12 + jx, 35, 116, 14, 'rgba(6,34,42,.78)', 'right', BODY, 700);
              const sub = ring ? 'Address changed!' : t.st && !o.decoy ? 'Metro station, for ' + t.p.name : 'Pincode ' + p.pin.slice(0, 3) + ' ? ? ?';
              T(ctx, sub, 12, 56, 10.5, ring ? '#e8327c' : 'rgba(6,34,42,.7)', 'left', 800);
            }
            // clock
            const f = KV.clamp(o.t / o.time, 0, 1), warn = o.phase === 'aim' && o.t <= C.warnSeconds, bw = W - 24;
            KV.draw.rr(ctx, 12, V.top - 9, bw, 5, 2.5, 'rgba(6,34,42,.18)');
            if (f > 0) KV.draw.rr(ctx, 12, V.top - 9, Math.max(5, bw * f), 5, 2.5, f > 0.5 ? '#35b37a' : f > 0.25 ? '#f5b700' : '#e8327c');
            if (!two) T(ctx, Math.max(0, o.t).toFixed(1) + ' s', W - 12, 56, warn && Math.floor(clock * 6) % 2 ? 12.5 : 11.5, warn ? '#e8327c' : 'rgba(6,34,42,.7)', 'right', 800);
          }
          ctx.restore();
          ctx.fillStyle = '#06222a'; ctx.fillRect(0, V.top - 2, W, 2);
        }
        function drawDash() {
          KV.draw.rr(ctx, 0, BOT, W, V.bottom, 0, '#06222a'); ctx.fillStyle = '#f5b700'; ctx.fillRect(0, BOT, W, 2);
          const ph = order ? order.phase : '', two = order && order.targets.length === 2;
          const label = ph === 'reveal' ? 'NEXT' : armed ? 'RIDING\u2026' : two ? 'DROP ' + Math.min(order.drops.length + 1, 2) + ' / 2' : 'DROP';
          const bg = ph === 'reveal' ? '#35b37a' : armed ? '#f5b700' : '#e8327c', dn = press > 0 ? 3 : 0;
          const nudge = R.tut && idx === 0 && moved && ph === 'aim' && !armed && !calm ? Math.sin(clock * 7) * 1.5 : 0;
          KV.draw.rr(ctx, DROP.x + 4, DROP.y + 4, DROP.w, DROP.h, 10, '#02141a');
          ctx.lineWidth = 3; KV.draw.rr(ctx, DROP.x + dn - nudge, DROP.y + dn - nudge, DROP.w + nudge * 2, DROP.h + nudge * 2, 10, done ? '#35556a' : bg, '#fff1cf');
          T(ctx, done ? 'SHIFT OVER' : label, DROP.x + DROP.w / 2 + dn, DROP.y + DROP.h / 2 + dn + 1, 22, ph === 'reveal' || armed ? '#06222a' : '#fff1cf', 'center', 800);
          T(ctx, 'POINTS', W - 44, BOT + 22, 9.5, '#f5b700', 'center', 800); T(ctx, String(total), W - 44, BOT + 44, 22, '#fff1cf', 'center', 800);
        }
        function draw() {
          ctx.save();
          if (shake > 0.3 && !calm) ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
          ctx.fillStyle = '#06222a'; ctx.fillRect(-10, -10, W + 20, H + 20);
          ctx.drawImage(off, 0, 0, W, H);
          ctx.save(); ctx.beginPath(); ctx.rect(rect.x, rect.y, rect.w, rect.h); ctx.clip();
          const rv = order && order.phase === 'reveal', o = order;
          // waterlogging
          floods.forEach(f => {
            const r = f.r * f.k; ctx.beginPath(); ctx.arc(f.x, f.y, r, 0, 7); ctx.fillStyle = 'rgba(42,125,205,.78)'; ctx.fill(); ctx.strokeStyle = '#06222a'; ctx.lineWidth = 1.6; ctx.stroke();
            ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.3;
            for (let y = -r; y < r; y += 7) { ctx.beginPath(); for (let x = -r; x <= r; x += 4) { const yy = f.y + y + Math.sin((x + clock * 14 + y) * 0.35) * 1.6; x === -r ? ctx.moveTo(f.x + x, yy) : ctx.lineTo(f.x + x, yy); } ctx.stroke(); }
            ctx.restore();
          });
          jams.forEach(j => drawJam(j, clock, s));
          if (o && o.hints && !rv) { const a = KV.clamp(1 - (o.time - o.t) / C.hint.seconds, 0, 1); if (a > 0) o.hints.forEach(h => { ctx.beginPath(); ctx.arc(h.x, h.y, C.hint.radiusKm * s, 0, 7); ctx.fillStyle = 'rgba(53,179,122,' + 0.22 * a + ')'; ctx.fill(); ctx.setLineDash([6, 5]); ctx.strokeStyle = 'rgba(23,105,74,' + a + ')'; ctx.lineWidth = 2; ctx.stroke(); ctx.setLineDash([]); }); }
          trail.forEach(t => { ctx.beginPath(); ctx.arc(t.x, t.y, 2.2 * t.life + 0.6, 0, 7); ctx.fillStyle = (M.night ? 'rgba(255,241,207,' : 'rgba(6,34,42,') + 0.35 * t.life + ')'; ctx.fill(); });
          overlay(rv && o.hit ? 0.35 : 1);
          pegs.forEach(g => {
            if (rv && o.res.some(r => r.key === g.key)) return;
            drawPeg(g.x, g.y, '#35b37a', 3.6); pill(ctx, g.name, g.x > W - 90 ? g.x - 7 : g.x + 7, g.y - 8, 8.5, '#06222a', 'rgba(255,241,207,.9)', g.x > W - 90 ? 'right' : 'left');
          });
          if (rv) o.res.forEach(r => {
            const p = KV.clamp(o.rt / C.reveal.line, 0, 1), ex = r.d.x + (r.t.x - r.d.x) * p, ey = r.d.y + (r.t.y - r.d.y) * p;
            ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(r.d.x, r.d.y); ctx.lineTo(ex, ey); ctx.strokeStyle = '#06222a'; ctx.lineWidth = 4.6; ctx.stroke();
            ctx.setLineDash([6, 5]); ctx.strokeStyle = r.miss ? '#ff8f7a' : '#f5b700'; ctx.lineWidth = 2.4; ctx.stroke(); ctx.setLineDash([]);
            drawParcel(r.d.x, r.d.y, 1 + Math.max(0, 0.6 - o.rt * 3));
            if (o.hit) {
              const since = o.rt - C.reveal.line, rip = since % 1.1;
              ctx.beginPath(); ctx.arc(r.t.x, r.t.y, 5 + rip * 26, 0, 7); ctx.strokeStyle = 'rgba(53,179,122,' + (1 - rip / 1.1) + ')'; ctx.lineWidth = 2.5; ctx.stroke();
              if (r.t.p.r > 1) { ctx.beginPath(); ctx.arc(r.t.x, r.t.y, r.t.p.r * s, 0, 7); ctx.setLineDash([3, 4]); ctx.strokeStyle = 'rgba(23,105,74,.8)'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.setLineDash([]); }
              drawPeg(r.t.x, r.t.y, '#35b37a', 4.6 * back(since / 0.25));
              pill(ctx, r.name, r.t.x > W - 100 ? r.t.x - 9 : r.t.x + 9, r.t.y - 10, 10.5, '#fff', '#17694a', r.t.x > W - 100 ? 'right' : 'left');
              if (r.raw >= 0.3) pill(ctx, kmTxt(r.raw), (r.d.x + r.t.x) / 2, (r.d.y + r.t.y) / 2, 10, '#06222a', '#f5b700', 'center');
              if (r.stamp) drawStamp(r.t.x + (r.t.x > W / 2 ? -38 : 38), r.t.y + (r.t.y > rect.y + rect.h / 2 ? -44 : 40), 1 + 1.3 * (1 - easeOut(since / 0.28)), r.t.p.pin);
            }
          }); else if (o) {
            // parcels already dropped in a double order, then the route and the pin
            o.drops.forEach(d => drawParcel(d.x, d.y, 1));
            const d = dist(sc, pin);
            if (d > 3) { ctx.beginPath(); ctx.moveTo(sc.x, sc.y); ctx.lineTo(pin.x, pin.y); ctx.setLineDash([2, 5]); ctx.lineDashOffset = -clock * 22; ctx.strokeStyle = M.night ? 'rgba(255,241,207,.85)' : 'rgba(6,34,42,.75)'; ctx.lineWidth = 2; ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; }
            const pu = 1 + (calm ? 0 : Math.sin(clock * 6) * 0.12), col = armed ? '#f5b700' : '#e8327c';
            ctx.beginPath(); ctx.arc(pin.x, pin.y, 8 * pu, 0, 7); ctx.strokeStyle = '#06222a'; ctx.lineWidth = 4; ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.stroke();
            ctx.beginPath(); ctx.arc(pin.x, pin.y, 2.2, 0, 7); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = '#06222a'; ctx.lineWidth = 1; ctx.stroke();
            ctx.beginPath(); [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(v => { ctx.moveTo(pin.x + v[0] * 10, pin.y + v[1] * 10); ctx.lineTo(pin.x + v[0] * 14, pin.y + v[1] * 14); }); ctx.strokeStyle = '#06222a'; ctx.lineWidth = 2; ctx.stroke();
          }
          drawScooter(sc, clock, M.night);
          parts.forEach(p => { ctx.globalAlpha = KV.clamp(p.life * 2, 0, 1); ctx.fillStyle = p.color; ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size); }); ctx.globalAlpha = 1;
          floats.forEach(f => { ctx.globalAlpha = KV.clamp(f.life * 1.6, 0, 1); ctx.font = '800 15px ' + BODY; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 3.5; ctx.strokeStyle = '#06222a'; ctx.strokeText(f.text, f.x, f.y); ctx.fillStyle = f.color; ctx.fillText(f.text, f.x, f.y); }); ctx.globalAlpha = 1;
          // first drop ever: show the drag, then point at DROP
          if (o && o.hold && o.phase !== 'reveal') {
            if (!moved) {
              const t = (clock % 1.8) / 1.8, k = easeOut(Math.min(1, t * 1.4)), hx = sc.x + 74 * k, hy = sc.y - 58 * k;
              ctx.globalAlpha = t > 0.85 ? (1 - t) / 0.15 : 1; ctx.beginPath(); ctx.arc(hx, hy + 12, 11, 0, 7); ctx.fillStyle = 'rgba(255,241,207,.92)'; ctx.fill(); ctx.strokeStyle = '#06222a'; ctx.lineWidth = 2; ctx.stroke();
              ctx.beginPath(); ctx.arc(hx, hy, 7, 0, 7); ctx.strokeStyle = '#e8327c'; ctx.lineWidth = 2.2; ctx.stroke(); ctx.globalAlpha = 1;
              KV.draw.banner(ctx, 'Drag on the map. The scooter follows.', W, BOT - 24);
            } else if (!armed) KV.draw.banner(ctx, 'Think it is there? Press DROP.', W, BOT - 24, '#e8327c');
          }
          if (banner) { ctx.globalAlpha = KV.clamp(banner.t * 3, 0, 1); KV.draw.banner(ctx, banner.text, W, rect.y + 24, '#06222a', '#f5b700'); ctx.globalAlpha = 1; }
          ctx.restore();
          drawTicket(); drawDash();
          ctx.restore();
        }

        setCity(R.city, R.mods);
        if (R.mode !== 'e' && !R.tut) banner = { text: R.name, t: 1.8 };
        nextOrder();
        live = () => ({ phase: done ? 'done' : order ? order.phase : '', idx, total, lives, armed, city: city.id, scale: s, scooter: { x: sc.x, y: sc.y }, pin: { x: pin.x, y: pin.y }, drop: DROP,
          t: order ? order.t : 0, targets: order ? order.targets.map(t => ({ x: t.x, y: t.y, name: t.label })) : [], decoy: !!(order && order.decoy), drops: order ? order.drops.length : 0, floods: floods.map(f => ({ x: f.x, y: f.y, r: f.r })) });
        game = KV.loop(dt => { update(dt); if (game) draw(); });
      }

      // Whatever the last result queued up comes first, unless a friend's link has just been opened.
      const ch = api.challenge, link = ch ? ch.seed + '.' + ch.score : '';
      const p = pending; pending = null;
      if (p && openedLink === link) { if (p.mode === 'v') startVersus(p.spec); else if (p.mode === 'm') showMenu(); else if (p.card) showCard(p.mode, p.li); else startRun(rules(p.mode, p.li)); }
      else if (ch) { openedLink = link; startVersus(Object.assign(vsUnpack(ch.seed), { friend: ch.score })); }
      else { openedLink = ''; if (!started()) startRun(rules('c', 0)); else showMenu(); }
      return { destroy() { dead = true; clear(); } };
    }
  };
  // for tests: the map data and a read-only peek at the running level
  KV.games.locality._dev = { CITY, peek: () => (live ? live() : null), projection, makeRace, vsPack, vsUnpack, RIVALS };
})();
