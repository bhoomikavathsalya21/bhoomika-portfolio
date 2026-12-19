
import { motion } from "framer-motion";

export default function SectionHeading({
    eyebrow = "Explore More",
    title,
    highlight,
    description,
    align = "left",
    className = "",
}) {
    const isCentered = align === "center";

    return (
        <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
                duration: 0.7,
                ease: "easeOut",
            }}
            className={`
        ${isCentered ? "mx-auto text-center" : "text-left"}
        max-w-3xl
        ${className}
      `}
        >
            {/* EYEBROW */}
            {eyebrow && (
                <p
                    className={`
            mb-4 text-sm font-semibold uppercase
            tracking-[0.3em] text-violet-400
          `}
                >
                    {eyebrow}
                </p>
            )}

            {/* MAIN HEADING */}
            <h2 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                {title}{" "}
                {highlight && (
                    <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                        {highlight}
                    </span>
                )}
            </h2>

            {/* DESCRIPTION */}
            {description && (
                <p
                    className={`
            mt-5 max-w-2xl text-base leading-8 text-gray-400
            ${isCentered ? "mx-auto" : ""}
          `}
                >
                    {description}
                </p>
            )}
        </motion.div>
    );
}
