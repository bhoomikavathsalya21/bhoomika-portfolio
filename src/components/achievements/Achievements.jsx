
import {
    Trophy,
    Medal,
    Award,
    Code2,
    Users,
    Star,
    Sparkles,
    Target,
} from "lucide-react";

import ScrollAnimation from "../../animations/ScrollAnimation";

const achievements = [
    {
        icon: Trophy,
        category: "Hackathon",
        title: "6th Place – State-Level Hackathon",
        organization: "Tensor Titans",
        description:
            "Secured 6th place among 100 participating teams from across Karnataka, collaborating to develop an innovative technology solution.",
        highlight: "TOP 6",
        year: "2026",
    },
    {
        icon: Medal,
        category: "Competition",
        title: "2nd Place – Inter-College Competition",
        organization: "Malnad Inter-College Event",
        description:
            "Achieved second place through teamwork, creative thinking, and technical problem-solving.",
        highlight: "2ND PLACE",
        year: "2026",
    },
    {
        icon: Award,
        category: "Technical Training",
        title: "Python Project-Based Training",
        organization: "InternForte",
        description:
            "Completed a 10-week Python training program focused on practical learning and project development.",
        highlight: "10 WEEKS",
        year: "2026",
    },
    {
        icon: Star,
        category: "Academic",
        title: "Consistent Academic Excellence",
        organization: "Government Engineering College, Hassan",
        description:
            "Maintaining a strong academic performance with a CGPA of 9.0 in Computer Science and Engineering.",
        highlight: "9.0 CGPA",
        year: "BE CSE",
    },
];

const stats = [
    { value: "100+", label: "Teams Competed" },
    { value: "6th", label: "State-Level Position" },
    { value: "2nd", label: "Inter-College Position" },
    { value: "9.0", label: "Academic CGPA" },
];

export default function Achievements() {
    return (
        <section
            id="achievements"
            className="scroll-mt-20 border-t border-white/10 px-6 py-28"
        >
            <div className="mx-auto max-w-7xl">

                {/* SECTION HEADING */}
                <ScrollAnimation direction="up">
                    <p className="mb-4 text-sm uppercase tracking-[0.3em] text-violet-400">
                        Milestones & Recognition
                    </p>

                    <h2 className="text-4xl font-bold sm:text-6xl">
                        My Achievements,
                        <span className="text-violet-400"> My Growth.</span>
                    </h2>

                    <p className="mt-5 max-w-2xl leading-8 text-gray-400">
                        Every achievement represents a challenge accepted,
                        a lesson learned, and another step forward in my journey.
                    </p>
                </ScrollAnimation>

                {/* STATS */}
                <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
                    {stats.map((stat, index) => (
                        <ScrollAnimation
                            key={stat.label}
                            direction="up"
                            delay={index * 0.1}
                        >
                            <div className="rounded-2xl border border-violet-400/20 bg-violet-400/[0.05] p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-violet-400/50">
                                <h3 className="text-3xl font-bold text-violet-400 sm:text-4xl">
                                    {stat.value}
                                </h3>
                                <p className="mt-2 text-sm text-gray-400">
                                    {stat.label}
                                </p>
                            </div>
                        </ScrollAnimation>
                    ))}
                </div>

                {/* ACHIEVEMENT CARDS */}
                <div className="mt-16 grid gap-6 md:grid-cols-2">

                    {achievements.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <ScrollAnimation
                                key={item.title}
                                direction={index % 2 === 0 ? "left" : "right"}
                                delay={index * 0.1}
                            >
                                <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-2 hover:border-violet-400/40 hover:bg-violet-400/[0.04] sm:p-9">

                                    {/* BACKGROUND DECORATION */}
                                    <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-violet-500/10 blur-3xl transition duration-500 group-hover:bg-violet-500/20" />

                                    <div className="relative">

                                        <div className="flex items-start justify-between gap-4">

                                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-400/10">
                                                <Icon
                                                    size={27}
                                                    className="text-violet-400 transition duration-300 group-hover:scale-110"
                                                />
                                            </div>

                                            <span className="rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-xs font-semibold tracking-wider text-violet-300">
                                                {item.highlight}
                                            </span>

                                        </div>

                                        <div className="mt-7">
                                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
                                                {item.category}
                                            </p>

                                            <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                                                {item.title}
                                            </h3>

                                            <p className="mt-2 text-sm font-medium text-gray-300">
                                                {item.organization}
                                            </p>

                                            <p className="mt-5 text-sm leading-7 text-gray-400">
                                                {item.description}
                                            </p>
                                        </div>

                                        <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                                <Sparkles size={15} className="text-violet-400" />
                                                {item.year}
                                            </div>

                                            <span className="text-xs font-medium text-violet-400 transition group-hover:translate-x-1">
                                                Milestone ✦
                                            </span>
                                        </div>

                                    </div>
                                </div>
                            </ScrollAnimation>
                        );
                    })}

                </div>

                {/* BOTTOM MESSAGE */}
                <ScrollAnimation direction="up">
                    <div className="mt-16 rounded-3xl border border-violet-400/20 bg-gradient-to-r from-violet-500/[0.10] to-transparent p-8 text-center sm:p-12">

                        <Target
                            size={34}
                            className="mx-auto mb-5 text-violet-400"
                        />

                        <h3 className="text-2xl font-bold text-white sm:text-3xl">
                            The Journey Doesn't Stop Here.
                        </h3>

                        <p className="mx-auto mt-4 max-w-2xl leading-8 text-gray-400">
                            I see every achievement as a beginning, not a destination.
                            There are more ideas to explore, challenges to overcome,
                            and meaningful solutions waiting to be built.
                        </p>

                    </div>
                </ScrollAnimation>

            </div>
        </section>
    );
}
