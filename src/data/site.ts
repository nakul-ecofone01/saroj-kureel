export type Locale = "hi" | "en";

export interface BilingualText {
  hi: string;
  en: string;
}

export const SITE_CONFIG = {
  domain: "https://sarojkureel.in",
  defaultLocale: "hi" as Locale,
  candidateName: {
    hi: "श्रीमती सरोज कुरील",
    en: "Smt. Saroj Kureel",
  },
  designation: {
    hi: "माननीय विधायक",
    en: "Member of Legislative Assembly (MLA)",
  },
  constituency: {
    number: "218",
    hi: "218 घाटमपुर (अनुसूचित जाति)",
    en: "218 Ghatampur (SC)",
  },
  district: {
    hi: "कानपुर नगर, उत्तर प्रदेश",
    en: "Kanpur Nagar, Uttar Pradesh",
  },
  lokSabha: {
    hi: "अकबरपुर लोकसभा क्षेत्र",
    en: "Akbarpur Lok Sabha Constituency",
  },
  party: {
    hi: "अपना दल (एस)",
    en: "Apna Dal (S)",
    shortHi: "अपना दल (एस)",
    shortEn: "Apna Dal (S)",
    founded: "1995",
    symbolHi: "कप प्लेट",
    symbolEn: "Cup & Saucer",
    allianceHi: "राष्ट्रीय जनतांत्रिक गठबंधन (NDA)",
    allianceEn: "National Democratic Alliance (NDA)",
  },
  contact: {
    phoneDisplay: "+91 97938 85730",
    phoneHref: "tel:+919793885730",
    whatsappNumber: "919793885730",
    email: "Office@sarojkreel.com",
    officeAddress: {
      hi: "63D, आची मोहाल, घाटमपुर, कानपुर नगर, उत्तर प्रदेश",
      en: "63D, Aachi Mohal, Ghatampur, Kanpur Nagar, Uttar Pradesh",
    },
    lucknowAddress: {
      hi: "उत्तर प्रदेश विधान भवन, लखनऊ - 226001",
      en: "Uttar Pradesh Vidhan Bhawan, Lucknow - 226001",
    },
    officeHours: {
      hi: "सोमवार – शनिवार: प्रातः 9:30 से सायं 5:30 बजे तक",
      en: "Monday – Saturday: 9:30 AM to 5:30 PM",
    },
  },
  socials: {
    facebook: "https://www.facebook.com/ApnaDal.Official/",
    x: "https://x.com/ApnaDalOfficial",
    xHandle: "ApnaDalOfficial",
    // Optional: paste your Curator.io published script URL (e.g. https://cdn.curator.io/published/xxx.js)
    curatorFeedScript: "",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
  },
  electionStats: [
    {
      value: "2022",
      label: { hi: "18वीं विधानसभा जनादेश", en: "18th UP Assembly Mandate" },
    },
    {
      value: "81,727",
      label: { hi: "कुल प्राप्त मत (41.60%)", en: "Total Votes Secured (41.60%)" },
    },
    {
      value: "14,474",
      label: { hi: "विजय अंतर (मत)", en: "Victory Margin (Votes)" },
    },
  ],
  electoralHistory: [
    {
      year: "2022",
      party: { hi: "अपना दल (एस)", en: "Apna Dal (S)" },
      result: { hi: "विजयी — विधायक (218 घाटमपुर)", en: "Elected — MLA (218 Ghatampur)" },
      detail: {
        hi: "81,727 मतों (41.60%) के साथ 14,474 मतों के अंतर से विजय प्राप्त की।",
        en: "Won with 81,727 votes (41.60%), a margin of 14,474 votes.",
      },
    },
    {
      year: "2017",
      party: { hi: "बसपा (BSP)", en: "BSP" },
      result: { hi: "उपविजेता — घाटमपुर विधानसभा", en: "Runner-up — Ghatampur Assembly" },
      detail: {
        hi: "क्षेत्रीय जनता के बीच निरंतर संपर्क और मजबूत उपस्थिति दर्ज की।",
        en: "Maintained strong grassroots presence and runner-up finish in Ghatampur.",
      },
    },
    {
      year: "2012",
      party: { hi: "बसपा (BSP)", en: "BSP" },
      result: { hi: "उपविजेता — घाटमपुर विधानसभा", en: "Runner-up — Ghatampur Assembly" },
      detail: {
        hi: "घाटमपुर विधानसभा क्षेत्र से सक्रिय लोकतांत्रिक प्रतिनिधित्व की शुरुआत।",
        en: "Established active electoral representation across Ghatampur constituency.",
      },
    },
  ],
};

export const GHATAMPUR_BLOCKS = [
  { id: "ghatampur-town", hi: "घाटमपुर नगर पालिका", en: "Ghatampur Nagar Palika" },
  { id: "ghatampur-block", hi: "घाटमपुर ब्लॉक", en: "Ghatampur Block" },
  { id: "bhitargaon", hi: "भीतरगांव ब्लॉक", en: "Bhitargaon Block" },
  { id: "patara", hi: "पतारा क्षेत्र", en: "Patara Circle" },
  { id: "rewna", hi: "रेउना क्षेत्र", en: "Rewna Circle" },
  { id: "baripal", hi: "बारीपाल क्षेत्र", en: "Baripal Circle" },
  { id: "other", hi: "अन्य क्षेत्र", en: "Other Area" },
];

export const GRIEVANCE_CATEGORIES = [
  { id: "roads", hi: "सड़क एवं मार्ग निर्माण", en: "Roads & Connectivity" },
  { id: "water", hi: "पेयजल एवं सिंचाई", en: "Drinking Water & Irrigation" },
  { id: "electricity", hi: "विद्युत आपूर्ति", en: "Electricity Supply" },
  { id: "health", hi: "स्वास्थ्य एवं चिकित्सा", en: "Healthcare Services" },
  { id: "education", hi: "शिक्षा एवं विद्यालय", en: "Education & Schools" },
  { id: "welfare", hi: "पेंशन एवं जनकल्याण योजना", en: "Pension & Welfare Schemes" },
  { id: "agriculture", hi: "कृषि एवं किसान सहायता", en: "Agriculture & Farmer Support" },
  { id: "other", hi: "अन्य जनसमस्या", en: "Other Public Issue" },
];
