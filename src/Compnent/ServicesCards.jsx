// Glowing Pro Services Cards (React + Tailwind CSS)
// Dark background #101828 with stunning effects

import React from "react";
import { FaCode, FaPalette, FaLaptopCode, FaRocket, FaPlug, FaServer } from "react-icons/fa";

const services = [
  {
    id: 1,
    Icon: FaCode,
    title: "Modern Frontend Development",
    desc: "I craft fast, responsive, and user-focused interfaces using React.js, Tailwind CSS, and modern JavaScript to deliver seamless and high-performing digital experiences.",
  },
  {
    id: 2,
    Icon: FaPalette,
    title: "UI/UX Design",
    desc: "Designing beautiful and intuitive interfaces focused on user engagement, brand identity, and conversion optimization.",
  },
  {
    id: 3,
    Icon: FaLaptopCode,
    title: "Responsive Web Design",
    desc: "Creating mobile-first, fully responsive layouts that adapt perfectly to any screen size — mobile, tablet, or desktop.",
  },
  {
    id: 4,
    Icon: FaRocket,
    title: "Performance Optimization",
    desc: "Boosting your site's speed, SEO, and performance through clean, optimized code and advanced loading techniques.",
  },
  {
    id: 5,
    Icon: FaPlug,
    title: "API Integration",
    desc: "Integrating secure APIs, payment gateways, and authentication systems to make your website dynamic and feature-rich.",
  },
  {
    id: 6,
    Icon: FaServer,
    title: "Deployment & Maintenance",
    desc: "Deploying and maintaining your web apps on Vercel, Netlify, or AWS with regular updates, performance tuning, and security monitoring",
  },
];

export default function ServicesCards() {
  return (
    <section id="services" className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#0b1120]/60 text-gray-100">
      {/* Background Blur */}
      <div className="absolute inset-0 bg-[#101828]/90 backdrop-blur-3xl -z-10" />

      {/* Floating Bubbles Background - Better Colors */}
      <div className="absolute inset-0 overflow-hidden -z-5">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-float"
            style={{
              width: `3px`,
              height: `3px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 8 + 8}s`,
              background: `linear-gradient(45deg, rgba(34, 211, 238, 0.9), rgba(56, 189, 248, 0.7))`,
              boxShadow: '0 0 6px rgba(34, 211, 238, 0.5)',
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-4xl text-[20px] font-bold leading-[28px] text-[#D3E3FD] font-sans text-white">Services I <span className="text-sky-400">Provide</span></h2><br />

          <p className="mt-2 text-gray-400 text-base">We don’t just build websites — we build digital identities.</p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ id, Icon, title, desc }) => (
            <div
              key={id}
              className="group relative rounded-2xl p-8 bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-sm border border-white/10 shadow-lg hover:shadow-2xl hover:shadow-sky-500/20 transition-all duration-500 transform hover:-translate-y-2 hover:scale-[1.02] overflow-hidden"
            >
              {/* Card Bubbles with Infinite Animation - Better Colors */}
              <div className="absolute inset-0 overflow-hidden rounded-2xl">
                {[...Array(10)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute rounded-full animate-bubble-float"
                    style={{
                      width: `4px`,
                      height: `4px`,
                      left: `${Math.random() * 90 + 5}%`,
                      bottom: '-10px',
                      animationDelay: `${Math.random() * 3}s`,
                      animationDuration: `${Math.random() * 4 + 3}s`,
                      background: `linear-gradient(45deg, rgba(34, 211, 238, 0.9), rgba(56, 189, 248, 0.7))`,
                      boxShadow: '0 0 4px rgba(34, 211, 238, 0.6)',
                    }}
                  />
                ))}
              </div>

              {/* Card Content */}
              <div className="relative z-10 flex flex-col items-start h-full">
                <div className="mb-5 p-4 bg-gradient-to-r from-sky-500/20 to-blue-600/20 rounded-full group-hover:from-sky-500/30 group-hover:to-blue-600/30 transition-all duration-300 group-hover:scale-110">
                  <Icon className="w-8 h-8 text-white drop-shadow-lg" />
                </div>

                <h3 className="text-xl font-semibold mb-3 text-white drop-shadow-md group-hover:text-sky-100 transition-colors duration-300">
                  {title}
                </h3>
                <p className="text-sm text-gray-100/90 mb-6 flex-grow leading-relaxed transition-colors duration-300 group-hover:text-gray-100" style={{ fontSize: "16px" }}>
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { 
            transform: translateY(0) translateX(0) rotate(0deg);
            opacity: 0.7;
          }
          33% { 
            transform: translateY(-30px) translateX(10px) rotate(120deg);
            opacity: 1;
          }
          66% { 
            transform: translateY(-60px) translateX(-5px) rotate(240deg);
            opacity: 0.8;
          }
          100% { 
            transform: translateY(-90px) translateX(0) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes bubble-float {
          0% {
            transform: translateY(0) scale(1);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(-120px) scale(0.5);
            opacity: 0;
          }
        }

        .animate-float {
          animation: float linear infinite;
        }

        .animate-bubble-float {
          animation: bubble-float ease-in infinite;
        }
      `}</style>
    </section>
  );
}