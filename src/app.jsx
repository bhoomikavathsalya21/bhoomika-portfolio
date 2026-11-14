import React, { useState } from "react";
import {
    ArrowUpRight, Github, Linkedin, Mail, MapPin, Code2, Trophy,
    Users, Lightbulb, GraduationCap, BriefcaseBusiness, Menu, X,
    ExternalLink, Zap, Rocket, Star, CheckCircle2, Brain, Medal,
    Handshake,
} from "lucide-react";

const profile = {
    name: "Bhoomika",
    email: "bhoomikavathsalya21@gmail.com",
    github: "https://github.com/bhoomikavathsalya21",
    linkedin: "https://www.linkedin.com/in/bhoomika-mahesh-b43b54329/",
    leetcode: "https://leetcode.com/u/Bhoomikamahesh/",
};

const skills = [
    { title: "Programming", items: ["Python", "Java", "C", "JavaScript"] },
    { title: "Web Development", items: ["HTML", "CSS", "React", "Tailwind CSS"] },
    { title: "Tools & Technologies", items: ["Git", "GitHub", "n8n", "REST APIs"] },
    { title: "Core Concepts", items: ["Data Structures", "OOP", "DBMS", "Problem Solving"] },
];

const projects = [
    {
        number: "01",
        title: "AI Resume Review System",
        category: "Artificial Intelligence",
        description: "An AI-powered resume review system designed to analyze resumes, evaluate important details, and provide useful feedback to help candidates improve their resumes.",
        tags: ["AI", "Python", "Resume Analysis"],
        icon: Brain,
        link: profile.github,
    },
    {
        number: "02",
        title: "Bank Management System",
        category: "Software Development",
        description: "A banking application developed to manage essential banking operations, customer information, and account-related activities through a structured system.",
        tags: ["Programming", "Database", "Management System"],
        icon: BriefcaseBusiness,
        link: profile.github,
    },
    {
        number: "03",
        title: "Campus OS",
        category: "Hackathon Project",
        description: "A campus-focused project developed to bring useful student and campus-related functionalities together in one platform.",
        tags: ["Team Project", "Web Development", "Innovation"],
        icon: Rocket,
        link: "https://github.com/tejasM17/ZENITH",
    },
];

const automathonProjects = [
    {
        number: "01",
        title: "Hostel Mess Feedback Loop",
        description: "An automated feedback system designed to collect hostel mess feedback, organize student responses, and improve the overall feedback process.",
        tags: ["Automation", "Feedback System", "n8n"],
    },
    {
        number: "02",
        title: "Severity-Based Emergency Response Automation",
        description: "An automation workflow designed to identify emergency reports based on severity and support a more organized and timely response process.",
        tags: ["Workflow Automation", "Emergency Response", "n8n"],
    },
    {
        number: "03",
        title: "Placement – AI-Powered Mock Interview System",
        description: "An AI-powered mock interview concept designed to help students practise interviews, improve confidence, and prepare for placement opportunities.",
        tags: ["Artificial Intelligence", "Placement", "Interview Preparation"],
    },
];

const leadership = [
    {
        title: "Volunteer – College Hackathon 2026",
        organization: "Government Engineering College, Hassan",
        description: "Contributing as a volunteer for the 2026 college hackathon, supporting event activities, coordination, and the student innovation community.",
        icon: Handshake,
    },
    {
        title: "Student Coordinator",
        organization: "Compass Association",
        description: "Taking responsibility as a student coordinator, supporting association activities, communication, teamwork, and student participation.",
        icon: Users,
    },
    {
        title: "Active Hackathon Participant",
        organization: "Innovation & Technical Events",
        description: "Actively participating in hackathons and technical competitions, collaborating with teams, exploring ideas, and building practical solutions.",
        icon: Lightbulb,
    },
];

const leadershipQualities = [
    "Leadership & Initiative",
    "Team Collaboration",
    "Communication",
    "Problem-Solving Mindset",
    "Adaptability Under Pressure",
    "Time Management",
    "Event Coordination",
    "Continuous Learning",
    "Taking Responsibility",
];

const hobbies = [
    "Building coding projects",
    "Exploring AI tools and technologies",
    "Participating in hackathons",
    "Learning new technologies",
    "Creative problem-solving",
    "Collaborating on team projects",
];

const education = [
    {
        degree: "Bachelor of Engineering",
        branch: "Computer Science and Engineering",
        institution: "Government Engineering College, Hassan",
        score: "Currently Pursuing",
    },
    {
        degree: "Pre-University Course",
        branch: "PCMB",
        institution: "Pre-University Education",
        score: "93%",
    },
    {
        degree: "SSLC",
        branch: "Secondary School Education",
        institution: "School Education",
        score: "97.44%",
    },
];

function SectionHeading({ eyebrow, title, description }) {
    return (
        <div className="mb-12 max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
                {eyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
                {title}
            </h2>
            {description && (
                <p className="mt-4 leading-7 text-slate-400">{description}</p>
            )}
        </div>
    );
}

function App() {
    const [menuOpen, setMenuOpen] = useState(false);

    const navigation = [
        ["Home", "#home"],
        ["About", "#about"],
        ["Skills", "#skills"],
        ["Internship", "#internship"],
        ["Projects", "#projects"],
        ["Achievements", "#achievements"],
        ["Leadership", "#leadership"],
        ["Hobbies", "#hobbies"],
        ["Education", "#education"],
        ["Contact", "#contact"],
    ];

    return (
        <div className="min-h-screen overflow-hidden bg-[#080810] text-white selection:bg-violet-500/30">
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
                <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-700/10 blur-[130px]" />
                <div className="absolute -right-40 top-[35%] h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />
                <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-pink-600/5 blur-[130px]" />
            </div>

            <header className="fixed top-0 z-50 w-full border-b border-white/[0.07] bg-[#080810]/85 backdrop-blur-xl">
                <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
                    <a href="#home" className="text-2xl font-black tracking-tight">
                        B<span className="text-violet-400">.</span>
                    </a>

                    <div className="hidden items-center gap-6 md:flex">
                        {navigation.map(([label, href]) => (
                            <a
                                key={label}
                                href={href}
                                className="text-sm text-slate-400 transition hover:text-violet-300"
                            >
                                {label}
                            </a>
                        ))}
                    </div>

                    <a
                        href="#contact"
                        className="hidden rounded-full border border-violet-400/40 px-5 py-2.5 text-sm font-semibold text-violet-300 transition hover:bg-violet-500 hover:text-white md:block"
                    >
                        Let's Connect <ArrowUpRight className="ml-1 inline h-4 w-4" />
                    </a>

                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="text-white md:hidden"
                        aria-label="Toggle navigation"
                    >
                        {menuOpen ? <X /> : <Menu />}
                    </button>
                </nav>

                {menuOpen && (
                    <div className="border-t border-white/10 bg-[#0c0b17] px-6 py-5 md:hidden">
                        <div className="flex flex-col gap-5">
                            {navigation.map(([label, href]) => (
                                <a
                                    key={label}
                                    href={href}
                                    onClick={() => setMenuOpen(false)}
                                    className="text-sm text-slate-300 hover:text-violet-300"
                                >
                                    {label}
                                </a>
                            ))}
                        </div>
                    </div>
                )}
            </header>

            <main className="relative z-10">
                {/* HOME */}
                <section
                    id="home"
                    className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pb-20 pt-32 lg:px-10"
                >
                    <div className="grid items-center gap-14 lg:grid-cols-[1.3fr_0.7fr]">
                        <div>
                            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/[0.07] px-4 py-2 text-sm text-violet-300">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                                Developer · Learner · Hackathon Winner
                            </div>

                            <p className="mb-4 text-lg text-slate-400">Hello, I'm</p>

                            <h1 className="text-6xl font-black leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
                                Bhoomika
                                <span className="block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-blue-400 bg-clip-text text-transparent">
                                    .
                                </span>
                            </h1>

                            <h2 className="mt-7 text-xl font-medium text-slate-300 sm:text-2xl">
                                Computer Science Engineering Student
                            </h2>

                            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                                Passionate about technology, innovation, and building
                                meaningful solutions. I enjoy turning ideas into projects,
                                exploring AI and automation, winning hackathon challenges,
                                and learning through collaborative experiences.
                            </p>

                            <div className="mt-9 flex flex-wrap gap-4">
                                <a
                                    href="#projects"
                                    className="rounded-full bg-violet-600 px-7 py-3.5 font-semibold text-white transition hover:bg-violet-500"
                                >
                                    Explore My Work <ArrowUpRight className="ml-2 inline h-4 w-4" />
                                </a>
                                <a
                                    href="#contact"
                                    className="rounded-full border border-white/15 px-7 py-3.5 font-semibold text-white transition hover:border-violet-400 hover:text-violet-300"
                                >
                                    Get In Touch
                                </a>
                            </div>

                            <div className="mt-10 flex flex-wrap items-center gap-5">
                                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-slate-400 transition hover:text-white">
                                    <Github size={22} />
                                </a>
                                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-slate-400 transition hover:text-white">
                                    <Linkedin size={22} />
                                </a>
                                <a href={profile.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode" className="text-slate-400 transition hover:text-white">
                                    <Code2 size={22} />
                                </a>
                                <a href={`mailto:${profile.email}`} aria-label="Email" className="text-slate-400 transition hover:text-white">
                                    <Mail size={22} />
                                </a>
                            </div>
                        </div>

                        <div className="relative mx-auto w-full max-w-sm">
                            <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-violet-600/20 to-blue-600/10 blur-2xl" />

                            <div className="relative rounded-[2rem] border border-white/10 bg-[#11111e] p-8 shadow-2xl shadow-violet-950/30">
                                <div className="mb-8 flex items-center justify-between">
                                    <span className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
                                        My Introduction
                                    </span>
                                    <Star className="text-violet-400" size={20} />
                                </div>

                                <div className="mb-7 flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-600 to-fuchsia-500 text-5xl font-black shadow-lg shadow-violet-900/40">
                                    B
                                </div>

                                <h3 className="text-3xl font-bold">Bhoomika</h3>
                                <p className="mt-2 text-sm text-violet-300">
                                    Developer · Learner · Innovator
                                </p>

                                <div className="my-7 h-px bg-white/10" />

                                <div className="space-y-4 text-sm text-slate-400">
                                    <div className="flex items-center gap-3">
                                        <GraduationCap className="text-violet-400" size={18} />
                                        Computer Science & Engineering
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <MapPin className="text-violet-400" size={18} />
                                        Karnataka, India
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Trophy className="text-violet-400" size={18} />
                                        State-Level Hackathon Winner
                                    </div>
                                </div>

                                <div className="mt-8 rounded-2xl border border-violet-400/20 bg-violet-500/[0.07] p-4">
                                    <p className="text-xs uppercase tracking-widest text-violet-300">
                                        My mindset
                                    </p>
                                    <p className="mt-2 text-sm leading-6 text-slate-300">
                                        Learn continuously. Build boldly. Lead with purpose.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-20 border-t border-white/10 pt-10">
                        <p className="mb-6 text-sm font-bold uppercase tracking-[0.3em] text-violet-400">
                            Highlights of My Journey
                        </p>

                        <div className="grid gap-6 md:grid-cols-2">
                            <div className="rounded-2xl border border-yellow-400/30 bg-gradient-to-br from-yellow-400/[0.08] to-transparent p-7 transition hover:-translate-y-1 hover:border-yellow-300/60">
                                <Trophy className="mb-5 text-yellow-300" size={34} />
                                <p className="text-xs font-bold uppercase tracking-[0.25em] text-yellow-300">
                                    State-Level Achievement
                                </p>
                                <h3 className="mt-3 text-2xl font-black text-white">
                                    Code Forge 2026
                                </h3>
                                <p className="mt-2 text-lg font-bold text-yellow-300">
                                    2nd Place
                                </p>
                                <p className="mt-3 text-sm leading-6 text-slate-400">
                                    Secured second place at a State-Level Software Hackathon,
                                    showcasing innovation, technical skills, and teamwork.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-violet-400/30 bg-gradient-to-br from-violet-400/[0.08] to-transparent p-7 transition hover:-translate-y-1 hover:border-violet-300/60">
                                <Medal className="mb-5 text-violet-300" size={34} />
                                <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-300">
                                    State-Level Achievement
                                </p>
                                <h3 className="mt-3 text-2xl font-black text-white">
                                    Automathon
                                </h3>
                                <p className="mt-2 text-lg font-bold text-violet-300">
                                    6th Place Among 100 Teams
                                </p>
                                <p className="mt-3 text-sm leading-6 text-slate-400">
                                    Achieved a top-six position at a State-Level Hackathon
                                    through project development, creativity, and problem-solving.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ABOUT */}
                <section id="about" className="scroll-mt-24 border-t border-white/[0.06] bg-white/[0.015]">
                    <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
                        <SectionHeading
                            eyebrow="A little about me"
                            title="Curiosity drives me. Creativity defines me."
                            description="I believe technology becomes powerful when we use it to solve real-world problems and create meaningful impact."
                        />

                        <div className="grid gap-10 lg:grid-cols-2">
                            <div className="space-y-5 text-base leading-8 text-slate-400">
                                <p>
                                    I'm a Computer Science Engineering student at Government
                                    Engineering College, Hassan, with a strong interest in
                                    software development, artificial intelligence, and automation.
                                </p>
                                <p>
                                    I enjoy participating in hackathons, working with teams,
                                    exploring new technologies, and transforming creative ideas
                                    into practical solutions. My hackathon journey has also
                                    brought recognition through competitive achievements at
                                    the state level.
                                </p>
                                <p>
                                    Beyond coding, I value leadership, communication,
                                    collaboration, and taking responsibility. Through my
                                    involvement in college activities and technical events, I
                                    continue to develop as a confident and proactive individual.
                                </p>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                {[
                                    { icon: Code2, title: "Development", text: "Building practical software solutions." },
                                    { icon: Brain, title: "AI & Automation", text: "Exploring intelligent and automated systems." },
                                    { icon: Users, title: "Leadership", text: "Taking initiative and working with teams." },
                                    { icon: Rocket, title: "Innovation", text: "Turning new ideas into meaningful projects." },
                                ].map(({ icon: Icon, title, text }) => (
                                    <div key={title} className="rounded-2xl border border-white/10 bg-[#11111c] p-6 transition hover:-translate-y-1 hover:border-violet-400/40">
                                        <Icon className="mb-5 text-violet-400" size={27} />
                                        <h3 className="font-bold text-white">{title}</h3>
                                        <p className="mt-2 text-sm leading-6 text-slate-500">{text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* SKILLS */}
                <section id="skills" className="scroll-mt-24">
                    <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
                        <SectionHeading
                            eyebrow="What I work with"
                            title="Skills & Technologies"
                            description="A growing toolkit built through coursework, projects, experimentation, and continuous learning."
                        />

                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            {skills.map((skill, index) => (
                                <div key={skill.title} className="rounded-2xl border border-white/10 bg-[#11111c] p-6 transition hover:border-violet-400/40">
                                    <span className="text-sm font-bold text-violet-400">0{index + 1}</span>
                                    <h3 className="mt-5 text-lg font-bold">{skill.title}</h3>
                                    <div className="mt-5 flex flex-wrap gap-2">
                                        {skill.items.map((item) => (
                                            <span key={item} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-300">
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* INTERNSHIP */}
                <section id="internship" className="scroll-mt-24 border-y border-white/[0.06] bg-white/[0.015]">
                    <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
                        <SectionHeading
                            eyebrow="Professional Experience"
                            title="Internship"
                            description="Learning through practical experience and building skills for my journey in technology."
                        />

                        <article className="relative overflow-hidden rounded-[2rem] border border-violet-400/30 bg-gradient-to-br from-violet-600/[0.16] via-[#11111c] to-blue-600/[0.10] p-8 sm:p-10">
                            <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl" />
                            <div className="relative">
                                <div className="flex flex-wrap items-center justify-between gap-4">
                                    <div className="rounded-2xl border border-violet-400/25 bg-violet-400/10 p-4 text-violet-300">
                                        <BriefcaseBusiness size={30} />
                                    </div>
                                    <span className="rounded-full border border-green-400/30 bg-green-400/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-green-300">
                                        Currently Ongoing
                                    </span>
                                </div>

                                <p className="mt-8 text-sm font-bold uppercase tracking-[0.25em] text-violet-300">
                                    Artificial Intelligence & Python
                                </p>
                                <h3 className="mt-3 text-3xl font-black text-white sm:text-4xl">
                                    KA Degree
                                </h3>
                                <p className="mt-4 max-w-3xl leading-8 text-slate-300">
                                    Currently pursuing internship training at KA Degree, focusing
                                    on Artificial Intelligence and Python. Gaining practical
                                    knowledge, strengthening programming skills, and exploring
                                    how AI can be applied to real-world problems.
                                </p>

                                <div className="mt-7 flex flex-wrap gap-2">
                                    {["Artificial Intelligence", "Python", "Practical Learning", "Problem Solving"].map((item) => (
                                        <span key={item} className="rounded-full border border-violet-400/20 bg-violet-400/[0.07] px-4 py-2 text-xs font-medium text-violet-200">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </article>
                    </div>
                </section>

                {/* PROJECTS */}
                <section id="projects" className="scroll-mt-24 border-y border-white/[0.06] bg-white/[0.015]">
                    <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
                        <SectionHeading
                            eyebrow="Selected work"
                            title="Projects I've built"
                            description="A collection of projects that reflect my interest in development, problem-solving, and technology."
                        />

                        <div className="grid gap-6 lg:grid-cols-3">
                            {projects.map((project) => {
                                const Icon = project.icon;
                                return (
                                    <article key={project.number} className="group flex flex-col rounded-3xl border border-white/10 bg-[#11111c] p-7 transition duration-300 hover:-translate-y-2 hover:border-violet-400/40">
                                        <div className="flex items-center justify-between">
                                            <div className="rounded-2xl bg-violet-500/10 p-4 text-violet-400">
                                                <Icon size={27} />
                                            </div>
                                            <span className="text-sm font-bold text-slate-600">{project.number}</span>
                                        </div>

                                        <p className="mt-7 text-xs font-semibold uppercase tracking-widest text-violet-400">
                                            {project.category}
                                        </p>
                                        <h3 className="mt-3 text-2xl font-bold">{project.title}</h3>
                                        <p className="mt-4 flex-1 text-sm leading-7 text-slate-400">{project.description}</p>

                                        <div className="mt-6 flex flex-wrap gap-2">
                                            {project.tags.map((tag) => (
                                                <span key={tag} className="rounded-full bg-white/[0.06] px-3 py-1.5 text-xs text-slate-400">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <a href={project.link} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-violet-300 transition hover:text-white">
                                            View on GitHub <ExternalLink size={15} />
                                        </a>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* AUTOMATHON */}
                <section id="automathon" className="scroll-mt-24">
                    <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
                        <SectionHeading
                            eyebrow="State-Level Hackathon Achievement"
                            title="Automathon"
                            description="A competitive hackathon experience where I secured 6th place among 100 teams and worked on three project solutions."
                        />

                        <div className="mb-10 overflow-hidden rounded-[2rem] border border-violet-400/40 bg-gradient-to-br from-violet-600/20 via-[#151226] to-blue-600/10 p-8 sm:p-12">
                            <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
                                <div>
                                    <p className="text-sm font-bold uppercase tracking-[0.3em] text-violet-300">
                                        State-Level Hackathon · 100 Teams
                                    </p>
                                    <h3 className="mt-4 text-5xl font-black leading-tight sm:text-7xl">TOP 6</h3>
                                    <p className="mt-3 text-xl font-semibold text-white">6th Place Among 100 Teams</p>
                                    <p className="mt-4 max-w-2xl leading-7 text-slate-300">
                                        A proud competitive achievement at Automathon. This
                                        experience challenged me to think creatively, work
                                        collaboratively, and develop multiple solutions within a
                                        limited timeframe.
                                    </p>
                                </div>

                                <div className="text-center">
                                    <Trophy className="mx-auto text-yellow-300" size={65} />
                                    <p className="mt-3 text-6xl font-black text-yellow-300">06</p>
                                    <p className="text-sm font-bold uppercase tracking-widest text-slate-300">Out of 100</p>
                                </div>
                            </div>
                        </div>

                        <h3 className="mb-6 text-2xl font-bold">Three Projects Developed at Automathon</h3>

                        <div className="grid gap-5 lg:grid-cols-3">
                            {automathonProjects.map((project) => (
                                <article key={project.number} className="rounded-3xl border border-white/10 bg-[#11111c] p-7 transition hover:border-violet-400/40">
                                    <div className="flex items-center justify-between">
                                        <div className="rounded-xl bg-violet-500/10 p-3 text-violet-400">
                                            <Zap size={23} />
                                        </div>
                                        <span className="text-sm font-bold text-slate-600">{project.number}</span>
                                    </div>

                                    <h3 className="mt-7 text-xl font-bold leading-snug">{project.title}</h3>
                                    <p className="mt-4 text-sm leading-7 text-slate-400">{project.description}</p>

                                    <div className="mt-6 flex flex-wrap gap-2">
                                        {project.tags.map((tag) => (
                                            <span key={tag} className="rounded-full border border-violet-400/15 bg-violet-400/[0.05] px-3 py-1.5 text-xs text-violet-200">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ACHIEVEMENTS */}
                <section id="achievements" className="scroll-mt-24 border-y border-white/[0.06] bg-white/[0.015]">
                    <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
                        <SectionHeading
                            eyebrow="Awards & Recognition"
                            title="Not just participation. Real achievements."
                            description="I believe in stepping forward, competing with determination, and turning opportunities into results. These milestones represent my journey of learning, building, and winning."
                        />

                        <div className="grid gap-6 lg:grid-cols-2">
                            <article className="relative overflow-hidden rounded-[2rem] border border-yellow-400/40 bg-gradient-to-br from-yellow-500/[0.13] via-[#17131b] to-violet-600/[0.12] p-8 sm:p-10">
                                <div className="absolute right-7 top-7 rounded-full border border-yellow-300/30 bg-yellow-300/10 px-4 py-2 text-xs font-black uppercase tracking-widest text-yellow-300">
                                    State-Level Winner
                                </div>

                                <Trophy className="mb-7 text-yellow-300" size={48} />
                                <p className="text-sm font-bold uppercase tracking-[0.25em] text-yellow-300">
                                    Code Forge 2026
                                </p>
                                <h3 className="mt-4 text-5xl font-black sm:text-6xl">2ND PLACE</h3>
                                <p className="mt-3 text-xl font-bold text-white">
                                    State-Level Software Hackathon
                                </p>
                                <p className="mt-5 leading-7 text-slate-300">
                                    Secured the second position at Code Forge 2026, a State-Level
                                    Software Hackathon. A significant achievement earned through
                                    innovation, technical effort, teamwork, and determination.
                                </p>
                                <div className="mt-8 border-t border-white/10 pt-5">
                                    <span className="text-sm font-semibold text-yellow-200">
                                        Second-place achievement at the state level.
                                    </span>
                                </div>
                            </article>

                            <article className="relative overflow-hidden rounded-[2rem] border border-violet-400/40 bg-gradient-to-br from-violet-600/[0.18] via-[#17131b] to-blue-600/[0.12] p-8 sm:p-10">
                                <div className="absolute right-7 top-7 rounded-full border border-violet-300/30 bg-violet-300/10 px-4 py-2 text-xs font-black uppercase tracking-widest text-violet-300">
                                    Top 6 Achievement
                                </div>

                                <Medal className="mb-7 text-violet-300" size={48} />
                                <p className="text-sm font-bold uppercase tracking-[0.25em] text-violet-300">
                                    Automathon
                                </p>
                                <h3 className="mt-4 text-5xl font-black sm:text-6xl">6TH PLACE</h3>
                                <p className="mt-3 text-xl font-bold text-white">
                                    State-Level Hackathon · 100 Teams
                                </p>
                                <p className="mt-5 leading-7 text-slate-300">
                                    Achieved 6th place among 100 teams at the State-Level
                                    Automathon. Developed three project solutions, demonstrating
                                    creativity, collaboration, problem-solving, and execution
                                    under pressure.
                                </p>
                                <div className="mt-8 border-t border-white/10 pt-5">
                                    <span className="text-sm font-semibold text-violet-200">
                                        Ranked among the top 6 teams out of 100.
                                    </span>
                                </div>
                            </article>
                        </div>
                    </div>
                </section>

                {/* LEADERSHIP AND HOBBIES */}
                <section id="leadership" className="scroll-mt-24">
                    <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
                        <SectionHeading
                            eyebrow="Leadership & Involvement"
                            title="Taking initiative beyond the classroom."
                            description="Leadership is about taking responsibility, supporting people, communicating clearly, and making things happen together."
                        />

                        <div className="grid gap-5 lg:grid-cols-3">
                            {leadership.map((item, index) => {
                                const Icon = item.icon;
                                return (
                                    <article key={item.title} className="rounded-3xl border border-white/10 bg-[#11111c] p-7 transition hover:border-violet-400/40">
                                        <div className="flex items-center justify-between">
                                            <div className="rounded-2xl bg-violet-500/10 p-4 text-violet-300">
                                                <Icon size={28} />
                                            </div>
                                            <span className="text-sm font-bold text-slate-600">0{index + 1}</span>
                                        </div>

                                        <h3 className="mt-7 text-xl font-bold">{item.title}</h3>
                                        <p className="mt-2 text-sm font-semibold text-violet-300">{item.organization}</p>
                                        <p className="mt-4 text-sm leading-7 text-slate-400">{item.description}</p>
                                    </article>
                                );
                            })}
                        </div>

                        <div className="mt-8 rounded-3xl border border-white/10 bg-[#11111c] p-8">
                            <h3 className="text-2xl font-bold">Leadership Qualities</h3>
                            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                {leadershipQualities.map((quality) => (
                                    <div key={quality} className="flex items-center gap-3">
                                        <CheckCircle2 className="shrink-0 text-violet-400" size={19} />
                                        <span className="text-sm text-slate-300">{quality}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div id="hobbies" className="mt-8 scroll-mt-24 rounded-3xl border border-white/10 bg-[#11111c] p-8">
                            <h3 className="text-2xl font-bold">Hobbies & Interests</h3>
                            <p className="mt-3 max-w-2xl leading-7 text-slate-400">
                                Outside academics, I enjoy exploring technology, building ideas,
                                and taking part in activities that help me learn and grow.
                            </p>
                            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                {hobbies.map((hobby) => (
                                    <div key={hobby} className="flex items-center gap-3">
                                        <CheckCircle2 className="shrink-0 text-violet-400" size={19} />
                                        <span className="text-sm text-slate-300">{hobby}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* EDUCATION */}
                <section id="education" className="scroll-mt-24 border-y border-white/[0.06] bg-white/[0.015]">
                    <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
                        <SectionHeading
                            eyebrow="Academic Background"
                            title="Education"
                            description="My academic journey and the foundation behind my technical interests."
                        />

                        <div className="space-y-5">
                            {education.map((item) => (
                                <div key={item.degree} className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#11111c] p-6 sm:flex-row sm:items-center sm:justify-between">
                                    <div className="flex items-start gap-5">
                                        <div className="rounded-xl bg-violet-500/10 p-3 text-violet-300">
                                            <GraduationCap size={24} />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold">{item.degree}</h3>
                                            <p className="mt-1 text-sm text-violet-300">{item.branch}</p>
                                            <p className="mt-2 text-sm text-slate-500">{item.institution}</p>
                                        </div>
                                    </div>
                                    <p className="text-xl font-bold text-white sm:text-right">{item.score}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CONTACT */}
                <section id="contact" className="scroll-mt-24">
                    <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
                        <div className="relative overflow-hidden rounded-[2rem] border border-violet-400/20 bg-gradient-to-br from-violet-600/[0.16] via-[#11111c] to-blue-600/[0.10] p-8 sm:p-14">
                            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />

                            <div className="relative">
                                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-300">
                                    Let's Connect
                                </p>

                                <h2 className="mt-5 max-w-3xl text-4xl font-black leading-tight sm:text-6xl">
                                    Have an idea?
                                    <span className="block text-violet-300">
                                        Let's build something meaningful.
                                    </span>
                                </h2>

                                <p className="mt-6 max-w-xl leading-8 text-slate-400">
                                    I'm excited to connect with people, explore opportunities,
                                    participate in innovative projects, and learn from new
                                    experiences.
                                </p>

                                <a href={`mailto:${profile.email}`} className="mt-9 inline-flex items-center gap-3 rounded-full bg-violet-600 px-7 py-4 font-semibold transition hover:bg-violet-500">
                                    <Mail size={18} />
                                    Contact Me
                                    <ArrowUpRight size={18} />
                                </a>

                                <div className="mt-12 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-2">
                                    <div className="flex items-center gap-4">
                                        <Mail className="text-violet-300" size={21} />
                                        <div>
                                            <p className="text-xs text-slate-500">Email</p>
                                            <a href={`mailto:${profile.email}`} className="text-sm text-slate-200 hover:text-violet-300">
                                                {profile.email}
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <MapPin className="text-violet-300" size={21} />
                                        <div>
                                            <p className="text-xs text-slate-500">Location</p>
                                            <p className="text-sm text-slate-200">Karnataka, India</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="relative z-10 border-t border-white/10">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 py-8 sm:flex-row lg:px-10">
                    <a href="#home" className="text-xl font-black">
                        B<span className="text-violet-400">.</span>
                    </a>

                    <p className="text-center text-xs text-slate-500">
                        Designed & built with curiosity by Bhoomika.
                    </p>

                    <div className="flex items-center gap-5">
                        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-slate-500 transition hover:text-white">
                            <Github size={19} />
                        </a>
                        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-slate-500 transition hover:text-white">
                            <Linkedin size={19} />
                        </a>
                        <a href={`mailto:${profile.email}`} aria-label="Email" className="text-slate-500 transition hover:text-white">
                            <Mail size={19} />
                        </a>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;