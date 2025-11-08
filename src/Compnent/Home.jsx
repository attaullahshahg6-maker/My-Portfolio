import React, { useState, useEffect } from "react";
import home from "../assets/Images/image.png";
import { FaFacebookF, FaLinkedinIn, FaYoutube, FaGithub } from "react-icons/fa";

const Home = () => {
  const words = [
    "Front-End Developer",
    "UI/UX Designer",
    "React Specialist",
    "Web Enthusiast",
  ];
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    let typingSpeed = isDeleting ? 60 : 100;

    const updateText = () => {
      setText((prev) =>
        isDeleting
          ? current.substring(0, prev.length - 1)
          : current.substring(0, prev.length + 1)
      );

      if (!isDeleting && text === current) {
        setTimeout(() => setIsDeleting(true), 2500);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setIndex((prev) => prev + 1);
      }
    };

    const timeout = setTimeout(updateText, typingSpeed);
    return () => clearTimeout(timeout);
  }, [text, isDeleting, index]);

  return (
    <section id="home" className="  pt-30 py-15 bg-[#0a192f]  text-white overflow-hidden">
      <div className="flex flex-col-reverse md:flex-row justify-between items-center px-6 md:px-20 gap-16 md:gap-0 mt-10 md:mt-0">

        {/* LEFT SIDE CONTENT */}
        <div className="max-w-xl text-center md:text-left">
          <p className="text-sky-400 text-lg mb-2">👋 Hello, I'm</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-2">Samiullah Ayub</h1>

          {/* Typewriter */}
          <div className="text-xl md:text-2xl font-semibold text-sky-400 h-[40px] mb-6 py-2">
            {text}
            <span className="animate-pulse opacity-80">_</span>
          </div>

          <p className="text-gray-300 leading-relaxed mb-8 text-[17px] px-2 md:px-0">
            I design modern, responsive websites with clean code,
            <span className="text-sky-400"> fluid animations </span>
            & <span className="text-sky-400">intuitive user experiences</span>,
            delivering digital solutions that merge creativity and functionality.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-8">
            <div className="relative group">
              <button onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })}
 className="bg-sky-500 hover:cursor-pointer hover:bg-sky-600 transition-all duration-500 text-white font-semibold py-3 px-6 rounded-full relative z-10 hover:scale-105">
                Contact Me
              </button>
              <span className="absolute inset-0 bg-sky-500 blur-2xl opacity-0 group-hover:opacity-50 transition-all duration-500 rounded-full"></span>
            </div>

            <button className="border-2 hover:cursor-pointer border-sky-400 text-sky-400 hover:bg-sky-500 hover:text-white transition-all duration-500 py-3 px-6 rounded-full flex items-center gap-2">
              🚀 View Projects
            </button>
          </div>

          {/* Social Icons */}
          <p className="text-gray-400 text-[16px] text-sm text-center  md:text-left">
            🌐 Connect with me
          </p>
          <div className="flex justify-center md:justify-start gap-4 py-4">
            {/* LinkedIn */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group h-12 w-12 rounded-full text-2xl flex justify-center items-center bg-[#1e2939] hover:scale-110 transition-all duration-300"
            >
              <FaLinkedinIn className="text-white group-hover:text-[#0A66C2] group-hover:drop-shadow-[0_0_10px_#0A66C2]" />
            </a>

            {/* Facebook */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group h-12 w-12 rounded-full flex justify-center items-center bg-[#1e2939] hover:scale-110 transition-all duration-300"
            >
              <FaFacebookF className="text-white group-hover:text-[#1877F2] text-2xl group-hover:drop-shadow-[0_0_10px_#1877F2]" />
            </a>

            {/* YouTube */}
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group h-12 w-12 rounded-full flex justify-center items-center bg-[#1e2939] hover:scale-110 transition-all duration-300"
            >
              <FaYoutube className="text-white group-hover:text-[#FF0000] text-2xl group-hover:drop-shadow-[0_0_10px_#FF0000]" />
            </a>

            {/* GitHub */}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group h-12 w-12 rounded-full flex justify-center items-center bg-[#1e2939] hover:scale-110 transition-all duration-300"
            >
              <FaGithub className="text-white group-hover:text-gray-300 text-2xl group-hover:drop-shadow-[0_0_10px_#FFFFFF]" />
            </a>
          </div>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="relative flex items-center justify-center mb-10 md:mb-0">
          {/* Outer Rings */}
          <div className="absolute rounded-full border-4 border-sky-500 opacity-30 w-[16rem] h-[16rem] md:w-[25rem] md:h-[25rem] animate-[glow_4s_ease-in-out_infinite]"></div>
          <div className="absolute rounded-full border-4 border-blue-800 opacity-20 w-[18rem] h-[18rem] md:w-[23rem] md:h-[23rem] animate-[glow_5s_ease-in-out_infinite]"></div>



          {/* Glow */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-500 to-blue-800 blur-2xl opacity-30 animate-pulse"></div>

          {/* Profile */}
          <div className="relative w-56 h-56  
 md:w-78 md:h-78 rounded-full overflow-hidden border-[4px] border-sky-500 shadow-lg">
            <img src={home} alt="Profile" className="object-cover hover:scale-104 transition-all duration-400 w-full h-full" />
          </div>

          {/* Badges */}
          <div className="absolute text-nowrap -top-4 left-1/3 -translate-x-1/2 bg-sky-500 text-white text-xs md:text-sm font-semibold px-3 py-1 rounded-full shadow-lg">
            Frontend Developer
          </div>
          <div className="absolute text-nowrap -bottom-4 left-1/2 -translate-x-1/4 bg-purple-600 text-white text-xs md:text-sm font-semibold px-3 py-1 rounded-full shadow-lg">
            WordPress Expert
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
