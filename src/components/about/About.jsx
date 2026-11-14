
import {
    GraduationCap,
    BrainCircuit,
    Trophy,
} from "lucide-react";

import ScrollAnimation from "../../animations/ScrollAnimation";

const aboutCards = [
    {
        title: "Computer Science",
        description: "B.E. Student",
        icon: GraduationCap,
    },
    {
        title: "AI & Technology",
        description: "Exploring intelligent solutions",
        icon: BrainCircuit,
    },
    {
        title: "Hackathon Experience",
        description: "Teamwork and problem-solving",
        icon: Trophy,
    },
];

function AboutCard({ title, description, icon: Icon, delay }) {
    return (
        <ScrollAnimation
            direction="up"
            delay={delay}
        >
            <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-2 hover:border-violet-400/50 hover:bg-violet-400/[0.05]">

                <Icon
                    size={28}
                    className="mb-4 text-violet-400 transition duration-300 group-hover:scale-110"
                />

                <h3 className="font-semibold text-white">
                    {title}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                    {description}
                </p>

            </div>
        </ScrollAnimation>
    );
}

export default function About() {
    return (
        <section
            id="about"
            className="scroll-mt-20 border-t border-white/10 px-6 py-28"
        >
            <div className="mx-auto max-w-7xl">

                {/* SECTION HEADING */}
                <ScrollAnimation direction="up">
                    <div>
                        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-violet-400">
                            01 — About Me
                        </p>

                        <h2 className="text-4xl font-bold sm:text-6xl">
                            Beyond the{" "}
                            <span className="text-violet-400">
                                Code.
                            </span>
                        </h2>
                    </div>
                </ScrollAnimation>

                {/* INTRODUCTION */}
                <div className="mt-10 max-w-4xl space-y-5 text-lg leading-8 text-gray-400">

                    <ScrollAnimation direction="up" delay={0.1}>
                        <p>
                            I'm Bhoomika, a Computer Science and Engineering
                            student at Government Engineering College Hassan,
                            currently pursuing my B.E. in Computer Science
                            Engineering.
                        </p>
                    </ScrollAnimation>

                    <ScrollAnimation direction="up" delay={0.2}>
                        <p>
                            My interests include software development,
                            artificial intelligence, backend technologies,
                            and workflow automation. I enjoy exploring new
                            technologies and applying what I learn to
                            practical projects.
                        </p>
                    </ScrollAnimation>

                    <ScrollAnimation direction="up" delay={0.3}>
                        <p>
                            From developing an AI-powered resume review system
                            to exploring n8n automation during hackathons,
                            I believe in learning through experimentation,
                            collaboration, and continuous improvement.
                        </p>
                    </ScrollAnimation>

                </div>

                {/* ABOUT CARDS */}
                <div className="mt-12 grid gap-5 sm:grid-cols-3">

                    {aboutCards.map((card, index) => (
                        <AboutCard
                            key={card.title}
                            title={card.title}
                            description={card.description}
                            icon={card.icon}
                            delay={index * 0.15}
                        />
                    ))}

                </div>

            </div>
        </section>
    );
}
