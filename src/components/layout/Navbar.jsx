
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Menu,
    X,
    Github,
    Linkedin,
    Code2,
    ArrowUpRight,
} from "lucide-react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const [isScrolled, setIsScrolled] = useState(false);

    const navLinks = [
        { name: "Home", href: "#home", id: "home" },
        { name: "About", href: "#about", id: "about" },
        { name: "Education", href: "#education", id: "education" },
        { name: "Skills", href: "#skills", id: "skills" },
        { name: "Projects", href: "#projects", id: "projects" },
        { name: "Experience", href: "#experience", id: "experience" },
        { name: "Contact", href: "#contact", id: "contact" },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 30);

            const sections = navLinks
                .map((link) => document.getElementById(link.id))
                .filter(Boolean);

            let currentSection = "home";

            sections.forEach((section) => {
                if (window.scrollY >= section.offsetTop - 180) {
                    currentSection = section.id;
                }
            });

            setActiveSection(currentSection);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavigation = (id) => {
        setIsOpen(false);
        setActiveSection(id);

        const section = document.getElementById(id);

        if (section) {
            section.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    };

    return (
        <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className={`fixed left-0 top-0 z-[1000] w-full transition-all duration-300 ${isScrolled
                ? "border-b border-white/10 bg-[#080611]/90 shadow-lg shadow-black/20 backdrop-blur-xl"
                : "bg-transparent"
                }`}
        >
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10 lg:px-12">

                {/* Logo */}
                <a
                    href="#home"
                    onClick={(event) => {
                        event.preventDefault();
                        handleNavigation("home");
                    }}
                    className="group flex items-center gap-2"
                >
                    <span className="text-2xl font-extrabold tracking-tight text-white">
                        Bhoomika
                        <span className="text-violet-500 transition-colors group-hover:text-fuchsia-400">
                            .
                        </span>
                    </span>
                </a>

                {/* Desktop navigation */}
                <div className="hidden items-center gap-1 lg:flex">
                    {navLinks.map((link) => (
                        <button
                            key={link.id}
                            type="button"
                            onClick={() => handleNavigation(link.id)}
                            className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300 ${activeSection === link.id
                                ? "text-violet-300"
                                : "text-gray-400 hover:text-white"
                                }`}
                        >
                            {link.name}

                            {activeSection === link.id && (
                                <motion.span
                                    layoutId="navbar-active-indicator"
                                    className="absolute -bottom-1 left-3 right-3 h-0.5 rounded-full bg-violet-400"
                                    transition={{
                                        type: "spring",
                                        stiffness: 380,
                                        damping: 30,
                                    }}
                                />
                            )}
                        </button>
                    ))}
                </div>

                {/* Right side */}
                <div className="hidden items-center gap-4 lg:flex">
                    <div className="flex items-center gap-3 border-r border-white/10 pr-4">
                        <a
                            href="https://github.com/bhoomikavathsalya21"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="text-gray-400 transition hover:text-violet-400"
                        >
                            <Github size={18} />
                        </a>

                        <a
                            href="https://www.linkedin.com/in/bhoomika-mahesh-b43b54329/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="text-gray-400 transition hover:text-violet-400"
                        >
                            <Linkedin size={18} />
                        </a>

                        <a
                            href="https://leetcode.com/u/Bhoomikamahesh/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LeetCode"
                            className="text-gray-400 transition hover:text-violet-400"
                        >
                            <Code2 size={18} />
                        </a>
                    </div>

                    <button
                        type="button"
                        onClick={() => handleNavigation("contact")}
                        className="group inline-flex items-center gap-2 rounded-xl border border-violet-400/30 bg-violet-500/10 px-4 py-2.5 text-sm font-semibold text-violet-300 transition-all duration-300 hover:border-violet-400 hover:bg-violet-600 hover:text-white"
                    >
                        Let's Talk
                        <ArrowUpRight
                            size={16}
                            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                    </button>
                </div>

                {/* Mobile menu button */}
                <button
                    type="button"
                    onClick={() => setIsOpen((previous) => !previous)}
                    aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={isOpen}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white transition hover:border-violet-400/40 lg:hidden"
                >
                    {isOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </nav>

            {/* Mobile navigation */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden border-t border-white/10 bg-[#0c0918]/95 backdrop-blur-xl lg:hidden"
                    >
                        <div className="mx-auto flex max-w-7xl flex-col px-6 py-5 sm:px-10">
                            {navLinks.map((link, index) => (
                                <motion.button
                                    key={link.id}
                                    type="button"
                                    initial={{ opacity: 0, x: -15 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    onClick={() => handleNavigation(link.id)}
                                    className={`border-b border-white/5 py-4 text-left text-sm font-medium transition-colors ${activeSection === link.id
                                        ? "text-violet-300"
                                        : "text-gray-300 hover:text-violet-300"
                                        }`}
                                >
                                    {link.name}
                                </motion.button>
                            ))}

                            <button
                                type="button"
                                onClick={() => handleNavigation("contact")}
                                className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white transition hover:bg-violet-500"
                            >
                                Let's Talk
                                <ArrowUpRight size={17} />
                            </button>

                            <div className="mt-6 flex justify-center gap-7 pb-2">
                                <a
                                    href="https://github.com/bhoomikavathsalya21"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="GitHub"
                                    className="text-gray-400 hover:text-violet-400"
                                >
                                    <Github size={20} />
                                </a>

                                <a
                                    href="https://www.linkedin.com/in/bhoomika-mahesh-b43b54329/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LinkedIn"
                                    className="text-gray-400 hover:text-violet-400"
                                >
                                    <Linkedin size={20} />
                                </a>

                                <a
                                    href="https://leetcode.com/u/Bhoomikamahesh/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LeetCode"
                                    className="text-gray-400 hover:text-violet-400"
                                >
                                    <Code2 size={20} />
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
};

export default Navbar;
