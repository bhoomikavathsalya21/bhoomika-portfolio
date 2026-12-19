
import { motion, useReducedMotion } from "framer-motion";

const particles = [
    { id: 1, left: "8%", top: "18%", size: 5, delay: 0 },
    { id: 2, left: "18%", top: "70%", size: 4, delay: 1 },
    { id: 3, left: "30%", top: "35%", size: 6, delay: 2 },
    { id: 4, left: "45%", top: "85%", size: 4, delay: 0.5 },
    { id: 5, left: "58%", top: "20%", size: 5, delay: 1.5 },
    { id: 6, left: "72%", top: "60%", size: 4, delay: 2.5 },
    { id: 7, left: "85%", top: "30%", size: 6, delay: 1 },
    { id: 8, left: "93%", top: "78%", size: 4, delay: 2 },
    { id: 9, left: "12%", top: "48%", size: 3, delay: 3 },
    { id: 10, left: "65%", top: "90%", size: 5, delay: 1.8 },
];

const floatingShapes = [
    {
        id: 1,
        left: "12%",
        top: "25%",
        size: 55,
        rotate: 180,
        duration: 12,
    },
    {
        id: 2,
        left: "82%",
        top: "18%",
        size: 75,
        rotate: 270,
        duration: 16,
    },
    {
        id: 3,
        left: "75%",
        top: "72%",
        size: 45,
        rotate: 360,
        duration: 14,
    },
];

export default function FloatingElements() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
            {/* Large background gradient orbs */}
            <div className="absolute -left-40 top-[15%] h-80 w-80 rounded-full bg-violet-600/[0.06] blur-[100px]" />

            <div className="absolute -right-40 top-[45%] h-96 w-96 rounded-full bg-purple-600/[0.06] blur-[120px]" />

            <div className="absolute bottom-[-10%] left-[35%] h-72 w-72 rounded-full bg-fuchsia-500/[0.04] blur-[110px]" />

            {/* Animated floating particles */}
            {particles.map((particle) => (
                <motion.div
                    key={particle.id}
                    className="absolute rounded-full bg-violet-400/50 shadow-[0_0_12px_rgba(167,139,250,0.5)]"
                    style={{
                        left: particle.left,
                        top: particle.top,
                        width: particle.size,
                        height: particle.size,
                    }}
                    animate={
                        shouldReduceMotion
                            ? { opacity: 0.35 }
                            : {
                                y: [0, -18, 0, 18, 0],
                                x: [0, 8, 0, -8, 0],
                                opacity: [0.2, 0.8, 0.3],
                                scale: [0.8, 1.2, 0.8],
                            }
                    }
                    transition={{
                        duration: 5 + particle.delay,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: particle.delay,
                    }}
                />
            ))}

            {/* Floating geometric outlines */}
            {floatingShapes.map((shape) => (
                <motion.div
                    key={shape.id}
                    className="absolute rounded-2xl border border-violet-400/[0.12]"
                    style={{
                        left: shape.left,
                        top: shape.top,
                        width: shape.size,
                        height: shape.size,
                    }}
                    animate={
                        shouldReduceMotion
                            ? { opacity: 0.2 }
                            : {
                                y: [0, -25, 0, 25, 0],
                                rotate: [
                                    0,
                                    shape.rotate / 2,
                                    shape.rotate,
                                ],
                                scale: [1, 1.08, 1],
                            }
                    }
                    transition={{
                        duration: shape.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            ))}

            {/* Small glowing ring */}
            <motion.div
                className="absolute left-[50%] top-[45%] h-24 w-24 rounded-full border border-purple-400/[0.10]"
                animate={
                    shouldReduceMotion
                        ? { opacity: 0.2 }
                        : {
                            scale: [0.8, 1.3, 0.8],
                            opacity: [0.1, 0.35, 0.1],
                        }
                }
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
        </div>
    );
}
