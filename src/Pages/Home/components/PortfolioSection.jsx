import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const projects = [
  {
    title: "Smart Economy Center Management System",
    description:
      "A modern Economy center management system built with React, Node.js and MySQL, featuring smart rent management, invoice generation, sanitation management, vehical ticket system and website for DDEC to update their daily prices.",
    images: ["/Work/ddec1.png", "/Work/ddec2.png", "/Work/ddec3.png"],
  },
  {
    title: "Web System for Scenic Cottage Sigiriya",
    description:
      "A modern, attractive website for Scenic Cottage Sigiriya with online booking capabilities, customer reviews to enhance user engagement and drive bookings.",
    images: ["/Work/sc1.png", "/Work/sc3.png", "/Work/sc2.png"],
  }
];

function BrowserMockup({ image, rotation }) {
  return (
    <motion.div
      className="absolute w-full max-w-[300px] md:max-w-[400px] shadow-xl" 
      style={{ rotate: rotation, transformOrigin: "center center" }}
      whileHover={{ scale: 1.05, rotate: 0, zIndex: 20 }}
      transition={{ duration: 0.3 }}
    >
      <div className="bg-[#f4f4f4] rounded-t-[8px] h-[24px] md:h-[30px] flex items-center px-3 border-b border-gray-200">
        <div className="flex gap-2">
          <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-[#FF6058] border border-[#E14942]" />
          <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-[#FFC130] border border-[#E1A325]" />
          <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-[#27CA40] border border-[#3EAF3F]" />
        </div>
      </div>
      <div className="bg-white rounded-b-[8px] aspect-video overflow-hidden">
        <img 
          src={image} 
          alt="Project" 
          className="w-full h-full object-cover object-top" 
          onError={(e) => {e.target.style.display = 'none'}} 
        />
      </div>
    </motion.div>
  );
}

export default function PortfolioSection() {
  const [currentProject, setCurrentProject] = useState(0);
  const project = projects[currentProject];

  const nextProject = () => setCurrentProject((prev) => (prev + 1) % projects.length);
  const prevProject = () =>
    setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length);

  return (
    <section id="portfolio" className="py-16 md:py-32 px-6 md:px-8 bg-[#fafafa] overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Title */}
        <motion.div
          className="text-center mb-12 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
        >
          {/* FIX: Reduced size (text-5xl) and weight (semibold) */}
          <h2 className="text-3xl md:text-5xl font-semibold text-[#242424] mb-4">
            The Work We're Proud Of
          </h2>
          <p className="text-base md:text-[20px] text-[#676565] max-w-[996px] mx-auto leading-relaxed">
            Every project tells a story of ideas shaped, challenges solved, and visions brought to life. 
            <span className="text-[#ff6b00]"> Here's a look at the work that defines who we are.</span>
          </p>
        </motion.div>

        {/* Project Showcase */}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          <motion.div
            className="relative w-full lg:w-1/2 h-[300px] md:h-[400px] flex items-center justify-center mb-4 lg:mb-0"
            key={currentProject}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
          >
            <BrowserMockup image={project.images[1]} rotation={-8} />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-60 w-full flex justify-center">
               <BrowserMockup image={project.images[2]} rotation={8} />
            </div>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-full flex justify-center">
              <BrowserMockup image={project.images[0]} rotation={0} />
            </div>
          </motion.div>

          <motion.div
            className="w-full lg:w-1/2 space-y-4 md:space-y-6"
            key={`details-${currentProject}`}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <motion.button
                onClick={prevProject}
                className="w-[40px] h-[40px] md:w-[52px] md:h-[52px] rounded-full border-2 border-[#ff6b00] flex items-center justify-center"
                whileHover={{ scale: 1.1, backgroundColor: '#ff6b00' }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronLeft size={24} className="text-black hover:text-white transition-colors" />
              </motion.button>

              <motion.button
                onClick={nextProject}
                className="w-[40px] h-[40px] md:w-[52px] md:h-[52px] rounded-full border-2 border-[#ff6b00] flex items-center justify-center"
                whileHover={{ scale: 1.1, backgroundColor: '#ff6b00' }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronRight size={24} className="text-black hover:text-white transition-colors" />
              </motion.button>
            </div>

            <motion.h3
              className="text-2xl md:text-[36px] font-bold text-[#2a2a2a]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {project.title}
            </motion.h3>

            <motion.p
              className="text-sm md:text-[20px] text-[dimgrey] leading-relaxed md:leading-[1.8]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {project.description}
            </motion.p>

            <div className="flex items-center gap-2 pt-2 md:pt-4">
              {projects.map((_, index) => (
                <motion.div
                  key={index}
                  className={`h-1 rounded-full transition-all cursor-pointer ${
                    index === currentProject ? 'w-10 md:w-12 bg-[#ff6b00]' : 'w-6 md:w-8 bg-[#d9d9d9]'
                  }`}
                  whileHover={{ scale: 1.2 }}
                  onClick={() => setCurrentProject(index)}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}