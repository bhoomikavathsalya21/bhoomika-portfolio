
import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";

const CONTACT_EMAIL = "bhoomikavathsalya21@gmail.com";

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const [submitted, setSubmitted] = useState(false);

    // Update form fields
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        const subject = encodeURIComponent(formData.subject);

        const body = encodeURIComponent(
            `Hello Bhoomika,

Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}`
        );

        const mailtoLink =
            `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

        window.location.href = mailtoLink;

        setSubmitted(true);
    };

    const inputStyle =
        "w-full rounded-xl border border-white/10 bg-[#100E1B] px-4 py-3.5 text-white outline-none transition duration-300 placeholder:text-gray-600 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20";

    const labelStyle =
        "mb-2 block text-sm font-medium text-gray-300";

    return (
        <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 shadow-2xl shadow-violet-950/20 sm:p-9"
        >
            {/* Form heading */}
            <div className="mb-8">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
                    Have a project in mind?
                </span>

                <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                    Send Me a Message
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-400">
                    I'd love to hear from you. Share your ideas,
                    opportunities, or questions.
                </p>
            </div>

            {/* Success message */}
            {submitted && (
                <div className="mb-6 flex items-start gap-3 rounded-xl border border-violet-500/20 bg-violet-500/10 p-4">
                    <CheckCircle
                        size={20}
                        className="mt-0.5 shrink-0 text-violet-400"
                    />

                    <p className="text-sm leading-6 text-gray-300">
                        Your email application should open with your
                        message prepared. Please send it from there.
                    </p>
                </div>
            )}

            {/* Contact form */}
            <form onSubmit={handleSubmit} className="space-y-6">

                {/* Name */}
                <div>
                    <label htmlFor="contact-name" className={labelStyle}>
                        Your Name
                    </label>

                    <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                        className={inputStyle}
                    />
                </div>

                {/* Email */}
                <div>
                    <label htmlFor="contact-email" className={labelStyle}>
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
                        className={inputStyle}
                    />
                </div>

                {/* Subject */}
                <div>
                    <label htmlFor="contact-subject" className={labelStyle}>
                        Subject
                    </label>

                    <input
                        id="contact-subject"
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Enter message subject"
                        required
                        className={inputStyle}
                    />
                </div>

                {/* Message */}
                <div>
                    <label htmlFor="contact-message" className={labelStyle}>
                        Your Message
                    </label>

                    <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Write your message here..."
                        required
                        minLength={10}
                        className={`${inputStyle} resize-none`}
                    />
                </div>

                {/* Submit */}
                <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-4 font-semibold text-white shadow-lg shadow-violet-900/30 transition hover:shadow-violet-700/30"
                >
                    Send Message

                    <Send
                        size={18}
                        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                </motion.button>

            </form>

            <p className="mt-5 text-center text-xs leading-5 text-gray-500">
                Your information is used to prepare your email message.
            </p>
        </motion.div>
    );
}
