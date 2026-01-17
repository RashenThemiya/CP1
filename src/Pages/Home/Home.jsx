import Hero from "./components/Hero";
//import Footer from "../../components/Footer";
import WhatWeDo from "./components/WhatWeDo";
//import Navbar from "../../components/NavBar/Navbar";
import QualitySection from "./components/CertificationsData";
import WhyUsSection from "./components/WhyUsSection";
import CTASection from "./components/CTASection";
import PortfolioSection from "./components/PortfolioSection";
import TestimonialsSection from "./components/TestimonialsSection";


export default function Home() {
  return (
    <>
{/* <Navbar /> */}
      <Hero />
      <WhatWeDo />
      <QualitySection />
      <WhyUsSection />
      <CTASection />
      <PortfolioSection />
      <TestimonialsSection />
      {/* <Footer /> */}
      
    </>
  );
}
