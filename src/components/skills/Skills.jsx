
import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
    Code2,
    Globe,
    Database,
    BrainCircuit,
    GitBranch,
    Server,
    Palette,
    Terminal,
    Layers,
    Cpu,
} from "lucide-react";

import SkillCard from "../SkillCard";
import SectionHeading from "../SectionHeading";

const skillCategories = [
    "All",
    "Programming",
    "Frontend",
    "Backend",
    "AI & ML",
    "Tools",
];

const skillsData = [
    // Programming Languages
    {
        name: "Python",
        category: "Programming",
        icon: Code2,
        level: "Learning",
        percentage: 65,
    },
    {
        name: "JavaScript",
        category: "Programming",
        icon: Code2,
        level: "Learning",
        percentage: 55,
    },
    {
        name: "Java",
        category: "Programming",
        icon: Terminal,
        level: "Fundamentals",
        percentage: 40,
    },

    // Frontend
    {
        name: "HTML",
        category: "Frontend",
        icon: Globe,
        level: "Comfortable",
        percentage: 75,
    },
    {
        name: "CSS",
        category: "Frontend",
        icon: Palette,
        level: "Comfortable",
        percentage: 70,
    },
    {
        name: "React.js",
        category: "Frontend",
        icon: Layers,
        level: "Learning",
        percentage: 55,
    },
    {
        name: "Tailwind CSS",
        category: "Frontend",
        icon: Palette,
        level: "Learning",
        percentage: 55,
    },

    // Backend and Database
    {
        name: "Flask",
        category: "Backend",
        icon: Server,
        level: "Project Experience",
        percentage: 55,
    },
    {
        name: "MongoDB",
        category: "Backend",
        icon: Database,
        level: "Learning",
        percentage: 50,
    },
    {
        name: "REST APIs",
        category: "Backend",
        icon: Server,
        level: "Basic Experience",
        percentage: 50,
    },

    // AI and Machine Learning
    {
        name: "AI Integration",
        category: "AI & ML",
        icon: BrainCircuit,
        level: "Project Experience",
        percentage: 55,
    },
    {
        name: "Prompt Engineering",
        category: "AI & ML",
        icon: Cpu,
        level: "Exploring",
        percentage: 45,
    },
    {
        name: "Machine Learning",
        category: "AI & ML",
        icon: BrainCircuit,
        level: "Exploring",
        percentage: 30,
    },

    // Tools
    {
        name: "Git",
        category: "Tools",
        icon: GitBranch,
        level: "Basic Experience",
        percentage: 60,
    },
    {
        name: "GitHub",
        category: "Tools",
        icon: GitBranch,
        level: "Basic Experience",
        percentage: 65,
    },
    {
        name: "VS Code",
        category: "Tools",
        icon: Terminal,
        level: "Comfortable",
        percentage: 75,
    },
];

const Skills = () => {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredSkills = useMemo(() => {
        if (activeCategory === "All") {
            return skillsData;
        }

        return skillsData.filter(
            (skill) => skill.category === activeCategory
        );
    }, [activeCategory]);

    return (
        <section
            id="skills"
            className="relative overflow-hidden bg-[#080611] px-6 py-24 sm:px-10 lg:px-20"
        >
            {/* Background decoration */}
            <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-violet-600/10 blur-[130px]" />

            <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-fuchsia-600/10 blur-[130px]" />

            <div className="relative z-10 mx-auto max-w-7xl">

                {/* Section heading */}
                <SectionHeading
                    eyebrow="What I Know"
                    title="My Technical"
                    highlight="Skills"
                    description="Technologies and tools I am learning and using to build projects, solve problems, and grow as a software developer."
                    align="center"
                />

                {/* Category filters */}
                <div className="mb-12 mt-12 flex flex-wrap justify-center gap-3">
                    {skillCategories.map((category) => (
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

                {/* Skill count */}
                <div className="mb-7 flex items-center justify-between">
                    <p className="text-sm text-gray-400">
                        Showing{" "}
                        <span className="font-semibold text-violet-300">
                            {filteredSkills.length}
                        </span>{" "}
                        skills
                    </p>

                    <span className="text-xs text-gray-500">
                        Always learning. Always improving.
                    </span>
                </div>

                {/* Skill cards */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeCategory}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.3 }}
                        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                    >
                        {filteredSkills.map((skill, index) => (
                            <SkillCard
                                key={skill.name}
                                skill={skill.name}
                                icon={skill.icon}
                                level={skill.level}
                                percentage={skill.percentage}
                                index={index}
                            />
                        ))}
                    </motion.div>
                </AnimatePresence>

                {/* Bottom message */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-16 rounded-2xl border border-violet-500/20 bg-gradient-to-r from-violet-500/[0.08] to-fuchsia-500/[0.06] p-7 text-center sm:p-10"
                >
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-violet-500/15 text-violet-300">
                        <BrainCircuit size={25} />
                    </div>

                    <h3 className="text-xl font-bold text-white sm:text-2xl">
                        Learning Never Stops
                    </h3>

                    <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-gray-400">
                        I believe in continuous learning and practical experience.
                        Every project helps me strengthen my fundamentals, explore
                        new technologies, and become a better developer.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
