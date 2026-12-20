import type { BilingualText } from "./site";

export type GalleryCategory =
  | "all"
  | "assembly"
  | "ghatampur"
  | "party"
  | "nda";

export interface GalleryItem {
  id: string;
  src: string;
  category: Exclude<GalleryCategory, "all">;
  title: BilingualText;
  caption: BilingualText;
  date?: string;
  aspect: "landscape" | "square" | "portrait";
  featured?: boolean;
  needsCaptionVerification?: boolean;
}

export const GALLERY_CATEGORIES: { id: GalleryCategory; label: BilingualText }[] = [
  { id: "all", label: { hi: "सभी फोटो", en: "All Photos" } },
  { id: "assembly", label: { hi: "विधानसभा", en: "UP Vidhan Sabha" } },
  { id: "ghatampur", label: { hi: "घाटमपुर क्षेत्र", en: "218 Ghatampur" } },
  { id: "party", label: { hi: "पार्टी नेतृत्व", en: "Party Leadership" } },
  { id: "nda", label: { hi: "NDA एवं वरिष्ठ भेंट", en: "NDA Meetings" } },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "with-cm-yogi",
    src: "/images/gallery/with-cm-yogi.webp",
    category: "nda",
    title: {
      hi: "माननीय मुख्यमंत्री श्री योगी आदित्यनाथ जी से शिष्टाचार भेंट",
      en: "Courtesy Meeting with Hon'ble UP CM Yogi Adityanath",
    },
    caption: {
      hi: "घाटमपुर (कानपुर नगर) की सांस्कृतिक धरोहर (माँ कूष्मांडा देवी मंदिर का प्रतीक चिह्न) भेंट करते हुए एवं क्षेत्र के विकास विषयों पर संवाद।",
      en: "Presenting a framed sacred photograph from Ghatampur (Kanpur Nagar) during a courtesy meeting with the Chief Minister of Uttar Pradesh.",
    },
    aspect: "landscape",
    featured: true,
    needsCaptionVerification: true,
  },
  {
    id: "with-amit-shah",
    src: "/images/gallery/with-amit-shah.webp",
    category: "nda",
    title: {
      hi: "केंद्रीय गृह मंत्री श्री अमित शाह जी का अभिवादन",
      en: "Greeting Union Home Minister Shri Amit Shah",
    },
    caption: {
      hi: "NDA घटक दलों के कार्यक्रम के दौरान माननीय केंद्रीय गृह एवं सहकारिता मंत्री श्री अमित शाह जी का सम्मानपूर्वक अभिवादन करते हुए।",
      en: "Smt. Saroj Kureel greeting Hon'ble Union Home Minister Shri Amit Shah with folded hands during an NDA leadership event.",
    },
    aspect: "square",
    featured: true,
  },
  {
    id: "ghatampur-meeting-sep2026",
    src: "/images/gallery/ghatampur-meeting-sep2026.webp",
    category: "ghatampur",
    title: {
      hi: "घाटमपुर विधानसभा में कार्यक्रम तैयारी एवं समीक्षा बैठक",
      en: "Review & Preparation Meeting in Ghatampur Assembly",
    },
    caption: {
      hi: "गेस्ट हाउस, घाटमपुर में माननीय मंत्री श्री आशीष पटेल जी की उपस्थिति में आयोजित कार्यकर्ता एवं समीक्षा बैठक।",
      en: "Review and preparation meeting held at Guest House, Ghatampur in the presence of UP Cabinet Minister Shri Ashish Patel and local party workers.",
    },
    date: "23 Sep 2026",
    aspect: "landscape",
    featured: true,
  },
  {
    id: "with-anupriya-patel",
    src: "/images/gallery/with-anupriya-patel.webp",
    category: "party",
    title: {
      hi: "राष्ट्रीय अध्यक्ष श्रीमती अनुप्रिया पटेल जी के साथ भेंट",
      en: "With Apna Dal (S) National President Smt. Anupriya Patel",
    },
    caption: {
      hi: "अपना दल (सोनेलाल) की राष्ट्रीय अध्यक्ष एवं केंद्रीय राज्य मंत्री श्रीमती अनुप्रिया पटेल जी को पुष्पगुच्छ भेंट कर संगठन एवं क्षेत्रीय विषयों पर चर्चा।",
      en: "Presenting a floral bouquet to Apna Dal (Sonelal) National President and Union MoS Smt. Anupriya Patel.",
    },
    aspect: "square",
    featured: true,
  },
  {
    id: "vidhan-sabha-desk",
    src: "/images/candidate/saroj-vidhan-sabha.webp",
    category: "assembly",
    title: {
      hi: "उत्तर प्रदेश विधानसभा सत्र में सहभागिता",
      en: "Participation in UP Legislative Assembly Session",
    },
    caption: {
      hi: "ई-विधान डिजिटल पटल के माध्यम से 218 घाटमपुर क्षेत्र के जनहित विषयों एवं विधानसभा कार्यवाही में सक्रिय भागीदारी।",
      en: "Representing 218 Ghatampur from the e-Vidhan desk inside the Uttar Pradesh Legislative Assembly chamber.",
    },
    aspect: "square",
    featured: true,
  },
  {
    id: "with-ashish-patel",
    src: "/images/gallery/with-ashish-patel.webp",
    category: "party",
    title: {
      hi: "कैबिनेट मंत्री श्री आशीष पटेल जी से कार्यालयी भेंट",
      en: "Meeting UP Cabinet Minister Shri Ashish Patel",
    },
    caption: {
      hi: "प्राविधिक शिक्षा एवं जनहित से जुड़े विषयों पर माननीय कैबिनेट मंत्री श्री आशीष पटेल जी से सकारात्मक संवाद।",
      en: "Meeting Hon'ble UP Cabinet Minister Shri Ashish Patel to discuss technical education and constituency priorities.",
    },
    aspect: "landscape",
    featured: true,
  },
  {
    id: "vidhan-sabha-dialogue",
    src: "/images/gallery/vidhan-sabha-dialogue.webp",
    category: "assembly",
    title: {
      hi: "उत्तर प्रदेश विधानसभा संवाद एवं संगोष्ठी कार्यक्रम",
      en: "UP Vidhan Sabha Dialogue & Seminar Program",
    },
    caption: {
      hi: "‘उत्तर प्रदेश विधानसभा के माननीय सदस्यों के साथ संवाद और संगोष्ठी’ कार्यक्रम में सहभागिता। (वरिष्ठ अतिथि का अंतिम नाम सत्यापन उपरांत अपडेट हेतु।)",
      en: "Attending the 'Dialogue & Seminar with Hon'ble Members of the UP Legislative Assembly' event. (Caption pending final office confirmation.)",
    },
    aspect: "portrait",
    needsCaptionVerification: true,
  },
  {
    id: "with-senior-nda-leader",
    src: "/images/gallery/with-senior-nda-leader.webp",
    category: "nda",
    title: {
      hi: "वरिष्ठ NDA संगठन नेतृत्व से शिष्टाचार भेंट",
      en: "Courtesy Interaction with Senior NDA Organizational Leadership",
    },
    caption: {
      hi: "संगठनात्मक समन्वय एवं क्षेत्रीय विषयों पर शिष्टाचार भेंट। (अंतिम नाम एवं पद सत्यापन उपरांत अपडेट हेतु।)",
      en: "Courtesy interaction during NDA coordination outreach. (Caption pending final office confirmation.)",
    },
    aspect: "portrait",
    needsCaptionVerification: true,
  },
];
