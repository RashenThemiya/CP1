import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom";
import { useNavigate } from 'react-router-dom';
import "./Company.css";
import { motion, AnimatePresence } from "framer-motion";
import { FaRobot } from 'react-icons/fa';
import { PentarixLogo } from "../../assets/svgpathForPentarixLogo";

const Company = () => {
  const navigate = useNavigate();

  // --- FLOATING BUTTON LOGIC ---
  const handleContactClick = () => {
    navigate('/contact');
  };

  const FloatingChatButton = (
    <div className="fixed bottom-6 right-6 md:hidden z-[9999]">
      <motion.button 
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        onClick={handleContactClick}
        className="w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center text-white shadow-2xl hover:bg-orange-600 transition active:scale-90"
      >
         <FaRobot size={28} />
      </motion.button>
    </div>
  );

  // --- FOUNDERS DATA ---
  const founders = [
    {
      id: 1,
      name: "Rashen Themiya",
      quote: "At Pentarix Labs, we believe great digital solutions are built on trust, collaboration, and a relentless focus on quality. By combining these values with modern technology, we create experiences that truly make an impact.",
      image: "/Founders/Rashen.png"
    },
    {
      id: 2,
      name: "Janaka Rathnayaka",
      quote: "Our mission is to bridge the gap between complex business needs and intuitive digital experiences. We focus on building tools that solve real-world problems efficiently.",
      image: "/Founders/Janaka.png"
    },
    {
      id: 3,
      name: "Kumudu Elkaduwa",
      quote: "Design and technology must go hand in hand. We ensure that every line of code serves the user experience and every design choice is rooted in functionality.",
      image: "/Founders/Kumudu.png"
    },
    {
      id: 4,
      name: "Pasindu Fernando",
      quote: "Scalability and security are at the heart of everything we build. We empower our clients by delivering robust solutions that grow alongside their business.",
      image: "/Founders/Pasindu.png"
    },
    {
      id: 5,
      name: "Lakshan Ranathunga",
      quote: "We don't just build products; we build partnerships. Our success is measured by the value and impact our digital solutions bring to our clients.",
      image: "/Founders/Lakshan.png"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % founders.length);
    }, 5000); 
    return () => clearInterval(timer);
  }, [founders.length]);

  const currentFounder = founders[currentIndex];

  return (
    <main className="company-page w-full bg-white pt-16 md:pt-0 pb-20 overflow-x-hidden font-poppins text-gray-900">
      
      {/* 1. HERO SECTION */}
      <section className="font-poppins relative w-full min-h-[100dvh] bg-white overflow-hidden flex items-center justify-center px-6">
        <div className="max-w-4xl text-center relative z-10 mt-10 md:mt-0">
          
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl font-semibold text-gray-900 leading-[1.1] md:leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Building{" "}
            <br className="md:hidden" />
            <motion.span
              // FIX 1: Changed mt-2 to mt-1 to match Home Page line spacing exactly
              className="text-orange-500 inline-block mt-1 md:mt-0"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Digital Solutions With Purpose
            </motion.span>
          </motion.h1>

          <motion.p
            // FIX 2: Added !text-base and sm:!text-lg (using !important)
            // This forces the font size to ignore the conflicting rules in Company.css
            className="mt-6 md:mt-5 text-gray-600 !text-base sm:!text-lg max-w-xs sm:max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            We’re a team of developers, designers, and problem-solvers focused on creating technology that truly works for people and businesses.
          </motion.p>

          {/* STATS SECTION */}
          <div className="mt-10 md:mt-12">
            <div className="max-w-4xl mx-auto px-4 md:px-0">
              <div className="grid grid-cols-3 gap-3 md:gap-6">
                
                {/* Card 1 */}
                <div className="bg-white rounded-xl shadow-[0_4px_15px_rgba(255,107,0,0.1)] py-3 px-2 flex flex-col items-center text-center border border-gray-50">
                  <span className="text-2xl md:text-4xl font-semibold text-[#FF6B00]">2+</span>
                  <span className="text-[10px] md:text-sm font-medium text-gray-600 mt-1 leading-tight">Years Exp.</span>
                </div>

                {/* Card 2 */}
                <div className="bg-white rounded-xl shadow-[0_4px_15px_rgba(255,107,0,0.1)] py-3 px-2 flex flex-col items-center text-center border border-gray-50">
                  <span className="text-2xl md:text-4xl font-semibold text-[#FF6B00]">10+</span>
                  <span className="text-[10px] md:text-sm font-medium text-gray-600 mt-1 leading-tight">Projects</span>
                </div>

                {/* Card 3 */}
                <div className="bg-white rounded-xl shadow-[0_4px_15px_rgba(255,107,0,0.1)] py-3 px-2 flex flex-col items-center text-center border border-gray-50">
                  <span className="text-2xl md:text-4xl font-semibold text-[#FF6B00]">10+</span>
                  <span className="text-[10px] md:text-sm font-medium text-gray-600 mt-1 leading-tight">Happy Clients</span>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. JOURNEY SECTION */}
      <section className="max-w-6xl mx-auto px-6 mb-20 md:mb-28">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-medium text-[#242424]">
            A Journey Shaped by <span className="text-[#FF6B00]">Purpose</span>
          </h2>
        </div>
        
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20">
          <div className="flex-1">
            <p className="text-sm md:text-base text-[#505050] text-justify md:text-left leading-relaxed font-normal">
              Pentarix Labs was founded with a simple belief that technology should be clear, reliable, and genuinely useful. We set out to move away from unnecessary complexity by focusing on real problems and building digital solutions that are easy to use, maintain, and scale. From the start, our approach has been about listening first, asking the right questions, and creating solutions that make sense both now and in the future.
              <br /><br />
              Today, we are a growing team of designers, developers, and problem-solvers who care deeply about quality and clarity. We work closely with clients across industries to turn ideas into well-crafted digital experiences, guided by trust, collaboration, and a commitment to doing things the right way.
            </p>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="w-[220px] md:w-[260px] flex flex-col items-center">
              <PentarixLogo width="100%" height="auto" className="text-[#FF6B00]" />
              <h3 className="w-full text-center mt-4 text-2xl md:text-3xl font-bold tracking-[0.38em] text-[#222831] uppercase ml-1.5">
                PENTARIX
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* 4. VISION & MISSION */}
      <section className="max-w-3xl mx-auto px-6 mb-20 md:mb-28">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-medium text-[#242424]">
            What Drives Us Forward
          </h2>
        </div>

        <div className="space-y-10 md:space-y-12">
          <div className="text-center">
            <h3 className="text-xl md:text-2xl font-medium text-[#FF6B00] mb-3">
              Our Vision
            </h3>
            <p className="text-sm md:text-base text-[#696969] font-normal leading-relaxed">
              To create digital experiences that are simple, reliable, and trusted, empowering businesses and people through thoughtfully built technology.
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-xl md:text-2xl font-medium text-[#FF6B00] mb-3">
              Our Mission
            </h3>
            <p className="text-sm md:text-base text-[#696969] font-normal leading-relaxed">
              Design and develop secure, scalable, and user-focused digital solutions by understanding real needs, using modern technologies, and working closely with our clients to deliver lasting value.
            </p>
          </div>
        </div>
      </section>

      {/* 5. FOUNDERS SECTION */}
      <section className="max-w-6xl mx-auto px-6 mb-20 md:mb-28">
        <div className="bg-[#181818] rounded-[32px] p-8 md:px-12 md:py-10 flex flex-col md:flex-row items-center gap-8 md:gap-16 relative overflow-hidden min-h-[420px] md:min-h-[350px]">
          
          {/* Left: Animated Image Area */}
          <div className="shrink-0 relative w-48 h-48 md:w-64 md:h-64 rounded-full md:rounded-3xl overflow-hidden bg-gray-900 border-2 border-orange-500 shadow-[0_0_20px_rgba(255,107,0,0.4)]">
            <AnimatePresence mode="wait">
              <motion.img 
                key={currentFounder.image}
                src={currentFounder.image} 
                alt={currentFounder.name} 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
          </div>

          {/* Right: Content Area */}
          <div className="flex-1 text-center md:text-left z-10">
            <h3 className="text-2xl md:text-3xl font-medium text-white mb-4">
              Meet Our Founders
            </h3>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentFounder.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.6 }}
              >
                <div className="mb-6">
                  <span className="text-[#FF6B00] text-4xl md:text-5xl font-serif leading-none block md:inline">“</span>
                  <p className="text-sm md:text-base font-normal text-[#F5F5F5] leading-relaxed mt-1">
                    {currentFounder.quote}
                  </p>
                </div>
                <div className="flex flex-col">
                  <span className="text-lg md:text-xl font-medium text-white">
                    {currentFounder.name}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 6. TEAM STRENGTH SECTION */}
      <section className="max-w-4xl mx-auto px-6 mb-20 text-center">
        <h2 className="text-3xl md:text-4xl font-medium text-[#242424] mb-8">
          Our People, Our Strength
        </h2>
        <p className="text-sm md:text-base text-[#696969] font-normal leading-loose">
          At Pentarix Labs, our greatest strength comes from our team of passionate designers, developers, and problem-solvers. We thrive on <span className="text-[#FF6B00] font-medium">collaboration, value every voice, and embrace flexibility</span> to adapt to diverse work environments. Guided by a commitment to continuous learning and excellence, we create digital solutions that are innovative, reliable, and built to last.
        </p>
        <p className="text-sm md:text-base text-[#696969] font-normal leading-loose mt-4">
          Beyond skills and technology, it’s our shared mindset that defines us. We approach every project with curiosity, care, and a focus on <span className="text-[#FF6B00] font-medium">delivering meaningful results</span>. Together, we turn ideas into experiences that make a real impact, building not just products, but lasting relationships with the clients we serve.
        </p>
      </section>

      {/* --- RENDER PORTAL --- */}
      {ReactDOM.createPortal(FloatingChatButton, document.body)}

    </main>
  );
};

export default Company;