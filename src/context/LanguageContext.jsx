import { createContext, useContext, useState } from 'react';

// ─────────────────────────────────────────────────────────────────────────────
// ALL UI STRINGS — English (en) and Somali (so)
// Add/edit translations here
// ─────────────────────────────────────────────────────────────────────────────
export const translations = {
  en: {
    // Navbar
    home: 'Home',
    takeQuiz: 'Take Quiz',
    faculties: 'Faculties',
    discoverNav: 'Discover',

    // Discover (interactive explorer)
    discoverBadge: 'Interactive',
    discoverHeroTitle: 'Shape your match',
    discoverHeroHighlight: 'in real time',
    discoverHeroSub:
      'Tune what excites you — we rank JUST faculties instantly, and you can compare two programs side by side before taking the full quiz.',
    discoverSlidersTitle: 'What pulls you in?',
    discoverSlidersHint: 'Set each strength from 0 to 5. Rankings use the same signals as the path quiz.',
    dim_tech: 'Technology & computing',
    dim_math: 'Mathematics & logic',
    dim_science: 'Sciences & medicine',
    dim_business: 'Business & leadership',
    dim_social: 'People & communities',
    dim_arts: 'Arts & education',
    discoverLiveTitle: 'Live faculty match',
    discoverLiveSub: 'Your top three picks update as you move the sliders.',
    discoverEmptyRank: 'Move at least one slider above zero to see a live ranking.',
    discoverTapHint: 'Tap a row to open full faculty details.',
    discoverCompareTitle: 'Compare two faculties',
    discoverCompareSub: 'Choose two different schools to see duration, scale, and a quick summary.',
    discoverSelectA: 'First faculty',
    discoverSelectB: 'Second faculty',
    discoverSelectPlaceholder: 'Choose…',
    discoverPrograms: 'Programs listed',
    discoverCareers: 'Career paths',
    discoverShuffle: 'Surprise me',
    discoverReset: 'Reset sliders',
    discoverOpenQuiz: 'Full quiz for accuracy →',
    discoverOpenBrowse: 'Browse all faculties →',
    discoverViewDetails: 'View full details →',
    discoverCompareEmpty: 'Pick two different faculties to see a side-by-side snapshot.',

    // Hero
    heroTitle: 'Find Your',
    heroHighlight: 'Future Path',
    heroSub: "Not sure which faculty to choose? Answer 8 questions and we'll match you with the right program at JUST — tailored to your strengths and goals.",
    startQuiz: 'Start the Quiz →',
    browseFaculties: 'Browse Faculties',

    // Stats
    studentsEnrolled: 'Students enrolled',
    justFaculties: 'JUST Faculties',
    quizQuestions: 'Quiz questions',
    estMogadishu: 'Est. Mogadishu',

    // How it works
    howItWorks: 'How it works',
    threeSteps: 'Three steps to your faculty',
    step1Title: 'Answer 8 questions',
    step1Desc: 'Tell us about your interests, strengths, and career goals. It only takes 3 minutes.',
    step2Title: 'Get your match',
    step2Desc: "We analyze your answers against JUST's 6 faculties and recommend your best fit.",
    step3Title: 'Explore & apply',
    step3Desc: 'View full faculty details, programs, and career paths — then apply with confidence.',

    // Faculty preview
    academicPrograms: 'Academic programs',
    sixFaculties: '6 Faculties at JUST',

    // CTA
    readyTitle: 'Ready to find your path?',
    readySub: 'Join thousands of students who chose JUST for a world-class education in Mogadishu.',
    takeFreeQuiz: 'Take the Free Quiz →',

    // Browse
    browsePage: 'Browse Faculties',
    browseSub: 'Explore all 6 undergraduate faculties at JUST and find your perfect match.',
    searchPlaceholder: 'Search faculties, programs, careers…',
    programs: 'programs',
    viewDetails: 'View details →',
    noResults: 'No faculties match your search.',
    clearSearch: 'Clear search',

    // Quiz
    question: 'Question',
    of: 'of',
    back: '← Back',
    next: 'Next →',
    seeResult: 'See my result →',
    resumeBanner: '🔖 You have a quiz in progress.',
    resumeBtn: 'Resume',
    startFresh: 'Start fresh',

    // Result
    bestMatch: 'Your best match at JUST',
    viewFacultyDetails: 'View Faculty Details',
    retakeQuiz: 'Retake Quiz',
    careerPaths: 'Career paths in',
    programsOffered: 'Programs offered',
    alsoConsider: 'Also consider',
    match: 'Match',
    readyToJoin: 'Ready to join JUST?',
    readyToJoinSub: 'Apply now and start your journey at Jamhuriya University of Science and Technology.',
    applyToJust: 'Apply to JUST →',
    matchScores: 'How you matched each faculty',
    shareResult: 'Share Result',
    downloadResult: 'Download PDF',
    copied: 'Copied!',

    // Modal
    duration: 'Duration',
    visitFaculty: 'Visit Faculty Website →',

    // Footer
    builtFor: 'Built for',

    // Filter tags
    all: 'All',

    // Chatbot
    chatTitle: 'FuturePath Assistant',
    chatOpen: 'Open chat assistant',
    chatClose: 'Close chat',
    chatClear: 'Clear chat',
    chatSend: 'Send',
    chatPlaceholder: 'Ask about faculties, programs, careers…',
    chatWelcome:
      "Hi! I'm your FuturePath guide for JUST. Ask me about any faculty, program, or how to choose your path.",
    chatPoweredAI: 'Powered by AI',
    chatPoweredLocal: 'Smart guide (add API key for full AI)',
    chatError: 'Could not reach AI. Please try again.',
    chatErrorFallback:
      "Sorry, I couldn't connect to the AI service. Here's a tip: use the **Quiz** or **Browse** pages, or ask about a specific faculty like Medicine or Computer & IT.",
    chatSuggestions: [
      'Which faculty fits me?',
      'Tell me about Medicine',
      'Computer & IT programs',
      'How do I apply?',
    ],
  },

  so: {
    // Navbar
    home: 'Guriga',
    takeQuiz: 'Qaado Imtixaanka',
    faculties: 'Kulliyadaha',
    discoverNav: 'Sahami',

    // Discover
    discoverBadge: 'Isdhexgal',
    discoverHeroTitle: 'Hagaaji ciyaarka',
    discoverHeroHighlight: 'waqtiga dhabta ah',
    discoverHeroSub:
      'Hagaaji waxa kuu xiisaha badan — waxaan si degdeg ah ugu kala horreynaynaa kulliyadaha JUST, waxaadna isbarbardhigi kartaa laba barnaamij ka hor intaadan qaadan imtixaanka buuxa.',
    discoverSlidersTitle: 'Maxaa kuu soo jiidanaya?',
    discoverSlidersHint: 'U deji xoogga 0 ilaa 5. Kala horreyntu waxay isticmaashaa calaamadaha la midka ah imtixaanka.',
    dim_tech: 'Teknoolojiyadda & kombiyuutarka',
    dim_math: 'Xisaabta & maanka',
    dim_science: 'Sayniska & caafimaadka',
    dim_business: 'Ganacsiga & hoggaanka',
    dim_social: 'Dadka & bulshada',
    dim_arts: 'Farshaxanka & waxbarashada',
    discoverLiveTitle: 'Ciyaarka kulliyadda tooska ah',
    discoverLiveSub: 'Saddexda ugu sareysa ayaa isbeddelaya markaad jiidato.',
    discoverEmptyRank: 'U jiid ugu yaraan hal jiidaha ka sarreeya eber si aad u aragto kala horreyn toos ah.',
    discoverTapHint: 'Taabo saf si aad u furto faahfaahinta kulliyadda.',
    discoverCompareTitle: 'Isbarbardhig laba kulliyadood',
    discoverCompareSub: 'Dooro laba kulliyadood oo kala duwan si aad u aragto isbarbardhigga.',
    discoverSelectA: 'Kulliyadda koowaad',
    discoverSelectB: 'Kulliyadda labaad',
    discoverSelectPlaceholder: 'Dooro…',
    discoverPrograms: 'Barnaamijyada',
    discoverCareers: 'Jidadka xirfadda',
    discoverShuffle: 'I yaabin',
    discoverReset: 'Celceli jiidayaasha',
    discoverOpenQuiz: 'Imtixaanka buuxa si sax ah →',
    discoverOpenBrowse: 'Dhammaan kulliyadaha →',
    discoverViewDetails: 'Arag faahfaahinta buuxa →',
    discoverCompareEmpty: 'Dooro laba kulliyadood oo kala duwan si aad u aragto isbarbardhigga.',

    // Hero
    heroTitle: 'Hel',
    heroHighlight: 'Dariiqdaada Mustaqbalka',
    heroSub: 'Ma hubo kulliyadda aad dooranayso? Jawaab 8 su\'aal oo aanu kuu raadin barnaamijka ku habboon ee JUST — ku salaysan xoogagaaga iyo ambacyadaada.',
    startQuiz: 'Bilow Imtixaanka →',
    browseFaculties: 'Fiiri Kulliyadaha',

    // Stats
    studentsEnrolled: 'Ardayda isdiiwaangelisay',
    justFaculties: 'Kulliyadaha JUST',
    quizQuestions: "Su'aalaha imtixaanka",
    estMogadishu: 'La aasaasay Muqdisho',

    // How it works
    howItWorks: 'Sida ay u shaqayso',
    threeSteps: 'Saddex tallaabo oo kulliyadaada',
    step1Title: 'Jawaab 8 su\'aal',
    step1Desc: 'Noo sheeg xiisahaaga, xoogagaaga, iyo yoolashaada. Waxay qaadataa 3 daqiiqo.',
    step2Title: 'Hel ciyaarhaagaada',
    step2Desc: "Waxaan falanqeynaa jawaabaahaaga oo ku salaysan 6-da kulliyadood ee JUST oo kuu xushineyno kan ugu habboon.",
    step3Title: 'Sahami & codso',
    step3Desc: 'Arag faahfaahinta kulliyadda, barnaamijyada, iyo jidadka xirfadda — kadibna codsiga ku kalsoonaansho.',

    // Faculty preview
    academicPrograms: 'Barnaamijyada tacliinta',
    sixFaculties: '6 Kulliyadood oo JUST',

    // CTA
    readyTitle: 'Ma diyaar u tahay inaad heshid dariiqdaada?',
    readySub: 'Ku biir kumanaan ardayood oo doortay JUST si ay u helaan waxbarasho heer caalami ah oo Muqdisho.',
    takeFreeQuiz: 'Qaado Imtixaanka Bilaashka ah →',

    // Browse
    browsePage: 'Fiiri Kulliyadaha',
    browseSub: 'Sahami dhammaan 6-da kulliyadood ee JUST oo hel kan ku habboon.',
    searchPlaceholder: 'Raadi kulliyadaha, barnaamijyada, xirfadaha…',
    programs: 'barnaamij',
    viewDetails: 'Arag faahfaahinta →',
    noResults: 'Ma jiraan kulliyadaha ku habboon raadintaada.',
    clearSearch: 'Tirtir raadinta',

    // Quiz
    question: "Su'aal",
    of: 'ka',
    back: '← Dib u noqo',
    next: 'Xiga →',
    seeResult: 'Arag natiijtadayda →',
    resumeBanner: '🔖 Waxaad haysataa imtixaan socda.',
    resumeBtn: 'Soco',
    startFresh: 'Bilow cusub',

    // Result
    bestMatch: 'Kulliyadda ugu habboon ee JUST',
    viewFacultyDetails: 'Arag Faahfaahinta Kulliyadda',
    retakeQuiz: 'Ku celi Imtixaanka',
    careerPaths: 'Jidadka xirfadda ee',
    programsOffered: 'Barnaamijyada la bixinayo',
    alsoConsider: 'Sidoo kale fiiri',
    match: 'Ciyaarhaag',
    readyToJoin: 'Ma diyaar u tahay inaad ku biirto JUST?',
    readyToJoinSub: 'Codso hadda oo bilow safarkaaga Jaamacadda Jamhuuriyadda ee Sayniska iyo Tknoolajiyada.',
    applyToJust: 'Codsiga JUST →',
    matchScores: 'Sida aad u waafaqsantahay kulliyadda kasta',
    shareResult: 'La wadaag Natiijada',
    downloadResult: 'Soo dejiso PDF',
    copied: 'La koobiyeeyay!',

    // Modal
    duration: 'Muddada',
    visitFaculty: 'Booqo Websaydhka Kulliyadda →',

    // Footer
    builtFor: 'Loogu dhisay',

    // Filter tags
    all: 'Dhammaan',

    // Chatbot
    chatTitle: 'Kaaliyaha FuturePath',
    chatOpen: 'Fur sheekaysiga',
    chatClose: 'Xir sheekaysiga',
    chatClear: 'Tirtir sheekaysiga',
    chatSend: 'Dir',
    chatPlaceholder: 'Weydii kulliyadaha, barnaamijyada, xirfadaha…',
    chatWelcome:
      'Salaam! Waxaan ahay hagaha FuturePath ee JUST. I weydii kulliyad kasta, barnaamij, ama sida loo doorto dariiqaaga.',
    chatPoweredAI: 'AI ayaa shaqeeya',
    chatPoweredLocal: 'Hagaha caqliga leh (ku dar API key si aad u hesho AI buuxa)',
    chatError: 'AI lama gaarin. Fadlan isku day mar kale.',
    chatErrorFallback:
      'Waan ka xumahay, adeegga AI ma xirmo. Talo: isticmaal **Imtixaanka** ama **Fiiri Kulliyadaha**, ama weydii kulliyad gaar ah sida Caafimaadka ama Kombiyuutarka.',
    chatSuggestions: [
      'Kulliyaddee ii habboon?',
      'Ii sheeg caafimaadka',
      'Barnaamijyada IT',
      'Sidee ayaan u codsan karaa?',
    ],
  },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');
  const t = translations[lang];
  const toggle = () => setLang(l => (l === 'en' ? 'so' : 'en'));
  return (
    <LanguageContext.Provider value={{ lang, t, toggle }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}
