
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Button({
    children,
    variant = "primary",
    size = "md",
    href,
    onClick,
    icon: Icon,
    showArrow = false,
    className = "",
    type = "button",
    disabled = false,
    target,
}) {
    const baseStyles =
        "group inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 focus:ring-offset-[#0a0a0f] disabled:pointer-events-none disabled:opacity-50";

    const variants = {
        primary:
            "border border-violet-500 bg-violet-600 text-white shadow-lg shadow-violet-500/20 hover:-translate-y-1 hover:bg-violet-500 hover:shadow-violet-500/40",

        secondary:
            "border border-violet-400/40 bg-violet-400/10 text-violet-300 hover:-translate-y-1 hover:border-violet-400 hover:bg-violet-400/20",

        outline:
            "border border-white/20 bg-transparent text-white hover:-translate-y-1 hover:border-violet-400 hover:text-violet-400",

        ghost:
            "bg-transparent text-gray-300 hover:bg-violet-400/10 hover:text-violet-400",
    };

    const sizes = {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-sm",
        lg: "px-8 py-4 text-base",
    };

    const buttonClass = `
    ${baseStyles}
    ${variants[variant] || variants.primary}
    ${sizes[size] || sizes.md}
    ${className}
  `;

    const content = (
        <>
            {Icon && <Icon size={18} />}

            <span>{children}</span>

            {showArrow && (
                <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
            )}
        </>
    );

    if (href) {
        return (
            <motion.a
                href={href}
                target={target}
                rel={target === "_blank" ? "noopener noreferrer" : undefined}
                className={buttonClass}
                whileTap={{ scale: 0.96 }}
            >
                {content}
            </motion.a>
        );
    }

    return (
        <motion.button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={buttonClass}
            whileTap={disabled ? undefined : { scale: 0.96 }}
        >
            {content}
        </motion.button>
    );
}
