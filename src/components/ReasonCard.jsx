import React from "react";
import { motion } from "framer-motion";

const ReasonCard = ({ reason, index }) => {
  const Icon = reason.icon;

  return (
    <motion.div
      className="bg-white rounded-[16px] p-6 md:p-8 shadow-sm hover:shadow-xl transition-shadow"
      initial={{ opacity: 0, x: reason.reverse ? 50 : -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -5 }}
    >
      {/* FIX 1: Flex layout changes:
         - 'flex-col': Stacks vertically on mobile.
         - 'sm:flex-row': Switches to side-by-side on tablets/desktop.
         - 'md:flex-row-reverse': Applies the reverse logic ONLY on desktop.
      */}
      <div className={`flex flex-col sm:flex-row gap-5 items-center ${reason.reverse ? "md:flex-row-reverse" : ""}`}>
        
        {/* Icon Container */}
        <motion.div
          // FIX 2: Responsive Width/Height
          // Mobile: w-20 h-20 (80px) | Desktop: w-[111px]
          className="bg-[#e9e7e7] rounded-[12px] w-20 h-20 md:w-[111px] md:h-[111px] flex items-center justify-center shrink-0"
          whileHover={{ rotate: 360, scale: 1.1 }}
          transition={{ duration: 0.6 }}
        >
          {/* FIX 3: Responsive Icon Size via className instead of fixed size prop */}
          <Icon className="w-8 h-8 md:w-12 md:h-12" color={reason.color} strokeWidth={1.5} />
        </motion.div>

        {/* Text Container */}
        {/* FIX 4: Text Alignment 
            - Mobile: Centered text (looks better when stacked).
            - Desktop: Left align default, Right align if reversed.
        */}
        <div className={`flex-1 text-center sm:text-left ${reason.reverse ? "md:text-right" : ""}`}>
          <motion.h3
            // FIX 5: Responsive Font Size
            // Mobile: text-xl (20px) | Desktop: text-[24px]
            className="text-xl md:text-[24px] font-bold text-[#424242] mb-2 md:mb-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
          >
            {reason.title}
          </motion.h3>
          <motion.p
            // FIX 6: Responsive Description Font Size
            // Mobile: text-sm (14px) for readability | Desktop: text-[20px]
            className="text-sm md:text-[20px] text-[#676565] leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
          >
            {reason.description}
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
};

export default ReasonCard;