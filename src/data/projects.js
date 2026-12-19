const projectsData = [
    {
        id: 1,
        title: "AI Resume Review System",
        subtitle: "AI-Powered Resume Analysis Platform",
        category: "AI & Full Stack",
        description:
            "A web application that analyzes uploaded resumes and provides ATS-related feedback, skill insights, and AI-powered suggestions to help users improve their resumes.",

        image: "/projects/ai-resume.png",

        technologies: [
            "React",
            "Python",
            "Flask",
            "MongoDB",
            "Groq API",
        ],

        features: [
            "PDF and DOCX resume uploads",
            "ATS compatibility analysis",
            "Skill identification and feedback",
            "AI-generated improvement suggestions",
            "Resume analysis history",
        ],

        problem:
            "Job applicants may find it difficult to understand how well their resumes match job requirements and identify areas for improvement.",

        solution:
            "A web-based resume review platform that analyzes uploaded resumes and provides structured feedback, skill insights, and improvement suggestions.",

        challenges: [
            "Integrating React frontend with Flask backend",
            "Handling PDF and DOCX file uploads",
            "Extracting and processing resume content",
            "Integrating AI analysis through an API",
        ],

        github:
            "https://github.com/bhoomikavathsalya21/AI-Resume-Review-System",

        liveDemo: "",

        featured: true,
        status: "Developed",
        role: "Project Developer",
        duration: "",
    },

    {
        id: 2,
        title: "Campus Voice",
        subtitle: "Campus Announcement and Communication Portal",
        category: "Web Development",

        description:
            "A campus-focused web portal designed to organize academic announcements, events, placement updates, club activities, and important notices in one place.",

        image: "/projects/campus-voice.png",

        technologies: [
            "React",
            "JavaScript",
            "Tailwind CSS",
        ],

        features: [
            "Organized announcement categories",
            "Academic updates",
            "Event announcements",
            "Placement information",
            "Club activities and important notices",
        ],

        problem:
            "Students may need to check multiple communication channels to find academic notices, events, placement updates, and campus information.",

        solution:
            "A centralized campus communication portal designed to make important college announcements easier to access and organize.",

        challenges: [
            "Designing an organized announcement structure",
            "Creating a user-friendly interface",
            "Planning different campus information categories",
        ],

        github: "",
        liveDemo: "",

        featured: true,
        status: "Developed",
        role: "Project Developer",
        duration: "",
    },
];

export default projectsData;