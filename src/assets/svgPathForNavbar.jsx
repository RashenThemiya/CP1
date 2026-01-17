import React from "react";

const NavbarSVG = ({ width = "100%", height = "108", borderColor = "#FDBA74" }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 1006.61 108"
      fill="white"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 w-full h-full"
      preserveAspectRatio="none"
    >
      <defs>
        {/* Gradient for bottom curve */}
        <linearGradient id="curveGradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={borderColor} stopOpacity="0" />
          <stop offset="20%" stopColor={borderColor} stopOpacity="0.5" />
          <stop offset="50%" stopColor={borderColor} stopOpacity="1" />
          <stop offset="80%" stopColor={borderColor} stopOpacity="0.5" />
          <stop offset="100%" stopColor={borderColor} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Main white body */}
      <path
        d="M0 0H1006.61V108H0V0Z"
        fill="white"
      />

      {/* Curved bottom border */}
      <path
        d="M1006.61 0C902.385 0 928.656 108 847.558 108H159.056C77.9574 108 104.228 0 0 0"
        fill="transparent"
        stroke="url(#curveGradient)"
        strokeWidth="10"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default NavbarSVG;
