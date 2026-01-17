import React from 'react';
import ReactDOM from "react-dom"; 
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaRobot } from 'react-icons/fa'; 
import './Careers.css';

const Careers = () => {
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

  const reasons = [
    {
      id: "I",
      title: "Grow With Real Impact",
      desc: "Work on meaningful projects that solve real-world problems while continuously improving your technical and creative skills."
    },
    {
      id: "II",
      title: "Collaborative and Supportive Culture",
      desc: "Join a team that values open communication, teamwork, and respect, where every idea has a voice."
    },
    {
      id: "III",
      title: "Flexibility That Respects Your Life",
      desc: "Enjoy a healthy balance with flexible work arrangements that help you stay productive and motivated."
    }
  ];

  const jobs = [
    {
      title: "Intern Software Engineer",
      experience: "0-1 Yr Experience",
      type: "Work from Home",
      desc: "Build and maintain modern web applications while learning from experienced engineers."
    },
    {
      title: "Frontend Developer (React / Next.js)",
      experience: "1-2 Yr Experience",
      type: "Work from Home",
      desc: "Create high-performance user interfaces using modern frontend technologies."
    }
  ];

  // Images for the gallery (Exactly 5 images)
  const galleryImages = [
    "/Careers/c1.png", // 1. Left (Low)
    "/Careers/c2.jpg", // 2. Left-Center (High/Tall)
    "/Careers/c3.png", // 3. Center (Lowest/Small)
    "/Careers/c4.png", // 4. Right-Center (High/Square)
    "/Careers/c5.png"  // 5. Right (Low)
  ];

  const scrollToPositions = () => {
    const section = document.getElementById('open-positions');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navigateToPortfolio = () => {
    navigate('/'); 
    let attempts = 0;
    const intervalId = setInterval(() => {
      const section = document.getElementById('portfolio');
      attempts++;
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        clearInterval(intervalId);
      } else if (attempts >= 20) {
        clearInterval(intervalId);
      }
    }, 100);
  };

  const handleApplyClick = (jobTitle) => {
    navigate('/apply', { state: { jobTitle: jobTitle } });
  };

  // Animation variant for images
  const imageAnim = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.6 }
    })
  };

  return (
    <main className="careers-page w-full bg-white pb-20 overflow-x-hidden font-poppins text-gray-900">
      
      {/* 1. HERO SECTION */}
      <section className="font-poppins relative w-full min-h-[100dvh] bg-white overflow-hidden flex items-center justify-center px-6">
        <div className="max-w-4xl text-center relative z-10 mt-10 md:mt-0">
          <motion.h1 
            className="text-4xl sm:text-5xl md:text-6xl font-semibold text-gray-900 leading-[1.1] md:leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Let’s Grow {" "}
            <br className="md:hidden" />
            <motion.span 
              className="text-orange-500 inline-block mt-1 md:mt-0"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Together
            </motion.span>
          </motion.h1>
          
          <motion.p 
            className="mt-6 md:mt-5 text-gray-600 text-base sm:text-lg max-w-xs sm:max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Discover a workplace that encourages learning, supports innovation, and celebrates teamwork at every step.
          </motion.p>

          <motion.div 
            className="mt-8 md:mt-7 flex flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <motion.button 
              onClick={navigateToPortfolio}
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2.5 md:py-2 rounded-sm border border-orange-500 text-orange-500 hover:bg-orange-50 transition text-sm md:text-base font-medium"
            >
              Our Works
            </motion.button>

            <motion.button 
              onClick={scrollToPositions}
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2.5 md:py-2 rounded-sm bg-orange-500 text-white hover:bg-orange-600 transition shadow-md text-sm md:text-base font-medium"
            >
              Available Positions
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* 2. IMAGE GALLERY SECTION (EXACT LAYOUT) */}
      <section className="max-w-[95rem] mx-auto px-6 mb-20 md:mb-40 mt-0 md:mt-16">
        
        {/* --- MOBILE VIEW (Simple Grid) --- */}
        <div className="block md:hidden grid grid-cols-2 gap-4">
          {galleryImages.map((src, index) => (
            <motion.div 
              key={`mob-${index}`}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={imageAnim}
              whileHover={{ scale: 1.02 }}
              className={`w-full bg-gray-200 rounded-2xl overflow-hidden shadow-md ${index === 2 ? 'col-span-2 h-32' : 'h-40'}`}
            >
              <img src={src} alt={`Team ${index + 1}`} className="w-full h-full object-cover" />
            </motion.div>
          ))}
        </div>

        {/* --- DESKTOP VIEW (Exact "Wave" Positioning) --- */}
        <div className="hidden md:flex flex-row items-center justify-center gap-6 h-[500px]">
           
           {/* Image 1: Left - Square, Low */}
           <motion.div 
             custom={0} initial="hidden" whileInView="visible" variants={imageAnim} 
             className="w-56 h-56 bg-gray-200 rounded-[24px] overflow-hidden shadow-lg translate-y-20 hover:scale-105 transition-transform duration-500"
           >
             <img src={galleryImages[0]} alt="Team 1" className="w-full h-full object-cover" />
           </motion.div>

           {/* Image 2: Mid-Left - Tall, High */}
           <motion.div 
             custom={1} initial="hidden" whileInView="visible" variants={imageAnim} 
             className="w-72 h-96 bg-gray-200 rounded-[24px] overflow-hidden shadow-xl -translate-y-12 hover:scale-105 transition-transform duration-500"
           >
             <img src={galleryImages[1]} alt="Team 2" className="w-full h-full object-cover" />
           </motion.div>

           {/* Image 3: Center - Short/Wide, Very Low */}
           <motion.div 
             custom={2} initial="hidden" whileInView="visible" variants={imageAnim} 
             className="w-80 h-52 bg-gray-200 rounded-[24px] overflow-hidden shadow-lg translate-y-32 hover:scale-105 transition-transform duration-500"
           >
             <img src={galleryImages[2]} alt="Team 3" className="w-full h-full object-cover" />
           </motion.div>

           {/* Image 4: Mid-Right - Large Square, High */}
           <motion.div 
             custom={3} initial="hidden" whileInView="visible" variants={imageAnim} 
             className="w-80 h-80 bg-gray-200 rounded-[24px] overflow-hidden shadow-xl -translate-y-8 hover:scale-105 transition-transform duration-500"
           >
             <img src={galleryImages[3]} alt="Team 4" className="w-full h-full object-cover" />
           </motion.div>

           {/* Image 5: Right - Square, Low */}
           <motion.div 
             custom={4} initial="hidden" whileInView="visible" variants={imageAnim} 
             className="w-60 h-60 bg-gray-200 rounded-[24px] overflow-hidden shadow-lg translate-y-16 hover:scale-105 transition-transform duration-500"
           >
             <img src={galleryImages[4]} alt="Team 5" className="w-full h-full object-cover" />
           </motion.div>

        </div>
      </section>

      {/* 3. WHY WORK HERE */}
      <section className="max-w-6xl mx-auto px-6 mb-20 md:mb-28">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-medium text-[#242424]">
            Why You’ll <span className="text-[#FF6B00]">Love Working Here</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {reasons.map((item, idx) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_30px_rgba(255,107,0,0.1)] transition-all group"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]"></div>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#FF6B00] text-white flex items-center justify-center text-xs font-bold">
                  {item.id}
                </div>
              </div>
              <h3 className="text-xl font-medium text-[#242424] mb-4 group-hover:text-[#FF6B00] transition-colors">{item.title}</h3>
              <p className="text-[#696969] text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. JOIN OUR TEAM (Job Cards) */}
      <section id="open-positions" className="max-w-5xl mx-auto px-6 mb-20 md:mb-28 scroll-mt-28">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-medium text-[#242424]">Join Our Team</h2>
          <p className="text-[#696969] mt-4 text-sm md:text-base">Looking for your next challenge? Discover how you can be part of our growth.</p>
        </div>

        <div className="space-y-6">
          {jobs.map((job, index) => (
            <motion.div 
              key={index}
              whileHover={{ scale: 1.02, backgroundColor: "#ffffff", borderColor: "#FF6B00" }}
              transition={{ duration: 0.2 }}
              className="flex flex-col md:flex-row items-start md:items-center gap-4 px-6 py-6 md:px-8 md:py-6 bg-gray-50 rounded-3xl border border-gray-200 cursor-pointer shadow-sm hover:shadow-lg"
            >
              <div className="w-full md:w-1/4 md:border-r border-gray-300 flex flex-row md:flex-col justify-between md:justify-start items-center md:items-start text-left">
                <span className="text-base font-semibold text-gray-900">{job.experience}</span>
                <span className="text-sm text-gray-500 mt-0 md:mt-1">{job.type}</span>
              </div>
              
              <div className="flex-1 md:pl-6 w-full">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-[#27C93F] shrink-0"></div>
                  <h3 className="text-lg md:text-xl font-medium text-[#242424]">{job.title}</h3>
                </div>
                <p className="text-sm text-[#696969] leading-relaxed text-left">{job.desc}</p>
              </div>

              <button 
                onClick={(e) => {
                  e.stopPropagation(); // Prevent triggering card click if card has one
                  handleApplyClick(job.title);
                }} 
                className="w-full md:w-auto shrink-0 px-6 py-2.5 rounded-full border border-[#FF6B00] text-[#FF6B00] font-medium hover:bg-[#FF6B00] hover:text-white transition-all flex items-center justify-center gap-2 mt-2 md:mt-0"
              >
                Apply Now 
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- RENDER PORTAL --- */}
      {ReactDOM.createPortal(FloatingChatButton, document.body)}

    </main>
  );
};

export default Careers;