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
      hi: "राष्ट्रीय अध्यक्ष, अपना दल (एस)",
      en: "National President, Apna Dal (S)",
    },
    secondaryRole: {
      hi: "केंद्रीय राज्य मंत्री, भारत सरकार • सांसद (मिर्ज़ापुर)",
      en: "Union Minister of State, Govt. of India • MP (Mirzapur)",
    },
    image: "/images/leadership/anupriya-patel.webp",
    imageAlt: {
      hi: "श्रीमती अनुप्रिया पटेल — राष्ट्रीय अध्यक्ष, अपना दल (एस)",
      en: "Smt. Anupriya Patel — National President, Apna Dal (S)",
    },
    summary: {
      hi: "डॉ. सोनेलाल पटेल जी की विरासत को आगे बढ़ाते हुए श्रीमती अनुप्रिया पटेल राष्ट्रीय अध्यक्ष के रूप में अपना दल (एस) का नेतृत्व कर रही हैं और केंद्र सरकार व संसद में जनहित के विषयों को मजबूती से रखती हैं।",
      en: "Carrying forward Dr. Sonelal Patel's legacy, Smt. Anupriya Patel leads Apna Dal (S) as National President while representing Mirzapur in Parliament and serving as a Union Minister of State.",
    },
    highlights: {
      hi: [
        "राष्ट्रीय अध्यक्ष, अपना दल (एस)",
        "मिर्ज़ापुर लोकसभा क्षेत्र से सांसद एवं केंद्रीय राज्य मंत्री",
        "महिला सशक्तिकरण, स्वास्थ्य एवं सामाजिक न्याय पर निरंतर कार्य",
      ],
      en: [
        "National President, Apna Dal (S)",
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
      hi: "वरिष्ठ नेता, अपना दल (एस)",
      en: "Senior Leader, Apna Dal (S)",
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
      hi: "श्री आशीष पटेल अपना दल (एस) के प्रमुख रणनीतिकार एवं उत्तर प्रदेश सरकार में प्राविधिक शिक्षा, उपभोक्ता संरक्षण एवं बाट-माप विभाग के कैबिनेट मंत्री हैं। संगठन के विस्तार और तकनीकी शिक्षा सुधार में उनकी सक्रिय भूमिका है।",
      en: "Shri Ashish Patel is a senior leader of Apna Dal (S), a Member of the UP Legislative Council, and Cabinet Minister for Technical Education, Consumer Protection, and Weights & Measures in Uttar Pradesh.",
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

export interface ConstitutionClause {
  id: string;
  label: BilingualText;
  body: BilingualText;
}

export const PARTY_CONSTITUTION: {
  article1Title: BilingualText;
  article1Clauses: ConstitutionClause[];
  article2Title: BilingualText;
  article2Clauses: ConstitutionClause[];
} = {
  article1Title: {
    hi: "अनुच्छेद-1: दल की पहचान, झण्डा एवं चुनाव चिन्ह",
    en: "Article 1: Party Name, Flag & Election Symbol",
  },
  article1Clauses: [
    {
      id: "art1-sec1",
      label: { hi: "धारा -1 — दल का नाम", en: "Section 1 — Party Name" },
      body: {
        hi: "पार्टी का नाम डॉ0 सोनेलाल पटेल के नाम से अपना दल एस होगा |",
        en: "The party shall be named Apna Dal (S), in honour of founder Dr. Sonelal Patel.",
      },
    },
    {
      id: "art1-sec2",
      label: { hi: "धारा -2 — झण्डा", en: "Section 2 — Party Flag" },
      body: {
        hi: "झण्डे के रंग में भारत की पहचान, ज्ञान और विज्ञान तीन विचार होगें | पहला भारत की पहचान का रंग केसरिया ,दूसरा ज्ञान के कलम में सर्वाधिक प्रयुक्त होने वाला रंग नीला तथा विज्ञान के माध्यम से असीम विकास की संभावना तक पहुंच हेतु आकाश की ऊंचाई और समुद्र की गहराई का नीला रंग होगा | जिसमें उपरोक्त विचार के अनुसार झण्डे 1/2 हिस्से का रंग केसरिया तथा बाकी 1/2 हिस्से का रंग नीला होगा | जिसमे केसरिया रंग ऊपर की ओर तथा नीचे नीला रंग रहेगा | जिसमे दाहिनी ओर डॉ0 सोने लाल पटेल का चित्र और बाई ओर चुनाव चिन्ह होगा |",
        en: "The flag represents three ideals: India's identity (saffron), knowledge (blue, the colour of ink in the pen), and science's limitless horizon of progress (blue of the sky and deep ocean). The upper half is saffron and the lower half is deep blue, carrying Dr. Sonelal Patel's portrait on the right and the election symbol on the left.",
      },
    },
    {
      id: "art1-sec3",
      label: { hi: "धारा -3 — चुनाव चिन्ह", en: "Section 3 — Election Symbol" },
      body: {
        hi: "कप प्लेट पार्टी का चुनाव चिन्ह होगा |",
        en: "Cup and Saucer (Cup-Plate) shall be the official election symbol of the party.",
      },
    },
  ],
  article2Title: {
    hi: "अनुच्छेद-2: दल का उद्देश्य, सिद्धांत/नीतियां और लक्ष्य",
    en: "Article 2: Objectives, Principles/Policies & Goal",
  },
  article2Clauses: [
    {
      id: "art2-sec1",
      label: { hi: "धारा-1 — उद्देश्य", en: "Section 1 — Objective" },
      body: {
        hi: "एक ऐसे भारत का निर्माण का संकल्प जिसके नागरिक वैश्विक दुनिया में भारत वासी होने का गर्व करे | जहां सभी जाति पंथ व संप्रदाय के लोगो को स्वतंत्र रूप से विकास का समान अवसर हो तथा लोकतांत्रिक संस्थाओं, प्रशासनिक व्यवस्थाओं व न्यायाधिकरणों आदि स्थानों में भेदभाव रहित समाज के सभी वर्गो की हिस्सेदारी व भागीदारी हो जिससे समता-समरसता युक्त और शोषण मुक्त समाज की स्थापना हो |",
        en: "To build an India whose citizens take pride in their nation globally — ensuring equal opportunity for growth regardless of caste, creed, or community, and non-discriminatory participation across democratic institutions, administration, and tribunals to establish an equal, harmonious, exploitation-free society.",
      },
    },
    {
      id: "art2-sec2",
      label: {
        hi: "धारा-2 — सिद्धांत/नीतियां (लोक प्रतिनिधित्व अधिनियम 1951 की धारा 29 क (5) के अनुरूप)",
        en: "Section 2 — Principles/Policies (Per Section 29A(5), Representation of the People Act, 1951)",
      },
      body: {
        hi: 'भारतीय संविधान में पूर्ण निष्ठा और विश्वास के साथ भारतीय संविधान में प्रदत्त अधिकारों और कर्तव्यों के द्वारा अपना दल "विधि द्वारा स्थापित भारत के प्रति तथा समाजवाद, पंथ निरपेक्षता और लोकतंत्र के सिद्धांतो के प्रति सच्ची श्रद्धा और निष्ठा रखेगा तथा भारत की प्रभुता, एकता व अखंडता को अक्षुण्ण रखेगा" और इसी सिद्धांत/नीतियों से देश-समाज, और विश्व के निर्माण में योगदान करेगा |',
        en: 'With full faith in the Constitution of India and its rights and duties, Apna Dal (S) shall bear true faith and allegiance to the Constitution of India as by law established, and to the principles of socialism, secularism, and democracy, and shall uphold the sovereignty, unity, and integrity of India.',
      },
    },
    {
      id: "art2-sec3",
      label: { hi: "धारा-3 — लक्ष्य", en: "Section 3 — Goal" },
      body: {
        hi: "जाति, पंथ, सम्प्रदाय तथा लिंग भेद से ऊपर उठकर अहिंसक तरीके से ऐसे लोकतान्त्रिक राष्ट्र की स्थापना जिसमें अभिव्यक्ति की पूर्ण स्वतंत्रता के साथ सभी वर्गों को अपने सामाजिक, आर्थिक, और बौद्धिक विकास के अवसर प्रदान हो तथा भू-मंण्डल के वर्तमान वैश्विक जगत में देश को सर्वप्रिय, सर्वग्राही और सभी के आकर्षण का केंद्र बनना |",
        en: "Rising above caste, creed, community, and gender through non-violent means, to establish a democratic nation with full freedom of expression and equal social, economic, and intellectual opportunity for all sections — positioning India as a universally respected, inclusive leader on the global stage.",
      },
    },
  ],
};
