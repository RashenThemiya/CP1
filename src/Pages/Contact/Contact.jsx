import React, { useEffect } from "react";
import ContactSection from "../../components/NavBar/ContactSection/ContactSection";

export default function Contact() {
  // Scrolls to top when switching to this page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <ContactSection />
    </main>
  );
}