// src/Pages/Services/Services.jsx
import React from 'react';
import ReactDOM from "react-dom"; // IMPORTED for Portal
import { useNavigate } from 'react-router-dom'; // IMPORTED for navigation
import { motion } from 'framer-motion'; // IMPORTED for animation
import ServiceCard from '../../components/ServiceCard'; 
import './Services.css'; 

import ServicesHero from './ServicesHero'; 
import ServicesCTASection from './ServicesCTASection'; 

// Import Icons (Added FaRobot)
import { 
  FaGlobe, FaShoppingCart, FaMobileAlt, FaCloud, 
  FaBrain, FaCube, FaVrCardboard, FaLink, 
  FaChartLine, FaUsersCog, FaHeartbeat, FaTruck, 
  FaGraduationCap, FaHospital, FaBuilding, FaGamepad,
  FaRobot 
} from 'react-icons/fa';

const Services = () => {
  const navigate = useNavigate();
  
  const categories = [
    {
      title: "Digital Platforms & Applications",
      services: [
        { title: "Web Application Development", desc: "Modern, responsive, and performance-driven websites and web applications built to scale.", icon: FaGlobe },
        { title: "E-commerce Platform Development", desc: "Secure and conversion-focused online stores designed to grow your digital sales.", icon: FaShoppingCart },
        { title: "Mobile App Development", desc: "High-quality iOS and Android apps built for performance, usability, and engagement.", icon: FaMobileAlt },
        { title: "Cloud-Based System Development", desc: "Scalable and secure cloud solutions tailored for modern business operations.", icon: FaCloud },
      ]
    },
    {
      title: "Emerging & Immersive Technologies",
      services: [
        { title: "AI Solutions & Automation", desc: "Intelligent systems powered by AI and machine learning to automate and optimize workflows.", icon: FaBrain },
        { title: "Augmented Reality (AR) Solutions", desc: "Interactive AR experiences that blend digital content with the real world.", icon: FaCube },
        { title: "Virtual Reality (VR) Applications", desc: "Immersive VR environments crafted for training, simulations, and engagement.", icon: FaVrCardboard },
        { title: "Blockchain Application Development", desc: "Secure and transparent blockchain-based solutions for decentralized systems.", icon: FaLink },
      ]
    },
    {
      title: "Enterprise & Business Systems",
      services: [
        { title: "ERP System Development", desc: "Custom enterprise resource planning systems to streamline operations and data flow.", icon: FaChartLine },
        { title: "CRM System Development", desc: "Smart customer relationship platforms designed to improve engagement and retention.", icon: FaUsersCog },
        { title: "HR & Payroll Software", desc: "Reliable HR and payroll systems that simplify workforce management and compliance.", icon: FaHeartbeat },
        { title: "Logistics & Fleet Management", desc: "End-to-end solutions for tracking, managing, and optimizing transportation operations.", icon: FaTruck },
      ]
    },
    {
      title: "Industry-Specific Solutions",
      services: [
        { title: "Learning Management Systems", desc: "Scalable digital learning platforms built for training, education, and growth.", icon: FaGraduationCap },
        { title: "Healthcare Management Systems", desc: "Secure hospital and clinic management solutions that support efficient patient care.", icon: FaHospital },
        { title: "Real Estate Management Systems", desc: "Property management platforms that simplify listings, sales, and operations.", icon: FaBuilding },
        { title: "Game Development", desc: "Engaging and interactive games built with modern engines and creative design.", icon: FaGamepad },
      ]
    }
  ];

  // --- FLOATING BUTTON LOGIC ---
  const handleContactClick = () => {
    navigate('/contact');
  };

  // We define the button JSX here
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

  return (
    <div>
      <ServicesHero />

      <div className="services-page-container">
        
        {/* Main Header */}
        <div className="main-header">
          <h2 className="text-3xl md:text-4xl font-medium text-[#242424]">Solutions We Deliver</h2>
          <p>Every service we offer is <span className="highlight">built with purpose</span>, combining innovation, performance, and security to create lasting value.</p>
        </div>

        {/* Categories Loop */}
        <div className="services-wrapper">
          {categories.map((cat, index) => (
            <React.Fragment key={index}>
              
              <div className="category-group">
                <h3 className="category-title">{cat.title}</h3>
                <div className="services-grid">
                  {cat.services.map((service, sIndex) => (
                    <ServiceCard 
                      key={sIndex}
                      title={service.title}
                      description={service.desc}
                      icon={service.icon}
                      align={sIndex % 2 === 0 ? 'left' : 'right'}
                    />
                  ))}
                </div>
              </div>

              {/* Insert CTA between 2nd and 3rd category (Index 1) */}
              {index === 1 && (
                 <div className="services-cta-wrapper mb-20">
                    <ServicesCTASection />
                 </div>
              )}

            </React.Fragment>
          ))}
        </div>
      </div>

      {/* --- RENDER PORTAL --- 
          This places the button at the very end of the <body> tag, 
          guaranteeing it sits on top of everything and never scrolls away. 
      */}
      {ReactDOM.createPortal(FloatingChatButton, document.body)}

    </div>
  );
};

export default Services;