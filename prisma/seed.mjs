import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();
const d = (iso) => new Date(iso);
const resetMode = process.argv.includes("--reset");

function daysFromToday(offsetDays, hour = 11, minute = 0) {
  const dt = new Date();
  dt.setDate(dt.getDate() + offsetDays);
  dt.setHours(hour, minute, 0, 0);
  return dt;
}

async function main() {
  const adminEmail = (process.env.ADMIN_EMAIL || "admin@sarojkreel.com").trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "Karyalaya@2026!";
  const adminName = process.env.ADMIN_NAME || "Karyalaya Sachivalaya";
  const hash = await bcrypt.hash(adminPassword, 10);

  await prisma.admin.upsert({
    where: { email: adminEmail },
    update: resetMode ? { password: hash, name: adminName } : {},
    create: {
      email: adminEmail,
      password: hash,
      name: adminName,
    },
  });

  if (resetMode) {
    await prisma.newsItem.deleteMany();
    await prisma.grievance.deleteMany();
    await prisma.leader.deleteMany();
    await prisma.galleryItem.deleteMany();
    await prisma.appointment.deleteMany();
    await prisma.volunteer.deleteMany();
  }

  // ---------- News (8 items: synced with portal + 5 constituency dispatches) ----------
  const newsCount = await prisma.newsItem.count();
  if (newsCount === 0) {
    await prisma.newsItem.createMany({
      data: [
        {
          slug: "apna-dal-membership-review-ghatampur",
          title: "Apna Dal (S) Membership Drive & Review Meeting in 218 Ghatampur",
          titleHi: "218 घाटमपुर में अपना दल (एस) सदस्यता अभियान एवं समीक्षा बैठक",
          category: "Party",
          imageUrl: "/images/gallery/ghatampur-meeting-sep2026.webp",
          date: d("2026-09-23T10:00:00+05:30"),
          isNew: true,
          published: true,
          body:
            "On 23 September 2026, constituency workers reviewed booth-level outreach, women self-help group linkage, and citizen grievance redressal across Ghatampur Nagar Palika, Bhitargaon, and Patara.",
          bodyHi:
            "23 सितम्बर 2026 को घाटमपुर नगर पालिका, भीतरगाँव और पतारा मंडल के पदाधिकारियों के साथ बूथ-स्तरीय संपर्क, महिला स्वयं सहायता समूह समन्वय और जनसमस्या निवारण की समीक्षा की गई।",
        },
        {
          slug: "nda-coordination-ghatampur-development",
          title: "NDA Alliance Coordination on Drinking Water and Rural Roads",
          titleHi: "पेयजल व ग्रामीण सड़क निर्माण हेतु NDA समन्वय बैठक सम्पन्न",
          category: "Development",
          imageUrl: "/images/gallery/with-amit-shah.webp",
          date: d("2026-09-12T10:00:00+05:30"),
          isNew: false,
          published: true,
          body:
            "Submitted updated priority list for rural link road resurfacing, Jal Jeevan Mission pipeline restoration, and primary school repairs across Ghatampur and Bhitargaon blocks.",
          bodyHi:
            "घाटमपुर व भीतरगाँव विकासखंड के संपर्क मार्गों के सुदृढ़ीकरण, जल जीवन मिशन पाइपलाइन मरम्मत तथा प्राथमिक विद्यालयों के कायाकल्प संबंधी प्राथमिकता सूची साझा की गई।",
        },
        {
          slug: "vidhan-sabha-constituency-priorities",
          title: "Ghatampur Irrigation, Power Feeder and Tehsil Issues Raised in Vidhan Sabha",
          titleHi: "विधानसभा में घाटमपुर सिंचाई, विद्युत फीडर व तहसील मुद्दे प्रमुखता से उठाए",
          category: "Assembly",
          imageUrl: "/images/gallery/vidhan-sabha-dialogue.webp",
          date: d("2026-08-28T10:00:00+05:30"),
          isNew: false,
          published: true,
          body:
            "Presented constituency priorities during Assembly proceedings focusing on canal tail-end water supply, rural feeder voltage stability, and faster revenue mutation disposal at Ghatampur tehsil.",
          bodyHi:
            "उत्तर प्रदेश विधानसभा सत्र में नहरों के टेल तक पानी पहुँचाने, ग्रामीण विद्युत फीडर वोल्टेज सुधार एवं घाटमपुर तहसील में दाखिल-खारिज निस्तारण में तेजी लाने का विषय रखा गया।",
        },
        {
          slug: "bhitargaon-health-camp-screening",
          title: "Free Maternal and Cataract Health Screening Camp Held at Bhitargaon CHC",
          titleHi: "भीतरगाँव सीएचसी में निःशुल्क मातृ स्वास्थ्य एवं नेत्र जांच शिविर आयोजित",
          category: "Public services",
          imageUrl: "/images/gallery/with-anupriya-patel.webp",
          date: d("2026-08-18T11:00:00+05:30"),
          isNew: false,
          published: true,
          body:
            "Over 410 residents from Bhitargaon, Baripal, and Sarwan received free diagnostic check-ups, spectacle prescriptions, and Ayushman Bharat card verification at the one-day health camp.",
          bodyHi:
            "भीतरगाँव, बारीपाल और सरवन क्षेत्र के 410 से अधिक नागरिकों का निःशुल्क स्वास्थ्य परीक्षण, चश्मा वितरण एवं आयुष्मान भारत कार्ड सत्यापन कराया गया।",
        },
        {
          slug: "rewna-primary-health-centre-upgrade",
          title: "Solar Power Backup and Maternal Ward Facilities Reviewed at Rewna PHC",
          titleHi: "रेवना प्राथमिक स्वास्थ्य केंद्र में सौर ऊर्जा बैकअप व प्रसूति कक्ष का निरीक्षण",
          category: "Development",
          imageUrl: "/images/gallery/with-cm-yogi.webp",
          date: d("2026-08-05T11:00:00+05:30"),
          isNew: false,
          published: true,
          body:
            "Inspected cold-chain vaccine storage, labour room readiness, and evening OPD medicine stock at Rewna Primary Health Centre with Kanpur Nagar health officials.",
          bodyHi:
            "कानपुर नगर स्वास्थ्य अधिकारियों के साथ रेवना पीएचसी में टीकाकरण कोल्ड-चेन, प्रसूति कक्ष सुविधा और सायंकालीन ओपीडी दवा उपलब्धता का निरीक्षण किया गया।",
        },
        {
          slug: "pension-samadhan-adalat-patara",
          title: "Joint Block Pension & Ration Verification Adalat Clears 118 Pending Files",
          titleHi: "पतारा में संयुक्त पेंशन व राशन सत्यापन अदालत में 118 प्रकरणों का निस्तारण",
          category: "Public services",
          imageUrl: "/images/gallery/with-ashish-patel.webp",
          date: d("2026-07-22T10:30:00+05:30"),
          isNew: false,
          published: true,
          body:
            "Revenue, Social Welfare, and Supply department officers resolved 118 widow pension, Divyang pension, and family-ID KYC grievances on the spot in Patara circle.",
          bodyHi:
            "पतारा क्षेत्र में राजस्व, समाज कल्याण व आपूर्ति विभाग की संयुक्त चौपाल में विधवा, दिव्यांग पेंशन एवं ई-केवाईसी से जुड़े 118 मामलों का मौके पर समाधान हुआ।",
        },
        {
          slug: "kushmanda-devi-corridor-sanitation",
          title: "Maa Kushmanda Devi Mandir Approach Road Lighting and Sanitation Drive",
          titleHi: "माँ कुष्मांडा देवी मंदिर परिसर संपर्क मार्ग प्रकाश व स्वच्छता अभियान",
          category: "Development",
          imageUrl: "/images/gallery/with-senior-nda-leader.webp",
          date: d("2026-07-10T09:30:00+05:30"),
          isNew: false,
          published: true,
          body:
            "Coordinated with Ghatampur Nagar Palika for LED high-mast street lighting, drinking water kiosks, and pilgrim pathway cleaning ahead of Navratri festivities.",
          bodyHi:
            "घाटमपुर नगर पालिका समन्वय से माँ कुष्मांडा देवी मंदिर पहुँच मार्ग पर एलईडी हाई-मास्ट लाइट, पेयजल प्याऊ एवं स्वच्छता व्यवस्था सुदृढ़ की गई।",
        },
        {
          slug: "draft-rabi-fertilizer-preparedness-note",
          title: "Draft Press Note: Block Cooperative Fertilizer Buffer & Procurement Desk",
          titleHi: "प्रारूप प्रेस विज्ञप्ति: सहकारी समितियों पर खाद भंडारण व क्रय केंद्र तैयारी",
          category: "Party",
          date: d("2026-09-26T16:00:00+05:30"),
          isNew: false,
          published: false,
          body:
            "Internal draft prepared ahead of district review meeting on DAP/urea rake allocation for Ghatampur, Patara, and Rewna cooperative societies.",
          bodyHi:
            "घाटमपुर, पतारा एवं रेवना सहकारी समितियों हेतु डीएपी व यूरिया उपलब्धता की जिला समीक्षा बैठक से पूर्व तैयार आंतरिक प्रारूप।",
        },
      ],
    });
  }

  // ---------- Grievances (10 items across all statuses & categories) ----------
  const grvCount = await prisma.grievance.count();
  if (grvCount === 0) {
    const grv = (n, name, phone, village, category, subject, details, status, adminNote, daysAgo) => ({
      ticketNo: `GRV-2026-${String(n).padStart(4, "0")}`,
      name,
      phone,
      village,
      category,
      subject,
      details,
      status,
      adminNote,
      createdAt: daysFromToday(-daysAgo, 10, 15),
    });
    await prisma.grievance.createMany({
      data: [
        grv(1, "Ramkishun Verma", "+91 94154 22180", "Bhitargaon", "Drinking water", "India Mark II hand pump non-functional near primary school", "Hand pump in Paschim Tola has been jammed for three weeks; 30+ households fetching water from neighbouring hamlet.", "new", null, 1),
        grv(2, "Sunita Devi", "+91 99352 41890", "Ghatampur Nagar", "Electricity", "25 kVA transformer burnt in Ward 9", "Pole-mounted transformer failed during evening load; drinking water motor pump also stalled.", "in_progress", "JE Power Division notified by office letter No. 412; replacement transformer indented from Rania store.", 2),
        grv(3, "Shivnarain Yadav", "+91 98387 60321", "Patara", "Roads", "Waterlogging on Patara–Baripal approach link road", "Culvert silted near railway crossing; school bus and milk vans face deep slush every morning.", "in_progress", "PWD Junior Engineer inspected spot; desilting crew scheduled this week.", 4),
        grv(4, "Munni Begum", "+91 96270 11904", "Rewna", "Pension", "Widow pension pending after bank Aadhaar seeding", "Beneficiary account shifted to Baroda UP Bank Rewna branch; three quarterly instalments pending.", "resolved", "District Social Welfare Officer verified PFMS DBT mapping; instalment released to beneficiary account.", 7),
        grv(5, "Rameshwar Prasad", "+91 94159 87412", "Sarwan", "Land records", "Khatauni mutation (varasat) pending at Ghatampur tehsil", "Father passed away 7 months ago; Lekhpal report submitted in July, final order awaited.", "new", null, 3),
        grv(6, "Savita Pal", "+91 93051 44098", "Baripal", "Health", "Doctor and anti-rabies vaccine shortage at sub-centre", "Bitten residents forced to travel 18 km to Ghatampur CHC for ARV injections.", "in_progress", "CMO Kanpur Nagar contacted; weekly immunization and ARV vials allotted to Baripal PHC.", 5),
        grv(7, "Harishchandra Kureel", "+91 99194 72015", "Mavaiya", "Electricity", "High-tension sagging wire above cattle shed", "11 kV conductor hangs below 10 feet near Harijan Basti transformer pole.", "resolved", "Madhyanchal Vidyut team installed spacer insulator and tightened span on 18 Sep.", 11),
        grv(8, "Kamlesh Kumar Nishad", "+91 89530 61124", "Ghatampur Nagar", "Drinking water", "Leakage in Jal Jeevan pipe near Maa Kushmanda Devi lane", "Potable water overflowing into side drain near Aachi Mohal crossing.", "resolved", "Jal Nigam repair squad sealed joint and restored pressure.", 14),
        grv(9, "Brijlal Rajput", "+91 94150 38821", "Patara", "Roads", "Solar street light battery stolen near Panchayat Bhavan", "Pole fixture intact, battery box broken last month leaving chowk dark at night.", "closed", "Gram Panchayat approved replacement battery under 15th Finance Commission tied grant.", 18),
        grv(10, "Phoolmati", "+91 97921 55390", "Bhitargaon", "Other", "Delay in Mukhyamantri Awas house first instalment", "Geo-tagging completed twice at block office, allotment confirmation pending.", "closed", "BDO Bhitargaon verified ID on Awas+ portal; first instalment credited.", 21),
      ],
    });
  }

  // ---------- Leadership (6 cards using real /images/... assets) ----------
  const leaderCount = await prisma.leader.count();
  if (leaderCount === 0) {
    await prisma.leader.createMany({
      data: [
        {
          name: "Shri Narendra Modi",
          nameHi: "श्री नरेंद्र मोदी",
          role: "Hon'ble Prime Minister of India (NDA)",
          roleHi: "माननीय प्रधानमंत्री, भारत सरकार (NDA)",
          bio: "Guiding the NDA national development mission, Sabka Saath Sabka Vikas, infrastructure expansion, and welfare delivery.",
          bioHi: "सबका साथ, सबका विकास, सबका विश्वास के संकल्प के साथ राष्ट्र निर्माण एवं जनकल्याण का मार्गदर्शन।",
          photoUrl: "/images/leadership/narendra-modi.webp",
          kind: "nda",
          sortOrder: 0,
        },
        {
          name: "Shri Yogi Adityanath",
          nameHi: "श्री योगी आदित्यनाथ",
          role: "Hon'ble Chief Minister, Uttar Pradesh (NDA)",
          roleHi: "माननीय मुख्यमंत्री, उत्तर प्रदेश सरकार (NDA)",
          bio: "Leading Uttar Pradesh governance focused on law and order, rural road connectivity, farmer welfare, and industrial growth.",
          bioHi: "सुशासन, ग्रामीण सड़क संपर्क, कानून-व्यवस्था और किसान कल्याण के लिए उत्तर प्रदेश का नेतृत्व।",
          photoUrl: "/images/leadership/yogi-adityanath.webp",
          kind: "nda",
          sortOrder: 1,
        },
        {
          name: "Dr. Sonelal Patel",
          nameHi: "डॉ. सोनेलाल पटेल",
          role: "Founder, Apna Dal (1995)",
          roleHi: "संस्थापक, अपना दल (1995)",
          bio: "Visionary social reformer who founded Apna Dal on 4 November 1995 to unite backwards, Dalits, farmers, and marginalized voices.",
          bioHi: "सामाजिक न्याय, समता और वंचित-किसान वर्ग के स्वाभिमान हेतु 4 नवम्बर 1995 को अपना दल की स्थापना।",
          photoUrl: "/images/leadership/sonelal-patel.webp",
          kind: "party",
          sortOrder: 2,
        },
        {
          name: "Smt. Anupriya Patel",
          nameHi: "श्रीमती अनुप्रिया पटेल",
          role: "National President, Apna Dal (S) & Union MoS",
          roleHi: "राष्ट्रीय अध्यक्ष, अपना दल (एस) एवं केंद्रीय राज्य मंत्री",
          bio: "Member of Parliament from Mirzapur and Union Minister of State championing inclusive growth, women's leadership, and social justice.",
          bioHi: "मिर्जापुर से सांसद एवं केंद्रीय राज्य मंत्री; सामाजिक न्याय व महिला सशक्तिकरण की मुखर आवाज़।",
          photoUrl: "/images/leadership/anupriya-patel.webp",
          kind: "party",
          sortOrder: 3,
        },
        {
          name: "Shri Ashish Patel",
          nameHi: "श्री आशीष पटेल",
          role: "Senior Leader & Cabinet Minister, Govt. of UP",
          roleHi: "वरिष्ठ नेता एवं कैबिनेट मंत्री, उत्तर प्रदेश सरकार",
          bio: "Member of Legislative Council and Cabinet Minister overseeing Technical Education and Consumer Protection across Uttar Pradesh.",
          bioHi: "विधान परिषद सदस्य एवं प्राविधिक शिक्षा व उपभोक्ता संरक्षण मंत्री, उत्तर प्रदेश शासन।",
          photoUrl: "/images/leadership/ashish-patel.webp",
          kind: "party",
          sortOrder: 4,
        },
        {
          name: "Smt. Saroj Kureel",
          nameHi: "श्रीमती सरोज कुरील",
          role: "MLA, 218 Ghatampur (SC) • Apna Dal (Sonelal)",
          roleHi: "विधायक, 218 घाटमपुर (अ.जा.) • अपना दल (सोनेलाल)",
          bio: "Elected representative of 218 Ghatampur in the 18th UP Legislative Assembly, committed to accessible grievance redressal and rural development.",
          bioHi: "18वीं उत्तर प्रदेश विधानसभा में 218 घाटमपुर की निर्वाचित विधायक; सुलभ जनसुनवाई व क्षेत्र विकास हेतु समर्पित।",
          photoUrl: "/images/candidate/saroj-badge.webp",
          kind: "party",
          sortOrder: 5,
        },
      ],
    });
  }

  // ---------- Gallery (8 real curated images from /public/images/) ----------
  const galleryCount = await prisma.galleryItem.count();
  if (galleryCount === 0) {
    await prisma.galleryItem.createMany({
      data: [
        {
          title: "Apna Dal (S) Review & Constituency Meeting, Ghatampur",
          titleHi: "घाटमपुर में अपना दल (एस) समीक्षा एवं कार्यकर्ता बैठक",
          category: "Meetings",
          url: "/images/gallery/ghatampur-meeting-sep2026.webp",
          date: d("2026-09-23T12:00:00+05:30"),
          published: true,
        },
        {
          title: "Inside Uttar Pradesh Legislative Assembly, Lucknow",
          titleHi: "उत्तर प्रदेश विधानसभा कक्ष में जनसमस्याओं पर चर्चा",
          category: "Programmes",
          url: "/images/candidate/saroj-vidhan-sabha.webp",
          date: d("2026-09-05T11:30:00+05:30"),
          published: true,
        },
        {
          title: "With Union Home Minister Shri Amit Shah & NDA Leadership",
          titleHi: "केंद्रीय गृह मंत्री श्री अमित शाह एवं NDA नेतृत्व के साथ भेंट",
          category: "Meetings",
          url: "/images/gallery/with-amit-shah.webp",
          date: d("2026-08-29T16:00:00+05:30"),
          published: true,
        },
        {
          title: "With Hon'ble Chief Minister Shri Yogi Adityanath",
          titleHi: "माननीय मुख्यमंत्री श्री योगी आदित्यनाथ के साथ क्षेत्र विकास पर चर्चा",
          category: "Meetings",
          url: "/images/gallery/with-cm-yogi.webp",
          date: d("2026-08-20T13:00:00+05:30"),
          published: true,
        },
        {
          title: "With National President & Union MoS Smt. Anupriya Patel",
          titleHi: "राष्ट्रीय अध्यक्ष एवं केंद्रीय मंत्री श्रीमती अनुप्रिया पटेल के साथ",
          category: "Programmes",
          url: "/images/gallery/with-anupriya-patel.webp",
          date: d("2026-08-12T15:00:00+05:30"),
          published: true,
        },
        {
          title: "With UP Cabinet Minister Shri Ashish Patel",
          titleHi: "उ.प्र. कैबिनेट मंत्री श्री आशीष पटेल के साथ संगठनात्मक संवाद",
          category: "Meetings",
          url: "/images/gallery/with-ashish-patel.webp",
          date: d("2026-08-03T14:00:00+05:30"),
          published: true,
        },
        {
          title: "Legislative Dialogue at Vidhan Bhavan Corridor",
          titleHi: "विधान भवन परिसर में क्षेत्रीय विकास योजनाओं पर संवाद",
          category: "Programmes",
          url: "/images/gallery/vidhan-sabha-dialogue.webp",
          date: d("2026-07-24T12:00:00+05:30"),
          published: true,
        },
        {
          title: "Constituency Jan Samvad & Cultural Outreach in Ghatampur",
          titleHi: "घाटमपुर में जनसंवाद एवं सांस्कृतिक कार्यक्रम सहभागिता",
          category: "Cultural",
          url: "/images/gallery/with-senior-nda-leader.webp",
          date: d("2026-07-11T17:00:00+05:30"),
          published: true,
        },
      ],
    });
  }

  // ---------- Appointments (7 items — 2 approved for today so Dashboard card shows live data) ----------
  const apptCount = await prisma.appointment.count();
  if (apptCount === 0) {
    await prisma.appointment.createMany({
      data: [
        {
          ticketNo: "APT-2026-0001",
          name: "Deendayal Prajapati",
          phone: "+91 94152 66308",
          village: "Ghatampur Nagar",
          purpose: "Discussion on Nagar Palika drainage work in Ward 6",
          preferred: daysFromToday(0, 11, 0),
          status: "approved",
          adminNote: "Allotted 15 minutes between 11:00 am and 12:30 pm.",
          createdAt: daysFromToday(-3),
        },
        {
          ticketNo: "APT-2026-0002",
          name: "Kamla Devi",
          phone: "+91 96274 88153",
          village: "Bhitargaon",
          purpose: "Widow pension document verification",
          preferred: daysFromToday(0, 12, 30),
          status: "approved",
          adminNote: "Bring Aadhaar, bank passbook and denial slip.",
          createdAt: daysFromToday(-4),
        },
        {
          ticketNo: "APT-2026-0003",
          name: "Islam Ahmad",
          phone: "+91 89532 70041",
          village: "Patara",
          purpose: "Scholarship delay for intermediate students",
          preferred: daysFromToday(1, 12, 0),
          status: "pending",
          adminNote: null,
          createdAt: daysFromToday(-2),
        },
        {
          ticketNo: "APT-2026-0004",
          name: "Baburam",
          phone: "+91 90443 12906",
          village: "Baripal",
          purpose: "Land record demarcation application, Patara circle",
          preferred: daysFromToday(2, 15, 0),
          status: "pending",
          adminNote: null,
          createdAt: daysFromToday(-5),
        },
        {
          ticketNo: "APT-2026-0005",
          name: "Nirmala Yadav",
          phone: "+91 93058 74312",
          village: "Sarwan",
          purpose: "Invite to school function and request for furniture grant",
          preferred: daysFromToday(3, 11, 30),
          status: "approved",
          adminNote: "Furniture request forwarded to BSA office.",
          createdAt: daysFromToday(-6),
        },
        {
          ticketNo: "APT-2026-0006",
          name: "Ramesh Chandra",
          phone: "+91 98389 22017",
          village: "Rewna",
          purpose: "Compensation case for unseasonal crop damage",
          preferred: daysFromToday(-3, 16, 0),
          status: "done",
          adminNote: "Met at office; case forwarded to SDM Ghatampur for girdawari check.",
          createdAt: daysFromToday(-9),
        },
        {
          ticketNo: "APT-2026-0007",
          name: "Vijay Lakshmi",
          phone: "+91 99351 50228",
          village: "Ghatampur Nagar",
          purpose: "Request for LED street light installation in Ward 2",
          preferred: daysFromToday(-1, 11, 0),
          status: "declined",
          adminNote: "Advised to submit in Grievance Register so Nagar Palika indent tracks it.",
          createdAt: daysFromToday(-7),
        },
      ],
    });
  }

  // ---------- Volunteers (8 residents across blocks) ----------
  const volCount = await prisma.volunteer.count();
  if (volCount === 0) {
    await prisma.volunteer.createMany({
      data: [
        { ticketNo: "VOL-2026-0001", name: "Ajay Kumar Tiwari", phone: "+91 94150 33726", village: "Ghatampur Nagar", booth: "Ward 3, Ghatampur", skill: "Social media & photography", status: "active" },
        { ticketNo: "VOL-2026-0002", name: "Priyanka Singh", phone: "+91 99356 11084", village: "Bhitargaon", booth: "Bhitargaon North", skill: "Booth coordination", status: "active" },
        { ticketNo: "VOL-2026-0003", name: "Devendra Patel", phone: "+91 89531 40227", village: "Patara", booth: "Patara East", skill: "Grievance follow-up", status: "contacted" },
        { ticketNo: "VOL-2026-0004", name: "Rani Verma", phone: "+91 90440 58163", village: "Rewna", booth: "Rewna South", skill: "Mahila Chaupal programmes", status: "new" },
        { ticketNo: "VOL-2026-0005", name: "Sarvesh Shakya", phone: "+91 93054 21970", village: "Sarwan", booth: "Sarwan Central", skill: "Data entry & CSC help", status: "new" },
        { ticketNo: "VOL-2026-0006", name: "Mohd. Faisal", phone: "+91 96271 80345", village: "Ghatampur Nagar", booth: "Ward 8, Ghatampur", skill: "Hindi-Urdu outreach", status: "contacted" },
        { ticketNo: "VOL-2026-0007", name: "Shyamlal", phone: "+91 86013 77452", village: "Baripal", booth: "Baripal West", skill: "Farmers' outreach", status: "new" },
        { ticketNo: "VOL-2026-0008", name: "Anita Gautam", phone: "+91 99190 66029", village: "Mavaiya", booth: "Mavaiya booth", skill: "Self-help group liaison", status: "active" },
      ],
    });
  }

  // ---------- Site Settings (15 keys personalized to Smt. Saroj Kureel) ----------
  const settings = [
    { key: "mlaName", value: "Smt. Saroj Kureel" },
    { key: "constituency", value: "218 Ghatampur (SC)" },
    { key: "party", value: "Apna Dal (Sonelal)" },
    { key: "phone", value: "+91 97938 85730" },
    { key: "email", value: "Office@sarojkreel.com" },
    { key: "officeAddress", value: "63D, Aachi Mohal, Ghatampur, District Kanpur Nagar, Uttar Pradesh 209401" },
    { key: "officeHours", value: "Monday to Saturday, 9:30 am to 5:30 pm" },
    { key: "facebook", value: "https://www.facebook.com/ApnaDal.Official/" },
    { key: "x", value: "https://x.com/ApnaDalOfficial" },
    { key: "instagram", value: "https://www.instagram.com/apnadalsonelalofficial" },
    { key: "youtube", value: "https://www.youtube.com/@ApnaDalSonelal" },
    { key: "whatsapp", value: "https://wa.me/919793885730" },
    { key: "announcement", value: "Grievance day at the Ghatampur office: every Wednesday, 10 am to 1 pm. No slip required." },
    { key: "showAnnouncement", value: "false" },
    { key: "defaultLanguage", value: "hi" },
  ];

  for (const s of settings) {
    await prisma.siteSetting.upsert({
      where: { key: s.key },
      update: resetMode ? { value: s.value } : {},
      create: s,
    });
  }

  const counts = {
    admin: adminEmail,
    news: await prisma.newsItem.count(),
    grievances: await prisma.grievance.count(),
    leaders: await prisma.leader.count(),
    gallery: await prisma.galleryItem.count(),
    appointments: await prisma.appointment.count(),
    volunteers: await prisma.volunteer.count(),
    settings: await prisma.siteSetting.count(),
  };
  console.log("Seed complete:", counts);
}

main()
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
