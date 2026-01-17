import React, { useEffect, useRef } from 'react';

export default function WaveBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // Configuration refs to hold current responsive values
    const config = {
      lineCount: 22,
      amplitude: 1.0, // Multiplier for wave height
    };

    const speed = 0.005; 

    const resizeCanvas = () => {
      // FIX 1: Robust Sizing
      // Use parent dimensions to strictly prevent horizontal scrollbars on mobile
      const parent = canvas.parentElement;
      if (parent) {
        const rect = parent.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;

        // FIX 2: Mobile Logic
        // Check width to adjust visuals for smaller screens
        if (rect.width < 768) {
          config.lineCount = 15; // Fewer lines on mobile for cleaner look
          config.amplitude = 0.6; // Lower waves so text remains readable
        } else {
          config.lineCount = 22; // Original Desktop values
          config.amplitude = 1.0;
        }
      }
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas(); // Initial call

    let time = 0;

    const draw = () => {
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const borderGap = 12 + Math.sin(time * 0.5) * 5;
      ctx.lineWidth = 1.2; 

      // Use the responsive config.lineCount
      for (let i = 0; i < config.lineCount; i++) {
        ctx.beginPath();
        
        // Vivid orange with higher opacity for clear intersections
        const alpha = 0.3 + (i / config.lineCount) * 0.2;
        ctx.strokeStyle = `rgba(255, 106, 0, ${alpha})`;

        const centerY = canvas.height / 2;

        for (let x = 0; x <= canvas.width; x += 2) {
          
          // Apply the responsive amplitude multiplier
          const waveA = Math.sin(x * 0.006 + time + i * 0.2) * (70 * config.amplitude);
          const waveB = Math.sin(x * 0.012 - time * 1.5 + i * 0.1) * (30 * config.amplitude);
          
          const drift = Math.cos(time * 0.3 + i * 0.05) * (20 * config.amplitude);

          // Center the lines based on the current responsive count
          const lineOffset = (i - (config.lineCount - 1) / 2) * borderGap;

          const y = centerY + lineOffset + waveA + waveB + drift;

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      time += speed;
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      // 'block' removes default inline spacing
      className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none block"
    />
  );
}