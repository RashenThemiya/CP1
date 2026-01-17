import React from "react";
import { motion } from "framer-motion";
import { PentarixLogo } from "../assets/svgpathForPentarixLogo";

const Preloader = () => {
  // Smaller logo size as requested
  const LOGO_SIZE = 140; 

  return (
    <motion.div
      style={styles.container}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div style={styles.content}>
        {/* Logo Animation */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            duration: 1.4,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <PentarixLogo width={LOGO_SIZE} height="auto" />
        </motion.div>

        {/* Text Animation */}
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          style={styles.textWrapper}
        >
          <h1 style={styles.text}>PENTARIX</h1>
        </motion.div>
      </div>
    </motion.div>
  );
};

const styles = {
  container: {
    position: "fixed",
    inset: 0,
    backgroundColor: "#ffffff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
  },
  content: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  textWrapper: {
    // This makes the text container wider than the logo above it
    width: "125%", 
    marginTop: "12px",
  },
  text: {
    fontFamily: "'Poppins', sans-serif",
    fontSize: "1.6rem",    // Bold, impactful size
    fontWeight: "900",      // Black weight for maximum boldness
    color: "#1A202C",       // Matches the dark text in the image
    margin: 0,
    textAlign: "center",
    letterSpacing: "0.15em", // Spreads the text out past the logo base
    lineHeight: "1",
    textTransform: "uppercase",
  },
};

export default Preloader;