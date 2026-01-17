import { motion } from "framer-motion";
import { useState } from "react";
import { Star } from "lucide-react";
import svgPathsForTestimonials from "../../../assets/svgPathForTestimonials";

const testimonials = [
  {
    name: "Cristy Wijerathna",
    role: "Manager, Dambulla Dedicted Economic Center",
    rating: 5,
    text: "Working with this team has been transformative. They delivered a complex system ahead of schedule with exceptional quality. Their attention to detail and proactive communication made the entire process seamless."
  },
  {
    name: "Krishantha Lakshman",
    role: "Owner, Scenic Cottage Sigiriya",
    rating: 5,
    text: "Outstanding work! The team brought our vision to life with precision and creativity. Their technical expertise combined with excellent project management resulted in a product that exceeded our expectations."
  },
];

export default function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const testimonial = testimonials[currentTestimonial];

  return (
    <section id="testimonials" className="py-16 md:py-32 px-6 md:px-8 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto">

        {/* Section Title */}
        <motion.div
          className="text-center mb-12 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
        >
          {/* FIX: Reduced size (text-5xl) and weight (semibold) */}
          <h2 className="text-3xl md:text-5xl font-semibold text-[#242424] mb-4">Voices That Matter</h2>
          <p className="text-base md:text-[20px] text-[#676565] max-w-[888px] mx-auto leading-relaxed">
            Hear from the clients whose ideas we've brought to life. Their experiences reflect the <span className="text-[#ff6b00]">trust and quality</span> behind our work.
          </p>
        </motion.div>

        <motion.div
          className="relative bg-white rounded-[16px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] p-8 md:p-16 max-w-[900px] mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="absolute -top-4 -right-4 w-[100px] h-[88px] md:-top-8 md:-right-8 md:w-[175px] md:h-[154px] rotate-180"
            initial={{ opacity: 0, scale: 0.8, rotate: 180 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 180 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 175 154">
              <path clipRule="evenodd" d={svgPathsForTestimonials.p31ec6e00} fill="#FF6B00" fillRule="evenodd" />
            </svg>
          </motion.div>

          <motion.div
            className="flex gap-2 mb-6 md:mb-8 justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {[...Array(testimonial.rating)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.3, delay: 0.4 + i * 0.1 }}
              >
                <Star size={24} className="md:w-8 md:h-8" fill="#F7871B" stroke="#F7871B" />
              </motion.div>
            ))}
          </motion.div>

          <motion.p
            className="text-base md:text-[20px] text-[dimgrey] leading-relaxed md:leading-[1.8] text-center mb-8 md:mb-12"
            key={`text-${currentTestimonial}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            "{testimonial.text}"
          </motion.p>

          <motion.div
            className="text-center border-t-2 border-[#CAC7C7] pt-6"
            key={`author-${currentTestimonial}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <h4 className="text-2xl md:text-[40px] text-[#656565] mb-2 font-bold">{testimonial.name}</h4>
            <p className="text-sm md:text-[20px] text-[#474646]">{testimonial.role}</p>
          </motion.div>

          <div className="flex justify-center gap-3 mt-6 md:mt-8">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                className={`rounded-full transition-all ${
                  index === currentTestimonial ? 'w-[14px] h-[14px] md:w-[17px] md:h-[17px] bg-[#ff6b00]' : 'w-[10px] h-[10px] md:w-[13px] md:h-[13px] bg-[#d9d9d9]'
                }`}
                onClick={() => setCurrentTestimonial(index)}
                whileHover={{ scale: 1.3 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}