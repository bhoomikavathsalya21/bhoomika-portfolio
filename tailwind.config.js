
/** @type {import('tailwindcss').Config} */

export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],

    theme: {
        extend: {
            colors: {
                dark: {
                    DEFAULT: "#080611",
                    secondary: "#100b1d",
                    card: "#151025",
                },

                primary: {
                    DEFAULT: "#8b5cf6",
                    light: "#a78bfa",
                    dark: "#7c3aed",
                },

                secondary: {
                    DEFAULT: "#d946ef",
                    light: "#e879f9",
                },

                accent: {
                    DEFAULT: "#c084fc",
                    pink: "#f0abfc",
                },
            },

            fontFamily: {
                sans: ["Inter", "sans-serif"],
                heading: ["Poppins", "sans-serif"],
            },

            backgroundImage: {
                "gradient-primary":
                    "linear-gradient(135deg, #8b5cf6, #d946ef)",

                "gradient-dark":
                    "linear-gradient(135deg, #080611, #151025)",

                "gradient-glow":
                    "radial-gradient(circle, rgba(139,92,246,0.2), transparent 70%)",
            },

            boxShadow: {
                glow: "0 0 25px rgba(139, 92, 246, 0.35)",
                "glow-pink": "0 0 25px rgba(217, 70, 239, 0.3)",
                card: "0 10px 35px rgba(0, 0, 0, 0.3)",
            },

            animation: {
                float: "float 3s ease-in-out infinite",
                "float-slow": "float 6s ease-in-out infinite",
                "fade-in": "fadeIn 0.8s ease-out forwards",
                "slide-up": "slideUp 0.8s ease-out forwards",
                glow: "glow 2s ease-in-out infinite",
            },

            keyframes: {
                float: {
                    "0%, 100%": {
                        transform: "translateY(0)",
                    },
                    "50%": {
                        transform: "translateY(-15px)",
                    },
                },

                fadeIn: {
                    "0%": {
                        opacity: "0",
                    },
                    "100%": {
                        opacity: "1",
                    },
                },

                slideUp: {
                    "0%": {
                        opacity: "0",
                        transform: "translateY(30px)",
                    },
                    "100%": {
                        opacity: "1",
                        transform: "translateY(0)",
                    },
                },

                glow: {
                    "0%, 100%": {
                        boxShadow: "0 0 10px rgba(139, 92, 246, 0.2)",
                    },
                    "50%": {
                        boxShadow: "0 0 25px rgba(217, 70, 239, 0.5)",
                    },
                },
            },

            transitionDuration: {
                400: "400ms",
                600: "600ms",
            },
        },
    },

    plugins: [],
};
