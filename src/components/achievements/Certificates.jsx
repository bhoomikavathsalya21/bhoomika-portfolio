
import {
    Award,
    ExternalLink,
    FileBadge,
    Code2,
    BrainCircuit,
    GraduationCap,
    Sparkles,
    ShieldCheck,
} from "lucide-react";

import ScrollAnimation from "../../animations/ScrollAnimation";

// Replace image and link values with your actual certificates.
const certificates = [
    {
        title: "Python Project-Based Training",
        organization: "InternForte",
        category: "Programming",
        description:
            "Completed a 10-week Python training program focused on practical programming and project-based learning.",
        icon: Code2,
        year: "2026",
        image: "/certificates/internforte-python.png",
        credentialLink: "",
    },
    {
        title: "Technology Bootcamp",
        organization: "Ahlya Technologies",
        category: "Technical Training",
        description:
            "Participated in a technical bootcamp to strengthen practical knowledge and explore software development concepts.",
        icon: BrainCircuit,
        year: "2026",
        image: "/certificates/ahlya-bootcamp.png",
        credentialLink: "",
    },
];

const categories = [
    { label: "All Certificates", value: "All" },
    { label: "Programming", value: "Programming" },
    { label: "Technical Training", value: "Technical Training" },
];

export default function Certificates() {
    return (
        <section
            id="certificates"
            className="scroll-mt-20 border-t border-white/10 px-6 py-28"
        >
            <div className="mx-auto max-w-7xl">

                {/* HEADING */}
                <ScrollAnimation direction="up">
                    <p className="mb-4 text-sm uppercase tracking-[0.3em] text-violet-400">
                        Learning & Recognition
                    </p>

                    <h2 className="text-4xl font-bold sm:text-6xl">
                        My
                        <span className="text-violet-400"> Certificates.</span>
                    </h2>

                    <p className="mt-5 max-w-2xl leading-8 text-gray-400">
                        Every certificate represents a new skill explored,
                        a challenge completed, and another milestone in
                        my continuous learning journey.
                    </p>
                </ScrollAnimation>

                {/* CERTIFICATE COUNT */}
                <ScrollAnimation direction="up">
                    <div className="mt-12 flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-3 rounded-2xl border border-violet-400/20 bg-violet-400/[0.06] px-5 py-4">
                            <Award size={25} className="text-violet-400" />
                            <div>
                                <p className="text-2xl font-bold text-white">
                                    {certificates.length}+
                                </p>
                                <p className="text-xs text-gray-400">
                                    Learning Milestones
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
                            <ShieldCheck size={25} className="text-violet-400" />
                            <div>
                                <p className="text-sm font-semibold text-white">
                                    Continuous Learning
                                </p>
                                <p className="text-xs text-gray-400">
                                    Building skills step by step
                                </p>
                            </div>
                        </div>
                    </div>
                </ScrollAnimation>

                {/* CERTIFICATE CARDS */}
                <div className="mt-14 grid gap-8 md:grid-cols-2">

                    {certificates.map((certificate, index) => {
                        const Icon = certificate.icon;

                        return (
                            <ScrollAnimation
                                key={certificate.title}
                                direction={index % 2 === 0 ? "left" : "right"}
                                delay={index * 0.15}
                            >
                                <div className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-2 hover:border-violet-400/40">

                                    {/* CERTIFICATE IMAGE */}
                                    <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-br from-violet-500/10 via-[#151225] to-black p-6">

                                        {certificate.image ? (
                                            <img
                                                src={certificate.image}
                                                alt={`${certificate.title} certificate`}
                                                className="h-full w-full rounded-xl object-contain transition duration-500 group-hover:scale-105"
                                                onError={(e) => {
                                                    e.currentTarget.style.display = "none";
                                                }}
                                            />
                                        ) : (
                                            <div className="text-center">
                                                <FileBadge
                                                    size={65}
                                                    className="mx-auto text-violet-400"
                                                />
                                                <p className="mt-4 text-sm text-gray-400">
                                                    Certificate Preview
                                                </p>
                                            </div>
                                        )}

                                        <span className="absolute left-5 top-5 rounded-full border border-violet-400/20 bg-black/70 px-4 py-2 text-xs text-violet-300 backdrop-blur">
                                            {certificate.category}
                                        </span>

                                    </div>

                                    {/* DETAILS */}
                                    <div className="p-7">

                                        <div className="flex items-center gap-3">
                                            <div className="rounded-xl bg-violet-400/10 p-3">
                                                <Icon
                                                    size={22}
                                                    className="text-violet-400"
                                                />
                                            </div>

                                            <span className="text-sm text-gray-500">
                                                {certificate.year}
                                            </span>
                                        </div>

                                        <h3 className="mt-5 text-xl font-bold text-white">
                                            {certificate.title}
                                        </h3>

                                        <p className="mt-2 text-sm font-medium text-violet-400">
                                            {certificate.organization}
                                        </p>

                                        <p className="mt-4 text-sm leading-7 text-gray-400">
                                            {certificate.description}
                                        </p>

                                        {/* ACTION */}
                                        <div className="mt-7 border-t border-white/10 pt-5">
                                            {certificate.credentialLink ? (
                                                <a
                                                    href={certificate.credentialLink}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="inline-flex items-center gap-2 text-sm font-semibold text-violet-400 transition hover:text-violet-300"
                                                >
                                                    View Certificate
                                                    <ExternalLink size={16} />
                                                </a>
                                            ) : (
                                                <span className="inline-flex items-center gap-2 text-sm text-gray-500">
                                                    <ShieldCheck size={16} />
                                                    Certificate details to be added
                                                </span>
                                            )}
                                        </div>

                                    </div>
                                </div>
                            </ScrollAnimation>
                        );
                    })}

                </div>

                {/* FOOTER MESSAGE */}
                <ScrollAnimation direction="up">
                    <div className="mt-16 rounded-3xl border border-violet-400/20 bg-gradient-to-r from-violet-500/[0.10] to-transparent p-9 text-center">

                        <Sparkles
                            size={32}
                            className="mx-auto mb-5 text-violet-400"
                        />

                        <h3 className="text-2xl font-bold text-white">
                            Learning Never Ends.
                        </h3>

                        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-400">
                            I believe that every new skill opens a door
                            to new opportunities. My learning journey
                            continues with curiosity and determination.
                        </p>

                    </div>
                </ScrollAnimation>

            </div>
        </section>
    );
}
