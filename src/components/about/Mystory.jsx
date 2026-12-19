
import {
    Heart,
    Lightbulb,
    Code2,
    Target,
    Sparkles,
    GraduationCap,
} from "lucide-react";

import ScrollAnimation from "../../animations/ScrollAnimation";

const storyHighlights = [
    {
        icon: GraduationCap,
        title: "A Learner at Heart",
        description:
            "My journey in computer science is driven by curiosity, continuous learning, and the desire to understand how technology works.",
    },
    {
        icon: Code2,
        title: "Learning by Building",
        description:
            "I enjoy turning ideas into practical projects, experimenting with technologies, and learning from every challenge.",
    },
    {
        icon: Lightbulb,
        title: "Curious About Innovation",
        description:
            "Artificial intelligence, software development, and automation inspire me to explore new possibilities and creative solutions.",
    },
    {
        icon: Target,
        title: "Growing with Purpose",
        description:
            "My goal is to become a skilled software engineer who builds meaningful solutions and makes a positive impact through technology.",
    },
];

export default function MyStory() {
    return (
        <section
            id="my-story"
            className="scroll-mt-20 border-t border-white/10 px-6 py-28"
        >
            <div className="mx-auto max-w-7xl">

                {/* SECTION HEADING */}
                <ScrollAnimation direction="up">
                    <p className="mb-4 text-sm uppercase tracking-[0.3em] text-violet-400">
                        A Little About Me
                    </p>

                    <h2 className="text-4xl font-bold sm:text-6xl">
                        My Story,{" "}
                        <span className="text-violet-400">
                            My Journey.
                        </span>
                    </h2>

                    <p className="mt-5 max-w-2xl leading-8 text-gray-400">
                        Behind every line of code is a story of curiosity,
                        learning, challenges, and dreams.
                    </p>
                </ScrollAnimation>

                {/* STORY CONTENT */}
                <div className="mt-16 grid items-start gap-12 lg:grid-cols-2">

                    {/* LEFT SIDE */}
                    <ScrollAnimation direction="left">
                        <div className="relative overflow-hidden rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-500/[0.10] to-white/[0.02] p-8 sm:p-10">

                            <Sparkles
                                size={30}
                                className="mb-7 text-violet-400"
                            />

                            <h3 className="text-2xl font-bold text-white sm:text-3xl">
                                More Than Just Coding.
                            </h3>

                            <div className="mt-7 space-y-5 leading-8 text-gray-400">

                                <p>
                                    I am Bhoomika, a Computer Science and
                                    Engineering student at Government Engineering
                                    College, Hassan. My journey into technology
                                    is shaped by curiosity and a passion for
                                    learning something new every day.
                                </p>

                                <p>
                                    I enjoy exploring programming, software
                                    development, and artificial intelligence.
                                    Working on projects has helped me understand
                                    how ideas can become practical solutions.
                                </p>

                                <p>
                                    From developing an AI Resume Review System
                                    to exploring workflow automation during
                                    hackathons, every experience has taught me
                                    something valuable about technology,
                                    teamwork, and problem-solving.
                                </p>

                                <p>
                                    I believe growth comes from staying curious,
                                    accepting challenges, and never being afraid
                                    to start learning again.
                                </p>

                            </div>

                            <div className="mt-9 flex items-center gap-3 border-t border-white/10 pt-7">
                                <Heart
                                    size={19}
                                    className="text-violet-400"
                                />

                                <p className="text-sm italic text-gray-300">
                                    Dream big. Keep learning. Build with purpose.
                                </p>
                            </div>

                        </div>
                    </ScrollAnimation>

                    {/* RIGHT SIDE */}
                    <div className="space-y-5">

                        {storyHighlights.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <ScrollAnimation
                                    key={item.title}
                                    direction="right"
                                    delay={index * 0.12}
                                >
                                    <div className="group flex gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-400/[0.04]">

                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/10">
                                            <Icon
                                                size={23}
                                                className="text-violet-400 transition duration-300 group-hover:scale-110"
                                            />
                                        </div>

                                        <div>
                                            <h3 className="text-lg font-semibold text-white">
                                                {item.title}
                                            </h3>

                                            <p className="mt-2 text-sm leading-7 text-gray-400">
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
