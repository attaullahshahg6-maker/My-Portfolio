import React from "react";

const SkillsSection = () => {
  return (
    <section id="skills" className="bg-[#0b1120] text-white py-20">
      {/* Heading */}
      <div className="text-center mb-12 px-4">
        <h2 className="text-4xl font-bold">
          My <span className="text-sky-400">Skills</span>
        </h2>
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          A showcase of the technologies and frameworks I use to craft scalable,
          modern, and visually engaging digital experiences.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto px-6">
        {/* ------------ EXISTING 4 CARDS ------------ */}

        {/* HTML5 */}
        <SkillCard
          name="HTML5"
          img="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"
          color="#FF4500"
          proficiency="90%"
        />

        {/* CSS3 */}
        <SkillCard
          name="CSS3"
          img="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"
          color="#007BFF"
          proficiency="85%"
        />

        {/* Bootstrap */}
        <SkillCard
          name="Bootstrap"
          img="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg"
          color="#7952B3"
          proficiency="80%"
        />

        {/* Tailwind CSS */}
        <SkillCard
          name="Tailwind CSS"
          svg={
            <svg className="text-4xl" stroke="currentColor" fill="currentColor" strokeWidth="0" role="img" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
              <path className="text-40" d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z"></path>
            </svg>
          }
          color="#38BDF8"
          proficiency="90%"
        />

        {/* ------------ NEW 4 CARDS ------------ */}

        {/* Framer Motion */}
        <SkillCard
          name="Framer Motion"
          svg={
            <svg className="text-4xl" stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M12 12l-8 -8v16l16 -16v16l-4 -4"></path><path d="M20 12l-8 8l-4 -4"></path></svg>
          }
          color="#E91E63"
          proficiency="86%"
        />

        {/* JavaScript */}
        <SkillCard
          name="JavaScript"
          img="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
          color="#FFD700"
          proficiency="75%"
        />

        {/* React.js */}
        <SkillCard
          name="React.js"
          img="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
          color="#61DBFB"
          proficiency="80%"
        />

        {/* WordPress */}
        <SkillCard
          name="WordPress"
          img="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-original.svg"
          color="#21759B"
          proficiency="92%"
        />
      </div>

      {/* Animation Keyframes */}
      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%) skewX(-12deg);
          }
          100% {
            transform: translateX(200%) skewX(-12deg);
          }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </section>
  );
};

/* 🔧 Reusable Skill Card Component */
const SkillCard = ({ name, img, svg, color, proficiency }) => {
  return (
    <div
      className="group relative bg-[#0f172a] border border-[#1e293b] p-8 rounded-2xl flex flex-col items-center transition-all duration-500 transform hover:-translate-y-2"
      style={{
        boxShadow: "0 0 0px transparent",
      }}
    >
      {/* Glow on Hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none"
        style={{
          boxShadow: `0 0 25px 2px ${color}55`,
        }}
      ></div>

      {/* Bottom Glow Line */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[3px] rounded-full blur-md opacity-0 group-hover:opacity-100 transition-all duration-500"
        style={{
          background: color,
          boxShadow: `0 0 25px ${color}`,
        }}
      ></div>

      {/* Icon */}
      <div className="relative bg-[#1e293b] p-4 rounded-xl mb-4 flex justify-center items-center transition-transform duration-500 group-hover:scale-110 z-10">
        {img ? (
          <img src={img} alt={name} className="w-12 h-12" />
        ) : (
          svg
        )}
      </div>

      <h3 className="text-lg font-semibold mb-6 transition-colors duration-300 group-hover:text-gray-100 z-10">
        {name}
      </h3>

      {/* Progress Bar */}
      <div className="w-full bg-[#334155] rounded-full h-3 mb-3 overflow-hidden relative z-10">
        <div
          className="h-3 rounded-full transition-all duration-1000"
          style={{
            width: proficiency,
            backgroundColor: color,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 animate-shimmer"></div>
        </div>
      </div>

      <p className="text-gray-400 text-sm z-10">
        Proficiency:{" "}
        <span className="text-white font-semibold">{proficiency}</span>
      </p>
    </div>
  );
};

export default SkillsSection;
