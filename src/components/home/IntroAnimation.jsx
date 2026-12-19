
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const IntroAnimation = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const duration = 2600;
        const intervalTime = 25;
        const increment = (intervalTime / duration) * 100;

        const interval = setInterval(() => {
            setProgress((previous) => {
                const next = Math.min(previous + increment, 100);

                if (next >= 100) {
                    clearInterval(interval);

                    setTimeout(() => {
                        onComplete?.();
                    }, 500);
                }

                return next;
            });
        }, intervalTime);

        return () => clearInterval(interval);
    }, [onComplete]);

    const name = "BHOOMIKA";

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#080611]"
            >
                {/* Background glow */}
                <div className="absolute inset-0">
                    <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/15 blur-[120px]" />

                    <motion.div
                        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-500/20"
                    />
                </div>

                {/* Intro content */}
                <div className="relative z-10 w-full max-w-xl px-6 text-center">

                    {/* Icon */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5, rotate: -30 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/10 text-violet-300 shadow-lg shadow-violet-500/10"
                    >
                        <Sparkles size={30} />
                    </motion.div>

                    {/* Welcome text */}
                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.7 }}
                        className="mb-5 text-xs font-semibold uppercase tracking-[0.5em] text-gray-400 sm:text-sm"
                    >
                        Welcome to my portfolio
                    </motion.p>

                    {/* Animated name */}
                    <div className="flex justify-center overflow-hidden">
                        {name.split("").map((letter, index) => (
                            <motion.span
                                key={`${letter}-${index}`}
                                initial={{ opacity: 0, y: 60, rotateX: -90 }}
                                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                                transition={{
                                    duration: 0.6,
                                    delay: 0.5 + index * 0.09,
                                    ease: "easeOut",
                                }}
                                className="text-4xl font-extrabold tracking-[0.12em] text-white sm:text-6xl sm:tracking-[0.2em]"
                            >
                                {letter}
                            </motion.span>
                        ))}
                    </div>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5, duration: 0.8 }}
                        className="mt-5 text-sm tracking-wide text-violet-300 sm:text-base"
                    >
                        Aspiring Software Engineer
                    </motion.p>

                    {/* Progress bar */}
                    <div className="mx-auto mt-14 max-w-xs">
                        <div className="mb-3 flex items-center justify-between text-xs text-gray-500">
                            <span className="uppercase tracking-[0.2em]">
                                Preparing experience
                            </span>
                            <span>{Math.round(progress)}%</span>
                        </div>

                        <div className="h-[3px] overflow-hidden rounded-full bg-white/10">
                            <motion.div
                                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>

                    {/* Footer */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.8 }}
                        className="mt-8 text-xs tracking-widest text-gray-600"
                    >
                        THINK · CREATE · INNOVATE
                    </motion.p>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default IntroAnimation;
