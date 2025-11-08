import React from "react";
import { motion } from "framer-motion";
import { FaGraduationCap, FaBriefcase } from "react-icons/fa";

const EducationExperience = () => {
    const fadeUp = {
        hidden: { opacity: 0, y: 40 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    };

    return (
        <section id="resume">
            <div className="bg-gradient-to-b from-[#192333] to-[#0f172a] text-white pt-20  font-[Poppins]">
                <div className="flex flex-col justify-center items-center text-center px-4 sm:px-6 md:px-8 lg:px-16 gap-4 md:gap-6">
                    {/* Heading */}
                    <div
                        className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-white"
                        style={{
                            fontFamily:
                                'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',
                        }}
                    >
                        My <span className="text-sky-400">Education</span> & Experience
                    </div>

                    {/* Subtext */}
                    <div
                        className="text-base sm:text-lg md:text-[18px] font-normal leading-[28px] max-w-2xl"
                        style={{
                            fontFamily:
                                'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',
                            color: "oklch(0.707 0.022 261.325)",
                        }}
                    >
                        A journey of continuous learning and professional growth, highlighting my
                        key achievements and skills.
                    </div>
                </div>

                <div className=" text-white pt-10 py-16 px-6 font-[Poppins]">
                    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">

                        {/* ------------------ Education Section ------------------ */}
                        <div>
                            <div className="flex items-center gap-3 mb-8">
                                <div className="bg-[#10203b] p-4 rounded-full">
                                    <FaGraduationCap className="text-sky-400 text-2xl" />
                                </div>
                                <h2 className="text-2xl font-semibold">Education</h2>
                            </div>

                            <div className="relative border-l-2 border-sky-500/50 pl-10 space-y-10">
                                {/* Matriculation */}
                                <motion.div
                                    variants={fadeUp}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true }}
                                    className="relative p-[1px] rounded-2xl "
                                >
                                    <div className="bg-[#0f172a] rounded-2xl p-6 border border-[#1e293b] shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:shadow-sky-500/30">
                                        <div className="absolute -left-[29px] top-6 bg-sky-500 p-3 rounded-full animate-pulse shadow-[0_0_15px_#0ea5e9]">
                                            <FaGraduationCap className="text-white" />
                                        </div>
                                        <h3 className="text-lg font-semibold mb-1">Matriculation</h3>
                                        <p className="text-sky-400 font-medium">2019 - 2021</p>
                                        <p className="text-gray-400 mt-2">
                                            Govt APS School, Bahawalpur
                                        </p>
                                    </div>
                                </motion.div>

                                {/* Intermediate */}
                                <motion.div
                                    variants={fadeUp}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true }}
                                    className="relative p-[1px] rounded-2xl "
                                >
                                    <div className="bg-[#0f172a] rounded-2xl p-6 border border-[#1e293b] shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:shadow-sky-500/30">
                                        <div className="absolute -left-[29px] top-6 bg-sky-500 p-3 rounded-full animate-pulse shadow-[0_0_15px_#0ea5e9]">
                                            <FaGraduationCap className="text-white" />
                                        </div>
                                        <h3 className="text-lg font-semibold mb-1">
                                            Intermediate (FSc)
                                        </h3>
                                        <p className="text-sky-400 font-medium">2021 - 2023</p>
                                        <p className="text-gray-400 mt-2">
                                            PostGraduate College, Bahawalpur
                                        </p>
                                    </div>
                                </motion.div>
                            </div>
                        </div>

                        {/* ------------------ Experience Section ------------------ */}
                        <div>
                            <div className="flex items-center gap-3 mb-8">
                                <div className="bg-[#10203b] p-4 rounded-full">
                                    <FaBriefcase className="text-sky-400 text-2xl" />
                                </div>
                                <h2 className="text-2xl font-semibold">Experience</h2>
                            </div>

                            <div className="relative border-l-2 border-sky-500/50 pl-10 space-y-10">
                                {/* Frontend Developer */}
                                <motion.div
                                    variants={fadeUp}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true }}
                                    className="relative p-[1px] rounded-2xl"
                                >
                                    <div className="relative bg-[#0f172a] border border-[#1e293b] p-6 rounded-2xl shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:shadow-sky-500/30">
                                        <div className="absolute -left-[29px] top-6 bg-sky-500 p-3 rounded-full animate-pulse shadow-[0_0_15px_#0ea5e9]">
                                            <FaBriefcase className="text-white" />
                                        </div>
                                        <h3 className="text-lg font-semibold mb-1">
                                            Frontend Developer
                                        </h3>
                                        <p className="text-sky-400 font-medium">2024 - Present</p>
                                        <p className="text-gray-400 mt-2">
                                            Codes Thinker Company (Onsite)
                                        </p>
                                    </div>
                                </motion.div>

                                {/* WordPress Developer */}
                                <motion.div
                                    variants={fadeUp}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true }}
                                    className="relative p-[1px] rounded-2xl "
                                >
                                    <div className="bg-[#0f172a] rounded-2xl p-6 border border-[#1e293b] shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:shadow-sky-500/30">
                                        <div className="absolute -left-[29px] top-6 bg-sky-500 p-3 rounded-full animate-pulse shadow-[0_0_15px_#0ea5e9]">
                                            <FaBriefcase className="text-white" />
                                        </div>
                                        <h3 className="text-lg font-semibold mb-1">
                                            WordPress Developer
                                        </h3>
                                        <p className="text-sky-400 font-medium">Jan 2025 - Present</p>
                                        <p className="text-gray-400 mt-2">
                                            Tech Thrill Company (Remote)
                                        </p>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default EducationExperience;
