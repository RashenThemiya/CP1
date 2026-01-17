import React, { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Apply.css";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";

export default function Apply() {
  const location = useLocation();
  const navigate = useNavigate();

  const fileInputRef = useRef(null);
  const coverLetterRef = useRef(null);

  const jobTitle = location.state?.jobTitle || "General Application";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    portfolio: "",
    coverLetter: null,
    cv: null,
  });

  const [isSending, setIsSending] = useState(false);
  const [modalStatus, setModalStatus] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  useEffect(() => {
    emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result.split(",")[1]);
      reader.onerror = reject;
    });

  const handleFileChange = (e, fieldName) => {
    const file = e.target.files[0];
    if (file && file.size <= 10 * 1024 * 1024) { // 10MB limit for GAS safety
      setFormData({ ...formData, [fieldName]: file });
    } else if (file) {
      alert("File must be under 10MB");
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === "dragenter" || e.type === "dragover");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file && file.size <= 10 * 1024 * 1024) {
      setFormData({ ...formData, cv: file });
    } else {
      alert("File must be under 10MB");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.cv) {
      alert("Please upload your CV");
      return;
    }

    setIsSending(true);

    try {
      // 1. Prepare Data
      const cvBase64 = await toBase64(formData.cv);
      const clBase64 = formData.coverLetter ? await toBase64(formData.coverLetter) : "";

      const drivePayload = {
        cv: cvBase64,
        cvName: `CV - ${formData.name} - ${jobTitle}.pdf`, 
        cvType: formData.cv.type,
        cl: clBase64,
        clName: formData.coverLetter ? `CL - ${formData.name} - ${jobTitle}.pdf` : "",
        clType: formData.coverLetter?.type || "",
      };

      // 2. Upload to Google Drive (using no-cors mode)
      await fetch(import.meta.env.VITE_GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors", // Crucial for Google Apps Script
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(drivePayload),
      });

      // 3. Send Email Notification via EmailJS
      const emailParams = {
        user_name: formData.name,
        user_email: formData.email,
        user_phone: formData.phone,
        portfolio_url: formData.portfolio || "Not provided",
        job_title: jobTitle,
        cl_status: formData.coverLetter ? "Uploaded to Drive" : "Not Provided",
      };

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_APPLY_TEMPLATE_ID,
        emailParams
      );

      setModalStatus("success");
      setFormData({ name: "", email: "", phone: "", portfolio: "", coverLetter: null, cv: null });

    } catch (err) {
      console.error("Submission error:", err);
      setModalStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="apply-page-container">
      <AnimatePresence>
        {modalStatus && (
          <div className="modal-overlay" onClick={() => setModalStatus(null)}>
            <motion.div
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <div className={`modal-icon ${modalStatus}`}>
                {modalStatus === "success" ? "✓" : "!"}
              </div>
              <h3>{modalStatus === "success" ? "Application Sent!" : "Submission Failed"}</h3>
              <p>
                {modalStatus === "success"
                  ? "Your application files are being reviewed. Good luck!"
                  : "We encountered an error. Please try again."}
              </p>
              <button
                className="submit-btn"
                onClick={() => modalStatus === "success" ? navigate("/") : setModalStatus(null)}
              >
                {modalStatus === "success" ? "Return Home" : "Try Again"}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <motion.div
        className="apply-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="apply-title">Apply for Your <span>Dream Role</span></h1>
        <p className="apply-subtitle">Fill out the form below to apply for your chosen position. We'll review your application and get back to you soon.</p>
        
        <div className="position-tag-container">
          <span className="position-label">Position:</span>
          <span className="position-value">{jobTitle}</span>
        </div>

        <form className="apply-form" onSubmit={handleSubmit}>
          <div className="apply-row">
            <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required className="apply-input" />
            <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required className="apply-input" />
          </div>

          <div className="apply-row">
            <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required className="apply-input" />
            <input type="url" name="portfolio" placeholder="Portfolio / LinkedIn URL" value={formData.portfolio} onChange={handleChange} className="apply-input" />
          </div>

          <div className="apply-row single-col">
            <div className="file-input-trigger" onClick={() => coverLetterRef.current.click()}>
              <span className={formData.coverLetter ? "file-selected" : "file-placeholder"}>
                {formData.coverLetter ? formData.coverLetter.name : "Attach Cover Letter"}
              </span>
            </div>
            <input ref={coverLetterRef} type="file" accept=".pdf,.doc,.docx" style={{ display: "none" }} onChange={(e) => handleFileChange(e, 'coverLetter')} />
          </div>

          <div className="upload-section">
            <h3 className="upload-label">Upload CV *</h3>
            <div className={`upload-box ${dragActive ? "drag-active" : ""}`} onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop} onClick={() => fileInputRef.current.click()} >
              <input ref={fileInputRef} type="file" accept=".pdf,.doc,.docx" style={{ display: "none" }} onChange={(e) => handleFileChange(e, 'cv')} required />
              <h4 className="file-name">{formData.cv ? formData.cv.name : "Click or drag CV here"}</h4>
              <button type="button" className="browse-btn">Browse File</button>
            </div>
          </div>

          <button type="submit" className="submit-btn" disabled={isSending}>
            {isSending ? "Processing..." : "Submit Application"}
          </button>
        </form>
      </motion.div>
    </section>
  );
}