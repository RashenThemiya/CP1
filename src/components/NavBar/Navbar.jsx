import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { PentarixLogo } from "../../assets/svgpathForPentarixLogo";

const Navbar = () => {
  const { scrollY } = useScroll();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // --- DESKTOP ANIMATION LOGIC ---
  const pathBridge = "M 1006.61 0 C 902.385 0 928.656 105 847.558 105 L 159.056 105 C 77.9574 105 104.228 0 0 0 Z";
  const pathCapsule = "M 828.305 14 C 880 14 880 94 828.305 94 L 178.305 94 C 126 94 126 14 178.305 14 Z";
  const pathD = useTransform(scrollY, [0, 100], [pathBridge, pathCapsule]);

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    // FIX: Removed 'lg:bg-transparent' and 'lg:shadow-none'. 
    // Now it is 'bg-white' and 'shadow-sm' on ALL screens (Mobile & Desktop).
    <nav className="fixed top-0 left-0 w-full h-16 z-50 bg-white transition-colors duration-300">
      
      <div className="w-full h-full px-6 lg:px-10 flex items-center justify-between relative">

        {/* --- LEFT: LOGO --- */}
        <div className="flex items-center gap-2 shrink-0 relative z-50">
          <PentarixLogo className="w-7 h-7" />
          <span className="font-bold text-xl tracking-wider text-gray-900">
            PENTARIX
          </span>
        </div>

        {/* --- CENTER: DESKTOP ANIMATED MENU --- */}
        <div className="hidden lg:flex absolute left-0 right-0 top-0 justify-center pointer-events-none">
          <div className="relative w-full max-w-[600px] flex justify-center items-start pointer-events-auto">
            <svg
              viewBox="0 0 1006.61 108"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              width="100%"
              height="auto"
              preserveAspectRatio="xMidYMin meet"
              className="block overflow-visible"
            >
              <defs>
                <linearGradient id="curveGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#FDBA74" stopOpacity="0.5" />
                  <stop offset="20%" stopColor="#FDBA74" stopOpacity="0.75" />
                  <stop offset="50%" stopColor="#FDBA74" stopOpacity="1" />
                  <stop offset="80%" stopColor="#FDBA74" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="#FDBA74" stopOpacity="0.5" />
                </linearGradient>
              </defs>

              <motion.path
                d={pathD}
                fill="white"
                stroke="url(#curveGradient)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="absolute inset-0 flex items-center justify-center z-10 w-full">
              <div className="flex items-center justify-between w-[65%]">
                <NavLinks />
              </div>
            </div>
          </div>
        </div>

        {/* --- RIGHT: CTA BUTTON (Desktop Only) --- */}
        <div className="hidden lg:block shrink-0 relative z-20">
          <Link 
            to="/contact" 
            className="inline-block bg-orange-500 text-white px-5 py-2 rounded-full font-medium hover:bg-orange-600 transition text-sm cursor-pointer"
          >
           Let’s Talk
          </Link>
        </div>

        {/* --- MOBILE HAMBURGER BUTTON --- */}
        <button 
          onClick={toggleMenu}
          className="lg:hidden relative z-50 p-2 text-gray-800 focus:outline-none"
        >
          <div className="w-6 h-6 flex flex-col justify-center items-end gap-1.5">
             <motion.span 
               animate={isMobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
               className="block w-6 h-0.5 bg-gray-800 origin-center transition-transform"
             />
             <motion.span 
               animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
               className="block w-4 h-0.5 bg-gray-800 transition-opacity"
             />
             <motion.span 
               animate={isMobileMenuOpen ? { rotate: -45, y: -8, width: "24px" } : { rotate: 0, y: 0, width: "16px" }}
               className="block h-0.5 bg-gray-800 origin-center transition-transform"
             />
          </div>
        </button>

      </div>

      {/* --- MOBILE MENU DROPDOWN --- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-16 left-0 w-full bg-white shadow-xl border-t border-gray-100 lg:hidden z-40 flex flex-col p-6 gap-4"
          >
            <div className="flex flex-col gap-4 items-center">
                <NavLinks mobile onClick={closeMenu} />
            </div>

            <Link 
              to="/contact" 
              onClick={closeMenu}
              className="w-full text-center bg-orange-500 text-white py-3 rounded-xl font-medium hover:bg-orange-600 transition mt-2"
            >
              Let’s Talk
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  );
};

const NavLinks = ({ mobile = false, onClick }) => {
  const baseClasses = mobile 
    ? "text-lg font-medium py-2 block w-full text-center" 
    : "transition font-semibold text-sm lg:text-base whitespace-nowrap";

  const linkClasses = ({ isActive }) => 
    `${baseClasses} ${isActive ? 'text-orange-500' : 'text-gray-700 hover:text-orange-500'}`;

  return (
    <>
      <NavLink to="/" className={linkClasses} onClick={onClick}>Home</NavLink>
      <NavLink to="/services" className={linkClasses} onClick={onClick}>Services</NavLink>
      <NavLink to="/company" className={linkClasses} onClick={onClick}>Company</NavLink>
      <NavLink to="/careers" className={linkClasses} onClick={onClick}>Careers</NavLink>
    </>
  );
};

export default Navbar;