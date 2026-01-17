import React, { useRef, useState } from "react";
import "./ContactSection.css";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser"; 

export default function ContactSection() {
  const form = useRef(); 
  const [isSending, setIsSending] = useState(false);
  const [modalStatus, setModalStatus] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,      // Shared Service ID
        import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID, // Contact Template
        form.current, 
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY } // Shared Public Key
      )
      .then(
        () => {
          setIsSending(false);
          setModalStatus("success");
          e.target.reset(); 
        },
        (error) => {
          console.error("FAILED...", error.text);
          setIsSending(false);
          setModalStatus("error");
        }
      );
  };

  const closeModal = () => setModalStatus(null);

  return (
    <main className="contact-page-container">
      <AnimatePresence>
        {modalStatus && (
          <div className="modal-overlay" onClick={closeModal}>
            <motion.div 
              className="modal-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={`modal-icon ${modalStatus}`}>
                {modalStatus === "success" ? "✓" : "!"}
              </div>
              <h3>{modalStatus === "success" ? "Message Sent!" : "Oops!"}</h3>
              <p>
                {modalStatus === "success" 
                  ? "Thank you for reaching out. We will get back to you shortly." 
                  : "Something went wrong. Please try again later."}
              </p>
              <button className="submit-btn" onClick={closeModal}>
                {modalStatus === "success" ? "Great" : "Close"}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <motion.div
        className="contact-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="title">Ready to <span>Work Together?</span></h1>
        <p className="subtitle">Every <span>great project begins with a simple message.</span> Let us know what you have in mind...</p>

        <form ref={form} onSubmit={sendEmail} className="contact-form">
          <div className="row">
            <input type="text" name="user_name" placeholder="Your Name" required className="contact-input" />
            <input type="email" name="user_email" placeholder="Email Address" required className="contact-input" />
          </div>
          <div className="row">
            <input type="text" name="user_phone" placeholder="Phone Number (optional)" className="contact-input" />
            <input type="text" name="user_company" placeholder="Company (optional)" className="contact-input" />
          </div>
          <textarea name="message" placeholder="Message" rows={4} required className="contact-textarea"></textarea>
          <button type="submit" className="submit-btn" disabled={isSending}>
            {isSending ? "Sending..." : "Let’s Connect"}
          </button>
        </form>

        <div className="info-section">
          <div className="info-content-centered">
            <h2>We are always happy<br />to assist you</h2>
            <p className="availability">
              Our team is available Monday to Friday from 8:00 AM to 10:00 PM IST
              (9:30 PM to 11:30 AM EST) to assist you with inquiries.
            </p>
          </div>
        </div>
      </motion.div>
    </main>
  );
}