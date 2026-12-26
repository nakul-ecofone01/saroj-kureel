import type { BilingualText } from "./site";

export interface TimelineMilestone {
  year: string;
  location: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  highlights: { hi: string[]; en: string[] };
  /** Replace this path whenever you upload a dedicated photo for this year */
  image: string;
  imageMode: "cutout" | "photo";
  imageAlt: BilingualText;
  personName: BilingualText;
  personRole: BilingualText;
  credit: BilingualText;
}

/**
 * Verified historical & development milestones for Apna Dal (S) and 218 Ghatampur (1995–2025).
 * To update a year's photo later, drop the image into `/public/images/timeline/`
 * and update the `image` (and optional `imageMode: "photo"` / `"cutout"`) field below.
 */
export const JOURNEY_MILESTONES: TimelineMilestone[] = [
  {
    year: "1995",
    location: {
      hi: "उत्तर प्रदेश",
      en: "Uttar Pradesh",
    },
    title: {
      hi: "अपना दल की स्थापना एवं सामाजिक न्याय का संकल्प",
      en: "Founding of Apna Dal & Social Justice Mission",
    },
    summary: {
      hi: "4 नवम्बर 1995 को डॉ. सोनेलाल पटेल ने उत्तर प्रदेश में पिछड़े, दलित, वंचित और किसान वर्गों को समान अवसर, सम्मान व राजनीतिक भागीदारी दिलाने के उद्देश्य से अपना दल की स्थापना की।",
      en: "On 4 November 1995, Dr. Sonelal Patel founded Apna Dal in Uttar Pradesh to champion social justice, equality, and political representation for backward, Dalit, marginalized, and farming communities.",
    },
    highlights: {
      hi: ["स्थापना: 4 नवम्बर 1995", "सामाजिक न्याय व समता", "किसान व वंचित अधिकार"],
      en: ["Founded: 4 Nov 1995", "Social justice & equality", "Farmer & grassroots rights"],
    },
    image: "/images/leadership/sonelal-patel.webp",
    imageMode: "cutout",
    imageAlt: {
      hi: "डॉ. सोनेलाल पटेल — संस्थापक, अपना दल",
      en: "Dr. Sonelal Patel — Founder, Apna Dal",
    },
    personName: { hi: "डॉ. सोनेलाल पटेल", en: "Dr. Sonelal Patel" },
    personRole: { hi: "संस्थापक, अपना दल", en: "Founder, Apna Dal" },
    credit: {
      hi: "फोटो: अपना दल (एस) संग्रह",
      en: "Photo Courtesy: Apna Dal (S) Archives",
    },
  },
  {
    year: "1999",
    location: {
      hi: "वाराणसी व पूर्वांचल, उत्तर प्रदेश",
      en: "Varanasi & Purvanchal, UP",
    },
    title: {
      hi: "पूर्वांचल एवं मध्य उ.प्र. में जनसंपर्क विस्तार",
      en: "Grassroots Mobilization Across Purvanchal",
    },
    summary: {
      hi: "वाराणसी और आसपास के पूर्वांचल व मध्य उत्तर प्रदेश के जनपदों में जनआंदोलनों व लोकसभा-उपचुनावों के माध्यम से संगठन ने ग्रामीण और पिछड़े वर्गों के बीच स्वतंत्र क्षेत्रीय पहचान बनाई।",
      en: "Through grassroots campaigns and electoral participation across Varanasi and neighboring eastern and central UP districts, Apna Dal built an independent regional voice for rural and backward-class citizens.",
    },
    highlights: {
      hi: ["वाराणसी व पूर्वांचल संगठन", "ग्रामीण जन-आंदोलन", "क्षेत्रीय भागीदारी"],
      en: ["Varanasi & eastern UP base", "Rural mobilization", "Independent regional voice"],
    },
    image: "/images/timeline/up-vidhan-bhavan.webp",
    imageMode: "photo",
    imageAlt: {
      hi: "डॉ. सोनेलाल पटेल — जनसंगठन काल (1999)",
      en: "Dr. Sonelal Patel — Grassroots expansion (1999)",
    },
    personName: { hi: "डॉ. सोनेलाल पटेल", en: "Dr. Sonelal Patel" },
    personRole: { hi: "संस्थापक, अपना दल", en: "Founder, Apna Dal" },
    credit: {
      hi: "फोटो: अपना दल (एस) संग्रह",
      en: "Photo Courtesy: Apna Dal (S) Archives",
    },
  },
  {
    year: "2002",
    location: {
      hi: "पूर्वी व मध्य उत्तर प्रदेश",
      en: "Eastern & Central UP",
    },
    title: {
      hi: "विधानसभा में पहली बड़ी उपस्थिति (3 सीटें)",
      en: "First Major UP Assembly Breakthrough (3 Seats)",
    },
    summary: {
      hi: "2002 के उत्तर प्रदेश विधानसभा चुनाव में वाराणसी, प्रयागराज, प्रतापगढ़, मिर्ज़ापुर व कानपुर ग्रामीण क्षेत्रों में जनसमर्थन के बल पर अपना दल ने 3 सीटें जीतकर सदन में औपचारिक प्रतिनिधित्व हासिल किया।",
      en: "In the 2002 UP Legislative Assembly elections, supported across Varanasi, Prayagraj, Pratapgarh, Mirzapur, and Kanpur rural pockets, Apna Dal won 3 seats to enter formal legislative representation.",
    },
    highlights: {
      hi: ["3 विधानसभा सीटें", "उ.प्र. विधान भवन में प्रवेश", "प्रयागराज–प्रतापगढ़–मिर्ज़ापुर"],
      en: ["3 Vidhan Sabha seats", "Formal assembly presence", "East & central UP pockets"],
    },
    image: "/images/timeline/bhitargaon-temple.webp",
    imageMode: "photo",
    imageAlt: {
      hi: "डॉ. सोनेलाल पटेल — 2002 विधानसभा जनादेश",
      en: "Dr. Sonelal Patel — 2002 Assembly breakthrough",
    },
    personName: { hi: "डॉ. सोनेलाल पटेल", en: "Dr. Sonelal Patel" },
    personRole: { hi: "संस्थापक, अपना दल", en: "Founder, Apna Dal" },
    credit: {
      hi: "फोटो: अपना दल (एस) संग्रह",
      en: "Photo Courtesy: Apna Dal (S) Archives",
    },
  },
  {
    year: "2007",
    location: {
      hi: "उत्तर प्रदेश (30+ जनपद)",
      en: "Uttar Pradesh (30+ Districts)",
    },
    title: {
      hi: "संगठन विस्तार एवं जनसंपर्क की निरंतरता",
      en: "Organizational Resilience Across 30+ Districts",
    },
    summary: {
      hi: "ध्रुवीकृत राज्य विधानसभा चुनाव के बीच भी दल ने 30 से अधिक जनपदों में चुनाव लड़ते हुए अपने कार्यकर्ता नेटवर्क, किसान संवाद और क्षेत्रीय आधार को जीवंत रखा।",
      en: "Contesting across more than 30 districts during a highly polarized UP election cycle, the party sustained its grassroots worker network and rural voter outreach.",
    },
    highlights: {
      hi: ["30+ जनपदों में भागीदारी", "सक्रिय कार्यकर्ता ढाँचा", "ग्रामीण संवाद निरंतर"],
      en: ["30+ districts contested", "Grassroots cadre intact", "Ongoing rural outreach"],
    },
    image: "/images/leadership/ashish-patel.webp",
    imageMode: "cutout",
    imageAlt: {
      hi: "डॉ. सोनेलाल पटेल — संगठनात्मक विस्तार (2007)",
      en: "Dr. Sonelal Patel — Organizational resilience (2007)",
    },
    personName: { hi: "डॉ. सोनेलाल पटेल", en: "Dr. Sonelal Patel" },
    personRole: { hi: "संस्थापक, अपना दल", en: "Founder, Apna Dal" },
    credit: {
      hi: "फोटो: अपना दल (एस) संग्रह",
      en: "Photo Courtesy: Apna Dal (S) Archives",
    },
  },
  {
    year: "2009",
    location: {
      hi: "कानपुर व उत्तर प्रदेश",
      en: "Kanpur & Uttar Pradesh",
    },
    title: {
      hi: "संस्थापक स्मृति एवं नेतृत्व का नया अध्याय",
      en: "Leadership Transition & Legacy",
    },
    summary: {
      hi: "अक्टूबर 2009 में कानपुर में डॉ. सोनेलाल पटेल के आकस्मिक निधन के उपरांत श्रीमती कृष्णा पटेल एवं श्रीमती अनुप्रिया पटेल ने सामाजिक न्याय के उनके संकल्प को आगे बढ़ाने हेतु नेतृत्व संभाला।",
      en: "Following founder Dr. Sonelal Patel's passing in Kanpur in October 2009, leadership transitioned to Krishna Patel and Anupriya Patel to carry forward the party's social justice mission.",
    },
    highlights: {
      hi: ["डॉ. सोनेलाल पटेल स्मृति", "नया संगठनात्मक नेतृत्व", "सामाजिक न्याय संकल्प"],
      en: ["Remembering Dr. Sonelal Patel", "Leadership transition", "Continuity of ideology"],
    },
    image: "/images/gallery/with-senior-nda-leader.webp",
    imageMode: "photo",
    imageAlt: {
      hi: "डॉ. सोनेलाल पटेल — संस्थापक (1950–2009)",
      en: "Dr. Sonelal Patel — Founder (1950–2009)",
    },
    personName: { hi: "डॉ. सोनेलाल पटेल", en: "Dr. Sonelal Patel" },
    personRole: { hi: "संस्थापक, अपना दल (1950–2009)", en: "Founder, Apna Dal (1950–2009)" },
    credit: {
      hi: "फोटो: अपना दल (एस) संग्रह",
      en: "Photo Courtesy: Apna Dal (S) Archives",
    },
  },
  {
    year: "2012",
    location: {
      hi: "रोहनियां, वाराणसी • उ.प्र.",
      en: "Rohaniya, Varanasi • UP",
    },
    title: {
      hi: "रोहनियां से विजय एवं नई पीढ़ी का विधानसभा प्रवेश",
      en: "Return to UP Assembly via Rohaniya (Varanasi)",
    },
    summary: {
      hi: "श्रीमती अनुप्रिया पटेल वाराणसी जनपद की रोहनियां विधानसभा सीट से निर्वाचित हुईं। 2012 चुनाव में दल ने पूर्वी उत्तर प्रदेश की मजबूत उपस्थिति के साथ विधानसभा में शानदार वापसी की।",
      en: "Smt. Anupriya Patel won the Rohaniya Assembly seat in Varanasi district, marking a generational shift and reviving the party's presence in the Uttar Pradesh Legislative Assembly.",
    },
    highlights: {
      hi: ["रोहनियां (वाराणसी) विजय", "4 सीटें — उ.प्र. विधानसभा", "युवा व महिला नेतृत्व"],
      en: ["Rohaniya (Varanasi) win", "4 UP Assembly seats", "New-generation leadership"],
    },
    image: "/images/gallery/vidhan-sabha-dialogue.webp",
    imageMode: "photo",
    imageAlt: {
      hi: "श्रीमती अनुप्रिया पटेल — विधायक रोहनियां (2012)",
      en: "Smt. Anupriya Patel — MLA Rohaniya (2012)",
    },
    personName: { hi: "श्रीमती अनुप्रिया पटेल", en: "Smt. Anupriya Patel" },
    personRole: { hi: "विधायक, रोहनियां (वाराणसी)", en: "MLA, Rohaniya (Varanasi)" },
    credit: {
      hi: "फोटो: अपना दल (एस) संग्रह",
      en: "Photo Courtesy: Apna Dal (S) Archives",
    },
  },
  {
    year: "2014",
    location: {
      hi: "मिर्ज़ापुर व प्रतापगढ़ • उ.प्र.",
      en: "Mirzapur & Pratapgarh • UP",
    },
    title: {
      hi: "ऐतिहासिक लोकसभा पदार्पण (100% सफलता दर)",
      en: "Historic Lok Sabha Debut (100% Strike Rate)",
    },
    summary: {
      hi: "NDA गठबंधन के तहत चुनाव लड़ते हुए अपना दल ने दोनों सीटें — मिर्ज़ापुर (श्रीमती अनुप्रिया पटेल) और प्रतापगढ़ — जीतकर पहली बार संसद में दमदार उपस्थिति दर्ज की।",
      en: "Contesting in alliance with the BJP-led NDA, the party won both seats it fought — Mirzapur (Smt. Anupriya Patel) and Pratapgarh — achieving a 100% parliamentary strike rate.",
    },
    highlights: {
      hi: ["मिर्ज़ापुर व प्रतापगढ़ जीते", "NDA गठबंधन में सहभागिता", "संसद में प्रवेश"],
      en: ["Mirzapur & Pratapgarh wins", "NDA coalition partner", "100% strike rate"],
    },
    image: "/images/timeline/sansad-bhavan.webp",
    imageMode: "photo",
    imageAlt: {
      hi: "श्रीमती अनुप्रिया पटेल — सांसद मिर्ज़ापुर (2014)",
      en: "Smt. Anupriya Patel — MP Mirzapur (2014)",
    },
    personName: { hi: "श्रीमती अनुप्रिया पटेल", en: "Smt. Anupriya Patel" },
    personRole: { hi: "सांसद, मिर्ज़ापुर", en: "MP, Mirzapur" },
    credit: {
      hi: "फोटो: अपना दल (एस) संग्रह",
      en: "Photo Courtesy: Apna Dal (S) Archives",
    },
  },
  {
    year: "2016",
    location: {
      hi: "नई दिल्ली एवं मिर्ज़ापुर, उ.प्र.",
      en: "New Delhi & Mirzapur, UP",
    },
    title: {
      hi: "केंद्रीय स्वास्थ्य मंत्रालय दायित्व एवं अपना दल (एस) गठन",
      en: "Union Health Ministry & Apna Dal (S) Leadership",
    },
    summary: {
      hi: "जुलाई 2016 में श्रीमती अनुप्रिया पटेल केंद्रीय स्वास्थ्य एवं परिवार कल्याण राज्य मंत्री बनीं और दिसंबर 2016 में अपना दल (एस) की राष्ट्रीय अध्यक्ष निर्वाचित हुईं। इस दौरान टीकाकरण, स्वास्थ्य अवसंरचना व मिर्ज़ापुर में मेडिकल कॉलेज निर्माण को गति मिली।",
      en: "In July 2016, Smt. Anupriya Patel became Union MoS for Health & Family Welfare, and formally took helm of Apna Dal (S) in December 2016 — advancing public health, immunization drives, and Mirzapur's government medical college.",
    },
    highlights: {
      hi: ["स्वास्थ्य राज्य मंत्री (भारत)", "टीकाकरण व स्वास्थ्य सुधार", "मिर्ज़ापुर मेडिकल कॉलेज पहल"],
      en: ["Union MoS Health & FW", "Public health expansion", "Mirzapur medical college push"],
    },
    image: "/images/gallery/with-anupriya-patel.webp",
    imageMode: "photo",
    imageAlt: {
      hi: "राष्ट्रीय अध्यक्ष श्रीमती अनुप्रिया पटेल के साथ भेंट",
      en: "With Apna Dal (S) National President Smt. Anupriya Patel",
    },
    personName: { hi: "श्रीमती अनुप्रिया पटेल", en: "Smt. Anupriya Patel" },
    personRole: { hi: "राष्ट्रीय अध्यक्ष • केंद्रीय राज्य मंत्री", en: "National President • Union MoS" },
    credit: {
      hi: "फोटो: कार्यालय संग्रह (अपडेट हेतु)",
      en: "Photo: Office Archive (replaceable)",
    },
  },
  {
    year: "2017",
    location: {
      hi: "पूर्वी व मध्य उत्तर प्रदेश",
      en: "Eastern & Central UP",
    },
    title: {
      hi: "उ.प्र. विधानसभा में बड़ी बढ़त (11 में से 9 सीटें)",
      en: "Major UP Assembly Surge (9 of 11 Seats)",
    },
    summary: {
      hi: "2017 के उत्तर प्रदेश विधानसभा चुनाव में NDA के साथ 11 में से 9 सीटें जीतकर अपना दल (एस) एक निर्णायक सहयोगी दल के रूप में उभरा और राज्य सरकार में क्षेत्रीय विकास व ग्रामीण सुविधाओं पर ज़ोर दिया।",
      en: "Winning 9 of 11 contested seats alongside the NDA in the 2017 UP Assembly elections, Apna Dal (S) emerged as a decisive coalition partner driving rural welfare and infrastructure advocacy.",
    },
    highlights: {
      hi: ["11 में से 9 सीटें जीतीं", "उत्तर प्रदेश शासन में भागीदारी", "ग्रामीण व सड़क विकास"],
      en: ["9 of 11 seats won", "UP governance partnership", "Rural infrastructure focus"],
    },
    image: "/images/gallery/with-amit-shah.webp",
    imageMode: "photo",
    imageAlt: {
      hi: "NDA नेतृत्व कार्यक्रम में सहभागिता",
      en: "NDA alliance coordination event",
    },
    personName: { hi: "NDA गठबंधन नेतृत्व", en: "NDA Alliance Leadership" },
    personRole: { hi: "उत्तर प्रदेश सुशासन साझेदारी", en: "UP Governance Partnership" },
    credit: {
      hi: "फोटो: कार्यालय संग्रह (अपडेट हेतु)",
      en: "Photo: Office Archive (replaceable)",
    },
  },
  {
    year: "2019",
    location: {
      hi: "मिर्ज़ापुर व सोनभद्र • उ.प्र.",
      en: "Mirzapur & Sonbhadra • UP",
    },
    title: {
      hi: "मिर्ज़ापुर व रॉबर्ट्सगंज से 100% लोकसभा विजय",
      en: "Mirzapur & Sonbhadra Lok Sabha Sweep",
    },
    summary: {
      hi: "2019 लोकसभा चुनाव में दल ने मिर्ज़ापुर (लगातार दूसरी बार) और रॉबर्ट्सगंज (सोनभद्र) दोनों सीटें जीतकर अपनी 100% सफलता दर दोहराई तथा विंध्याचल कॉरिडोर क्षेत्र व पूर्वांचल के संपर्क-विकास कार्यों को आगे बढ़ाया।",
      en: "Repeating its 100% Lok Sabha strike rate in 2019, the party won both Mirzapur (Anupriya Patel's second term) and Robertsganj (Sonbhadra), strengthening connectivity and civic works across Vindhyachal and Purvanchal.",
    },
    highlights: {
      hi: ["मिर्ज़ापुर व रॉबर्ट्सगंज जीते", "विंध्याचल क्षेत्रीय विकास", "पूर्वांचल संपर्क कार्य"],
      en: ["Mirzapur & Robertsganj wins", "Vindhyachal regional growth", "Purvanchal connectivity"],
    },
    image: "/images/leadership/narendra-modi.webp",
    imageMode: "photo",
    imageAlt: {
      hi: "श्रीमती अनुप्रिया पटेल — सांसद मिर्ज़ापुर (दूसरा कार्यकाल)",
      en: "Smt. Anupriya Patel — MP Mirzapur (2nd Term)",
    },
    personName: { hi: "श्रीमती अनुप्रिया पटेल", en: "Smt. Anupriya Patel" },
    personRole: { hi: "सांसद, मिर्ज़ापुर (17वीं लोकसभा)", en: "MP, Mirzapur (17th Lok Sabha)" },
    credit: {
      hi: "फोटो: अपना दल (एस) संग्रह",
      en: "Photo Courtesy: Apna Dal (S) Archives",
    },
  },
  {
    year: "2021",
    location: {
      hi: "नई दिल्ली एवं उत्तर प्रदेश",
      en: "New Delhi & Uttar Pradesh",
    },
    title: {
      hi: "वाणिज्य व उद्योग मंत्रालय — निर्यात एवं MSME प्रोत्साहन",
      en: "Commerce & Industry Ministry — Exports & MSMEs",
    },
    summary: {
      hi: "जुलाई 2021 में केंद्रीय वाणिज्य एवं उद्योग राज्य मंत्री का दायित्व संभालते हुए श्रीमती अनुप्रिया पटेल ने 'डिस्ट्रिक्ट ऐज़ एक्सपोर्ट हब', निर्यात संवर्धन और उत्तर प्रदेश सहित देश के स्थानीय शिल्पकारों व उद्योगों को वैश्विक बाजार से जोड़ने का कार्य किया।",
      en: "Appointed Union MoS for Commerce & Industry in July 2021, Smt. Anupriya Patel championed export growth and the 'Districts as Export Hubs' initiative connecting local artisans and MSMEs to wider markets.",
    },
    highlights: {
      hi: ["वाणिज्य व उद्योग राज्य मंत्री", "डिस्ट्रिक्ट ऐज़ एक्सपोर्ट हब", "स्थानीय MSME प्रोत्साहन"],
      en: ["Union MoS Commerce", "Districts as Export Hubs", "Local MSME empowerment"],
    },
    image: "/images/leadership/anupriya-patel.webp",
    imageMode: "cutout",
    imageAlt: {
      hi: "केंद्रीय राज्य मंत्री श्रीमती अनुप्रिया पटेल",
      en: "Union MoS Smt. Anupriya Patel",
    },
    personName: { hi: "श्रीमती अनुप्रिया पटेल", en: "Smt. Anupriya Patel" },
    personRole: { hi: "केंद्रीय वाणिज्य व उद्योग राज्य मंत्री", en: "Union MoS, Commerce & Industry" },
    credit: {
      hi: "फोटो: कार्यालय संग्रह (अपडेट हेतु)",
      en: "Photo: Office Archive (replaceable)",
    },
  },
  {
    year: "2022",
    location: {
      hi: "घाटमपुर (कानपुर नगर), रायबरेली, मैनपुरी व उ.प्र.",
      en: "Ghatampur (Kanpur Nagar), Rae Bareli, Mainpuri & UP",
    },
    title: {
      hi: "उ.प्र. की तीसरी सबसे बड़ी पार्टी (12 सीटें) एवं प्राविधिक शिक्षा विस्तार",
      en: "12 UP Assembly Seats & Technical Education Expansion",
    },
    summary: {
      hi: "2022 में 17 में से 12 सीटें जीतकर अपना दल (एस) विधानसभा में तीसरी सबसे बड़ी पार्टी बना। 218 घाटमपुर (SC) से श्रीमती सरोज कुरील 81,727 मतों से विजयी हुईं। कैबिनेट मंत्री श्री आशीष पटेल ने रायबरेली व मैनपुरी में नए पॉलिटेक्निक, 18 छात्र छात्रावास व प्लेसमेंट सेल के कार्य आगे बढ़ाए।",
      en: "Winning 12 of 17 seats in 2022, Apna Dal (S) became UP's third-largest party. Smt. Saroj Kureel won 218 Ghatampur (SC) with 81,727 votes. UP Cabinet Minister Shri Ashish Patel drove new polytechnics (Rae Bareli, Mainpuri), 18 student hostels, and campus placement cells.",
    },
    highlights: {
      hi: ["घाटमपुर: 81,727 मत विजय", "रायबरेली–मैनपुरी पॉलिटेक्निक", "18 छात्रावास व प्लेसमेंट सेल"],
      en: ["Ghatampur: 81,727 votes win", "Rae Bareli & Mainpuri polytechnics", "18 hostels & placement cells"],
    },
    image: "/images/gallery/with-ashish-patel.webp",
    imageMode: "photo",
    imageAlt: {
      hi: "कैबिनेट मंत्री श्री आशीष पटेल व विधायक श्रीमती सरोज कुरील",
      en: "UP Cabinet Minister Shri Ashish Patel & MLA Smt. Saroj Kureel",
    },
    personName: { hi: "श्री आशीष पटेल • श्रीमती सरोज कुरील", en: "Shri Ashish Patel • Smt. Saroj Kureel" },
    personRole: { hi: "कैबिनेट मंत्री (उ.प्र.) • विधायक, घाटमपुर", en: "UP Cabinet Minister • MLA, Ghatampur" },
    credit: {
      hi: "फोटो: कार्यालय संग्रह (अपडेट हेतु)",
      en: "Photo: Office Archive (replaceable)",
    },
  },
  {
    year: "2024",
    location: {
      hi: "मिर्ज़ापुर एवं घाटमपुर (कानपुर नगर), उ.प्र.",
      en: "Mirzapur & Ghatampur (Kanpur Nagar), UP",
    },
    title: {
      hi: "मिर्ज़ापुर हैट्रिक, स्वास्थ्य-उर्वरक दायित्व व घाटमपुर ऊर्जा परियोजना",
      en: "Mirzapur Hat-Trick & Ghatampur NUPPL Progress",
    },
    summary: {
      hi: "श्रीमती अनुप्रिया पटेल मिर्ज़ापुर से लगातार तीसरी बार सांसद चुनी गईं और केंद्र में स्वास्थ्य व रसायन-उर्वरक राज्य मंत्री बनीं। घाटमपुर में विधायक श्रीमती सरोज कुरील ने NUPPL थर्मल पावर परियोजना क्षेत्र में समन्वय, दिव्यांग उपकरण वितरण और आवास-सड़क कार्यों को गति दी।",
      en: "Smt. Anupriya Patel won a third straight term in Mirzapur and returned as Union MoS for Health & Family Welfare and Chemicals & Fertilisers. In Ghatampur, MLA Saroj Kureel coordinated around the NUPPL thermal power project, assistive-device drives, and rural housing/road works.",
    },
    highlights: {
      hi: ["मिर्ज़ापुर से तीसरी विजय", "स्वास्थ्य व उर्वरक मंत्रालय", "घाटमपुर NUPPL व जनकल्याण"],
      en: ["3rd straight Mirzapur win", "Health & Fertilisers MoS", "Ghatampur NUPPL & welfare"],
    },
    image: "/images/gallery/with-cm-yogi.webp",
    imageMode: "photo",
    imageAlt: {
      hi: "माननीय मुख्यमंत्री श्री योगी आदित्यनाथ जी के साथ घाटमपुर विकास संवाद",
      en: "Ghatampur development meeting with Hon'ble UP CM Yogi Adityanath",
    },
    personName: { hi: "श्रीमती सरोज कुरील", en: "Smt. Saroj Kureel" },
    personRole: { hi: "माननीय विधायक, 218 घाटमपुर (SC)", en: "MLA, 218 Ghatampur (SC)" },
    credit: {
      hi: "फोटो: कार्यालय संग्रह (अपडेट हेतु)",
      en: "Photo: Office Archive (replaceable)",
    },
  },
  {
    year: "2025",
    location: {
      hi: "218 घाटमपुर (कानपुर नगर) व संपूर्ण उ.प्र.",
      en: "218 Ghatampur (Kanpur Nagar) & Across UP",
    },
    title: {
      hi: "पॉलिटेक्निक सुधार, ई-विधान व घाटमपुर क्षेत्रीय विकास",
      en: "Polytechnic Governance & Ghatampur Outreach",
    },
    summary: {
      hi: "उ.प्र. के पॉलिटेक्निक व इंजीनियरिंग संस्थानों (कन्नौज, गोंडा आदि सहित) में पारदर्शिता व गुणवत्ता पर सतत निगरानी जारी है। 218 घाटमपुर एवं भीतरगांव ब्लॉक में सड़क, पेयजल, पेंशन, आवास व जनसमस्या निवारण हेतु ई-विधान व जिला प्रशासन के साथ निरंतर संवाद किया जा रहा है।",
      en: "Ongoing transparency and quality reforms across UP polytechnics and engineering colleges (including Kannauj and Gonda inspections), alongside e-Vidhan representation, welfare distribution, and PWD road/bridge coordination across Ghatampur and Bhitargaon blocks.",
    },
    highlights: {
      hi: ["कन्नौज–गोंडा तकनीकी निरीक्षण", "घाटमपुर–भीतरगांव सड़क कार्य", "ई-विधान व जनसुनवाई"],
      en: ["Kannauj & Gonda tech reviews", "Ghatampur & Bhitargaon roads", "e-Vidhan & grievance redressal"],
    },
    image: "/images/gallery/ghatampur-meeting-sep2026.webp",
    imageMode: "photo",
    imageAlt: {
      hi: "घाटमपुर विधानसभा समीक्षा एवं जनसंपर्क बैठक",
      en: "Ghatampur Assembly review and outreach meeting",
    },
    personName: { hi: "श्रीमती सरोज कुरील", en: "Smt. Saroj Kureel" },
    personRole: { hi: "218 घाटमपुर, कानपुर नगर", en: "218 Ghatampur, Kanpur Nagar" },
    credit: {
      hi: "फोटो: कार्यालय संग्रह (अपडेट हेतु)",
      en: "Photo: Office Archive (replaceable)",
    },
  },
];
