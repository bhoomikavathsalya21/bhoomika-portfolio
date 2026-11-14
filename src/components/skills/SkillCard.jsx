
import React from "react";
import { motion } from "framer-motion";
import { Code2 } from "lucide-react";

const SkillCard = ({
    skill,
    icon: Icon = Code2,
    level = "Learning",
    percentage,
    index = 0,
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
                duration: 0.5,
                delay: index * 0.08,
            }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors duration-300 hover:border-violet-500/40 hover:bg-violet-500/[0.06]"
        >
            {/* Background glow */}
            <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-violet-600/10 blur-3xl transition-all duration-500 group-hover:bg-violet-500/20" />

            <div className="relative z-10">
                {/* Icon and skill name */}
                <div className="mb-5 flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-400 transition-transform duration-300 group-hover:scale-110">
                        <Icon size={25} />
                    </div>

                    <div className="min-w-0 flex-1">
                        <h3 className="truncate text-base font-bold text-white">
                            {skill}
                        </h3>

                        <p className="mt-1 text-xs text-gray-500">
                            {level}
                        </p>
                    </div>
                </div>

                {/* Progress bar */}
                {typeof percentage === "number" && (
                    <div>
                        <div className="mb-2 flex items-center justify-between">
                            <span className="text-xs font-medium text-gray-400">
                                Proficiency
                            </span>

                            <span className="text-xs font-semibold text-violet-300">
                                {percentage}%
                            </span>
                        </div>

                        <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${Math.min(100, Math.max(0, percentage))}%` }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 1,
                                    delay: 0.2 + index * 0.08,
                                    ease: "easeOut",
                                }}
                                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400"
                            />
                        </div>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default SkillCard;
