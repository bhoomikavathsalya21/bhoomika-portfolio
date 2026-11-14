
import { useState } from "react";
import { motion } from "framer-motion";
import {
    Mail,
    MapPin,
    Phone,
    Github,
    Linkedin,
    Code2,
    Send,
    ArrowUpRight,
} from "lucide-react";

import SectionHeading from "../SectionHeading";

// Contact details
const CONTACT_EMAIL = "bhoomikavathsalya21@gmail.com";
const CONTACT_PHONE = "9019718740";

// Social media links
const socialLinks = [
    {
        name: "GitHub",
        username: "bhoomikavathsalya21",
        href: "https://github.com/bhoomikavathsalya21",
        icon: Github,
    },
    {
        name: "LinkedIn",
        username: "Connect professionally",
        href: "https://www.linkedin.com/in/bhoomika-mahesh-b43b54329/",
        icon: Linkedin,
    },
    {
        name: "LeetCode",
        username: "Bhoomikamahesh",
        href: "https://leetcode.com/u/Bhoomikamahesh/",
        icon: Code2,
    },
];

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    // Handle form input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // Open visitor's email application
    const handleSubmit = (e) => {
        e.preventDefault();

        const emailSubject = encodeURIComponent(formData.subject);

        const emailBody = encodeURIComponent(
            `Hello Bhoomika,

Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}`
        );

        window.location.href =
            `mailto:${CONTACT_EMAIL}?subject=${emailSubject}&body=${emailBody}`;
    };

    return (
        <section
            id="contact"
            className="relative overflow-hidden bg-[#080710] px-5 py-24 sm:px-8 lg:px-16"
        >
            {/* Background Glow Effects */}
            <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-violet-600/10 blur-[120px]" />

            <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />

            <div className="relative mx-auto max-w-7xl">

                {/* Section Heading */}
                <div className="mb-16">
                    <SectionHeading
                        eyebrow="Let's Connect"
                        title="Get In"
                        highlight="Touch."
                        description="Have an idea, opportunity, or project in mind? I'd love to hear from you. Let's connect and create something meaningful together."
                        align="center"
                    />
                </div>

                <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">

                    {/* LEFT SIDE - CONTACT INFORMATION */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="flex flex-col justify-center"
                    >
                        <span className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
                            Contact Information
                        </span>

                        <h3 className="mb-5 text-3xl font-bold text-white sm:text-4xl">
                            Let's start a
                            <span className="block bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                                Conversation.
                            </span>
                        </h3>

                        <p className="mb-10 max-w-lg leading-8 text-gray-400">
                            I'm an aspiring software engineer passionate about
                            technology, AI, and building meaningful solutions.
                            I'm open to learning opportunities, internships,
                            collaborations, and interesting projects.
                        </p>

                        {/* EMAIL CARD */}
                        <a
                            href={`mailto:${CONTACT_EMAIL}`}
                            className="group mb-5 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:border-violet-500/50 hover:bg-violet-500/[0.06]"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                                <Mail size={22} />
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="text-sm text-gray-400">Email Me</p>
                                <p className="break-all font-medium text-white">
                                    {CONTACT_EMAIL}
                                </p>
                            </div>

                            <ArrowUpRight className="text-gray-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-400" />
                        </a>

                        {/* PHONE CARD */}
                        <a
                            href={`tel:${CONTACT_PHONE}`}
                            className="group mb-5 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:border-violet-500/50 hover:bg-violet-500/[0.06]"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                                <Phone size={22} />
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="text-sm text-gray-400">Call Me</p>
                                <p className="font-medium text-white">
                                    {CONTACT_PHONE}
                                </p>
                            </div>

                            <ArrowUpRight className="text-gray-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-400" />
                        </a>

                        {/* LOCATION CARD */}
                        <div className="mb-10 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                                <MapPin size={22} />
                            </div>

                            <div>
                                <p className="text-sm text-gray-400">Location</p>
                                <p className="font-medium text-white">
                                    Hassan, Karnataka, India
                                </p>
                            </div>
                        </div>

                        {/* SOCIAL LINKS */}
                        <h4 className="mb-5 text-sm font-semibold uppercase tracking-widest text-gray-400">
                            Find Me On
                        </h4>

                        <div className="flex flex-wrap gap-4">
                            {socialLinks.map((social) => {
                                const Icon = social.icon;

                                return (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Visit my ${social.name} profile`}
                                        title={social.name}
                                        className="group flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition duration-300 hover:-translate-y-1 hover:border-violet-500 hover:bg-violet-500/10 hover:text-violet-400"
                                    >
                                        <Icon size={21} />
                                    </a>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* RIGHT SIDE - CONTACT FORM */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.15 }}
                        className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 shadow-2xl shadow-violet-950/20 sm:p-9"
                    >
                        <div className="mb-8">
                            <h3 className="text-2xl font-bold text-white">
                                Send Me a Message
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-gray-400">
                                Fill in the details below and let's connect.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">

                            {/* NAME */}
                            <div>
                                <label
                                    htmlFor="contact-name"
                                    className="mb-2 block text-sm font-medium text-gray-300"
                                >
                                    Your Name
                                </label>

                                <input
                                    id="contact-name"
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    required
                                    className="w-full rounded-xl border border-white/10 bg-[#100E1B] px-4 py-3.5 text-white outline-none transition placeholder:text-gray-600 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                                />
                            </div>

                            {/* EMAIL */}
                            <div>
                                <label
                                    htmlFor="contact-email"
                                    className="mb-2 block text-sm font-medium text-gray-300"
                                >
                                    Your Email
                                </label>

                                <input
                                    id="contact-email"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="example@email.com"
                                    required
                                    className="w-full rounded-xl border border-white/10 bg-[#100E1B] px-4 py-3.5 text-white outline-none transition placeholder:text-gray-600 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                                />
                            </div>

                            {/* SUBJECT */}
                            <div>
                                <label
                                    htmlFor="contact-subject"
                                    className="mb-2 block text-sm font-medium text-gray-300"
                                >
                                    Subject
                                </label>

                                <input
                                    id="contact-subject"
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="What would you like to discuss?"
                                    required
                                    className="w-full rounded-xl border border-white/10 bg-[#100E1B] px-4 py-3.5 text-white outline-none transition placeholder:text-gray-600 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                                />
                            </div>

                            {/* MESSAGE */}
                            <div>
                                <label
                                    htmlFor="contact-message"
                                    className="mb-2 block text-sm font-medium text-gray-300"
                                >
                                    Your Message
                                </label>

                                <textarea
                                    id="contact-message"
                                    name="message"
                                    rows="5"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Write your message here..."
                                    required
                                    className="w-full resize-none rounded-xl border border-white/10 bg-[#100E1B] px-4 py-3.5 text-white outline-none transition placeholder:text-gray-600 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                                />
                            </div>

                            {/* SUBMIT BUTTON */}
                            <button
                                type="submit"
                                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-4 font-semibold text-white shadow-lg shadow-violet-900/30 transition duration-300 hover:-translate-y-1 hover:shadow-violet-700/30"
                            >
                                Send Message

                                <Send
                                    size={18}
                                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </button>
                        </form>

                        <p className="mt-5 text-center text-xs leading-5 text-gray-500">
                            Your message will open in your default email application.
                        </p>
                    </motion.div>
                </div>

                {/* BOTTOM QUOTE */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-24 border-t border-white/10 pt-10 text-center"
                >
                    <p className="text-lg font-medium text-gray-300">
                        "Great things happen when curiosity meets collaboration."
                    </p>

                    <p className="mt-3 text-sm text-violet-400">
                        Let's build something meaningful together.
                    </p>
                </motion.div>

            </div>
        </section>
    );
}
