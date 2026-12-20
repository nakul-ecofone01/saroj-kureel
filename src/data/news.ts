import type { BilingualText } from "./site";

export interface NewsItem {
  slug: string;
  date: string;
  category: BilingualText;
  title: BilingualText;
  excerpt: BilingualText;
  content: { hi: string[]; en: string[] };
  image: string;
  imageAlt: BilingualText;
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    slug: "ghatampur-review-meeting-sep-2026",
    date: "2026-09-23",
    category: { hi: "संगठन एवं बैठक", en: "Organization & Meeting" },
    title: {
      hi: "घाटमपुर विधानसभा में कार्यक्रम तैयारी एवं समीक्षा बैठक संपन्न",
      en: "Program Preparation and Review Meeting Held in Ghatampur",
    },
    excerpt: {
      hi: "गेस्ट हाउस, घाटमपुर में माननीय मंत्री श्री आशीष पटेल जी की उपस्थिति में कार्यकर्ताओं व पदाधिकारियों के साथ क्षेत्रीय तैयारियों की समीक्षा की गई।",
      en: "Party workers and office bearers convened at Guest House, Ghatampur with UP Cabinet Minister Shri Ashish Patel to review constituency outreach.",
    },
    content: {
      hi: [
        "दिनांक 23 सितम्बर 2026 (बुधवार) को घाटमपुर विधानसभा क्षेत्र के गेस्ट हाउस में माननीय कैबिनेट मंत्री श्री आशीष पटेल जी की गरिमामयी उपस्थिति में कार्यक्रम तैयारी एवं समीक्षा बैठक का सफल आयोजन किया गया।",
        "बैठक में विधायक श्रीमती सरोज कुरील जी सहित अपना दल (सोनेलाल) के वरिष्ठ पदाधिकारी, सेक्टर प्रतिनिधि एवं बड़ी संख्या में कार्यकर्ता उपस्थित रहे।",
        "बैठक के दौरान आगामी जनसंपर्क अभियानों, स्थानीय जनसमस्याओं के त्वरित निस्तारण तथा घाटमपुर एवं भीतरगांव ब्लॉक में संगठन को और अधिक सुदृढ़ बनाने पर विस्तार से चर्चा हुई।",
      ],
      en: [
        "On September 23, 2026, a program preparation and review meeting was conducted at the Guest House in Ghatampur Assembly constituency in the presence of Hon'ble UP Cabinet Minister Shri Ashish Patel.",
        "MLA Smt. Saroj Kureel, senior Apna Dal (Sonelal) office bearers, and local workers participated actively in the session.",
        "Discussions focused on upcoming public outreach programs, timely resolution of citizen grievances, and strengthening grassroots coordination across Ghatampur and Bhitargaon blocks.",
      ],
    },
    image: "/images/gallery/ghatampur-meeting-sep2026.webp",
    imageAlt: {
      hi: "घाटमपुर विधानसभा समीक्षा बैठक",
      en: "Ghatampur review meeting",
    },
  },
  {
    slug: "courtesy-meeting-cm-yogi-ghatampur-heritage",
    date: "2026-08-14",
    category: { hi: "शिष्टाचार भेंट", en: "Governance Outreach" },
    title: {
      hi: "माननीय मुख्यमंत्री जी से भेंट कर घाटमपुर की धरोहर एवं विकास विषयों पर संवाद",
      en: "Meeting Hon'ble Chief Minister on Ghatampur Heritage & Local Priorities",
    },
    excerpt: {
      hi: "श्रीमती सरोज कुरील जी ने उत्तर प्रदेश के माननीय मुख्यमंत्री जी को घाटमपुर की आस्था का प्रतीक भेंट किया एवं क्षेत्रीय आवश्यकताओं पर ध्यान आकर्षित किया।",
      en: "Smt. Saroj Kureel met the Chief Minister of Uttar Pradesh, presenting a sacred memento from Ghatampur and sharing constituency priorities.",
    },
    content: {
      hi: [
        "माननीय विधायक श्रीमती सरोज कुरील जी ने उत्तर प्रदेश के माननीय मुख्यमंत्री श्री योगी आदित्यनाथ जी से शिष्टाचार भेंट की और 218 घाटमपुर क्षेत्र की आस्था व सांस्कृतिक पहचान का प्रतीक फ्रेम भेंट किया।",
        "इस संवाद के दौरान क्षेत्र के नागरिकों से प्राप्त बुनियादी सुविधाओं, संपर्क मार्गों, ग्रामीण पेयजल और सांस्कृतिक पर्यटन के संवर्धन से जुड़े विषयों को रखा गया।",
        "यह प्रेस नोट प्रारंभिक पोर्टल ड्राफ्ट के लिए है — वास्तविक तिथि एवं आधिकारिक विवरण विधायक कार्यालय से सत्यापन उपरांत अपडेट किए जाएंगे।",
      ],
      en: [
        "MLA Smt. Saroj Kureel met Hon'ble UP Chief Minister Yogi Adityanath and presented a framed sacred photograph representing Ghatampur's spiritual heritage.",
        "The meeting highlighted citizen requests across local road connectivity, rural drinking water, and cultural tourism infrastructure.",
        "Note: Dates and full official press release copy are structured as sample portal entries pending final verification from the MLA office.",
      ],
    },
    image: "/images/gallery/with-cm-yogi.webp",
    imageAlt: {
      hi: "माननीय मुख्यमंत्री योगी आदित्यनाथ जी के साथ श्रीमती सरोज कुरील",
      en: "Smt. Saroj Kureel with CM Yogi Adityanath",
    },
  },
  {
    slug: "up-vidhan-sabha-active-representation",
    date: "2026-07-09",
    category: { hi: "विधानसभा कार्यवाही", en: "Legislative Work" },
    title: {
      hi: "ई-विधानसभा सत्र के माध्यम से 218 घाटमपुर के जनहित मुद्दों का प्रतिनिधित्व",
      en: "Representing 218 Ghatampur Issues in the UP Legislative Assembly",
    },
    excerpt: {
      hi: "उत्तर प्रदेश की 18वीं विधानसभा के डिजिटल सत्र में क्षेत्र की प्रमुख जनसमस्याओं, किसानों की अपेक्षाओं और सामाजिक न्याय से जुड़े विषयों की सक्रिय सहभागिता।",
      en: "Active legislative participation in the 18th Uttar Pradesh Assembly chamber addressing public infrastructure, rural livelihoods, and welfare delivery.",
    },
    content: {
      hi: [
        "18वीं उत्तर प्रदेश विधानसभा के सत्रों में माननीय विधायक श्रीमती सरोज कुरील जी निरंतर 218 घाटमपुर (कानपुर नगर) के नागरिकों की आवाज़ को सदन के समक्ष रख रही हैं।",
        "घाटमपुर नगर पालिका, घाटमपुर ब्लॉक एवं भीतरगांव ब्लॉक के नागरिकों से प्राप्त आवेदनों के आधार पर जनहित विषयों को संबंधित विभागों और सदन के पटल पर प्राथमिकता दी जा रही है।",
        "सत्यापित विधानसभा प्रश्नों एवं भाषणों के PDF दस्तावेज़ जल्द ही इस अनुभाग में जोड़े जाएंगे।",
      ],
      en: [
        "In the 18th Uttar Pradesh Legislative Assembly, MLA Smt. Saroj Kureel continues to voice the priorities of residents across 218 Ghatampur (Kanpur Nagar).",
        "Based on constituent petitions from Ghatampur town, Ghatampur block, and Bhitargaon block, issues are systematically raised with concerned departments.",
        "Verified PDF records of Assembly questions and speeches can be archived directly in this section.",
      ],
    },
    image: "/images/candidate/saroj-vidhan-sabha.webp",
    imageAlt: {
      hi: "उत्तर प्रदेश विधानसभा में श्रीमती सरोज कुरील",
      en: "Smt. Saroj Kureel in UP Vidhan Sabha",
    },
  },
];

export interface FocusArea {
  id: string;
  title: BilingualText;
  description: BilingualText;
  icon: "landmark" | "road" | "droplets" | "book" | "wheat" | "heart";
}

export const WORK_FOCUS_AREAS: FocusArea[] = [
  {
    id: "roads",
    icon: "road",
    title: { hi: "संपर्क मार्ग एवं ग्रामीण सड़कें", en: "Roads & Rural Connectivity" },
    description: {
      hi: "घाटमपुर एवं भीतरगांव ब्लॉक के गांवों को मुख्य मार्गों व मंडी से जोड़ने हेतु सड़क सुधार एवं रखरखाव प्रस्ताव।",
      en: "Prioritizing rural-to-market link roads and maintenance proposals across Ghatampur and Bhitargaon blocks.",
    },
  },
  {
    id: "water",
    icon: "droplets",
    title: { hi: "पेयजल, जल निकासी एवं सिंचाई", en: "Drinking Water & Irrigation" },
    description: {
      hi: "ग्रामीण एवं नगरीय क्षेत्रों में स्वच्छ पेयजल उपलब्धता, हैंडपंप मरम्मत तथा नहर/सिंचाई सुविधाओं का समन्वय।",
      en: "Coordinating clean drinking water access, drainage upkeep, and agricultural irrigation support.",
    },
  },
  {
    id: "education",
    icon: "book",
    title: { hi: "शिक्षा एवं युवा अवसर", en: "Education & Youth Opportunity" },
    description: {
      hi: "विद्यालयों, उच्च शिक्षा व तकनीकी प्रशिक्षण के माध्यम से क्षेत्र की बेटियों और युवाओं को सशक्त बनाना।",
      en: "Encouraging school infrastructure, higher education access, and technical skill development for youth.",
    },
  },
  {
    id: "agriculture",
    icon: "wheat",
    title: { hi: "किसान एवं कृषि कल्याण", en: "Agriculture & Farmer Welfare" },
    description: {
      hi: "अन्नदाता किसानों के लिए खाद-बीज, खरीद केंद्र समन्वय एवं सरकारी कृषि योजनाओं का सरल लाभ।",
      en: "Facilitating timely access to seeds, procurement centers, and farmer-focused welfare schemes.",
    },
  },
  {
    id: "health",
    icon: "heart",
    title: { hi: "स्वास्थ्य एवं जनकल्याण सेवाएँ", en: "Healthcare & Welfare Delivery" },
    description: {
      hi: "प्राथमिक स्वास्थ्य सेवाओं, मातृ-शिशु कल्याण एवं पात्र परिवारों तक पेंशन व आवास योजनाओं की पहुँच।",
      en: "Supporting primary healthcare outreach and connecting eligible families with welfare benefits.",
    },
  },
  {
    id: "heritage",
    icon: "landmark",
    title: { hi: "धरोहर एवं सार्वजनिक सुविधाएँ", en: "Heritage & Civic Amenities" },
    description: {
      hi: "माँ कूष्मांडा देवी मंदिर सहित घाटमपुर की सांस्कृतिक पहचान व जनसुविधाओं के संरक्षण पर बल।",
      en: "Supporting civic amenities around Ghatampur's heritage sites, including Maa Kushmanda Devi Temple.",
    },
  },
];
