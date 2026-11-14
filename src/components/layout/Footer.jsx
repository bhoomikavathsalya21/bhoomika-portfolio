
import React from "react";
import { motion } from "framer-motion";
import {
    Github,
    Linkedin,
    Code2,
    ArrowUp,
    Heart,
    Sparkles,
} from "lucide-react";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const navigation = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Education", href: "#education" },
        { name: "Experience", href: "#experience" },
        { name: "Projects", href: "#projects" },
        { name: "Contact", href: "#contact" },
    ];

    const socials = [
        {
            name: "GitHub",
            href: "https://github.com/bhoomikavathsalya21",
            icon: Github,
        },
        {
            name: "LinkedIn",
            href: "https://www.linkedin.com/in/bhoomika-mahesh-b43b54329/",
            icon: Linkedin,
        },
        {
            name: "LeetCode",
            href: "https://leetcode.com/u/Bhoomikamahesh/",
            icon: Code2,
        },
    ];

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <footer className="relative overflow-hidden border-t border-white/10 bg-[#080611] px-6 pb-8 pt-16 sm:px-10 lg:px-20">

            {/* Background glow */}
            <div className="pointer-events-none absolute -bottom-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-600/10 blur-[120px]" />

            <div className="relative z-10 mx-auto max-w-7xl">

                {/* Main footer */}
                <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-3">

                    {/* Brand */}
                    <div>
                        <a href="#home" className="inline-block">
                            <h2 className="text-3xl font-extrabold tracking-tight text-white">
                                Bhoomika<span className="text-violet-500">.</span>
                            </h2>
                        </a>

                        <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
                            Aspiring Software Engineer | AI Enthusiast | Tech Innovator |
                            Lifelong Learner.
                        </p>

                        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-xs text-violet-300">
                            <Sparkles size={14} />
                            Building ideas into reality
                        </div>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h3 className="mb-6 text-lg font-semibold text-white">
                            Quick Links
                        </h3>

                        <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                            {navigation.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className="w-fit text-sm text-gray-400 transition-colors duration-300 hover:translate-x-1 hover:text-violet-400"
                                >
                                    {item.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Social links */}
                    <div>
                        <h3 className="mb-6 text-lg font-semibold text-white">
                            Connect With Me
                        </h3>

                        <p className="mb-5 text-sm leading-6 text-gray-400">
                            Let's connect, collaborate, and create something meaningful.
                        </p>

                        <div className="flex gap-3">
                            {socials.map((social) => {
                                const Icon = social.icon;

                                return (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.name}
                                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-violet-300"
                                    >
                                        <Icon size={19} />
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Bottom footer */}
                <div className="flex flex-col items-center justify-between gap-5 pt-8 text-center sm:flex-row sm:text-left">

                    <p className="text-xs text-gray-500 sm:text-sm">
                        © {currentYear} Bhoomika. All rights reserved.
                    </p>

                    <p className="flex items-center gap-2 text-xs text-gray-500 sm:text-sm">
                        Made with
                        <Heart size={14} className="fill-violet-500 text-violet-500" />
                        and curiosity
                    </p>

                    {/* Back to top */}
                    <motion.button
                        type="button"
                        onClick={scrollToTop}
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.9 }}
                        aria-label="Back to top"
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-300 transition-colors hover:bg-violet-500 hover:text-white"
                    >
                        <ArrowUp size={20} />
                    </motion.button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
