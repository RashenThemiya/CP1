import React from "react";
import { useState, useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { AnimatePresence } from "framer-motion";
import Preloader from "./components/Preloader";
import Home from "./Pages/Home/Home";
import Contact from "./Pages/Contact/Contact";
import Company from "./Pages/Company/Company";
import Services from "./Pages/Services/Services";
import Careers from "./Pages/Careers/Careers";
import Apply from "./Pages/Careers/Apply";
import Navbar from "./components/NavBar/Navbar";
import Footer from "./components/Footer";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate a loading time (e.g., 3 seconds)
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <Preloader key="loader"/>}
      </AnimatePresence>

      {!loading && (
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/company" element={<Company />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/apply" element={<Apply />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      )}
    </>
  );
}

export default App;
