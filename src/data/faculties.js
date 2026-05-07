// ─────────────────────────────────────────────────────────────────────────────
// JUST FACULTIES DATA
// Edit this file to update faculty info, programs, careers, etc.
// ─────────────────────────────────────────────────────────────────────────────

export const faculties = [
  {
    id: "cit",
    name: "Computer & Information Technology",
    short: "Computer & IT",
    icon: "💻",
    color: "#1a4fa0",
    accent: "#4c9be8",
    tag: "STEM",
    link: "https://cit.just.edu.so",
    desc:
      "Build your future in computing with JUST's applied IT degrees for software, networking, and digital media.",
    duration: "4 years",
    programs: [
      "BSc Computer Applications",
      "BSc Computer Networking & Security",
      "BSc Computer Multimedia",
    ],
    careers: [
      "Software Developer",
      "Network Engineer",
      "Multimedia Designer",
      "Systems Analyst",
      "IT Consultant",
    ],
    // Scoring weights — higher = stronger match for this faculty
    scores: { tech: 4, math: 3, science: 1, business: 1, social: 0, arts: 0 },
  },
  {
    id: "eng",
    name: "Engineering",
    short: "Engineering",
    icon: "⚙️",
    color: "#7a3500",
    accent: "#e07c3b",
    tag: "STEM",
    link: "https://eng.just.edu.so",
    desc:
      "Prepare for leadership in infrastructure, biomedical systems, and electrical engineering through JUST's rigorous applied programs.",
    duration: "5 years",
    programs: [
      "BSc Civil Engineering",
      "BSc Biomedical Engineering",
      "BSc Electrical Engineering",
    ],
    careers: [
      "Civil Engineer",
      "Biomedical Engineer",
      "Electrical Engineer",
      "Project Engineer",
      "Construction Manager",
    ],
    scores: { tech: 3, math: 4, science: 2, business: 0, social: 0, arts: 1 },
  },
  {
    id: "mhs",
    name: "Medicine & Health Sciences",
    short: "Medicine",
    icon: "⚕️",
    color: "#0d6e4a",
    accent: "#2dba8a",
    tag: "Health",
    link: "https://mhs.just.edu.so",
    desc:
      "Prepare for clinical practice and public health roles with JUST's health science programs that serve Somali communities.",
    duration: "6 years",
    programs: [
      "MBBS Medicine & General Surgery",
      "BSc Nursing",
      "BSc Public Health",
      "BSc Midwifery",
      "BSc Medical Laboratory Science",
    ],
    careers: [
      "Medical Doctor",
      "Nurse",
      "Public Health Officer",
      "Midwife",
      "Laboratory Scientist",
    ],
    scores: { tech: 0, math: 2, science: 5, business: 0, social: 2, arts: 0 },
  },
  {
    id: "ecom",
    name: "Economics & Management",
    short: "Economics",
    icon: "📊",
    color: "#5a0066",
    accent: "#b040cc",
    tag: "Business",
    link: "https://ecom.just.edu.so",
    desc:
      "Build business expertise in economics, finance, accounting, and public administration to strengthen Somalia's growing economy.",
    duration: "4 years",
    programs: [
      "BSc Economics",
      "BSc Banking & Finance",
      "BSc Accounting & Finance",
      "BSc Public Administration",
      "BBA Business Administration",
    ],
    careers: [
      "Economist",
      "Financial Analyst",
      "Accountant",
      "Business Manager",
      "Public Administrator",
    ],
    scores: { tech: 1, math: 3, science: 0, business: 5, social: 1, arts: 0 },
  },
  {
    id: "vas",
    name: "Veterinary & Agricultural Sciences",
    short: "Agriculture",
    icon: "🌱",
    color: "#1a5c00",
    accent: "#5cb85c",
    tag: "Health",
    link: "https://www.just.edu.so/academics/undergraduate",
    desc:
      "Develop food security solutions and sustainable agriculture for Somalia's communities and future.",
    duration: "5 years",
    programs: [
      "BSc Veterinary Medicine",
      "BSc Agriculture",
      "BSc Food Science & Technology",
      "BSc Animal Science",
    ],
    careers: [
      "Veterinarian",
      "Agricultural Officer",
      "Food Technologist",
      "Animal Scientist",
      "Environmental Scientist",
    ],
    scores: { tech: 0, math: 1, science: 4, business: 1, social: 2, arts: 0 },
  },
  {
    id: "edu",
    name: "Education",
    short: "Education",
    icon: "📚",
    color: "#8b3a00",
    accent: "#d4873b",
    tag: "Social",
    link: "https://www.just.edu.so/academics/undergraduate",
    desc:
      "Shape the next generation as a skilled, inspiring teacher or educational leader in Somalia.",
    duration: "4 years",
    programs: [
      "BEd Primary Education",
      "BEd Secondary Education",
      "BEd Educational Leadership",
      "BEd Special Education",
    ],
    careers: [
      "Teacher",
      "School Principal",
      "Curriculum Designer",
      "Education Officer",
      "NGO Education Advisor",
    ],
    scores: { tech: 0, math: 1, science: 1, business: 0, social: 4, arts: 3 },
  },
];

export const FILTER_TAGS = ["All", "STEM", "Health", "Business", "Social"];
