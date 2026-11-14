
import {
    AnimatePresence,
    motion,
    useReducedMotion,
} from "framer-motion";

export default function Transition({
    children,
    show = true,
    className = "",
    mode = "wait",
}) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <AnimatePresence mode={mode}>
            {show && (
                <motion.div
                    className={className}
                    key="transition-content"
                    initial={
                        shouldReduceMotion
                            ? false
                            : {
                                opacity: 0,
                                y: 20,
                            }
                    }
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    exit={{
                        opacity: shouldReduceMotion ? 1 : 0,
                        y: shouldReduceMotion ? 0 : -15,
                    }}
                    transition={{
                        duration: 0.45,
                        ease: "easeInOut",
                    }}
                >
                    {children}
                </motion.div>
            )}
        </AnimatePresence>
    );
}
