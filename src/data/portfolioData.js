export const PERSONAL_INFO = {
  name: "Bhoomika",
  fullName: "Bhoomika Mahesh",
  projectTitle: "BHOOMIKA — DIGITAL ATELIER",
  title: "Aspiring Software Engineer",
  tagline: "Curiosity in motion. Ideas into innovation.",
  heroIntro: "Exploring technology, building meaningful solutions, and turning innovative ideas into reality.",
  supportingText: "I'm a Computer Science and Engineering student passionate about AI/ML systems, Python backend engineering, full-stack development, and building technology that solves real-world problems.",
  location: "Hassan, Karnataka, India",
  college: "Government Engineering College, Hassan",
  degree: "B.E. Computer Science and Engineering",
  academicStatus: "Third-year engineering student, 5th semester",
  sgpa: "8.89",
  sgpaLabel: "4th Semester SGPA",
  email: "bhoomikavathsalya21@gmail.com",
  github: "https://github.com/bhoomikavathsalya21",
  linkedin: "https://linkedin.com/in/bhoomika-mahesh-b43b54329",
  leetcode: "https://leetcode.com/u/Bhoomikamahesh/",
  availability: "Open to AI/ML, Python & Software Engineering Internships",
  statusBadge: "3rd Year CSE · GEC Hassan",
};

export const FLOATING_HERO_LABELS = [
  { text: "AI / ML BUILDER", position: "top-10 left-6 sm:left-12", delay: 0 },
  { text: "PYTHON DEVELOPER", position: "top-24 right-4 sm:right-10", delay: 100 },
  { text: "GRAPHRAG & AGENTS", position: "bottom-32 left-4 sm:left-16", delay: 200 },
  { text: "SOFTWARE ENGINEER", position: "bottom-16 right-6 sm:right-14", delay: 300 }
];

export const ROTATING_TITLES = [
  "AI/ML Engineer Intern",
  "Python Developer Intern",
  "Software Engineer Intern",
  "Creative Problem Solver"
];

export const HIGHLIGHT_STATS = [
  { value: "8.89", label: "4th Sem SGPA", sublabel: "GEC Hassan · 5th Sem CSE" },
  { value: "2nd", label: "Code Forge", sublabel: "Pragathya '26 State Fest" },
  { value: "6th", label: "AIthonathon 2.0", sublabel: "Out of 100 teams" },
  { value: "97.44%", label: "SSLC Score", sublabel: "Secondary Education" }
];

export const ABOUT_STORY = {
  quote: "Beyond the Code.",
  paragraphs: [
    "I'm Bhoomika, a third-year Computer Science and Engineering student at Government Engineering College, Hassan.",
    "I enjoy exploring how technology works and transforming ideas into practical applications. My interests include artificial intelligence, GraphRAG and multi-agent architectures, backend engineering, and full-stack development.",
    "Through hands-on projects, state-level hackathons, and independent learning, I continue to develop my technical abilities and problem-solving approach.",
    "I believe in continuous learning, experimentation, and building technology that creates meaningful impact."
  ],
  pillars: [
    {
      title: "AI & Knowledge Systems",
      description: "Architecting GraphRAG pipelines, multi-agent LangGraph workflows, and multimodal media screening engines."
    },
    {
      title: "Practical Project Builder",
      description: "Translating complex requirements into working Python, FastAPI, Flask, and React applications."
    },
    {
      title: "Competitive Hackathon Spirit",
      description: "Securing 2nd Prize at Pragathya '26 Code Forge and 6th place among 100 teams at AIthonathon 2.0."
    },
    {
      title: "Continuous Learner",
      description: "Maintaining an 8.89/10 4th Semester SGPA while building with Neo4j, ChromaDB, Whisper, and Docker Compose."
    }
  ]
};

export const SKILL_CATEGORIES = [
  {
    id: "programming",
    name: "Programming",
    icon: "Code2",
    skills: [
      { name: "Python", level: "Core Language", desc: "Backend services, AI/ML pipelines, GraphRAG, multi-agent workflows, and data processing" },
      { name: "JavaScript", level: "Frontend & Web", desc: "Modern ES6+, asynchronous API integration, interactive React UIs" },
      { name: "Java (Basics)", level: "Academic OOP", desc: "Foundational object-oriented programming and core algorithmic concepts" },
      { name: "C (Basics)", level: "Systems Foundation", desc: "Procedural programming, pointers, and foundational data structures" }
    ]
  },
  {
    id: "frontend",
    name: "Frontend",
    icon: "Layout",
    skills: [
      { name: "HTML", level: "Semantic Markup", desc: "Structured, accessible web layouts and document architecture" },
      { name: "CSS", level: "Styling & Responsive", desc: "Responsive grid/flexbox layouts and modern UI styling" },
      { name: "React.js", level: "Component UI", desc: "Interactive single-page applications, hooks, state management, and REST integration" }
    ]
  },
  {
    id: "backend",
    name: "Backend",
    icon: "Server",
    skills: [
      { name: "Flask", level: "REST Microservices", desc: "Python web APIs, PDF/DOCX parsing endpoints, authentication, and MongoDB integration" },
      { name: "FastAPI", level: "Async & Streaming", desc: "High-performance APIs with Server-Sent Events (SSE) for real-time agent and ML pipelines" },
      { name: "REST APIs", level: "API Design", desc: "Clean JSON contracts, status handling, and multi-service integration" }
    ]
  },
  {
    id: "ai",
    name: "AI/ML",
    icon: "Sparkles",
    skills: [
      { name: "Generative AI", level: "Applied AI", desc: "Building grounded, explainable AI applications for compliance, finance, and career tooling" },
      { name: "LLMs", level: "Orchestration", desc: "Structured prompting, tool/agent orchestration, and schema-constrained generation" },
      { name: "RAG", level: "Retrieval", desc: "Semantic chunking, vector retrieval, and grounded context generation" },
      { name: "GraphRAG", level: "Knowledge Graphs", desc: "Combining knowledge graph traversal with vector retrieval for multi-hop reasoning" },
      { name: "Whisper", level: "Speech-to-Text", desc: "Local timestamped audio transcription for multilingual video screening" },
      { name: "OpenCV", level: "Computer Vision", desc: "Keyframe extraction, scene-change detection, and chart heuristic analysis" },
      { name: "Gemini API", level: "Multimodal LLM", desc: "Multimodal video, audio, and text compliance evaluation" },
      { name: "Groq API", level: "Fast Inference", desc: "Low-latency LLM inference for GraphRAG, agent negotiation, and resume review" },
      { name: "Embeddings", level: "Semantic Search", desc: "Local MiniLM / sentence-transformers embeddings for semantic similarity matching" }
    ]
  },
  {
    id: "database",
    name: "Databases & Graphs",
    icon: "Database",
    skills: [
      { name: "MongoDB", level: "Document Store", desc: "Storing user profiles, resume evaluation records, and analysis history" },
      { name: "Neo4j", level: "Graph Database", desc: "Persisting regulatory knowledge graphs and executing read-only Cypher queries" },
      { name: "NetworkX", level: "In-Memory Graph", desc: "Building and traversing entity-relationship graphs via k-hop BFS" },
      { name: "ChromaDB", level: "Vector Database", desc: "Indexing and querying embedded claims for semantic similarity detection" }
    ]
  },
  {
    id: "tools",
    name: "Tools",
    icon: "Terminal",
    skills: [
      { name: "Git", level: "Version Control", desc: "Branching, committing, and collaborative source control" },
      { name: "GitHub", level: "Code Hosting", desc: "Managing project repositories, documentation, and releases" },
      { name: "VS Code", level: "Primary IDE", desc: "Python and JavaScript development, debugging, and workspace tooling" },
      { name: "Docker Compose", level: "Containerization", desc: "Running local Neo4j and multi-service development environments" }
    ]
  }
];

export const WHAT_I_EXPLORE = [
  {
    title: "GraphRAG & Regulatory AI",
    subtitle: "Knowledge Graphs + Grounded Retrieval",
    description: "Combining NetworkX/Neo4j knowledge graphs with local embeddings and citation grounding checks to answer complex Indian GST and Income Tax questions accurately.",
    tags: ["GraphRAG", "Neo4j", "NetworkX", "Embeddings"],
    accent: "violet"
  },
  {
    title: "Multi-Agent Systems",
    subtitle: "LangGraph State Machines & Coordination",
    description: "Designing specialized collaborating agents in LangGraph that forecast demand, evaluate inventory, and negotiate procurement decisions with real-time SSE visibility.",
    tags: ["LangGraph", "FastAPI", "Groq API", "Agents"],
    accent: "blue"
  },
  {
    title: "Multimodal AI Screening",
    subtitle: "Whisper + OpenCV + ChromaDB + Gemini",
    description: "Building explainable media screening pipelines that combine FFmpeg, Whisper transcription, OpenCV keyframe heuristics, and semantic claim matching.",
    tags: ["Whisper", "OpenCV", "ChromaDB", "Gemini API"],
    accent: "emerald"
  },
  {
    title: "Full-Stack Engineering",
    subtitle: "React.js + Flask / FastAPI + Databases",
    description: "Bridging clean, responsive web interfaces with Python REST APIs, MongoDB, SQLite, and containerized tooling via Docker Compose.",
    tags: ["React.js", "FastAPI", "Flask", "MongoDB"],
    accent: "cyan"
  }
];

export const PROJECTS = [
  {
    id: "regulatory-graphrag",
    tier: "primary",
    number: "01",
    title: "Regulatory GraphRAG – Indian GST and Income Tax Knowledge Assistant",
    shortTitle: "Regulatory GraphRAG",
    category: "GraphRAG & Regulatory Document Intelligence",
    status: "Featured Project",
    statusType: "success",
    featured: true,
    problemStatement: "Standard vector-only RAG struggles with cross-referenced Indian tax statutes where eligibility depends on connected provisions, exceptions, and forms across sections.",
    description: "A Graph-based Retrieval-Augmented Generation (GraphRAG) assistant that ingests Indian GST and Income Tax provisions into a knowledge graph and answers compliance queries strictly from graph facts and statute text with citations.",
    contribution: "Designed and built the end-to-end GraphRAG pipeline covering provision-aware document chunking, three-layer entity/relation extraction, dual NetworkX/Neo4j graph backends, local MiniLM embeddings, and citation grounding verification.",
    technologies: ["Python", "Neo4j", "NetworkX", "Embeddings", "Groq API", "Docker Compose"],
    features: [
      "Provision-aware chunking (1 chunk = 1 statutory section) for GST & Income Tax documents",
      "Three-layer extraction: curated seed triples, regex cross-reference rules, and schema-restricted LLM extraction",
      "Dual graph store interface supporting NetworkX (in-memory BFS) and Neo4j (variable-length Cypher + Docker Compose)",
      "Local sentence-transformers (all-MiniLM-L6-v2) embeddings with NumPy cosine vector indexing",
      "K-hop graph expansion and grounding verification to flag invalid or uncited statutory sections",
      "Interactive Streamlit + PyVis graph visualization and read-only Text2Cypher explorer"
    ],
    github: "https://github.com/bhoomikavathsalya21/Regulatory-GraphRAG",
    demo: null,
    architecture: "Raw statutory documents pass through provision-aware loaders into a 3-stage extractor (seed triples, regex rules, schema-constrained LLM). Facts are stored in NetworkX or Neo4j alongside a local MiniLM VectorIndex. On query, entity linking + k-hop graph expansion retrieve connected provisions and statute text, followed by grounded LLM synthesis and citation validation."
  },
  {
    id: "multi-agent-supply-chain",
    tier: "primary",
    number: "02",
    title: "Multi-Agent Supply Chain Management System",
    shortTitle: "Multi-Agent Supply Chain",
    category: "Multi-Agent AI & Workflow Coordination",
    status: "Featured Project",
    statusType: "success",
    featured: true,
    problemStatement: "Supply-chain procurement requires coordinating demand forecasting, warehouse stock checks, and multi-round supplier price negotiation—tasks that become opaque and hard to audit in a single monolithic LLM prompt.",
    description: "A multi-agent AI procurement system using LangGraph that coordinates specialized agents to forecast demand spikes, evaluate warehouse inventory, negotiate unit prices with suppliers, and stage purchase orders for human approval.",
    contribution: "Implemented the LangGraph StateGraph orchestration, specialized agent roles with controlled information asymmetry, FastAPI Server-Sent Events (SSE) streaming, SQLite ERP schema, and rule-based deterministic fallback.",
    technologies: ["Python", "LangGraph", "FastAPI", "Groq API", "SQLite"],
    features: [
      "LangGraph StateGraph orchestrating 5 specialized roles: Market Research, Vendor, Buyer, Supplier, and Procurement Manager",
      "Information asymmetry in negotiation: Buyer sees historical prices while only Supplier accesses private floor pricing",
      "Real-time FastAPI Server-Sent Events (SSE) streaming each agent's step and decision to the browser UI",
      "SQLite mock ERP tracking SKUs, 180-day sales history, supplier catalogs, negotiation logs, and purchase orders",
      "Human-in-the-loop purchase order approval (`PENDING_APPROVAL`) and deterministic mock fallback mode"
    ],
    github: "https://github.com/bhoomikavathsalya21/Multi-Agent-Supply-Chain",
    demo: null,
    architecture: "Browser UI connects via EventSource to FastAPI `/api/run/stream`. FastAPI streams updates from a LangGraph `StateGraph` sharing `ProcurementState` across Market Research -> Vendor -> Buyer <-> Supplier negotiation loop -> Procurement Manager, backed by SQLite ERP tools and Groq JSON-mode inference."
  },
  {
    id: "multimodal-finfluencer",
    tier: "primary",
    number: "03",
    title: "Multimodal Finfluencer Fraud Detection Engine",
    shortTitle: "Finfluencer Fraud Detection",
    category: "Multimodal AI Screening Prototype",
    status: "Prototype / Screening Engine",
    statusType: "in-progress",
    featured: true,
    problemStatement: "Misleading short-form financial videos combine spoken promises, overlaid trading/P&L screenshots, and call-to-action links that text-only moderation cannot reliably screen.",
    description: "A local multimodal screening prototype inspired by SEBI's Project SUDARSAN that analyzes short-form financial videos across audio, vision, and semantic claims to surface explainable risk indicators, evidence, and timestamps for human review.",
    contribution: "Built the FastAPI SSE pipeline integrating FFmpeg media extraction, OpenAI Whisper timestamped transcription, OpenCV keyframe/chart heuristics, ChromaDB + sentence-transformers claim matching, and Gemini API compliance verdicts.",
    technologies: ["Python", "FastAPI", "Whisper", "OpenCV", "FFmpeg", "ChromaDB", "Gemini API"],
    features: [
      "FFmpeg audio extraction and OpenAI Whisper speech-to-text with timestamped transcript segments",
      "OpenCV scene-change keyframe extraction and explainable chart/P&L heuristic scoring",
      "Transparent regex red-flag rules for guaranteed return promises and Telegram VIP solicitations",
      "ChromaDB + sentence-transformers vector similarity matching against known scam claim patterns",
      "Gemini API multimodal compliance verdict blended into a 0–100 risk score with human-review evidence"
    ],
    github: "https://github.com/bhoomikavathsalya21/Multimodal-Finfluencer-Fraud-Detection",
    demo: null,
    architecture: "Uploaded videos or URLs (via yt-dlp) enter a FastAPI Server-Sent Events pipeline: FFmpeg + Whisper transcribe timestamped audio, OpenCV extracts keyframes and computes chart heuristics, regex rules and ChromaDB MiniLM embeddings flag suspicious claims, and Gemini API produces a structured verdict with timestamps for human review."
  },
  {
    id: "ai-resume-review",
    tier: "secondary",
    number: "04",
    title: "AI Resume Review System",
    shortTitle: "AI Resume Review",
    category: "Full-Stack AI Application",
    status: "Developed",
    statusType: "success",
    featured: false,
    problemStatement: "Job seekers often lack structured, actionable feedback on how well their resumes pass ATS screening and where technical skill gaps exist.",
    description: "An AI-powered resume analysis platform designed to help candidates improve their resumes through intelligent feedback, ATS compatibility analysis, skill-gap identification, and actionable suggestions.",
    contribution: "Built the React.js frontend, Python Flask REST APIs, PDF/DOCX parsing pipeline, MongoDB persistence for analysis history, and Groq API integration.",
    technologies: ["React.js", "Python", "Flask", "MongoDB", "Groq API"],
    features: [
      "PDF and DOCX resume uploads with automated text extraction",
      "AI-powered contextual resume evaluation using Groq API",
      "Applicant Tracking System (ATS) compatibility analysis",
      "Skill-gap identification and actionable improvement recommendations",
      "User authentication and persistent analysis history in MongoDB"
    ],
    github: "https://github.com/bhoomikavathsalya21/AI-Resume-Review-System",
    demo: null,
    architecture: "React.js Single Page Application communicates via REST APIs with a Python Flask backend, which parses uploaded resumes, stores user analysis history in MongoDB, and queries the Groq API for structured feedback."
  },
  {
    id: "campus-voice",
    tier: "archive",
    number: "05",
    title: "Campus Voice",
    shortTitle: "Campus Voice",
    category: "Campus Communication Portal",
    status: "Development Project",
    statusType: "in-progress",
    featured: false,
    problemStatement: "College announcements, placement updates, and club notices are often scattered across informal messaging groups.",
    description: "A centralized campus communication portal engineered to organize academic announcements, college events, placement updates, club activities, and important notices in one coherent interface.",
    contribution: "Designed and implemented the responsive frontend UI and multi-channel category filtering.",
    technologies: ["React.js", "Vite", "Tailwind CSS"],
    categories: [
      "Academic Notices",
      "College Events",
      "Placement Updates",
      "Student Clubs",
      "Urgent Circulars"
    ],
    features: [
      "Multi-channel category filtering for targeted student discovery",
      "Visual hierarchy distinguishing urgent notices from general updates",
      "Responsive mobile-first layout for student access"
    ],
    github: null,
    demo: null,
    architecture: "Frontend application built with React.js, Vite, and Tailwind CSS for modular, responsive campus communication."
  },
  {
    id: "campus-os",
    tier: "archive",
    number: "06",
    title: "Campus OS",
    shortTitle: "Campus OS",
    category: "Hackathon Solution",
    status: "Hackathon Project",
    statusType: "hackathon",
    featured: false,
    problemStatement: "Students need faster, unified discovery of campus resources and workflows during high-friction academic schedules.",
    description: "A campus-focused digital solution developed in a hackathon environment, associated with the 'Find, Get and Confirm' track to streamline student resource discovery.",
    contribution: "Collaborated in a hackathon sprint to design workflows, prioritize features, and build the rapid prototype.",
    technologies: ["Rapid Prototyping", "Full-Stack Logic", "UI Architecture"],
    features: [
      "Built for the 'Find, Get and Confirm' hackathon track",
      "Rapidly designed and implemented under hackathon time constraints",
      "Focused on reducing student friction in discovering campus resources"
    ],
    github: "https://github.com/bhoomikavathsalya21/campus-os",
    demo: null,
    architecture: "Rapid hackathon prototype focused on intuitive resource discovery and confirmation workflows."
  },
  {
    id: "lifelink",
    tier: "archive",
    number: "07",
    title: "LifeLink",
    shortTitle: "LifeLink",
    category: "AI + Emergency Response Concept",
    status: "Concept",
    statusType: "concept",
    featured: false,
    problemStatement: "First responders often lose critical minutes during emergencies due to lack of immediate access to a patient's medical profile and contact history.",
    description: "An emergency response platform concept designed to improve access to essential medical information and support communication during critical medical emergencies.",
    contribution: "Authored the system concept, emergency triage flow, and QR-based medical profile architecture.",
    technologies: ["System Concept", "QR Access Flow", "Healthcare UX"],
    conceptFeatures: [
      "Instant QR-based medical profile access for first responders",
      "Emergency contact notifications and hospital coordination",
      "Structured emergency timeline and AI-assisted medical summaries"
    ],
    github: null,
    demo: null,
    architecture: "Conceptual system design combining QR medical profile access with emergency contact alerting and AI-assisted summaries."
  }
];

export const ACHIEVEMENTS = [
  {
    id: "code-forge-2nd",
    rank: "2nd Prize",
    title: "Code Forge — Pragathya '26",
    badge: "State-Level Fest",
    highlight: "Secured 2nd Prize in Code Forge (2-day Software Hackathon) at Pragathya '26 State-Level Entrepreneurial Fest, Malnad College of Engineering, Hassan (October 2026).",
    prize: "Team Prize Pool: ₹6,000",
    category: "Hackathon",
    icon: "Award"
  },
  {
    id: "aithonathon-6th",
    rank: "6th / 100",
    title: "AIthonathon 2.0: Building AI Agents",
    badge: "Top 6% Finalist",
    highlight: "Achieved 6th Place among 100 participating teams in AIthonathon 2.0: Building AI Agents (Automathon 2.0), Malnad College of Engineering, Hassan (November 2026).",
    team: "Tensor Titans",
    category: "Hackathon",
    icon: "Trophy"
  },
  {
    id: "engineering-sgpa",
    rank: "8.89 / 10",
    title: "4th Semester SGPA",
    badge: "B.E. CSE · 5th Sem",
    highlight: "Achieved 8.89/10 SGPA in 4th Semester of B.E. Computer Science and Engineering at Government Engineering College, Hassan.",
    category: "Academics",
    icon: "CheckCircle2"
  },
  {
    id: "sslc-academic",
    rank: "97.44%",
    title: "SSLC Academic Distinction",
    badge: "Academic Merit",
    highlight: "Achieved an aggregate score of 97.44% in the Secondary School Leaving Certificate (SSLC) examination.",
    category: "Academics",
    icon: "GraduationCap"
  },
  {
    id: "puc-academic",
    rank: "93.00%",
    title: "PUC Academic Achievement",
    badge: "PCMB Stream",
    highlight: "Scored 93.00% in Pre-University Course specializing in Physics, Chemistry, Mathematics & Biology.",
    category: "Academics",
    icon: "Medal"
  },
  {
    id: "internforte-training",
    rank: "10 Weeks",
    title: "InternForte Internship Training",
    badge: "Online Python",
    highlight: "Completed 10-week online Python project-based training focused on applied Python software development.",
    category: "Training",
    icon: "BookOpen"
  },
  {
    id: "ahlya-bootcamp",
    rank: "Completed",
    title: "Ahlya Technologies Bootcamp",
    badge: "October 2026",
    highlight: "Completed technical bootcamp with industry-oriented exposure to professional communication, team collaboration, project coordination, web development, AI tools, and software project maintenance.",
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
    metrics: "4th Semester SGPA: 8.89 / 10",
    description: "Core curriculum focusing on Data Structures, Algorithms, Operating Systems, Database Management Systems, Object-Oriented Programming, and Computer Networks, complemented by hands-on AI/ML and backend engineering projects.",
    highlights: ["4th Semester SGPA: 8.89/10", "Third Year — 5th Semester", "AI/ML & Hackathon Builder"]
  },
  {
    period: "Pre-University",
    level: "Pre-University Course (PUC)",
    field: "PCMB (Physics, Chemistry, Mathematics, Biology)",
    institution: "Karnataka Pre-University Board",
    location: "Karnataka, India",
    status: "Completed",
    metrics: "Aggregate: 93.00%",
    description: "Rigorous science and mathematics foundation developing analytical reasoning, calculus, and scientific problem formulation.",
    highlights: ["93.00% Distinction", "Strong Mathematics & Scientific Foundation"]
  },
  {
    period: "Secondary School",
    level: "Secondary School Leaving Certificate (SSLC)",
    field: "General Secondary Education",
    institution: "Karnataka Secondary Education Board",
    location: "Karnataka, India",
    status: "Completed",
    metrics: "Aggregate: 97.44%",
    description: "Demonstrated strong academic discipline and analytical consistency in secondary education.",
    highlights: ["97.44% Aggregate", "Academic Merit"]
  }
];

export const LEARNING_JOURNEY_STEPS = [
  {
    title: "Foundations & C / Java",
    desc: "Built core mental models of procedural logic, pointers, algorithmic complexity, and object-oriented programming."
  },
  {
    title: "Python & Online Project Training",
    desc: "Completed 10-week online Python project-based training at InternForte, strengthening applied Python fundamentals."
  },
  {
    title: "Full-Stack Web Engineering",
    desc: "Built interactive React.js frontends connected with Python Flask and FastAPI REST backends and MongoDB."
  },
  {
    title: "GraphRAG & Knowledge Systems",
    desc: "Engineered Regulatory GraphRAG combining NetworkX/Neo4j knowledge graphs, MiniLM embeddings, and citation grounding."
  },
  {
    title: "Multi-Agent & Multimodal AI",
    desc: "Built LangGraph multi-agent procurement workflows and multimodal video/audio screening with Whisper, OpenCV, ChromaDB, and Gemini API."
  },
  {
    title: "Hackathons & Technical Bootcamp",
    desc: "Won 2nd Prize at Code Forge (Pragathya '26) and placed 6th among 100 teams at AIthonathon 2.0, alongside Ahlya Technologies' technical bootcamp."
  }
];

export const CERTIFICATIONS = [
  {
    id: "code-forge",
    title: "Code Forge — 2nd Prize (Software Hackathon)",
    issuer: "ME-RIISE Foundation, Malnad College of Engineering, Hassan",
    event: "Pragathya '26 State-Level Entrepreneurial Fest",
    duration: "30–31 October 2026",
    description: "Certificate of Achievement for securing 2nd Prize in Code Forge, a 2-day state-level software hackathon supported by Dept. of Electronics, IT, Bt and S&T, Government of Karnataka.",
    status: "2nd Prize",
    category: "Hackathon Award",
    image: "/certificates/code-forge-2nd-prize.jpg"
  },
  {
    id: "aithonathon",
    title: "AIthonathon 2.0 — 6th Place out of 100 Teams",
    issuer: "Department of CSE (AI & ML), Malnad College of Engineering, Hassan",
    event: "Automathon 2.0 – Building AI Agents",
    duration: "11–12 November 2026",
    description: "Certificate of Participation & Merit for securing 6th place out of 100 participating teams in Building AI Agents.",
    status: "6th / 100 Teams",
    category: "AI Agents Hackathon",
    image: "/certificates/aithonathon-6th-place.jpg"
  },
  {
    id: "internforte",
    title: "Python Project-Based Internship Training",
    issuer: "InternForte",
    event: "Certificate of Internship Training",
    duration: "10 Weeks · Online",
    description: "Successfully completed 10 weeks of online project-based training in Python.",
    status: "Completed",
    category: "Internship Training",
    image: "/certificates/internforte-python.png"
  },
  {
    id: "ahlya",
    title: "Technical Bootcamp — Web Dev, AI Tools & Real-Time Projects",
    issuer: "Ahlya Technologies",
    event: "Certificate of Completion",
    duration: "28 October 2026",
    description: "Completed technical bootcamp with hands-on exposure to web development, AI tools, real-time projects, professional communication, team collaboration, and software project maintenance.",
    status: "Completed",
    category: "Technical Bootcamp",
    image: "/certificates/ahlya-bootcamp.jpg"
  }
];
