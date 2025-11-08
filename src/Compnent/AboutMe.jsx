import React, { useEffect } from "react";
import { FaReact, FaWordpress, FaPaintBrush } from "react-icons/fa";
import home from "../assets/Images/image.png";
import { motion } from "framer-motion";



const AboutMe = () => {

    return (
        <section id="about" className="bg-[#0e1628] overflow-hidden">
            {/* Section Title */}
            <div
                className="flex justify-center items-center pt-20"
                  // smooth motion
               
                viewport={{ once: true }} // animation sirf ek dafa chale
            >
                <h2 className="text-4xl text-white font-bold mb-4 text-center">
                    About <span className="text-[#00aaff]">Me</span>
                </h2>
            </div>

            {/* Main Container */}
            <div className="text-white pt-12 pb-20 px-6 md:px-10 lg:px-20 flex flex-col lg:flex-row items-center justify-center gap-16 lg:gap-24">

                {/* Left Side - Profile Image */}
                <motion.div
                    className="relative flex items-center justify-center shrink-0"
                    initial={{ scale: 0.8, opacity: 0 }}   // 👈 start chhota aur invisible
                    whileInView={{ scale: 1, opacity: 1 }} // 👈 grow hote hue visible
                    transition={{
                        duration: 1,
                        ease: "easeOut",
                    }}
                    viewport={{ once: true }} // animation sirf ek dafa chale
                >
                    {/* Outer Rings */}
                    <div className="absolute rounded-full border-4 border-sky-500 opacity-30 w-[16rem] h-[16rem] md:w-[22rem] md:h-[22rem] animate-[glow_4s_ease-in-out_infinite]"></div>
                    <div className="absolute rounded-full border-4 border-blue-800 opacity-20 w-[18rem] h-[18rem] md:w-[24rem] md:h-[24rem] animate-[glow_5s_ease-in-out_infinite]"></div>

                    {/* Glow */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-500 to-blue-800 blur-2xl opacity-30 animate-pulse"></div>

                    {/* Profile Image */}
                    <div className="relative w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-[4px] border-sky-500 shadow-lg">
                        <img src={home} alt="Profile" className="object-cover w-full h-full" />
                    </div>

                    {/* Badges */}
                    <motion.div
                        className="absolute text-nowrap -top-4 left-1/3 -translate-x-1/2 bg-sky-500 text-white text-xs md:text-sm font-semibold px-3 py-1 rounded-full shadow-lg"
                        initial={{ x: -100, opacity: 0 }}   // 👈 left se start
                        whileInView={{ x: 0, opacity: 1 }}       // 👈 right ki taraf aata hai
                        transition={{
                            duration: 0.8,
                            delay: 0.8,                    // smooth timing
                            ease: "easeOut",
                            
                        }}
                        viewport={{ once: true }} 
                        
                    >
                        Frontend Developer
                    </motion.div>
                    <motion.div
                        initial={{ x: 100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{
                            duration: 0.8,
                            delay: 0.4,
                            ease: "easeInOut",
                        }}
                        viewport={{ once: true }} 
                        className="absolute text-nowrap -bottom-4 left-1/2 -translate-x-1/6 bg-purple-600 text-white text-xs md:text-sm font-semibold px-3 py-1 rounded-full shadow-lg">
                        WordPress Expert
                    </motion.div>
                </motion.div>

                {/* Right Side - Text and Cards */}
                <div className="max-w-2xl text-center lg:text-left">
                    <motion.p initial={{ y: 50, opacity: 0 }}
                    animate={{y:0, opacity:1}}
                    transition={{duration:"0.8",
                        ease:"easeInOut"
                    }}
                        className="font-sans text-[26px] sm:text-[28px] md:text-[30px] font-semibold leading-[36px] mb-10">
                        I'm <span className="text-[#00aaff] font-semibold">Samiullah Ayoub</span>, a passionate Frontend Developer &{" "}
                        WordPress Specialist.
                    </motion.p>

                    <p className="text-gray-300 leading-relaxed mb-10">
                        Specializing in React.js & WordPress, I craft exceptional digital experiences with clean,
                        efficient code and pixel-perfect designs. My approach combines technical expertise with
                        creative problem-solving to deliver intuitive, high-performance web applications that
                        users love.
                    </p>

                    {/* Skill Cards */}
                    <div className="flex flex-wrap justify-center lg:justify-start gap-6">
                        {/* CARD 1 */}
                        <div className="bg-[#141f35] p-7 rounded-xl shadow-md hover:shadow-[0_0_25px_#00bfff55] hover:-translate-y-1 transition-all duration-500 w-full sm:w-[45%] md:w-[30%] max-w-[300px]">
                            <div className="flex items-center justify-center lg:justify-start gap-2 mb-2">
                                <FaReact className="text-[#00aaff] text-4xl" />
                                <h3 className="font-semibold text-[20px]">Frontend Developer</h3>
                            </div>
                            <p className="text-gray-400 text-sm text-center lg:text-left">
                                Building responsive and interactive user interfaces
                            </p>
                        </div>

                        {/* CARD 2 */}
                        <div className="bg-[#141f35] p-7 rounded-xl shadow-md hover:shadow-[0_0_25px_#21759b55] hover:-translate-y-1 transition-all duration-500 w-full sm:w-[45%] md:w-[30%] max-w-[300px]">
                            <div className="flex items-center justify-center lg:justify-start gap-2 mb-2">
                                <FaWordpress className="text-[#21759b] text-2xl" />
                                <h3 className="font-semibold text-[20px]">WordPress</h3>
                            </div>
                            <p className="text-gray-400 text-sm text-center lg:text-left">
                                Custom themes, plugins & CMS-based solutions
                            </p>
                        </div>

                        {/* CARD 3 */}
                        <div className="bg-[#141f35] p-7 rounded-xl shadow-md hover:shadow-[0_0_25px_#00aaff55] hover:-translate-y-1 transition-all duration-500 w-full sm:w-[45%] md:w-[30%] max-w-[300px]">
                            <div className="flex items-center justify-center lg:justify-start gap-2 mb-2">
                                <FaPaintBrush className="text-[#00aaff] text-2xl" />
                                <h3 className="font-semibold text-[20px]">UI/UX Design</h3>
                            </div>
                            <p className="text-gray-400 text-sm text-center lg:text-left">
                                Creating intuitive and visually appealing designs
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex justify-center items-center my-4 mb-14">
                <button
                    className="bg-sky-400 flex justify-center hover:cursor-pointer hover:scale-105 items-center gap-2 text-white font-semibold hover:bg-sky-500 transition duration-300 
               rounded-[28px] h-12 px-6 text-base md:h-14 md:px-8 md:text-lg"
                >
                    Download CV
                    <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        viewBox="0 0 512 512"
                        height="1.2em"
                        width="1.2em"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path d="M216 0h80c13.3 0 24 10.7 24 24v168h87.7c17.8 0 26.7 21.5 14.1 34.1L269.7 378.3c-7.5 7.5-19.8 7.5-27.3 0L90.1 226.1c-12.6-12.6-3.7-34.1 14.1-34.1H192V24c0-13.3 10.7-24 24-24zm296 376v112c0 13.3-10.7 24-24 24H24c-13.3 0-24-10.7-24-24V376c0-13.3 10.7-24 24-24h146.7l49 49c20.1 20.1 52.5 20.1 72.6 0l49-49H488c13.3 0 24 10.7 24 24zm-124 88c0-11-9-20-20-20s-20 9-20 20 9 20 20 20 20-9 20-20zm64 0c0-11-9-20-20-20s-20 9-20 20 9 20 20 20 20-9 20-20z"></path>
                    </svg>
                </button>
            </div>




        </section>
    );
};

export default AboutMe;
