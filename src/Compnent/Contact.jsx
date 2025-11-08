import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";
import {
    FaMapMarkerAlt,
    FaEnvelope,
    FaPhone,
    FaGlobe,
    FaFacebookF,
    FaLinkedinIn,
    FaYoutube,
    FaGithub,
} from "react-icons/fa";

const Contact = () => {
    const form = useRef();
    const [isSending, setIsSending] = useState(false);
    const [status, setStatus] = useState("");

    const sendEmail = (e) => {
        e.preventDefault();
        setIsSending(true);
        setStatus("");

        emailjs
            .sendForm(
                "service_8ju5q6m", // 🔹 Replace with your EmailJS Service ID
                "template_7pbwvtf", // 🔹 Replace with your EmailJS Template ID
                form.current,
                "6CjKj4fyJIdtTv8Vb" // 🔹 Replace with your EmailJS Public Key
            )
            .then(
                () => {
                    setStatus(" Message sent successfully!");
                    setIsSending(false);
                    form.current.reset();
                },
                (error) => {
                    console.error(error);
                    setStatus("❌ Failed to send message. Please try again.");
                    setIsSending(false);
                }
            );
    };

    return (
        <div className="bg-[#0f172a] pt-8 py-8">
            <div className="py-4 pt-4">
                <h2 className="text-4xl font-bold text-center mb-4 text-white ">Get In <span className="text-sky-400">Touch</span></h2>
                <p className="text-gray-400 text-center max-w-xl mx-auto mb-10">
                    I’m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                </p>
            </div>

            <div id="contact" className="min-h-screen bg-[#0f172a] text-white flex flex-col lg:flex-row items-center justify-center gap-10 p-6">

                {/* Left - Contact Info */}
                <div className="w-full lg:w-1/2 rounded-2xl p-8 sm:p-10">
                    <h2 className="text-2xl font-semibold mb-6">Contact Information</h2>

                    <div className="space-y-4">
                        <div className="flex items-center bg-[#0f172a] p-3 rounded-lg">
                            <FaMapMarkerAlt className="text-blue-500 text-xl mr-3" />
                            <span>Lodhran, Punjab, Pakistan</span>
                        </div>
                        <div className="flex items-center bg-[#0f172a] p-3 rounded-lg">
                            <FaEnvelope className="text-blue-500 text-xl mr-3" />
                            <span>attaullahshahg6@gmail.com</span>
                        </div>
                        <div className="flex items-center bg-[#0f172a] p-3 rounded-lg">
                            <FaPhone className="text-blue-500 text-xl mr-3" />
                            <span>+92 325-7312496</span>
                        </div>
                        <div className="flex items-center bg-[#0f172a] p-3 rounded-lg">
                            <FaGlobe className="text-blue-500 text-xl mr-3" />
                            <a
                                href="https://Webdevelopers.com"
                                target="_blank"
                                rel="noreferrer"
                                className="hover:underline break-all"
                            >
                                https://Webdevelopers.com
                            </a>
                        </div>
                    </div>

                    <div className="py-4 ml-1">Social Media Links:</div>
                    <div className="flex items-center md:justify-start gap-4 py-4">
                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group h-12 w-12 rounded-full flex justify-center items-center bg-[#1e2939] hover:-translate-y-1 transition-all duration-300"
                        >
                            <FaLinkedinIn className="text-white text-2xl group-hover:text-[#0A66C2]" />
                        </a>

                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group h-12 w-12 rounded-full flex justify-center items-center bg-[#1e2939] hover:-translate-y-1 transition-all duration-300"
                        >
                            <FaFacebookF className="text-white text-2xl group-hover:text-[#1877F2]" />
                        </a>

                        <a
                            href="https://youtube.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group h-12 w-12 rounded-full flex justify-center items-center bg-[#1e2939] hover:-translate-y-1 transition-all duration-300"
                        >
                            <FaYoutube className="text-white text-2xl group-hover:text-[#FF0000]" />
                        </a>

                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group h-12 w-12 rounded-full flex justify-center items-center bg-[#1e2939] hover:-translate-y-1 transition-all duration-300"
                        >
                            <FaGithub className="text-white text-2xl group-hover:text-gray-300" />
                        </a>
                    </div>

                    <h3 className="text-lg font-medium mt-8 mb-2">Available for work:</h3>
                    <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                        I’m currently available for freelance projects and full-time positions.
                        Feel free to contact me anytime.
                    </p>
                </div>

                {/* Right - Contact Form */}
                <div className="w-full lg:w-1/2 bg-[#1e293b] rounded-2xl shadow-lg p-8 sm:p-10">
                    <h2 className="text-2xl font-semibold mb-6">Send me a message</h2>

                    <form ref={form} onSubmit={sendEmail} className="space-y-5">
                        <div>
                            <label className="block text-sm mb-1" style={{ fontSize: "16px" }}>
                                Your Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                placeholder="John Doe"
                                required
                                className="w-full bg-[#0f172a] text-white p-3 rounded-lg outline-none focus:ring-2 focus:ring-sky-400"
                            />
                        </div>

                        <div>
                            <label className="block text-sm mb-1" style={{ fontSize: "16px" }}>
                                Your Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                placeholder="JohnDoe@gmail.com"
                                required
                                className="w-full bg-[#0f172a] text-white p-3 rounded-lg outline-none focus:ring-2 focus:ring-sky-400"
                            />
                        </div>

                        <div>
                            <label className="block text-sm mb-1" style={{ fontSize: "16px" }}>
                                Phone Number
                            </label>
                            <input
                                type="text"
                                name="phone"
                                placeholder="+92 300 1234567"
                                className="w-full bg-[#0f172a] text-white p-3 rounded-lg outline-none focus:ring-2 focus:ring-sky-400"
                            />
                        </div>

                        <div>
                            <label className="block text-sm mb-1" style={{ fontSize: "16px" }}>
                                Your Message
                            </label>
                            <textarea
                                name="message"
                                rows="4"
                                placeholder="Hello Samiullah, I would like to discuss..."
                                required
                                className="w-full bg-[#0f172a] text-white p-3 rounded-lg outline-none focus:ring-2 focus:ring-sky-400"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={isSending}
                            className={`w-full bg-[#00bcff] hover:cursor-pointer hover:scale-105 transition-all ease-in-out duration-500 py-4 rounded-lg font-semibold flex items-center justify-center gap-2 ${isSending ? "opacity-50 cursor-not-allowed" : ""
                                }`}
                        >
                            {isSending ? (
                                "Sending..."
                            ) : (
                                <>
                                    Send Message
                                    <svg
                                        stroke="currentColor"
                                        fill="currentColor"
                                        strokeWidth="0"
                                        viewBox="0 0 512 512"
                                        height="1.2em"
                                        width="1.2em"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="ml-2"
                                    >
                                        <path d="M476 3.2L12.5 270.6c-18.1 10.4-15.8 35.6 2.2 43.2L121 358.4l287.3-253.2c5.5-4.9 13.3 2.6 8.6 8.3L176 407v80.5c0 23.6 28.5 32.9 42.5 15.8L282 426l124.6 52.2c14.2 6 30.4-2.9 33-18.2l72-432C515 7.8 493.3-6.8 476 3.2z"></path>
                                    </svg>
                                </>
                            )}
                        </button>

                    </form>

                    {status && (
                        <p className={`mt-4 text-center text-sm ${status.includes("✅") ? "text-green-400" : "text-red-400"}`}>
                            {status}
                        </p>
                    )}

                </div>
            </div>
        </div>
    );
};

export default Contact;
