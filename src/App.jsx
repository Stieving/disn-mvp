import React, { useState, useEffect, useMemo } from "react";
import {
  BookOpen,
  Code,
  Lightbulb,
  School,
  ShieldCheck,
  Wifi,
  WifiOff,
  Award,
  CheckCircle2,
  Play,
  Download,
  Sparkles,
  Server,
  Plus,
  X,
  ArrowRight,
  MapPin,
  Check,
  Zap,
  Sun,
  Moon,
  Monitor,
} from "lucide-react";

// ============================================================================
// CONFIGURATION & AUTHENTIC NIGERIAN EDTECH CURRICULUM / PILOT CONTEXT
// ============================================================================

// TODO: replace with the real Tech2Grassroots Africa contact email before sharing
const CONTACT_EMAIL = "REPLACE-ME@example.com";

const INNOVATION_STEPS = [
  {
    step: 1,
    name: "Discover",
    summary:
      "Learners look around their school and neighbourhood and notice what is hard, slow or broken.",
    example: "Example: pupils notice the borehole queue is long every morning.",
  },
  {
    step: 2,
    name: "Investigate",
    summary:
      "They ask people, count, measure and collect simple data to understand the problem.",
    example: "Example: record how long each queue takes over one week.",
  },
  {
    step: 3,
    name: "Imagine",
    summary: "They sketch several ideas and choose one worth building.",
    example:
      "Example: a timetable app, a water-level sensor, or a poster campaign.",
  },
  {
    step: 4,
    name: "Prototype",
    summary:
      "They build a first version with Scratch, Canva, web tools, Arduino or Raspberry Pi.",
    example: "Example: a working Scratch game that teaches water saving.",
  },
  {
    step: 5,
    name: "Test",
    summary:
      "Classmates and community members try it and say what works and what does not.",
    example: "Example: five parents try the app and give feedback.",
  },
  {
    step: 6,
    name: "Improve",
    summary: "They fix what they learned and make a better version.",
    example: "Example: add local-language labels after feedback.",
  },
  {
    step: 7,
    name: "Showcase",
    summary:
      "They present the project at a school or regional innovation event.",
    example: "Example: a live demo at the school showcase.",
  },
  {
    step: 8,
    name: "Connect",
    summary:
      "Strong projects can reach mentors, competitions and partners, with safeguards for minors.",
    example:
      "Example: a mentor from a university helps refine the sensor design.",
  },
];

const PLATFORM_STAGES = [
  {
    stage: "now",
    badgeLabel: "First release",
    title: "SchoolOS",
    description:
      "Attendance, class lists, project submissions and progress reports for every partner school.",
  },
  {
    stage: "now",
    badgeLabel: "First release",
    title: "Learn",
    description:
      "Short animated lessons and quizzes, designed to download once and use offline.",
  },
  {
    stage: "now",
    badgeLabel: "First release",
    title: "Create",
    description:
      "Hands-on pathways in Microsoft tools, Canva, Scratch, web development, robotics, AI and data.",
  },
  {
    stage: "next",
    badgeLabel: "Planned",
    title: "Innovate",
    description:
      "School innovation clubs, mentor-guided challenges and project showcases.",
  },
  {
    stage: "next",
    badgeLabel: "Planned",
    title: "Educator Academy",
    description:
      "Training and certification so teachers can lead digital lessons with confidence.",
  },
  {
    stage: "next",
    badgeLabel: "Planned",
    title: "Access and Connect",
    description:
      "Shared labs, offline servers, sponsored schools and a moderated community with parental consent.",
  },
];

const COURSES_DATA = [
  {
    id: "pri-office",
    level: "Primary",
    gradeRange: "Basic 1–6",
    trackType: "NERDC Core + Practical",
    title: "Digital Literacy & MS Office Foundations",
    tools: ["MS Word", "MS PowerPoint", "Keyboarding"],
    duration: "6 Weeks",
    sizeMB: "3.8 MB",
    xp: 120,
    sandboxType: "canva-story",
    description:
      "Move beyond memorizing parts of a computer. Pupils create illustrated stories, class newsletters, and formatted documents.",
    lessonConcept:
      "Formatting & Visual Communication: Combining structured text with meaningful layouts to communicate ideas clearly.",
    quiz: [
      {
        q: "Which tool is best suited for creating a visual slide presentation for your class?",
        options: ["Microsoft PowerPoint", "Calculator", "Windows Notepad"],
        answer: 0,
      },
      {
        q: "Why do we save our documents regularly while working?",
        options: [
          "To make the screen brighter",
          "To prevent losing work if power goes off",
          "To turn off the computer",
        ],
        answer: 1,
      },
      {
        q: "What does bolding a heading in a document help achieve?",
        options: [
          "It deletes the text",
          "It makes the title stand out clearly for readers",
          "It prints in color automatically",
        ],
        answer: 1,
      },
    ],
  },
  {
    id: "pri-canva",
    level: "Primary",
    gradeRange: "Basic 3–6",
    trackType: "DISN Enrichment",
    title: "Creative Design & Posters with Canva",
    tools: ["Canva", "Visual Design", "Typography"],
    duration: "4 Weeks",
    sizeMB: "4.5 MB",
    xp: 150,
    sandboxType: "canva-story",
    description:
      "Design school health awareness posters, event flyers, and visual storytelling cards using offline-cached design templates.",
    lessonConcept:
      "Visual Hierarchy: Using color contrast, clear headlines, and balanced spacing so everyone can read your message from across the classroom.",
    quiz: [
      {
        q: "What makes a poster easy to read from a distance?",
        options: [
          "Very tiny text everywhere",
          "High color contrast and a clear bold headline",
          "Using 10 different fonts",
        ],
        answer: 1,
      },
      {
        q: "Which project is great for a school health campaign?",
        options: [
          "A handwashing awareness poster",
          "A blank spreadsheet",
          "A system registry file",
        ],
        answer: 0,
      },
      {
        q: "Good design helps us solve problems by:",
        options: [
          "Communicating helpful information clearly to our community",
          "Using more battery power",
          "Hiding important facts",
        ],
        answer: 0,
      },
    ],
  },
  {
    id: "pri-scratch",
    level: "Primary",
    gradeRange: "Basic 2–6",
    trackType: "NERDC Coding Alignment",
    title: "Block Coding & Logic with Scratch",
    tools: ["Scratch", "Sequencing", "Loops"],
    duration: "8 Weeks",
    sizeMB: "5.1 MB",
    xp: 200,
    sandboxType: "scratch-blocks",
    description:
      "Build interactive Nigerian folk stories, math quizzes, and animated characters by snapping logic blocks together.",
    lessonConcept:
      "Algorithms & Loops: An algorithm is a step-by-step instruction. A Loop repeats actions without rewriting blocks.",
    quiz: [
      {
        q: 'What is a "Loop" in Scratch programming?',
        options: [
          "A block that stops the computer",
          "A block that repeats instructions multiple times",
          "A type of computer mouse",
        ],
        answer: 1,
      },
      {
        q: "In Scratch, what do we call the characters or objects on the stage?",
        options: ["Sprites", "Wires", "Folders"],
        answer: 0,
      },
      {
        q: "What happens if blocks are placed in the wrong sequence?",
        options: [
          "The character may perform actions in the wrong order",
          "The monitor breaks",
          "The internet disconnects",
        ],
        answer: 0,
      },
    ],
  },
  {
    id: "jss-scratch-games",
    level: "JSS",
    gradeRange: "JSS 1–3",
    trackType: "NERDC Digital Tech",
    title: "Interactive Games & Simulations in Scratch",
    tools: ["Scratch", "Variables", "Conditionals"],
    duration: "8 Weeks",
    sizeMB: "5.4 MB",
    xp: 220,
    sandboxType: "scratch-blocks",
    description:
      "Use variables, conditionals (If/Else), and collision detection to build waste-sorting and road-safety educational games.",
    lessonConcept:
      "Conditionals & Variables: Storing scores in variables and using IF/ELSE rules to make games respond to player choices.",
    quiz: [
      {
        q: "What is a Variable used for in a game?",
        options: [
          "To store changing values like Score or Time",
          "To turn off sound permanently",
          "To clean the screen",
        ],
        answer: 0,
      },
      {
        q: "Which logic structure checks if a sprite touches a recycling bin?",
        options: [
          "If <touching Bin?> then...",
          "Wait 100 seconds",
          "Hide all variables",
        ],
        answer: 0,
      },
      {
        q: "How can games create social impact in Nigerian schools?",
        options: [
          "By teaching hygiene, recycling, and civic habits interactively",
          "By replacing all textbooks with blank pages",
          "They cannot be educational",
        ],
        answer: 0,
      },
    ],
  },
  {
    id: "jss-web",
    level: "JSS",
    gradeRange: "JSS 1–3",
    trackType: "NERDC Coding Alignment",
    title: "Web Foundations: HTML & CSS",
    tools: ["HTML5", "CSS3", "Offline Code Editor"],
    duration: "8 Weeks",
    sizeMB: "3.2 MB",
    xp: 250,
    sandboxType: "html-css",
    description:
      "Write real code! Build multi-section webpages showcasing your school, local community history, or science club.",
    lessonConcept:
      "Structure (HTML) vs. Style (CSS): HTML builds the headings, paragraphs, and buttons; CSS controls colors, layout, and typography.",
    quiz: [
      {
        q: "Which HTML tag is used for the largest main heading on a webpage?",
        options: ["<h1>", "<p>", "<css>"],
        answer: 0,
      },
      {
        q: "What is the role of CSS on a webpage?",
        options: [
          "Styling colors, fonts, spacing, and layout",
          "Connecting physical power cables",
          "Storing school attendance on paper",
        ],
        answer: 0,
      },
      {
        q: "Can HTML & CSS webpages run offline in a browser without internet?",
        options: [
          "Yes, browsers open local .html files completely offline",
          "No, internet is required even for local files",
          "Only on supercomputers",
        ],
        answer: 0,
      },
    ],
  },
  {
    id: "jss-safety",
    level: "JSS",
    gradeRange: "JSS 1–3",
    trackType: "NERDC Core + Safeguarding",
    title: "Internet Safety & Digital Citizenship",
    tools: ["Cyber Hygiene", "Privacy", "Fact-Checking"],
    duration: "4 Weeks",
    sizeMB: "2.9 MB",
    xp: 180,
    sandboxType: "canva-story",
    description:
      "Master strong passwords, spot misinformation, protect personal identity online, and practice respectful digital behavior.",
    lessonConcept:
      "Digital Footprint & Privacy: Never share home addresses, school schedules, or passwords with strangers online.",
    quiz: [
      {
        q: "Which is the strongest password practice?",
        options: [
          "Using a mix of words, numbers, and symbols kept private",
          'Using "123456" for every account',
          "Sharing passwords with friends",
        ],
        answer: 0,
      },
      {
        q: "What should you do if a stranger online asks for your personal school location or photo?",
        options: [
          "Refuse, block/report, and tell a trusted teacher or parent",
          "Send it immediately",
          "Post it publicly",
        ],
        answer: 0,
      },
      {
        q: "Before sharing viral news on WhatsApp or social media, you should:",
        options: [
          "Verify the source and check if it is factual",
          "Forward it to 50 groups immediately",
          "Assume every image is real",
        ],
        answer: 0,
      },
    ],
  },
  {
    id: "sss-fullstack",
    level: "SSS",
    gradeRange: "SSS 1–3",
    trackType: "DISN Career Track",
    title: "Interactive Web Apps (HTML, CSS & JavaScript)",
    tools: ["HTML5", "CSS3", "JavaScript ES6"],
    duration: "10 Weeks",
    sizeMB: "4.8 MB",
    xp: 320,
    sandboxType: "html-css",
    description:
      "Build interactive web utilities—from farm produce price calculators to school library trackers—using JavaScript logic.",
    lessonConcept:
      "DOM Interactivity: JavaScript listens for user clicks and updates webpage content dynamically in real time.",
    quiz: [
      {
        q: "What does JavaScript add to an HTML & CSS website?",
        options: [
          "Dynamic interactivity, logic, and user event handling",
          "Physical hardware wiring",
          "Only static background colors",
        ],
        answer: 0,
      },
      {
        q: "Which JavaScript keyword declares a variable whose value can change?",
        options: ["let", "static_lock", "html"],
        answer: 0,
      },
      {
        q: "How can a lightweight web app work well in rural Nigerian communities?",
        options: [
          "By caching assets offline and minimizing large image downloads",
          "By streaming 4K video on load",
          "By requiring constant high-speed fiber",
        ],
        answer: 0,
      },
    ],
  },
  {
    id: "sss-robotics",
    level: "SSS",
    gradeRange: "SSS 1–3",
    trackType: "DISN Hardware Lab",
    title: "Hardware Automation: Arduino & Raspberry Pi",
    tools: ["Arduino C++", "Sensors", "Raspberry Pi"],
    duration: "10 Weeks",
    sizeMB: "5.9 MB",
    xp: 350,
    sandboxType: "arduino-sim",
    description:
      "Wire sensors, LEDs, relays, and microcontrollers to build automated irrigation, flood alerts, and solar monitors.",
    lessonConcept:
      "Input → Process → Output: Sensors read physical data (moisture, light, temperature), the microcontroller decides, and actuators respond.",
    quiz: [
      {
        q: "In an automated farm irrigation system, what acts as the INPUT sensor?",
        options: [
          "Soil moisture sensor",
          "Water pump relay",
          "LED status light",
        ],
        answer: 0,
      },
      {
        q: "Why is Raspberry Pi valuable for low-connectivity schools?",
        options: [
          "It can act as an offline local Wi-Fi server hosting DISN lessons",
          "It requires satellite internet every second",
          "It only works underwater",
        ],
        answer: 0,
      },
      {
        q: "What does a resistor protect in an LED circuit?",
        options: [
          "It limits electric current so the LED does not burn out",
          "It increases battery voltage to 1000V",
          "It connects to Bluetooth",
        ],
        answer: 0,
      },
    ],
  },
  {
    id: "sss-ai",
    level: "SSS",
    gradeRange: "SSS 1–3",
    trackType: "DISN Future Skills",
    title: "AI Literacy & Responsible Problem-Solving",
    tools: ["Machine Learning Concepts", "Prompt Design", "AI Ethics"],
    duration: "6 Weeks",
    sizeMB: "4.4 MB",
    xp: 280,
    sandboxType: "scratch-blocks",
    description:
      "Understand how AI models learn from data, spot bias in African datasets, and use AI assistants responsibly for study and research.",
    lessonConcept:
      "Training Data & Bias: AI is only as fair and accurate as the data used to train it—local Nigerian context matters.",
    quiz: [
      {
        q: "Why must Nigerian innovators participate in building AI datasets?",
        options: [
          "So AI systems understand local languages, accents, and realities",
          "Because AI already knows every village perfectly",
          "AI does not use data",
        ],
        answer: 0,
      },
      {
        q: "When using AI to help study for WAEC/NECO, what is the best rule?",
        options: [
          "Use AI to explain concepts and quiz yourself, then verify with textbooks",
          "Copy answers blindly without reading",
          "Never verify facts",
        ],
        answer: 0,
      },
      {
        q: 'What is "hallucination" in generative AI?',
        options: [
          "When an AI confidently generates false or invented information",
          "When a monitor flickers",
          "When a battery is full",
        ],
        answer: 0,
      },
    ],
  },
];

const INITIAL_PROJECTS = [
  {
    id: "proj-1",
    title: "Solar-Assisted Cassava Dryer Monitor",
    school: "Ijara Community Secondary School",
    location: "Ijara (Peri-Urban)",
    theme: "Smart Agriculture",
    level: "SSS 2 Team",
    tools: ["Arduino Uno", "DHT11 Sensor", "LCD Display"],
    problem:
      "Local cassava processors lose batches to unpredictable humidity and sudden rain during open-air drying.",
    solution:
      "A low-cost battery/solar sensor box that alerts processors with a buzzer and LED when chamber humidity spikes.",
    status: "Showcase Finalist",
  },
  {
    id: "proj-2",
    title: "EcoSort: Smart Classroom Waste Guide",
    school: "Lafiaji Model Junior High",
    location: "Lafiaji",
    theme: "Waste Management",
    level: "JSS 3 Team",
    tools: ["Scratch", "Ultrasonic Sensor", "Canva"],
    problem:
      "Plastics and organic waste were mixed in school bins, blocking drainage channels during rainy season.",
    solution:
      "An interactive Scratch game paired with a sensor-triggered audio reminder bin teaching pupils waste sorting.",
    status: "Pilot Tested",
  },
  {
    id: "proj-3",
    title: "KlinWater: School Borehole & Tank Tracker",
    school: "Gaakanbi Comprehensive Academy",
    location: "Gaakanbi",
    theme: "Clean Water",
    level: "SSS 1 Team",
    tools: ["HTML/CSS/JS", "MS Excel"],
    problem:
      "School prefects lacked visibility into tank water levels, causing sudden shortages during practicals.",
    solution:
      "An offline-first mobile web log helping facility staff track water usage and schedule pump runs.",
    status: "Active School Log",
  },
];

const SCHOOLS_SCHOOLOS = [
  {
    id: "sch-lafiaji",
    name: "Lafiaji Community Secondary School",
    community: "Lafiaji • Peri-Urban",
    tier: "Tier 3 — DISN School Plus",
    infraProfile:
      "12 Shared Laptops + Offline Raspberry Pi Content Server + Solar Inverter",
    instructor:
      "Engr. Adebayo T. (DISN Field Fellow) + 2 School Digital Champions",
    curriculumProgress: 78,
    projectsCount: 14,
    lastSync: "Synced 14 mins ago (Local Cache v2.4)",
    students: [
      {
        id: "STU-101",
        name: "Zainab Olanrewaju",
        class: "JSS 3A",
        present: true,
        xp: 640,
        badges: ["HTML Builder", "Eco Innovator"],
        project: "EcoSort Waste Bin",
      },
      {
        id: "STU-102",
        name: "Chinedu Okafor",
        class: "SSS 2B",
        present: true,
        xp: 820,
        badges: ["Arduino Pioneer", "Web Dev"],
        project: "Smart Grain Moisture Alert",
      },
      {
        id: "STU-103",
        name: "Fatima Abdullahi",
        class: "JSS 2A",
        present: true,
        xp: 510,
        badges: ["Scratch Storyteller"],
        project: "Safe Road Crossing Game",
      },
      {
        id: "STU-104",
        name: "Tunde Bakare",
        class: "SSS 1A",
        present: false,
        xp: 450,
        badges: ["Data Explorer"],
        project: "School Solar Log",
      },
    ],
  },
  {
    id: "sch-shogai",
    name: "Shogai Rural Basic & Junior School",
    community: "Shogai • Rural",
    tier: "Tier 5 — DISN Sponsored Inclusion School",
    infraProfile:
      "Mobile Tablet Lab (15 Rugged Tablets) + Solar Charging Trunk + Offline Server",
    instructor:
      "Miss Grace O. (Visiting DISN Instructor) + 1 Trained Class Teacher",
    curriculumProgress: 65,
    projectsCount: 9,
    lastSync: "Offline Mode Active (Queued records for next town sync)",
    students: [
      {
        id: "STU-201",
        name: "Ibrahim Musa",
        class: "Basic 6",
        present: true,
        xp: 410,
        badges: ["Scratch Junior", "Canva Artist"],
        project: "Clean Water Poster",
      },
      {
        id: "STU-202",
        name: "Blessing Adeyemi",
        class: "Basic 5",
        present: true,
        xp: 390,
        badges: ["FlipaClip Animator"],
        project: "Malaria Awareness Story",
      },
      {
        id: "STU-203",
        name: "Sadiq Aliyu",
        class: "JSS 1",
        present: true,
        xp: 470,
        badges: ["Digital Citizen"],
        project: "Farm Market Price Sheet",
      },
    ],
  },
  {
    id: "sch-gaakanbi",
    name: "Gaakanbi Model Academy",
    community: "Gaakanbi • Urban",
    tier: "Tier 4 — DISN Innovation Partner School",
    infraProfile:
      "Dedicated 25-PC Lab + Hybrid Fiber/Offline Cache + Arduino Robotics Kits",
    instructor: "Mr. Samuel K. (Certified School Digital Champion)",
    curriculumProgress: 86,
    projectsCount: 22,
    lastSync: "Synced Live (Cloud + Local Backup)",
    students: [
      {
        id: "STU-301",
        name: "David Eze",
        class: "SSS 2",
        present: true,
        xp: 950,
        badges: ["Full-Stack Junior", "Robotics Lead"],
        project: "KlinWater Tank Monitor",
      },
      {
        id: "STU-302",
        name: "Halima Bello",
        class: "SSS 1",
        present: true,
        xp: 780,
        badges: ["Data Analyst", "Canva Pro"],
        project: "Girls in STEM Club Portal",
      },
      {
        id: "STU-303",
        name: "Oluwaseun Taiwo",
        class: "JSS 3",
        present: true,
        xp: 690,
        badges: ["Scratch Champion"],
        project: "Traffic Light Simulation",
      },
    ],
  },
];

const SERVICE_TIERS = [
  {
    tier: "Tier 1",
    name: "DISN Digital Access",
    target:
      "Low-fee private schools & individual learners with existing devices",
    pricingNote:
      "Subscription / licence model to be finalised after pilot cost & market validation",
    includes: [
      "Offline & low-bandwidth access to DISN Learn lessons",
      "Primary, JSS & SSS interactive modules & quizzes",
      "Downloadable offline lesson packs (.disn)",
    ],
  },
  {
    tier: "Tier 2",
    name: "DISN School Essentials",
    target: "Schools seeking structured curriculum delivery & records",
    pricingNote:
      "Per-term school structure pending baseline enrolment & support validation",
    includes: [
      "Everything in DISN Digital Access",
      "DISN SchoolOS attendance, class lists & progress reports",
      "Teacher lesson guides & assessment rubrics",
    ],
  },
  {
    tier: "Tier 3",
    name: "DISN School Plus",
    target: "Schools needing hands-on instructors & practical hardware kits",
    pricingNote:
      "Blended delivery structure subject to travel & kit cost validation",
    includes: [
      "Everything in DISN School Essentials",
      "Scheduled practical instructor support & kit rotation",
      "School innovation club & termly showcase readiness",
    ],
  },
  {
    tier: "Tier 4",
    name: "DISN Innovation Partner School",
    target: "Flagship schools, school networks & STEM academies",
    pricingNote:
      "Institutional partnership terms tailored after baseline audit",
    includes: [
      "Local offline content server & educator training pathway",
      "Regional & national innovation showcase entry",
      "Verified student project portfolios",
    ],
  },
  {
    tier: "Tier 5",
    name: "DISN Sponsored Inclusion School",
    target: "Underserved rural & public schools facing device or fee barriers",
    pricingNote:
      "Subsidised or sponsored via CSR, foundations & development partners",
    includes: [
      "Zero or reduced fee for eligible underserved schools",
      "Shared/solar lab & offline access options where funded",
      "Transparent impact reporting via SchoolOS",
    ],
  },
];

// ============================================================================
// EMBEDDED STYLESHEET MATCHING EXACT DESIGN TOKENS & TYPOGRAPHY
// ============================================================================

const DISN_STYLESHEET = `
:root {
  --bg: #F5F8F3;
  --surface: #FFFFFF;
  --ink: #14231B;
  --muted: #4D5F55;
  --green: #0E6B43;
  --green-d: #0A4A2F;
  --gold: #F2B01E;
  --line: #D3DDD5;
  --on-green: #FFFFFF;
  box-sizing: border-box;
  padding-top: env(safe-area-inset-top, 0px);
  padding-bottom: env(safe-area-inset-bottom, 0px);
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --bg: #0F1A14;
    --surface: #16251C;
    --ink: #EAF2EC;
    --muted: #A5B8AB;
    --green: #4FC48A;
    --green-d: #8FE0B5;
    --line: #2B3F33;
    --on-green: #0F1A14;
  }
}

:root[data-theme="dark"] {
  --bg: #0F1A14;
  --surface: #16251C;
  --ink: #EAF2EC;
  --muted: #A5B8AB;
  --green: #4FC48A;
  --green-d: #8FE0B5;
  --line: #2B3F33;
  --on-green: #0F1A14;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: env(safe-area-inset-top, 0px);
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font: 400 17px/1.6 "Figtree", system-ui, -apple-system, sans-serif;
}

.disn-app {
  min-height: 100vh;
  background: var(--bg);
  color: var(--ink);
  font: 400 17px/1.6 "Figtree", system-ui, -apple-system, sans-serif;
}

.disn-app h1,
.disn-app h2,
.disn-app h3,
.disn-modal h3,
.disn-modal h4 {
  font-family: "Bricolage Grotesque", system-ui, -apple-system, sans-serif;
  line-height: 1.08;
  margin: 0;
}

.disn-app a {
  color: inherit;
}

.disn-app :focus-visible,
.disn-modal :focus-visible {
  outline: 3px solid var(--gold);
  outline-offset: 3px;
}

.wrap {
  max-width: 1040px;
  margin: 0 auto;
  padding: 0 22px;
}

.topbar {
  border-bottom: 1px solid var(--line);
  background: var(--surface);
  font-size: 14px;
  color: var(--muted);
}

.topbar-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 0;
}

.topbar-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
}

.topbar-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  color: var(--ink);
}

.site-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  padding: 20px 0;
}

.logo {
  font: 800 22px "Bricolage Grotesque", system-ui, sans-serif;
  text-decoration: none;
  color: var(--ink);
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
}

.logo-sub {
  font: 500 14px "Figtree", system-ui, sans-serif;
  color: var(--muted);
}

.main-nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
}

.main-nav a {
  text-decoration: none;
  font-weight: 500;
  color: var(--muted);
}

.main-nav a:hover {
  color: var(--ink);
}

.controls-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.ctrl-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: 999px;
  border: 1.5px solid var(--line);
  background: var(--surface);
  color: var(--ink);
  font: 600 14px "Figtree", system-ui, sans-serif;
  cursor: pointer;
}

.ctrl-btn[aria-pressed="true"] {
  background: var(--gold);
  border-color: var(--gold);
  color: #14231B;
}

.hero {
  padding: 56px 0 40px;
}

.hero h1 {
  font-size: clamp(40px, 8vw, 84px);
  font-weight: 800;
  letter-spacing: -0.03em;
  max-width: 12ch;
}

.hero p {
  font-size: 20px;
  color: var(--muted);
  max-width: 56ch;
  margin: 22px 0 28px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: var(--green);
  color: var(--on-green);
  padding: 14px 24px;
  border-radius: 10px;
  font-weight: 600;
  text-decoration: none;
  border: 0;
  font-size: 17px;
  cursor: pointer;
  font-family: inherit;
}

.btn:hover {
  opacity: 0.94;
}

.btn.sm {
  padding: 9px 14px;
  font-size: 15px;
  border-radius: 8px;
}

.btn.alt {
  background: transparent;
  color: var(--ink);
  border: 2px solid var(--ink);
  margin-left: 10px;
}

.btn.alt.no-ml {
  margin-left: 0;
}

.disn-section {
  padding: 56px 0;
  border-top: 1px solid var(--line);
}

.disn-section h2 {
  font-size: clamp(28px, 4.5vw, 42px);
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: 12px;
}

.lead {
  color: var(--muted);
  max-width: 62ch;
  margin: 0 0 28px;
}

.path {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}

.path button {
  font: 600 16px "Figtree", system-ui, sans-serif;
  padding: 10px 16px;
  border-radius: 999px;
  border: 2px solid var(--line);
  background: var(--surface);
  color: var(--ink);
  cursor: pointer;
}

.path button[aria-selected="true"] {
  background: var(--gold);
  border-color: var(--gold);
  color: #14231B;
}

.panel {
  background: var(--surface);
  border: 2px solid var(--ink);
  border-radius: 14px;
  padding: 26px;
  max-width: 680px;
}

.panel h3 {
  font-size: 28px;
  margin-bottom: 8px;
}

.panel p {
  margin: 0;
  color: var(--muted);
}

.panel .ex {
  margin-top: 14px;
  font-weight: 600;
  color: var(--green-d);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 18px;
}

.item {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.item h3 {
  font-size: 21px;
  margin-bottom: 6px;
}

.item p {
  margin: 0;
  color: var(--muted);
  font-size: 16px;
}

.tag {
  display: inline-block;
  font-size: 14px;
  font-weight: 600;
  padding: 2px 10px;
  border-radius: 999px;
  margin-bottom: 10px;
  width: fit-content;
}

.tag.now {
  background: var(--green);
  color: var(--on-green);
}

.tag.next {
  background: transparent;
  border: 1.5px solid var(--muted);
  color: var(--muted);
}

.tag.gold {
  background: var(--gold);
  color: #14231B;
}

.meta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 12px 0;
}

.chip {
  font-size: 13px;
  font-weight: 600;
  padding: 2px 9px;
  border-radius: 6px;
  background: var(--bg);
  border: 1px solid var(--line);
  color: var(--ink);
}

.card-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--line);
}

.stats {
  display: flex;
  flex-wrap: wrap;
  gap: 28px;
  margin: 8px 0 14px;
}

.stats div {
  min-width: 130px;
}

.stats b {
  display: block;
  font: 800 40px "Bricolage Grotesque", system-ui, sans-serif;
  color: var(--green-d);
}

.note {
  font-size: 15px;
  color: var(--muted);
  max-width: 64ch;
}

.schoolos-box {
  background: var(--surface);
  border: 2px solid var(--line);
  border-radius: 14px;
  padding: 24px;
  margin-top: 16px;
}

.schoolos-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--line);
}

.roster-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 16px;
  font-size: 15px;
}

.roster-table th,
.roster-table td {
  text-align: left;
  padding: 12px 10px;
  border-bottom: 1px solid var(--line);
}

.roster-table th {
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: var(--muted);
}

.att-pill {
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  border: 1.5px solid var(--line);
  background: var(--bg);
  color: var(--ink);
  font-family: inherit;
}

.att-pill.present {
  background: var(--green);
  border-color: var(--green);
  color: var(--on-green);
}

.tier-list {
  margin: 12px 0 0;
  padding-left: 18px;
  color: var(--muted);
  font-size: 15px;
}

.tier-list li {
  margin-bottom: 6px;
}

.pricing-note {
  margin: 12px 0;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--bg);
  border: 1px solid var(--line);
  font-size: 14px;
  font-weight: 600;
  color: var(--green-d);
}

form.disn-form {
  display: grid;
  gap: 14px;
  max-width: 520px;
}

.disn-form label {
  font-weight: 600;
  font-size: 16px;
  display: grid;
  gap: 6px;
}

.disn-form input,
.disn-form select,
.disn-form textarea,
.school-select {
  font: inherit;
  padding: 12px;
  border-radius: 8px;
  border: 2px solid var(--line);
  background: var(--surface);
  color: var(--ink);
  width: 100%;
}

#msg {
  font-weight: 600;
  color: var(--green-d);
  min-height: 1.5em;
}

.toast {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 60;
  max-width: 380px;
  background: var(--surface);
  color: var(--ink);
  border: 2px solid var(--ink);
  border-radius: 12px;
  padding: 12px 16px;
  font-size: 14px;
  font-weight: 600;
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 70;
  background: rgba(15, 26, 20, 0.72);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
  overflow-y: auto;
}

.disn-modal {
  background: var(--surface);
  color: var(--ink);
  border: 2px solid var(--ink);
  border-radius: 14px;
  max-width: 780px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  padding: 24px;
}

.modal-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--line);
}

.modal-two-col {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
  margin-top: 14px;
}

.code-box {
  width: 100%;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 13px;
  padding: 12px;
  border-radius: 8px;
  border: 2px solid var(--line);
  background: var(--bg);
  color: var(--ink);
}

.preview-box {
  padding: 16px;
  border-radius: 10px;
  border: 2px dashed var(--line);
  background: var(--bg);
  min-height: 170px;
}

footer {
  padding: 36px 0 48px;
  border-top: 1px solid var(--line);
  color: var(--muted);
  font-size: 15px;
}

@media (max-width: 640px) {
  .main-nav a:not(.keep) {
    display: none;
  }
  .btn.alt {
    margin: 12px 0 0;
  }
}
`;

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Theme state ('system' | 'light' | 'dark') & Offline Lite mode
  const [themeMode, setThemeMode] = useState("system");
  const [offlineLite, setOfflineLite] = useState(false);

  // Innovation 8-step active index
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  // Learn & Create pathway filter, offline .disn cache, XP, badges & active sandbox modal
  const [levelFilter, setLevelFilter] = useState("All");
  const [cachedPacks, setCachedPacks] = useState(["pri-scratch", "jss-web"]);
  const [learnerXP, setLearnerXP] = useState(450);
  const [badges, setBadges] = useState([
    "Grassroots Pioneer",
    "Digital Safety Ready",
  ]);
  const [activeCourse, setActiveCourse] = useState(null);

  // Innovate projects & submission modal
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [showProjectModal, setShowProjectModal] = useState(false);

  // SchoolOS multi-campus state
  const [schools, setSchools] = useState(SCHOOLS_SCHOOLOS);
  const [selectedSchoolId, setSelectedSchoolId] = useState(
    SCHOOLS_SCHOOLOS[0].id,
  );

  // Interest / onboarding form state
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    role: "School owner or head",
    org: "",
    note: "",
  });
  const [statusMsg, setStatusMsg] = useState("");
  const [toast, setToast] = useState("");

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(window.__disnToastTimer);
    window.__disnToastTimer = window.setTimeout(() => setToast(""), 3600);
  };

  // Sync data-theme attribute on documentElement for light/dark tokens
  useEffect(() => {
    const root = document.documentElement;
    if (themeMode === "dark") {
      root.setAttribute("data-theme", "dark");
    } else if (themeMode === "light") {
      root.setAttribute("data-theme", "light");
    } else {
      root.removeAttribute("data-theme");
    }
  }, [themeMode]);

  const filteredCourses = useMemo(() => {
    if (levelFilter === "All") return COURSES_DATA;
    return COURSES_DATA.filter((c) => c.level === levelFilter);
  }, [levelFilter]);

  const currentSchool = useMemo(
    () => schools.find((s) => s.id === selectedSchoolId) || schools[0],
    [schools, selectedSchoolId],
  );

  const handleToggleCachePack = (course) => {
    setCachedPacks((prev) => {
      const exists = prev.includes(course.id);
      if (exists) {
        showToast(`Removed offline pack for "${course.title}".`);
        return prev.filter((id) => id !== course.id);
      }
      showToast(`Cached "${course.title}" (${course.sizeMB}) for offline use.`);
      return [...prev, course.id];
    });
  };

  const handleCompleteCourse = (course) => {
    const newBadge = `${course.tools[0]} Builder`;
    setLearnerXP((prev) => prev + course.xp);
    setBadges((prev) => (prev.includes(newBadge) ? prev : [...prev, newBadge]));
    showToast(`Earned +${course.xp} XP and "${newBadge}" badge.`);
  };

  const handleToggleAttendance = (studentId) => {
    setSchools((prev) =>
      prev.map((sch) => {
        if (sch.id !== selectedSchoolId) return sch;
        return {
          ...sch,
          students: sch.students.map((st) =>
            st.id === studentId ? { ...st, present: !st.present } : st,
          ),
        };
      }),
    );
    showToast("Updated student attendance in SchoolOS.");
  };

  const handleAddProject = (project) => {
    setProjects((prev) => [project, ...prev]);
    setShowProjectModal(false);
    showToast(`Added "${project.title}" to DISN project examples.`);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const body =
      `Name: ${formState.name}\n` +
      `Email: ${formState.email}\n` +
      `Role: ${formState.role}\n` +
      `Organisation: ${formState.org}\n\n` +
      `${formState.note}`;
    setStatusMsg("Opening your email app to send this. Thank you!");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      "DISN interest",
    )}&body=${encodeURIComponent(body)}`;
  };

  const activeStep = INNOVATION_STEPS[activeStepIdx];
  const presentCount = currentSchool.students.filter((s) => s.present).length;

  return (
    <>
      <style>{DISN_STYLESHEET}</style>
      <div className="disn-app" id="top">
        {/* Top Safeguarding & Offline/XP Bar */}
        <div className="topbar">
          <div className="wrap topbar-inner">
            <div className="topbar-group">
              <span className="topbar-pill">
                <ShieldCheck size={15} />
                Child-safe &amp; NDPR-minded • Tech2Grassroots Africa
              </span>
              <span>
                {offlineLite ? (
                  <>
                    <WifiOff
                      size={14}
                      style={{ verticalAlign: "-2px", marginRight: 4 }}
                    />
                    Offline Lite mode active
                  </>
                ) : (
                  <>
                    <Wifi
                      size={14}
                      style={{ verticalAlign: "-2px", marginRight: 4 }}
                    />
                    Hybrid / low-bandwidth ready
                  </>
                )}
              </span>
            </div>
            <div className="topbar-group">
              <span>
                <strong>{learnerXP} XP</strong> • {badges.length} badges
              </span>
            </div>
          </div>
        </div>

        <div className="wrap">
          {/* Header with Navigation, Theme Switcher & Offline Lite Toggle */}
          <header className="site-header">
            <a className="logo" href="#top">
              <span>DISN</span>
              <span className="logo-sub">
                Digital Innovation for Schools in Nigeria
              </span>
            </a>

            <nav className="main-nav" aria-label="Main">
              <a href="#path">How learners grow</a>
              <a href="#platform">Platform</a>
              <a href="#create">Learn &amp; Create</a>
              <a href="#schoolos">SchoolOS</a>
              <a href="#track">Track record</a>
              <a href="#tiers">Tiers</a>
              <a className="keep" href="#join">
                Get involved
              </a>
            </nav>

            <div
              className="controls-bar"
              role="group"
              aria-label="Display and connectivity controls"
            >
              <button
                type="button"
                className="ctrl-btn"
                aria-pressed={themeMode === "system"}
                onClick={() => setThemeMode("system")}
                title="Follow system theme"
              >
                <Monitor size={14} />
                <span>System</span>
              </button>
              <button
                type="button"
                className="ctrl-btn"
                aria-pressed={themeMode === "light"}
                onClick={() => setThemeMode("light")}
                title="Light theme"
              >
                <Sun size={14} />
                <span>Light</span>
              </button>
              <button
                type="button"
                className="ctrl-btn"
                aria-pressed={themeMode === "dark"}
                onClick={() => setThemeMode("dark")}
                title="Dark theme"
              >
                <Moon size={14} />
                <span>Dark</span>
              </button>
              <button
                type="button"
                className="ctrl-btn"
                aria-pressed={offlineLite}
                onClick={() => {
                  const next = !offlineLite;
                  setOfflineLite(next);
                  showToast(
                    next
                      ? "Offline Lite mode enabled for low-bandwidth classrooms."
                      : "Standard mode restored.",
                  );
                }}
              >
                <Zap size={14} />
                <span>{offlineLite ? "Offline Lite: On" : "Offline Lite"}</span>
              </button>
            </div>
          </header>

          <main>
            {/* Hero */}
            <div className="hero">
              <h1>Beyond Computer Theories</h1>
              <p>
                DISN helps Nigerian schools teach digital skills through
                practice. Learners spot a problem in their own community, build
                a technology solution, and show it to the world.
              </p>
              <a className="btn" href="#join">
                Register your school’s interest
              </a>
              <a className="btn alt" href="#path">
                See how it works
              </a>
            </div>

            {/* 8-Step Innovation Path */}
            <section id="path" className="disn-section" aria-labelledby="p-h">
              <h2 id="p-h">From a classroom problem to a real project</h2>
              <p className="lead">
                Every learner follows the same eight-step innovation path,
                adapted to their age. Select a step.
              </p>
              <div className="path" role="tablist" aria-label="Innovation path">
                {INNOVATION_STEPS.map((st, idx) => (
                  <button
                    key={st.name}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeStepIdx}
                    onClick={() => setActiveStepIdx(idx)}
                  >
                    {st.name}
                  </button>
                ))}
              </div>
              <div className="panel" role="tabpanel" aria-live="polite">
                <h3>
                  {activeStep.step}. {activeStep.name}
                </h3>
                <p>{activeStep.summary}</p>
                <p className="ex">{activeStep.example}</p>
              </div>
            </section>

            {/* Platform Ecosystem Stages */}
            <section
              id="platform"
              className="disn-section"
              aria-labelledby="pl-h"
            >
              <h2 id="pl-h">One ecosystem, built in stages</h2>
              <p className="lead">
                We are starting with what schools need most: clear records of
                what learners do, and lessons that keep working when data or
                power is scarce.
              </p>
              <div className="grid">
                {PLATFORM_STAGES.map((item) => (
                  <div key={item.title} className="item">
                    <div>
                      <span className={`tag ${item.stage}`}>
                        {item.badgeLabel}
                      </span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="note" style={{ marginTop: 18 }}>
                Children’s safety comes first: no open social networking,
                parental consent and age-based access are built in before any
                community feature launches.
              </p>
            </section>

            {/* Filterable DISN Learn & Create Pathways + Sandboxes */}
            <section
              id="create"
              className="disn-section"
              aria-labelledby="cr-h"
            >
              <h2 id="cr-h">Learn &amp; Create pathways</h2>
              <p className="lead">
                Filter modules by stage, cache a <code>.disn</code> pack for
                offline use, or open an interactive sandbox and quiz.
              </p>

              <div
                className="path"
                role="group"
                aria-label="Filter pathways by school level"
              >
                {["All", "Primary", "JSS", "SSS"].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    aria-selected={levelFilter === lvl}
                    onClick={() => setLevelFilter(lvl)}
                  >
                    {lvl === "All"
                      ? "All levels"
                      : lvl === "Primary"
                        ? "Primary (Basic 1–6)"
                        : lvl === "JSS"
                          ? "JSS (1–3)"
                          : "SSS (1–3)"}
                  </button>
                ))}
              </div>

              <div className="grid">
                {filteredCourses.map((course) => {
                  const isCached = cachedPacks.includes(course.id);
                  return (
                    <div key={course.id} className="item">
                      <div>
                        <span className="tag gold">{course.gradeRange}</span>
                        <h3>{course.title}</h3>
                        <p>{course.description}</p>
                        <div className="meta-row">
                          {course.tools.map((tool) => (
                            <span key={tool} className="chip">
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="note" style={{ fontSize: 14 }}>
                          {course.duration} • Pack: {course.sizeMB} • +
                          {course.xp} XP
                        </p>
                        <div className="card-actions">
                          <button
                            type="button"
                            className="btn sm"
                            onClick={() => setActiveCourse(course)}
                          >
                            <Play size={14} />
                            <span>Open sandbox</span>
                          </button>
                          <button
                            type="button"
                            className="btn sm alt no-ml"
                            onClick={() => handleToggleCachePack(course)}
                          >
                            {isCached ? (
                              <Check size={14} />
                            ) : (
                              <Download size={14} />
                            )}
                            <span>
                              {isCached ? "Cached (.disn)" : "Cache .disn"}
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* SchoolOS Multi-Campus Preview & Community Projects */}
            <section
              id="schoolos"
              className="disn-section"
              aria-labelledby="so-h"
            >
              <h2 id="so-h">SchoolOS &amp; student projects</h2>
              <p className="lead">
                Preview how partner schools track attendance, offline sync
                status, and practical prototypes across communities.
              </p>

              <div className="schoolos-box">
                <div className="schoolos-top">
                  <div>
                    <span className="tag now">{currentSchool.tier}</span>
                    <h3>{currentSchool.name}</h3>
                    <p className="note" style={{ marginTop: 4 }}>
                      {currentSchool.community} • {currentSchool.infraProfile}
                    </p>
                    <p className="note" style={{ marginTop: 4 }}>
                      <strong>Instructor setup:</strong>{" "}
                      {currentSchool.instructor}
                    </p>
                    <p
                      className="note"
                      style={{
                        marginTop: 6,
                        color: "var(--green-d)",
                        fontWeight: 600,
                      }}
                    >
                      <Server
                        size={14}
                        style={{ verticalAlign: "-2px", marginRight: 5 }}
                      />
                      {currentSchool.lastSync} • {presentCount}/
                      {currentSchool.students.length} present •{" "}
                      {currentSchool.curriculumProgress}% term progress
                    </p>
                  </div>

                  <div style={{ minWidth: 240 }}>
                    <label
                      htmlFor="school-picker"
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        display: "block",
                        marginBottom: 6,
                      }}
                    >
                      Switch campus
                    </label>
                    <select
                      id="school-picker"
                      className="school-select"
                      value={selectedSchoolId}
                      onChange={(e) => setSelectedSchoolId(e.target.value)}
                    >
                      {schools.map((sch) => (
                        <option key={sch.id} value={sch.id}>
                          {sch.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div style={{ overflowX: "auto" }}>
                  <table className="roster-table">
                    <thead>
                      <tr>
                        <th>Learner</th>
                        <th>Class</th>
                        <th>Attendance</th>
                        <th>XP &amp; Badges</th>
                        <th>Project</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentSchool.students.map((st) => (
                        <tr key={st.id}>
                          <td>
                            <strong>{st.name}</strong>
                          </td>
                          <td>{st.class}</td>
                          <td>
                            <button
                              type="button"
                              className={`att-pill ${st.present ? "present" : ""}`}
                              onClick={() => handleToggleAttendance(st.id)}
                            >
                              {st.present ? "Present" : "Absent"}
                            </button>
                          </td>
                          <td>
                            <strong>{st.xp} XP</strong> — {st.badges.join(", ")}
                          </td>
                          <td>{st.project}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12,
                  marginTop: 28,
                  marginBottom: 14,
                }}
              >
                <h3 style={{ fontSize: 22 }}>Sample community prototypes</h3>
                <button
                  type="button"
                  className="btn sm alt no-ml"
                  onClick={() => setShowProjectModal(true)}
                >
                  <Plus size={15} />
                  <span>Log project</span>
                </button>
              </div>

              <div className="grid">
                {projects.map((proj) => (
                  <div key={proj.id} className="item">
                    <div>
                      <span className="tag next">{proj.theme}</span>
                      <h3>{proj.title}</h3>
                      <p
                        style={{
                          fontSize: 14,
                          fontWeight: 600,
                          color: "var(--green-d)",
                          marginBottom: 8,
                        }}
                      >
                        <MapPin
                          size={14}
                          style={{ verticalAlign: "-2px", marginRight: 4 }}
                        />
                        {proj.school} ({proj.level})
                      </p>
                      <p>
                        <strong>Problem:</strong> {proj.problem}
                      </p>
                      <p style={{ marginTop: 8 }}>
                        <strong>Prototype:</strong> {proj.solution}
                      </p>
                    </div>
                    <div
                      className="meta-row"
                      style={{ marginBottom: 0, marginTop: 14 }}
                    >
                      {proj.tools.map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Tech2School Track Record */}
            <section id="track" className="disn-section" aria-labelledby="t-h">
              <h2 id="t-h">Built on Tech2School</h2>
              <p className="lead">
                DISN grows out of Tech2School, a programme of Tech2Grassroots
                Africa that has taught in rural, peri-urban and urban schools
                including Shogai, Ijara, Lafiaji, Gaakanbi and Post Office.
              </p>
              <div className="stats">
                <div>
                  <b>4+ years</b>of school delivery
                </div>
                <div>
                  <b>20+</b>schools reached
                </div>
                <div>
                  <b>4,500+</b>learners trained
                </div>
                <div>
                  <b>5+</b>innovation showcases
                </div>
              </div>
              <p className="note">
                Figures are reported by the founder and are being documented for
                independent verification. DISN is not yet accredited by, or
                officially partnered with, any government body.
              </p>
            </section>

            {/* Service Tiers (Tiers 1-5) */}
            <section id="tiers" className="disn-section" aria-labelledby="ti-h">
              <h2 id="ti-h">Service tiers &amp; inclusion models</h2>
              <p className="lead">
                Structured around school readiness and support needs. Final
                prices are not set until costs, school capacity, and partner
                models are validated.
              </p>
              <div className="grid">
                {SERVICE_TIERS.map((tier) => (
                  <div key={tier.tier} className="item">
                    <div>
                      <span className="tag now">{tier.tier}</span>
                      <h3>{tier.name}</h3>
                      <p>{tier.target}</p>
                      <div className="pricing-note">{tier.pricingNote}</div>
                      <ul className="tier-list">
                        {tier.includes.map((inc) => (
                          <li key={inc}>{inc}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Interest / Onboarding Form */}
            <section id="join" className="disn-section" aria-labelledby="j-h">
              <h2 id="j-h">Get involved</h2>
              <p className="lead">
                Tell us who you are and what you need. We will reply with next
                steps for the pilot.
              </p>
              <form className="disn-form" onSubmit={handleFormSubmit}>
                <label>
                  Your name
                  <input
                    name="name"
                    required
                    autoComplete="name"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                  />
                </label>
                <label>
                  Email
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                  />
                </label>
                <label>
                  I am a
                  <select
                    name="role"
                    value={formState.role}
                    onChange={(e) =>
                      setFormState({ ...formState, role: e.target.value })
                    }
                  >
                    <option>School owner or head</option>
                    <option>Teacher</option>
                    <option>Parent</option>
                    <option>Sponsor or partner</option>
                    <option>Mentor or volunteer</option>
                  </select>
                </label>
                <label>
                  School or organisation
                  <input
                    name="org"
                    value={formState.org}
                    onChange={(e) =>
                      setFormState({ ...formState, org: e.target.value })
                    }
                  />
                </label>
                <label>
                  Anything we should know?
                  <textarea
                    name="note"
                    rows={3}
                    value={formState.note}
                    onChange={(e) =>
                      setFormState({ ...formState, note: e.target.value })
                    }
                  />
                </label>
                <button className="btn" type="submit">
                  Send interest
                </button>
                <div id="msg" role="status">
                  {statusMsg}
                </div>
              </form>
            </section>
          </main>

          <footer>
            <div>
              DISN – Digital Innovation for Schools in Nigeria. A
              Tech2Grassroots Africa initiative.
            </div>
          </footer>
        </div>

        {/* Interactive Sandbox & Quiz Modal */}
        {activeCourse && (
          <SandboxModal
            course={activeCourse}
            isCached={cachedPacks.includes(activeCourse.id)}
            onToggleCache={() => handleToggleCachePack(activeCourse)}
            onComplete={() => handleCompleteCourse(activeCourse)}
            onClose={() => setActiveCourse(null)}
          />
        )}

        {/* Log Student Project Modal */}
        {showProjectModal && (
          <ProjectModal
            onClose={() => setShowProjectModal(false)}
            onSave={handleAddProject}
          />
        )}

        {toast && (
          <div className="toast" role="status" aria-live="polite">
            <CheckCircle2
              size={16}
              style={{ verticalAlign: "-3px", marginRight: 6 }}
            />
            {toast}
          </div>
        )}
      </div>
    </>
  );
}

// ============================================================================
// INTERACTIVE SANDBOX & QUIZ MODAL
// ============================================================================

function SandboxModal({
  course,
  isCached,
  onToggleCache,
  onComplete,
  onClose,
}) {
  const [tab, setTab] = useState("sandbox");

  // HTML/CSS sandbox state
  const [htmlCode, setHtmlCode] = useState(
    `<div style="font-family: Figtree, sans-serif; padding: 14px; border-radius: 10px; border: 2px solid #0E6B43; background: #FFFFFF; color: #14231B;">\n  <h4 style="margin: 0 0 6px; color: #0A4A2F;">School Borehole Status</h4>\n  <p style="margin: 0 0 10px; font-size: 14px;">Morning check complete — tank level steady.</p>\n  <span style="display: inline-block; background: #F2B01E; color: #14231B; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 700;">Verified Log</span>\n</div>`,
  );

  // Scratch-style block sequence state
  const [blocks, setBlocks] = useState([
    "When Green Flag clicked",
    'Say "Check borehole queue timer" for 2 seconds',
    "If <queue longer than 10 mins?> then Change alert count by 1",
  ]);
  const [scratchLog, setScratchLog] = useState(
    'Select "Run sequence" to test block order.',
  );

  // Arduino soil-moisture logic state
  const [moisture, setMoisture] = useState(28);
  const [manualOverride, setManualOverride] = useState(false);

  // Canva poster builder state
  const [headline, setHeadline] = useState("WASH HANDS BEFORE CLASS");
  const [caption, setCaption] = useState(
    "Clean water and soap keep our school healthy.",
  );
  const [bannerAccent, setBannerAccent] = useState("#0E6B43");

  // Quiz state
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const score = useMemo(() => {
    let total = 0;
    course.quiz.forEach((qItem, idx) => {
      if (answers[idx] === qItem.answer) total += 1;
    });
    return total;
  }, [answers, course.quiz]);

  const handleCheckQuiz = () => {
    if (Object.keys(answers).length < course.quiz.length) return;
    setSubmitted(true);
    if (score >= 2) {
      onComplete();
    }
  };

  const pumpOn = manualOverride || moisture < 35;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={course.title}
    >
      <div className="disn-modal">
        <div className="modal-head">
          <div>
            <span className="tag gold">{course.gradeRange}</span>
            <h3 style={{ fontSize: 24 }}>{course.title}</h3>
            <p className="note" style={{ marginTop: 6 }}>
              <strong>Concept:</strong> {course.lessonConcept}
            </p>
          </div>
          <button
            type="button"
            className="ctrl-btn"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={16} />
            <span>Close</span>
          </button>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 10,
            marginTop: 14,
          }}
        >
          <div className="path" style={{ marginBottom: 0 }}>
            <button
              type="button"
              aria-selected={tab === "sandbox"}
              onClick={() => setTab("sandbox")}
            >
              Practical sandbox
            </button>
            <button
              type="button"
              aria-selected={tab === "quiz"}
              onClick={() => setTab("quiz")}
            >
              Quiz (+{course.xp} XP)
            </button>
          </div>

          <button
            type="button"
            className="btn sm alt no-ml"
            onClick={onToggleCache}
          >
            {isCached ? <Check size={14} /> : <Download size={14} />}
            <span>
              {isCached
                ? `Cached (${course.sizeMB})`
                : `Cache .disn (${course.sizeMB})`}
            </span>
          </button>
        </div>

        {tab === "sandbox" && (
          <div style={{ marginTop: 14 }}>
            {course.sandboxType === "html-css" && (
              <div className="modal-two-col">
                <div>
                  <label
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      display: "block",
                      marginBottom: 6,
                    }}
                  >
                    HTML &amp; inline CSS editor
                  </label>
                  <textarea
                    rows={8}
                    className="code-box"
                    value={htmlCode}
                    onChange={(e) => setHtmlCode(e.target.value)}
                  />
                </div>
                <div>
                  <div
                    style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}
                  >
                    Live browser preview
                  </div>
                  <div
                    className="preview-box"
                    dangerouslySetInnerHTML={{ __html: htmlCode }}
                  />
                </div>
              </div>
            )}

            {course.sandboxType === "scratch-blocks" && (
              <div className="modal-two-col">
                <div>
                  <div
                    style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}
                  >
                    Add Scratch-style blocks
                  </div>
                  <div className="meta-row" style={{ marginTop: 0 }}>
                    {[
                      "Repeat 2 times: Play chime",
                      'Ask "What is the result?" and wait',
                      'Broadcast "Ready for test"',
                    ].map((extra) => (
                      <button
                        key={extra}
                        type="button"
                        className="chip"
                        style={{ cursor: "pointer" }}
                        onClick={() => setBlocks((prev) => [...prev, extra])}
                      >
                        + {extra}
                      </button>
                    ))}
                  </div>
                  <div
                    style={{ display: "grid", gap: 6, margin: "10px 0 12px" }}
                  >
                    {blocks.map((blk, i) => (
                      <div
                        key={i}
                        style={{
                          padding: "8px 12px",
                          borderRadius: 8,
                          background: "var(--bg)",
                          border: "1.5px solid var(--line)",
                          fontSize: 14,
                          fontWeight: 600,
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <span>
                          {i + 1}. {blk}
                        </span>
                        {i > 1 && (
                          <button
                            type="button"
                            className="ctrl-btn"
                            style={{ padding: "2px 8px", fontSize: 12 }}
                            onClick={() =>
                              setBlocks((prev) =>
                                prev.filter((_, idx) => idx !== i),
                              )
                            }
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="btn sm"
                    onClick={() =>
                      setScratchLog(
                        `Ran ${blocks.length} blocks in order: "${blocks[blocks.length - 1]}".`,
                      )
                    }
                  >
                    Run sequence
                  </button>
                </div>

                <div>
                  <div
                    style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}
                  >
                    Stage output
                  </div>
                  <div className="preview-box">
                    <p style={{ margin: 0, fontWeight: 600 }}>{scratchLog}</p>
                  </div>
                </div>
              </div>
            )}

            {course.sandboxType === "arduino-sim" && (
              <div className="modal-two-col">
                <div>
                  <label
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      display: "block",
                      marginBottom: 6,
                    }}
                  >
                    Soil moisture reading: {moisture}% (Irrigate below 35%)
                  </label>
                  <input
                    type="range"
                    min="5"
                    max="95"
                    value={moisture}
                    onChange={(e) => setMoisture(Number(e.target.value))}
                    style={{ width: "100%", marginBottom: 12 }}
                  />
                  <button
                    type="button"
                    className="btn sm alt no-ml"
                    onClick={() => setManualOverride((prev) => !prev)}
                  >
                    {manualOverride
                      ? "Disable manual override"
                      : "Test manual pump override"}
                  </button>
                  <pre className="code-box" style={{ marginTop: 12 }}>
                    {`if (moisture < 35 || manualOverride) {\n  pumpPin = HIGH;\n} else {\n  pumpPin = LOW;\n}`}
                  </pre>
                </div>

                <div>
                  <div
                    style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}
                  >
                    Controller state
                  </div>
                  <div className="preview-box">
                    <span className={`tag ${pumpOn ? "now" : "next"}`}>
                      {pumpOn ? "PUMP ON" : "PUMP OFF"}
                    </span>
                    <p style={{ margin: "8px 0 0" }}>
                      {pumpOn
                        ? "Soil is dry or manual override is active: water relay engaged."
                        : "Soil moisture is sufficient: water relay remains off."}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {course.sandboxType === "canva-story" && (
              <div className="modal-two-col">
                <div style={{ display: "grid", gap: 10 }}>
                  <label
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      display: "grid",
                      gap: 4,
                    }}
                  >
                    Poster headline
                    <input
                      className="school-select"
                      value={headline}
                      onChange={(e) => setHeadline(e.target.value)}
                    />
                  </label>
                  <label
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      display: "grid",
                      gap: 4,
                    }}
                  >
                    Supporting message
                    <input
                      className="school-select"
                      value={caption}
                      onChange={(e) => setCaption(e.target.value)}
                    />
                  </label>
                  <div className="meta-row" style={{ margin: 0 }}>
                    {[
                      { label: "Green", color: "#0E6B43" },
                      { label: "Gold", color: "#F2B01E" },
                      { label: "Deep Green", color: "#0A4A2F" },
                    ].map((swatch) => (
                      <button
                        key={swatch.label}
                        type="button"
                        className="ctrl-btn"
                        aria-pressed={bannerAccent === swatch.color}
                        onClick={() => setBannerAccent(swatch.color)}
                      >
                        {swatch.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div
                    style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}
                  >
                    Poster layout preview
                  </div>
                  <div
                    className="preview-box"
                    style={{ borderTop: `8px solid ${bannerAccent}` }}
                  >
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: "var(--muted)",
                        marginBottom: 6,
                      }}
                    >
                      DISN CREATE • CAMPAIGN CARD
                    </div>
                    <h4 style={{ fontSize: 22, marginBottom: 8 }}>
                      {headline || "Untitled"}
                    </h4>
                    <p style={{ margin: 0, color: "var(--muted)" }}>
                      {caption}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div
              style={{
                marginTop: 18,
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
              <button
                type="button"
                className="btn sm"
                onClick={() => setTab("quiz")}
              >
                <span>Take quiz</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        )}

        {tab === "quiz" && (
          <div style={{ marginTop: 16, display: "grid", gap: 14 }}>
            {course.quiz.map((item, qIdx) => (
              <div
                key={qIdx}
                style={{
                  padding: 14,
                  borderRadius: 10,
                  background: "var(--bg)",
                  border: "1px solid var(--line)",
                }}
              >
                <div style={{ fontWeight: 600, marginBottom: 8 }}>
                  {qIdx + 1}. {item.q}
                </div>
                <div style={{ display: "grid", gap: 6 }}>
                  {item.options.map((opt, oIdx) => {
                    const picked = answers[qIdx] === oIdx;
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))
                        }
                        className="ctrl-btn"
                        aria-pressed={picked}
                        style={{
                          justifyContent: "flex-start",
                          borderRadius: 8,
                          padding: "9px 12px",
                          width: "100%",
                        }}
                      >
                        <span>{opt}</span>
                        {submitted && oIdx === item.answer && (
                          <strong style={{ marginLeft: "auto" }}>
                            ✓ Correct
                          </strong>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              {!submitted ? (
                <button
                  type="button"
                  className="btn sm"
                  disabled={Object.keys(answers).length < course.quiz.length}
                  onClick={handleCheckQuiz}
                >
                  Check answers
                </button>
              ) : (
                <div style={{ fontWeight: 600, color: "var(--green-d)" }}>
                  Score: {score}/{course.quiz.length}
                  {score >= 2
                    ? ` — +${course.xp} XP & badge awarded.`
                    : " — review and try again."}
                </div>
              )}
              <button
                type="button"
                className="btn sm alt no-ml"
                onClick={onClose}
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// LOG NEW STUDENT PROJECT MODAL
// ============================================================================

function ProjectModal({ onClose, onSave }) {
  const [title, setTitle] = useState("");
  const [school, setSchool] = useState("");
  const [level, setLevel] = useState("JSS 2");
  const [theme, setTheme] = useState("Clean Water");
  const [toolsText, setToolsText] = useState("Scratch, Canva");
  const [problem, setProblem] = useState("");
  const [solution, setSolution] = useState("");

  const handleCreate = (e) => {
    e.preventDefault();
    if (!title.trim() || !school.trim() || !problem.trim()) return;
    onSave({
      id: `proj-${Date.now()}`,
      title: title.trim(),
      school: school.trim(),
      location: school.trim(),
      level: level.trim() || "Student team",
      theme,
      tools: toolsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      problem: problem.trim(),
      solution:
        solution.trim() || "Initial prototype built for classroom testing.",
    });
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Log student project"
    >
      <div className="disn-modal" style={{ maxWidth: 540 }}>
        <div className="modal-head">
          <h3 style={{ fontSize: 22 }}>Log a student innovation project</h3>
          <button type="button" className="ctrl-btn" onClick={onClose}>
            <X size={16} />
            <span>Close</span>
          </button>
        </div>
        <form
          className="disn-form"
          style={{ marginTop: 14 }}
          onSubmit={handleCreate}
        >
          <label>
            Project title
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>
          <label>
            School or community
            <input
              required
              value={school}
              onChange={(e) => setSchool(e.target.value)}
            />
          </label>
          <div className="modal-two-col" style={{ marginTop: 0 }}>
            <label>
              Class / level
              <input value={level} onChange={(e) => setLevel(e.target.value)} />
            </label>
            <label>
              Focus area
              <select value={theme} onChange={(e) => setTheme(e.target.value)}>
                <option>Clean Water</option>
                <option>Waste Management</option>
                <option>Smart Agriculture</option>
                <option>Health Awareness</option>
                <option>Education</option>
              </select>
            </label>
          </div>
          <label>
            Tools used (comma-separated)
            <input
              value={toolsText}
              onChange={(e) => setToolsText(e.target.value)}
            />
          </label>
          <label>
            Community problem
            <textarea
              required
              rows={2}
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
            />
          </label>
          <label>
            Prototype solution
            <textarea
              rows={2}
              value={solution}
              onChange={(e) => setSolution(e.target.value)}
            />
          </label>
          <div
            className="card-actions"
            style={{ borderTop: 0, paddingTop: 4, marginTop: 4 }}
          >
            <button type="submit" className="btn sm">
              Save project
            </button>
            <button
              type="button"
              className="btn sm alt no-ml"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
