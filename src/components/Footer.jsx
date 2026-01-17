import React from "react";
import { useState } from 'react';
import { Link } from "react-router-dom"; // IMPORTED Link
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaLinkedinIn, FaFacebookF, FaInstagram } from "react-icons/fa";
import { PentarixLogo } from "../assets/svgpathForPentarixLogo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // 1. Defined standard routes for Quick Links
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Company", path: "/company" },
    { name: "Careers", path: "/careers" }, 
  ];

  // 2. Defined routes for Services (pointing to main services page for now)
  const serviceLinks = [
    "Web Development",
    "Mobile Apps",
    "Custom Software",
    "AI & Automation",
    "E-commerce Platforms",
  ];

  const socials = [
    { icon: <FaFacebookF size={14} />, link: "https://www.facebook.com/share/1EGUyULD9T/", key: "fb" },
    { icon: <FaInstagram size={14} />, link: "https://www.instagram.com/pentarix_labs?igsh=MXQyZGNmdG93bTJjbQ==", key: "ig" },
    { icon: <FaLinkedinIn size={14} />, link: "https://www.linkedin.com/search/results/all/?heroEntityKey=urn%3Ali%3Aorganization%3A108100074&keywords=Pentarix&origin=ENTITY_SEARCH_HOME_HISTORY&sid=k*X", key: "li" },
  ];

  // Helper to scroll to top when a link is clicked
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const [email, setEmail] = useState('');

  return (
    <footer
      className="w-full text-gray-300 px-6 md:px-12 xl:px-16 py-12 md:py-16"
      style={{ background: "#242424" }}
    >
      {/* --- Newsletter Section --- */}
      <motion.div
        className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-12 gap-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-xl md:text-2xl font-semibold text-white max-w-md leading-snug">
          Join our newsletter to keep up to date with us!
        </h2>

        <div className="flex flex-col sm:flex-row bg-[#1A1A1A] rounded-lg overflow-hidden w-full lg:w-auto border border-gray-700/30">
          <div className="flex items-center px-4 py-3 sm:py-0 text-gray-400 border-b sm:border-b-0 sm:border-r border-gray-700/30 sm:bg-transparent bg-[#2a2a2a]">
            <Mail size={18} />
          </div>
          <input
            type="email"
            placeholder="Enter Your Email"
            value={email}                                 
            onChange={(e) => setEmail(e.target.value)}
            className="bg-transparent outline-none text-sm w-full px-4 py-3 text-white placeholder-gray-500"
          />
          <motion.button
            onClick={() => setEmail('')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="bg-white text-black text-sm font-bold px-6 py-3 hover:bg-gray-200 transition-colors shrink-0"
          >
            Subscribe
          </motion.button>
        </div>
      </motion.div>

      {/* --- Main Content Grid --- */}
      <div className="border-t border-gray-700/40 pt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-8 gap-y-12">
        
        {/* Column 1: Logo & Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-start"
        >
          <motion.div whileHover={{ scale: 1.02 }} className="flex items-center gap-2 mb-4 cursor-default">
            <PentarixLogo className="w-8 h-8 md:w-10 md:h-10" />
            <h1 className="text-white tracking-[0.15em] md:tracking-[0.25em] font-bold text-2xl md:text-3xl xl:text-4xl">
              PENTARIX
            </h1>
          </motion.div>
          <p className="text-sm text-gray-400 leading-relaxed md:max-w-sm">
            Dedicated to creating modern, user-centered digital experiences that
            elevate your brand.
          </p>
        </motion.div>

        {/* Column 2: Quick Links (NOW CLICKABLE) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h3 className="text-white font-semibold mb-4 text-lg">Quick Links</h3>
          <ul className="text-sm flex flex-col gap-3 text-gray-400">
            {quickLinks.map((item) => (
              <motion.li
                key={item.name}
                whileHover={{ x: 6, color: "#FFFFFF" }}
                className="w-max transition-colors"
              >
                {/* Wrapped in Link */}
                <Link to={item.path} onClick={handleScrollTop}>
                  {item.name}
                </Link>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Column 3: Services (Also made clickable) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-white font-semibold mb-4 text-lg">Services</h3>
          <ul className="text-sm flex flex-col gap-3 text-gray-400">
            {serviceLinks.map((service) => (
              <motion.li
                key={service}
                whileHover={{ x: 6, color: "#FFFFFF" }}
                className="w-max transition-colors"
              >
                {/* Pointing to services page */}
                <Link to="/services" onClick={handleScrollTop}>
                  {service}
                </Link>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Column 4: Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="text-white font-semibold mb-4 text-lg">Contact</h3>
          <ul className="text-sm flex flex-col gap-4 text-gray-400">
            <motion.li className="group flex items-start gap-3 cursor-pointer" whileHover={{ x: 6 }}>
              <Mail size={18} className="text-orange-500 mt-0.5 transition-colors group-hover:text-white shrink-0" />
              <span className="break-all">pentarixlabs@gmail.com</span>
            </motion.li>
            <motion.li className="group flex items-start gap-3 cursor-pointer" whileHover={{ x: 6 }}>
              <Phone size={18} className="text-orange-500 mt-0.5 transition-colors group-hover:text-white shrink-0" />
              <span>070 723 3731 | 075 135 2570</span>
            </motion.li>
            <motion.li className="group flex items-start gap-3 cursor-pointer" whileHover={{ x: 6 }}>
              <MapPin size={18} className="text-orange-500 mt-0.5 transition-colors group-hover:text-white shrink-0" />
              <span>Kalutara North, Kalutara, Sri Lanka</span>
            </motion.li>
          </ul>
        </motion.div>
      </div>

      {/* --- Bottom Footer Bar --- */}
      <motion.div
        className="border-t border-gray-700/40 mt-16 pt-8 flex flex-col-reverse md:flex-row md:items-center md:justify-between text-sm text-gray-500 gap-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <p className="text-center md:text-left text-gray-400">
          © {currentYear} Pentarix Pvt Ltd. All Rights Reserved.
        </p>

        <div className="flex items-center justify-center gap-4">
          {socials.map((social) => (
            <motion.a
              key={social.key}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ 
                y: -3, 
                borderColor: "#F66700", 
                color: "#F66700" 
              }}
              className="w-9 h-9 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 transition-all duration-300"
            >
              {social.icon}
            </motion.a>
          ))}
        </div>
      </motion.div>
    </footer>
  );
}