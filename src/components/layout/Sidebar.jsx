
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
    Home,
    User,
    GraduationCap,
    BriefcaseBusiness,
    FolderGit2,
    Award,
    Mail,
    Github,
    Linkedin,
    Code2,
    ArrowUp,
} from "lucide-react";

const Sidebar = () => {
    const [activeSection, setActiveSection] = useState("home");

    const navigation = [
        { name: "Home", id: "home", icon: Home },
        { name: "About", id: "about", icon: User },
        { name: "Education", id: "education", icon: GraduationCap },
        { name: "Experience", id: "experience", icon: BriefcaseBusiness },
        { name: "Projects", id: "projects", icon: FolderGit2 },
        { name: "Achievements", id: "achievements", icon: Award },
        { name: "Contact", id: "contact", icon: Mail },
    ];

    const socials = [
        {
            name: "GitHub",
            url: "https://github.com/bhoomikavathsalya21",
            icon: Github,
        },
        {
            name: "LinkedIn",
            url: "https://www.linkedin.com/in/bhoomika-mahesh-b43b54329/",
            icon: Linkedin,
        },
        {
            name: "LeetCode",
            url: "https://leetcode.com/u/Bhoomikamahesh/",
            icon: Code2,
        },
    ];

    useEffect(() => {
        const handleScroll = () => {
            let current = "home";

            navigation.forEach((item) => {
                const section = document.getElementById(item.id);

                if (section && window.scrollY >= section.offsetTop - 200) {
                    current = item.id;
                }
            });

            setActiveSection(current);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const section = document.getElementById(id);

        if (section) {
            section.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    };

    return (
        <>
            {/* Desktop Sidebar */}
            <motion.aside
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-5 rounded-2xl border border-white/10 bg-[#100d1e]/80 px-3 py-5 shadow-2xl shadow-black/20 backdrop-blur-xl xl:flex"
            >
                {/* Navigation icons */}
                <div className="flex flex-col items-center gap-3">
                    {navigation.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeSection === item.id;

                        return (
                            <div key={item.id} className="group relative">
                                <button
                                    type="button"
                                    onClick={() => scrollToSection(item.id)}
                                    aria-label={item.name}
                                    aria-current={isActive ? "location" : undefined}
                                    className={`relative flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300 ${isActive
                                        ? "bg-violet-600 text-white shadow-lg shadow-violet-600/30"
                                        : "text-gray-400 hover:bg-violet-500/10 hover:text-violet-300"
                                        }`}
                                >
                                    <Icon size={19} />

                                    {isActive && (
                                        <motion.span
                                            layoutId="sidebar-active"
                                            className="absolute -left-[13px] h-6 w-1 rounded-r-full bg-violet-400"
                                        />
                                    )}
                                </button>

                                {/* Tooltip */}
                                <span className="pointer-events-none absolute left-14 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border border-white/10 bg-[#171329] px-3 py-2 text-xs font-medium text-white opacity-0 shadow-xl transition-opacity duration-200 group-hover:opacity-100">
                                    {item.name}
                                </span>
                            </div>
                        );
                    })}
                </div>

                {/* Divider */}
                <div className="h-px w-8 bg-white/10" />

                {/* Social links */}
                <div className="flex flex-col items-center gap-4">
                    {socials.map((social) => {
                        const Icon = social.icon;

                        return (
                            <a
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={social.name}
                                className="text-gray-500 transition-all duration-300 hover:scale-110 hover:text-violet-400"
                            >
                                <Icon size={18} />
                            </a>
                        );
                    })}
                </div>

                {/* Back to top */}
                <div className="h-px w-8 bg-white/10" />

                <button
                    type="button"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    aria-label="Back to top"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition hover:bg-violet-500/10 hover:text-violet-300"
                >
                    <ArrowUp size={18} />
                </button>
            </motion.aside>
        </>
    );
};

export default Sidebar;
