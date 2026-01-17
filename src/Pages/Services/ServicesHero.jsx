// src/Pages/Services/ServicesHero.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const ServicesHero = () => {
  const navigate = useNavigate();

  // Function: Navigate to Home -> Wait for Mount -> Scroll to Portfolio
  const navigateToPortfolio = () => {
    navigate('/'); 
    
    // We use a small timeout to ensure the Home page has finished mounting 
    // before we try to find the element ID.
    setTimeout(() => {
      const section = document.getElementById('portfolio');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    // Used min-h-[100dvh] to match Home Hero mobile responsiveness
    <section className="font-poppins relative w-full min-h-[100dvh] bg-white overflow-hidden flex items-center justify-center px-6">
      
      <div className="max-w-4xl text-center relative z-10 mt-10 md:mt-0">
        
        {/* Title */}
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl font-semibold text-gray-900 leading-[1.1] md:leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          We Build {" "}
          <motion.span
            className="text-orange-500 inline-block mt-1 md:mt-0"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Digital Experiences That Work
          </motion.span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="mt-6 md:mt-5 text-gray-600 text-base sm:text-lg max-w-xs sm:max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Discover the services that help ideas grow into powerful digital products. 
          Whether you need design, development, or strategy, we bring it all together 
          with clarity and care.
        </motion.p>

        {/* Buttons - EXACT STYLE MATCH TO HOME HERO */}
        <motion.div
          className="mt-8 md:mt-7 flex flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          {/* Button 1: Our Works (Navigates to Home #portfolio) */}
          <motion.button
            onClick={navigateToPortfolio}
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2.5 md:py-2 rounded-sm border border-orange-500 text-orange-500 hover:bg-orange-50 transition text-sm md:text-base font-medium"
          >
            Our Works
          </motion.button>

          {/* Button 2: Contact Us */}
          <Link to="/contact">
            <motion.button
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2.5 md:py-2 rounded-sm bg-orange-500 text-white hover:bg-orange-600 transition shadow-md text-sm md:text-base font-medium"
            >
              Contact Us
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesHero;