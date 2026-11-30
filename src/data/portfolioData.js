export const PERSONAL_INFO = {
  name: "Bhoomika",
  fullName: "Bhoomika Mahesh",
  projectTitle: "BHOOMIKA — DIGITAL ATELIER",
  title: "Aspiring Software Engineer",
  tagline: "Curiosity in motion. Ideas into innovation.",
  heroIntro: "Exploring technology, building meaningful solutions, and turning innovative ideas into reality.",
  supportingText: "I'm a Computer Science and Engineering student passionate about software development, artificial intelligence, backend technologies, and creating technology that solves real-world problems.",
  location: "Hassan, Karnataka, India",
  college: "Government Engineering College, Hassan",
  degree: "B.E. Computer Science and Engineering",
  academicStatus: "Third-year engineering student, 5th semester",
  cgpa: "9.0",
  email: "bhoomikavathsalya21@gmail.com",
  github: "https://github.com/bhoomikavathsalya21",
  linkedin: "https://www.linkedin.com/in/bhoomika-mahesh-b43b54329/",
  leetcode: "https://leetcode.com/u/Bhoomikamahesh/",
  availability: "Available for Technical Internships & Collaborative Projects",
  statusBadge: "3rd Year CSE · GEC Hassan",
};

export const FLOATING_HERO_LABELS = [
  { text: "AI ENTHUSIAST", position: "top-10 left-6 sm:left-12", delay: 0 },
  { text: "TECH EXPLORER", position: "top-24 right-4 sm:right-10", delay: 100 },
  { text: "SOFTWARE BUILDER", position: "bottom-32 left-4 sm:left-16", delay: 200 },
  { text: "CREATIVE PROBLEM SOLVER", position: "bottom-16 right-6 sm:right-14", delay: 300 }
];

export const ROTATING_TITLES = [
  "AI Enthusiast",
  "Software Developer",
  "Technology Explorer",
  "Creative Problem Solver"
];

export const HIGHLIGHT_STATS = [
  { value: "9.0", label: "Academic CGPA", sublabel: "GEC Hassan · Top Tier" },
  { value: "6th", label: "State Hackathon", sublabel: "Out of 100 teams" },
  { value: "97.4%", label: "SSLC Score", sublabel: "Taluk Topper" },
  { value: "10+", label: "Core Technologies", sublabel: "Python, React, AI, DB" }
];

export const ABOUT_STORY = {
  quote: "Beyond the Code.",
  paragraphs: [
    "I'm Bhoomika, a third-year Computer Science and Engineering student at Government Engineering College, Hassan.",
    "I enjoy exploring how technology works and transforming ideas into practical applications. My interests include software engineering, artificial intelligence, backend development, and automation.",
    "Through academic projects, hackathons, and independent learning, I continue to develop my technical abilities and problem-solving approach.",
    "I believe in continuous learning, experimentation, and building technology that creates meaningful impact."
  ],
  pillars: [
    {
      title: "Curious Technology Enthusiast",
      description: "Constantly deconstructing how modern digital systems, LLMs, and distributed workflows operate under the hood."
    },
    {
      title: "Practical Project Builder",
      description: "Translating theoretical algorithmic knowledge into functional prototypes, full-stack applications, and automation pipelines."
    },
    {
      title: "Competitive Hackathon Spirit",
      description: "Thriving under time constraints, building solutions with cross-functional teams, and achieving podium finishes."
    },
    {
      title: "Continuous Learner",
      description: "Holding a 9.0 CGPA while aggressively teaching myself bleeding-edge tech like Groq API, n8n, and reactive frontends."
    }
  ]
};

export const SKILL_CATEGORIES = [
  {
    id: "programming",
    name: "Programming",
    icon: "Code2",
    skills: [
      { name: "Python", level: "Core Strength", desc: "Object-oriented programming, data structures, backend scripts, and API integration" },
      { name: "Java", level: "Academic & OOP", desc: "Object-oriented principles, modular architecture, core concepts" },
      { name: "C", level: "Systems Foundation", desc: "Memory management, pointers, foundational algorithmic logic" }
    ]
  },
  {
    id: "frontend",
    name: "Frontend",
    icon: "Layout",
    skills: [
      { name: "React", level: "Modern UI", desc: "Component architecture, hooks, state management, dynamic interactivity" },
      { name: "JavaScript", level: "ES6+", desc: "Asynchronous programming, DOM manipulation, promises, fetch API" },
      { name: "HTML5", level: "Semantic Markup", desc: "Accessibility-first document structure, SEO fundamentals" },
      { name: "CSS3 & Tailwind", level: "Design Systems", desc: "Responsive layouts, flexbox, CSS grid, utility-first UI styling" }
    ]
  },
  {
    id: "backend",
    name: "Backend",
    icon: "Server",
    skills: [
      { name: "Python", level: "Backend Services", desc: "Server scripting, computational routines, integration bridges" },
      { name: "Flask", level: "Micro-framework", desc: "Lightweight REST API endpoints, routing, request parsing, authentication" },
      { name: "REST APIs", level: "Architecture", desc: "Stateless JSON contract design, HTTP verbs, error handling, token handling" }
    ]
  },
  {
    id: "database",
    name: "Database",
    icon: "Database",
    skills: [
      { name: "MongoDB", level: "NoSQL Data Store", desc: "Document modeling, collections, JSON aggregation pipelines, CRUD operations" }
    ]
  },
  {
    id: "ai",
    name: "Artificial Intelligence",
    icon: "Sparkles",
    skills: [
      { name: "Groq API", level: "Fast Inference", desc: "Ultra-low latency LLM inference integration for real-time document analysis" },
      { name: "LLM API Integration", level: "Generative AI", desc: "Prompt architecture, context feeding, structured JSON response parsing" },
      { name: "AI-Powered Apps", level: "End-to-End", desc: "Integrating intelligent reasoning layers into conventional web applications" }
    ]
  },
  {
    id: "automation",
    name: "Automation",
    icon: "Workflow",
    skills: [
      { name: "n8n", level: "Visual Pipelines", desc: "Self-hosted workflow automations, webhook listeners, multi-step integrations" },
      { name: "Workflow Automation", level: "Efficiency", desc: "Connecting distinct APIs, automating notifications, event triggers" }
    ]
  },
  {
    id: "tools",
    name: "Developer Tools",
    icon: "Terminal",
    skills: [
      { name: "Git", level: "Version Control", desc: "Branching, committing, staging, conflict resolution" },
      { name: "GitHub", level: "Collaboration", desc: "Remote repositories, code hosting, open-source workflow" },
      { name: "VS Code", level: "Primary IDE", desc: "Customized debugging environments, extensions, productivity setups" },
      { name: "npm", level: "Package Manager", desc: "Dependency lifecycle management, script orchestration" }
    ]
  }
];

export const WHAT_I_EXPLORE = [
  {
    title: "AI-Powered Applications",
    subtitle: "High-Speed Inference & LLM Integration",
    description: "Designing software where artificial intelligence is not merely a gimmick, but an intelligent computational engine. Leveraging Groq's LPUs for sub-second text analysis, ATS scoring, and automated candidate guidance.",
    tags: ["Groq API", "LLM Integration", "Prompt Engineering", "ATS Scoring"],
    accent: "violet"
  },
  {
    title: "Workflow Automation",
    subtitle: "Event-Driven Efficiency with n8n",
    description: "Architecting seamless data flows between disconnected services. Building automated webhook triggers, event listeners, and data transformation pipelines that eliminate manual operational bottlenecks.",
    tags: ["n8n", "Webhooks", "API Connectors", "Event-Driven"],
    accent: "blue"
  },
  {
    title: "Full-Stack Web Engineering",
    subtitle: "React Frontend + Flask Backend + MongoDB",
    description: "Bridging snappy, reactive client interfaces with lightweight, robust Python microservices and flexible document databases. Focused on clean separation of concerns and maintainable code.",
    tags: ["React", "Flask", "MongoDB", "REST APIs"],
    accent: "emerald"
  },
  {
    title: "Algorithmic Problem Solving",
    subtitle: "Core Logic, Data Structures & Hackathons",
    description: "Maintaining technical rigor through continuous problem-solving on platforms like LeetCode and applying algorithmic logic under strict deadlines during high-stakes hackathon sprints.",
    tags: ["Algorithms", "Data Structures", "LeetCode", "Hackathons"],
    accent: "cyan"
  }
];

export const PROJECTS = [
  {
    id: "ai-resume-review",
    title: "AI Resume Review System",
    category: "Full-Stack AI Application",
    status: "Developed",
    statusType: "success",
    featured: true,
    thumbnailType: "resume-ai",
    description: "An AI-powered resume analysis platform designed to help candidates improve their resumes through intelligent feedback, ATS analysis, skill-gap identification, and actionable suggestions.",
    technologies: ["React", "Python", "Flask", "MongoDB", "Groq API"],
    features: [
      "PDF and DOCX resume uploads with text parsing",
      "AI-powered contextual resume analysis using Groq LLM",
      "Applicant Tracking System (ATS) compatibility evaluation",
      "Automated skill-gap identification against industry benchmarks",
      "Actionable bullet-point improvement recommendations",
      "Persistent user analysis history and progress tracking",
      "Secure user authentication features"
    ],
    github: "https://github.com/bhoomikavathsalya21/AI-Resume-Review-System",
    demo: null, // As specified: do not invent live demo links
    architecture: "React Single Page Application communicates via REST APIs with a Python Flask service. The backend coordinates resume parsing, queries MongoDB for user history and profile data, and interfaces with the Groq API for rapid LLM feedback generation."
  },
  {
    id: "campus-voice",
    title: "Campus Voice",
    category: "Campus Communication Portal",
    status: "Development Project",
    statusType: "in-progress",
    featured: true,
    thumbnailType: "campus-voice",
    description: "A centralized campus communication portal engineered to organize academic announcements, college events, placement updates, club activities, and important notices in one coherent feed.",
    technologies: ["React", "Vite", "Tailwind CSS"],
    categories: [
      "Academic Notices",
      "College Events",
      "Placement Updates",
      "Student Clubs",
      "Urgent Circulars"
    ],
    features: [
      "Multi-channel category filtering for targeted student discovery",
      "Clean visual hierarchy for urgent vs standard notifications",
      "Responsive mobile-first layout tailored for on-the-go student access",
      "Interactive event preview cards with dates and venue details"
    ],
    github: null,
    demo: null,
    architecture: "Lightweight frontend built with Vite and React, leveraging Tailwind CSS for modular responsive components and smooth UI transitions across varied screen sizes."
  },
  {
    id: "campus-os",
    title: "Campus OS",
    category: "Hackathon Solution",
    status: "Hackathon Project",
    statusType: "hackathon",
    featured: false,
    thumbnailType: "campus-os",
    description: "A campus-focused digital solution developed in a high-intensity hackathon environment, associated with the 'Find, Get and Confirm' track to streamline student resource discovery.",
    technologies: ["Rapid Prototyping", "Full-Stack Logic", "UI Architecture"],
    features: [
      "Developed for the 'Find, Get and Confirm' hackathon track",
      "Rapidly designed and coded under time constraints",
      "Collaborative teamwork and dynamic feature prioritization",
      "Focused on reducing student friction in discovering campus resources"
    ],
    github: null,
    demo: null,
    architecture: "Built during a fast-paced hackathon sprint with focus on UX ergonomics, clean modular workflows, and intuitive resource confirmation."
  },
  {
    id: "lifelink",
    title: "LifeLink",
    category: "AI + Emergency Response + Healthcare Concept",
    status: "Concept",
    statusType: "concept",
    featured: false,
    thumbnailType: "lifelink",
    description: "An emergency response platform concept designed to improve access to essential medical information and support rapid communication during critical medical emergencies.",
    technologies: ["AI Architecture", "Emergency Telemetry", "QR Technology", "Healthcare UX"],
    conceptFeatures: [
      "Instant QR-based medical profile access for first responders",
      "Automated emergency contact notifications with real-time location cues",
      "Hospital coordination and emergency room readiness alerting",
      "Ambulance-related information and transit status",
      "Structured emergency timeline for attending paramedics",
      "AI-assisted critical medical information summaries"
    ],
    github: null,
    demo: null,
    architecture: "Conceptual system design combining zero-friction physical QR access points, real-time push dispatch protocols, and privacy-preserving AI summarization of critical health parameters."
  }
];

export const ACHIEVEMENTS = [
  {
    id: "hackathon-6th",
    rank: "6th Place",
    title: "State-Level Hackathon",
    badge: "Top 6% Finalist",
    highlight: "6th place among 100 participating teams across the state",
    team: "Tensor Titans",
    category: "Hackathon",
    icon: "Trophy"
  },
  {
    id: "malnad-2nd",
    rank: "2nd Place",
    title: "Malnad Inter-College Competition",
    badge: "Podium Finish",
    highlight: "Secured second place in an inter-college team competition",
    prize: "Team Prize Pool: ₹6,000",
    category: "Competition",
    icon: "Award"
  },
  {
    id: "sslc-topper",
    rank: "97.44%",
    title: "SSLC Academic Distinction",
    badge: "Taluk Topper",
    highlight: "Achieved Taluk Topper recognition with an outstanding 97.44% aggregate score",
    category: "Academics",
    icon: "GraduationCap"
  },
  {
    id: "puc-academic",
    rank: "93.00%",
    title: "PUC Academic Achievement",
    badge: "PCMB Stream",
    highlight: "Scored 93% in Pre-University Course specializing in Physics, Chemistry, Math & Biology",
    category: "Academics",
    icon: "Medal"
  },
  {
    id: "engineering-cgpa",
    rank: "9.0 CGPA",
    title: "Engineering Academic Standing",
    badge: "Consistent Performance",
    highlight: "Maintained a cumulative 9.0 CGPA through 5 semesters of Computer Science & Engineering at GEC Hassan",
    category: "Academics",
    icon: "CheckCircle2"
  },
  {
    id: "internforte-training",
    rank: "10 Weeks",
    title: "InternForte Project Training",
    badge: "Applied Python",
    highlight: "Completed 10-week intensive Python project-based hands-on software development training",
    category: "Training",
    icon: "BookOpen"
  },
  {
    id: "ahlya-bootcamp",
    rank: "Completed",
    title: "Ahlya Technologies Bootcamp",
    badge: "Technical Immersion",
    highlight: "Active participant in technical bootcamp exploring real-world development workflows",
    category: "Bootcamp",
    icon: "Sparkles"
  }
];

export const EDUCATION_TIMELINE = [
  {
    period: "2023 — Present",
    level: "Bachelor of Engineering (B.E.)",
    field: "Computer Science & Engineering",
    institution: "Government Engineering College, Hassan",
    location: "Hassan, Karnataka",
    status: "Third Year — 5th Semester",
    metrics: "Cumulative CGPA: 9.0 / 10.0",
    description: "Core curriculum focusing on Data Structures, Algorithms, Operating Systems, Database Management Systems, Object-Oriented Programming, and Computer Networks. Actively applying classroom rigor to independent software projects.",
    highlights: ["CGPA 9.0 Academic Standing", "Active Technical Hackathon Competitor", "CSE Department Participant"]
  },
  {
    period: "Pre-University",
    level: "Pre-University Course (PUC)",
    field: "PCMB (Physics, Chemistry, Mathematics, Biology)",
    institution: "Pre-University Board",
    location: "Karnataka, India",
    status: "Completed",
    metrics: "Aggregate: 93.00%",
    description: "Rigorous science and mathematics foundation developing analytical reasoning, calculus, and scientific problem formulation.",
    highlights: ["93% Distinction", "Strong Mathematics & Scientific Foundation"]
  },
  {
    period: "Secondary School",
    level: "Secondary School Leaving Certificate (SSLC)",
    field: "General Secondary Education",
    institution: "Karnataka Secondary Education Board",
    location: "Karnataka, India",
    status: "Completed",
    metrics: "Aggregate: 97.44% — Taluk Topper",
    description: "Demonstrated early academic excellence, analytical discipline, and dedication, graduating as the Taluk Topper.",
    highlights: ["Taluk Topper Award", "97.44% Academic Merit"]
  }
];

export const LEARNING_JOURNEY_STEPS = [
  {
    title: "Foundations & C / Java",
    desc: "Built rock-solid mental models of memory management, algorithmic complexity, pointers, and object-oriented architecture."
  },
  {
    title: "Python & Hands-On Engineering",
    desc: "Undertook 10-week project-based training at InternForte, developing practical Python software and backend scripts."
  },
  {
    title: "Full-Stack Web Development",
    desc: "Mastered semantic HTML, modern CSS with Tailwind, asynchronous JavaScript, and component-driven React interfaces."
  },
  {
    title: "Backend Microservices & MongoDB",
    desc: "Constructed RESTful endpoints with Flask, handling user payloads, authentication, and document storage in MongoDB."
  },
  {
    title: "AI Integration & Groq LLM",
    desc: "Architected AI-powered applications connecting low-latency Groq LLM endpoints for contextual resume analysis and ATS scoring."
  },
  {
    title: "Workflow Automation with n8n",
    desc: "Explored visual automation pipelines, orchestrating webhooks and automating manual workflows."
  },
  {
    title: "Hackathons & Real-World Building",
    desc: "Represented GEC Hassan in state-level hackathons, securing 6th place out of 100 teams with team 'Tensor Titans'."
  }
];

export const CERTIFICATIONS = [
  {
    id: "internforte",
    title: "Python Project-Based Training",
    issuer: "InternForte",
    duration: "10-Week Intensive Program",
    description: "Comprehensive hands-on training focusing on practical Python development, building real software applications, and programming best practices.",
    status: "Completed",
    hasCertificateFile: false, // Clean placeholder provided for Bhoomika to attach image later
    placeholderNote: "Official Certificate file can be linked or viewed here."
  },
  {
    id: "ahlya",
    title: "Technical Bootcamp",
    issuer: "Ahlya Technologies",
    duration: "Technical Immersion",
    description: "Rigorous technical bootcamp covering software engineering methodologies, practical development practices, and modern tech workflows.",
    status: "Completed",
    hasCertificateFile: false,
    placeholderNote: "Official Certificate file can be linked or viewed here."
  }
];
