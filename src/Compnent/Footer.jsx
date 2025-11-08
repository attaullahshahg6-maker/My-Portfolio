import React from "react";
import {
    FaGithub,
    FaYoutube,
    FaLinkedinIn,
    FaFacebookF,
    FaUserAlt,
} from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-[#0f172a] text-gray-300 border-t bo pt-10 py-4 px-6 md:px-16">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

                {/* About Me */}
                <div>
                    <div className="flex items-center sm:justify-center sm:items-center  sm:flex gap-2 mb-4">
                        <FaUserAlt className="text-[#00bcff] text-xl" />
                        <h3 className="text-lg font-semibold text-white">About Me</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-gray-400 text-[16px]">
                        Passionate developer building modern web apps. Focused on clean code,
                        responsive design, and seamless user experience.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
                    <ul className="space-y-2 text-gray-400 text-[17px] ">
                        {["Home", "About", "Skills", "Resume", "Services", "Projects"].map(
                            (item, i) => (
                                <li
                                    key={i}
                                    className="flex items-center hover:text-[#00bcff] gap-2 hover:translate-x-1 transition-transform cursor-pointer"
                                >
                                    <span className="flex justify-center items-center text-[#00bcff] h-8 w-4 " style={{ fontSize: "35px" }}>›</span> {item}
                                </li>
                            )
                        )}
                    </ul>
                </div>

                {/* Customer Service */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">
                        Customer Service
                    </h3>
                    <ul className="space-y-2 text-gray-400 text-[17px]">
                        {[
                            "Customer Service",
                            "FAQs",
                            "Privacy Policy",
                            "Terms & Conditions",
                        ].map((item, i) => (
                            <li
                                key={i}
                                className="flex hover:text-[#00bcff] items-center gap-2 hover:translate-x-1 transition-transform cursor-pointer"
                            >
                                <span className=" flex justify-center items-center text-[#00bcff] h-8 w-4 " style={{ fontSize: "35px" }}>›</span> {item}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Connect With Me */}
                <div className="flex flex-col items-center text-white py-6">
                    {/* CONTACT TEXT */}
                    <div
                        className="text-center mb-4"
                        style={{ fontSize: "19px", fontWeight: "700" }}
                    >
                        CONTACT US
                    </div>

                    {/* SOCIAL ICONS */}
                    <div className="flex justify-center flex-wrap gap-4">
                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group h-12 w-12 hover:bg-sky-400 rounded-full flex justify-center items-center bg-[#1e2939] hover:-translate-y-1 transition-all duration-300"
                        >
                            <FaLinkedinIn className="text-white text-2xl " />
                        </a>

                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group h-12 w-12 hover:bg-sky-400 rounded-full flex justify-center items-center bg-[#1e2939] hover:-translate-y-1 transition-all duration-300"
                        >
                            <FaFacebookF className="text-white text-2xl " />
                        </a>

                        <a
                            href="https://youtube.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group h-12 w-12 hover:bg-sky-400 rounded-full flex justify-center items-center bg-[#1e2939] hover:-translate-y-1 transition-all duration-300"
                        >
                            <FaYoutube className="text-white text-2xl " />
                            {/* group-hover:text-[#FF0000] */}
                        </a>

                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group h-12 w-12 hover:bg-sky-400 rounded-full flex justify-center items-center bg-[#1e2939] hover:-translate-y-1 transition-all duration-300"
                        >
                            <FaGithub className="text-white text-2xl " />
                            {/* group-hover:text-gray-300 */}
                        </a>
                    </div>
                </div>


            </div>

            {/* Divider */}
            <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
                Made with <span className="text-red-500">❤</span> by{" "}
                <span className="text-white font-semibold">Samiullah</span> © 2025
            </div>

            {/* WhatsApp Floating Button */}
            <a
                href="https://wa.me/923257312496?text=Hello%20I%20want%20to%20know%20more%20about%20your%20services"
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
            >
               <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 448 512" height="28" width="28" xmlns="http://www.w3.org/2000/svg"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"></path></svg>
            </a>

        </footer>
    );
};

export default Footer;
