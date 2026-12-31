export interface FamilyTermRow {
  houseEn: string;
  houseHi: string;
  period: string;
  noteEn: string;
  noteHi: string;
}

export interface FamilyMemberBase {
  relationEn: string;
  relationHi: string;
  nameEn: string;
  nameHi: string;
  subtitleEn: string;
  subtitleHi: string;
  photoUrl: string;
  summaryEn: string;
  summaryHi: string;
}

export interface FamilyBackgroundData {
  headingEn: string;
  headingHi: string;
  introEn: string;
  introHi: string;
  fatherInLaw: FamilyMemberBase & {
    metaLineEn: string;
    metaLineHi: string;
    terms: FamilyTermRow[];
    teachingTitleEn: string;
    teachingTitleHi: string;
    teachingBodyEn: string;
    teachingBodyHi: string;
    positionsTitleEn: string;
    positionsTitleHi: string;
    positionsEn: string[];
    positionsHi: string[];
    legacyTitleEn: string;
    legacyTitleHi: string;
    legacyEn: string[];
    legacyHi: string[];
  };
  husband: FamilyMemberBase & {
    highlightsEn: string[];
    highlightsHi: string[];
  };
}

export const DEFAULT_FAMILY_BACKGROUND: FamilyBackgroundData = {
  headingEn: "Family Background",
  headingHi: "पारिवारिक पृष्ठभूमि",
  introEn:
    "Public service across generations in the Kanpur–Ghatampur region: the parliamentary and legislative legacy of Late Jwala Prasad Kureel and the administrative and organisational service of Retd. Er. Satya Prakash Kureel.",
  introHi:
    "कानपुर–घाटमपुर क्षेत्र में सार्वजनिक सेवा की पीढ़ीगत परंपरा — स्व. ज्वाला प्रसाद कुरील की संसदीय-विधायी विरासत और से.नि. इंजी. सत्य प्रकाश कुरील का प्रशासनिक व सांगठनिक योगदान।",
  fatherInLaw: {
    relationEn: "Daughter-in-law of",
    relationHi: "पुत्रवधू",
    nameEn: "Late Jwala Prasad Kureel",
    nameHi: "स्व. ज्वाला प्रसाद कुरील",
    subtitleEn:
      "Former Member of Parliament (Lok Sabha, Ghatampur) & Former MLA (UP Legislative Assembly)",
    subtitleHi:
      "पूर्व सांसद (लोकसभा, घाटमपुर) एवं पूर्व विधायक (उत्तर प्रदेश विधानसभा) | कानपुर क्षेत्र",
    metaLineEn:
      "Born: 1912, Village Dukuwapur, Post Kudhani, Kanpur · Education: Hindi, Urdu Middle, BTC · Passed away: 13 October 1994",
    metaLineHi:
      "जन्म: सन् 1912, ग्राम-दुकुवापुर, पोस्ट-कुढ़नी, जनपद कानपुर · शिक्षा: हिन्दी, उर्दू मिडिल, बी.टी.सी. · स्वर्गवास: 13 अक्टूबर 1994",
    photoUrl: "/images/family/jwala-prasad-kureel.webp",
    summaryEn:
      "Late Jwala Prasad Kureel was among the senior public representatives of the Kanpur and Bundelkhand–Doab belt whose work spanned grassroots movements, party organisation, and constitutional legislatures. Beginning his career as a schoolteacher, he devoted himself to social justice, workers' rights, and rural education, later representing the region in both the Lok Sabha and the Uttar Pradesh Legislative Assembly.",
    summaryHi:
      "स्व. ज्वाला प्रसाद कुरील कानपुर और बुंदेलखंड–दोआब क्षेत्र के उन वरिष्ठ जननेताओं में थे, जिनकी यात्रा जमीनी जनआंदोलनों, सांगठनिक नेतृत्व और संवैधानिक सदनों — दोनों में समान रूप से सक्रिय रही। शिक्षक के रूप में शुरुआत करने के बाद उन्होंने सामाजिक न्याय, श्रमिक अधिकारों और ग्रामीण शिक्षा के लिए कार्य किया तथा लोकसभा सांसद और उत्तर प्रदेश विधानसभा विधायक के रूप में क्षेत्र का प्रतिनिधित्व किया।",
    terms: [
      {
        houseEn: "Lok Sabha — Ghatampur (Kanpur)",
        houseHi: "लोकसभा — घाटमपुर (कानपुर)",
        period: "1977 – 1980",
        noteEn: "Elected to 6th Lok Sabha (Janata Party); constituency abolished in 2008 delimitation",
        noteHi: "1977 में छठी लोकसभा के सांसद (जनता पार्टी); 2008 परिसीमन में क्षेत्र समाप्त",
      },
      {
        houseEn: "Vidhan Sabha — Bhognipur (Kanpur)",
        houseHi: "विधानसभा — भोगनीपुर (कानपुर)",
        period: "1969 – 1974",
        noteEn: "Won Bhognipur Assembly seat (Congress) in the 1969 UP election",
        noteHi: "1969 उत्तर प्रदेश विधानसभा चुनाव में कांग्रेस से विधायक निर्वाचित",
      },
      {
        houseEn: "Vidhan Sabha — Bhognipur (Kanpur)",
        houseHi: "विधानसभा — भोगनीपुर (कानपुर)",
        period: "1962 – 1967",
        noteEn: "Term recorded on the family memorial plaque (printed typo 1667 corrected to 1967)",
        noteHi: "स्मारक पट्टिका में दर्ज कार्यकाल (पट्टिका की मुद्रण त्रुटि 1667 को 1967 सुधारा गया)",
      },
      {
        houseEn: "Vidhan Sabha — Ghatampur (Kanpur)",
        houseHi: "विधानसभा — घाटमपुर (कानपुर)",
        period: "1957 – 1962",
        noteEn: "First Assembly term recorded in 1957 (Congress)",
        noteHi: "स्मारक पट्टिका व 1957 अभिलेख के अनुसार कांग्रेस से विधायक",
      },
    ],
    teachingTitleEn: "From Teaching to Public Movement (1935–1943)",
    teachingTitleHi: "शिक्षण से जनआंदोलन तक (1935–1943)",
    teachingBodyEn:
      "After teaching from 1935 to 1943, he resigned to pursue legal justice in the killing of Shri Gopal Bhai of village Hazlatpur. Inspired by Late Shri Beni Singh Awasthi (Minister, UP Government), he entered full-time public service and the Congress organisation.",
    teachingBodyHi:
      "1935 से 1943 तक अध्यापन के बाद ग्राम-हज़लतपुर के श्री गोपाल भाई की गोली से हत्या के मामले की पैरवी के कारण उन्होंने शिक्षण कार्य छोड़ा और स्व. श्री बेनी सिंह अवस्थी (मंत्री, उत्तर प्रदेश सरकार) की प्रेरणा से सार्वजनिक जीवन व कांग्रेस से जुड़े।",
    positionsTitleEn: "Social, Labour & Organisational Roles (1946–1969)",
    positionsTitleHi: "सामाजिक, श्रमिक एवं सांगठनिक दायित्व (1946–1969)",
    positionsEn: [
      "Convener, Harijan Sub-Committee, Kanpur (1946)",
      "General Secretary (1946) & President (1947), District Depressed Classes League, Kanpur",
      "Convener, Handloom Association, Kanpur (1947)",
      "Convener, Anti-Forced Labour Day ('Begar Virodhi Diwas'), 'Holi Nahi Manayenge' campaign & Landless Agricultural Labourers Union, Kanpur",
      "District Congress Committee Kanpur: Secretary (1953), Organiser (1954) & President (1969); PCC/District President references for 1959–1965",
    ],
    positionsHi: [
      "संयोजक, हरिजन उप समिति, कानपुर (1946)",
      "प्रधानमंत्री (1946) एवं सभापति (1947), ज़िला दलित वर्ग संघ, कानपुर",
      "संयोजक, हथकरघा एसोसिएशन, कानपुर (1947)",
      "संयोजक, बेगार विरोधी दिवस, 'होली नहीं मनायेंगे' अभियान एवं भूमिहीन खेतिहर मज़दूर संघ, कानपुर",
      "ज़िला कांग्रेस कमेटी, कानपुर: मंत्री (1953), संगठन (1954) व सभापति (1969); 1959–1965 तक अध्यक्ष/PCC सदस्यता का भी उल्लेख",
    ],
    legacyTitleEn: "Education, Literature & Institutional Legacy",
    legacyTitleHi: "शिक्षा, साहित्य एवं संस्थागत विरासत",
    legacyEn: [
      "Nov 1957: Founded Beni Singh Jwala Prasad Smarak Bajrang Inami Dangal at Kudhani, Kanpur",
      "1990: Established Bal Sant Sushil Library & Reading Room, Dukuwapur (Kudhani)",
      "1992: Started Dayanand Beni Singh Jwala Prasad Inter College, Kudhani; held Education Conferences (16 Aug 1992 & 25 Sep 1994)",
      "1994: Published his autobiography \"Satya Ki Or\"",
      "12 Oct 1994: Discharged from SGPGI Lucknow · 13 Oct 1994: Passed away at Ursula Hospital, Kanpur Nagar · 14 Oct 1994: Laid to rest at the Inter College campus per his last wish",
    ],
    legacyHi: [
      "नवंबर 1957: बेनी सिंह ज्वाला प्रसाद स्मारक बजरंग ईनामी दंगल (कुढ़नी, कानपुर) का शुभारंभ",
      "1990: बाल संत सुशील पुस्तकालय एवं वाचनालय (दुकुवापुर, कुढ़नी) की स्थापना",
      "1992: दयानन्द बेनी सिंह ज्वाला प्रसाद इण्टर कॉलेज (कुढ़नी) का शुभारंभ; प्रथम शिक्षा सम्मेलन (16 अगस्त 1992) एवं द्वितीय सम्मेलन (25 सितंबर 1994)",
      "1994: आत्मकथा \"सत्य की ओर\" का प्रकाशन",
      "12 अक्टूबर 1994: एसजीपीजीआई लखनऊ से डिस्चार्ज · 13 अक्टूबर 1994: उर्सला अस्पताल, कानपुर नगर में स्वर्गवास · 14 अक्टूबर 1994: अंतिम इच्छानुसार कॉलेज परिसर में समाधिस्थ",
    ],
  },
  husband: {
    relationEn: "Wife of",
    relationHi: "पत्नी",
    nameEn: "Retd. Er. Satya Prakash Kureel",
    nameHi: "से.नि. इंजी. सत्य प्रकाश कुरील",
    subtitleEn: "Retired Chief Engineer, U.P. Jal Nigam · National Secretary, Apna Dal (Sonelal)",
    subtitleHi: "सेवानिवृत्त मुख्य अभियंता, उ.प्र. जल निगम · राष्ट्रीय सचिव, अपना दल (सोनेलाल)",
    photoUrl: "",
    summaryEn:
      "Youngest son of Late Jwala Prasad Kureel, Retd. Er. Satya Prakash Kureel served the state as Chief Engineer in the Uttar Pradesh Jal Nigam and currently serves as National Secretary of Apna Dal (Sonelal). He also compiled and preserved the historical life-record plaque of Late Jwala Prasad Kureel.",
    summaryHi:
      "स्व. ज्वाला प्रसाद कुरील के कनिष्ठ पुत्र से.नि. इंजी. सत्य प्रकाश कुरील ने उत्तर प्रदेश जल निगम में मुख्य अभियंता के पद पर राज्य की सेवा की तथा वर्तमान में अपना दल (सोनेलाल) के राष्ट्रीय सचिव हैं। उन्होंने अपने पिता स्व. ज्वाला प्रसाद कुरील के जीवन परिचय एवं अभिलेखों का संकलन भी किया है।",
    highlightsEn: [
      "Youngest son of Late Jwala Prasad Kureel (Former MP & MLA)",
      "Retired Chief Engineer, Uttar Pradesh Jal Nigam",
      "National Secretary, Apna Dal (Sonelal)",
    ],
    highlightsHi: [
      "स्व. ज्वाला प्रसाद कुरील (पूर्व सांसद एवं पूर्व विधायक) के कनिष्ठ पुत्र",
      "सेवानिवृत्त मुख्य अभियंता, उत्तर प्रदेश जल निगम",
      "राष्ट्रीय सचिव, अपना दल (सोनेलाल)",
    ],
  },
};

export function mergeFamilyBackground(raw?: string): FamilyBackgroundData {
  if (!raw) return DEFAULT_FAMILY_BACKGROUND;
  try {
    const parsed = JSON.parse(raw) as Partial<FamilyBackgroundData>;
    if (!parsed || typeof parsed !== "object") return DEFAULT_FAMILY_BACKGROUND;
    return {
      ...DEFAULT_FAMILY_BACKGROUND,
      ...parsed,
      fatherInLaw: {
        ...DEFAULT_FAMILY_BACKGROUND.fatherInLaw,
        ...(parsed.fatherInLaw ?? {}),
        terms:
          Array.isArray(parsed.fatherInLaw?.terms) && parsed.fatherInLaw.terms.length > 0
            ? parsed.fatherInLaw.terms
            : DEFAULT_FAMILY_BACKGROUND.fatherInLaw.terms,
        positionsEn:
          Array.isArray(parsed.fatherInLaw?.positionsEn) && parsed.fatherInLaw.positionsEn.length > 0
            ? parsed.fatherInLaw.positionsEn
            : DEFAULT_FAMILY_BACKGROUND.fatherInLaw.positionsEn,
        positionsHi:
          Array.isArray(parsed.fatherInLaw?.positionsHi) && parsed.fatherInLaw.positionsHi.length > 0
            ? parsed.fatherInLaw.positionsHi
            : DEFAULT_FAMILY_BACKGROUND.fatherInLaw.positionsHi,
        legacyEn:
          Array.isArray(parsed.fatherInLaw?.legacyEn) && parsed.fatherInLaw.legacyEn.length > 0
            ? parsed.fatherInLaw.legacyEn
            : DEFAULT_FAMILY_BACKGROUND.fatherInLaw.legacyEn,
        legacyHi:
          Array.isArray(parsed.fatherInLaw?.legacyHi) && parsed.fatherInLaw.legacyHi.length > 0
            ? parsed.fatherInLaw.legacyHi
            : DEFAULT_FAMILY_BACKGROUND.fatherInLaw.legacyHi,
      },
      husband: {
        ...DEFAULT_FAMILY_BACKGROUND.husband,
        ...(parsed.husband ?? {}),
        highlightsEn:
          Array.isArray(parsed.husband?.highlightsEn) && parsed.husband.highlightsEn.length > 0
            ? parsed.husband.highlightsEn
            : DEFAULT_FAMILY_BACKGROUND.husband.highlightsEn,
        highlightsHi:
          Array.isArray(parsed.husband?.highlightsHi) && parsed.husband.highlightsHi.length > 0
            ? parsed.husband.highlightsHi
            : DEFAULT_FAMILY_BACKGROUND.husband.highlightsHi,
      },
    };
  } catch {
    return DEFAULT_FAMILY_BACKGROUND;
  }
}
