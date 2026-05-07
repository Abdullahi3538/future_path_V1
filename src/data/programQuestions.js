// ─────────────────────────────────────────────────────────────────────────────
// PROGRAM SELECTION QUIZ QUESTIONS
// Faculty-specific 3-question quiz to help students choose a program
// ─────────────────────────────────────────────────────────────────────────────

export const programQuestions = {
  cit: [
    {
      text: "What coding interests you most?",
      options: [
        { label: "Web & mobile applications", program: "BSc Computer Applications" },
        { label: "Network security & infrastructure", program: "BSc Computer Networking & Security" },
        { label: "Graphic design & multimedia", program: "BSc Computer Multimedia" },
      ],
    },
    {
      text: "How do you prefer to approach problems?",
      options: [
        { label: "Building user-facing software", program: "BSc Computer Applications" },
        { label: "Securing systems & networks", program: "BSc Computer Networking & Security" },
        { label: "Creating visual & interactive experiences", program: "BSc Computer Multimedia" },
      ],
    },
    {
      text: "What is your ideal career path?",
      options: [
        { label: "Software developer or IT consultant", program: "BSc Computer Applications" },
        { label: "Network engineer or cybersecurity expert", program: "BSc Computer Networking & Security" },
        { label: "Graphic designer or multimedia specialist", program: "BSc Computer Multimedia" },
      ],
    },
  ],

  eng: [
    {
      text: "Which engineering field excites you most?",
      options: [
        { label: "Building structures & infrastructure", program: "BSc Civil Engineering" },
        { label: "Biomedical devices & healthcare tech", program: "BSc Biomedical Engineering" },
        { label: "Power systems & electrical equipment", program: "BSc Electrical Engineering" },
      ],
    },
    {
      text: "What kind of projects would you like to work on?",
      options: [
        { label: "Roads, bridges, dams, buildings", program: "BSc Civil Engineering" },
        { label: "Medical equipment & health technology", program: "BSc Biomedical Engineering" },
        { label: "Electricity grids & renewable energy", program: "BSc Electrical Engineering" },
      ],
    },
    {
      text: "Which impact matters most to you?",
      options: [
        { label: "Developing Somalia's infrastructure", program: "BSc Civil Engineering" },
        { label: "Improving healthcare technology access", program: "BSc Biomedical Engineering" },
        { label: "Powering communities with electricity", program: "BSc Electrical Engineering" },
      ],
    },
  ],

  mhs: [
    {
      text: "Which healthcare role calls to you?",
      options: [
        { label: "Diagnosing & treating patients", program: "MBBS Medicine & General Surgery" },
        { label: "Providing direct patient care & support", program: "BSc Nursing" },
        { label: "Preventing disease & improving public health", program: "BSc Public Health" },
        { label: "Supporting mothers & newborns", program: "BSc Midwifery" },
        { label: "Running lab tests & diagnostics", program: "BSc Medical Laboratory Science" },
      ],
    },
    {
      text: "What type of work environment suits you best?",
      options: [
        { label: "Hospital ward or clinic", program: "MBBS Medicine & General Surgery" },
        { label: "Hospital, clinic, or patient bedside", program: "BSc Nursing" },
        { label: "Community health centers & programs", program: "BSc Public Health" },
        { label: "Maternity ward or birthing centers", program: "BSc Midwifery" },
        { label: "Hospital laboratory or testing facility", program: "BSc Medical Laboratory Science" },
      ],
    },
    {
      text: "Where do you see your impact?",
      options: [
        { label: "Diagnosing & treating complex cases", program: "MBBS Medicine & General Surgery" },
        { label: "Holistic patient care & comfort", program: "BSc Nursing" },
        { label: "Disease prevention & community wellness", program: "BSc Public Health" },
        { label: "Safe pregnancies & healthy births", program: "BSc Midwifery" },
        { label: "Accurate medical diagnosis & treatment", program: "BSc Medical Laboratory Science" },
      ],
    },
  ],

  ecom: [
    {
      text: "Which business area interests you most?",
      options: [
        { label: "Understanding economics & markets", program: "BSc Economics" },
        { label: "Managing money & investments", program: "BSc Banking & Finance" },
        { label: "Managing accounts & financial records", program: "BSc Accounting & Finance" },
        { label: "Government & civic administration", program: "BSc Public Administration" },
        { label: "Running businesses & operations", program: "BBA Business Administration" },
      ],
    },
    {
      text: "What skills do you want to master?",
      options: [
        { label: "Economic analysis & policy", program: "BSc Economics" },
        { label: "Banking systems & investment strategy", program: "BSc Banking & Finance" },
        { label: "Accounting & tax management", program: "BSc Accounting & Finance" },
        { label: "Public policy & governance", program: "BSc Public Administration" },
        { label: "Leadership & business strategy", program: "BBA Business Administration" },
      ],
    },
    {
      text: "How do you want to contribute to Somalia's economy?",
      options: [
        { label: "Shaping economic policy & growth", program: "BSc Economics" },
        { label: "Growing the financial sector", program: "BSc Banking & Finance" },
        { label: "Ensuring business financial integrity", program: "BSc Accounting & Finance" },
        { label: "Improving government & institutions", program: "BSc Public Administration" },
        { label: "Building successful companies", program: "BBA Business Administration" },
      ],
    },
  ],

  vas: [
    {
      text: "What aspect of veterinary or agriculture interests you?",
      options: [
        { label: "Animal health & veterinary care", program: "BSc Veterinary Medicine" },
        { label: "Crop production & farming systems", program: "BSc Agriculture" },
        { label: "Nutrition & food safety", program: "BSc Food Science & Technology" },
        { label: "Animal science & livestock", program: "BSc Animal Science" },
      ],
    },
    {
      text: "Where would you like to work?",
      options: [
        { label: "Veterinary clinics & animal care facilities", program: "BSc Veterinary Medicine" },
        { label: "Farms & agricultural extension centers", program: "BSc Agriculture" },
        { label: "Food production & processing plants", program: "BSc Food Science & Technology" },
        { label: "Ranches & livestock farms", program: "BSc Animal Science" },
      ],
    },
    {
      text: "What sustainable challenge excites you most?",
      options: [
        { label: "Protecting animal health in Somalia", program: "BSc Veterinary Medicine" },
        { label: "Increasing food production sustainably", program: "BSc Agriculture" },
        { label: "Making food safer & more nutritious", program: "BSc Food Science & Technology" },
        { label: "Improving livestock productivity", program: "BSc Animal Science" },
      ],
    },
  ],

  edu: [
    {
      text: "What education level interests you most?",
      options: [
        { label: "Teaching young children", program: "BEd Primary Education" },
        { label: "Teaching teenagers & young adults", program: "BEd Secondary Education" },
        { label: "Managing schools & educational systems", program: "BEd Educational Leadership" },
        { label: "Supporting students with special needs", program: "BEd Special Education" },
      ],
    },
    {
      text: "What type of teaching environment do you prefer?",
      options: [
        { label: "Early childhood & primary classrooms", program: "BEd Primary Education" },
        { label: "Subject-specific secondary classrooms", program: "BEd Secondary Education" },
        { label: "Leadership & administration roles", program: "BEd Educational Leadership" },
        { label: "Inclusive & supportive environments", program: "BEd Special Education" },
      ],
    },
    {
      text: "How do you want to impact education in Somalia?",
      options: [
        { label: "Building strong foundations for young learners", program: "BEd Primary Education" },
        { label: "Inspiring teenagers in their subject areas", program: "BEd Secondary Education" },
        { label: "Leading & transforming schools & systems", program: "BEd Educational Leadership" },
        { label: "Ensuring every student can succeed", program: "BEd Special Education" },
      ],
    },
  ],
};
