"use client";

import React from "react";
import { usePortal } from "@/components/providers/PortalProviders";

export default function PrivacyPage() {
  const { locale } = usePortal();

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-bold text-navy-900">
        {locale === "hi" ? "गोपनीयता नीति (Privacy Policy)" : "Privacy Policy"}
      </h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-text-secondary sm:text-base">
        <p>
          {locale === "hi"
            ? "यह गोपनीयता नीति भारत के डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम, 2023 (DPDP Act 2023) के सिद्धांतों के अनुरूप तैयार की गई है।"
            : "This policy is aligned with the principles of India's Digital Personal Data Protection (DPDP) Act, 2023."}
        </p>
        <p>
          {locale === "hi"
            ? "जनसमस्या, भेंट अनुरोध या कार्यकर्ता पंजीकरण फ़ॉर्म के माध्यम से एकत्र की गई जानकारी (नाम, मोबाइल नंबर, ब्लॉक/ग्राम एवं विवरण) का उपयोग केवल नागरिक शिकायत निस्तारण, कार्यालयी समन्वय और जनसंपर्क उद्देश्यों के लिए ही किया जाता है।"
            : "Information submitted through grievance, appointment, or volunteer forms (name, mobile number, block/village, and description) is used strictly for citizen grievance resolution, office coordination, and requested communication."}
        </p>
        <p>
          {locale === "hi"
            ? "किसी भी नागरिक का व्यक्तिगत डेटा सार्वजनिक रूप से प्रदर्शित नहीं किया जाता और न ही किसी अनधिकृत तीसरे पक्ष को बेचा या साझा किया जाता है। डेटा हटाने या संशोधन के अनुरोध हेतु कृपया कार्यालय ईमेल पर संपर्क करें।"
            : "No personal citizen data is displayed publicly or sold to third parties. To request correction or deletion of your submitted information, please contact the constituency office email."}
        </p>
      </div>
    </div>
  );
}
