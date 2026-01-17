import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    title: "Web Development",
    description: "We build fast, responsive, and modern websites tailored for performance and growth.",
    image: "/Hero/hero1.png",
    size: "large",
  },
  {
    title: "Mobile App Development",
    description: "Custom iOS and Android apps designed to deliver smooth, scalable digital experiences.",
    image: "/Hero/hero2.png",
    size: "small",
  },
  {
    title: "Custom Software Solutions",
    description: "Tailored applications built to solve your specific business needs efficiently.",
    image: "/Hero/hero3.png",
    size: "small",
  },
  {
    title: "AI & Automation",
    description: "Smart systems that automate workflows and enhance overall business productivity.",
    image: "/Hero/hero4.png",
    size: "large",
  },
];

function ServiceCard({ service, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      className={`relative ${service.size === "large" ? "col-span-1 md:col-span-2" : "col-span-1"}`}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <motion.div
        className="relative border border-[rgba(223,223,223,0.5)] rounded-[16px] p-4 h-full overflow-hidden group"
        whileHover={{
          scale: 1.02,
          boxShadow: "0 20px 40px rgba(255,107,0,0.15)",
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Image */}
        <motion.div
          className="relative h-[220px] md:h-[334px] rounded-[10px] overflow-hidden mb-4"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
        >
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.div>

        {/* Content */}
        <div className="space-y-2">
          <motion.h3
            className="text-[#424242] text-lg md:text-[20px] font-semibold"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
          >
            {service.title}
          </motion.h3>
          <motion.p
            className="text-[#676565] text-sm md:text-[16px]"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
          >
            {service.description}
          </motion.p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ServicesSection() {
  const titleRef = useRef(null);
  const isTitleInView = useInView(titleRef, { once: true, amount: 0.5 });

  return (
    <section id="services" className="py-16 md:py-32 px-6 md:px-8 bg-white">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Title */}
        <motion.div
          ref={titleRef}
          className="text-center mb-10 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          {/* FIX: Reduced size (text-5xl) and weight (semibold) */}
          <h2 className="text-3xl md:text-5xl font-semibold text-[#242424] mb-4">What we do</h2>
          <p className="text-base md:text-[20px] text-[#676565] max-w-[672px] mx-auto leading-relaxed">
            We build{" "}
            <span className="text-[#ff6b00]">fast</span>,{" "}
            <span className="text-[#ff6b00]">modern</span>, and{" "}
            <span className="text-[#ff6b00]">reliable</span> digital solutions
            tailored to your business needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}