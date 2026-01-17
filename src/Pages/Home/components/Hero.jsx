import React from "react";
import ReactDOM from "react-dom";
import { motion } from "framer-motion";
import { FaLinkedinIn, FaFacebookF, FaInstagram, FaRobot } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import WaveBackground from "../../../components/WaveBackground";

const Hero = () => {
  const navigate = useNavigate();

  const scrollToPortfolio = () => {
    const section = document.getElementById('portfolio');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactClick = () => {
    navigate('/contact');
  };

  // --- FLOATING BUTTON (PORTAL) ---
  const FloatingChatButton = (
    <div className="fixed bottom-6 right-6 md:hidden z-[9999]">
      <motion.button 
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        onClick={handleContactClick}
        // Added shadow-2xl for better separation
        className="w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center text-white shadow-2xl hover:bg-orange-600 transition active:scale-90"
      >
         <FaRobot size={28} />
      </motion.button>
    </div>
  );

  return (
    // FIX 1: max-w-[100vw] and overflow-hidden strictly cut off any horizontal overflow
    <section className="font-poppins relative w-full max-w-[100vw] min-h-[100dvh] flex items-center justify-center px-6 overflow-hidden">
      
      {/* Background */}
      <WaveBackground />

      {/* Main Content */}
      <div className="max-w-4xl text-center relative z-10 mt-10 md:mt-0">
        <motion.h1
          // FIX 2: Adjusted line-height and break-words to prevent text overflow
          className="text-4xl sm:text-5xl md:text-6xl font-semibold text-gray-900 leading-tight break-words"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Crafting{" "}
          <br className="md:hidden" />
          <motion.span
            className="text-orange-500 inline-block mt-1 md:mt-0"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Digital Excellence
          </motion.span>
        </motion.h1>

        <motion.p
          className="mt-6 md:mt-5 text-gray-600 text-base sm:text-lg max-w-xs sm:max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          We transform your vision into powerful, scalable solutions. From web
          development to AI integration, Pentarix delivers precision-built
          technology that drives your business forward.
        </motion.p>

        <motion.div
          className="mt-8 md:mt-7 flex flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <motion.button
            onClick={scrollToPortfolio}
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2.5 md:py-2 rounded-sm border border-orange-500 text-orange-500 hover:bg-orange-50 transition text-sm md:text-base font-medium"
          >
            Our Works
          </motion.button>

          <motion.button
            onClick={handleContactClick}
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2.5 md:py-2 rounded-sm bg-orange-500 text-white hover:bg-orange-600 transition shadow-md text-sm md:text-base font-medium"
          >
            Contact Us
          </motion.button>
        </motion.div>
      </div>

      {/* --- SIDE SOCIAL ICONS (DESKTOP) --- */}
      <motion.div
        className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 flex-col gap-4"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        {[
          { Icon: FaLinkedinIn, url: 'https://www.linkedin.com/search/results/all/?heroEntityKey=urn%3Ali%3Aorganization%3A108100074&keywords=Pentarix&origin=ENTITY_SEARCH_HOME_HISTORY&sid=k*X' },
          { Icon: FaFacebookF, url: 'https://www.facebook.com/share/1EGUyULD9T/' },
          { Icon: FaInstagram, url: 'https://www.instagram.com/pentarix_labs?igsh=MXQyZGNmdG93bTJjbQ==' }
        ].map(({ Icon, url }, i) => (
          <motion.a
            key={i}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.15, y: -3 }}
            className="p-2 border border-orange-300 rounded-full text-orange-600 hover:bg-orange-50 cursor-pointer block"
          >
            <Icon />
          </motion.a>
        ))}
      </motion.div>

      {/* --- RENDER PORTAL --- */}
      {ReactDOM.createPortal(FloatingChatButton, document.body)}

    </section>
  );
};

export default Hero;