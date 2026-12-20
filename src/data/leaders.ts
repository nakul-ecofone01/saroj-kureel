import type { BilingualText } from "./site";

export interface PartyLeader {
  id: string;
  name: BilingualText;
  role: BilingualText;
  secondaryRole?: BilingualText;
  image: string;
  imageAlt: BilingualText;
  circularFrame?: boolean;
  summary: BilingualText;
  highlights: { hi: string[]; en: string[] };
}

export const PARTY_IDEOLOGY: {
  title: BilingualText;
  description: BilingualText;
  icon: "scale" | "sprout" | "graduation" | "shield";
}[] = [
  {
    title: { hi: "सामाजिक न्याय एवं समता", en: "Social Justice & Equality" },
    description: {
      hi: "हर वर्ग, समुदाय और नागरिक के लिए समान सम्मान, अवसर तथा शोषण-मुक्त समरस समाज का निर्माण।",
      en: "Equal dignity, opportunity, and an exploitation-free, harmonious society for every community.",
    },
    icon: "scale",
  },
  {
    title: { hi: "किसान एवं ग्रामीण सशक्तिकरण", en: "Farmer & Rural Empowerment" },
    description: {
      hi: "अन्नदाता किसानों, श्रमिकों और ग्रामीण परिवारों के आर्थिक उत्थान व सुरक्षित आजीविका को प्राथमिकता।",
      en: "Prioritizing the economic security and livelihoods of farmers, workers, and rural households.",
    },
    icon: "sprout",
  },
  {
    title: { hi: "शिक्षा, कौशल एवं प्रगति", en: "Education, Skills & Progress" },
    description: {
      hi: "पार्टी ध्वज के नीले रंग के अनुरूप ज्ञान, तकनीकी शिक्षा और युवाओं की असीम संभावनाओं का विस्तार।",
      en: "Reflecting the blue of the party flag — advancing knowledge, technical education, and youth opportunity.",
    },
    icon: "graduation",
  },
  {
    title: { hi: "संवैधानिक लोकतंत्र", en: "Constitutional Democracy" },
    description: {
      hi: "भारतीय संविधान, लोकतांत्रिक मूल्यों, राष्ट्रीय एकता एवं अखंडता के प्रति अटूट प्रतिबद्धता।",
      en: "Firm commitment to the Constitution of India, democratic participation, and national unity.",
    },
    icon: "shield",
  },
];

export const NDA_LEADERS: PartyLeader[] = [
  {
    id: "narendra-modi",
    name: {
      hi: "श्री नरेंद्र मोदी",
      en: "Shri Narendra Modi",
    },
    role: {
      hi: "माननीय प्रधानमंत्री, भारत सरकार",
      en: "Hon'ble Prime Minister of India",
    },
    secondaryRole: {
      hi: "राष्ट्रीय जनतांत्रिक गठबंधन (NDA) के शीर्ष नेता",
      en: "Senior Leader, National Democratic Alliance (NDA)",
    },
    image: "/images/leadership/narendra-modi.webp",
    imageAlt: {
      hi: "माननीय प्रधानमंत्री श्री नरेंद्र मोदी",
      en: "Hon'ble Prime Minister Shri Narendra Modi",
    },
    circularFrame: true,
    summary: {
      hi: "माननीय प्रधानमंत्री श्री नरेंद्र मोदी जी के ‘सबका साथ, सबका विकास, सबका विश्वास, सबका प्रयास’ के संकल्प और NDA के साझा नेतृत्व में देश एवं उत्तर प्रदेश के समग्र विकास को गति मिल रही है।",
      en: "Guided by the NDA vision of inclusive development — 'Sabka Saath, Sabka Vikas, Sabka Vishwas, Sabka Prayas' — under the leadership of Hon'ble Prime Minister Shri Narendra Modi.",
    },
    highlights: {
      hi: [
        "माननीय प्रधानमंत्री, भारत सरकार",
        "राष्ट्रीय जनतांत्रिक गठबंधन (NDA) नेतृत्व",
        "गरीब कल्याण, बुनियादी ढाँचा एवं विकसित भारत संकल्प",
      ],
      en: [
        "Hon'ble Prime Minister of India",
        "National Democratic Alliance (NDA) Leadership",
        "Focus on welfare delivery, infrastructure, and Viksit Bharat",
      ],
    },
  },
  {
    id: "yogi-adityanath",
    name: {
      hi: "श्री योगी आदित्यनाथ",
      en: "Shri Yogi Adityanath",
    },
    role: {
      hi: "माननीय मुख्यमंत्री, उत्तर प्रदेश",
      en: "Hon'ble Chief Minister, Uttar Pradesh",
    },
    secondaryRole: {
      hi: "उत्तर प्रदेश NDA सरकार के नेतृत्वकर्ता",
      en: "Head of NDA Government in Uttar Pradesh",
    },
    image: "/images/leadership/yogi-adityanath.webp",
    imageAlt: {
      hi: "माननीय मुख्यमंत्री श्री योगी आदित्यनाथ",
      en: "Hon'ble Chief Minister Shri Yogi Adityanath",
    },
    circularFrame: true,
    summary: {
      hi: "माननीय मुख्यमंत्री श्री योगी आदित्यनाथ जी के नेतृत्व में उत्तर प्रदेश में सुशासन, सुरक्षा, कानून-व्यवस्था और कानपुर नगर सहित समूचे प्रदेश के बुनियादी विकास को नई दिशा मिली है।",
      en: "Leading the NDA government in Uttar Pradesh with a focus on governance, public safety, and infrastructure expansion including Kanpur Nagar district.",
    },
    highlights: {
      hi: [
        "माननीय मुख्यमंत्री, उत्तर प्रदेश सरकार",
        "सुशासन, सुरक्षा एवं क्षेत्रीय विकास पर प्राथमिकता",
        "घाटमपुर एवं कानपुर नगर के जनहित प्रस्तावों में राज्य सहयोग",
      ],
      en: [
        "Hon'ble Chief Minister of Uttar Pradesh",
        "Prioritizes governance, security, and regional growth",
        "State-level coordination for Ghatampur and Kanpur Nagar proposals",
      ],
    },
  },
];

export const PARTY_LEADERS: PartyLeader[] = [
  {
    id: "sonelal-patel",
    name: {
      hi: "डॉ. सोनेलाल पटेल",
      en: "Dr. Sonelal Patel",
    },
    role: {
      hi: "संस्थापक, अपना दल",
      en: "Founder, Apna Dal",
    },
    secondaryRole: {
      hi: "सामाजिक न्याय के पुरोधा (स्थापना: 1995)",
      en: "Pioneer of Social Justice (Est. 1995)",
    },
    image: "/images/leadership/sonelal-patel.webp",
    imageAlt: {
      hi: "डॉ. सोनेलाल पटेल — संस्थापक, अपना दल",
      en: "Dr. Sonelal Patel — Founder, Apna Dal",
    },
    circularFrame: true,
    summary: {
      hi: "डॉ. सोनेलाल पटेल जी ने वर्ष 1995 में अपना दल की स्थापना की। उन्होंने उत्तर प्रदेश में वंचित, पिछड़े, दलित और किसान वर्गों की आवाज़, हिस्सेदारी तथा सामाजिक न्याय के लिए आजीवन संघर्ष किया।",
      en: "Dr. Sonelal Patel founded Apna Dal in 1995, dedicating his public life to advocating social justice, fair representation, and dignity for marginalized communities and farmers in Uttar Pradesh.",
    },
    highlights: {
      hi: [
        "वर्ष 1995 में अपना दल की ऐतिहासिक स्थापना",
        "वंचितों व किसानों की राजनीतिक भागीदारी का सशक्त अभियान",
        "समता, शिक्षा एवं संवैधानिक मूल्यों का मार्गदर्शन",
      ],
      en: [
        "Founded Apna Dal in 1995",
        "Championed fair representation for marginalized communities and farmers",
        "Guided party ideals around equality, education, and constitutional values",
      ],
    },
  },
  {
    id: "anupriya-patel",
    name: {
      hi: "श्रीमती अनुप्रिया पटेल",
      en: "Smt. Anupriya Patel",
    },
    role: {
      hi: "राष्ट्रीय अध्यक्ष, अपना दल (सोनेलाल)",
      en: "National President, Apna Dal (Sonelal)",
    },
    secondaryRole: {
      hi: "केंद्रीय राज्य मंत्री, भारत सरकार • सांसद (मिर्ज़ापुर)",
      en: "Union Minister of State, Govt. of India • MP (Mirzapur)",
    },
    image: "/images/leadership/anupriya-patel.webp",
    imageAlt: {
      hi: "श्रीमती अनुप्रिया पटेल — राष्ट्रीय अध्यक्ष, अपना दल (सोनेलाल)",
      en: "Smt. Anupriya Patel — National President, Apna Dal (Sonelal)",
    },
    summary: {
      hi: "डॉ. सोनेलाल पटेल जी की विरासत को आगे बढ़ाते हुए श्रीमती अनुप्रिया पटेल राष्ट्रीय अध्यक्ष के रूप में अपना दल (सोनेलाल) का नेतृत्व कर रही हैं और केंद्र सरकार व संसद में जनहित के विषयों को मजबूती से रखती हैं।",
      en: "Carrying forward Dr. Sonelal Patel's legacy, Smt. Anupriya Patel leads Apna Dal (Sonelal) as National President while representing Mirzapur in Parliament and serving as a Union Minister of State.",
    },
    highlights: {
      hi: [
        "राष्ट्रीय अध्यक्ष, अपना दल (सोनेलाल)",
        "मिर्ज़ापुर लोकसभा क्षेत्र से सांसद एवं केंद्रीय राज्य मंत्री",
        "महिला सशक्तिकरण, स्वास्थ्य एवं सामाजिक न्याय पर निरंतर कार्य",
      ],
      en: [
        "National President, Apna Dal (Sonelal)",
        "Member of Parliament (Mirzapur) and Union Minister of State",
        "Active voice on women's empowerment, health, and social equity",
      ],
    },
  },
  {
    id: "ashish-patel",
    name: {
      hi: "श्री आशीष पटेल",
      en: "Shri Ashish Patel",
    },
    role: {
      hi: "वरिष्ठ नेता, अपना दल (सोनेलाल)",
      en: "Senior Leader, Apna Dal (Sonelal)",
    },
    secondaryRole: {
      hi: "कैबिनेट मंत्री, उत्तर प्रदेश सरकार • सदस्य, विधान परिषद",
      en: "Cabinet Minister, Govt. of Uttar Pradesh • MLC",
    },
    image: "/images/leadership/ashish-patel.webp",
    imageAlt: {
      hi: "श्री आशीष पटेल — वरिष्ठ नेता एवं कैबिनेट मंत्री, उत्तर प्रदेश सरकार",
      en: "Shri Ashish Patel — Senior Leader and Cabinet Minister, UP Government",
    },
    summary: {
      hi: "श्री आशीष पटेल अपना दल (सोनेलाल) के प्रमुख रणनीतिकार एवं उत्तर प्रदेश सरकार में प्राविधिक शिक्षा, उपभोक्ता संरक्षण एवं बाट-माप विभाग के कैबिनेट मंत्री हैं। संगठन के विस्तार और तकनीकी शिक्षा सुधार में उनकी सक्रिय भूमिका है।",
      en: "Shri Ashish Patel is a senior leader of Apna Dal (Sonelal), a Member of the UP Legislative Council, and Cabinet Minister for Technical Education, Consumer Protection, and Weights & Measures in Uttar Pradesh.",
    },
    highlights: {
      hi: [
        "कैबिनेट मंत्री: प्राविधिक शिक्षा, उपभोक्ता संरक्षण एवं बाट-माप (उ.प्र.)",
        "संगठन विस्तार और क्षेत्रीय कार्यकर्ताओं से निरंतर संवाद",
        "युवाओं के लिए तकनीकी एवं कौशल शिक्षा के अवसरों का सुदृढ़ीकरण",
      ],
      en: [
        "UP Cabinet Minister: Technical Education, Consumer Protection & Weights and Measures",
        "Drives grassroots organizational coordination across Uttar Pradesh",
        "Focuses on strengthening technical and skill education pathways",
      ],
    },
  },
];
