
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Code2, Sparkles } from "lucide-react";

export default function LoadingScreen({ onComplete }) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = window.setInterval(() => {
            setProgress((previous) => {
                if (previous >= 100) {
                    window.clearInterval(interval);
                    return 100;
                }

                return Math.min(previous + 1, 100);
            });
        }, 25);

        return () => window.clearInterval(interval);
    }, []);

    useEffect(() => {
        if (progress !== 100) return;

        const timeout = window.setTimeout(() => {
            onComplete?.();
        }, 600);

        return () => window.clearTimeout(timeout);
    }, [progress, onComplete]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="fixed inset-0 z-[99999] flex min-h-screen items-center justify-center overflow-hidden bg-[#080711] px-6"
            role="status"
            aria-label={`Loading portfolio ${progress}%`}
        >
            {/* BACKGROUND EFFECTS */}
            <div className="absolute inset-0 overflow-hidden">

                <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />

                <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]" />

                <div
                    className="absolute inset-0 opacity-[0.06]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(167,139,250,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,0.5) 1px, transparent 1px)",
                        backgroundSize: "50px 50px",
                    }}
                />

            </div>

            {/* MAIN CONTENT */}
            <div className="relative z-10 w-full max-w-md text-center">

                {/* LOGO */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mx-auto mb-10 flex h-20 w-20 items-center justify-center rounded-3xl border border-violet-400/30 bg-violet-500/10 shadow-[0_0_50px_rgba(139,92,246,0.2)]"
                >
                    <Code2 size={38} className="text-violet-400" />
                </motion.div>

                {/* NAME */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.7 }}
                    className="text-sm font-medium uppercase tracking-[0.5em] text-violet-400"
                >
                    Welcome to
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35, duration: 0.8 }}
                    className="mt-5 text-5xl font-bold tracking-tight text-white sm:text-6xl"
                >
                    Bhoomika
                    <span className="text-violet-400">.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.8 }}
                    className="mt-4 text-sm tracking-wide text-gray-400 sm:text-base"
                >
                    Aspiring Software Engineer
                </motion.p>

                {/* DECORATIVE SPARKLE */}
                <motion.div
                    animate={{
                        rotate: 360,
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                        scale: { duration: 2, repeat: Infinity },
                    }}
                    className="mx-auto mt-9 w-fit"
                >
                    <Sparkles size={22} className="text-violet-400" />
                </motion.div>

                {/* LOADING PROGRESS */}
                <div className="mt-12">

                    <div className="mb-3 flex items-center justify-between">
                        <span className="text-xs uppercase tracking-[0.25em] text-gray-500">
                            Loading Experience
                        </span>

                        <span className="text-sm font-semibold tabular-nums text-violet-400">
                            {progress}%
                        </span>
                    </div>

                    <div className="h-1.5 overflow-hidden rounded-full bg-white/10">

                        <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-violet-700 via-violet-400 to-purple-300 shadow-[0_0_15px_rgba(167,139,250,0.7)]"
                            style={{ width: `${progress}%` }}
                        />

                    </div>

                    <motion.p
                        key={progress === 100 ? "complete" : "loading"}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-5 text-xs tracking-widest text-gray-500"
                    >
                        {progress === 100
                            ? "WELCOME TO MY WORLD ✨"
                            : "INITIALIZING CREATIVITY..."}
                    </motion.p>

                </div>

                {/* BOTTOM TEXT */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="mt-16 text-xs text-gray-600"
                >
                    Designed & Built with passion by Bhoomika
                </motion.p>

            </div>
        </motion.div>
    );
}
