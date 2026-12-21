export type Locale = "en" | "hi";

export interface LocalizedText {
  en: string;
  hi: string;
}

export interface ServiceItem {
  slug: string;
  imageKey: string;
  featured: boolean;
  category: "therapy" | "detox" | "ritual" | "package";
  name: LocalizedText;
  sanskritSubtitle: string;
  shortDescription: LocalizedText;
  description: LocalizedText;
  duration: LocalizedText;
  priceInr: number;
  priceDisplay: LocalizedText;
  benefits: { en: string[]; hi: string[] };
  whatToExpect: { en: string[]; hi: string[] };
  suitableFor: LocalizedText;
}

export interface PackageItem {
  id: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  duration: LocalizedText;
  priceDisplay: LocalizedText;
  originalPriceDisplay?: LocalizedText;
  featured?: boolean;
  includes: { en: string[]; hi: string[] };
  whatsappMessage: string;
}

export interface TherapistItem {
  id: string;
  name: string;
  role: LocalizedText;
  credentials: string;
  experienceYears: number;
  lineage: LocalizedText;
  specialties: { en: string[]; hi: string[] };
  imageKey: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  area: LocalizedText;
  rating: number;
  service: LocalizedText;
  quote: LocalizedText;
  dateLabel: string;
}

export interface GalleryItem {
  id: string;
  imageKey: string;
  aspect: "landscape" | "portrait";
  category: LocalizedText;
  alt: LocalizedText;
  caption: LocalizedText;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export const siteConfig = {
  brand: {
    name: "Ayurveda",
    nameHi: "आयुर्वेद",
    tagline: {
      en: "Healing rooted in tradition",
      hi: "परंपरा में निहित समग्र उपचार",
    },
    subBrand: {
      en: "Authentic Kerala Ayurveda & Panchakarma Sanctuary",
      hi: "प्रामाणिक केरल आयुर्वेद एवं पंचकर्म केंद्र",
    },
    foundedYear: 2016,
  },
  contact: {
    address: {
      en: "Plot 12, Zone-II, M.P. Nagar, Bhopal, Madhya Pradesh 462011",
      hi: "प्लॉट 12, ज़ोन-II, एम.पी. नगर, भोपाल, मध्य प्रदेश 462011",
    },
    streetAddress: "Plot 12, Zone-II, M.P. Nagar",
    locality: "Bhopal",
    region: "Madhya Pradesh",
    postalCode: "462011",
    country: "IN",
    geo: {
      latitude: 23.2313,
      longitude: 77.4326,
    },
    phoneDisplay: "+91 98765 43210",
    phoneHref: "tel:+919876543210",
    whatsappNumber: "919876543210",
    email: "hello@ayurveda-demo.in",
    hours: {
      en: "Mon–Sun: 10:00 AM – 9:00 PM",
      hi: "सोम–रवि: सुबह 10:00 – रात 9:00 बजे",
    },
    hoursShort: "10:00 AM – 9:00 PM",
    googleMapsEmbedUrl: "https://maps.google.com/maps?q=23.2313,77.4326&z=16&output=embed",
    googleMapsDirectionsUrl:
      "https://maps.google.com/?q=Plot+12,+Zone-II,+M.P.+Nagar,+Bhopal,+Madhya+Pradesh+462011",
  },
  social: {
    instagram: "https://instagram.com/ayurvedabhopal.demo",
    facebook: "https://facebook.com/ayurvedabhopal.demo",
    youtube: "https://youtube.com/@ayurvedabhopal.demo",
    googleBusiness: "https://maps.google.com/?q=Ayurveda+MP+Nagar+Bhopal",
  },
  trustMetrics: [
    {
      value: "4.9 ★",
      label: { en: "Google Rating (420+ Reviews)", hi: "गूगल रेटिंग (420+ समीक्षाएं)" },
    },
    {
      value: "9+ Yrs",
      label: { en: "Serving Bhopal Since 2016", hi: "2016 से भोपाल में सेवारत" },
    },
    {
      value: "18,000+",
      label: { en: "Traditional Therapies Completed", hi: "संपन्न पारंपरिक चिकित्साएं" },
    },
  ],
  disclaimer: {
    en: "Ayurveda wellness therapies are traditional holistic practices intended to support relaxation, balance, and general wellbeing. They are not a substitute for professional medical diagnosis or treatment.",
    hi: "आयुर्वेदिक वेलनेस थेरेपी पारंपरिक समग्र पद्धतियां हैं, जिनका उद्देश्य विश्राम, संतुलन और सामान्य स्वास्थ्य को सहयोग देना है। यह पेशेवर चिकित्सा सलाह या उपचार का विकल्प नहीं है।",
  },
  whyChooseUs: [
    {
      id: "certified",
      title: { en: "Certified Vaidya & Therapists", hi: "प्रमाणित वैद्य एवं चिकित्सक" },
      description: {
        en: "Every session begins with a brief Prakriti check overseen by trained Ayurvedic practitioners, ensuring oils and pressure suit your constitution.",
        hi: "प्रत्येक सत्र से पहले प्रशिक्षित आयुर्वेद विशेषज्ञ द्वारा प्रकृति की जांच की जाती है, ताकि तेल और दबाव आपके शरीर के अनुकूल रहें।",
      },
    },
    {
      id: "kerala",
      title: { en: "Kerala-Trained Lineage", hi: "केरल-प्रशिक्षित परंपरा" },
      description: {
        en: "Our therapists are trained in classical Kottakkal and Thrissur techniques—rhythmic synchronized strokes, warm marma focus, and unhurried care.",
        hi: "हमारे चिकित्सक कोट्टक्कल और त्रिशूर की शास्त्रीय पद्धतियों में प्रशिक्षित हैं—लयबद्ध स्पर्श और धैर्यपूर्ण देखभाल।",
      },
    },
    {
      id: "oils",
      title: { en: "Small-Batch Herbal Tailam", hi: "शुद्ध जड़ी-बूटी युक्त तैलम" },
      description: {
        en: "We use classical cold-pressed sesame and coconut oils infused with Bala, Ashwagandha, Brahmi, and Dashamoola—free from synthetic fragrance or mineral oil.",
        hi: "हम बला, अश्वगंधा, ब्राह्मी और दशमूल से सिद्ध शुद्ध तिल व नारियल तेल का उपयोग करते हैं—कृत्रिम सुगंध से पूर्णतः मुक्त।",
      },
    },
    {
      id: "hygiene",
      title: { en: "Sanctuary-Grade Hygiene", hi: "उच्च स्तरीय स्वच्छता" },
      description: {
        en: "Freshly laundered organic cotton linens, sanitized teakwood dronis, single-use herbal poultices, and private shower suites in every room.",
        hi: "प्रत्येक कक्ष में स्वच्छ सूती वस्त्र, सैनिटाइज़्ड टीकवुड द्रोणी, एकल-उपयोग हर्बल पोटली और निजी स्नानघर की व्यवस्था है।",
      },
    },
  ],
  processSteps: [
    {
      step: "01",
      title: { en: "Warm Welcome & Prakriti Check", hi: "सौम्य स्वागत और प्रकृति परीक्षण" },
      description: {
        en: "Arrive 10 minutes early for warm tulsi-ginger water and a brief 5-minute consultation to note stress areas, sleep, and Dosha balance.",
        hi: "सत्र से 10 मिनट पहले पधारें; तुलसी-अदरक जल के साथ 5 मिनट की संक्षिप्त चर्चा में आपकी शारीरिक प्रकृति समझी जाती है।",
      },
    },
    {
      step: "02",
      title: { en: "Warm Medicated Oil Selection", hi: "गुनगुने औषधीय तेल का चयन" },
      description: {
        en: "Your therapist warms the chosen Tailam in a brass vessel to body-soothing temperature tailored for Vata, Pitta, or Kapha.",
        hi: "वात, पित्त या कफ के अनुसार उपयुक्त तैलम को पीतल के पात्र में सुखद तापमान तक गुनगुना किया जाता है।",
      },
    },
    {
      step: "03",
      title: { en: "Unhurried Classical Therapy", hi: "शास्त्रीय लयबद्ध चिकित्सा" },
      description: {
        en: "Rhythmic strokes along energy channels on a carved teakwood droni, followed by gentle herbal steam (Swedana) to aid absorption.",
        hi: "टीकवुड द्रोणी पर लयबद्ध मालिश और उसके बाद हल्का हर्बल वाष्प (स्वेदन), जिससे औषधीय गुण गहराई तक समाहित हों।",
      },
    },
    {
      step: "04",
      title: { en: "Herbal Kashayam & Rest", hi: "हर्बल काढ़ा और विश्राम" },
      description: {
        en: "Conclude in our quiet courtyard lounge with warm spiced herbal tea and simple aftercare guidance for hydration and rest.",
        hi: "चिकित्सा के उपरांत शांत लाउंज में गुनगुने हर्बल काढ़े और सहज दिनचर्या के सुझावों के साथ विश्राम करें।",
      },
    },
  ],
  services: [
    {
      slug: "abhyanga",
      imageKey: "service-abhyanga",
      featured: true,
      category: "therapy",
      name: {
        en: "Abhyanga Full-Body Oil Massage",
        hi: "अभ्यंग पूर्ण-शरीर तैल मालिश",
      },
      sanskritSubtitle: "Snehana · Warm Herbal Oil Ritual",
      shortDescription: {
        en: "Warm herb-infused sesame oil poured in rhythmic strokes to ease muscular fatigue, calm Vata, and support restful sleep.",
        hi: "गुनगुने औषधीय तिल के तेल से लयबद्ध मालिश जो थकान कम करने, वात संतुलित करने और गहरी नींद में सहायक है।",
      },
      description: {
        en: "Abhyanga is Ayurveda's foundational restorative ritual. Using generous amounts of warm, dosha-specific Tailam, our therapists work in long, flowing strokes from crown to toe, nourishing skin tissues and encouraging deep physical and mental stillness.",
        hi: "अभ्यंग आयुर्वेद की आधारभूत पुनर्जीवन पद्धति है। शरीर की प्रकृति के अनुसार गुनगुने औषधीय तेल से सिर से पैर तक प्रवाहमय मालिश की जाती है, जो मांसपेशियों के तनाव को शांत करती है।",
      },
      duration: { en: "60 / 90 mins", hi: "60 / 90 मिनट" },
      priceInr: 2200,
      priceDisplay: { en: "₹2,200 onwards", hi: "₹2,200 से शुरू" },
      benefits: {
        en: [
          "Supports healthy circulation and joint mobility",
          "Traditionally used to ease stiffness and daily fatigue",
          "Calms the nervous system and supports deeper sleep",
          "Deeply nourishes dry or travel-weary skin",
        ],
        hi: [
          "रक्त संचार और जोड़ों की सहज गतिशीलता में सहायक",
          "शारीरिक जकड़न और दैनिक थकान को कम करने में पारंपरिक रूप से उपयोगी",
          "तंत्रिका तंत्र को शांत कर गहरी नींद में मददगार",
          "त्वचा को प्राकृतिक नमी और पोषण प्रदान करता है",
        ],
      },
      whatToExpect: {
        en: [
          "Brief Dosha check and oil selection (Dhanwantharam or Ksheerabala)",
          "50 or 80 minutes of full-body warm oil rhythmic massage",
          "10-minute gentle herbal steam (Bashpa Swedana)",
          "Warm shower with herbal bath powder (Snana Churna)",
        ],
        hi: [
          "संक्षिप्त दोष परीक्षण और तैल चयन (धन्वंतरम या क्षीरबला)",
          "50 या 80 मिनट की पूर्ण-शरीर गुनगुनी तैल मालिश",
          "10 मिनट का सौम्य हर्बल वाष्प स्नान (स्वेदन)",
          "हर्बल स्नान चूर्ण के साथ गुनगुना स्नान",
        ],
      },
      suitableFor: {
        en: "Ideal for working professionals, frequent travellers, and anyone experiencing muscular tension or restless sleep.",
        hi: "कामकाजी पेशेवरों, यात्रियों और शारीरिक थकान या अनियमित नींद से जूझ रहे लोगों के लिए उपयुक्त।",
      },
    },
    {
      slug: "shirodhara",
      imageKey: "service-shirodhara",
      featured: true,
      category: "therapy",
      name: {
        en: "Shirodhara Mind-Calming Ritual",
        hi: "शिरोधारा मानसिक शांति चिकित्सा",
      },
      sanskritSubtitle: "Shiro · Continuous Warm Oil Stream",
      shortDescription: {
        en: "A steady, meditative stream of warm Brahmi-infused oil over the forehead to quiet mental chatter and invite deep stillness.",
        hi: "माथे पर गुनगुने ब्राह्मी तेल की निरंतर धारा, जो मानसिक तनाव कम कर गहरी शांति प्रदान करती है।",
      },
      description: {
        en: "Recline on a carved teakwood droni as warm Brahmi and Chandanadi oil flows in a slow, pendulum rhythm across the third-eye center. Paired with a soothing scalp and shoulder release, Shirodhara is one of Kerala's most cherished rituals for mental fatigue.",
        hi: "टीकवुड द्रोणी पर लेटकर आज्ञा चक्र पर गुनगुने ब्राह्मी व चंदनादि तेल की धीमी धारा का अनुभव करें। सिर और कंधों की सौम्य मालिश के साथ यह मानसिक थकान दूर करने में सहायक है।",
      },
      duration: { en: "45 / 60 mins", hi: "45 / 60 मिनट" },
      priceInr: 2800,
      priceDisplay: { en: "₹2,800 onwards", hi: "₹2,800 से शुरू" },
      benefits: {
        en: [
          "Traditionally used to calm mental restlessness and overwork",
          "Supports restorative sleep quality and emotional balance",
          "Nourishes scalp roots and eases temple & neck tension",
        ],
        hi: [
          "मानसिक अशांति और अत्यधिक कार्य-तनाव को शांत करने में उपयोगी",
          "गहरी नींद और भावनात्मक संतुलन में सहायक",
          "सिर की त्वचा को पोषण और गर्दन के तनाव से राहत",
        ],
      },
      whatToExpect: {
        en: [
          "15-minute calming neck, shoulder, and scalp preparation",
          "30–40 minutes of continuous rhythmic Shirodhara stream",
          "Quiet rest period with warm herbal compress over the eyes",
        ],
        hi: [
          "15 मिनट की गर्दन, कंधे और सिर की तैयारी मालिश",
          "30–40 मिनट की निरंतर लयबद्ध शिरोधारा",
          "आंखों पर गुनगुनी हर्बल पट्टी के साथ शांत विश्राम",
        ],
      },
      suitableFor: {
        en: "Ideal for high-screen-time professionals, students, and guests seeking deep mental quiet.",
        hi: "अधिक स्क्रीन समय वाले पेशेवरों, विद्यार्थियों और गहरी मानसिक शांति चाहने वालों के लिए आदर्श।",
      },
    },
    {
      slug: "panchakarma",
      imageKey: "service-panchakarma",
      featured: true,
      category: "detox",
      name: {
        en: "Panchakarma Detox Program",
        hi: "पंचकर्म शुद्धिकरण कार्यक्रम",
      },
      sanskritSubtitle: "Shodhana · Guided 7 to 14-Day Renewal",
      shortDescription: {
        en: "Structured multi-day Ayurvedic cleansing and rejuvenation tailored under our lead Vaidya's supervision.",
        hi: "हमारे मुख्य वैद्य की देखरेख में 7 से 14 दिनों का व्यवस्थित आयुर्वेदिक शुद्धिकरण एवं पुनर्जीवन कार्यक्रम।",
      },
      description: {
        en: "Our Panchakarma pathways follow classical Purvakarma (preparation with Abhyanga and Swedana) and tailored cleansing protocols designed around your seasonal rhythm, digestion, and energy levels—never rushed or one-size-fits-all.",
        hi: "हमारा पंचकर्म कार्यक्रम शास्त्रीय पूर्वकर्म (अभ्यंग व स्वेदन) और आपकी ऋतु, पाचन व ऊर्जा के अनुसार व्यक्तिगत शुद्धिकरण चरणों का पालन करता है।",
      },
      duration: { en: "7 / 14 Days", hi: "7 / 14 दिन" },
      priceInr: 18500,
      priceDisplay: { en: "₹18,500 onwards", hi: "₹18,500 से शुरू" },
      benefits: {
        en: [
          "Supports natural digestive fire (Agni) and metabolic lightness",
          "Traditionally used for seasonal reset and vitality",
          "Includes daily Vaidya check-ins and diet guidance",
        ],
        hi: [
          "प्राकृतिक पाचन अग्नि और शरीर की स्फूर्ति को सहयोग",
          "ऋतु परिवर्तन के समय शरीर के संतुलन के लिए पारंपरिक रूप से उपयोगी",
          "दैनिक वैद्य परामर्श और आहार मार्गदर्शन शामिल",
        ],
      },
      whatToExpect: {
        en: [
          "In-depth 30-minute Prakriti & Vikriti consultation",
          "Daily 90-minute customized therapies (Abhyanga, Swedana, Basti/Nasya as advised)",
          "Personalized herbal decoctions and Sattvic home-care plan",
        ],
        hi: [
          "30 मिनट का विस्तृत प्रकृति व विकृति परामर्श",
          "प्रतिदिन 90 मिनट की व्यक्तिगत चिकित्साएं",
          "औषधीय काढ़े और सात्विक दिनचर्या योजना",
        ],
      },
      suitableFor: {
        en: "Guests ready for a committed 7 or 14-day holistic wellness reset in Bhopal.",
        hi: "भोपाल में 7 या 14 दिनों के गहन स्वास्थ्य पुनर्संतुलन के लिए तैयार अतिथियों हेतु।",
      },
    },
    {
      slug: "kerala-ayurvedic-massage",
      imageKey: "service-kerala",
      featured: true,
      category: "therapy",
      name: {
        en: "Kerala Ayurvedic Massage (Chavitti)",
        hi: "केरल आयुर्वेदिक मालिश",
      },
      sanskritSubtitle: "Kottakkal Tradition · Deep Marma Release",
      shortDescription: {
        en: "Authentic Kerala-style deep tissue and Marma-point therapy using warm medicated oils on a traditional wooden droni.",
        hi: "पारंपरिक लकड़ी की द्रोणी पर गुनगुने औषधीय तेलों के साथ केरल शैली की गहन मर्म चिकित्सा।",
      },
      description: {
        en: "Rooted in Kerala's martial and healing heritage, this invigorating therapy combines firm, synchronized strokes with targeted Marma point stimulation to release deeply held tightness in the back, hips, and shoulders.",
        hi: "केरल की प्राचीन चिकित्सा परंपरा पर आधारित यह उपचार पीठ, कमर और कंधों की गहरी जकड़न को खोलने के लिए सधे हुए स्पर्श और मर्म बिंदुओं का उपयोग करता है।",
      },
      duration: { en: "75 mins", hi: "75 मिनट" },
      priceInr: 2600,
      priceDisplay: { en: "₹2,600", hi: "₹2,600" },
      benefits: {
        en: [
          "Releases deep muscular knots from posture and desk work",
          "Supports healthy range of motion across back and shoulders",
          "Reinvigorates energy flow along classical Marma points",
        ],
        hi: [
          "लंबे समय तक बैठकर काम करने से आई मांसपेशियों की जकड़न से राहत",
          "पीठ और कंधों के लचीलेपन में सहायक",
          "शास्त्रीय मर्म बिंदुओं के माध्यम से ऊर्जा प्रवाह को संतुलित करता है",
        ],
      },
      whatToExpect: {
        en: [
          "Warm Kottamchukkadi or Dhanwantharam Tailam application",
          "Deep rhythmic strokes focusing on back, neck, and calves",
          "Herbal steam bath and soothing post-therapy rest",
        ],
        hi: [
          "गुनगुने कोट्टमचुक्कादि या धन्वंतरम तैलम का प्रयोग",
          "पीठ, गर्दन और पैरों पर केंद्रित गहरी लयबद्ध मालिश",
          "हर्बल वाष्प स्नान और विश्राम",
        ],
      },
      suitableFor: {
        en: "Those who prefer firmer pressure and targeted relief for back and shoulder stiffness.",
        hi: "जो लोग गहरी मालिश और पीठ व कंधों की जकड़न से राहत चाहते हैं।",
      },
    },
    {
      slug: "udvartana",
      imageKey: "service-udvartana",
      featured: false,
      category: "ritual",
      name: {
        en: "Udvartana Herbal Scrub Ritual",
        hi: "उद्वर्तन हर्बल उबटन चिकित्सा",
      },
      sanskritSubtitle: "Churna · Invigorating Dry Herbal Exfoliation",
      shortDescription: {
        en: "Upward-stroke exfoliation using warm Triphala, Kolakulathadi, and sandalwood herbal powders to refresh sluggish Kapha.",
        hi: "त्रिफला, चंदन और औषधीय चूर्ण से ऊर्ध्वमुखी उबटन, जो कफ संतुलन और त्वचा की चमक में सहायक है।",
      },
      description: {
        en: "Unlike oil-heavy therapies, Udvartana uses warm, dry or lightly oiled herbal churna massaged in brisk upward strokes. It gently exfoliates, stimulates lymphatic warmth, and leaves skin remarkably soft and luminous.",
        hi: "तैल मालिश के विपरीत, उद्वर्तन में गुनगुने हर्बल चूर्ण से ऊपर की दिशा में मालिश की जाती है, जिससे त्वचा निखरती है और शरीर में हल्कापन महसूस होता है।",
      },
      duration: { en: "60 mins", hi: "60 मिनट" },
      priceInr: 2400,
      priceDisplay: { en: "₹2,400", hi: "₹2,400" },
      benefits: {
        en: [
          "Supports natural lymphatic circulation and lightness",
          "Gently exfoliates and refines skin texture",
          "Traditionally used to balance excess Kapha sluggishness",
        ],
        hi: [
          "शरीर में हल्कापन और स्फूर्ति लाने में सहायक",
          "त्वचा को सौम्यता से निखारता और कोमल बनाता है",
          "कफ असंतुलन और आलस्य को दूर करने में पारंपरिक रूप से उपयोगी",
        ],
      },
      whatToExpect: {
        en: [
          "Warm herbal powder paste prepared fresh before your session",
          "45-minute brisk upward herbal scrub massage",
          "Mild herbal steam and warm rinse",
        ],
        hi: [
          "सत्र से ठीक पहले ताज़ा तैयार किया गया हर्बल उबटन",
          "45 मिनट की ऊर्ध्वमुखी हर्बल स्क्रब मालिश",
          "हल्का वाष्प और गुनगुना स्नान",
        ],
      },
      suitableFor: {
        en: "Ideal for guests seeking skin renewal, lightness, and an energizing non-oily treatment.",
        hi: "त्वचा की चमक, हल्केपन और ऊर्जावान हर्बल उपचार की चाह रखने वालों के लिए।",
      },
    },
    {
      slug: "foot-reflexology",
      imageKey: "service-reflexology",
      featured: false,
      category: "ritual",
      name: {
        en: "Pada Abhyanga & Kansa Foot Reflexology",
        hi: "पादाभ्यंग एवं कांस्य फुट रिफ्लेक्सोलॉजी",
      },
      sanskritSubtitle: "Padabhyanga · Bronze Kansa Vatki Therapy",
      shortDescription: {
        en: "Restorative lower-leg and foot therapy using a traditional three-metal Kansa bowl and warm ghee or sesame oil.",
        hi: "पारंपरिक कांस्य कटोरी और गुनगुने घी/तिल तेल से पैरों और पिंडलियों की विश्रामदायक चिकित्सा।",
      },
      description: {
        en: "In Ayurveda, the soles of the feet hold vital nerve endings connected to the entire body. Our therapists combine thumb-pressure reflexology with warm Kansa vatki gliding to melt away fatigue from standing, walking, or travel.",
        hi: "आयुर्वेद में पैरों के तलवों को पूरे शरीर की नाड़ियों से जुड़ा माना जाता है। कांस्य कटोरी और मर्म दबाव से पैरों की थकान तुरंत शांत होती है।",
      },
      duration: { en: "45 mins", hi: "45 मिनट" },
      priceInr: 1400,
      priceDisplay: { en: "₹1,400", hi: "₹1,400" },
      benefits: {
        en: [
          "Soothes tired feet, calves, and lower-leg heaviness",
          "Supports calm sleep when taken in the evening",
          "Balances excess heat through traditional Kansa metal",
        ],
        hi: [
          "थके हुए पैरों और पिंडलियों के भारीपन को शांत करता है",
          "शाम के समय लेने पर सुखद नींद में सहायक",
          "पारंपरिक कांस्य धातु से शरीर की अतिरिक्त ऊष्मा संतुलित होती है",
        ],
      },
      whatToExpect: {
        en: [
          "Warm rose-petal and vetiver foot soak",
          "30-minute calf, ankle, and sole Marma & Kansa therapy",
          "Warm herbal towel wrap",
        ],
        hi: [
          "गुलाब और खस युक्त गुनगुने जल में पाद-प्रक्षालन",
          "30 मिनट की कांस्य कटोरी व मर्म पाद चिकित्सा",
          "गुनगुने हर्बल तौलिये से विश्राम",
        ],
      },
      suitableFor: {
        en: "A wonderful standalone express ritual or add-on after a busy day in Bhopal.",
        hi: "व्यस्त दिन के बाद त्वरित विश्राम या किसी अन्य थेरेपी के साथ जोड़ने के लिए उत्तम।",
      },
    },
    {
      slug: "couple-retreat",
      imageKey: "service-couple",
      featured: false,
      category: "package",
      name: {
        en: "Couple Sanctuary Retreat",
        hi: "कपल सैंक्चुअरी रिट्रीट",
      },
      sanskritSubtitle: "Yugala · Private Twin-Suite Experience",
      shortDescription: {
        en: "A tranquil 120-minute private suite ritual for two—synchronized Abhyanga, Kansa foot therapy, herbal steam, and saffron milk.",
        hi: "दो लोगों के लिए 120 मिनट का निजी सुइट अनुभव—अभ्यंग, पादाभ्यंग, हर्बल स्वेदन और केसर पेय।",
      },
      description: {
        en: "Designed for anniversaries, quiet weekends, or unhurried reconnection. Enjoy side-by-side traditional therapies in our candlelit teakwood couple suite, followed by private lounge time with warm kesar-badam or herbal kashayam.",
        hi: "वर्षगांठ या शांत सप्ताहांत के लिए विशेष रूप से तैयार। हमारे निजी टीकवुड कपल सुइट में साथ-साथ पारंपरिक आयुर्वेदिक चिकित्सा और विश्राम का आनंद लें।",
      },
      duration: { en: "120 mins", hi: "120 मिनट" },
      priceInr: 5800,
      priceDisplay: { en: "₹5,800 per couple", hi: "₹5,800 (दोनों के लिए)" },
      benefits: {
        en: [
          "Private couple suite with dedicated therapists",
          "Includes synchronized Abhyanga + Pada Abhyanga + Steam",
          "Complimentary herbal tea and floral welcome",
        ],
        hi: [
          "निजी कपल सुइट और समर्पित चिकित्सक",
          "अभ्यंग + पादाभ्यंग + हर्बल वाष्प स्नान शामिल",
          "हर्बल पेय और पुष्प स्वागत के साथ",
        ],
      },
      whatToExpect: {
        en: [
          "Private suite welcome with warm herbal infusions",
          "75-minute synchronized Abhyanga & scalp release",
          "25-minute Kansa foot therapy & steam, plus 20-minute private lounge rest",
        ],
        hi: [
          "निजी सुइट में हर्बल पेय के साथ स्वागत",
          "75 मिनट की समकालिक अभ्यंग व सिर की मालिश",
          "25 मिनट कांस्य पाद चिकित्सा व स्वेदन, तथा 20 मिनट निजी विश्राम",
        ],
      },
      suitableFor: {
        en: "Couples, spouses, or close family members seeking a serene shared sanctuary.",
        hi: "दंपत्तियों या परिवारजनों के लिए जो साथ में शांत विश्राम का अनुभव चाहते हैं।",
      },
    },
    {
      slug: "monthly-membership",
      imageKey: "service-membership",
      featured: false,
      category: "package",
      name: {
        en: "Swasthya Monthly Wellness Membership",
        hi: "स्वास्थ्य मासिक वेलनेस सदस्यता",
      },
      sanskritSubtitle: "Dinacharya · Consistent Monthly Care",
      shortDescription: {
        en: "Two signature 60-minute therapies every month, seasonal Vaidya check-ins, and 15% savings on add-on rituals.",
        hi: "हर महीने दो 60-मिनट की प्रमुख थेरेपी, मौसमी वैद्य परामर्श और अतिरिक्त सेवाओं पर 15% की बचत।",
      },
      description: {
        en: "Ayurveda works best as a steady rhythm rather than an occasional indulgence. Our Monthly Membership makes authentic Abhyanga, Shirodhara, or Udvartana part of your monthly self-care in M.P. Nagar.",
        hi: "आयुर्वेद का सर्वोत्तम लाभ नियमित दिनचर्या से मिलता है। हमारी मासिक सदस्यता आपके स्वास्थ्य देखभाल को सहज और किफायती बनाती है।",
      },
      duration: { en: "Monthly Plan", hi: "मासिक योजना" },
      priceInr: 3900,
      priceDisplay: { en: "₹3,900 / month", hi: "₹3,900 / माह" },
      benefits: {
        en: [
          "2 signature 60-min sessions per month (Abhyanga, Kerala, or Udvartana)",
          "15% privilege on Shirodhara, Panchakarma, and couple retreats",
          "1 complimentary guest pass every quarter",
        ],
        hi: [
          "प्रति माह दो 60-मिनट के प्रमुख सत्र (अभ्यंग, केरल या उद्वर्तन)",
          "शिरोधारा, पंचकर्म और कपल रिट्रीट पर 15% विशेष छूट",
          "प्रत्येक तिमाही एक अतिथि पास निःशुल्क",
        ],
      },
      whatToExpect: {
        en: [
          "Priority weekend & evening slot booking via WhatsApp",
          "Seasonal Prakriti check-in at no extra charge",
          "Flexible rollover for up to 1 unused session",
        ],
        hi: [
          "व्हाट्सएप द्वारा सप्ताहांत व शाम के समय की प्राथमिकता बुकिंग",
          "बिना अतिरिक्त शुल्क के मौसमी प्रकृति परामर्श",
          "एक अप्रयुक्त सत्र को अगले माह में उपयोग करने की सुविधा",
        ],
      },
      suitableFor: {
        en: "Bhopal residents committed to preventive, stress-free monthly wellness.",
        hi: "भोपाल के निवासियों के लिए जो नियमित निवारक स्वास्थ्य देखभाल चाहते हैं।",
      },
    },
  ] as ServiceItem[],
  packages: [
    {
      id: "prana-restore",
      name: { en: "Prana Restore Half-Day", hi: "प्राण रिस्टोर हाफ-डे" },
      subtitle: { en: "Abhyanga + Shirodhara + Herbal Steam", hi: "अभ्यंग + शिरोधारा + हर्बल स्वेदन" },
      duration: { en: "2.5 Hours", hi: "2.5 घंटे" },
      priceDisplay: { en: "₹4,400", hi: "₹4,400" },
      originalPriceDisplay: { en: "₹5,000", hi: "₹5,000" },
      featured: true,
      includes: {
        en: [
          "Brief Vaidya Prakriti assessment",
          "60-min Abhyanga with warm herbal oil",
          "45-min Brahmi Shirodhara",
          "Herbal steam, bath & warm Kashayam tea",
        ],
        hi: [
          "संक्षिप्त वैद्य प्रकृति परीक्षण",
          "60 मिनट गुनगुने तेल से अभ्यंग",
          "45 मिनट ब्राह्मी शिरोधारा",
          "हर्बल वाष्प, स्नान एवं गुनगुना काढ़ा",
        ],
      },
      whatsappMessage:
        "Hello Ayurveda Bhopal, I would like to book the Prana Restore Half-Day package (₹4,400).",
    },
    {
      id: "couple-retreat-pkg",
      name: { en: "Couple Sanctuary Retreat", hi: "कपल सैंक्चुअरी रिट्रीट" },
      subtitle: {
        en: "Private Suite · Synchronized Ritual for Two",
        hi: "निजी सुइट · दोनों के लिए समकालिक चिकित्सा",
      },
      duration: { en: "2 Hours", hi: "2 घंटे" },
      priceDisplay: { en: "₹5,800", hi: "₹5,800" },
      originalPriceDisplay: { en: "₹6,600", hi: "₹6,600" },
      includes: {
        en: [
          "Private candlelit couple treatment suite",
          "75-min synchronized Abhyanga for two",
          "25-min Kansa foot reflexology & steam",
          "Saffron-almond infusion in private lounge",
        ],
        hi: [
          "निजी कपल उपचार सुइट",
          "दोनों के लिए 75 मिनट का समकालिक अभ्यंग",
          "25 मिनट कांस्य पाद चिकित्सा एवं स्वेदन",
          "निजी लाउंज में केसर-बादाम पेय",
        ],
      },
      whatsappMessage:
        "Hello Ayurveda Bhopal, I would like to book the Couple Sanctuary Retreat (₹5,800).",
    },
    {
      id: "swasthya-monthly",
      name: { en: "Swasthya Monthly Membership", hi: "स्वास्थ्य मासिक सदस्यता" },
      subtitle: { en: "Consistent Monthly Dinacharya Care", hi: "नियमित मासिक दिनचर्या देखभाल" },
      duration: { en: "2 Sessions / Month", hi: "2 सत्र / माह" },
      priceDisplay: { en: "₹3,900 / mo", hi: "₹3,900 / माह" },
      includes: {
        en: [
          "Any two 60-min therapies every month",
          "15% off Shirodhara, Panchakarma & add-ons",
          "Priority evening & weekend WhatsApp booking",
          "Seasonal Vaidya check-in included",
        ],
        hi: [
          "प्रति माह कोई भी दो 60-मिनट की थेरेपी",
          "शिरोधारा, पंचकर्म और अतिरिक्त सेवाओं पर 15% छूट",
          "शाम व सप्ताहांत की प्राथमिकता बुकिंग",
          "मौसमी वैद्य परामर्श शामिल",
        ],
      },
      whatsappMessage:
        "Hello Ayurveda Bhopal, I am interested in the Swasthya Monthly Membership (₹3,900/mo).",
    },
  ] as PackageItem[],
  therapists: [
    {
      id: "vaidya-menon",
      name: "Vaidya Raghavan Menon",
      role: { en: "Lead Ayurvedic Physician (B.A.M.S.)", hi: "मुख्य आयुर्वेद चिकित्सक (B.A.M.S.)" },
      credentials: "B.A.M.S. (Kottakkal), MD Ayurveda",
      experienceYears: 14,
      lineage: { en: "Trained in Malappuram, Kerala", hi: "मलप्पुरम, केरल में प्रशिक्षित" },
      specialties: {
        en: ["Prakriti Assessment", "Panchakarma Planning", "Stress & Sleep Support"],
        hi: ["प्रकृति परीक्षण", "पंचकर्म योजना", "तनाव एवं निद्रा संतुलन"],
      },
      imageKey: "therapist-1",
    },
    {
      id: "anitha-nair",
      name: "Anitha Kumari Nair",
      role: { en: "Senior Kerala Panchakarma Specialist", hi: "वरिष्ठ केरल पंचकर्म विशेषज्ञ" },
      credentials: "Diploma in Ayurvedic Panchakarma (Thrissur)",
      experienceYears: 11,
      lineage: { en: "11 years in classical Kerala spas", hi: "शास्त्रीय केरल केंद्रों में 11 वर्ष का अनुभव" },
      specialties: {
        en: ["Shirodhara", "Abhyanga", "Post-Natal & Women's Wellness"],
        hi: ["शिरोधारा", "अभ्यंग", "महिला स्वास्थ्य देखभाल"],
      },
      imageKey: "therapist-3",
    },
    {
      id: "suresh-pillai",
      name: "Suresh Babu Pillai",
      role: { en: "Senior Marma & Kerala Massage Therapist", hi: "वरिष्ठ मर्म एवं केरल मालिश चिकित्सक" },
      credentials: "Certified Marma & Kalari Chikitsa Practitioner",
      experienceYears: 10,
      lineage: { en: "Trained in Thiruvananthapuram", hi: "तिरुवनंतपुरम में प्रशिक्षित" },
      specialties: {
        en: ["Kerala Chavitti Massage", "Back & Neck Stiffness", "Sports Recovery"],
        hi: ["केरल चावित्ती मालिश", "पीठ व गर्दन की जकड़न", "मर्म चिकित्सा"],
      },
      imageKey: "therapist-2",
    },
    {
      id: "meera-sharma",
      name: "Meera Sharma",
      role: {
        en: "Herbal Rituals & Kansa Reflexology Specialist",
        hi: "हर्बल उपचार एवं कांस्य रिफ्लेक्सोलॉजी विशेषज्ञ",
      },
      credentials: "Certified Ayurvedic Therapist (Bhopal & Rishikesh)",
      experienceYears: 7,
      lineage: { en: "7 years serving Bhopal guests", hi: "भोपाल में 7 वर्षों से सेवारत" },
      specialties: {
        en: ["Udvartana Herbal Scrub", "Kansa Foot Reflexology", "Couple Retreats"],
        hi: ["उद्वर्तन हर्बल उबटन", "कांस्य पाद चिकित्सा", "कपल रिट्रीट"],
      },
      imageKey: "therapist-4",
    },
  ] as TherapistItem[],
  testimonials: [
    {
      id: "t1",
      name: "Ananya Deshmukh",
      area: { en: "Arera Colony, Bhopal", hi: "अरेरा कॉलोनी, भोपाल" },
      rating: 5,
      service: { en: "Shirodhara & Abhyanga", hi: "शिरोधारा और अभ्यंग" },
      quote: {
        en: "The moment you step inside from M.P. Nagar's traffic, the noise disappears. The warm Brahmi Shirodhara gave me the deepest sleep I have had in months. Spotlessly clean rooms.",
        hi: "एम.पी. नगर के शोर से भीतर कदम रखते ही अद्भुत शांति महसूस होती है। गुनगुनी ब्राह्मी शिरोधारा के बाद महीनों बाद इतनी गहरी नींद आई। कमरे बेहद स्वच्छ हैं।",
      },
      dateLabel: "2 weeks ago",
    },
    {
      id: "t2",
      name: "Rajeshwar Tiwari",
      area: { en: "Kolar Road, Bhopal", hi: "कोलार रोड, भोपाल" },
      rating: 5,
      service: { en: "Kerala Ayurvedic Massage", hi: "केरल आयुर्वेदिक मालिश" },
      quote: {
        en: "Authentic Kerala therapists who actually understand Marma points, not a generic hotel spa. My lower-back stiffness after long drives improved noticeably after two sessions.",
        hi: "यहाँ के केरल-प्रशिक्षित चिकित्सक वास्तव में मर्म बिंदुओं को समझते हैं। लंबी ड्राइव के बाद होने वाली कमर की जकड़न में दो सत्रों में ही काफी आराम मिला।",
      },
      dateLabel: "1 month ago",
    },
    {
      id: "t3",
      name: "Dr. Priya & Vivek Joshi",
      area: { en: "Shahpura, Bhopal", hi: "शाहपुरा, भोपाल" },
      rating: 5,
      service: { en: "Couple Sanctuary Retreat", hi: "कपल सैंक्चुअरी रिट्रीट" },
      quote: {
        en: "Booked the couple retreat for our anniversary. Unhurried, respectful, warm sesame oil, and wonderful herbal tea afterwards. Worth every rupee.",
        hi: "हमने अपनी वर्षगांठ पर कपल रिट्रीट बुक किया। शांत वातावरण, शुद्ध गुनगुना तेल और अंत में हर्बल चाय—बेहद यादगार अनुभव रहा।",
      },
      dateLabel: "1 month ago",
    },
    {
      id: "t4",
      name: "Siddharth Malhotra",
      area: { en: "Habibganj, Bhopal", hi: "हबीबगंज, भोपाल" },
      rating: 5,
      service: { en: "7-Day Panchakarma", hi: "7-दिवसीय पंचकर्म" },
      quote: {
        en: "Vaidya Menon took time to explain my Prakriti before starting. Seven days of Abhyanga and steam left me feeling lighter and far more energetic.",
        hi: "वैद्य मेनन ने शुरू करने से पहले मेरी प्रकृति को विस्तार से समझाया। सात दिनों के उपचार के बाद शरीर में नई हल्कीपन और ऊर्जा का अनुभव हुआ।",
      },
      dateLabel: "2 months ago",
    },
  ] as TestimonialItem[],
  gallery: [
    {
      id: "g1",
      imageKey: "gallery-1",
      aspect: "landscape",
      category: { en: "Treatment Suites", hi: "उपचार कक्ष" },
      alt: {
        en: "Teakwood treatment suite with warm ambient lighting at Ayurveda Bhopal",
        hi: "आयुर्वेद भोपाल में गर्म रोशनी वाला टीकवुड उपचार कक्ष",
      },
      caption: {
        en: "Private Teakwood Therapy Suite · M.P. Nagar",
        hi: "निजी टीकवुड चिकित्सा कक्ष · एम.पी. नगर",
      },
    },
    {
      id: "g2",
      imageKey: "gallery-2",
      aspect: "portrait",
      category: { en: "Shirodhara", hi: "शिरोधारा" },
      alt: {
        en: "Traditional copper Shirodhara vessel suspended above wooden droni",
        hi: "लकड़ी की द्रोणी के ऊपर लटका पारंपरिक तांबे का शिरोधारा पात्र",
      },
      caption: {
        en: "Copper Dhara Patra for Shirodhara",
        hi: "शिरोधारा हेतु तांबे का धारा पात्र",
      },
    },
    {
      id: "g3",
      imageKey: "gallery-3",
      aspect: "landscape",
      category: { en: "Herbal Craft", hi: "हर्बल निर्माण" },
      alt: {
        en: "Freshly tied herbal poultices and botanicals in brass bowls",
        hi: "पीतल के पात्र में ताज़ी बंधी हर्बल पोटली और जड़ी-बूटियां",
      },
      caption: {
        en: "Freshly Prepared Herbal Kizhi Poultices",
        hi: "ताज़ी तैयार हर्बल किझी पोटली",
      },
    },
    {
      id: "g4",
      imageKey: "gallery-4",
      aspect: "landscape",
      category: { en: "Apothecary", hi: "औषधालय" },
      alt: {
        en: "Classical Kerala medicated oils arranged in apothecary",
        hi: "औषधालय में सजे शास्त्रीय केरल औषधीय तेल",
      },
      caption: {
        en: "Small-Batch Kerala Tailam Apothecary",
        hi: "शास्त्रीय केरल तैलम औषधालय",
      },
    },
    {
      id: "g5",
      imageKey: "gallery-5",
      aspect: "portrait",
      category: { en: "Relaxation Lounge", hi: "विश्राम कक्ष" },
      alt: {
        en: "Quiet post-therapy lounge corner with natural stone and greenery",
        hi: "प्राकृतिक पत्थर और हरियाली के साथ शांत विश्राम कक्ष",
      },
      caption: {
        en: "Post-Therapy Courtyard Lounge",
        hi: "चिकित्सा उपरांत शांत लाउंज",
      },
    },
    {
      id: "g6",
      imageKey: "gallery-6",
      aspect: "landscape",
      category: { en: "Hospitality", hi: "आतिथ्य" },
      alt: {
        en: "Warm herbal kashayam tea served in brass cup after therapy",
        hi: "चिकित्सा के बाद पीतल के कप में परोसा गया गुनगुना हर्बल काढ़ा",
      },
      caption: {
        en: "Complimentary Tulsi-Ginger Kashayam",
        hi: "निःशुल्क तुलसी-अदरक काढ़ा",
      },
    },
  ] as GalleryItem[],
  faqs: [
    {
      id: "faq-1",
      question: {
        en: "How do I book an appointment in Bhopal?",
        hi: "भोपाल में अपॉइंटमेंट कैसे बुक करें?",
      },
      answer: {
        en: "The fastest way is via WhatsApp (+91 98765 43210) or our quick booking form, which prepares a pre-filled WhatsApp request with your preferred service, date, and time. Walk-ins are welcome subject to suite availability.",
        hi: "सबसे तेज़ तरीका व्हाट्सएप (+91 98765 43210) या हमारा बुकिंग फॉर्म है, जो आपकी पसंदीदा सेवा, तारीख और समय के साथ संदेश तैयार करता है। कक्ष उपलब्ध होने पर वॉक-इन भी स्वीकार हैं।",
      },
    },
    {
      id: "faq-2",
      question: {
        en: "Are male and female therapists available?",
        hi: "क्या पुरुष और महिला दोनों चिकित्सक उपलब्ध हैं?",
      },
      answer: {
        en: "Yes. Following traditional Ayurvedic etiquette, male guests are attended by male therapists and female guests by female therapists. Private couple suites are also available.",
        hi: "जी हां। पारंपरिक आयुर्वेदिक मर्यादा के अनुसार पुरुष अतिथियों के लिए पुरुष चिकित्सक और महिला अतिथियों के लिए महिला चिकित्सक उपलब्ध हैं। निजी कपल सुइट भी उपलब्ध हैं।",
      },
    },
    {
      id: "faq-3",
      question: {
        en: "Do I need to bring anything for my session?",
        hi: "क्या मुझे सत्र के लिए कुछ साथ लाना होगा?",
      },
      answer: {
        en: "No. We provide freshly sanitized cotton wraps, disposable innerwear, herbal bath powder (Snana Churna), warm towels, and private shower facilities in every suite.",
        hi: "नहीं। प्रत्येक कक्ष में स्वच्छ सूती वस्त्र, डिस्पोज़ेबल इनरवियर, हर्बल स्नान चूर्ण, गुनगुने तौलिये और निजी स्नानघर की सुविधा उपलब्ध है।",
      },
    },
    {
      id: "faq-4",
      question: {
        en: "Is parking available near Plot 12, Zone-II, M.P. Nagar?",
        hi: "क्या एम.पी. नगर ज़ोन-II में पार्किंग की सुविधा है?",
      },
      answer: {
        en: "Yes, dedicated two-wheeler and car parking is available right outside our Zone-II M.P. Nagar sanctuary, a 3-minute drive from Rani Kamalapati (Habibganj) Railway Station.",
        hi: "जी हां, ज़ोन-II एम.पी. नगर स्थित हमारे केंद्र के बाहर दोपहिया और कार पार्किंग उपलब्ध है। यह रानी कमलापति रेलवे स्टेशन से केवल 3 मिनट की दूरी पर है।",
      },
    },
    {
      id: "faq-5",
      question: {
        en: "What should I avoid right before or after an Ayurvedic massage?",
        hi: "आयुर्वेदिक मालिश से पहले और बाद में क्या सावधानी रखनी चाहिए?",
      },
      answer: {
        en: "Avoid heavy meals 60–90 minutes prior to your therapy. Afterwards, rest for 20 minutes, drink warm water, and avoid cold drafts or chilled beverages for the rest of the day.",
        hi: "थेरेपी से 60–90 मिनट पहले भारी भोजन न करें। सत्र के बाद 20 मिनट विश्राम करें, गुनगुना पानी पिएं और उस दिन ठंडी हवा या ठंडे पेय से बचें।",
      },
    },
    {
      id: "faq-6",
      question: {
        en: "Can Ayurveda therapies replace my doctor's medical treatment?",
        hi: "क्या आयुर्वेदिक थेरेपी डॉक्टर के इलाज का विकल्प है?",
      },
      answer: {
        en: "No. Our spa therapies are traditional wellness practices that support relaxation, circulation, and general balance. If you have an acute medical condition, recent surgery, fever, or pregnancy, please consult your physician first and inform our Vaidya.",
        hi: "नहीं। हमारी स्पा थेरेपी पारंपरिक वेलनेस पद्धतियां हैं जो विश्राम और संतुलन में सहयोग करती हैं। किसी गंभीर बीमारी, हालिया सर्जरी, बुखार या गर्भावस्था की स्थिति में कृपया अपने डॉक्टर से परामर्श लें और हमारे वैद्य को सूचित करें।",
      },
    },
  ] as FaqItem[],
  nav: [
    { href: "/", hiHref: "/hi/", label: { en: "Home", hi: "मुख्य पृष्ठ" } },
    { href: "/services/", hiHref: "/hi/services/", label: { en: "Services", hi: "सेवाएं" } },
    { href: "/packages/", hiHref: "/hi/packages/", label: { en: "Packages", hi: "पैकेज" } },
    { href: "/therapists/", hiHref: "/therapists/", label: { en: "Therapists", hi: "चिकित्सक" } },
    { href: "/about/", hiHref: "/hi/about/", label: { en: "About", hi: "हमारे बारे में" } },
    { href: "/blog/", hiHref: "/blog/", label: { en: "Journal", hi: "लेख" } },
    { href: "/contact/", hiHref: "/hi/contact/", label: { en: "Book", hi: "बुकिंग" } },
  ],
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encoded}`;
}
