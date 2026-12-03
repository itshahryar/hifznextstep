export type Subject = "Mathematics" | "Sciences" | "English";

export type CoverTheme = "navy" | "emerald" | "teal";

export type CoverMotif = "compass" | "quill" | "atom";

export interface ChapterItem {
  number: string;
  title: string;
  pages: string;
}

export interface Book {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  subject: Subject;
  month: number;
  term: "Term 1 (Months 1–4)" | "Term 2 (Months 5–8)" | "Term 3 (Months 9–12)";
  author: string;
  authorId: string;
  pages: number;
  edition: string;
  isbn: string;
  level: string;
  theme: CoverTheme;
  motif: CoverMotif;
  coverImage: string;
  pdfUrl: string;
  description: string;
  outcomes: string[];
  chapters: ChapterItem[];
  sampleExcerpt: {
    chapterTitle: string;
    heading: string;
    paragraphs: string[];
    callout: string;
  };
}

export interface Author {
  id: string;
  name: string;
  title: string;
  credentials: string;
  specialty: string;
  initials: string;
  avatar: string;
  bio: string;
  booksCount: number;
  experience: string;
}

export interface TimelineMonth {
  month: number;
  label: string;
  phase:
    | "Phase I: Foundational Bridge"
    | "Phase II: Core Analytical"
    | "Phase III: Secondary Mastery";
  focus: string;
  milestones: string[];
  bookIds: string[];
}

export const SUBJECTS: Subject[] = ["Mathematics", "Sciences", "English"];

export const TERMS = [
  "Term 1 (Months 1–4)",
  "Term 2 (Months 5–8)",
  "Term 3 (Months 9–12)",
] as const;

export const AUTHORS: Author[] = [
  {
    id: "tariq-mahmood",
    name: "Prof. Tariq Mahmood",
    title: "Chair of Quantitative Bridge Studies",
    credentials: "M.Sc. Applied Mathematics, Hafiz-ul-Quran",
    specialty: "Bridge Mathematics",
    initials: "TM",
    avatar: "/avatars/tariq-mahmood.jpg",
    bio: "Having memorized the Quran at age 13 before completing his postgraduate degree in Applied Mathematics, Prof. Mahmood designs visual, intuition-first math curricula tailored for Huffaz.",
    booksCount: 1,
    experience: "16 Years Teaching",
  },
  {
    id: "salman-qureshi",
    name: "Dr. Salman Qureshi",
    title: "Lead Science Curriculum Architect",
    credentials: "Ph.D. Physics & Science Education",
    specialty: "Integrated Sciences",
    initials: "SQ",
    avatar: "/avatars/salman-qureshi.jpg",
    bio: "Former university lecturer dedicated to making laboratory sciences tactile, conceptual, and deeply connected to wonder and natural observation.",
    booksCount: 1,
    experience: "12 Years Teaching",
  },
  {
    id: "amina-siddiqui",
    name: "Dr. Amina Siddiqui",
    title: "Director of Academic English & Rhetoric",
    credentials: "Ph.D. Applied Linguistics, M.A. English Literature",
    specialty: "Academic English",
    initials: "AS",
    avatar: "/avatars/amina-siddiqui.jpg",
    bio: "Specializes in accelerated English acquisition for madrasa and Hifz graduates, bridging classical memory strengths with modern analytical reading and composition.",
    booksCount: 1,
    experience: "14 Years Teaching",
  },
];

export const BOOKS: Book[] = [
  {
    id: "math-01",
    code: "AHA-MTH-101",
    title: "Foundations of Quantitative Reasoning & Algebra",
    subtitle: "Bridge Mathematics: Number Systems, Ratios & Linear Equations",
    subject: "Mathematics",
    month: 1,
    term: "Term 1 (Months 1–4)",
    author: "Prof. Tariq Mahmood",
    authorId: "tariq-mahmood",
    pages: 214,
    edition: "2026 Bridge Edition",
    isbn: "978-1-960412-01-4",
    level: "Bridge Level I (Grade 6–8 Eq.)",
    theme: "navy",
    motif: "compass",
    coverImage: "/covers/maths.jpg",
    pdfUrl: "/pdfs/bridge-mathematics.pdf",
    description:
      "Designed specifically for recent Huffaz entering formal mathematics. Builds rock-solid fluency in integers, fractions, proportional reasoning, and algebraic expressions using structured memorization and visual models.",
    outcomes: [
      "Master operations with integers, fractions, decimals, and percentages without calculator reliance.",
      "Translate real-world word problems into balanced linear equations.",
      "Apply ratios, proportions, and unit rates to everyday quantitative scenarios.",
      "Develop structured mathematical notation and step-by-step proof habits.",
    ],
    chapters: [
      { number: "01", title: "Whole Numbers, Place Value & Mental Arithmetic", pages: "pp. 1–32" },
      { number: "02", title: "Integers, Number Lines & Directed Operations", pages: "pp. 33–64" },
      { number: "03", title: "Fractions, Decimals & Percentage Mastery", pages: "pp. 65–108" },
      { number: "04", title: "Ratios, Rates & Proportional Reasoning", pages: "pp. 109–148" },
      { number: "05", title: "Introduction to Variables & Algebraic Expressions", pages: "pp. 149–182" },
      { number: "06", title: "Solving One- & Two-Step Linear Equations", pages: "pp. 183–214" },
    ],
    sampleExcerpt: {
      chapterTitle: "Chapter 05 · Introduction to Variables & Algebraic Expressions",
      heading: "5.1 From Known Numbers to Unknown Quantities",
      paragraphs: [
        "Just as a Hafiz learns to recognize recurring patterns across surahs, mathematics asks us to recognize recurring numerical patterns and express them concisely. When a relationship holds true for every number, we represent the changing number with a symbol called a variable.",
        "Consider a simple balance scale. If one side holds an unknown weight x plus 4 kilograms, and the other side balances perfectly at 11 kilograms, the equality remains undisturbed only when x equals 7.",
      ],
      callout:
        "Key Principle (Al-Jabr): Whatever operation you perform on one side of an equation—addition, subtraction, multiplication, or division—must be mirrored identically on the other side to preserve balance.",
    },
  },
  {
    id: "sci-01",
    code: "AHA-SCI-102",
    title: "Principles of Matter, Energy & Living Systems",
    subtitle: "Bridge Sciences: Scientific Method, Cells & Physical Forces",
    subject: "Sciences",
    month: 2,
    term: "Term 1 (Months 1–4)",
    author: "Dr. Salman Qureshi",
    authorId: "salman-qureshi",
    pages: 232,
    edition: "2026 Bridge Edition",
    isbn: "978-1-960412-02-1",
    level: "Bridge Level I (Grade 6–8 Eq.)",
    theme: "teal",
    motif: "atom",
    coverImage: "/covers/science.jpg",
    pdfUrl: "/pdfs/integrated-sciences.pdf",
    description:
      "Introduces the scientific method, measurement units, atomic structure, cellular biology, and core physical forces through clear diagrams, observation labs, and reflective inquiry.",
    outcomes: [
      "Design simple controlled experiments using SI measurement units.",
      "Distinguish physical and chemical changes using particle theory.",
      "Compare plant and animal cell organelles and their metabolic roles.",
      "Analyze motion, forces, and conservation of energy in everyday systems.",
    ],
    chapters: [
      { number: "01", title: "The Scientific Method & SI Measurements", pages: "pp. 1–38" },
      { number: "02", title: "States of Matter & Particle Theory", pages: "pp. 39–82" },
      { number: "03", title: "Atoms, Elements & Simple Compounds", pages: "pp. 83–128" },
      { number: "04", title: "The Living Cell: Structure & Function", pages: "pp. 129–178" },
      { number: "05", title: "Forces, Motion & Forms of Energy", pages: "pp. 179–232" },
    ],
    sampleExcerpt: {
      chapterTitle: "Chapter 02 · States of Matter & Particle Theory",
      heading: "2.1 Why Solids Hold Shape While Gases Expand",
      paragraphs: [
        "All observable matter—from a drop of water to the iron nib of a pen—consists of microscopic particles in perpetual motion. The difference between solid, liquid, and gas lies not in the particles themselves, but in their kinetic energy and spacing.",
        "When thermal energy increases, particles vibrate faster until they overcome the attractive forces locking them into a rigid lattice.",
      ],
      callout:
        "Observation Lab: Record the temperature of crushed ice every 60 seconds as it melts. Notice why the thermometer pauses at 0°C during the phase change.",
    },
  },
  {
    id: "eng-01",
    code: "AHA-ENG-103",
    title: "Academic English & Structured Composition",
    subtitle: "Bridge English: Core Grammar, Vocabulary & Essay Craft",
    subject: "English",
    month: 3,
    term: "Term 1 (Months 1–4)",
    author: "Dr. Amina Siddiqui",
    authorId: "amina-siddiqui",
    pages: 196,
    edition: "2026 Bridge Edition",
    isbn: "978-1-960412-03-8",
    level: "Bridge Level I (Grade 6–8 Eq.)",
    theme: "emerald",
    motif: "quill",
    coverImage: "/covers/english.jpg",
    pdfUrl: "/pdfs/academic-english.pdf",
    description:
      "An accelerated English literacy course leveraging a Hafiz's disciplined memory for rapid vocabulary acquisition, sentence architecture, reading comprehension, and confident academic writing.",
    outcomes: [
      "Identify and construct all eight parts of speech and core sentence clauses accurately.",
      "Acquire 600+ high-frequency academic English words through root-pattern study.",
      "Compose clear, cohesive topic-sentence paragraphs and structured essays with evidence.",
    ],
    chapters: [
      { number: "01", title: "Sentence Architecture: Subjects, Predicates & Clauses", pages: "pp. 1–34" },
      { number: "02", title: "Tense Consistency & Active Voice", pages: "pp. 35–72" },
      { number: "03", title: "Academic Vocabulary & Latin/Greek Roots", pages: "pp. 73–112" },
      { number: "04", title: "Reading Comprehension & Main Idea Extraction", pages: "pp. 113–154" },
      { number: "05", title: "Crafting Structured Paragraphs & Essays", pages: "pp. 155–196" },
    ],
    sampleExcerpt: {
      chapterTitle: "Chapter 05 · Crafting Structured Paragraphs & Essays",
      heading: "5.2 The Three Pillars of a Cohesive Paragraph",
      paragraphs: [
        "Every strong academic paragraph functions like a well-built arch: it rests on a clear claim (the topic sentence), rises through concrete supporting details, and locks into place with a concluding synthesis.",
        "Avoid vague generalizations. Replace 'Books are very good for students' with 'Structured bridge textbooks accelerate conceptual mastery by connecting prior memory skills to new analytical frameworks.'",
      ],
      callout:
        "Writing Rule: One central idea per paragraph. Every subsequent sentence must either explain, illustrate, or prove that central idea.",
    },
  },
];

export const TIMELINE_MONTHS: TimelineMonth[] = [
  {
    month: 1,
    label: "Month 1",
    phase: "Phase I: Foundational Bridge",
    focus: "Quantitative Numeracy & Study Habits",
    milestones: ["Number systems & mental arithmetic", "Diagnostic placement & daily study cadence"],
    bookIds: ["math-01"],
  },
  {
    month: 2,
    label: "Month 2",
    phase: "Phase I: Foundational Bridge",
    focus: "Scientific Observation & Matter",
    milestones: ["SI units & controlled lab notebooks", "Particle theory & states of matter"],
    bookIds: ["sci-01"],
  },
  {
    month: 3,
    label: "Month 3",
    phase: "Phase I: Foundational Bridge",
    focus: "Academic English Foundations",
    milestones: ["Core grammar & 600-word root vocabulary", "Structured paragraph composition"],
    bookIds: ["eng-01"],
  },
  {
    month: 4,
    label: "Month 4",
    phase: "Phase I: Foundational Bridge",
    focus: "Term 1 Consolidation & Review",
    milestones: ["Fractions, ratios & cellular biology", "Term 1 comprehensive bridge assessment"],
    bookIds: ["math-01"],
  },
  {
    month: 5,
    label: "Month 5",
    phase: "Phase II: Core Analytical",
    focus: "Algebraic Expressions & Equations",
    milestones: ["Variables & linear equations", "Word problem translation"],
    bookIds: ["math-01"],
  },
  {
    month: 6,
    label: "Month 6",
    phase: "Phase II: Core Analytical",
    focus: "Atoms, Compounds & Lab Inquiry",
    milestones: ["Atomic structure & elements", "Experimental observation reports"],
    bookIds: ["sci-01"],
  },
  {
    month: 7,
    label: "Month 7",
    phase: "Phase II: Core Analytical",
    focus: "Reading Comprehension & Rhetoric",
    milestones: ["Main idea extraction & inference", "Evidence-based academic writing"],
    bookIds: ["eng-01"],
  },
  {
    month: 8,
    label: "Month 8",
    phase: "Phase II: Core Analytical",
    focus: "Term 2 Integrated Assessment",
    milestones: ["Cross-subject problem solving", "Term 2 oral & written showcase"],
    bookIds: ["eng-01"],
  },
  {
    month: 9,
    label: "Month 9",
    phase: "Phase III: Secondary Mastery",
    focus: "Forces, Motion & Energy",
    milestones: ["Kinematics & physical laws", "Energy conservation models"],
    bookIds: ["sci-01"],
  },
  {
    month: 10,
    label: "Month 10",
    phase: "Phase III: Secondary Mastery",
    focus: "Multi-Step Problem Solving",
    milestones: ["Proportional reasoning mastery", "Timed quantitative drills"],
    bookIds: ["math-01"],
  },
  {
    month: 11,
    label: "Month 11",
    phase: "Phase III: Secondary Mastery",
    focus: "Structured Essay Mastery",
    milestones: ["Multi-paragraph expository essays", "Revision, editing & clarity"],
    bookIds: ["eng-01"],
  },
  {
    month: 12,
    label: "Month 12",
    phase: "Phase III: Secondary Mastery",
    focus: "Bridge Completion & Placement",
    milestones: ["Cumulative Math, Science & English review", "Secondary / O-Level readiness certification"],
    bookIds: ["math-01"],
  },
];
