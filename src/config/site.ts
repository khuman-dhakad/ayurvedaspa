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
  sanskritSubtitle: LocalizedText;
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
  nameHi: string;
  role: LocalizedText;
  credentials: LocalizedText;
  experienceYears: number;
  lineage: LocalizedText;
  specialties: { en: string[]; hi: string[] };
  imageKey: string;
}

export interface TestimonialItem {
  id: string;
  name: LocalizedText;
  area: LocalizedText;
  rating: number;
  service: LocalizedText;
  quote: LocalizedText;
  dateLabel: LocalizedText;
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
      hi: "परंपरा में रचा-बसा संपूर्ण उपचार",
    },
    subBrand: {
      en: "Authentic Kerala Ayurveda & Panchakarma Sanctuary",
      hi: "भोपाल में प्रामाणिक केरल आयुर्वेद और पंचकर्म स्पा",
    },
    foundedYear: 2016,
  },
  contact: {
    address: {
      en: "Plot 12, Zone-II, M.P. Nagar, Bhopal, Madhya Pradesh 462011",
      hi: "प्लॉट 12, ज़ोन-2, एम.पी. नगर, भोपाल, मध्य प्रदेश 462011",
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
      hi: "सोमवार–रविवार: सुबह 10:00 – रात 9:00 बजे",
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
      value: { en: "4.9 ★", hi: "4.9 ★" },
      label: { en: "Google Rating (420+ Reviews)", hi: "Google रेटिंग (420+ रिव्यू)" },
    },
    {
      value: { en: "10+ Yrs", hi: "10+ वर्ष" },
      label: { en: "Serving Bhopal Since 2016", hi: "2016 से भोपाल में सेवा" },
    },
    {
      value: { en: "18,000+", hi: "18,000+" },
      label: { en: "Traditional Therapies Completed", hi: "उपचार सत्र पूरे" },
    },
  ],
  disclaimer: {
    en: "Ayurveda wellness therapies are traditional holistic practices intended to support relaxation, balance, and general wellbeing. They are not a substitute for professional medical diagnosis or treatment.",
    hi: "ये उपचार पारंपरिक तरीके हैं, जिनका उद्देश्य शरीर को आराम और सेहत में सहयोग देना है। ये किसी डॉक्टर की सलाह या मेडिकल इलाज का विकल्प नहीं हैं।",
  },
  whyChooseUs: [
    {
      id: "certified",
      title: { en: "Certified Vaidya & Therapists", hi: "प्रमाणित वैद्य और अनुभवी थेरेपिस्ट" },
      description: {
        en: "Every session begins with a brief Prakriti check overseen by trained Ayurvedic practitioners, ensuring oils and pressure suit your constitution.",
        hi: "हर सत्र से पहले हमारे प्रशिक्षित वैद्य आपकी सेहत और शरीर की ज़रूरत को समझते हैं, ताकि तेल और मालिश का दबाव बिल्कुल सही रहे।",
      },
    },
    {
      id: "kerala",
      title: { en: "Kerala-Trained Lineage", hi: "केरल से प्रशिक्षित टीम" },
      description: {
        en: "Our therapists are trained in classical Kottakkal and Thrissur techniques—rhythmic synchronized strokes, warm marma focus, and unhurried care.",
        hi: "हमारे थेरेपिस्ट कोट्टक्कल और त्रिशूर के पारंपरिक तरीकों में प्रशिक्षित हैं—सधी हुई मालिश, आरामदायक स्पर्श और बिना जल्दबाज़ी की देखभाल।",
      },
    },
    {
      id: "oils",
      title: { en: "Small-Batch Herbal Tailam", hi: "शुद्ध जड़ी-बूटियों वाला गुनगुना तेल" },
      description: {
        en: "We use classical cold-pressed sesame and coconut oils infused with Bala, Ashwagandha, Brahmi, and Dashamoola—free from synthetic fragrance or mineral oil.",
        hi: "हम बला, अश्वगंधा, ब्राह्मी और दशमूल से तैयार शुद्ध तिल और नारियल के तेल का उपयोग करते हैं—बिना किसी बनावटी खुशबू या केमिकल के।",
      },
    },
    {
      id: "hygiene",
      title: { en: "Sanctuary-Grade Hygiene", hi: "पूरी साफ-सफाई और निजी कमरे" },
      description: {
        en: "Freshly laundered organic cotton linens, sanitized teakwood dronis, single-use herbal poultices, and private shower suites in every room.",
        hi: "हर कमरे में धुले हुए सूती कपड़े, साफ की हुई लकड़ी की टेबल, नई हर्बल पोटली और निजी बाथरूम की सुविधा मिलती है।",
      },
    },
  ],
  processSteps: [
    {
      step: "01",
      title: { en: "Warm Welcome & Prakriti Check", hi: "स्वागत और सेहत की जांच" },
      description: {
        en: "Arrive 10 minutes early for warm tulsi-ginger water and a brief 5-minute consultation to note stress areas, sleep, and Dosha balance.",
        hi: "सत्र से 10 मिनट पहले आएं। तुलसी-अदरक के गुनगुने पानी के साथ 5 मिनट की बातचीत में आपकी थकान, नींद और शरीर की ज़रूरत समझी जाती है।",
      },
    },
    {
      step: "02",
      title: { en: "Warm Medicated Oil Selection", hi: "गुनगुने औषधीय तेल का चुनाव" },
      description: {
        en: "Your therapist warms the chosen Tailam in a brass vessel to body-soothing temperature tailored for Vata, Pitta, or Kapha.",
        hi: "आपके शरीर के हिसाब से चुने गए तेल को पीतल के बर्तन में शरीर के लिए आरामदायक तापमान तक गुनगुना किया जाता है।",
      },
    },
    {
      step: "03",
      title: { en: "Unhurried Classical Therapy", hi: "आरामदायक पारंपरिक उपचार" },
      description: {
        en: "Rhythmic strokes along energy channels on a carved teakwood droni, followed by gentle herbal steam (Swedana) to aid absorption.",
        hi: "सागौन की लकड़ी की टेबल पर आरामदायक मालिश की जाती है, और फिर हल्की हर्बल भाप दी जाती है ताकि तेल शरीर में अच्छे से समा जाए।",
      },
    },
    {
      step: "04",
      title: { en: "Herbal Kashayam & Rest", hi: "हर्बल चाय और विश्राम" },
      description: {
        en: "Conclude in our quiet courtyard lounge with warm spiced herbal tea and simple aftercare guidance for hydration and rest.",
        hi: "उपचार के बाद हमारे शांत लाउंज में गुनगुनी हर्बल चाय पिएं और आराम करें। घर के लिए भी आसान सुझाव दिए जाते हैं।",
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
        hi: "अभ्यंग (पूरे शरीर की तेल मालिश)",
      },
      sanskritSubtitle: {
        en: "Snehana · Warm Herbal Oil Ritual",
        hi: "गुनगुने औषधीय तेल से मालिश",
      },
      shortDescription: {
        en: "Warm herb-infused sesame oil poured in rhythmic strokes to ease muscular fatigue, calm Vata, and support restful sleep.",
        hi: "गुनगुने औषधीय तिल के तेल से पूरे शरीर की मालिश, जो थकान कम करने, जकड़न घटाने और अच्छी नींद में मदद करती है।",
      },
      description: {
        en: "Abhyanga is Ayurveda's foundational restorative ritual. Using generous amounts of warm, dosha-specific Tailam, our therapists work in long, flowing strokes from crown to toe, nourishing skin tissues and encouraging deep physical and mental stillness.",
        hi: "अभ्यंग आयुर्वेद का सबसे प्रमुख आरामदायक उपचार है। शरीर की ज़रूरत के हिसाब से गुनगुने तेल से सिर से पैर तक धीमी और सधी हुई मालिश की जाती है, जिससे मांसपेशियों को राहत और मन को शांति मिलती है।",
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
          "रक्त प्रवाह और जोड़ों की लचक बेहतर बनाने में सहायक",
          "रोज़मर्रा की थकान और जकड़न को कम करने में पारंपरिक रूप से उपयोग",
          "मन को शांत कर गहरी नींद लाने में मददगार",
          "रूखी और थकी त्वचा को प्राकृतिक नमी और पोषण देता है",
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
          "छोटी सी जांच और आपके शरीर के अनुसार तेल का चुनाव",
          "50 या 80 मिनट तक गुनगुने तेल से पूरे शरीर की मालिश",
          "10 मिनट की हल्की हर्बल भाप",
          "हर्बल उबटन पाउडर के साथ गुनगुने पानी से स्नान",
        ],
      },
      suitableFor: {
        en: "Ideal for working professionals, frequent travellers, and anyone experiencing muscular tension or restless sleep.",
        hi: "ऑफिस जाने वालों, लगातार यात्रा करने वालों और शारीरिक थकान या कम नींद से परेशान लोगों के लिए बहुत अच्छा है।",
      },
    },
    {
      slug: "shirodhara",
      imageKey: "service-shirodhara",
      featured: true,
      category: "therapy",
      name: {
        en: "Shirodhara Mind-Calming Ritual",
        hi: "शिरोधारा (मन को शांत करने वाला उपचार)",
      },
      sanskritSubtitle: {
        en: "Shiro · Continuous Warm Oil Stream",
        hi: "माथे पर गुनगुने तेल की निरंतर धारा",
      },
      shortDescription: {
        en: "A steady, meditative stream of warm Brahmi-infused oil over the forehead to quiet mental chatter and invite deep stillness.",
        hi: "माथे पर गुनगुने ब्राह्मी तेल की धीमी और लगातार धारा, जो मानसिक तनाव कम करने और गहरे आराम में सहायक है।",
      },
      description: {
        en: "Recline on a carved teakwood droni as warm Brahmi and Chandanadi oil flows in a slow, pendulum rhythm across the third-eye center. Paired with a soothing scalp and shoulder release, Shirodhara is one of Kerala's most cherished rituals for mental fatigue.",
        hi: "सागौन की टेबल पर आराम से लेटकर माथे के बीच गुनगुने ब्राह्मी और चंदन तेल की धीमी धारा का अनुभव करें। सिर और कंधों की हल्की मालिश के साथ यह दिमागी थकान दूर करने का केरल का लोकप्रिय उपचार है।",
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
          "मानसिक बेचैनी और काम के दबाव को शांत करने में पारंपरिक रूप से उपयोग",
          "अच्छी नींद और मानसिक संतुलन में सहायक",
          "सिर की त्वचा को पोषण और गर्दन के खिंचाव में आराम",
        ],
      },
      whatToExpect: {
        en: [
          "15-minute calming neck, shoulder, and scalp preparation",
          "30–40 minutes of continuous rhythmic Shirodhara stream",
          "Quiet rest period with warm herbal compress over the eyes",
        ],
        hi: [
          "15 मिनट की गर्दन, कंधे और सिर की आरामदायक मालिश",
          "30 से 40 मिनट तक माथे पर लगातार गुनगुने तेल की धारा",
          "आंखों पर गुनगुनी हर्बल पट्टी के साथ शांत आराम",
        ],
      },
      suitableFor: {
        en: "Ideal for high-screen-time professionals, students, and guests seeking deep mental quiet.",
        hi: "लंबे समय तक लैपटॉप या मोबाइल पर काम करने वालों और गहरी मानसिक शांति चाहने वालों के लिए आदर्श।",
      },
    },
    {
      slug: "panchakarma",
      imageKey: "service-panchakarma",
      featured: true,
      category: "detox",
      name: {
        en: "Panchakarma Detox Program",
        hi: "पंचकर्म (संपूर्ण शुद्धि कार्यक्रम)",
      },
      sanskritSubtitle: {
        en: "Shodhana · Guided 7 to 14-Day Renewal",
        hi: "वैद्य की देखरेख में 7 से 14 दिन का कार्यक्रम",
      },
      shortDescription: {
        en: "Structured multi-day Ayurvedic cleansing and rejuvenation tailored under our lead Vaidya's supervision.",
        hi: "हमारे मुख्य वैद्य की देखरेख में 7 से 14 दिनों का आयुर्वेदिक शुद्धि और ताज़गी देने वाला कार्यक्रम।",
      },
      description: {
        en: "Our Panchakarma pathways follow classical Purvakarma (preparation with Abhyanga and Swedana) and tailored cleansing protocols designed around your seasonal rhythm, digestion, and energy levels—never rushed or one-size-fits-all.",
        hi: "हमारा पंचकर्म कार्यक्रम बिना किसी जल्दबाज़ी के चलता है। इसमें पहले अभ्यंग और भाप से शरीर को तैयार किया जाता है, और फिर आपके पाचन व ऊर्जा के अनुसार आगे के चरण तय किए जाते हैं।",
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
          "पाचन को बेहतर रखने और शरीर में हल्कापन लाने में सहायक",
          "मौसम बदलने पर शरीर को संतुलित रखने के लिए पारंपरिक रूप से उपयोग",
          "रोज़ाना वैद्य से सलाह और खान-पान के आसान सुझाव शामिल",
        ],
      },
      whatToExpect: {
        en: [
          "In-depth 30-minute Prakriti & Vikriti consultation",
          "Daily 90-minute customized therapies (Abhyanga, Swedana, Basti/Nasya as advised)",
          "Personalized herbal decoctions and Sattvic home-care plan",
        ],
        hi: [
          "30 मिनट की विस्तृत सेहत और दिनचर्या की जांच",
          "प्रतिदिन 90 मिनट के चुने हुए आयुर्वेदिक उपचार",
          "हर्बल काढ़ा और घर के लिए सात्विक खान-पान की योजना",
        ],
      },
      suitableFor: {
        en: "Guests ready for a committed 7 or 14-day holistic wellness reset in Bhopal.",
        hi: "भोपाल में 7 या 14 दिनों के पूरे सेहत और विश्राम कार्यक्रम के लिए तैयार मेहमानों के लिए।",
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
      sanskritSubtitle: {
        en: "Kottakkal Tradition · Deep Marma Release",
        hi: "गहरी मांसपेशियों और मर्म बिंदुओं का उपचार",
      },
      shortDescription: {
        en: "Authentic Kerala-style deep tissue and Marma-point therapy using warm medicated oils on a traditional wooden droni.",
        hi: "लकड़ी की पारंपरिक टेबल पर गुनगुने औषधीय तेलों के साथ केरल शैली की गहरी और आरामदायक मालिश।",
      },
      description: {
        en: "Rooted in Kerala's martial and healing heritage, this invigorating therapy combines firm, synchronized strokes with targeted Marma point stimulation to release deeply held tightness in the back, hips, and shoulders.",
        hi: "केरल की प्राचीन परंपरा पर आधारित यह मालिश पीठ, कमर और कंधों की पुरानी जकड़न को खोलने के लिए सधी हुई तकनीक और मर्म बिंदुओं के दबाव का उपयोग करती है।",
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
          "लंबे समय तक बैठकर काम करने से आई कमर और पीठ की जकड़न में आराम",
          "कंधों और पीठ की सहज गतिशीलता में सहायक",
          "मर्म बिंदुओं पर हल्के दबाव से शरीर में नई ताज़गी",
        ],
      },
      whatToExpect: {
        en: [
          "Warm Kottamchukkadi or Dhanwantharam Tailam application",
          "Deep rhythmic strokes focusing on back, neck, and calves",
          "Herbal steam bath and soothing post-therapy rest",
        ],
        hi: [
          "गुनगुने जड़ी-बूटी युक्त तेल से मालिश की शुरुआत",
          "पीठ, गर्दन और पैरों पर केंद्रित गहरी और लयबद्ध मालिश",
          "हर्बल भाप स्नान और बाद में शांत आराम",
        ],
      },
      suitableFor: {
        en: "Those who prefer firmer pressure and targeted relief for back and shoulder stiffness.",
        hi: "उन लोगों के लिए जो थोड़ा गहरा दबाव और पीठ व कंधों के खिंचाव से आराम चाहते हैं।",
      },
    },
    {
      slug: "udvartana",
      imageKey: "service-udvartana",
      featured: false,
      category: "ritual",
      name: {
        en: "Udvartana Herbal Scrub Ritual",
        hi: "उद्वर्तन (हर्बल उबटन स्क्रब)",
      },
      sanskritSubtitle: {
        en: "Churna · Invigorating Dry Herbal Exfoliation",
        hi: "ताज़े हर्बल पाउडर से त्वचा निखारने का उपचार",
      },
      shortDescription: {
        en: "Upward-stroke exfoliation using warm Triphala, Kolakulathadi, and sandalwood herbal powders to refresh sluggish Kapha.",
        hi: "त्रिफला और चंदन के गुनगुने हर्बल उबटन से ऊपर की ओर मालिश, जो सुस्ती दूर करने और त्वचा निखारने में सहायक है।",
      },
      description: {
        en: "Unlike oil-heavy therapies, Udvartana uses warm, dry or lightly oiled herbal churna massaged in brisk upward strokes. It gently exfoliates, stimulates lymphatic warmth, and leaves skin remarkably soft and luminous.",
        hi: "तेल मालिश से अलग, उद्वर्तन में गुनगुने जड़ी-बूटी पाउडर से ऊपर की दिशा में मालिश की जाती है। इससे त्वचा साफ व मुलायम होती है और शरीर में हल्कापन महसूस होता है।",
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
          "शरीर में स्फूर्ति और हल्कापन महसूस कराने में सहायक",
          "त्वचा की मृत परत साफ कर प्राकृतिक निखार लाता है",
          "सुस्ती और भारीपन कम करने के लिए पारंपरिक रूप से उपयोग",
        ],
      },
      whatToExpect: {
        en: [
          "Warm herbal powder paste prepared fresh before your session",
          "45-minute brisk upward herbal scrub massage",
          "Mild herbal steam and warm rinse",
        ],
        hi: [
          "सत्र से ठीक पहले ताज़ा तैयार किया गया गुनगुना हर्बल उबटन",
          "45 मिनट की ऊपर की दिशा में हर्बल स्क्रब मालिश",
          "हल्की भाप और गुनगुने पानी से स्नान",
        ],
      },
      suitableFor: {
        en: "Ideal for guests seeking skin renewal, lightness, and an energizing non-oily treatment.",
        hi: "उन मेहमानों के लिए जो बिना ज़्यादा तेल के त्वचा की देखभाल और ताज़गी चाहते हैं।",
      },
    },
    {
      slug: "foot-reflexology",
      imageKey: "service-reflexology",
      featured: false,
      category: "ritual",
      name: {
        en: "Pada Abhyanga & Kansa Foot Reflexology",
        hi: "पाद अभ्यंग (कांस्य कटोरी से पैरों की मालिश)",
      },
      sanskritSubtitle: {
        en: "Padabhyanga · Bronze Kansa Vatki Therapy",
        hi: "कांस्य कटोरी और गुनगुने घी/तेल से फुट रिफ्लेक्सोलॉजी",
      },
      shortDescription: {
        en: "Restorative lower-leg and foot therapy using a traditional three-metal Kansa bowl and warm ghee or sesame oil.",
        hi: "पारंपरिक कांस्य की कटोरी और गुनगुने घी या तिल के तेल से पैरों व पिंडलियों की आरामदायक मालिश।",
      },
      description: {
        en: "In Ayurveda, the soles of the feet hold vital nerve endings connected to the entire body. Our therapists combine thumb-pressure reflexology with warm Kansa vatki gliding to melt away fatigue from standing, walking, or travel.",
        hi: "आयुर्वेद में पैरों के तलवों का संबंध पूरे शरीर के आराम से माना जाता है। कांस्य कटोरी और हल्के दबाव की मालिश से दिन भर खड़े रहने या चलने की थकान तुरंत शांत होती है।",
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
          "थके हुए पैरों और पिंडलियों के दर्द व भारीपन को शांत करता है",
          "शाम के समय लेने पर अच्छी नींद में सहायक",
          "कांस्य धातु की मालिश से पैरों की जलन और गर्मी में राहत",
        ],
      },
      whatToExpect: {
        en: [
          "Warm rose-petal and vetiver foot soak",
          "30-minute calf, ankle, and sole Marma & Kansa therapy",
          "Warm herbal towel wrap",
        ],
        hi: [
          "गुलाब और खस वाले गुनगुने पानी में पैरों की धुलाई",
          "30 मिनट की कांस्य कटोरी और मर्म फुट मालिश",
          "गुनगुने तौलिये से आरामदायक सेंक",
        ],
      },
      suitableFor: {
        en: "A wonderful standalone express ritual or add-on after a busy day in Bhopal.",
        hi: "भोपाल में व्यस्त दिन के बाद तुरंत आराम पाने या किसी अन्य उपचार के साथ लेने के लिए बेहतरीन।",
      },
    },
    {
      slug: "couple-retreat",
      imageKey: "service-couple",
      featured: false,
      category: "package",
      name: {
        en: "Couple Sanctuary Retreat",
        hi: "कपल रिट्रीट पैकेज",
      },
      sanskritSubtitle: {
        en: "Yugala · Private Twin-Suite Experience",
        hi: "दो लोगों के लिए निजी सुइट में विशेष उपचार",
      },
      shortDescription: {
        en: "A tranquil 120-minute private suite ritual for two—synchronized Abhyanga, Kansa foot therapy, herbal steam, and saffron milk.",
        hi: "दो लोगों के लिए 120 मिनट का निजी कमरे का पैकेज—अभ्यंग मालिश, पाद अभ्यंग, हर्बल भाप और केसर पेय।",
      },
      description: {
        en: "Designed for anniversaries, quiet weekends, or unhurried reconnection. Enjoy side-by-side traditional therapies in our candlelit teakwood couple suite, followed by private lounge time with warm kesar-badam or herbal kashayam.",
        hi: "शादी की सालगिरह या शांत वीकेंड के लिए खास पैकेज। हमारे निजी सागौन कपल सुइट में साथ-साथ पारंपरिक आयुर्वेदिक मालिश और बाद में केसर-बादाम पेय के साथ आराम का आनंद लें।",
      },
      duration: { en: "120 mins", hi: "120 मिनट" },
      priceInr: 5800,
      priceDisplay: { en: "₹5,800 per couple", hi: "₹5,800 (दो लोगों के लिए)" },
      benefits: {
        en: [
          "Private couple suite with dedicated therapists",
          "Includes synchronized Abhyanga + Pada Abhyanga + Steam",
          "Complimentary herbal tea and floral welcome",
        ],
        hi: [
          "निजी कपल कमरा और समर्पित थेरेपिस्ट",
          "अभ्यंग मालिश, पाद अभ्यंग और हर्बल भाप शामिल",
          "फूलों से स्वागत और हर्बल पेय शामिल",
        ],
      },
      whatToExpect: {
        en: [
          "Private suite welcome with warm herbal infusions",
          "75-minute synchronized Abhyanga & scalp release",
          "25-minute Kansa foot therapy & steam, plus 20-minute private lounge rest",
        ],
        hi: [
          "निजी कमरे में गुनगुने हर्बल पेय से स्वागत",
          "75 मिनट की एक साथ अभ्यंग और सिर की मालिश",
          "25 मिनट कांस्य पैरों की मालिश व भाप, और 20 मिनट निजी लाउंज में आराम",
        ],
      },
      suitableFor: {
        en: "Couples, spouses, or close family members seeking a serene shared sanctuary.",
        hi: "दंपत्तियों या परिवार के सदस्यों के लिए जो साथ में शांत स्पा अनुभव चाहते हैं।",
      },
    },
    {
      slug: "monthly-membership",
      imageKey: "service-membership",
      featured: false,
      category: "package",
      name: {
        en: "Swasthya Monthly Wellness Membership",
        hi: "मासिक वेलनेस मेंबरशिप",
      },
      sanskritSubtitle: {
        en: "Dinacharya · Consistent Monthly Care",
        hi: "हर महीने नियमित सेहत और विश्राम योजना",
      },
      shortDescription: {
        en: "Two signature 60-minute therapies every month, seasonal Vaidya check-ins, and 15% savings on add-on rituals.",
        hi: "हर महीने दो 60-मिनट के प्रमुख उपचार, मौसमी वैद्य सलाह और अतिरिक्त सेवाओं पर 15% की बचत।",
      },
      description: {
        en: "Ayurveda works best as a steady rhythm rather than an occasional indulgence. Our Monthly Membership makes authentic Abhyanga, Shirodhara, or Udvartana part of your monthly self-care in M.P. Nagar.",
        hi: "आयुर्वेद का सबसे अच्छा असर नियमित देखभाल से दिखता है। हमारी मासिक मेंबरशिप एम.पी. नगर में अभ्यंग, शिरोधारा या उद्वर्तन को आपकी मासिक दिनचर्या का आसान हिस्सा बनाती है।",
      },
      duration: { en: "Monthly Plan", hi: "मासिक पैकेज" },
      priceInr: 3900,
      priceDisplay: { en: "₹3,900 / month", hi: "₹3,900 / माह" },
      benefits: {
        en: [
          "2 signature 60-min sessions per month (Abhyanga, Kerala, or Udvartana)",
          "15% privilege on Shirodhara, Panchakarma, and couple retreats",
          "1 complimentary guest pass every quarter",
        ],
        hi: [
          "हर महीने दो 60-मिनट के प्रमुख सत्र (अभ्यंग, केरल मालिश या उद्वर्तन)",
          "शिरोधारा, पंचकर्म और कपल रिट्रीट पर 15% की छूट",
          "हर तीन महीने में एक मेहमान के लिए मुफ्त पास",
        ],
      },
      whatToExpect: {
        en: [
          "Priority weekend & evening slot booking via WhatsApp",
          "Seasonal Prakriti check-in at no extra charge",
          "Flexible rollover for up to 1 unused session",
        ],
        hi: [
          "WhatsApp पर वीकेंड और शाम के समय में प्राथमिकता बुकिंग",
          "बिना किसी अतिरिक्त शुल्क के मौसमी सेहत जांच",
          "एक बचा हुआ सत्र अगले महीने उपयोग करने की सुविधा",
        ],
      },
      suitableFor: {
        en: "Bhopal residents committed to preventive, stress-free monthly wellness.",
        hi: "भोपाल के उन निवासियों के लिए जो हर महीने नियमित रूप से अपनी सेहत का ध्यान रखना चाहते हैं।",
      },
    },
  ] as ServiceItem[],
  packages: [
    {
      id: "prana-restore",
      name: { en: "Prana Restore Half-Day", hi: "प्राण रिस्टोर: आधे दिन का पैकेज" },
      subtitle: {
        en: "Abhyanga + Shirodhara + Herbal Steam",
        hi: "अभ्यंग + शिरोधारा + हर्बल भाप",
      },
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
          "वैद्य द्वारा सेहत की संक्षिप्त जांच",
          "गुनगुने तेल से 60 मिनट की अभ्यंग मालिश",
          "45 मिनट की ब्राह्मी शिरोधारा",
          "हर्बल भाप, स्नान और गुनगुनी हर्बल चाय",
        ],
      },
      whatsappMessage:
        "Hello Ayurveda Bhopal, I would like to book the Prana Restore Half-Day package (₹4,400).",
    },
    {
      id: "couple-retreat-pkg",
      name: { en: "Couple Sanctuary Retreat", hi: "कपल रिट्रीट पैकेज" },
      subtitle: {
        en: "Private Suite · Synchronized Ritual for Two",
        hi: "निजी कमरा · दो लोगों के लिए एक साथ उपचार",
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
          "निजी और शांत कपल कमरा",
          "दोनों के लिए 75 मिनट की अभ्यंग मालिश",
          "25 मिनट कांस्य पैरों की मालिश और भाप",
          "निजी लाउंज में केसर-बादाम पेय",
        ],
      },
      whatsappMessage:
        "Hello Ayurveda Bhopal, I would like to book the Couple Sanctuary Retreat (₹5,800).",
    },
    {
      id: "swasthya-monthly",
      name: { en: "Swasthya Monthly Membership", hi: "मासिक वेलनेस मेंबरशिप" },
      subtitle: {
        en: "Consistent Monthly Dinacharya Care",
        hi: "हर महीने नियमित सेहत और विश्राम योजना",
      },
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
          "हर महीने कोई भी दो 60-मिनट के उपचार",
          "शिरोधारा, पंचकर्म और अन्य सेवाओं पर 15% छूट",
          "WhatsApp पर शाम व वीकेंड की प्राथमिकता बुकिंग",
          "मौसमी वैद्य सलाह शामिल",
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
      nameHi: "वैद्य राघवन मेनन",
      role: {
        en: "Lead Ayurvedic Physician (B.A.M.S.)",
        hi: "मुख्य आयुर्वेद वैद्य (बी.ए.एम.एस.)",
      },
      credentials: {
        en: "B.A.M.S. (Kottakkal), MD Ayurveda",
        hi: "बी.ए.एम.एस. (कोट्टक्कल), एमडी आयुर्वेद",
      },
      experienceYears: 14,
      lineage: { en: "Trained in Malappuram, Kerala", hi: "मलप्पुरम, केरल में प्रशिक्षित" },
      specialties: {
        en: ["Prakriti Assessment", "Panchakarma Planning", "Stress & Sleep Support"],
        hi: ["सेहत जांच", "पंचकर्म योजना", "तनाव और नींद में आराम"],
      },
      imageKey: "therapist-1",
    },
    {
      id: "anitha-nair",
      name: "Anitha Kumari Nair",
      nameHi: "अनिता कुमारी नायर",
      role: {
        en: "Senior Kerala Panchakarma Specialist",
        hi: "वरिष्ठ केरल पंचकर्म थेरेपिस्ट",
      },
      credentials: {
        en: "Diploma in Ayurvedic Panchakarma (Thrissur)",
        hi: "पंचकर्म डिप्लोमा (त्रिशूर, केरल)",
      },
      experienceYears: 11,
      lineage: {
        en: "11 years in classical Kerala spas",
        hi: "केरल के पारंपरिक केंद्रों में 11 वर्ष का अनुभव",
      },
      specialties: {
        en: ["Shirodhara", "Abhyanga", "Post-Natal & Women's Wellness"],
        hi: ["शिरोधारा", "अभ्यंग", "महिला सेहत देखभाल"],
      },
      imageKey: "therapist-3",
    },
    {
      id: "suresh-pillai",
      name: "Suresh Babu Pillai",
      nameHi: "सुरेश बाबू पिल्लई",
      role: {
        en: "Senior Marma & Kerala Massage Therapist",
        hi: "वरिष्ठ केरल मालिश थेरेपिस्ट",
      },
      credentials: {
        en: "Certified Marma & Kalari Chikitsa Practitioner",
        hi: "प्रमाणित मर्म एवं कलरी मालिश विशेषज्ञ",
      },
      experienceYears: 10,
      lineage: { en: "Trained in Thiruvananthapuram", hi: "तिरुवनंतपुरम में प्रशिक्षित" },
      specialties: {
        en: ["Kerala Chavitti Massage", "Back & Neck Stiffness", "Sports Recovery"],
        hi: ["केरल आयुर्वेदिक मालिश", "पीठ व गर्दन की जकड़न", "मर्म उपचार"],
      },
      imageKey: "therapist-2",
    },
    {
      id: "meera-sharma",
      name: "Meera Sharma",
      nameHi: "मीरा शर्मा",
      role: {
        en: "Herbal Rituals & Kansa Reflexology Specialist",
        hi: "हर्बल उपचार और फुट रिफ्लेक्सोलॉजी थेरेपिस्ट",
      },
      credentials: {
        en: "Certified Ayurvedic Therapist (Bhopal & Rishikesh)",
        hi: "प्रमाणित आयुर्वेद थेरेपिस्ट (भोपाल व ऋषिकेश)",
      },
      experienceYears: 7,
      lineage: { en: "7 years serving Bhopal guests", hi: "भोपाल में 7 वर्षों का अनुभव" },
      specialties: {
        en: ["Udvartana Herbal Scrub", "Kansa Foot Reflexology", "Couple Retreats"],
        hi: ["उद्वर्तन हर्बल स्क्रब", "पाद अभ्यंग", "कपल रिट्रीट पैकेज"],
      },
      imageKey: "therapist-4",
    },
  ] as TherapistItem[],
  testimonials: [
    {
      id: "t1",
      name: { en: "Ananya Deshmukh", hi: "अनन्या देशमुख" },
      area: { en: "Arera Colony, Bhopal", hi: "अरेरा कॉलोनी, भोपाल" },
      rating: 5,
      service: { en: "Shirodhara & Abhyanga", hi: "शिरोधारा और अभ्यंग" },
      quote: {
        en: "The moment you step inside from M.P. Nagar's traffic, the noise disappears. The warm Brahmi Shirodhara gave me the deepest sleep I have had in months. Spotlessly clean rooms.",
        hi: "एम.पी. नगर के शोर से अंदर आते ही एकदम शांत माहौल मिलता है। गुनगुने ब्राह्मी तेल से हुई शिरोधारा के बाद मुझे महीनों बाद इतनी अच्छी नींद आई। कमरे बहुत साफ-सुथरे हैं।",
      },
      dateLabel: { en: "2 weeks ago", hi: "2 सप्ताह पहले" },
    },
    {
      id: "t2",
      name: { en: "Rajeshwar Tiwari", hi: "राजेश्वर तिवारी" },
      area: { en: "Kolar Road, Bhopal", hi: "कोलार रोड, भोपाल" },
      rating: 5,
      service: { en: "Kerala Ayurvedic Massage", hi: "केरल आयुर्वेदिक मालिश" },
      quote: {
        en: "Authentic Kerala therapists who actually understand Marma points, not a generic hotel spa. My lower-back stiffness after long drives improved noticeably after two sessions.",
        hi: "यहां के केरल से प्रशिक्षित थेरेपिस्ट सच में सही बिंदुओं को समझते हैं, यह कोई आम सैलून जैसा स्पा नहीं है। लंबी ड्राइविंग के बाद होने वाली कमर की जकड़न में दो सत्रों में काफी आराम मिला।",
      },
      dateLabel: { en: "1 month ago", hi: "1 महीने पहले" },
    },
    {
      id: "t3",
      name: { en: "Dr. Priya & Vivek Joshi", hi: "डॉ. प्रिया और विवेक जोशी" },
      area: { en: "Shahpura, Bhopal", hi: "शाहपुरा, भोपाल" },
      rating: 5,
      service: { en: "Couple Sanctuary Retreat", hi: "कपल रिट्रीट पैकेज" },
      quote: {
        en: "Booked the couple retreat for our anniversary. Unhurried, respectful, warm sesame oil, and wonderful herbal tea afterwards. Worth every rupee.",
        hi: "हमने अपनी सालगिरह पर कपल रिट्रीट पैकेज बुक किया था। बेहद शांत माहौल, शुद्ध गुनगुना तिल का तेल और बाद में हर्बल चाय—पूरा अनुभव बहुत अच्छा रहा।",
      },
      dateLabel: { en: "1 month ago", hi: "1 महीने पहले" },
    },
    {
      id: "t4",
      name: { en: "Siddharth Malhotra", hi: "सिद्धार्थ मल्होत्रा" },
      area: { en: "Habibganj, Bhopal", hi: "हबीबगंज, भोपाल" },
      rating: 5,
      service: { en: "7-Day Panchakarma", hi: "7-दिन का पंचकर्म" },
      quote: {
        en: "Vaidya Menon took time to explain my Prakriti before starting. Seven days of Abhyanga and steam left me feeling lighter and far more energetic.",
        hi: "वैद्य मेनन ने शुरू करने से पहले आराम से मेरे शरीर की ज़रूरत समझाई। सात दिनों की अभ्यंग मालिश और भाप के बाद शरीर में बहुत हल्कापन और ताज़गी महसूस हुई।",
      },
      dateLabel: { en: "2 months ago", hi: "2 महीने पहले" },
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
        hi: "आयुर्वेद भोपाल में गर्म रोशनी वाला लकड़ी का उपचार कक्ष",
      },
      caption: {
        en: "Private Teakwood Therapy Suite · M.P. Nagar",
        hi: "निजी लकड़ी की टेबल वाला उपचार कक्ष · एम.पी. नगर",
      },
    },
    {
      id: "g2",
      imageKey: "gallery-2",
      aspect: "portrait",
      category: { en: "Shirodhara", hi: "शिरोधारा" },
      alt: {
        en: "Traditional copper Shirodhara vessel suspended above wooden droni",
        hi: "लकड़ी की टेबल के ऊपर लटका तांबे का शिरोधारा बर्तन",
      },
      caption: {
        en: "Copper Dhara Patra for Shirodhara",
        hi: "शिरोधारा के लिए तांबे का पारंपरिक बर्तन",
      },
    },
    {
      id: "g3",
      imageKey: "gallery-3",
      aspect: "landscape",
      category: { en: "Herbal Craft", hi: "हर्बल तैयारी" },
      alt: {
        en: "Freshly tied herbal poultices and botanicals in brass bowls",
        hi: "पीतल की कटोरी में ताज़ी बंधी हर्बल पोटली और जड़ी-बूटियां",
      },
      caption: {
        en: "Freshly Prepared Herbal Kizhi Poultices",
        hi: "ताज़ी तैयार की गई हर्बल पोटली",
      },
    },
    {
      id: "g4",
      imageKey: "gallery-4",
      aspect: "landscape",
      category: { en: "Apothecary", hi: "औषधीय तेल" },
      alt: {
        en: "Classical Kerala medicated oils arranged in apothecary",
        hi: "अलमारी में सजे केरल के पारंपरिक औषधीय तेल",
      },
      caption: {
        en: "Small-Batch Kerala Tailam Apothecary",
        hi: "केरल के शुद्ध औषधीय तेलों का संग्रह",
      },
    },
    {
      id: "g5",
      imageKey: "gallery-5",
      aspect: "portrait",
      category: { en: "Relaxation Lounge", hi: "विश्राम कक्ष" },
      alt: {
        en: "Quiet post-therapy lounge corner with natural stone and greenery",
        hi: "प्राकृतिक पत्थर और पौधों के साथ शांत विश्राम कोना",
      },
      caption: {
        en: "Post-Therapy Courtyard Lounge",
        hi: "उपचार के बाद आराम करने का शांत लाउंज",
      },
    },
    {
      id: "g6",
      imageKey: "gallery-6",
      aspect: "landscape",
      category: { en: "Hospitality", hi: "सत्कार" },
      alt: {
        en: "Warm herbal kashayam tea served in brass cup after therapy",
        hi: "उपचार के बाद पीतल के कप में परोसी गई गुनगुनी हर्बल चाय",
      },
      caption: {
        en: "Complimentary Tulsi-Ginger Kashayam",
        hi: "मुफ्त तुलसी-अदरक की गुनगुनी हर्बल चाय",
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
        hi: "सबसे आसान तरीका WhatsApp (+91 98765 43210) या हमारा बुकिंग फॉर्म है, जो आपकी चुनी हुई सेवा, तारीख और समय के साथ संदेश तैयार कर देता है। कमरा खाली होने पर आप सीधे आकर भी सत्र ले सकते हैं।",
      },
    },
    {
      id: "faq-2",
      question: {
        en: "Are male and female therapists available?",
        hi: "क्या पुरुष और महिला दोनों थेरेपिस्ट उपलब्ध हैं?",
      },
      answer: {
        en: "Yes. Following traditional Ayurvedic etiquette, male guests are attended by male therapists and female guests by female therapists. Private couple suites are also available.",
        hi: "जी हां। पारंपरिक नियमों के अनुसार पुरुष मेहमानों के लिए पुरुष थेरेपिस्ट और महिला मेहमानों के लिए महिला थेरेपिस्ट उपलब्ध हैं। निजी कपल कमरे भी मिलते हैं।",
      },
    },
    {
      id: "faq-3",
      question: {
        en: "Do I need to bring anything for my session?",
        hi: "क्या मुझे अपने साथ कुछ लाना होगा?",
      },
      answer: {
        en: "No. We provide freshly sanitized cotton wraps, disposable innerwear, herbal bath powder (Snana Churna), warm towels, and private shower facilities in every suite.",
        hi: "नहीं। हर कमरे में साफ सूती कपड़े, डिस्पोजेबल इनरवियर, हर्बल नहाने का पाउडर, गुनगुने तौलिये और निजी बाथरूम की सुविधा मौजूद रहती है।",
      },
    },
    {
      id: "faq-4",
      question: {
        en: "Is parking available near Plot 12, Zone-II, M.P. Nagar?",
        hi: "क्या एम.पी. नगर ज़ोन-2 में पार्किंग की सुविधा है?",
      },
      answer: {
        en: "Yes, dedicated two-wheeler and car parking is available right outside our Zone-II M.P. Nagar sanctuary, a 3-minute drive from Rani Kamalapati (Habibganj) Railway Station.",
        hi: "जी हां, एम.पी. नगर ज़ोन-2 में हमारे केंद्र के ठीक बाहर कार और दोपहिया वाहन पार्किंग की जगह है। यह रानी कमलापति रेलवे स्टेशन से केवल 3 मिनट की दूरी पर है।",
      },
    },
    {
      id: "faq-5",
      question: {
        en: "What should I avoid right before or after an Ayurvedic massage?",
        hi: "मालिश से पहले और बाद में किन बातों का ध्यान रखना चाहिए?",
      },
      answer: {
        en: "Avoid heavy meals 60–90 minutes prior to your therapy. Afterwards, rest for 20 minutes, drink warm water, and avoid cold drafts or chilled beverages for the rest of the day.",
        hi: "उपचार से 60 से 90 मिनट पहले भारी खाना न खाएं। सत्र के बाद 20 मिनट आराम करें, गुनगुना पानी पिएं और उस दिन बहुत ठंडी चीज़ें पीने या तेज़ ठंडी हवा से बचें।",
      },
    },
    {
      id: "faq-6",
      question: {
        en: "Can Ayurveda therapies replace my doctor's medical treatment?",
        hi: "क्या आयुर्वेदिक मालिश डॉक्टर के इलाज की जगह ले सकती है?",
      },
      answer: {
        en: "No. Our spa therapies are traditional wellness practices that support relaxation, circulation, and general balance. If you have an acute medical condition, recent surgery, fever, or pregnancy, please consult your physician first and inform our Vaidya.",
        hi: "नहीं। हमारे स्पा के उपचार आराम देने और सेहत में सहयोग करने के पारंपरिक तरीके हैं। अगर आपको कोई गंभीर बीमारी, हाल में हुई सर्जरी, बुखार या गर्भावस्था है, तो पहले अपने डॉक्टर से पूछें और हमारे वैद्य को जरूर बताएं।",
      },
    },
  ] as FaqItem[],
  nav: [
    { href: "/", hiHref: "/hi/", label: { en: "Home", hi: "होम" } },
    { href: "/services/", hiHref: "/hi/services/", label: { en: "Services", hi: "सेवाएं" } },
    { href: "/packages/", hiHref: "/hi/packages/", label: { en: "Packages", hi: "पैकेज" } },
    { href: "/therapists/", hiHref: "/therapists/", label: { en: "Therapists", hi: "थेरेपिस्ट" } },
    { href: "/about/", hiHref: "/hi/about/", label: { en: "About", hi: "हमारे बारे में" } },
    { href: "/blog/", hiHref: "/blog/", label: { en: "Journal", hi: "लेख" } },
    { href: "/contact/", hiHref: "/hi/contact/", label: { en: "Book", hi: "बुक करें" } },
  ],
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encoded}`;
}
