
import {
    Trophy,
    Users,
    Lightbulb,
    Code2,
    Rocket,
    Medal,
    CalendarDays,
    Sparkles,
    ArrowUpRight,
    Target,
} from "lucide-react";

import ScrollAnimation from "../../animations/ScrollAnimation";

const hackathons = [
    {
        title: "State-Level Hackathon",
        event: "State-Level Technical Hackathon",
        team: "Tensor Titans",
        position: "6th Place",
        participants: "100 Teams",
        year: "2026",
        description:
            "Participated in a state-level hackathon alongside talented teams from across Karnataka. Collaborated with teammates to develop an innovative solution, exchange ideas, and turn concepts into a practical prototype.",
        highlights: [
            "Competed among 100 teams",
            "Secured 6th place",
            "Team collaboration and innovation",
        ],
        icon: Trophy,
        featured: true,
        github: "",
        demo: "",
        image: "/hackathons/state-hackathon.jpg",
    },
    {
        title: "Inter-College Competition",
        event: "Malnad Inter-College Event",
        team: "Team Participation",
        position: "2nd Place",
        participants: "Inter-College",
        year: "2026",
        description:
            "Worked collaboratively to present a creative technical solution, demonstrating problem-solving, teamwork, and the ability to perform in a competitive environment.",
        highlights: [
            "Secured second place",
            "Collaborative problem-solving",
            "Technical presentation",
        ],
        icon: Medal,
        featured: false,
        github: "",
        demo: "",
        image: "/hackathons/malnad-hackathon.jpg",
    },
];

const experiences = [
    {
        icon: Lightbulb,
        title: "Creative Thinking",
        description:
            "Exploring real-world problems and developing innovative ideas.",
    },
    {
        icon: Users,
        title: "Team Collaboration",
        description:
            "Sharing responsibilities, learning together, and building as a team.",
    },
    {
        icon: Code2,
        title: "Learning by Building",
        description:
            "Transforming ideas into prototypes through practical development.",
    },
    {
        icon: Rocket,
        title: "Continuous Growth",
        description:
            "Learning from challenges, feedback, and every competition.",
    },
];

export default function Hackathons() {
    return (
        <section
            id="hackathons"
            className="scroll-mt-20 border-t border-white/10 px-6 py-28"
        >
            <div className="mx-auto max-w-7xl">

                {/* SECTION HEADING */}
                <ScrollAnimation direction="up">
                    <p className="mb-4 text-sm uppercase tracking-[0.3em] text-violet-400">
                        Innovation • Collaboration • Experience
                    </p>

                    <h2 className="text-4xl font-bold sm:text-6xl">
                        My Hackathon
                        <span className="text-violet-400"> Journey.</span>
                    </h2>

                    <p className="mt-5 max-w-2xl leading-8 text-gray-400">
                        Every hackathon is an opportunity to think differently,
                        solve meaningful problems, collaborate with amazing people,
                        and transform ideas into reality.
                    </p>
                </ScrollAnimation>

                {/* HIGHLIGHT STATS */}
                <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">

                    {[
                        { value: "100+", label: "Teams Competed" },
                        { value: "6th", label: "State-Level Position" },
                        { value: "2nd", label: "Inter-College Position" },
                        { value: "2+", label: "Competition Experiences" },
                    ].map((stat, index) => (
                        <ScrollAnimation
                            key={stat.label}
                            direction="up"
                            delay={index * 0.1}
                        >
                            <div className="rounded-2xl border border-violet-400/20 bg-violet-400/[0.05] p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-violet-400/50">
                                <h3 className="text-3xl font-bold text-violet-400 sm:text-4xl">
                                    {stat.value}
                                </h3>
                                <p className="mt-2 text-xs text-gray-400 sm:text-sm">
                                    {stat.label}
                                </p>
                            </div>
                        </ScrollAnimation>
                    ))}

                </div>

                {/* HACKATHON CARDS */}
                <div className="mt-20 space-y-10">

                    {hackathons.map((hackathon, index) => {
                        const Icon = hackathon.icon;

                        return (
                            <ScrollAnimation
                                key={hackathon.title}
                                direction={index % 2 === 0 ? "left" : "right"}
                                delay={0.1}
                            >
                                <div className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition duration-500 hover:border-violet-400/40">

                                    <div className="grid lg:grid-cols-2">

                                        {/* LEFT: IMAGE */}
                                        <div className="relative min-h-[280px] overflow-hidden bg-gradient-to-br from-violet-500/20 via-[#171329] to-black">

                                            <img
                                                src={hackathon.image}
                                                alt={hackathon.title}
                                                className="absolute inset-0 h-full w-full object-cover opacity-60 transition duration-700 group-hover:scale-105 group-hover:opacity-80"
                                                onError={(e) => {
                                                    e.currentTarget.style.display = "none";
                                                }}
                                            />

                                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                                            <div className="absolute left-7 top-7 flex items-center gap-2 rounded-full border border-violet-400/30 bg-black/50 px-4 py-2 backdrop-blur">
                                                <CalendarDays
                                                    size={15}
                                                    className="text-violet-400"
                                                />
                                                <span className="text-sm text-white">
                                                    {hackathon.year}
                                                </span>
                                            </div>

                                            <div className="absolute bottom-8 left-7 right-7">
                                                <Icon
                                                    size={42}
                                                    className="mb-4 text-violet-400"
                                                />

                                                <h3 className="text-2xl font-bold text-white sm:text-3xl">
                                                    {hackathon.title}
                                                </h3>

                                                <p className="mt-2 text-sm text-gray-300">
                                                    {hackathon.event}
                                                </p>
                                            </div>

                                        </div>

                                        {/* RIGHT: DETAILS */}
                                        <div className="p-7 sm:p-10">

                                            <div className="flex flex-wrap items-center justify-between gap-3">

                                                <span className="rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-xs font-semibold text-violet-300">
                                                    {hackathon.position}
                                                </span>

                                                <span className="flex items-center gap-2 text-sm text-gray-400">
                                                    <Users size={16} />
                                                    {hackathon.participants}
                                                </span>

                                            </div>

                                            <h3 className="mt-7 text-xl font-bold text-white">
                                                The Experience
                                            </h3>

                                            <p className="mt-4 text-sm leading-8 text-gray-400">
                                                {hackathon.description}
                                            </p>

                                            <div className="mt-7">
                                                <p className="mb-4 text-sm font-semibold text-white">
                                                    Key Highlights
                                                </p>

                                                <div className="space-y-3">
                                                    {hackathon.highlights.map((highlight) => (
                                                        <div
                                                            key={highlight}
                                                            className="flex items-center gap-3 text-sm text-gray-400"
                                                        >
                                                            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                                                            {highlight}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">

                                                <div>
                                                    <p className="text-xs text-gray-500">
                                                        Team
                                                    </p>
                                                    <p className="mt-1 font-semibold text-violet-300">
                                                        {hackathon.team}
                                                    </p>
                                                </div>

                                                {hackathon.github && (
                                                    <a
                                                        href={hackathon.github}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="inline-flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300"
                                                    >
                                                        View Project
                                                        <ArrowUpRight size={16} />
                                                    </a>
                                                )}

                                            </div>

                                        </div>
                                    </div>
                                </div>
                            </ScrollAnimation>
                        );
                    })}

                </div>

                {/* WHAT HACKATHONS TAUGHT ME */}
                <ScrollAnimation direction="up">
                    <div className="mt-24">

                        <div className="mb-10 text-center">
                            <p className="text-sm uppercase tracking-[0.3em] text-violet-400">
                                Beyond Competition
                            </p>

                            <h3 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
                                What Hackathons
                                <span className="text-violet-400"> Teach Me.</span>
                            </h3>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

                            {experiences.map((item, index) => {
                                const ExperienceIcon = item.icon;

                                return (
                                    <ScrollAnimation
                                        key={item.title}
                                        direction="up"
                                        delay={index * 0.1}
                                    >
                                        <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-2 hover:border-violet-400/40">

                                            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-400/10">
                                                <ExperienceIcon
                                                    size={24}
                                                    className="text-violet-400"
                                                />
                                            </div>

                                            <h4 className="font-semibold text-white">
                                                {item.title}
                                            </h4>

                                            <p className="mt-3 text-sm leading-7 text-gray-400">
                                                {item.description}
                                            </p>

                                        </div>
                                    </ScrollAnimation>
                                );
                            })}

                        </div>
                    </div>
                </ScrollAnimation>

                {/* CLOSING MESSAGE */}
                <ScrollAnimation direction="up">
                    <div className="mt-20 rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-500/[0.12] to-transparent p-9 text-center sm:p-14">

                        <Sparkles
                            size={35}
                            className="mx-auto mb-5 text-violet-400"
                        />

                        <h3 className="text-2xl font-bold text-white sm:text-3xl">
                            Great Ideas Begin with Collaboration.
                        </h3>

                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-gray-400">
                            For me, hackathons are not just about winning.
                            They are about meeting inspiring people, sharing ideas,
                            learning new technologies, and creating something
                            meaningful together.
                        </p>

                        <div className="mt-7 flex items-center justify-center gap-2 text-sm font-medium text-violet-400">
                            <Target size={17} />
                            More Challenges. More Innovation. More Growth.
                        </div>

                    </div>
                </ScrollAnimation>

            </div>
        </section>
    );
}
