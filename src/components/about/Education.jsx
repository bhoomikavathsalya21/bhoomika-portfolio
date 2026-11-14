
import {
    GraduationCap,
    School,
    Award,
    BookOpen,
} from "lucide-react";

import ScrollAnimation from "../../animations/ScrollAnimation";

const educationData = [
    {
        number: "01",
        period: "Currently Pursuing",
        title: "Bachelor of Engineering",
        course: "Computer Science and Engineering",
        institution: "Government Engineering College, Hassan",
        description:
            "Currently pursuing B.E. in Computer Science and Engineering, exploring software development, artificial intelligence, and emerging technologies.",
        icon: GraduationCap,
        status: "Current Education",
    },
    {
        number: "02",
        period: "Higher Secondary Education",
        title: "Pre-University Course",
        course: "PCMB",
        institution: "Pre-University Education",
        description:
            "Completed PUC with 93% in Physics, Chemistry, Mathematics, and Biology.",
        icon: BookOpen,
        status: "Completed",
    },
    {
        number: "03",
        period: "Secondary Education",
        title: "SSLC",
        course: "Secondary School Leaving Certificate",
        institution: "School Education",
        description:
            "Achieved 97.44% and was recognized as a taluk topper.",
        icon: School,
        status: "Academic Achievement",
    },
];

export default function Education() {
    return (
        <section
            id="education"
            className="scroll-mt-20 border-t border-white/10 px-6 py-28"
        >
            <div className="mx-auto max-w-7xl">

                {/* SECTION HEADING */}
                <ScrollAnimation direction="up">
                    <div>
                        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-violet-400">
                            06 — Education
                        </p>

                        <h2 className="text-4xl font-bold sm:text-6xl">
                            My Academic{" "}
                            <span className="text-violet-400">
                                Journey.
                            </span>
                        </h2>

                        <p className="mt-5 max-w-2xl leading-8 text-gray-400">
                            Every step in my academic journey has helped me
                            build knowledge, develop curiosity, and grow
                            towards my goals.
                        </p>
                    </div>
                </ScrollAnimation>

                {/* EDUCATION TIMELINE */}
                <div className="relative mt-16 max-w-4xl">

                    <div className="absolute bottom-8 left-[15px] top-4 w-px bg-gradient-to-b from-violet-400 via-purple-500/50 to-transparent" />

                    <div className="space-y-12">

                        {educationData.map((education, index) => {
                            const Icon = education.icon;

                            return (
                                <ScrollAnimation
                                    key={education.number}
                                    direction="up"
                                    delay={index * 0.15}
                                >
                                    <div className="relative pl-12">

                                        {/* TIMELINE DOT */}
                                        <div className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-violet-400/50 bg-[#08080c]">
                                            <div className="h-2.5 w-2.5 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.8)]" />
                                        </div>

                                        {/* EDUCATION CARD */}
                                        <div className="group rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-400/50 hover:bg-violet-400/[0.04] sm:p-9">

                                            <div className="flex flex-wrap items-center justify-between gap-4">

                                                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
                                                    {education.period}
                                                </span>

                                                <Icon
                                                    size={27}
                                                    className="text-violet-400 transition duration-300 group-hover:scale-110"
                                                />

                                            </div>

                                            <p className="mt-6 text-sm text-gray-500">
                                                {education.status}
                                            </p>

                                            <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                                                {education.title}
                                            </h3>

                                            <p className="mt-3 font-medium text-violet-300">
                                                {education.course}
                                            </p>

                                            <p className="mt-3 text-sm text-gray-400">
                                                {education.institution}
                                            </p>

                                            <p className="mt-5 max-w-2xl leading-7 text-gray-400">
                                                {education.description}
                                            </p>

                                            <div className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                                <Award size={15} className="text-violet-400" />
                                                {education.number}
                                            </div>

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
