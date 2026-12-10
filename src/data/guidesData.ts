// src/data/guidesData.ts

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideArticle {
  slug: string;
  category: string;
  readTime: string;
  publishedDate: string;
  title: string;
  subtitle: string;
  description: string;
  keywords: string[];
  sections: GuideSection[];
}

export const GUIDES_DATA: GuideArticle[] = [
  {
    slug: "remington-gail-marathi-keyboard-complete-guide",
    category: "Keyboard Layout",
    readTime: "6 min read",
    publishedDate: "December 2026",
    title: "Remington GAIL मराठी कीबोर्ड लेआउट: जोडाक्षरे, रफार आणि अवघड अक्षरे टाईप करण्याची संपूर्ण पद्धत",
    subtitle: "MSCE GCC-TBC मराठी ३० आणि ४० WPM परीक्षेसाठी संपूर्ण की-मॅपिंग व अचूक टायपिंग नियम.",
    description:
      "Remington GAIL Marathi keyboard layout guide for GCC-TBC 30 & 40 WPM exam. Learn how to type Velanti, Rafaar, Paden Ra, and complex Jodakshare accurately.",
    keywords: [
      "Remington GAIL keyboard layout",
      "Marathi typing jodakshare",
      "GCC TBC Marathi typing keys",
      "Rafaar in Remington GAIL",
    ],
    sections: [
      {
        heading: "१. Remington GAIL लेआउट म्हणजे काय आणि तो का वापरला जातो?",
        paragraphs: [
          "महाराष्ट्र राज्य परीक्षा परिषद, पुणे (MSCE) मार्फत घेतल्या जाणाऱ्या शासकीय संगणक टायपिंग प्रमाणपत्र परीक्षेत (GCC-TBC) मराठी टायपिंगसाठी प्रामुख्याने Remington GAIL (Unicode Mangal Font) लेआउट वापरला जातो. हा लेआउट जुन्या कृतीदेव (Kruti Dev) टाईपरायटर कीबोर्डशी ९०% मिळताजुळता असल्यामुळे जुन्या टायपिस्टनाही सहज वापरता येतो.",
          "युनिकोड आधारित असल्यामुळे Remington GAIL मध्ये टाईप केलेला मजकूर कोणत्याही संगणकावर, मोबाईलवर किंवा सरकारी पोर्टलवर फॉन्ट न बदलता स्वच्छ दिसतो. मात्र, यात काही अक्षरे आणि मात्रा टाईप करण्याचा क्रम इंग्रजीपेक्षा वेगळा असतो.",
        ],
      },
      {
        heading: "२. पहिली वेलांटी (ि) आणि रफार (र्) टाईप करण्याचा अचूक नियम",
        paragraphs: [
          "मराठी टायपिंग शिकताना विद्यार्थ्यांच्या सर्वाधिक चुका पहिली वेलांटी आणि रफारमध्ये होतात. देवनागरी लिपीत उच्चार जरी 'कि' असा होत असला, तरी Remington GAIL मध्ये पहिली वेलांटी अक्षराच्या आधी टाईप करावी लागते.",
        ],
        bullets: [
          "पहिली वेलांटी (ि): ज्या अक्षराला पहिली वेलांटी द्यायची आहे, त्याच्या अगोदर 'f' की दाबा. उदाहरणार्थ: 'कि' साठी आधी 'f' आणि नंतर 'd' (क) दाबा.",
          "दुसरी वेलांटी (ी): अक्षर टाईप केल्यानंतर 'h' की दाबा. उदाहरणार्थ: 'की' साठी आधी 'd' (क) आणि नंतर 'h' दाबा.",
          "रफार (र्): रफार नेहमी ज्या अक्षरावर रफार द्यायचा आहे ते अक्षर आणि त्याचा काना/मात्रा पूर्ण टाईप केल्यानंतर 'Shift + Z' दाबून दिला जातो. उदाहरणार्थ: 'कार्य' साठी 'क + ा + य + Shift+Z' असा क्रम वापरा.",
          "पदेन र (्र - उदा. प्र, क्र, ग्र): मुख्य अक्षर टाईप केल्यानंतर लगेच लहान 'z' दाबा. उदाहरणार्थ: 'प्र' साठी 'प' (i) आणि नंतर 'z' दाबा.",
        ],
      },
      {
        heading: "३. परीक्षेत वारंवार येणारी महत्त्वाची जोडाक्षरे",
        paragraphs: [
          "शासकीय उताऱ्यांमध्ये प्रशासकीय आणि कायदेशीर शब्द जास्त असतात. खालील जोडाक्षरे हलंत ('Shift + =' म्हणजेच '+' चिन्ह) वापरून तयार केली जातात:",
        ],
        bullets: [
          "क्ष = क (d) + हलंत (+) + ष (Shift + ,)",
          "ज्ञ = ज (t) + हलंत (+) + ञ (Shift + })",
          "श्र = श (') + हलंत (+) + र (j)",
          "द्व = द (n) + हलंत (+) + व (o)",
          "द्य = द (n) + हलंत (+) + य (;)",
          "त्त = त (r) + हलंत (+) + त (r)",
        ],
      },
      {
        heading: "४. अचूकता वाढवण्यासाठी सराव पद्धत",
        paragraphs: [
          "दररोज मुख्य स्पीड टेस्ट देण्यापूर्वी फक्त १० मिनिटे कठीण जोडाक्षरांचा आणि विरामचिन्हांचा (पूर्णविरामासाठी '\\' आणि स्वल्पविरामासाठी ']') सराव करा. यामुळे प्रत्यक्ष परीक्षेत बोटे अडखळणार नाहीत आणि वेग आपोआप वाढेल.",
        ],
      },
    ],
  },
  {
    slug: "increase-typing-speed-30-to-40-wpm-30-days",
    category: "Speed Strategy",
    readTime: "7 min read",
    publishedDate: "December 2026",
    title: "टायपिंग स्पीड ३० वरून ४० WPM वर कसा न्यावा? ३० दिवसांचे वैज्ञानिक सराव वेळापत्रक",
    subtitle: "वेग वाढवताना होणाऱ्या चुका टाळून ९६%+ अचूकतेसह ४० WPM वेग गाठण्याचे तंत्र.",
    description:
      "Learn how to increase your English and Marathi typing speed from 30 WPM to 40 WPM in 30 days with a structured daily practice timetable and finger posture tips.",
    keywords: [
      "increase typing speed 30 to 40 wpm",
      "GCC TBC 40 WPM tips",
      "Marathi 40 WPM speed strategy",
      "touch typing practice plan",
    ],
    sections: [
      {
        heading: "१. वेग ३० WPM वर का अडकतो? (Speed Plateau चे कारण)",
        paragraphs: [
          "अनेक विद्यार्थी २० ते ३० WPM वेग सहज गाठतात, परंतु त्यानंतर त्यांचा वेग पुढे जात नाही. याचे मुख्य कारण म्हणजे प्रत्येक अक्षर स्वतंत्रपणे पाहून टाईप करण्याची सवय. ३० WPM वेगासाठी मिनिटाला १५० की-स्ट्रोक्स पुरेसे असतात, पण ४० WPM वेगासाठी मिनिटाला २०० पेक्षा जास्त की-स्ट्रोक्स म्हणजेच दर सेकंदाला सुमारे ३.५ कीज दाबणे आवश्यक असते.",
          "हा वेग गाठण्यासाठी डोळ्यांनी पूर्ण शब्द एकत्र वाचणे (Word Recognition) आणि बोटांनी तो शब्द एकाच लयीत टाईप करणे गरजेचे असते.",
        ],
      },
      {
        heading: "२. ३० दिवसांचे टप्प्याटप्प्याने वेळापत्रक (Daily 90 Minutes Plan)",
        paragraphs: [
          "जर तुमच्याकडे परीक्षेसाठी एक महिना शिल्लक असेल, तर दररोज किमान ९० मिनिटे खालीलप्रमाणे विभागून सराव करा:",
        ],
        bullets: [
          "पहिला आठवडा (दिवस १ ते ७ - अचूकता आणि लय): वेगाचा विचार न करता ९८% अचूकतेवर लक्ष द्या. वारंवार येणारे लहान शब्द (उदा. आणि, मध्ये, शासन, विभाग, the, and, that, with) न थांबता टाईप करा.",
          "दुसरा आठवडा (दिवस ८ ते १५ - कठीण कीज आणि Shift सराव): ज्या अक्षरांवर तुमच्या सर्वाधिक चुका होतात (Weak Keys), त्यांचा स्वतंत्र सराव करा. अंकांची ओळ (Number Row) आणि विरामचिन्हे न पाहता दाबण्याचा सराव करा.",
          "तिसरा आठवडा (दिवस १६ ते २३ - १० मिनिटांचे स्टॅमिना राउंड्स): परीक्षेत ७ मिनिटांचा उतारा असतो, पण सरावात १० मिनिटांचा टायमर लावून सराव करा. यामुळे ७ मिनिटांच्या परीक्षेत हाताला थकवा जाणवणार नाही.",
          "चौथा आठवडा (दिवस २४ ते ३० - परीक्षा हॉल सिम्युलेशन): दररोज सकाळी व संध्याकाळी प्रत्येकी दोन अधिकृत ७ मिनिटांच्या स्पीड टेस्ट द्या आणि प्रत्येक चाचणीनंतर Mistake Review मध्ये चुका तपासा.",
        ],
      },
      {
        heading: "३. Backspace चा वापर कमी करण्याचे महत्त्व",
        paragraphs: [
          "एकदा Backspace दाबून चूक दुरुस्त करण्यात किमान ३ की-स्ट्रोक्सचा वेळ वाया जातो. जर तुम्ही ७ मिनिटांच्या चाचणीत २० वेळा Backspace वापरले, तर तुमचा वेग थेट ५ ते ६ WPM ने खाली येतो. त्यामुळे घाईत चुकीचे शब्द टाईप करून नंतर दुरुस्त करण्यापेक्षा, किंचित संथ पण अचूक लयीत टायपिंग केल्यास अंतिम निकाल नेहमीच जास्त चांगला येतो.",
        ],
      },
    ],
  },
  {
    slug: "mpsc-clerk-tax-assistant-typing-skill-test-guide",
    category: "Government Exams",
    readTime: "6 min read",
    publishedDate: "December 2026",
    title: "MPSC लिपिक-टंकलेखक व कर सहाय्यक टायपिंग स्किल टेस्ट: पात्रता, प्रमाणपत्र आणि नियम",
    subtitle: "महाराष्ट्र लोकसेवा आयोग (MPSC) व सरळसेवा भरतीमधील टायपिंग चाचणीची संपूर्ण माहिती.",
    description:
      "Complete guide to MPSC Clerk-Typist and Tax Assistant typing skill test rules, required GCC-TBC certificates, key depressions, and error allowance.",
    keywords: [
      "MPSC clerk typing test rules",
      "MPSC tax assistant typing skill test",
      "GCC TBC certificate for MPSC",
      "Maharashtra government typing exam",
    ],
    sections: [
      {
        heading: "१. MPSC आणि सरळसेवा भरतीसाठी कोणते टायपिंग प्रमाणपत्र लागते?",
        paragraphs: [
          "महाराष्ट्र शासनाच्या सामान्य प्रशासन विभागाच्या (GAD) निर्णयानुसार, गट-क (Group-C) संवर्गातील लिपिक-टंकलेखक (Clerk-Typist), कर सहाय्यक (Tax Assistant), दुय्यम निरीक्षक व विविध महामंडळांतील लिपिक पदांसाठी महाराष्ट्र राज्य परीक्षा परिषद, पुणे (MSCE) चे GCC-TBC प्रमाणपत्र ग्राह्य धरले जाते.",
          "मराठी पदांसाठी मराठी ३० WPM आणि इंग्रजी पदांसाठी इंग्रजी ४० WPM चे प्रमाणपत्र अर्जाच्या अंतिम तारखेपर्यंत उमेदवाराकडे असणे आवश्यक असते.",
        ],
      },
      {
        heading: "२. MPSC मुख्य परीक्षेनंतर होणारी कौशल्य चाचणी (Skill Test)",
        paragraphs: [
          "केवळ GCC-TBC प्रमाणपत्र असणे पुरेसे नसून, MPSC मुख्य परीक्षेत पात्र ठरलेल्या उमेदवारांची प्रत्यक्ष टायपिंग कौशल्य चाचणी (Typing Skill Test) घेतली जाते. ही चाचणी केवळ पात्रता स्वरूपाची (Qualifying Nature) असते, परंतु ती उत्तीर्ण झाल्याशिवाय अंतिम निवड यादीत नाव येत नाही.",
        ],
        bullets: [
          "मराठी टायपिंग चाचणी: ३० शब्द प्रति मिनिट (सुमारे १५०० की-डिप्रेशन्स १० मिनिटांत) — Remington GAIL / Inscript लेआउट.",
          "इंग्रजी टायपिंग चाचणी: ४० शब्द प्रति मिनिट (सुमारे २००० की-डिप्रेशन्स १० मिनिटांत) — मानक QWERTY कीबोर्ड.",
          "चुकांची सवलत: आयोगाच्या नियमांनुसार ठराविक टक्केवारीपर्यंत (सामान्यतः ५% ते ७% दरम्यान, जाहिरातीतील अटींनुसार) चुकांना सूट असते; त्यापेक्षा जास्त चुका झाल्यास उमेदवार अपात्र ठरतो.",
        ],
      },
      {
        heading: "३. सराव करताना कोणत्या गोष्टींची काळजी घ्यावी?",
        paragraphs: [
          "MPSC स्किल टेस्टमध्ये प्रशासकीय परिपत्रके, शासकीय योजना आणि वर्तमानपत्रांतील संपादकीय उताऱ्यांसारखा मजकूर दिला जातो. त्यामुळे केवळ सोपे शब्द न टाईप करता आकडे, कंस, विरामचिन्हे आणि मोठे जोडशब्द असलेल्या उताऱ्यांचा सराव करणे अत्यंत फायदेशीर ठरते.",
        ],
      },
    ],
  },
  {
    slug: "gcc-tbc-objective-mcq-exam-syllabus-preparation",
    category: "Section-A MCQs",
    readTime: "5 min read",
    publishedDate: "December 2026",
    title: "GCC-TBC विभाग-अ (Objective MCQ) परीक्षेचा अभ्यासक्रम आणि २५ पैकी २२+ गुण मिळवण्याची पद्धत",
    subtitle: "MS Word, Excel, PowerPoint, Windows आणि Internet वरील महत्त्वाच्या प्रश्नांचे विश्लेषण.",
    description:
      "Detailed syllabus and preparation strategy for GCC-TBC Section-A Objective MCQ test (25 marks). Cover MS Office, Windows, and Internet fundamentals.",
    keywords: [
      "GCC TBC MCQ questions",
      "GCC TBC objective syllabus",
      "MSCE typing computer MCQ",
      "GCC TBC section A passing marks",
    ],
    sections: [
      {
        heading: "१. विभाग-अ (Objective Section) का महत्त्वाचा आहे?",
        paragraphs: [
          "अनेक विद्यार्थी केवळ टायपिंग वेगावर लक्ष केंद्रित करतात आणि २५ गुणांच्या वस्तुनिष्ठ (Objective MCQ) विभागाकडे दुर्लक्ष करतात. परंतु GCC-TBC नियमांनुसार या विभागात २५ पैकी किमान १० गुण मिळवणे अनिवार्य आहे. जर एखाद्या उमेदवाराला टायपिंगमध्ये पूर्ण गुण मिळाले पण MCQ मध्ये ९ गुण मिळाले, तर तो संपूर्ण परीक्षेत अनुत्तीर्ण ठरतो.",
          "याउलट, थोडा अभ्यास केल्यास या विभागात २५ पैकी २२ ते २४ गुण सहज मिळवता येतात, ज्यामुळे तुमचा एकूण शेकडा गुण (Percentage & Grade) खूप सुधारतो.",
        ],
      },
      {
        heading: "२. परीक्षेत विचारले जाणारे प्रमुख ५ घटक",
        paragraphs: [
          "MSCE पुणे ने निर्धारित केलेल्या अभ्यासक्रमानुसार खालील ५ विषयांवर प्रत्येकी ४ ते ६ प्रश्न विचारले जातात:",
        ],
        bullets: [
          "संगणकाची मूलभूत ओळख (Computer Fundamentals): Input/Output डिव्हाइसेस, Memory (RAM, ROM, Cache), CPU चे भाग आणि Operating System ची कार्ये.",
          "Windows Operating System: File Explorer शॉर्टकट्स, Control Panel, Taskbar, Recycle Bin, आणि फाईल एक्स्टेंशन्स (.docx, .xlsx, .pptx, .pdf).",
          "Microsoft Word: Home, Insert, Page Layout टॅबमधील टूल्स, Mail Merge, Header & Footer, आणि महत्त्वाचे शॉर्टकट्स (Ctrl+H, Ctrl+Shift+>, Ctrl+E इ.).",
          "Microsoft Excel: Cell, Row, Column, प्राथमिक फॉर्म्युले (SUM, AVERAGE, COUNT, MAX, MIN), आणि चार्ट्सचे प्रकार.",
          "Microsoft PowerPoint व Internet: Slide Transition, Animation, Browser, Search Engine, Email (CC, BCC), आणि Cyber Security मूलतत्त्वे.",
        ],
      },
      {
        heading: "३. सराव कसा करावा?",
        paragraphs: [
          "आमच्या पोर्टलवरील MCQ Practice विभागात मागील परीक्षांमध्ये विचारलेले १,००० हून अधिक प्रश्न मराठी आणि इंग्रजी दोन्ही भाषांमध्ये उपलब्ध आहेत. दररोज २५ प्रश्नांची एक चाचणी सोडवल्यास अवघ्या १० दिवसांत तुमचा संपूर्ण अभ्यासक्रम पक्का होईल.",
        ],
      },
    ],
  },
  {
    slug: "common-mistakes-in-gcc-tbc-typing-exam",
    category: "Exam Tips",
    readTime: "5 min read",
    publishedDate: "December 2026",
    title: "GCC-TBC परीक्षेत १६ पेक्षा कमी गुण का मिळतात? विद्यार्थ्यांच्या १० सामान्य चुका आणि उपाय",
    subtitle: "वेग असूनही नापास होण्यामागील तांत्रिक व मानसिक कारणे टाळण्यासाठी मार्गदर्शक.",
    description:
      "Discover the 10 most common mistakes students make in the GCC-TBC typing speed test that lead to scoring below 16 marks, and how to fix them.",
    keywords: [
      "GCC TBC common mistakes",
      "why students fail in GCC TBC typing",
      "GCC TBC 16 marks rule",
      "typing exam error reduction",
    ],
    sections: [
      {
        heading: "१. ओळ वगळणे किंवा एकच ओळ दोनदा टाईप करणे (Line Skipping)",
        paragraphs: [
          "स्पीड टेस्टमधील ही सर्वात महागडी चूक आहे. जर तुम्ही नजर चुकून उताऱ्यातील एखादी ओळ गाळली (Omission), तर त्या ओळीतील सर्व १० ते १२ शब्दांचे थेट गुण वजा होतात. तसेच, पुढच्या सर्व शब्दांचा क्रम चुकल्यास सॉफ्टवेअर पुढील शब्दांनाही चूक धरू शकते. त्यामुळे डाव्या बाजूच्या उताऱ्यावर सतत नजर ठेवून शांतपणे पुढे जा.",
        ],
      },
      {
        heading: "२. परिच्छेदासाठी (Paragraph) चुकीची की वापरणे",
        paragraphs: [
          "अनेक विद्यार्थी नवीन परिच्छेद सुरू करताना ५ वेळा Spacebar दाबतात. परीक्षेच्या नियमांनुसार नवीन परिच्छेद सुरू करण्यासाठी Enter दाबल्यानंतर फक्त एकदाच 'Tab' की दाबणे योग्य असते.",
        ],
      },
      {
        heading: "३. परीक्षेच्या दिवशी होणाऱ्या इतर टाळता येण्याजोग्या चुका",
        paragraphs: [
          "खालील छोट्या गोष्टींकडे लक्ष दिल्यास तुमचे ५ ते ८ गुण सहज वाचू शकतात:",
        ],
        bullets: [
          "परीक्षा सुरू होण्यापूर्वी मिळणाऱ्या डेमो वेळेत कीबोर्डच्या सर्व कीज (विशेषतः Shift, Backspace, Spacebar आणि Enter) नीट चालतात का ते तपासून पहा.",
          "Caps Lock किंवा Num Lock चुकून चालू राहणार नाही याची खात्री करा.",
          "मराठीत पहिली वेलांटी अक्षरानंतर दाबण्याची चूक करू नका; ती नेहमी अक्षराच्या आधी दाबा.",
          "शेवटच्या ३० सेकंदांत उताऱ्यातील एखादे अपूर्ण वाक्य अर्धवट सोडू नका; चालू शब्द पूर्ण करा.",
          "दुसऱ्या उमेदवाराच्या कीबोर्डचा आवाज ऐकून घाबरून जाऊ नका—तुमच्या स्वतःच्या नैसर्गिक लयीत टाईप करा.",
        ],
      },
    ],
  },
  {
    slug: "gcc-tbc-letter-statement-email-section-b-guide",
    category: "Section-B Guide",
    readTime: "6 min read",
    publishedDate: "December 2026",
    title: "GCC-TBC विभाग-ब (Email, Letter व Statement) ३५ गुणांची तयारी कशी करावी?",
    subtitle: "व्यावसायिक पत्रलेखन, ई-मेल फॉरमॅटिंग आणि एक्सेल स्टेटमेंटमध्ये पैकीच्या पैकी गुण मिळवण्याच्या टिप्स.",
    description:
      "Learn how to score maximum marks in GCC-TBC Section-B (35 marks) covering Official Letter formatting, Email writing, and Excel Statement creation.",
    keywords: [
      "GCC TBC Section B guide",
      "GCC TBC letter formatting rules",
      "GCC TBC statement excel tips",
      "MSCE typing 35 marks section",
    ],
    sections: [
      {
        heading: "१. विभाग-ब ची रचना आणि गुणांचे विभाजन (३५ गुण)",
        paragraphs: [
          "GCC-TBC परीक्षेत विभाग-ब ला एकूण ३५ गुण असतात आणि त्यासाठी ४० मिनिटांचा वेळ दिला जातो. यामध्ये उत्तीर्ण होण्यासाठी किमान १४ गुण मिळवणे बंधनकारक आहे. ३० WPM आणि ४० WPM परीक्षेनुसार प्रश्नांचे स्वरूप थोडे बदलते:",
        ],
        bullets: [
          "३० WPM परीक्षेसाठी: व्यावसायिक पत्रलेखन (Business/Official Letter - २० गुण) आणि स्टेटमेंट (Statement - १५ गुण).",
          "४० WPM परीक्षेसाठी: ई-मेल लेखन (Email - १५ गुण) आणि पत्रलेखन किंवा स्टेटमेंट (२० गुण).",
        ],
      },
      {
        heading: "२. पत्रलेखन (Letter) आणि ई-मेलमध्ये गुण कुठे मिळतात?",
        paragraphs: [
          "पत्रलेखनात केवळ मजकूर टाईप करणे महत्त्वाचे नसून त्याचे फॉरमॅटिंग (Alignment, Bold, Underline, Spacing) तंतोतंत नमुन्याप्रमाणे असणे आवश्यक असते. पत्राचा मथळा (Heading), दिनांक, संदर्भ, विषय (Subject - नेहमी Bold आणि Center/Indent नियमाप्रमाणे), मुख्य मजकूर आणि शेवटी स्वाक्षरी ब्लॉक या प्रत्येक घटकाला स्वतंत्र गुण असतात.",
        ],
      },
      {
        heading: "३. स्टेटमेंट (Statement) तयार करताना लक्षात ठेवण्याच्या गोष्टी",
        paragraphs: [
          "स्टेटमेंटमध्ये तक्ता (Table) तयार करून आकडेवारी अचूक भरायची असते. तक्त्याचे हेडिंग्ज Bold आणि Center Align करा, संख्या नेहमी Right Align ठेवा आणि रकान्यांची रुंदी (Column Width) अशी ठेवा की कोणताही शब्द किंवा आकडा दोन ओळींत तुटणार नाही.",
        ],
      },
    ],
  },
];