import React from "react";
import { motion } from "framer-motion";
import { Shield, Palette, Puzzle, Clock, MessageSquare, Headphones } from "lucide-react";
import ReasonCard from "../../../components/ReasonCard";

const reasons = [
  {
    title: "Secure & Modern Development",
    description: "We build with trusted frameworks and industry best practices, creating products that are fast, stable, secure, and designed to perform flawlessly.",
    icon: Shield,
    color: "#ff6b00",
  },
  {
    title: "Design That Makes an Impact",
    description: "Our designs are intuitive, visually engaging, and user-focused, helping your brand stand out while delivering smooth and meaningful experiences to users.",
    icon: Palette,
    color: "#ff6b00",
    reverse: true,
  },
  {
    title: "Tailored Solutions",
    description: "Every solution is carefully crafted to fit your unique goals, delivering a product that aligns perfectly with your vision, workflow, and long-term objectives.",
    icon: Puzzle,
    color: "#ff6b00",
  },
  {
    title: "On-Time Delivery",
    description: "We follow a structured and efficient workflow, ensuring high-quality results are delivered on schedule without compromising attention to detail or precision.",
    icon: Clock,
    color: "#ff6b00",
    reverse: true,
  },
  {
    title: "Clear Communication",
    description: "We keep every step transparent and easy to understand, ensuring you are informed, confident, and aligned with your project goals throughout the process.",
    icon: MessageSquare,
    color: "#ff6b00",
  },
  {
    title: "Long-Term Support",
    description: "Our partnership continues after launch with ongoing updates, improvements, and support, keeping your product strong, reliable, and ready for future growth.",
    icon: Headphones,
    color: "#ff6b00",
    reverse: true,
  },
];

const WhyUsSection = () => {
  return (
    <section id="company" className="py-12 md:py-32 px-4 md:px-8 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          className="text-center mb-10 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
        >
          {/* FIX: Reduced size (text-5xl) and weight (semibold) */}
          <h2 className="text-3xl md:text-5xl font-semibold text-[#242424] mb-4 leading-tight">
            Why People Love <span className="text-[#ff6b00]">Working With Us</span>
          </h2>
          <p className="text-sm md:text-[20px] text-[#676565] max-w-[996px] mx-auto leading-relaxed px-2">
            What sets us apart is how we{" "}
            <span className="text-[#ff6b00]">bring vision and execution together</span>. We craft ideas with imagination, refine them with expertise, and deliver results that truly stand out.
          </p>
        </motion.div>

        <div className="space-y-6 md:space-y-12">
          {reasons.map((reason, index) => (
            <ReasonCard key={reason.title} reason={reason} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;