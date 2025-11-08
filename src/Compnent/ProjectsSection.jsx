import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "FoodNest Website",
    description: "A sleek food delivery website built using React and Tailwind CSS.",
    image: "https://plus.unsplash.com/premium_photo-1661386006325-1473b33e9728?auto=format&fit=crop&q=60&w=500",
    link: "https://foodnest.com",
  },
  {
    id: 2,
    title: "Portfolio Website",
    description: "A modern personal portfolio showcasing my web projects and design skills.",
    image: "https://images.unsplash.com/photo-1642132652860-471b4228023e?auto=format&fit=crop&q=60&w=500",
    link: "https://myportfolio.com",
  },
  {
    id: 3,
    title: "E-commerce Dashboard",
    description: "A data-driven admin dashboard for e-commerce management.",
    image: "https://images.unsplash.com/photo-1550622824-c11e494a4b65?auto=format&fit=crop&q=60&w=500",
    link: "https://ecom-dashboard.com",
  },
  {
    id: 4,
    title: "Travel Agency UI",
    description: "A responsive landing page concept for a travel booking platform.",
    image: "https://plus.unsplash.com/premium_photo-1686819425798-3d9cabda8d26?auto=format&fit=crop&q=60&w=500",
    link: "#",
  },
  {
    id: 5,
    title: "Business Landing Page",
    description: "Clean and professional landing page template for startups.",
    image: "https://images.unsplash.com/photo-1502945015378-0e284ca1a5be?auto=format&fit=crop&q=60&w=500",
    link: "#",
  },
  {
    id: 6,
    title: "Marketing Dashboard",
    description: "Analytics dashboard design for tracking campaign performance.",
    image: "https://images.unsplash.com/photo-1635492491273-455af7728453?auto=format&fit=crop&q=60&w=500",
    link: "#",
  },
];

const ProjectsSection = () => {
  return (
    <section
      id="projects"
      className="py-20 bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-white"
    >
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-14"
        >
          My <span className="text-[#38bdf8]">Projects</span>
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-[#273349] rounded-2xl overflow-hidden border border-[#38bdf830] shadow-md hover:shadow-[0_0_40px_#38bdf855] transition-all duration-500"
            >
              <div className="relative overflow-hidden group">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#38bdf833] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-2 text-[#38bdf8]">
                  {project.title}
                </h3>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[#38bdf8] text-white py-2 px-5 rounded-lg hover:bg-[#0ea5e9] transition-all"
                >
                  View Project
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
