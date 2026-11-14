
import { motion } from "framer-motion";
import {
    Github,
    Linkedin,
    Code2,
    ArrowUpRight,
    Globe,
} from "lucide-react";

const socialProfiles = [
    {
        name: "GitHub",
        username: "bhoomikavathsalya21",
        description:
            "Explore my projects, source code, and development journey.",
        href: "https://github.com/bhoomikavathsalya21",
        icon: Github,
        color: "group-hover:text-white",
        background: "group-hover:bg-white/10",
    },
    {
        name: "LinkedIn",
        username: "Bhoomika Mahesh",
        description:
            "Connect with me professionally and explore my career journey.",
        href: "https://www.linkedin.com/in/bhoomika-mahesh-b43b54329/",
        icon: Linkedin,
        color: "group-hover:text-blue-400",
        background: "group-hover:bg-blue-500/10",
    },
    {
        name: "LeetCode",
        username: "Bhoomikamahesh",
        description:
            "Check out my coding practice and problem-solving progress.",
        href: "https://leetcode.com/u/Bhoomikamahesh/",
        icon: Code2,
        color: "group-hover:text-orange-400",
        background: "group-hover:bg-orange-500/10",
    },
];

export default function SocialConnect() {
    return (
        <section
            id="social-connect"
            className="relative overflow-hidden bg-[#080710] px-5 py-20 sm:px-8 lg:px-16"
        >
            {/* Background Glow */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/10 blur-[120px]" />

            <div className="relative mx-auto max-w-7xl">

                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-14 text-center"
                >
                    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
                        Let's Connect
                    </p>

                    <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                        Find Me On{" "}
                        <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                            Social Platforms.
                        </span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-400">
                        Follow my journey, explore my work, and let's
                        connect through technology and innovation.
                    </p>
                </motion.div>

                {/* Social Cards */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

                    {socialProfiles.map((profile, index) => {
                        const Icon = profile.icon;

                        return (
                            <motion.a
                                key={profile.name}
                                href={profile.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Visit my ${profile.name} profile`}
                                initial={{ opacity: 0, y: 35 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.15,
                                }}
                                whileHover={{ y: -8 }}
                                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-7 transition duration-300 hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-950/30"
                            >
                                {/* Card Glow */}
                                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-500/0 blur-3xl transition duration-500 group-hover:bg-violet-500/10" />

                                {/* Icon and Arrow */}
                                <div className="relative mb-7 flex items-center justify-between">
                                    <div
                                        className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-400 transition duration-300 ${profile.background} ${profile.color}`}
                                    >
                                        <Icon size={28} />
                                    </div>

                                    <ArrowUpRight
                                        size={22}
                                        className="text-gray-500 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-400"
                                    />
                                </div>

                                {/* Profile Details */}
                                <div className="relative">
                                    <h3 className="mb-2 text-xl font-bold text-white">
                                        {profile.name}
                                    </h3>

                                    <p className="mb-4 break-words text-sm font-medium text-violet-400">
                                        {profile.username}
                                    </p>

                                    <p className="text-sm leading-7 text-gray-400">
                                        {profile.description}
                                    </p>
                                </div>

                                {/* Bottom Link */}
                                <div className="relative mt-7 flex items-center gap-2 text-sm font-semibold text-gray-300 transition group-hover:text-violet-400">
                                    Visit Profile
                                    <Globe size={15} />
                                </div>

                            </motion.a>
                        );
                    })}

                </div>

                {/* Bottom Message */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-14 text-center"
                >
                    <p className="text-sm text-gray-500">
                        Every connection is an opportunity to learn,
                        collaborate, and grow.
                    </p>

                    <p className="mt-2 text-sm font-medium text-violet-400">
                        Let's grow together!
                    </p>
                </motion.div>

            </div>
        </section>
    );
}
