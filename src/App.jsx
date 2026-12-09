import React, { useState, useEffect, useMemo } from "react";
import {
  ShieldCheck,
  Wifi,
  WifiOff,
  CheckCircle2,
  Play,
  Download,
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
// EMBEDDED STYLESHEET — CENTERED FUTURISTIC DESIGN WITH EXACT COLOR TOKENS
// ============================================================================

const DISN_STYLESHEET = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=Figtree:wght@400;500;600&display=swap');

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

  --grid-line: rgba(14, 107, 67, 0.055);
  --glow-green: rgba(14, 107, 67, 0.14);
  --glow-gold: rgba(242, 176, 30, 0.18);
  --glass: rgba(255, 255, 255, 0.84);
  --glass-strong: rgba(255, 255, 255, 0.94);
  --shadow-ambient: 0 24px 60px -24px rgba(20, 35, 27, 0.14);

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

    --grid-line: rgba(79, 196, 138, 0.065);
    --glow-green: rgba(79, 196, 138, 0.16);
    --glow-gold: rgba(242, 176, 30, 0.14);
    --glass: rgba(22, 37, 28, 0.8);
    --glass-strong: rgba(22, 37, 28, 0.92);
    --shadow-ambient: 0 28px 70px -24px rgba(0, 0, 0, 0.55);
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

  --grid-line: rgba(79, 196, 138, 0.065);
  --glow-green: rgba(79, 196, 138, 0.16);
  --glow-gold: rgba(242, 176, 30, 0.14);
  --glass: rgba(22, 37, 28, 0.8);
  --glass-strong: rgba(22, 37, 28, 0.92);
  --shadow-ambient: 0 28px 70px -24px rgba(0, 0, 0, 0.55);
}

*, *::before, *::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: calc(96px + env(safe-area-inset-top, 0px));
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font: 400 17px/1.65 "Figtree", system-ui, -apple-system, sans-serif;
  overflow-x: clip;
}

.disn-app {
  min-height: 100vh;
  background: var(--bg);
  color: var(--ink);
  font: 400 17px/1.65 "Figtree", system-ui, -apple-system, sans-serif;
  position: relative;
  overflow-x: clip;
}

/* Architectural radial-masked grid backdrop */
.disn-app::before {
  content: "";
  position: fixed;
  inset: 0;
  background-image:
    linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
  background-size: 40px 40px;
  mask-image: radial-gradient(ellipse 80% 70% at 50% 22%, #000 35%, transparent 95%);
  -webkit-mask-image: radial-gradient(ellipse 80% 70% at 50% 22%, #000 35%, transparent 95%);
  pointer-events: none;
  z-index: 0;
}

.disn-app.lite-mode::before,
.disn-app.lite-mode .hero::before,
.disn-app.lite-mode .hero-orbit {
  display: none;
}

.disn-app h1,
.disn-app h2,
.disn-app h3,
.disn-modal h3,
.disn-modal h4 {
  font-family: "Bricolage Grotesque", system-ui, -apple-system, sans-serif;
  line-height: 1.06;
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
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1060px;
  margin-inline: auto;
  padding-inline: 22px;
}

/* Centered Telemetry Topbar */
.topbar {
  position: relative;
  z-index: 2;
  border-bottom: 1px solid var(--line);
  background: var(--glass);
  backdrop-filter: blur(10px);
  font-size: 13.5px;
  color: var(--muted);
}

.topbar-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 18px;
  padding: 9px 0;
  text-align: center;
}

.topbar-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  color: var(--ink);
}

/* Floating Centered Glass Header Dock */
.header-shell {
  position: sticky;
  top: calc(12px + env(safe-area-inset-top, 0px));
  z-index: 30;
  padding-top: 14px;
}

.site-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 14px 20px;
  padding: 11px 18px;
  border-radius: 999px;
  background: var(--glass);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid var(--line);
  box-shadow: var(--shadow-ambient);
}

.logo {
  font: 800 21px/1 "Bricolage Grotesque", system-ui, sans-serif;
  text-decoration: none;
  color: var(--ink);
  letter-spacing: -0.02em;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.logo-mark {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--gold);
  box-shadow: 0 0 0 3px var(--glow-gold), 0 0 12px var(--gold);
}

.main-nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 4px;
}

.main-nav a {
  text-decoration: none;
  font-weight: 500;
  font-size: 14.5px;
  color: var(--muted);
  padding: 6px 12px;
  border-radius: 999px;
  transition: color 0.2s ease, background 0.2s ease;
}

.main-nav a:hover {
  color: var(--ink);
  background: var(--bg);
}

.controls-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 6px;
}

.ctrl-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 11px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink);
  font: 600 13px "Figtree", system-ui, sans-serif;
  cursor: pointer;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.ctrl-btn:hover {
  border-color: var(--green);
}

.ctrl-btn[aria-pressed="true"] {
  background: var(--gold);
  border-color: var(--gold);
  color: #14231B;
}

/* Centered Futuristic Hero with Orbital Rings & Aurora */
.hero {
  position: relative;
  padding: 74px 0 68px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.hero::before {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -52%);
  width: min(860px, 96vw);
  height: 440px;
  border-radius: 999px;
  background:
    radial-gradient(circle at 38% 42%, var(--glow-green), transparent 60%),
    radial-gradient(circle at 64% 48%, var(--glow-gold), transparent 58%);
  filter: blur(36px);
  pointer-events: none;
  z-index: 0;
}

.hero-orbit {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: min(680px, 92vw);
  height: min(680px, 92vw);
  pointer-events: none;
  z-index: 0;
  opacity: 0.55;
}

.hero-orbit svg {
  width: 100%;
  height: 100%;
  overflow: visible;
}

.orbit-spin-slow {
  transform-origin: 340px 340px;
  animation: orbitRotate 52s linear infinite;
}

.orbit-spin-rev {
  transform-origin: 340px 340px;
  animation: orbitRotateRev 68s linear infinite;
}

@keyframes orbitRotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes orbitRotateRev {
  from { transform: rotate(360deg); }
  to { transform: rotate(0deg); }
}

@media (prefers-reduced-motion: reduce) {
  .orbit-spin-slow,
  .orbit-spin-rev {
    animation: none;
  }
}

.hero > *:not(.hero-orbit) {
  position: relative;
  z-index: 1;
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 7px 16px;
  border-radius: 999px;
  background: var(--glass-strong);
  border: 1px solid var(--line);
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--green-d);
  margin-bottom: 24px;
  box-shadow: 0 8px 24px -10px rgba(0, 0, 0, 0.14);
}

.hero-eyebrow-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--gold);
  box-shadow: 0 0 0 4px var(--glow-gold);
}

.hero h1 {
  font-size: clamp(44px, 8vw, 84px);
  font-weight: 800;
  letter-spacing: -0.036em;
  max-width: 14ch;
  margin-inline: auto;
  text-align: center;
}

.hero h1 .highlight {
  background: linear-gradient(135deg, var(--green) 0%, var(--green-d) 65%, var(--gold) 130%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero p {
  font-size: clamp(18px, 2.2vw, 20.5px);
  color: var(--muted);
  max-width: 55ch;
  margin: 22px auto 32px;
  text-align: center;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 14px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: var(--green);
  color: var(--on-green);
  padding: 14px 26px;
  border-radius: 12px;
  font-weight: 600;
  text-decoration: none;
  border: 1.5px solid var(--green);
  font-size: 17px;
  cursor: pointer;
  font-family: inherit;
  box-shadow: 0 12px 28px -8px var(--glow-green);
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
}

.btn:hover {
  transform: translateY(-2px);
  filter: brightness(1.04);
}

.btn.sm {
  padding: 9px 15px;
  font-size: 14.5px;
  border-radius: 10px;
  box-shadow: none;
}

.btn.alt {
  background: var(--glass-strong);
  backdrop-filter: blur(8px);
  color: var(--ink);
  border: 1.5px solid var(--ink);
  box-shadow: none;
}

.btn.alt:hover {
  border-color: var(--green);
  color: var(--green-d);
}

/* Centered Sections, Pill Tabs & Panels */
.disn-section {
  padding: 68px 0;
  border-top: 1px solid var(--line);
  text-align: center;
}

.section-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--green-d);
  margin-bottom: 10px;
}

.disn-section h2 {
  font-size: clamp(30px, 4.5vw, 44px);
  font-weight: 700;
  letter-spacing: -0.025em;
  margin-inline: auto;
  margin-bottom: 14px;
  max-width: 24ch;
  text-align: center;
}

.lead {
  color: var(--muted);
  max-width: 60ch;
  margin: 0 auto 32px;
  text-align: center;
}

.path {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 9px;
  margin: 0 auto 24px;
  max-width: 860px;
}

.path button {
  font: 600 15.5px/1.2 "Figtree", system-ui, sans-serif;
  padding: 10px 18px;
  border-radius: 999px;
  border: 1.5px solid var(--line);
  background: var(--glass-strong);
  backdrop-filter: blur(8px);
  color: var(--ink);
  cursor: pointer;
  transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
}

.path button:hover {
  border-color: var(--green);
  transform: translateY(-1px);
}

.path button[aria-selected="true"] {
  background: var(--gold);
  border-color: var(--gold);
  color: #14231B;
  box-shadow: 0 0 0 3px var(--glow-gold), 0 10px 22px -6px var(--glow-gold);
}

.panel {
  position: relative;
  background: var(--glass-strong);
  backdrop-filter: blur(12px);
  border: 1.5px solid var(--ink);
  border-radius: 20px;
  padding: 32px 28px;
  max-width: 680px;
  margin-inline: auto;
  text-align: center;
  box-shadow: var(--shadow-ambient);
  overflow: hidden;
}

.panel::before {
  content: "";
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 140px;
  height: 3px;
  border-radius: 0 0 999px 999px;
  background: linear-gradient(90deg, var(--green), var(--gold));
}

.panel-counter {
  display: inline-block;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 4px 12px;
  border-radius: 999px;
  background: var(--bg);
  border: 1px solid var(--line);
  color: var(--muted);
  margin-bottom: 12px;
}

.panel h3 {
  font-size: clamp(24px, 3.5vw, 30px);
  margin-bottom: 10px;
}

.panel p {
  margin: 0 auto;
  max-width: 52ch;
  color: var(--muted);
}

.panel .ex {
  margin: 18px auto 0;
  padding: 12px 18px;
  border-radius: 12px;
  background: var(--bg);
  border: 1px solid var(--line);
  font-weight: 600;
  font-size: 15.5px;
  color: var(--green-d);
  max-width: 54ch;
}

/* Symmetrical Centered Grids */
.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin-inline: auto;
  text-align: center;
}

@media (max-width: 880px) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 580px) {
  .grid {
    grid-template-columns: 1fr;
  }
}

.item {
  position: relative;
  background: var(--glass-strong);
  backdrop-filter: blur(10px);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 26px 22px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  text-align: center;
  transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
}

.item:hover {
  transform: translateY(-4px);
  border-color: var(--green);
  box-shadow: 0 18px 36px -20px var(--glow-green);
}

.item.first-release {
  border-top: 3px solid var(--green);
}

.item-body {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.item-foot {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  margin-top: 14px;
}

.item h3 {
  font-size: 21px;
  margin-bottom: 8px;
}

.item p {
  margin: 0;
  color: var(--muted);
  font-size: 15.5px;
}

.tag {
  display: inline-block;
  font-size: 13px;
  font-weight: 600;
  padding: 3px 12px;
  border-radius: 999px;
  margin-bottom: 12px;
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
  justify-content: center;
  gap: 6px;
  margin: 12px 0 0;
}

.chip {
  font-size: 12.5px;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: 6px;
  background: var(--bg);
  border: 1px solid var(--line);
  color: var(--ink);
}

.card-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  width: 100%;
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--line);
}

.note {
  font-size: 15px;
  color: var(--muted);
  max-width: 62ch;
  margin-inline: auto;
  text-align: center;
}

/* Centered SchoolOS Box */
.schoolos-box {
  background: var(--glass-strong);
  backdrop-filter: blur(12px);
  border: 1.5px solid var(--line);
  border-radius: 20px;
  padding: 28px 24px;
  margin: 16px auto 0;
  box-shadow: var(--shadow-ambient);
  text-align: center;
}

.schoolos-top {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--line);
}

.schoolos-picker-wrap {
  width: 100%;
  max-width: 340px;
  margin-inline: auto;
}

.roster-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 16px;
  font-size: 15px;
  text-align: left;
}

.roster-table th,
.roster-table td {
  padding: 12px 10px;
  border-bottom: 1px solid var(--line);
}

.roster-table th {
  font-size: 12.5px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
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

.sub-bar {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin: 36px 0 20px;
}

/* Centered Stats Strip */
.stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  max-width: 880px;
  margin: 12px auto 24px;
  text-align: center;
}

@media (max-width: 760px) {
  .stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.stats .stat-card {
  background: var(--glass-strong);
  backdrop-filter: blur(8px);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.stats .stat-card:hover {
  transform: translateY(-2px);
  border-color: var(--gold);
}

.stats b {
  display: block;
  font: 800 clamp(32px, 4.2vw, 42px)/1.05 "Bricolage Grotesque", system-ui, sans-serif;
  color: var(--green-d);
  margin-bottom: 6px;
}

.stats span {
  font-size: 15px;
  color: var(--muted);
  font-weight: 500;
}

.tier-list {
  margin: 12px 0 0;
  padding-left: 18px;
  color: var(--muted);
  font-size: 14.5px;
  text-align: left;
  width: 100%;
}

.tier-list li {
  margin-bottom: 6px;
}

.pricing-note {
  margin: 12px 0;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--bg);
  border: 1px solid var(--line);
  font-size: 13.5px;
  font-weight: 600;
  color: var(--green-d);
  width: 100%;
}

/* Centered Form */
form.disn-form {
  display: grid;
  gap: 16px;
  max-width: 540px;
  margin-inline: auto;
  text-align: left;
  background: var(--glass-strong);
  backdrop-filter: blur(12px);
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: 32px 28px;
  box-shadow: var(--shadow-ambient);
}

.disn-form label {
  font-weight: 600;
  font-size: 15.5px;
  display: grid;
  gap: 6px;
}

.disn-form input,
.disn-form select,
.disn-form textarea,
.school-select {
  font: inherit;
  font-weight: 400;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1.5px solid var(--line);
  background: var(--surface);
  color: var(--ink);
  width: 100%;
}

.disn-form .btn {
  width: 100%;
}

#msg {
  font-weight: 600;
  color: var(--green-d);
  min-height: 1.5em;
  text-align: center;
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
  border-radius: 16px;
  max-width: 780px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  padding: 24px;
  text-align: left;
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
  padding: 40px 0 54px;
  border-top: 1px solid var(--line);
  color: var(--muted);
  font-size: 15px;
  text-align: center;
}

@media (max-width: 780px) {
  .site-header {
    border-radius: 20px;
    padding: 12px 16px;
  }
}

@media (max-width: 580px) {
  .main-nav a:not(.keep) {
    display: none;
  }
  .hero {
    padding: 50px 0 52px;
  }
  .hero-actions {
    flex-direction: column;
    width: 100%;
  }
  .hero-actions .btn {
    width: 100%;
  }
  form.disn-form {
    padding: 24px 18px;
  }
}
`;

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const [themeMode, setThemeMode] = useState("system");
  const [offlineLite, setOfflineLite] = useState(false);

  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const [levelFilter, setLevelFilter] = useState("All");
  const [cachedPacks, setCachedPacks] = useState(["pri-scratch", "jss-web"]);
  const [learnerXP, setLearnerXP] = useState(450);
  const [badges, setBadges] = useState([
    "Grassroots Pioneer",
    "Digital Safety Ready",
  ]);
  const [activeCourse, setActiveCourse] = useState(null);

  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [showProjectModal, setShowProjectModal] = useState(false);

  const [schools, setSchools] = useState(SCHOOLS_SCHOOLOS);
  const [selectedSchoolId, setSelectedSchoolId] = useState(
    SCHOOLS_SCHOOLOS[0].id,
  );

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
      <div className={`disn-app ${offlineLite ? "lite-mode" : ""}`} id="top">
        {/* Centered Safeguarding & Telemetry Topbar */}
        <div className="topbar">
          <div className="wrap topbar-inner">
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
            <span>
              <strong>{learnerXP} XP</strong> • {badges.length} badges
            </span>
          </div>
        </div>

        <div className="wrap">
          {/* Centered Floating Glass Header Dock */}
          <div className="header-shell">
            <header className="site-header">
              <a className="logo" href="#top">
                <span className="logo-mark" aria-hidden="true" />
                <span>DISN</span>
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
                  <Monitor size={13} />
                  <span>System</span>
                </button>
                <button
                  type="button"
                  className="ctrl-btn"
                  aria-pressed={themeMode === "light"}
                  onClick={() => setThemeMode("light")}
                  title="Light theme"
                >
                  <Sun size={13} />
                  <span>Light</span>
                </button>
                <button
                  type="button"
                  className="ctrl-btn"
                  aria-pressed={themeMode === "dark"}
                  onClick={() => setThemeMode("dark")}
                  title="Dark theme"
                >
                  <Moon size={13} />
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
                  <Zap size={13} />
                  <span>
                    {offlineLite ? "Offline Lite: On" : "Offline Lite"}
                  </span>
                </button>
              </div>
            </header>
          </div>

          <main>
            {/* Centered Futuristic Hero */}
            <section className="hero" aria-labelledby="hero-h">
              <div className="hero-orbit" aria-hidden="true">
                <svg viewBox="0 0 680 680" fill="none">
                  <circle
                    cx="340"
                    cy="340"
                    r="315"
                    stroke="var(--line)"
                    strokeWidth="1"
                    strokeDasharray="4 8"
                  />
                  <g className="orbit-spin-slow">
                    <circle
                      cx="340"
                      cy="340"
                      r="245"
                      stroke="var(--green)"
                      strokeOpacity="0.28"
                      strokeWidth="1.2"
                      strokeDasharray="140 42 18 42"
                    />
                    <circle cx="340" cy="95" r="5" fill="var(--gold)" />
                    <circle cx="340" cy="585" r="4" fill="var(--green)" />
                  </g>
                  <g className="orbit-spin-rev">
                    <circle
                      cx="340"
                      cy="340"
                      r="175"
                      stroke="var(--line)"
                      strokeWidth="1"
                    />
                    <circle
                      cx="515"
                      cy="340"
                      r="4.5"
                      fill="var(--gold)"
                      fillOpacity="0.8"
                    />
                  </g>
                </svg>
              </div>

              <div className="hero-eyebrow">
                <span className="hero-eyebrow-dot" aria-hidden="true" />
                <span>DISN • Digital Innovation for Schools in Nigeria</span>
              </div>

              <h1 id="hero-h">
                Beyond Computer <span className="highlight">Theories</span>
              </h1>
              <p>
                DISN helps Nigerian schools teach digital skills through
                practice. Learners spot a problem in their own community, build
                a technology solution, and show it to the world.
              </p>

              <div className="hero-actions">
                <a className="btn" href="#join">
                  Register your school’s interest
                </a>
                <a className="btn alt" href="#path">
                  See how it works
                </a>
              </div>
            </section>

            {/* Centered 8-Step Innovation Path */}
            <section id="path" className="disn-section" aria-labelledby="p-h">
              <span className="section-tag">Eight-Stage Innovation Path</span>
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
                <div className="panel-counter">
                  Step 0{activeStep.step} of 08
                </div>
                <h3>
                  {activeStep.step}. {activeStep.name}
                </h3>
                <p>{activeStep.summary}</p>
                <p className="ex">{activeStep.example}</p>
              </div>
            </section>

            {/* Centered Platform Ecosystem Stages */}
            <section
              id="platform"
              className="disn-section"
              aria-labelledby="pl-h"
            >
              <span className="section-tag">Modular Ecosystem</span>
              <h2 id="pl-h">One ecosystem, built in stages</h2>
              <p className="lead">
                We are starting with what schools need most: clear records of
                what learners do, and lessons that keep working when data or
                power is scarce.
              </p>
              <div className="grid">
                {PLATFORM_STAGES.map((item) => (
                  <div
                    key={item.title}
                    className={`item ${item.stage === "now" ? "first-release" : ""}`}
                  >
                    <div className="item-body">
                      <span className={`tag ${item.stage}`}>
                        {item.badgeLabel}
                      </span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="note" style={{ marginTop: 22 }}>
                Children’s safety comes first: no open social networking,
                parental consent and age-based access are built in before any
                community feature launches.
              </p>
            </section>

            {/* Centered Filterable DISN Learn & Create Pathways + Sandboxes */}
            <section
              id="create"
              className="disn-section"
              aria-labelledby="cr-h"
            >
              <span className="section-tag">
                Interactive Curriculum &amp; Sandboxes
              </span>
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
                      <div className="item-body">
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
                      <div className="item-foot">
                        <p className="note" style={{ fontSize: 13.5 }}>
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
                            className="btn sm alt"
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

            {/* Centered SchoolOS Multi-Campus Preview & Community Projects */}
            <section
              id="schoolos"
              className="disn-section"
              aria-labelledby="so-h"
            >
              <span className="section-tag">
                School Management &amp; Prototypes
              </span>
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
                    <p className="note" style={{ marginTop: 6 }}>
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

                  <div className="schoolos-picker-wrap">
                    <label
                      htmlFor="school-picker"
                      style={{
                        fontSize: 13.5,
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

              <div className="sub-bar">
                <h3 style={{ fontSize: 24 }}>Sample community prototypes</h3>
                <button
                  type="button"
                  className="btn sm alt"
                  onClick={() => setShowProjectModal(true)}
                >
                  <Plus size={15} />
                  <span>Log project</span>
                </button>
              </div>

              <div className="grid">
                {projects.map((proj) => (
                  <div key={proj.id} className="item">
                    <div className="item-body">
                      <span className="tag next">{proj.theme}</span>
                      <h3>{proj.title}</h3>
                      <p
                        style={{
                          fontSize: 13.5,
                          fontWeight: 600,
                          color: "var(--green-d)",
                          marginBottom: 8,
                        }}
                      >
                        <MapPin
                          size={13}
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
                    <div className="item-foot">
                      <div className="meta-row" style={{ marginTop: 0 }}>
                        {proj.tools.map((t) => (
                          <span key={t} className="chip">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Centered Tech2School Track Record */}
            <section id="track" className="disn-section" aria-labelledby="t-h">
              <span className="section-tag">Grassroots Track Record</span>
              <h2 id="t-h">Built on Tech2School</h2>
              <p className="lead">
                DISN grows out of Tech2School, a programme of Tech2Grassroots
                Africa that has taught in rural, peri-urban and urban schools
                including Shogai, Ijara, Lafiaji, Gaakanbi and Post Office.
              </p>
              <div className="stats">
                <div className="stat-card">
                  <b>4+ years</b>
                  <span>of school delivery</span>
                </div>
                <div className="stat-card">
                  <b>20+</b>
                  <span>schools reached</span>
                </div>
                <div className="stat-card">
                  <b>4,500+</b>
                  <span>learners trained</span>
                </div>
                <div className="stat-card">
                  <b>5+</b>
                  <span>innovation showcases</span>
                </div>
              </div>
              <p className="note">
                Figures are reported by the founder and are being documented for
                independent verification. DISN is not yet accredited by, or
                officially partnered with, any government body.
              </p>
            </section>

            {/* Centered Service Tiers (Tiers 1-5) */}
            <section id="tiers" className="disn-section" aria-labelledby="ti-h">
              <span className="section-tag">Flexible Adoption Models</span>
              <h2 id="ti-h">Service tiers &amp; inclusion models</h2>
              <p className="lead">
                Structured around school readiness and support needs. Final
                prices are not set until costs, school capacity, and partner
                models are validated.
              </p>
              <div className="grid">
                {SERVICE_TIERS.map((tier) => (
                  <div key={tier.tier} className="item">
                    <div className="item-body">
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

            {/* Centered Interest / Onboarding Form */}
            <section id="join" className="disn-section" aria-labelledby="j-h">
              <span className="section-tag">Pilot Onboarding</span>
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
            <div style={{ fontSize: 13.5, marginTop: 4, opacity: 0.85 }}>
              Beyond Computer Theories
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

  const [htmlCode, setHtmlCode] = useState(
    `<div style="font-family: Figtree, sans-serif; padding: 14px; border-radius: 10px; border: 2px solid #0E6B43; background: #FFFFFF; color: #14231B;">\n  <h4 style="margin: 0 0 6px; color: #0A4A2F;">School Borehole Status</h4>\n  <p style="margin: 0 0 10px; font-size: 14px;">Morning check complete — tank level steady.</p>\n  <span style="display: inline-block; background: #F2B01E; color: #14231B; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 700;">Verified Log</span>\n</div>`,
  );

  const [blocks, setBlocks] = useState([
    "When Green Flag clicked",
    'Say "Check borehole queue timer" for 2 seconds',
    "If <queue longer than 10 mins?> then Change alert count by 1",
  ]);
  const [scratchLog, setScratchLog] = useState(
    'Select "Run sequence" to test block order.',
  );

  const [moisture, setMoisture] = useState(28);
  const [manualOverride, setManualOverride] = useState(false);

  const [headline, setHeadline] = useState("WASH HANDS BEFORE CLASS");
  const [caption, setCaption] = useState(
    "Clean water and soap keep our school healthy.",
  );
  const [bannerAccent, setBannerAccent] = useState("#0E6B43");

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
            <p
              className="note"
              style={{ marginTop: 6, textAlign: "left", marginInline: 0 }}
            >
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
          <div
            className="path"
            style={{ margin: 0, justifyContent: "flex-start" }}
          >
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

          <button type="button" className="btn sm alt" onClick={onToggleCache}>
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
                  <div
                    className="meta-row"
                    style={{ marginTop: 0, justifyContent: "flex-start" }}
                  >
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
                    className="btn sm alt"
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
                  <div
                    className="meta-row"
                    style={{ margin: 0, justifyContent: "flex-start" }}
                  >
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
              <button type="button" className="btn sm alt" onClick={onClose}>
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
          style={{ marginTop: 14, boxShadow: "none", border: 0, padding: 0 }}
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
            <button type="button" className="btn sm alt" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
