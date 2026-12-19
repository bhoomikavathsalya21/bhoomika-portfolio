
import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, FolderCode, Sparkles } from "lucide-react";

import ProjectCard from "../ProjectCard";
import ProjectDetails from "../ProjectDetails";

const projectsData = [
    {
        id: 1,
        title: "AI Resume Review System",
        subtitle: "AI-powered resume analysis platform",
        category: "AI & Full Stack",
        description:
            "A web application that analyzes uploaded resumes and provides ATS-related feedback, skill insights, and suggestions to help users improve their resumes.",
        image: "",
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
            "Applicants may find it difficult to understand how well their resumes match job requirements and what improvements could make them stronger.",
        solution:
            "A web-based resume review system that processes uploaded resumes and presents structured analysis, skill insights, and improvement suggestions.",
        challenges: [
            "Connecting the React frontend with the Flask backend.",
            "Handling PDF and DOCX uploads and extracting resume content.",
            "Integrating AI-based resume analysis through an API.",
        ],
        github:
            "https://github.com/bhoomikavathsalya21/AI-Resume-Review-System",
        liveDemo: "",
        featured: true,
        status: "Developed project",
        role: "Project Developer",
        duration: "",
    },
    {
        id: 2,
        title: "Campus Voice",
        subtitle: "A campus announcement and communication portal",
        category: "Web Development",
        description:
            "A campus-focused portal concept designed to organize academic announcements, events, placement updates, club activities, and important notices in one place.",
        image: "",
        technologies: [
            "React",
            "JavaScript",
            "Tailwind CSS",
        ],
        features: [
            "Organized announcement categories",
            "Student-focused information portal",
            "Academic and event updates",
            "Placement and club announcement sections",
        ],
        problem:
            "Students may need to check multiple channels to find academic notices, event announcements, placement updates, and other campus information.",
        solution:
            "A centralized campus communication portal intended to make important college announcements easier to access and organize.",
        challenges: [
            "Planning a clear structure for different announcement categories.",
            "Designing an interface that is easy for students to navigate.",
            "Organizing information for different campus activities.",
        ],
        github: "",
        liveDemo: "",
        featured: true,
        status: "Project developed",
        role: "Project Developer",
        duration: "",
    },
];

const categories = [
    "All",
    "AI & Full Stack",
    "Web Development",
];

const Projects = () => {
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedProject, setSelectedProject] = useState(null);

    const filteredProjects = useMemo(() => {
        return projectsData.filter((project) => {
            const matchesCategory =
                activeCategory === "All" ||
                project.category === activeCategory;

            const searchText = searchQuery.toLowerCase().trim();

            const matchesSearch =
                !searchText ||
                project.title.toLowerCase().includes(searchText) ||
                project.description.toLowerCase().includes(searchText) ||
                project.technologies.some((technology) =>
                    technology.toLowerCase().includes(searchText)
                );

            return matchesCategory && matchesSearch;
        });
    }, [activeCategory, searchQuery]);

    const handleCloseDetails = () => {
        setSelectedProject(null);
    };

    return (
        <section
            id="projects"
            className="relative overflow-hidden bg-[#080611] px-6 py-24 sm:px-10 lg:px-20"
        >
            {/* Background glow */}
            <div className="pointer-events-none absolute -left-32 top-40 h-80 w-80 rounded-full bg-violet-600/10 blur-[130px]" />
            <div className="pointer-events-none absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-fuchsia-600/10 blur-[130px]" />

            <div className="relative z-10 mx-auto max-w-7xl">

                <AnimatePresence mode="wait">
                    {selectedProject ? (
                        <ProjectDetails
                            key={`details-${selectedProject.id}`}
                            project={selectedProject}
                            onClose={handleCloseDetails}
                        />
                    ) : (
                        <motion.div
                            key="projects-gallery"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4 }}
                        >
                            {/* Section heading */}
                            <div className="mb-12 text-center">
                                <span className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
                                    <Sparkles size={16} />
                                    My Work
                                </span>

                                <h2 className="text-4xl font-extrabold text-white sm:text-5xl">
                                    Featured{" "}
                                    <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                                        Projects
                                    </span>
                                </h2>

                                <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-400">
                                    A collection of projects where I explore ideas, learn
                                    new technologies, and build meaningful solutions.
                                </p>
                            </div>

                            {/* Search */}
                            <div className="mx-auto mb-8 max-w-md">
                                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition focus-within:border-violet-400/50">
                                    <Search size={19} className="shrink-0 text-gray-500" />

                                    <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={(event) =>
                                            setSearchQuery(event.target.value)
                                        }
                                        placeholder="Search projects or technologies..."
                                        aria-label="Search projects"
                                        className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
                                    />
                                </div>
                            </div>

                            {/* Category filters */}
                            <div className="mb-12 flex flex-wrap justify-center gap-3">
                                {categories.map((category) => (
                                    <button
                                        key={category}
                                        type="button"
                                        onClick={() => setActiveCategory(category)}
                                        className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${activeCategory === category
                                            ? "border-violet-500 bg-violet-600 text-white shadow-lg shadow-violet-600/20"
                                            : "border-white/10 bg-white/[0.03] text-gray-400 hover:border-violet-400/40 hover:text-violet-300"
                                            }`}
                                    >
                                        {category}
                                    </button>
                                ))}
                            </div>

                            {/* Project count */}
                            <div className="mb-7 flex items-center justify-between">
                                <div className="flex items-center gap-2 text-sm text-gray-400">
                                    <FolderCode size={18} className="text-violet-400" />
                                    Showing {filteredProjects.length}{" "}
                                    {filteredProjects.length === 1 ? "project" : "projects"}
                                </div>
                            </div>

                            {/* Project cards */}
                            {filteredProjects.length > 0 ? (
                                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                                    {filteredProjects.map((project, index) => (
                                        <motion.div
                                            key={project.id}
                                            layout
                                            className="flex flex-col"
                                        >
                                            <ProjectCard
                                                project={project}
                                                index={index}
                                            />

                                            <button
                                                type="button"
                                                onClick={() => setSelectedProject(project)}
                                                className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl border border-violet-400/20 bg-violet-500/[0.07] px-4 py-3 text-sm font-semibold text-violet-300 transition-all duration-300 hover:border-violet-400/50 hover:bg-violet-500/15"
                                            >
                                                Explore Project Details
                                                <span aria-hidden="true">→</span>
                                            </button>
                                        </motion.div>
                                    ))}
                                </div>
                            ) : (
                                /* Empty search result */
                                <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-16 text-center">
                                    <Search
                                        size={35}
                                        className="mx-auto text-violet-400"
                                    />

                                    <h3 className="mt-5 text-xl font-bold text-white">
                                        No projects found
                                    </h3>

                                    <p className="mt-3 text-sm text-gray-400">
                                        Try another project name or technology.
                                    </p>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSearchQuery("");
                                            setActiveCategory("All");
                                        }}
                                        className="mt-6 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-500"
                                    >
                                        Clear Filters
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default Projects;
