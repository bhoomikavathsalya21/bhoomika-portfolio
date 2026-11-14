
import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function ScrollProgress() {
    const [scrollProgress, setScrollProgress] = useState(0);

    const smoothProgress = useSpring(scrollProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    useEffect(() => {
        const updateScrollProgress = () => {
            const scrollTop = window.scrollY;

            const scrollHeight =
                document.documentElement.scrollHeight -
                window.innerHeight;

            if (scrollHeight <= 0) {
                setScrollProgress(0);
                return;
            }

            const progress = (scrollTop / scrollHeight) * 100;

            setScrollProgress(Math.min(100, Math.max(0, progress)));
        };

        window.addEventListener("scroll", updateScrollProgress, {
            passive: true,
        });

        window.addEventListener("resize", updateScrollProgress);

        updateScrollProgress();

        return () => {
            window.removeEventListener("scroll", updateScrollProgress);
            window.removeEventListener("resize", updateScrollProgress);
        };
    }, []);

    return (
        <div
            className="pointer-events-none fixed left-0 top-0 z-[100000] h-1 w-full bg-white/[0.04]"
            role="progressbar"
            aria-label="Page scroll progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(scrollProgress)}
        >
            <motion.div
                className="h-full origin-left rounded-r-full bg-gradient-to-r from-violet-700 via-violet-400 to-purple-300 shadow-[0_0_12px_rgba(139,92,246,0.7)]"
                style={{
                    scaleX: smoothProgress,
                }}
            />
        </div>
    );
}
