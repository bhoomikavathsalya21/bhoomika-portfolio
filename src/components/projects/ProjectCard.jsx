
import React from "react";
import { motion } from "framer-motion";
import {
    Github,
    ExternalLink,
    ArrowUpRight,
    Code2,
    Sparkles,
} from "lucide-react";

const ProjectCard = ({ project, index = 0 }) => {
    const {
        title,
        description,
        image,
        technologies = [],
        github,
        liveDemo,
        category,
        featured = false,
        status,
    } = project;

    return (
        <motion.article
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
                duration: 0.6,
                delay: index * 0.12,
                ease: "easeOut",
            }}
            whileHover={{ y: -8 }}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#100d1e]/80 shadow-xl shadow-black/10 transition-all duration-300 hover:border-violet-400/40 hover:shadow-violet-900/20"
        >
            {/* Project image */}
            <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-violet-950 via-[#171329] to-gray-950">

                {image ? (
                    <img
                        src={image}
                        alt={`${title} project preview`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center">
                        <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-300 transition-transform duration-500 group-hover:scale-110">
                            <Code2 size={42} />
                        </div>
                    </div>
                )}

                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#100d1e]/80 via-transparent to-transparent opacity-80" />

                {/* Featured badge */}
                {featured && (
                    <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-violet-300/30 bg-violet-600/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                        <Sparkles size={13} />
                        Featured Project
                    </div>
                )}

                {/* Category */}
                {category && (
                    <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs font-medium text-violet-200 backdrop-blur-md">
                        {category}
                    </span>
                )}
            </div>

            {/* Project details */}
            <div className="flex flex-1 flex-col p-6">

                {/* Title and arrow */}
                <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-violet-300">
                        {title}
                    </h3>

                    <ArrowUpRight
                        size={21}
                        className="shrink-0 text-gray-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-400"
                    />
                </div>

                {/* Description */}
                <p className="mt-4 flex-1 text-sm leading-7 text-gray-400">
                    {description}
                </p>

                {/* Technologies */}
                {technologies.length > 0 && (
                    <div className="mt-6">
                        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gray-500">
                            Technologies
                        </p>

                        <div className="flex flex-wrap gap-2">
                            {technologies.map((technology) => (
                                <span
                                    key={technology}
                                    className="rounded-lg border border-violet-400/15 bg-violet-500/[0.07] px-3 py-1.5 text-xs font-medium text-violet-300 transition-colors hover:border-violet-400/40 hover:bg-violet-500/15"
                                >
                                    {technology}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Status */}
                {status && (
                    <div className="mt-5 flex items-center gap-2 text-xs text-gray-400">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        {status}
                    </div>
                )}

                {/* Divider */}
                <div className="my-6 h-px bg-white/10" />

                {/* Action buttons */}
                <div className="flex flex-wrap items-center gap-3">
                    {github && (
                        <a
                            href={github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-gray-300 transition-all duration-300 hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-white"
                        >
                            <Github size={17} />
                            GitHub
                        </a>
                    )}

                    {liveDemo && (
                        <a
                            href={liveDemo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-violet-500"
                        >
                            Live Demo
                            <ExternalLink size={16} />
                        </a>
                    )}
                </div>
            </div>
        </motion.article>
    );
};

export default ProjectCard;
