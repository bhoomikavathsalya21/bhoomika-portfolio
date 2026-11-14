
import React from "react";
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
        username: "@bhoomikavathsalya21",
        description: "Explore my projects, repositories and coding journey.",
        url: "https://github.com/bhoomikavathsalya21",
        icon: Github,
        color: "group-hover:text-white",
        glow: "group-hover:shadow-gray-500/20",
    },
    {
        name: "LinkedIn",
        username: "Bhoomika Mahesh",
        description: "Connect with me professionally and explore my journey.",
        url: "https://www.linkedin.com/in/bhoomika-mahesh-b43b54329/",
        icon: Linkedin,
        color: "group-hover:text-blue-400",
        glow: "group-hover:shadow-blue-500/20",
    },
    {
        name: "LeetCode",
        username: "Bhoomikamahesh",
        description: "Follow my problem-solving and programming practice.",
        url: "https://leetcode.com/u/Bhoomikamahesh/",
        icon: Code2,
        color: "group-hover:text-orange-400",
        glow: "group-hover:shadow-orange-500/20",
    },
];

const SocialLinks = () => {
    return (
        <section
            id="social-links"
            className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-20"
        >
            {/* Background glow */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/10 blur-[130px]" />

            <div className="relative z-10 mx-auto max-w-7xl">

                {/* Section heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7 }}
                    className="mb-14 text-center"
                >
                    <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
                        Let's Connect
                    </span>

                    <h2 className="text-3xl font-bold text-white sm:text-5xl">
                        Find Me <span className="text-violet-400">Online</span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-400">
                        I believe in learning, sharing knowledge, and connecting with
                        people who are passionate about technology and innovation.
                    </p>
                </motion.div>

                {/* Social cards */}
                <div className="grid gap-6 md:grid-cols-3">
                    {socialProfiles.map((profile, index) => {
                        const Icon = profile.icon;

                        return (
                            <motion.a
                                key={profile.name}
                                href={profile.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Visit my ${profile.name} profile`}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.15,
                                }}
                                whileHover={{ y: -10 }}
                                className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-7 shadow-lg transition-all duration-300 hover:border-violet-400/40 hover:bg-violet-500/[0.05] ${profile.glow}`}
                            >
                                {/* Decorative glow */}
                                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet-500/0 blur-3xl transition-all duration-500 group-hover:bg-violet-500/15" />

                                <div className="relative z-10 flex items-center justify-between">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 transition-all duration-300 group-hover:scale-110 group-hover:border-violet-400/30 group-hover:bg-violet-500/10">
                                        <Icon size={28} className={profile.color} />
                                    </div>

                                    <ArrowUpRight
                                        size={22}
                                        className="text-gray-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-400"
                                    />
                                </div>

                                <h3 className="relative z-10 mt-7 text-xl font-bold text-white">
                                    {profile.name}
                                </h3>

                                <p className="relative z-10 mt-2 text-sm font-medium text-violet-300">
                                    {profile.username}
                                </p>

                                <p className="relative z-10 mt-4 text-sm leading-7 text-gray-400">
                                    {profile.description}
                                </p>

                                <div className="relative z-10 mt-7 flex items-center gap-2 text-sm font-semibold text-gray-300 transition-colors group-hover:text-violet-300">
                                    Visit Profile
                                    <ArrowUpRight size={16} />
                                </div>
                            </motion.a>
                        );
                    })}
                </div>

                {/* Bottom message */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className="mt-12 flex flex-col items-center justify-center gap-3 text-center"
                >
                    <Globe size={22} className="text-violet-400" />

                    <p className="text-sm text-gray-400">
                        Open to learning, collaboration and meaningful connections.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default SocialLinks;
