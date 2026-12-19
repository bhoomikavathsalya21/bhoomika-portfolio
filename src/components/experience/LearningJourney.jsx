
import { motion } from "framer-motion";
import {
    Code2,
    BrainCircuit,
    Laptop,
    Rocket,
    Trophy,
    Lightbulb,
    GraduationCap,
    Target,
    Github,
} from "lucide-react";

import SectionHeading from "../SectionHeading";

const journey = [
    {
        id: 1,
        stage: "Building Foundations",
        title: "My Programming Journey",
        subtitle: "Learning the fundamentals of Computer Science",
        description:
            "Started developing my technical foundation through programming, web development, and logical problem-solving.",
        skills: ["Python", "HTML", "CSS", "JavaScript"],
        icon: Code2,
        number: "01",
        color: "violet",
    },
    {
        id: 2,
        stage: "Learning by Doing",
        title: "Exploring Python Development",
        subtitle: "InternForte – 10-Week Training",
        description:
            "Participated in project-based Python training to strengthen programming fundamentals and gain practical development experience.",
        skills: ["Python", "Programming Logic", "Projects"],
        icon: Laptop,
        number: "02",
        color: "purple",
    },
    {
        id: 3,
        stage: "Exploring Technology",
        title: "Discovering AI & Development",
        subtitle: "Expanding my technical interests",
        description:
            "Started exploring AI-powered applications, backend development, APIs, and ways to build useful software solutions.",
        skills: ["AI", "Flask", "React", "APIs"],
        icon: BrainCircuit,
        number: "03",
        color: "fuchsia",
    },
    {
        id: 4,
        stage: "Building Real Projects",
        title: "Turning Ideas into Applications",
        subtitle: "Independent Project Development",
        description:
            "Worked on projects such as AI Resume Review System and Campus Voice, applying my knowledge to practical problems.",
        skills: ["React", "Python", "Flask", "MongoDB"],
        icon: Rocket,
        number: "04",
        color: "violet",
    },
    {
        id: 5,
        stage: "Learning Through Challenges",
        title: "Hackathons & Collaboration",
        subtitle: "Competing, collaborating, and innovating",
        description:
            "Participated in hackathons with teammates, experienced collaborative problem-solving, and secured 6th place among 100 teams in a state-level hackathon.",
        skills: ["Teamwork", "Problem Solving", "Innovation"],
        icon: Trophy,
        number: "05",
        color: "purple",
    },
    {
        id: 6,
        stage: "What's Next?",
        title: "Growing Towards My Goals",
        subtitle: "Aspiring Software Engineer",
        description:
            "Continuously improving my coding skills, exploring AI and machine learning, strengthening backend development, and preparing for professional opportunities.",
        skills: ["DSA", "AI/ML", "Backend", "Software Engineering"],
        icon: Target,
        number: "06",
        color: "fuchsia",
    },
];

const colorStyles = {
    violet: {
        icon: "bg-violet-500/15 text-violet-400",
        tag: "border-violet-500/20 bg-violet-500/10 text-violet-300",
        number: "text-violet-400",
    },
    purple: {
        icon: "bg-purple-500/15 text-purple-400",
        tag: "border-purple-500/20 bg-purple-500/10 text-purple-300",
        number: "text-purple-400",
    },
    fuchsia: {
        icon: "bg-fuchsia-500/15 text-fuchsia-400",
        tag: "border-fuchsia-500/20 bg-fuchsia-500/10 text-fuchsia-300",
        number: "text-fuchsia-400",
    },
};

export default function LearningJourney() {
    return (
        <section
            id="learning-journey"
            className="relative overflow-hidden bg-[#080710] px-5 py-24 sm:px-8 lg:px-16"
        >
            {/* Background glow */}
            <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-violet-600/10 blur-[120px]" />

            <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />

            <div className="relative mx-auto max-w-6xl">

                {/* Heading */}
                <div className="mb-16">
                    <SectionHeading
                        eyebrow="Learning Never Stops"
                        title="My Learning"
                        highlight="Journey."
                        description="Every skill learned, every project built, and every challenge faced has shaped the developer I am becoming."
                        align="center"
                    />
                </div>

                {/* Intro Card */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-16 rounded-3xl border border-violet-500/20 bg-gradient-to-r from-violet-500/[0.08] to-purple-500/[0.04] p-7 sm:p-10"
                >
                    <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-400">
                            <GraduationCap size={32} />
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-white sm:text-2xl">
                                From Curiosity to Creation
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-gray-400">
                                My journey is not just about learning programming
                                languages. It is about understanding problems,
                                experimenting with ideas, creating solutions,
                                and becoming a better engineer every day.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Journey Timeline */}
                <div className="relative">

                    {/* Vertical timeline */}
                    <div className="absolute bottom-10 left-5 top-10 w-px bg-gradient-to-b from-violet-500 via-purple-500 to-fuchsia-500/20 sm:left-8" />

                    <div className="space-y-10">
                        {journey.map((item, index) => {
                            const Icon = item.icon;
                            const styles = colorStyles[item.color];

                            return (
                                <motion.div
                                    key={item.id}
                                    initial={{
                                        opacity: 0,
                                        x: index % 2 === 0 ? -35 : 35,
                                    }}
                                    whileInView={{
                                        opacity: 1,
                                        x: 0,
                                    }}
                                    viewport={{
                                        once: true,
                                        amount: 0.15,
                                    }}
                                    transition={{
                                        duration: 0.65,
                                        delay: 0.1,
                                    }}
                                    className="relative flex gap-5 sm:gap-9"
                                >
                                    {/* Timeline Icon */}
                                    <div className="relative z-10 shrink-0">
                                        <div
                                            className={`flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 sm:h-16 sm:w-16 ${styles.icon}`}
                                        >
                                            <Icon size={24} />
                                        </div>
                                    </div>

                                    {/* Journey Card */}
                                    <div className="group min-w-0 flex-1 rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:bg-white/[0.05] sm:p-8">

                                        {/* Top row */}
                                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                                            <span
                                                className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${styles.tag}`}
                                            >
                                                {item.stage}
                                            </span>

                                            <span
                                                className={`text-sm font-bold tracking-widest ${styles.number}`}
                                            >
                                                {item.number}
                                            </span>
                                        </div>

                                        {/* Title */}
                                        <h3 className="text-xl font-bold text-white transition group-hover:text-violet-300 sm:text-2xl">
                                            {item.title}
                                        </h3>

                                        {/* Subtitle */}
                                        <p className="mt-2 text-sm font-medium text-violet-400">
                                            {item.subtitle}
                                        </p>

                                        {/* Description */}
                                        <p className="mt-5 text-sm leading-7 text-gray-400">
                                            {item.description}
                                        </p>

                                        {/* Skills */}
                                        <div className="mt-6 border-t border-white/10 pt-5">
                                            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-500">
                                                Skills & Experiences
                                            </p>

                                            <div className="flex flex-wrap gap-2">
                                                {item.skills.map((skill) => (
                                                    <span
                                                        key={skill}
                                                        className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-gray-300 transition hover:border-violet-500/40 hover:text-violet-300"
                                                    >
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Learning Philosophy */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mt-20 rounded-3xl border border-white/10 bg-white/[0.035] p-8 text-center sm:p-12"
                >
                    <Lightbulb
                        size={34}
                        className="mx-auto mb-5 text-violet-400"
                    />

                    <h3 className="text-2xl font-bold text-white sm:text-3xl">
                        My Learning Philosophy
                    </h3>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-gray-400">
                        Learn with curiosity. Practice with consistency.
                        Build with purpose. Grow through challenges.
                        I believe every small step contributes to a bigger journey.
                    </p>

                    <div className="mt-8 flex items-center justify-center gap-2 text-sm font-semibold text-violet-400">
                        <Github size={18} />
                        Always Learning, Always Building
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
