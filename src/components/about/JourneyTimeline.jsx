
import {
    Code2,
    Trophy,
    Lightbulb,
    Users,
    Rocket,
    Award,
} from "lucide-react";

import ScrollAnimation from "../../animations/ScrollAnimation";

const journeyData = [
    {
        year: "2025",
        title: "Started Building Projects",
        category: "Software Development",
        description:
            "Started exploring software development through hands-on projects using Python, JavaScript, React, Flask, and APIs.",
        icon: Code2,
    },
    {
        year: "2025",
        title: "AI Resume Review System",
        category: "Project Development",
        description:
            "Developed an AI-powered resume review system with resume analysis, ATS scoring, skill identification, and AI integration.",
        icon: Rocket,
    },
    {
        year: "2026",
        title: "Hackathon Experience",
        category: "Innovation & Teamwork",
        description:
            "Participated in hackathons, collaborated with teammates, and explored practical solutions to real-world problems.",
        icon: Users,
    },
    {
        year: "2026",
        title: "State-Level Hackathon Achievement",
        category: "6th Place — 100 Teams",
        description:
            "Secured 6th place with Team Tensor Titans in a state-level hackathon, gaining experience in teamwork, problem-solving, and innovation.",
        icon: Trophy,
    },
    {
        year: "2026",
        title: "Exploring AI & Workflow Automation",
        category: "Continuous Learning",
        description:
            "Explored n8n, webhooks, PDF extraction, Google Sheets integration, and AI Agent workflows to build automation solutions.",
        icon: Lightbulb,
    },
    {
        year: "Present",
        title: "Learning, Building & Growing",
        category: "Future Goals",
        description:
            "Continuously improving programming skills, exploring AI technologies, and working towards becoming a skilled software engineer.",
        icon: Award,
    },
];

export default function JourneyTimeline() {
    return (
        <section
            id="journey"
            className="scroll-mt-20 border-t border-white/10 px-6 py-28"
        >
            <div className="mx-auto max-w-7xl">

                {/* HEADING */}
                <ScrollAnimation direction="up">
                    <p className="mb-4 text-sm uppercase tracking-[0.3em] text-violet-400">
                        My Journey
                    </p>

                    <h2 className="text-4xl font-bold sm:text-6xl">
                        Growth Through{" "}
                        <span className="text-violet-400">
                            Experience.
                        </span>
                    </h2>

                    <p className="mt-5 max-w-2xl leading-8 text-gray-400">
                        Every project, challenge, and achievement is a
                        step forward in my journey as a computer science
                        student and aspiring software engineer.
                    </p>
                </ScrollAnimation>

                {/* TIMELINE */}
                <div className="relative mx-auto mt-20 max-w-4xl">

                    {/* VERTICAL LINE */}
                    <div className="absolute bottom-8 left-5 top-4 w-px bg-gradient-to-b from-violet-400 via-purple-500/50 to-transparent sm:left-1/2 sm:-translate-x-1/2" />

                    <div className="space-y-12">

                        {journeyData.map((item, index) => {
                            const Icon = item.icon;
                            const isRight = index % 2 === 0;

                            return (
                                <ScrollAnimation
                                    key={`${item.year}-${item.title}`}
                                    direction="up"
                                    delay={index * 0.08}
                                >
                                    <div className="relative grid grid-cols-1 sm:grid-cols-2 sm:gap-12">

                                        {/* TIMELINE DOT */}
                                        <div className="absolute left-5 top-7 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-violet-400 bg-[#08080c] shadow-[0_0_15px_rgba(167,139,250,0.5)] sm:left-1/2">
                                            <div className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                                        </div>

                                        {/* CARD */}
                                        <div
                                            className={`ml-12 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/50 hover:bg-violet-400/[0.04] sm:ml-0 ${isRight ? "sm:col-start-2" : "sm:col-start-1"
                                                }`}
                                        >
                                            <div className="flex items-center justify-between">
                                                <span className="rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-xs font-semibold text-violet-300">
                                                    {item.year}
                                                </span>

                                                <Icon
                                                    size={25}
                                                    className="text-violet-400"
                                                />
                                            </div>

                                            <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                                {item.category}
                                            </p>

                                            <h3 className="mt-2 text-xl font-bold text-white">
                                                {item.title}
                                            </h3>

                                            <p className="mt-3 text-sm leading-7 text-gray-400">
                                                {item.description}
                                            </p>
                                        </div>

                                    </div>
                                </ScrollAnimation>
                            );
                        })}

                    </div>
                </div>
            </div>
        </section>
    );
}
