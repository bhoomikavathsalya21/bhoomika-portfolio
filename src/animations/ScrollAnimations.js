
import { motion, useReducedMotion } from "framer-motion";

export default function ScrollAnimation({
    children,
    className = "",
    direction = "up",
    distance = 50,
    duration = 0.8,
    delay = 0,
    once = true,
}) {
    const shouldReduceMotion = useReducedMotion();

    const directions = {
        up: { x: 0, y: distance },
        down: { x: 0, y: -distance },
        left: { x: distance, y: 0 },
        right: { x: -distance, y: 0 },
    };

    const initialPosition = directions[direction] || directions.up;

    return (
        <motion.div
            className={className}
            initial={
                shouldReduceMotion
                    ? false
                    : {
                        opacity: 0,
                        ...initialPosition,
                    }
            }
            whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
            }}
            viewport={{
                once,
                amount: 0.2,
            }}
            transition={{
                duration,
                delay,
                ease: [0.22, 1, 0.36, 1],
            }}
        >
            {children}
        </motion.div>
    );
}
