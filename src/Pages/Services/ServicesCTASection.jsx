// src/Pages/Services/ServicesCTASection.jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PentarixLogo } from "../../assets/svgpathForPentarixLogo";

export default function ServicesCTASection() {
  return (
    // FIX: Reduced padding for mobile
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
          {/* RIGHT LOGO CLUSTER - Kept hidden on mobile to save space */}
          <div className="absolute right-10 top-1/2 -translate-y-1/2 hidden md:block">
            <PentarixLogo
              width={180}
              height={180}
              className="text-[#ff6b00]"
            />
          </div>

          {/* CONTENT */}
          <div className="relative z-10 px-6 py-10 md:px-12 md:py-16 max-w-[700px]">
            <h2 className="text-white text-2xl md:text-4xl font-semibold mb-4">
              Ready to Build Something Powerful
            </h2>

            <p className="text-gray-300 text-sm md:text-lg mb-8 leading-relaxed">
              Whether you have a clear plan or just an idea, our team is ready 
              to help you choose the right solution and bring it to life.
            </p>

            <Link 
              to="/contact" 
              className="inline-block bg-orange-500 text-white px-6 py-3 rounded-full font-medium hover:bg-orange-600 transition text-sm cursor-pointer"
            >
              Let’s Talk
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}