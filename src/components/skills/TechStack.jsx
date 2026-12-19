
import React from "react";
import { motion } from "framer-motion";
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

import SectionHeading from "../SectionHeading";

const technologies = [
    {
        name: "Python",
        category: "Programming",
        icon: Code2,
        color: "text-yellow-400",
        bg: "bg-yellow-400/10",
    },
    {
        name: "JavaScript",
        category: "Programming",
        icon: Code2,
        color: "text-yellow-300",
        bg: "bg-yellow-300/10",
    },
    {
        name: "HTML5",
        category: "Frontend",
        icon: Globe,
        color: "text-orange-400",
        bg: "bg-orange-400/10",
    },
    {
        name: "CSS3",
        category: "Frontend",
        icon: Palette,
        color: "text-blue-400",
        bg: "bg-blue-400/10",
    },
    {
        name: "React",
        category: "Frontend",
        icon: Layers,
        color: "text-cyan-400",
        bg: "bg-cyan-400/10",
    },
    {
        name: "Tailwind CSS",
        category: "Frontend",
        icon: Palette,
        color: "text-sky-400",
        bg: "bg-sky-400/10",
    },
    {
        name: "Flask",
        category: "Backend",
        icon: Server,
        color: "text-gray-200",
        bg: "bg-gray-400/10",
    },
    {
        name: "MongoDB",
        category: "Database",
        icon: Database,
        color: "text-green-400",
        bg: "bg-green-400/10",
    },
    {
        name: "REST APIs",
        category: "Backend",
        icon: Server,
        color: "text-violet-400",
        bg: "bg-violet-400/10",
    },
    {
        name: "Git",
        category: "Tools",
        icon: GitBranch,
        color: "text-orange-400",
        bg: "bg-orange-400/10",
    },
    {
        name: "GitHub",
        category: "Tools",
        icon: Code2,
        color: "text-gray-200",
        bg: "bg-gray-400/10",
    },
    {
        name: "VS Code",
        category: "Tools",
        icon: Terminal,
        color: "text-blue-400",
        bg: "bg-blue-400/10",
    },
    {
        name: "Groq API",
        category: "AI Integration",
        icon: BrainCircuit,
        color: "text-pink-400",
        bg: "bg-pink-400/10",
    },
    {
        name: "AI Tools",
        category: "AI Integration",
        icon: Cpu,
        color: "text-fuchsia-400",
        bg: "bg-fuchsia-400/10",
    },
];

const TechStack = () => {
    return (
        <section
            id="tech-stack"
            className="relative overflow-hidden bg-[#080611] px-6 py-24 sm:px-10 lg:px-20"
        >
            {/* Background glow */}
            <div className="pointer-events-none absolute left-1/4 top-20 h-72 w-72 rounded-full bg-violet-600/10 blur-[130px]" />

            <div className="pointer-events-none absolute bottom-10 right-1/4 h-72 w-72 rounded-full bg-fuchsia-600/10 blur-[130px]" />

            <div className="relative z-10 mx-auto max-w-7xl">

                {/* Heading */}
                <SectionHeading
                    eyebrow="Tools I Work With"
                    title="My Tech"
                    highlight="Stack"
                    description="The technologies, frameworks, and tools I explore and use while developing projects and learning software engineering."
                    align="center"
                />

                {/* Technology grid */}
                <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                    {technologies.map((tech, index) => {
                        const Icon = tech.icon;

                        return (
                            <motion.div
                                key={tech.name}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{
                                    duration: 0.45,
                                    delay: index * 0.05,
                                }}
                                whileHover={{
                                    y: -8,
                                    scale: 1.04,
                                }}
                                className="group relative flex min-h-[155px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-5 text-center transition-all duration-300 hover:border-violet-400/40 hover:bg-violet-500/[0.07]"
                            >
                                {/* Hover glow */}
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-500/0 to-fuchsia-500/0 transition-all duration-300 group-hover:from-violet-500/[0.08] group-hover:to-fuchsia-500/[0.05]" />

                                <div
                                    className={`relative mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${tech.bg} transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}
                                >
                                    <Icon size={30} className={tech.color} />
                                </div>

                                <h3 className="relative text-sm font-semibold text-white">
                                    {tech.name}
                                </h3>

                                <p className="relative mt-2 text-xs text-gray-500">
                                    {tech.category}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Bottom message */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-16 text-center"
                >
                    <p className="text-sm leading-7 text-gray-400 sm:text-base">
                        Exploring new technologies, strengthening my fundamentals,
                        and turning ideas into practical solutions.
                    </p>

                    <p className="mt-3 text-sm font-semibold text-violet-400">
                        Build · Learn · Innovate
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default TechStack;
