import React from "react";
import { motion } from "framer-motion";

const CertCard = ({ cert, index, imageSrc }) => {
  return (
    <motion.div
      className="bg-white rounded-[16px] shadow-[0px_4px_10px_1px_#ededed] p-10 flex flex-col items-center text-center cursor-pointer"
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{
        y: -10,
        scale: 1.05,
        boxShadow: "0px 10px 30px 5px rgba(255,107,0,0.2)",
      }}
    >
      <motion.div
        className="h-[100px] mb-6"
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ duration: 0.3 }}
      >
        <img src={imageSrc} alt={cert.name} className="h-full w-auto object-contain" />
      </motion.div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{cert.name}</h3>
      <p className="text-[#575757] text-[14px]">{cert.description}</p>
    </motion.div>
  );
};

export default CertCard;
