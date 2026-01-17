import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PentarixLogo } from "../../../assets/svgpathForPentarixLogo";

export default function CTASection() {
  return (
    // FIX: Reduced padding
    <section className="py-16 md:py-24 px-6 bg-white">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          className="relative rounded-2xl overflow-hidden"
          style={{
            background:
              "linear-gradient(90deg, #1f1f1f 0%, #2a2a2a 60%, #1a1a1a 100%)",
          }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* RIGHT LOGO CLUSTER */}
          {/* FIX: Moved and resized for mobile to prevent overlap with text */}
          <div className="absolute -right-10 md:right-10 top-1/2 -translate-y-1/2 opacity-30 md:opacity-100 scale-75 md:scale-100">
            <PentarixLogo
              width={180}
              height={180}
              className="text-[#ff6b00]"
            />
          </div>

          {/* CONTENT */}
          {/* FIX: Adjusted padding for mobile */}
          <div className="relative z-10 px-6 py-10 md:px-12 md:py-16 max-w-[700px]">
            <h2 className="text-white text-2xl md:text-4xl font-semibold mb-4">
              Your Next Project Begins Here
            </h2>

            <p className="text-gray-300 text-sm md:text-lg mb-8 leading-relaxed max-w-[90%] md:max-w-full">
              From design to development, we’re ready to bring your ideas to life
              with quality, speed, and creativity.
            </p>

            <Link 
              to="/contact" 
              className="inline-block bg-orange-500 text-white px-5 py-2 md:px-6 md:py-3 rounded-full font-medium hover:bg-orange-600 transition text-sm cursor-pointer"
            >
             Let’s Talk
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}