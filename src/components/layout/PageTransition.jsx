
import React from "react";
import { motion } from "framer-motion";

const panels = [1, 2, 3, 4, 5];

const PageTransition = ({ children, transitionKey }) => {
    return (
        <div className="relative min-h-screen overflow-hidden">
            {/* Transition overlay */}
            <motion.div
                key={`transition-${transitionKey}`}
                className="pointer-events-none fixed inset-0 z-[9998] flex"
                initial="initial"
                animate="animate"
                exit="exit"
            >
                {panels.map((panel) => (
                    <motion.div
                        key={panel}
                        variants={{
                            initial: {
                                scaleY: 1,
                                transformOrigin: "top",
                            },
                            animate: {
                                scaleY: 0,
                                transition: {
                                    duration: 0.7,
                                    delay: panel * 0.08,
                                    ease: [0.76, 0, 0.24, 1],
                                },
                            },
                            exit: {
                                scaleY: 1,
                                transformOrigin: "bottom",
                                transition: {
                                    duration: 0.6,
                                    delay: panel * 0.06,
                                    ease: [0.76, 0, 0.24, 1],
                                },
                            },
                        }}
                        className="h-full flex-1 bg-gradient-to-b from-violet-700 to-[#080611]"
                    />
                ))}
            </motion.div>

            {/* Page content */}
            <motion.div
                key={`content-${transitionKey}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
            >
                {children}
            </motion.div>
        </div>
    );
};

export default PageTransition;
