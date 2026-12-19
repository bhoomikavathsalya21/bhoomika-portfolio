
import React from "react";
import { motion } from "framer-motion";
import {
    ArrowRight,
    Download,
    Github,
    Linkedin,
    Code2,
    Sparkles,
} from "lucide-react";

const Hero = () => {
    const roles = [
        "Aspiring Software Engineer",
        "AI Enthusiast",
        "Tech Innovator",
        "Lifelong Learner",
    ];

    return (
        <section
            id="home"
            className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-28 sm:px-10 lg:px-20"
        >
            {/* Background glow */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-violet-600/10 blur-[120px]" />
                <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-fuchsia-600/10 blur-[130px]" />
            </div>

            <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">

                {/* Left content */}
                <div className="text-center lg:text-left">

                    {/* Availability label */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300"
                    >
                        <Sparkles size={15} />
                        Welcome to my digital space
                    </motion.div>

                    {/* Greeting */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="mb-3 text-lg font-medium text-gray-400"
                    >
                        Hello, I'm
                    </motion.p>

                    {/* Name */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
                    >
                        Bhoomika
                        <span className="text-violet-500">.</span>
                    </motion.h1>

                    {/* Role */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="mt-5"
                    >
                        <h2 className="text-2xl font-bold leading-snug text-gray-200 sm:text-3xl">
                            Aspiring Software
                            <span className="block bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                                Engineer
                            </span>
                        </h2>
                    </motion.div>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="mx-auto mt-6 max-w-xl text-base leading-8 text-gray-400 sm:text-lg lg:mx-0"
                    >
                        Exploring technology, building meaningful solutions, and turning
                        innovative ideas into reality. Passionate about AI, software
                        development, and continuous learning.
                    </motion.p>

                    {/* Specializations */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start"
                    >
                        {roles.slice(1).map((role) => (
                            <span
                                key={role}
                                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300"
                            >
                                {role}
                            </span>
                        ))}
                    </motion.div>

                    {/* Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="mt-9 flex flex-wrap justify-center gap-4 lg:justify-start"
                    >
                        <a
                            href="#projects"
                            className="group inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-violet-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-violet-500"
                        >
                            Explore My Work
                            <ArrowRight
                                size={18}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </a>

                        <a
                            href="#contact"
                            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-violet-400 hover:bg-violet-500/10"
                        >
                            Contact Me
                        </a>
                    </motion.div>

                    {/* Social links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.7 }}
                        className="mt-10 flex items-center justify-center gap-5 lg:justify-start"
                    >
                        <span className="text-sm text-gray-500">Connect with me</span>

                        <a
                            href="https://github.com/bhoomikavathsalya21"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="GitHub"
                            className="text-gray-400 transition hover:scale-110 hover:text-violet-400"
                        >
                            <Github size={21} />
                        </a>

                        <a
                            href="https://www.linkedin.com/in/bhoomika-mahesh-b43b54329/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="LinkedIn"
                            className="text-gray-400 transition hover:scale-110 hover:text-violet-400"
                        >
                            <Linkedin size={21} />
                        </a>

                        <a
                            href="https://leetcode.com/u/Bhoomikamahesh/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="LeetCode"
                            className="text-gray-400 transition hover:scale-110 hover:text-violet-400"
                        >
                            <Code2 size={21} />
                        </a>
                    </motion.div>
                </div>

                {/* Right visual */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.85, x: 30 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="relative mx-auto flex w-full max-w-md items-center justify-center"
                >
                    {/* Decorative rings */}
                    <div className="absolute h-72 w-72 rounded-full border border-violet-500/20 sm:h-96 sm:w-96" />
                    <div className="absolute h-60 w-60 rounded-full border border-fuchsia-500/20 sm:h-80 sm:w-80" />

                    {/* Main card */}
                    <div className="relative flex aspect-square w-full max-w-[340px] flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-violet-400/20 bg-gradient-to-br from-violet-950/80 via-[#171329] to-gray-950 p-8 shadow-2xl shadow-violet-950/40 sm:max-w-[380px]">

                        <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-violet-500/20 blur-3xl" />
                        <div className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-fuchsia-500/20 blur-3xl" />

                        <motion.div
                            animate={{ y: [0, -12, 0], rotate: [0, 3, 0] }}
                            transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="relative z-10 flex h-28 w-28 items-center justify-center rounded-3xl border border-violet-300/30 bg-violet-500/15 shadow-xl shadow-violet-500/20"
                        >
                            <Code2 size={58} className="text-violet-300" />
                        </motion.div>

                        <h3 className="relative z-10 mt-8 text-2xl font-bold text-white">
                            Think. Build. Innovate.
                        </h3>

                        <p className="relative z-10 mt-3 text-center text-sm leading-6 text-gray-400">
                            Turning curiosity into code
                            <br />
                            and ideas into solutions.
                        </p>

                        <div className="relative z-10 mt-7 flex gap-2">
                            <span className="h-2 w-8 rounded-full bg-violet-400" />
                            <span className="h-2 w-2 rounded-full bg-fuchsia-400" />
                            <span className="h-2 w-2 rounded-full bg-gray-600" />
                        </div>
                    </div>

                    {/* Floating label */}
                    <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="absolute -left-3 top-12 rounded-xl border border-white/10 bg-[#171329] px-4 py-3 shadow-xl sm:-left-10"
                    >
                        <span className="text-sm font-medium text-violet-300">
                            ✨ Creative Mind
                        </span>
                    </motion.div>

                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 3.5, repeat: Infinity }}
                        className="absolute -bottom-3 -right-2 rounded-xl border border-white/10 bg-[#171329] px-4 py-3 shadow-xl sm:-right-8"
                    >
                        <span className="text-sm font-medium text-fuchsia-300">
                            💻 Code with Purpose
                        </span>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
