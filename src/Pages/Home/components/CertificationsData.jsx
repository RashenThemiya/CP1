import React from "react";
import { motion } from "framer-motion";
import CertCard from "../../../components/CertCard";
import hipaaImg from "../../../assets/ComplianceSection/hipaa.png";
import w3cImg from "../../../assets/ComplianceSection/w3c.png";
import gdprImg from "../../../assets/ComplianceSection/gdpr.png";
import pciImg from "../../../assets/ComplianceSection/pci.png";

const certifications = [
  { name: "HIPAA", description: "Secure handling of sensitive healthcare data." },
  { name: "WCAG", description: "Accessibility standards for an inclusive digital experience." },
  { name: "GDPR", description: "Strict data privacy and protection for EU users." },
  { name: "PCI DSS", description: "Secure processing of online payments and card data." },
];

const certImages = [hipaaImg, w3cImg, gdprImg, pciImg];

const QualitySection = () => {
  return (
    <section id="quality" className="py-16 md:py-32 px-6 md:px-8 bg-[#fafafa]">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          className="text-center mb-12 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
        >
          {/* FIX: Reduced size (text-5xl) and weight (semibold) */}
          <h2 className="text-3xl md:text-5xl font-semibold text-[#242424] mb-4">Quality. Security. Trust.</h2>
          <p className="text-base md:text-[20px] text-[#676565] max-w-[816px] mx-auto leading-relaxed">
            We follow <span className="text-[#ff6b00] font-medium">globally recognized standards</span> to ensure every product we build is reliable, secure, and delivered with uncompromising quality.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {certifications.map((cert, index) => (
            <CertCard key={cert.name} cert={cert} index={index} imageSrc={certImages[index]} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default QualitySection;