
import React from "react";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    ArrowUpRight,
    Github,
    ExternalLink,
    Sparkles,
    Target,
    Lightbulb,
    Layers,
    Code2,
    CheckCircle2,
    Zap,
} from "lucide-react";

const ProjectDetails = ({ project, onClose }) => {
    if (!project) return null;

    const {
        title,
        subtitle,
        description,
        image,
        category,
        technologies = [],
        problem,
        solution,
        features = [],
        challenges = [],
        github,
        liveDemo,
        duration,
        role,
    } = project;

    const sections = [
        {
            title: "Problem Statement",
            content: problem,
            icon: Target,
        },
        {
            title: "My Solution",
            content: solution,
            icon: Lightbulb,
        },
    ];

    return (
        <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
            className="relative min-h-screen overflow-hidden bg-[#080611] px-6 py-28 sm:px-10 lg:px-20"
        >
            {/* Background glow */}
            <div className="pointer-events-none absolute right-0 top-20 h-80 w-80 rounded-full bg-violet-600/10 blur-[120px]" />

            <div className="relative z-10 mx-auto max-w-6xl">

                {/* Back button */}
                <motion.button
                    type="button"
                    onClick={onClose}
                    whileHover={{ x: -5 }}
                    className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-gray-400 transition-colors hover:text-violet-300"
                >
                    <ArrowLeft size={18} />
                    Back to Projects
                </motion.button>

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    {category && (
                        <span className="inline-block rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-violet-300">
                            {category}
                        </span>
                    )}

                    <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white sm:text-6xl">
                        {title}
                    </h1>

                    {subtitle && (
                        <p className="mt-4 text-lg text-violet-300 sm:text-xl">
                            {subtitle}
                        </p>
                    )}

                    <p className="mt-6 max-w-3xl text-base leading-8 text-gray-400">
                        {description}
                    </p>

                    {/* Project metadata */}
                    <div className="mt-7 flex flex-wrap gap-6 text-sm text-gray-400">
                        {role && (
                            <div className="flex items-center gap-2">
                                <Code2 size={17} className="text-violet-400" />
                                <span>Role: {role}</span>
                            </div>
                        )}

                        {duration && (
                            <div className="flex items-center gap-2">
                                <Zap size={17} className="text-violet-400" />
                                <span>Duration: {duration}</span>
                            </div>
                        )}
                    </div>
                </motion.div>

                {/* Project image */}
                {image && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="mt-12 overflow-hidden rounded-3xl border border-white/10 bg-[#100d1e]"
                    >
                        <img
                            src={image}
                            alt={`${title} preview`}
                            className="max-h-[550px] w-full object-cover"
                        />
                    </motion.div>
                )}

                {/* Action buttons */}
                {(github || liveDemo) && (
                    <div className="mt-8 flex flex-wrap gap-4">
                        {github && (
                            <a
                                href={github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-semibold text-white transition hover:border-violet-400/40 hover:bg-violet-500/10"
                            >
                                <Github size={19} />
                                View Source Code
                                <ArrowUpRight size={16} />
                            </a>
                        )}

                        {liveDemo && (
                            <a
                                href={liveDemo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-500"
                            >
                                Live Demo
                                <ExternalLink size={17} />
                            </a>
                        )}
                    </div>
                )}

                {/* Problem and solution */}
                <div className="mt-20 grid gap-7 md:grid-cols-2">
                    {sections.map((section, index) => {
                        const Icon = section.icon;

                        if (!section.content) return null;

                        return (
                            <motion.div
                                key={section.title}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.15 }}
                                className="rounded-2xl border border-white/10 bg-white/[0.03] p-7"
                            >
                                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300">
                                    <Icon size={24} />
                                </div>

                                <h2 className="text-xl font-bold text-white">
                                    {section.title}
                                </h2>

                                <p className="mt-4 text-sm leading-8 text-gray-400">
                                    {section.content}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Key features */}
                {features.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-20"
                    >
                        <div className="mb-8 flex items-center gap-3">
                            <Sparkles className="text-violet-400" size={24} />
                            <h2 className="text-2xl font-bold text-white sm:text-3xl">
                                Key Features
                            </h2>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            {features.map((feature, index) => (
                                <div
                                    key={index}
                                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-5"
                                >
                                    <CheckCircle2
                                        size={20}
                                        className="mt-0.5 shrink-0 text-violet-400"
                                    />
                                    <p className="text-sm leading-7 text-gray-300">
                                        {feature}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Technologies */}
                {technologies.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-20"
                    >
                        <div className="mb-8 flex items-center gap-3">
                            <Layers size={24} className="text-violet-400" />
                            <h2 className="text-2xl font-bold text-white sm:text-3xl">
                                Technology Stack
                            </h2>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            {technologies.map((technology) => (
                                <span
                                    key={technology}
                                    className="rounded-xl border border-violet-400/20 bg-violet-500/[0.07] px-5 py-3 text-sm font-medium text-violet-300 transition hover:border-violet-400/50 hover:bg-violet-500/15"
                                >
                                    {technology}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Challenges */}
                {challenges.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-20"
                    >
                        <div className="mb-8 flex items-center gap-3">
                            <Zap size={24} className="text-violet-400" />
                            <h2 className="text-2xl font-bold text-white sm:text-3xl">
                                Challenges & Learning
                            </h2>
                        </div>

                        <div className="space-y-4">
                            {challenges.map((challenge, index) => (
                                <div
                                    key={index}
                                    className="rounded-xl border border-white/10 bg-white/[0.03] p-5"
                                >
                                    <p className="text-sm leading-7 text-gray-300">
                                        {challenge}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Bottom */}
                <div className="mt-20 border-t border-white/10 pt-8 text-center">
                    <p className="text-sm text-gray-500">
                        Thanks for exploring this project.
                    </p>
                </div>
            </div>
        </motion.section>
    );
};

export default ProjectDetails;
