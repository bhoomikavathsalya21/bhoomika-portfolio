
import { motion } from "framer-motion";
import {
    Code2,
    BrainCircuit,
    Trophy,
    Rocket,
    GraduationCap,
    BriefcaseBusiness,
    ArrowUpRight,
} from "lucide-react";

import SectionHeading from "../SectionHeading";

const experiences = [
    {
        id: 1,
        category: "Project-Based Training",
        role: "Python Developer Trainee",
        organization: "InternForte",
        period: "10-Week Training Program",
        description:
            "Completed a 10-week project-based Python training program, strengthening programming fundamentals through practical development activities.",
        points: [
            "Practiced Python programming concepts.",
            "Worked on project-based learning activities.",
            "Improved logical thinking and problem-solving skills.",
        ],
        icon: Code2,
        color: "violet",
    },
    {
        id: 2,
        category: "Technical Bootcamp",
        role: "Bootcamp Participant",
        organization: "Ahlya Technologies",
        period: "Technical Learning Experience",
        description:
            "Participated in a technology bootcamp to explore technical concepts and develop practical knowledge.",
        points: [
            "Participated in technical learning sessions.",
            "Explored practical technology concepts.",
            "Continued building my technical foundation.",
        ],
        icon: BrainCircuit,
        color: "purple",
    },
    {
        id: 3,
        category: "Hackathon Experience",
        role: "Team Member – Tensor Titans",
        organization: "State-Level Hackathon",
        period: "6th Place • 100 Teams",
        description:
            "Collaborated with Neethu and Muskan in a state-level hackathon, competing among 100 teams from across Karnataka.",
        points: [
            "Worked collaboratively to develop a solution.",
            "Experienced problem-solving under time constraints.",
            "Secured 6th place among 100 participating teams.",
        ],
        icon: Trophy,
        color: "fuchsia",
    },
    {
        id: 4,
        category: "Independent Project Development",
        role: "Student Developer",
        organization: "Personal Projects",
        period: "Ongoing",
        description:
            "Building practical software projects to apply my programming knowledge and explore AI-powered solutions.",
        points: [
            "Developed an AI Resume Review System.",
            "Worked with React, Python, Flask, and APIs.",
            "Explored automation and full-stack development.",
        ],
        icon: Rocket,
        color: "violet",
    },
];

const colorStyles = {
    violet: {
        icon: "bg-violet-500/15 text-violet-400",
        line: "bg-violet-500",
        tag: "border-violet-500/20 bg-violet-500/10 text-violet-300",
    },
    purple: {
        icon: "bg-purple-500/15 text-purple-400",
        line: "bg-purple-500",
        tag: "border-purple-500/20 bg-purple-500/10 text-purple-300",
    },
    fuchsia: {
        icon: "bg-fuchsia-500/15 text-fuchsia-400",
        line: "bg-fuchsia-500",
        tag: "border-fuchsia-500/20 bg-fuchsia-500/10 text-fuchsia-300",
    },
};

export default function Experience() {
    return (
        <section
            id="experience"
            className="relative overflow-hidden bg-[#080710] px-5 py-24 sm:px-8 lg:px-16"
        >
            {/* Background Effects */}
            <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-violet-600/10 blur-[120px]" />

            <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />

            <div className="relative mx-auto max-w-5xl">

                {/* Section Heading */}
                <div className="mb-16">
                    <SectionHeading
                        eyebrow="My Professional Growth"
                        title="Experience &"
                        highlight="Learning."
                        description="Every opportunity to learn, collaborate, and build has helped me grow as a developer. Here's a look at my technical journey so far."
                        align="center"
                    />
                </div>

                {/* Introduction */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-14 flex flex-col items-center gap-3 text-center"
                >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-500/20 bg-violet-500/10 text-violet-400">
                        <BriefcaseBusiness size={26} />
                    </div>

                    <h3 className="text-xl font-bold text-white">
                        Learning Through Experience
                    </h3>

                    <p className="max-w-xl text-sm leading-7 text-gray-400">
                        From structured technical training to hackathons and
                        independent projects, I believe in learning by doing.
                    </p>
                </motion.div>

                {/* Experience Timeline */}
                <div className="relative">

                    {/* Timeline Line */}
                    <div className="absolute bottom-8 left-[21px] top-8 w-px bg-gradient-to-b from-violet-500 via-purple-500 to-transparent sm:left-[27px]" />

                    <div className="space-y-10">
                        {experiences.map((item, index) => {
                            const Icon = item.icon;
                            const styles = colorStyles[item.color];

                            return (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, y: 35 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{
                                        duration: 0.6,
                                        delay: index * 0.12,
                                    }}
                                    className="relative flex gap-5 sm:gap-8"
                                >
                                    {/* Timeline Icon */}
                                    <div className="relative z-10 flex shrink-0 items-start">
                                        <div
                                            className={`flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 sm:h-14 sm:w-14 ${styles.icon}`}
                                        >
                                            <Icon size={23} />
                                        </div>
                                    </div>

                                    {/* Experience Card */}
                                    <div className="group min-w-0 flex-1 rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:bg-white/[0.05] sm:p-7">

                                        {/* Category and Period */}
                                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                                            <span
                                                className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${styles.tag}`}
                                            >
                                                {item.category}
                                            </span>

                                            <span className="text-xs text-gray-500">
                                                {item.period}
                                            </span>
                                        </div>

                                        {/* Role */}
                                        <h3 className="text-xl font-bold text-white sm:text-2xl">
                                            {item.role}
                                        </h3>

                                        {/* Organization */}
                                        <p className="mt-2 font-medium text-violet-400">
                                            {item.organization}
                                        </p>

                                        {/* Description */}
                                        <p className="mt-4 text-sm leading-7 text-gray-400">
                                            {item.description}
                                        </p>

                                        {/* Key Highlights */}
                                        <div className="mt-6 border-t border-white/10 pt-5">
                                            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400">
                                                Key Highlights
                                            </h4>

                                            <ul className="space-y-3">
                                                {item.points.map((point, pointIndex) => (
                                                    <li
                                                        key={pointIndex}
                                                        className="flex items-start gap-3 text-sm leading-6 text-gray-300"
                                                    >
                                                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                                                        {point}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* Bottom Decoration */}
                                        <div className="mt-6 flex items-center justify-end">
                                            <span className="flex items-center gap-2 text-xs font-medium text-gray-500 transition group-hover:text-violet-400">
                                                Growth Through Learning
                                                <ArrowUpRight size={15} />
                                            </span>
                                        </div>

                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Bottom Message */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-20 rounded-2xl border border-violet-500/20 bg-gradient-to-r from-violet-500/[0.08] to-purple-500/[0.04] p-7 text-center sm:p-10"
                >
                    <GraduationCap
                        size={32}
                        className="mx-auto mb-4 text-violet-400"
                    />

                    <h3 className="text-xl font-bold text-white sm:text-2xl">
                        Still Learning. Always Building.
                    </h3>

                    <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-400">
                        Every project, challenge, and collaboration is another
                        opportunity to become a better engineer.
                    </p>
                </motion.div>

            </div>
        </section>
    );
}
