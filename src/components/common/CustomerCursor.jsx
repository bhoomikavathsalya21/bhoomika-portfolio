
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
    const [isVisible, setIsVisible] = useState(false);
    const [isHovering, setIsHovering] = useState(false);

    const mouseX = useMotionValue(-100);
    const mouseY = useMotionValue(-100);

    const springConfig = {
        damping: 25,
        stiffness: 300,
        mass: 0.5,
    };

    const cursorX = useSpring(mouseX, springConfig);
    const cursorY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const handleMouseMove = (event) => {
            mouseX.set(event.clientX);
            mouseY.set(event.clientY);
            setIsVisible(true);
        };

        const handleMouseOver = (event) => {
            const target = event.target;

            setIsHovering(
                Boolean(
                    target.closest(
                        "a, button, input, textarea, select, [role='button']"
                    )
                )
            );
        };

        const handleMouseLeave = () => {
            setIsVisible(false);
        };

        const handleMouseEnter = () => {
            setIsVisible(true);
        };

        window.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseover", handleMouseOver);
        document.addEventListener("mouseleave", handleMouseLeave);
        document.addEventListener("mouseenter", handleMouseEnter);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mouseover", handleMouseOver);
            document.removeEventListener("mouseleave", handleMouseLeave);
            document.removeEventListener("mouseenter", handleMouseEnter);
        };
    }, [mouseX, mouseY]);

    // Disable custom cursor on touch devices.
    if (
        typeof window !== "undefined" &&
        window.matchMedia("(pointer: coarse)").matches
    ) {
        return null;
    }

    return (
        <>
            {/* OUTER GLOW CURSOR */}
            <motion.div
                className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block"
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
                animate={{
                    opacity: isVisible ? 1 : 0,
                    scale: isHovering ? 1.8 : 1,
                }}
                transition={{ duration: 0.2 }}
            >
                <div className="h-10 w-10 rounded-full border border-violet-400/70 bg-violet-400/10 shadow-[0_0_25px_rgba(139,92,246,0.35)]" />
            </motion.div>

            {/* INNER CURSOR DOT */}
            <motion.div
                className="pointer-events-none fixed left-0 top-0 z-[10000] hidden md:block"
                style={{
                    x: mouseX,
                    y: mouseY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
                animate={{
                    opacity: isVisible ? 1 : 0,
                    scale: isHovering ? 0.5 : 1,
                }}
                transition={{ duration: 0.15 }}
            >
                <div className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.9)]" />
            </motion.div>
        </>
    );
}
