"use client";

import React from "react";
import { usePortal } from "@/components/providers/PortalProviders";

export default function DisclaimerPage() {
  const { locale } = usePortal();

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-bold text-navy-900">
        {locale === "hi" ? "अस्वीकरण (Disclaimer)" : "Disclaimer"}
      </h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-text-secondary sm:text-base">
        <p>
          {locale === "hi"
            ? "यह वेबसाइट 218 घाटमपुर (कानपुर नगर) से विधायक श्रीमती सरोज कुरील (अपना दल - सोनेलाल) के जनप्रतिनिधि पोर्टल ड्राफ्ट के रूप में तैयार की गई है।"
            : "This website serves as the digital constituency portfolio draft for Smt. Saroj Kureel, MLA, 218 Ghatampur (Kanpur Nagar), Apna Dal (Sonelal)."}
        </p>
        <p>
          {locale === "hi"
            ? "पार्टी का नाम, चुनाव चिह्न एवं ध्वज के रंग अपना दल (सोनेलाल) के सार्वजनिक प्रतीकों पर आधारित हैं। वेबसाइट पर प्रदर्शित कुछ संपर्क विवरण, दिनांक और वरिष्ठ अतिथियों के फोटो कैप्शन अंतिम आधिकारिक सत्यापन उपरांत अद्यतन किए जाएंगे।"
            : "Party name, election symbol, and emblem colors reflect the public identity of Apna Dal (Sonelal). Selected contact details, dates, and draft photo captions are subject to final verification by the MLA office prior to public launch."}
        </p>
        <p>
          {locale === "hi"
            ? "यह किसी सरकारी विभाग का पोर्टल नहीं है; सरकारी योजनाओं एवं आदेशों की प्रामाणिक जानकारी के लिए कृपया उत्तर प्रदेश सरकार या भारत सरकार की आधिकारिक वेबसाइट देखें।"
            : "This is not a government department portal. For official government orders or scheme eligibility, please refer to the respective Government of Uttar Pradesh or Government of India portals."}
        </p>
      </div>
    </div>
  );
}
