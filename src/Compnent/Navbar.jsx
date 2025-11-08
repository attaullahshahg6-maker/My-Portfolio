import React, { useState } from "react";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("");

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
    setActiveItem("");
  };

  const navItems = ["home", "about", "skills", "resume", "services", "projects", "contact"];

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#10172a]/80 backdrop-blur-md
 shadow-[0_0_25px_rgba(56,189,248,0.15)]
 py-4 z-50">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center px-6">
        {/* Left - Logo */}
        <div 
          className="flex items-center gap-3 group transition-all duration-200 cursor-pointer hover:scale-110"
          onClick={() => scrollToSection("home")}
        >
          <div className="relative">
            <svg
              stroke="currentColor"
              fill="currentColor"
              strokeWidth="0"
              viewBox="0 0 512 512"
              className="text-[#38bdf8] text-3xl relative z-10 transition-all duration-300 group-hover:drop-shadow-[0_0_15px_#38bdf8]"
              height="1em"
              width="1em"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="m112.31 268 40.36-68.69 34.65 59-67.54 115h135L289.31 432H16zm58.57-99.76 33.27-56.67L392.44 432h-66.68zM222.67 80h66.59L496 432h-66.68z"
              ></path>
            </svg>
            <span className="absolute inset-0 bg-sky-400 blur-xl opacity-0 group-hover:opacity-40 transition-all duration-500 rounded-full"></span>
          </div>
          <div className="text-[21px] font-bold text-white relative z-10 transition-all duration-500 group-hover:text-sky-300">
            Samiullah
          </div>
        </div>

        {/* Center - Nav Links (Desktop) */}
        <ul className="hidden lg:flex flex-wrap justify-center gap-5 text-gray-700 font-medium">
          {["Home", "About", "Skills", "Resume", "Services", "Projects"].map(
            (item) => (
              <li
                key={item}
                className="relative cursor-pointer group text-white font-sans text-[18px] font-medium leading-[28px] px-3 py-1 rounded-md transition-all duration-500"
                onClick={() => scrollToSection(item.toLowerCase())}
                onMouseEnter={() => setActiveItem(item.toLowerCase())}
                onMouseLeave={() => setActiveItem("")}
              >
                <span className="absolute inset-0 bg-gradient-to-r   via-[#00d4ff] opacity-0 group-hover:opacity-40 rounded-md transition-opacity duration-500"></span>
                
                <span className="relative z-10 group-hover:text-white transition duration-300">
                  {item}
                </span>
                
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-sky-400 group-hover:w-full transition-all duration-500 ease-in-out"></span>
                <span className="absolute right-0 top-0 w-0 h-[2px] bg-sky-400 group-hover:w-full transition-all duration-500 ease-in-out"></span>
              </li>
            )
          )}
        </ul>

        {/* Right - Contact Button (Desktop) */}
        <div className="hidden lg:block relative group">
          <button
            className="bg-sky-400 hover:bg-sky-500 hover:cursor-pointer hover:scale-105 transition-all duration-500 text-white font-semibold py-2 px-6 shadow-md relative z-10"
            style={{ borderRadius: "20px" }}
            onClick={() => scrollToSection("contact")}
          >
            Contact
          </button>
          <span className="absolute inset-0 rounded-[15px] bg-sky-400 blur-2xl opacity-0 group-hover:opacity-60 transition-all duration-500 scale-105"></span>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white p-2 focus:outline-none hover:bg-sky-500/20 rounded-lg transition-all duration-300"
          >
            <svg
              className="w-7 cursor-pointer h-7 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu with Smooth Animation and Hidden Scrollbar */}
      <div className={`lg:hidden bg-[#10172a] border-t border-gray-700 overflow-hidden transition-all duration-500 ease-in-out ${
        isMobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="px-4 py-4 space-y-3 max-h-[400px] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {["Home", "About", "Skills", "Resume", "Services", "Projects", "Contact"].map(
            (item) => (
              <div
                key={item}
                className="relative cursor-pointer group text-white font-sans text-[18px] font-medium leading-[28px] px-4 py-3 rounded-lg transition-all duration-300 hover:bg-sky-500/20  hover:scale-102 hover:shadow-lg hover:shadow-sky-500/10 border border-transparent hover:border-sky-400/30"
                onClick={() => scrollToSection(item.toLowerCase())}
                onMouseEnter={() => setActiveItem(item.toLowerCase())}
                onMouseLeave={() => setActiveItem("")}
              >
                {/* Input Field Like Background */}
                <div className="absolute inset-0 bg-gray-800/50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <span className="relative z-10 group-hover:text-white transition duration-300 flex items-center justify-between">
                  {item}
                  
                  {/* Arrow Icon - Only in Mobile Menu */}
                  <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 448 512" class="text-[#38bdf8] opacity-0 group-hover:opacity-100 transition-all duration-300" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z"></path></svg>
                </span>
                
                {/* Bottom Border Animation */}
                <span className="absolute left-4 right-4 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-sky-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
              </div>
              
            )
          )}
                        

        </div>
      </div>
    </nav>
  );
};

export default Navbar;